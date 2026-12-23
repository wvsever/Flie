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
  "seconds": 10.0,
  "detail": "run by the remote factory executor at 4fc102f3a62d925f399624b6fa1d2f41724c9afe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.0,
  "detail": "run by the remote factory executor at 4fc102f3a62d925f399624b6fa1d2f41724c9afe"
 }
]
```

## lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c

- inputSha256: `6b2dc1e6dc16685dbcc389cac41ea3fd28139fa394fed3621aa050205424ea52`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-11e6d3ad90ad7e477984f0f7 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-817670bd7e2c3b9626974007 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-dddbcca248128e1c23532fbe (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-975b3200927ca5b8a27bb143 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-4a7c69718220251226d76e69 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7665d4d56fcf12d0e982ece4 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-fdf796a1b93a529abe4101f0 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context), flemish-vlarem-ii-1995/p-313e72fbca6825a3a6c88a65 (context), flemish-vlarem-ii-1995/p-be700103fc8829b8136b1ea3 (cited), flemish-vlarem-ii-1995/p-e2241d167f93a8b2a551daca (cited), flemish-vlarem-ii-1995/p-5e1c682c8990f7900eb87d01 (cited), flemish-vlarem-ii-1995/p-f1f5dd980b50554b8345e7b6 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-d0fb4313ed41f1982917feb9 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-82098393bc33fb962bb40abc (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-320a489a5918e8f01b126bcd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c","kind":"amendment","title":"VLAREM II classification list, rubric 2.2.2 (storage and mechanical treatment of waste, such as crushing and screening), as amended by art. 41, 11°, of the decree of 1 October 2026 from 3 November 2026: class 1 subrubrics a) 2° (inert waste, storage capacity above 1000 m³), b) 2°, c) 4°, d) 3°, e), f) 2° (other non-hazardous waste above 100 tonnes) and g) 2° now carry code M2, so the operator must have an environmental management system by 1 July 2028; the one-site construction and demolition crushing subrubric 2.2.2 h) (class 3) is not among them","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-817670bd7e2c3b9626974007","versionStart":"2026-11-03","quote":"11° in rubriek 2.2.2, a), 2°, b), 2°, c), 4°, d), 3°, e), f), 2°, en g), 2°, wordt aan kolom 6 de code “M2” toegevoegd;"},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-11e6d3ad90ad7e477984f0f7","versionStart":"2026-11-03","quote":"M2 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen"},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-7665d4d56fcf12d0e982ece4","versionStart":"2026-11-03","quote":"Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M2 is aangeduid, beschikt uiterlijk op 1 juli 2028 over een milieubeheersysteem."},{"id":"e4","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be700103fc8829b8136b1ea3","versionStart":"2026-11-03","quote":"2.2.2. | opslag en mechanische behandeling van: Mechanisch behandelen is het behandelen van de afvalstoffen met werktuigen, zonder de chemische eigenschappen van de afvalstoffen te veranderen. Het is onder meer het breken,"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be700103fc8829b8136b1ea3","versionStart":"2026-11-03","quote":"a) | inerte afvalstoffen, met een opslagcapaciteit van:\n1° | maximaal 1000 m3 | 2 | O,T | | | A\n2° | meer dan 1000 m3 | 1 | O,T | B | M2 | A"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2241d167f93a8b2a551daca","versionStart":"2026-11-03","quote":"f) | andere niet-gevaarlijke afvalstoffen met een opslagcapaciteit van:\n1° | maximaal 100 ton | 2 | O,T | | | A\n2° | meer dan 100 ton | 1 | O,T | B | M2 | A"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e1c682c8990f7900eb87d01","versionStart":"2026-11-03","quote":"| h) | afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50% van de stoffen na behandeling nuttig wordt aangewend op de plaats van het ontstaan ervan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf | 3"},{"id":"e10","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-82098393bc33fb962bb40abc","versionStart":"2026-11-03","quote":"Een aanvraag van een omgevingsvergunning of een melding over rubriek van de indelingslijst, vermeld in artikel 41 van dit besluit, die ingediend is voor de datum van de inwerkingtreding van dit besluit, wordt behandeld en er wordt over beslist op basis van de indelingslijst die opgenomen is in bijlage 1 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals van kracht op de dag waarop de aanvraag of melding is ingediend."}],"actor":{"text":"Operator of a classified installation for the storage and mechanical treatment of waste under rubric 2.2.2 (mechanical treatment includes crushing and screening), for example a construction company's recycling yard for inert construction and demolition waste.","evidenceIds":["e1","e6"]},"action":{"text":"From 3 November 2026 the listed class 1 subrubrics of rubric 2.2.2 carry code M2 in column 6 of the classification list; an installation with an M2-coded activity must have an environmental management system (milieubeheersysteem) by 1 July 2028 at the latest.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Subrubric 2.2.2 a) 2°: inert waste with a storage capacity above 1000 m³ (class 1, column 5 letter B, column 6 M2 in the consolidated list). Subrubric 2.2.2 f) 2°: other non-hazardous waste above 100 tonnes (class 1, M2).","evidenceIds":["e7","e8"]},{"text":"The M2 code means the operator is obliged, under art. 3.3.2 of the decree of 5 April 1995 (DABM), to apply an environmental management system.","evidenceIds":["e2"]}],"exceptions":[{"text":"Subrubric 2.2.2 a) 1° (inert waste up to 1000 m³, class 2) carries no M2 code in the consolidated list.","evidenceIds":["e7"]},{"text":"Subrubric 2.2.2 h), waste from one specific construction and demolition site or road works, treated on or next to that site (or within 1000 m of the road works) for at most one year with at least 50% reused there, is class 3 and is not named in art. 41, 11°; the consolidated row shows no M2 code.","evidenceIds":["e1","e9"]},{"text":"A permit application or notification about a rubric amended by art. 41 that was filed before the decree entered into force is decided on the classification list in force on the day of filing.","evidenceIds":["e10"]}],"timing":[{"text":"The amendment applies from 3 November 2026 (art. 76, 2°, of the decree); the environmental management system is due by 1 July 2028.","evidenceIds":["e3","e4","e5"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","The consolidated VLAREM II copy (SHA-256 1acee144…, versions in force on 6 December 2026) already shows the amended rubric 2.2.2 rows; it was used only to identify what subrubrics a), f) and h) cover. The meaning of subrubrics b) to e) and g) was not restated.","Whether a particular yard, depot or site installation is classified under a given rubric, in which class and with which codes, depends on the full VLAREM II classification list and the environmental permit; this was not verified for any company.","Mobile crushers that move between sites are not addressed by this amendment; whether a given crushing set-up falls under 2.2.2 h), 2.2.2 a) or another rubric was not checked.","Related propositions created from the same decree: environmental management system content and review (art. 4.1.9.3.2-4.1.9.3.3), annual environmental report scope (art. 4.1.8.1) and the transitional rule of art. 74.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-21e9ab0d-0431-4b23-8a70-2689a68b2ed6

- inputSha256: `2b4f464e1b300a0ab5bd599633eca46afa879d7bd3c778f937555a5001dbb8ad`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-038064afdd23d584d518d2f5 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ca926e25c88005f1185ee9c0 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-5b6f1c0eb054fd2258a9fee5 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-64369122499b8761ad741200 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-f6b1cf003baad28340944e3f (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-839e5193825acc9048070807 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-21e9ab0d-0431-4b23-8a70-2689a68b2ed6","kind":"obligation","title":"VLAREM II art. 4.1.9.5.1 § 1 (replaced by art. 15 of the decree of 1 October 2026, from 3 November 2026): the operator gives the committee for prevention and protection at work, before 1 April of the following year, a copy of the annual environmental report, makes its annexes and relevant environmental and external-safety documents available, informs the committee of process or installation changes that worsen or create environmental or external-safety risks, answers members' questions, and once a year explains the company's environmental policy at a committee meeting","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ca926e25c88005f1185ee9c0","versionStart":"2026-11-03","quote":"Art. 4.1.9.5.1. §1. De exploitant heeft ten aanzien van het comité voor preventie en bescherming op het werk de volgende verplichtingen:"},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ca926e25c88005f1185ee9c0","versionStart":"2026-11-03","quote":"a) vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft, een afschrift van het milieujaarverslag, vermeld in artikel 4.1.8.2;"},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ca926e25c88005f1185ee9c0","versionStart":"2026-11-03","quote":"c) alle relevante documenten die verband houden met het milieu of de externe veiligheid en die door de milieureglementering opgelegd zijn;"},{"id":"e4","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ca926e25c88005f1185ee9c0","versionStart":"2026-11-03","quote":"a) vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft, het afschrift van de bijlagen bij het milieujaarverslag, vermeld in artikel 4.1.8.2;"},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ca926e25c88005f1185ee9c0","versionStart":"2026-11-03","quote":"4° inlichten over de wijzigingen die aangebracht zijn aan de fabricatieprocedés, de toegepaste technieken of de installaties als ze de bestaande risico's voor het milieu of de externe veiligheid zouden verergeren of nieuwe risico’s zouden vormen,"},{"id":"e6","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ca926e25c88005f1185ee9c0","versionStart":"2026-11-03","quote":"5° de toelichting bezorgen waarnaar een lid van het comité voor preventie en bescherming op het werk met betrekking tot het milieu of de externe veiligheid vraagt;"},{"id":"e7","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ca926e25c88005f1185ee9c0","versionStart":"2026-11-03","quote":"6° jaarlijks een omstandige toelichting geven op een vergadering van het comité voor preventie en bescherming op het werk over het milieubeleid dat de onderneming voert."},{"id":"e8","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-f6b1cf003baad28340944e3f","versionStart":"2026-11-03","quote":"Ze zijn van toepassing op de ingedeelde inrichtingen of activiteiten die in de indelingslijst zijn ingedeeld in de eerste of tweede klasse."},{"id":"e9","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"}],"actor":{"text":"Operator of a class 1 or class 2 classified installation, towards its committee for prevention and protection at work.","evidenceIds":["e1","e8"]},"action":{"text":"Delivers a copy of the annual environmental report and the relevant environmental and external-safety documents required by environmental rules; makes the annexes to the annual environmental report available; informs the committee of changes to processes, techniques or installations that would worsen existing or create new environmental or external-safety risks; gives explanations members ask for; and once a year gives a detailed explanation of the company's environmental policy at a committee meeting.","evidenceIds":["e2","e3","e4","e5","e6","e7"]},"timing":[{"text":"The copy of the annual environmental report and its annexes: before 1 April of the year after the year concerned. The policy explanation: yearly.","evidenceIds":["e2","e4","e7"]},{"text":"Applies from 3 November 2026.","evidenceIds":["e9"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","Section 4.1.9 applies to class 1 and class 2 installations (art. 4.1.9.1.1); whether a company has such a committee depends on federal well-being-at-work rules not researched here. Points 1° b), 2° b) and 3° (information on the coordinator's resources and third parties' permit documents) were read but not restated.","The annual environmental report is only due where art. 4.1.8.1 applies (see the proposition on its scope).","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-39983f96-8783-4dc6-9046-4b42a17ab293

- inputSha256: `ddd0b51db771a56d5825bae3d6d9b1c51387171b9ad501ecdb12c28f0996c6be`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-d0fb4313ed41f1982917feb9 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-82098393bc33fb962bb40abc (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-320a489a5918e8f01b126bcd (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-39983f96-8783-4dc6-9046-4b42a17ab293","kind":"exception","title":"Art. 74 of the Flemish government decree of 1 October 2026 (from 3 November 2026): an environmental permit application or a notification about a rubric of the classification list amended by art. 41 of the decree, filed before the decree entered into force, is handled and decided on the classification list (annex 1 to VLAREM II) as in force on the day it was filed","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-82098393bc33fb962bb40abc","versionStart":"2026-11-03","quote":"Een aanvraag van een omgevingsvergunning of een melding over rubriek van de indelingslijst, vermeld in artikel 41 van dit besluit, die ingediend is voor de datum van de inwerkingtreding van dit besluit, wordt behandeld en er wordt over beslist op basis van de indelingslijst die opgenomen is in bijlage 1 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals van kracht op de dag waarop de aanvraag of melding is ingediend."},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64."}],"actor":{"text":"Applicant for an environmental permit or notifier of a classified installation or activity under a rubric amended by art. 41 of the decree.","evidenceIds":["e1"]},"action":{"text":"The pending application or notification is handled and decided on the classification list as in force on the day of filing.","evidenceIds":["e1"]},"conditions":[{"text":"The application or notification was filed before the decree entered into force on 3 November 2026.","evidenceIds":["e1","e2","e3"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","The article governs how the permit file is decided; it does not say whether the new codes (for example M2) and the duties linked to them apply to the installation once permitted. That question was not resolved.","Art. 41 amends many rubrics (codes M1/M2, repealed and replaced rubrics such as 2.4.1-2.4.7, 3.6, 16.1 and 20.1-20.3).","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-3a982ea7-113f-4006-8d6f-d93051bd2e7a

- inputSha256: `8e10252bbaf3e942e595ea738bc777d5ac4449462d344e5750dd7987ce348c0a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-64369122499b8761ad741200 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-f6b1cf003baad28340944e3f (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-839e5193825acc9048070807 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-55de7eee4d2ae6263b14a2c6 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-3a03fceab1e064b7456bbe8b (context), flemish-vlarem-ii-1995/p-313e72fbca6825a3a6c88a65 (context), flemish-vlarem-ii-1995/p-be700103fc8829b8136b1ea3 (cited), flemish-vlarem-ii-1995/p-e2241d167f93a8b2a551daca (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3a982ea7-113f-4006-8d6f-d93051bd2e7a","kind":"obligation","title":"VLAREM II arts. 4.1.9.1.1 and 4.1.9.2.1 (replaced by art. 15 of the decree of 1 October 2026, from 3 November 2026): for class 1 and class 2 installations, the operator of an installation marked A in column 5 of the classification list appoints an environmental coordinator of the first level and of one marked B a coordinator of the second level; letter N exempts; for example the class 1 inert-waste storage and crushing subrubric 2.2.2 a) 2° is marked B","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-f6b1cf003baad28340944e3f","versionStart":"2026-11-03","quote":"Ze zijn van toepassing op de ingedeelde inrichtingen of activiteiten die in de indelingslijst zijn ingedeeld in de eerste of tweede klasse."},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-839e5193825acc9048070807","versionStart":"2026-11-03","quote":"Art. 4.1.9.2.1. §1. De exploitant van een inrichting of activiteit die in de indelingslijst in de vijfde kolom met de letter “A” is aangeduid, stelt een milieucoördinator van het eerste niveau aan."},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-839e5193825acc9048070807","versionStart":"2026-11-03","quote":"De exploitant van een inrichting of activiteit die in de indelingslijst in de vijfde kolom met de letter “B” is aangeduid, stelt een milieucoördinator van het tweede niveau aan."},{"id":"e4","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-55de7eee4d2ae6263b14a2c6","versionStart":"2026-11-03","quote":"§2. De exploitant van een inrichting of activiteit die in de indelingslijst in de vijfde kolom met de letter “N” is aangeduid, is vrijgesteld van de verplichting om een milieucoördinator aan te stellen voor die inrichting of activiteit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be700103fc8829b8136b1ea3","versionStart":"2026-11-03","quote":"2° | meer dan 1000 m3 | 1 | O,T | B | M2 | A"},{"id":"e6","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"}],"actor":{"text":"Operator of a classified installation in class 1 or 2 with an activity marked A or B in column 5 of the classification list.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Appoints an environmental coordinator (milieucoördinator): of the first level for an activity marked A, of the second level for an activity marked B.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Example from the consolidated list: subrubric 2.2.2 a) 2° (storage and mechanical treatment of inert waste above 1000 m³) is class 1 with letter B in column 5.","evidenceIds":["e5"]}],"exceptions":[{"text":"An activity marked N in column 5 is exempt from the obligation for that activity.","evidenceIds":["e4"]}],"timing":[{"text":"The replaced section 4.1.9 applies from 3 November 2026; the duty to appoint a coordinator existed before in other numbering.","evidenceIds":["e1","e6"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","The decree restructures and renumbers section 4.1.9; the substantive duty to appoint a coordinator predates it. Qualification requirements (art. 4.1.9.2.2 §§ 2-3) and transitional rules are covered by separate propositions.","Whether a particular yard, depot or site installation is classified under a given rubric, in which class and with which codes, depends on the full VLAREM II classification list and the environmental permit; this was not verified for any company.","The decree-level basis is DABM art. 3.2.1 (version from 3 November 2026, archived as `flemish-dabm-decree-1995`): the operator of a first-class classified installation appoints an environmental coordinator unless the Government exempts the category, second-class installations need one only where the Government designates them, and the permit authority may impose one on other installations; see lk-6fc575bc-4dd4-40a6-a0f5-3886b473d1be. Whether the VLAREM II letter N exemptions for first-class rubrics match the exemption power in DABM art. 3.2.1 § 1 was not compared.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-54e86423-4b08-4c9b-a9a5-90af63d196be

