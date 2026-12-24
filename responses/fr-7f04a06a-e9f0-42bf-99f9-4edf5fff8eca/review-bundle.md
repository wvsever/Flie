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
  "seconds": 11.6,
  "detail": "run by the remote factory executor at 998796909882ec5698edeb161bcc020234751c1d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at 998796909882ec5698edeb161bcc020234751c1d"
 }
]
```

## lk-afca372f-c806-48f4-b32d-699b4b24d3fd

- inputSha256: `fcb8e560f85ae1233d87b74872ec3ff456f40d4ad0ccb9bc07a4e4b54406594a`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-ad623f544f59068205dde56b (context), labour-act-1971/p-3187d811727ce7eb439c21fa (cited), labour-act-1971/p-66070b577cdd04f21eae9bf8 (cited), labour-act-1971/p-c3741880a08baa1469c4a2ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-afca372f-c806-48f4-b32d-699b4b24d3fd","kind":"exception","title":"Labour Act art. 20bis: annualised \"small flexibility\" through the work rules or a collective agreement (±2 h a day up to 9 h, ±5 h a week up to 45 h)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"De grenzen vastgesteld bij artikel 19 kunnen worden overschreden door middel van het arbeidsreglement of een collectieve arbeidsovereenkomst"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"De gemiddelde wekelijkse arbeidsduur alsmede het aantal arbeidsuren dat moet worden gepresteerd over de referteperiode waarvan de duur een kalenderjaar bedraagt, tenzij een andere periode van twaalf opeenvolgende maanden wordt vastgesteld."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"zonder dat de uren die meer of minder worden gepresteerd twee uren mogen overschrijden en zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"zonder dat de uren die meer of minder worden gepresteerd vijf uren mogen overschrijden en zonder dat de wekelijkse arbeidsduur vijfenveertig uren mag overschrijden."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"komen als arbeidsduur in aanmerking voor de berekening van de arbeidsduur die over een jaar moet worden nageleefd."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"Het aantal arbeidsuren dat over een jaar moet worden gepresteerd kan ten belope van 65 uren per kalenderjaar worden overschreden in geval van toepassing van de artikelen 25 en 26"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"Deze overschrijding kan enkel toegestaan worden door een in het paritair comit"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-66070b577cdd04f21eae9bf8","quote":"<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>"}],"actor":{"text":"Employer whose work rules or collective agreement introduce a variable schedule under art. 20bis, and its employees.","evidenceIds":["e1"]},"action":{"text":"May exceed the limits of art. 19, provided the work rules or agreement state at least the average weekly working time and the hours to be worked over a reference period of a calendar year (or another fixed period of twelve consecutive months), and the permitted deviations from the daily and weekly limits.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Daily deviation at most two hours, daily working time at most nine hours; weekly deviation at most five hours, weekly working time at most 45 hours.","evidenceIds":["e3","e4"]},{"text":"Public holidays and periods of suspension of the employment contract count as working time for the annual calculation.","evidenceIds":["e5"]}],"exceptions":[{"text":"The annual number of hours may be exceeded by up to 65 hours per calendar year when arts. 25 and 26, § 1, 3° apply, only by a collective agreement concluded in the joint committee when additional hiring is not possible.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Reference period: one calendar year or another fixed period of twelve consecutive months; it cannot be departed from.","evidenceIds":["e2"]}],"quantities":[{"text":"±2 h/day, max 9 h/day; ±5 h/week, max 45 h/week; +65 h per calendar year in the § 4 case.","evidenceIds":["e3","e4","e6"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","The new schedules must also be adapted in the work rules (art. 6, 1° of the Act of 8 April 1965); that procedure is not analysed here.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-20","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 20bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c2a07cea-bd53-4ccc-853c-c4f49ecbea73

- inputSha256: `90ca255628b46d911f264cae116b5ac2b20895fb780ae799292b0a09f9cec44a`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-24b8107523ffe4cde0dd8232 (context), labour-act-1971/p-0465b9ea7747191e34329882 (cited), labour-act-1971/p-334bcb8a1bdca3ad7ce53505 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c2a07cea-bd53-4ccc-853c-c4f49ecbea73","kind":"obligation","title":"Labour Act art. 40bis: when the employer knows of the pregnancy or birth (§ 1) or was notified of converted maternity leave (§ 2), non-renewal of a fixed-term or temporary-work contract is presumed linked to it; written reasons on request, burden of proof on the employer, three months' gross pay indemnity","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-0465b9ea7747191e34329882","quote":"haar arbeidsovereenkomst voor uitvoering van tijdelijke arbeid of dienstbetrekking voor een bepaalde tijd niet hernieuwd ziet, wordt deze niet-hernieuwing geacht verband te houden met de zwangerschap of bevalling."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-0465b9ea7747191e34329882","quote":"De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst of dienstbetrekking vreemd is aan de zwangerschap of de bevalling."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-0465b9ea7747191e34329882","quote":"zal de werkgever aan de werkneemster een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-0465b9ea7747191e34329882","quote":"wordt deze niet-hernieuwing geacht verband te houden met de opname van het omgezet moederschapsverlof."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-0465b9ea7747191e34329882","quote":"Voor de toepassing van dit artikel wordt de gebruiker van een uitzendkracht beschouwd als de werkgever."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-0465b9ea7747191e34329882","quote":"<Ingevoegd bij W 2022-10-07/08, art. 5, 046; Inwerkingtreding : 10-11-2022>"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-0465b9ea7747191e34329882","quote":"Wanneer de werkneemster wiens werkgever op de hoogte is van haar zwangerschap of bevalling,"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-0465b9ea7747191e34329882","quote":"Wanneer de werknemer die zijn werkgever in kennis heeft gesteld van de omzetting van het moederschapsverlof bedoeld in artikel 39, zesde lid,"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-0465b9ea7747191e34329882","quote":"Op verzoek van de werkneemster stelt de werkgever haar schriftelijk in kennis van de redenen voor de niet-hernieuwing."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-0465b9ea7747191e34329882","quote":"Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-0465b9ea7747191e34329882","quote":"De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst of dienstbetrekking vreemd is aan de opname van het omgezet moederschapsverlof."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-0465b9ea7747191e34329882","quote":"zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-0465b9ea7747191e34329882","quote":"<Ingevoegd bij W 2022-10-07/08, art. 5, 046; Inwerkingtreding : 10-11-2022>"}],"actor":{"text":"Employer (including the user undertaking of an agency worker, § 3) that does not renew the temporary-work or fixed-term contract of a worker covered by § 1 or § 2.","evidenceIds":["e1","e4","e5"]},"action":{"text":"The non-renewal is presumed linked to the pregnancy or birth (§ 1) or to the taking of converted maternity leave (§ 2). At the worker's request the employer informs the worker in writing of the reasons for the non-renewal, and the employer must prove that the non-renewal is unrelated to the pregnancy, birth or converted leave. The article does not expressly prohibit non-renewal.","evidenceIds":["e1","e2","e4","e9","e10","e11"]},"conditions":[{"text":"§ 1: the employer knows of the worker's pregnancy or birth.","evidenceIds":["e7"]},{"text":"§ 2: the worker has notified the employer of the conversion of maternity leave referred to in art. 39, sixth paragraph.","evidenceIds":["e8"]}],"timing":[{"text":"Inserted with effect from 10 November 2022.","evidenceIds":["e6"]}],"quantities":[{"text":"Lump-sum indemnity equal to three months' gross pay when the reason given is not unrelated to the pregnancy, birth or converted leave, or when no reason is given (§ 1 and § 2).","evidenceIds":["e3","e12"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","Relevant to construction user undertakings that use agency workers: the user is treated as the employer for this article.","No executable rule; empty collections do not imply absence. Not legal advice.","LR5 improvement 2026-12-11: added the triggers of § 1 (employer knows of the pregnancy or birth) and § 2 (worker notified the employer of the conversion of maternity leave) as conditions; quoted the written-reasons sentences and the § 2 burden-of-proof and indemnity sentences; changed kind from prohibition to obligation because the article creates a presumption, a duty to give reasons, a burden of proof and an indemnity, not an express ban on non-renewal."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 40bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-bf99aa12-158b-4c4d-82be-4ec1163f95b7

- inputSha256: `6ace75845606150edfd75f238e9c27ec8c6fdc646701978e2880705de7747629`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-203d21970c6b22301ebedd20 (context), labour-act-1971/p-749285490916bb6982d3e34d (cited), labour-act-1971/p-6a2b66894f96f54910a726e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf99aa12-158b-4c4d-82be-4ec1163f95b7","kind":"prohibition","title":"Labour Act art. 45/1 (from 28 April 2024): no dismissal for two months after medical notice of fertility treatment or assisted reproduction, except for unrelated reasons; six months' pay indemnity","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-749285490916bb6982d3e34d","quote":"geen handeling verrichten die ertoe strekt eenzijdig een einde te maken aan de dienstbetrekking, vanaf het ogenblik dat hij daarvan via een medisch attest in kennis wordt gesteld, tot het verstrijken van een termijn van twee maanden."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-749285490916bb6982d3e34d","quote":"Behalve om redenen die geen verband houden met de afwezigheid van de werknemer of de werkneemster om een vruchtbaarheidsbehandeling of een programma voor medisch begeleide voortplanting"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-749285490916bb6982d3e34d","quote":"Het bestaan van dergelijke redenen moet door de werkgever worden bewezen."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-749285490916bb6982d3e34d","quote":"betaalt de werkgever aan de werkneemster of werknemer een forfaitaire vergoeding gelijk aan het brutoloon voor zes maanden"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-749285490916bb6982d3e34d","quote":"<Ingevoegd bij W 2024-03-24/09, art. 1, 048; Inwerkingtreding : 28-04-2024>"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-749285490916bb6982d3e34d","quote":"<Ingevoegd bij W 2024-03-24/09, art. 1, 048; Inwerkingtreding : 28-04-2024>"}],"actor":{"text":"Employer of an employee following fertility treatment or medically assisted reproduction who has notified it by medical certificate.","evidenceIds":["e1","e2"]},"action":{"text":"May not act to unilaterally end the employment from that notice until two months have passed, except for reasons unrelated to the absence for the treatment, which the employer must prove.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Two months from notice by medical certificate; in force 28 April 2024.","evidenceIds":["e1","e5"]}],"quantities":[{"text":"Six months' gross pay indemnity.","evidenceIds":["e4"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","Health information; Flie should not record the reason for such absences.","No executable rule; empty collections do not imply absence. Not legal advice."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-28","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 45/1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-17591583-30b3-45b8-9824-bdbf0c74d172

- inputSha256: `8993d3457fb786482c726396c26776f66810b8d762b1968bcc0eac59fc39d8ff`
- dependencyDigests: `{}`
- passages: fps-employment-basic-safety-training-faq/p-223d637d5d15c786492c3bd4 (context), fps-employment-basic-safety-training-faq/p-e9d7c3fb6bc2bdf89ba641e1 (cited), fps-employment-basic-safety-training-faq/p-f4083470bc92a996ea21bec1 (context), pc124-agency-work-binding-2015-10-26/p-df21f1cf70ab7f9226add393 (context), pc124-agency-work-binding-2015-10-26/p-eddb7dfe007bab49258fe4d4 (cited), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), pc124-agency-work-binding-2015-10-26/p-e699a9bfa05b207e91682a74 (cited), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17591583-30b3-45b8-9824-bdbf0c74d172","kind":"obligation","title":"Agency-work CAO of 4 December 2014, art. 3 (PC 124, binding): the user ensures the agency worker can show an attest of a safety training of at least 16 hours, unless the worker has an end-of-apprenticeship attest, 5 years' construction experience in the last 15 years, or proof of an earlier construction safety training","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"beroep doet op een uitzendkracht, dient deze uitzendkracht de veiligheidsopleiding van 16 uur"},{"id":"e2","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"gevolgd te hebben, zoals dit is bepaald in de collectieve arbeidsovereenkomst van 4 december 2014"},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair"},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur."},{"id":"e5","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Het programma voor deze veiligheidsopleidingen wordt opgesteld en het attest wordt afgeleverd door navb-cnac Constructiv."},{"id":"e6","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Dit attest is niet vereist voor de uitzendkrachten die reeds in het bezit zijn van een attest afgeleverd door of door navb-cnac Constructiv conform verklaard, dat afgeleverd werd bij het einde van hun leertijd"},{"id":"e7","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"of die ten minste 5 jaar ervaring hebben in de bouwsector in de laatste 15 jaar"},{"id":"e8","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"of die het bewijs kunnen voorleggen dat zij reeds een veiligheidsopleiding"},{"id":"e9","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-e699a9bfa05b207e91682a74","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 4 december 2014"},{"id":"e10","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e11","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."}],"actor":{"text":"User undertaking in the construction sector (PC 124) that uses an agency worker.","evidenceIds":["e3","e4"]},"action":{"text":"The user sees to it that the agency worker can show an attest (veiligheidspas) of a safety training of at least 16 hours; the programme is set and the attest issued by Constructiv.","evidenceIds":["e4","e5","e1","e2"]},"conditions":[{"text":"The CAO applies to employers of the undertakings under joint committee 124 and the workers they employ.","evidenceIds":["e3"]}],"exceptions":[{"text":"The attest is not required for agency workers who already hold an attest issued or validated by Constructiv at the end of their apprenticeship.","evidenceIds":["e6"]},{"text":"The attest is not required for agency workers with at least 5 years' experience in the construction sector in the last 15 years.","evidenceIds":["e7"]},{"text":"The attest is not required for agency workers who can prove an earlier construction safety training (\"veiligheidsopleiding bouw\").","evidenceIds":["e8"]}],"timing":[{"text":"The CAO took effect on 1 October 2014 for an indefinite period and was made generally binding by the royal decree of 26 October 2015.","evidenceIds":["e10","e9"]}],"limitations":["Binding source: art. 3 of the CAO of 4 December 2014 (registered 125614/CO/124), annexed to the royal decree of 26 October 2015 (Gazette of 24 November 2015); the FAQ of 2 June 2026 (guidance) points to the same CAO. Whether later PC 124 agreements amended art. 3 was not checked, and the date from which the royal decree binds was not verified.","Art. 6 of the PC 124 basic safety training CAO of 12 May 2022 also treats workers meeting the conditions of art. 3 of this agency-work CAO as having met the basic safety training obligation (see lk-9c22cd0e-38b7-4367-9da8-55d17be233e9); the interaction was not analysed here.","LR5 improvement 2026-12-10: split from lk-d9a1ce9e-c46f-4c04-8790-ca62ef18ec41, which joined interns, job students and agency workers of two different kinds with different actors and sources. Research proposition, not validated; not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions. For Flie: the exemption is the company's own entry; Flie never blocks a worker on it."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d9a1ce9e-c46f-4c04-8790-ca62ef18ec41","evidenceIds":["e4","e6"],"note":"Atomic successor of the compound record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 1, Art. 3, Art. 17."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c57b1226-2002-431e-b058-16c0da28ef1b

- inputSha256: `248f43ec38f991e0c82ee8aceb457df78d8353e5a0ee74dd439e2b640656bcfc`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-885245650cdeb31b65484f99 (context), pc124-agency-work-binding-2015-10-26/p-05327ad65df6b7beca0dec82 (cited), pc124-agency-work-binding-2015-10-26/p-6d469053bd19b9c942a87a5d (context), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c57b1226-2002-431e-b058-16c0da28ef1b","kind":"threshold","title":"PC 124 agency day-performance cap of 10 percent for undertakings with more than 10 workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-05327ad65df6b7beca0dec82","quote":"Art. 10. Voor de ondernemingen die meer dan 10 arbeiders tewerkstellen op het ogenblik van de aanvraag voor uitzendkrachten, is het aantal dagprestaties dat door uitzendkrachten, in het kader van de tijdelijke vermeerdering van het werkvolume, kan worden gepresteerd beperkt."},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-05327ad65df6b7beca0dec82","quote":"Het maximale aantal toegelaten dagprestaties bedraagt 10 pct. van de totale werkbare mandagen van het voorafgaande kalenderjaar."},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-05327ad65df6b7beca0dec82","quote":"(aantal arbeiders x het aantal maanden ingeschreven in de onderneming) gedeeld door 12 en vermenigvuldigd met 219. Elke begonnen maand wordt beschouwd als een volledige maand."},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."}],"actor":{"text":"PC 124 undertakings employing more than 10 workers at the time of requesting agency workers.","evidenceIds":["e1"]},"action":{"text":"Day performances by agency workers for a temporary increase in workload are capped.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies only to agency work for a temporary increase in workload.","evidenceIds":["e1"]}],"timing":[{"text":"Reference period: the preceding calendar year.","evidenceIds":["e2"]}],"quantities":[{"text":"More than 10 workers at the time of the request.","evidenceIds":["e1"]},{"text":"Maximum 10% of the total workable man-days of the preceding calendar year.","evidenceIds":["e2"]},{"text":"Workable man-days = (number of workers x number of months registered in the undertaking) / 12 x 219; every started month counts as a full month.","evidenceIds":["e3"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified.","How 'number of workers' and 'months registered' are counted (per worker sum vs. headcount) is not further defined in the passage.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 10."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6

- inputSha256: `a27a82a313cbc003beda4821ab0d5ad23257b03943165f91568273f4b5b99eb9`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-8f31fbdc11c6f97d4e641d8a (context), pc124-agency-work-binding-2015-10-26/p-31d75e5b863cdd6875d7c201 (cited), pc124-agency-work-binding-2015-10-26/p-2eddfc6f108e84c0434cd3f5 (context), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6","kind":"obligation","title":"PC 124 user duties on agency worker safety, protective equipment and accident reporting","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-31d75e5b863cdd6875d7c201","quote":"Art. 14. De bepalingen van het koninklijk besluit van 19 februari 1997 tot vaststelling van de maatregelen betreffende de veiligheid en de gezondheid op het werk van uitzendkrachten zijn onverkort van toepassing."},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-31d75e5b863cdd6875d7c201","quote":"aan het uitzendkantoor bouw een nauwkeurige omschrijving geven van de verlangde beroepskwalificatie en de specifieke kenmerken van de in te nemen werkpost, evenals van het resultaat van de aan het uit te voeren werk verbonden risicoanalyse"},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-31d75e5b863cdd6875d7c201","quote":"De verantwoordelijkheid voor het leveren en het behoud in gebruiksklare staat van de werkkleding en de gepaste persoonlijke beschermingsmiddelen ligt bij de gebruiker bij wie de uitzendkracht ter beschikking wordt gesteld."},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-31d75e5b863cdd6875d7c201","quote":"De gebruiker die uitzendkrachten tewerkstelt zal bij een arbeidsongeval van de uitzendkracht de wettelijke verplichte meldingen verrichten en het arbeidsongeval opnemen in zijn statistieken."},{"id":"e5","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."}],"actor":{"text":"The user undertaking to which a construction agency worker is assigned.","evidenceIds":["e2","e3"]},"action":{"text":"Must describe required qualifications, workstation characteristics and the risk-analysis result to the agency before assignment, supply and maintain work clothing and suitable PPE, and make the statutory notifications for an agency worker's occupational accident and include it in its statistics.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The royal decree of 19 February 1997 on safety and health of agency workers applies in full.","evidenceIds":["e1"]}],"timing":[{"text":"The description is given before the agency worker is made available.","evidenceIds":["e2"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified.","The royal decree of 19 February 1997 (now integrated in the Codex over het welzijn op het werk) and current accident-reporting rules were not verified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 14."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ead865ae-4144-42bb-9548-0e029e1a46fd

- inputSha256: `c7867767b582b50e173c44dc5009ef67a07f2f52180e8ff0d09ce8bd4c61afc7`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ead865ae-4144-42bb-9548-0e029e1a46fd","kind":"obligation","title":"PC 124 agency worker: 16-hour safety certificate and C3.2A document","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur."},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Dit attest is niet vereist voor de uitzendkrachten die reeds in het bezit zijn van een attest afgeleverd door of door navb-cnac Constructiv conform verklaard, dat afgeleverd werd bij het einde van hun leertijd of die ten minste 5 jaar ervaring hebben in de bouwsector in de laatste 15 jaar of die het bewijs kunnen voorleggen dat zij reeds een veiligheidsopleiding \"bouw\" hebben genoten."},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Daarenboven moet de uitzendkracht in het bezit zijn van een C 3.2 A werkloosheidsdocument dat afgeleverd werd door fbz-fse Constructiv op naam van het uitzendkantoor en door hen vervolledigd wordt met de naam en het adres van de uitzendkracht."},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."}],"actor":{"text":"The user undertaking (PC 124) employing an agency worker.","evidenceIds":["e1"]},"action":{"text":"Must ensure the agency worker can show a certificate (safety passport) proving safety training of at least 16 hours; the agency worker must also hold a C 3.2 A unemployment document issued by fbz-fse Constructiv in the agency's name and completed with the worker's name and address.","evidenceIds":["e1","e3"]},"exceptions":[{"text":"The certificate is not required for agency workers who already hold a certificate issued or recognised by navb-cnac Constructiv at the end of their apprenticeship, who have at least 5 years' construction experience in the last 15 years, or who can prove earlier construction safety training.","evidenceIds":["e2"]}],"quantities":[{"text":"Safety training of at least 16 hours; experience exemption at least 5 years within the last 15 years.","evidenceIds":["e1","e2"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified.","Current Constructiv safety-passport programme and whether the C 3.2 A paper document still exists in this form (vs. electronic temporary-unemployment formalities) were not verified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Second-reader check 2026-12-08: quote e2 extended to the end of the sentence, because the third exemption in the claim (proof of earlier construction safety training) was not covered by the shorter quote. No change to the claim."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 3."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-a4b22e9a-3809-4d73-8ef9-d658e546e175

- inputSha256: `246a70d3eaf7bc6302f456008964e71137d326480f5d3528efd1183b4edb342e`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-df0003c42b20e391a06576f5 (context), pc124-agency-work-binding-2015-10-26/p-258fb3e61696574336d6bee5 (cited), pc124-agency-work-binding-2015-10-26/p-9f893a01906e298c9311c594 (cited), pc124-agency-work-binding-2015-10-26/p-885245650cdeb31b65484f99 (context), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a4b22e9a-3809-4d73-8ef9-d658e546e175","kind":"obligation","title":"PC 124 conditions on user undertakings and recognised construction agencies","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"Opdat een werkgever van een onderneming een beroep kan doen op uitzendkrachten, ter beschikking gesteld door een uitzendkantoor bouw, dient hij te ressorteren onder het Paritair Comit"},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"Bovendien dient deze onderneming aan te tonen dat de voorwaarden betreffende de toegang tot het beroep in voorkomend geval vervuld zijn volgens de bepalingen van het koninklijk besluit van 29 januari 2007."},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"Deze onderneming mag ook niet het voorwerp uitmaken van een inhoudingsplicht zoals bepaald door het artikel 30bis, § 4, 1ste lid van de wet van 27 juni 1969"},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"De bouwondernemingen kunnen enkel een beroep doen op een bouwuitzendkantoor dat op het ogenblik van het afsluiten van de overeenkomst in het bezit is van de vereiste gewestelijke erkenning als uitzendkantoor, zo deze erkenning voorgeschreven is."},{"id":"e5","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"De overeenkomst tussen het bouwuitzendkantoor en de bouwonderneming vermeldt het erkenningsnummer van het uitzendkantoor."},{"id":"e6","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-9f893a01906e298c9311c594","quote":"Art. 8. Bovendien kunnen de bouwondernemingen enkel een beroep doen op een bouwuitzendkantoor die over een aparte juridische structuur beschikt en die erkend is door de bevoegde overheden om uitzendactiviteiten in de bouwsector te verrichten."},{"id":"e7","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."}],"actor":{"text":"A construction undertaking wishing to use agency workers supplied by a construction temporary work agency.","evidenceIds":["e1"]},"action":{"text":"Must fall under PC 124, show fulfilment of access-to-profession conditions where applicable, not be subject to a withholding obligation, and use only a recognised construction agency with a separate legal structure; the agency contract must state the agency's recognition number.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Access-to-profession conditions under the royal decree of 29 January 2007, where applicable.","evidenceIds":["e2"]},{"text":"The undertaking may not be subject to a withholding obligation under Art. 30bis, § 4, first paragraph, of the Act of 27 June 1969 and Art. 403, § 1, of the Income Tax Code 1992.","evidenceIds":["e3"]},{"text":"The agency must hold the required regional recognition at the time the contract is concluded, where such recognition is prescribed.","evidenceIds":["e4"]},{"text":"The agency must have a separate legal structure and be recognised by the competent authorities for agency activities in construction.","evidenceIds":["e6"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified.","Current Art. 30bis and Art. 403 WIB 92 wording, and current regional agency recognition rules were not verified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 7, Art. 8."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-5faf7137-b5ff-426c-bac2-441e2c9f157d

- inputSha256: `69fd290f230ddf51c3c88445aa660a28f8ee5e8ac0eeb6dcd98047ced693e5c7`
- dependencyDigests: `{"lk-d445b94b-bfe1-4c69-9563-b626e44319d0": "cb322a589dfb9395ce39fcc75a279e6ad5c904cefb2fed2f446bef23c770470c"}`
- passages: pc124-cao-2005-12-22-working-time/p-47718499be6e106598612797 (context), pc124-cao-2005-12-22-working-time/p-163b043f0fe9e6f24d81a87f (cited), pc124-cao-2005-12-22-working-time/p-236676603464eeadaed6b8b8 (cited), pc124-cao-2005-12-22-working-time/p-35b5cb7e8fc6b9519192f413 (context), pc124-cao-2005-12-22-working-time/p-bd1cb24781e116e67b1232a0 (cited), pc124-cao-2005-12-22-working-time/p-2f1e63e0bf614656dc1100b3 (cited), pc124-cao-2005-12-22-working-time/p-65cbf437502698066445e098 (context), pc124-cao-2005-12-22-working-time/p-4717ae0f5e3fd94d283e4f3b (context), pc124-cao-2005-12-22-working-time/p-b911134c2289928506339b79 (cited), pc124-cao-2005-12-22-working-time/p-3209e39e5276e8fa2f40dc0f (cited), pc124-cao-2005-12-22-working-time/p-f847a56994b44806b3cfd3c2 (cited), pc124-cao-2005-12-22-working-time/p-8e000a28c493bd99444e71f2 (cited), pc124-cao-2005-12-22-working-time/p-15d624a7b82bc7bb327799d3 (context), pc124-cao-2005-12-22-working-time/p-084acffcfe1b269ad170f585 (cited), pc124-cao-2005-12-22-working-time/p-b0d2593af847ed46c9083ad6 (cited), pc124-cao-2005-12-22-working-time/p-d5ababe5f83bce3283636483 (context), pc124-cao-2005-12-22-working-time/p-c53ebad1717a1858902885b9 (context), pc124-cao-2005-12-22-working-time/p-b329a3d546e3e5d554a6434c (context), pc124-cao-2005-12-22-working-time/p-13557efdf521117ee6a05f38 (context), pc124-cao-2005-12-22-working-time/p-d4115ea9d46aa56f7158a392 (cited), pc124-cao-2005-12-22-working-time/p-a69b4039acd31f4d4a276269 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5faf7137-b5ff-426c-bac2-441e2c9f157d","kind":"obligation","title":"PC 124 collective adhesion agreement to the sectoral flexible-week or 10-hours-a-day regime (firms with a union delegation or 50 or more ONSS-declared workers): signed by the employer and union representatives","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-163b043f0fe9e6f24d81a87f","quote":"La présente convention doit être signée par un représentant de chacune des organisations syndicales siégeant"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-236676603464eeadaed6b8b8","quote":"dans la Commission paritaire de la Construction qui sont représentées au sein de la délégation syndicale de"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-236676603464eeadaed6b8b8","quote":"l'entreprise A défaut de délégation syndicale, la convention doit être signée par un représentant d'au moins deux"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-236676603464eeadaed6b8b8","quote":"organisations syndicales siégeant au sein de la Commission paritaire de la construction et qui sont les plus"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-2f1e63e0bf614656dc1100b3","quote":"syndicale de l'entreprise. A défaut de délégation syndicale, la convention doit être signée par un"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-bd1cb24781e116e67b1232a0","quote":"et les organisations représentatives des travailleurs suivantes :3"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-3209e39e5276e8fa2f40dc0f","quote":"Article 43. § 1 e r . Pour les entreprises visées à"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"l'article 40, paragraphe 3, l'employeur remet à la"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"délégation syndicale une copie de la convention"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"La convention collective d'adhésion est signée par"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"l'employeur et par un représentant de chacune des"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"organisations syndicales siégeant au sein de la"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"A défaut de délégation syndicale dans l'entreprise,"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"l'employeur et par un représentant d'au moins"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"deux organisations syndicales qui siègent au sein"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"sont les plus représentatives du personnel ouvrier"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"§ 2. Les entreprises qui n'ont pas de délégation"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"syndicale et qui occupent moins de 50 travailleurs,"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"déclarés à l'O.N.S.S. au 30 juin de l'année qui"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"d'adhésion ad hoc intitulé \"acte d'adhésion\"."},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b0d2593af847ed46c9083ad6","quote":"§ 3. Les autres entreprises utilisent le formulaire"},{"id":"e22","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b0d2593af847ed46c9083ad6","quote":"d'adhésion ad hoc intitulé \"convention collective"},{"id":"e23","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b911134c2289928506339b79","quote":"• signe et date l'acte d'adhésion;"},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8e000a28c493bd99444e71f2","quote":"§ 2. L'employeur communique au Président de la"},{"id":"e25","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8e000a28c493bd99444e71f2","quote":"communiquée en double exemplaire, la copie étant"},{"id":"e26","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d4115ea9d46aa56f7158a392","quote":"strictement limitée à la vérification de la conformité"},{"id":"e27","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"actor":{"text":"PC 124 employer adhering to the sectoral flexible-week or 10-hours-a-day regime through a 'convention collective d'adhésion', i.e. a firm referred to in art. 40 § 3 of the CAO of 22 December 2005 (one that has a union delegation or occupied 50 or more workers declared to the ONSS on 30 June of the year before adhesion).","evidenceIds":["e6","e7","e8","e21","e22"]},"action":{"text":"Under art. 43 § 1, the employer first gives the union delegation a copy of the completed collective adhesion agreement; the agreement is signed by the employer and by a representative of each union sitting in the PC 124 joint committee that is represented in the company's union delegation. Under art. 43 § 2 the employer sends the signed agreement in duplicate (copy certified by the employer) to the Chair of the joint committee.","evidenceIds":["e1","e2","e8","e9","e10","e11","e12","e24","e25"]},"conditions":[{"text":"The collective adhesion agreement, and so these signature rules, applies only to firms that are not covered by art. 40 § 2: firms that have a union delegation, or that occupied 50 or more workers (manual and white-collar) declared to the ONSS on 30 June of the year before adhesion (art. 40 §§ 2-3).","evidenceIds":["e17","e18","e19","e21","e22"]},{"text":"The restricted committee's approval is strictly limited to checking that adhesion acts and agreements conform to the CAO (art. 45 § 3), so an agreement signed under the wrong form or without the required signatures is not conforming.","evidenceIds":["e26"]}],"exceptions":[{"text":"A firm without a union delegation that must use the collective adhesion agreement (so one with 50 or more ONSS-declared workers) has it signed by the employer and by a representative of at least two unions sitting in the joint committee that are the most representative of the company's blue-collar staff (art. 43 § 1, third paragraph; repeated in the model-form footnote).","evidenceIds":["e3","e4","e5","e13","e14","e15","e16"]},{"text":"Negative scenario: a firm with no union delegation that occupied fewer than 50 ONSS-declared workers on 30 June of the preceding year (for example 30 workers) does not use the collective adhesion agreement but the 'acte d'adhésion' (art. 40 § 2); no union signature is required, and the employer signs and dates the act after the 8-day observations register of art. 42 (art. 42 § 3).","evidenceIds":["e17","e18","e19","e20","e23"]}],"limitations":["Research package rq-b01ac7fe042824f613ca5a957e94f5f0. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 22 December 2005 on working-time organisation (78810/CO/124), in force 1 January 2006 for an indefinite period (Art. 58). The assigned passages are the model adhesion forms annexed to it (Art. 40 § 1); the forms mirror operative Articles 13-52 and are templates, not separate rules. No royal decree making it generally binding is among the archived sources (searched docs/legal-knowledge/generated/sources/ for decrees naming this agreement), so its binding status beyond the signatory organisations and their members was not verified.","Later PC 124 agreements archived in the repository amend this CAO (12 June 2014 and 26 June 2023, notably Art. 53bis and Art. 54); whether the sectoral flexible-week (9 h) and 10 h regimes, their forms and the approval procedure are still applied in this form was not verified.","The quotes e1-e6 are footnotes of the French model forms annexed to the CAO; the operative rule is art. 43 §§ 1-2, now cited directly (e7-e16, e24-e25, French column of the bilingual text; the passage tool labels the continuation of art. 43 § 1 as 'Art. 40', but its text begins 'l'article 40, paragraphe 3' after 'Article 43. § 1 e r . Pour les entreprises visées à').","LR5 improvement 2026-12-11: the record no longer applies the signature rule to every firm. Art. 40 §§ 2-3 make the collective adhesion agreement the form only for firms with a union delegation or with 50 or more ONSS-declared workers; small firms without a delegation use the employer-signed 'acte d'adhésion' of arts. 40 § 2 and 42 without union signatures. Title, actor, conditions and exceptions were corrected, a negative scenario added, art. 43 § 1-2 cited as primary evidence, and a DEPENDS_ON edge added to the art. 40 form-choice record. The restricted committee only checks the conformity of acts and agreements with the CAO (art. 45 § 3, e26), so a file signed under the wrong procedure is not conforming.","LR5 improvement 2026-12-11: the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation, arts. 7-9) repeats the same form choice and signature rules for adhesions under art. 26bis of the Labour Act; it does not amend arts. 40-43 of the CAO of 22 December 2005, and no archived text was found that does. Whether the regimes are still used in this form remains unverified.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-d445b94b-bfe1-4c69-9563-b626e44319d0","evidenceIds":["e8","e21","e22"],"note":"Art. 43 § 1 applies to the firms of art. 40 § 3; which firms use the collective adhesion agreement is set by art. 40 §§ 2-3, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e27"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 1, Art. 1er, Art. 43, Art. 40, Art. 45."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-1f17d862-d935-454f-b17d-35ef4784392e

- inputSha256: `438f13f6cd73f644ddc14600b40ca2ba9097e2005cfc63d7859430bbf413b099`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-a232d4e72596bde805b2a7f4 (context), pc124-cao-2005-12-22-working-time/p-7ac16626269c7f53667b9015 (cited), pc124-cao-2005-12-22-working-time/p-5b77162bfc7da18e4d89a2bc (context), pc124-cao-2005-12-22-working-time/p-90263f0fc2552ac9f95f07f8 (context), pc124-cao-2005-12-22-working-time/p-bf007958319f762adcc1b2f6 (cited), pc124-cao-2005-12-22-working-time/p-6c76498a61b748d9cc64c3d0 (context), pc124-cao-2005-12-22-working-time/p-4086460974e7c83b50a0f149 (context), pc124-cao-2005-12-22-working-time/p-a29b2327e3041d1a70a4158a (cited), pc124-cao-2005-12-22-working-time/p-aa71a0d004c830cdef6ce7f9 (context), pc124-cao-2005-12-22-working-time/p-829c3af4cb3e2e90fe57dde8 (context), pc124-cao-2005-12-22-working-time/p-28e03aa163f7efa532563e2c (cited), pc124-cao-2005-12-22-working-time/p-e1297cc310db6995d5e095e5 (context), pc124-cao-2005-12-22-working-time/p-e99f1f7c8bc86c11877d6b00 (context), pc124-cao-2005-12-22-working-time/p-0895cb467c9ab679a0caa0db (cited), pc124-cao-2005-12-22-working-time/p-9e3161c21f45c46206929701 (context), pc124-cao-2005-12-22-working-time/p-40b659c68b8696254e2e6fc6 (context), pc124-cao-2005-12-22-working-time/p-6659d7a48c2b2e4415c92d90 (cited), pc124-cao-2005-12-22-working-time/p-8d43180c1e291ba7b813dab0 (context), pc124-cao-2005-12-22-working-time/p-0a89fd782f07537666431001 (cited), pc124-cao-2005-12-22-working-time/p-d874513d79c7468c0ea331da (context), pc124-cao-2005-12-22-working-time/p-42154030743bdcc3497292b8 (cited), pc124-cao-2005-12-22-working-time/p-b4b1c82fa2a54687445ae37b (context), pc124-cao-2005-12-22-working-time/p-914ef690f303c9b0135d8c17 (context), pc124-cao-2005-12-22-working-time/p-27762598926a4a6086a1fe8e (cited), pc124-cao-2005-12-22-working-time/p-15d624a7b82bc7bb327799d3 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1f17d862-d935-454f-b17d-35ef4784392e","kind":"deadline","title":"PC 124 flexible regimes: 12-month period for the 40-hour average, by default 1 April to 31 March","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7ac16626269c7f53667b9015","quote":"Indien U geen andere période kiest, moet U de période gaande van 1 april tôt 31 maart van het"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7ac16626269c7f53667b9015","quote":"De geldigheidsduur van de toetredingsakte moet zo worden vastgesteld dat de regeling tenminste"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7ac16626269c7f53667b9015","quote":"een tweede toepassingsperiode van 12 maanden kan worden toegepast."},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-bf007958319f762adcc1b2f6","quote":"Article 7. La période de 12 mois au cours de laquelle la durée hebdomadaire moyenne de"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a29b2327e3041d1a70a4158a","quote":"' A défaut d'autre choix, la période à indiquer est celle qui s'étend du 1°' avril au 31 mars de l'année qui suit"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-28e03aa163f7efa532563e2c","quote":"A défaut d'autre choix, la période à indiquer est celle qui s'étend du 1 er avril au 31 mars de l'année qui suit."},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-0895cb467c9ab679a0caa0db","quote":"Article 7. La période de 12 mois au cours de laquelle la durée hebdomadaire"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6659d7a48c2b2e4415c92d90","quote":"La durée de validité de la convention d'adhésion doit être fixée de manière à permettre au moins"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-0a89fd782f07537666431001","quote":"La période de 12 mois au cours de laquelle la durée hebdomadaire moyenne"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-42154030743bdcc3497292b8","quote":"La durée de validité de l'acte d'adhésion peut être fixée de manière à permettre l'application du régime pendant"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-27762598926a4a6086a1fe8e","quote":"et au maximum deux périodes d'application Par"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"actor":{"text":"PC 124 employer adhering to the sectoral 10-hours-a-day or flexible-week regime.","evidenceIds":["e4","e7"]},"action":{"text":"Must state in the adhesion document the uninterrupted 12-month period over which the 40-hour average weekly working time is respected; if no other period is chosen, it runs from 1 April to 31 March of the following year.","evidenceIds":["e1","e4","e5","e6","e7","e9"]},"conditions":[{"text":"The validity of the adhesion must cover at least one 12-month application period and may be set to cover a second one.","evidenceIds":["e2","e3","e8","e10"]}],"timing":[{"text":"Default period 1 April - 31 March.","evidenceIds":["e1","e5","e6"]}],"quantities":[{"text":"12-month period; at least one and at most two application periods per adhesion.","evidenceIds":["e3","e4","e8","e10","e11"]}],"limitations":["Research package rq-b01ac7fe042824f613ca5a957e94f5f0. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 22 December 2005 on working-time organisation (78810/CO/124), in force 1 January 2006 for an indefinite period (Art. 58). The assigned passages are the model adhesion forms annexed to it (Art. 40 § 1); the forms mirror operative Articles 13-52 and are templates, not separate rules. No royal decree making it generally binding is among the archived sources (searched docs/legal-knowledge/generated/sources/ for decrees naming this agreement), so its binding status beyond the signatory organisations and their members was not verified.","Later PC 124 agreements archived in the repository amend this CAO (12 June 2014 and 26 June 2023, notably Art. 53bis and Art. 54); whether the sectoral flexible-week (9 h) and 10 h regimes, their forms and the approval procedure are still applied in this form was not verified.","Evidence e11 (Art. 39) is outside this package and cited as context; Art. 48 (operative 12-month rule and default period) was read but is also outside this package.","This proposition is based on the annexed model form; the corresponding article of the main 2005 agreement is covered by proposition lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, which should be read together with this one.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 10, Art. 7, Art. 39."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-7bc9df00-84f8-451b-ac49-becd3d3b838f

- inputSha256: `c5db3ac374140dd6c1bddfb3e007ab69a3d4d442879b5659032fbfd5f0726ed2`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-fc3845d3881dc957b4e4cdfe (context), pc124-cao-2005-12-22-working-time/p-5883b88dd68573e1547e4829 (cited), pc124-cao-2005-12-22-working-time/p-78008980ca5dbb9e951fb97b (cited), pc124-cao-2005-12-22-working-time/p-7da2a4061958510b1b76935b (cited), pc124-cao-2005-12-22-working-time/p-8286d81547687d9265f7d734 (cited), pc124-cao-2005-12-22-working-time/p-34605a2e4843ed7114565499 (cited), pc124-cao-2005-12-22-working-time/p-38e43ef97449a22d00ab782e (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7bc9df00-84f8-451b-ac49-becd3d3b838f","kind":"reference","title":"PC 124 working-time CAO 2005 annex: model adhesion act to the 10-hour-day regime for undertakings without union delegation and under 50 workers","actor":{"text":"PC 124 construction undertaking with fewer than 50 workers on 30 June of the preceding year and no union delegation, adhering to the 10-hours-a-day regime.","evidenceIds":["e1","e3"]},"action":{"text":"The model act records the regime (up to 2 extra hours a day; shorter schedules with a minimum of 6 hours and/or rest days; extra hours at normal hourly rate), the 12-month reference period, and the employer's confirmations that no union delegation exists and that the art. 42 worker-consultation procedure was followed; the employer undertakes to keep the employment level, keep monthly performance statements (art. 52), and attach the approved act to the work rules (it also undertakes to apply the regime in line with the CAO), and annexes the observations register.","evidenceIds":["e2","e4","e5","e6","e7","e8","e10","e11","e12","e13","e14"]},"conditions":[{"text":"Only usable by construction undertakings with fewer than 50 workers on 30 June of the preceding year and no union delegation.","evidenceIds":["e3","e1"]}],"timing":[{"text":"Default 12-month period 1 April - 31 March if no other is chosen (footnote).","evidenceIds":["e9"]}],"limitations":["Research package rq-e4ff7df2c21778288b7252d8e79cad91. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). No royal decree making it generally binding is in the archived sources, so its binding force beyond the signatory organisations and their members was not verified. In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","The model forms are annexes to the CAO (layout extraction, single-column Dutch text). A model form restates the CAO and is not an independent legal source; where it adds an element not found in the CAO body (noted below) that element's status is uncertain.","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; neither changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); it does not make the CAO of 22 December 2005 itself generally binding. Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5883b88dd68573e1547e4829","quote":"Aantal aan de R.S.Z. aangegeven werknemers (arbeiders en bedienden) op 30 juni"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5883b88dd68573e1547e4829","quote":"• In toepassing van de sectorale regeling van de 10 uren per dag mag"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-78008980ca5dbb9e951fb97b","quote":"Dit model van toetredingsakte kan slechts worden gebruikt door de bouwondernemingen die minder dan 50"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-78008980ca5dbb9e951fb97b","quote":"maandag tôt vrijdag, ten belope van maximum twee bijkomende uren"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7da2a4061958510b1b76935b","quote":"door de invoering van uurregelingen met kortere duur (minimale dagelijkse"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7da2a4061958510b1b76935b","quote":"De bijkomende uren worden betaald aan het normale uurloon van de"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8286d81547687d9265f7d734","quote":"• dat er in de onderneming geen vakbondsafvaardiging bestaat;"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8286d81547687d9265f7d734","quote":"• dat de raadplegingsprocedure van de arbeiders van de onderneming werd"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8286d81547687d9265f7d734","quote":"Indien U geen andere période kiest, moet U de période gaande van 1 april tôt 31 maart van het volgende jaar"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-34605a2e4843ed7114565499","quote":"• het tewerkstellingspeil in de ondememing te behouden tijdens de"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-34605a2e4843ed7114565499","quote":"• de maandelijkse prestatiestaat9 op te maken bepaald in artikel 52 van de"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-34605a2e4843ed7114565499","quote":"• Het register voor opmerkingen dat gedurende de bij punt 4.1. bedoelde"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-34605a2e4843ed7114565499","quote":"goedgekeurde toetredingsakte bij het arbeidsreglement van de"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-34605a2e4843ed7114565499","quote":"• de sectorale regeling van de 10 uren per dag toe te passen"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e15"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 10."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-8ef6ca16-a676-470b-8342-84fb56745290

- inputSha256: `3b45602badb5439e628700c93c3194bcb407d5f315f74027f7cb1b4ecef71dfd`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-7ac16626269c7f53667b9015 (context), pc124-cao-2005-12-22-working-time/p-5b77162bfc7da18e4d89a2bc (cited), pc124-cao-2005-12-22-working-time/p-47718499be6e106598612797 (context), pc124-cao-2005-12-22-working-time/p-b0d2593af847ed46c9083ad6 (context), pc124-cao-2005-12-22-working-time/p-d5ababe5f83bce3283636483 (cited), pc124-cao-2005-12-22-working-time/p-8c773676840b4835506e28fe (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8ef6ca16-a676-470b-8342-84fb56745290","kind":"obligation","title":"PC 124 sectoral flexible week: documents to annex to the adhesion act","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b77162bfc7da18e4d89a2bc","quote":"Ondergetekende voegt documenten als bijlage bij deze toetredingsakte"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b77162bfc7da18e4d89a2bc","quote":"• Het register voor opmerkingen dat gedurende de bij punt 4.1.2. bedoelde"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b77162bfc7da18e4d89a2bc","quote":"• Een kopie van de normale uurregelingen die in de ondememing worden"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b77162bfc7da18e4d89a2bc","quote":"• Een kopie van het bij punt 2.5. bedoelde document i.v.m. de verschillende"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b77162bfc7da18e4d89a2bc","quote":"Ik bevestig op mijn eer dat deze verklaring getrouw en volledig is."},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d5ababe5f83bce3283636483","quote":"§ 4. L'employeur joint à son formulaire d'adhésion"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"actor":{"text":"PC 124 employer signing the adhesion act (no union delegation, under 50 workers) to the sectoral flexible-week regime.","evidenceIds":["e1"]},"action":{"text":"Annexes to the act the register of observations kept available to the workers during the consultation period, a copy of the normal working schedules applied in the company and a copy of the document listing the schedules that may be applied under the sectoral flexible week, and certifies on honour that the declaration is true and complete.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"limitations":["Research package rq-b01ac7fe042824f613ca5a957e94f5f0. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 22 December 2005 on working-time organisation (78810/CO/124), in force 1 January 2006 for an indefinite period (Art. 58). The assigned passages are the model adhesion forms annexed to it (Art. 40 § 1); the forms mirror operative Articles 13-52 and are templates, not separate rules. No royal decree making it generally binding is among the archived sources (searched docs/legal-knowledge/generated/sources/ for decrees naming this agreement), so its binding status beyond the signatory organisations and their members was not verified.","Later PC 124 agreements archived in the repository amend this CAO (12 June 2014 and 26 June 2023, notably Art. 53bis and Art. 54); whether the sectoral flexible-week (9 h) and 10 h regimes, their forms and the approval procedure are still applied in this form was not verified.","Art. 40 § 4 (schedules document) and Art. 42 (consultation register, 8 days) are operative provisions outside this package, read as context.","This proposition is based on the annexed model form; the corresponding article of the main 2005 agreement is covered by proposition lk-d445b94b-bfe1-4c69-9563-b626e44319d0, which should be read together with this one.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 10, Art. 40."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-a416e801-8d78-4757-b7c6-e2abd361665f

- inputSha256: `efcac93f899245708782f259c0e2ae8b2b3247b994caf21542b8f30fbdf619dc`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-5b77162bfc7da18e4d89a2bc (context), pc124-cao-2005-12-22-working-time/p-47718499be6e106598612797 (cited), pc124-cao-2005-12-22-working-time/p-163b043f0fe9e6f24d81a87f (context), pc124-cao-2005-12-22-working-time/p-a29b2327e3041d1a70a4158a (cited), pc124-cao-2005-12-22-working-time/p-aa71a0d004c830cdef6ce7f9 (cited), pc124-cao-2005-12-22-working-time/p-7f91a79682ca0a0caf4dd2b9 (context), pc124-cao-2005-12-22-working-time/p-e1297cc310db6995d5e095e5 (context), pc124-cao-2005-12-22-working-time/p-4717ae0f5e3fd94d283e4f3b (cited), pc124-cao-2005-12-22-working-time/p-bd1cb24781e116e67b1232a0 (context), pc124-cao-2005-12-22-working-time/p-40b659c68b8696254e2e6fc6 (context), pc124-cao-2005-12-22-working-time/p-6659d7a48c2b2e4415c92d90 (cited), pc124-cao-2005-12-22-working-time/p-8d43180c1e291ba7b813dab0 (context), pc124-cao-2005-12-22-working-time/p-4086460974e7c83b50a0f149 (context), pc124-cao-2005-12-22-working-time/p-d4115ea9d46aa56f7158a392 (context), pc124-cao-2005-12-22-working-time/p-a69b4039acd31f4d4a276269 (cited), pc124-cao-2005-12-22-working-time/p-a3dc2c4bcb7313d4faed831d (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a416e801-8d78-4757-b7c6-e2abd361665f","kind":"obligation","title":"PC 124 flexible-regime adhesion documents are sent in duplicate for approval by the Restricted Committee","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-47718499be6e106598612797","quote":"Cette convention d'adhésion dûment complétée, datée et signée doit être envoyée en double"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-47718499be6e106598612797","quote":"exemplaire (original et copie certifiée conforme par l'employeur), pour approbation par le"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-aa71a0d004c830cdef6ce7f9","quote":"Cet acte d'adhésion dûment complété, daté et signé doit être envoyé en double exemplaire"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4717ae0f5e3fd94d283e4f3b","quote":"approbation par le Comité restreint de la Commission paritaire de la Construction,"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6659d7a48c2b2e4415c92d90","quote":"(original et copie certifiée conforme par l'employeur), pour approbation par le Comité restreint"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a29b2327e3041d1a70a4158a","quote":"Cette convention est conclue sous réserve d'approbation par le Comité restreint de la"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"45, la convention d'adhésion ou l'acte d'adhésion"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"est considéré comme ayant été approuvé."},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"actor":{"text":"PC 124 employer adhering to the sectoral 10-hours-a-day or flexible-week regime.","evidenceIds":["e1","e3"]},"action":{"text":"Must send the completed, dated and signed adhesion act or collective adhesion agreement in two copies (original and a copy certified by the employer) to the President of the PC 124 joint committee for approval by the Restricted Committee; the agreement is concluded subject to that approval.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"timing":[{"text":"If the Restricted Committee takes no decision within the Art. 45 time limit, the act or agreement is deemed approved.","evidenceIds":["e7","e8"]}],"limitations":["Research package rq-b01ac7fe042824f613ca5a957e94f5f0. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 22 December 2005 on working-time organisation (78810/CO/124), in force 1 January 2006 for an indefinite period (Art. 58). The assigned passages are the model adhesion forms annexed to it (Art. 40 § 1); the forms mirror operative Articles 13-52 and are templates, not separate rules. No royal decree making it generally binding is among the archived sources (searched docs/legal-knowledge/generated/sources/ for decrees naming this agreement), so its binding status beyond the signatory organisations and their members was not verified.","Later PC 124 agreements archived in the repository amend this CAO (12 June 2014 and 26 June 2023, notably Art. 53bis and Art. 54); whether the sectoral flexible-week (9 h) and 10 h regimes, their forms and the approval procedure are still applied in this form was not verified.","Art. 45-46 (six-week decision period, deemed approval) are cited from passages outside this package as context. The forms give a postal address for the joint committee president; it is not reproduced here and may have changed.","This proposition is based on the annexed model form; the corresponding article of the main 2005 agreement is covered by proposition lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09, which should be read together with this one.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 10, Art. 46."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5

- inputSha256: `cb7e1b95a33b1a272b2466f0b070b29016ca18408d618f9dfe01919a27d96b2c`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-a232d4e72596bde805b2a7f4 (context), pc124-cao-2005-12-22-working-time/p-7ac16626269c7f53667b9015 (cited), pc124-cao-2005-12-22-working-time/p-5b77162bfc7da18e4d89a2bc (cited), pc124-cao-2005-12-22-working-time/p-47718499be6e106598612797 (context), pc124-cao-2005-12-22-working-time/p-d874513d79c7468c0ea331da (context), pc124-cao-2005-12-22-working-time/p-42154030743bdcc3497292b8 (cited), pc124-cao-2005-12-22-working-time/p-b4b1c82fa2a54687445ae37b (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5","kind":"obligation","title":"PC 124 sectoral flexible week: employer undertakings in the adhesion act, including monthly performance statements to the FBZ","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7ac16626269c7f53667b9015","quote":"de wettelijke regeling van de flexibele arbeidsweek (art. 20 bis van de wet"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7ac16626269c7f53667b9015","quote":"het tewerkstellingspeil in de ondememing te behouden tijdens de"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7ac16626269c7f53667b9015","quote":"de maandelijkse prestatiestaat9 op te maken en elke maand op te sturen"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7ac16626269c7f53667b9015","quote":"naar het Fonds voor Bestaanszekerheid van de Werkiieden uit het"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b77162bfc7da18e4d89a2bc","quote":"op vraag van het Fonds voor Bestaanszekerheid van de Werkiieden uit het"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b77162bfc7da18e4d89a2bc","quote":"waardoor het Fonds de toekenning van de inhaalrust kan controleren;"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b77162bfc7da18e4d89a2bc","quote":"goedgekeurde toetredingsakte bij het arbeidsreglement van de"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-42154030743bdcc3497292b8","quote":"à ne pas appliquer, pendant la durée de validité du présent acte"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-42154030743bdcc3497292b8","quote":"à établir les états mensuels de prestations9 et à communiquer ceux-ci"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-42154030743bdcc3497292b8","quote":"chaque mois au Fonds de Sécurité d'Existence des ouvriers de la"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7ac16626269c7f53667b9015","quote":"de sectorale regeling van de flexibele arbeidsweek toe te passen"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"actor":{"text":"PC 124 employer signing the adhesion act to the sectoral flexible-week (9 hours a day) regime.","evidenceIds":["e11","e8"]},"action":{"text":"Undertakes, for the validity of the act, not to apply the statutory flexible week (Labour Act Art. 20bis), to maintain the employment level, to draw up the monthly performance statement and send it every month to the Fund for Security of Subsistence of construction workers (FBZ/FSE), to provide the Fund on request with further information and supporting documents to check the compensatory rest, and to attach the approved act to the work rules.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"timing":[{"text":"Monthly performance statements are sent every month.","evidenceIds":["e3","e9","e10"]}],"limitations":["Research package rq-b01ac7fe042824f613ca5a957e94f5f0. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 22 December 2005 on working-time organisation (78810/CO/124), in force 1 January 2006 for an indefinite period (Art. 58). The assigned passages are the model adhesion forms annexed to it (Art. 40 § 1); the forms mirror operative Articles 13-52 and are templates, not separate rules. No royal decree making it generally binding is among the archived sources (searched docs/legal-knowledge/generated/sources/ for decrees naming this agreement), so its binding status beyond the signatory organisations and their members was not verified.","Later PC 124 agreements archived in the repository amend this CAO (12 June 2014 and 26 June 2023, notably Art. 53bis and Art. 54); whether the sectoral flexible-week (9 h) and 10 h regimes, their forms and the approval procedure are still applied in this form was not verified.","The Dutch quotes come from the annexed Dutch adhesion act and the French ones from the French act for the same regime. The content of the monthly performance statement is set by Art. 52 (identity, extra hours worked, recovered and outstanding, dates and reasons of rest days), read as context outside this package. Current FBZ/FSE reporting channels and deadlines were not verified; under Art. 22 (read as context) the Fund's board sets the deadlines and modalities of the monthly communication. Overlap: existing proposition lk-b9f52ff1-9433-4230-af34-ef4c5945fe34 records the statutory-flexible-week, monthly-statement and information undertakings from the model forms; the employment-level and work-rules undertakings are added here.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 10."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-b9f52ff1-9433-4230-af34-ef4c5945fe34

- inputSha256: `6daea04b91141768c3ac7d434746d3a79a7e873842698bc729c40ec072bfc47a`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-38e43ef97449a22d00ab782e (context), pc124-cao-2005-12-22-working-time/p-1849c5baf5d6db235754f039 (cited), pc124-cao-2005-12-22-working-time/p-54ec1d8e8e9b75c45aece36f (context), pc124-cao-2005-12-22-working-time/p-cf7c66e1a3dbc376f16d5cdb (cited), pc124-cao-2005-12-22-working-time/p-d86577e0f8f7fcf818ce6c9e (context), pc124-cao-2005-12-22-working-time/p-d9f099b91c976447a678d7f0 (context), pc124-cao-2005-12-22-working-time/p-e2db08d34282da7902190d11 (cited), pc124-cao-2005-12-22-working-time/p-d050abf11ea8d4ea91c1eae8 (context), pc124-cao-2005-12-22-working-time/p-3ba15eca58d433cf80044346 (cited), pc124-cao-2005-12-22-working-time/p-54cefeb0979dbce8e3a684c4 (context), pc124-cao-2005-12-22-working-time/p-c9f442b0abdf03a5b4927ceb (cited), pc124-cao-2005-12-22-working-time/p-a1d4109a1c083e9bbf7cac51 (context), pc124-cao-2005-12-22-working-time/p-6b2e66618321392ca760a658 (cited), pc124-cao-2005-12-22-working-time/p-d9c290d7377fcd5f6a5c021c (cited), pc124-cao-2005-12-22-working-time/p-66f7e95f05c931c4d4ca0790 (cited), pc124-cao-2005-12-22-working-time/p-a232d4e72596bde805b2a7f4 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b9f52ff1-9433-4230-af34-ef4c5945fe34","kind":"reference","title":"PC 124 working-time CAO 2005 annex: model adhesion agreement and act to the 9-hour-day flexible week, including monthly sending of performance statements to the Fund","actor":{"text":"PC 124 undertaking adhering to the sector flexible week (9 hours a day) by collective adhesion agreement or, for small undertakings without union delegation, by adhesion act.","evidenceIds":["e1","e3","e13","e16"]},"action":{"text":"The model forms record the regime (weekly time up to +5 hours; at most one extra hour a day above the normal daily time; 40-hour average kept only through paid rest days; extra hours paid when the rest is granted) and the employer's undertakings not to apply the statutory flexible week of art. 20bis Labour Act, to draw up monthly performance statements and send them every month to the construction workers' Fund (Fonds voor Bestaanszekerheid), and to provide supporting information on the Fund's request so it can check the rest days.","evidenceIds":["e4","e5","e6","e7","e9","e10","e11","e14","e15"]},"conditions":[{"text":"Sent in duplicate (original and certified copy) for approval by the restricted committee; the collective agreement is signed by the representative unions; the act is only for undertakings under 50 workers without delegation.","evidenceIds":["e1","e2","e3","e16"]}],"timing":[{"text":"12-month reference period stated in the form; validity at least one, possibly two, 12-month application periods.","evidenceIds":["e8","e12"]}],"quantities":[{"text":"+5 hours a week; +1 hour a day.","evidenceIds":["e4","e5","e15"]}],"limitations":["Research package rq-e4ff7df2c21778288b7252d8e79cad91. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). No royal decree making it generally binding is in the archived sources, so its binding force beyond the signatory organisations and their members was not verified. In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","The model forms are annexes to the CAO (layout extraction, single-column Dutch text). A model form restates the CAO and is not an independent legal source; where it adds an element not found in the CAO body (noted below) that element's status is uncertain.","The monthly sending of performance statements to the Fund matches art. 22 of the CAO (Fund sets deadlines and modalities, not read here; Fund now Constructiv). Not every assigned form passage is quoted: the 9-hour act's rest-day and payment wording repeats the agreement. Later PC 124 agreements amend this CAO. Of those archived, the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; neither changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); it does not make the CAO of 22 December 2005 itself generally binding. Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1849c5baf5d6db235754f039","quote":"Deze toetredingsovereenkomst moet behoorlijk ingevuld, gedateerd en ondertekend, in"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1849c5baf5d6db235754f039","quote":"dubbel exemplaar (origineel en een door de werkgever voor eensluidend verklaarde kopie),"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf7c66e1a3dbc376f16d5cdb","quote":"Deze overeenkomst moet worden ondertekend door een vertegenwoordiger van elk van de vakorganisaties die"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e2db08d34282da7902190d11","quote":"1. Mag de normale wekelijkse arbeidsduur van 40 uur met maximaal 5 uur worden"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e2db08d34282da7902190d11","quote":"ten belope van maximum één bijkomend uur per dag4."},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e2db08d34282da7902190d11","quote":"3. Wordt de gemiddelde wekelijkse arbeidsduur van 40 uur op jaarbasis nageleefd door"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e2db08d34282da7902190d11","quote":"Het loon voor de bijkomende uren wordt betaald op het ogenblik dat de inhaalrust wordt"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-3ba15eca58d433cf80044346","quote":"Artikel 7. De période van 12 maanden waarbinnen de gemiddelde wekelijkse arbeidsduur"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9f442b0abdf03a5b4927ceb","quote":"1. de wettelijke regeling van de flexibele arbeidsweek (art. 20bis van de wet van 16/03/1971)"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9f442b0abdf03a5b4927ceb","quote":"3. de maandelijkse prestatiestaten6 op te maken en elke maand op te sturen naar het Fonds"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9f442b0abdf03a5b4927ceb","quote":"4. op vraag van het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6b2e66618321392ca760a658","quote":"tweede toepassingsperiode van 12 maanden kan worden toegepast"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d9c290d7377fcd5f6a5c021c","quote":"• In toepassing van de sectorale regeling van de flexibele arbeidsweek"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d9c290d7377fcd5f6a5c021c","quote":"nageleefd doortoekenning van betaalde rustdagen."},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-66f7e95f05c931c4d4ca0790","quote":"D.w.z. één uur meer dan de in het arbeidsreglement vermelde normale dagelijkse arbeidsduur."},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d9c290d7377fcd5f6a5c021c","quote":"Dit model van toetredingsakte kan slechts worden gebruikt door de bouwondernemingen die minder dan 50"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e17"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 10, Art. 1, Art. 5, Art. 7, Art. 9."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f7267aaa-4d51-433a-84a9-945468ee851d

- inputSha256: `f970c95afdf0db662130814b3e32fe9e84cb03871e1b1ffd5f25fb807c74f031`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-8d43180c1e291ba7b813dab0 (context), pc124-cao-2005-12-22-working-time/p-0a89fd782f07537666431001 (cited), pc124-cao-2005-12-22-working-time/p-d874513d79c7468c0ea331da (context), pc124-cao-2005-12-22-working-time/p-ac96c6fd42bc4b2bc5562810 (context), pc124-cao-2005-12-22-working-time/p-c32737637b3f1b2b4519b300 (cited), pc124-cao-2005-12-22-working-time/p-5c90e93e41e1fa77bf18743b (cited), pc124-cao-2005-12-22-working-time/p-e5d66ea11cd43200b45c0dd7 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7267aaa-4d51-433a-84a9-945468ee851d","kind":"financial","title":"PC 124 sectoral flexible week: extra hours paid at the normal hourly rate when the rest days are granted","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-0a89fd782f07537666431001","quote":"Les heures complémentaires sont rémunérées au taux normal du salaire"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-0a89fd782f07537666431001","quote":"horaire de l'ouvrier concerné. La rémunération de ces heures"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"est payée au moment de l'octroi des jours com-"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5c90e93e41e1fa77bf18743b","quote":"être payée au plus tard au premier jour de paie qui"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"Article 49. Les heures complémentaires du crédit"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"hebdomadaire visé aux articles 16 ou 30 sont"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"rémunérées au taux normal du salaire horaire de"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"plets de repos visés aux articles 17 ou 32, § 2 et 3."},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"actor":{"text":"PC 124 employer applying the sectoral flexible-week regime.","evidenceIds":["e1"]},"action":{"text":"Pays the extra hours of the weekly credit at the worker's normal hourly rate, at the time the full compensatory rest days are granted (art. 49; the annexed model form repeats it). Art. 49 covers the weekly credit of art. 16 (flexible week) and of art. 30 (10-hours-a-day regime), with rest days under art. 17 or art. 32 §§ 2-3.","evidenceIds":["e5","e6","e7","e8","e1","e2","e3"]},"conditions":[{"text":"The provisions of the agreement apply only to the workers referred to in art. 1 (PC 124 blue-collar workers) who are employed full-time (art. 5, context).","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"If the rest cannot be granted before the employment contract ends, the extra hours are paid at the latest on the first pay day after the end of the contract (operative Art. 50, context).","evidenceIds":["e4"]}],"limitations":["Research package rq-b01ac7fe042824f613ca5a957e94f5f0. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 22 December 2005 on working-time organisation (78810/CO/124), in force 1 January 2006 for an indefinite period (Art. 58). The assigned passages are the model adhesion forms annexed to it (Art. 40 § 1); the forms mirror operative Articles 13-52 and are templates, not separate rules. No royal decree making it generally binding is among the archived sources (searched docs/legal-knowledge/generated/sources/ for decrees naming this agreement), so its binding status beyond the signatory organisations and their members was not verified.","Later PC 124 agreements archived in the repository amend this CAO (12 June 2014 and 26 June 2023, notably Art. 53bis and Art. 54); whether the sectoral flexible-week (9 h) and 10 h regimes, their forms and the approval procedure are still applied in this form was not verified.","Only the beginning of the payment sentence is in the assigned passage; Art. 49 and Art. 50 are outside this package and cited as context. No overtime premium is stated for these extra hours; this is not a statement about overtime under the Labour Act.","The operative rule is art. 49 of the main 2005 agreement (passage p-c32737637b3f1b2b4519b300), now quoted; the annexed model form (e1-e2) repeats it. Proposition lk-e9907407-788a-417b-97f1-497f36eb6fc8 covers art. 50 (payment at the latest on the first pay day after the contract ends), which is the exception stated here, and should be read together with this one.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","LR5 improvement 2026-12-11: added the scope of art. 5 (passage p-4cbccd595557cf3aa1728443, context): the provisions of the agreement apply only to the art. 1 workers employed full-time. Art. 5 covers all provisions of the agreement and is not changed by the archived amending agreements of 8 October 2009, 12 June 2014 and 26 June 2023.","LR5 improvement 2026-12-11: art. 49 quoted as the primary evidence (it also covers the 10-hours-a-day credit of art. 30), and the cross-reference to lk-e9907407 corrected to art. 50.","LR5 improvement 2026-12-11: the FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-en; guidance, not law; latest modification 13/10/2026; passages p-7a8c3d24f71275b4942f1c09 and p-f0e8a44a011b49a422cf011f) lists this agreement as 'CLA of 22 December 2005 (78810) (R.D.24/09/2006 - B.O.G.15/12/2006)', i.e. as made generally binding by a royal decree of 24 September 2006 (Belgian Official Gazette 15 December 2006). That decree is not archived and was not read, so binding force beyond the signatory organisations and their members remains unverified."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 10, Art. 49, Art. 50, Art. 5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-dc71afc9-dcf8-4124-b83e-682be982db41

- inputSha256: `619c0879009af1e511c0496ce7d3dc91bc1dc5673636cb9f71ade63bb986748c`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-b153d12455d58d2ada9e42d9 (context), pc124-cao-2005-12-22-working-time/p-6c388900dec589d2c7826aa3 (cited), pc124-cao-2005-12-22-working-time/p-8f4ee4c3eddcd42a66f77c33 (context), pc124-cao-2005-12-22-working-time/p-63d3123d63bc90c984f5ded3 (cited), pc124-cao-2005-12-22-working-time/p-48b823c28ee12ee5dd86147b (cited), pc124-cao-2005-12-22-working-time/p-ff4fab2d9dc9040a3b4f4f8e (context), pc124-cao-2005-12-22-working-time/p-5e30c0204028d7a496562ce2 (context), pc124-cao-2005-12-22-working-time/p-5b4bec81a6f29b54a9e07fb5 (cited), pc124-cao-2005-12-22-working-time/p-ea9a12fc8486400494fa0966 (context), pc124-cao-2005-12-22-working-time/p-8afbcd50ed5009305b0cc396 (context), pc124-cao-2005-12-22-working-time/p-cf2f751f43d0143cd8c7a445 (cited), pc124-cao-2005-12-22-working-time/p-754ec217d2a1f4ba5a2c3ba9 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-6659d7a48c2b2e4415c92d90 (context), pc124-cao-2005-12-22-working-time/p-8d43180c1e291ba7b813dab0 (cited), pc124-cao-2005-12-22-working-time/p-0a89fd782f07537666431001 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc71afc9-dcf8-4124-b83e-682be982db41","kind":"threshold","title":"PC 124 working-time CAO 2005 arts. 13 and 16: sector flexible week — weekly time up to 5 hours above 40, at most 1 extra hour a day Monday to Friday","actor":{"text":"Employer of a PC 124 undertaking that has joined the sector flexible-week regime (9 hours a day) under chapter 6 of the CAO.","evidenceIds":["e5","e13"]},"action":{"text":"May adapt the normal weekly working time (40 hours, art. 8) to production needs by increasing it by at most 5 hours; the weekly credit of extra hours is used Monday to Friday, at most 1 hour a day above the daily working time in the work rules. The regime's stated purpose (art. 13) is to reduce temporary-unemployment days and overtime through flexible schedules; this purpose is not a condition of its use.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"conditions":[{"text":"Applies only after the employer has joined the sector regime under chapter 6; using it implies giving up the general flexible-week regime of art. 20bis Labour Act for the application period (art. 15).","evidenceIds":["e13","e14"]},{"text":"The provisions of the agreement apply only to the workers referred to in art. 1 (PC 124 blue-collar workers) who are employed full-time (art. 5, context).","evidenceIds":["e18","e19","e20"]}],"timing":[{"text":"CAO in force 1 January 2006.","evidenceIds":["e15"]}],"quantities":[{"text":"Normal week 40 hours over Monday to Friday; credit up to +5 hours a week, at most +1 hour a day.","evidenceIds":["e8","e10","e12","e16","e17"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). No royal decree making it generally binding is in the archived sources, so its binding force beyond the signatory organisations and their members was not verified. In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; neither changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); it does not make the CAO of 22 December 2005 itself generally binding. Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Arts. 8, 15 and 20 (e12-e14) are context passages. The extra hours are compensated by rest days (separate proposition) and paid at the normal hourly rate when the rest is granted (art. 49, not in the package). Evidence e16-e17 quotes the French-language model adhesion act(s) annexed to the CAO (single-column pages), not the Dutch column.","LR5 improvement 2026-12-11: added the scope of art. 5 (passage p-4cbccd595557cf3aa1728443, context): the provisions of the agreement apply only to the art. 1 workers employed full-time. Art. 5 covers all provisions of the agreement and is not changed by the archived amending agreements of 8 October 2009, 12 June 2014 and 26 June 2023.","LR5 improvement 2026-12-11: the art. 13 objective moved from the conditions to the action, as a statement of purpose rather than a prerequisite.","LR5 improvement 2026-12-11: the FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-en; guidance, not law; latest modification 13/10/2026; passages p-7a8c3d24f71275b4942f1c09 and p-f0e8a44a011b49a422cf011f) lists this agreement as 'CLA of 22 December 2005 (78810) (R.D.24/09/2006 - B.O.G.15/12/2006)', i.e. as made generally binding by a royal decree of 24 September 2006 (Belgian Official Gazette 15 December 2006). That decree is not archived and was not read, so binding force beyond the signatory organisations and their members remains unverified."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6c388900dec589d2c7826aa3","quote":"Artikel 13. De sectorale regeling van de flexibele"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6c388900dec589d2c7826aa3","quote":"vermindering van het aantal dagen tijdelijke werk-"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6c388900dec589d2c7826aa3","quote":"loosheid en de beperking van de overuren, door"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6c388900dec589d2c7826aa3","quote":"een flexibele aanpassing van de uurregelingen."},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"regeling van de flexibele arbeidsweek mag de"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"werkgever de bij artikel 8 bedoelde wekelijkse"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"productie door deze wekelijkse duur met maximum"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"5 uur te verhogen"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"uren wordt gebruikt in de loop van maandag tôt"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"vrijdag, ten beloop van maximaal 1 uur per dag ten"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"opzichte van de in het arbeidsreglement voorziene"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b4bec81a6f29b54a9e07fb5","quote":"vastgesteld op 40 uren en is verdeeld over de"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf2f751f43d0143cd8c7a445","quote":"sectorale regeling is toegetreden volgens de pro-"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-63d3123d63bc90c984f5ded3","quote":"wordt gedaan van de toepassing van de in artikel"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8d43180c1e291ba7b813dab0","quote":"augmentée à concurrence d'un nombre maximum de 5 heures."},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8d43180c1e291ba7b813dab0","quote":"complémentaire par jour au maximum5."},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e21"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 13, Art. 16, Art. 8, Art. 20, Art. 15, Art. 58, Art. 10, Art. 5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce

- inputSha256: `796864abba749853b9f677ab2015c15928d0104c761988446fc51e4136c353d2`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-48b823c28ee12ee5dd86147b (context), pc124-cao-2005-12-22-working-time/p-ff4fab2d9dc9040a3b4f4f8e (cited), pc124-cao-2005-12-22-working-time/p-7926c6e52eb96b8d735a488d (cited), pc124-cao-2005-12-22-working-time/p-b699af3c3138ed6b484961c7 (cited), pc124-cao-2005-12-22-working-time/p-e6c928bee848122efab82903 (cited), pc124-cao-2005-12-22-working-time/p-f9067ba0ac580f4270931905 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-8afbcd50ed5009305b0cc396 (context), pc124-cao-2005-12-22-working-time/p-cf2f751f43d0143cd8c7a445 (cited), pc124-cao-2005-12-22-working-time/p-754ec217d2a1f4ba5a2c3ba9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce","kind":"obligation","title":"PC 124 working-time CAO 2005 arts. 17-18: flexible week — one paid rest day per 8 extra hours, granted on bad-weather or economic-shortage days, on a normal working day","actor":{"text":"Employer applying the PC 124 sector flexible-week regime.","evidenceIds":["e1","e2"]},"action":{"text":"Must compensate the extra hours with full paid rest days, one rest day per 8 extra hours worked, granted to the workers concerned as soon as one or more bad-weather days or a period of lack of work for economic reasons occurs that, without the rest days, would have justified temporary unemployment.","evidenceIds":["e1","e2","e3","e5","e6","e7","e8","e14"]},"conditions":[{"text":"The sector flexible-week regime applies only after the employer has acceded to it under the procedures and rules of chapter 6 (art. 20).","evidenceIds":["e16","e17"]},{"text":"The rest day must fall on a day on which the worker would normally have worked had there been no compensatory rest.","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"Rest may be granted at other times only when the internal limit of 65 hours (art. 26bis Labour Act) is reached, or when the bad-weather/economic days are insufficient to absorb the balance before the end of the 12-month period (art. 17 § 3, context).","evidenceIds":["e12","e13"]}],"timing":[{"text":"Within the uninterrupted 12-month period of art. 48; CAO in force 1 January 2006.","evidenceIds":["e4","e15"]}],"quantities":[{"text":"One rest day per 8 extra hours.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). No royal decree making it generally binding is in the archived sources, so its binding force beyond the signatory organisations and their members was not verified. In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; neither changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); it does not make the CAO of 22 December 2005 itself generally binding. Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Art. 17 §§ 1 and 3 (e1, e12, e13) lie outside research package rq-9e1edc5299b4526ed466fff784e030a6 and were read as context there; art. 17 § 2 (e2-e8, e14) and art. 18 (e9-e11) are in it, and art. 58 (e15) comes from another research package. All are cited as evidence here. Art. 19 keeps the internal limit of 130 hours of the CAO of 29 September 2005 (not read); that CAO was repealed from 1 January 2014 by art. 14, § 3, of the archived CAO of 12 June 2014, which sets its own art. 26bis limits, so the reference in art. 19 is outdated. This links weather records to rest-day planning: on a qualifying bad-weather day a flexible-week company grants a rest day instead of temporary unemployment while extra hours remain; Flie does not make that choice. The 65 hours is the wording of this 2005 agreement: the current text of art. 26bis of the Labour Act in the saved copy (source labour-act-1971) sets the internal limit of § 1bis at 143 hours since 1 February 2017 and keeps 65 hours only in § 3 for the cases of arts. 25 and 26 § 2, so which limit applies to this regime today was not checked.","LR5 improvement 2026-12-10: the note on cited and context passages was made precise (non-material).","LR5 improvement 2026-12-10: the accession condition of art. 20 (e16, e17) was added; chapter 6 procedures were not read."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ff4fab2d9dc9040a3b4f4f8e","quote":"toekenning van volledige betaalde rustdagen."},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"§ 2. De compensatie gebeurt door één inhaalrust-"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"dag per 8 bijkomende uren die werden gepres-"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"12 maanden, bedoeld in artikel 48, zodra:"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"• één of meerdere dagen slecht weer voor-"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"geweest, de tijdelijke werkloosheid van deze"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"• zich een période van gebrek aan werk om"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"economische redenen aandient die, indien er"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e6c928bee848122efab82903","quote":"Artikel 18. De bij artikel 17 bedoelde inhaalrust"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e6c928bee848122efab82903","quote":"moet samenvallen met een dag waarop de"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e6c928bee848122efab82903","quote":"arbeider normaal zou hebben gewerkt indien deze"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b699af3c3138ed6b484961c7","quote":"• de interne limiet van 65 uren, bedoeld in artikel"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b699af3c3138ed6b484961c7","quote":"van bijkomende uren weg te werken vôôr het"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"teerd. Zij moet aan de betrokken arbeiders worden"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf2f751f43d0143cd8c7a445","quote":"bedoeld in artikel 1, nadat de werkgever tôt de"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf2f751f43d0143cd8c7a445","quote":"sectorale regeling is toegetreden volgens de pro-"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e18"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 17, Art. 18, Art. 58, Art. 20."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-472177b1-5745-472f-8c18-e28503b45327

- inputSha256: `341e6d0069f50b8e30edcb915bbdeba9d2b6ad7d26ad2b4d69434581ee81320a`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-9e5c380e537fdd7d0cda8e32 (context), pc124-cao-2005-12-22-working-time/p-73f1eeec877514a8e9d0d2fd (cited), pc124-cao-2005-12-22-working-time/p-b543c1443ba151e40d603f3d (context), pc124-cao-2005-12-22-working-time/p-82bd36769174aa201a3c34f4 (context), pc124-cao-2005-12-22-working-time/p-8c330a15301832a74aa4225d (cited), pc124-cao-2005-12-22-working-time/p-eb8a7b0a5d5ba982bad2b183 (context), pc124-cao-2005-12-22-working-time/p-d9f1e383625c958076f7ca5f (cited), pc124-cao-2005-12-22-working-time/p-58c96fe1e2fed091cae853e3 (context), pc124-cao-2005-12-22-working-time/p-9d70c22a3c2340ed438e372c (cited), pc124-cao-2005-12-22-working-time/p-f27cd8df0f1f71210d8091e6 (cited), pc124-cao-2005-12-22-working-time/p-fc3845d3881dc957b4e4cdfe (cited), pc124-cao-2005-12-22-working-time/p-5883b88dd68573e1547e4829 (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (cited), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-472177b1-5745-472f-8c18-e28503b45327","kind":"reference","title":"PC 124 working-time CAO 2005 annex: model collective adhesion agreement to the 10-hour-day regime, including an eight-hour guaranteed wage","actor":{"text":"PC 124 undertaking (other than small undertakings without union delegation) adhering to the 10-hours-a-day regime by collective adhesion agreement, and the trade unions signing it.","evidenceIds":["e1","e2","e12"]},"action":{"text":"The model agreement records the regime (weekly time up to +10 hours; up to 2 extra hours a day above the normal daily time in the work rules; extra hours paid at the normal hourly rate when shorter schedules or compensatory rest are applied) and states that a wage of eight hours is guaranteed; the employer undertakes to keep monthly performance statements under art. 52.","evidenceIds":["e3","e4","e5","e6","e7","e11","e13"]},"conditions":[{"text":"Signed by the employer and union representatives (each union sitting in PC 124 and represented in the delegation, or at least two most representative unions without a delegation); sent in duplicate to the chair of PC 124 for approval by the restricted committee.","evidenceIds":["e2","e12","e14"]}],"timing":[{"text":"The form states its own start and end dates and the 12-month reference period; validity must cover at least one 12-month application period (footnote).","evidenceIds":["e8","e9","e10"]}],"quantities":[{"text":"+10 hours a week, +2 hours a day; eight-hour guaranteed wage.","evidenceIds":["e3","e4","e7"]}],"limitations":["Research package rq-e4ff7df2c21778288b7252d8e79cad91. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). No royal decree making it generally binding is in the archived sources, so its binding force beyond the signatory organisations and their members was not verified. In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","The model forms are annexes to the CAO (layout extraction, single-column Dutch text). A model form restates the CAO and is not an independent legal source; where it adds an element not found in the CAO body (noted below) that element's status is uncertain.","The phrase \"Een loon van acht uren wordt gegarandeerd\" appears in the model form (art. 5, point 5) but not in those words in the CAO body. The nearest body provision is art. 37: when the contract is suspended for incapacity for work, the guaranteed wage charged to the employer equals one fifth of the wage for the 40-hour week of art. 8 (that is, eight hours), and the same rule applies among others to the waiting day, short leave and public holidays. Whether the form sentence means only this, or also guarantees eight hours' pay on a shorter working day, and its binding force were not verified. Evidence e13 (art. 9 of the form) and e14 (address block) are context passages. Later PC 124 agreements amend this CAO. Of those archived, the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; neither changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); it does not make the CAO of 22 December 2005 itself generally binding. Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-73f1eeec877514a8e9d0d2fd","quote":"Artikel 2. Deze collectieve arbeidsovereenkomst is van toepassing op de onderneming"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-73f1eeec877514a8e9d0d2fd","quote":"overeenkomst worden ondertekend door een vertegenwoordiger van minstens 2 vakorganisaties die zitting"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8c330a15301832a74aa4225d","quote":"1. Mag de normale wekelijkse arbeidsduur van 40 uur met maximaal 10 uurworden"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8c330a15301832a74aa4225d","quote":"ten belope van maximum twee bijkomende uren per dag4."},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8c330a15301832a74aa4225d","quote":"5. Worden de bijkomende uren betaald aan het normale uurloon van de betrokken arbeider."},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8c330a15301832a74aa4225d","quote":"uurroosters toepast met een duur korter dan 40 uur en/of inhaalrust toekent. Een loon van"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8c330a15301832a74aa4225d","quote":"acht uren wordt gegarandeerd."},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d9f1e383625c958076f7ca5f","quote":"Artikel 7. De période van 12 maanden waarbinnen de gemiddelde wekelijkse arbeidsduur"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f27cd8df0f1f71210d8091e6","quote":"Artikel 10. Deze toetredingsovereenkomst treedt in werking op en"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f27cd8df0f1f71210d8091e6","quote":"De geldigheid van de toetredingsovereenkomst moet zo worden vastgesteld dat de regeling tenminste"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f27cd8df0f1f71210d8091e6","quote":"D.w z. twee uren meer dan de in het arbeidsreglement vermelde normale dagelijkse arbeidsduur."},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-fc3845d3881dc957b4e4cdfe","quote":"• Voor elk van de vakorqanisaties:"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-9d70c22a3c2340ed438e372c","quote":"2. de maandelijkse prestatiestaten6 op te maken conform artikel 52 van de collectieve"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a0583a6602a169e2ac122523","quote":"De Voorzitter van het Paritair Comité voor het Bouwbedrijf"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e15"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 2, Art. 5, Art. 7, Art. 10, Art. 9, Art. 58."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-b18f1288-1abf-4994-9411-b8616a268719

- inputSha256: `8045cd0a2f31f3e6f2bdad9ec4bc1731cacc3ed8c4238199985e98c6f6f7cd28`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-0f3516436078da9655d7fa8a (cited), fps-employment-posting-sheet-pc124-en/p-8f994aea36f0b3fb7f786498 (cited), fps-employment-posting-sheet-pc124-en/p-da3dbf7067a2ca7d7b5ae579 (cited), fps-employment-posting-sheet-pc124-en/p-9f688e26c6ad8890ce8c5ea4 (context), fps-employment-posting-sheet-pc124-en/p-b44440f33bf8ec0b7fe32e8f (cited), fps-employment-posting-sheet-pc124-en/p-719be04aa876464aca2df40d (cited), fps-employment-posting-sheet-pc124-en/p-aa030808effcd61b2fe65905 (context), fps-employment-posting-sheet-pc124-en/p-dac06528176c6ee3041c7ed8 (context), pc124-cao-2005-12-22-working-time/p-8afbcd50ed5009305b0cc396 (context), pc124-cao-2005-12-22-working-time/p-cf2f751f43d0143cd8c7a445 (cited), pc124-cao-2005-12-22-working-time/p-754ec217d2a1f4ba5a2c3ba9 (context), pc124-cao-2005-12-22-working-time/p-b0d2593af847ed46c9083ad6 (context), pc124-cao-2005-12-22-working-time/p-d5ababe5f83bce3283636483 (cited), pc124-cao-2005-12-22-working-time/p-8c773676840b4835506e28fe (context), pc124-cao-2005-12-22-working-time/p-d4115ea9d46aa56f7158a392 (context), pc124-cao-2005-12-22-working-time/p-a69b4039acd31f4d4a276269 (cited), pc124-cao-2005-12-22-working-time/p-a3dc2c4bcb7313d4faed831d (cited), pc124-cao-2005-12-22-working-time/p-b329a3d546e3e5d554a6434c (context), pc124-cao-2005-12-22-working-time/p-c9193ac3896d8796b5a6f5c2 (cited), pc124-cao-2005-12-22-working-time/p-13557efdf521117ee6a05f38 (context), pc124-cao-2005-12-22-working-time/p-8f4ee4c3eddcd42a66f77c33 (context), pc124-cao-2005-12-22-working-time/p-63d3123d63bc90c984f5ded3 (cited), pc124-cao-2005-12-22-working-time/p-48b823c28ee12ee5dd86147b (cited), pc124-cao-2005-12-22-working-time/p-491c64f5ab751b917871e70c (context), pc124-cao-2005-12-22-working-time/p-a20fc9ad7ae77bdaffa6e630 (cited), pc124-cao-2005-12-22-working-time/p-80a71aaa840cbd68dfb3dad1 (context), pc124-cao-2005-12-22-working-time/p-b86231c5b42aec4efa9d70cb (context), pc124-cao-2005-12-22-working-time/p-914ef690f303c9b0135d8c17 (cited), pc124-cao-2005-12-22-working-time/p-27762598926a4a6086a1fe8e (context), pc124-cao-2005-12-22-working-time/p-e5361f062f926b56d3ab0dac (cited), pc124-cao-2005-12-22-working-time/p-ac96c6fd42bc4b2bc5562810 (cited), pc124-cao-2005-12-22-working-time/p-ff4fab2d9dc9040a3b4f4f8e (cited), pc124-cao-2005-12-22-working-time/p-7926c6e52eb96b8d735a488d (cited), pc124-cao-2005-12-22-working-time/p-b699af3c3138ed6b484961c7 (cited), pc124-cao-2005-12-22-working-time/p-e6c928bee848122efab82903 (cited), pc124-cao-2005-12-22-working-time/p-f9067ba0ac580f4270931905 (context), fps-employment-posting-sheet-pc124-en/p-3f38561865cc3f8c9e2292f7 (context), pc124-cao-2005-12-22-working-time/p-c32737637b3f1b2b4519b300 (cited), pc124-cao-2005-12-22-working-time/p-5c90e93e41e1fa77bf18743b (cited), pc124-cao-2005-12-22-working-time/p-e5d66ea11cd43200b45c0dd7 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b18f1288-1abf-4994-9411-b8616a268719","kind":"exception","title":"PC 124 sectoral flexible week (CLA 78810 arts. 14-20 and 36-50): after accession and approval, the employer may raise the 40-hour week by up to 5 hours to meet production needs, at most 1 extra hour a day Monday to Friday; the 40-hour average over 12 months is kept by full paid rest days (one per 8 extra hours, granted as art. 17 prescribes); extra hours are paid at the normal rate when the rest days are granted","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-8f994aea36f0b3fb7f786498","quote":"Art. 16. By applying the sectorial regulation of the flexible working week, the employer may adjust the"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-8f994aea36f0b3fb7f786498","quote":"increase up to 5 hours."},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-8f994aea36f0b3fb7f786498","quote":"to Friday, extending the working hours up to 1 hour per day as compared to the daily working hours"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-da3dbf7067a2ca7d7b5ae579","quote":"Art. 17. § 1. Compliance with the weekly duration referred to in Article 8 shall be done by granting full"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-719be04aa876464aca2df40d","quote":"Art. 49. The additional hours of the week credit referred to in Art.16 or Art.30 shall be paid at the"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-719be04aa876464aca2df40d","quote":"The wage for these additional hours will be paid at the moment the full rest days are granted."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0f3516436078da9655d7fa8a","quote":"Art. 14. The sectorial regulation of flexible working week is an alternative to the scheme organized by"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf2f751f43d0143cd8c7a445","quote":"visées à l'article 1 e r , après que l'employeur ait"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf2f751f43d0143cd8c7a445","quote":"adhéré au régime sectoriel conformément aux"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d5ababe5f83bce3283636483","quote":"§ 4. L'employeur joint à son formulaire d'adhésion"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"est considéré comme ayant été approuvé."},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"En cas de refus motivé d'approbation dans le délai"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9193ac3896d8796b5a6f5c2","quote":"dans un délai de six semaines à"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-63d3123d63bc90c984f5ded3","quote":"semaine de travail flexible entraîne renonciation,"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-63d3123d63bc90c984f5ded3","quote":"régime général visé à l'article 12."},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"d'un contrat de travail à durée indéterminée ou"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"d'un contrat de travail pour un travail nettement"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"s'engage à maintenir le niveau de l'emploi dans"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a3dc2c4bcb7313d4faed831d","quote":"Article 47. § 1 e r . L'employeur joint les horaires de"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e5361f062f926b56d3ab0dac","quote":"§ 2. Les ouvriers sont préalablement informés, par"},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e5361f062f926b56d3ab0dac","quote":"la voie d'affichage dans les locaux de l'entreprise"},{"id":"e22","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"§ 2. La compensation s'opère à raison d'un jour de"},{"id":"e23","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"repos par tranche de 8 heures complémentaires"},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"mois visée à l'article 48 dès que survient:"},{"id":"e25","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"• une ou plusieurs journées d'intempéries qui, à"},{"id":"e26","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"• une période de manque de travail pour causes"},{"id":"e27","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b699af3c3138ed6b484961c7","quote":"§ 3. Le repos ne peut être octroyé à d'autres"},{"id":"e28","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b699af3c3138ed6b484961c7","quote":"• la limite interne de 65 heures visée à l'article"},{"id":"e29","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b699af3c3138ed6b484961c7","quote":"le solde d'heures complémentaires avant la fin"},{"id":"e30","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e6c928bee848122efab82903","quote":"17 doit coïncider avec un jour durant lequel"},{"id":"e31","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b44440f33bf8ec0b7fe32e8f","quote":"Art. 48. The average working week of 40 hours shall be observed over a continuous period of 12"},{"id":"e32","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b44440f33bf8ec0b7fe32e8f","quote":"so, the period is determined from 1 April to 31 March of the following year."},{"id":"e33","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"période est fixée du 1 e r avril au 31 mars de l'année"},{"id":"e34","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5c90e93e41e1fa77bf18743b","quote":"être payée au plus tard au premier jour de paie qui"},{"id":"e35","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"concurrence d'un nombre maximum de 5 heures."},{"id":"e36","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"du lundi au vendredi à raison d'une heure par jour"},{"id":"e37","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"rémunérées au taux normal du salaire horaire de"},{"id":"e38","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"semaine de travail flexible permet à l'employeur"},{"id":"e39","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"l'article 8 aux besoins de la production, en"},{"id":"e40","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ff4fab2d9dc9040a3b4f4f8e","quote":"de jours complets de repos rémunérés."},{"id":"e41","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"actor":{"text":"PC 124 employer applying the sectoral flexible working week (alternative to Labour Act article 20bis).","evidenceIds":["e1","e7"]},"action":{"text":"May adapt the 40-hour week of art. 8 to the needs of production by raising it by up to 5 hours; the week credit is used Monday to Friday, at most 1 hour a day above the daily hours in the work rules. Compliance with the art. 8 weekly duration is achieved by granting full paid rest days.","evidenceIds":["e1","e2","e3","e4","e35","e36","e38","e39","e40"]},"conditions":[{"text":"The regime applies only after the employer has acceded to it under the procedures of chapter 6 (art. 20): act of accession or joint accession agreement, with a document listing the schedules that may be applied (art. 40 § 4), approved by the Restricted Committee, which decides within six weeks of the complete file (extendable by two); without a decision in time the accession is deemed approved, after a reasoned refusal it does not count as made under the CLA (arts. 45-46).","evidenceIds":["e8","e9","e10","e11","e12","e13"]},{"text":"Using the sectoral flexible week means waiving, during the application period, the general flexible-week regime of Labour Act art. 20bis (arts. 14-15).","evidenceIds":["e7","e14","e15"]},{"text":"The workers concerned must be employed under an open-ended contract or a contract for clearly defined work (art. 36), and the firm undertakes to maintain its level of employment during the application period (art. 38).","evidenceIds":["e16","e17","e18"]},{"text":"The schedules are added to the work rules, which amends them for the application period, and the workers are informed beforehand, by posting in the firm's premises or on the sites, of the weekly schedule resulting from the use of the credit (art. 47).","evidenceIds":["e19","e20","e21"]}],"timing":[{"text":"One rest day per 8 extra hours worked, granted during the uninterrupted 12-month period of art. 48 as soon as one or more bad-weather days, or a period of lack of work for economic reasons, occur that would otherwise have justified temporary unemployment of these workers (art. 17 § 2).","evidenceIds":["e22","e23","e24","e25","e26"]},{"text":"Rest may be granted at other moments only if the internal limit of 65 hours referred to in Labour Act art. 26bis is reached, or the days of § 2 are insufficient to clear the balance of extra hours before the end of the 12-month period (art. 17 § 3).","evidenceIds":["e27","e28","e29"]},{"text":"The rest day must fall on a day on which the worker would normally have worked (art. 18).","evidenceIds":["e30"]},{"text":"The 40-hour average is respected over an uninterrupted period of 12 months whose start and end the employer sets in the application deed; failing that, 1 April to 31 March of the following year (art. 48).","evidenceIds":["e31","e32","e33"]},{"text":"If the rest cannot be granted before the employment contract ends, the extra hours are paid at the latest on the first pay day after the contract ends (art. 50).","evidenceIds":["e34"]}],"quantities":[{"text":"Up to 5 extra hours a week, at most 1 extra hour a day, Monday to Friday.","evidenceIds":["e2","e3","e35","e36"]},{"text":"Extra week-credit hours are paid at the normal hourly rate when the rest days are granted (art. 49).","evidenceIds":["e5","e6","e37"]}],"limitations":["Research packages rq-5b9b1c7013e48234863d6b173d10278e, rq-835b074f5a2367847f413d16aacefef8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-0f3516436078da9655d7fa8a.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Working-time organisation CLA of 22 December 2005 (78810), amended by CLAs of 8 October 2009 (96322) and 26 June 2023 (181723), as summarised on the sheet.","Application requires the procedures of the CLA (application deed, work rules), not detailed in these passages.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","LR5 improvement 2026-12-11: two independent reviews (package lp-f81bf31a3c3471a1617eaa29) found the kind 'obligation' wrong and the conditions missing. The kind is now 'exception' (the regime permits a derogation from the art. 8 weekly duration; the schema has no permission kind); the employer's duties are the rest days and payment. The conditions and timing of arts. 15, 17 §§ 2-3, 18, 20, 36, 38, 40 § 4, 45-48 and 50 are added from the deposited CLA of 22 December 2005 (78810/CO/124, pc124-cao-2005-12-22-working-time), and art. 16 now reads 'needs of production' instead of 'increased production'. The note that the application procedures are not detailed is superseded. The art. 17 § 3 reference to an internal limit of 65 hours is quoted as written; whether the later changes to Labour Act art. 26bis and CLA 123050 (91/143 hours) change that limit for this regime was not settled here. The monthly statements, Fund control and the employer's specific advantage (arts. 21-28, 51-52) are not part of this record; related records: lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-f7267aaa-4d51-433a-84a9-945468ee851d, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356, lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09. The royal decree of 24 September 2006 declaring CLA 78810 generally binding was not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e41"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 20, Art. 40, Art. 46, Art. 45, Art. 15, Art. 36, Art. 38, Art. 47, Art. 17, Art. 18, Art. 48, Art. 50, Art. 16, Art. 49."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### labour-act-1971 p-ad623f544f59068205dde56b (context by lk-afca372f-c806-48f4-b32d-699b4b24d3fd)

```text
Art. 20. § 1. De dagelijkse grens van de arbeidsduur kan op negen uren worden gebracht wanneer de arbeidstijdregeling per week een halve, een hele of meer dan een rustdag behalve de zondag, omvat.
§ 2. Ze kan op tien uren worden gebracht voor de werknemers die wegens de afstand van de werkplaats niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
Onder werknemers die niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren, wordt verstaan degenen die gedurende meer dan veertien uren moeten van huis zijn.
De berekening van de uren afwezigheid geschiedt vanaf de woon- of verblijfplaats op basis van de dienstregelingen der gemeenschappelijke vervoermiddelen die de werknemer ter beschikking staan.
De Koning kan de dagelijkse grens waarvan sprake in het eerste lid van deze paragraaf wijzigen. Hij kan eveneens de erin bepaalde regeling uitbreiden tot alle werknemers van een werf of van een werkplaats wanneer de meerderheid van de aldaar tewerkgestelde werknemers niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
```

### labour-act-1971 p-3187d811727ce7eb439c21fa (cited by lk-afca372f-c806-48f4-b32d-699b4b24d3fd; excerpt; retrieve the complete passage with source.passages)

```text
Art. 20bis.<W 1985-01-22/30, art. 76, 002> (§ 1. [1 De grenzen vastgesteld bij artikel 19 kunnen worden overschreden door middel van het arbeidsreglement of een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.]1
Het arbeidsreglement en, in voorkomend geval, de collectieve arbeidsovereenkomst vermelden ten minste :
1° [1 De gemiddelde wekelijkse arbeidsduur alsmede het aantal arbeidsuren dat moet worden gepresteerd over de referteperiode waarvan de duur een kalenderjaar bedraagt, tenzij een andere periode van twaalf opeenvolgende maanden wordt vastgesteld. Van deze referteperiode van een kalenderjaar of van een andere vastgestelde periode van twaalf opeenvolgende maanden, kan niet worden afgeweken, noch bij arbeidsreglement, noch bij collectieve arbeidsovereenkomst;]1
2° het aantal uren dat beneden of boven de dagelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd twee uren mogen overschrijden en zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;
3° het aantal uren dat beneden of boven de wekelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd vijf uren mogen overschrijden en zonder dat de wekelijkse arbeidsduur vijfenveertig uren mag overschrijden.
De nieuwe uurroosters die voortvloeien uit de toepassing van het eerste lid moeten het voorwerp uitmaken van een aanpassing van het arbeidsreglement overeenkomstig de beginselen van het tweede lid volgens de bepalingen van artikel 6, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1994-12-21/31, art. 78, 011; Inwerkingtreding : 02-01-1995>
§ 2. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomsten voorzien in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten komen als arbeidsduur in aanmerking voor de berekening van de arbeidsduur die over een jaar moet worden nageleefd.
§ 3. Bij de berekening van de jaarlijkse arbeidsduur wordt geen rekening gehouden met de overschrijdingen van de bij artikel 19 vastgestelde grenzen die voortvloeien uit de toepassing van artikel 26, § 1, 1° en 2°.
(§ 4. Het aantal arbeidsuren dat over een jaar moet worden gepresteerd kan ten belope van 65 uren per kalenderjaar worden overschreden in geval van toepassing van de artikelen 25 en 26, § 1, 3°.
Deze overschrijding kan enkel toegestaan worden door een in het paritair comité gesloten collectieve arbeidsovereenkomst, wanneer het niet mogelijk is om over te gaan tot bijkomende aanwervingen.) <W 1993-06-10/32, art. 10, 009; Inwerkingtreding : 10-07-1993>
----------
(1)<W 2017-03-05/03, art. 2, 038; Inwerkingtreding : 01-02-2017>
Art. 20bis/1. [1 § 1. Het arbeidsreglement, kan toestaan dat de dagelijkse grens van de arbeidsduur van een voltijdse werknemer op 9 en een half uur wordt gebracht indien hij zijn normale voltijdse prestaties verricht gedurende vier dagen per week. Indien de normale voltijdse arbeidsprestaties georganiseerd zijn op een manier waarbij de effectieve wekelijkse arbeidsduur 38 uren te boven gaat met een maximum van 40 uren, kan uitsluitend een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, toestaan dat voormelde dagelijkse grens gebracht wordt op een aantal uren gelijk aan de effectieve wekelijkse arbeidsduur gedeeld door vier voor de werknemer die zijn normale voltijdse prestaties verricht gedurende vier dagen per week.
De afwijking op de dagelijkse grens van de arbeidsduur bedoeld in het eerste lid kan slechts worden toegepast na het voorafgaandelijke schriftelijke verzoek van de werknemer en na het sluiten van de overeenkomst bedoeld in het vierde lid. Het verzoek heeft betrekking op een periode van maximum zes maanden en is hernieuwbaar.
Het verzoek van de werknemer, bedoeld in het tweede lid, of een afschrift erva
[... 2083 characters after]
```

### labour-act-1971 p-66070b577cdd04f21eae9bf8 (cited by lk-afca372f-c806-48f4-b32d-699b4b24d3fd)

```text
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in § 1, tweede lid, behalve om redenen die vreemd zijn aan het verzoek.
§ 3. De werknemer die in toepassing van dit artikel zijn normale voltijdse prestaties verricht gedurende vier dagen per week kan geen vrijwillige overuren presteren overeenkomstig artikel 25bis van deze wet op de andere dagen van de week.
§ 4. In afwijking van de artikelen 11 en 12 van voormelde wet van 8 april 1965, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling bedoeld in dit artikel, die het arbeidsreglement wijzigen, in het arbeids-reglement ingevoegd vanaf de registratie van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>
```

### labour-act-1971 p-c3741880a08baa1469c4a2ee (context by lk-afca372f-c806-48f4-b32d-699b4b24d3fd)

```text
Art. 20ter. [1 § 1. Een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, of het arbeidsreglement kan de invoering toelaten van een glijdend uurrooster dat de overschrijding van de bij artikel 19 vastgestelde grenzen toestaat.
Het glijdend uurrooster bevat vaste periodes waarbinnen de werknemer verplicht aanwezig en ter beschikking van de werkgever moet zijn in de zin van artikel 19 en variabele periodes waarbinnen de werknemer zelf het begin en het einde van zijn werkdag en van zijn pauzes kiest, zonder afbreuk te doen aan een effectieve arbeidsorganisatie.
§ 2. De collectieve arbeidsovereenkomst of, in voorkomend geval, het arbeidsreglement vermelden minstens :
1° de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de referteperiode die drie kalendermaanden bedraagt tenzij de collectieve arbeidsovereenkomst of het arbeidsreglement een andere duur bepaalt zonder evenwel een jaar te mogen overschrijden;
2° de uren van verplichte aanwezigheid van de werknemer in de onderneming, hierna genoemd de stamtijd;
3° de uren van de variabele periodes, hierna genoemd glijtijd, waarbinnen de werknemer zelf zijn aankomst, vertrek en pauzes bepaalt. De dagelijkse arbeidsduur kan negen uur niet overschrijden;
4° het aantal uren dat kan worden gepresteerd onder of boven de grens van de gemiddelde wekelijkse arbeidsduur vastgelegd in de onderneming zonder dat de wekelijkse arbeidsduur 45 uren mag overschrijden;
5° het aantal uren dat meer of minder werd gepresteerd dan de gemiddelde wekelijkse arbeidsduur en dat op het einde van de referteperiode het voorwerp kan uitmaken van een overdracht, zonder dat dit aantal hoger mag zijn dan twaalf uren.
De twaalf uren bedoeld in de bepaling onder 5° kunnen worden verhoogd bij collectieve arbeidsovereenkomst.
§ 3. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gelden als arbeidsduur voor de berekening van de arbeidsduur die moet worden gerespecteerd binnen de referteperiode; deze dagen worden gelijkgesteld rekening houdend met de gemiddelde dagelijkse arbeidsduur vermeld in het arbeidsreglement;
§ 4. De grenzen vastgesteld in § 2, 3° en 4°, kunnen worden overschreden in geval van toepassing van de artikelen 25, 25bis en 26.
Als de werknemer op het einde van de referteperiode meer of minder uren heeft gepresteerd dan de gemiddelde wekelijkse arbeidsduur als gevolg van het zich voordoen van een geval van overmacht die de werknemer verhindert om tijdens een deel van de referteperiode te werken, zal de recuperatie van deze uren kunnen gebeuren binnen de drie maanden die volgen op het einde van de referteperiode.
§ 5. Bij de toepassing van een glijdend uurrooster voorziet de werkgever in een systeem van tijdsopvolging dat voor elke betrokken werknemer volgende gegevens bevat :
- de identiteit van de werknemer;
- per dag de duur van zijn arbeidsprestaties;
- en wanneer het een deeltijdse werknemer met een vast werkrooster betreft, het begin en einde van zijn prestaties alsook zijn rustpauzes.
Het systeem van tijdsopvolging houdt deze gegevens bij gedurende de lopende referteperiode en kan worden geconsulteerd door elke werknemer die wordt tewerkgesteld op basis van een glijdend rooster, evenals door de ambtenaar aangewezen door de Koning.
De gegevens die opgetekend worden door het systeem van tijdsopvolging moeten bewaard worden gedurende een periode van vijf jaar na afloop van de dag waarop de gegevens betrekking hebben.
De werkgever zorgt ervoor dat de werknemer kennis kan nemen van het precieze aantal uren dat hij binnen de referteperiode bedoeld in § 2, 1°, op basis van een glijdend rooster, meer of minder heeft gepresteerd dan de gemiddelde wekelijkse arbeidsduur van het glijdend rooster.]1
----------
```

### labour-act-1971 p-24b8107523ffe4cde0dd8232 (context by lk-c2a07cea-bd53-4ccc-853c-c4f49ecbea73)

```text
Art. 40.(Behalve om redenen die vreemd zijn aan de lichamelijke toestand als gevolg van de zwangerschap of van de bevalling, mag een werkgever die een zwangere werkneemster tewerkstelt, geen handeling stellen die ertoe strekt eenzijdig een einde te maken aan de dienstbetrekking vanaf het ogenblik waarop hij werd ingelicht omtrent de zwangerschap tot een maand na het einde van de postnatale rustperiode, de periode van acht weken gedurende dewelke de werkneemster in voorkomend geval haar verlofdagen van postnatale rust moet opnemen inbegrepen.) <W 2008-12-22/32, art. 130, 027; Inwerkingtreding : 01-04-2009; zie ook art. 132>
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn. (Op verzoek van de werkneemster stelt de werkgever haar er schriftelijk van in kennis.) <W 1995-04-03/44, art. 2, 014; Inwerkingtreding : 10-05-1995>
(Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, zal de werkgever aan de werkneemster een forfaitaire vergoeding betalen welke gelijk is aan het brutoloon voor zes maanden, onverminderd de vergoedingen aan de werkneemster verschuldigd in geval van verbreking van de arbeidsovereenkomst.) <W 1995-04-03/45, art. 1, 013; Inwerkingtreding : 20-05-1995>
[1 Voor de toepassing van dit artikel wordt gelijkgesteld met een ontslag door de werkgever tijdens de periode van bescherming zoals bedoeld in het eerste lid, elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de dienstbetrekking en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing.]1
----------
(1)<W 2022-10-07/08, art. 4, 046; Inwerkingtreding : 10-11-2022>
```

### labour-act-1971 p-0465b9ea7747191e34329882 (cited by lk-c2a07cea-bd53-4ccc-853c-c4f49ecbea73)

```text
Art. 40bis. [1 § 1. Wanneer de werkneemster wiens werkgever op de hoogte is van haar zwangerschap of bevalling, haar arbeidsovereenkomst voor uitvoering van tijdelijke arbeid of dienstbetrekking voor een bepaalde tijd niet hernieuwd ziet, wordt deze niet-hernieuwing geacht verband te houden met de zwangerschap of bevalling.
Op verzoek van de werkneemster stelt de werkgever haar schriftelijk in kennis van de redenen voor de niet-hernieuwing. De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst of dienstbetrekking vreemd is aan de zwangerschap of de bevalling.
Zo de ingeroepen reden tot staving van de niet-hernieuwing van de betrokken arbeidsovereenkomst of dienstbetrekking niet vreemd is aan de zwangerschap of de bevalling, of bij ontstentenis van reden, zal de werkgever aan de werkneemster een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden.
§ 2. Wanneer de werknemer die zijn werkgever in kennis heeft gesteld van de omzetting van het moederschapsverlof bedoeld in artikel 39, zesde lid, zijn arbeidsovereenkomst voor uitvoering van tijdelijke arbeid of dienstbetrekking voor een bepaalde tijd niet hernieuwd ziet, wordt deze niet-hernieuwing geacht verband te houden met de opname van het omgezet moederschapsverlof.
Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing. De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst of dienstbetrekking vreemd is aan de opname van het omgezet moederschapsverlof.
Zo de ingeroepen reden tot staving van de niet-hernieuwing van de betrokken arbeidsovereenkomst of dienstbetrekking niet vreemd is aan de opname van het omgezet moederschapsverlof, of bij ontstentenis van reden, zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden.
§ 3. Voor de toepassing van dit artikel wordt de gebruiker van een uitzendkracht beschouwd als de werkgever.]1
----------
(1)<Ingevoegd bij W 2022-10-07/08, art. 5, 046; Inwerkingtreding : 10-11-2022>
```

### labour-act-1971 p-334bcb8a1bdca3ad7ce53505 (context by lk-c2a07cea-bd53-4ccc-853c-c4f49ecbea73)

```text
Art. 41. <W 1995-04-03/44, art. 3, 014; Inwerkingtreding : 15-05-1995> Voor alle werkzaamheden waarbij zich een specifiek risico kan voordoen van blootstelling aan agentia, procédés of arbeidsomstandigheden, inzonderheid deze waarvan de lijst is vastgesteld door de Koning, evalueert de werkgever de aard, de mate en de duur van deze blootstelling ten einde ieder risico voor de veiligheid of de gezondheid, alsmede iedere terugslag op de zwangerschap of de lactatie van de werkneemster alsmede de gezondheid van het kind te beoordelen en teneinde vast te stellen welke algemene maatregelen moeten worden genomen.
De diensten waaraan met toepassing van de wet van 10 juni 1952 betreffende de gezondheid en de veiligheid van de werknemers, alsmede de salubriteit van het werk en van de werkplaatsen opdrachten inzake arbeidsveiligheid en -gezondheid zijn toevertrouwd worden betrokken bij de in het eerste lid bedoelde evaluatie.
De Koning bepaalt de voorwaarden en de nadere regels volgens welke de in dit artikel bedoelde evaluatie gebeurt.
```

### labour-act-1971 p-203d21970c6b22301ebedd20 (context by lk-bf99aa12-158b-4c4d-82be-4ec1163f95b7)

```text
Art. 45. (opgeheven) <W 1995-04-03/44, art. 8, 014; Inwerkingtreding : 15-05-1995>
HOOFDSTUK IVbis. [1 - Bescherming van de werkneemster en de werknemer die een vruchtbaarheidsbehandeling of een programma van medisch begeleide voortplanting volgt.]1
----------
(1)<Ingevoegd bij W 2024-03-24/09, art. 2, 048; Inwerkingtreding : 28-04-2024>
```

### labour-act-1971 p-749285490916bb6982d3e34d (cited by lk-bf99aa12-158b-4c4d-82be-4ec1163f95b7)

```text
Art. 45/1. [1 Behalve om redenen die geen verband houden met de afwezigheid van de werknemer of de werkneemster om een vruchtbaarheidsbehandeling of een programma voor medisch begeleide voortplanting als bepaald in artikel 2 van de wet van 6 juli 2007 betreffende de medisch begeleide voortplanting en de bestemming van de overtallige embryo's en de gameten te volgen, mag de werkgever bij wie de werkneemster of de werknemer die een vruchtbaarheidsbehandeling of een programma voor medisch begeleide voortplanting volgt in dienst is, geen handeling verrichten die ertoe strekt eenzijdig een einde te maken aan de dienstbetrekking, vanaf het ogenblik dat hij daarvan via een medisch attest in kennis wordt gesteld, tot het verstrijken van een termijn van twee maanden.
Het bestaan van dergelijke redenen moet door de werkgever worden bewezen. Zo de werkneemster of de werknemer daarom verzoekt, stelt de werkgever haar of hem daarvan schriftelijk in kennis.
Indien de tot staving van het ontslag ingeroepen reden niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, betaalt de werkgever aan de werkneemster of werknemer een forfaitaire vergoeding gelijk aan het brutoloon voor zes maanden, onverminderd de vergoedingen die aan de werkneemster of de werknemer zijn verschuldigd in geval van verbreking van de arbeidsovereenkomst.]1
----------
(1)<Ingevoegd bij W 2024-03-24/09, art. 1, 048; Inwerkingtreding : 28-04-2024>
HOOFDSTUK V. - Algemene bepalingen.
Afdeling 1. - Schorsing van de toepassing van de wet.
```

### labour-act-1971 p-6a2b66894f96f54910a726e9 (context by lk-bf99aa12-158b-4c4d-82be-4ec1163f95b7)

```text
Art. 46. De Koning kan de toepassing van de bepalingen van hoofdstuk III, afdeling 2, die de arbeidsduur betreffen, alsmede van artikel 37, geheel of gedeeltelijk schorsen:
1° in geval van oorlog of bij gebeurtenissen die een gevaar opleveren voor 's lands veiligheid;
2° om economische redenen van nationale aard, op eensluidend advies van de Nationale Arbeidsraad.
Afdeling 2. - Advies.
```

### fps-employment-basic-safety-training-faq p-223d637d5d15c786492c3bd4 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Stagiairs e.d. worden inderdaad gelijkgesteld met werknemers en de verplichting tot het volgen van
de basisveiligheidsopleiding is van tel, behalve als de stagiair tijdens zijn opleiding op school bv. reeds
een VCA opleiding heeft gevolgd, welke geleid heeft tot een VCA attest. Dit is iets dat vele technische
scholen aanbieden aan hun leerlingen. Zij kunnen ook vrijgesteld worden van de opleiding indien zij
in toepassing van het leerplan van de school een opleiding hebben genoten die aantoonbaar voldoet
aan de doelstellingen van de basisveiligheidsopleiding uit het KB TMB. Wanneer het gaat om zgn.
“kijkstages” waarbij de stagiair een bezoek brengt aan een bouwplaats, verrichten deze stagiairs
geen bouwactiviteiten en is de basisveiligheidsopleiding vanuit strikt juridisch oogpunt niet vereist.
Desalniettemin is het absoluut aan te raden dat deze stagiairs toch deze opleiding gevolgd hebben
omdat zij jong zijn en onervaren. In elk geval moeten zij wel op de hoogte gebracht worden van de
risico’s en preventiemaatregelen van toepassing op een tijdelijke of mobiele bouwplaats.
Moeten jobstudenten de basisveiligheidsopleiding gevolgd hebben?
Jobstudenten zijn werknemers, aangezien zij tewerkgesteld worden met een arbeidsovereenkomst.
Zij moeten dus de basisveiligheidsopleiding volgen. Indien de jobstudent arbeid uitvoert die in de lijn
ligt van zijn professionele opleiding kan er een vrijstelling zijn van de basisveiligheidsopleiding, indien
deze jobstudent tijdens zijn opleiding op school bv. reeds met succes een VCA-opleiding heeft
gevolgd. Daarnaast moet ook rekening gehouden worden met de specifieke regels die van toepassing
zijn op de tewerkstelling van jongeren.
Moeten uitzendkrachten de basisveiligheidsopleiding gevolgd hebben?
Uitzendkrachten zijn werknemers, aangezien zij tewerkgesteld worden met een
```

### fps-employment-basic-safety-training-faq p-e9d7c3fb6bc2bdf89ba641e1 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
arbeidsovereenkomst voor uitzendarbeid.
Wanneer een aannemer die niet valt onder het ressort van het paritair comité voor het bouwbedrijf
een beroep doet op een uitzendkracht, zorgt deze gebruiker ervoor dat de uitzendkracht de
basisveiligheidsopleiding beschreven in de regelgeving over tijdelijke of mobiele bouwplaatsen heeft
gevolgd.
Pagina 4 van 10
Versie 2/6/2026
Wanneer een aannemer die valt onder het ressort van het paritair comité voor het bouwbedrijf een
beroep doet op een uitzendkracht, dient deze uitzendkracht de veiligheidsopleiding van 16 uur
gevolgd te hebben, zoals dit is bepaald in de collectieve arbeidsovereenkomst van 4 december 2014
tot vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het Bouwbedrijf,
algemeen verbindend verklaard bij koninklijk besluit van 26 oktober 2015 (B.S. 24 november 2015).
INHOUD, VORM, ORGANISATIE EN OGENBLIK VAN DE OPLEIDING
Wanneer moet de opleiding gevolgd worden? En hoe kan men deze termijn respecteren voor
stagiairs en personen met contracten van korte duur, zoals jobstudenten?
De opleiding moet in principe gevolgd worden voor de aanvang van de tewerkstelling op de bouwplaats
en uiterlijk binnen een maand na het begin van die tewerkstelling. Indien de leerling-stagiair of
jobstudent tijdens zijn schoolse opleiding een opleiding genoten heeft die aantoonbaar voldoet aan
de doelstellingen van de basisveiligheidsopleiding uit het KB TMB, dan is deze leerling-stagiair of
jobstudent vrijgesteld van het volgen van de basisveiligheidsopleiding. Uiteraard moet hij wel nog
```

### fps-employment-basic-safety-training-faq p-f4083470bc92a996ea21bec1 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
steeds de informatie ontvangen over de specifieke risico’s en preventiemaatregelen eigen aan de
bouwplaats waar hij wordt tewerkgesteld.
Kan de opleiding online gegeven worden en is zelfstudie mogelijk?
```

### pc124-agency-work-binding-2015-10-26 p-df21f1cf70ab7f9226add393 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 26 oktober 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 4 december 2014
Vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (Overeenkomst geregistreerd op 3 maart 2015 onder het nummer 125614/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-agency-work-binding-2015-10-26 p-eddb7dfe007bab49258fe4d4 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "fbz-fse Constructiv" : het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse Constructiv";
- "navb-cnac Constructiv" : het Nationaal Actiecomité voor Veiligheid en Hygiëne in het Bouwbedrijf - navb-cnac Constructiv.
Voor de toepassing van deze collectieve arbeidsovereenkomst worden met werknemers gelijkgesteld de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon. Worden met werkgevers gelijkgesteld, de personen die de hierboven genoemde met werknemers gelijkgestelde personen tewerkstellen.
HOOFDSTUK II. - Gevallen waarin uitzendarbeid toegelaten is in het bouwbedrijf
```

### pc124-agency-work-binding-2015-10-26 p-b8253394cb8ee94ef9ec5fbd (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 2. Deze collectieve arbeidsovereenkomst stelt de voorwaarden en de modaliteiten vast waarbij uitzendarbeid in het bouwbedrijf toegelaten is en bepaalt de voorwaarden waaraan de gebruikers moeten voldoen.
```

### pc124-agency-work-binding-2015-10-26 p-502fe3da9537254ce449a857 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
Art. 3. Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :
- bij vervanging van een werkonbekwame vaste arbeider die met een arbeidsovereenkomst verbonden is met een onderneming bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst;
- bij tijdelijke vermeerdering van het werkvolume;
- bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom).
In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur.
Het programma voor deze veiligheidsopleidingen wordt opgesteld en het attest wordt afgeleverd door navb-cnac Constructiv.
Dit attest is niet vereist voor de uitzendkrachten die reeds in het bezit zijn van een attest afgeleverd door of door navb-cnac Constructiv conform verklaard, dat afgeleverd werd bij het einde van hun leertijd of die ten minste 5 jaar ervaring hebben in de bouwsector in de laatste 15 jaar of die het bewijs kunnen voorleggen dat zij reeds een veiligheidsopleiding "bouw" hebben genoten.
Daarenboven moet de uitzendkracht in het bezit zijn van een C 3.2 A werkloosheidsdocument dat afgeleverd werd door fbz-fse Constructiv op naam van het uitzendkantoor en door hen vervolledigd wordt met de naam en het adres van de uitzendkracht.
Commentaar
Onderhavige collectieve arbeidsovereenkomst geldt als verduidelijking van de beperkingen en voorwaarden vastgelegd in de collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid. Overeenkomstig de bepalingen van deze collectieve arbeidsovereenkomst kunnen de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst enkel beroep doen op uitzendkrachten in de drie opgesomde gevallen.
De beperkingen op het gebruik van uitzendarbeid in de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst zijn ingegeven door veiligheidsoverwegingen als bescherming van de uitzendkracht. Zo is het noodzakelijk dat de uitzendkracht een attest kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding bouw heeft gevolgd. Het programma van deze veiligheidsopleidingen wordt opgesteld door het sectoraal instituut voor de veiligheid en de preventie in de bouwsector "navb-cnac Constructiv".
De statistieken arbeidsongevallen tonen aan dat de ongevallen zich vooral situeren in sectoren waar voornamelijk handenarbeid wordt verricht. Arbeiders die actief zijn in de bouwsector en de uitzendsector lopen een groter risico op arbeidsongevallen dan arbeiders tewerkgesteld in andere minder arbeidsintensieve sectoren.
Bovendien tonen dezelfde statistieken aan dat uitzendkrachten twee keer meer kansen hebben op een arbeidsongeval dan een vaste arbeider. Zo lag in 2012 het aantal arbeidsongevallen bij de uitzendkrachten op 129 voor 1000 uitzendkrachten terwijl het aantal arbeidsongevallen amper op 64 voor 1000 arbeiders ligt bij de bedrijven van de privésector zonder uitzendkrachten.
Deze vaststellingen rechtvaardigen het nemen van bijzondere maatregelen ter bescherming van de veiligheid en de gezondheid van de uitzendkrachten.
```

### pc124-agency-work-binding-2015-10-26 p-b17925d98682f03f4cfb403c (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-ead865ae-4144-42bb-9548-0e029e1a46fd)

```text
§ 1. De vervanging van een werkonbekwame vaste arbeider
```

### pc124-agency-work-binding-2015-10-26 p-63336353d48f250131c92cca (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
26 OKTOBER 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 4 december 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-agency-work-binding-2015-10-26 p-e699a9bfa05b207e91682a74 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 4 december 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf.
```

### pc124-agency-work-binding-2015-10-26 p-678d0f38b769f0c626480bac (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6, lk-ead865ae-4144-42bb-9548-0e029e1a46fd, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 16. Het Paritair Comité voor het bouwbedrijf dient jaarlijks het activiteitenverslag, opgesteld door de uitzendkantoren, te ontvangen. Deze verslagen dienen als basis voor de evaluatie van de uitzendarbeid bouw.
Het Paritair Comité voor het bouwbedrijf zal de uitzendarbeid in de bouwsector evalueren.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-agency-work-binding-2015-10-26 p-f5954f81477001ba9dd045d4 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6, lk-ead865ae-4144-42bb-9548-0e029e1a46fd, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 17. Deze collectieve arbeidsovereenkomst vervangt deze van 24 juni 2005, gesloten in het Paritair Comité voor het bouwbedrijf, houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 76243/CO/124) en deze van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 24 juni 2005 houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 116030/CO/124).
Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur.
Zij kan door elk van de ondertekenende partijen worden opgezegd mits inachtneming van een opzeggingstermijn van 12 maanden bij een ter post aangetekende brief gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 26 oktober 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-agency-work-binding-2015-10-26 p-ef84c562e88cba7c27aa44d6 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6, lk-ead865ae-4144-42bb-9548-0e029e1a46fd, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2015-11-24&lg_txt=n&numac_search=2015204214 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 24 november 2015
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

