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
  "seconds": 8.6,
  "detail": "run by the remote factory executor at ada6b3aedaac72305e06c36d95709a554230a92b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.7,
  "detail": "run by the remote factory executor at ada6b3aedaac72305e06c36d95709a554230a92b"
 }
]
```

## lk-321b50e7-4590-42b1-a1cf-13bb53df0368

- inputSha256: `f5000b194ec161dfa325a58aafe2e21e2ac7df4c41f47a7c6aa730ebdd25357e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5ad147a377f2db4c0ea67b11 (context), flemish-vlarem-ii-1995/p-f289fe1ffb5ee0adb958e3b1 (cited), flemish-vlarem-ii-1995/p-af0b0f3ae797ef9bb50013eb (context), flemish-vlarem-ii-1995/p-5e16bd475214ec7e16606597 (context), flemish-vlarem-ii-1995/p-96c670cf8f08b43a3ea7fe58 (cited), flemish-vlarem-ii-1995/p-da4e59eb4615ddfcd60b4639 (context), flemish-vlarem-ii-1995/p-f6be92769453c9643f4fb0e2 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (cited), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-321b50e7-4590-42b1-a1cf-13bb53df0368","kind":"obligation","title":"VLAREM II art. 5.16.3.3, § 3, 1°-3° (version from 1 January 2026): operations on refrigeration installations or heat pumps where refrigerant may escape are done by competent refrigeration technicians; installations are maintained to EN 378 and regularly examined by a competent technician, leaks are repaired immediately followed by a new leak-tightness check, and results are entered in a register available to the supervising official; the permit may set the frequency","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f289fe1ffb5ee0adb958e3b1","versionStart":"2026-01-01","quote":"ART. 5.16.3.3. (vanaf 2026-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"1° de bewerkingen die verband houden met koelin­stallaties of warmtepompen en waarbij de mogelijkheid tot het ontsnap­pen van koelmiddel bestaat, moeten worden uitge­voerd door bevoegde koeltechnici;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"2° de nodige voorzorgen zijn getroffen opdat bij een herstel­ling, een lek, een ontsnapping via veiligheids­klep e.d., het ontsnappende koelmiddel de buurt niet kan hinderen, noch het milieu kan bezoedelen. Om de eventuele lekken tot het strik­te minimum te beper­ken worden de koelinstallaties, de warmtepompen en toebehoren onder­houden volgens de norm EN 378 of een gelijkwaardige code van goede praktijk en af­hankelijk van de gebruikswijze, regelmatig onder­zocht door een be­voegd koeltechnicus. Bij vaststellen van lekkage moeten onmiddellijk de nodige herstel­lingen worden uitgevoerd om die lekkage te verhel­pen en moet een nieuwe con­trole op lekdicht­heid worden uitgevoerd. De resultaten van deze onder­zoeken worden inge­schreven in een register dat ter inzage is van de toe­zichthou­dende ambtenaar;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"3° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen modaliteiten en de frequentie van die onderzoeken nader worden be­paald;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7f587e773f780f5c9fe9d66f","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst."}],"actor":{"text":"Operator of the refrigeration installation or heat pump and the refrigeration technicians working on it.","evidenceIds":["e2","e3","e5"]},"action":{"text":"Has refrigerant-handling operations done by competent technicians, maintains the installation to EN 378 with regular examinations, repairs detected leaks immediately with a new leak-tightness check, and records the results in a register.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Precautions are taken so that escaping refrigerant during repair, leak or relief-valve discharge does not hinder the neighbourhood or pollute the environment.","evidenceIds":["e3"]},{"text":"The environmental permit may specify the modalities and frequency of the examinations.","evidenceIds":["e4"]}],"timing":[{"text":"Leaks: repairs immediately on detection; examinations regularly depending on use. Article version from 1 January 2026.","evidenceIds":["e3","e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); article 5.16.3.3 is shown in the version 'vanaf 2026-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Article 5.16.3.3 sits in section 5.16.3 of VLAREM II, which applies to classified refrigeration installations and heat pumps (rubric 16.3 of the classification list); non-classified installations fall under chapter 6.8 (see lk-3d7bce21 and lk-14e59202), and the EU F-gas rules apply in parallel. Whether a given installation is classified was not assessed.","'Competent refrigeration technician' (bevoegde koeltechnicus) is a defined term of art. 1.1.2 (p-2a0a5d3e4559a080f3aa57ff, version 3 November 2026 to 10 December 2026, read as context): a technician designated by the operator or by the refrigeration company. For stationary installations with fluorinated greenhouse gases or ozone-depleting substances, § 1bis of the same article also requires a recognised refrigeration technician with a certificate of the matching category and a recognised refrigeration company (lk-f64d21e3-c05c-452a-a406-279fc0d93d6c); this proposition does not repeat that requirement.","For F-gas installations of 5 t CO2-eq or more, §§ 6-8 add the 14-day repair deadline, leak-loss limits and logbook (separate propositions).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-329ab7d4-00d2-4e42-ab5d-eb91b83ec40c

- inputSha256: `0f91b8bf792ebfa0949992ec98b95782dde3b6a605bf18461032638bbdfbc92e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5ad147a377f2db4c0ea67b11 (context), flemish-vlarem-ii-1995/p-f289fe1ffb5ee0adb958e3b1 (cited), flemish-vlarem-ii-1995/p-af0b0f3ae797ef9bb50013eb (context), flemish-vlarem-ii-1995/p-da4e59eb4615ddfcd60b4639 (context), flemish-vlarem-ii-1995/p-407d00c046de4acd9048f66a (cited), flemish-vlarem-ii-1995/p-b4a8094789e5e467549ffc86 (cited), flemish-vlarem-ii-1995/p-47b41c6dcc4cef7f7b796aea (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (cited), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (context), flemish-vlarem-ii-1995/p-2f1af8e59357e6c27df43349 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-329ab7d4-00d2-4e42-ab5d-eb91b83ec40c","kind":"obligation","title":"VLAREM II art. 5.16.3.3, § 6, second paragraph (version from 1 January 2026; § 5 scope, also non-classified fixed installations through art. 6.8.1.2): when a leak is found, the measures feasible under best available techniques to trace and seal it are taken as soon as possible and at the latest within fourteen days; new refrigerant may be added only after the defect is repaired and a competent refrigeration technician has checked leak-tightness, and a new leak-tightness check follows within one month after the repair but not on the repair day","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f289fe1ffb5ee0adb958e3b1","versionStart":"2026-01-01","quote":"ART. 5.16.3.3. (vanaf 2026-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-407d00c046de4acd9048f66a","versionStart":"2026-01-01","quote":"§ 5. De bepalingen van de hiernavolgende paragrafen van dit artikel zijn van toepassing op koelinstallaties of warmtepompen met een nomi­nale koelmiddelinhoud van 3 kg of meer die gebruik maken van ozon­afbrekende stoffen en op koelinstallaties of warmtepompen die gefluoreerde broeikasgassen bevatten met een nominale koelmiddelinhoud van 5 ton CO2-equivalent of meer."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-407d00c046de4acd9048f66a","versionStart":"2026-01-01","quote":"De bepalingen van de hiernavolgende paragrafen van dit artikel zijn niet van toepassing op hermetisch afgesloten koelinstallaties of warmtepompen die gefluoreerde broeikasgassen bevatten met een nominale koelmiddelinhoud van minder dan 10 ton CO2-equivalent of ozonlaagafbrekende stoffen bevatten met een nominale koelmiddelinhoud van minder dan 6 kg mits dergelijke installaties als hermetisch afgesloten zijn geëtiketteerd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4a8094789e5e467549ffc86","versionStart":"2026-01-01","quote":"Bij vaststelling van lekkage worden zo snel mogelijk en uiterlijk binnen de veertien dagen na de vaststelling de nodige maatregelen genomen die overeenkomstig de beste beschikbare technieken haalbaar zijn, om het lek op te sporen en te dichten. Nieuw koelmiddel mag pas bijgevuld worden nadat het defect verholpen is en een bevoegde koeltechnicus een controle op lekdichtheid heeft uitgevoerd. Een nieuwe controle op lekdichtheid wordt uitgevoerd binnen een maand na de herstelling maar niet op de dag van de herstelling zelf."}],"actor":{"text":"Operator of a refrigeration installation or heat pump within the § 5 scope; the paragraph is worded in the passive voice and names no other addressee.","evidenceIds":["e2"]},"action":{"text":"After a leak is found, take the feasible measures to trace and seal it within fourteen days at the latest; refill only after repair and a leak-tightness check by a competent refrigeration technician; have a new leak-tightness check done within one month after the repair, not on the repair day itself.","evidenceIds":["e6"]},"conditions":[{"text":"Within the § 5 scope: refrigeration installations or heat pumps with a nominal charge of 3 kg or more of ozone-depleting substances, or containing fluorinated greenhouse gases with a nominal charge of 5 tonnes CO2-equivalent or more.","evidenceIds":["e2"]},{"text":"Art. 6.8.1.2 makes §§ 4 to 8 of art. 5.16.3.3 apply also to fixed non-classified refrigeration installations and heat pumps using fluorinated greenhouse gases or ozone-depleting substances; chapter 6.8 does not apply to hermetically sealed refrigeration systems with an installed motive power of 500 W or less.","evidenceIds":["e4","e5"]},{"text":"Triggered by the finding of a leak (vaststelling van lekkage).","evidenceIds":["e6"]}],"exceptions":[{"text":"Not applicable to hermetically sealed installations labelled as such holding fluorinated greenhouse gases below 10 tonnes CO2-equivalent or ozone-depleting substances below 6 kg (§ 5, second sentence).","evidenceIds":["e3"]}],"timing":[{"text":"Tracing and sealing as soon as possible and at the latest within fourteen days after the finding; refill only after repair and check; follow-up check within one month after the repair, not on the repair day. Article version from 1 January 2026.","evidenceIds":["e6","e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.16.3.3 in the version 'vanaf 2026-01-01'. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) shows art. 5.16.3.3 still in the version from 1 January 2026 with §§ 5 to 8 word for word the same, and art. 6.8.1.2 unchanged since 26 November 2022. Later amendments and the Belgian Official Gazette text were not verified.","Art. 5.16.3.3 sits in section 5.16.3 of VLAREM II (Part 5, conditions for classified installations); art. 6.8.1.2 (stated in lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd) extends the paragraph to fixed non-classified installations. Whether a given installation is classified was not assessed. The EU F-gas rules (Regulation (EU) 2024/573) apply in parallel and are not restated here.","Who counts as a 'bevoegde koeltechnicus' follows from the recognition rules (art. 5.16.3.3, § 1bis, lk-f64d21e3-c05c-452a-a406-279fc0d93d6c; art. 6.8.1.1, lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69) and is not restated here. The EU leak-check and repair rules of Regulation (EU) 2024/573 apply in parallel and were not compared.","LR5 improvement 2026-12-16: split from the compound record lk-68f85964-85b2-47c2-a1dc-4609a8572c8a, which two blind Opus initial reviews (run-lr5-opus-w16-b729-a and -b, package lp-b72945b5900f23e72b6e526a) found joining independently triggered duties; this record states the leak repair within fourteen days, refilling only after repair and a leak-tightness check, and the follow-up check within one month (art. 5.16.3.3, § 6, second paragraph). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-68f85964-85b2-47c2-a1dc-4609a8572c8a","evidenceIds":["e1"],"note":"Atomic successor: the leak repair within fourteen days, refilling only after repair and a leak-tightness check, and the follow-up check within one month (art. 5.16.3.3, § 6, second paragraph)."}]}
```

## lk-3cafab6c-90ac-4aef-88d0-c70ead473425

- inputSha256: `61812607c602c555b92984d819531a5ccc1cf73c6a6cd66e87b35563cd30e854`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5ad147a377f2db4c0ea67b11 (context), flemish-vlarem-ii-1995/p-f289fe1ffb5ee0adb958e3b1 (cited), flemish-vlarem-ii-1995/p-af0b0f3ae797ef9bb50013eb (context), flemish-vlarem-ii-1995/p-96c670cf8f08b43a3ea7fe58 (context), flemish-vlarem-ii-1995/p-da4e59eb4615ddfcd60b4639 (cited), flemish-vlarem-ii-1995/p-407d00c046de4acd9048f66a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3cafab6c-90ac-4aef-88d0-c70ead473425","kind":"obligation","title":"VLAREM II art. 5.16.3.3, § 4 (version from 1 January 2026): on definitive decommissioning of a refrigeration installation or heat pump the refrigerant is removed within one month; on decommissioning or repairs requiring draining, competent refrigeration technicians recover it with suitable equipment into dedicated, marked containers","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f289fe1ffb5ee0adb958e3b1","versionStart":"2026-01-01","quote":"ART. 5.16.3.3. (vanaf 2026-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da4e59eb4615ddfcd60b4639","versionStart":"2026-01-01","quote":"§ 4. Terugwinning van koelmiddelen: bij definitieve buitenbedrijfstelling moet het koelmid­del binnen de maand worden verwijderd. Bij buiten­be­drijfstelling of bij herstellingen waarbij het koel­mid­del moet worden afge­tapt, moet het koelmiddel met doelmatige appa­ratuur door be­voegde koeltech­nici worden opgevan­gen in speciaal daarvoor bestem­de en gemarkeerde recipi­nten."}],"actor":{"text":"Operator of the refrigeration installation or heat pump and the competent refrigeration technicians.","evidenceIds":["e2"]},"action":{"text":"Removes the refrigerant within a month of definitive decommissioning and has refrigerant drained for decommissioning or repair recovered by competent technicians into dedicated marked containers.","evidenceIds":["e2"]},"timing":[{"text":"Within one month of definitive decommissioning. Article version from 1 January 2026.","evidenceIds":["e2","e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); article 5.16.3.3 is shown in the version 'vanaf 2026-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Article 5.16.3.3 sits in section 5.16.3 of VLAREM II, which applies to classified refrigeration installations and heat pumps (rubric 16.3 of the classification list); non-classified installations fall under chapter 6.8 (see lk-3d7bce21 and lk-14e59202), and the EU F-gas rules apply in parallel. Whether a given installation is classified was not assessed.","'Competent refrigeration technician' (bevoegde koeltechnicus) is a defined term of art. 1.1.2 (p-2a0a5d3e4559a080f3aa57ff, version 3 November 2026 to 10 December 2026, read as context): a technician designated by the operator or by the refrigeration company. For stationary installations with fluorinated greenhouse gases or ozone-depleting substances, § 1bis of the same article also requires a recognised refrigeration technician with a certificate of the matching category and a recognised refrigeration company (lk-f64d21e3-c05c-452a-a406-279fc0d93d6c); this proposition does not repeat that requirement.","Relevant for renovation and demolition works where existing installations are removed. The passage contains soft hyphens and the source spelling 'recipi­nten'; the quote keeps both.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-94773bfd-06e6-45ec-9a88-d008cbffba75

- inputSha256: `f97218b6196fb3abd95a18037923e9f7b1a539a3c2a633acce3dcfe61684825d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5ad147a377f2db4c0ea67b11 (context), flemish-vlarem-ii-1995/p-f289fe1ffb5ee0adb958e3b1 (cited), flemish-vlarem-ii-1995/p-af0b0f3ae797ef9bb50013eb (context), flemish-vlarem-ii-1995/p-da4e59eb4615ddfcd60b4639 (context), flemish-vlarem-ii-1995/p-407d00c046de4acd9048f66a (cited), flemish-vlarem-ii-1995/p-b4a8094789e5e467549ffc86 (cited), flemish-vlarem-ii-1995/p-47b41c6dcc4cef7f7b796aea (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (cited), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (context), flemish-vlarem-ii-1995/p-2f1af8e59357e6c27df43349 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-94773bfd-06e6-45ec-9a88-d008cbffba75","kind":"obligation","title":"VLAREM II art. 5.16.3.3, § 6, first paragraph (version from 1 January 2026; § 5 scope, also non-classified fixed installations through art. 6.8.1.2): for refrigeration installations or heat pumps with 3 kg or more of ozone-depleting substances or 5 t CO2-eq or more of fluorinated greenhouse gases (labelled hermetically sealed installations under 10 t CO2-eq or 6 kg excluded), all measures feasible under best available techniques are taken to limit the relative leak loss as far as possible and in any case to at most 5 % per calendar year, and the relative leak loss is calculated after each refill and recorded in the installation logbook","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f289fe1ffb5ee0adb958e3b1","versionStart":"2026-01-01","quote":"ART. 5.16.3.3. (vanaf 2026-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-407d00c046de4acd9048f66a","versionStart":"2026-01-01","quote":"§ 5. De bepalingen van de hiernavolgende paragrafen van dit artikel zijn van toepassing op koelinstallaties of warmtepompen met een nomi­nale koelmiddelinhoud van 3 kg of meer die gebruik maken van ozon­afbrekende stoffen en op koelinstallaties of warmtepompen die gefluoreerde broeikasgassen bevatten met een nominale koelmiddelinhoud van 5 ton CO2-equivalent of meer."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-407d00c046de4acd9048f66a","versionStart":"2026-01-01","quote":"De bepalingen van de hiernavolgende paragrafen van dit artikel zijn niet van toepassing op hermetisch afgesloten koelinstallaties of warmtepompen die gefluoreerde broeikasgassen bevatten met een nominale koelmiddelinhoud van minder dan 10 ton CO2-equivalent of ozonlaagafbrekende stoffen bevatten met een nominale koelmiddelinhoud van minder dan 6 kg mits dergelijke installaties als hermetisch afgesloten zijn geëtiketteerd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4a8094789e5e467549ffc86","versionStart":"2026-01-01","quote":"Alle maatregelen die overeenkomstig de beste beschikbare technieken haalbaar zijn, worden genomen om het relatief lekverlies zoveel mogelijk en in elk geval tot maximaal 5% per kalenderjaar te beperken. Het relatief lekverlies wordt na elke bijvulling van een koelinstallatie of warmtepomp berekend en genoteerd in het installatiegebonden logboek."}],"actor":{"text":"Operator of a refrigeration installation or heat pump within the § 5 scope; the paragraph is worded in the passive voice and names no other addressee.","evidenceIds":["e2"]},"action":{"text":"Take all measures feasible under best available techniques to keep the relative leak loss as low as possible and at most 5 % per calendar year; calculate the relative leak loss after each refill and record it in the installation logbook.","evidenceIds":["e6"]},"conditions":[{"text":"Within the § 5 scope: refrigeration installations or heat pumps with a nominal charge of 3 kg or more of ozone-depleting substances, or containing fluorinated greenhouse gases with a nominal charge of 5 tonnes CO2-equivalent or more.","evidenceIds":["e2"]},{"text":"Art. 6.8.1.2 makes §§ 4 to 8 of art. 5.16.3.3 apply also to fixed non-classified refrigeration installations and heat pumps using fluorinated greenhouse gases or ozone-depleting substances; chapter 6.8 does not apply to hermetically sealed refrigeration systems with an installed motive power of 500 W or less.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Not applicable to hermetically sealed installations labelled as such holding fluorinated greenhouse gases below 10 tonnes CO2-equivalent or ozone-depleting substances below 6 kg (§ 5, second sentence).","evidenceIds":["e3"]}],"timing":[{"text":"Calculation and logbook entry after each refill; limit measured per calendar year. Article version from 1 January 2026.","evidenceIds":["e6","e1"]}],"quantities":[{"text":"Maximum relative leak loss 5 % per calendar year; scope thresholds 3 kg ODS and 5 t CO2-eq F-gas; hermetic exclusion under 10 t CO2-eq or 6 kg.","evidenceIds":["e6","e2","e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.16.3.3 in the version 'vanaf 2026-01-01'. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) shows art. 5.16.3.3 still in the version from 1 January 2026 with §§ 5 to 8 word for word the same, and art. 6.8.1.2 unchanged since 26 November 2022. Later amendments and the Belgian Official Gazette text were not verified.","Art. 5.16.3.3 sits in section 5.16.3 of VLAREM II (Part 5, conditions for classified installations); art. 6.8.1.2 (stated in lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd) extends the paragraph to fixed non-classified installations. Whether a given installation is classified was not assessed. The EU F-gas rules (Regulation (EU) 2024/573) apply in parallel and are not restated here.","The relative leak loss is entered in the logbook of § 8, 2° (stated in the § 8 successors of lk-d3995bd6-89c7-472d-8cc4-736711bbdc88). VLAREL art. 53/7, 4° gives the recognised refrigeration company a parallel check after each top-up (lk-a455b0e3-ff92-4e13-aa33-3eec9a48195a). How 'relative leak loss' is calculated is not defined in this paragraph and is not claimed here.","LR5 improvement 2026-12-16: split from the compound record lk-68f85964-85b2-47c2-a1dc-4609a8572c8a, which two blind Opus initial reviews (run-lr5-opus-w16-b729-a and -b, package lp-b72945b5900f23e72b6e526a) found joining independently triggered duties; this record states the 5 % annual relative leak-loss limit and its calculation and logbook entry after each refill (art. 5.16.3.3, § 6, first paragraph). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-68f85964-85b2-47c2-a1dc-4609a8572c8a","evidenceIds":["e1"],"note":"Atomic successor: the 5 % annual relative leak-loss limit and its calculation and logbook entry after each refill (art. 5.16.3.3, § 6, first paragraph)."}]}
```

## lk-a39656b6-d500-42d6-a17d-cf01b3edb331

- inputSha256: `d514c48c92da02fc23b43538fcb1224e4d20cfe1eef9b6e0b5e6e24d70ea3b68`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4a30d9fa6b37e3d2e557c4bb (context), flemish-vlarem-ii-1995/p-48da6d7684e6d9148a1ac489 (cited), flemish-vlarem-ii-1995/p-1d26ed08da7f0a08e7467395 (context), flemish-vlarem-ii-1995/p-c182050bb3640efd971fe15b (context), flemish-vlarem-ii-1995/p-228c51de6098f1e0fd848cdf (cited), flemish-vlarem-ii-1995/p-aedfe179f8a73d4d1123c944 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a39656b6-d500-42d6-a17d-cf01b3edb331","kind":"definition","title":"VLAREM II art. 1.1.2, definitions for work on installations with fluorinated greenhouse gases or ozone-depleting substances (section 4.4.8, chapters 5.15, 5.16 and 6.8; version from 3 November 2026 to 10 December 2026): 'installation' is joining two or more pieces of equipment or circuits containing or designed for such gases to assemble a system where it will be operated, completing a circuit whether or not it is filled afterwards; maintenance, repair, decommissioning and recovery are defined; a refrigeration installation includes air-conditioning installations and heat pumps that contain a refrigeration system","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-48da6d7684e6d9148a1ac489","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"ART. 1.1.2. (vanaf 2026-11-03 tot 2026-12-10)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-228c51de6098f1e0fd848cdf","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"DEFINITIES WERKZAAMHEDEN AAN BEPAALDE INSTALLATIES MET GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN (HOOFDSTUK 4.4 (AFDELING 4.4.8), HOOFDSTUK 5.2 (ARTIKEL 5.2.2.5.2, § 9), HOOFDSTUK 5.15 (ARTIKEL 5.15.0.8), HOOFDSTUK 5.16 (ARTIKEL 5.16.3.3, § 1BIS) EN HOOFDSTUK 6.8 (ARTIKEL 6.8.1.1 EN AFDELING 6.8.2 TOT EN MET 6.8.6)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-228c51de6098f1e0fd848cdf","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"1° \"installatie\" : het samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, om een systeem te monteren op de plaats waar het zal worden geëxploiteerd, dat met zich meebrengt dat gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-228c51de6098f1e0fd848cdf","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"2° \"onderhoud\" : alle activiteiten, met uitsluiting van terugwinning en controles op lekken als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen, die met zich brengen dat de circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, worden geopend, namelijk het toevoegen aan het systeem van gefluoreerde broeikasgassen, het verwijderen van een of meer onderdelen van het circuit of de apparatuur, het opnieuw monteren van twee of meer onderdelen van het circuit of de apparatuur, alsook het repareren van lekkages;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-228c51de6098f1e0fd848cdf","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"3° \"reparatie\" : het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of nodig hebben voor de werking ervan, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;\n4° \"buitendienststelling\" : het definitieve stilleggen en buiten werking of gebruik stellen van een product of deel van de apparatuur dat gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat;\n5° \"terugwinning\" : het verzamelen en opslaan van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit producten, waaronder houders, en apparatuur gedurende het onderhoud, dan wel voorafgaand aan de verwijdering van de producten of de apparatuur;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-228c51de6098f1e0fd848cdf","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"6° \"koelinstallatie\" : het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem. Het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;"}],"actor":{"text":"HVAC, refrigeration and heat-pump installers and their technicians doing installation, maintenance, repair, decommissioning or recovery on equipment with fluorinated greenhouse gases or ozone-depleting substances.","evidenceIds":["e2","e3"]},"action":{"text":"Applies the VLAREM II meaning of installation (assembling a system on the place of operation by joining gas-carrying parts to complete a circuit, filled or not), maintenance (activities opening the circuits, other than recovery and leak checks), repair, decommissioning (final shutdown) and recovery (collecting and storing the gases during maintenance or before disposal).","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"A refrigeration installation covers all parts and devices needed for a refrigeration system, including air-conditioning installations and heat pumps that contain a refrigeration system.","evidenceIds":["e6"]}],"timing":[{"text":"The archived heading shows the definitions of art. 1.1.2 in the version applicable from 3 November 2026 to 10 December 2026.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…). Art. 1.1.2 is shown in its version 'vanaf 2026-11-03 tot 2026-12-10', which ends on 10 December 2026. The archive holds no later version of the article's consolidated text: this copy was saved with the versions in force on 6 December 2026. It does hold the two decrees that amend art. 1.1.2 next. Art. 1 of the Flemish government decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026 under its art. 42) replaces only the air-quality definitions headed 'LUCHTVERONTREINIGING: MILIEUKWALITEITSNORMEN EN BELEIDSTAKEN (DEEL 2)'. Art. 2, 4° to 14°, of the decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, in force 12 December 2026 under its art. 100) changes only the definitions on fugitive VOC emissions. Neither touches the definition quoted here, so on the archived texts its wording is expected to stay the same from 11 December 2026. That later consolidated version was not read, so re-read the definition in it before any use; other amendments were not verified.","Definitions only; who may do this work (recognised refrigeration technicians and companies) is in VLAREM II art. 6.8.1.1 and VLAREL (see lk-3d7bce21-…, lk-253a81e8-…) and in Regulation (EU) 2024/573. The 'onderhoud' line is long and was quoted in full; its cross-references to Regulation (EU) No 517/2014 may be outdated after Regulation (EU) 2024/573 and were not checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-a455b0e3-ff92-4e13-aa33-3eec9a48195a

- inputSha256: `e8d11154ae624a46cc4194f1ad771c602b7b09a6abc59b0acd907cf583bd7489`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-2c390905117a6255981c1902 (context), flemish-vlarel-2010/p-5b20cf43ad91d55180370518 (cited), flemish-vlarel-2010/p-4e30776d889927fab9d82cd4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a455b0e3-ff92-4e13-aa33-3eec9a48195a","kind":"obligation","title":"VLAREL art. 53/7, 4° (wording from 26 November 2022): after every top-up the recognised refrigeration company checks whether the maximum relative leak loss of VLAREM II arts. 5.16.3.3, § 6, and 6.8.1.2 was exceeded; if it was and measures are needed, it informs at least the owner or manager in writing of the leak found and proposes measures to take","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"4° gaat na iedere bijvulling na of het maximaal relatief lekverlies, vermeld in artikel 5.16.3.3, § 6, en artikel 6.8.1.2 van titel II van het VLAREM, niet overschreden werd."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"Als blijkt dat het maximaal relatief lekverlies overschreden is en maatregelen moeten worden getroffen, brengt het koeltechnisch bedrijf ten minste de eigenaar of beheerder schriftelijk op de hoogte van de vastgestelde lekkage en formuleert het een voorstel van te nemen maatregelen;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"3° houdt de volgende zaken ten minste vijf jaar bij :\na) per exploitant en per koelinstallatie of warmtepomp : de registraties, vermeld in punt 2° ;\nb) de hoeveelheid gefluoreerde broeikasgassen die werden aangekocht met vermelding van de datum van aankoop en de naam van de leverancier;\nc) de hoeveelheid gefluoreerde broeikasgassen en ozonlaagafbrekende stoffen die werden afgevoerd met vermelding van de datum van afvoer, de naam van de vervoerder en de bestemming van die koelmiddelen;\nd) de schriftelijke meldingen over het overschrijden van het maximaal relatief lekverlies als vermeld in punt 4° ;"}],"actor":{"text":"A recognised refrigeration company (art. 6, 7°, b)).","evidenceIds":["e1"]},"action":{"text":"After each top-up, check whether the maximum relative leak loss was exceeded; if so and measures are needed, notify at least the owner or manager in writing of the leak and propose measures.","evidenceIds":["e1","e2"]},"timing":[{"text":"The check is made after every top-up; the written notice is one of the records kept for at least five years.","evidenceIds":["e1","e3"]}],"limitations":["The maximum relative leak-loss values are in VLAREM II arts. 5.16.3.3, § 6, and 6.8.1.2, not in VLAREL; they were not read here.","VLAREL sets no deadline for the written notice; 'as soon as found' is not stated.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-ab06291e-62fb-4c21-a646-8309e070764b