- inputSha256: `87cde0f414d3cc125b91b408d06a93b34707a077c92b1eed5b2567dc1dcc4f93`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-f2816fb8b96d4590983c61b3 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ae9c7e6c4331f20c3e1b730c (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-aa74449171bcb7b198ee4ed7 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-3a03fceab1e064b7456bbe8b (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-54e86423-4b08-4c9b-a9a5-90af63d196be","kind":"exception","title":"VLAREM II art. 4.1.9.2.2 §§ 2-3 (replaced by art. 15 of the decree of 1 October 2026, from 3 November 2026), transitional rules: a person recognised as environmental coordinator on an application filed before 1 January 2027, or who before 3 November 2026 did the coordinator tasks as the operator's employee, may be or remain appointed for the same level, installation or similar installations without meeting the diploma requirements of the first subparagraph; an employee enrolled in the supplementary coordinator course may be appointed once for at most three years without having completed it","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ae9c7e6c4331f20c3e1b730c","versionStart":"2026-11-03","quote":"In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden."},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ae9c7e6c4331f20c3e1b730c","versionStart":"2026-11-03","quote":"In afwijking van het tweede lid kan een persoon die werknemer is van de exploitant eenmalig en voor een periode van maximaal drie jaar als milieucoördinator worden aangesteld op voorwaarde dat die ingeschreven is voor de cursus aanvullende vorming voor milieucoördinatoren."},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-f2816fb8b96d4590983c61b3","versionStart":"2026-11-03","quote":"§2. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter “A” zijn aangeduid"},{"id":"e4","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ae9c7e6c4331f20c3e1b730c","versionStart":"2026-11-03","quote":"§3. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter “B” zijn aangeduid"},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ae9c7e6c4331f20c3e1b730c","versionStart":"2026-11-03","quote":"Een persoon die voor 3 november 2026 ingeschreven was voor de cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau, vermeld in het tweede lid, en die de opleiding met vrucht afrondt, wordt voor de toepassing van het eerste lid, 3° en 4°, geacht te beschikken over een diploma uit een afstudeerrichting als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd."},{"id":"e6","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"}],"actor":{"text":"Operator appointing an environmental coordinator for an installation marked A or B in column 5, and the person to be appointed.","evidenceIds":["e1","e3","e4"]},"action":{"text":"May appoint, or keep appointed, a person who does not meet the diploma requirements of the first subparagraph if that person was recognised as coordinator on an application filed before 1 January 2027 or performed the coordinator tasks as the operator's employee before 3 November 2026, for the level, installation, activity or technical unit for which they were or could have been appointed and for similar ones; may appoint an employee once, for at most three years, without the course requirement of the second subparagraph, if the employee is enrolled in the supplementary coordinator course.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For the second level, a person enrolled before 3 November 2026 in the second-level supplementary course who completes it successfully is treated as holding a diploma from a listed field of study for points 3° and 4°.","evidenceIds":["e5"]}],"timing":[{"text":"Reference dates: recognition applications filed before 1 January 2027; employee coordinator tasks before 3 November 2026; the rules apply from 3 November 2026.","evidenceIds":["e1","e5","e6"]}],"quantities":[{"text":"Temporary appointment once, for at most three years.","evidenceIds":["e2"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","The same two transitional sentences appear in § 2 (first level) and § 3 (second level); the quotes are taken from § 3 and the § 2 heading is cited to show the first-level counterpart, whose wording was checked to be identical for these sentences.","The older pre-1996 grandfathering clause and the base diploma lists (annex 4.1.9.2.2) were read but not restated. The first derogation departs only from the diploma requirements of the first subparagraph, not from the course requirement of the second. The same paragraphs also require, until 1 January 2027, that a coordinator who is not the operator's employee and is appointed for two or more installations that do not form one technical unit is recognised under VLAREL; that rule is not restated here.","Applies only where the company must appoint an environmental coordinator.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-5ac71299-6e0b-4c6e-930e-5a045d314341

- inputSha256: `3424e10267fcb4380e4cda82a28ed4c58bf3cc7e9f825d1dd16f364efe6183b2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-3ed42c9d9bef6b5a3f97eeae (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-3eeab602cd5577d0e43bb359 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-28173713cba7b2d90b8cb6af (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5ac71299-6e0b-4c6e-930e-5a045d314341","kind":"obligation","title":"VLAREM II art. 4.1.9.2.3 § 1 (replaced by art. 15 of the decree of 1 October 2026, from 3 November 2026): the environmental coordinator's tasks include supervising compliance through regular checks of workplaces, treatment works and waste streams, reporting shortcomings to management, supervising required emission measurements and the waste and materials registers, and, where a management system is required, at least supporting it; unless the permit states otherwise, the coordinator personally carries out the compliance check at least once per calendar quarter","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-3eeab602cd5577d0e43bb359","versionStart":"2026-11-03","quote":"2° te waken over de naleving van de milieuwetgeving door meer bepaald op regelmatige tijdstippen controle uit te oefenen op de werkplaatsen, de zuiveringstechnische werken en de afvalstromen;"},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-3eeab602cd5577d0e43bb359","versionStart":"2026-11-03","quote":"3° de conform punt 2° vastgestelde tekortkomingen te rapporteren aan de be-drijfsleiding en voorstellen te doen om ze te verhelpen;"},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-3eeab602cd5577d0e43bb359","versionStart":"2026-11-03","quote":"5° te waken over het bijhouden van het afvalstoffenregister en het materialenregister en de naleving van de meldingsplicht, vermeld in artikel 6, 23 tot en met 25 en 30 van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-3eeab602cd5577d0e43bb359","versionStart":"2026-11-03","quote":"8° als een milieubeheersysteem vereist is, minstens een ondersteunende rol op te nemen om het milieubeheersysteem op te stellen en op te volgen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-3eeab602cd5577d0e43bb359","versionStart":"2026-11-03","quote":"Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voert de milieucoördinator ten minste eenmaal per trimester van een kalenderjaar zelf de controle, vermeld in het eerste lid, 2°, uit."},{"id":"e6","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-3eeab602cd5577d0e43bb359","versionStart":"2026-11-03","quote":"wordt de frequentie herleid tot ten minste één controle per kalenderjaar voor:"},{"id":"e7","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-3eeab602cd5577d0e43bb359","versionStart":"2026-11-03","quote":"5° brandstofverdeelinstallaties voor motorvoertuigen met uitsluitend vloeibare brandstoffen."},{"id":"e8","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-3eeab602cd5577d0e43bb359","versionStart":"2026-11-03","quote":"Als de hierna vermelde inrichtingen of activiteiten beschikken over een milieubeheersysteem en een onlinecontrolesysteem dat dezelfde garanties biedt als de voormelde trimestriële controles,"},{"id":"e9","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"},{"id":"e10","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-3eeab602cd5577d0e43bb359","versionStart":"2026-11-03","quote":"Art. 4.1.9.2.3. §1. De milieucoördinator heeft onder meer als taak:"},{"id":"e11","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-3eeab602cd5577d0e43bb359","versionStart":"2026-11-03","quote":"4° te waken over of in te staan voor de uitvoering van de voorgeschreven emissie- en immissiemetingen en de registratie van de resultaten ervan;"}],"actor":{"text":"Environmental coordinator of a classified installation.","evidenceIds":["e10"]},"action":{"text":"Supervises compliance with environmental law through regular checks of workplaces, treatment works and waste streams, reports shortcomings to management with proposals, supervises or sees to the prescribed emission and immission measurements and the recording of their results, supervises the waste register, the materials register and the reporting duties under the Materials Decree of 23 December 2011, and, where a management system is required, at least supports drafting and following it up.","evidenceIds":["e1","e2","e11","e3","e4"]},"conditions":[{"text":"Unless the environmental permit states otherwise, the coordinator personally carries out the compliance check at least once per calendar quarter.","evidenceIds":["e5"]}],"exceptions":[{"text":"For certain listed installations, among them fuel dispensing installations for motor vehicles with liquid fuels only, the frequency drops to at least one check per calendar year if they have a management system and an online monitoring system offering the same guarantees as the quarterly checks.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Applies from 3 November 2026.","evidenceIds":["e9"]}],"quantities":[{"text":"At least once per calendar quarter; reduced to once per calendar year in the listed cases.","evidenceIds":["e5","e6"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","Tasks 1°, 6° and 7° and the advice duty of § 2 were read but not restated.","Applies only where the company must appoint an environmental coordinator.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-723bd37b-8c35-461c-adfb-842edda7b253

- inputSha256: `6c2366f45b72a607fe0089e2a09b9b939c3f5135464f0f0eec0ecd12de25bf5b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-5b6f1c0eb054fd2258a9fee5 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-6e34a2d9e53a566f1b3c41a2 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-da6768b5379595ffade901dc (context), flemish-vlarem-ii-1995/p-74f921c8b9790b0ffe307425 (context), flemish-vlarem-ii-1995/p-46bc517d024009b6d26da1ee (cited), flemish-vlarem-ii-1995/p-040477e7ef66aae526d87f58 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-723bd37b-8c35-461c-adfb-842edda7b253","kind":"amendment","title":"VLAREM II art. 4.1.12.2 § 3, third subparagraph (replaced by art. 16 of the decree of 1 October 2026, from 3 November 2026): if an incident (voorval) can adversely affect wastewater infrastructure, in the case of indirect discharge, or a drinking-water source, cross-border or not, the operator also immediately warns the manager of that installation, stating the measures taken to avert or remedy the harmful effects of the pollution on human health and the environment; under § 3 first subparagraph the operator already warns third parties who may be affected by the emission","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-6e34a2d9e53a566f1b3c41a2","versionStart":"2026-11-03","quote":"In artikel 4.1.12.2, §3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 7 juni 2013, wordt het derde lid vervangen door wat volgt:"},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-6e34a2d9e53a566f1b3c41a2","versionStart":"2026-11-03","quote":"“Als door het voorval de werking van infrastructuur voor afvalwater, in geval van indirecte lozing, of een al dan niet grensoverschrijdende drinkwaterbron, nadelig kan worden beïnvloed, waarschuwt de exploitant bovendien onmiddellijk de beheerder van de installatie in kwestie met opgave van de maatregelen die zijn getroffen om de schadelijke gevolgen van de verontreiniging voor de menselijke gezondheid en het milieu af te wenden of te herstellen.”."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-46bc517d024009b6d26da1ee","versionStart":"2026-11-03","quote":"§ 3. In geval van een voorval, waarschuwt de exploitant onverwijld derden die gevolgen kunnen ondervinden van de emissie, met opgave van de maatregelen die ze kunnen treffen om het gevaar af te wenden of te beperken."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-46bc517d024009b6d26da1ee","versionStart":"2026-11-03","quote":"Het eerste lid is niet van toepassing als de voorschriften, vastgesteld door de federale overheid in het kader van de civiele bescherming, van toepassing zijn."},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"}],"actor":{"text":"Operator of a classified installation at which an incident (voorval) occurs.","evidenceIds":["e2","e3"]},"action":{"text":"Warns third parties who may be affected by the emission without delay, stating the measures they can take; and, if the incident can adversely affect wastewater infrastructure (in the case of indirect discharge) or a drinking-water source, also immediately warns the manager of that installation, stating the measures taken to avert or remedy the harmful effects on human health and the environment.","evidenceIds":["e2","e3"]},"exceptions":[{"text":"The duty to warn third parties (first subparagraph) does not apply where federal civil-protection rules apply.","evidenceIds":["e4"]}],"timing":[{"text":"The replaced third subparagraph applies from 3 November 2026; the warning is immediate.","evidenceIds":["e1","e2","e5"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","What counts as an incident and which installations section 4.1.12 covers (art. 4.1.12.1) were not read; the consolidated text was used only for § 3, first and second subparagraphs (unchanged by the decree). Under § 2 (consolidated text) the incident is also reported to the environmental enforcement division, immediately for IED installations and otherwise as soon as possible; not restated as a separate claim.","The earlier wording of the third subparagraph is not in this source. The explanatory report (not law) presents art. 16 as transposing art. 7, second paragraph, of the revised Industrial Emissions Directive and names Aquafin and drinking-water producers as the managers to be warned; that identification is not in the operative text.","Relevant to a construction company only for installations it operates itself (for example a classified dewatering, storage or treatment installation on its yard).","The decree-level duty is DABM art. 3.7.1 (version from 23 February 2017, archived as `flemish-dabm-decree-1995`): for accidental emissions that can cause pollution the operator notifies the competent supervisor without delay, warns third parties who may suffer damage and immediately warns the manager of a wastewater treatment plant that may be damaged; see lk-105bb45a-d794-40d5-a5e7-11ee37edaa3d. DABM art. 3.7.1 names wastewater treatment plants only, not drinking-water sources.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-77a37ed6-82da-44a7-aaaa-048b9f12c3cf

- inputSha256: `f0673e49e682616ba23054349b635713db169e99bfed80d1e4d6c855058a3839`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-b097d91e7d07110e22655d8b (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-50471ecf0c8c20ddbb7acf1a (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-a10daebf51c6540853aaf132 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-4a7c69718220251226d76e69 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7665d4d56fcf12d0e982ece4 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-77a37ed6-82da-44a7-aaaa-048b9f12c3cf","kind":"obligation","title":"VLAREM II art. 4.1.9.2.4 (replaced by art. 15 of the decree of 1 October 2026, from 3 November 2026): the operator appoints, replaces or removes an employed environmental coordinator, or appoints a temporary substitute, only after the prior agreement of the committee for prevention and protection at work or, without one, the trade-union delegation; the appointment file with the dated agreement between operator and coordinator is kept at the operating site for the supervisor, who may require another person to be appointed","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-50471ecf0c8c20ddbb7acf1a","versionStart":"2026-11-03","quote":"Art. 4.1.9.2.4. §1. De aanstelling en de vervanging van een milieucoördinator die werknemer is van de exploitant, de verwijdering uit de functie en de aanstelling van een tijdelijke plaatsvervanger worden door de exploitant, met behoud van de toepassing van paragraaf 2, uitgevoerd na het voorafgaand akkoord van het comité voor preventie en bescherming op het werk of, bij afwezigheid ervan, van de vakbondsafvaardiging."},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-a10daebf51c6540853aaf132","versionStart":"2026-11-03","quote":"§2. De exploitant houdt het aanstellingsdossier op de exploitatiezetel ter beschikking van de toezichthouder."},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-a10daebf51c6540853aaf132","versionStart":"2026-11-03","quote":"Als de milieucoördinator niet voldoet aan de voorwaarden, vermeld in artikel 4.1.9.2.2, of als de milieucoördinator de taken, vermeld in dit besluit, niet naar behoren uitvoert, kan de toezichthouder eisen dat de exploitant binnen een termijn die de toezichthouder bepaalt, een andere persoon aanstelt."},{"id":"e4","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-4a7c69718220251226d76e69","versionStart":"2026-11-03","quote":"§3. Het aanstellingsdossier bevat de gedagtekende overeenkomst tussen de exploitant en de milieucoördinator over de uitoefening door die laatste van de functie van milieucoördinator, en alle documenten waaruit blijkt dat de milieucoördinator aangesteld is conform deze afdeling."},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"}],"actor":{"text":"Operator of a classified installation that must appoint an environmental coordinator who is its employee.","evidenceIds":["e1"]},"action":{"text":"Appoints, replaces or removes the employed coordinator, or appoints a temporary substitute, only after the prior agreement of the committee for prevention and protection at work (comité voor preventie en bescherming op het werk) or, where there is none, the trade-union delegation; keeps the appointment file, with the dated agreement between operator and coordinator and the documents showing a compliant appointment, at the operating site for the supervisor.","evidenceIds":["e1","e2","e4"]},"exceptions":[{"text":"The supervisor may require the operator to appoint another person within a set period if the coordinator does not meet the art. 4.1.9.2.2 conditions or does not perform the tasks properly.","evidenceIds":["e3"]}],"timing":[{"text":"Applies from 3 November 2026.","evidenceIds":["e5"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","The prior-agreement rule concerns coordinators who are employees; for external coordinators the paragraph sets no such agreement.","The explanatory report (not law) states that the former possible role of the authority in an internal disagreement about the appointment was dropped.","Applies only where the company must appoint an environmental coordinator.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-7bc1e8a8-5256-4214-ab51-4db923ee6231

- inputSha256: `5491eff855c11c1a9beaf30c611eb7ab419b50291ce733f6a0431a6a172c8082`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7665d4d56fcf12d0e982ece4 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-fdf796a1b93a529abe4101f0 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-8660cb902ce1dedaa8e89eaa (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-715f6ec62930308a40fbe6e4 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-32a36c8c864e229a3cbf978c (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7bc1e8a8-5256-4214-ab51-4db923ee6231","kind":"obligation","title":"VLAREM II arts. 4.1.9.3.2 and 4.1.9.3.3 (inserted by art. 15 of the decree of 1 October 2026, from 3 November 2026): an environmental management system required by an M1 or M2 code contains at least environmental policy objectives with measures on waste, raw materials and circular economy, water, energy, soil, external safety and climate, the follow-up of the environmental coordinator's advice, objectives and performance indicators, energy audit results where applicable and the measures taken; the operator assesses it every year, for M2 installations first in 2029 at the latest","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-fdf796a1b93a529abe4101f0","versionStart":"2026-11-03","quote":"Art. 4.1.9.3.2. §1. Het milieubeheersysteem bevat ten minste:"},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-fdf796a1b93a529abe4101f0","versionStart":"2026-11-03","quote":"a) de preventie en het beheer van afvalstoffen;\nb) het beheer van grondstoffen en circulaire economie;\nc) het optimaliseren van het waterbeheer, waaronder het waterhergebruik;\nd) het optimaliseren van het energiebeheer, waaronder het gebruik van hulpbronnen;\ne) het optimaliseren van het bodembeheer;\nf) het optimaliseren van de externe veiligheid;\ng) de vermindering van de impact op het klimaat;"},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-fdf796a1b93a529abe4101f0","versionStart":"2026-11-03","quote":"2° de mate van opvolging van de voorstellen en adviezen van de milieucoördinator, vermeld in artikel 4.1.9.2.3;"},{"id":"e4","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-fdf796a1b93a529abe4101f0","versionStart":"2026-11-03","quote":"5° de maatregelen die zijn genomen om de milieudoelstellingen te verwezenlijken en risico’s voor de menselijke gezondheid of het milieu te voorkomen, met inbegrip van corrigerende en preventieve maatregelen waar nodig."},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-fdf796a1b93a529abe4101f0","versionStart":"2026-11-03","quote":"Als blijkt dat bepaalde aspecten uit het eerste lid niet van toepassing zijn, wordt daarvoor in een motivatie voorzien."},{"id":"e6","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-fdf796a1b93a529abe4101f0","versionStart":"2026-11-03","quote":"Als bepaalde aspecten uit het eerste lid al overeenkomstig andere relevante regelgeving zijn ontwikkeld en aan dit artikel voldoen, volstaat een verwijzing in het milieubeheersysteem naar de desbetreffende documenten."},{"id":"e7","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-8660cb902ce1dedaa8e89eaa","versionStart":"2026-11-03","quote":"§2. De mate van gedetailleerdheid en formalisering van het milieubeheersysteem is gerelateerd aan de aard, de omvang en de complexiteit van de ingedeelde inrichting of activiteit en alle mogelijke milieueffecten ervan."},{"id":"e8","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-715f6ec62930308a40fbe6e4","versionStart":"2026-11-03","quote":"Art. 4.1.9.3.3. De exploitant voert jaarlijks een deskundige, onafhankelijke en objectieve beoordeling uit van het milieubeheersysteem. Deze beoordeling gebeurt aan de hand van het jaarlijkse verslag van de milieucoördinator, vermeld in artikel 4.1.9.2.3, §3."},{"id":"e9","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-715f6ec62930308a40fbe6e4","versionStart":"2026-11-03","quote":"vindt de beoordeling, vermeld in het eerste lid, voor het eerst uiterlijk plaats in 2029."},{"id":"e10","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-715f6ec62930308a40fbe6e4","versionStart":"2026-11-03","quote":"vindt de beoordeling, vermeld in het eerst lid, voor het eerst uiterlijk plaats in 2028."},{"id":"e11","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"},{"id":"e12","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-fdf796a1b93a529abe4101f0","versionStart":"2026-11-03","quote":"1° milieubeleidsdoelstellingen voor de continue verbetering van de milieuprestaties en de veiligheid van de ingedeelde inrichting of activiteit, die maatregelen omvatten voor:"},{"id":"e13","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-fdf796a1b93a529abe4101f0","versionStart":"2026-11-03","quote":"3° de doelstellingen en milieuprestatie-indicatoren met betrekking tot belangrijke milieuaspecten, waarbij, als dat van toepassing is, rekening wordt gehouden met benchmarks van de relevante BBT-conclusies;"},{"id":"e14","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-fdf796a1b93a529abe4101f0","versionStart":"2026-11-03","quote":"de resultaten van die audit of van de toepassing van het energiezorgsysteem en van de maatregelen om de aanbevelingen van die audit of dat energiezorgsysteem uit te voeren;"}],"actor":{"text":"Operator of a classified installation that must have an environmental management system because one of its activities carries code M1 or M2 in column 6 of the classification list.","evidenceIds":["e1","e8"]},"action":{"text":"Keeps an environmental management system containing at least: environmental policy objectives for continuous improvement with measures on waste prevention and management, raw materials and circular economy, water management and reuse, energy management, soil management, external safety and climate impact; the degree of follow-up of the environmental coordinator's proposals and advice; objectives and environmental performance indicators for important environmental aspects, taking account of the benchmarks of the relevant BAT conclusions where applicable; for installations that must carry out an energy audit or apply an energy management system under the Energiebesluit, the results of that audit or system and of the measures to carry out its recommendations; and the measures taken, including corrective and preventive measures. The operator assesses the system every year, expertly, independently and objectively, on the basis of the environmental coordinator's annual report.","evidenceIds":["e1","e2","e3","e4","e8","e12","e13","e14"]},"conditions":[{"text":"The level of detail and formality depends on the nature, size and complexity of the installation and its possible environmental effects.","evidenceIds":["e7"]}],"exceptions":[{"text":"Elements that do not apply need a written justification; elements already developed under other rules may be covered by a reference to those documents.","evidenceIds":["e5","e6"]}],"timing":[{"text":"First annual assessment at the latest in 2029 for an installation with an M2 code and in 2028 for one with an M1 code.","evidenceIds":["e9","e10"]},{"text":"The articles apply from 3 November 2026.","evidenceIds":["e11"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","Arts. 6.5.1, 6.5.9 and 6.5.16 of the Energiebesluit of 19 November 2010, which decide whether point 4° of art. 4.1.9.3.2 § 1 applies, were not read.","The deadline by which the system must exist (1 July 2027 for M1, 1 July 2028 for M2) is in art. 4.1.9.3.1 and is covered by the classification propositions from this decree.","Whether an existing ISO 14001 or EMAS system satisfies these requirements is not stated in the operative text; the explanatory report discusses it but is not law.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-e8766b27-bd12-4e53-a648-304a842fd507

- inputSha256: `d889bcaa501054f2b86f829a427f48e3be4bf6eecb3ad9802271fec43bcf030e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-1fb83e5f8c3ae7c7880143c4 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-38063aaba5350e2b993fd58b (cited), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-c7d80904f337a9ba9dcbcfe0 (cited), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-1ebe0114477b848cebec94ed (context), flemish-vlarem-ii-1995/p-520caf2b9b3d1fac073b4ddb (context), flemish-vlarem-ii-1995/p-5c55f993247e4c3872de6dee (cited), flemish-vlarem-ii-1995/p-ba0b0de9b2f5ff9755e3678c (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-1f71388a7e8ccff909ad58b2 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-435db22208bd8b80c6a8ab43 (cited), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-c3ae21bb0912d63254a90f05 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e8766b27-bd12-4e53-a648-304a842fd507","kind":"definition","title":"VLAREM II art. 1.1.2, general air-pollution definitions as replaced by the decree of 12 September 2025 (art. 2, 3°): a 'sfeerverwarmer' (outdoor heater) is a free-standing or built-in installation burning solid fuel and intended to heat outdoors; the term marks the exception to the open-air burning ban of VLAREM II art. 6.11.1 for burning dry untreated wood or solid fossil fuel in such a heater","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12","passageId":"p-38063aaba5350e2b993fd58b","quote":"3° in de titel “DEFINITIES LUCHTVERONTREINIGING (hoofdstuk 2.10, deel 3, 4, 5 en 6)” wordt de zinsnede “(hoofdstuk 2.10, deel 3, 4, 5 en 6)” vervangen door de zinsnede “(deel 2, 3, 4, 5 en 6)” en in de definities “DEFINITIES LUCHTVERONTREINIGING” worden de definities “ALGEMEEN” vervangen door wat volgt:"},{"id":"e2","sourceId":"flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12","passageId":"p-c7d80904f337a9ba9dcbcfe0","quote":"17° sfeerverwarmer: vrijstaande of ingebouwde installatie waarvan de brandstof vast is en die bedoeld is om buitenshuis te verwarmen;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5c55f993247e4c3872de6dee","versionStart":"2016-09-05","quote":"is de verbranding in open lucht van welke stoffen ook verboden, behalve als het gaat om :"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5c55f993247e4c3872de6dee","versionStart":"2016-09-05","quote":"6° het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer;"},{"id":"e5","sourceId":"flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12","passageId":"p-435db22208bd8b80c6a8ab43","versionStart":"2025-12-05","quote":"Artikel 2, 4° tot en met 14°, artikel 4 tot en met 19, 22 tot en met 27 en 55 treden in werking op 12 december 2026."}],"actor":{"text":"Anyone who burns fuel in the open air in the Flemish Region, for example in a heater on a construction site or yard (art. 6.11.1 is addressed to no specific person).","evidenceIds":["e3"]},"action":{"text":"Treat as a 'sfeerverwarmer' only a free-standing or built-in installation whose fuel is solid and which is intended to heat outdoors; only burning dry untreated wood or solid fossil fuel in such a heater falls under exception 6° to the general ban on open-air burning.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The definition is one of the general air-pollution definitions of VLAREM II art. 1.1.2, whose heading now covers parts 2, 3, 4, 5 and 6.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Article 100 defers only points 4° to 14° of article 2 to 12 December 2026; point 3°, which re-enacts this definition, is not deferred. The archive records no start date for article 2 itself.","evidenceIds":["e5"]}],"limitations":["The decree replaced the whole block of general air-pollution definitions; the earlier wording of the 'sfeerverwarmer' definition was not available in the archive, so whether its content changed was not established (the explanatory report describes the replacement as a reordering into alphabetical, numbered definitions with some named changes that do not include this term). The likely start date is 5 December 2025, as for the decree's other undeferred articles, but this is an inference, not a recorded date.","Art. 6.11.1 is cited from the archived VLAREM II consolidation (SHA-256 1acee144…, heading '(vanaf 2016-09-05)'); its current force, other exceptions (municipal permission cases, campfires) and any municipal police rules on fires or heaters were not verified. Liquid- or gas-fuelled site heaters are outside this definition and outside exception 6°; whether their use counts as open-air burning at all is not decided here.","Consolidated text (checked 10 December 2026): the saved Codex copy of VLAREM II art. 1.1.2 carries the same definition, word for word, as point 17° of the general air-pollution definitions in the version from 3 November to 10 December 2026 (source flemish-vlarem-ii-1995) and in the saved versions of 11 December 2026 and from 12 December 2026 (sources flemish-vlarem-ii-art-1-1-2-2026-12-11 and flemish-vlarem-ii-art-1-1-2-2026-12-12); they are not quoted as evidence here.","Burning waste, treated wood or building materials in a heater is not covered by exception 6° on this reading; other waste-burning prohibitions (VLAREMA, materials decree) were not checked.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company's activity is classified, which rubric or class applies, or that it complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-11e6d3ad90ad7e477984f0f7 (cited by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c)

```text
ART 40. (vanaf 2026-11-03)
In bijlage 1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2024, worden in de inleidende tekst in “Verklaring van de symbolen die gebruikt worden in kolom 4 tot en met 8” de volgende wijzigingen aangebracht:
1° in de hoofding wordt de zinsnede “in kolom 4 tot en met 8” vervangen door de zinsnede “in kolom 4 tot en met 7”;
2° de zinsnede “Kolom 6 “audit”” wordt vervangen door de zinsnede “Kolom 6 “milieubeheersystemen””;
3° de zinsnede “E = inrichting of activiteit waarvoor overeenkomstig dit besluit door de vergunningverlenende overheid een eenmalige milieuaudit kan worden opgelegd” wordt vervangen door de zinsnede “M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor”;
4° de zinsnede “P = inrichting of activiteit waarvoor overeenkomstig dit besluit door de vergunningverlenende overheid een periodieke milieuaudit kan worden opgelegd” wordt vervangen door de zinsnede “M2 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen”;
5° de zinsnedes “Kolom 7 “jaarverslag” en “R = inrichting of activiteit waarvoor de exploitant op grond van de verordening nr. 166/2006 van het Europees Parlement en de Raad van 18 januari 2006 jaarlijks moet rapporteren op basis van metingen, berekeningen of ramingen voor de stoffen, vermeld in de verordening, overeenkomstig de drempelwaarden, vermeld in de verordening” worden opgeheven;
6° de zinsnede “Kolom 8 “VLAREBO”” wordt vervangen door de zinsnede “Kolom 7 “VLAREBO””.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-817670bd7e2c3b9626974007 (cited by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c)

```text
ART 41. (vanaf 2026-11-03)
In bijlage 1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 11 september 2026, worden in de indelingslijst de volgende wijzigingen aangebracht:
1° in kolom 6 wordt het woord “audit” vervangen door de letters “MBS”;
2° kolom 7 wordt opgeheven;
3° in rubriek 1.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
4° in rubriek 1.3 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
5° rubriek 1.4 wordt opgeheven;
6° in rubriek 1.5 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
7° in rubriek 2.1.1, a), 2°, en b), wordt aan kolom 6 de code “M2” toegevoegd;
8° in rubriek 2.1.2, d) 2°, e) en f), wordt aan kolom 6 de code “M2” toegevoegd;
9° in rubriek 2.2.1, c), 2°, en d), 2°, wordt aan kolom 6 de code “M2” toegevoegd;
10° in rubriek 2.2.1, e), 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
11° in rubriek 2.2.2, a), 2°, b), 2°, c), 4°, d), 3°, e), f), 2°, en g), 2°, wordt aan kolom 6 de code “M2” toegevoegd;
12° in rubriek 2.2.3, a), 3°, b), 3°, c), 3°, e), 2°, en f), 2°, wordt de letter “E” vervangen door de code “M2”;
13° in rubriek 2.2.3, e), 1° en f), 1°, wordt in kolom 6 de letter “E” opgeheven;
14° in rubriek 2.2.3, g) en 2.2.4, 2°, b) en c), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
15° in rubriek 2.2.5, a), 3°, en e), 3°, wordt aan kolom 6 de code “M2” toegevoegd;
16° in rubriek 2.2.5, b), 2°, c), 2°, d), 2° en f), 2°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
17° in rubriek 2.2.6, c) en d), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
18° in rubriek 2.2.9 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-dddbcca248128e1c23532fbe (context by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c)

```text
19° in rubriek 2.3.1, a) wordt aan kolom 6 de code “M2” toegevoegd;
20° in rubriek 2.3.1, b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
21° in rubriek 2.3.2, a), 2°, en e), 2°, wordt aan kolom 6 de code “M2” toegevoegd;
22° in rubriek 2.3.2, b), c), d) en g), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
23° in rubriek 2.3.3, a), 2° en c), wordt aan kolom 6 de code “M2” toegevoegd;
24° in rubriek 2.3.4.1, a), 1°, 2°, a), 2°, 2° en b), wordt aan kolom 6 de code “M2” toegevoegd;
25° in rubriek 2.3.4.1, c), e), f), g), h), j), k), l) en m), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
26° in rubriek 2.3.4.1, i), wordt in kolom 6 de letter “P” opgeheven;
27° in rubriek 2.3.4.2, a), 1°, 2°, a), 2°, 2° en b), wordt aan kolom 6 de code “M2” toegevoegd;
28° in rubriek 2.3.4.2, c), d), e) en g), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
29° in rubriek 2.3.4.2, f), wordt in kolom 6 de letter “P” opgeheven;
30° in rubriek 2.3.4.3 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
31° in rubriek 2.3.4.4 wordt aan kolom 6 de code “M1” toegevoegd;
32° in rubriek 2.3.5 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
33° in rubriek 2.3.6, a), 1° en 2°, wordt aan kolom 6 de code “M2” toegevoegd;
34° in rubriek 2.3.6, b), 1° tot en met 6°, c), 1° tot en met 4°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
35° in rubriek 2.3.7, a), wordt aan kolom 6 de code “M2” toegevoegd;
36° rubriek 2.3.9 wordt opgeheven;
37° in rubriek 2.3.11, a) en b), wordt aan kolom 6 de code “M2” toegevoegd;
38° in rubriek 2.3.13 wordt aan kolom 6 de code “M2” toegevoegd;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-975b3200927ca5b8a27bb143 (context by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c)

