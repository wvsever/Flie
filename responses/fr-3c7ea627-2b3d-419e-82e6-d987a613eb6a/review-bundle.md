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
  "seconds": 13.1,
  "detail": "run by the remote factory executor at 572786ab558c1ab76d2559477d1e27bc0c378aec"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.7,
  "detail": "run by the remote factory executor at 572786ab558c1ab76d2559477d1e27bc0c378aec"
 }
]
```

## lk-1a606400-0e54-43f3-9350-d2153a74d1aa

- inputSha256: `e318e888bb62aca4e233be1f47ac3ee403c5b0157607868826a290ddeeee0bab`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (cited), flemish-soil-decree-2006/p-0d1572ded0d328df61e44ef8 (cited), flemish-soil-decree-2006/p-78dea8af94d7194f806eee93 (context), flemish-soil-decree-2006/p-947cea77898d49958aee24c6 (context), flemish-soil-decree-2006/p-79fe547ed71c75817acf51e2 (cited), flemish-soil-decree-2006/p-60d959765e9fd812090cc1a8 (context), flemish-soil-decree-2006/p-f5d0c1bcb437888ef9852571 (context), flemish-soil-decree-2006/p-e354834b6aef262b42c395a0 (cited), flemish-soil-decree-2006/p-4b3e197738f65128461ebd22 (context), flemish-soil-decree-2006/p-9be3b495b3658523159c337e (cited), flemish-soil-decree-2006/p-fee08f0fb91634344777a0e5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a606400-0e54-43f3-9350-d2153a74d1aa","kind":"deadline","title":"Soil Decree art. 11, second paragraph, last sentence, with arts. 153 and 154, § 1 (current versions; not in the future versions, commencement unknown): any interested party may lodge a non-suspensive appeal with the Flemish Government against OVAM's decision pointing out the remediation duty and setting a term, by registered letter or delivery against receipt within thirty days after notification (the term's start day and its expiry computed under art. 4, § 1) of the decision and with a copy of it, on pain of inadmissibility","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-0d1572ded0d328df61e44ef8","versionId":"1329942","versionStart":"2018-04-01","versionEnd":"2999-12-31","quote":"Alle belanghebbenden kunnen tegen deze beslissing van de OVAM een beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-79fe547ed71c75817acf51e2","versionId":"1124492","versionStart":"2009-02-14","versionEnd":"2999-12-31","quote":"Behalve in de gevallen waarvoor de beroepsprocedure in artikel 146 tot en met 152 geregeld is, kan door elke belanghebbende tegen elke beslissing van de OVAM waartegen overeenkomstig dit decreet beroep openstaat, bij de Vlaamse Regering een niet-schorsend beroep worden aangetekend."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"§ 1. Het beroep wordt, op straffe van niet-ontvankelijkheid, ingediend met een aangetekende brief of afgegeven tegen ontvangstbewijs binnen een termijn van dertig dagen na de kennisgeving van de beslissing van de OVAM overeenkomstig de bepalingen van dit decreet."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"Bij het beroepschrift wordt, op straffe van onontvankelijkheid, een afschrift van de bestreden beslissing gevoegd."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"De Vlaamse Regering kan bepalen welke andere documenten, op straffe van onontvankelijkheid, bij het beroepschrift moeten worden gevoegd."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-a237270a7b9f6297d0ff84d7","versionId":"1329939","versionStart":"2019-04-01","quote":"§ 2. De kennisgevingen, meldingen, verzendingen en procedures in het kader van dit decreet en zijn uitvoeringsbesluiten, bepaald door de Vlaamse Regering, kunnen digitaal gebeuren of verlopen conform de regels die de Vlaamse Regering vaststelt."},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"§ 1. Behoudens andersluidende bepaling gaan de termijnen, vermeld in dit decreet, in :"},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"1° in geval van kennisgeving bij een ter post aangetekende brief met ontvangstbewijs, op de eerste dag die volgt op de dag waarop de brief aangeboden werd op de woonplaats, dan wel op de maatschappelijke of administratieve zetel van de geadresseerde;"},{"id":"e9","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"2° in geval van kennisgeving bij aangetekende brief of bij gewone brief, op de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst;"},{"id":"e10","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"3° in geval van afgifte tegen ontvangstbewijs, op de dag na de datum van het ontvangstbewijs."},{"id":"e11","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag."}],"actor":{"text":"Any interested party (alle belanghebbenden), such as the person OVAM pointed to its remediation duty.","evidenceIds":["e1","e2"]},"action":{"text":"May lodge an appeal with the Flemish Government against OVAM's decision under art. 11, second paragraph (pointing out the duty and setting a term), in accordance with arts. 153 to 155.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The appeal is lodged by registered letter or delivered against a receipt, and a copy of the contested decision is attached, each on pain of inadmissibility.","evidenceIds":["e3","e4"]},{"text":"Other documents the Flemish Government prescribes must also be attached, on pain of inadmissibility (art. 154, § 1, second paragraph); whether such implementing rules exist was not read and is unknown.","evidenceIds":["e5"]},{"text":"Art. 4, § 2 allows notifications, communications and procedures under the decree and its implementing orders, as determined by the Flemish Government, to take place digitally under rules the Flemish Government sets; whether such rules provide a digital route for this appeal was not read and is unknown.","evidenceIds":["e6"]},{"text":"The appeal is non-suspensive ('niet-schorsend').","evidenceIds":["e2"]}],"exceptions":[{"text":"Art. 153 does not apply to cases for which the appeal procedure of arts. 146 to 152 is laid down.","evidenceIds":["e2"]}],"timing":[{"text":"Thirty days after notification of OVAM's decision, on pain of inadmissibility (art. 154, § 1, version from 20 August 2026).","evidenceIds":["e3"]},{"text":"Start of the term (art. 4, § 1, version from 1 April 2019, which applies to the terms in the decree unless a provision says otherwise; art. 154, § 1 sets no other start rule): where OVAM notified the decision by registered letter with acknowledgment of receipt, on the first day after the day the letter was offered at the addressee's domicile or registered or administrative seat (1°); by registered or ordinary letter, on the third working day after the day the letter was handed to the postal services, unless the addressee proves otherwise (2°); by delivery against receipt, on the day after the date of the receipt (3°); for a digital notification (art. 4, § 2) the start day is not set by art. 4, § 1 and is unknown.","evidenceIds":["e3","e7","e8","e9","e10"]},{"text":"End of the term (art. 4, § 1, last paragraph): it expires at midnight of its last day; if the last day is a Saturday, Sunday or legal holiday, it expires on the next working day.","evidenceIds":["e11"]}],"quantities":[{"text":"30 days, counted from the start day under art. 4, § 1 and extended to the next working day when the last day is a Saturday, Sunday or legal holiday.","evidenceIds":["e3","e7","e11"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability. The current Codex version quoted here (version 1329942) is dated from 1 April 2018 with the publisher end 2999-12-31; the future version from the Codex ToekomstigeArtikelVersies list (version 1429109) carries the publisher start 3000-01-01, with the publisher metadata condition 'DateToBeDeterminedByFlemishGovernment'. Its commencement is unknown; it is not presented as current law. The authentic Belgian Official Gazette text, the amending act behind the future version and any amendment after the archive date were not read.","Versions: art. 153 is quoted in its version from 14 February 2009 (Codex 1124492, publisher end 2999-12-31) and art. 154, § 1 in its version from 20 August 2026 (Codex 1548629, publisher end 2999-12-31); arts. 153-155 have future versions (Codex 1429133-1429135, start 3000-01-01) whose text is only '...'. What appeal route, if any, replaces this one once the future versions take effect is not in the archive and is unknown.","Whether art. 155, § 1 (full appeal for decisions on designating the liable person or on exemption) covers this decision, or the marginal review of art. 155, § 1, second paragraph applies, was not determined. Art. 154, § 2 and art. 155, §§ 2-3 (admissibility notice within fourteen days, decision within ninety days) are not recorded here.","The appeal (art. 153) is 'niet-schorsend' (non-suspensive): lodging it does not by itself suspend OVAM's decision.","Negative scenario: an appeal sent by ordinary mail (unless a digital route set under art. 4, § 2 applies, which was not verified), or lodged after the thirty-day term computed under art. 4, § 1 has expired, is inadmissible; and once the future versions take effect this appeal no longer exists in the decree's text. Example of the computation: a decision sent by ordinary letter handed to the post on a Monday starts the term on the Thursday (third working day, absent proof otherwise and absent a holiday), and a term whose thirtieth day is a Sunday runs to midnight of the following Monday, or later if that Monday is a legal holiday.","The removal of this appeal in the future version (commencement unknown) is recorded in lk-e02e53fb-ad1b-40e3-a139-fb5d8029bd16.","LR5 improvement 2026-12-11: added the Government's power to prescribe further documents on pain of inadmissibility (art. 154, § 1, second paragraph) and the possible digital route under art. 4, § 2 as conditions, both with their implementing rules unread.","LR5 improvement 2026-12-11: arts. 154 and 155 are archived only in their current versions from 20 August 2026 (Codex 1548629, 1548630); earlier versions are not in the archive. For a decision notified before 20 August 2026 the applicable form, term and appeal scope are unverified.","LR5 improvement 2026-12-11: the timing now applies art. 4, § 1 (version from 1 April 2019, the only archived version), quoted as evidence: the thirty days start on the day that provision sets for the mode of notification and a term ending on a Saturday, Sunday or legal holiday runs to the next working day; the negative scenario no longer counts the thirty days from the notification itself. 'Werkdag' is not defined in the passage read, and which mode OVAM uses for a given decision is a fact of the notification.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 154, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-soil-decree-2006 p-a237270a7b9f6297d0ff84d7 (cited by lk-1a606400-0e54-43f3-9350-d2153a74d1aa)

```text
§ 2. De kennisgevingen, meldingen, verzendingen en procedures in het kader van dit decreet en zijn uitvoeringsbesluiten, bepaald door de Vlaamse Regering, kunnen digitaal gebeuren of verlopen conform de regels die de Vlaamse Regering vaststelt.
```

### flemish-soil-decree-2006 p-0d1572ded0d328df61e44ef8 (cited by lk-1a606400-0e54-43f3-9350-d2153a74d1aa)

```text
De verplichting om in de gevallen, vermeld in artikel 9, met betrekking tot de verontreinigde gronden een beschrijvend bodemonderzoek en bodemsanering uit te voeren, rust op de volgende personen :
1° als op de grond waar de bodemverontreiniging tot stand is gekomen, een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de exploitant, vermeld in titel V;
2° bij gebrek aan een exploitant, of als de exploitant werd vrijgesteld van de verplichting op grond van artikel 12, § 1 : de gebruiker van de grond waar de bodemverontreiniging tot stand kwam. Als de exploitant vrijgesteld is van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de gebruiker op dat deel van de bodemverontreiniging;
3° bij gebrek aan een exploitant en gebruiker, of als de exploitant en gebruiker werden vrijgesteld van de verplichting op grond van artikel 12, § 1 : de eigenaar van de grond waar de bodemverontreiniging tot stand kwam. Als de exploitant en de gebruiker vrijgesteld zijn van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de eigenaar op dat deel van de bodemverontreiniging.
Als de zelfstandige saneringsplicht, vermeld in artikel 9, niet onverwijld wordt uitgevoerd, kan de OVAM de saneringsplichtige, vermeld in het eerste lid, wijzen op zijn zelfstandige saneringsplicht en hierbij de termijn bepalen waarbinnen het beschrijvend bodemonderzoek of de bodemsanering wordt uitgevoerd. Alle belanghebbenden kunnen tegen deze beslissing van de OVAM een beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-78dea8af94d7194f806eee93 (context by lk-1a606400-0e54-43f3-9350-d2153a74d1aa)