- inputSha256: `b0274d2f2a6dd3613b194bf7db313c4f40d7b0996d84a4b3df0eef7eebf3bf87`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-47b41c6dcc4cef7f7b796aea (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (cited), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-25d840d888a8c364ddafb12a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-778907386ee56bb7f3ba5602 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-bd9fc0bd814ac47b5978dc66 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-50e04f7371e59ac42b4124d5 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-086da9c2894b8eb6b5934cb3 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-01afb5af31d38be8da93c559 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-59d3933244af80437ad06d9b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-51bbddf11ef40c0360f1cb2d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-814a94a09a6922dd4e00b772 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ab06291e-62fb-4c21-a646-8309e070764b","kind":"prohibition","title":"VLAREM II art. 6.8.1.2, second subparagraph (Part 6, chapter 6.8, section 6.8.1; wording from 26 November 2022, unchanged in the Codex copy of 13 December 2026): for fixed refrigeration installations and heat pumps using fluorinated greenhouse gases or ozone-depleting substances that are not classified establishments, using or holding chlorofluorocarbons and halons for refrigeration installations and heat pumps is prohibited; hermetically sealed systems of 500 W or less installed motive power are excluded from the chapter","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"Het is verboden chloorfluorkoolstoffen en halonen aan te wenden in of voorhanden te houden voor koelinstallaties en warmtepompen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-778907386ee56bb7f3ba5602","versionStart":"2022-11-26","quote":"Het is verboden chloorfluorkoolstoffen en halonen aan te wenden in of voorhanden te houden voor koelinstallaties en warmtepompen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-086da9c2894b8eb6b5934cb3","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"HOOFDSTUK 6.8. NIET INGEDEELDE INSTALLATIES MET BETREKKING TOT GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"Afdeling 6.8.1. Niet-ingedeelde stationaire koelinstallaties"},{"sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"[en warmtepompen (ing. BVR 24 juni 2022, art. 39, I: 26 november 2022)]","id":"e7"}],"actor":{"text":"Persons using or holding chlorofluorocarbons or halons for fixed (stationary) refrigeration installations and heat pumps with fluorinated greenhouse gases or ozone-depleting substances that are not classified establishments (Part 6, section 6.8.1). The prohibition is worded impersonally and names no specific addressee.","evidenceIds":["e1","e2","e4","e6"]},"action":{"text":"Do not use or hold chlorofluorocarbons (CFCs) or halons for refrigeration installations and heat pumps.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Applies to fixed refrigeration installations and heat pumps using fluorinated greenhouse gases or ozone-depleting substances, within Part 6 (environmental conditions for non-classified establishments), chapter 6.8 and section 6.8.1 (non-classified stationary refrigeration installations and heat pumps).","evidenceIds":["e1","e4","e5","e6"]}],"exceptions":[{"text":"The chapter does not apply to hermetically sealed refrigeration systems with installed motive power of 500 W or less.","evidenceIds":["e1"]}],"timing":[{"text":"Wording of art. 6.8.1.2 in force from 26 November 2022. Heat pumps were added to the heading of section 6.8.1 by the government decree of 24 June 2022, art. 39, from 26 November 2022; the section was inserted by the government decree of 18 March 2016, art. 165, from 5 September 2016. The earlier wording of art. 6.8.1.2 and any transitional rule for heat pumps installed before 26 November 2022 are not archived and stay unknown.","evidenceIds":["e1","e6","e7"]}],"quantities":[{"text":"Exclusion threshold: 500 W installed motive power.","evidenceIds":["e1"]}],"limitations":["Scope: the article sits in Part 6 of VLAREM II (non-classified establishments), chapter 6.8, section 6.8.1. A refrigeration installation or heat pump that is a classified establishment falls under Part 5, art. 5.16.3.3, instead; whether a given installation is classified depends on the classification list (subrubric 16.3), which was not read for this record. The CFC and halon ban for classified installations, with its own exceptions, is stated in lk-afa05220-3ab1-4013-8382-6fa8b1e06d93 (art. 5.16.3.3, § 1).","The other rules of art. 6.8.1.2 are stated separately: the pre-commissioning duty under EN 378 in lk-7f2f0cab-1e65-4283-b610-ae50d6195315 and the application of conditions of art. 5.16.3.3 in lk-d21f2907-e579-4274-b4ee-6bf044251d45. The work reserved to recognised refrigeration technicians under art. 6.8.1.1 is stated in lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69.","Regulation (EU) 2024/590 on ozone-depleting substances and Regulation (EU) 2024/573 on fluorinated greenhouse gases were not read for this record; their effect on these installations is not stated here.","Archived Codex Vlaanderen consolidations of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…, and flemish-vlarem-ii-1995-codex-2026-12-13, SHA-256 7745d8da…), plain text without version IDs; the article heading gives 26 November 2022 as the start date of the archived wording of art. 6.8.1.2, and the 13 December 2026 table of contents shows it still in that version. The part, chapter and section headings come from that table of contents. Earlier wordings of art. 6.8.1.2 are not archived and later amendments were not verified against the Belgian Official Gazette.","LR5 improvement 2026-12-16: split from lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd after the MAJOR ATOMICITY finding of both blind Opus final reviews of package lp-67babae5559c7b8e22039ece (sessions run-lr5-opus-w16-g6-fa and -fb): kept only the CFC and halon prohibition of the second subparagraph, with the section scope, the 500 W chapter exclusion and the date on which heat pumps were added; the EN 378 duty and the cross-application of art. 5.16.3.3 went to their own successors.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd","evidenceIds":["e2"],"note":"Atomic successor: the CFC and halon prohibition of art. 6.8.1.2, second subparagraph."}]}
```

## lk-bf4834ea-d6cb-43e1-8a66-6d5e78e386db

- inputSha256: `9fcada004d149f596f562004c67529f05564006e3ef513b683b5b9aeaeed58f3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995-codex-2026-12-13/p-4c991a069bd967bd2ba75c67 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-f42711f05f4679c5faac87a0 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-0e01702574341aa8190530a2 (context), flemish-vlarem-ii-1995/p-dc0441e31a57ebdf7cfb59b3 (context), flemish-vlarem-ii-1995/p-cc02c977cf5ad294cfc2ca20 (cited), flemish-vlarem-ii-1995/p-e1bce604a095c9d9da21b6d6 (context), flemish-vlarem-ii-1995/p-16c9e0023593f4500d38f76d (cited), flemish-vlarem-ii-1995/p-1c8b3578ede7a198e7bdfb3b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf4834ea-d6cb-43e1-8a66-6d5e78e386db","kind":"obligation","title":"VLAREM II art. 5.2.2.5bis.2, first paragraph (version from 1 October 2019; subsection 5.2.2.5bis, installations storing and treating waste electrical and electronic equipment): gases in equipment that deplete the ozone layer or have a global warming potential above 15, such as in insulation foam and cooling circuits, are adequately removed and treated, and ozone-depleting gases are treated in accordance with Regulation (EC) No 1005/2009","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-f42711f05f4679c5faac87a0","quote":"Subafdeling 5.2.2.5bis. Inrichtingen voor het opslaan en behandelen van afgedankte elektrische en elektronische apparaten, batterijen en accu's (ing. BVR 3 mei 2019, art. 51, I: 1 oktober 2019)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cc02c977cf5ad294cfc2ca20","versionStart":"2019-10-01","quote":"wordt niet-herbruikbare afgedankte elektrische of elektronische apparatuur op de volgende wijze verwerkt:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16c9e0023593f4500d38f76d","versionStart":"2019-10-01","quote":"De gassen uit apparatuur die de ozonlaag aantasten of een aardopwarmingspotentieel van meer dan 15 GWP hebben, zoals in isolatieschuim en koelcircuits, worden adequaat verwijderd en behandeld. Gassen die de ozonlaag aantasten, worden behandeld conform verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen."}],"actor":{"text":"Operator of an installation for storing and treating waste electrical and electronic equipment (subsection 5.2.2.5bis of VLAREM II).","evidenceIds":["e1","e2"]},"action":{"text":"Remove and treat adequately the gases in the equipment that deplete the ozone layer or have a GWP above 15 (for example in insulation foam and cooling circuits); treat ozone-depleting gases in accordance with Regulation (EC) No 1005/2009.","evidenceIds":["e3"]},"conditions":[{"text":"Applies in the processing of non-reusable waste electrical and electronic equipment in an installation of subsection 5.2.2.5bis.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Article version from 1 October 2019.","evidenceIds":["e3"]}],"quantities":[{"text":"Gases with a global warming potential above 15.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen plain-text VLAREM II (flemish-vlarem-ii-1995), art. 5.2.2.5bis.2 in the version 'vanaf 2019-10-01'. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) lists art. 5.2.2.5bis.2 still from 1 October 2019 with the same wording. Later amendments and the Belgian Official Gazette text were not verified.","Subsection 5.2.2.5bis covers installations for storing and treating waste electrical and electronic equipment, batteries and accumulators (classified installations, Part 5). Relevance to a construction company is low: only where it operates such an installation. Work on customers' refrigeration installations is governed by art. 5.16.3.3, § 1bis (lk-f64d21e3-c05c-452a-a406-279fc0d93d6c) and art. 6.8.1.1 (lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69).","The paragraph still cites Regulation (EC) No 1005/2009; whether it was replaced (the wave notes name Regulation (EU) 2024/590) could not be verified because that regulation is not archived, so the current reference stays unknown. 'Adequately' is not defined in this paragraph.","LR5 improvement 2026-12-16: split from the compound record lk-68a804fd-da5e-4a1a-88ae-6ed31cb2199e, which two blind Opus initial reviews (run-lr5-opus-w16-b729-a and -b, package lp-b72945b5900f23e72b6e526a) found joining independently triggered duties; this record states the WEEE operator's duty to remove and treat ozone-depleting and high-GWP gases (art. 5.2.2.5bis.2, first paragraph). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-68a804fd-da5e-4a1a-88ae-6ed31cb2199e","evidenceIds":["e1"],"note":"Atomic successor: the WEEE operator's duty to remove and treat ozone-depleting and high-GWP gases (art. 5.2.2.5bis.2, first paragraph)."}]}
```

## lk-d89a8541-85ce-4798-be44-40a4ed608cc7

- inputSha256: `5c99500e22410425d92fb6eda33fef1993e7490bf8ad36065a83608e91b96eb6`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-2c390905117a6255981c1902 (cited), flemish-vlarel-2010/p-5b20cf43ad91d55180370518 (cited), flemish-vlarel-2010/p-4e30776d889927fab9d82cd4 (context), flemish-vlarel-2010/p-f7f08c3ed3758e785c6f3f9b (context), flemish-vlarel-2010/p-16e9d3ca9cba3292df37f583 (cited), flemish-vlarel-2010/p-ee93d5869b05ba42c4aeac54 (cited), flemish-vlarel-2010/p-8dd661c83759ed039a3bf548 (context), flemish-vlarel-2010/p-91d68568c345d21405d3046f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d89a8541-85ce-4798-be44-40a4ed608cc7","kind":"obligation","title":"VLAREL art. 53/7, 5° to 9°, with annex 21 (wording from 26 November 2022 and 1 October 2019): a recognised refrigeration company shows its equipment on request, ensures that its refrigeration technicians have during recognition-bound work the needed equipment, including calibrated measuring equipment and at least the annex 21 minimum equipment per certificate category (manifold, refrigerant recovery unit, certified cylinders, two-stage vacuum pump, scale, electronic leak detector of at least 5 g/year sensitivity, and others), prevents or minimises leaks, arranges recycling, reclamation or destruction of gases, and informs its staff about new technologies and new relevant environmental legislation on refrigeration installations and heat pumps","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"5° toont op verzoek het materiaal dat gebruikt wordt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"6° zorgt ervoor dat de koeltechnicus gedurende de erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen over de nodige apparatuur, instrumenten en materialen beschikt. Die apparatuur bevat gekalibreerde meetapparatuur en ten minste het materiaal, vermeld in bijlage 21, die bij dit besluit is gevoegd;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"7° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"8° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"9° licht het betrokken personeel in over nieuwe technologieën en nieuwe relevante milieuwetgeving met betrekking tot koelinstallaties en warmtepompen;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"manifold met soepele verbindingen | X | X | X"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"recuperatiegroep voor koelmiddelen waarbij na het overpompen een druk van 0,5 bar absoluut wordt bereikt | X | X | X"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"elektronische lekdetector met een lekdetectiegevoeligheid van ten minste 5 g/jaar | X | X | | X"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"tweetrapsvacuümpomp | X | X"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"weegschaal met een aanwijsnauwkeurigheid van minimaal 0,01 kg voor koelmiddelcilinders met een inhoud aan koelmiddel die kleiner is dan 30 kg, met een aanwijsnauwkeurigheid van minimaal 0,1 kg voor koelmiddelcilinders met een koelmiddelinhoud die groter is dan of gelijk is aan 30 kg, en met een minimale aanwijsnauwkeurigheid van 0,3% van de koelmiddelinhoud van de koelmiddelcilinder voor koelmiddelcilinders met een inhoud vanaf 300 kg"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :"}],"actor":{"text":"A recognised refrigeration company (art. 6, 7°, b)).","evidenceIds":["e11"]},"action":{"text":"Show equipment on request; make sure each refrigeration technician has the needed equipment, instruments and materials during recognition-bound work, including calibrated measuring equipment and at least the annex 21 list; prevent or minimise leaks; arrange recycling, reclamation or destruction; inform staff about new technologies and relevant environmental legislation.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Annex 21 sets the minimum equipment per certificate category in a table (columns for categories I to IV), for example a manifold with flexible connections, a refrigerant recovery unit reaching 0.5 bar absolute, a two-stage vacuum pump and an electronic leak detector.","evidenceIds":["e6","e7","e8","e9"]}],"quantities":[{"text":"Leak detector sensitivity at least 5 g/year; scale reading accuracy at least 0.01 kg for cylinders holding less than 30 kg of refrigerant (0.1 kg from 30 kg; 0.3% from 300 kg).","evidenceIds":["e8","e10"]}],"limitations":["The annex 21 table is extracted as plain text with 'X' columns; which item applies to which category must be read from the original table layout, which the extraction may not keep exactly.","No frequency for informing staff is set.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-dc34dd42-4d3f-4b91-b47b-e68423449d53

- inputSha256: `dcd252361d0c338a2679c8cbe6bd601422de10ce91b5d8d1f1d4a3f95a69eaed`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995-codex-2026-12-13/p-4c991a069bd967bd2ba75c67 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-f42711f05f4679c5faac87a0 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-0e01702574341aa8190530a2 (context), flemish-vlarem-ii-1995/p-dc0441e31a57ebdf7cfb59b3 (context), flemish-vlarem-ii-1995/p-cc02c977cf5ad294cfc2ca20 (cited), flemish-vlarem-ii-1995/p-e1bce604a095c9d9da21b6d6 (context), flemish-vlarem-ii-1995/p-16c9e0023593f4500d38f76d (cited), flemish-vlarem-ii-1995/p-1c8b3578ede7a198e7bdfb3b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc34dd42-4d3f-4b91-b47b-e68423449d53","kind":"obligation","title":"VLAREM II art. 5.2.2.5bis.2, second paragraph (version from 1 October 2019; subsection 5.2.2.5bis, installations storing and treating waste electrical and electronic equipment): insulation material containing ozone-depleting substances or fluorinated greenhouse gases is freed of those substances with a closed degassing system in an installation permitted for that purpose","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-f42711f05f4679c5faac87a0","quote":"Subafdeling 5.2.2.5bis. Inrichtingen voor het opslaan en behandelen van afgedankte elektrische en elektronische apparaten, batterijen en accu's (ing. BVR 3 mei 2019, art. 51, I: 1 oktober 2019)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cc02c977cf5ad294cfc2ca20","versionStart":"2019-10-01","quote":"wordt niet-herbruikbare afgedankte elektrische of elektronische apparatuur op de volgende wijze verwerkt:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16c9e0023593f4500d38f76d","versionStart":"2019-10-01","quote":"Het isolatiemateriaal dat ozonlaagafbrekende stoffen of gefluoreerde broeikasgassen bevat, wordt met een gesloten ontgassingssysteem ontdaan van die stoffen in een inrichting, die daarvoor vergund is."}],"actor":{"text":"Operator of an installation for storing and treating waste electrical and electronic equipment (subsection 5.2.2.5bis of VLAREM II).","evidenceIds":["e1","e2"]},"action":{"text":"Degas insulation material containing ozone-depleting substances or fluorinated greenhouse gases with a closed degassing system, in an installation permitted for that purpose.","evidenceIds":["e3"]},"conditions":[{"text":"Applies in the processing of non-reusable waste electrical and electronic equipment in an installation of subsection 5.2.2.5bis.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Article version from 1 October 2019.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen plain-text VLAREM II (flemish-vlarem-ii-1995), art. 5.2.2.5bis.2 in the version 'vanaf 2019-10-01'. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) lists art. 5.2.2.5bis.2 still from 1 October 2019 with the same wording. Later amendments and the Belgian Official Gazette text were not verified.","Subsection 5.2.2.5bis covers installations for storing and treating waste electrical and electronic equipment, batteries and accumulators (classified installations, Part 5). Relevance to a construction company is low: only where it operates such an installation. Work on customers' refrigeration installations is governed by art. 5.16.3.3, § 1bis (lk-f64d21e3-c05c-452a-a406-279fc0d93d6c) and art. 6.8.1.1 (lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69).","Which permit makes an installation 'vergund' for degassing is not stated in this paragraph and was not checked.","LR5 improvement 2026-12-16: split from the compound record lk-68a804fd-da5e-4a1a-88ae-6ed31cb2199e, which two blind Opus initial reviews (run-lr5-opus-w16-b729-a and -b, package lp-b72945b5900f23e72b6e526a) found joining independently triggered duties; this record states the degassing of insulation material with a closed system in a permitted installation (art. 5.2.2.5bis.2, second paragraph). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-68a804fd-da5e-4a1a-88ae-6ed31cb2199e","evidenceIds":["e1"],"note":"Atomic successor: the degassing of insulation material with a closed system in a permitted installation (art. 5.2.2.5bis.2, second paragraph)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-5ad147a377f2db4c0ea67b11 (context by lk-321b50e7-4590-42b1-a1cf-13bb53df0368, lk-329ab7d4-00d2-4e42-ab5d-eb91b83ec40c, lk-3cafab6c-90ac-4aef-88d0-c70ead473425, lk-94773bfd-06e6-45ec-9a88-d008cbffba75)

```text
§ 5. Voor de jaren waarin de BKG-installatie uitgesloten is van het EU-ETS geldt de verplichting, vermeld in paragraaf 1, niet. Ook voor de BKG-installaties, vermeld in rubriek 2.3.4.4 van de indelingslijst geldt de verplichting, vermeld in paragraaf 1, niet.
```

### flemish-vlarem-ii-1995 p-f289fe1ffb5ee0adb958e3b1 (cited by lk-321b50e7-4590-42b1-a1cf-13bb53df0368, lk-329ab7d4-00d2-4e42-ab5d-eb91b83ec40c, lk-3cafab6c-90ac-4aef-88d0-c70ead473425, lk-94773bfd-06e6-45ec-9a88-d008cbffba75)

```text
ART. 5.16.3.3. (vanaf 2026-01-01)
Koelinstallaties en warmtepompen
```

### flemish-vlarem-ii-1995 p-af0b0f3ae797ef9bb50013eb (context by lk-321b50e7-4590-42b1-a1cf-13bb53df0368, lk-329ab7d4-00d2-4e42-ab5d-eb91b83ec40c, lk-3cafab6c-90ac-4aef-88d0-c70ead473425, lk-94773bfd-06e6-45ec-9a88-d008cbffba75)

```text
§ 1. Het aanwenden van chloorfluorkoolstoffen en halonen in of voorhanden houden ervan ten behoeve van koelinstallaties en warmtepompen is verboden. Dit verbod geldt niet voor chloorfluorkoolstoffen aanwezig in hermetisch gesloten koelsystemen met een geïnstalleerde drijf­kracht van 500W of minder.
```

### flemish-vlarem-ii-1995 p-5e16bd475214ec7e16606597 (context by lk-321b50e7-4590-42b1-a1cf-13bb53df0368)

```text
§ 2. De bouw en opstelling van koelinstallaties en warmtepompen:
1° de exploitant houdt een attest ter beschikking van de toe­zichthoudende ambtenaar dat is opgesteld door de constructeur of een milieudeskundige in de discipline toestellen onder druk of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat:
a) iedere installatie die werkt onder een absolute gasdruk van meer dan 100 kPa met goed gevolg de volgende beproevingen heeft ondergaan:
aard van de beproeving | beproevingsdruk
- op mechanische sterkte van: - gegoten onderdelen - andere dan gegoten onderdelen - op het gehele systeem na installatie | >= 1,5 x p >= 1,5 x p >= 1,5 x p
Onder p moet hierbij verstaan worden de maxima­le werkdruk, namelijk de druk die niet mag wor­den overschre­den, noch in werking, noch bij stil­stand van de installatie, reke­ning hou­dend met de hoe­veel­heid niet-condenseer­bare gassen, de ont­dooi­methode, de hoogst mogelijke temperatuur die in het systeem kan optreden zowel bij werking als bij stilstand of moge­lijke andere factoren;
b) de constructie van de druktoestellen beant­woordt aan een erkende norm zoals CEN, ASME, CO­DAP, AD merkblatt BS5500, Kema of elke andere gelijk­waardige norm;
c) de installaties, met inbegrip van de leidingen, koppelin­gen, en alle andere onderdelen die koel­mid­del bevatten zijn gebouwd volgens een erkende code van goede praktijk zoals bij­voorbeeld de EN-378 of een gelijkwaardige code van goede prak­tijk;
d) voor de samengestelde delen van de installatie die voorge­monteerd werden bij de fabrikant (mono­bloc-syste­men) wordt een attest opgemaakt door bevoegde deskundigen, in opdracht van de fabrikant, waaruit blijkt dat die delen aan de hier­boven vermel­de voorwaarden voldoen of dat ze voldoen aan een, in een van de landen van de Europese Gemeen­schap, erkende code of norm;
2° het in het eerste lid bedoelde attest is niet vereist voor de kleine installaties, namelijk installaties waar­van de no­minale koelmiddelinhoud minder bedraagt dan:
a) voor installaties met een koelmiddel dat geen gevarenpictogram GHS02, GHS06 of GHS07 draagt:
1) met een thermostatisch of elektronisch expan­sie­ventiel: 10 kg;
2) met een capillair expansiesysteem: 3 kg;
b) voor installaties met een koelmiddel dat in geval van ern­stige lekkage in het koelsysteem schade voor de gezondheid (gevarenpictogram GHS07) kan ople­veren of dat, vermengd met lucht, brandbaar of explosief met een onderste explosiegrens van 3,5 % (V/V) of hoger is, zoals dichlooretheen, ethyl­chloride, me­thylchlori­de, me­thyleenchloride en methylformiaat: 2,5 kg;
c) voor installaties met een koelmiddel dat in geval van ern­stige lekkage in het koelmiddelsysteem gevaar voor ernstige vergiftiging (gevarenpictogram GHS06) kan opleveren of dat, vermengd met lucht, brand­baar of explosief met een onderste ex­plosie­grens lager dan 3,5 % (V/V) is, zoals bu­taan, et­haan, etheen, isobu­taan, propaan, propeen en zwa­veldi­oxyde: 1 kg;
3° het attest, vermeld in het eerste lid, is niet vereist voor installaties die beantwoorden aan de voorwaarden, vermeld in de volgende besluiten:
a) het koninklijk besluit van 21 april 2016 betreffende het op de markt brengen van elektrisch materiaal;
b) het koninklijk besluit van 12 augustus 2008 betreffende het op de markt brengen van machines;
c) het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur of het koninklijk besluit van 11 juli 2016 betreffende het op de markt aanbieden van drukapparatuur;
4° de handelingen, voorafgaand aan de ingebruik­name van een koelinstallatie of een warmtepomp, moeten gebeuren con­form de bepalingen van de norm EN 378 of een ge­lijkwaar­dige code van goede praktijk.
```

### flemish-vlarem-ii-1995 p-96c670cf8f08b43a3ea7fe58 (cited by lk-321b50e7-4590-42b1-a1cf-13bb53df0368, lk-3cafab6c-90ac-4aef-88d0-c70ead473425)

```text
§ 3. Onderhoud:
1° de bewerkingen die verband houden met koelin­stallaties of warmtepompen en waarbij de mogelijkheid tot het ontsnap­pen van koelmiddel bestaat, moeten worden uitge­voerd door bevoegde koeltechnici;
2° de nodige voorzorgen zijn getroffen opdat bij een herstel­ling, een lek, een ontsnapping via veiligheids­klep e.d., het ontsnappende koelmiddel de buurt niet kan hinderen, noch het milieu kan bezoedelen. Om de eventuele lekken tot het strik­te minimum te beper­ken worden de koelinstallaties, de warmtepompen en toebehoren onder­houden volgens de norm EN 378 of een gelijkwaardige code van goede praktijk en af­hankelijk van de gebruikswijze, regelmatig onder­zocht door een be­voegd koeltechnicus. Bij vaststellen van lekkage moeten onmiddellijk de nodige herstel­lingen worden uitgevoerd om die lekkage te verhel­pen en moet een nieuwe con­trole op lekdicht­heid worden uitgevoerd. De resultaten van deze onder­zoeken worden inge­schreven in een register dat ter inzage is van de toe­zichthou­dende ambtenaar;
3° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen modaliteiten en de frequentie van die onderzoeken nader worden be­paald;
4° Dit punt voorziet in de gedeeltelijke omzetting van richtlijn 2010/31/EU van het Europees Parlement en de Raad van 19 mei 2010 betreffende de energieprestatie van gebouwen. De toegankelijke delen van een airconditioningsysteem of een gecombineerd airconditioning- en ventilatiesysteem met een nominaal vermogen van meer dan 70 kW worden iedere vijf jaar gekeurd door een erkende airco-energiedeskundige als vermeld in artikel 6, 1°, f), van het VLAREL. Een nieuw airconditioningsysteem of gecombineerd airconditioning- en ventilatiesysteem dat geplaatst wordt in of bij een gebouw waar na de plaatsing van het nieuwe systeem meer dan 70 kW nominaal vermogen aanwezig is, wordt binnen twaalf maanden na de inbedrijfstelling een eerste keer gekeurd. De keuring omvat een beoordeling van het rendement en de dimensionering van het airconditioningsysteem vergeleken met de koelingsbehoeften van het gebouw en, in voorkomend geval, rekening houdend met het vermogen van het airconditioningsysteem om zijn prestaties onder gemiddelde werkingsomstandigheden te optimaliseren. De elementen waaruit de keuring bestaat zijn opgenomen in bijlage 5.16.8. De Vlaamse minister, bevoegd voor de energie, kan bijlage 5.16.8 aanvullen of wijzigen. Het keuringsverslag bevat minstens het resultaat van de keuring, en ook aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gekeurde systeem. De exploitant bezorgt een duplicaat van het keuringsverslag aan de eigenaar van het gebouw. De exploitant en de eigenaar van het gebouw houden het keuringsverslag ten minste vijf jaar ter beschikking van de toezichthouder. De keuring is niet verplicht voor:
a) airconditioningsystemen die onder een overeengekomen energieprestatiecriterium of een contractuele regeling vallen waarin een niveau van energie-efficiëntieverbetering is vermeld;
b) airconditioningsystemen die worden beheerd door een nutsbedrijf- of netwerkexploitant en daarom aan prestatiemonitoringsmaatregelen aan de systeemzijde zijn onderworpen;
c) niet-residentiële gebouwen met een of meer airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen die voorzien zijn van gebouwautomatiserings- en controlesystemen als vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009.
Het eerste lid voorziet in de gedeeltelijke omzetting van richtlijn 2002/91/EG van het Europees Parlement en de Raad van 16 december 2002 betreffende de energieprestaties van gebouwen.
In de gevallen, vermeld in het eerste lid, 4°, a) en b), moet de aanpak hetzelfde globale resultaat opleveren als de keuring. De airconditioningsystemen moeten worden onderworpen aan een regelmatige beoordeling. De Vlaamse minister, bevoegd voor de energie, kan de nadere regels vaststellen om na te gaan of aan deze voorwaarde is voldaan.
```

### flemish-vlarem-ii-1995 p-da4e59eb4615ddfcd60b4639 (cited by lk-321b50e7-4590-42b1-a1cf-13bb53df0368, lk-329ab7d4-00d2-4e42-ab5d-eb91b83ec40c, lk-3cafab6c-90ac-4aef-88d0-c70ead473425, lk-94773bfd-06e6-45ec-9a88-d008cbffba75)

```text
§ 4. Terugwinning van koelmiddelen: bij definitieve buitenbedrijfstelling moet het koelmid­del binnen de maand worden verwijderd. Bij buiten­be­drijfstelling of bij herstellingen waarbij het koel­mid­del moet worden afge­tapt, moet het koelmiddel met doelmatige appa­ratuur door be­voegde koeltech­nici worden opgevan­gen in speciaal daarvoor bestem­de en gemarkeerde recipi­nten.
```

### flemish-vlarem-ii-1995 p-f6be92769453c9643f4fb0e2 (context by lk-321b50e7-4590-42b1-a1cf-13bb53df0368)

```text
ART. 5.15.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 15 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (cited by lk-321b50e7-4590-42b1-a1cf-13bb53df0368)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (context by lk-321b50e7-4590-42b1-a1cf-13bb53df0368)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-vlarem-ii-1995 p-407d00c046de4acd9048f66a (cited by lk-329ab7d4-00d2-4e42-ab5d-eb91b83ec40c, lk-3cafab6c-90ac-4aef-88d0-c70ead473425, lk-94773bfd-06e6-45ec-9a88-d008cbffba75)