### pc124-agency-work-binding-2015-10-26 p-885245650cdeb31b65484f99 (context by lk-c57b1226-2002-431e-b058-16c0da28ef1b, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 9. Uitzendarbeid is slechts mogelijk in de normale functies van de normale activiteit van de bouwonderneming en volgens de bepalingen van het arbeidsreglement met inbegrip van de daarin vermelde uurregelingen, eventueel impliciet gewijzigd door een overeenkomst inzake de arbeidstijdorganisatie, gesloten overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 42 van de Nationale Arbeidsraad of via de toetreding tot het sectoraal stelsel van de flexibele arbeidsweek.
De normale activiteit van de onderneming wordt onder andere bepaald door statuten van de onderneming, de inschrijving in de Kruispuntbank van Ondernemingen (KBO).
In ieder geval, een functie die kadert in de gereglementeerde beroepen kan enkel ter beschikking gesteld worden van een gebruiker die de voorwaarden van toegang tot het beroep bezit vastgesteld door de raad van bestuur van fbz-fse Constructiv.
```

### pc124-agency-work-binding-2015-10-26 p-05327ad65df6b7beca0dec82 (cited by lk-c57b1226-2002-431e-b058-16c0da28ef1b)

```text
Art. 10. Voor de ondernemingen die meer dan 10 arbeiders tewerkstellen op het ogenblik van de aanvraag voor uitzendkrachten, is het aantal dagprestaties dat door uitzendkrachten, in het kader van de tijdelijke vermeerdering van het werkvolume, kan worden gepresteerd beperkt. Het maximale aantal toegelaten dagprestaties bedraagt 10 pct. van de totale werkbare mandagen van het voorafgaande kalenderjaar.
Het aantal werkbare mandagen is het resultaat van de formule :
(aantal arbeiders x het aantal maanden ingeschreven in de onderneming) gedeeld door 12 en vermenigvuldigd met 219. Elke begonnen maand wordt beschouwd als een volledige maand.
```

### pc124-agency-work-binding-2015-10-26 p-6d469053bd19b9c942a87a5d (context by lk-c57b1226-2002-431e-b058-16c0da28ef1b)

```text
Art. 11. De arbeidsovereenkomst voor uitzendarbeid die wordt gesloten tussen een bouwbedrijf en het uitzendkantoor bouw kan geen prestaties omvatten voor slechts één dag.
In het kader van de tijdelijke vermeerdering van het werkvolume mag een uitzendkracht maximaal 6 maanden tewerkgesteld worden als uitzendkracht in dezelfde onderneming.
Commentaar
Artikelen 10 en 11 van deze collectieve arbeidsovereenkomst zijn genomen in uitvoering van artikel 11 van collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid die voorziet in bijzondere voorwaarden en modaliteiten die in acht moeten genomen worden wat de duur en de procedure van uitzendarbeid in het kader van tijdelijke vermeerdering van het werkvolume in ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren.
Meer bepaalt voorziet artikel 11, § 1 van de collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid in het verbod van afsluiten van dagcontracten tussen het uitzendkantoor en de uitzendkracht.
```

### pc124-agency-work-binding-2015-10-26 p-8f31fbdc11c6f97d4e641d8a (context by lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6)

```text
Art. 13. Een bouwonderneming kan een arbeider niet als uitzendkracht tewerkstellen indien hij in de loop van de 12 maanden voorafgaand aan de aanvraag, door deze onderneming werd ontslagen.
```

### pc124-agency-work-binding-2015-10-26 p-31d75e5b863cdd6875d7c201 (cited by lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6)

```text
Art. 14. De bepalingen van het koninklijk besluit van 19 februari 1997 tot vaststelling van de maatregelen betreffende de veiligheid en de gezondheid op het werk van uitzendkrachten zijn onverkort van toepassing.
Meer bepaald, moet de gebruiker vóór de terbeschikkingstelling van een uitzendkracht, aan het uitzendkantoor bouw een nauwkeurige omschrijving geven van de verlangde beroepskwalificatie en de specifieke kenmerken van de in te nemen werkpost, evenals van het resultaat van de aan het uit te voeren werk verbonden risicoanalyse bedoeld in de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, en haar uitvoeringsbesluiten.
Meer bepaald, dienen de uitzendkrachten over dezelfde werkkleding en de gepaste persoonlijke beschermingsmiddelen te beschikken als de andere werknemers die aan dezelfde gevaren blootgesteld zijn, zodanig dat de uitzendkracht hetzelfde niveau van bescherming geniet als de andere werknemers van de onderneming.
De verantwoordelijkheid voor het leveren en het behoud in gebruiksklare staat van de werkkleding en de gepaste persoonlijke beschermingsmiddelen ligt bij de gebruiker bij wie de uitzendkracht ter beschikking wordt gesteld.
De gebruiker die uitzendkrachten tewerkstelt zal bij een arbeidsongeval van de uitzendkracht de wettelijke verplichte meldingen verrichten en het arbeidsongeval opnemen in zijn statistieken.
HOOFDSTUK IV. - Sancties
```

### pc124-agency-work-binding-2015-10-26 p-2eddfc6f108e84c0434cd3f5 (context by lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6)

```text
Art. 15. De arbeidsovereenkomst tussen het uitzendkantoor bouw en de uitzendkracht is beëindigd en deze laatste en de gebruiker zijn verbonden door een arbeidsovereenkomst van onbepaalde duur in de navolgende gevallen :
- in de gevallen bedoeld in artikel 41 van de collectieve arbeidsovereenkomst nr. 108 van 16 juli 2013, gesloten in Nationale Arbeidsraad, betreffende de tijdelijke arbeid en de uitzendarbeid;
- indien de gebruiker, in strijd met de bepalingen van artikelen 3, 5, 7, 8, 11 en 12 van onderhavige collectieve arbeidsovereenkomst een uitzendkracht tewerkstelt.
In deze gevallen kan een gebruiker geen beroep meer doen op uitzendarbeid gedurende een periode van 12 maanden.
HOOFDSTUK V. - Diverse bepalingen
```

### pc124-agency-work-binding-2015-10-26 p-df0003c42b20e391a06576f5 (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 6. Bij uitzendarbeid met het oog op het invullen van een vacante betrekking met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de ondernemingen bedoeld in artikel 1, kan de werkgever een beroep doen op uitzendarbeid indien hij de vakbondsafvaardiging heeft geïnformeerd en geraadpleegd vooraleer een beroep wordt gedaan op het motief instroom.
Die informatieverstrekking en raadpleging hebben betrekking op de motivering om een beroep te doen op dat motief, op de betrokken werkpost(en) en op de betrokken functie(s) die duidelijk moeten worden beschreven.
Onverminderd is de werkgever ertoe gehouden om aan de syndicale afvaardiging de informatie te bezorgen vermeld in artikelen 22 en 26 van collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid die voorziet in bijzondere voorwaarden en modaliteiten die in acht moeten genomen worden wat de duur en de procedure van uitzendarbeid in het kader van tijdelijke vermeerdering van het werkvolume betreft.
HOOFDSTUK III. - Voorwaarden waaraan de onderneming moet voldoen
```