```text
Artikel 5.59.1.2, §3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 20 april 2001 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, wordt vervangen door wat volgt:
“§3. Als een installatie een belangrijke wijziging ondergaat, of als een installatie na een belangrijke wijziging voor het eerst onder de bepalingen van dit hoofdstuk valt, of als voor een wijziging een nieuwe vergunning moet worden verleend overeenkomstig de bepalingen van het decreet van 25 april 2014, gelden voor het deel van de installatie dat de belangrijke wijziging on-dergaat, de voorwaarden voor nieuwe installaties.”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-4a7c69718220251226d76e69 (cited by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c, lk-77a37ed6-82da-44a7-aaaa-048b9f12c3cf)

```text
§3. Het aanstellingsdossier bevat de gedagtekende overeenkomst tussen de exploitant en de milieucoördinator over de uitoefening door die laatste van de functie van milieucoördinator, en alle documenten waaruit blijkt dat de milieucoördinator aangesteld is conform deze afdeling.
Onderafdeling 4.1.9.3. Milieubeheersystemen
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-7665d4d56fcf12d0e982ece4 (cited by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c, lk-77a37ed6-82da-44a7-aaaa-048b9f12c3cf, lk-7bc1e8a8-5256-4214-ab51-4db923ee6231)

```text
Art. 4.1.9.3.1. Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, beschikt uiterlijk op 1 juli 2027 over een milieubeheersysteem.
Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M2 is aangeduid, beschikt uiterlijk op 1 juli 2028 over een milieubeheersysteem.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-fdf796a1b93a529abe4101f0 (cited by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c, lk-7bc1e8a8-5256-4214-ab51-4db923ee6231)

```text
Art. 4.1.9.3.2. §1. Het milieubeheersysteem bevat ten minste:
1° milieubeleidsdoelstellingen voor de continue verbetering van de milieuprestaties en de veiligheid van de ingedeelde inrichting of activiteit, die maatregelen omvatten voor:
a) de preventie en het beheer van afvalstoffen;
b) het beheer van grondstoffen en circulaire economie;
c) het optimaliseren van het waterbeheer, waaronder het waterhergebruik;
d) het optimaliseren van het energiebeheer, waaronder het gebruik van hulpbronnen;
e) het optimaliseren van het bodembeheer;
f) het optimaliseren van de externe veiligheid;
g) de vermindering van de impact op het klimaat;
2° de mate van opvolging van de voorstellen en adviezen van de milieucoördinator, vermeld in artikel 4.1.9.2.3;
3° de doelstellingen en milieuprestatie-indicatoren met betrekking tot belangrijke milieuaspecten, waarbij, als dat van toepassing is, rekening wordt gehouden met benchmarks van de relevante BBT-conclusies;
4° voor installaties waarvoor de verplichting geldt om een energieaudit uit te voeren of een energiezorgsysteem toe te passen op grond van artikel 6.5.1, 6.5.9 of 6.5.16 van het Energiebesluit van 19 november 2010, de resultaten van die audit of van de toepassing van het energiezorgsysteem en van de maatregelen om de aanbevelingen van die audit of dat energiezorgsysteem uit te voeren;
5° de maatregelen die zijn genomen om de milieudoelstellingen te verwezenlijken en risico’s voor de menselijke gezondheid of het milieu te voorkomen, met inbegrip van corrigerende en preventieve maatregelen waar nodig.
Als blijkt dat bepaalde aspecten uit het eerste lid niet van toepassing zijn, wordt daarvoor in een motivatie voorzien.
Als bepaalde aspecten uit het eerste lid al overeenkomstig andere relevante regelgeving zijn ontwikkeld en aan dit artikel voldoen, volstaat een verwijzing in het milieubeheersysteem naar de desbetreffende documenten.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-237647af439dc8d14a0e1e3d (context by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c, lk-21e9ab0d-0431-4b23-8a70-2689a68b2ed6, lk-39983f96-8783-4dc6-9046-4b42a17ab293, lk-3a982ea7-113f-4006-8d6f-d93051bd2e7a, lk-54e86423-4b08-4c9b-a9a5-90af63d196be, lk-5ac71299-6e0b-4c6e-930e-5a045d314341, lk-723bd37b-8c35-461c-adfb-842edda7b253, lk-77a37ed6-82da-44a7-aaaa-048b9f12c3cf, lk-7bc1e8a8-5256-4214-ab51-4db923ee6231)