```text
§ 5. De bepalingen van de hiernavolgende paragrafen van dit artikel zijn van toepassing op koelinstallaties of warmtepompen met een nomi­nale koelmiddelinhoud van 3 kg of meer die gebruik maken van ozon­afbrekende stoffen en op koelinstallaties of warmtepompen die gefluoreerde broeikasgassen bevatten met een nominale koelmiddelinhoud van 5 ton CO2-equivalent of meer. De bepalingen van de hiernavolgende paragrafen van dit artikel zijn niet van toepassing op hermetisch afgesloten koelinstallaties of warmtepompen die gefluoreerde broeikasgassen bevatten met een nominale koelmiddelinhoud van minder dan 10 ton CO2-equivalent of ozonlaagafbrekende stoffen bevatten met een nominale koelmiddelinhoud van minder dan 6 kg mits dergelijke installaties als hermetisch afgesloten zijn geëtiketteerd.
```

### flemish-vlarem-ii-1995 p-b4a8094789e5e467549ffc86 (cited by lk-329ab7d4-00d2-4e42-ab5d-eb91b83ec40c, lk-94773bfd-06e6-45ec-9a88-d008cbffba75)

```text
§6. Relatief lekverlies
Alle maatregelen die overeenkomstig de beste beschikbare technieken haalbaar zijn, worden genomen om het relatief lekverlies zoveel mogelijk en in elk geval tot maximaal 5% per kalenderjaar te beperken. Het relatief lekverlies wordt na elke bijvulling van een koelinstallatie of warmtepomp berekend en genoteerd in het installatiegebonden logboek.
Bij vaststelling van lekkage worden zo snel mogelijk en uiterlijk binnen de veertien dagen na de vaststelling de nodige maatregelen genomen die overeenkomstig de beste beschikbare technieken haalbaar zijn, om het lek op te sporen en te dichten. Nieuw koelmiddel mag pas bijgevuld worden nadat het defect verholpen is en een bevoegde koeltechnicus een controle op lekdichtheid heeft uitgevoerd. Een nieuwe controle op lekdichtheid wordt uitgevoerd binnen een maand na de herstelling maar niet op de dag van de herstelling zelf.
Als het relatief lekverlies gedurende twee opeenvolgende kalenderjaren telkens meer dan 10% bedraagt, wordt de installatie binnen twaalf maanden na de vaststelling buiten bedrijf gesteld en wordt dat binnen de veertien dagen na de vaststelling schriftelijk per brief of per e-mail gemeld aan de afdeling, bevoegd voor milieuhandhaving. Op basis van een gemotiveerde aanvraag kan de afdeling, bevoegd voor milieuhandhaving, een afwijking op de buitenbedrijfstelling van de koelinstallatie of de warmtepomp goedkeuren. Die aanvraag bevat minstens een rapport van een bevoegde koeltechnicus waaruit blijkt dat de lekkage niet te wijten is aan de ouderdom of aan een verkeerde werking van de installatie. In het voormelde rapport worden de maatregelen beschreven die genomen werden om de lekken op te sporen en te dichten. Als om redenen van technische complexiteit die vervanging binnen twaalf maanden niet mogelijk is, wordt de termijn voor vervanging zo kort mogelijk gehouden. De eventuele verlenging van de termijn moet goedgekeurd worden door de afdeling, bevoegd voor milieuhandhaving.
Als aan koelinstallaties of warmtepompen met een nominale koelmiddelinhoud van meer dan 30 kg het relatief lekverlies meer dan 100% bedraagt, wordt dat binnen de veertien dagen na de vaststelling schriftelijk per brief of per e-mail gemeld aan de afdeling, bevoegd voor milieuhandhaving.
```