### pc124-agency-work-binding-2015-10-26 p-258fb3e61696574336d6bee5 (cited by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 7. Opdat een werkgever van een onderneming een beroep kan doen op uitzendkrachten, ter beschikking gesteld door een uitzendkantoor bouw, dient hij te ressorteren onder het Paritair Comité voor het bouwbedrijf.
Bovendien dient deze onderneming aan te tonen dat de voorwaarden betreffende de toegang tot het beroep in voorkomend geval vervuld zijn volgens de bepalingen van het koninklijk besluit van 29 januari 2007.
Deze onderneming mag ook niet het voorwerp uitmaken van een inhoudingsplicht zoals bepaald door het artikel 30bis, § 4, 1ste lid van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en het artikel 403, § 1 van het Wetboek van inkomstenbelasting 1992.
De bouwondernemingen kunnen enkel een beroep doen op een bouwuitzendkantoor dat op het ogenblik van het afsluiten van de overeenkomst in het bezit is van de vereiste gewestelijke erkenning als uitzendkantoor, zo deze erkenning voorgeschreven is. De overeenkomst tussen het bouwuitzendkantoor en de bouwonderneming vermeldt het erkenningsnummer van het uitzendkantoor.
Voor de toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en artikel 400 en volgende van het Wetboek van inkomstenbelasting 1992 heeft het bouwuitzendkantoor dat uitzendkrachten ter beschikking stelt van een bouwonderneming voor het uitvoeren van werken in onroerende staat, de hoedanigheid van onderaannemer van die bouwonderneming.
```

### pc124-agency-work-binding-2015-10-26 p-9f893a01906e298c9311c594 (cited by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 8. Bovendien kunnen de bouwondernemingen enkel een beroep doen op een bouwuitzendkantoor die over een aparte juridische structuur beschikt en die erkend is door de bevoegde overheden om uitzendactiviteiten in de bouwsector te verrichten.
Commentaar
Uit bepaalde studies over de instroom en uitstroom voor de bouwsector, uitgevoerd op vraag van de sociale partners uit de bouwsector, zijn er opmerkelijke vaststellingen gemaakt die rechtvaardigen dat de uitzendbedrijven actief in de bouwsector over een aparte juridische structuur dienen te beschikken. Dit is een noodzakelijke voorwaarde om de instroom en uitstroom opnieuw in evenwicht te krijgen en de situatie van de arbeidsmarkt binnen de bouwsector, en meer bepaald het aantal jongeren tewerkgesteld in de bouwsector via een uitzendkantoor, te verbeteren.
Uit deze studies is gebleken dat de bouwsector een opmerkelijk hoog niveau van uitstroom kent. Onder "uitstroom" verstaan we : het verloop van bouwvakarbeiders die na een bepaalde periode niet meer actief zijn in de bouwsector.
Tussen 2011 en 2012 hebben 14 pct. (ongeveer 23 000 arbeiders) van de bouwvakkers de bouwsector verlaten. De trend van de uitstroom voor de sector is sinds de laatste jaren in stijgende lijn. Indien we naar bepaalde subsectoren van de bouwsector kijken, stijgt het uitstroompercentage tot meer dan 22 pct..
Het is duidelijk dat vooral jongere bouwvakarbeiders de bouwsector verlaten. Het grootste aandeel ligt bij de bouwvakkers tot 30 jaar. Deze studie toont ook duidelijk aan dat er twee grote sectoren van bestemming zijn voor de sectorverlaters : bijna 40 pct. van hun komen terecht bij de werkloosheid en bijna 20 pct. van hun komen terecht bij de uitzendsector.
Indien we de vergelijking maken tussen de instroom en de uitstroom voor de sector merken we dat de bouwsector een dalend instroompercentage kent en een stijgend uitstroompercentage. De instroom is gedaald van ongeveer 14 pct. in 2004 tot minder dan 13 pct. in 2011. De uitstroom integendeel is gestegen van 11 pct. in 2004 tot bijna 14 pct. in 2011. Waar de sector in 2004 de uitstroom kon compenseren met een hoger percentage van instroom is sinds 2011 niet meer het geval.
Indien we de cijfers op een cumulatieve wijze bekijken stellen we vast dat van de bijna 160 000 bouwvakkers die in 2007 actief waren in de bouwsector er in 2012 nog maar 102 000 bouwvakkers actief zijn. Bijna 36 pct. of 58 000 bouwvakkers heeft sindsdien de bouwsector verlaten.
Deze vaststellingen tonen aan dat er een absolute nood is om de uitstroom voor de bouwsector tegen te gaan en alles in het werk te stellen om de instroom in de sector te verhogen om zo de situatie van de arbeidsmarkt in de sector te verbeteren.
Uit deze vaststelling van instroom- en uitstroompercentage en uit het feit dat de uitzendsector, na de werkloosheid, de grootste sector van bestemming is voor de sectorverlaters willen de sociale partners dat uitzendbedrijven actief in de bouwsector over een aparte juridische structuur beschikken. Op die manier streven de sociale partners naar een hogere instroom en een verbetering van de arbeidsmarkt binnen de bouwsector.
```

