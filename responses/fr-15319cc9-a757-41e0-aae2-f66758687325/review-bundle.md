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
  "detail": "run by the remote factory executor at de9231dbdf0260bed10435ca1b1c6ae1a1c9d3c1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.5,
  "detail": "run by the remote factory executor at de9231dbdf0260bed10435ca1b1c6ae1a1c9d3c1"
 }
]
```

## lk-ac60b371-5051-41d9-8176-9572107a1d0a

- inputSha256: `c45e326b789190570c9d24e9b8593fdded2d7daec951346eb5464ba5556d5fb4`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1978-07-05/p-c4853f5050fa1c3503282af3 (context), joint-committees-royal-decree-1978-07-05/p-ab82b7d3c741c795ad0fdce5 (cited), joint-committees-royal-decree-1978-07-05/p-cd252bf94ee90b30bcd5f586 (context), joint-committees-royal-decree-1978-07-05/p-33c70f62a610c81af3733292 (context), joint-committees-royal-decree-1978-07-05/p-2155914f90f631dbfe8fa142 (cited), joint-committees-royal-decree-1978-07-05/p-2d256f3b52ab01cb9aee596a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac60b371-5051-41d9-8176-9572107a1d0a","kind":"exception","title":"Electrical installation and lighting fitting fall under the metal committee only when the undertaking makes the material itself","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-ab82b7d3c741c795ad0fdce5","quote":"_ fabricage van alle verlichtings- en signalisatieapparatuur, inclusief hun plaatsing wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk vervaardigt;"},{"id":"e2","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-ab82b7d3c741c795ad0fdce5","quote":"_ het aanleggen van elektrische installaties, met inbegrip van de neonisten, wanneer de onderneming het materieel dat zij installeert zelf, geheel of gedeeltelijk industrieel vervaardigt;"},{"id":"e3","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-ab82b7d3c741c795ad0fdce5","quote":"_ (herstellen, onderhouden en controle van machines, apparaten, installaties en voertuigen voortgebracht door ondernemingen die afhangen van de metaal-, machine- en elektrische bouw"},{"id":"e4","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2155914f90f631dbfe8fa142","quote":"_ het aanleggen van elektrische installaties, met inbegrip van de neonisten, wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk industrieel"},{"id":"e5","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-ab82b7d3c741c795ad0fdce5","quote":"<KB 2008-02-10/32, art. 1, 011; Inwerkingtreding : 28-02-2008>"}],"actor":{"text":"Undertakings installing electrical installations or lighting and signalling equipment.","evidenceIds":["e1","e2"]},"action":{"text":"Are examples of the metal committee's scope only when they themselves make, wholly or partly (industrially, for electrical installations), the material they install; repair, maintenance and inspection of machines and installations made by metal-sector undertakings are also listed.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The white-collar metal committee's example list repeats the electrical-installation condition.","evidenceIds":["e4"]}],"limitations":["Research package rq-adbc522a470c8578829b5f68f15146aa; reading of the royal decree of 5 July 1978 setting up certain joint committees (Gazette 28 July 1978, numac 1978070501), Justel consolidated text updated to 17 March 2015.","Archived metadata: entry into force 7 August 1978; latest amendment shown in force 15 August 2014. Later changes not verified; current applicability is unverified. Committee numbers (111, 116, 207, 209) do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","Electrical installers that do not make their material are the subject of the electricians' sub-committee (royal decree of 13 March 1985), which excludes undertakings under this committee.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-02-28","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-84ec16ed-c28b-4bca-ba2e-4292a90dd7dd

- inputSha256: `302e9aeef06abcad1b93faa1cd70abb9e61ab296e8517ba79f3d35e68d727899`
- dependencyDigests: `{}`
- passages: nar-cao-164-bicycle/p-dfb8e7d7d4c0d47a691f208f (context), nar-cao-164-bicycle/p-a18fc40941859168a257ac1b (cited), nar-cao-164-bicycle/p-dbc2d4f4cd65052ff1ba1273 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-84ec16ed-c28b-4bca-ba2e-4292a90dd7dd","kind":"reference","title":"NAR collective agreement no. 164 art. 10: concluded for an indefinite period, in force 1 May 2023, revision or termination with six months' notice","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-164-bicycle","passageId":"p-a18fc40941859168a257ac1b","quote":"Deze collectieve arbeidsovereenkomst wordt gesloten voor onbe-"},{"id":"e2","sourceId":"nar-cao-164-bicycle","passageId":"p-a18fc40941859168a257ac1b","quote":"Ze treedt in werking op 1 mei 2023."},{"id":"e3","sourceId":"nar-cao-164-bicycle","passageId":"p-a18fc40941859168a257ac1b","quote":"den herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden."},{"id":"e4","sourceId":"nar-cao-164-bicycle","passageId":"p-a18fc40941859168a257ac1b","quote":"Ze treedt in werking op 1 mei 2023."}],"actor":{"text":"Signatory interprofessional organisations (and employers bound by the agreement).","evidenceIds":["e1"]},"action":{"text":"The agreement applies for an indefinite period and may be revised or terminated at the request of the most diligent signatory with six months' notice.","evidenceIds":["e1","e3"]},"timing":[{"text":"In force from 1 May 2023.","evidenceIds":["e2"]}],"quantities":[{"text":"Six months' notice for revision or termination.","evidenceIds":["e3"]}],"limitations":["Research package rq-d4a20c2c26a20713a23372c75b6db4b7. Reading of the archived National Labour Council collective agreement no. 164 of 24 January 2023 (PDF). It is an interprofessional collective agreement, not legislation; the NAR asked for it to be made generally binding by royal decree, but no such decree is in the archived copy, so binding status for non-signatory employers is not verified here.","PDF extraction splits sentences over lines with hyphenation; quotes are single extracted lines.","Whether it has been revised or terminated since, and whether a royal decree made it generally binding, is not in the archive. Signatory names in the passage are representatives of organisations and are not reproduced.","Sector or company agreements with a specific bicycle allowance take precedence (art. 2, § 2); for PC 124, REG-f8914123 records a sector bicycle allowance (€0.24 per km in the 2019 travel agreement) that replaces refund and mobility allowance. No executable rule; Flie computes no pay. Empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-05-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 10."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242

- inputSha256: `8c4cf4a3324434a3db50525c5eae46cab6cc03c551f333f23fe3d64b1ae896db`
- dependencyDigests: `{}`
- passages: nar-cao-164-bicycle/p-34540cdb280ebc7f5f541afe (context), nar-cao-164-bicycle/p-ffe2c51b5c491b7cce8845f8 (cited), nar-cao-164-bicycle/p-8a95016d53f20fa502db7476 (context), nar-cao-164-bicycle/p-5c73d2d0a401325fbb23764e (cited), nar-cao-164-bicycle/p-94f933bd24bac775d61a25be (cited), nar-cao-164-bicycle/p-dfb8e7d7d4c0d47a691f208f (context), nar-cao-164-bicycle/p-a18fc40941859168a257ac1b (cited), nar-cao-164-bicycle/p-dbc2d4f4cd65052ff1ba1273 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242","kind":"obligation","title":"NAR collective agreement no. 164 arts. 7-8: allowance paid with the usual pay period; employee signs a declaration on honour of kilometres and days cycled per month; employer sets frequency and controls","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-164-bicycle","passageId":"p-ffe2c51b5c491b7cce8845f8","quote":"De tegemoetkoming van de werkgever wordt gestort ter gelegen-"},{"id":"e2","sourceId":"nar-cao-164-bicycle","passageId":"p-ffe2c51b5c491b7cce8845f8","quote":"heid van de betaalperiode die in de onderneming gebruikelijk is."},{"id":"e3","sourceId":"nar-cao-164-bicycle","passageId":"p-5c73d2d0a401325fbb23764e","quote":"nemer een verklaring op erewoord in te vullen en te ondertekenen waarin hij het aantal"},{"id":"e4","sourceId":"nar-cao-164-bicycle","passageId":"p-5c73d2d0a401325fbb23764e","quote":"kilometers vermeldt dat hij met de fiets aflegt tussen zijn woonplaats en de plaats van"},{"id":"e5","sourceId":"nar-cao-164-bicycle","passageId":"p-5c73d2d0a401325fbb23764e","quote":"tewerkstelling, evenals het betrokken aantal dagen in die maand."},{"id":"e6","sourceId":"nar-cao-164-bicycle","passageId":"p-94f933bd24bac775d61a25be","quote":"§ 2. De frequentie van de verklaring en de modaliteiten voor de controle van de in die ver-"},{"id":"e7","sourceId":"nar-cao-164-bicycle","passageId":"p-94f933bd24bac775d61a25be","quote":"klaring vermelde gegevens moeten door de werkgever worden vastgesteld."},{"id":"e8","sourceId":"nar-cao-164-bicycle","passageId":"p-a18fc40941859168a257ac1b","quote":"Ze treedt in werking op 1 mei 2023."}],"actor":{"text":"Employer paying the bicycle allowance and the employee claiming it.","evidenceIds":["e1","e3"]},"action":{"text":"The employee completes and signs a declaration on honour stating the kilometres cycled between home and workplace and the number of days in the month; the employer pays the allowance with the company's usual pay period.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The employer sets the frequency of the declaration and how its data are checked.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Paid at the usual pay period of the undertaking.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-d4a20c2c26a20713a23372c75b6db4b7. Reading of the archived National Labour Council collective agreement no. 164 of 24 January 2023 (PDF). It is an interprofessional collective agreement, not legislation; the NAR asked for it to be made generally binding by royal decree, but no such decree is in the archived copy, so binding status for non-signatory employers is not verified here.","PDF extraction splits sentences over lines with hyphenation; quotes are single extracted lines.","A Flie feature could at most collect the worker's monthly declaration (days and km) for the payroll provider; it must not infer cycling from location data.","Sector or company agreements with a specific bicycle allowance take precedence (art. 2, § 2); for PC 124, REG-f8914123 records a sector bicycle allowance (€0.24 per km in the 2019 travel agreement) that replaces refund and mobility allowance. No executable rule; Flie computes no pay. Empty collections do not imply absence.","Opus review 10 December 2026: the agreement is suppletive (art. 2, § 2 and its commentary): where a sector or company agreement grants a specific allowance for cycling to work, that agreement's conditions and amounts apply instead (lk-dcf73e89-d939-41ab-b2d9-b16ed0f5df99). Check the joint committee's own mobility agreement (for construction, PC 124) before applying these figures."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-05-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 7, Art. 8."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-58f62193-c9f4-47ed-8873-368de4650e07

- inputSha256: `879a63a34d85bded78af025f918ddb47f0c6db57fad3b1fb21e915733eb853ae`
- dependencyDigests: `{}`
- passages: pc124-agency-work-cao-2014-12-04/p-a968d8b7b7f9e970b4be18f7 (context), pc124-agency-work-cao-2014-12-04/p-01408de6cf6377f3e0639177 (cited), pc124-agency-work-cao-2014-12-04/p-3e89dc361f5e7aac925da180 (context), pc124-agency-work-cao-2014-12-04/p-7e71ad8864e0356c0ef25ce0 (context), pc124-agency-work-cao-2014-12-04/p-ec877b3e7ad7f10de1ccddb9 (cited), pc124-agency-work-cao-2014-12-04/p-9314aebd86860acc0ff9defc (context), pc124-agency-work-binding-2015-10-26/p-8948372cbdd1714f4734e43e (context), pc124-agency-work-binding-2015-10-26/p-8f31fbdc11c6f97d4e641d8a (cited), pc124-agency-work-binding-2015-10-26/p-31d75e5b863cdd6875d7c201 (context), pc124-agency-work-cao-2014-12-04/p-301c53f642136c67eb957c05 (context), pc124-agency-work-cao-2014-12-04/p-184c0a8f03abd5070ae253d8 (cited), pc124-agency-work-cao-2014-12-04/p-b613a26c01f0d7c3dc3be32c (context), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-58f62193-c9f4-47ed-8873-368de4650e07","kind":"prohibition","title":"PC 124 agency-work CAO of 4 December 2014 art. 13: no agency employment of a worker the undertaking dismissed in the previous 12 months","actor":{"text":"Construction undertaking (PC 124 user of agency work), as one of the user conditions the agreement lays down (art. 2).","evidenceIds":["e1","e5"]},"action":{"text":"May not employ a manual worker as an agency worker if that same undertaking dismissed him or her during the 12 months before the request.","evidenceIds":["e1","e2","e3","e4","e6"]},"timing":[{"text":"Look-back period: the 12 months preceding the request (aanvraag) for the agency worker.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"12 months.","evidenceIds":["e3"]}],"limitations":["Research package rq-22bfea0fd96bfe4b4bb2feca36251cbb. The deposited bilingual PDF (FOD WASO, CAO 125614/CO/124) is a two-column extraction in which Dutch and French fragments alternate on each line; quotes are Dutch line fragments copied exactly, including hyphenation and OCR errors. The agreement was made generally binding by the royal decree of 26 October 2015 (Gazette of 24 November 2015, archived as source pc124-agency-work-binding-2015-10-26); per art. 17 it applies from 1 October 2014 for an indefinite duration. Later amendment or termination was not verified.","Evidence e6 is the same article in the annex to the binding royal decree (different source, context). \"Ontslagen\" is read as dismissal by the employer; whether termination by mutual agreement or expiry of a fixed-term contract counts was not verified. The \"request\" is presumably the user's request to the agency; not defined in the text read.","Flie could at most show an office-side reminder when a former worker of the company is entered as an agency worker; the company decides. No executable rule; empty collections do not imply absence."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-cao-2014-12-04","passageId":"p-01408de6cf6377f3e0639177","quote":"Artikel 13. Een bouwonderneming kan een arbei-"},{"id":"e2","sourceId":"pc124-agency-work-cao-2014-12-04","passageId":"p-01408de6cf6377f3e0639177","quote":"der niet als uitzendkracht tewerkstellen indien hij in"},{"id":"e3","sourceId":"pc124-agency-work-cao-2014-12-04","passageId":"p-01408de6cf6377f3e0639177","quote":"de loop van de 12 maanden voorafgaand aan de"},{"id":"e4","sourceId":"pc124-agency-work-cao-2014-12-04","passageId":"p-01408de6cf6377f3e0639177","quote":"aanvraag, door deze onderneming werd ontslagen."},{"id":"e5","sourceId":"pc124-agency-work-cao-2014-12-04","passageId":"p-ec877b3e7ad7f10de1ccddb9","quote":"en bepaalt de voorwaarden waaraan de gebruikers"},{"id":"e6","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8f31fbdc11c6f97d4e641d8a","quote":"Art. 13. Een bouwonderneming kan een arbeider niet als uitzendkracht tewerkstellen indien hij in de loop van de 12 maanden voorafgaand aan de aanvraag, door deze onderneming werd ontslagen."},{"id":"e7","sourceId":"pc124-agency-work-cao-2014-12-04","passageId":"p-184c0a8f03abd5070ae253d8","quote":"kracht op 1 oktober 2014 en wordt gesloten voor en vigueur le 1er octobre 2014 pour une durée"},{"id":"e8","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e7","e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 13, Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3fc62f94-3334-47ce-a677-9050d3724155

- inputSha256: `24d59be35c4b2c56f63440e048c590e9dc308b7782b9c4d4e86155b252803e7b`
- dependencyDigests: `{}`
- passages: pc124-agency-work-cao-2014-12-04/p-38353eefe156d5e6c6fc38f9 (cited), pc124-agency-work-cao-2014-12-04/p-10834b72328e7cfb0a3750aa (context), pc124-agency-work-binding-2015-10-26/p-9f893a01906e298c9311c594 (context), pc124-agency-work-binding-2015-10-26/p-885245650cdeb31b65484f99 (cited), pc124-agency-work-binding-2015-10-26/p-05327ad65df6b7beca0dec82 (context), pc124-agency-work-cao-2014-12-04/p-301c53f642136c67eb957c05 (context), pc124-agency-work-cao-2014-12-04/p-184c0a8f03abd5070ae253d8 (cited), pc124-agency-work-cao-2014-12-04/p-b613a26c01f0d7c3dc3be32c (context), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3fc62f94-3334-47ce-a677-9050d3724155","kind":"obligation","title":"PC 124 agency-work CAO of 4 December 2014, erratum to art. 9, third paragraph: regulated-profession functions only for a user meeting Constructiv's access conditions","actor":{"text":"PC 124 construction undertaking using agency workers (user), and the construction temporary-work agency placing them.","evidenceIds":["e4","e5","e6"]},"action":{"text":"An agency worker may be placed in a function within the regulated professions only with a user that itself holds the access-to-profession conditions set by the board of directors of fbz-fse Constructiv.","evidenceIds":["e4","e5","e6","e7","e8"]},"conditions":[{"text":"The erratum corrects the Dutch text of art. 9, third paragraph, of CAO 125614/CO/124 (the article number is garbled in the extraction as \"':i}\"); the corrected wording matches art. 9, third paragraph, in the annex to the binding royal decree of 26 October 2015.","evidenceIds":["e1","e2","e3","e9"]}],"limitations":["Research package rq-22bfea0fd96bfe4b4bb2feca36251cbb. The deposited bilingual PDF (FOD WASO, CAO 125614/CO/124) is a two-column extraction in which Dutch and French fragments alternate on each line; quotes are Dutch line fragments copied exactly, including hyphenation and OCR errors. The agreement was made generally binding by the royal decree of 26 October 2015 (Gazette of 24 November 2015, archived as source pc124-agency-work-binding-2015-10-26); per art. 17 it applies from 1 October 2014 for an indefinite duration. Later amendment or termination was not verified.","Evidence e9 is from the binding royal decree (a different source, context only). The rest of art. 9 (agency work only in the normal functions of the undertaking's normal activity and under its work rules) is not covered by this proposition.","Which professions are \"regulated\" for this purpose and what Constructiv's board has set as access conditions were not verified; access-to-profession rules are regional since 2014-2015 and may differ. Flie checks no profession licences on this basis. No executable rule; empty collections do not imply absence."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-cao-2014-12-04","passageId":"p-38353eefe156d5e6c6fc38f9","quote":"CAOnr. 125614/CO/124"},{"id":"e2","sourceId":"pc124-agency-work-cao-2014-12-04","passageId":"p-38353eefe156d5e6c6fc38f9","quote":"Verbetering van de Nederlandstalige tekst:"},{"id":"e3","sourceId":"pc124-agency-work-cao-2014-12-04","passageId":"p-38353eefe156d5e6c6fc38f9","quote":"- artikel ':i} 3de lid} moet als volgt gelezen worden:"},{"id":"e4","sourceId":"pc124-agency-work-cao-2014-12-04","passageId":"p-38353eefe156d5e6c6fc38f9","quote":"ieder geval, een functie die kadert in de"},{"id":"e5","sourceId":"pc124-agency-work-cao-2014-12-04","passageId":"p-38353eefe156d5e6c6fc38f9","quote":"gereglementeerde beroepen kan enkel ter beschikking"},{"id":"e6","sourceId":"pc124-agency-work-cao-2014-12-04","passageId":"p-38353eefe156d5e6c6fc38f9","quote":"gesteld worden van een gebruiker die de voorwaarden"},{"id":"e7","sourceId":"pc124-agency-work-cao-2014-12-04","passageId":"p-38353eefe156d5e6c6fc38f9","quote":"van toegang tot het beroep bezit vastgesteld door de"},{"id":"e8","sourceId":"pc124-agency-work-cao-2014-12-04","passageId":"p-38353eefe156d5e6c6fc38f9","quote":"Raad van Bestuur van [bz-fse Constructiv. »."},{"id":"e9","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-885245650cdeb31b65484f99","quote":"In ieder geval, een functie die kadert in de gereglementeerde beroepen kan enkel ter beschikking gesteld worden van een gebruiker die de voorwaarden van toegang tot het beroep bezit vastgesteld door de raad van bestuur van fbz-fse Constructiv."},{"id":"e10","sourceId":"pc124-agency-work-cao-2014-12-04","passageId":"p-184c0a8f03abd5070ae253d8","quote":"kracht op 1 oktober 2014 en wordt gesloten voor en vigueur le 1er octobre 2014 pour une durée"},{"id":"e11","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e10","e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of the agreement, Art. 9."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-883c1b44-21a8-4a67-810e-20df01428899

- inputSha256: `3890f739930413fe3d9c59f1bcc67f1329c7419c57353f9ff530d9b23d02d4c6`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-c0f2017e5c781754fcb167da (context), pc124-cao-2005-12-22-working-time/p-61f2e0d234069b6ac9b02bf4 (cited), pc124-cao-2005-12-22-working-time/p-b153d12455d58d2ada9e42d9 (context), pc124-cao-2005-12-22-working-time/p-5b4bec81a6f29b54a9e07fb5 (context), pc124-cao-2005-12-22-working-time/p-ea9a12fc8486400494fa0966 (cited), pc124-cao-2005-12-22-working-time/p-e01ff46dd78e982d372cd5bf (context), pc124-cao-2005-12-22-working-time/p-54991d22ac6b49efed965e34 (context), pc124-cao-2005-12-22-working-time/p-85e1ff983ebe350eaf48ef56 (cited), pc124-cao-2005-12-22-working-time/p-bd1c4091ef3c8f16ee1e6d27 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-20dca576856104e5d0c74265 (cited), royal-decree-213-1983/p-e9fbc1d0454f447ff2b0bcef (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-883c1b44-21a8-4a67-810e-20df01428899","kind":"obligation","title":"PC 124 working-time CAO 2005 art. 11 (full-time workers): hours worked under art. 7 of RD no. 213 shown separately on the pay slip (CAO written for the pre-2008 text of art. 7)","actor":{"text":"Employer of full-time PC 124 manual workers (CAO art. 5) for hours worked under art. 7 of royal decree no. 213 of 26 September 1983. The CAO (art. 9) reads art. 7 as allowing the daily working time to be set at 9 hours; that is art. 7 as it stood when the CAO was made. Art. 7 was replaced from 26 June 2008 and, as in force, allows the art. 19 Labour Act limits to be exceeded by up to 180 hours per calendar year during the summer or a period of intense activity, at most 1h30 a day (wording in force from 20 January 2022), at normal pay.","evidenceIds":["e1","e2","e6","e7","e17","e9","e10","e11","e16"]},"action":{"text":"Must enter the hours worked under that provision separately on the pay statement (loonafrekening).","evidenceIds":["e3","e4"]},"conditions":[{"text":"Art. 7 § 1 of royal decree no. 213 as in force: the worker chooses compensatory rest or a 20% supplement per extra hour; for the first 130 hours the employer needs the prior agreement of the majority of the union delegation, or informs the joint committee chair where there is no delegation (since 20 May 2010).","evidenceIds":["e12","e13","e14"]}],"timing":[{"text":"On the pay statement of the pay period in which the hours were worked; CAO in force 1 January 2006.","evidenceIds":["e4","e5","e8"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). No royal decree making it generally binding is in the archived sources, so its binding force beyond the signatory organisations and their members was not verified. In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; neither changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); it does not make the CAO of 22 December 2005 itself generally binding. Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Which hours count as \"worked under art. 7 RD 213\" is not defined in the passage. For Flie: time records may need to keep such hours identifiable for the payroll file; Flie does not produce the pay slip.","LR5 improvement 2026-12-11: currency. Art. 7 of royal decree no. 213 was replaced by the Act of 8 June 2008, art. 63, in force 26 June 2008 (e9), and amended by the Acts of 28 April 2010 (in force 20 May 2010, e14), 23 April 2015 (Saturday regime) and 12 December 2021 (in force 20 January 2022, e16). As in force it allows the art. 19 Labour Act limits to be exceeded by 180 hours per calendar year during the summer or a period of intense activity (e10), at most 1h30 a day, paid at the normal wage (e11), with compensatory rest or a 20% supplement per extra hour at the worker's choice (e12); for the first 130 hours the employer needs the prior agreement of the majority of the union delegation, and without a delegation the chair of the joint committee is informed (e13); see lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e. The CAO's 9-hour wording (art. 9, e6) refers to the earlier text of art. 7, which is not archived. Read as written, art. 11 covers the hours worked under art. 7; applied today that means the hours under the art. 7 regime as in force, but how the CAO's arts. 9-11 fit the replaced art. 7 is not settled by the archived texts. Removed the earlier guess (\"hours beyond 8 a day in the 9-hour regime\").","LR5 improvement 2026-12-11: scope. Art. 5 of the CAO (e17) makes its provisions apply only to the art. 1 workers employed full time (\"werknemers die voltijds zijn tewerkgesteld\"); part-time workers fall outside this CAO rule.","LR5 improvement 2026-12-11: the archived FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-nl, guidance only, last changed 13 October 2026, section 4.4, passage p-1f1f4f0674cc2537d0a4b3e0) lists the CAO of 22 December 2005 (78810) with a royal decree of 24 September 2006 (Belgian Official Gazette 15 December 2006) and the amending CAO of 26 June 2023 (181723) with a royal decree of 25 December 2023 (Gazette 23 January 2024). Those royal decrees are not archived and were not read, so general binding force of the CAO of 22 December 2005 stays unverified; the posting sheet is guidance, not proof."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-61f2e0d234069b6ac9b02bf4","quote":"Artikel 11. De in toepassing van artikel 7 van het"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-61f2e0d234069b6ac9b02bf4","quote":"KB nr. 213 van 26 september 1983 gepresteerde"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-61f2e0d234069b6ac9b02bf4","quote":"uren moeten afzonderlijk worden ingeschreven op"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-61f2e0d234069b6ac9b02bf4","quote":"de loonafrekening van de betaalperiode tijdens"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-61f2e0d234069b6ac9b02bf4","quote":"welke zij werden gepresteerd."},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ea9a12fc8486400494fa0966","quote":"gelijkse arbeidsduur worden vastgesteld op 9 uren."},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-85e1ff983ebe350eaf48ef56","quote":"van toepassing op de werkgevers en de arbeiders"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e9","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Art. 7.<W 2008-06-08/31, art. 63, 011; Inwerkingtreding : 26-06-2008>"},{"id":"e10","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"overschreden worden [1 met 180 uren]1 per kalenderjaar gedurende de zomerperiode of een periode van intense activiteit"},{"id":"e11","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"per dag]3, bezoldigd tegen het normale loon."},{"id":"e12","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"kunnen inhaalrustdagen toegekend worden of kan een loontoeslag van 20 % per bijkomend uur toegekend worden."},{"id":"e13","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Voor de eerste 130 uren van de in het eerste lid bedoelde overschrijding van de grenzen van de arbeidsduur dient de werkgever vooraf het akkoord van de meerderheid van de vakbondsafvaardiging te verkrijgen. Bij ontstentenis van een vakbondsafvaardiging wordt de voorzitter van het paritair"},{"id":"e14","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"<W 2010-04-28/01, art. 113, 012; Inwerkingtreding : 20-05-2010>"},{"id":"e16","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"<W 2021-12-12/11, art. 2, 015; Inwerkingtreding : 20-01-2022>"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e18","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"<W 2021-12-12/11, art. 2, 015; Inwerkingtreding : 20-01-2022>"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-20","evidenceIds":["e18","e19"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 11, Art. 9, Art. 1, Art. 58, Art. 5. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dde67007-33be-4bfe-95bd-877b9ddb3d94

- inputSha256: `aeca1c670aebd93f2707a240328ec5dd5197cc1204c2006fe7494a581142b411`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (cited), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-c5c056a7dfb5d1b566f24184 (cited), pc124-cao-2005-12-22-working-time/p-4722a4a5a9950d808c06d5d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dde67007-33be-4bfe-95bd-877b9ddb3d94","kind":"reference","title":"PC 124 working-time CAO 2005 arts. 57-58: in force 1 January 2006 for an indefinite period, six months' notice; 2001 flexible-week CAO repealed with transition to 31 December 2007","actor":{"text":"Signatory parties of the PC 124 CAO of 22 December 2005 and employers that adhered to the earlier sector flexible-week regime.","evidenceIds":["e1","e6"]},"action":{"text":"The CAO enters into force on 1 January 2006 for an indefinite period and can be terminated by any party with six months' notice by registered letter to the chair of PC 124. It repeals the CAO of 5 July 2001 on the sector flexible week (as extended by the CAO of 24 June 2005) from its entry into force. From the same date, art. 56 (context) also repeals the CAO of 6 December 1973 on working time and art. 2 of the CAO of 4 October 2001.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e14"]},"exceptions":[{"text":"The 2001 CAO stays applicable until 31 December 2007 for approved adhesions submitted before 2 December 2005; extensions of an adhesion follow the new CAO.","evidenceIds":["e10","e11","e12","e13"]}],"timing":[{"text":"1 January 2006 (entry into force); transition until 31 December 2007.","evidenceIds":["e2","e10"]}],"quantities":[{"text":"Notice period six months.","evidenceIds":["e5"]}],"limitations":["Research package rq-e4ff7df2c21778288b7252d8e79cad91. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). No royal decree making it generally binding is in the archived sources, so its binding force beyond the signatory organisations and their members was not verified. In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Art. 56 (e14) is a context passage. Whether the 2005 CAO was later terminated or replaced as a whole was not verified; the archived 2014 and 2023 PC 124 agreements amend rather than replace it (art. 53bis inserted in 2014 and replaced in 2023; art. 54 supplemented in 2023), and the amending CAO of 8 October 2009 (96322/CO/124, source pc124-cao-2009-10-08-working-time-amendment) replaces only art. 54 with effect from 1 October 2009, has the same period of validity and notice terms as the 2005 CAO (its art. 4) and does not change arts. 57-58. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); it does not make the CAO of 22 December 2005 itself generally binding. Historical transition only; no executable rule. Empty collections do not imply absence.","LR5 improvement 2026-12-11: the art. 56 repeals moved from the conditions to the action; they are further repeals from the same date, not a condition of arts. 57-58.","LR5 improvement 2026-12-11: the FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-en; guidance, not law; latest modification 13/10/2026; passages p-7a8c3d24f71275b4942f1c09 and p-f0e8a44a011b49a422cf011f) lists this agreement as 'CLA of 22 December 2005 (78810) (R.D.24/09/2006 - B.O.G.15/12/2006)', i.e. as made generally binding by a royal decree of 24 September 2006 (Belgian Official Gazette 15 December 2006). That decree is not archived and was not read, so binding force beyond the signatory organisations and their members remains unverified."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"Artikel 58. Deze collectieve arbeidsovereenkomst"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"gesloten voor een onbepaalde tijd."},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"Zij kan worden opgezegd door één der partijen met"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"een opzegtermijn van zes maanden betekend bij"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f1b48c3367ead4ddac11371f","quote":"Artikel 57. De collectieve arbeidsovereenkomst"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f1b48c3367ead4ddac11371f","quote":"van 5 juli 2001 betreffende de organisatie van de"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f1b48c3367ead4ddac11371f","quote":"sectorale regeling van de flexibele arbeidsweek,"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f1b48c3367ead4ddac11371f","quote":"24 juni 2005, wordt opgeheven op de datum van"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f1b48c3367ead4ddac11371f","quote":"heidsduur tôt 31 december 2007 voor aile goedge-"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f1b48c3367ead4ddac11371f","quote":"keurde toetredingen die vôôr 2 december 2005"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f1b48c3367ead4ddac11371f","quote":"Het verlengen van een toetredingsakte of collectie-"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f1b48c3367ead4ddac11371f","quote":"stig de bepalingen van deze collectieve arbeids-"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c5c056a7dfb5d1b566f24184","quote":"• collectieve arbeidsovereenkomst van 6 de-"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e15"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 58, Art. 57, Art. 56."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-61a7956c-991d-45d2-91b6-ec2778742ca5

- inputSha256: `a4b98f2d38a69206dcf05d7c30179102f8b5dc50ebe09318d2af7000bc5684c8`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-working-time-organisation/p-b504ace78b675cc9a7849805 (context), pc124-cao-2014-06-12-working-time-organisation/p-947f30e4948809623f756d17 (cited), pc124-cao-2014-06-12-working-time-organisation/p-f625b53adbfc599f8cf51b9d (cited), pc124-cao-2014-06-12-working-time-organisation/p-a72fc973e826775bfaeb421e (context), pc124-cao-2014-06-12-working-time-organisation/p-fe7437c7a5d96fc606e52fd4 (context), pc124-cao-2014-06-12-working-time-organisation/p-22bff2fb6029b164e38a19ea (cited), pc124-cao-2014-06-12-working-time-organisation/p-36d2b6d503811a773a397f8c (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-61a7956c-991d-45d2-91b6-ec2778742ca5","kind":"obligation","title":"PC 124 working-time CAO of 12 June 2014: who must sign the collective accession agreement","actor":{"text":"PC 124 employer and trade unions concluding the collective accession agreement under the 2014 working-time CAO (now used to raise the art. 26bis § 2bis non-recovery quota; until 31 January 2017 also the § 1bis internal limit).","evidenceIds":["e1","e5"]},"action":{"text":"The agreement identifies the company (including its workforce of blue- and white-collar workers at 30 June of the year before accession) and is signed by the employer and by a representative of each trade union sitting in PC 124 that is represented in the company's union delegation.","evidenceIds":["e1","e2","e3","e5","e6","e7"]},"exceptions":[{"text":"Without a union delegation, it is signed by the employer and by a representative of at least two trade unions sitting in PC 124 that are the most representative of the company's blue-collar workers.","evidenceIds":["e4","e6"]}],"limitations":["Research package rq-a703b5e596631fadf2e0d0cbd726af1c (batch P1-039).","LR5 improvement 2026-12-11: the action and exception now name the employer's signature (CAO art. 9 § 1, second and third paragraphs, p-22bff2fb6029b164e38a19ea), and the actor no longer describes the agreement as being on the internal limit only: since 1 February 2017 the Labour Act sets the art. 26bis § 1bis internal limit at 143 hours, so the agreement's remaining purpose is the § 2bis non-recovery quota (lk-ee8be655-010c-4ce4-8927-636e8c204e33).","Source is the deposited PC 124 collective agreement of 12 June 2014 (deposit 20 June 2014, registered 19 August 2014, registration number extracted by OCR as '1230501C0/124') with its annexed model forms; a collective agreement, not legislation. No royal decree declaring it generally binding is archived in the repo, so its binding force for employers outside the signatory organisations is unverified. Art. 14 § 1 states indefinite duration and entry into force on 1 January 2014; check whether later PC 124 agreements (for example pc124-cao-2023-06-26-working-time-organisation, which amends other working-time agreements but was not seen to change these annexes) or the Labour Act 16 March 1971 art. 26bis as currently in force changed the procedure.","Model-form footnote repeating art. 9 § 1 of the CAO (context evidence e5); union names (CSC/ACV, Centrale Générale/ABVV, CGSLB/ACLVB) as printed in 2014. Form fields for names of representatives contain no personal data in the source.","The PDF extraction contains scanning noise lines; the checkbox glyph of the model form is extracted as 'D' or '•'. Quotes keep the extracted characters.","Index labels are mechanical: passage p-22bff2fb6029b164e38a19ea is labelled 'Art. 7' but contains art. 9 § 1 of the CAO, and the 'Art. 1' passages are art. 1 of the annexed model accession agreement, not of the CAO.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-947f30e4948809623f756d17","quote":"Article 1 er. Cette convention collective de travail est conclue entre:"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-947f30e4948809623f756d17","quote":"- occupant travailleurs (ouvriers et employés) au 30 juin de."},{"id":"e3","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-947f30e4948809623f756d17","quote":"2 Cette convention doit être signée par un représentant de chacune des organisations syndicales\nsiégeant dans la Commission paritaire de la Construction qui sont représentées au sein de la délégation"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-f625b53adbfc599f8cf51b9d","quote":"syndicale de l'entreprise. A défaut de délégation syndicale, la convention doit être signée par un\nreprésentant d'au moins deux organisations syndicales siégeant au sein de la Commission paritaire de\nla construction et qui sont les plus représentatives du personnel ouvrier de l'entreprise."},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-22bff2fb6029b164e38a19ea","quote":"La convention collective d'adhésion est signée par"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-22bff2fb6029b164e38a19ea","quote":"l'employeur et par un représentant de chacune des"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-22bff2fb6029b164e38a19ea","quote":"getekend door de werkgever en een"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le\n2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 1, Art. 7."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-caec6365-8166-4c80-b551-83772d65952b

- inputSha256: `a8a0235a08e69e281965801d0fbee48cab876df196e3aa48f8c17975d9205831`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-working-time-organisation/p-bd70deb8bff18c17a1f207f3 (context), pc124-cao-2014-06-12-working-time-organisation/p-39e6e5878da28573cb26b6a5 (cited), pc124-cao-2014-06-12-working-time-organisation/p-c8b8171120786a44943da725 (context), pc124-cao-2014-06-12-working-time-organisation/p-d2ca8b9298e38a1feaddaa38 (context), pc124-cao-2014-06-12-working-time-organisation/p-2a7cc5943fd7a93f7153881a (cited), pc124-cao-2014-06-12-working-time-organisation/p-119962e3159f3a08032b7d52 (context), pc124-cao-2014-06-12-working-time-organisation/p-1182da4cc16037ac6cd8124c (context), pc124-cao-2014-06-12-working-time-organisation/p-9df649aa6ff5733ce7b86891 (cited), pc124-cao-2014-06-12-working-time-organisation/p-6a4e6bb684fc0f9040f26060 (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-caec6365-8166-4c80-b551-83772d65952b","kind":"deadline","title":"PC 124 (2014): Restricted Committee decides on adhesion within 6 weeks (extendable by 2); no decision means approval; motivated refusal means no effect","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-39e6e5878da28573cb26b6a5","quote":"van de aanwezige leden, binnen een termijn van membres présents, dans un délai de six semaines"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-39e6e5878da28573cb26b6a5","quote":"Beperkt Comité, kan de bij lid 1 bedoelde termijn restreint, le délai de six semaines visé à l'alinéa 1er"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-2a7cc5943fd7a93f7153881a","quote":"informe l'employeur dans les 8 jours de la décision"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-2a7cc5943fd7a93f7153881a","quote":"A défaut d'une décision dans le délai visé à l'article"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-2a7cc5943fd7a93f7153881a","quote":"est considéré comme ayant été approuvé."},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-2a7cc5943fd7a93f7153881a","quote":"En cas de refus motivé d'approbation dans le délai"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-2a7cc5943fd7a93f7153881a","quote":"ayant été établis en exécution de cette convention."},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-9df649aa6ff5733ce7b86891","quote":"Cet acte est établi sous réserve de son approbation par le Comité restreint de la"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le\n2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une"}],"actor":{"text":"The PC 124 Restricted Committee and its chair, deciding on adhesion acts and agreements under the 2014 agreement.","evidenceIds":["e1","e8"]},"action":{"text":"The committee decides by motivated decision, by unanimity of the members present, within six weeks of the chair receiving the complete file, extendable by two weeks on a member's motivated request; the chair informs the employer within 8 days of the decision; without a decision in time the adhesion is deemed approved; after a motivated refusal in time it cannot be regarded as made under the agreement.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"timing":[{"text":"Six weeks (+ two) for the decision; 8 days to inform the employer.","evidenceIds":["e1","e2","e3"]}],"limitations":["Research package rq-ff0462c9bc79f542c754f2e974ac3b60. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on modernisation of labour law and working-time organisation, in force 1 January 2014 for an indefinite period (Art. 14 § 1); no royal decree making it generally binding is among the archived sources, so its binding status beyond the signatory organisations and their members was not verified; later amendment of the articles cited (other than Art. 53bis, replaced in 2023) was not verified either. The underlying statutory limits are in Art. 26bis of the Labour Act of 16 March 1971 (see existing proposition lk-55db2d4e-9368-4791-8cbd-e0f22d61e444 on art. 26bis §§ 1bis and 2bis).","LR5 improvement 2026-12-11: the action now says 'by unanimity of the members present' ('bij eenparigheid van de aanwezige leden' / 'à l'unanimité des membres présents', art. 10 § 1). The art. 10 rule is also stated from the FPS guidance sheet in lk-cda80e0d-c449-44a2-8530-05d4cb8c3912 (overlap recorded there; not merged).","Art. 10 § 1 (p-39e6e5878da28573cb26b6a5) is outside the assigned passages and cited as context. The parallel 2005 rule is in existing proposition lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 10, Art. 11, Art. 14."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ece96708-d8c6-4371-9e52-e46475574612

- inputSha256: `13bd85a67e5a197adbc04dc883ff8921c0ce93c358bfb12cf86cf02c92c57311`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-working-time-organisation/p-1182da4cc16037ac6cd8124c (context), pc124-cao-2014-06-12-working-time-organisation/p-9df649aa6ff5733ce7b86891 (cited), pc124-cao-2014-06-12-working-time-organisation/p-6a4e6bb684fc0f9040f26060 (cited), pc124-cao-2014-06-12-working-time-organisation/p-ee793ac7622b9a3c29ff5127 (context), pc124-cao-2014-06-12-working-time-organisation/p-12060ed289e63dd6dec66a61 (cited), pc124-cao-2014-06-12-working-time-organisation/p-e90d85483f36adb78f2e2c2a (context), pc124-cao-2014-06-12-working-time-organisation/p-1a3a759d24ed8328955d1db2 (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ece96708-d8c6-4371-9e52-e46475574612","kind":"deadline","title":"PC 124 (2014): adhesion act validity - indefinite, 2 years with tacit renewal, or 2 years; termination by registered letter at least 6 months before the end of the reference year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-9df649aa6ff5733ce7b86891","quote":"D pour une durée indéterminée. Il peut être dénoncé par lettre recommandée"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-9df649aa6ff5733ce7b86891","quote":"adressée à l'employeur au plus tard 6 mois avant la fin de chaque période de"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-9df649aa6ff5733ce7b86891","quote":"D pour une durée déterminée de 2 ans. Il est reconduit tacitement sauf"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-9df649aa6ff5733ce7b86891","quote":"D pour une durée limitée à 2 ans sans tacite reconduction. Dans ce cas, un"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-9df649aa6ff5733ce7b86891","quote":"nouvel acte d'adhésion est nécessaire pour remettre en oeuvre l'article 26 bis"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-12060ed289e63dd6dec66a61","quote":"schrijven dat ten laatste 6 maanden vex5r het einde van elke referentieperiode"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-6a4e6bb684fc0f9040f26060","quote":"La durée de validité de l'acte d'adhésion doit être précisée en noircissant la case qui convient."},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le\n2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une"}],"actor":{"text":"PC 124 companies adhering by adhesion act under the 2014 agreement, and their workers.","evidenceIds":["e1"]},"action":{"text":"The act states one validity option: indefinite (terminable by registered letter to the employer at least 6 months before the end of any one-year reference period under Art. 6); 2 years with tacit renewal unless opposed by registered letter within the same notice; or 2 years without renewal, after which a new act is needed to apply Art. 26bis again.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"timing":[{"text":"Notice: at least 6 months before the end of the reference year (1 April-31 March, or 1 July-30 June for HVAC/sanitary).","evidenceIds":["e2","e6"]}],"limitations":["Research package rq-ff0462c9bc79f542c754f2e974ac3b60. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on modernisation of labour law and working-time organisation, in force 1 January 2014 for an indefinite period (Art. 14 § 1); no royal decree making it generally binding is among the archived sources, so its binding status beyond the signatory organisations and their members was not verified; later amendment of the articles cited (other than Art. 53bis, replaced in 2023) was not verified either. The underlying statutory limits are in Art. 26bis of the Labour Act of 16 March 1971 (see existing proposition lk-55db2d4e-9368-4791-8cbd-e0f22d61e444 on art. 26bis §§ 1bis and 2bis).","Template content of the annexed form; whether the collective adhesion agreement form has the same options was not checked in detail.","Since 1 February 2017 Labour Act art. 26bis § 1bis (archived consolidated labour-act-1971, replaced by the Act of 5 March 2017) sets the internal limit at 143 hours by law and lets only a generally binding collective agreement raise it, so the § 1bis part of the adhesion route (internal limit raised from 91 to at most 143 hours) has had no effect since then. Whether the adhesion act still matters for the § 2bis hours (91 hours not counted at the worker's request, raisable to 130 or 143 hours by procedures the King sets) was not assessed.","LR5 improvement 2026-12-11: added the limitation that the § 1bis part of the adhesion route has had no effect since the statutory 143-hour limit of 1 February 2017.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 14."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455

- inputSha256: `a1de851250248219e0f7ba662941cd38f9e5f6b8bb6a89af5593a0e11a98374a`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-e1017e5ec3e182a13291f2a7 (context), fps-employment-posting-sheet-pc124-en/p-afc637afbf97262feb9da9a2 (cited), fps-employment-posting-sheet-pc124-en/p-090af73db45f2aab30209eb4 (cited), fps-employment-posting-sheet-pc124-en/p-0c1e7e265e534f349cc5da8d (context), pc124-cao-2014-06-12-working-time-organisation/p-4b41ac51315f844bc06b6c5e (context), pc124-cao-2014-06-12-working-time-organisation/p-5bedb022b48629b69219fe68 (cited), pc124-cao-2014-06-12-working-time-organisation/p-3ba6f49fd6a07bba27b9ac7d (cited), pc124-cao-2014-06-12-working-time-organisation/p-d447cf6b7daa9813f1402742 (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455","kind":"exception","title":"PC 124 overtime opt-out quota (CLA 123050 art. 5 § 2): hours worked under art. 7 of royal decree no. 213 are outside the 91-hour (143 with accession) quota of hours the worker may choose not to recover; if the worker also exceeds the limits under Labour Act art. 25 or 26 § 1, 3°, the opt-out maximum is 180 hours a year; the worker chooses freely","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-afc637afbf97262feb9da9a2","quote":"and / or the number of hours for which the worker may choose to opt out of compensatory rest from"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-090af73db45f2aab30209eb4","quote":"worker may choose to opt out of compensatory rest, the hours based on Art. 7 of the R.D.No. 213 of"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-090af73db45f2aab30209eb4","quote":"or hours for which the blue collar worker may choose to opt out of compensatory rest amounts to a"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-090af73db45f2aab30209eb4","quote":"The worker is free to opt out or not for these hours."},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"§ 2. Ne sont pas comprises dans ce maximum de"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"récupérer, les heures fondées sur l'article 7 de"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"récupérer est égal à 180 heures maximum par"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"L'ouvrier garde la liberté du choix pour la récupéra"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"La délégation syndicale a la compétence"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-3ba6f49fd6a07bba27b9ac7d","quote":"choix de l'ouvrier n'est pas respectée."},{"id":"e11","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le\n2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une"}],"actor":{"text":"PC 124 employers and their manual workers who work overtime.","evidenceIds":["e1","e5"]},"action":{"text":"Hours worked under art. 7 of royal decree no. 213 of 26 September 1983 are not counted in the maximum of 91 hours (143 hours with accession) a year for which the worker may choose not to take compensatory rest; where the company uses art. 7 of royal decree no. 213 and the worker also exceeds the normal working-time limits under Labour Act art. 25 and/or 26 § 1, 3°, the number of hours for which the worker may choose not to take compensatory rest is at most 180 a year.","evidenceIds":["e2","e3","e5","e6","e7"]},"conditions":[{"text":"The worker keeps the free choice whether or not to recover these hours; the union delegation may intervene with the employer if that free choice is not respected.","evidenceIds":["e4","e8","e9","e10"]}],"quantities":[{"text":"Opt-out quota 91 hours a year (143 with accession); combined maximum 180 hours a year.","evidenceIds":["e1","e3","e5","e7"]}],"limitations":["Sources: deposited bilingual CLA of 12 June 2014 (123050/CO/124, pc124-cao-2014-06-12-working-time-organisation, in force 1 January 2014 per its art. 14 § 1) and the FPS Employment posting sheet for joint committee 124, English version (guidance, INSTRUCTION). The royal decree of 10 April 2015 declaring the CLA generally binding (cited by the sheet) is not archived and was not read; later amendments to arts. 5 and 6 were not found in the archived PC 124 texts but are not certified absent.","The same rule is also recorded from the deposited CLA in lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d; the raising from 91 to 143 hours through accession is covered by lk-0a960278-e03e-40bf-b1be-f538ef987416 and lk-980fb672-e4d9-44be-a863-e2d8476f7a6a. Royal decree no. 213 art. 7 and Labour Act art. 26bis § 2bis were not read in full for this record.","LR5 improvement 2026-12-11: split from the compound record lk-4d22b522-2a7a-45d4-8a9f-dbdce2109910, which joined this rule (art. 5 § 2) with the one-year catch-up period of art. 6 (now lk-f3badd61-a25b-4f29-967c-11da79a2c61d). Two independent reviews (package lp-f81bf31a3c3471a1617eaa29) found the catch-up period is the reference period for recovering exceedances, not a timing element of this exception. The deposited CLA 123050 is now cited, and the union delegation's competence to intervene (art. 5 § 2, last sentence) is added.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4d22b522-2a7a-45d4-8a9f-dbdce2109910","evidenceIds":["e5"],"note":"Atomic successor: CLA 123050 art. 5 § 2 (hours under royal decree no. 213 art. 7 outside the opt-out quota; 180-hour combined maximum)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 26."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d

- inputSha256: `bd79afb0ed73243cb1e570af960ecf522396b357ec6bba691c42c1398c211c20`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-working-time-organisation/p-4b41ac51315f844bc06b6c5e (context), pc124-cao-2014-06-12-working-time-organisation/p-5bedb022b48629b69219fe68 (cited), pc124-cao-2014-06-12-working-time-organisation/p-3ba6f49fd6a07bba27b9ac7d (cited), pc124-cao-2014-06-12-working-time-organisation/p-d447cf6b7daa9813f1402742 (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d","kind":"threshold","title":"PC 124: hours under art. 7 of RD 213 are outside the 91/143-hour no-recovery quota; combined maximum 180 hours; free choice of the worker","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"§ 2. Zijn niet begrepen in dit maximum van 91 uur § 2. Ne sont pas comprises dans ce maximum de"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"KB nr. 213 van 26 september 1983. l'arrêté royal n° 213 du 26 septembre 1983."},{"id":"e3","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"est égal à 180 heures maximum par"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"niet af te zien van inhaalrust voor deze uren. tion ou non de ces heures"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"De syndicale delegatie heeft de bevoegdheid om La délégation syndicale a la compétence"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-3ba6f49fd6a07bba27b9ac7d","quote":"wanneer de vrije keuze van de arbeider niet wordt d'intervenir auprès de l'employeur si la liberté de"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le\n2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une"}],"actor":{"text":"PC 124 blue-collar workers who may choose not to take recovery rest for overtime.","evidenceIds":["e1"]},"action":{"text":"Hours based on Art. 7 of royal decree no. 213 of 26 September 1983 do not count towards the 91-hour (143 with adhesion) yearly maximum; where the company uses Art. 7 RD 213 and the worker also exceeds normal limits under Art. 25 and/or 26 § 1, 3° of the Labour Act, the number of hours the worker may choose not to recover is at most 180 a year; the choice remains free and the union delegation may intervene with the employer if it is not respected.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"quantities":[{"text":"91 (143 with adhesion); combined maximum 180 hours per year.","evidenceIds":["e1","e3"]}],"limitations":["Research package rq-ff0462c9bc79f542c754f2e974ac3b60. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on modernisation of labour law and working-time organisation, in force 1 January 2014 for an indefinite period (Art. 14 § 1); no royal decree making it generally binding is among the archived sources, so its binding status beyond the signatory organisations and their members was not verified; later amendment of the articles cited (other than Art. 53bis, replaced in 2023) was not verified either. The underlying statutory limits are in Art. 26bis of the Labour Act of 16 March 1971 (see existing proposition lk-55db2d4e-9368-4791-8cbd-e0f22d61e444 on art. 26bis §§ 1bis and 2bis).","Passage p-3ba6f49fd6a07bba27b9ac7d is outside the assigned passages and cited as context. The interaction with the 2005 agreement's 9-hour-day rules (Art. 7 RD 213) was not analysed.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 26."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9e97f20c-5644-46dd-b312-06e58f04057b

- inputSha256: `9cb1a06e27f6634b7a2f35d8c2754364ffd8bbb54a6162f0b7abd258c9a59ab3`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-working-time-organisation/p-e5922c1906aef793097309e4 (context), pc124-cao-2014-06-12-working-time-organisation/p-5d0f09fb799fd522602b151b (cited), pc124-cao-2014-06-12-working-time-organisation/p-2b444c0684f87b10b1e0ac6e (context), pc124-cao-2014-06-12-working-time-organisation/p-f794ebb8be7c6023635e7b93 (context), pc124-cao-2014-06-12-working-time-organisation/p-5490ae22f26347893dd3c8ae (cited), pc124-cao-2014-06-12-working-time-organisation/p-7acec496d7aa41efda7be3c8 (context), pc124-cao-2014-06-12-working-time-organisation/p-3ba6f49fd6a07bba27b9ac7d (context), pc124-cao-2014-06-12-working-time-organisation/p-d447cf6b7daa9813f1402742 (cited), pc124-cao-2014-06-12-working-time-organisation/p-806bca6eb584aedca571d9e1 (cited), pc124-cao-2014-06-12-working-time-organisation/p-45152e490aad215039e3c6a2 (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e97f20c-5644-46dd-b312-06e58f04057b","kind":"deadline","title":"PC 124 working-time CAO of 12 June 2014, model collective accession agreement art. 5: duration options and termination at least 6 months before the end of a one-year reference period","actor":{"text":"PC 124 employer and the trade-union signatories of a company-level collective accession agreement (the model 'collectieve toetredingsovereenkomst' / 'convention d'adhésion' annexed to the CAO), used to raise the art. 26bis § 2bis non-recovery quota from 91 to 143 hours (and, until 31 January 2017, also the art. 26bis § 1bis internal limit).","evidenceIds":["e1","e5"]},"action":{"text":"The parties tick one of three durations: indefinite (terminable), a fixed 2 years renewed tacitly unless opposed, or a maximum of 2 years without tacit renewal.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Termination of an indefinite agreement, or opposition to tacit renewal of a 2-year agreement, is made by registered letter sent to the employer.","evidenceIds":["e2","e3"]}],"timing":[{"text":"The registered letter must be sent at the latest 6 months before the end of each one-year reference period defined by art. 6 of the CAO of 12 June 2014.","evidenceIds":["e2","e3"]},{"text":"Art. 6 sets the one-year recovery (reference) period from 1 April to 31 March, or from 1 July to 30 June for companies installing heating, ventilation, air conditioning or sanitary installations.","evidenceIds":["e7","e8"]}],"limitations":["Research package rq-a703b5e596631fadf2e0d0cbd726af1c (batch P1-039).","LR5 improvement 2026-12-11: the actor described the agreement as raising the internal limit and the non-recovery quota; since 1 February 2017 the Labour Act sets the art. 26bis § 1bis internal limit at 143 hours (Act of 5 March 2017, art. 5; lk-55db2d4e-9368-4791-8cbd-e0f22d61e444), so only the § 2bis quota purpose is current (lk-ee8be655-010c-4ce4-8927-636e8c204e33). The duration options and the 6-month notice are unaffected.","Source is the deposited PC 124 collective agreement of 12 June 2014 (deposit 20 June 2014, registered 19 August 2014, registration number extracted by OCR as '1230501C0/124') with its annexed model forms; a collective agreement, not legislation. No royal decree declaring it generally binding is archived in the repo, so its binding force for employers outside the signatory organisations is unverified. Art. 14 § 1 states indefinite duration and entry into force on 1 January 2014; check whether later PC 124 agreements (for example pc124-cao-2023-06-26-working-time-organisation, which amends other working-time agreements but was not seen to change these annexes) or the Labour Act 16 March 1971 art. 26bis as currently in force changed the procedure.","This is the text of a model form annexed to the CAO, not an operative article; the duration chosen in a concrete company agreement governs. A form limited to 2 years requires a new accession act to keep applying art. 26bis (stated in the accession-act model, not quoted here).","The PDF extraction contains scanning noise lines; the checkbox glyph of the model form is extracted as 'D' or '•'. Quotes keep the extracted characters.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5d0f09fb799fd522602b151b","quote":"Artikel 5. Deze toetredingsovereenkomst wordt afgesloten3:"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5d0f09fb799fd522602b151b","quote":"D voor onbepaalde duur. De overeenkomst kan worden opgezegd per\naangetekend schrijven dat ten laatste 6 maanden vôôr het einde van elke\nreferentieperiode van één jaar, zoals bepaald door artikel 6 van de cao van\n12 juni 2014, naar de werkgever wordt verzonden."},{"id":"e3","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5d0f09fb799fd522602b151b","quote":"D voor een bepaalde duur van 2 jaar. De overeenkomst wordt stilzwijgend\nverlengd, behoudens verzet per aangetekend schrijven dat ten laatste 6"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5d0f09fb799fd522602b151b","quote":"D voor een duur beperkt tot 2 jaar zonder stilzwijgende verlenging."},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5490ae22f26347893dd3c8ae","quote":"Article 5. Cette convention d'adhésion est conclue3:"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5490ae22f26347893dd3c8ae","quote":"• pour une durée limitée à 2 ans sans tacite reconduction."},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-d447cf6b7daa9813f1402742","quote":"1 april tot 31 maart."},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-806bca6eb584aedca571d9e1","quote":"30 juni vbor de ondernemingen waarvan de"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le\n2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 5, Art. 6."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f3badd61-a25b-4f29-967c-11da79a2c61d

- inputSha256: `53cbbe939d5860af59b3ba83084baf56d53ae9312592335aaf21eb19d36a2c2e`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-090af73db45f2aab30209eb4 (context), fps-employment-posting-sheet-pc124-en/p-0c1e7e265e534f349cc5da8d (cited), fps-employment-posting-sheet-pc124-en/p-d7f00053dcf7bc9ceb56b3ac (cited), fps-employment-posting-sheet-pc124-en/p-5ea19936b25cfbdd08cf810b (context), pc124-cao-2014-06-12-working-time-organisation/p-3ba6f49fd6a07bba27b9ac7d (context), pc124-cao-2014-06-12-working-time-organisation/p-d447cf6b7daa9813f1402742 (cited), pc124-cao-2014-06-12-working-time-organisation/p-806bca6eb584aedca571d9e1 (cited), pc124-cao-2014-06-12-working-time-organisation/p-45152e490aad215039e3c6a2 (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f3badd61-a25b-4f29-967c-11da79a2c61d","kind":"deadline","title":"PC 124 catch-up period (CLA 123050 art. 6): the period for recovering exceedances of working time under Labour Act art. 26bis is one year, from 1 April to 31 March; from 1 July to 30 June for firms installing heating, ventilation and air-conditioning or sanitary installations","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0c1e7e265e534f349cc5da8d","quote":"The catch-up period of one year is set from 1 April to 31 March."},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d7f00053dcf7bc9ceb56b3ac","quote":"• the construction of installations for heating, ventilation and air conditioning;"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0c1e7e265e534f349cc5da8d","quote":"Art. 6. § 1. Pursuant to Article 26 bis of the Labour Code of March 16, 1971, the catch-up period for"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d7f00053dcf7bc9ceb56b3ac","quote":"§ 2. In deviation of paragraph 1, the catch-up period of one year is set from 1 July to 30 June for the"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d7f00053dcf7bc9ceb56b3ac","quote":"• the construction of sanitary facilities."},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-d447cf6b7daa9813f1402742","quote":"récupération des dépassements de la durée du"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-d447cf6b7daa9813f1402742","quote":"travail est portée à une année."},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-d447cf6b7daa9813f1402742","quote":"van 1 april tot 31 maart."},{"id":"e9","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-806bca6eb584aedca571d9e1","quote":"annuelle de récupération est fixée du 1er juillet au"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-806bca6eb584aedca571d9e1","quote":"• de travaux d'installation de chauffage, de"},{"id":"e11","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-806bca6eb584aedca571d9e1","quote":"• de travaux d'installations sanitaires."},{"id":"e12","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le\n2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une"}],"actor":{"text":"PC 124 employers whose manual workers exceed the working-time limits and must recover the exceedances under Labour Act art. 26bis.","evidenceIds":["e3","e6"]},"action":{"text":"In implementation of Labour Act art. 26bis, the recovery (catch-up) period for exceedances of working time is one year, fixed from 1 April to 31 March.","evidenceIds":["e1","e3","e6","e7","e8"]},"exceptions":[{"text":"By derogation, the one-year period runs from 1 July to 30 June for firms whose activity consists of installing heating, ventilation and air-conditioning or sanitary installations.","evidenceIds":["e2","e4","e5","e9","e10","e11"]}],"timing":[{"text":"Reference year 1 April to 31 March; 1 July to 30 June for heating, ventilation, air-conditioning and sanitary installation firms.","evidenceIds":["e1","e4","e8","e9"]}],"limitations":["Sources: deposited bilingual CLA of 12 June 2014 (123050/CO/124, pc124-cao-2014-06-12-working-time-organisation, in force 1 January 2014 per its art. 14 § 1) and the FPS Employment posting sheet for joint committee 124, English version (guidance, INSTRUCTION). The royal decree of 10 April 2015 declaring the CLA generally binding (cited by the sheet) is not archived and was not read; later amendments to arts. 5 and 6 were not found in the archived PC 124 texts but are not certified absent.","The same periods are also recorded in lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a. How exceedances are counted and recovered is governed by Labour Act art. 26bis, not read in full for this record.","LR5 improvement 2026-12-11: split from the compound record lk-4d22b522-2a7a-45d4-8a9f-dbdce2109910, which recorded this period as the timing of the art. 5 § 2 opt-out exception (now lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455). Two independent reviews (package lp-f81bf31a3c3471a1617eaa29) found art. 6 is a separate, independently amendable rule. The deposited CLA 123050 is now cited, and the sanitary-installations indent, missing from the original's evidence, is quoted.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4d22b522-2a7a-45d4-8a9f-dbdce2109910","evidenceIds":["e6"],"note":"Atomic successor: CLA 123050 art. 6 (one-year catch-up period)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 6."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe

- inputSha256: `0a1da4d446ee42df22bac88c3606ea140b026ccc1d41392f614b4735bd708b0c`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-218ce7c8a39657b788575a02 (context), fps-employment-posting-sheet-pc124-en/p-60c430b8dc87572d80e72ae3 (cited), fps-employment-posting-sheet-pc124-en/p-6db550060d42657aa20adf7f (context), fps-employment-posting-sheet-pc124-en/p-5ae3f9f9a390be9435344e29 (cited), fps-employment-posting-sheet-pc124-en/p-5fa258ca2f8430313c06eef5 (cited), fps-employment-posting-sheet-pc124-en/p-14733e0436cc99b12374fb3f (context), pc124-cao-2014-06-12-working-time-organisation/p-acc7bbf57f64b7e2fda1c1e9 (context), pc124-cao-2014-06-12-working-time-organisation/p-202bad0f8f3bc0762923070d (cited), pc124-cao-2014-06-12-working-time-organisation/p-e531cf2d67ec3bc7c84428b0 (context), pc124-cao-2014-06-12-working-time-organisation/p-fe7437c7a5d96fc606e52fd4 (context), pc124-cao-2014-06-12-working-time-organisation/p-22bff2fb6029b164e38a19ea (cited), pc124-cao-2014-06-12-working-time-organisation/p-36d2b6d503811a773a397f8c (cited), pc124-cao-2014-06-12-working-time-organisation/p-d5ae952339f1b1ba10a2f6fa (context), pc124-cao-2014-06-12-working-time-organisation/p-9df649aa6ff5733ce7b86891 (context), pc124-cao-2014-06-12-working-time-organisation/p-6a4e6bb684fc0f9040f26060 (cited), pc124-cao-2014-06-12-working-time-organisation/p-1a3a759d24ed8328955d1db2 (context), pc124-cao-2014-06-12-working-time-organisation/p-bd70deb8bff18c17a1f207f3 (context), pc124-cao-2014-06-12-working-time-organisation/p-39e6e5878da28573cb26b6a5 (cited), pc124-cao-2014-06-12-working-time-organisation/p-c8b8171120786a44943da725 (context), pc124-cao-2014-06-12-working-time-organisation/p-d2ca8b9298e38a1feaddaa38 (context), pc124-cao-2014-06-12-working-time-organisation/p-2a7cc5943fd7a93f7153881a (cited), pc124-cao-2014-06-12-working-time-organisation/p-119962e3159f3a08032b7d52 (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe","kind":"obligation","title":"PC 124 joint accession agreement (CLA 123050 arts. 7 § 3 and 9): other firms give the union delegation a copy of the completed agreement, have it signed by the employer and union representatives, and send it in duplicate to the chairman of Joint Committee 124 for approval","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-60c430b8dc87572d80e72ae3","quote":"§ 3. The other companies shall use the ad hoc accession form labelled \"joint accession agreement\"."},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-5ae3f9f9a390be9435344e29","quote":"Art. 9.§ 1. For the companies referred to in Article 7, paragraph 3, the employer shall provide a copy of"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-5ae3f9f9a390be9435344e29","quote":"The joint accession agreement is signed by the employer and a representative of each of the unions"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-5ae3f9f9a390be9435344e29","quote":"In the absence of a trade union delegation in the company, the agreement referred to in paragraph 1"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-5fa258ca2f8430313c06eef5","quote":"§ 2. The employer sends the signed joint accession agreement, in accordance with the provisions of"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-202bad0f8f3bc0762923070d","quote":"§ 3. Les autres entreprises utilisent le formulaire"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-22bff2fb6029b164e38a19ea","quote":"l'article 7, paragraphe 3, l'employeur remet à la"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-22bff2fb6029b164e38a19ea","quote":"La convention collective d'adhésion est signée par"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-22bff2fb6029b164e38a19ea","quote":"l'employeur et par un représentant de chacune des"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-22bff2fb6029b164e38a19ea","quote":"A défaut de délégation syndicale dans l'entreprise,"},{"id":"e11","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-22bff2fb6029b164e38a19ea","quote":"l'employeur et par un représentant d'au moins deux"},{"id":"e12","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-36d2b6d503811a773a397f8c","quote":"§ 2. L'employeur communique au Président de la"},{"id":"e13","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-36d2b6d503811a773a397f8c","quote":"en double exemplaire, la copie étant certifiée"},{"id":"e14","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-6a4e6bb684fc0f9040f26060","quote":"verzonden, ter goedkeuring, naar het Beperkt Comité van het Paritair Comité voor"},{"id":"e15","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-39e6e5878da28573cb26b6a5","quote":"dans un délai de six semaines"},{"id":"e16","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-39e6e5878da28573cb26b6a5","quote":"peut être prolongé d'une période de deux"},{"id":"e17","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-2a7cc5943fd7a93f7153881a","quote":"est considéré comme ayant été approuvé."},{"id":"e18","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-2a7cc5943fd7a93f7153881a","quote":"En cas de refus motivé d'approbation dans le délai"},{"id":"e19","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le\n2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une"}],"actor":{"text":"PC 124 employer acceding to the 143-hour regime that uses the 'joint accession agreement' form.","evidenceIds":["e2","e7"]},"action":{"text":"Must give the union delegation a copy of the duly completed joint accession agreement; the agreement is signed by the employer and a representative of each union that sits on Joint Committee 124 and is represented in the firm's union delegation (without a union delegation, by the employer and a representative of at least two unions sitting on the Joint Committee that are most representative of the firm's manual workers); the employer then sends the signed agreement to the chairman of Joint Committee 124 in duplicate, the copy certified true.","evidenceIds":["e2","e3","e4","e5","e7","e8","e9","e10","e11","e12","e13"]},"conditions":[{"text":"Applies to the firms not covered by art. 7 § 2, that is firms with a union delegation or with 50 or more RSZ/ONSS-declared workers on 30 June of the year before accession (art. 7 § 3).","evidenceIds":["e1","e6"]}],"timing":[{"text":"The agreement is sent for approval by the Restricted Committee of Joint Committee 124. After dispatch, the Restricted Committee decides by reasoned decision within six weeks of the chairman's receipt of the complete file, extendable by two weeks on a member's reasoned request; without a decision in time the document is deemed approved; after a reasoned refusal it cannot be considered made in execution of the CLA (arts. 10-11).","evidenceIds":["e14","e15","e16","e17","e18"]}],"limitations":["Sources: deposited bilingual CLA of 12 June 2014 (123050/CO/124, pc124-cao-2014-06-12-working-time-organisation, arts. 7 to 11 and the annexed specimen forms) and the FPS Employment posting sheets for joint committee 124 (guidance, INSTRUCTION). The royal decree of 10 April 2015 declaring the CLA generally binding (cited by the sheet) is not archived and was not read.","The art. 7 § 3 scope is the complement of art. 7 § 2 ('the other companies'); the reading 'with a union delegation or with 50 or more workers' follows from that and is not a separate quotation. The alternative act-of-accession procedure is recorded in lk-7e8dda2f-9dca-40fd-b1d5-af1691495977. The signatories are also recorded in lk-61a7956c-991d-45d2-91b6-ec2778742ca5 and the dispatch for approval in lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e.","LR5 improvement 2026-12-11: split from the compound record lk-861765ba-dbb9-4dc0-b7be-3bb51ffb5079, where this procedure was recorded as a condition of the act-of-accession obligation. Two independent reviews (package lp-f81bf31a3c3471a1617eaa29) found the two procedures are alternatives with different actors chosen by art. 7 §§ 2-3. The deposited CLA 123050 and its specimen form are now cited, and the approval step (arts. 10-11) is added.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-861765ba-dbb9-4dc0-b7be-3bb51ffb5079","evidenceIds":["e7"],"note":"Atomic successor: the joint-accession-agreement procedure of CLA 123050 art. 9 for firms under art. 7 § 3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e19"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 7, Art. 14, Art. 10, Art. 11."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7e8dda2f-9dca-40fd-b1d5-af1691495977

- inputSha256: `b0c1beb730ce4e0a1bf3346c389b0f6ae0f00b7852ae09b752474efb18020aec`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-60c430b8dc87572d80e72ae3 (context), fps-employment-posting-sheet-pc124-en/p-6db550060d42657aa20adf7f (cited), fps-employment-posting-sheet-pc124-en/p-5ae3f9f9a390be9435344e29 (context), pc124-cao-2014-06-12-working-time-organisation/p-45152e490aad215039e3c6a2 (context), pc124-cao-2014-06-12-working-time-organisation/p-acc7bbf57f64b7e2fda1c1e9 (cited), pc124-cao-2014-06-12-working-time-organisation/p-202bad0f8f3bc0762923070d (context), pc124-cao-2014-06-12-working-time-organisation/p-e531cf2d67ec3bc7c84428b0 (cited), pc124-cao-2014-06-12-working-time-organisation/p-d8adf89176f884dcb1eed993 (cited), pc124-cao-2014-06-12-working-time-organisation/p-fe7437c7a5d96fc606e52fd4 (context), pc124-cao-2014-06-12-working-time-organisation/p-e90d85483f36adb78f2e2c2a (context), pc124-cao-2014-06-12-working-time-organisation/p-c71a18cc05c3e7fcdd88258d (cited), pc124-cao-2014-06-12-working-time-organisation/p-1182da4cc16037ac6cd8124c (context), pc124-cao-2014-06-12-working-time-organisation/p-bd70deb8bff18c17a1f207f3 (context), pc124-cao-2014-06-12-working-time-organisation/p-39e6e5878da28573cb26b6a5 (cited), pc124-cao-2014-06-12-working-time-organisation/p-c8b8171120786a44943da725 (context), pc124-cao-2014-06-12-working-time-organisation/p-d2ca8b9298e38a1feaddaa38 (context), pc124-cao-2014-06-12-working-time-organisation/p-2a7cc5943fd7a93f7153881a (cited), pc124-cao-2014-06-12-working-time-organisation/p-119962e3159f3a08032b7d52 (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7e8dda2f-9dca-40fd-b1d5-af1691495977","kind":"obligation","title":"PC 124 act of accession (CLA 123050 arts. 7 § 2 and 8): a firm without union delegation and with fewer than 50 RSZ-declared workers gives each worker a copy of the completed act, keeps an observations register available for 8 days, then signs and dates the act and sends it with the register in duplicate to the chairman of Joint Committee 124 for approval","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6db550060d42657aa20adf7f","quote":"Art. 8.In the companies referred to in Article 7, paragraph 2, the employer shall hand each worker a"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6db550060d42657aa20adf7f","quote":"During 8 days from the presentation referred to in paragraph 1, the employer shall keep a register at"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6db550060d42657aa20adf7f","quote":"• the employer signs and dates the act of accession;"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6db550060d42657aa20adf7f","quote":"The documents referred to in paragraph 1 shall be sent in duplicate, in which the copy shall be"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-acc7bbf57f64b7e2fda1c1e9","quote":"§ 2. Les entreprises qui n'ont pas de délégation"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-acc7bbf57f64b7e2fda1c1e9","quote":"syndicale et qui occupent moins de 50 travailleurs,"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-acc7bbf57f64b7e2fda1c1e9","quote":"déclarés à l'O.N.S.S. au 30 juin de l'année qui"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"paragraphe 2, l'employeur communique à chacun"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"Pendant 8 jours à dater de la communication visée"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"• signe et date l'acte d'adhésion;"},{"id":"e11","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-d8adf89176f884dcb1eed993","quote":"• communique cet acte d'adhésion ainsi que le"},{"id":"e12","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-d8adf89176f884dcb1eed993","quote":"1 er se fait en double exemplaire, la copie étant"},{"id":"e13","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-c71a18cc05c3e7fcdd88258d","quote":"pour approbation par le Comité restreint"},{"id":"e14","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-39e6e5878da28573cb26b6a5","quote":"dans un délai de six semaines"},{"id":"e15","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-39e6e5878da28573cb26b6a5","quote":"peut être prolongé d'une période de deux"},{"id":"e16","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-2a7cc5943fd7a93f7153881a","quote":"est considéré comme ayant été approuvé."},{"id":"e17","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-2a7cc5943fd7a93f7153881a","quote":"En cas de refus motivé d'approbation dans le délai"},{"id":"e18","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le\n2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une"}],"actor":{"text":"PC 124 employer acceding to the 143-hour regime that uses the 'act of accession' form.","evidenceIds":["e1","e8"]},"action":{"text":"Must hand each manual worker a copy of the duly completed act of accession; for 8 days from that handover keep a register available in which the workers can record their observations; after the 8 days sign and date the act and send it, with the observations register, to the chairman of Joint Committee 124, in duplicate with the copy certified true by the employer.","evidenceIds":["e1","e2","e3","e4","e8","e9","e10","e11","e12"]},"conditions":[{"text":"Applies to firms that have no union delegation and employed fewer than 50 workers declared to the RSZ/ONSS on 30 June of the year before the accession (art. 7 § 2); other firms use the joint accession agreement instead.","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"Observation period of 8 days from the handover of the copy; signature and dispatch only after it ends.","evidenceIds":["e2","e9","e10"]},{"text":"The act is sent for approval by the Restricted Committee of Joint Committee 124. After dispatch, the Restricted Committee decides by reasoned decision within six weeks of the chairman's receipt of the complete file, extendable by two weeks on a member's reasoned request; without a decision in time the document is deemed approved; after a reasoned refusal it cannot be considered made in execution of the CLA (arts. 10-11).","evidenceIds":["e13","e14","e15","e16","e17"]}],"limitations":["Sources: deposited bilingual CLA of 12 June 2014 (123050/CO/124, pc124-cao-2014-06-12-working-time-organisation, arts. 7 to 11 and the annexed specimen forms) and the FPS Employment posting sheets for joint committee 124 (guidance, INSTRUCTION). The royal decree of 10 April 2015 declaring the CLA generally binding (cited by the sheet) is not archived and was not read.","Worker observations to the Social Law Inspection during the 8 days are recorded separately in lk-8e2f3c9f-817c-40c0-b600-7a73bbea178c; the alternative procedure for other firms (joint accession agreement, art. 9) in lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe. The same procedure is also recorded in lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, and the approval step in lk-caec6365-8166-4c80-b551-83772d65952b and lk-cda80e0d-c449-44a2-8530-05d4cb8c3912.","The specimen act of accession also has the employer declare that the consultation procedure was followed and undertake to add the approved act to the work rules; these form statements are not recorded as separate claims here.","LR5 improvement 2026-12-11: split from the compound record lk-861765ba-dbb9-4dc0-b7be-3bb51ffb5079, which joined this procedure with the alternative joint accession agreement (art. 9) recorded as a condition and with the worker's right to write to the inspectorate. Two independent reviews (package lp-f81bf31a3c3471a1617eaa29) found the two procedures are alternatives chosen by art. 7 §§ 2-3. The deposited CLA 123050 and its specimen form are now cited, and the approval step (arts. 10-11) is added.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-861765ba-dbb9-4dc0-b7be-3bb51ffb5079","evidenceIds":["e8"],"note":"Atomic successor: the act-of-accession procedure of CLA 123050 art. 8 for firms under art. 7 § 2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e18"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 7, Art. 8, Art. 14, Art. 10, Art. 11."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### joint-committees-royal-decree-1978-07-05 p-c4853f5050fa1c3503282af3 (context by lk-ac60b371-5051-41d9-8176-9572107a1d0a)

```text
Artikel 1.Er worden paritaire comités opgericht van werkgevers en werknemers, waarvan de benaming en de bevoegdheid hieronder worden vastgesteld :
§ 1. Voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers :
1. Paritair Comité voor de metaal-, machine- en elektrische bouw, te weten :
de ondernemingen welke hoofdzakelijk elementen in ijzerhoudend en non-ferrometaal, edelmetaal, thermoplastische en thermoverhardende kunststoffen of hieruit samengestelde materialen en in elke andere vervangingsstof fabriceren, verwerken, bewerken, ineenzetten of slechts één dezer verrichtingen uitvoeren wanneer de aanwending van deze materialen, technieken of kennis vereist eigen aan de metaal-, machine- en elektrische bouw, alsook de studiebureaus die hiermee verband houden (en de ondernemingen waarvan de hoofdactiviteit bestaat uit opslag en/of distributie van grondstoffen, goederen of producten voor rekening van ondernemingen die vallen onder de bevoegdheid van het Paritair Comité voor de metaal-, machine- en elektrische bouw of voor rekening van in het buitenland gevestigde ondernemingen die behoren tot de bedrijfstakken van de vervaardiging van producten van metaal, van machines, apparaten of werktuigen, van elektrische of elektronische apparaten of instrumenten of van transportmiddelen) (wanneer deze logistieke activiteiten een onlosmakelijk onderdeel vormen van een productieactiviteit). <KB 2003-01-10/33, art. 1, 008; Inwerkingtreding : 01-02-2003> <KB 2007-05-07/38, art. 1, 1°, 010; Inwerkingtreding : 10-06-2007>
(In tegenstelling tot vorig lid, behoren niet tot het bevoegdheidsgebied van het Paritair Comité voor de metaal-, machine- en elektrische bouw, (...), de ondernemingen die onder de bevoegdheid vallen van het Paritair Comité voor het havenbedrijf, de ondernemingen die als hoofdactiviteit de metaalhandel hebben en de ondernemingen behorend tot het bevoegdheidsgebied van het Paritair Comité van de scheikundige nijverheid en wiens activiteit bestaat in distributie van scheikundige producten.) <KB 2003-01-10/33, art. 1, 008; Inwerkingtreding : 01-02-2003> <KB 2007-05-07/38, art. 1, 2°, 010; Inwerkingtreding : 10-06-2007>
De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden :
- ijzer- en staalvormgieterijen;
- draadtrekkerij, metaaltrekkerij, koudwalsen, profileren, kalanderen en de technieken die eraan verwant zijn;
- smeden, persen, indrijven van grote stukken, vormgeving na verwarming, en aanverwante bedrijven waaronder profielijzers, kettingen en buizen, de ongelaste stalen buizen uitgezonderd;
- plaatijzerbewerking en verschillende fabricages, zoals lichte en zware verpakkingen, plaatijzeren artikelen met industriële of niet-industriële bestemming, huishoudelijke toestellen, onderdelen voor het bouwbedrijf, metalen schrijnwerk, metalen meubelen, bedden, metale ondermatrassen en matrassen;
(- de fabricage en tevens het plaatsen van metalen schrijnwerk , met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;) <KB 1982-05-10/02, art. 1, 003>
_ bouw, montage en controle van bruggen, gebinten en liften;
_ ketelmakerij en ketels;
_ bouw van schepen en boten en de herstelling van zee- en binnenschepen, (...) <KB 1995-09-19/32, art. 4, 007; Inwerkingtreding : 27-10-1995>
_ spoorweg- en trammateriaal;
_ auto's, fietsen, vliegwezen en aanverwante bedrijven, waaronder de industriéele fabricages van koetswerk, caravans, aanhangwagens en opleggers, alsmede de kinderwagens; de industriële fabricage veronderstelt de toepassing van industriëele technieken zoals de produktie aan de lopende band of in serie, met uitsluiting van kleine series of buiten series, en in tegenstelling met de ambachtelijke technieken;
_ drijfkrachtmachines, pneumatische en hydraulische machines, compressors, pompen, ventilators, werktuigmachines, textielmachines, machines en werktuigen voor het vormen van thermoplastische en thermohardende kunststoffen of hieruit samengestelde materialen, diverse machines en al de onderdelen ervan, gereedschap;
_ diverse mechaniekconstructies zoals voor raderwerk, kranenmakerij, algemene mechaniek, bandwerk;
_ hef-, behandeling- en weegtoestellen;
_ machines, toestellen en installaties voor verschillende nijverheidstakken , lichte machinebouw;
```

### joint-committees-royal-decree-1978-07-05 p-ab82b7d3c741c795ad0fdce5 (cited by lk-ac60b371-5051-41d9-8176-9572107a1d0a)

```text
_ materieel voor landbouw, tuinbouw en veeteelt;
_ (herstellen, onderhouden en controle van machines, apparaten, installaties en voertuigen voortgebracht door ondernemingen die afhangen van de metaal-, machine- en elektrische bouw, met uitzondering van die welke ressorteren onder het Paritair Comité voor het garagebedrijf of het Paritair Comité voor de handelsluchtvaart); <KB 2008-02-10/32, art. 1, 011; Inwerkingtreding : 28-02-2008>
_ werken voor verbetering;
_ revisie van benzine- en dieselmotoren;
_ messenmakerij;
_ kroonluchterfabricage;
_ fabricage van alle verlichtings- en signalisatieapparatuur, inclusief hun plaatsing wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk vervaardigt;
_ industrieel elektrisch materieel, klein installatiematerieel, elektrische huishoudtoestellen, fabricage, zonder plaatsing, van gloei, fluor-, neon-, kwikdamp- en straallampen, lampbuizen en andere lampen;
_ het aanleggen van elektrische installaties, met inbegrip van de neonisten, wanneer de onderneming het materieel dat zij installeert zelf, geheel of gedeeltelijk industrieel vervaardigt;
_ batterijen, accumulatoren;
_ telecommunicaties, electronica voor industrieel of algemeen gebruik;
_ radio- en televisietoestellen en de onderdelen ervan;
_ meet- en laboratoriumtoestellen en soortgelijke toestellen;
_ optiektoestellen;
_ speciale medische uitrustingen, met uitzondering van die welke ressorteren onder het Paritair Comité voor de scheikundige nijverheid;
_ ritssluitingen;
_ metalen speelgoed;
_ fabricage van muziekinstrumenten;
_ galvanisatie, vernikkelen, chromeren, polijsten, emailleren, schilderen van machines, metalen stukken of elementen; metaalkleuren, overschilderen en verlakken in de oven; bedekken van metaal door indompeling, omvlechten, plastificeren en de technieken die daarvan zijn afgeleid;
_ verwerking en/of bewerking van plastische stoffen en aanverwante materialen voor het vervaardigen van produkten voor de metaal-, machine- en elektrische bouw volgens technieken eigen aan de metaalverwerking;
```

### joint-committees-royal-decree-1978-07-05 p-cd252bf94ee90b30bcd5f586 (context by lk-ac60b371-5051-41d9-8176-9572107a1d0a)

```text
_ fabricage van gewapende plastiek;
_ fabricage van elementen voor verluchtings- en luchtbehandelingsinstallaties;
_ installaties voor waterbehandeling, inbegrepen de waterzuiveringsinstallaties (het elektromechanisch gedeelte);
_ installaties voor afvalbehandeling (het elektromechanisch gedeelte);
_ industriële uurwerkmakerij en goudsmederij;
_ [1 wapens en munitie]1;
_ studiebureaus betreffende voornoemde bedrijfssectors.
(de ondernemingen, met uitzondering van deze die ressorteren onder het Paritair Comité voor het bouwbedrijf, waarvan de hoofdactiviteit bestaat uit :
- het verhuren van diensten en/of materieel voor het uitvoeren van allerlei hijswerken;
- het uitvoeren van allerlei hijswerken.) <KB 1991-12-12/32, art. 1, 005; Inwerkingtreding : 30-12-1991>
(2. Paritair Comité voor de scheikundige nijverheid te weten :
met uitzondering van de ondernemingen die ressorteren onder het Paritair Comité voor de apotheken en de tarificatiediensten of onder het Paritair Comité voor de groothandelaars-verdelers in geneesmiddelen, de ondernemingen die voor eigen rekening of voor rekening van derden zich bezighouden met de produktie, de verwerking, de bewerking, de verpakking, de handel en de distributie van scheikundige produkten, alsmede met de produktie van synthetische produkten en de verwerking en bewerking van deze produkten wanneer geen aan een andere bedrijfstak eigen techniek of vakkundigheid noodzakelijk is, alsook de studiebureaus die hiermee verband houden.) <KB 1981-06-05/02, art. 1, 002>
De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden :
_ fabricage, verwerking, bewerking, verpakking en opslaan van alle chemische produkten, inbegrepen deze bekomen door het vergassen;
_ anorganische chemie : elementen, zuren, zouten en basen, anorganische meststoffen, alkaliën en hun derivaten;
_ stikstofhoudende meststoffen en produkten evenals de ervan afgeleide produkten;
_ elektrochemie, elektrothermie;
_ organische chemie en petrochemie;
_ produktie, synthese, biosynthese, cultuur van werkende stoffen voor therapeutisch gebruik;
_ produktie van geneesmiddelen voor de mensen- en dierengeneeskunde, met inbegrip van de produktie tegen maakloon en de verpakking;
```

### joint-committees-royal-decree-1978-07-05 p-33c70f62a610c81af3733292 (context by lk-ac60b371-5051-41d9-8176-9572107a1d0a)

```text
_ de studiebureaus die materies behandelen welke verband houden met de chemische nijverheid;
_ alle toepassingen en afgeleide produkten van de kernnijverheid, exclusief de centrales die energie voortbrengen;
_ chemische technologie;
_ exploitatie, industriële behandeling en terugwinning van afvalstoffen, nevenprodukten en bezinksels door fysico-chemische en/of chemische procédés;
_ verpakking in aërosols van produkten die niet voor de voeding bestemd zijn;
(_ verwerking en/of bewerking van kunstmatige en synthetische plastische stoffen, met inbegrip van de fabricage in hoofdzaak , van kunstbloemen in plastiek;) <KB 1981-06-05/02, art. 2, 002>
_ reinigen van opslagtanks door fysico-chemische en/of chemische procédés.
(_ latexeren, voor zover deze activiteit niet vermeld is onder een ander paritair comité, het Aanvullend Paritair Comité voor de werklieden uitgezonderd.) <KB 1981-06-05/02, art. 3, 002>
§ 2. Voor de werknemers die hoofdzakelijk hoofdarbeid verrichten en hun werkgevers.
1. (Paritair Comité voor de bedienden der metaalfabrikatennijverheid, te weten: de ondernemingen welke hoofdzakelijk elementen in ijzerhoudend en non-ferrometaal, edelmetaal, thermoplastisch en thermoverhardende kunststoffen of hieruit samengestelde materialen en in elke andere vervangingsstof fabriceren, verwerken, bewerken, ineenzetten of slechts één dezer verrichtingen uitvoeren wanneer de aanwending van deze materialen technieken of kennis vereist eigen aan de metaal-, machine- en elektrische bouw, alsook de studiebureaus die hiermee verband houden, exclusief de personen en organismen die ressorteren onder het Paritair Comité voor de erkende controleorganismen.
De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden:
_ ijzer- en staalvormgieterijen;
_ draadtrekkerij, metaaltrekkerij, koudwalsen, profileren, kalanderen en de technieken die eraan verwant zijn;
_ smeden, persen, indrijven van grote stukken, vormgeving na verwarming, en aanverwante bedrijven waaronder profielijzers, kettingen en buizen, de ongelaste stalen buizen uitgezonderd;
_ plaatijzerbewerking en verschillende fabricages, zoals lichte en zware verpakkingen, plaatijzeren artikelen met industriële of niet-industriële bestemming, huishoudelijke toestellen, onderdelen voor het bouwbedrijf, metalen schrijnwerk, metalen meubelen, bedden, metalen ondermatrassen en matrassen;
_ de fabricage en tevens het plaatsen van metalen schrijnwerk, met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;
_ bouw, montage en controle van bruggen, gebinten en liften;
_ ketelmakerij en ketels;
_ bouw van schepen en boten en de herstelling van zee- en binnenschepen, (...) <KB 1995-09-19/32, art. 4, 007; Inwerkingtreding : 27-10-1995>
_ spoorweg- en trammaterieel;
```

### joint-committees-royal-decree-1978-07-05 p-2155914f90f631dbfe8fa142 (cited by lk-ac60b371-5051-41d9-8176-9572107a1d0a)

```text
_ auto's, fietsen, vliegwezen en aanverwante bedrijven, waaronder de industriële fabricage van koetswerk, caravans, aanhangwagens en opleggers, alsmede de kinderwagens; de industriële fabricage veronderstelt de toepassing van industriële technieken zoals de produktie aan de lopende band of in serie, met uitsluiting van kleine series of buiten series, en in tegenstelling met de ambachtelijke technieken;
_ drijfkrachtmachines, pneumatische en hydraulische machines, compressors, pompen, ventilators, werktuigmachines, textielmachines, machines en werktuigen voor het vormen van thermoplastische en thermohardende kunststoffen of hieruit samengestelde materialen, diverse machines en al de onderdelen ervan, gereedschap;
_ diverse mechaniekconstructies zoals voor raderwerk, kranenmakerij, algemene mechaniek, bandwerk;
_ hef-, behandeling- en weegtoestellen;
_ machines, toestellen en installaties voor verschillende nijverheidstakken, lichte machinebouw;
_ materieel voor landbouw, tuinbouw en veeteelt;
_ (herstellen, onderhouden en controle van machines, apparaten, installaties en voertuigen voortgebracht door ondernemingen die afhangen van de metaal-, machine- en elektrische bouw, met uitzondering van die welke ressorteren onder het Paritair Comité voor het garagebedrijf of het Paritair Comité voor de handelsluchtvaart); <KB 2008-02-10/32, art. 2, 011; Inwerkingtreding : 28-02-2008>
_ werken voor verbetering;
_ revisie van benzine- en dieselmotoren;
_ messenmakerij;
_ kroonluchterfabricage;
_ fabricage van alle verlichtings- en signalisatieapparatuur, inclusief hun plaatsing wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk vervaardigt;
_ industrieel elektrische materieel, klein installatiematerieel, elektrische huishoudtoestellen, fabricage, zonder plaatsing van gloei-, fluor-, neon-, kwikdamp- en straallampen, lampbuizen en andere lampen;
_ het aanleggen van elektrische installaties, met inbegrip van de neonisten, wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk industrieel vervaardigt;
_ batterijen, accumulatoren;
_ telecommunicaties, elektronica voor industrieel of algemeen gebruik;
_ radio- en televisietoestellen en de onderdelen ervan;
_ meet- en laboratoriumtoestellen en soortgelijke toestellen;
_ optiektoestellen;
_ speciale medische uitrustingen, met uitzondering van die welke ressorteren onder het Paritair Comité voor de scheikundige nijverheid;
```

### joint-committees-royal-decree-1978-07-05 p-2d256f3b52ab01cb9aee596a (context by lk-ac60b371-5051-41d9-8176-9572107a1d0a)

```text
_ ritssluitingen;
_ metalen speelgoed;
_ fabricage van muziekinstrumenten;
_ galvanisatie, vernikkelen, chromeren, polijsten, emailleren, schilderen van machines, metalen stukken of elementen, metaalkleuren, overschilderen en verlakken in de oven, bedekken van metaal door indompeling, omvlechten, plastificeren en de technieken die daarvan zijn afgeleid;
_ verwerking en/of bewerking van plastische stoffen en aanverwante materialen voor het vervaardigen van produkten voor de metaal-, machine en elektrische bouw volgens technieken eigen aan de metaalverwerking;
_ fabricage van gewapende plastiek;
_ fabricage van elementen voor verluchtings- en luchtbehandelingsinstallaties;
_ installaties voor waterbehandeling, inbegrepen de waterzuiveringsinstallaties (het elektromechanisch gedeelte);
_ installaties voor afvalbehandeling (het elektromechanisch gedeelte);
_ industriële uurwerkmakerij en goudsmederij;
_ [2 wapens en munitie]2;
_ studiebureaus betreffende voornoemde bedrijfssectoren). <KB 1987-03-23/30, art. 1, 004; Inwerkingtreding : 25-04-1987>
(de ondernemingen, met uitzondering van die waarvan de arbeiders ressorteren onder het Paritair Comité voor het bouwbedrijf, waarvan de hoofdactiviteit bestaat uit :
_ het verhuren van diensten en/of matrieel voor het uitvoeren van allerlei hijswerken;
_ het uitvoeren van allerlei hijswerken.) <KB 1992-01-08/34, art. 1, 006; Inwerkingtreding : 31-01-1992>
(2. Paritair Comité voor de bedienden uit de scheikundige nijverheid, te weten :
met uitzondering van de ondernemingen die ressorteren onder het Paritair Comité voor de grote kleinhandelszaken, het Paritair Comité voor de warenhuizen, of het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen, de ondernemingen die voor eigen rekening of voor rekening van derden zich bezighouden met de produktie, de verwerking, de bewerking, de verpakking, de handel en de distributie van scheikundige produkten, geneesmiddelen voor mens of dier uitgesloten, alsmede met de produktie van synthetische produkten en de verwerking en bewerking van deze produkten wanneer geen aan een andere bedrijfstak eigen techniek of vakkundigheid noodzakelijk is, alsook de studiebureaus die hiermee verband houden.
De volgende bedrijfssectoren worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden;
_ fabricage, verwerking, bewerking, verpakking en opslaan van alle scheikundige produkten, inbegrepen deze bekomen door het vergassen;
_ anorganische scheikunde : elementen, zuren, zouten en basen, anorganische meststoffen, alkaliën en hun derivaten;
```

### nar-cao-164-bicycle p-dfb8e7d7d4c0d47a691f208f (context by lk-84ec16ed-c28b-4bca-ba2e-4292a90dd7dd, lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242)

```text
Artikel 9
De interprofessionele organisaties die deze collectieve arbeidsover-
eenkomst ondertekenen, verbinden zich ertoe in de tweede helft van het jaar 2024 een eerste
evaluatie aan te vatten van de tenuitvoerlegging van de bepalingen van deze collectieve ar-
beidsovereenkomst.
Commentaar
Deze evaluatie heeft betrekking op de tenuitvoerlegging van de be-
palingen van deze collectieve arbeidsovereenkomst, en met name op de invloed ervan op het
vlak van de bevordering van het gebruik van de fiets voor het woon-werkverkeer, op de ge-
zondheid van de werknemers en op het aantal ongevallen op weg naar het werk en de ernst
daarvan, evenals op de door de regering geplande compensatiemaatregelen.
HOOFDSTUK IX – SLOTBEPALINGEN
```

### nar-cao-164-bicycle p-a18fc40941859168a257ac1b (cited by lk-84ec16ed-c28b-4bca-ba2e-4292a90dd7dd, lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242)

```text
Artikel 10
Deze collectieve arbeidsovereenkomst wordt gesloten voor onbe-
paalde tijd.
cao nr. 164
-7-
Ze treedt in werking op 1 mei 2023.
Ze kan op verzoek van de meest gerede ondertekenende partij wor-
den herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden.
De organisatie die het initiatief tot herziening of opzegging neemt,
moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan
aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe
die binnen een maand na ontvangst ervan, in de Nationale Arbeidsraad te bespreken.
Gedaan te Brussel, op vierentwintig januari tweeduizend drieën-
twintig.
Voor het Verbond van Belgische Ondernemingen
M.-N. VANDERHOVEN
Voor de Unie van Zelfstandige Ondernemers en “l’Union des Classes moyennes”, organisaties
voorgedragen door de Hoge Raad voor de Zelfstandigen en de Kleine en Middelgrote Onder-
nemingen
P. VAN WALLEGHEM
```

### nar-cao-164-bicycle p-dbc2d4f4cd65052ff1ba1273 (context by lk-84ec16ed-c28b-4bca-ba2e-4292a90dd7dd, lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242)

```text
Voor de Boerenbond, "la Fédération wallonne de l'Agriculture"
C. BOTTERMAN
Voor de Unie van socialprofitondernemingen
M. SAYGIN
cao nr. 164
-8-
Voor het Algemeen Christelijk Vakverbond van België
P. VAN den BERGH
Voor het Algemeen Belgisch Vakverbond
M. ULENS
Voor de Algemene Centrale der Liberale Vakbonden van België
O. VALENTIN
x x x
Gelet op artikel 28 van de wet van 5 december 1968 betreffende de
collectieve arbeidsovereenkomsten en de paritaire comités, vraagt de Nationale Arbeidsraad
dat deze overeenkomst bij koninklijk besluit algemeen verbindend wordt verklaard.
-------------------------
cao nr. 164
```

### nar-cao-164-bicycle p-34540cdb280ebc7f5f541afe (context by lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242)

```text
Artikel 6
Het basisbedrag van de vergoeding is 0,145 euro per met de fiets
afgelegde kilometer.
Dit bedrag wordt jaarlijks aangepast volgens het indexeringsmecha-
nisme zoals vastgesteld in artikel 178, § 3, eerste lid, 2° van het Wetboek van de Inkomsten-
belastingen 1992, namelijk door op het basisbedrag de coëfficiënt toe te passen die wordt ver-
kregen door het gemiddelde van de indexcijfers van het jaar dat het jaar van de inkomsten vooraf-
gaat, te delen door het gemiddelde van de indexcijfers van het jaar 1988 vermenigvuldigd met de
verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 en 1991.
Voor het jaar 2023 bedraagt de vergoeding 0,27 euro per met de
fiets afgelegde kilometer.
Commentaar
Het indexeringsmechanisme dat in deze bepaling wordt gebruikt,
moet ervoor zorgen dat het bedrag van de fietsvergoeding niet hoger ligt dan het maximale
fiscaal vrijgestelde bedrag.
HOOFDSTUK VI –TERUGBETALINGSTIJDSTIP
```

### nar-cao-164-bicycle p-ffe2c51b5c491b7cce8845f8 (cited by lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242)

```text
Artikel 7
De tegemoetkoming van de werkgever wordt gestort ter gelegen-
heid van de betaalperiode die in de onderneming gebruikelijk is.
cao nr. 164
-6-
HOOFDSTUK VII – MODALITEITEN VOOR DE TERUGBETALING
```

### nar-cao-164-bicycle p-8a95016d53f20fa502db7476 (context by lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242)

```text
Artikel 8
```

### nar-cao-164-bicycle p-5c73d2d0a401325fbb23764e (cited by lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242)

```text
§ 1. Om het bedrag van de tegemoetkoming van de werkgever te bepalen, dient de werk-
nemer een verklaring op erewoord in te vullen en te ondertekenen waarin hij het aantal
kilometers vermeldt dat hij met de fiets aflegt tussen zijn woonplaats en de plaats van
tewerkstelling, evenals het betrokken aantal dagen in die maand.
```

### nar-cao-164-bicycle p-94f933bd24bac775d61a25be (cited by lk-185e7a7d-4b30-4152-bc34-3c1c4ae2d242)

```text
§ 2. De frequentie van de verklaring en de modaliteiten voor de controle van de in die ver-
klaring vermelde gegevens moeten door de werkgever worden vastgesteld.
HOOFDSTUK VIII – EVALUATIE
```

### pc124-agency-work-cao-2014-12-04 p-a968d8b7b7f9e970b4be18f7 (context by lk-58f62193-c9f4-47ed-8873-368de4650e07)

```text
Artikel 12. Overeenkomstig de bepalingen van de Article 12. Conformément aux dispositions de la
CAO nr. 53 van de Nationale Arbeidsraad van CCT n° 53 du Conseil National du Travail du 23
23 februari 1993 kan in geval van tijdelijke werk- février 1993, il ne peut être fait appel, en cas de
loosheid in de onderneming geen beroep gedaan chômage temporaire dans l'entreprise, à .des
worden op uitzendkrachten voor het werk dat nor- travailleurs intérimaires pour le travail qui est
maal verricht wordt door de werknemers die tijde- normalement exécuté par les travailleurs mis
lijk werkloos gesteld zijn. temporairement au chômage.
Bij collectief ontslag in de onderneming kan deze En cas de licenciement collectif, l'entreprise ne
geen beroep doen op uitzendkrachten binnen een peut faire appel à des travailleurs intérimaires dans
termijn van 6 maanden volgend op dit collectief une période de 6 mois suivant ce licenciement
ontslag. collectif.
```

### pc124-agency-work-cao-2014-12-04 p-01408de6cf6377f3e0639177 (cited by lk-58f62193-c9f4-47ed-8873-368de4650e07)

```text
Artikel 13. Een bouwonderneming kan een arbei- Article 13. Une entreprise de construction ne peut
der niet als uitzendkracht tewerkstellen indien hij in occuper un ouvrier en tant qu'intérimaire s'il a été
de loop van de 12 maanden voorafgaand aan de licencié par cette même entreprise, dans les 12
aanvraag, door deze onderneming werd ontslagen. mois qui précèdent la demande.
```

### pc124-agency-work-cao-2014-12-04 p-3e89dc361f5e7aac925da180 (context by lk-58f62193-c9f4-47ed-8873-368de4650e07)

```text
Artikel 14. De bepalingen van het KB van Article 14. Les dispositions de l'AR du 19 février
19 februari 1997 tot vaststelling van de maatrege- 1997 fixant les mesures relatives à la sécurité et la
len betreffende de veiligheid en de gezondheid op santé au travail des intérimaires sont intégralement
het werk van uitzendkrachten zijn onverkort van d'application.
toepassing.
Meer bepaald, moet de gebruiker vóór de terbe- Plus particulièrement, l'utilisateur doit, avant la
schikkingstelling van een uitzendkracht, aan het mise à disposition d'un intérimaire, préciser à
uitzendkantoor bouween nauwkeurige omschrij- l'agence d'intérim construction la qualification
ving geven van de verlangde beroepskwalificatie professionnelle exigée et les caractéristiques
en de specifieke kenmerken van de in te nemen propres au poste de travail à pourvoir, ainsi que les
werkpost, evenals van het resultaat van de aan het résultats de l'analyse des risques liés au travail à
uit te voeren werk verbonden risicoanalyse be- effectuer, visée par la loi du 4 août 1996 relative au
doeld in de wet van 4 augustus 1996 betreffende bien-être des travailleurs lors de l'exécution de leur
het welzijn van de werknemers bij de uitvoering travail., et ses arrêtés d'exécution.
van hun werk, en haar uitvoeringsbesluiten.
Meer bepaald dienen de uitzendkrachten over de- Plus précisément, les intérimaires doivent disposer
zelfde werkkleding en de gepaste persoonlijke be- des mêmes vêtements de travail et équipements
schermingsmiddelen te beschikken als de andere de protection individuelle adéquats que les autres
werknemers die aan dezelfde gevaren blootgesteld travailleurs qui sont exposés aux mêmes risques,
zijn) zodanig dat de uitzendkracht hetzelfde niveau de sorte que l'intérimaire bénéficie du même
```

### pc124-agency-work-cao-2014-12-04 p-7e71ad8864e0356c0ef25ce0 (context by lk-58f62193-c9f4-47ed-8873-368de4650e07)

```text
nen tewerkstellen.
Hoofdstuk 2. Gevallen waarin Chapitre 2. Cas dans lesquels le travail
uitzendarbeid toegelaten is in het intérimaire est autorisé dans la
bouwbedrijf construction
```

### pc124-agency-work-cao-2014-12-04 p-ec877b3e7ad7f10de1ccddb9 (cited by lk-58f62193-c9f4-47ed-8873-368de4650e07)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst Article 2. La présente convention collective de
stelt de voorwaarden en de modaliteiten vast waar- travail fixe les conditions et les modalités
bij uitzendarbeid in het bouwbedrijf toegelaten is moyennant lesquelles le recours au travail
en bepaalt de voorwaarden waaraan de gebruikers intérimaire dans la construction est autorisé et
moeten voldoen. détermine les conditions auxquelles les utilisateurs
doivent satisfaire.
Uitzendarbeid - CAO - 04/12/2014 - CCT -lntérim-1
```