```text
Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-2ff4013acf9f2da7caaf1394 (cited by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c, lk-21e9ab0d-0431-4b23-8a70-2689a68b2ed6, lk-39983f96-8783-4dc6-9046-4b42a17ab293, lk-3a982ea7-113f-4006-8d6f-d93051bd2e7a, lk-54e86423-4b08-4c9b-a9a5-90af63d196be, lk-5ac71299-6e0b-4c6e-930e-5a045d314341, lk-723bd37b-8c35-461c-adfb-842edda7b253, lk-77a37ed6-82da-44a7-aaaa-048b9f12c3cf, lk-7bc1e8a8-5256-4214-ab51-4db923ee6231)

```text
ART 76. (vanaf 2026-11-03)
De volgende regelgevende teksten treden in werking op 3 november 2026:
1° het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie;
2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-7e3265b63f4315364c58ce53 (context by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c, lk-21e9ab0d-0431-4b23-8a70-2689a68b2ed6, lk-39983f96-8783-4dc6-9046-4b42a17ab293, lk-3a982ea7-113f-4006-8d6f-d93051bd2e7a, lk-54e86423-4b08-4c9b-a9a5-90af63d196be, lk-5ac71299-6e0b-4c6e-930e-5a045d314341, lk-723bd37b-8c35-461c-adfb-842edda7b253, lk-77a37ed6-82da-44a7-aaaa-048b9f12c3cf, lk-7bc1e8a8-5256-4214-ab51-4db923ee6231)