### flemish-vlarem-ii-1995 p-47b41c6dcc4cef7f7b796aea (context by lk-329ab7d4-00d2-4e42-ab5d-eb91b83ec40c, lk-94773bfd-06e6-45ec-9a88-d008cbffba75, lk-ab06291e-62fb-4c21-a646-8309e070764b)

```text
ART 6.8.1.1. (vanaf 2022-11-26)
De volgende werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° controles op lekkage van koelinstallaties of warmtepompen als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen.
Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen is het bedrijf waar de koeltechnicus werkt, erkend als koeltechnisch bedrijf als vermeld in artikel 6, 7°, b), van het VLAREL.
Het eerste lid is niet van toepassing, wat stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is van een certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal twee jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als koeltechnicus voor de betreffende categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is niet van toepassing op een persoon die de werkzaamheden uitvoert aan koelinstallaties of warmtepompen die gefluoreerde broeikasgassen maar geen ozonlaagafbrekende stoffen bevatten, en die voldoet aan de voorwaarde, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat.
Het eerste lid is niet van toepassing op een persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties of warmtepompen met een nominale koelmiddelinhoud van minder dan drie kilogram, op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift. De opleiding behandelt ten minste de onderwerpen, vermeld in de bijlage bij uitvoeringsverordening (EU) 2015/2067, over de terugwinning van ozonlaagafbrekende stoffen. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs daarvan voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995 p-9d383e2397d2f6602ebad21a (cited by lk-329ab7d4-00d2-4e42-ab5d-eb91b83ec40c, lk-94773bfd-06e6-45ec-9a88-d008cbffba75, lk-ab06291e-62fb-4c21-a646-8309e070764b)

```text
ART 6.8.1.2. (vanaf 2022-11-26)
Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder.
Het is verboden chloorfluorkoolstoffen en halonen aan te wenden in of voorhanden te houden voor koelinstallaties en warmtepompen.
De handelingen, voorafgaand aan de ingebruikname van een koelinstallatie of een warmtepomp, worden uitgevoerd conform de bepalingen van de norm EN 378 of een gelijkwaardige code van goede praktijk.
De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel.
```

### flemish-vlarem-ii-1995 p-36e238dc91ad289c98f8ff58 (context by lk-329ab7d4-00d2-4e42-ab5d-eb91b83ec40c, lk-94773bfd-06e6-45ec-9a88-d008cbffba75, lk-ab06291e-62fb-4c21-a646-8309e070764b)

```text
ART 6.13.1.1. (vanaf 2022-12-12)
Dit hoofdstuk is van toepassing op de volgende inrichtingen:
1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;
2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;
3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;
4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;
5° vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven.
```

### flemish-vlarem-ii-1995 p-2f1af8e59357e6c27df43349 (context by lk-329ab7d4-00d2-4e42-ab5d-eb91b83ec40c, lk-94773bfd-06e6-45ec-9a88-d008cbffba75)

```text
§ 7. De periodieke lekdichtheidscontrole moet voldoen aan de volgende vereisten :
1° als bij de controles, vermeld in artikel 23 van Verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006 en Verordening (EG) nr. 1516/2007 van de Commissie van 19 december 2007 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van basisvoorschriften inzake controle op lekkage van stationaire koel-, klimaatregelings- en warmtepompapparatuur die bepaalde gefluoreerde broeikasgassen bevat, het vermoeden van lekkage bestaat, moet de controle uitgevoerd worden met lekdetectieapparatuur die geschikt is voor het betreffende koelmiddel en met een detectiegrens van ten minste 5 g per jaar, onder een lichte overdruk ten opzichte van de normale bedrijfsdruk;
2° zowel een gedetailleerde beschrijving als de resultaten en bevindingen van die controles moeten met vermelding van de datum in het logboek worden geregistreerd.
```

### flemish-vlarem-ii-1995 p-4a30d9fa6b37e3d2e557c4bb (context by lk-a39656b6-d500-42d6-a17d-cf01b3edb331)

```text
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | O
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | O
45.16. | De bewerking en verwerking, behalve het uitsluitend verpakken, van de volgende grondstoffen, al dan niet eerder bewerkt of onbewerkt, voor de fabricage van levensmiddelen of voeder van :
1° | uitsluitend dierlijke grondstoffen (andere dan uitsluitend melk) met een productiecapaciteit van meer dan 75 ton per dag eindproducten | 1 | M,X | A | M1 | O,S
2° | uitsluitend plantaardige grondstoffen met een productiecapaciteit van meer dan:
a) 300 ton per dag eindproducten | 1 | M,X | A | M1 | O,S
b) 600 ton per dag eindproducten als de installatie gedurende een periode van niet meer dan 90 opeenvolgende dagen in om het even welk jaar in bedrijf is | 1 | M,X | A | M1 | O,S
3° | dierlijke en plantaardige grondstoffen, zowel in gecombineerde als in afzonderlijke producten. Deze rubriek is van toepassing indien de productiecapaciteit in ton per dag één van de volgende drempels overschrijdt: | 1 | X | A
- 75 als A gelijk is aan of hoger is dan 10,
- [300- (22,5 x A)] in alle andere gevallen, waarin "A" het aandeel dierlijk materiaal is (in gewichtspercentage) van de productiecapaciteit in eindproducten. De verpakking is niet inbegrepen in het eindgewicht van het product. Deze onderafdeling is niet van toepassing als de grondstof uitsluitend melk is. (voetnoot C zie achteraan bijlage 1)
45.17. | [...]
45.18. | dierlijke bijproducten als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen De bewerking en verwerking van dierlijke mest vallen onder de toepassing van rubriek 28.3. Voor de toepassing van deze subrubriek gelden de bepalingen conform de verordening dierlijke bijproducten en de uitvoerende verordening (EU) nr. 142/2011.
1° | op- en overslag van dierlijke bijproducten | 3
2° | opslag en activiteiten van:
| a) | categorie 3-materiaal | 2 | G,T
| b) | categorie 2-materiaal | 1 | G,M,T | B | M2
| c) | categorie 1-materiaal | 1 | G,M,T | A | M2
[RP1]Hoe verhoudt zich dit tot de installatie?
```

### flemish-vlarem-ii-1995 p-48da6d7684e6d9148a1ac489 (cited by lk-a39656b6-d500-42d6-a17d-cf01b3edb331)

```text
ART. 1.1.2. (vanaf 2026-11-03 tot 2026-12-10)
Tenzij het in dit besluit andersluidend is bepaald, zijn de definities, vermeld in artikel 2 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, ook van toepassing in dit besluit.
Voor de toepassing van dit besluit gelden bijkomend de hierna opgenomen definities. Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen.
DEFINITIES ALGEMEEN
- decreet van 25 april 2014 : het decreet van 25 april 2014 betreffende de omgevingsvergunning.
- "verontreinigingsfactoren": vaste stoffen, vloeistoffen, gassen, micro-organismen, energievormen zoals warmte, stralingen, licht, geluid en andere trillingen;
- "immissie": de wijziging van de aanwezigheid van verontreinigingsfactoren in atmosfeer, bodem of water rond één of meer bronnen van verontreiniging ten gevolge van emissie uit deze bron of bronnen;
- "waterwingebied" en "beschermingszone type I, II en III": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;
- "bijlage 2B": lijst 2B van bijlage 2 bij Titel I van het VLAREM
- "bijlage 2C": lijst 2C van bijlage 2 bij Titel I van het VLAREM
- "code van goede praktijk": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap.
Worden in elk geval beschouwd als code van goede praktijk:
a. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,
b. de Belgische normen,
c. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),
d. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),
e. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),
f. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,
g. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;
in geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;
```

### flemish-vlarem-ii-1995 p-1d26ed08da7f0a08e7467395 (context by lk-a39656b6-d500-42d6-a17d-cf01b3edb331)

```text
- "Milieutechnische eenheid": verschillende ingedeelde inrichtingen, met inbegrip van hun exploitatieterrein en de overige onroerende goederen waarmee zij verbonden zijn, die als een geheel moeten worden beschouwd met het oog op het beoordelen van het nadeel dat zij kunnen berokkenen aan mens of milieu.
Een gegeven dat kan wijzen op de aanwezigheid van een milieutechnische eenheid is de onderlinge geografische, materiële of operationele samenhang van inrichtingen, die gepaard gaat met een relatieve afscheiding van het geheel van deze inrichtingen ten opzichte van andere inrichtingen.
Het feit dat verschillende inrichtingen een verschillend eigendomsstatuut hebben, belet niet dat zij een milieutechnische eenheid kunnen vormen.
- "bestaande ingedeelde inrichting": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:
- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;
- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;
- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;
- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn.
- "nieuwe ingedeelde inrichting":
```

### flemish-vlarem-ii-1995 p-c182050bb3640efd971fe15b (context by lk-a39656b6-d500-42d6-a17d-cf01b3edb331)

```text
a) lokaal van een gebouw waar personen kunnen verblijven, zoals lokalen van woningen, scholen, crèches, ziekenhuizen, rust- en verzorgingstehuizen;
b) bedrijfsruimte waar werknemers zich regelmatig bevinden;
c) speelplaatsen van scholen;
20° enkelvoudig SAR : het specifieke absorptietempo van een vast opgestelde zendantenne. Het specifieke absorptietempo is de hoeveelheid elektromagnetische energie die per tijdseenheid en per massa wordt geabsorbeerd.
21° operator: de uitbater van de frequentie die een vaste of tijdelijk opgestelde zendantenne gebruikt;
22° straalverbindingen: point-to-point-microgolfantennes die een smalle bundel elektromagnetische straling uitzenden en ontvangen met duidelijke en onbelemmerde zichtlijnen tussen beide uiteinden van een transmissiepad of verbinding.
23° Hgem, 30 min: gemiddelde (RMS) magnetische veldsterkte over een willekeurige periode van dertig minuten, uitgedrukt in A/m;
24° kennisgeving: overzicht van de technische gegevens en locaties van de vast opgestelde zendantennes dat voldoet aan de bepalingen van artikel 6.10.2.2bis voor een operator.
DEFINITIES WINDTURBINES (afdeling 5.20.6)
1° « slagschaduw » :
schaduw die afkomstig is van een bewegende rotor van een windturbine als de intensiteit van het ingestraalde zonlicht hoger is dan 120 W/m2 op een vlak loodrecht op de invalsrichting van de zon;
2° « verwachte slagschaduw » :
het aantal uren slagschaduw dat aan de hand van de aannames, vermeld in punt F14 van de toelichtingsbijlage bij de aanvraag van een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit, vervat in bijlage 4B van titel I van het VLAREM, verwacht mag worden;
3° « effectieve slagschaduw » :
het aantal uur slagschaduw dat effectief ter hoogte van een relevant slagschaduwgevoelig object opgetreden is, bepaald op basis van metingen of bepaald uit het logboek van de turbines;
4° « slagschaduwgevoelig object » :
een binnenruimte waar slagschaduw van windturbines hinder kan veroorzaken;
5° « slagschaduwkalender » :
een overzicht waarin voor elke dag van een jaar de tijdsspanne met de astronomisch maximaal mogelijke slagschaduwduur weergegeven wordt;
6° "tiphoogte" : masthoogte, vermeerderd met de helft van de rotordiameter.
```

### flemish-vlarem-ii-1995 p-228c51de6098f1e0fd848cdf (cited by lk-a39656b6-d500-42d6-a17d-cf01b3edb331)

```text
DEFINITIES WERKZAAMHEDEN AAN BEPAALDE INSTALLATIES MET GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN (HOOFDSTUK 4.4 (AFDELING 4.4.8), HOOFDSTUK 5.2 (ARTIKEL 5.2.2.5.2, § 9), HOOFDSTUK 5.15 (ARTIKEL 5.15.0.8), HOOFDSTUK 5.16 (ARTIKEL 5.16.3.3, § 1BIS) EN HOOFDSTUK 6.8 (ARTIKEL 6.8.1.1 EN AFDELING 6.8.2 TOT EN MET 6.8.6)
1° "installatie" : het samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, om een systeem te monteren op de plaats waar het zal worden geëxploiteerd, dat met zich meebrengt dat gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
2° "onderhoud" : alle activiteiten, met uitsluiting van terugwinning en controles op lekken als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen, die met zich brengen dat de circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, worden geopend, namelijk het toevoegen aan het systeem van gefluoreerde broeikasgassen, het verwijderen van een of meer onderdelen van het circuit of de apparatuur, het opnieuw monteren van twee of meer onderdelen van het circuit of de apparatuur, alsook het repareren van lekkages;
3° "reparatie" : het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of nodig hebben voor de werking ervan, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
4° "buitendienststelling" : het definitieve stilleggen en buiten werking of gebruik stellen van een product of deel van de apparatuur dat gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat;
5° "terugwinning" : het verzamelen en opslaan van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit producten, waaronder houders, en apparatuur gedurende het onderhoud, dan wel voorafgaand aan de verwijdering van de producten of de apparatuur;
6° "koelinstallatie" : het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem. Het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
7° "brandbeveiligingsapparatuur" : de apparatuur en de systemen die worden gebruikt bij brandbeveiligings- en brandblustoepassingen. Brandblussers maken hier ook deel van uit;
8° "elektrische schakelinrichtingen" : schakeltoestellen en combinaties daarvan met de bijbehorende controle-, meet-, beschermings- en reguleringsapparatuur, en samenstellingen van dergelijke toestellen en apparatuur met de bijbehorende koppelingen, accessoires, behuizingen en ondersteunende structuren, die bedoeld zijn voor gebruik in verband met het opwekken, het overbrengen, de distributie en de omzetting van elektrische energie;
9° koelwagen: een motorvoertuig met een gewicht van meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
10° koelaanhangwagen: een voertuig dat bestemd en gebouwd is om door een vrachtwagen of een trekker te worden gesleept, primair om goederen te vervoeren en dat met een koeleenheid is uitgerust.
DEFINITIES HOUT (Hoofdstuk 5.19)
1° direct verwarmde droger: een droger waarbij hete gassen, afkomstig van een stookinstallatie of enige andere bron, in rechtstreeks contact staan met de te drogen deeltjes, strengen of vezels. Het drogen gebeurt door convectie;
2° indirect verwarmde droger: een droger waarbij het drogen uitsluitend wordt bereikt door stralings- en geleidingswarmte;
3° hybride verwarmde droger: indirect verwarmde droger waarbij een beperkt deel warme gassen van de verbrandingsinstallatie rechtstreeks over de deeltjes, strengen of vezels gevoerd wordt om de waterdamp af te voeren;
4° type droger: ofwel direct verwarmde, ofwel indirect verwarmde, ofwel hybride verwarmde droger;
5° bestaande droger: de som van alle types drogers van de inrichting die vóór 28 december 2002 zijn vergund en waarbij de som van de individuele capaciteiten bepalend is voor de capaciteitscategorie;
6° nieuwe droger: de individuele drooginstallatie die op of na 28 december 2002 is vergund en waarbij de individuele capaciteit bepalend is voor de capaciteitscategorie.
DEFINITIES MAGNETISCHE VELDEN VAN HOOGSPANNINGSVERBINDINGEN (hoofdstuk 2.18 en 6.14)
1° hoogspanningsverbindingen: de bovengrondse leidingen voor elektriciteit met een nominale spanning van 30 kV of hoger of de ondergrondse kabels voor elektriciteit met een nominale spanning van 30 kV of hoger.
```

### flemish-vlarem-ii-1995 p-aedfe179f8a73d4d1123c944 (context by lk-a39656b6-d500-42d6-a17d-cf01b3edb331)

```text
ART. 1.2.2.2. (vanaf 2026-11-03)
```

### flemish-vlarel-2010 p-2c390905117a6255981c1902 (cited by lk-a455b0e3-ff92-4e13-aa33-3eec9a48195a, lk-d89a8541-85ce-4798-be44-40a4ed608cc7)

```text
ART 53/7. (vanaf 2022-11-26)
Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :
1° zorgt ervoor dat erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uitgevoerd worden door personeel dat beschikt over een erkenning als koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7° ;
2° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de stationaire koelinstallatie of de warmtepomp die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat en noteert dit, als dat van toepassing is, in het installatiegebonden logboek :
a) bij de initiële installatie of een aanpassing van de installatie waardoor de nominale koelmiddelinhoud of het type koelmiddel wijzigt :
1) de nominale koelmiddelinhoud, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent;
2) het type koelmiddel;
3) indien bij de installatie gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden : de vermelding hiervan en de naam en het adres van het recyclage- of regeneratiebedrijf;
4) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de initiële installatie of de aanpassing van de installatie uitgevoerd heeft;
5) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
b) als gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden bijgevuld of afgetapt :
1) het type koelmiddel;
2) de hoeveelheid, uitgedrukt in metrische eenheid;
3) de datum van bijvulling of aftapping;
4) de reden van bijvulling of aftapping;
5) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de bijvulling of aftapping uitgevoerd heeft;
6) als dat van toepassing is : de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
7) na elke bijvulling voor een installatie als vermeld in artikel 5.16.3.3, § 5, van titel II van het VLAREM : het relatief lekverlies;
c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 of artikel 23 van verordening nr. 1005/2009 uitgevoerd worden :
1) de datum van de lekkagecontrole;
```

### flemish-vlarel-2010 p-5b20cf43ad91d55180370518 (cited by lk-a455b0e3-ff92-4e13-aa33-3eec9a48195a, lk-d89a8541-85ce-4798-be44-40a4ed608cc7)

```text
2) een beschrijving en de resultaten van de uitgevoerde controles;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de lekkagecontrole uitgevoerd heeft;
d) de nominale koelmiddelinhoud van de installatie, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent, als die niet gekend is;
e) bij een buitendienststelling :
1) de datum van de buitendienststelling;
2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen terug te winnen en te verwijderen;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de installatie buiten dienst gesteld heeft;
4) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
3° houdt de volgende zaken ten minste vijf jaar bij :
a) per exploitant en per koelinstallatie of warmtepomp : de registraties, vermeld in punt 2° ;
b) de hoeveelheid gefluoreerde broeikasgassen die werden aangekocht met vermelding van de datum van aankoop en de naam van de leverancier;
c) de hoeveelheid gefluoreerde broeikasgassen en ozonlaagafbrekende stoffen die werden afgevoerd met vermelding van de datum van afvoer, de naam van de vervoerder en de bestemming van die koelmiddelen;
d) de schriftelijke meldingen over het overschrijden van het maximaal relatief lekverlies als vermeld in punt 4° ;
4° gaat na iedere bijvulling na of het maximaal relatief lekverlies, vermeld in artikel 5.16.3.3, § 6, en artikel 6.8.1.2 van titel II van het VLAREM, niet overschreden werd. Als blijkt dat het maximaal relatief lekverlies overschreden is en maatregelen moeten worden getroffen, brengt het koeltechnisch bedrijf ten minste de eigenaar of beheerder schriftelijk op de hoogte van de vastgestelde lekkage en formuleert het een voorstel van te nemen maatregelen;
5° toont op verzoek het materiaal dat gebruikt wordt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
6° zorgt ervoor dat de koeltechnicus gedurende de erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen over de nodige apparatuur, instrumenten en materialen beschikt. Die apparatuur bevat gekalibreerde meetapparatuur en ten minste het materiaal, vermeld in bijlage 21, die bij dit besluit is gevoegd;
7° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;
8° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;
9° licht het betrokken personeel in over nieuwe technologieën en nieuwe relevante milieuwetgeving met betrekking tot koelinstallaties en warmtepompen;
10° beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven.
```

### flemish-vlarel-2010 p-4e30776d889927fab9d82cd4 (context by lk-a455b0e3-ff92-4e13-aa33-3eec9a48195a, lk-d89a8541-85ce-4798-be44-40a4ed608cc7)

```text
ART. 54. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-25d840d888a8c364ddafb12a (context by lk-ab06291e-62fb-4c21-a646-8309e070764b)