### pc124-agency-work-cao-2014-12-04 p-9314aebd86860acc0ff9defc (context by lk-58f62193-c9f4-47ed-8873-368de4650e07)

```text
Artikel 3. Uitzendarbeid is in het bouwbedrijf enkel Article 3. Le travail intérimaire dans la construction
toegelaten in de volgende drie gevallen: est uniquement autorisé dans les trois cas
suivants:
• bij vervanging van een werkonbekwame vaste • en remplacement d'un travailleur fixe, lié par
arbeider die met een arbeidsovereenkomst un contrat de travail à une entreprise visée à
verbonden is met een onderneming bedoeld in l'article 1er de cette CCT, en incapacité de
```

### pc124-agency-work-binding-2015-10-26 p-8948372cbdd1714f4734e43e (context by lk-58f62193-c9f4-47ed-8873-368de4650e07)

```text
Art. 12. Overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 53 van de Nationale Arbeidsraad van 23 februari 1993 kan in geval van tijdelijke werkloosheid in de onderneming geen beroep gedaan worden op uitzendkrachten voor het werk dat normaal verricht wordt door de werknemers die tijdelijk werkloos gesteld zijn.
Bij collectief ontslag in de onderneming kan deze geen beroep doen op uitzendkrachten binnen een termijn van 6 maanden volgend op dit collectief ontslag.
```