```text
ART 77. (vanaf 2026-11-03)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-1995 p-313e72fbca6825a3a6c88a65 (context by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c, lk-3a982ea7-113f-4006-8d6f-d93051bd2e7a; excerpt; retrieve the complete passage with source.passages)

```text
2. | Afvalstoffen inrichtingen of activiteiten voor de verwerking van afvalstoffen overeenkomstig het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (Materialendecreet) en de uitvoeringsbesluiten ervan opmerkingen: De hieronder vermelde drempelwaarden hebben in het algemeen betrekking op de productiecapaciteit, op het vermogen, of op de opslagcapaciteit. Als de exploitant in dezelfde milieutechnische eenheid verscheidene activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de activiteiten bij elkaar opgeteld. Opslagcapaciteit: waar opslagcapaciteit wordt gebruikt, wordt de som bedoeld van alle capaciteiten voor opslag van de verschillende soorten afvalstoffen (bijvoorbeeld de gerecupereerde afvalstoffen, de restfracties). Gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen als gevaarlijke afvalstoffen zijn gedefinieerd. Niet-gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen niet als gevaarlijke afvalstoffen zijn gedefinieerd. Voor de begrippen verwijdering en nuttige toepassing gelden de definities van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. uitzonderingen: De volgende inrichtingen of activiteiten maken onder de vermelde voorwaarden deel uit van de inzameling- en transportketen van afvalstoffen. Ze zijn, tenzij anders bepaald in deze bijlage, geen inrichtingen of activiteiten voor de verwerking van afvalstoffen of handelingen die aan de verwerking van afvalstoffen voorafgaan: 1. het demonteren, klieven, knippen, persen of zagen van afvalstoffen op de plaats van de productie, voorafgaand aan elke inzameling, als de mechanische behandelingen gebeuren in functie van een georganiseerde regelmatige afvoer van afvalstoffen; 2. de voorlopige opslag en het sorteren van afvalstoffen op hun plaats van productie, als de opslag en het sorteren gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Als de producent van de afvalstoffen zijn normale bedrijfsactiviteit op externe locaties uitoefent, wordt voor toepassing van deze bepaling de exploitatiezetel of bedrijfszetel van de producent beschouwd als de plaats waar de afvalstoffen zijn geproduceerd; 3. de voorlopige opslag en het sorteren, op een exploitatiezetel, van bedrijfsafvalstoffen die afkomstig zijn van verschillende exploitatiezetels van dezelfde natuurlijke persoon of rechtspersoon, als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Deze uitzondering geldt evenwel niet voor afvalstoffen die beheerd of geproduceerd worden door verwerkers van afvalstoffen of door inzamelaars, afvalstoffenhandelaars of -makelaars. Deze uitzondering geldt ook niet voor dierlijke bijproducten die beheerd of geproduceerd worden door verwerkers van dierlijke bijproducten, maar is wel van toepassing voor dierlijke bijproducten die beheerd of geproduceerd worden door inzamelaars, handelaars of makelaars van dierlijke bijproducten; 4. de voorlopige opslag en het sorteren van afvalstoffen in het kader van de aanvaardingsplicht, de terugnameplicht of de vrijwillige terugname van lege verpakkingen of afgedankte goederen, bij de eindverkoper, tussenhandelaar, producent of invoerder van de goederen als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen; dit geldt eveneens voor wie in opdracht van de eindverkoper, tussenhandelaar, producent of invoerder instaat voor de levering van de goederen; 5. de op- en overslag van afval in gesloten containers, inclusief tankcontainers en cubitainers, in functie van multimodaal vervoer; 6. de opslag van afgedankte draagbare batterijen, zoals gedefinieerd in het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA), op een inzamelpunt waar alleen eindgebruikers ze kunnen inleveren als dat gekoppeld is aan educatieve acties inzake preventies; 7. hergebruikcentra voor EEA waar uitsluitend afgedankte EEA die een visuele voorselectie op herbruikbaarheid hebben ondergaan, worden opgeslagen, gesorteerd, getest en, als dat nodig is, worden gereinigd of hersteld; 8. de opslag van heel kleine huishoudelijke afgedankte elektrische en elektronische apparaten als vermeld in artikel 1.2.1, § 3/1, 7°, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, met uitzondering van lampen en rookmelders als er cumulatief aan de volgende voorwaarden wordt voldaan: 1° de opslag vindt plaats in een geschikt recipiënt op een plaats waar maximaal tweemaal per jaar gedurende maximaal zeven aansluitende kalenderdagen heel kleine huishoudelijke afgedankte elektrische en elektronische apparaten worden opgeslagen; 2° uiterlijk drie werkdagen na de afsluiting van de periode, vermeld in punt 1°, wordt alles opgehaald door een geregistreerde inzamelaar, afvalstoffenhandelaar of -makelaar, die daarover een overeenkomst heeft gesloten met een beheersorgaan ter uitvoering van een milieubeleidsovereenkomst of met een producent die beschikt over een goedgekeurd individueel afvalpreventie- en afvalbeheerplan; 3° de inzamelactie is goedgekeurd door de OVAM of georganiseerd door het beheersorgaan ter uitvoering van een milieubeleidsovereenkomst of van een producent die beschikt over een goedgekeurd individueel afvalpreventie- en afvalbeheerplan als vermeld in artikel 5.2.5.5 van het besluit van de Vlaamse 
[... 3988 more characters]
```

### flemish-vlarem-ii-1995 p-be700103fc8829b8136b1ea3 (cited by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c, lk-3a982ea7-113f-4006-8d6f-d93051bd2e7a)

```text
2.2.1. | opslag en sortering van: Sorteren is de afvalstoffen manueel of met lichte gereedschappen soort bij soort voegen. Als het sorteren deel is van andere ingedeelde handelingen op afvalstoffen, valt 2.2.1 weg.
a) | inerte afvalstoffen | 2 | O,T | | | A
b) | selectief ingezamelde huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen, met inbegrip van gevaarlijk afval (recyclagepark) Het is een inrichting van een exploitant die belast is met de inzameling van huishoudelijke afvalstoffen. | 2 | O,T | | | A
c) | niet-gevaarlijke afvalstoffen, bestaande uit papier en karton, hout, textiel, kunststoffen, metaal, glas, rubber, bouw- en sloopafval, met een opslagcapaciteit van (het betreft inrichtingen waar twee of meer afvalstromen van elkaar worden gescheiden)
| | 1° | maximaal 100 ton | 2 | O,T | | | A
2° | meer dan 100 ton | 1 | O,T | B | M2 | B
d) | andere niet-gevaarlijke afvalstoffen, met een opslagcapaciteit van (het betreft inrichtingen die gericht zijn op het sorteren van één specifieke afvalstroom):
1° | maximaal 100 ton | 2 | O,T | | | A
2° | meer dan 100 ton | 1 | O,T | B | M2 | A
e) | gevaarlijke afvalstoffen, uitgezonderd de inrichtingen, vermeld in subrubriek 2.2.1, b), met een opslagcapaciteit van:
1° | maximaal 1 ton andere afvalstoffen dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 2 | O,T
2° | maximaal 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 2 | O,T
3° | meer dan 1 ton andere afvalstoffen dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 1 | O,T | A | M2 | B
4° | meer dan 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 1 | O,T | N | | B
2.2.2. | opslag en mechanische behandeling van: Mechanisch behandelen is het behandelen van de afvalstoffen met werktuigen, zonder de chemische eigenschappen van de afvalstoffen te veranderen. Het is onder meer het breken, demonteren, hakselen, klieven, knippen, kuisen, persen, pletten, scheiden, shredderen, snijbranden, stralen, wassen, zagen, zeven. Het persen van papier, karton, textiel, kunststoffen, rubber en metaal in een perscontainer op de plaats van inzameling (containerpark) van die afvalstoffen wordt in deze context niet beschouwd als een behandeling van afvalstoffen.
a) | inerte afvalstoffen, met een opslagcapaciteit van:
1° | maximaal 1000 m3 | 2 | O,T | | | A
2° | meer dan 1000 m3 | 1 | O,T | B | M2 | A
b) | niet-gevaarlijke afvalstoffen uit 2.2.1.c, met een opslagcapaciteit van:
1° | maximaal 100 ton | 2 | O,T | | | A
```

### flemish-vlarem-ii-1995 p-e2241d167f93a8b2a551daca (cited by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c, lk-3a982ea7-113f-4006-8d6f-d93051bd2e7a)

```text
2° | meer dan 100 ton | 1 | O,T | B | M2 | B
c) | niet-gevaarlijk schroot, met een opslagcapaciteit van:
1° | maximaal 10 ton | 3 | | | | O
2° | meer dan 10 ton tot en met 100 ton | 2 | O,T | | | A
3° | meer dan 100 ton tot en met 500 ton | 2 | O,T | B | | B
| 4° | meer dan 500 ton | 1 | O,T | B | M2 | B
d) | voertuigwrakken met een opslagcapaciteit van:
| uitzonderingen:
1° | ...
2° | In afwijking van de algemeen geldende uitzondering, vermeld in rubriekstitel 2, is het demonteren, klieven, knippen, persen of zagen van voertuigwrakken op de plaats van de productie ingedeeld in deze rubriek 2.2.2.d).
1° | a)maximaal 25 ton voertuigwrakken die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten "(afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten, zijn alleen afkomstig van erkende centra voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen); | 3 | | | | O
b) maximaal 5 ton voertuigwrakken of afgedankte voertuigen die wel nog vloeistoffen of andere gevaarlijke onderdelen kunnen bevatten. | 3 | | | | O
2° | a) meer dan 25 ton tot maximaal 100 ton voertuigwrakken die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten "(afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten, zijn alleen afkomstig van erkende centra voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen); | 2 | O,T | | | A
b) meer dan 5 ton tot maximaal 100 ton voertuigwrakken die wel nog vloeistoffen of andere gevaarlijke onderdelen kunnen bevatten. | 2 | O,T | | | A
3° | meer dan 100 ton voertuigwrakken die al dan niet vloeistoffen of andere gevaarlijke onderdelen bevatten (afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten zijn alleen afkomstig van erkende centra voor depollutie, demontage en vernietiging van afgedankte voertuigen. | 1 | O,T | B | M2 | B
e) | scheepssloperijen en andere sloperijen dan de sloperijen, vermeld in c) en d) | 1 | O,T | B | M2 | B
f) | andere niet-gevaarlijke afvalstoffen met een opslagcapaciteit van:
1° | maximaal 100 ton | 2 | O,T | | | A
2° | meer dan 100 ton | 1 | O,T | B | M2 | A
g) | andere gevaarlijke afvalstoffen, met een opslagcapaciteit van:
```

### flemish-vlarem-ii-1995 p-5e1c682c8990f7900eb87d01 (cited by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c)

```text
1° | maximaal 1 ton | 2 | O,T
2° | meer dan 1 ton | 1 | O,T | A | M2 | B
| h) | afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50% van de stoffen na behandeling nuttig wordt aangewend op de plaats van het ontstaan ervan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf | 3
2.2.3. | opslag en biologische behandeling van: plantaardig materiaal dat vrijkomt bij een particulier of op een boerderij en dat wordt gecomposteerd bij respectievelijk die particulier of op die boerderij, is geen afvalstof als de geproduceerde compost uitsluitend bestemd is voor gebruik op de eigen percelen
a) | compostering van uitsluitend groenafval met:
1° | opslag- of composteerruimte van maximaal 25 m³ | 3
2° | opslag- of composteerruimte van meer dan 25 m³ tot en met 2000 m³ | 2 | O,T | N
3° | opslag- of composteerruimte van meer dan 2000 m³ | 1 | G,M,O,T | B | M2
b) | compostering van groente-, fruit- en tuinafval (gft-afval) met:
1° | opslag- of composteerruimte, inclusief wijkcompostering, compostpaviljoen en dergelijke, van maximaal 25 m³ | 3
2° | opslag- of composteerruimte van meer dan 25 m³ tot en met 2000 m³ | 2 | M,O,T | N
3° | opslag- of composteerruimte van meer dan 2000 m³ | 1 | G,M,O,T | B | M2
c) | compostering van organisch-biologische bedrijfsafvalstoffen:
1° | opslag- of composteerruimte van maximaal 25 m³ met uitsluitend bedrijfseigen uitgangsmateriaal | 3
2° | andere opslag- of composteerruimte dan de opslag- en composteerruimte, vermeld in 1°, van maximaal 2000 m³ | 2 | M,O,T | N
| 3° | opslag- of composteerruimte van meer dan 2000 m³ | 1 | G,M,O,T | B | M2
d) | opslag en voorbehandeling van maaisel in afwachting van een nuttige toepassing met een opslagcapaciteit:
1° | tot en met 1000 m³ | 3
2° | meer dan 1000 m³ | 2 | O,T
e) | vergistingsinstallatie van niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
```

### flemish-vlarem-ii-1995 p-f1f5dd980b50554b8345e7b6 (context by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c)

```text
| 1° | maximaal 25 m3 | 2 | G,M,O,T, | B
| 2° | meer dan 25 m3 | 1 | G,M,O,T | B | M2
f) | andere biologische behandelingsinstallaties van niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
| 1° | maximaal 25 m3 | 2 | G,M,O,T | B
| 2° | meer dan 25 m3 | 1 | G,M,O,T | B | M2
g) | biologische behandeling van gevaarlijke afvalstoffen | 1 | G,M,O,T | A | M2 | A
2.2.4. | Dierlijke bijproducten worden beschouwd als afvalstoffen zoals vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Voor de toepassing van deze rubriek gelden de bepalingen conform de verordening dierlijke bijproducten en de uitvoerende verordening (EU) nr. 142/2011. Voor andere dierlijke bijproducten dan afvalstoffen: zie inzonderheid rubriek 45.18. Het composteren en vergisten van dierlijk afval valt onder de toepassing van rubriek 2.2.3. De verwijdering van krengen van gezelschapsdieren door begraving valt onder de toepassing van rubriek 2.3.12. De verwijdering van dierlijk afval door verbranding valt onder de toepassing van rubriek 2.3.4. De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag valt onder de toepassing van rubriek 2.4.7. De bewerking en verwerking van dierlijke mest vallen onder de toepassing van de rubriek 28.3.
1° | op- en overslag van dierlijke bijproducten | 2 | G,O,T | N | | A
2° | opslag en activiteiten van:
| a) | categorie 3-materiaal | 2 | G,O,T | N | | A
| b) | categorie 2-materiaal | 1 | G,M,O,T | B | M2 | A
| c) | categorie 1-materiaal | 1 | G,M,O,T | A | M2 | A
2.2.5. | opslag en fysisch-chemische behandeling, al of niet in combinatie met een mechanische behandeling, van: Fysisch-chemisch behandelen van afvalstoffen is de chemische eigenschappen, de chemische samenstelling of de aggregatietoestand van de afvalstoffen wijzigen, onder meer het decanteren, distilleren, extraheren, mengen, neerslaan, neutraliseren, ontwateren, oxideren, raffineren, reduceren, regenereren, smelten, solidifiëren. Er kan overlapping zijn met rubriek 2.3.2. uitzondering: Het afscheiden van vuil en van verontreinigende stoffen uit water, rioolwater of afvalwater door middel van vuilroosters, roostergoedpers, zandvangers, vetvangers, voorbezinktanks, beluchtingsbassins,nabezinktanks, voorindikkers, na-indikkers, centrifugeren of persen, en andere procesmatige onderdelen van afvalwaterzuiveringsinstallaties als vermeld in rubriek 3.6, en van drinkwaterzuiveringsinstallaties betreft geen inrichting voor de verwerking van afvalstoffen en is dus niet ingedeeld onder deze rubriek 2.
a) | niet-gevaarlijke slibs, met een opslagcapaciteit van:
1° | tot en met 1 ton | 2 | O,T | | | O
2° | meer dan 1 ton tot en met 25 ton | 2 | M,O,T | A | | B
| 3° | meer dan 25 ton | 1 | M,O,T | A | M2 | B
b) | gevaarlijke slibs, met een opslagcapaciteit van:
1° | tot en met 1 ton | 2 | O,T | | | A
2° | meer dan 1 ton | 1 | M,O,T | A | M2 | B
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-d0fb4313ed41f1982917feb9 (context by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c, lk-39983f96-8783-4dc6-9046-4b42a17ab293)