### pc124-cao-2005-12-22-working-time p-47718499be6e106598612797 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5)

```text
(Handtekening en identiteit van de werkgever of zijn afgevaardigde).
9
Deze documenten zijn verkrijgbaar bij de werkgeversorganisaties van de bouwsector of bij het Fonds
voor Bestaanszekerheid van de Werkiieden uit het Bouwbedrijf.
COMMISSION PARITAIRE DE LA CONSTRUCTION
CONVENTION COLLECTIVE D'ADHESION AU
REGIME DES 10 HEURES PAR JOUR1
2
Convention d'adhésion du de
l'entreprise
Cette convention d'adhésion dûment complétée, datée et signée doit être envoyée en double
exemplaire (original et copie certifiée conforme par l'employeur), pour approbation par le
Comité restreint de la Commission paritaire de la Construction, au:
Président de la Commission paritaire de la Construction
Fonds de Sécurité d'Existence des Ouvriers de la Construction
Rue Royale 132 bte 1
1000 Bruxelles
```

### pc124-cao-2005-12-22-working-time p-163b043f0fe9e6f24d81a87f (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Article 1 e r . La présente convention collective de travail est conclue entre :
• L'entreprise :
- domicile ou siège social :
- code postal : commune :
- téléphone :
- numéro d'immatriculation à l'O.N.S.S. :
- occupant travailleurs (ouvriers et employés) au 30 juin de l'année
précédant celle de l'adhésion.
- représentée par
(nom et fonction)
• et les organisations représentatives des travailleurs suivantes :3
- La C.S.C. Bâtiment et Industrie, représentée par
(nom et fonction)
- La Centrale Générale, représentée par
(nom et fonction)
- La C.G.S.L.B., représentée par
(nom et fonction)
C.C.T. du 22 décembre 2005 - organisation du temps de travail.
Date de la conclusion de la convention d'adhésion dans l'entreprise
La présente convention doit être signée par un représentant de chacune des organisations syndicales siégeant
```

### pc124-cao-2005-12-22-working-time p-236676603464eeadaed6b8b8 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
dans la Commission paritaire de la Construction qui sont représentées au sein de la délégation syndicale de
l'entreprise A défaut de délégation syndicale, la convention doit être signée par un représentant d'au moins deux
organisations syndicales siégeant au sein de la Commission paritaire de la construction et qui sont les plus
représentatives du personnel ouvrier de l'entreprise
```