### pc124-agency-work-binding-2015-10-26 p-8f31fbdc11c6f97d4e641d8a (cited by lk-58f62193-c9f4-47ed-8873-368de4650e07)

```text
Art. 13. Een bouwonderneming kan een arbeider niet als uitzendkracht tewerkstellen indien hij in de loop van de 12 maanden voorafgaand aan de aanvraag, door deze onderneming werd ontslagen.
```

### pc124-agency-work-binding-2015-10-26 p-31d75e5b863cdd6875d7c201 (context by lk-58f62193-c9f4-47ed-8873-368de4650e07)

```text
Art. 14. De bepalingen van het koninklijk besluit van 19 februari 1997 tot vaststelling van de maatregelen betreffende de veiligheid en de gezondheid op het werk van uitzendkrachten zijn onverkort van toepassing.
Meer bepaald, moet de gebruiker vóór de terbeschikkingstelling van een uitzendkracht, aan het uitzendkantoor bouw een nauwkeurige omschrijving geven van de verlangde beroepskwalificatie en de specifieke kenmerken van de in te nemen werkpost, evenals van het resultaat van de aan het uit te voeren werk verbonden risicoanalyse bedoeld in de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, en haar uitvoeringsbesluiten.
Meer bepaald, dienen de uitzendkrachten over dezelfde werkkleding en de gepaste persoonlijke beschermingsmiddelen te beschikken als de andere werknemers die aan dezelfde gevaren blootgesteld zijn, zodanig dat de uitzendkracht hetzelfde niveau van bescherming geniet als de andere werknemers van de onderneming.
De verantwoordelijkheid voor het leveren en het behoud in gebruiksklare staat van de werkkleding en de gepaste persoonlijke beschermingsmiddelen ligt bij de gebruiker bij wie de uitzendkracht ter beschikking wordt gesteld.
De gebruiker die uitzendkrachten tewerkstelt zal bij een arbeidsongeval van de uitzendkracht de wettelijke verplichte meldingen verrichten en het arbeidsongeval opnemen in zijn statistieken.
HOOFDSTUK IV. - Sancties
```