```text
ART 1. (vanaf 2026-11-03)
Dit besluit voorziet in de omzetting van richtlijn 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-82098393bc33fb962bb40abc (cited by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c, lk-39983f96-8783-4dc6-9046-4b42a17ab293)

```text
ART 74. (vanaf 2026-11-03)
Een aanvraag van een omgevingsvergunning of een melding over rubriek van de indelingslijst, vermeld in artikel 41 van dit besluit, die ingediend is voor de datum van de inwerkingtreding van dit besluit, wordt behandeld en er wordt over beslist op basis van de indelingslijst die opgenomen is in bijlage 1 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals van kracht op de dag waarop de aanvraag of melding is ingediend.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-320a489a5918e8f01b126bcd (context by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c, lk-39983f96-8783-4dc6-9046-4b42a17ab293)

```text
ART 75. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-038064afdd23d584d518d2f5 (context by lk-21e9ab0d-0431-4b23-8a70-2689a68b2ed6)

```text
Art. 4.1.9.4.2. Ter bevordering van de vrijwillige deelneming van organisaties aan het communautaire milieubeheer- en milieuauditsysteem, zoals geregeld door de EMAS-verordening van 25 november 2009, wordt geen bijdrage in de registratiekosten van een organisatie vastgesteld.
Onderafdeling 4.1.9.5. De rol van het comité voor preventie en bescherming op het werk
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-ca926e25c88005f1185ee9c0 (cited by lk-21e9ab0d-0431-4b23-8a70-2689a68b2ed6)

```text
Art. 4.1.9.5.1. §1. De exploitant heeft ten aanzien van het comité voor preventie en bescherming op het werk de volgende verplichtingen:
1° de volgende documenten bezorgen:
a) vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft, een afschrift van het milieujaarverslag, vermeld in artikel 4.1.8.2;
b) in voorkomend geval, een afschrift van de gevalideerde milieuverklaring;
c) alle relevante documenten die verband houden met het milieu of de externe veiligheid en die door de milieureglementering opgelegd zijn;
2° de volgende documenten ter beschikking stellen:
a) vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft, het afschrift van de bijlagen bij het milieujaarverslag, vermeld in artikel 4.1.8.2;
b) alle al dan niet door de milieureglementering opgelegde relevante documenten die verband houden met het milieu en/of de externe veiligheid;
inzonderheid de inlichtingen, verslagen, adviezen en documenten die de eigen onderneming met toepassing van de milieureglementering aan de overheid moet verschaffen of ter inzage moet houden;
3° informatie verstrekken:
a) over het hulppersoneel, de lokalen, het materiaal en de middelen die de exploitant ter uitvoering van artikel 3.2.3 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid ter beschikking stelt van de milieucoördinator;
b) over de inlichtingen, verslagen, adviezen en documenten die derde ondernemingen ter gelegenheid van hun aanvraag van een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit openbaar moeten maken als de eigen bedrijfsleiding ten opzichte van die documenten een inzagerecht kan doen gelden;
c) om met volledige kennis van zaken adviezen te kunnen uitbrengen;
d) in voorkomend geval, over vrijwillige deelneming aan het milieubeheer- en milieuauditsysteem;
4° inlichten over de wijzigingen die aangebracht zijn aan de fabricatieprocedés, de toegepaste technieken of de installaties als ze de bestaande risico's voor het milieu of de externe veiligheid zouden verergeren of nieuwe risico’s zouden vormen, alsook bij het aanwending of fabricage van nieuwe producten;
5° de toelichting bezorgen waarnaar een lid van het comité voor preventie en bescherming op het werk met betrekking tot het milieu of de externe veiligheid vraagt;
6° jaarlijks een omstandige toelichting geven op een vergadering van het comité voor preventie en bescherming op het werk over het milieubeleid dat de onderneming voert.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-5b6f1c0eb054fd2258a9fee5 (context by lk-21e9ab0d-0431-4b23-8a70-2689a68b2ed6, lk-723bd37b-8c35-461c-adfb-842edda7b253)

```text
§2. Het comité voor preventie en bescherming op het werk
heeft, naast de andere taken vermeld in deze afdeling, hoofdzakelijk tot taak alle middelen na te sporen en voor te stellen, alsook actief bij te dragen tot alles wat wordt ondernomen in het kader van de bedrijfsinterne milieuzorg. Om die taak te volbrengen, moet het inzonderheid adviezen uitbrengen en voorstellen formuleren over:
1° het beleid inzake bedrijfsinterne milieuzorg dat de onderneming voert;
2° het milieujaarverslag, vermeld in artikel 4.1.8.2, en de andere documenten, alsook de toelichting en inlichtingen die de exploitant respectievelijk de milieucoördinator overeenkomstig dit reglement aan het comité moeten verstrekken.".
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-64369122499b8761ad741200 (context by lk-21e9ab0d-0431-4b23-8a70-2689a68b2ed6, lk-3a982ea7-113f-4006-8d6f-d93051bd2e7a)

```text
ART 15. (vanaf 2026-11-03)
In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 2 mei 2025, wordt afdeling 4.1.9, die bestaat uit artikel 4.1.9.1.1 tot en met 4.1.9.3.1, vervangen door wat volgt:
“Afdeling 4.1.9 Bedrijfsinterne milieuzorg
Onderafdeling 4.1.9.1. Algemeen
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-f6b1cf003baad28340944e3f (cited by lk-21e9ab0d-0431-4b23-8a70-2689a68b2ed6, lk-3a982ea7-113f-4006-8d6f-d93051bd2e7a)

```text
Art. 4.1.9.1.1 De bepalingen van deze afdeling zijn genomen ter uitvoering van titel III van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
Ze zijn van toepassing op de ingedeelde inrichtingen of activiteiten die in de indelingslijst zijn ingedeeld in de eerste of tweede klasse.
Onderafdeling 4.1.9.2. De milieucoördinator
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-839e5193825acc9048070807 (cited by lk-21e9ab0d-0431-4b23-8a70-2689a68b2ed6, lk-3a982ea7-113f-4006-8d6f-d93051bd2e7a)

```text
Art. 4.1.9.2.1. §1. De exploitant van een inrichting of activiteit die in de indelingslijst in de vijfde kolom met de letter “A” is aangeduid, stelt een milieucoördinator van het eerste niveau aan.
De exploitant van een inrichting of activiteit die in de indelingslijst in de vijfde kolom met de letter “B” is aangeduid, stelt een milieucoördinator van het tweede niveau aan.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-55de7eee4d2ae6263b14a2c6 (cited by lk-3a982ea7-113f-4006-8d6f-d93051bd2e7a)

```text
§2. De exploitant van een inrichting of activiteit die in de indelingslijst in de vijfde kolom met de letter “N” is aangeduid, is vrijgesteld van de verplichting om een milieucoördinator aan te stellen voor die inrichting of activiteit.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-3a03fceab1e064b7456bbe8b (context by lk-3a982ea7-113f-4006-8d6f-d93051bd2e7a, lk-54e86423-4b08-4c9b-a9a5-90af63d196be)

```text
Art. 4.1.9.2.2. §1. Met behoud van de toepassing van artikel 3.2.3 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid beschikt de milieucoördinator over voldoende kennis van de milieuregelgeving die van toepassing is op de ingedeelde inrichtingen of activiteiten waarop zijn aanstelling betrekking heeft. De milieucoördinator bezit de nodige technische kennis om mogelijke milieuproblemen binnen die ingedeelde inrichtingen of activiteiten te bestuderen.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-f2816fb8b96d4590983c61b3 (cited by lk-54e86423-4b08-4c9b-a9a5-90af63d196be)

```text
§2. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter “A” zijn aangeduid of voor de milieutechnische eenheid of een groep van inrichtingen of activiteiten die een dergelijke inrichting of activiteit omvat, beschikt de milieucoördinator over minstens een van de volgende kwalificaties:
1° de graad van master of een daarmee gelijkgeschakelde graad als vermeld in artikel II.60 en II.377 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor master als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd;
2° de graad van master of een daarmee gelijkgeschakelde graad als vermeld in artikel II.60 en II.377 van de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
3° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59, II.60 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor bachelor als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
4° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens vijf jaar met betrekking tot bedrijfsinterne milieuzorg.
Tenzij de milieucoördinator, vermeld in het eerste lid, erkend is als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2000, voldoet de milieucoördinator bovendien aan minstens een van de volgende voorwaarden:
1° met vrucht een cursus aanvullende vorming voor milieucoördinatoren van het eerste niveau hebben afgerond die verstrekt is door een opleidingscentrum dat erkend is met toepassing van het VLAREL van 19 november 2010;
2° met vrucht een overgangscursus van het tweede naar het eerste niveau hebben afgerond die verstrekt is door een opleidingscentrum dat erkend is met toepassing van het VLAREL van 19 november 2010;
3° beschikken over de erkende beroepskwalificatie van milieucoördinator type A, ingeschaald op niveau 7 van de Vlaamse kwalificatiestructuur met toepassing van artikel 12 van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, waarvan de inhoud in overeenstemming is met bijlage 2 van het VLAREL van 19 november 2010.
In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
In afwijking van het tweede lid kan een persoon die werknemer is van de exploitant eenmalig en voor een periode van maximaal drie jaar als milieucoördinator worden aangesteld op voorwaarde dat die ingeschreven is voor de cursus aanvullende vorming voor milieucoördinatoren.
In afwijking van het eerste en tweede lid kan een persoon die de taken van milieucoördinator als werknemer van de exploitant al uitoefende voor 4 juli 1996, als milieucoördinator worden aangesteld en aangesteld blijven voor de inrichting, activiteit of milieutechnische eenheid waarin die is tewerkgesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
Tot 1 januari 2027 is het vereist dat de milieucoördinator die geen werknemer is van de exploitant en als milieucoördinator wordt aangesteld voor twee of meer ingedeelde inrichtingen of activiteiten die samen geen milieutechnische eenheid vormen, met toepassing van het VLAREL van 19 november 2010 als milieucoördinator is erkend.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-ae9c7e6c4331f20c3e1b730c (cited by lk-54e86423-4b08-4c9b-a9a5-90af63d196be)

```text
§3. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter “B” zijn aangeduid of voor de milieutechnische een-heid of een groep van inrichtingen of activiteiten die een dergelijke inrichting of activiteit omvat en die geen inrichting of activiteit als vermeld in paragraaf 2 omvat, beschikt de milieucoördinator over minstens een van de volgende kwalificaties:
1° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor bachelor als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd;
2° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsin-terne milieuzorg;
3° een diploma van het hoger beroepsonderwijs of een studiebewijs dat krachtens een wettelijke norm, een Europese richtlijn of een internationale overeenkomst hiermee als gelijkwaardig wordt erkend, als vermeld in artikel II.176 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor gegradueerden als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
4° een diploma secundair onderwijs of een gelijkwaardig getuigschrift of certificaat, uit een afstudeerrichting voor secundair onderwijs als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens vijf jaar met betrekking tot bedrijfsinterne milieuzorg.
Tenzij de milieucoördinator, vermeld in het eerste lid, erkend is als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2000, voldoet de milieucoördinator bovendien aan minstens een van de volgende voorwaarden:
1° met vrucht een cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau hebben afgerond die verstrekt is door een opleidingscentrum, dat erkend is met toepassing van het VLAREL van 19 november 2010;
2° beschikken over de erkende beroepskwalificatie van milieucoördinator type B, ingeschaald op niveau 6 van de Vlaamse kwalificatiestructuur met toepassing van artikel 12 van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, waarvan de inhoud in overeenstemming is met bijlage 2 van het VLAREL van 19 november 2010.
In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
In afwijking van het tweede lid kan een persoon die werknemer is van de exploitant eenmalig en voor een periode van maximaal drie jaar als milieucoördinator worden aangesteld op voorwaarde dat die ingeschreven is voor de cursus aanvullende vorming voor milieucoördinatoren.
In afwijking van het eerste en tweede lid kan een persoon die de taken van milieucoördinator als werknemer van de exploitant al uitoefende voor 4 juli 1996, als milieucoördinator worden aangesteld en aangesteld blijven voor de inrichting, activiteit of milieutechnische eenheid waarin die is tewerkgesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
Een persoon die voor 3 november 2026 ingeschreven was voor de cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau, vermeld in het tweede lid, en die de opleiding met vrucht afrondt, wordt voor de toepassing van het eerste lid, 3° en 4°, geacht te beschikken over een diploma uit een afstudeerrichting als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd.
Tot 1 januari 2027 is het vereist dat de milieucoördinator die geen werknemer is van de exploitant en als milieucoördinator wordt aangesteld voor twee of meer ingedeelde inrichtingen of activiteiten die samen geen milieutechnische eenheid vormen, met toepassing van het VLAREL van 19 november 2010 als milieucoördinator is erkend.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-aa74449171bcb7b198ee4ed7 (context by lk-54e86423-4b08-4c9b-a9a5-90af63d196be)

```text
§4. De milieucoördinator schoolt zich permanent bij inzake milieuweten-schappen, inclusief milieutechnologie en -recht door relevante bijscholingen te volgen.
De bijscholing van de milieucoördinator bedraagt ten minste dertig uur per kalenderjaar en de tijd die besteed wordt aan de bijscholing, wordt beschouwd als normale werktijd als de milieucoördinator een werknemer is van de exploitant van de ingedeelde inrichting of activiteit. De kosten die horen bij de bijscholing, worden vergoed door de exploitant.
De milieucoördinator is vrijgesteld van de jaarlijkse bijscholing in een kalenderjaar voor het aantal uren dat die in datzelfde kalenderjaar de aanvullende vorming volgt, vermeld in paragraaf 2 en 3.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-3ed42c9d9bef6b5a3f97eeae (context by lk-5ac71299-6e0b-4c6e-930e-5a045d314341)