```text
ART 6.8.1.1. (vanaf 2022-11-26)
De volgende werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° controles op lekkage van koelinstallaties of warmtepompen als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen.
Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen is het bedrijf waar de koeltechnicus werkt, erkend als koeltechnisch bedrijf als vermeld in artikel 6, 7°, b), van het VLAREL.
Het eerste lid is niet van toepassing, wat stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is van een certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal twee jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als koeltechnicus voor de betreffende categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is niet van toepassing op een persoon die de werkzaamheden uitvoert aan koelinstallaties of warmtepompen die gefluoreerde broeikasgassen maar geen ozonlaagafbrekende stoffen bevatten, en die voldoet aan de voorwaarde, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat.
Het eerste lid is niet van toepassing op een persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties of warmtepompen met een nominale koelmiddelinhoud van minder dan drie kilogram, op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift. De opleiding behandelt ten minste de onderwerpen, vermeld in de bijlage bij uitvoeringsverordening (EU) 2015/2067, over de terugwinning van ozonlaagafbrekende stoffen. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs daarvan voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-778907386ee56bb7f3ba5602 (cited by lk-ab06291e-62fb-4c21-a646-8309e070764b)

```text
ART 6.8.1.2. (vanaf 2022-11-26)
Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder.
Het is verboden chloorfluorkoolstoffen en halonen aan te wenden in of voorhanden te houden voor koelinstallaties en warmtepompen.
De handelingen, voorafgaand aan de ingebruikname van een koelinstallatie of een warmtepomp, worden uitgevoerd conform de bepalingen van de norm EN 378 of een gelijkwaardige code van goede praktijk.
De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-bd9fc0bd814ac47b5978dc66 (context by lk-ab06291e-62fb-4c21-a646-8309e070764b)