### pc124-agency-work-cao-2014-12-04 p-301c53f642136c67eb957c05 (context by lk-58f62193-c9f4-47ed-8873-368de4650e07, lk-3fc62f94-3334-47ce-a677-9050d3724155)

```text
Artikel 16. Het Paritair Comité voor het Bouwbe- Article 16. La Commission paritaire de la
drijf dient jaarlijks het activiteitenverslag, opgesteld construction doit recevoir chaque année le rapport
door de uitzendkantoren, te ontvangen. Deze ver- d'activités établi par les agences d'intérim
slagen dienen als basis voor de evaluatie van de construction. Ces rapports sont appelés à servir de
uitzendarbeid bouw. base à l'évaluation de l'intérim construction.
Het Paritair Comité voor het Bouwbedrijf zal de uit- La Commission paritaire de la construction
zendarbeid in de bouwsector evalueren. effectuera une évaluation de l'intérim dans le
secteur de la construction.
Hoofdstuk 6. Geldigheidsduur Chapitre 6. Durée de validité
```

### pc124-agency-work-cao-2014-12-04 p-184c0a8f03abd5070ae253d8 (cited by lk-58f62193-c9f4-47ed-8873-368de4650e07, lk-3fc62f94-3334-47ce-a677-9050d3724155)

```text
Artikel 17. Deze collectieve arbeidsovereenkomst Article 17. La présente convention collective de
vervangt deze van 24 juni 2005, gesloten in het travail remplace celle du 24 juin 2005, conclue au
Paritair Comité voor het Bouwbedrijf houdende sein de la Commission paritaire de la construction,
vaststelling van de voorwaarden en modaliteiten fixant les conditions et les modalités du travail
van de uitzendarbeid in het bouwbedrijf intérimaire dans la construction (numéro
(registratienummer: 76243/CO/124000) en deze d'enregistrement: 76243/CO/124000) et celle du
van 13 juni 2013, gesloten in het Paritair Comité 13 juin 2013, conclue au sein de la Commission
voor het Bouwbedrijf tot wijziging van de cao van paritaire de la construction, modifiant la cet du 24
24 juni 2005 houdende vaststelling van de juin 2005 fixant les conditions et les modalités du
voorwaarden en modaliteiten van de uitzendarbeid travail intérimaire dans la construction (numéro
in het bouwbedrijf (registratienummer: d'enregistrement: 116030/CO/124000).
Uitzendarbeid - CAO - 04/12/2014 - CCT - Intérim - 10
116030/CO/1 24000).
Deze collectieve arbeidsovereenkomst wordt van La présente convention collective de travail entre
kracht op 1 oktober 2014 en wordt gesloten voor en vigueur le 1er octobre 2014 pour une durée
een onbepaalde duur. indéterminée.
Zij kan door elk van de ondertekende partijen wor- Elle peut être dénoncée par chacune des parties
den opgezegd mits inachtneming van een opzeg- signataires moyennant le respect d'un préavis de
gingstermijn van 12 maanden bij een ter post aan- 12 mois, signifié par lettre recommandée au
getekende brief gericht aan de Voorzitter van het Président de la Commission paritaire de la
```