### pc124-cao-2005-12-22-working-time p-35b5cb7e8fc6b9519192f413 (context by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
Article 2. La présente convention est applicable à l'employeur et aux ouvriers de l'entreprise
visée à l'article 1 e r .
```

### pc124-cao-2005-12-22-working-time p-bd1cb24781e116e67b1232a0 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Article 1er. La présente convention collective de travail est conclue entre :
• L'eniieprjse :
- domicile ou siège social :
- code postal : commune :
- téléphone :
- numéro d'immatriculation à l'O.N.S.S. :
- occupant travailleurs (ouvriers et employés) au 30 juin de ...
l'année précédant celle de l'adhésion.
- représentée par
(nom et fonction)
et les organisations représentatives des travailleurs suivantes :3
- La C.S.C. Bâtiment et Industrie, représentée par
(nom et fonction)
- La Centrale Générale, représentée par
(nom et fonction)
- La C.G.S.L.B., représentée par
(nom et fonction)
\ CC T. du 22 décembre 2005 - Organisation du temps de travail.
' Date de la conclusion de la convention d'adhésion dans l'entreprise.
La présente convention doit être signée par un représentant de chacune des organisations syndicales
```

### pc124-cao-2005-12-22-working-time p-2f1e63e0bf614656dc1100b3 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
siégeant dans la Commission paritaire de la Construction qui sont représentées au sein de la délégation
syndicale de l'entreprise. A défaut de délégation syndicale, la convention doit être signée par un
représentant d'au moins deux organisations syndicales siégeant au sein de la Commission paritaire de
la construction et qui sont les plus représentatives du personnel ouvrier de l'entreprise.
```

### pc124-cao-2005-12-22-working-time p-65cbf437502698066445e098 (context by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
Article 2. La présente convention est applicable à l'employeur et aux ouvriers de
l'entreprise visée à l'article 1 e r .
```