```text
§8. Als de verandering van een ingedeelde inrichting of activiteit of de wijziging van de indelingslijst tot gevolg heeft dat een ingedeelde inrichting of activiteit voor het eerst inrichtingen of activiteiten omvat die in de vijfde kolom van de indelingslijst met de letter "A" zijn aangeduid, kan de milieucoördinator die op dat ogenblik is aangesteld voor een inrichting of activiteit die in de vijfde kolom van de indelingslijst met de letter "B" is aangeduid, voor het geheel van de inrichtingen en activiteiten die aan de milieucoördinatorplicht onderworpen zijn, verder aangesteld blijven.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-3eeab602cd5577d0e43bb359 (cited by lk-5ac71299-6e0b-4c6e-930e-5a045d314341)

```text
Art. 4.1.9.2.3. §1. De milieucoördinator heeft onder meer als taak:
1° bij te dragen tot de ontwikkeling, de invoering, de toepassing en de evaluatie van milieuvriendelijke productiemethodes en producten;
2° te waken over de naleving van de milieuwetgeving door meer bepaald op regelmatige tijdstippen controle uit te oefenen op de werkplaatsen, de zuiveringstechnische werken en de afvalstromen;
3° de conform punt 2° vastgestelde tekortkomingen te rapporteren aan de be-drijfsleiding en voorstellen te doen om ze te verhelpen;
4° te waken over of in te staan voor de uitvoering van de voorgeschreven emissie- en immissiemetingen en de registratie van de resultaten ervan;
5° te waken over het bijhouden van het afvalstoffenregister en het materialenregister en de naleving van de meldingsplicht, vermeld in artikel 6, 23 tot en met 25 en 30 van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
6° voorstellen te doen over en bij te dragen tot de interne en externe communicatie in verband met de gevolgen voor mens en milieu van de inrich-ting, de producten ervan, de afvalstoffen ervan en de voorzieningen en maatregelen om die gevolgen te beperken;
7° medewerking te verlenen en informatie te verstrekken bij de uitvoering van de evaluaties, vermeld in artikel 5.4.11 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
8° als een milieubeheersysteem vereist is, minstens een ondersteunende rol op te nemen om het milieubeheersysteem op te stellen en op te volgen;
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voert de milieucoördinator ten minste eenmaal per trimester van een kalenderjaar zelf de controle, vermeld in het eerste lid, 2°, uit. Als de hierna vermelde inrichtingen of activiteiten beschikken over een milieubeheersysteem en een onlinecontrolesysteem dat dezelfde garanties biedt als de voormelde trimestriële controles, wordt de frequentie herleid tot ten minste één controle per kalenderjaar voor:
1° onbemande installaties voor waterwinning;
2° gasontspanningsstations;
3° windturbines;
4° zuiveringsinstallaties voor stedelijk afvalwater van agglomeraties met minder dan 2000 inwonersequivalenten;
5° brandstofverdeelinstallaties voor motorvoertuigen met uitsluitend vloeibare brandstoffen.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-28173713cba7b2d90b8cb6af (context by lk-5ac71299-6e0b-4c6e-930e-5a045d314341)

```text
§2. De milieucoördinator geeft advies over elke voorgenomen investering die vanuit milieuoogpunt relevant kan zijn.
Dat advies wordt tijdig ingewonnen en het wordt voorgelegd aan het orgaan dat de beslissing neemt. Op verzoek van de milieucoördinator wordt die gehoord.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-6e34a2d9e53a566f1b3c41a2 (cited by lk-723bd37b-8c35-461c-adfb-842edda7b253)

```text
ART 16. (vanaf 2026-11-03)
In artikel 4.1.12.2, §3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 7 juni 2013, wordt het derde lid vervangen door wat volgt:
“Als door het voorval de werking van infrastructuur voor afvalwater, in geval van indirecte lozing, of een al dan niet grensoverschrijdende drinkwaterbron, nadelig kan worden beïnvloed, waarschuwt de exploitant bovendien onmiddellijk de beheerder van de installatie in kwestie met opgave van de maatregelen die zijn getroffen om de schadelijke gevolgen van de verontreiniging voor de menselijke gezondheid en het milieu af te wenden of te herstellen.”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-da6768b5379595ffade901dc (context by lk-723bd37b-8c35-461c-adfb-842edda7b253)

```text
ART 17. (vanaf 2026-11-03)
Aan afdeling 4.2.1 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 21 juni 2024, wordt een artikel 4.2.1.4 toegevoegd, dat luidt als volgt:
“Art. 4.2.1.4. Met behoud van de toepassing van artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014 houdende vaststelling van de regels inzake het lozen van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie, mag bij de bepaling van emissiegrenswaarden van de betrokken ingedeelde inrichting of activiteit voor indirecte lozingen van verontreinigende stoffen in water rekening worden gehouden met het effect van een afvalwaterzuiveringsinstallatie die buiten de ingedeelde inrichting of activiteit ligt, op voorwaarde dat:
1° een gelijkwaardig niveau van bescherming van het milieu in zijn geheel wordt gewaarborgd;
2° dat niet leidt tot een hoger niveau van milieuverontreiniging;
3° de exploitant er in overleg met de exploitant van de afvalwaterzuiveringsinstallatie voor zorgt dat de indirecte lozingen de naleving van de bepalingen van de vergunning van de afvalwaterzuiveringsinstallatie niet in gevaar brengen;
4° de vrijgekomen verontreinigende stoffen de werking van de afvalwaterzuiveringsinstallatie of de capaciteit met betrekking tot de recuperatie van hulpbronnen uit de stroom van de afvalwaterzuivering niet hinderen;
5° de vrijgekomen verontreinigende stoffen niet schadelijk zijn voor de gezondheid van het personeel dat in opvangsystemen en afvalwaterzuiveringsinstallaties werkt;
6° de afvalwaterzuiveringsinstallatie ontworpen en uitgerust is om de vrijgekomen verontreinigende stoffen te verminderen;
7° de totale belasting van de verontreinigende stoffen die uiteindelijk in het water terechtkomen, niet groter wordt dan als de emissies van de ingedeelde inrichting of activiteit zouden blijven voldoen aan de emissiegrenswaarden die overeenkomstig artikel 3.3.0.2, 2°, van dit besluit en artikel 1.9, 5°, van titel III van het VLAREM voor directe lozingen zijn vastgesteld, met behoud van de toepassing van strengere maatregelen die op grond van artikel 3.3.0.3, eerste lid, 3°, van dit besluit vereist zijn.”.
```

### flemish-vlarem-ii-1995 p-74f921c8b9790b0ffe307425 (context by lk-723bd37b-8c35-461c-adfb-842edda7b253)

```text
§ 2. De exploitant doet in het geval van een inrichting die onder het toepassingsgebied valt van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies, onmiddellijk, en in het ander geval, zo spoedig mogelijk, en met gebruikmaking van de meest passende middelen, melding van het voorval en van de genomen en geplande maatregelen bij de afdeling, bevoegd voor milieuhandhaving.
```

### flemish-vlarem-ii-1995 p-46bc517d024009b6d26da1ee (cited by lk-723bd37b-8c35-461c-adfb-842edda7b253)

```text
§ 3. In geval van een voorval, waarschuwt de exploitant onverwijld derden die gevolgen kunnen ondervinden van de emissie, met opgave van de maatregelen die ze kunnen treffen om het gevaar af te wenden of te beperken.
Het eerste lid is niet van toepassing als de voorschriften, vastgesteld door de federale overheid in het kader van de civiele bescherming, van toepassing zijn.
Als door het voorval de werking van infrastructuur voor afvalwater, in geval van indirecte lozing, of een al dan niet grensoverschrijdende drinkwaterbron, nadelig kan worden beïnvloed, waarschuwt de exploitant bovendien onmiddellijk de beheerder van de installatie in kwestie met opgave van de maatregelen die zijn getroffen om de schadelijke gevolgen van de verontreiniging voor de menselijke gezondheid en het milieu af te wenden of te herstellen.
```

### flemish-vlarem-ii-1995 p-040477e7ef66aae526d87f58 (context by lk-723bd37b-8c35-461c-adfb-842edda7b253)

```text
ART 4.2.1.4. (vanaf 2026-11-03)
Met behoud van de toepassing van artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014 houdende vaststelling van de regels inzake het lozen van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie, mag bij de bepaling van emissiegrenswaarden van de betrokken ingedeelde inrichting of activiteit voor indirecte lozingen van verontreinigende stoffen in water rekening worden gehouden met het effect van een afvalwaterzuiveringsinstallatie die buiten de ingedeelde inrichting of activiteit ligt, op voorwaarde dat:
1° een gelijkwaardig niveau van bescherming van het milieu in zijn geheel wordt gewaarborgd;
2° dat niet leidt tot een hoger niveau van milieuverontreiniging;
3° de exploitant er in overleg met de exploitant van de afvalwaterzuiveringsinstallatie voor zorgt dat de indirecte lozingen de naleving van de bepalingen van de vergunning van de afvalwaterzuiveringsinstallatie niet in gevaar brengen;
4° de vrijgekomen verontreinigende stoffen de werking van de afvalwaterzuiveringsinstallatie of de capaciteit met betrekking tot de recuperatie van hulpbronnen uit de stroom van de afvalwaterzuivering niet hinderen;
5° de vrijgekomen verontreinigende stoffen niet schadelijk zijn voor de gezondheid van het personeel dat in opvangsystemen en afvalwaterzuiveringsinstallaties werkt;
6° de afvalwaterzuiveringsinstallatie ontworpen en uitgerust is om de vrijgekomen verontreinigende stoffen te verminderen;
7° de totale belasting van de verontreinigende stoffen die uiteindelijk in het water terechtkomen, niet groter wordt dan als de emissies van de ingedeelde inrichting of activiteit zouden blijven voldoen aan de emissiegrenswaarden die overeenkomstig artikel 3.3.0.2, 2°, van dit besluit en artikel 1.9, 5°, van titel III van het VLAREM voor directe lozingen zijn vastgesteld, met behoud van de toepassing van strengere maatregelen die op grond van artikel 3.3.0.3, eerste lid, 3°, van dit besluit vereist zijn.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-b097d91e7d07110e22655d8b (context by lk-77a37ed6-82da-44a7-aaaa-048b9f12c3cf)

```text
§3. De milieucoördinator stelt jaarlijks een verslag op over de wijze waarop de opdracht, vermeld in paragraaf 1, is vervuld. Dat verslag is bestemd voor de bedrijfsleiding en, in voorkomend geval, voor de ondernemingsraad en het comité voor preventie en bescherming op het werk, of, bij afwezigheid van die organen, voor de vakbondsafvaardiging. Het verslag bevat onder meer een overzicht van de uitgebrachte adviezen en het gevolg dat daaraan is gegeven.
De milieucoördinator bezorgt het verslag vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft aan de bedrijfsleiding, de ondernemingsraad en het comité voor preventie en bescherming op het werk, of, bij afwezigheid van die organen, aan de vakbondsafvaardiging. Voor inrichtingen die in bedrijf worden genomen, wordt het eerste verslag bezorgd vóór 1 april van het jaar dat volgt op het eerste volledige jaar van bedrijvigheid.
Het verslag wordt ten minste gedurende vijf jaar die volgen op het jaar waarop de gegevens betrekking hebben, ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-50471ecf0c8c20ddbb7acf1a (cited by lk-77a37ed6-82da-44a7-aaaa-048b9f12c3cf)

```text
Art. 4.1.9.2.4. §1. De aanstelling en de vervanging van een milieucoördinator die werknemer is van de exploitant, de verwijdering uit de functie en de aanstelling van een tijdelijke plaatsvervanger worden door de exploitant, met behoud van de toepassing van paragraaf 2, uitgevoerd na het voorafgaand akkoord van het comité voor preventie en bescherming op het werk of, bij afwezigheid ervan, van de vakbondsafvaardiging.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-a10daebf51c6540853aaf132 (cited by lk-77a37ed6-82da-44a7-aaaa-048b9f12c3cf)

```text
§2. De exploitant houdt het aanstellingsdossier op de exploitatiezetel ter beschikking van de toezichthouder.
Als de milieucoördinator niet voldoet aan de voorwaarden, vermeld in artikel 4.1.9.2.2, of als de milieucoördinator de taken, vermeld in dit besluit, niet naar behoren uitvoert, kan de toezichthouder eisen dat de exploitant binnen een termijn die de toezichthouder bepaalt, een andere persoon aanstelt.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-8660cb902ce1dedaa8e89eaa (cited by lk-7bc1e8a8-5256-4214-ab51-4db923ee6231)

```text
§2. De mate van gedetailleerdheid en formalisering van het milieubeheersysteem is gerelateerd aan de aard, de omvang en de complexiteit van de ingedeelde inrichting of activiteit en alle mogelijke milieueffecten ervan.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-715f6ec62930308a40fbe6e4 (cited by lk-7bc1e8a8-5256-4214-ab51-4db923ee6231)

```text
Art. 4.1.9.3.3. De exploitant voert jaarlijks een deskundige, onafhankelijke en objectieve beoordeling uit van het milieubeheersysteem. Deze beoordeling gebeurt aan de hand van het jaarlijkse verslag van de milieucoördinator, vermeld in artikel 4.1.9.2.3, §3.
Voor een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, vindt de beoordeling, vermeld in het eerst lid, voor het eerst uiterlijk plaats in 2028.
Voor een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M2 is aangeduid, vindt de beoordeling, vermeld in het eerste lid, voor het eerst uiterlijk plaats in 2029.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-32a36c8c864e229a3cbf978c (context by lk-7bc1e8a8-5256-4214-ab51-4db923ee6231)