### pc124-agency-work-cao-2014-12-04 p-b613a26c01f0d7c3dc3be32c (context by lk-58f62193-c9f4-47ed-8873-368de4650e07, lk-3fc62f94-3334-47ce-a677-9050d3724155)

```text
Paritair Comité voor het Bouwbedrijf. construction.
Uitzendarbeid - CAO - 04/12/2014 - CCT - Intérim - 11
```

### pc124-agency-work-binding-2015-10-26 p-678d0f38b769f0c626480bac (context by lk-58f62193-c9f4-47ed-8873-368de4650e07, lk-3fc62f94-3334-47ce-a677-9050d3724155)

```text
Art. 16. Het Paritair Comité voor het bouwbedrijf dient jaarlijks het activiteitenverslag, opgesteld door de uitzendkantoren, te ontvangen. Deze verslagen dienen als basis voor de evaluatie van de uitzendarbeid bouw.
Het Paritair Comité voor het bouwbedrijf zal de uitzendarbeid in de bouwsector evalueren.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-agency-work-binding-2015-10-26 p-f5954f81477001ba9dd045d4 (cited by lk-58f62193-c9f4-47ed-8873-368de4650e07, lk-3fc62f94-3334-47ce-a677-9050d3724155)

```text
Art. 17. Deze collectieve arbeidsovereenkomst vervangt deze van 24 juni 2005, gesloten in het Paritair Comité voor het bouwbedrijf, houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 76243/CO/124) en deze van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 24 juni 2005 houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 116030/CO/124).
Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur.
Zij kan door elk van de ondertekenende partijen worden opgezegd mits inachtneming van een opzeggingstermijn van 12 maanden bij een ter post aangetekende brief gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 26 oktober 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-agency-work-binding-2015-10-26 p-ef84c562e88cba7c27aa44d6 (context by lk-58f62193-c9f4-47ed-8873-368de4650e07, lk-3fc62f94-3334-47ce-a677-9050d3724155)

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