```text
ART 6.13.1.1. (vanaf 2022-12-12)
Dit hoofdstuk is van toepassing op de volgende inrichtingen:
1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;
2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;
3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;
4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;
5° vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-50e04f7371e59ac42b4124d5 (context by lk-ab06291e-62fb-4c21-a646-8309e070764b)

```text
5bis.19.8.4.12.3. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.13. Stookinstallaties
Algemeen
5bis.19.8.4.13.1.
5bis.19.8.4.13.1. (01/10/2019 - ...)
5bis.19.8.4.13.2.
5bis.19.8.4.13.2. (01/10/2019 - ...)
Stookinstallaties gevoed met vloeibare brandstoffen
5bis.19.8.4.13.3.
5bis.19.8.4.13.3. (01/10/2019 - ...)
Stookinstallaties gevoed met gasvormige brandstoffen
5bis.19.8.4.13.4.
5bis.19.8.4.13.4. (01/10/2019 - ...)
Meetverplichtingen
5bis.19.8.4.13.5.
5bis.19.8.4.13.5. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.14. Motoren met inwendige verbranding behorende bij elektrische noodgroep
5bis.19.8.4.14.1.
5bis.19.8.4.14.1. (01/10/2019 - ...)
Gasmotoren
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-086da9c2894b8eb6b5934cb3 (cited by lk-ab06291e-62fb-4c21-a646-8309e070764b)