```text
Art. 4.1.9.3.4. §1. Het milieubeheersysteem van een inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, wordt ten minste driejaarlijks en voor het eerst uiterlijk op 1 juli 2027 onderworpen aan een externe audit.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-1fb83e5f8c3ae7c7880143c4 (context by lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
ART 1. (vanaf 2025-12-05)
Dit besluit voorziet in de omzetting van het uitvoeringsbesluit (EU) 2022/2427 van de Commissie van 6 december 2022 tot vaststelling, op grond van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies, van de conclusies over de beste beschikbare technieken (BBT-conclusies) voor gangbare systemen voor gemeenschappelijk(e) behandeling en beheer van afgassen in de chemiesector.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-38063aaba5350e2b993fd58b (cited by lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
ART 2. (vanaf )
In artikel 1.1.2 van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2024, worden de volgende wijzigingen aangebracht:
1° aan de definities “DEFINITIES ALGEMEEN” worden de volgende definities toegevoegd:
“- CMR: kankerverwekkend, mutageen en voor de voortplanting giftig, zoals gedefinieerd in de CLP-verordening;
- CMR 1A: CMR-stof of CMR-mengsel van categorie 1A, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H340, H350 en H360;
- CMR 1B: CMR-stof of CMR-mengsel van categorie 1B, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H340, H350 en H360;
- CMR 2: CMR-stof of CMR-mengsel van categorie 2, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H341, H351 en H361.”;
2° de titel “DEFINITIES EMISSIEJAARVERSLAG (Hoofdstuk 4.1)" en de definities “geleide emissie”, “niet geleide emissie” en “totale emissie” worden opgeheven;
3° in de titel “DEFINITIES LUCHTVERONTREINIGING (hoofdstuk 2.10, deel 3, 4, 5 en 6)” wordt de zinsnede “(hoofdstuk 2.10, deel 3, 4, 5 en 6)” vervangen door de zinsnede “(deel 2, 3, 4, 5 en 6)” en in de definities “DEFINITIES LUCHTVERONTREINIGING” worden de definities “ALGEMEEN” vervangen door wat volgt:
“ALGEMENE DEFINITIES LUCHTVERONTREINIGING
1° bepalingsdrempel: het/de kleinste met een bepaalde werkwijze in een monster kwantitatief bepaalbare gehalte of concentratie van een gegeven stof die nog van nul kan worden onderscheiden;
2° beschermingszone: een geografisch afgebakende zone die vanuit milieu-oogpunt bijzonder moet worden beschermd, namelijk:
a) de natuurgebieden met wetenschappelijke waarde of natuurreservaten, vermeld in artikel 13 van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen;
b) de bosreservaten, vermeld in het Bosdecreet van 13 juni 1990;
c) de natuurreservaten en natuurparken, vermeld in de wet van 12 juli 1973 op het natuurbehoud;
3° daggemiddelde: het gemiddelde over een periode van 24 uur op basis van geldige uur- of halfuurgemiddelden uit continue metingen;
4° diffuse emissie: niet-geleide emissie naar de lucht. Diffuse emissies kunnen afkomstig zijn van puntbronnen of oppervlaktebronnen en omvatten fugitieve en niet-fugitieve emissies;
5° emissie: het vrijkomen van verontreinigende stoffen in de atmosfeer uit een geleide of een diffuse bron;
6° fugitieve emissie: niet-geleide emissies naar de lucht als gevolg van verminderde dichtheid van apparatuur die is ontworpen of gemonteerd om dicht te zijn;
7° geleide emissie: een emissie afkomstig van een schoorsteen waarvoor bepaalde fysische kenmerken bestaan (ligging, afmetingen) en waarvan het debiet kan worden bepaald;
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-c7d80904f337a9ba9dcbcfe0 (cited by lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
8° jaargemiddelde: het voortschrijdend gemiddelde van alle geldige uur- of halfuurgemiddelden in geval van continue meting, of het voortschrijdend gemiddelde van alle meetwaarden gedurende de referentieperiode in geval van periodieke metingen die worden verkregen gedurende een jaar;
9° maandgemiddelde: het gemiddelde van alle geldige uur- of halfuurgemiddelden in geval van continue meting, of het gemiddelde van alle meetwaarden gedurende de referentieperiode in geval van periodieke metingen die worden verkregen gedurende een maand;
10° meetwaarde: een zo nauwkeurig mogelijke benadering van de werkelijke gemiddelde concentratie of massa van een verontreinigende stof over een volledige referentieperiode;
11° niet-fugitieve emissie: andere diffuse emissie dan fugitieve emissie. Een niet-fugitieve emissie kan bijvoorbeeld voortvloeien uit atmosferische ventilatieopeningen, bulkopslag, laad- en lossystemen, vaten en tanks, open goten, bemonsteringssystemen, tankontluchting, afval, riolering en afvalwaterzuiveringsinstallaties;
12° Nm³: normaal kubieke meter, of het volume gas, dat is herleid tot de genormaliseerde temperatuur (273,15°K) en druk (101,3 kPa), na aftrek van het waterdampgehalte, tenzij anders vermeld;
13° normale bedrijfsomstandigheden: bedrijfsomstandigheden buiten de opstart- of stillegprocedures, tenzij anders vermeld;
14° referentiemeetmethode: de methode die voor de bepaling van een bepaalde parameter toegepast moet worden. De methode wordt beschreven in het compendium voor analyse van lucht (LUC), tenzij anders vermeld. Het compendium is een bundel met methoden om monsters te nemen en metingen en analyses uit te voeren, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die het referentielaboratorium van het Vlaamse Gewest gevalideerd heeft in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden. Het compendium wordt goedgekeurd bij ministerieel besluit en de inhoudstabel van het LUC wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad;
15° referentieperiode: tenzij het anders is vermeld, één uur of negentig minuten, behalve voor metingen bij discontinue productieactiviteiten, ook wel batchprocedés genoemd, waarvoor als referentieperiode de tijdsduur van de batch met een maximum van vier uur geldt;
16° schoorsteen: een structuur met een of meer afgaskanalen voor de afvoer van afgassen met het oog op de uitstoot ervan in de lucht;
17° sfeerverwarmer: vrijstaande of ingebouwde installatie waarvan de brandstof vast is en die bedoeld is om buitenshuis te verwarmen;
18° speciale beschermingszone: de volgende zones waarin de te verwachten toename van de verontreiniging ten gevolge van stedelijke en industriële ontwikkelingen moet worden beperkt of voorkomen:
a) zone Antwerpen: de gemeenten Antwerpen, Edegem, Mortsel, Schoten, Wijnegem, Wommelgem en de deelgemeenten Zwijndrecht en Burcht;
b) zone Gent: de gemeenten Destelbergen, Evergem en Gent;
c) zone Brussel-rand: de gemeenten Drogenbos, Kraainem, Machelen, Vilvoorde, Wezembeek-Oppem en Zaventem;
19° vluchtige organische stof (VOS): een organische verbinding en de fractie creosoot die bij 293,15 K een dampspanning van 0,01 kPa of meer of onder de specifieke gebruiksomstandigheden een vergelijkbare vluchtigheid heeft;
20° waarnemingsdrempel: het laagste gehalte of de laagste concentratie voor de parameter in kwestie die kan worden waargenomen.
DEFINITIES LUCHTVERONTREINIGING: MILIEUKWALITEITSNORMEN EN BELEIDSTAKEN (DEEL 2)
1° agglomeratie: een verstedelijkte zone met een bevolking van meer dan 250.000 inwoners of, in geval van een bevolking van 250.000 inwoners of minder, met een vast te stellen bevolkingsdichtheid per km2;
2° alarmdrempel: een niveau waarboven een kortstondige blootstelling risico’s inhoudt voor de gezondheid van de bevolking als geheel. Als de alarmdrempel bereikt wordt, moeten onmiddellijk stappen gezet worden;
3° antropogene emissie: emissie in de atmosfeer van verontreinigende stoffen ten gevolge van menselijke activiteiten;
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-1ebe0114477b848cebec94ed (context by lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
4° AOT40: het gesommeerde verschil (uitgedrukt in (μg/m3).uur) tussen de uurconcentraties boven 80 μg/m3 (= 40 deeltjes per miljard) en 80 μg/m3 over een bepaalde periode. Alleen de uurwaarden worden gebruikt die elke dag tussen 8 en 20 uur Midden-Europese tijd worden gemeten;
5° arseen, cadmium, nikkel en benzo(a)pyreen: het totale gehalte van die elementen en verbindingen in de PM10-fractie;
6° beoordeling: een methode die wordt gebruikt om het niveau van een verontreinigende stof in de lucht te meten, te berekenen, te voorspellen of te ramen;
7° bijdragen van natuurlijke bronnen: emissies van verontreinigende stoffen die niet direct of indirect zijn veroorzaakt door menselijke activiteiten, met inbegrip van natuurverschijnselen, zoals vulkanische uitbarstingen, seismische activiteiten, geothermische activiteiten, bosbranden, stormen, zeezout als gevolg van verstuivend zeewater of de atmosferische opwerveling of verplaatsing van natuurlijke deeltjes uit droge regio’s;
8° bovenste beoordelingsdrempel: een niveau waaronder het is toegestaan een combinatie van vaste metingen en modelleringstechnieken of indicatieve metingen te gebruiken om de luchtkwaliteit te beoordelen;
9° gewestelijke blootstellingsconcentratieverplichting: een niveau dat op grond van de gewestelijke gemiddelde blootstellingsindex wordt vastgesteld met het doel de schadelijke gevolgen voor de gezondheid van de mens te verminderen en waaraan binnen een bepaalde termijn moet worden voldaan;
10° gewestelijke gemiddelde blootstellingsindex: een gemiddeld niveau dat wordt bepaald op basis van metingen op stedelijke achtergrondlocaties die zijn verspreid over het hele grondgebied van het Vlaamse Gewest, en dat de blootstelling van de bevolking weergeeft. Het wordt gebruikt om de gewestelijke streefwaarde voor de vermindering van de blootstelling en de gewestelijke blootstellingsconcentratieverplichting te berekenen;
11° gewestelijke streefwaarde inzake vermindering van de blootstelling: een procentuele vermindering van de gemiddelde blootstelling van de bevolking van het Vlaamse Gewest die voor een referentiejaar wordt vastgesteld met het doel de schadelijke gevolgen voor de menselijke gezondheid te verminderen en die waar mogelijk binnen een bepaalde termijn moet worden bereikt;
12° grenswaarde voor luchtkwaliteit: een niveau dat op basis van wetenschappelijke kennis is vastgesteld om schadelijke gevolgen voor de gezondheid van de mens of voor het milieu in zijn geheel te voorkomen, te verhinderen of te verminderen en dat binnen een bepaalde termijn moet worden bereikt en dat, als het eenmaal is bereikt, niet meer mag worden overschreden;
13° immissieniveau of immissieconcentratie: de concentratie van een bepaalde stof in de omgevingslucht op een bepaalde plaats, als resultante van verschillende bronnen, inclusief natuurlijke en meteorologische verspreidingskarakteristieken;
14° inadembaar stof: de inadembare fractie van stof, namelijk de deeltjes die tot in de alveolen van de longen doordringen. Die fractie wordt gedefinieerd als de cumulatieve lognormale verdeling met een aerodynamische mediane diameter van 4,25 μm en een geometrische standaardafwijking van 1,5;
15° indicatieve metingen: metingen die aan minder strikte gegevenskwaliteitsdoelstellingen dan vaste metingen voldoen;
16° informatiedrempel: een niveau waarboven kortstondige blootstelling een gezondheidsrisico inhoudt voor bijzonder kwetsbare bevolkingsgroepen
waaraan onmiddellijk en toereikend informatie verstrekt moet worden;
17° internationale zeevaart: reizen over zee en in de kustwateren door vaartuigen van alle vlaggen, uitgezonderd vissersvaartuigen, die vertrekken van het grondgebied van het ene land en aankomen op het grondgebied van een ander land;
18° kritiek niveau: een niveau dat op basis van wetenschappelijke kennis wordt vastgesteld, waarboven directe ongunstige gevolgen kunnen optreden voor sommige receptoren, zoals bomen, andere planten of natuurlijke ecosystemen, maar niet voor de mens;
19° landings- en startcyclus: de cyclus die het taxiën na landing en voor vertrek, starten, opstijgen, aanvliegen en landen en alle andere manoeuvres van het vliegtuig die plaatsvinden beneden een hoogte van 3000 voet, omvat;
20° langetermijndoelstelling: een niveau dat op lange termijn zou moeten worden bereikt, behalve als dat door proportionele maatregelen niet kan worden bereikt, met het doel de menselijke gezondheid en het milieu een doeltreffende bescherming te bieden;
21° LRTAP-verdrag: het verdrag betreffende grensoverschrijdende luchtverontreiniging over lange afstand, gedaan te Genève op 13 november 1979;
22° lucht: de buitenlucht in de troposfeer, met uitsluiting van elke plaats die bestemd is als locatie voor werkplekken in gebouwen van de onderneming of inrichting, met inbegrip van elke andere plaats op het terrein van de onderneming of inrichting waartoe de werknemer in het kader van zijn werk toegang heeft en waartoe leden van het publiek gewoonlijk geen toegang hebben;
```

### flemish-vlarem-ii-1995 p-520caf2b9b3d1fac073b4ddb (context by lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
ART 6.8.5.1. (vanaf 2016-09-05)
De terugwinning van gefluoreerde broeikasgassen uit klimaatregelingsapparatuur in motorvoertuigen die onder het toepassingsgebied, vermeld in artikel 1 van verordening (EG) nr. 307/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen voor opleidingsprogramma's en de voorwaarden voor wederzijdse erkenning van opleidingsgetuigschriften voor personeel op het gebied van bepaalde gefluoreerde broeikasgassen bevattende klimaatregelingssystemen in bepaalde motorvoertuigen, vallen, mag alleen uitgevoerd worden door een erkende technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i), van het VLAREL.
Het eerste lid is niet van toepassing op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen als vermeld in artikel 17/5, 2°, van het VLAREL, op voorwaarde dat de terugwinning uitgevoerd wordt onder toezicht van een erkende technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
```

### flemish-vlarem-ii-1995 p-5c55f993247e4c3872de6dee (cited by lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
ART. 6.11.1. (vanaf 2016-09-05)
Met behoud van de toepassing van het Veldwetboek, het Bosdecreet van 13 juni 1990 en het decreet Natuurbehoud van 21 oktober 1997, is de verbranding in open lucht van welke stoffen ook verboden, behalve als het gaat om :
1° het maken van vuur in open lucht in bos- en natuurgebieden, als beheermaatregel wanneer afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven of als die activiteit als beheermaatregel is opgenomen in een goedgekeurd beheerplan of vergund door het Agentschap voor Natuur en Bos zoals voorzien in het Bosdecreet en het decreet Natuurbehoud;
2° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;
3° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van het onderhoud van landschapselementen, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;
4° de verbranding in open lucht van plantaardige afvalstoffen als dat vanuit fytosanitair oogpunt noodzakelijk is;
5° het verbranden van droog onbehandeld hout bij het maken van een kampvuur;
6° het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer;
7° het verbranden van dierlijk afval, in overeenstemming met de bepalingen, vermeld in artikel 6 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten. Die activiteit mag pas plaatsvinden met schriftelijke toestemming van de toezichthouder;
8° het verbranden van droog brandbaar materiaal, met uitzondering van afvalstoffen, droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven en de activiteit op een afstand van meer dan 100 meter van bewoning plaatsvindt;
9° de verbranding in open lucht, met uitzondering van afvalstoffen, in het kader van blusoefeningen, uitgevoerd door de brandweer van een gemeente, regio of bedrijf of door de civiele bescherming.
```

### flemish-vlarem-ii-1995 p-ba0b0de9b2f5ff9755e3678c (context by lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
ART 6.12.1. (vanaf 2016-09-05)
Dit hoofdstuk is van toepassing op alle bouw-, sloop- en infrastructuurwerken in openlucht die worden uitgevoerd door een aannemer.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-1f71388a7e8ccff909ad58b2 (context by lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
ART 100. (vanaf 2025-12-05)
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-435db22208bd8b80c6a8ab43 (cited by lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
Artikel 2, 4° tot en met 14°, artikel 4 tot en met 19, 22 tot en met 27 en 55 treden in werking op 12 december 2026.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-c3ae21bb0912d63254a90f05 (context by lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
ART 101. (vanaf 2025-12-05)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