### pc124-agency-work-cao-2014-12-04 p-38353eefe156d5e6c6fc38f9 (cited by lk-3fc62f94-3334-47ce-a677-9050d3724155)

```text
Service public fédéral Emploi} Travail Federale overheidsdienst
et Concertation sociale Werkgelegenheid} Arbeid
en SociaalOverleg
DIRECTION GÉNÉRALE RELATIONS ALGEMENE DIRECTIE
COLLECTIVES DU TRAVAIL COLLECTIEVE ARBEIDSBETREKKINGEN
Direction du Greffe Directie van de Griffie
ERRATUM ERRATUM
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
n° 124 nr. 124
CCTn° 125614/CO/124 CAOnr. 125614/CO/124
du 04/12/2014 van 04/12/2014
Correction du texte en français: Verbetering van de Nederlandstalige tekst:
- artikel ':i} 3de lid} moet als volgt gelezen worden:
ème
- l'article 9} 3 alinéa} doit être lu comme suit: ({ Dans ({ In
tous les cas, pour une fonction appartenant aux ieder geval, een functie die kadert in de
professions réglementées, un intérimaire ne peut être mis gereglementeerde beroepen kan enkel ter beschikking
à disposition que si l'utilisateur satisfait aux conditions gesteld worden van een gebruiker die de voorwaarden
d'accès à la profession fixées par le Conseil van toegang tot het beroep bezit vastgesteld door de
d'administration du fbz-fse Constructiv. ». Raad van Bestuur van [bz-fse Constructiv. ».
```

### pc124-agency-work-cao-2014-12-04 p-10834b72328e7cfb0a3750aa (context by lk-3fc62f94-3334-47ce-a677-9050d3724155)

```text
Décision du Beslissing van
o 7 -09- 2015
Neerlegging-Dépôt: 22/12/2014
Regist.-Enregistr.: 03/03/2015
W: 125614/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 4 december 2014 CCT du 4 décembre 2014
Vaststelling van de voorwaarden Fixant les conditions et les
en modal iteiten van de modalités du travail intérimaire
uitzendarbeid in het Bouwbedrijf dans la Construction
Hoofdstuk 1. Toepassingsgebied Chapitre t'", Champ d'application
er
```

### pc124-agency-work-binding-2015-10-26 p-9f893a01906e298c9311c594 (context by lk-3fc62f94-3334-47ce-a677-9050d3724155)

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

### pc124-agency-work-binding-2015-10-26 p-885245650cdeb31b65484f99 (cited by lk-3fc62f94-3334-47ce-a677-9050d3724155)

```text
Art. 9. Uitzendarbeid is slechts mogelijk in de normale functies van de normale activiteit van de bouwonderneming en volgens de bepalingen van het arbeidsreglement met inbegrip van de daarin vermelde uurregelingen, eventueel impliciet gewijzigd door een overeenkomst inzake de arbeidstijdorganisatie, gesloten overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 42 van de Nationale Arbeidsraad of via de toetreding tot het sectoraal stelsel van de flexibele arbeidsweek.
De normale activiteit van de onderneming wordt onder andere bepaald door statuten van de onderneming, de inschrijving in de Kruispuntbank van Ondernemingen (KBO).
In ieder geval, een functie die kadert in de gereglementeerde beroepen kan enkel ter beschikking gesteld worden van een gebruiker die de voorwaarden van toegang tot het beroep bezit vastgesteld door de raad van bestuur van fbz-fse Constructiv.
```

### pc124-agency-work-binding-2015-10-26 p-05327ad65df6b7beca0dec82 (context by lk-3fc62f94-3334-47ce-a677-9050d3724155)

```text
Art. 10. Voor de ondernemingen die meer dan 10 arbeiders tewerkstellen op het ogenblik van de aanvraag voor uitzendkrachten, is het aantal dagprestaties dat door uitzendkrachten, in het kader van de tijdelijke vermeerdering van het werkvolume, kan worden gepresteerd beperkt. Het maximale aantal toegelaten dagprestaties bedraagt 10 pct. van de totale werkbare mandagen van het voorafgaande kalenderjaar.
Het aantal werkbare mandagen is het resultaat van de formule :
(aantal arbeiders x het aantal maanden ingeschreven in de onderneming) gedeeld door 12 en vermenigvuldigd met 219. Elke begonnen maand wordt beschouwd als een volledige maand.
```

### pc124-cao-2005-12-22-working-time p-c0f2017e5c781754fcb167da (context by lk-883c1b44-21a8-4a67-810e-20df01428899)

```text
§3. In geval van een reactie en indien binnen deze § 3. En cas de réaction et si aucun accord n'est
termijn geen akkoord wordt bereikt, vraagt de atteint durant ce délai, l'employeur demande
werkgever de tussenkomst van het verzoeningsbu- l'intervention du bureau de conciliation de la
reau van het Paritair Comité voor het Bouwbedrijf. Commission paritaire de la construction. Cette
Deze aanvraag wordt ingediend via een organisa- demande sera introduite via une organisation
tie die deze collectieve arbeidsovereenkomst on- signataire de cette convention collective de travail.
dertekent.
Het verzoeningsbureau dient een uitspraak te doen Le bureau de conciliation doit se prononcer dans
binnen 30 dagen nadat de aanvraag is toegeko- les 30 jours qui suivent la date à laquelle la
men bij de voorzitter van het Paritair comité. demande est parvenue au Président de la
Commission paritaire.
```

### pc124-cao-2005-12-22-working-time p-61f2e0d234069b6ac9b02bf4 (cited by lk-883c1b44-21a8-4a67-810e-20df01428899)

```text
Artikel 11. De in toepassing van artikel 7 van het Article 11. Les heures prestées conformément à
KB nr. 213 van 26 september 1983 gepresteerde l'article 7 de l'arrêté royal n° 213 du 26 septembre
uren moeten afzonderlijk worden ingeschreven op 1983 doivent figurer séparément sur le décompte
de loonafrekening van de betaalperiode tijdens de paie afférant à la période de paie pendant
welke zij werden gepresteerd. laquelle elles ont été prestées.
CAO 22/12/2005 CC T 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Hoofdstuk 4 - 9 uren per dag Chapitre 4 - 9 heures par jour
Flexibele arbeidsweek Semaine de travail flexible
Afdeling 1. Alaemene reaeling Section 1. Réaime général
```

### pc124-cao-2005-12-22-working-time p-b153d12455d58d2ada9e42d9 (context by lk-883c1b44-21a8-4a67-810e-20df01428899)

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

### pc124-cao-2005-12-22-working-time p-5b4bec81a6f29b54a9e07fb5 (context by lk-883c1b44-21a8-4a67-810e-20df01428899)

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

### pc124-cao-2005-12-22-working-time p-ea9a12fc8486400494fa0966 (cited by lk-883c1b44-21a8-4a67-810e-20df01428899)

```text
Artikel 9. Overeenkomstig artikel 7 van koninklijk Article 9. Conformément à l'article 7 de l'arrêté
besluit nr 213 van 26 september 1983 kan de da- royal n° 213 du 26 septembre 1983, la durée du
gelijkse arbeidsduur worden vastgesteld op 9 uren. travail peut être portée à 9 heures par jour.
```

### pc124-cao-2005-12-22-working-time p-e01ff46dd78e982d372cd5bf (context by lk-883c1b44-21a8-4a67-810e-20df01428899)

```text
Artikel 10. § 1. De organisaties die deze collectie- Article 10. § 1 e r . Les organisations signataires de
ve arbeidsovereenkomst hebben ondertekend, cette convention collective de travail s'engagent
verbinden zich uitdrukkelijk: expressément:
• zich principieel niet te verzetten tegen de in- • à ne pas s'opposer par principe à l'introduction
voering van deze arbeidsregeling, de ce régime de travail,
• niet te onderhandelen over bijkomende voor- • à ne pas négocier d'avantages supplémen-
delen tijdens de invoering van deze arbeidsre- taires lors de l'introduction de ce régime de
geling. travail.
```

### pc124-cao-2005-12-22-working-time p-54991d22ac6b49efed965e34 (context by lk-883c1b44-21a8-4a67-810e-20df01428899)

```text
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 22 december 2005 CCT du 22 décembre 2005
Arbeidstijdorganisatie Organisation du temps de travail
Hoofdstuk 1 - Algemene beginselen Chapitre 1 - Principes généraux
```

### pc124-cao-2005-12-22-working-time p-85e1ff983ebe350eaf48ef56 (cited by lk-883c1b44-21a8-4a67-810e-20df01428899)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article 1 e r . La présente convention collective de
van toepassing op de werkgevers en de arbeiders travail s'applique aux employeurs et aux ouvriers
van de ondememingen die onder de bevoegdheid des entreprises qui ressortissent à la Commission
van het Paritair Comité voor het Bouwbedrijf paritaire de la construction. Par "ouvriers", on
ressorteren. Onder "arbeiders" wordt verstaan, de entend les ouvriers et les ouvrières.
arbeiders en de arbeidsters.
```

### pc124-cao-2005-12-22-working-time p-bd1c4091ef3c8f16ee1e6d27 (context by lk-883c1b44-21a8-4a67-810e-20df01428899)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst Article 2. Cette convention collective de travail a
heeft tôt doel de bepalingen van de arbeidswet van pour objet de compléter les dispositions de la loi du
16 maart 1971 aan te vullen door de voomaamste 16 mars 1971 sur le travail en coordonnant,
bepalingen over de arbeidstijdorganisatie die in het actualisant et en modifiant les principales
Paritair Comité voor het Bouwbedrijf zijn overeen- dispositions relatives à l'organisation du temps de
gekomen, te coôrdineren, te actualiseren en te travail convenues au sein de la Commission
wijzigen. paritaire de la construction.
```

### pc124-cao-2005-12-22-working-time p-f1b48c3367ead4ddac11371f (cited by lk-883c1b44-21a8-4a67-810e-20df01428899, lk-dde67007-33be-4bfe-95bd-877b9ddb3d94)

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

### pc124-cao-2005-12-22-working-time p-58aaff95c440fed03e42dc72 (cited by lk-883c1b44-21a8-4a67-810e-20df01428899, lk-dde67007-33be-4bfe-95bd-877b9ddb3d94)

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

### pc124-cao-2005-12-22-working-time p-a0583a6602a169e2ac122523 (context by lk-883c1b44-21a8-4a67-810e-20df01428899, lk-dde67007-33be-4bfe-95bd-877b9ddb3d94)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### royal-decree-213-1983 p-14076ff1293f4eedae72d238 (context by lk-883c1b44-21a8-4a67-810e-20df01428899; excerpt; retrieve the complete passage with source.passages)

```text
Art. 6. Het loon van de inhaalverlofdagen wordt gefinancierd door een bijdrage aan het Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf, waarvan de inning en invordering geschieden door de Rijksdienst voor sociale zekerheid.
Voor het jaar 1983 is de bijdrage gelijk aan 2,5 pct. van het op 108 pct. gebrachte bedrag van alle lonen over het jaar 1982, zoals dat bedrag blijkt uit de aangiften welke met betrekking tot de in artikel 1 bedoelde werklieden aan de Rijksdienst zijn gedaan door de werkgevers die gedurende één van de eerste drie kwartalen van 1983 werklieden in dienst zullen hebben gehad.
Het bedrag van de bijdrage maakt het voorwerp uit van een debetbericht, verzonden aan de werkgevers door de Rijksdienst in de loop van de maand september 1983 en opgesteld door voornoemde Dienst op basis van de loongegevens in zijn bezit op dat ogenblik. De bijdrage is verschuldigd op 30 september 1983 en dient te worden betaald aan de Rijksdienst ten laatste op 31 oktober 1983.
Voor het jaar 1984 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebracht bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden respectievelijk voor het vierde kwartaal van 1983, het eerste, het tweede en het derde kwartaal van 1984. De bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen geind.
(Voor het jaar 1985 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1984, en voor het eerste, tweede en derde kwartaal van 1985. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Voor het jaar 1986 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1985, en voor het eerste, tweede en derde kwartaal van 1986. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Deze bepalingen zullen niet van toepassing zijn indien het paritair comité voor het bouwbedrijf de overeenkomst sluit, bedoeld in artikel 23, § 3.) <W 1985-01-22/30, art. 40, 002>
(Voor het jaar 1987 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct, gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1988 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987 en voor het eerste, tweede en derde kwartaal van 1988. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <KB492 1986-12-31/39, art. 2, § 1, 003>
(Voor het jaar 1989 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1988 en voor het eerste, tweede en derde kwartaal van 1989. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.
Voor het jaar 1990 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1989, en voor het eerste, tweede en derde kwartaal van 1990. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 1988-12-30/31, art. 107, 004; Inwerkingtreding : 1989-01-01>
(Voor het jaar 1991 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1990 en voor het eerste, tweede en derde kwartaal van 1991. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1992 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1991 en voor het eerste, tweede en derde kwartaal van 1992. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <W 1991-07-20/31, art. 97, 007; Inwerkingtreding : 1991-08-11>
(Wanneer de Koning, op grond van artikel 2, derde lid, het recht op een aantal rustdagen vaststelt voor de jaren na 1992, (tot 2000) bepaalt Hij eveneens, bij in een Ministerraad overlegd besluit, de bijdrage alsmede de berekeningsbasis ervan. De bijdrage wordt per kwartaal samen met de sociale-zekerheidsbijdragen geïnd.) <W 1990-12-29/30, art. 167, 006; Inwerkingtreding : 1991-01-01> <W 2000-08-12/62, art. 170, 1°, 008; Inwerkingtreding : 10-09-2000>
(Voor de jaren na 2000 is de bijdrage gelijk aan 2,6 % van het op 108 % gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en respectievelijk voor het vierde kwartaal van het voorafgaande jaar, en voor het eerste, tweede en derde kwartaal van het betrokken jaar. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 2000-08-12/62, art. 170, 2°, 008; Inwerkingtreding : 10-09-2000>
De opbrengst van de bij dit besluit vastgestelde bijdrage, verminderd met de inningskosten, wordt door de Rijksdienst aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid overge
[... 412 more characters]
```

### royal-decree-213-1983 p-20dca576856104e5d0c74265 (cited by lk-883c1b44-21a8-4a67-810e-20df01428899)

```text
Art. 7.<W 2008-06-08/31, art. 63, 011; Inwerkingtreding : 26-06-2008> § 1. In de ondernemingen bedoeld in artikel 1, kunnen de grenzen van de arbeidsduur, vastgesteld bij artikel 19 van de arbeidswet van 16 maart 1971, overschreden worden [1 met 180 uren]1 per kalenderjaar gedurende de zomerperiode of een periode van intense activiteit, [3 naar rato van maximum één uur en dertig minuten per dag]3, bezoldigd tegen het normale loon.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren worden gepresteerd, kunnen inhaalrustdagen toegekend worden of kan een loontoeslag van 20 % per bijkomend uur toegekend worden.
Bij ontstentenis van de in het vorige lid bedoelde keuze vóór het einde van de betaalperiode, worden inhaalrustdagen toegekend.
De toekenning van inhaalrustdagen gebeurt in onderling overleg [3 binnen de twaalf maanden]3 volgend op de periode waarin deze grenzen werden overschreden, naar rato van één rustdag per acht bijkomend gepresteerde uren. In geval er inhaalrustdagen worden toegekend, worden de bijkomend gepresteerde uren, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, betaald op het ogenblik dat de inhaalrust wordt toegekend.
[1 Voor de eerste 130 uren van de in het eerste lid bedoelde overschrijding van de grenzen van de arbeidsduur dient de werkgever vooraf het akkoord van de meerderheid van de vakbondsafvaardiging te verkrijgen. Bij ontstentenis van een vakbondsafvaardiging wordt de voorzitter van het paritair comité geïnformeerd.]1
[1 Voor de 50 uren die bovenop de eerste 130 uren bedoeld in het vorig lid gepresteerd worden, dienen de bepalingen van paragraaf 2, vierde tot zesde lid, te worden nageleefd.]1
§ 2. In afwijking van het verbod op zaterdagwerk bedoeld in artikel 4, 2°, van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken en onverminderd andere bepalingen genomen krachtens een wet, die zaterdagwerk mogelijk maken, kan er in de ondernemingen bedoeld in artikel 1, op zaterdag gewerkt worden [2 gedurende 96 uren]2 per kalenderjaar per arbeider.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren op zaterdag werden gepresteerd, kunnen inhaalrustdagen toegekend worden. Er wordt een loontoeslag van 50 % toegekend per uur gepresteerd op zaterdag, ongeacht of er gekozen wordt voor de toekenning van inhaalrustdagen of niet. Indien de arbeider voor de toekenning van inhaalrustdagen kiest wordt deze loontoeslag betaald op het ogenblik van het verrichten der prestaties en het normale loon, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, op het ogenblik van het nemen van de inhaalrust. Het aantal uren gepresteerd op zaterdag komt in mindering van het aantal uren bepaald in § 1, eerste lid.
De gevallen waarin op zaterdag kan gewerkt worden, zijn :
1° de werken die op geen enkel ander ogenblik kunnen uitgevoerd worden;
2° de werken waarbij de gelijktijdige uitvoering van bouwactiviteiten en andere activiteiten op dezelfde plaats risico's inhoudt voor de veiligheid en/of gezondheid van de werknemers of derden;
3° de werken die om technische redenen niet combineerbaar zijn met andere activiteiten.
Voor het werken op zaterdag is het akkoord vereist van de meerderheid van de vakbondsafvaardiging. Bij ontstentenis van een vakbondsafvaardiging, kan er op zaterdag gewerkt worden mits de werkgever een protocol van toetreding tot de regeling ondertekent samen met minstens één arbeider. Dit protocol moet medeondertekend worden door de gewestelijke vakbondssecretarissen indien aanwezig in het gewest, van wie de handtekening rechtstreeks of na tussenkomst van de lokale beroepsorganisatie wordt bekomen. De gewestelijke vakbondssecretarissen beschikken over een termijn van veertien dagen om het protocol te ondertekenen dan wel hun weigering kenbaar te maken.
In geval van weigering wordt via plaatselijk overleg getracht een verzoening te bereiken. Bij het uitblijven van een oplossing na uitputting van het plaatselijk overleg, maakt de meest gerede partij het geschil aanhangig bij het verzoeningsbureau van het paritair comité.
Het protocol van toetreding tot de regeling is geldig voor de duur van één jaar en wordt behoudens protest stilzwijgend hernieuwd.
Het werken op zaterdag gebeurt steeds op vrijwillige basis. De vrijwilligheid van de arbeider moet vastgesteld worden in een schriftelijk akkoord uiterlijk op het tijdstip van de aanvang der werkzaamheden, ondertekend door de arbeider en de werkgever. Dit schriftelijk akkoord wordt bewaard op de bouwplaats.
----------
(1)<W 2010-04-28/01, art. 113, 012; Inwerkingtreding : 20-05-2010>
(2)<W 2015-04-23/01, art. 18, 014; Inwerkingtreding : 27-04-2015>
(3)<W 2021-12-12/11, art. 2, 015; Inwerkingtreding : 20-01-2022>
```

### royal-decree-213-1983 p-e9fbc1d0454f447ff2b0bcef (context by lk-883c1b44-21a8-4a67-810e-20df01428899)

```text
Art. 8.
<Opgeheven bij W 2010-04-28/01, art. 114, 012; Inwerkingtreding : 20-05-2010>
HOOFDSTUK 5. _ Bijzondere bepalingen.
```

### pc124-cao-2005-12-22-working-time p-f434cf5c2271793cda31e142 (context by lk-883c1b44-21a8-4a67-810e-20df01428899)

```text
Artikel 4. De bepalingen van deze collectieve Article 4. Les dispositions de cette convention
overeenkomst doen geen afbreuk aan de beschik- collective ne portent pas préjudice au temps de
baarheidstijd zoals vastgesteld door het koninklijk disponibilité tel que défini par l'arrêté royal du 10
besluit van 10 augustus 2005. août 2005.
```

### pc124-cao-2005-12-22-working-time p-4cbccd595557cf3aa1728443 (cited by lk-883c1b44-21a8-4a67-810e-20df01428899)

```text
Artikel 5. De bepalingen van deze overeenkomst Article 5. Les dispositions de cette convention
zijn van toepassing op de in artikel 1 bedoelde s'appliquent aux travailleurs visés à l'article 1 e r qui
werknemers die voltijds zijn tewerkgesteld. sont occupés dans un régime de travail à temps
plein.
```

### pc124-cao-2005-12-22-working-time p-fae96c201b46df57eaa899fc (context by lk-883c1b44-21a8-4a67-810e-20df01428899)

```text
Artikel 6. Mits naleving van de toepasselijke pro- Article 6. Dans le respect des procédures
cédures kan de werkgever de productietijd, de applicables, l'employeur peut adapter le temps de
werktijd en de in de onderneming toegepaste uur- production, la durée du travail et les horaires de
regelingen aanpassen aan de schommelingen in travail appliqués dans l'entreprise en fonction des
de activiteit van de onderneming. variations dans l'activité de l'entreprise.
```

### pc124-cao-2005-12-22-working-time p-c5c056a7dfb5d1b566f24184 (cited by lk-dde67007-33be-4bfe-95bd-877b9ddb3d94)