```text
5bis.19.8.4.14.2.
5bis.19.8.4.14.2. (01/10/2019 - ...)
Dieselmotoren
5bis.19.8.4.14.3.
5bis.19.8.4.14.3. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.15. Elektrische installatie behorende bij elektrische noodgroep
5bis.19.8.4.15.1.
5bis.19.8.4.15.1. (01/10/2019 - ...)
5bis.19.8.4.15.2.
5bis.19.8.4.15.2. (01/10/2019 - ...)
5bis.19.8.4.15.3.
5bis.19.8.4.15.3. (01/10/2019 - ...)
DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
HOOFDSTUK 6.1. TOEPASSINGSGEBIED VAN DE MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
6.1.0.1.
6.1.0.1. (23/02/2017 - ...)
6.1.0.2.
6.1.0.2. (01/01/2019 - ...)
6.1.0.3.
6.1.0.3. (25/06/2009 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-01afb5af31d38be8da93c559 (context by lk-ab06291e-62fb-4c21-a646-8309e070764b)

```text
HOOFDSTUK 6.2. BEHEERSING VAN OPPERVLAKTEWATERVERONTREINIGING
Afdeling 6.2.1. [... (opgeh. BVR 23 december 2011, art. 197, I: 31 maart 2012)]
6.2.1.1.
6.2.1.1. (31/03/2012 - ...)
6.2.1.2.
6.2.1.2. (... - ...)
6.2.1.2. (... - ...)
6.2.1.3.
6.2.1.3. (31/03/2012 - ...)
6.2.1.4.
6.2.1.4. (31/03/2012 - ...)
Afdeling 6.2.2. Niet-ingedeelde lozingen van hemelwater, van bemalingswater, van huishoudelijk afvalwater afkomstig van woongelegenheden en van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, [met een debiet van maximaal 600 m3/jaar (verv. BVR 23 december 2011, art. 198, I: 31 maart 2012)] in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld
Subafdeling 6.2.2.1. Algemeen
6.2.2.1.1.
6.2.2.1.1. (04/10/2014 - ...)
6.2.2.1.2.
6.2.2.1.2. (08/04/2025 - ...)
Subafdeling 6.2.2.2. De lozing van huishoudelijk afvalwater in het centrale gebied of het collectief geoptimaliseerde buitengebied
6.2.2.2.1.
6.2.2.2.1. (05/09/2016 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-59d3933244af80437ad06d9b (context by lk-ab06291e-62fb-4c21-a646-8309e070764b)

```text
6.5.6.2. (01/01/2011 - ...)
6.5.6.3.
6.5.6.3. (03/05/2013 - ...)
6.5.6.4.
6.5.6.4. (03/05/2013 - ...)
6.5.6.5.
6.5.6.5. (01/01/2011 - ...)
6.5.6.6.
6.5.6.6. (01/01/2011 - ...)
Afdeling 6.5.7. Voorwaarden voor bestaande houders
6.5.7.1.
6.5.7.1. (01/01/2025 - ...)
6.5.7.2.
6.5.7.2. (01/01/2025 - ...)
HOOFDSTUK 6.6. NIET-INGEDEELDE INRICHTINGEN VOOR VERWARMING VAN GEBOUWEN
6.6.0.1.
6.6.0.1. (03/05/2013 - ...)
6.6.0.2.
6.6.0.2. (03/05/2013 - ...)
[HOOFDSTUK 6.7. NIET INGEDEELDE MUZIEKACTIVITEITEN]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-51bbddf11ef40c0360f1cb2d (cited by lk-ab06291e-62fb-4c21-a646-8309e070764b)

```text
6.7.1.
6.7.1. (01/01/2013 - ...)
6.7.2.
6.7.2. (01/01/2013 - ...)
6.7.3.
6.7.3. (04/10/2014 - ...)
6.7.4.
6.7.4. (04/10/2014 - ...)
[HOOFDSTUK 6.8. NIET INGEDEELDE INSTALLATIES MET BETREKKING TOT GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN (verv. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.0.
6.8.0. (05/09/2016 - ...)
6.8.1.
6.8.1. (05/09/2016 - ...)
6.8.2.
6.8.2. (03/05/2013 - ...)
6.8.3.
6.8.3. (03/05/2013 - ...)
[Afdeling 6.8.1. Niet-ingedeelde stationaire koelinstallaties (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)][en warmtepompen (ing. BVR 24 juni 2022, art. 39, I: 26 november 2022)]
6.8.1.1.
6.8.1.1. (26/11/2022 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-814a94a09a6922dd4e00b772 (context by lk-ab06291e-62fb-4c21-a646-8309e070764b)

```text
6.8.1.2.
6.8.1.2. (26/11/2022 - ...)
6.8.1.3.
6.8.1.3. (05/09/2016 - ...)
[Afdeling 6.8.2. Niet-ingedeelde stationaire brandbeveiligingsapparatuur (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.2.1.
6.8.2.1. (05/09/2016 - ...)
[Afdeling 6.8.3. Niet-ingedeelde elektrische schakelinrichtingen (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.3.1.
6.8.3.1. (05/09/2016 - ...)
[Afdeling 6.8.4. Niet-ingedeelde stationaire apparatuur die oplosmiddelen bevat (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.4.1.
6.8.4.1. (05/09/2016 - ...)
[Afdeling 6.8.5. Niet-ingedeelde klimaatregelingsapparatuur in bepaalde motorvoertuigen (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.5.1.
6.8.5.1. (05/09/2016 - ...)
[Afdeling 6.8.6. Niet-ingedeelde koeleenheden op koelwagens en koelaanhangwagens (ing. BVR 16 december 2016, art. 13, I: 1 juli 2017)]
6.8.6.1.
6.8.6.1. (01/07/2017 - ...)
[HOOFDSTUK 6.9. BEHEERSING VAN BODEM- EN GRONDWATERVERONTREINIGING (ing. BVR 20 november 2009, art.43)]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-4c991a069bd967bd2ba75c67 (context by lk-bf4834ea-d6cb-43e1-8a66-6d5e78e386db, lk-dc34dd42-4d3f-4b91-b47b-e68423449d53)

```text
5.2.2.4bis.5. (31/03/2012 - ...)
5.2.2.4bis.6.
5.2.2.4bis.6. (31/03/2012 - ...)
5.2.2.4bis.7.
5.2.2.4bis.7. (31/03/2012 - ...)
5.2.2.4bis.8.
5.2.2.4bis.8. (31/03/2012 - ...)
5.2.2.4bis.9.
5.2.2.4bis.9. (31/03/2012 - ...)
5.2.2.4bis.10.
5.2.2.4bis.10. (31/03/2012 - ...)
Subafdeling 5.2.2.5. Inrichtingen voor het opslaan en behandelen van gevaarlijke afvalstoffen en bedrijfsafvalstoffen, niet elders vermeld
De aanvaarding van afvalstoffen
5.2.2.5.1.
5.2.2.5.1. (01/10/2019 - ...)
De uitbating
5.2.2.5.2.
5.2.2.5.2. (01/10/2019 - ...)
5.2.2.5.3.
5.2.2.5.3. (20/09/2013 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-f42711f05f4679c5faac87a0 (cited by lk-bf4834ea-d6cb-43e1-8a66-6d5e78e386db, lk-dc34dd42-4d3f-4b91-b47b-e68423449d53)

```text
[Subafdeling 5.2.2.5bis. Inrichtingen voor het opslaan en behandelen van afgedankte elektrische en elektronische apparaten, batterijen en accu's (ing. BVR 3 mei 2019, art. 51, I: 1 oktober 2019)]
5.2.2.5bis.1.
5.2.2.5bis.1. (01/10/2019 - ...)
5.2.2.5bis.2.
5.2.2.5bis.2. (01/10/2019 - ...)
5.2.2.5bis.3.
5.2.2.5bis.3. (01/10/2019 - ...)
5.2.2.5bis.4.
5.2.2.5bis.4. (02/06/2025 - ...)
Subafdeling 5.2.2.6. Inrichtingen voor het opslaan en behandelen van voertuigwrakken
5.2.2.6.1.
5.2.2.6.1. (31/03/2012 - ...)
De aanvaarding van afvalstoffen
5.2.2.6.2.
5.2.2.6.2. (01/10/2019 - ...)
De uitbating
5.2.2.6.3.
5.2.2.6.3. (01/10/2019 - ...)
5.2.2.6.4.
5.2.2.6.4. (08/04/2024 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-0e01702574341aa8190530a2 (context by lk-bf4834ea-d6cb-43e1-8a66-6d5e78e386db, lk-dc34dd42-4d3f-4b91-b47b-e68423449d53)

```text
5.2.2.6.5.
5.2.2.6.5. (02/06/2025 - ...)
Subafdeling 5.2.2.7. Inrichtingen voor het opslaan en behandelen van schroot
De aanvaarding van afvalstoffen
5.2.2.7.1.
5.2.2.7.1. (23/02/2017 - ...)
De uitbating
5.2.2.7.2.
5.2.2.7.2. (01/10/2019 - ...)
Subafdeling 5.2.2.8. Inrichtingen voor het opslaan en behandelen van afgewerkte olie
De aanvaarding van afvalstoffen
5.2.2.8.1.
5.2.2.8.1. (01/10/2019 - ...)
De uitbating
5.2.2.8.2.
5.2.2.8.2. (01/06/2015 - ...)
5.2.2.8.3.
5.2.2.8.3. (... - ...)
5.2.2.8.4.
5.2.2.8.4. (... - ...)
```

### flemish-vlarem-ii-1995 p-dc0441e31a57ebdf7cfb59b3 (context by lk-bf4834ea-d6cb-43e1-8a66-6d5e78e386db, lk-dc34dd42-4d3f-4b91-b47b-e68423449d53)

```text
§ 7. De exploitant beschikt over een voldoende uitgebouwde waterzuiveringsinstallatie die het afvalwater zuivert om in alle omstandigheden te voldoen aan lozingsnormen geldend voor het lozen in oppervlaktewater. Afvalwater dat niet kan behandeld worden in de afvalwaterbehandelingsinstallatie wordt afgevoerd naar een geschikte verwerkingsinrichting.
```

### flemish-vlarem-ii-1995 p-cc02c977cf5ad294cfc2ca20 (cited by lk-bf4834ea-d6cb-43e1-8a66-6d5e78e386db, lk-dc34dd42-4d3f-4b91-b47b-e68423449d53)

```text
ART 5.2.2.5bis.1. (vanaf 2019-10-01)
Met behoud van de toepassing van subafdeling 5.2.2.5 wat betreft de aanvaarding en uitbating van de afvalstoffen, en artikel 5.2.5.3/1, § 1 en § 2, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA) wordt niet-herbruikbare afgedankte elektrische of elektronische apparatuur op de volgende wijze verwerkt:
1° de apparaten worden ontdaan van de verschillende schadelijke onderdelen, inzonderheid de onderdelen die gevaarlijke stoffen of componenten bevatten;
2° a) uit gescheiden ingezamelde afgedankte elektrische of elektronische apparatuur worden ten minste de volgende stoffen, mengsels en onderdelen afgezonderd:
1) condensatoren:
i) pcb/pct-houdende condensatoren en andere componenten die pcb's bevatten;
ii) elektrolytische condensatoren die stoffen bevatten die aanleiding geven tot bezorgdheid aanleiding gevende stoffen bevatten (hoogte > 25 mm, diameter > 25 mm, of met een naar verhouding vergelijkbaar volume);
2) onderdelen die kwik bevatten;
3) alle batterijen en accumulatoren;
4) printplaten:
i) printplaten van mobiele telefoons;
ii) printplaten van andere apparaten als de oppervlakte van de printplaat meer dan 10 cm2 bedraagt;
5) alle tonercassettes en inkthoudende recipiënten (al of niet leeg, droge, pasteuze of vloeibare inkt) en inktlinten;
6) kunststoffen die gebromeerde brandvertragers bevatten;
7) asbesthoudende onderdelen;
8) beeldschermen:
i) beeldbuizen: kathodestraalbuizen;
ii) lcd-schermen (in voorkomend geval met toebehoren) met een oppervlak van meer dan 100 cm2 en schermen met een achtergrondverlichting met behulp van gasontladingslampen;
9) chloorfluorkoolwaterstoffen ('cfk's en hcfk's) of fluorkoolwaterstoffen (hfk's), koolwaterstoffen (hc's);
10) gasontladingslampen;
```

### flemish-vlarem-ii-1995 p-e1bce604a095c9d9da21b6d6 (context by lk-bf4834ea-d6cb-43e1-8a66-6d5e78e386db, lk-dc34dd42-4d3f-4b91-b47b-e68423449d53)

```text
11) uitwendige elektrische kabels;
12) onderdelen die vuurvaste keramische vezels bevatten;
13) alle onderdelen die radioactieve stoffen bevatten;
14) alle vloeistoffen;
b) de volgende onderdelen worden als volgt behandeld:
1) beeldbuizen: de fluorescerende laag wordt afgezonderd;
2) gasontladingslampen: het kwik wordt afgezonderd.
```

### flemish-vlarem-ii-1995 p-16c9e0023593f4500d38f76d (cited by lk-bf4834ea-d6cb-43e1-8a66-6d5e78e386db, lk-dc34dd42-4d3f-4b91-b47b-e68423449d53)

```text
ART 5.2.2.5bis.2. (vanaf 2019-10-01)
De gassen uit apparatuur die de ozonlaag aantasten of een aardopwarmingspotentieel van meer dan 15 GWP hebben, zoals in isolatieschuim en koelcircuits, worden adequaat verwijderd en behandeld. Gassen die de ozonlaag aantasten, worden behandeld conform verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen.
Het isolatiemateriaal dat ozonlaagafbrekende stoffen of gefluoreerde broeikasgassen bevat, wordt met een gesloten ontgassingssysteem ontdaan van die stoffen in een inrichting, die daarvoor vergund is.
Gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit stationaire koelinstallaties mogen alleen teruggewonnen worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie.
Het derde lid is niet van toepassing voor stationaire koelinstallaties met gefluoreerde broeikasgassen als de persoon in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is vaneen certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de terugwinning. Die vrijstelling van de erkenningsverplichting is gedurende maximaal twee jaar, vanaf de datum van de inschrijving voor de opleiding, toegestaan en vervalt als de persoon een erkenning als koeltechnicus voor de overeenkomstige categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een inschrijvingsbewijs voor.
Het derde lid is niet van toepassing voor stationaire koelinstallaties met gefluoreerde broeikasgassen als de persoon voldoet aan de voorwaarden, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat.
Het derde lid is niet van toepassing als de persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties met een nominale koelmiddelinhoud van minder dan drie kilogram op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift. Die opleiding behandelt ten minste de onderwerpen, vermeld in de bijlage bij de voormelde uitvoeringsverordening (EU) 2015/2067, over de terugwinning van ozonlaagafbrekende stoffen. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs daarvan voor.
Het derde lid is niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995 p-1c8b3578ede7a198e7bdfb3b (context by lk-bf4834ea-d6cb-43e1-8a66-6d5e78e386db, lk-dc34dd42-4d3f-4b91-b47b-e68423449d53)