### pc124-cao-2005-12-22-working-time p-4717ae0f5e3fd94d283e4f3b (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
SECTORIEL DES 9 HEURES PAR JOUR - SEMAINE DE
TRAVAIL FLEXIBLE1
2
Convention d'adhésion du de
l'entreprise
Cette convention d'adhésion dûment complétée, datée et signée doit être envoyée
en double exemplaire (original et copie certifiée conforme par l'employeur), pour
approbation par le Comité restreint de la Commission paritaire de la Construction,
au:
Président de la Commission paritaire de la Construction
Fonds de Sécurité d'Existence des Ouvriers de la Construction
Rue Royale 132 bte 1
1000 Bruxelles
```

### pc124-cao-2005-12-22-working-time p-b911134c2289928506339b79 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
§ 3. Na afloop van de bij paragraaf 2 bedoelde § 3. Au terme du délai de 8 jours visé au
termijn van 8 dagen: paragraphe 2, l'employeur:
• tekent en dagtekent de werkgever de toetre- • signe et date l'acte d'adhésion;
dingsakte;
CAO 22/12/2005 11 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
• stuurt de werkgever deze toetredingsakte • communique cet acte d'adhésion ainsi que le
evenals het bij hetzelfde lid bedoelde register registre d'observations, visé au même alinéa,
met opmerkingen naar de Voorzitter van het au Président de la Commission paritaire de la
Paritair Comité voor het Bouwbedrijf. construction.
De bij lid 1 bedoelde documenten worden in twee La communication des documents visés à l'alinéa
exemplaren verstuurd waarbij de kopie door de 1 e r se fait en double exemplaire, la copie étant
werkgever voor eensluidend met het origineel is certifiée conforme à l'original par l'employeur.
verklaard.
```

### pc124-cao-2005-12-22-working-time p-3209e39e5276e8fa2f40dc0f (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
Artikel 43. § 1. Voor de ondernemingen bedoeld in Article 43. § 1 e r . Pour les entreprises visées à
```

### pc124-cao-2005-12-22-working-time p-f847a56994b44806b3cfd3c2 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
artikel 40, paragraaf 3, bezorgt de werkgever een l'article 40, paragraphe 3, l'employeur remet à la
kopie van de behoorlijk ingevulde collectieve toe- délégation syndicale une copie de la convention
tredingsovereenkomst aan de vakbondsaf- collective d'adhésion dûment complétée.
vaardiging.
De collectieve toetredingsovereenkomst wordt La convention collective d'adhésion est signée par
getekend door de werkgever en een vertegen- l'employeur et par un représentant de chacune des
woordiger van elk van de vakorganisaties die zit- organisations syndicales siégeant au sein de la
ting hebben in het Paritair Comité voor het Bouw- Commission paritaire de la construction et repré-
bedrijf en die vertegenwoordigd zijn in de vak- sentées au sein de la délégation syndicale de
bondsafvaardiging van de onderneming. l'entreprise.
Bij ontstentenis van een vakbondsafvaardiging in A défaut de délégation syndicale dans l'entreprise,
de onderneming, wordt de bij lid 1 bedoelde over- la convention visée à l'alinéa 1 e r est signée par
eenkomst getekend door de werkgever en een l'employeur et par un représentant d'au moins
vertegenwoordiger van minstens twee vakorgani- deux organisations syndicales qui siègent au sein
saties die zitting hebben in het Paritair Comité voor de la Commission paritaire de la construction et qui
het Bouwbedrijf en die het meest representatief sont les plus représentatives du personnel ouvrier
zijn voor het arbeiderspersoneel van de onderne- de l'entreprise.
ming.
```

### pc124-cao-2005-12-22-working-time p-8e000a28c493bd99444e71f2 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
§ 2. De werkgever stuurt de overeenkomstig de § 2. L'employeur communique au Président de la
bepalingen van lid 1 en 2 van paragraaf 1 onderte- Commission paritaire de la construction la
kende collectieve toetredingsovereenkomst naar convention collective d'adhésion signée confor-
de Voorzitter van het Paritair Comité voor het mément aux dispositions des alinéas 2 et 3 du
Bouwbedrijf. Deze overeenkomst wordt in twee paragraphe 1er. Cette convention est
exemplaren opgestuurd, waarbij de kopie door de communiquée en double exemplaire, la copie étant
werkgever voor eensluidend met het origineel is certifiée conforme à l'original par l'employeur.
verklaard.
Afdelinp 2. Goedkeurinqsprocedure Sous-section 2. Procédure d'approbation
```

### pc124-cao-2005-12-22-working-time p-15d624a7b82bc7bb327799d3 (context by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
Artikel 40. § 1. De werkgever die tôt de sectorale Article 40. § 1 e r . L'employeur qui adhère au
regeling toetreedt gebruikt, afhankelijk van het régime sectoriel utilise, selon le cas, le formulaire
geval, het toetredingsformulier met als opschrift d'adhésion intitulé "acte d'adhésion" ou
"toetredingsakte" of "collectieve toetredings- "convention collective d'adhésion", dont les
overeenkomst" waarvan de modellen bij deze modèles sont joints en annexe à la présente
overeenkomst zijn gevoegd. convention.
```

### pc124-cao-2005-12-22-working-time p-084acffcfe1b269ad170f585 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
§ 2. De ondernemingen die geen vakbondsafvaar- § 2. Les entreprises qui n'ont pas de délégation
diging hebben en op 30 juni van het aan de toetre- syndicale et qui occupent moins de 50 travailleurs,
ding voorafgaande jaar minder dan 50 aan de déclarés à l'O.N.S.S. au 30 juin de l'année qui
R.S.Z. aangegeven werknemers tewerkstellen, précède celle de l'adhésion, utilisent le formulaire
gebruiken het ad hoc-toetredingsformulier met het d'adhésion ad hoc intitulé "acte d'adhésion".
opschrift "toetredingsakte"
```

### pc124-cao-2005-12-22-working-time p-b0d2593af847ed46c9083ad6 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 3. De andere ondernemingen gebruiken het ad § 3. Les autres entreprises utilisent le formulaire
hoc-toetredingsformulier met het opschrift "collec- d'adhésion ad hoc intitulé "convention collective
tieve toetredingsovereenkomst" d'adhésion
```

### pc124-cao-2005-12-22-working-time p-d5ababe5f83bce3283636483 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 4. De werkgever voegt bij zijn toetredings- § 4. L'employeur joint à son formulaire d'adhésion
formulier een document dat de verschillende uur- un document comportant les différents horaires de
roosters bevat die in toepassing van de sectorale travail susceptibles d'être appliqués dans
regeling van de flexibele arbeidsweek in de onder- l'entreprise.
neming kunnen worden toegepast.
```

### pc124-cao-2005-12-22-working-time p-c53ebad1717a1858902885b9 (context by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
§ 2. Gedurende 8 dagen vanaf de bij Hd 1 bedoel- § 2. Pendant 8 jours à dater de la communication
de overhandiging, houdt de werkgever een register visée à l'alinéa 1 e r , l'employeur tient à la
ter beschikking van de arbeiders waarin ze hun disposition des ouvriers un registre où ceux-ci
opmerkingen kunnen optekenen. peuvent consigner leurs observations.
Gedurende deze termijn van 8 dagen kan de ar- Pendant ce même délai de 8 jours, l'ouvrier ou son
beider of zijn vertegenwoordiger eveneens zijn représentant peut également communiquer les
opmerkingen meedelen aan het districtshoofd van observations au chef de district de l'Inspection des
de Inspectie der Sociale Wetten van de plaats lois sociales du lieu d'établissement de l'entreprise.
waar de onderneming gevestigd is. De naam van Le nom de l'ouvrier ne peut être ni communiqué, ni
de arbeider mag niet meegedeeld of ruchtbaar divulgué.
gemaakt worden.
```

### pc124-cao-2005-12-22-working-time p-b329a3d546e3e5d554a6434c (context by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 44. Het bestaan van het Beperkt Comité, Article 44. L'existence du Comité restreint, institué
bij artikel 56 van de collectieve arbeidsovereen- au sein de la Commission paritaire de la
komst van *11 mei 1995 betreffende de bevordering construction par l'article 56 de la convention
van de tewerkstelling in 1995-1996 opgericht bin- collective de travail du 11 mai 1995 relative à la
nen het Paritair Comité voor het Bouwbedrijf, wordt promotion de l'emploi en 1995 et 1996, est
voor de geldigheidsduur van deze collectieve ar- prolongée pour la durée de validité de cette
beidsovereenkomst verlengd. Dit Comité beslist convention collective. Ce Comité se prononce sur
over de aanvragen tôt goedkeuring van de toetre- les demandes d'approbation des actes et
dingsakten en -overeenkomsten tôt de sectorale conventions d'adhésion aux régimes sectoriels.
regelingen.
CAO 22/12/2005 12 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-13557efdf521117ee6a05f38 (context by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 2. Het dossier is volledig wanneer het aile in § 2. Le dossier est complet lorsqu'il comporte tous
deze overeenkomst vastgestelde documenten en les documents et éléments déterminés par la
elementen bevat. présente convention.
```

### pc124-cao-2005-12-22-working-time p-d4115ea9d46aa56f7158a392 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 3. De bevoegdheid van het Beperkt Comité is § 3. La compétence du Comité restreint est
strikt beperkt tôt het nazicht van de conformiteit strictement limitée à la vérification de la conformité
van de toetredingsovereenkomsten en -akten met des actes et des conventions d'adhésion aux
de bepalingen van deze overeenkomst. dispositions de cette convention.
```

### pc124-cao-2005-12-22-working-time p-a69b4039acd31f4d4a276269 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 46. De Voorzitter van het Paritair comité Article 46. Le président de la Commission paritaire
brengt de werkgever binnen 8 dagen op de hoogte informe l'employeur dans les 8 jours de la décision
van de beslissing van het beperkt comité. arrêtée par le Comité restreint.
Indien binnen de in artikel 45 bedoelde termijn A défaut d'une décision dans le délai visé à l'article
geen beslissing wordt genomen, wordt de toetre- 45, la convention d'adhésion ou l'acte d'adhésion
dingsovereenkomst of -akte als goedgekeurd be- est considéré comme ayant été approuvé.
schouwd.
In geval van een gemotiveerde weigering tôt goed- En cas de refus motivé d'approbation dans le délai
keuring binnen de in artikel 45 bedoelde termijn, visé à l'article 45, la convention ou l'acte d'adhé-
kan de toetredingsovereenkomst of -akte niet wor- sion ne peuvent être considérés comme ayant été
den beschouwd als opgesteld in uitvoering van établis en exécution de cette convention.
huidige overeenkomst.
Onderafdelina 3 Uitvoehna Sous-section 3. Mise en oeuvre
```

### pc124-cao-2005-12-22-working-time p-f1b48c3367ead4ddac11371f (context by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-f7267aaa-4d51-433a-84a9-945468ee851d, lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-472177b1-5745-472f-8c18-e28503b45327, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 57. De collectieve arbeidsovereenkomst Article 57. La convention collective de travail du 5
van 5 juli 2001 betreffende de organisatie van de juillet 2001 portant organisation du régime sectoriel
sectorale regeling van de flexibele arbeidsweek, de la semaine flexible, prolongée pour une durée
verlengd voor een jaar van 1 juli 2005 tôt 30 juni d'un an du 1 e r juillet 2005 au 30 juin 2006, par la
2006 door de collectieve arbeidsovereenkomst van convention collective de travail du 24 juin 2005 est
24 juni 2005, wordt opgeheven op de datum van abrogée à la date d'entrée en vigueur de la cette
inwerkingtreding van deze collectieve arbeidsover- convention collective de travail.
eenkomst.
Zij blijft evenwel van toepassing tijdens de geldig- Elle reste toutefois d'application pendant la durée
heidsduur tôt 31 december 2007 voor aile goedge- de validité jusqu'au 31 décembre 2007 pour toutes
keurde toetredingen die vôôr 2 december 2005 les adhésions approuvées qui ont été introduites
werden ingediend. avant le 2 décembre 2005.
Het verlengen van een toetredingsakte of collectie- La prolongation d'un acte ou d'une convention
ve toetredingsovereenkomst gebeurt overeenkom- collective d'adhésion s'effectue conformément aux
stig de bepalingen van deze collectieve arbeids- dispositions de cette convention collective de
overeenkomst. travail.
```

### pc124-cao-2005-12-22-working-time p-58aaff95c440fed03e42dc72 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-f7267aaa-4d51-433a-84a9-945468ee851d, lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-472177b1-5745-472f-8c18-e28503b45327, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 58. Deze collectieve arbeidsovereenkomst Article 58. La présente convention collective de
treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est
gesloten voor een onbepaalde tijd. conclue pour une durée indéterminée.
Zij kan worden opgezegd door één der partijen met Elle peut être dénoncée par chacune des parties
een opzegtermijn van zes maanden betekend bij moyennant un préavis de six mois notifié par lettre
een ter post aangetekende brief gericht aan de recommandée adressée au Président de la
Voorzitter van het Paritair Comité voor het Commission paritaire de la construction.
Bouwbedrijf.
CAO 22/12/2005 17 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
COLLECTIEVE TOETREDINGSOVEREENKOMST TOT DE
SECTORALE REGELING VAN DE 10 UREN PER DAG1
2
Collectieve toetredingsovereenkomst van van
de onderneming
Deze toetredingsovereenkomst moet behoorlijk ingevuld, gedateerd en ondertekend, in
dubbel exemplaar (origineel en een door de werkgever voor eensluidend verkiaarde kopie),
voor goedkeuring door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf
worden verstuurd naar:
```

### pc124-cao-2005-12-22-working-time p-a0583a6602a169e2ac122523 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-f7267aaa-4d51-433a-84a9-945468ee851d, lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-472177b1-5745-472f-8c18-e28503b45327, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2005-12-22-working-time p-a232d4e72596bde805b2a7f4 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
De bijkomende uren worden betaald aan het normale uurloon van de
betrokken arbeider. Het loon voor de bijkomende uren wordt betaald op het
ogenblik dat de inhaalrust wordt toegekend.
2.5. Altematieve uurregelingen
De verschillende uurregelingen die in toepassing van de sectorale regeling
van de flexibele arbeidsweek in de ondememing kunnen worden toegepast,
zijn opgenomen in een document dat aan deze akte wordt toegevoegd en
samen met de akte bij het arbeidsreglement wordt gevoegd.
3. Geldigheidsduur van de toetredingsakte:
7
Deze toetredingsakte is geldig van tôt .
Ze is opgesteld onder voorbehoud van goedkeuring door het Beperkt Comité van het
Paritair Comité voor het Bouwbedrijf.
4. Bijkomende verklaringen
4.1. De ondergetekende bevestigt:
• dat er in de ondememing geen vakbondsafvaardiging bestaat;
• dat de raadplegingsprocedure van de arbeiders van de ondememing werd
nageleefd overeenkomstig de bepalingen van artikel 42 van de C.A.O. van
22 december2005.
4.2. De onderqetekende verbindt zich ertoe:
```

### pc124-cao-2005-12-22-working-time p-7ac16626269c7f53667b9015 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5)

```text
• de sectorale regeling van de flexibele arbeidsweek toe te passen
overeenkomstig de bepalingen van de terzake toepasselijke collectieve
arbeidsovereenkomsten8;
b
Indien U geen andere période kiest, moet U de période gaande van 1 april tôt 31 maart van het
volgende jaar invullen
De geldigheidsduur van de toetredingsakte moet zo worden vastgesteld dat de regeling tenminste
gedurende de onder punt 2.2. van deze akte bedoelde toepassingsperiode van 12 maanden kan
worden toegepast.
De geldigheidsduur van de toetredingsakte kan ook zo worden vastgesteld dat de regeling gedurende
een tweede toepassingsperiode van 12 maanden kan worden toegepast.
8
CAO. van 22 december 2005 - arbeidstijdorganisatie.
de wettelijke regeling van de flexibele arbeidsweek (art. 20 bis van de wet
van 16/03/1971) niet toe te passen tijdens de geldigheidsduur van deze
toetredingsakte;
het tewerkstellingspeil in de ondememing te behouden tijdens de
geldigheidsduur van deze toetredingsakte;
de maandelijkse prestatiestaat9 op te maken en elke maand op te sturen
naar het Fonds voor Bestaanszekerheid van de Werkiieden uit het
```

### pc124-cao-2005-12-22-working-time p-5b77162bfc7da18e4d89a2bc (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5)

```text
Bouwbedrijf;
op vraag van het Fonds voor Bestaanszekerheid van de Werkiieden uit het
Bouwbedrijf bijkomende inlichtingen en bewijsstukken overte maken
waardoor het Fonds de toekenning van de inhaalrust kan controleren;
deze door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf
goedgekeurde toetredingsakte bij het arbeidsreglement van de
ondememing te voegen.
5. Biilagen
Ondergetekende voegt documenten als bijlage bij deze toetredingsakte
waaronder:
• Het register voor opmerkingen dat gedurende de bij punt 4.1.2. bedoelde
raadplegingsperiode ter beschikking van de arbeiders moet worden
gehouden.
• Een kopie van de normale uurregelingen die in de ondememing worden
toegepast.
• Een kopie van het bij punt 2.5. bedoelde document i.v.m. de verschillende
uurregelingen die in de ondememing toepasbaarzijn in uitvoering van de
sectorale regeling van de flexibele arbeidsweek.
Ik bevestig op mijn eer dat deze verklaring getrouw en volledig is.
Opgemaaktte , op
```

### pc124-cao-2005-12-22-working-time p-90263f0fc2552ac9f95f07f8 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
Article 6. Les différents horaires de travail applicables dans l'entreprise en exécution du
régime sectoriel des 10 heures par jour sont mentionnés dans un document annexé à la
présente convention. Ce document reprend également les horaires normaux applicables
dans l'entreprise.
```

### pc124-cao-2005-12-22-working-time p-bf007958319f762adcc1b2f6 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
Article 7. La période de 12 mois au cours de laquelle la durée hebdomadaire moyenne de
b
travail de 40 heures doit être respectée, s'étend du au .
```

### pc124-cao-2005-12-22-working-time p-6c76498a61b748d9cc64c3d0 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
Article 8. La présente convention d'adhésion, approuvée par le Comité restreint de la
Commission paritaire de la construction, et l'annexe mentionnée à l'article 6 seront jointes au
règlement de travail de l'entreprise.
```

### pc124-cao-2005-12-22-working-time p-4086460974e7c83b50a0f149 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Article 9. L'employeur s'engage:
1. A maintenir le volume d'emploi dans l'entreprise pendant la durée de validité de la
présente convention d'adhésion.
2. A établir les états mensuels de prestations(1 conformément à l'article 52 de la convention
collective de travail du 22 décembre 2005;
```

### pc124-cao-2005-12-22-working-time p-a29b2327e3041d1a70a4158a (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Article 10. La présente convention d'adhésion entre en vigueur le
et prend fin le '.
* C'est-à-dire deux heures de plus que la durée journalière normale de travail inscrite dans le règlement de travail.
' A défaut d'autre choix, la période à indiquer est celle qui s'étend du 1°' avril au 31 mars de l'année qui suit
(
' Ces documents peuvent être obtenus auprès des organisations d'employeurs du secteur de la construction ou
auprès du Fonds de Sécurité d'Existence des ouvriers de la construction
' La durée de validité de la convention d'adhésion doit être fixée de manière à permettre au moins l'application du
régime pendant la période d'application de 12 mois visée à l'article 7 de la présente convention. La durée de
validité de la convention d'adhésion peut être fixée de manière à permettre l'application du régime pendant une
deuxième période d'application de 12 mois
Cette convention est conclue sous réserve d'approbation par le Comité restreint de la
Commission paritaire.
Les parties signataires :
• Pour l'entreprise :
(nom)
(fonction)
(signature)
Pour chacune des organisations syndicales :
(nom)
```

### pc124-cao-2005-12-22-working-time p-aa71a0d004c830cdef6ce7f9 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
(fonction)
(signature)
. (nom)
. (fonction)
(signature)
. (nom)
. (fonction)
(signature)
•r
COMMISSION PARITAIRE DE LA CONSTRUCTION
ACTE D'ADHESION1 AU REGIME SECTORIEL DES
10 HEURES PAR JOUR2
Acte d'adhésion du de l'entreprise
Cet acte d'adhésion dûment complété, daté et signé doit être envoyé en double exemplaire
(original et copie certifiée conforme par l'employeur), pour approbation par le Comité
restreint de la Commission paritaire de la construction, au :
Président de la Commission paritaire de la construction
Fonds de Sécurité d'Existence des Ouvriers de la Construction
Rue Royale 132 bte 1
1000 BRUXELLES
```

### pc124-cao-2005-12-22-working-time p-829c3af4cb3e2e90fe57dde8 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
heures au moins) et/ou par l'octroi de jours de repos dès que survient une
journée ou une période d'intempéries ou de manque de travail qui, à défaut de
repos, auraient justifié la mise en chômage temporaire des ouvriers concernés
par l'application du régime.
2.4. Paiement de la rémunération des heures complémentaires
Les heures complémentaires sont rémunérées au taux normal du salaire
horaire de l'ouvrier concerné. La rémunération de ces heures complémen-
taires est payée au moment de l'introduction d'horaires de travail d'une durée
inférieure (durée minimale par jour de 6 heures au moins) et/ou de l'octroi des
jours de repos.
2.5. Horaires de travail alternatifs
Les différents horaires de travail applicables dans l'entreprise en exécution du
régime sectoriel des 10 heures par jour sont mentionnés dans un document
annexé au présent acte d'adhésion, l'ensemble étant joint au règlement de
travail de l'entreprise.
3. Durée de validité de l'acte d'adhésion
Le présent acte d'adhésion est valable du au
Cet acte est établi sous réserve de son approbation par le Comité restreint de la
Commission paritaire de la construction.
4 Déclarations de l'employeur
```

### pc124-cao-2005-12-22-working-time p-28e03aa163f7efa532563e2c (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
4.1. Le soussigné atteste:
• qu'il n'y a pas de délégation syndicale dans l'entreprise,
• que la procédure de consultation des ouvriers de l'entreprise a été
appliquée conformément aux dispositions de l'article 42 de la convention
collective de travail du 22 décembre 2005.
6
A défaut d'autre choix, la période à indiquer est celle qui s'étend du 1 er avril au 31 mars de l'année qui suit.
La durée de validité de l'acte d'adhésion doit être fixée de manière à permettre au moins l'application du régime
pendant la période d'application de 12 mois visée au point 2.2. du présent acte.
La durée de validité de l'acte d'adhésion peut être fixée de manière à permettre l'application du régime pendant
une deuxième période d'application de 12 mois.
4.2. Le soussigné s'engage:
• à appliquer le régime sectoriel des 10 heures par jour conformément aux
dispositions de la convention collective de travail applicable en la matière8;
• à maintenir le volume d'emploi dans l'entreprise pendant la durée de
validité du présent acte d'adhésion;
• à établir les états mensuels de prestations9 définis à l'article 52 de la
convention collective de travail applicable en la matière;
• à joindre au règlement de travail de l'entreprise, le présent acte d'adhésion
approuvé par le Comité restreint de la Commission paritaire de la
```

### pc124-cao-2005-12-22-working-time p-e1297cc310db6995d5e095e5 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
construction.
5. Annexes
Le soussigné joint documents en annexe au présent acte d'adhésion,
dont:
• le registre d'observations mis à la disposition des ouvriers durant la procédure
de consultation visée au point 4.1. ci-avant;
• une copie des horaires normaux applicables dans l'entreprise;
• une copie du document visé au point 2.5. ci-avant relatif aux différents
horaires de travail applicables dans l'entreprise en exécution du régime
sectoriel des 10 heures par jour.
J'affirme sur l'honneur que la présente déclaration est sincère et complète.
Fait à Je
(signature et identité de l'employeur ou de son délégué)
8
C.C.T. du 22 décembre 2005 - organisation du temps de travail
9
Ces documents peuvent être obtenus auprès des organisations d'employeurs du secteur de la construction ou
auprès du Fonds de Sécurité d'Existence des ouvriers de la construction.
COMMISSION PARITAIRE DE LA CONSTRUCTION
CONVENTION COLLECTIVE D'ADHESION AU REGIME
```

### pc124-cao-2005-12-22-working-time p-e99f1f7c8bc86c11877d6b00 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
Article 6. Les différents horaires de travail applicables dans l'entreprise en exécution
du régime sectoriel de la semaine de travail flexible sont mentionnés dans un
document annexé à la présente convention. Ce document reprend également les
horaires normaux applicables dans l'entreprise.
```

### pc124-cao-2005-12-22-working-time p-0895cb467c9ab679a0caa0db (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
Article 7. La période de 12 mois au cours de laquelle la durée hebdomadaire
moyenne de travail de 40 heures doit être respectée, s'étend du au
```

### pc124-cao-2005-12-22-working-time p-9e3161c21f45c46206929701 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
Article 8. La présente convention d'adhésion, approuvée par le Comité restreint de
la Commission paritaire de la construction, et l'annexe mentionnée à l'article 6 seront
jointes au règlement de travail de l'entreprise.
```

### pc124-cao-2005-12-22-working-time p-40b659c68b8696254e2e6fc6 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Article 10. La présente convention d'adhésion entre en vigueur le
7
et prend fin le .
Cette convention est conclue sous réserve d'approbation par le Comité restreint de la
Commission paritaire.
Les parties signataires :
• Pour l'entreprise :
(nom)
(fonction)
(signature)
• Pour chacune des organisations syndicales :
(nom)
(fonction)
(signature)
(nom)
(fonction)
(signature)
(nom)
(fonction)
(signature)
```

### pc124-cao-2005-12-22-working-time p-6659d7a48c2b2e4415c92d90 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
La durée de validité de la convention d'adhésion doit être fixée de manière à permettre au moins
l'application du régime pendant la période d'application de 12 mois visée à l'article 7 de la présente
convention. La durée de validité de la convention d'adhésion peut être fixée de manière à permettre
l'application du régime pendant une deuxième période d'application de 12 mois
COMMISSION PARITAIRE DE LA CONSTRUCTION
ACTE D'ADHESION1 AU REGIME SECTORIEL DES 9 HEURES PAR
JOUR - SEMAINE DE TRAVAIL FLEXIBLE2
3
Acte d'adhésion du de l'entreprise
Cet acte d'adhésion dûment complété, daté et signé doit être envoyé en double exemplaire
(original et copie certifiée conforme par l'employeur), pour approbation par le Comité restreint
de la Commission paritaire de la construction, au :
Président de la Commission paritaire de la construction
Fonds de Sécurité d'Existence des Ouvriers de la Construction
Rue Royale 132 bte 1
1000 BRUXELLES
1. Identification de l'employeur
Nom et prénom ou raison sociale:
Domicile ou siège social: Rue
Code postal: Commune:
```

### pc124-cao-2005-12-22-working-time p-8d43180c1e291ba7b813dab0 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-f7267aaa-4d51-433a-84a9-945468ee851d, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Téléphone:
Identité de l'employeur4:
Fonction:
Numéro d'immatriculation à l'O.N.S.S.:
Nombre de travailleurs (ouvriers et employés) déclarés à l'O.N.S.S. (au 30 juin de
l'année précédant celle de l'adhésion):
2. Introduction du régime sectoriel de la semaine de travail flexible
2.1. Régime applicable
• En application du régime sectoriel de la semaine de travail flexible, la
durée hebdomadaire normale de travail de 40 heures peut être
augmentée à concurrence d'un nombre maximum de 5 heures.
• Le crédit hebdomadaire d'heures complémentaires est utilisé au cours
des journées du lundi au vendredi, à raison d'une heure
complémentaire par jour au maximum5.
• La durée hebdomadaire moyenne de travail de 40 heures est
respectée sur une base annuelle par l'octroi de jours de repos
1
Ce modèle d'acte d'adhésion ne peut être utilisé que par les entreprises de construction n'ayant pas de
délégation syndicale et occupant moins de 50 travailleurs au 30 juin de l'année qui précède celle de l'adhésion.
•^ C.C.T du 22 décembre 2005 - organisation du temps de travail.
```

### pc124-cao-2005-12-22-working-time p-0a89fd782f07537666431001 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-f7267aaa-4d51-433a-84a9-945468ee851d, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
' Date de la signature de l'acte d'adhésion dans l'entreprise.
4
Ou de son délégué L'identité mentionnée ici doit correspondre à celle du signataire figurant à la fin du
formulaire
' C.-à-d. une heure de plus que la durée journalière normale de travail inscrite dans le règlement de travail.
rémunères.
2.2. Détermination de la période pour le respect de la durée hebdomadaire
moyenne de travail
La période de 12 mois au cours de laquelle la durée hebdomadaire moyenne
de travail de 40 heures doit être respectée s'étend du
6
au
2.3. Octroi du repos compensatoire
Les jours de repos sont octroyés dès que surviennent une journée ou une
période d'intempéries ou de manque de travail qui, à défaut de repos, auraient
justifié la mise en chômage temporaire des ouvriers concernés par
l'application du régime.
2.4. Paiement de la rémunération des heures complémentaires
Les heures complémentaires sont rémunérées au taux normal du salaire
horaire de l'ouvrier concerné. La rémunération de ces heures
```

### pc124-cao-2005-12-22-working-time p-d874513d79c7468c0ea331da (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
complémentaires est payée au moment de l'octroi des jours de repos.
2.5. Horaires de travail alternatifs
Les différents horaires de travail applicables dans l'entreprise en exécution du
régime sectoriel de la semaine de travail flexible sont mentionnés dans un
document annexé au présent acte d'adhésion, l'ensemble étant joint au
règlement de travail de l'entreprise.
Durée de validité de l'acte d'adhésion
Le présent acte d'adhésion est valable du au
Cet acte est établi sous réserve de son approbation par le Comité restreint de la
Commission paritaire de la construction.
4. Déclarations de l'employeur
4.1. Le soussigné atteste :
• qu'il n'y a pas de délégation syndicale dans l'entreprise;
• que la procédure de consultation des ouvriers de l'entreprise a été
appliquée conformément aux dispositions de l'article 42 de la convention
collective de travail du 22 décembre 2005.
4.2. Le soussigné s'engage:
• à appliquer le régime sectoriel de la semaine de travail flexible
conformément aux dispositions de la convention collective de travail
applicable en la matière 8;
```

### pc124-cao-2005-12-22-working-time p-42154030743bdcc3497292b8 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5)

```text
6
A défaut d'autre choix, la période à indiquer est celle qui s'étend du 1 er avril au 31 mars de l'année qui suit.
' La durée de validité de l'acte d'adhésion doit être fixée de manière à permettre au moins l'application du régime
pendant la période d'application de 12 mois visée au point 2.2. du présent acte.
La durée de validité de l'acte d'adhésion peut être fixée de manière à permettre l'application du régime pendant
une deuxième période d'application de 12 mois.
8
C C I du 22 décembre 2005 - organisation du temps de travail.
à ne pas appliquer, pendant la durée de validité du présent acte
d'adhésion, le régime légal de la semaine de travail flexible (art. 20bis, loi
16 mars 1971);
à maintenir le volume d'emploi dans l'entreprise pendant la durée de
validité du présent acte d'adhésion;
à établir les états mensuels de prestations9 et à communiquer ceux-ci
chaque mois au Fonds de Sécurité d'Existence des ouvriers de la
construction;
à communiquer, sur demande du Fonds de Sécurité d'Existence des
ouvriers de la construction, les renseignements complémentaires et
documents permettant au Fonds d'exercer le contrôle de l'octroi des repos
compensatoires;
```

### pc124-cao-2005-12-22-working-time p-b4b1c82fa2a54687445ae37b (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5)

```text
à joindre au règlement de travail de l'entreprise, le présent acte d'adhésion
approuvé par le Comité restreint de la Commission paritaire de la
construction.
5. Annexes
Le soussigné joint documents en annexe au présent acte d'adhésion,
dont:
• le registre d'observations mis à la disposition des ouvriers durant la procédure
de consultation visée au point 4.1. ci-avant;
• une copie des horaires normaux applicables dans l'entreprise;
• une copie du document visé au point 2.5. ci-avant relatif aux différents
horaires de travail applicables dans l'entreprise en exécution du régime
sectoriel de la semaine de travail flexible;
J'affirme sur l'honneur que la présente déclaration est sincère et complète.
Fait à Je
(signature et identité de l'employeur ou de son délégué)
9
Ces documents peuvent être obtenus auprès des organisations d'employeurs du secteur de la construction ou
auprès du Fonds de Sécurité d'Existence des ouvriers de la construction.
```

### pc124-cao-2005-12-22-working-time p-914ef690f303c9b0135d8c17 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 38. Tijdens de toepassing van een in Article 38. Pendant la durée d'application d'un
hoofdstuk 4, afdeling 2, of hoofdstuk 5 bedoelde régime de travail visé au chapitre 4, section 2 ou
arbeidsregeling, moet de in artikel 1 bedoelde on- au chapitre 5, l'entreprise visée à l'article 1 e r
dememing zich ertoe verbinden het tewerkstel- s'engage à maintenir le niveau de l'emploi dans
lingspeil in de onderneming te behouden geduren- l'entreprise durant la période d'application.
de de toepassingsperiode.
Afdelina 2 Toetredinqsprocedure Section 2. Procédure d'adhésion
Onderafdelinq 1. ToetredinQsmodaliteiten Sous-section 1. Modalités d'adhésion
```

### pc124-cao-2005-12-22-working-time p-27762598926a4a6086a1fe8e (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 39. De toetreding gebeurt voor een période Article 39. L'adhésion s'opère pour une durée
die minimum 1 en maximum 2 toepassingsperio- comportant au minimum une période d'application
den bevat. Onder toepassingsperiode van de rege- et au maximum deux périodes d'application Par
ling, verstaat men de bij artikel 48 bedoelde onon- période d'application du régime, on entend la
derbroken période van 12 maanden. période ininterrompue de 12 mois visée à l'article
48.
CAO 22/12/2005 10 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-fc3845d3881dc957b4e4cdfe (cited by lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-472177b1-5745-472f-8c18-e28503b45327)

```text
(handtekening)
• Voor elk van de vakorqanisaties:
(naam)
. (functie)
... (handtekening)
(naam)
. (functie)
... (handtekening)
(naam)
. (functie)
... (handtekening)
PARITAIR COMITE VOOR HET BOUWBEDRIJF
TOETREDINGSAKTE 1TOT DE SECTORALE REGELING VAN 10
UREN PER DAG2
3
Toetredingsakte van .... . van de onderneming
Deze toetredingsakte moet behoorlijk ingevuld, gedateerd en ondertekend, in twee
exemplaren (origineel en een door de werkgever voor eensluidend verklaarde kopie), voor
goedkeuring door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf, worden
verstuurd naar:
```

### pc124-cao-2005-12-22-working-time p-5883b88dd68573e1547e4829 (cited by lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-472177b1-5745-472f-8c18-e28503b45327)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
1. Identificatie van de werkqever
Naam en voomaam of firmanaam:
Woonplaats of sociale zetel: Straat
Postcode: Gemeente:
Telefoon:
Identiteit van de werkgever4:
Functie:
Inschrijvingsnummer R.S.Z.:
Aantal aan de R.S.Z. aangegeven werknemers (arbeiders en bedienden) op 30 juni
van het jaar voorafgaand aan de toetreding:
2. Invoering van de sectorale regeling van de flexibele arbeidsweek
2.1. Inqevoerde regelinq
• In toepassing van de sectorale regeling van de 10 uren per dag mag
de normale wekelijkse arbeidsduur van 40 uur met maximaal 10 uur
worden verhoogd.
• Het weekkrediet aan bijkomende uren wordt gebruikt in de loop van
```

### pc124-cao-2005-12-22-working-time p-78008980ca5dbb9e951fb97b (cited by lk-7bc9df00-84f8-451b-ac49-becd3d3b838f)

```text
maandag tôt vrijdag, ten belope van maximum twee bijkomende uren
per dag
• De gemiddelde wekelijkse arbeidsduur van 40 uur wordt op jaarbasis
nageleefd door het invoeren van uurregelingen van een duur die korter
is dan de wekelijkse arbeidsduur van 40 uren en/of doortoekenning
1
Dit model van toetredingsakte kan slechts worden gebruikt door de bouwondernemingen die minder dan 50
werknemers tewerkstellen op 30 juni van het aan de toetreding voorafgaande jaar en die geen
vakbondsafvaardiging hebben.
2
CAO. van 22 december 2005 - Arbeidstijdorganisatie.
3
Datum waarop de toetredingsakte in de onderneming wordt getekend.
4
Of van zijn afgevaardigde. De identiteit die hier wordt vermeld, moet overeenstemmen met die van de
ondertekenaar op het einde van het formulier.
5
D.w.z. twee uren meer dan de in het arbeidsreglement vermelde normale dagelijkse arbeidsduur.
van betaalde volledige rustdagen.
2.2. Vaststellinq van de période voor het naleven van de qemiddelde wekeliikse
```

### pc124-cao-2005-12-22-working-time p-7da2a4061958510b1b76935b (cited by lk-7bc9df00-84f8-451b-ac49-becd3d3b838f)

```text
arbeidsduur
De période van 12 maanden waarbinnen de gemiddelde wekelijkse
arbeidsduur van 40 uur moet worden nageleefd, loopt van
6
tôt .
2.3. Toekenninq inhaalrust
De naleving van de gemiddelde wekelijkse arbeidsduur van 40 uur geschiedt
door de invoering van uurregelingen met kortere duur (minimale dagelijkse
duur van minstens 6 uren) en/of door de toekenning van rustdagen zodra één
of meerdere dagen of perioden van slecht weer of gebrek aan werk
voorkomen die, indien ergeen rustdagen waren geweest, de tijdelijke
werkloosheid van de arbeiders waarop de regeling van toepassing is, zou
hebben gerechtvaardigd.
2.4. Betalinq van het loon voor de bijkomende uren
De bijkomende uren worden betaald aan het normale uurloon van de
betrokken arbeider. Het loon voor de bijkomende uren wordt betaald op het
ogenblik dat uurroosters van een kortere duur (minimale dagelijkse duur van
minstens 6 uren) worden ingediend en/of dat inhaalrust wordt toegekend.
2.5. Altematieve uurregelingen
De verschillende uurregelingen die in toepassing van de sectorale regeling
```

### pc124-cao-2005-12-22-working-time p-8286d81547687d9265f7d734 (cited by lk-7bc9df00-84f8-451b-ac49-becd3d3b838f)

```text
van de 10 uren per dag in de onderneming kunnen worden toegepast, zijn
opgenomen in een document dat aan deze akte wordt toegevoegd en samen
met de akte bij het arbeidsreglement wordt gevoegd.
3. Geldigheidsduur van de toetredingsakte:
7
Deze toetredingsakte is geldig van tôt .
Ze is opgesteld onder voorbehoud van goedkeuring door het Beperkt Comité van het
Paritair Comité voor het Bouwbedrijf.
4. Bijkomende verklarinqen
4.1. De onderqetekende bevestiqt:
• dat er in de onderneming geen vakbondsafvaardiging bestaat;
• dat de raadplegingsprocedure van de arbeiders van de onderneming werd
nageleefd overeenkomstig de bepalingen van artikel 42 van de C.A.O. van
22december2005.
6
Indien U geen andere période kiest, moet U de période gaande van 1 april tôt 31 maart van het volgende jaar
invullen
7
De geldigheidsduur van de toetredingsakte moetzo worden vastgesteld dat de regeling tenminste gedurende de
onder punt 2.2. van deze akte bedoelde toepassingsperiode van 12 maanden kan worden toegepast.
```

### pc124-cao-2005-12-22-working-time p-34605a2e4843ed7114565499 (cited by lk-7bc9df00-84f8-451b-ac49-becd3d3b838f)

```text
De geldigheidsduur van de toetredingsakte kan ook zo worden vastgesteld dat de regeling gedurende een
tweede toepassingsperiode van 12 maanden kan worden toegepast.
4.2. De ondergetekende verbindt zich ertoe:
• de sectorale regeling van de 10 uren per dag toe te passen
overeenkomstig de bepalingen van de terzake toepasselijke collectieve
arbeidsovereenkomst8;
• het tewerkstellingspeil in de ondememing te behouden tijdens de
geldigheidsduur van deze toetredingsakte;
• de maandelijkse prestatiestaat9 op te maken bepaald in artikel 52 van de
terzake toepasselijke collectieve arbeidsovereenkomst;
• deze door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf
goedgekeurde toetredingsakte bij het arbeidsreglement van de
ondememing te voegen.
5. Bijlagen
Ondergetekende voegt documenten als bijlage bij deze toetredingsakte
waaronder:
• Het register voor opmerkingen dat gedurende de bij punt 4.1. bedoelde
raadplegingsperiode ter beschikking van de arbeiders moet worden
gehouden.
• Een kopie van de normale uurregelingen die in de ondememing worden
```

### pc124-cao-2005-12-22-working-time p-38e43ef97449a22d00ab782e (context by lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
toegepast.
• Een kopie van het bij punt 2.5. bedoelde document i.v.m. de verschillende
uurregelingen die in de ondememing toepasbaarzijn in uitvoering van de
sectorale regeling van de 10 uren per dag.
Ik bevestig op mijn eer dat deze verklaring getrouw en volledig is.
Opgemaaktte , op
(Handtekening en identiteit van de werkgever of zijn afgevaardigde).
;
CAO. van 22 december 2005 - Arbeidstijdorganisatie.
9
' Deze documenten zijn verkrijgbaar bij de werkgeversorganisaties
werkgeversorç van de bouwsector of bij het Fonds voor
Bestaanszekerheid van de Werklieden uit het Bouwbedrijf.
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
COLLECTIEVE TOETREDINGSOVEREENKOMST TOT DE
SECTORALE REGELING VAN DE 9 UREN PER PAG - FLEXIBELE
ARBEIDSWEEK1
2
Collectieve toetredingsovereenkomst van van
de onderneming
```

### pc124-cao-2005-12-22-working-time p-8c773676840b4835506e28fe (context by lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 42. § 1. In de ondernemingen bedoeld bij Article 42. § 1 e r . Pour les entreprises visées à
```

### pc124-cao-2005-12-22-working-time p-7f91a79682ca0a0caf4dd2b9 (context by lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
1. Identification de l'employeur
Nom et prénom ou raison sociale:
Domicile ou siège social: Rue
Code postal: Commune:
Téléphone:
Identité de l'employeur 4 :
Fonction:
Numéro d'immatriculation à l'O.N.S.S.:
Nombre de travailleurs (ouvriers et employés) déclarés à l'O.N.S.S. (au 30 juin de
l'année précédant celle de l'adhésion):
2. Introduction du régime sectoriel des 10 heures par jour
2.1. Régime applicable
• En application du régime sectoriel des 10 heures par jour, la durée
hebdomadaire normale de travail de 40 heures peut être augmentée à
concurrence d'un nombre maximum de 10 heures.
• Le crédit hebdomadaire d'heures complémentaires est utilisé au cours
des journées du lundi au vendredi, à raison de deux heures
complémentaires par jour au maximum5.
• La durée hebdomadaire moyenne de travail de 40 heures est
respectée sur une base annuelle par l'introduction d'horaires de travail
```

### pc124-cao-2005-12-22-working-time p-a3dc2c4bcb7313d4faed831d (cited by lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 47 § 1. De werkgever voegt de uurroosters Article 47. § 1 e r . L'employeur joint les horaires de
bij zijn arbeidsreglement. Die toevoeging brengt, travail à son règlement de travail. Cet ajout
tijdens de toepassingsduur, van rechtswege de entraîne de plein droit modification du règlement
wijziging van het arbeidsreglement mee. de travail pendant la période d'application.
```

### pc124-cao-2005-12-22-working-time p-1849c5baf5d6db235754f039 (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Deze toetredingsovereenkomst moet behoorlijk ingevuld, gedateerd en ondertekend, in
dubbel exemplaar (origineel en een door de werkgever voor eensluidend verklaarde kopie),
voor goedkeuring door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf
worden verstuurd naar:
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2005-12-22-working-time p-54ec1d8e8e9b75c45aece36f (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 1. Deze collectieve toetredingsovereenkomst wordt gesloten tussen:
• De ondernemina:
- Woonplaats of sociale zetel:
- Postcode: Gemeente:
- Telefoon:
- Inschrijvingsnummer R.S.Z.:
- Aantal aan de R.S.Z. aangegeven werknemers (arbeiders en bedienden) op 30 juni van
het aan detoetreding voorafgaande jaar:
- Vertegenwoordigd door:
(naam enfunctie)
• en de volgende representatieve vakorganisaties3
- De A.C.V. Bouwen Industrie, vertegenwoordigd door:
(naam en functie)
- De Algemene Centrale, vertegenwoordigd door:
(naam enfunctie)
- De A.C.L.V.B., vertegenwoordigd door:
(naam en functie)
1
C A O . van 22 december 2005 - Arbeidstijdorganisatie.
' Datum waarop de toetredingsovereenkomst in de onderneming wordt ondertekend.
```

### pc124-cao-2005-12-22-working-time p-cf7c66e1a3dbc376f16d5cdb (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Deze overeenkomst moet worden ondertekend door een vertegenwoordiger van elk van de vakorganisaties die
zitting hebben in het Paritair Comité voor het Bouwbedrijf en die vertegenwoordigd zijn in de
vakbondsafvaardiging van de onderneming. Bij ontstentenis van een vakbondsafvaardiging moet de
overeenkomst worden ondertekend door een vertegenwoordiger van minstens 2 vakorganisaties die zitting
hebben in het Paritair Comité voor het Bouwbedrijf en die het meest representatief zijn voor het
arbeiderspersoneel van de onderneming.
```

### pc124-cao-2005-12-22-working-time p-d86577e0f8f7fcf818ce6c9e (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst is van toepassing op de onderneming
bedoeld in artikel 1 en op de arbeiders die zij tewerkstelt.
```

### pc124-cao-2005-12-22-working-time p-d9f099b91c976447a678d7f0 (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 4. De werkgever zal de regeling bedoeld in artikel 3 van deze overeenkomst
toepassen met inachtneming van de bepalingen van voormelde C.A.O. van 22 december
2005.
```

### pc124-cao-2005-12-22-working-time p-e2db08d34282da7902190d11 (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 5. In toepassing van de sectorale regeling van de flexibele arbeidsweek:
1. Mag de normale wekelijkse arbeidsduur van 40 uur met maximaal 5 uur worden
verhoogd.
2. Wordt het weekkrediet aan bijkomende uren gebruikt in de loop van maandag tôt vrijdag,
ten belope van maximum één bijkomend uur per dag4.
3. Wordt de gemiddelde wekelijkse arbeidsduur van 40 uur op jaarbasis nageleefd door
toekenning van betaalde rustdagen.
4. Worden de rustdagen toegekend zodra één of meerdere dagen of perioden van slecht
weer of gebrek aan werk voorkomen die, indien er geen rustdagen waren geweest, de
tijdelijke werkloosheid van de arbeiders waarop de regeling van toepassing is, zou
hebben gerechtvaardigd.
5. Worden de bijkomende uren betaald aan het normale uurloon van de betrokken arbeider.
Het loon voor de bijkomende uren wordt betaald op het ogenblik dat de inhaalrust wordt
toegekend.
```

### pc124-cao-2005-12-22-working-time p-d050abf11ea8d4ea91c1eae8 (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 6. De verschillende uurregelingen die in toepassing van de sectorale regeling van de
flexibele arbeidsweek in de onderneming kunnen worden toegepast, zijn in een document
opgenomen dat wordt toegevoegd aan deze overeenkomst. Dit document vermeldt
eveneens de normale uurregelingen die in de onderneming van toepassing zijn.
```

### pc124-cao-2005-12-22-working-time p-3ba15eca58d433cf80044346 (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 7. De période van 12 maanden waarbinnen de gemiddelde wekelijkse arbeidsduur
5
van 40 uur moet worden nageleefd, loopt van tôt .
```

### pc124-cao-2005-12-22-working-time p-54cefeb0979dbce8e3a684c4 (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 8. Deze toetredingsovereenkomst wordt, na goedkeuring door het Beperkt Comité
van het Paritair Comité, samen met de in artikel 6 bedoelde bijlage, bij het arbeidsreglement
van de onderneming gevoegd.
```

### pc124-cao-2005-12-22-working-time p-c9f442b0abdf03a5b4927ceb (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 9. De werkgever verbindt zich ertoe:
1. de wettelijke regeling van de flexibele arbeidsweek (art. 20bis van de wet van 16/03/1971)
niet toe te passen tijdens de geldigheidsduur van deze toetredingsovereenkomst;
2. het tewerkstellingspeil in de onderneming te behouden tijdens de geldigheidsduur van
deze toetredingsovereenkomst;
3. de maandelijkse prestatiestaten6 op te maken en elke maand op te sturen naar het Fonds
voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf;
4. op vraag van het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
bijkomende inlichtingen en bewijsstukken overte maken waardoor het Fonds de
toekenning van de inhaalrust kan controleren.
4
D.w.z. één uur meer dan de in het arbeidsreglement vermelde normale dagelijkse arbeidsduur.
b
Indien geen andere période wordt gekozen, moet de période gaande van 1 april tôt 31 maart van het volgende
jaar worden ingevuld.
Deze documenten zijn verkrijgbaar bij de werkgeversorganisaties van de bouwsector of bij het Fonds voor
Bestaanszekerheid van de Werklieden uit het Bouwbedrijf.
```

### pc124-cao-2005-12-22-working-time p-a1d4109a1c083e9bbf7cac51 (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 10. Deze toetredingsovereenkomst treedt in werking op en
7
verstrijkt op
Deze overeenkomst is gesloten onder voorbehoud van goedkeuring door het Beperkt Comité
van het Paritair Comité voor het Bouwbedrijf.
De ondertekenende partijen:
• Voor de ondememinq:
(naam)
(functie)
(handtekening)
• Voor elk van de vakorqanisaties:
(naam)
. (functie)
... (handtekening)
(naam)
. (functie)
... (handtekening)
(naam)
. (functie)
... (handtekening)
```

### pc124-cao-2005-12-22-working-time p-6b2e66618321392ca760a658 (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
' De geldigheid van de toetredingsovereenkomst moet zo worden vastgesteld dat de regeling tenminste
gedurende de bij artikel 7 bedoelde toepassingsperiode van 12 maanden kan worden toegepast De
geldigheidsduur van de toetredingsovereenkomst kan ook zo worden vastgesteld dat de regeling gedurende een
tweede toepassingsperiode van 12 maanden kan worden toegepast
z>
PARITAIR COMITE VOOR HET BOUWBEDRUF
TOETREDINGSAKTE 1TOT DE SECTORALE REGELING VAN 9
UREN PER DAG - FLEXIBELE ARBEIDSWEEK2
Toetredingsakte van van de onderneming
Deze toetredingsakte moet behoorlijk ingevuld, gedateerd en ondertekend, in twee
exemplaren (origineel en een door de werkgever voor eensluidend verklaarde kopie), voor
goedkeuring door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf, worden
verstuurd naar:
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
1. Identificatie van de werkqever
Naam en voomaam of firmanaam:
Woonplaats of sociale zetel: Straat
```

### pc124-cao-2005-12-22-working-time p-d9c290d7377fcd5f6a5c021c (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Postcode: Gemeente:
Telefoon:
Identiteit van de werkgever4:
Functie:
Inschrijvingsnummer R.S.Z.:
Aantal aan de R.S.Z. aangegeven werknemers (arbeiders en bedienden) op 30 juni
van het jaar voorafgaand aan de toetreding:
2. Invoerinq van de sectorale regeling van de flexibele arbeidsweek
2.1. Ingevoerde regeling
• In toepassing van de sectorale regeling van de flexibele arbeidsweek
mag de normale wekelijkse arbeidsduur van 40 uur met maximaal 5
uur worden verhoogd.
• Het weekkrediet aan bijkomende uren wordt gebruikt in de loop van
maandag tôt vrijdag, ten belope van maximum één bijkomend uur per
dag 5 .
• De gemiddelde wekelijkse arbeidsduur van 40 uur wordt op jaarbasis
nageleefd doortoekenning van betaalde rustdagen.
Dit model van toetredingsakte kan slechts worden gebruikt door de bouwondernemingen die minder dan 50
werknemers tewerkstellen op 30 juni van het aan de toetreding voorafgaande jaar en die geen
vakbondsafvaardiging hebben.
```

### pc124-cao-2005-12-22-working-time p-66f7e95f05c931c4d4ca0790 (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
l CAO. van 22 december 2005 - arbeidstijdorganisatie
3
Datum waarop de toetredingsakte in de onderneming wordt getekend.
4
Of van zijn afgevaardigde. De identiteit die hier wordt vermeld, moet overeenstemmen met die van de
ondertekenaar op het einde van het formulier.
5
D.w.z. één uur meer dan de in het arbeidsreglement vermelde normale dagelijkse arbeidsduur.
2.2. Vaststellinq van de période voor het naleven van de gemiddelde wekeliikse
arbeidsduur
De période van 12 maanden waarbinnen de gemiddelde wekelijkse
arbeidsduur van 40 uur moet worden nageleefd, loopt van
6
tôt .
2.3. Toekenning inhaalrust
De rustdagen worden toegekend zodra één of meerdere dagen of perioden
van slecht weer of gebrek aan werk voorkomen die, indien er geen rustdagen
waren geweest, de tijdelijke werkloosheid van de arbeiders waarop de
regeling van toepassing is, zou hebben gerechtvaardigd.
2.4. Betaling van het loon voor de bijkomende uren
```

### pc124-cao-2005-12-22-working-time p-ac96c6fd42bc4b2bc5562810 (cited by lk-f7267aaa-4d51-433a-84a9-945468ee851d, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 48. De gemiddelde wekelijkse arbeidsduur Article 48. La durée hebdomadaire moyenne de
van 40 uur moet worden nageleefd over een travail de 40 heures doit être respectée sur une
ononderbroken période van 12 maanden. période ininterrompue de 12 mois.
De werkgever bepaalt begin en einde van deze L'employeur détermine le début et la fin de cette
période in zijn toepassingsakte; indien hij dit période dans son acte d'application; à défaut, la
nalaat, wordt de période vastgesteld van 1 april tôt période est fixée du 1 e r avril au 31 mars de l'année
31 maart van het volgende jaar. suivante.
```

### pc124-cao-2005-12-22-working-time p-c32737637b3f1b2b4519b300 (cited by lk-f7267aaa-4d51-433a-84a9-945468ee851d, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 49. De bijkomende uren van het bij artikel Article 49. Les heures complémentaires du crédit
16 of bij artikel 30 bedoelde weekkrediet worden hebdomadaire visé aux articles 16 ou 30 sont
betaald aan het normale tarief van het uurloon van rémunérées au taux normal du salaire horaire de
de betrokken arbeider. l'ouvrier concerné.
Het loon voor deze bijkomende uren wordt betaald La rémunération de ces heures complémentaires
op het ogenblik dat de in artikel 17 of 32, § 2 en 3 est payée au moment de l'octroi des jours com-
bedoelde volledige rustdagen worden toegekend. plets de repos visés aux articles 17 ou 32, § 2 et 3.
```

### pc124-cao-2005-12-22-working-time p-5c90e93e41e1fa77bf18743b (cited by lk-f7267aaa-4d51-433a-84a9-945468ee851d, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 50. Indien de inhaalrust niet kan worden Article 50. Lorsque le repos compensatoire ne
toegekend vôôr het einde van de arbeids- peut être octroyé avant la fin du contrat de travail,
overeenkomst moet het loon voor de bijkomende la rémunération des heures complémentaires doit
uren worden betaald, uiterlijk op de eerste être payée au plus tard au premier jour de paie qui
betaaldag die volgt op de datum waarop de suit la date à laquelle le contrat de travail a pris fin.
arbeidsovereenkomst eindigt.
Afdeling 4. Loondocumenten Section 4. Documents de paie
```

### pc124-cao-2005-12-22-working-time p-e5d66ea11cd43200b45c0dd7 (context by lk-f7267aaa-4d51-433a-84a9-945468ee851d, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 51. Bij elke definitieve betaling van het Article 51. Lors de chaque règlement définitif de la
maandloon: rémunération du mois, l'employeur:
• vermeldt de werkgever in de afrekening voor • mentionne dans le décompte remis à l'ouvrier
de arbeider het aantal bijkomende uren waar- le nombre d'heures complémentaires pour
voor de betaling is uitgesteld overeenkomstig lequel la rémunération est différée
```

### pc124-cao-2005-12-22-working-time p-f434cf5c2271793cda31e142 (context by lk-f7267aaa-4d51-433a-84a9-945468ee851d, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 4. De bepalingen van deze collectieve Article 4. Les dispositions de cette convention
overeenkomst doen geen afbreuk aan de beschik- collective ne portent pas préjudice au temps de
baarheidstijd zoals vastgesteld door het koninklijk disponibilité tel que défini par l'arrêté royal du 10
besluit van 10 augustus 2005. août 2005.
```

### pc124-cao-2005-12-22-working-time p-4cbccd595557cf3aa1728443 (cited by lk-f7267aaa-4d51-433a-84a9-945468ee851d, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 5. De bepalingen van deze overeenkomst Article 5. Les dispositions de cette convention
zijn van toepassing op de in artikel 1 bedoelde s'appliquent aux travailleurs visés à l'article 1 e r qui
werknemers die voltijds zijn tewerkgesteld. sont occupés dans un régime de travail à temps
plein.
```

### pc124-cao-2005-12-22-working-time p-fae96c201b46df57eaa899fc (context by lk-f7267aaa-4d51-433a-84a9-945468ee851d, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 6. Mits naleving van de toepasselijke pro- Article 6. Dans le respect des procédures
cédures kan de werkgever de productietijd, de applicables, l'employeur peut adapter le temps de
werktijd en de in de onderneming toegepaste uur- production, la durée du travail et les horaires de
regelingen aanpassen aan de schommelingen in travail appliqués dans l'entreprise en fonction des
de activiteit van de onderneming. variations dans l'activité de l'entreprise.
```

### pc124-cao-2005-12-22-working-time p-b153d12455d58d2ada9e42d9 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 12. Deze overeenkomst raakt niet aan het Article 12. Cette convention ne porte pas
recht van de bij artikel 1 van deze overeenkomst préjudice au droit qu'ont les entreprises visées à
bedoelde ondernemingen te kiezen voor de l'article 1 e r d'opter pour une application du régime
toepassing van de algemene regeling van de général de la semaine de travail flexible, tel qu'il
flexibele arbeidsweek, zoals georganiseerd door est organisé par les dispositions de l'article 20bis
de bepalingen van artikel 20bis van de arbeidswet de la loi sur le travail du 16 mars 1971.
van 16 maart 1971.
Afdeling 2. Sectorale regeling Section 2. Régime sectoriel
Onderafdeling 1. Principe Sous-section 1. Principe
```

### pc124-cao-2005-12-22-working-time p-6c388900dec589d2c7826aa3 (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 13. De sectorale regeling van de flexibele Article 13. Le régime sectoriel de la semaine de
arbeidsweek die door deze collectieve arbeids- travail flexible a pour objectifs de réduire le nombre
overeenkomst wordt geregeld, beoogt de de journées de chômage temporaire et de limiter le
vermindering van het aantal dagen tijdelijke werk- recours aux heures supplémentaires, en
loosheid en de beperking van de overuren, door aménageant les horaires de travail sur une base
een flexibele aanpassing van de uurregelingen. flexible.
```

### pc124-cao-2005-12-22-working-time p-8f4ee4c3eddcd42a66f77c33 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 14. De sectorale regeling van de flexibele Article 14. Le régime sectoriel de la semaine de
arbeidsweek is een alternatief voor de regeling die travail flexible est une alternative au régime
door artikel 20bis van de arbeidswet van 16 maart organisé par l'article 20bis de la loi du 16 mars
1971 wordt georganiseerd. 1971 sur le travail.
```

### pc124-cao-2005-12-22-working-time p-63d3123d63bc90c984f5ded3 (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 15. De toepassing van de sectorale Article 15. L'utilisation du régime sectoriel de la
regeling van de flexibele arbeidsweek impliceert semaine de travail flexible entraîne renonciation,
dat gedurende de toepassingsperiode afstand durant la période d'application, à l'application du
wordt gedaan van de toepassing van de in artikel régime général visé à l'article 12.
12 bedoelde algemene regeling.
Onderafdeling 2 Biikomende uren Sous-section 2. Les heures complémentaires
```

### pc124-cao-2005-12-22-working-time p-48b823c28ee12ee5dd86147b (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 16. Door de toepassing van de sectorale Article 16. L'application du régime sectoriel de la
regeling van de flexibele arbeidsweek mag de semaine de travail flexible permet à l'employeur
werkgever de bij artikel 8 bedoelde wekelijkse d'adapter la durée hebdomadaire de travail visée à
arbeidsduur aanpassen aan de behoeften van de l'article 8 aux besoins de la production, en
productie door deze wekelijkse duur met maximum augmentant cette durée hebdomadaire à
5 uur te verhogen concurrence d'un nombre maximum de 5 heures.
Het in lid 1 bedoelde weekkrediet aan bijkomende Le crédit hebdomadaire d'heures complémentaires
uren wordt gebruikt in de loop van maandag tôt visé à l'alinéa 1 e r est utilisé au cours des journées
vrijdag, ten beloop van maximaal 1 uur per dag ten du lundi au vendredi à raison d'une heure par jour
opzichte van de in het arbeidsreglement voorziene au maximum par rapport à la durée journalière de
dagelijkse arbeidsduur. travail inscrite dans le règlement de travail.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-ff4fab2d9dc9040a3b4f4f8e (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 17. § 1. De naleving van de bij artikel 8 Article 17. § 1 e r . Le respect de la durée
bedoelde wekelijkse duur gebeurt door de hebdomadaire fixée à l'article 8 s'opère par l'octroi
toekenning van volledige betaalde rustdagen. de jours complets de repos rémunérés.
```

### pc124-cao-2005-12-22-working-time p-5e30c0204028d7a496562ce2 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
§ 2 De termijn voor de bekendmaking in geval van § 2. Le délai d'avertissement en cas de
wijziging van uurregeling moet ook in het arbeids- changement d'horaire de travail doit également
reglement van de onderneming worden opgeno- être repris dans le règlement de travail de
men. Behoudens uitzonderlijke situaties bedraagt l'entreprise. Sauf situations exceptionnelles, le
de termijn voor de bekendmaking ten minste 24 délai d'avertissement est d'au moins 24 heures à
uren vooraf. l'avance.
Hoofdstuk 2 - Gewoon arbeidsregime Chapitre 2 - Régime normal de travail
8 uren perdag 8 heures par jour
```

### pc124-cao-2005-12-22-working-time p-5b4bec81a6f29b54a9e07fb5 (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 8. De normale wekelijkse arbeidsduur is Article 8. La durée hebdomadaire normale du
vastgesteld op 40 uren en is verdeeld over de travail est fixée à 40 heures et est répartie sur les
eerste vijf dagen van de week met verplichte rust cinq premiers jours de la semaine avec repos
op zaterdag en op zondag. obligatoire le samedi et le dimanche.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Hoofdstuk 3 - 9 uren per dag Chapitre 3 - 9 heures par jour.
Uitvoering van artikel 7 van KB nr 213 Mise en œuvre de l'article 7 de l'arrêté
royal n° 213
```

### pc124-cao-2005-12-22-working-time p-ea9a12fc8486400494fa0966 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 9. Overeenkomstig artikel 7 van koninklijk Article 9. Conformément à l'article 7 de l'arrêté
besluit nr 213 van 26 september 1983 kan de da- royal n° 213 du 26 septembre 1983, la durée du
gelijkse arbeidsduur worden vastgesteld op 9 uren. travail peut être portée à 9 heures par jour.
```

### pc124-cao-2005-12-22-working-time p-8afbcd50ed5009305b0cc396 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
artikel 3 van de collectieve arbeidsovereenkomst de la convention collective de travail du 29
van 29 september 2005 ter uitvoering van artikel septembre 2005 portant exécution de l'article 26bis
26bis van de arbeidswet van 16 maart 1971. de la loi du 16 mars 1971 sur le travail.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Onderafdelinci 3. ToepassinQsvoorwaarden Sous-section 3. Conditions d'application du régime
```

### pc124-cao-2005-12-22-working-time p-cf2f751f43d0143cd8c7a445 (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 20. Het sectoraal stelsel van de flexibele Article 20. Le régime sectoriel de la semaine de
werkweek is van toepassing in de ondernemingen travail flexible est applicable dans les entreprises
bedoeld in artikel 1, nadat de werkgever tôt de visées à l'article 1 e r , après que l'employeur ait
sectorale regeling is toegetreden volgens de pro- adhéré au régime sectoriel conformément aux
cédures en regels van hoofdstuk 6. procédures et modalités déterminées par le
chapitre 6.
```

### pc124-cao-2005-12-22-working-time p-754ec217d2a1f4ba5a2c3ba9 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 21. De toetreding tôt de sectorale regeling Article 21. L'adhésion du régime sectoriel de la
van de flexibele arbeidsweek houdt in dat de semaine de travail flexible comporte l'engagement
werkgever er zich toe verbindt de contrôle- de l'employeur de respecter les procédures de
procédures op de compensatie van het bij artikel contrôle de la compensation du crédit d'heures
16 bedoelde urenkrediet en de toekenning van het visé à l'article 16 et de l'octroi de l'avantage
bij artikel 24 bedoelde specifiek voordeel, na te spécifique visé à l'article 24.
leven.
Onderafdelinq 4. Regels voor het toezicht op de Sous-section 4. Modalités de contrôle de la
compensatie van de biikomende uren compensation des heures complémentaires
```

### pc124-cao-2005-12-22-working-time p-7926c6e52eb96b8d735a488d (cited by lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 2. De compensatie gebeurt door één inhaalrust- § 2. La compensation s'opère à raison d'un jour de
dag per 8 bijkomende uren die werden gepres- repos par tranche de 8 heures complémentaires
teerd. Zij moet aan de betrokken arbeiders worden prestées. Elle doit être octroyée aux ouvriers
toegekend tijdens de ononderbroken période van concernés durant la période ininterrompue de 12
12 maanden, bedoeld in artikel 48, zodra: mois visée à l'article 48 dès que survient:
• één of meerdere dagen slecht weer voor- • une ou plusieurs journées d'intempéries qui, à
komen die, indien er geen rustdagen waren défaut de repos, auraient justifié la mise en
geweest, de tijdelijke werkloosheid van deze chômage temporaire de ces ouvriers;
arbeiders zouden gerechtvaardigd hebben;
• zich een période van gebrek aan werk om • une période de manque de travail pour causes
economische redenen aandient die, indien er économiques qui, à défaut de repos, aurait
geen rustdagen waren geweest, de tijdelijke justifié la mise en chômage temporaire de ces
werkloosheid van deze arbeiders zou ouvriers.
gerechtvaardigd hebben.
```

### pc124-cao-2005-12-22-working-time p-b699af3c3138ed6b484961c7 (cited by lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 3. De rust mag slechts op andere ogenblikken § 3. Le repos ne peut être octroyé à d'autres
dan bedoeld in paragraaf 2 worden toegekend moments que ceux visés au paragraphe 2 que
wanneer: dans les cas où:
• de interne limiet van 65 uren, bedoeld in artikel • la limite interne de 65 heures visée à l'article
26bis van de arbeidswet van 16 maart 1971, 26bis de la loi du 16 mars 1971 sur le travail
werd bereikt; est atteinte;
• de dagen of périodes die in paragraaf 2 wor- • les journées ou périodes déterminées par le
den bepaald, onvoldoende zijn om het saldo paragraphe 2 sont insuffisantes pour résorber
van bijkomende uren weg te werken vôôr het le solde d'heures complémentaires avant la fin
einde van de ononderbroken période van 12 de la période ininterrompue de 12 mois visée à
maanden, bedoeld in artikel 48. l'article 48.
```

### pc124-cao-2005-12-22-working-time p-e6c928bee848122efab82903 (cited by lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 18. De bij artikel 17 bedoelde inhaalrust Article 18. Le repos compensatoire visé à l'article
moet samenvallen met een dag waarop de 17 doit coïncider avec un jour durant lequel
arbeider normaal zou hebben gewerkt indien deze l'ouvrier aurait normalement travaillé si cet ouvrier
arbeider geen inhaalrust overeenkomstig de n'avait pas bénéficié du repos compensatoire
bepalingen van dit artikel 17 had genoten. conformément aux dispositions de cet article 17.
```

### pc124-cao-2005-12-22-working-time p-f9067ba0ac580f4270931905 (context by lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 19. De bepaling van artikel 17, § 3 doet Article 19. La disposition de l'article 17, § 3 ne
geen afbreuk aan de toepassing van de regel van porte pas préjudice à l'application de la limite
de interne grens van 130 uren, vastgesteld bij interne des 130 heures déterminée par l'article 3
```

### pc124-cao-2005-12-22-working-time p-9e5c380e537fdd7d0cda8e32 (context by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 1. Deze collectieve toetredingsovereenkomst wordt gesloten tussen:
• De ondememinq:
- Woonplaats of sociale zetel:
- Postcode: Gemeente:
- Telefoon:
- Inschrijvingsnummer R.S.Z.:
- Aantal aan de R.S.Z. aangegeven werknemers (arbeiders en bedienden) op 30 juni van
het aan de toetreding voorafgaande jaar:
- Vertegenwoordigd door:
(naam enfunctie)
• en de volqende representatieve vakorganisaties3
- De A.C.V. Bouwen Industrie, vertegenwoordigd door:
(naam en functie)
- De Algemene Centrale, vertegenwoordigd door:
(naam enfunctie)
- De A.C.L.V.B., vertegenwoordigd door:
(naam en functie)
```

### pc124-cao-2005-12-22-working-time p-73f1eeec877514a8e9d0d2fd (cited by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst is van toepassing op de onderneming
bedoeld in artikel 1 en op de arbeiders die zij tewerkstelt.
1
CAO. van 22 december 2005 - Arbeidstijdorganisatie.
Datum waarop de toetredingsovereenkomst in de onderneming wordt ondertekend.
* Deze overeenkomst moet worden ondertekend door een vertegenwoordiger van elk van de vakorganisaties die
zitting hebben in het Paritair Comité voor het Bouwbedrijf en die vertegenwoordigd zijn in de
vakbondsafvaardiging van de onderneming. Bij ontstentenis van een vakbondsafvaardiging moet de
overeenkomst worden ondertekend door een vertegenwoordiger van minstens 2 vakorganisaties die zitting
hebben in het Paritair Comité voor het Bouwbedrijf en die het meest representatief zijn voor het
arbeiderspersoneel van de onderneming.
```

### pc124-cao-2005-12-22-working-time p-b543c1443ba151e40d603f3d (context by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 3. Deze overeenkomst heeft tôt doel toe te treden tôt de sectorale regeling van de 10
uren per dag zoals georganiseerd door hoofdstuk 5 van de collectieve arbeidsovereenkomst
- arbeidstijdorganisatie die op 22 december 2005 werd gesloten in het Paritair Comité voor
het Bouwbedrijf.
```

### pc124-cao-2005-12-22-working-time p-82bd36769174aa201a3c34f4 (context by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 4. De werkgever zal de regeling bedoeld in artikel 3 van deze overeenkomst
toepassen met inachtneming van de bepalingen van voormelde C.A.O. van 22 december
2005.
```

### pc124-cao-2005-12-22-working-time p-8c330a15301832a74aa4225d (cited by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 5. In toepassing van de sectorale regeling van de 10 uren per dag:
1. Mag de normale wekelijkse arbeidsduur van 40 uur met maximaal 10 uurworden
verhoogd.
2. Wordt het weekkrediet aan bijkomende uren gebruikt in de loop van maandag tôt vrijdag,
ten belope van maximum twee bijkomende uren per dag4.
3. Wordt de gemiddelde wekelijkse arbeidsduur van 40 uur op jaarbasis nageleefd door het
invoeren van uurroosters van een duur die korter is dan de wekelijkse arbeidsduur van 40
uur en/of door toekenning van betaalde rustdagen.
4. Worden de rustdagen toegekend zodra één of meerdere dagen of perioden van slecht
weer of gebrek aan werk voorkomen die, indien er geen rustdagen waren geweest, de
tijdelijke werkloosheid van de arbeiders waarop de regeling van toepassing is, zou
hebben gerechtvaardigd.
5. Worden de bijkomende uren betaald aan het normale uurloon van de betrokken arbeider.
Het loon voor de bijkomende uren wordt betaald op het ogenblik dat de ondememing
uurroosters toepast met een duur korter dan 40 uur en/of inhaalrust toekent. Een loon van
acht uren wordt gegarandeerd.
```

### pc124-cao-2005-12-22-working-time p-eb8a7b0a5d5ba982bad2b183 (context by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 6. De verschillende uurregelingen die in toepassing van de sectorale regeling van de
10 uren per dag in de ondememing kunnen worden toegepast, zijn in een document
opgenomen dat wordt toegevoegd aan deze overeenkomst. Dit document vermeldt
eveneens de normale uurregelingen die in de ondememing van toepassing zijn.
```

### pc124-cao-2005-12-22-working-time p-d9f1e383625c958076f7ca5f (cited by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 7. De période van 12 maanden waarbinnen de gemiddelde wekelijkse arbeidsduur
5
van 40 uur moet worden nageleefd, loopt van tôt .
```

### pc124-cao-2005-12-22-working-time p-58c96fe1e2fed091cae853e3 (context by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 8. Deze toetredingsovereenkomst wordt, na goedkeuring door het Beperkt Comité
van het Paritair Comité, samen met de in artikel 6 bedoelde bijlage, bij het arbeidsreglement
van de ondememing gevoegd.
```

### pc124-cao-2005-12-22-working-time p-9d70c22a3c2340ed438e372c (cited by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 9. De werkgever verbindt zich ertoe:
1. het tewerkstellingspeil in de ondememing te behouden tijdens de geldigheidsduur van
deze toetredingsovereenkomst;
2. de maandelijkse prestatiestaten6 op te maken conform artikel 52 van de collectieve
arbeidsovereenkomst van 22 december 2005.
```

### pc124-cao-2005-12-22-working-time p-f27cd8df0f1f71210d8091e6 (cited by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 10. Deze toetredingsovereenkomst treedt in werking op en
7
verstrijkt op
4
D.w z. twee uren meer dan de in het arbeidsreglement vermelde normale dagelijkse arbeidsduur.
^ Indien geen andere période wordt gekozen, moet de période gaande van 1 april tôt 31 maart van het volgende
iaar worden ingevuld.
Deze documenten zijn verkrijgbaar bij de werkgeversorganisaties van de bouwsector of bij het Fonds voor
Bestaanszekerheid van de Werklieden uit het Bouwbedrijf.
7
De geldigheid van de toetredingsovereenkomst moet zo worden vastgesteld dat de regeling tenminste
gedurende de bij artikel 7 bedoelde toepassingsperiode van 12 maanden kan worden toegepast. De
geldigheidsduur van de toetredingsovereenkomst kan ook zo worden vastgesteld dat de regeling gedurende een
tweede toepassingsperiode van 12 maanden kan worden toegepast
Deze overeenkomst is gesloten onder voorbehoud van goedkeuring door het Beperkt Comité
van het Paritair Comité voor het Bouwbedrijf.
De ondertekenende partijen:
• Voor de ondememing:
(naam)
(functie)
```

### fps-employment-posting-sheet-pc124-en p-0f3516436078da9655d7fa8a (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 14. The sectorial regulation of flexible working week is an alternative to the scheme organized by
Art.20bis of the labour Act of 16 March 1971.
4.4.4.2.2 Subsection 2. Additional hours
```

### fps-employment-posting-sheet-pc124-en p-8f994aea36f0b3fb7f786498 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 16. By applying the sectorial regulation of the flexible working week, the employer may adjust the
working week as referred to in Article 8, to the needs of the increasing production by a weekly duration
increase up to 5 hours.
JC 124 28
Latest modification: 13/10/2026
The week credit of additional hours referred to in paragraph 1 shall be used in the course of Monday
to Friday, extending the working hours up to 1 hour per day as compared to the daily working hours
provided for in the work rules.
```

### fps-employment-posting-sheet-pc124-en p-da3dbf7067a2ca7d7b5ae579 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 17. § 1. Compliance with the weekly duration referred to in Article 8 shall be done by granting full
paid rest days.
4.4.5 10 hours a day
4.4.5.1 Principles
```

### fps-employment-posting-sheet-pc124-en p-9f688e26c6ad8890ce8c5ea4 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 29. By applying the sectorial regulation of 10 hours per day, the employer may adjust the working
week referred to in Article 8 to the needs of production by increasing or reducing the maximum weekly
working time by 10 hours.
4.4.5.2 The additional hours.
```

### fps-employment-posting-sheet-pc124-en p-b44440f33bf8ec0b7fe32e8f (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 48. The average working week of 40 hours shall be observed over a continuous period of 12
months.
The employer determines the beginning and end of this period in his application deed, if he fails to do
so, the period is determined from 1 April to 31 March of the following year.
```

### fps-employment-posting-sheet-pc124-en p-719be04aa876464aca2df40d (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 49. The additional hours of the week credit referred to in Art.16 or Art.30 shall be paid at the
normal rate of the hourly wage of the worker concerned.
The wage for these additional hours will be paid at the moment the full rest days are granted.
4.4.7 Other work regimes
```

### fps-employment-posting-sheet-pc124-en p-aa030808effcd61b2fe65905 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 53. The weekly working hours specified in Article 8 should be spread over the 6 days of the week
according to an agreement between the employer and the Trade Union delegation in the following
cases:
• Work undergoing the influence of the tides;
• Work which, because of its special nature, is subject to interruptions of varying duration;
JC 124 29
Latest modification: 13/10/2026
• Work carried out by specialized teams for the maintenance and repair of company equipment.
In the absence of a Trade Union delegation, the spreading referred to in paragraph 1 shall be done
according to an agreement between the employer and the blue collar worker.
```

### fps-employment-posting-sheet-pc124-en p-dac06528176c6ee3041c7ed8 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 12. This Agreement does not change the free choice of the companies to apply the general regime
of the flexible working week, as organized by the provisions of art.20bis of the Labour Act of 16 March
1971.
4.4.4.2 Sectorial regulation
4.4.4.2.1 Subsection 1. Principle
```

### pc124-cao-2005-12-22-working-time p-c9193ac3896d8796b5a6f5c2 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 45. § 1. Het Beperkt Comité spreekt zich uit Article 45. § 1 e r . Le Comité restreint se prononce
bij gemotiveerde beslissing. par décision motivée.
Deze beslissing wordt genomen bij eenparigheid Cette décision est prise, à l'unanimité des mem-
van de aanwezige leden, binnen een termijn van bres présents, dans un délai de six semaines à
zes weken vanaf de datum waarop de Voorzitter dater du jour de la réception, par le Président de la
van het Paritair comité het volledige dossier heeft Commission paritaire, du dossier complet tel que
ontvangen, zoals omschreven in paragraaf 2. défini au paragraphe 2.
Op gemotiveerd verzoek van een lid van het Be- Sur demande motivée d'un membre du Comité
perkt Comité, kan de bij lid 1 bedoelde termijn van restreint, le délai de six semaines visé à l'alinéa 1 e '
zes weken met twee weken worden verlengd. De peut être prolongé d'une période de deux semai-
Voorzitter van het Paritair comité brengt de werk- nes. Le Président de la Commission paritaire in-
gever op de hoogte van de verlenging van de ter- forme l'employeur de la prolongation du délai.
mijn.
```

### pc124-cao-2005-12-22-working-time p-491c64f5ab751b917871e70c (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 35. Het sectoraal stelsel van de 10 uren Article 35. Le régime sectoriel des 10 heures par
per dag is van toepassing in de ondernemingen jour est applicable dans les entreprises visées à
bedoeld in artikel 1, nadat de werkgever tôt de l'article 1 e r , après que l'employeur ait adhéré au
sectorale regeling is toegetreden volgens de régime sectoriel conformément aux procédures et
procédures en regels van hoofdstuk 6. modalités déterminées par le chapitre 6.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
t
Hoofdstuk 6 - Gemeenschappelijke bepa- Chapitre 6 - Dispositions communes aux
lingen voor de flexibele arbeidsregelingen régimes de travail flexibles
Afdeling 1. Beainselen Section 1. Principes
```

### pc124-cao-2005-12-22-working-time p-a20fc9ad7ae77bdaffa6e630 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 36. De arbeiders die betrokken zijn bij de Article 36. Les ouvriers concernés par l'application
toepassing van een in hoofdstuk 4, afdeling 2, of d'un régime de travail visé au chapitre 4, section 2
hoofdstuk 5 bedoelde arbeidsregeling, moeten ou chapitre 5 doivent être occupés dans le cadre
worden tewerkgesteld met een arbeidsovereen- d'un contrat de travail à durée indéterminée ou
komst voor onbepaalde tijd of een arbeidsovereen- d'un contrat de travail pour un travail nettement
komst voor een duidelijk omschreven werk. défini.
```

### pc124-cao-2005-12-22-working-time p-80a71aaa840cbd68dfb3dad1 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 37. § 1. Bij schorsing van de uitvoering van Article 37. § 1 e r . En cas de suspension de
de arbeidsovereenkomst wegens arbeidsonge- l'exécution du contrat de travail pour cause
schiktheid, is het gewaarborgd loon ten laste van d'incapacité de travail, la rémunération garantie
de werkgever gelijk aan een vijfde van het loon due à charge de l'employeur est égale à un
voor de in artikel 8 bedoelde wekelijkse arbeids- cinquième de la rémunération afférente à la durée
duur. de travail hebdomadaire visée à l'art. 8.
```

### pc124-cao-2005-12-22-working-time p-b86231c5b42aec4efa9d70cb (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 2 De in §1 voorgeschreven regel, geldt onder § 2 La règle définie au § 1 e r s'applique notamment
meer voor: à:
• het loon verloren wegens de carensdag zoals • la rémunération perdue en raison du jour de
bepaald in artikel 52, §1, tweede lid van de wet carence prévu à l'article 52, § 1 e r , deuxième
van 3 juli 1978 betreffende de arbeidsovereen- alinéa, de la loi du 3 juillet 1978 relative aux
komsten; contrats de travail;
• het loon verschuldigd voor een afwezigheids- • la rémunération due pour un jour d'absence
dag bedoeld bij artikel 30 van voornoemde wet visé à l'article 30 de la loi du 3 juillet 1978
van 3 juli 1978 (kort verzuim); précitée (petits chômages);
• het loon verschuldigd voor een feestdag over- • la rémunération due pour un jour férié en
eenkomstig artikel 14 van de wet van 4 januari application de l'article 14 de la loi du 4 janvier
1974 betreffende de feestdagen. 1974 relative aux jours fériés.
```

### pc124-cao-2005-12-22-working-time p-e5361f062f926b56d3ab0dac (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 2. De arbeiders worden voorafgaandelijk, via § 2. Les ouvriers sont préalablement informés, par
aanplakking in de gebouwen van de onderneming la voie d'affichage dans les locaux de l'entreprise
of op de bouwplaatsen, ingelicht over het ou sur les chantiers, de l'horaire hebdomadaire de
wekelijkse uurrooster dat voortvloeit uit het gebruik travail résultant de l'utilisation du crédit visé à
van het bij artikel 16 of 30 bedoelde krediet. l'article 16 ou à l'article 30.
CAO 22/12/2005 13 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Afdeling 3. Naleving van de gemiddelde Section 3. Respect de la durée moyenne de travail
arbeidsduur
```

### fps-employment-posting-sheet-pc124-en p-3f38561865cc3f8c9e2292f7 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 36. The blue collar workers involved in the application of labour legislation referred to in Chapter
IV, Section 2, or Chapter V, shall be employed with a permanent employment contract or an
employment contract for a specific project.
4.4.6.2 Compliance with the average working hours
```