```text
Artikel 56. De volgende bepalingen worden opge- Article 56. Les dispositions suivantes sont
heven op de datum van inwerkingtreding van deze abrogées à la date d'entrée en vigueur de cette
collectieve arbeidsovereenkomst: convention collective de travail:
• collectieve arbeidsovereenkomst van 6 de- • convention collective du travail du 6 décembre
cember 1973 betreffende de arbeidsduur, 1973 relative à la durée du travail,
• artikel 2 van de collectieve arbeidsovereen- • article 2 de la convention collective de travail
komst van 4 oktober 2001 tôt uitvoering van du 4 octobre 2001 portant exécution de
sommige bepalingen van het sectoraal ak- certaines dispositions de l'accord sectoriel
koord 2001-2004 van 5 april en 28 juni 2001, 2001-2002 des 5 avril et 28 juin 2001, conclu
gesloten in het Paritair Comité voor het Bouw- au sein de la Commission paritaire de la
bedrijf Construction.
CAO 22/12/2005 16 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-4722a4a5a9950d808c06d5d2 (context by lk-dde67007-33be-4bfe-95bd-877b9ddb3d94)

```text
§ 2. In afwijking van §1 worden de grenzen voor § 2. Par dérogation au § 1 e r , les limites de début et
het begin en einde van de arbeidsdag voor de de fin de la journée de travail dans les entreprises
ondernemingen van de bouwmaterialenhandel, du négoce des matériaux de construction, sont
vastgesteld, tijdens de période gaande van 1 april fixées, pendant la période allant du 1 er avril au 31
tôt en met 31 oktober op 5 uur en 19 u 30 uur voor octobre inclus, à 5 heures et 19 heures 30 pour les
de arbeiders die betrokken worden bij de levering ouvriers préposés à la livraison des matériaux de
van de bouwmaterialen. Deze regeling kan echter construction. Ce régime ne peut cependant être
maar ingaan indien de werkgever daaromtrent een appliqué que si l'employeur en a introduit la
aanvraag heeft ingediend bij het Paritair Comité demande auprès de la Commission paritaire de la
voor het Bouwbedrijf. Construction.
Hoofdstuk 9 - Slotbepalingen Chapitre 9 - Dispositions finales
```

### pc124-cao-2014-06-12-working-time-organisation p-b504ace78b675cc9a7849805 (context by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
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

### pc124-cao-2014-06-12-working-time-organisation p-947f30e4948809623f756d17 (cited by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
Article 1 er. Cette convention collective de travail est conclue entre:
• L'entreprise •
- domicile ou siège social :
- code postal • commune •
- téléphone •
- numéro d'immatriculation à l'O.N.S.S. •
- occupant travailleurs (ouvriers et employés) au 30 juin de.
l'année précédant celle de l'adhésion.
- représentée par
(nom et fonction)
et les organisations représentatives des travailleurs suivantes: 2
- La C.S.C. Bâtiment et Industrie, représentée par
(nom et fonction)
- La Centrale Générale, représentée par
(nom et fonction)
- La C.G.S.L.B., représentée par
(nom et fonction)
Date de la conclusion de la convention d'adhésion dans l'entreprise.
2 Cette convention doit être signée par un représentant de chacune des organisations syndicales
siégeant dans la Commission paritaire de la Construction qui sont représentées au sein de la délégation
```

### pc124-cao-2014-06-12-working-time-organisation p-f625b53adbfc599f8cf51b9d (cited by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
syndicale de l'entreprise. A défaut de délégation syndicale, la convention doit être signée par un
représentant d'au moins deux organisations syndicales siégeant au sein de la Commission paritaire de
la construction et qui sont les plus représentatives du personnel ouvrier de l'entreprise.
......... . 4›.-....zemezofflezereeemeeze. Amegemareye-ezeze effleerdevereed.." ....feWeeelea
```

### pc124-cao-2014-06-12-working-time-organisation p-a72fc973e826775bfaeb421e (context by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
Article 2. Cette convention est applicable à l'employeur et aux ouvriers de
l'entreprise visée à l'article 1er.
```

### pc124-cao-2014-06-12-working-time-organisation p-fe7437c7a5d96fc606e52fd4 (context by lk-61a7956c-991d-45d2-91b6-ec2778742ca5, lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Artikel 9. § 1. Voor de ondernemingen bedoeld in Article 9. § ler. Pour les entreprises visées à
```

### pc124-cao-2014-06-12-working-time-organisation p-22bff2fb6029b164e38a19ea (cited by lk-61a7956c-991d-45d2-91b6-ec2778742ca5, lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe)

```text
artikel 7, paragraaf 3, bezorgt de werkgever een l'article 7, paragraphe 3, l'employeur remet à la
kopie van de behoorlijk ingevulde collectieve délégation syndicale une copie de la convention
toetredingsovereenkomst aan de vakbondsaf- collective d'adhésion dûment complétée.
vaardiging.
De collectieve toetredingsovereenkomst wordt La convention collective d'adhésion est signée par
getekend door de werkgever en een l'employeur et par un représentant de chacune des
vertegenwoordiger van elk van de vakorganisaties organisations syndicales siégeant au sein de la
die zitting hebben in het Paritair Comité voor het Commission paritaire de la construction et
Bouwbedrijf en die vertegenwoordigd zijn in de représentées au sein de la délégation syndicale de
vakbondsafvaardiging van de onderneming. l'entreprise.
Bij ontstentenis van een vakbondsafvaardiging in A défaut de délégation syndicale dans l'entreprise,
de onderneming, wordt de bij lid 1 bedoelde la convention visée à l'alinéa 1 er est signée par
overeenkomst getekend door de werkgever en een l'employeur et par un représentant d'au moins deux
vertegenwoordiger van minstens twee organisations syndicales qui siègent au sein de la
vakorganisaties die zitting hebben in het Paritair Commission paritaire de la construction et qui sont
Comité voor het Bouwbedrijf en die het meest les plus représentatives du personnel ouvrier de
representatief zijn voor het arbeiderspersoneel van l'entreprise.
de onderneming.
```

### pc124-cao-2014-06-12-working-time-organisation p-36d2b6d503811a773a397f8c (cited by lk-61a7956c-991d-45d2-91b6-ec2778742ca5, lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe)

```text
§ 2. De werkgever stuurt de overeenkomstig de § 2. L'employeur communique au Président de la
bepalingen van lid 1 en 2 van paragraaf 1 Commission paritaire de la construction la
ondertekende collectieve toetredingsovereenkomst convention collective d'adhésion signée confor-
naar de Voorzitter van het Paritair Comité voor het mément aux dispositions des alinéas 2 et 3 du
Bouwbedrijf. Deze overeenkomst wordt in twee paragraphe 1 er. Cette convention est communiquée
exemplaren opgestuurd, waarbij de kopie door de en double exemplaire, la copie étant certifiée
werkgever voor eensluidend met het origineel is conforme à l'original par l'employeur.
verklaard.
```

### pc124-cao-2014-06-12-working-time-organisation p-62e7e8e2ccfe2933185c0027 (context by lk-61a7956c-991d-45d2-91b6-ec2778742ca5, lk-caec6365-8166-4c80-b551-83772d65952b, lk-ece96708-d8c6-4371-9e52-e46475574612, lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-f3badd61-a25b-4f29-967c-11da79a2c61d, lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Artikel 13. ln het 2de lid van artikel 4 van de cao Article 13. Au 2ème alinéa de l'article 4 de la CCT
van 27 november 2008 worden de termen du 27 novembre 2008, les termes «arrêté royal du
`koninklijk besluit van 12 augustus 2008' vervangen 12 août 2008» sont remplacés par «arrêté royal du
door `koninklijk besluit van 12 juli 2009'. Deze 12 juillet 2009». Cette modification entre en vigueur
wijziging treedt in werking op de datum waarop het à la date d'entrée en vigueur de l'arrêté royal du 12
koninklijk besluit van 12 juli 2009 van kracht wordt. juillet 2009.
Hoofdstuk 6 — Geldigheidsduur Chapitre 6 — Durée de validité
```

### pc124-cao-2014-06-12-working-time-organisation p-8f9a966615213d70d76ebe81 (cited by lk-61a7956c-991d-45d2-91b6-ec2778742ca5, lk-caec6365-8166-4c80-b551-83772d65952b, lk-ece96708-d8c6-4371-9e52-e46475574612, lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-f3badd61-a25b-4f29-967c-11da79a2c61d, lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Artikel 14. § 1. Deze CAO is gesloten voor een Article 14. § 1. Cette CCT est conclue pour une
onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le
2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une
opgezegd met in achtneming van een des parties, moyennant un préavis de six mois,
qpzeggingstermijn van zes maanden. De signifié par lettre recommandée au Président de la
opzegging wordt betekend bij aangetekend Commission paritaire de la construction.
schrijven, gericht aan de Voorzitter van het Paritair
Comité voor het Bouwbedrijf.
```

### pc124-cao-2014-06-12-working-time-organisation p-049878b4abf79434a42911b9 (context by lk-61a7956c-991d-45d2-91b6-ec2778742ca5, lk-caec6365-8166-4c80-b551-83772d65952b, lk-ece96708-d8c6-4371-9e52-e46475574612, lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-f3badd61-a25b-4f29-967c-11da79a2c61d, lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
§ 2. Artikel 12 van deze CAO treedt in werking op § 2. L'article 12 de cette CCT entre en vigueur en
hetzelfde ogenblik ais de CAO over de même temps que la CCT relative aux règles de
procedureregels en de bijzondere voorwaarden procédure et aux modalités particulières
voor de tewerkstelling op zaterdag van studenten d'occupation le samedi des étudiants qui suivent
die bouwonderwijs volgen. un enseignement construction.
```

### pc124-cao-2014-06-12-working-time-organisation p-bd70deb8bff18c17a1f207f3 (context by lk-caec6365-8166-4c80-b551-83772d65952b, lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
§1 bis) of van het quotum overuren (artikel années de la limite interne (article 26bis,
26bis, §2bis) tot maximum 143 uur per jaar, §1erbis) ou du quota d'heures supplémentaires
(article 26bis, §2bis),
• niet te onderhandelen over bijkomende • à ne pas négocier d'avantages
voordelen bij de verhoging van de interne supplémentaires lors de l'augmentation à 143
grens (artikel 26bis, §1 bis) of van het quotum heures maximum par année de la limite interne
overuren (artikel 26bis, §2bis) tot maximum (article 26bis, §1erbis) ou du quota d'heures
143 per uur.jaar. supplémentaires (article 26bis, §2bis).
Afdeling 2. Goedkeurinasprocedure Section 2. Procédure d'approbation
```

### pc124-cao-2014-06-12-working-time-organisation p-39e6e5878da28573cb26b6a5 (cited by lk-caec6365-8166-4c80-b551-83772d65952b, lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Artikel 10. § 1. Het Beperkt Comité (artikel 44 van Article 10. § 1". Le Comité restreint (article 44 de
de CAC van 22 december 2005) spreekt zich uit bij la CCT du 22 décembre 2005) se prononce par
gemotiveerde beslissing. décision motivée.
Deze beslissing wordt genomen bij eenparigheid Cette décision est prise, à l'unanimité des
van de aanwezige leden, binnen een termijn van membres présents, dans un délai de six semaines
zes weken vanaf de datum waarop de Voorzitter à dater du jour de la réception, par le Président de
van het Paritair comité het volledige dossier heeft la Commission paritaire, du dossier complet tel que
ontvangen, zoals omschreven in paragraaf 2. défini au paragraphe 2.
Op gemotiveerd verzoek van een lid van het Sur demande motivée d'un membre du Comité
Beperkt Comité, kan de bij lid 1 bedoelde termijn restreint, le délai de six semaines visé à l'alinéa 1er
van zes weken met twee weken worden verlengd. peut être prolongé d'une période de deux
De Voorzitter van het Paritair comité brengt de semaines. Le Président de la Commission paritaire
werkgever op de hoogte van de verlenging van de informe l'employeur de la prolongation du délai.
termijn.
```

### pc124-cao-2014-06-12-working-time-organisation p-c8b8171120786a44943da725 (context by lk-caec6365-8166-4c80-b551-83772d65952b, lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
§ 2. Het dossier is volledig wanneer het aile in § 2. Le dossier est complet lorsqu'il comporte tous
deze overeenkomst vastgestelde documenten en les documents et éléments déterminés par cette
elementen bevat. convention.
```

### pc124-cao-2014-06-12-working-time-organisation p-d2ca8b9298e38a1feaddaa38 (context by lk-caec6365-8166-4c80-b551-83772d65952b, lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
§ 3. De bevoegdheid van het Beperkt Comité is § 3. La compétence du Comité restreint est
strikt beperkt tot het nazicht van de conformiteit strictement limitée à la vérification de la conformité
van de toetredingsovereenkomsten en -akten met des actes et des conventions d'adhésion aux
de bepalingen van deze overeenkomst. dispositions de cette convention.
```

### pc124-cao-2014-06-12-working-time-organisation p-2a7cc5943fd7a93f7153881a (cited by lk-caec6365-8166-4c80-b551-83772d65952b, lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Artikel 11. De Voorzitter van het Paritair comité Article 11. Le président de la Commission paritaire
brengt de werkgever binnen 8 dagen op de hoogte informe l'employeur dans les 8 jours de la décision
van de beslissing van het beperkt comité. arrêtée par le Comité restreint.
Indien binnen de in artikel 10 bedoelde termijn A défaut d'une décision dans le délai visé à l'article
geen beslissing wordt genomen, wordt de 10, la convention d'adhésion ou l'acte d'adhésion
toetredingsovereenkomst of -akte ais goedgekeurd est considéré comme ayant été approuvé.
beschouwd.
In geval van een gemotiveerde weigering tot En cas de refus motivé d'approbation dans le délai
goedkeuring binnen de in artikel 10 bedoelde visé à l'article 10, la convention ou l'acte
termijn, kan de toetredingsovereenkomst of -akte d'adhésion ne peuvent être considérés comme
niet worden beschouwd ais opgesteld in uitvoering ayant été établis en exécution de cette convention.
van deze overeenkomst.
Arbeidstijdorganisatie - CAO - 12/06/2014 - CCT - Organisation du temps de travail -5
Areme 7 4t 41/ .1e/A eeid:
Hoofdstuk 4 — Wijziging van de CAO van 22 Chapitre 4— Modification à la CCT du 22
december 2005 décembre 2005
```

### pc124-cao-2014-06-12-working-time-organisation p-119962e3159f3a08032b7d52 (context by lk-caec6365-8166-4c80-b551-83772d65952b, lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Artikel 12. Er wordt een artikel 53b1s toegevoegd Article 12. Un article 53bis est ajouté dans le
in Hoofdstuk 7 (Andere arbeidsregelingen) van de Chapitre 7 (Autres régimes de travail) de la CCT du
CAO van 22 december 2005. Dit artikel luidt ais 22 décembre 2005. Cet article est libellé comme
volgt: suit:
"Artikel 53bis. § 1. Bi] afwijking van artikel 4,2° van "Article 53bis. § 1 er. Par dérogation à l'article 4, 2°
de wet van 6 april 1960 betreffende de uitvoering de la loi du 6 avril 1960 concernant l'exécution de
van bouvvwerken, is het toegestaan om in de travaux de construction, il est permis dans les
ondernemingen zoals bedoeld in artikel 1 op entreprises visées à l'article 1 er d'occuper le
zaterdag studenten te werk te stellen die samedi des étudiants qui suivent un enseignement
bouwonderwijs volgen. Deze tewerkstelling heeft construction. Cette occupation s'effectue
plaats overeenkomstig de regels betreffende de conformément aux règles relatives à l'occupation
tewerkstelling van studenten, meer bepaald met des étudiants, notamment en ce qui concerne la
betrekking tot de veiligheidsreglementering. Een réglementation de la sécurité. Une CCT distincte
afzonderlijke CAO regelt de procedureregels en de détermine les règles de procédure et les modalités
bijzondere voorwaarden voor deze tewerkstelling." particulières relatives à cette occupation."
Hoofdstuk 5— Wijziging van de CAO van 27 Chapitre 5— Modification à la CCT du 27
november 2008 novembre 2008
```