```text
ART 5.2.2.5bis.3. (vanaf 2019-10-01)
De selectieve behandeling, vermeld in artikel 5.2.2.5bis.1 en 5.2.2.5bis.2, van materialen en onderdelen van afgedankte elektrische of elektronische apparatuur wordt, rekening houdend met milieuoverwegingen en de wenselijkheid van voorbereiding voor hergebruik en recyclage, zo toegepast dat het op milieuverantwoorde wijze voorbereiden voor hergebruik en recycleren van onderdelen van complete apparaten niet bemoeilijkt wordt.
```

### flemish-vlarel-2010 p-f7f08c3ed3758e785c6f3f9b (context by lk-d89a8541-85ce-4798-be44-40a4ed608cc7)

```text
4) energetische aspecten van koeltechniek:
- invloed van verschillende parameters;
- met betrekking tot de verschillende onderdelen van een koelinstallatie;
- met betrekking tot de werking en regeling van een koelinstallatie;
- energiebesparing bij koelinstallaties;
- soorten koelafgiftesystemen en hun invloed op het energieverbruik;
- met betrekking tot directe en indirecte koelsystemen;
- met betrekking tot warmtepompen;
5) soorten, opbouw, werking en regeling van luchtbehandelingssystemen en hun invloed op het energieverbruik;
6) warmteafgiftesystemen: soorten warmteafgiftesystemen en hun invloed op het energieverbruik;
c) module 3: het correct uitvoeren van de keuring, vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM.
2° De bijscholing met het bijhorende examen van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), bestaat uit minstens 6 uren. De bijscholing bestaat uit een herhaling van de belangrijkste aspecten, vermeld in punt 1°, rekening houdend met de evolutie van de regelgeving en de technieken, en eventuele wijzigingen in de uitvoering van de keuring, vermeld in artikel 5.16.3.3, § 3, 4°, van titel Il van het VLAREM.
BIJLAGE 16. (vanaf 2019-10-01)
Inhoud van de algemene opleiding en bijscholing, vermeld in artikel 25/3, 1°, b), en artikel 53/6, 2° en 3°
De programma's van de algemene opleiding en bijscholing beantwoorden ten minste aan de volgende voorwaarden:
1° ze zijn zo opgevat dat ze de kandidaat in staat stellen de nodige kennis en bekwaamheid te verwerven voor het vervullen van het geheel van de decretale en reglementaire taken;
2° ze omvatten ten minste:
- 16 uur theoretisch onderricht en 8 uur praktisch onderricht voor de algemene opleiding;
- 4 uur theoretisch onderricht en 4 uur praktisch onderricht voor een bijscholing.
In de algemene opleiding komen, als dat relevant is, de volgende onderwerpen aan bod:
```

### flemish-vlarel-2010 p-16e9d3ca9cba3292df37f583 (cited by lk-d89a8541-85ce-4798-be44-40a4ed608cc7)

```text
1° wetgeving:
a) titel Il van het VLAREM met betrekking tot de werken, vermeld in artikel 6, 7°, a), van het VLAREL;
b) het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en de uitvoeringsbesluiten ervan met betrekking tot de werken, vermeld in artikel 6, 7°, a) van het VLAREL;
c) VLAREL met betrekking tot boorbedrijven;
2° de verschillende boortechnieken;
3° de bediening en werking van de machines;
4° (hydro)geologie;
5° geotechniek;
6° de monsternames;
7° de afwerking van pomp- en peilputten en boringen;
8° het buiten gebruik stellen van pomp- en peilputten en boringen;
9° het boorverslag;
10° informatiebronnen.
De bijscholing bestaat uit een herhaling van de belangrijkste aspecten van de algemene opleiding, rekening houdend met de evolutie van de regelgeving en de technieken, en de disciplines waarvoor het boorbedrijf erkend is.
BIJLAGE 21 (vanaf 2019-10-01)
Minimale technische uitrusting als vermeld in artikel 53/7, 6°
| cat. I | cat. II | cat. III | cat. IV
manifold met soepele verbindingen | X | X | X
recuperatiegroep voor koelmiddelen waarbij na het overpompen een druk van 0,5 bar absoluut wordt bereikt | X | X | X
koelmiddelcilinder (nieuw of gerecycleerd) met geldige keuring voor het benodigde gas + lege koelmiddelcilinder met geldige keuring en met dubbele afsluiters, geschikt voor de recuperatie en afvalophaling van koelgassen | X | X | X
```

### flemish-vlarel-2010 p-ee93d5869b05ba42c4aeac54 (cited by lk-d89a8541-85ce-4798-be44-40a4ed608cc7)

```text
tweetrapsvacuümpomp | X | X
weegschaal met een aanwijsnauwkeurigheid van minimaal 0,01 kg voor koelmiddelcilinders met een inhoud aan koelmiddel die kleiner is dan 30 kg, met een aanwijsnauwkeurigheid van minimaal 0,1 kg voor koelmiddelcilinders met een koelmiddelinhoud die groter is dan of gelijk is aan 30 kg, en met een minimale aanwijsnauwkeurigheid van 0,3% van de koelmiddelinhoud van de koelmiddelcilinder voor koelmiddelcilinders met een inhoud vanaf 300 kg | X | X | X
vacuümmeter | X | X
elektronische lekdetector met een lekdetectiegevoeligheid van ten minste 5 g/jaar | X | X | | X
zeepoplossing of een vergelijkbaar product | X | X
cilinder met een inert gas (droge stikstof, argon of helium), voorzien van reduceerventiel en debietmeter | X | X
digitale thermometer met contactsonde of infraroodthermometer | X | X
hardsoldeerinstallatie met gasdrukregelaar en zuurstofdrukregelaar en leidingen, voorzien van terugslagkleppen | X | X
elektrische multimeter | X | X
ampèremeter | X | X
BIJLAGE 24 (vanaf 2019-10-01)
Bijlage 24. Lijst met minimumgegevens van het certificaat als vermeld in artikel 53/9, 3°
1° de naam, het adres, het telefoonnummer en het e-mailadres van de keuringsinstelling;
2° het erkenningsnummer dat is toegekend door de Vlaamse overheid aan de keuringsinstelling;
3° het logo van de keuringsinstelling;
4° de naam van het koeltechnisch bedrijf;
5° de rechtsvorm van het bedrijf;
6° het adres van de maatschappelijke zetel van het bedrijf;
7° de voor- en achternaam en de handtekening van de directeur van de keuringsinstelling;
8° het certificaat- en erkenningsnummer die toegekend worden aan het bedrijf en de aanvangsdatum van de erkenning;
```

### flemish-vlarel-2010 p-8dd661c83759ed039a3bf548 (context by lk-d89a8541-85ce-4798-be44-40a4ed608cc7)

```text
9° de activiteiten die de houder mag verrichten.
```

### flemish-vlarel-2010 p-91d68568c345d21405d3046f (context by lk-d89a8541-85ce-4798-be44-40a4ed608cc7)

```text
§ 9. Het erkende opleidingscentrum, vermeld in paragraaf 1, zorgt ervoor dat de examenjuryleden goed op de hoogte zijn van de relevante examenmethoden en examendocumenten.
```