```text
§ 1. Een oriënterend bodemonderzoek heeft tot doel uit te maken of er duidelijke aanwijzingen zijn voor de aanwezigheid van bodemverontreiniging.
```

### flemish-soil-decree-2006 p-947cea77898d49958aee24c6 (context by lk-1a606400-0e54-43f3-9350-d2153a74d1aa)

```text
Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in artikelen 126 en 127, beroep indienen bij de Vlaamse Regering overeenkomstig artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-79fe547ed71c75817acf51e2 (cited by lk-1a606400-0e54-43f3-9350-d2153a74d1aa)

```text
Behalve in de gevallen waarvoor de beroepsprocedure in artikel 146 tot en met 152 geregeld is, kan door elke belanghebbende tegen elke beslissing van de OVAM waartegen overeenkomstig dit decreet beroep openstaat, bij de Vlaamse Regering een niet-schorsend beroep worden aangetekend.
```

### flemish-soil-decree-2006 p-60d959765e9fd812090cc1a8 (context by lk-1a606400-0e54-43f3-9350-d2153a74d1aa)

```text
Bodemsaneringswerken worden uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de voorwaarden en de termijn vermeld in het conformiteitsattest en de standaardprocedure, vastgesteld door de Vlaamse Regering op voorstel van de OVAM. Bij gebrek aan dergelijke standaardprocedure worden de bodemsaneringswerken uitgevoerd volgens een code van goede praktijk.
```

### flemish-soil-decree-2006 p-f5d0c1bcb437888ef9852571 (context by lk-1a606400-0e54-43f3-9350-d2153a74d1aa)

```text
§ 4. De uitspraak wordt op de wijze, vastgesteld krachtens artikel 51, bekendgemaakt.
```

### flemish-soil-decree-2006 p-e354834b6aef262b42c395a0 (cited by lk-1a606400-0e54-43f3-9350-d2153a74d1aa)

```text
§ 1. Het beroep wordt, op straffe van niet-ontvankelijkheid, ingediend met een aangetekende brief of afgegeven tegen ontvangstbewijs binnen een termijn van dertig dagen na de kennisgeving van de beslissing van de OVAM overeenkomstig de bepalingen van dit decreet.
Bij het beroepschrift wordt, op straffe van onontvankelijkheid, een afschrift van de bestreden beslissing gevoegd. De Vlaamse Regering kan bepalen welke andere documenten, op straffe van onontvankelijkheid, bij het beroepschrift moeten worden gevoegd.
```

### flemish-soil-decree-2006 p-4b3e197738f65128461ebd22 (context by lk-1a606400-0e54-43f3-9350-d2153a74d1aa)

```text
§ 2. Binnen een termijn van veertien dagen na ontvangst van het beroep wordt de indiener van het beroep door de Vlaamse Regering of de daartoe gemachtigde ambtenaar in kennis gesteld over de ontvankelijkheid van het beroep.
```

### flemish-soil-decree-2006 p-9be3b495b3658523159c337e (cited by lk-1a606400-0e54-43f3-9350-d2153a74d1aa)

```text
§ 1. Behoudens andersluidende bepaling gaan de termijnen, vermeld in dit decreet, in :
1° in geval van kennisgeving bij een ter post aangetekende brief met ontvangstbewijs, op de eerste dag die volgt op de dag waarop de brief aangeboden werd op de woonplaats, dan wel op de maatschappelijke of administratieve zetel van de geadresseerde;
2° in geval van kennisgeving bij aangetekende brief of bij gewone brief, op de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst;
3° in geval van afgifte tegen ontvangstbewijs, op de dag na de datum van het ontvangstbewijs.
De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag.
```

### flemish-soil-decree-2006 p-fee08f0fb91634344777a0e5 (context by lk-1a606400-0e54-43f3-9350-d2153a74d1aa)

```text
§ 6. Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in § 4 en § 5, beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikelen 153 tot en met 155.
```