### pc124-cao-2014-06-12-working-time-organisation p-1182da4cc16037ac6cd8124c (context by lk-caec6365-8166-4c80-b551-83772d65952b, lk-ece96708-d8c6-4371-9e52-e46475574612, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Nombre de travailleurs (ouvriers et employés) déclarés à l'O.N.S.S. (au 30 juin de
l'année précédant celle de l'adhésion)"
2. Mise en œuvre de l'article 26bis, §1erbis de la loi du 16 mars 1971 sur le travail
(augmentation de la limite interne)
En exécution de l'article 26bis, §ebis de la loi du 16 mars 1971 sur le travail, la limite
interne est portée de 91 heures à 143 heures maximum sur base annuelle.
3. Mise en oeuvre de l'article 26bis, § 2bis de la loi du 16 mars 1971 sur le travail
(augmentation du quota d'heures supplémentaires)
En exécution de l'article 26bis, § 2bis de la loi du 16 mars 1971 sur le travail, la limite
interne de 91 heures est portée à 143 heures pour autant que les heures
supplémentaires soient fondées sur l'article 25 (surcroît extraordinaire de travail) ou
sur l'article 26, § er, 3° (travaux commandés par une nécessité imprévue) de la loi du
16 mars 1971 sur le travail.
Le nombre d'heures supplémentaires fondées sur l'article 25 (surcroît extraordinaire
de travail) ou sur l'article 26, § 1 eI, 3° (travaux commandés par une nécessité
imprévue) de la loi du 16 mars 1971 sur le travail que l'ouvrier peut choisir de ne pas
1 Date de la signature de l'acte d'adhésion dans l'entreprise.
2 Ou de son délégué. L'identité mentionnée ici doit correspondre à celle du signataire figurant à la fin du
formulaire.
zeeeze/ ....... ........
```

### pc124-cao-2014-06-12-working-time-organisation p-9df649aa6ff5733ce7b86891 (cited by lk-caec6365-8166-4c80-b551-83772d65952b, lk-ece96708-d8c6-4371-9e52-e46475574612, lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe)

```text
... 1 I/ /7 //I" /.. /L I/// wee.
récupérer en application de l'article 26bis, § 2bis, de la même loi est porté à 143
heures maximum par année.
4. Durée de validité de l'acte d'adhésion3
Cet acte d'adhésion est valable
D pour une durée indéterminée. Il peut être dénoncé par lettre recommandée
adressée à l'employeur au plus tard 6 mois avant la fin de chaque période de
référence d'un an définie par l'article 6 de la CCT du 12 juin 2014.
D pour une durée déterminée de 2 ans. Il est reconduit tacitement sauf
opposition exprimée par lettre recommandée adressée à l'employeur au plus
tard 6 mois avant la fin de chaque période de référence d'un an définie par
l'article 6 de la CCT du 12 juin 2014.
D pour une durée limitée à 2 ans sans tacite reconduction. Dans ce cas, un
nouvel acte d'adhésion est nécessaire pour remettre en oeuvre l'article 26 bis
de la loi du 16 mars 1971 dans l'entreprise.
Cet acte est établi sous réserve de son approbation par le Comité restreint de la
Commission paritaire de la construction. Il entre en vigueur le
5. Déclarations de l'employeur
Le soussigné atteste qu'il n'y a pas de délégation syndicale dans l'entreprise et que la
procédure de consultation des ouvriers de l'entreprise a été appliquée conformément
```

### pc124-cao-2014-06-12-working-time-organisation p-6a4e6bb684fc0f9040f26060 (cited by lk-caec6365-8166-4c80-b551-83772d65952b, lk-ece96708-d8c6-4371-9e52-e46475574612, lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe)

```text
aux dispositions de l'article 7 de la CCT du 12 juin 2014.
Le soussigné s'engage à joindre au règlement de travail de l'entreprise, l'acte
d'adhésion approuvé par le Comité restreint de la Commission paritaire de la
construction.
6. Annexes
Le soussigné joint le registre d'observations mis à la disposition des ouvriers durant
la procédure de consultation organisée par l'article 7 de la CCT du 12 juin 2014.
J'affirme sur l'honneur que la présente déclaration est sincère et complète.
Fait à , le
(signature et identité de l'employeur ou de son délégué)
3
La durée de validité de l'acte d'adhésion doit être précisée en noircissant la case qui convient.
"e#M1 OWM ed rd:Tee/m.:aiméom, e /ee
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
Toetredingsovereenkomst van ...m 1
van de onderneming
Deze behoorlijk ingevulde, gedateerde en ondertekende toetredingsakte moet in
tweevoud (origineel en door de werkgever eensluidend verklaarde kopie) worden
verzonden, ter goedkeuring, naar het Beperkt Comité van het Paritair Comité voor
het Bouwbedrijf, ter attentie van:
```

### pc124-cao-2014-06-12-working-time-organisation p-ee793ac7622b9a3c29ff5127 (context by lk-ece96708-d8c6-4371-9e52-e46475574612)

```text
nr •
Postcode• Gemeente:
Telefoon-
ldentiteit van de werkgever2.
Functie:
lnschrijvingsnummer bij de R.S.Z •
Aantal bij de R.S.Z. aangegeven werknemers (arbeiders en bedienden) (op 30 juni
van het jaar voorafgaand aan het jaar van
toetreding).
2. Tenuitvoerleqqinq van artikel 26bis, §1 bis van de arbeidswet van 16 maart 1971
(verhoqinq van de interne qrens)
In uitvoering van artikel 26bis, §1 bis van de arbeidswet van 16 maart 1971 wordt de
interne grens verhoogd van 91 uur tot maximaal 143 uur op jaarbasis.
3. Tenuitvoerleqqinq van artikel 26bis, §2bis van de arbeidswet van 16 maart 1971
(verhoqinq van het quotum overuren)
In uitvoering van artikel 26bis, §2bis van de arbeidswet van 16 maart 1971 wordt de
interne grens verhoogd van 91 uur tot 143 uur op voorwaarde dat de overuren
gebaseerd zijn op artikel 25 (buitengewone vermeerdering van werk) of op artikel 26,
```

### pc124-cao-2014-06-12-working-time-organisation p-12060ed289e63dd6dec66a61 (cited by lk-ece96708-d8c6-4371-9e52-e46475574612)

```text
§1, 30 (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de
arbeidswet van 16 maart 1971.
1 Datum van ondertekening van de toetredingsakte in de onderneming.
2 of van zijn gedelegeerde. De hier opgegeven identiteit moet dezelfde zijn ais die van de ondertekenaar
onderaan het formulier.
dv/. /..(///,05 efflra ..anegffleraffle::,:kee:MAW .e..e/Me F;y" ////, /edx«,="ee:::ffl
Het aantal overuren op basis van artikel 25 (buitengewone vermeerdering van werk)
of van artikel 26, §1, 30 (arbeid die door een onvoorziene noodzakelijkheid wordt
vereist) van de arbeidswet van 16 maart 1971 dat de arbeider mag kiezen om niet te
recupereren bij toepassing van artikel 26bis, §2bis, van dezelfde wet, wordt op
maximaal 143 uur per jaar gebracht.
4. Geldiqheidsduur van de toetredin sakte3
Deze toetredingsakte is geldig
• voor onbepaalde duur. De aide kan worden opgezegd per aangetekend
schrijven dat ten laatste 6 maanden vex5r het einde van elke referentieperiode
van één jaar, zoals bepaald door artikel 6 van de cao van 12 juni 2014, naar
de werkgever wordt verzonden.
D voor een bepaalde duur van 2 iaar. De akte wordt stilzwijgend verlengd,
behoudens verzet per aangetekend schrijven dat ten laatste 6 maanden vôôr
het einde van elke referentieperiode van één jaar, zoals bepaald door artikel 6
```

### pc124-cao-2014-06-12-working-time-organisation p-e90d85483f36adb78f2e2c2a (context by lk-ece96708-d8c6-4371-9e52-e46475574612, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
van de cao van 12 juni 2014, naar de werkgever wordt verzonden.
D voor een duur beperkt tot 2 iaar zonder stilzwiigende verlenging. In dit geval is
een nieuwe toetredingsakte vereist om artikel 26bis van de wet van 16 maart
1971 opnieuw te doen uitvoeren binnen de onderneming.
Deze akte wordt opgemaakt onder voorbehoud van zijn goedkeuring door het Beperkt
Comité van het Paritair Comité voor het Bouwbedrijf. De akte treedt in werking op
5. Verklarinqen van de werkqever
Ondergetekende bevestigt dat er geen vakbondsdelegatie is in de onderneming en
dat de procedure van raadpleging van de arbeiders van de onderneming werd
toegepast overeenkomstig de bepalingen van artikel 7 van de cao van 12 juni 2014.
Ondergetekende verbindt zich ertoe om de toetredingsakte, goedgekeurd door het
Beperkt Comité van het Paritair Comité voor het Bouwbedrijf, bij het arbeidsreglement
te voegen.
6. Bijlaqen
Ondergetekende voegt hierbij het register van opmerkingen dat ter beschikking van
de arbeiders werd gesteld tijdens de raadplegingsprocedure die werd georganiseerd
bij toepassing van artikel 7 van de cao van 12 juni 2014.
lk verklaar op mijn erewoord dat deze verklaring oprecht en volledig is.
Opgemaakt op , te
(handtekening en identiteit van de werkgever of zijn gedelegeerde)
```

### pc124-cao-2014-06-12-working-time-organisation p-1a3a759d24ed8328955d1db2 (context by lk-ece96708-d8c6-4371-9e52-e46475574612, lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe)

```text
de Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningsstraat 132 bus 1
1000 Brussel
```

### fps-employment-posting-sheet-pc124-en p-e1017e5ec3e182a13291f2a7 (context by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
Art. 4. The procedure of the act of accession or of the agreements of accession, which is determined
by the Articles 7 and following of this Collective Labour Agreement, shall be observed in order to raise
JC 124 30
Latest modification: 13/10/2026
the internal limit from 91 hours to 143 hours maximum per year, pursuant to Article 26bis, § 1bis of
the Labour Act of 16 March 1971.
```

### fps-employment-posting-sheet-pc124-en p-afc637afbf97262feb9da9a2 (cited by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455)

```text
Art. 5. § 1. For the overtime based on Art.25 (extraordinary increase in work) or on Art.26, § 1, 3 °
(work required because of unforeseen circumstances) of the Labour Act of 16 March 1971, shall be
observed the procedure of the act of accession or of the accession agreements, which is determined
by the Articles 7 and following of this Collective Labour Agreement in order to raise the internal limit
and / or the number of hours for which the worker may choose to opt out of compensatory rest from
91 hours to 143 hours maximum per year, pursuant article 26bis § 2bis of the same Act .
```

### fps-employment-posting-sheet-pc124-en p-090af73db45f2aab30209eb4 (cited by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
§ 2. Are not included in this limit of 91 hours (143 hours in case of accession) per year- for which the
worker may choose to opt out of compensatory rest, the hours based on Art. 7 of the R.D.No. 213 of
26 September 1983.
Nevertheless, when the company uses Art. 7 of the aforementioned R.D.No. 213, and the blue collar
worker, in addition to the application of this work regime, also exceeds the normal working hours
limits in application of Articles 25 and / or 26, § 1, 3 ° of the Labour Act of 16 March 1971, the number
or hours for which the blue collar worker may choose to opt out of compensatory rest amounts to a
maximum of 180 hours per year.
The worker is free to opt out or not for these hours.
```

### fps-employment-posting-sheet-pc124-en p-0c1e7e265e534f349cc5da8d (cited by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 6. § 1. Pursuant to Article 26 bis of the Labour Code of March 16, 1971, the catch-up period for
exceedances of the working hours is established at one year.
The catch-up period of one year is set from 1 April to 31 March.
```

### pc124-cao-2014-06-12-working-time-organisation p-4b41ac51315f844bc06b6c5e (context by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d)

```text
artikel 26, § 1, 3° (arbeid die door een onvoorziene extraordinaire de travail) ou sur l'article 26, § 1', 3°
noodzakelijkheid wordt vereist) van de arbeidswet (travaux commandés par une nécessité imprévue)
van 16 maart 1971, dan moet de procedure van de de la loi du 16 mars 1971 sur le travail, la
toetredingsakte of van de toetredingsovereen- procédure des actes ou des OCT d'adhésion
komsten die door de artikelen 7 en volgende van déterminée par les articles 7 et suivants de cette
deze cao wordt bepaald nageleefd worden om de OCT doit être suivie pour porter de 91 heures à
interne grens en/of het aantal uren waarvoor de 143 heures maximum par année la limite interne
arbeider kan kiezen om niet te recupereren bij et/ou le nombre d'heures pour lesquelles l'ouvrier
toepassing van artikel 26bis, §2bis, van dezelfde peut choisir de ne pas récupérer en application de
wet van 91 uur tot 143 uur maximum per jaar te l'article 26bis, §2bis, de la même loi.»
verhogen.'
```

### pc124-cao-2014-06-12-working-time-organisation p-5bedb022b48629b69219fe68 (cited by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d)

```text
§ 2. Zijn niet begrepen in dit maximum van 91 uur § 2. Ne sont pas comprises dans ce maximum de
(143 uur in geval van toetreding) per jaar waarvoor 91 heures (143 heures en cas d'adhésion) par
de arbeider kan kiezen om af te zien van année que l'ouvrier peut choisir de ne pas
inhaalrust, de uren gebaseerd op artikel 7 van het récupérer, les heures fondées sur l'article 7 de
KB nr. 213 van 26 september 1983. l'arrêté royal n° 213 du 26 septembre 1983.
Niettemin, wanneer de onderneming gebruik maakt Néanmoins, lorsque l'entreprise utilise l'article 7 de
van artikel 7 van het voormelde KB nr. 213, en de l'AR n° 213 précité et que l'ouvrier, outre
arbeider, naast de toepassing van deze l'application de ce régime de travail, dépasse
arbeidsregeling, ook overschrijdingen kent van de également les limites normales du temps de travail
normale arbeidsduurgrenzen in toepassing van de en application des articles 25 et/ou 26, §1 er, 3° de
artikelen 25 en/of 26, §1, 3° van de Arbeidswet van la loi du 16 mars 1971 sur le travail, le nombre
16 maart 1971, bedraagt het aantal uren waarvoor d'heures que l'ouvrier peut choisir de ne pas
de arbeider kan kiezen om af te zien van inhaalrust récupérer est égal à 180 heures maximum par
maximaal 180 uur per jaar. année.
Arbeidstijdorganisatie - CAO - 12/06/2014 - CCT - Organisation du temps de travail -2
mgeeveugagragreed, eV/ ,e.weeige2.r., /7.e/ .."/ „fgraffleSeffly/zize,y ././. y4
t
Het blijft de vrije keuze van de arbeider om al dan L'ouvrier garde la liberté du choix pour la récupéra-
niet af te zien van inhaalrust voor deze uren. tion ou non de ces heures
De syndicale delegatie heeft de bevoegdheid om La délégation syndicale a la compétence
```

### pc124-cao-2014-06-12-working-time-organisation p-3ba6f49fd6a07bba27b9ac7d (cited by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
wanneer de vrije keuze van de arbeider niet wordt d'intervenir auprès de l'employeur si la liberté de
gerespecteerd, bij de werkgever tussen te komen. choix de l'ouvrier n'est pas respectée.
```

### pc124-cao-2014-06-12-working-time-organisation p-d447cf6b7daa9813f1402742 (cited by lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Artikel 6 § 1. In uitvoering van artikel 26bis van de Article 6 § ler. En exécution de l'article 26bis de la
arbeidswet van 16 maart 1971, wordt de inhaalpe- loi du 16 mars 1971 sur le travail, la période de
riode voor de overschrijdingen van de arbeidsduur récupération des dépassements de la durée du
op één jaar gebracht. travail est portée à une année.
De inhaalperiode van één jaar wordt vastgesteld La période annuelle de récupération est fixée du
van 1 april tot 31 maart. 1 er avril au 31 mars.
```

### pc124-cao-2014-06-12-working-time-organisation p-e5922c1906aef793097309e4 (context by lk-9e97f20c-5644-46dd-b312-06e58f04057b)

```text
Artikel 4. Deze toetredingsovereenkomst, goedgekeurd door het Beperkt Comité van
het Paritair Comité voor het Bouwbedrijf, wordt bij het arbeidsreglement van de
onderneming gevoegd.
```

### pc124-cao-2014-06-12-working-time-organisation p-5d0f09fb799fd522602b151b (cited by lk-9e97f20c-5644-46dd-b312-06e58f04057b)

```text
Artikel 5. Deze toetredingsovereenkomst wordt afgesloten3:
D voor onbepaalde duur. De overeenkomst kan worden opgezegd per
aangetekend schrijven dat ten laatste 6 maanden vôôr het einde van elke
referentieperiode van één jaar, zoals bepaald door artikel 6 van de cao van
12 juni 2014, naar de werkgever wordt verzonden.
D voor een bepaalde duur van 2 jaar. De overeenkomst wordt stilzwijgend
verlengd, behoudens verzet per aangetekend schrijven dat ten laatste 6
maanden vôôr het einde van elke referentieperiode van één jaar, zoals
bepaald door artikel 6 van de cao van 12 juni 2014, naar de werkgever wordt
verzonden.
3
De geldigheidsduur van de toetredingsovereenkomst moet worden aangegeven door het juiste vakje
zwart te maken.
fifee.«'-,f7/e/eMree // .e////ele// Afflreinffardrejlegiedeereiffe. Ale.rAM
D voor een duur beperkt tot 2 jaar zonder stilzwijgende verlenging.
```

### pc124-cao-2014-06-12-working-time-organisation p-2b444c0684f87b10b1e0ac6e (context by lk-9e97f20c-5644-46dd-b312-06e58f04057b)

```text
Artikel 6. Deze overeenkomst treedt in werking op en
wordt gesloten onder voorbehoud van goedkeuring door het Beperkt Comité van het
Paritair Comité voor het Bouwbedrijf.
De ondertekenende partijen:
• Voor de onderneming:
(naam)
(functie)
(handtekening)
• Voor elke vakbondsorganisatie:
(naam)
(functie)
(handtekening)
(naam)
(functie)
(handtekening)
(naam)
(functie)
(handtekening)
COMMISSION PARITAIRE DE LA CONSTRUCTION
Convention d'adhésion du .. de
```

### pc124-cao-2014-06-12-working-time-organisation p-f794ebb8be7c6023635e7b93 (context by lk-9e97f20c-5644-46dd-b312-06e58f04057b)

```text
Article 4. Cette convention d'adhésion, approuvée par le Comité restreint de la
Commission paritaire de la construction, sera jointe au règlement de travail de
l'entreprise.
```

### pc124-cao-2014-06-12-working-time-organisation p-5490ae22f26347893dd3c8ae (cited by lk-9e97f20c-5644-46dd-b312-06e58f04057b)

```text
Article 5. Cette convention d'adhésion est conclue3:
• pour une durée indéterminée. Elle peut être dénoncé par lettre recommandée
adressée à l'employeur au plus tard 6 mois avant la fin de chaque période de
référence d'un an définie par l'article 6 de la CCT du 12 juin 2014.
D pour une durée déterminée de 2 ans. Elle est reconduite tacitement sauf
opposition exprimée par lettre recommandée adressée à l'employeur au plus
tard 6 mois avant la fin de chaque période de référence d'un an définie par
l'article 6 de la CCT du 12 juin 2014.
• pour une durée limitée à 2 ans sans tacite reconduction.
3
La durée de validité de l'acte d'adhésion doit être précisée en noircissant la case qui convient.
eff-,>«9«e ...15:747.4fezemenv •e.m.seuve "e:/.. ///,/,:e« er///// ezeifflaiaren
```

### pc124-cao-2014-06-12-working-time-organisation p-7acec496d7aa41efda7be3c8 (context by lk-9e97f20c-5644-46dd-b312-06e58f04057b)

```text
Article 6. Cette convention entre en vigueur le et est
conclue sous réserve d'approbation par le Comité restreint de la Commission
paritaire.
Les parties signataires:
• Pour l'entreprise:
(nom)
(fonction)
(signature)
• Pour chacune des organisations syndicales:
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

### pc124-cao-2014-06-12-working-time-organisation p-806bca6eb584aedca571d9e1 (cited by lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
§ 2. In afwijking van paragraaf 1, wordt de § 2. Par dérogation au paragraphe 1 er, la période
inhaalperiode van één jaar vastgesteld van 1 juli tot annuelle de récupération est fixée du 1er juillet au
30 juni vbor de ondernemingen waarvan de 30 juin pour l'es entreprises dont l'activité consiste
activiteit bestaat uit het uitvoeren van: en l'exécution:
• het aanleggen van installaties voor verwar- • de travaux d'installation de chauffage, de
ming, luchtverversing en klimaatregeling; ventilation et de conditionnement d'air;
• het aanleggen van sanitaire installaties • de travaux d'installations sanitaires.
Afdelinq 1. Toetredinqsmodaliteiten Section 1. Modalités d'adhésion
```

### pc124-cao-2014-06-12-working-time-organisation p-45152e490aad215039e3c6a2 (context by lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-f3badd61-a25b-4f29-967c-11da79a2c61d, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Artikel 7. § 1. De werkgever gebruikt, afhankelijk Article 7. § 1'. L'employeur utilise, selon le cas, le
van het geval, het toetredingsformulier met ais formulaire d'adhésion intitulé "acte d'adhésion" ou
opschrift "toetredingsakte" of "collectieve "convention collective d'adhésion", dont les
toetredingsovereenkomst" waarvan de modellen bij modèles sont joints en annexe à cette CCT.
deze overeenkomst zijn gevoegd
```

### fps-employment-posting-sheet-pc124-en p-d7f00053dcf7bc9ceb56b3ac (cited by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
§ 2. In deviation of paragraph 1, the catch-up period of one year is set from 1 July to 30 June for the
companies whose activity consists in:
• the construction of installations for heating, ventilation and air conditioning;
• the construction of sanitary facilities.
4.4.11.1 Section 1. Accession modalities
```

### fps-employment-posting-sheet-pc124-en p-5ea19936b25cfbdd08cf810b (context by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 7. § 1. The employer shall, depending on the case, use the accession form bearing the heading
"act of accession" or "joint accession agreement"; the specimens of which are attached to this
agreement.
```

### fps-employment-posting-sheet-pc124-en p-218ce7c8a39657b788575a02 (context by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe)

```text
§ 2. The companies that have no union representation and that, on June 30 th of the year preceding
their accession, occupy less than 50 workers registered with the National Social Security Office, shall
use the ad hoc accession form bearing the heading "act of accession".
```

### fps-employment-posting-sheet-pc124-en p-60c430b8dc87572d80e72ae3 (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
§ 3. The other companies shall use the ad hoc accession form labelled "joint accession agreement".
```

### fps-employment-posting-sheet-pc124-en p-6db550060d42657aa20adf7f (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Art. 8.In the companies referred to in Article 7, paragraph 2, the employer shall hand each worker a
copy of the duly completed act of accession.
During 8 days from the presentation referred to in paragraph 1, the employer shall keep a register at
the disposal of the workers in which they can record their observations.
During this period of 8 days, the worker or his representative shall also communicate his observations
to the District Head of the Social Legislation Inspectorate of the place where the company is located.
The worker’s name may not be communicated or divulged.
After the period of 8 days specified in paragraph 2:
• the employer signs and dates the act of accession;
JC 124 31
Latest modification: 13/10/2026
• the employer sends this act of accession as well as the list referred to in the same paragraph
with comments to the Chairman of the Joint Committee for the construction industry.
The documents referred to in paragraph 1 shall be sent in duplicate, in which the copy shall be
certified by the employer certified with the original.
```

### fps-employment-posting-sheet-pc124-en p-5ae3f9f9a390be9435344e29 (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Art. 9.§ 1. For the companies referred to in Article 7, paragraph 3, the employer shall provide a copy of
the duly completed joint accession agreement to the union delegation.
The joint accession agreement is signed by the employer and a representative of each of the unions
sitting on the Joint Committee for the construction industry and which are represented in the trade
union delegation of the company.
In the absence of a trade union delegation in the company, the agreement referred to in paragraph 1
shall be signed by the employer and a representative of at least two trade unions sitting on the Joint
Committee for construction, and which are most representative of the blue collar workers of the
company.
```

### fps-employment-posting-sheet-pc124-en p-5fa258ca2f8430313c06eef5 (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe)

```text
§ 2. The employer sends the signed joint accession agreement, in accordance with the provisions of
the paragraphs 1 and 2 of section 1, to the Chairman of the Joint Committee for the construction
industry. This agreement shall be sent in duplicate, in which the copy is certified by the employer
certified with the original.
```

### fps-employment-posting-sheet-pc124-en p-14733e0436cc99b12374fb3f (context by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe)

```text
§ 3. The organizations that have signed the Collective Labour Agreement, explicitly agree:
• on the principle not to oppose the increase in the internal limit (article 26bis, § 1bis) or the
quota overtime (Article 26bis, § 2bis) to a maximum of 143 hours per year;
• not to negotiate additional benefits accompanying the increase of the internal limit (article
26bis, § 1bis) or of the quota of overtime (Article 26bis, § 2bis) to a maximum of 143 hours
per year
4.4.11.2 Section 2. Approval procedure
```

### pc124-cao-2014-06-12-working-time-organisation p-acc7bbf57f64b7e2fda1c1e9 (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
§ 2. De ondernemingen die geen § 2. Les entreprises qui n'ont pas de délégation
vakbondsafvaardiging hebben en op 30 juni van syndicale et qui occupent moins de 50 travailleurs,
het aan de toetreding voorafgaande jaar minder déclarés à l'O.N.S.S. au 30 juin de l'année qui
dan 50 aan de R.S.Z. aangegeven werknemers précède celle de l'adhésion, utilisent le formulaire
fewerkstellen, gebruiken het ad hoc- d'adhésion ad hoc intitulé "acte d'adhésion".
toetredingsformulier met het opsc h rift
"toetredingsakte".
```

### pc124-cao-2014-06-12-working-time-organisation p-202bad0f8f3bc0762923070d (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
§ 3. De andere ondernemingen gebruiken het ad § 3. Les autres entreprises utilisent le formulaire
hoc-toetredingsformulier met het opschrift d'adhésion ad hoc intitulé "convention collective
"collectieve toetredingsovereenkomst". d'adhésion".
```

### pc124-cao-2014-06-12-working-time-organisation p-e531cf2d67ec3bc7c84428b0 (cited by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe, lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
Artikel 8. In de ondernemingen bedoeld bij artikel Article 8. Pour les entreprises visées à l'article 7,
7, paragraaf 2, overhandigt de werkgever elke paragraphe 2, l'employeur communique à chacun
arbeider een kopie van de behoorlijk ingevulde de ses ouvriers une copie de l'acte d'adhésion
toetredingsakte. dûment complété.
Gedurende 8 dagen vanaf de bij lid 1 bedoelde Pendant 8 jours à dater de la communication visée
overhandiging, houdt de werkgever een register ter à l'alinéa 1, l'employeur tient à la disposition des
beschikking van de arbeiders waarin ze hun ouvriers un registre où ceux-ci peuvent consigner
opmerkingen kunnen optekenen. leurs observations.
Gedurende deze termijn van 8 dagen kan de Pendant ce même délai de 8 jours, l'ouvrier ou son
Arbeidstijdorganisatie — CAO — 12/06/2014— CCT — Organisation du temps de travail —3
d.*:‹ • ey //.." /e /ffleekewe; /A: Fee.afeeigeeelMV"
arbeider of zijn vertegenwoordiger eveneens zijn représentant peut également communiquer les
opmerkingen meedelen aan het districtshoofd van observations au chef de district de l'Inspection des
de lnspectie der Sociale Wetten van de plaats lois sociales du lieu d'établissement de l'entreprise.
waar de onderneming gevestigd is. De naam van Le nom de l'ouvrier ne peut être ni communiqué, ni
de arbeider mag niet meegedeeld of ruchtbaar divulgué.
gemaakt worden.
Na afloop van de bij paragraaf 2 bedoelde termijn Au terme du délai de 8 jours visé au paragraphe 2,
van 8 dagen: l'employeur:
• tekent en dagtekent de werkgever de • signe et date l'acte d'adhésion;
```

### pc124-cao-2014-06-12-working-time-organisation p-d5ae952339f1b1ba10a2f6fa (context by lk-28e482ad-0a19-4d5e-8b1c-74538a2bb8fe)

```text
§ 3. De organisaties die deze CAO hebben § 3. Les organisations signataires de cette CCT
ondertekend, verbinden zich uitdrukkelijk: s'engagent expressément:
• zich principieel niet te verzetten tegen de • à ne pas s'opposer par principe à
verhoging van de interne grens (artikel 26bis, l'augmentation à 143 heures maximum par
Arbeidstijdorganisatie — CAO — 12/06/2014— CCT — Organisation du temps de travail —4
eff2YeEr
eMENrer.4fflexe",020ffle/ //
```

### pc124-cao-2014-06-12-working-time-organisation p-d8adf89176f884dcb1eed993 (cited by lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
toetredingsakte;
• stuurt de werkgever deze toetredingsakte • communique cet acte d'adhésion ainsi que le
evenals het bij hetzelfde lid bedoelde register registre d'observations, visé au même alinéa,
met opmerkingen naar de Voorzitter van het au Président de la Commission paritaire de la
Paritair Comité voor het Bouwbedrijf. construction.
De bij lid 1 bedoelde documenten worden in twee La communication des documents visés à l'alinéa
exemplaren verstuurd waarbij de kopie door de 1 er se fait en double exemplaire, la copie étant
werkgever voor eensluidend met het origineel is certifiée conforme à l'original par l'employeur.
verklaard.
```

### pc124-cao-2014-06-12-working-time-organisation p-c71a18cc05c3e7fcdd88258d (cited by lk-7e8dda2f-9dca-40fd-b1d5-af1691495977)

```text
3 De geldigheidsduur van de toetredingsakte moet worden aangegeven door het juiste vakje zwart te maken.
geeef .
COMMISSION PARITAIRE DE LA CONSTRUCTION
Acte d'adhésion du 1 de l'entreprise
Cet acte d'adhésion dûment complété, daté et signé doit être envoyé en double exemplaire
(original et copie certifiée conforme par l'employeur), pour approbation par le Comité restreint
de la Commission paritaire de la construction, au :
Président de la Commission paritaire de la construction
Fonds de Sécurité d'Existence des Ouvriers de la Construction
Rue Royale 132 bte 1
1000 BRUXELLES
1: Identification de l'employeur
Nom et prénom ou raison sociale:
Domicile ou siège social: Rue
n°.
Code postal: Commune:
Téléphone"
Identité de l'employeur 2'
Fonction:
Numéro d'immatriculation à l'O.N.S.S •
```

