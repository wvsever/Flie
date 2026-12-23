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
  "seconds": 9.6,
  "detail": "run by the remote factory executor at b40ed1645ffffe8c8c3891666b1b59d0bce761c5"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.8,
  "detail": "run by the remote factory executor at b40ed1645ffffe8c8c3891666b1b59d0bce761c5"
 }
]
```

## lk-229f4b3e-5c85-4d95-83c0-596c519e4a51

- inputSha256: `9904470d7adc314f2fdd0a35d3797f688c468ef2e537fe729c7827e8266fbc0c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-361c3634d533370540abf974 (context), flemish-vlarem-ii-1995/p-b9c4db29fbf26b73d8432dc2 (cited), flemish-vlarem-ii-1995/p-a9cfcd2b9dbb68fb6ec57196 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-51bbddf11ef40c0360f1cb2d (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-814a94a09a6922dd4e00b772 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-fe63b1fb2b5080806ac03053 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-229f4b3e-5c85-4d95-83c0-596c519e4a51","kind":"obligation","title":"VLAREM II art. 6.8.2.1 (version from 5 September 2016; section 6.8.2, non-classified stationary fire-protection equipment): installation, maintenance, repair and decommissioning, leak checks and recovery of fluorinated greenhouse gases or ozone-depleting substances in such equipment may only be done by a fire-protection technician recognised under VLAREL art. 6, 2°, f); for installation, maintenance, repair and decommissioning the technician's company must also be recognised under VLAREL art. 6, 7°, c); for equipment with fluorinated greenhouse gases only, a person enrolled in training may work under a recognised technician's supervision for at most one year from enrolment, and manufacturing and repair at the manufacturer's sites are outside the technician requirement","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9c4db29fbf26b73d8432dc2","versionStart":"2016-09-05","quote":"De volgende werkzaamheden aan stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL :\n1° installatie, onderhoud, reparatie en buitendienststelling;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9c4db29fbf26b73d8432dc2","versionStart":"2016-09-05","quote":"3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9c4db29fbf26b73d8432dc2","versionStart":"2016-09-05","quote":"Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen moet het bedrijf waar de technicus voor brandbeveiligingsapparatuur werkt, erkend zijn als bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c), van het VLAREL."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9c4db29fbf26b73d8432dc2","versionStart":"2016-09-05","quote":"Het eerste lid is niet van toepassing, wat brandbeveiligingsapparatuur met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen, vermeld in artikel 17/2, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende technicus voor brandbeveiligingsapparatuur. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9c4db29fbf26b73d8432dc2","versionStart":"2016-09-05","quote":"Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor houders of de bijbehorende onderdelen van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9c4db29fbf26b73d8432dc2","versionStart":"2016-09-05","quote":"2° controles op lekkage van brandbeveiligingsapparatuur als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-814a94a09a6922dd4e00b772","quote":"Afdeling 6.8.2. Niet-ingedeelde stationaire brandbeveiligingsapparatuur (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-814a94a09a6922dd4e00b772","quote":"6.8.2.1. (05/09/2016 - ...)"}],"actor":{"text":"Technicians and companies working on non-classified stationary fire-protection equipment containing fluorinated greenhouse gases or ozone-depleting substances (section 6.8.2 of VLAREM II; classified equipment falls under art. 4.4.8.1).","evidenceIds":["e1","e7"]},"action":{"text":"Have installation, maintenance, repair, decommissioning, leak checks and gas recovery done only by a recognised fire-protection technician, employed by a recognised fire-protection company for installation, maintenance, repair and decommissioning.","evidenceIds":["e1","e6","e2","e3"]},"conditions":[{"text":"Scope: section 6.8.2 of VLAREM II, non-classified stationary fire-protection equipment with fluorinated greenhouse gases or ozone-depleting substances; the company recognition of the second paragraph applies only to installation, maintenance, repair and decommissioning, not to leak checks or recovery.","evidenceIds":["e7","e1","e3"]}],"exceptions":[{"text":"For equipment with fluorinated greenhouse gases only (not ozone-depleting substances): a person holding proof of enrolment in training for the certificate of VLAREL art. 17/2, 2°, working under the supervision of a recognised fire-protection technician, for at most one year from enrolment; proof of enrolment is shown to the supervising authority on request.","evidenceIds":["e4"]},{"text":"Manufacturing and repair at the manufacturer's sites of containers or associated parts of stationary fire-protection equipment with fluorinated greenhouse gases.","evidenceIds":["e5"]}],"timing":[{"text":"The trainee exemption lasts at most one year from the date of enrolment and ends when the person obtains recognition.","evidenceIds":["e4"]},{"text":"Article version from 5 September 2016, still the version listed in the Codex copy of the versions in force on 13 December 2026.","evidenceIds":["e8"]}],"limitations":["The article still cites Regulation (EU) No 517/2014 and Regulation (EC) No 1005/2009 (see the currency line below). The saved VLAREL art. 6, 2°, f) and 7°, c) (versions up to 1 January 2027) name the fire-protection technician and company 'as stated in art. 4.4.8.1 or art. 6.8.2.1 of VLAREM II'. Art. 4.4.8.1 is the parallel rule for classified installations (lk-a245564b-46e0-4d9c-8d19-f45488971268). The recognition conditions of VLAREL are not claimed here.","Archived Codex Vlaanderen text of VLAREM II (flemish-vlarem-ii-1995); the passage has no version ID. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) shows art. 6.8.2.1 still in the version from 5 September 2016, word for word the same. Later amendments and the authentic Belgian Official Gazette publication were not verified.","LR5 improvement 2026-12-16 (currency of EU references): Regulation (EU) 2024/573, art. 37(1) and (5), repealed Regulation (EU) No 517/2014 and reads references to it under the correlation table of its annex X, which maps art. 4 (leak checks) to art. 5 of Regulation 2024/573 (eu-f-gas-regulation-2024-573); the EU leak-check thresholds and frequencies are not restated here. Whether Regulation (EC) No 1005/2009, cited for ozone-depleting substances, has been replaced (the wave notes name Regulation (EU) 2024/590) could not be verified because that regulation is not archived; the current ODS reference stays unknown. The Flemish text itself was not amended to the new references.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w16-b729-a and -b, package lp-b72945b5900f23e72b6e526a) found that the title extended the company recognition to leak checks and recovery and the trainee exemption to ozone-depleting substances; the title now follows the action and exceptions, and the non-classified scope of section 6.8.2 is stated with the Codex heading. Quotations re-checked against the archived text.","Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-321b50e7-4590-42b1-a1cf-13bb53df0368

- inputSha256: `f5000b194ec161dfa325a58aafe2e21e2ac7df4c41f47a7c6aa730ebdd25357e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5ad147a377f2db4c0ea67b11 (context), flemish-vlarem-ii-1995/p-f289fe1ffb5ee0adb958e3b1 (cited), flemish-vlarem-ii-1995/p-af0b0f3ae797ef9bb50013eb (context), flemish-vlarem-ii-1995/p-5e16bd475214ec7e16606597 (context), flemish-vlarem-ii-1995/p-96c670cf8f08b43a3ea7fe58 (cited), flemish-vlarem-ii-1995/p-da4e59eb4615ddfcd60b4639 (context), flemish-vlarem-ii-1995/p-f6be92769453c9643f4fb0e2 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (cited), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-321b50e7-4590-42b1-a1cf-13bb53df0368","kind":"obligation","title":"VLAREM II art. 5.16.3.3, § 3, 1°-3° (version from 1 January 2026): operations on refrigeration installations or heat pumps where refrigerant may escape are done by competent refrigeration technicians; installations are maintained to EN 378 and regularly examined by a competent technician, leaks are repaired immediately followed by a new leak-tightness check, and results are entered in a register available to the supervising official; the permit may set the frequency","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f289fe1ffb5ee0adb958e3b1","versionStart":"2026-01-01","quote":"ART. 5.16.3.3. (vanaf 2026-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"1° de bewerkingen die verband houden met koelin­stallaties of warmtepompen en waarbij de mogelijkheid tot het ontsnap­pen van koelmiddel bestaat, moeten worden uitge­voerd door bevoegde koeltechnici;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"2° de nodige voorzorgen zijn getroffen opdat bij een herstel­ling, een lek, een ontsnapping via veiligheids­klep e.d., het ontsnappende koelmiddel de buurt niet kan hinderen, noch het milieu kan bezoedelen. Om de eventuele lekken tot het strik­te minimum te beper­ken worden de koelinstallaties, de warmtepompen en toebehoren onder­houden volgens de norm EN 378 of een gelijkwaardige code van goede praktijk en af­hankelijk van de gebruikswijze, regelmatig onder­zocht door een be­voegd koeltechnicus. Bij vaststellen van lekkage moeten onmiddellijk de nodige herstel­lingen worden uitgevoerd om die lekkage te verhel­pen en moet een nieuwe con­trole op lekdicht­heid worden uitgevoerd. De resultaten van deze onder­zoeken worden inge­schreven in een register dat ter inzage is van de toe­zichthou­dende ambtenaar;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"3° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen modaliteiten en de frequentie van die onderzoeken nader worden be­paald;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7f587e773f780f5c9fe9d66f","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst."}],"actor":{"text":"Operator of the refrigeration installation or heat pump and the refrigeration technicians working on it.","evidenceIds":["e2","e3","e5"]},"action":{"text":"Has refrigerant-handling operations done by competent technicians, maintains the installation to EN 378 with regular examinations, repairs detected leaks immediately with a new leak-tightness check, and records the results in a register.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Precautions are taken so that escaping refrigerant during repair, leak or relief-valve discharge does not hinder the neighbourhood or pollute the environment.","evidenceIds":["e3"]},{"text":"The environmental permit may specify the modalities and frequency of the examinations.","evidenceIds":["e4"]}],"timing":[{"text":"Leaks: repairs immediately on detection; examinations regularly depending on use. Article version from 1 January 2026.","evidenceIds":["e3","e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); article 5.16.3.3 is shown in the version 'vanaf 2026-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Article 5.16.3.3 sits in section 5.16.3 of VLAREM II, which applies to classified refrigeration installations and heat pumps (rubric 16.3 of the classification list); non-classified installations fall under chapter 6.8 (see lk-3d7bce21 and lk-14e59202), and the EU F-gas rules apply in parallel. Whether a given installation is classified was not assessed.","'Competent refrigeration technician' (bevoegde koeltechnicus) is a defined term of art. 1.1.2 (p-2a0a5d3e4559a080f3aa57ff, version 3 November 2026 to 10 December 2026, read as context): a technician designated by the operator or by the refrigeration company. For stationary installations with fluorinated greenhouse gases or ozone-depleting substances, § 1bis of the same article also requires a recognised refrigeration technician with a certificate of the matching category and a recognised refrigeration company (lk-f64d21e3-c05c-452a-a406-279fc0d93d6c); this proposition does not repeat that requirement.","For F-gas installations of 5 t CO2-eq or more, §§ 6-8 add the 14-day repair deadline, leak-loss limits and logbook (separate propositions).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-3cafab6c-90ac-4aef-88d0-c70ead473425

- inputSha256: `61812607c602c555b92984d819531a5ccc1cf73c6a6cd66e87b35563cd30e854`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5ad147a377f2db4c0ea67b11 (context), flemish-vlarem-ii-1995/p-f289fe1ffb5ee0adb958e3b1 (cited), flemish-vlarem-ii-1995/p-af0b0f3ae797ef9bb50013eb (context), flemish-vlarem-ii-1995/p-96c670cf8f08b43a3ea7fe58 (context), flemish-vlarem-ii-1995/p-da4e59eb4615ddfcd60b4639 (cited), flemish-vlarem-ii-1995/p-407d00c046de4acd9048f66a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3cafab6c-90ac-4aef-88d0-c70ead473425","kind":"obligation","title":"VLAREM II art. 5.16.3.3, § 4 (version from 1 January 2026): on definitive decommissioning of a refrigeration installation or heat pump the refrigerant is removed within one month; on decommissioning or repairs requiring draining, competent refrigeration technicians recover it with suitable equipment into dedicated, marked containers","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f289fe1ffb5ee0adb958e3b1","versionStart":"2026-01-01","quote":"ART. 5.16.3.3. (vanaf 2026-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da4e59eb4615ddfcd60b4639","versionStart":"2026-01-01","quote":"§ 4. Terugwinning van koelmiddelen: bij definitieve buitenbedrijfstelling moet het koelmid­del binnen de maand worden verwijderd. Bij buiten­be­drijfstelling of bij herstellingen waarbij het koel­mid­del moet worden afge­tapt, moet het koelmiddel met doelmatige appa­ratuur door be­voegde koeltech­nici worden opgevan­gen in speciaal daarvoor bestem­de en gemarkeerde recipi­nten."}],"actor":{"text":"Operator of the refrigeration installation or heat pump and the competent refrigeration technicians.","evidenceIds":["e2"]},"action":{"text":"Removes the refrigerant within a month of definitive decommissioning and has refrigerant drained for decommissioning or repair recovered by competent technicians into dedicated marked containers.","evidenceIds":["e2"]},"timing":[{"text":"Within one month of definitive decommissioning. Article version from 1 January 2026.","evidenceIds":["e2","e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); article 5.16.3.3 is shown in the version 'vanaf 2026-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Article 5.16.3.3 sits in section 5.16.3 of VLAREM II, which applies to classified refrigeration installations and heat pumps (rubric 16.3 of the classification list); non-classified installations fall under chapter 6.8 (see lk-3d7bce21 and lk-14e59202), and the EU F-gas rules apply in parallel. Whether a given installation is classified was not assessed.","'Competent refrigeration technician' (bevoegde koeltechnicus) is a defined term of art. 1.1.2 (p-2a0a5d3e4559a080f3aa57ff, version 3 November 2026 to 10 December 2026, read as context): a technician designated by the operator or by the refrigeration company. For stationary installations with fluorinated greenhouse gases or ozone-depleting substances, § 1bis of the same article also requires a recognised refrigeration technician with a certificate of the matching category and a recognised refrigeration company (lk-f64d21e3-c05c-452a-a406-279fc0d93d6c); this proposition does not repeat that requirement.","Relevant for renovation and demolition works where existing installations are removed. The passage contains soft hyphens and the source spelling 'recipi­nten'; the quote keeps both.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69

- inputSha256: `40604bc1bdaf3619d031175ebb884d2ae60fa690bd72e9f2fb084ff56190f5d3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-81b6bad31d0cf4cf49f9650f (context), flemish-vlarem-ii-1995/p-47b41c6dcc4cef7f7b796aea (cited), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (cited), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-59d3933244af80437ad06d9b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-51bbddf11ef40c0360f1cb2d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-814a94a09a6922dd4e00b772 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69","kind":"obligation","title":"Work on non-classified stationary refrigeration installations and heat pumps (VLAREM II art. 6.8.1.1, section 6.8.1, wording from 26 November 2022): installation, maintenance, repair, decommissioning, leak checks and recovery of fluorinated greenhouse gases or ozone-depleting substances may be done only by a refrigeration technician recognised under VLAREL with a certificate of the matching category; for installation, maintenance, repair and decommissioning the technician's company must also be recognised as a refrigeration company; for installations with fluorinated greenhouse gases only, a registered trainee may work for at most two years under a certified technician's supervision; hermetically sealed refrigeration systems of 500 W installed motive power or less are outside chapter 6.8 (art. 6.8.1.2)","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47b41c6dcc4cef7f7b796aea","versionStart":"2022-11-26","quote":"De volgende werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie :\n1° installatie, onderhoud, reparatie en buitendienststelling;\n2° controles op lekkage van koelinstallaties of warmtepompen als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;\n3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47b41c6dcc4cef7f7b796aea","versionStart":"2022-11-26","quote":"Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen is het bedrijf waar de koeltechnicus werkt, erkend als koeltechnisch bedrijf als vermeld in artikel 6, 7°, b), van het VLAREL."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47b41c6dcc4cef7f7b796aea","versionStart":"2022-11-26","quote":"Het eerste lid is niet van toepassing, wat stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is van een certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal twee jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als koeltechnicus voor de betreffende categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47b41c6dcc4cef7f7b796aea","versionStart":"2022-11-26","quote":"Het eerste lid is niet van toepassing op een persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties of warmtepompen met een nominale koelmiddelinhoud van minder dan drie kilogram, op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift. De opleiding behandelt ten minste de onderwerpen, vermeld in de bijlage bij uitvoeringsverordening (EU) 2015/2067, over de terugwinning van ozonlaagafbrekende stoffen. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs daarvan voor."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47b41c6dcc4cef7f7b796aea","versionStart":"2022-11-26","quote":"Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47b41c6dcc4cef7f7b796aea","versionStart":"2022-11-26","quote":"Het eerste lid is niet van toepassing op een persoon die de werkzaamheden uitvoert aan koelinstallaties of warmtepompen die gefluoreerde broeikasgassen maar geen ozonlaagafbrekende stoffen bevatten, en die voldoet aan de voorwaarde, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"Afdeling 6.8.1. Niet-ingedeelde stationaire koelinstallaties (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)][en warmtepompen (ing. BVR 24 juni 2022, art. 39, I: 26 november 2022)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"6.8.1.1. (26/11/2022 - ...)"}],"actor":{"text":"Persons and companies carrying out work on non-classified stationary refrigeration installations or heat pumps containing fluorinated greenhouse gases or ozone-depleting substances (section 6.8.1 of VLAREM II; classified installations fall under art. 5.16.3.3, § 1bis).","evidenceIds":["e1","e2","e8"]},"action":{"text":"Have the listed work done only by a recognised refrigeration technician (VLAREL art. 6, 2°, e) holding a certificate of the matching category; for installation, maintenance, repair or decommissioning, the technician's employer must be recognised as a refrigeration company (VLAREL art. 6, 7°, b).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Covered activities: installation, maintenance, repair and decommissioning; leak checks under art. 4 of Regulation (EU) No 517/2014 and art. 23 of Regulation (EC) No 1005/2009; recovery of the gases. The company recognition applies only to installation, maintenance, repair and decommissioning.","evidenceIds":["e1","e2"]},{"text":"Scope: section 6.8.1 of VLAREM II, non-classified stationary refrigeration installations and heat pumps.","evidenceIds":["e8"]}],"exceptions":[{"text":"For fluorinated greenhouse gases, a person registered for training towards the certificate may do the work under supervision of a certified recognised technician who bears full responsibility, for at most two years from registration; proof of registration on request.","evidenceIds":["e3"]},{"text":"A person recovering ozone-depleting substances (not fluorinated gases) from installations with a nominal refrigerant charge below three kilograms, with proof of suitable training.","evidenceIds":["e4"]},{"text":"A person working on installations that contain fluorinated greenhouse gases but no ozone-depleting substances and who meets the condition of art. 3(3) of Implementing Regulation (EU) 2015/2067.","evidenceIds":["e6"]},{"text":"Manufacturing and repair activities at the manufacturer's sites for stationary refrigeration installations or heat pumps with fluorinated greenhouse gases.","evidenceIds":["e5"]},{"text":"Chapter 6.8, including this article, does not apply to hermetically sealed refrigeration systems with an installed motive power of 500 W or less (art. 6.8.1.2, first paragraph; stated with the rest of that article in lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd). EU certification rules are not affected by this Flemish exclusion.","evidenceIds":["e7"]}],"timing":[{"text":"Trainee exemption lasts at most two years from the date of registration for the training and ends when the person obtains recognition.","evidenceIds":["e3"]},{"text":"Article wording from 26 November 2022, still the version listed in the Codex copy of the versions in force on 13 December 2026.","evidenceIds":["e9"]}],"quantities":[{"text":"Ozone-depleting recovery exemption applies below three kilograms of nominal refrigerant charge.","evidenceIds":["e4"]},{"text":"Chapter exclusion for hermetically sealed refrigeration systems of 500 W installed motive power or less.","evidenceIds":["e7"]}],"limitations":["The text still cites Regulation (EU) No 517/2014, Regulation (EC) No 1005/2009 and Implementing Regulation (EU) 2015/2067; see the currency lines below. EU-level F-gas duties are in the eu-f-gas-regulation-2024-573 propositions.","The VLAREL recognition conditions are not claimed here (see the last limitation for the records that state them); Flie could store a technician's certificate and category as the company's own data, not as verified recognition.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) shows arts. 6.8.1.1 and 6.8.1.2 still in the version from 26 November 2022, word for word the same. Later amendments were not verified against the Belgian Official Gazette.","LR5 improvement 2026-12-16 (currency of EU references): Regulation (EU) 2024/573, art. 37(1) and (5), repealed Regulation (EU) No 517/2014 and reads references to it under the correlation table of its annex X, which maps art. 4 (leak checks) to art. 5 of Regulation 2024/573 (eu-f-gas-regulation-2024-573); the EU leak-check thresholds and frequencies are not restated here. Whether Regulation (EC) No 1005/2009, cited for ozone-depleting substances, has been replaced (the wave notes name Regulation (EU) 2024/590) could not be verified because that regulation is not archived; the current ODS reference stays unknown. The Flemish text itself was not amended to the new references.","LR5 improvement 2026-12-16 (certification references): Implementing Regulation (EU) 2024/2215, art. 11, repealed Implementing Regulation (EU) 2015/2067 and reads references to it under the correlation table of its annex II (art. 3 to art. 3); its art. 3(3) carries the same two exemptions as the old art. 3(3) (brazing, soldering or welding under supervision of a certificate holder; recovery of F-gases from WEEE equipment under 3 kg and under 5 t CO2-eq in permitted premises by trained staff of the permit holder). Its art. 10 lets holders of category I to IV certificates under 2015/2067 keep using them only after upgrading to certificate A1, A2, D or E respectively; how the Flemish 'certificate of the matching category' maps to the new types was not verified (eu-fgas-certification-implementing-regulation-2024-2215).","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w16-b729-a and -b, package lp-b72945b5900f23e72b6e526a) found the art. 6.8.1.2 chapter exclusion for hermetic systems of 500 W or less missing and the title extending the company recognition to leak checks and recovery and the trainee exemption to ozone-depleting substances; the exclusion is added with its quotation, the title follows the action and exceptions, the non-classified scope is stated with the Codex heading and the joined exception is split in two. Quotations re-checked against the archived text.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked.","The VLAREL side (source flemish-vlarel-2010) was read later: recognition by right of refrigeration technicians per category, their registrations to the owner, the five-yearly actualisation exam, and the refrigeration company's conditions, five-year records and leak-loss notices are in lk-253a81e8-61cd-470c-af0b-98a65d0cf544, lk-5911cf88-dcb7-4f65-847b-939adb14c723, lk-e42e3712-a434-4791-9bef-c9c32a96ee9d, lk-0235126e-035f-4369-bd17-710737d820c2, lk-6e64fd9e-4903-484f-84f9-84586c33aea3 and lk-a455b0e3-ff92-4e13-aa33-3eec9a48195a."]}
```

## lk-7f2f0cab-1e65-4283-b610-ae50d6195315

- inputSha256: `e5f08f4ed004b9edee6d8bcfc9023ce6cb6fd996f3a9f399270b331e252ae0df`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-47b41c6dcc4cef7f7b796aea (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (cited), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-50e04f7371e59ac42b4124d5 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-086da9c2894b8eb6b5934cb3 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-01afb5af31d38be8da93c559 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-59d3933244af80437ad06d9b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-51bbddf11ef40c0360f1cb2d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-814a94a09a6922dd4e00b772 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7f2f0cab-1e65-4283-b610-ae50d6195315","kind":"obligation","title":"VLAREM II art. 6.8.1.2, third subparagraph (Part 6, chapter 6.8, section 6.8.1; wording from 26 November 2022, unchanged in the Codex copy of 13 December 2026): for fixed refrigeration installations and heat pumps using fluorinated greenhouse gases or ozone-depleting substances that are not classified establishments, the operations before a refrigeration installation or heat pump is put into service are carried out in accordance with EN 378 or an equivalent code of good practice; hermetically sealed systems of 500 W or less installed motive power are excluded from the chapter","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"De handelingen, voorafgaand aan de ingebruikname van een koelinstallatie of een warmtepomp, worden uitgevoerd conform de bepalingen van de norm EN 378 of een gelijkwaardige code van goede praktijk."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-086da9c2894b8eb6b5934cb3","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"HOOFDSTUK 6.8. NIET INGEDEELDE INSTALLATIES MET BETREKKING TOT GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"Afdeling 6.8.1. Niet-ingedeelde stationaire koelinstallaties"},{"sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"[en warmtepompen (ing. BVR 24 juni 2022, art. 39, I: 26 november 2022)]","id":"e6"}],"actor":{"text":"Persons carrying out the operations before a non-classified fixed refrigeration installation or heat pump with fluorinated greenhouse gases or ozone-depleting substances is put into service. The subparagraph is worded in the passive voice and does not say whether the duty rests on the installer, the operator or the owner.","evidenceIds":["e1","e2"]},"action":{"text":"Carry out the operations preceding the putting into service of a refrigeration installation or heat pump in accordance with standard EN 378 or an equivalent code of good practice.","evidenceIds":["e2"]},"conditions":[{"text":"Applies to fixed refrigeration installations and heat pumps using fluorinated greenhouse gases or ozone-depleting substances, within Part 6 (environmental conditions for non-classified establishments), chapter 6.8 and section 6.8.1 (non-classified stationary refrigeration installations and heat pumps).","evidenceIds":["e1","e3","e4","e5"]}],"exceptions":[{"text":"The chapter does not apply to hermetically sealed refrigeration systems with installed motive power of 500 W or less.","evidenceIds":["e1"]}],"timing":[{"text":"Before the putting into service of the installation. Wording of art. 6.8.1.2 in force from 26 November 2022. Heat pumps were added to the heading of section 6.8.1 by the government decree of 24 June 2022, art. 39, from 26 November 2022; the section was inserted by the government decree of 18 March 2016, art. 165, from 5 September 2016. The earlier wording of art. 6.8.1.2 and any transitional rule for heat pumps installed before 26 November 2022 are not archived and stay unknown.","evidenceIds":["e2","e1","e5","e6"]}],"quantities":[{"text":"Exclusion threshold: 500 W installed motive power.","evidenceIds":["e1"]}],"limitations":["Scope: the article sits in Part 6 of VLAREM II (non-classified establishments), chapter 6.8, section 6.8.1. A refrigeration installation or heat pump that is a classified establishment falls under Part 5, art. 5.16.3.3, instead; whether a given installation is classified depends on the classification list (subrubric 16.3), which was not read for this record.","EN 378 is a technical standard that is not archived; which edition is meant, which operations before commissioning it covers and what counts as an equivalent code of good practice are not stated and stay unknown.","The other rules of art. 6.8.1.2 are stated separately: the CFC and halon prohibition in lk-ab06291e-62fb-4c21-a646-8309e070764b and the application of conditions of art. 5.16.3.3 in lk-d21f2907-e579-4274-b4ee-6bf044251d45 (among them the maintenance to EN 378 of § 3, stated in lk-321b50e7-4590-42b1-a1cf-13bb53df0368). Who may install such an installation (recognised refrigeration technician and company under art. 6.8.1.1) is stated in lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69.","Archived Codex Vlaanderen consolidations of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…, and flemish-vlarem-ii-1995-codex-2026-12-13, SHA-256 7745d8da…), plain text without version IDs; the article heading gives 26 November 2022 as the start date of the archived wording of art. 6.8.1.2, and the 13 December 2026 table of contents shows it still in that version. The part, chapter and section headings come from that table of contents. Earlier wordings of art. 6.8.1.2 are not archived and later amendments were not verified against the Belgian Official Gazette.","LR5 improvement 2026-12-16: split from lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd after the MAJOR ATOMICITY finding of both blind Opus final reviews of package lp-67babae5559c7b8e22039ece (sessions run-lr5-opus-w16-g6-fa and -fb): stated the pre-commissioning duty of the third subparagraph as its own obligation, with the same section scope and 500 W chapter exclusion.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd","evidenceIds":["e2"],"note":"Atomic successor: the pre-commissioning duty under EN 378 or an equivalent code of art. 6.8.1.2, third subparagraph."}]}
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

## lk-d21f2907-e579-4274-b4ee-6bf044251d45

- inputSha256: `fba7750ffd457839db0ae6c30a13a0871cdeb92936758feaa3419aa56dec72dd`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-47b41c6dcc4cef7f7b796aea (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (cited), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-50e04f7371e59ac42b4124d5 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-086da9c2894b8eb6b5934cb3 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-01afb5af31d38be8da93c559 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-59d3933244af80437ad06d9b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-51bbddf11ef40c0360f1cb2d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-814a94a09a6922dd4e00b772 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d21f2907-e579-4274-b4ee-6bf044251d45","kind":"reference","title":"VLAREM II art. 6.8.1.2, fourth subparagraph (Part 6, chapter 6.8, section 6.8.1; wording from 26 November 2022, unchanged in the Codex copy of 13 December 2026): the conditions of art. 5.16.3.3, § 3, 1°, 2° and 3°, and §§ 4 to 8, written for classified refrigeration installations and heat pumps, also apply to fixed refrigeration installations and heat pumps using fluorinated greenhouse gases or ozone-depleting substances that are not classified establishments; hermetically sealed systems of 500 W or less installed motive power are excluded from the chapter","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-086da9c2894b8eb6b5934cb3","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"HOOFDSTUK 6.8. NIET INGEDEELDE INSTALLATIES MET BETREKKING TOT GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"Afdeling 6.8.1. Niet-ingedeelde stationaire koelinstallaties"},{"sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"[en warmtepompen (ing. BVR 24 juni 2022, art. 39, I: 26 november 2022)]","id":"e6"}],"actor":{"text":"Those to whom the referred conditions of art. 5.16.3.3 are addressed (for example the operator or the refrigeration technician), in relation to non-classified fixed refrigeration installations and heat pumps with fluorinated greenhouse gases or ozone-depleting substances; the fourth subparagraph itself names no addressee.","evidenceIds":["e1","e2"]},"action":{"text":"Apply also to these non-classified installations the conditions of art. 5.16.3.3, § 3, 1°, 2° and 3°, and § 4 to § 8, as they read for classified installations.","evidenceIds":["e2"]},"conditions":[{"text":"Applies to fixed refrigeration installations and heat pumps using fluorinated greenhouse gases or ozone-depleting substances, within Part 6 (environmental conditions for non-classified establishments), chapter 6.8 and section 6.8.1 (non-classified stationary refrigeration installations and heat pumps).","evidenceIds":["e1","e3","e4","e5"]}],"exceptions":[{"text":"The chapter does not apply to hermetically sealed refrigeration systems with installed motive power of 500 W or less.","evidenceIds":["e1"]}],"timing":[{"text":"Wording of art. 6.8.1.2 in force from 26 November 2022. Heat pumps were added to the heading of section 6.8.1 by the government decree of 24 June 2022, art. 39, from 26 November 2022; the section was inserted by the government decree of 18 March 2016, art. 165, from 5 September 2016. The earlier wording of art. 6.8.1.2 and any transitional rule for heat pumps installed before 26 November 2022 are not archived and stay unknown.","evidenceIds":["e1","e5","e6"]}],"quantities":[{"text":"Exclusion threshold of the chapter: 500 W installed motive power.","evidenceIds":["e1"]}],"limitations":["Scope: the article sits in Part 6 of VLAREM II (non-classified establishments), chapter 6.8, section 6.8.1. A refrigeration installation or heat pump that is a classified establishment falls under Part 5, art. 5.16.3.3, instead; whether a given installation is classified depends on the classification list (subrubric 16.3), which was not read for this record.","The referred conditions are not restated here. They are stated, for classified installations and in the version of art. 5.16.3.3 from 1 January 2026, in lk-321b50e7-4590-42b1-a1cf-13bb53df0368 (§ 3, 1° to 3°), lk-3cafab6c-90ac-4aef-88d0-c70ead473425 (§ 4), lk-94773bfd-06e6-45ec-9a88-d008cbffba75, lk-329ab7d4-00d2-4e42-ab5d-eb91b83ec40c, lk-54de26cc-088c-43b7-b6b8-b680987aed2c and lk-4842f531-8386-4146-a8c2-76902ec7fce5 (§ 6, first to fourth paragraph), lk-d495f9ac-3a55-40f1-bb54-441650587db0 (§ 7) and lk-f6e1e4a4-e269-4471-8ecb-80a4d540aa8e, lk-eaafb8e6-ac1d-4a12-b0be-8fac8ab049ab and lk-96ef0b55-8f1c-4008-9b28-1c65e9c12e00 (§ 8, 1° to 3°); § 5 (scope of the leak-loss rules) is stated within the § 6 to § 8 records. The referred paragraphs keep their own scope limits (for example § 5 for the leak-loss rules of §§ 6 to 8), stated in those records. The § 6 to § 8 records already name art. 6.8.1.2 as extending them to non-classified installations; the § 3 and § 4 records do not.","Art. 6.8.1.3 (version from 5 September 2016) separately makes art. 5.16.3.3, § 3, 4°, apply to non-classified stationary refrigeration installations (its text names refrigeration installations, not heat pumps); that condition is stated for classified installations in lk-e4f5b18a-6b0f-467b-bdd8-a75b78f63d09 and is not part of this record.","The other rules of art. 6.8.1.2 are stated separately: the CFC and halon prohibition in lk-ab06291e-62fb-4c21-a646-8309e070764b and the pre-commissioning duty under EN 378 in lk-7f2f0cab-1e65-4283-b610-ae50d6195315.","Archived Codex Vlaanderen consolidations of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…, and flemish-vlarem-ii-1995-codex-2026-12-13, SHA-256 7745d8da…), plain text without version IDs; the article heading gives 26 November 2022 as the start date of the archived wording of art. 6.8.1.2, and the 13 December 2026 table of contents shows it still in that version. The part, chapter and section headings come from that table of contents. Earlier wordings of art. 6.8.1.2 are not archived and later amendments were not verified against the Belgian Official Gazette.","LR5 improvement 2026-12-16: split from lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd after the MAJOR ATOMICITY finding of both blind Opus final reviews of package lp-67babae5559c7b8e22039ece (sessions run-lr5-opus-w16-g6-fa and -fb): stated the cross-application of art. 5.16.3.3 of the fourth subparagraph as its own reference record pointing to the existing records for the referred conditions (the earlier pointers to lk-68f85964-85b2-47c2-a1dc-4609a8572c8a and lk-d3995bd6-89c7-472d-8cc4-736711bbdc88 now go to their successors) and noted art. 6.8.1.3 (minor COVERAGE finding).","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd","evidenceIds":["e2"],"note":"Atomic successor: the application of art. 5.16.3.3, § 3, 1° to 3°, and §§ 4 to 8, to non-classified installations (art. 6.8.1.2, fourth subparagraph)."}]}
```

## lk-d89a8541-85ce-4798-be44-40a4ed608cc7

- inputSha256: `5c99500e22410425d92fb6eda33fef1993e7490bf8ad36065a83608e91b96eb6`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-2c390905117a6255981c1902 (cited), flemish-vlarel-2010/p-5b20cf43ad91d55180370518 (cited), flemish-vlarel-2010/p-4e30776d889927fab9d82cd4 (context), flemish-vlarel-2010/p-f7f08c3ed3758e785c6f3f9b (context), flemish-vlarel-2010/p-16e9d3ca9cba3292df37f583 (cited), flemish-vlarel-2010/p-ee93d5869b05ba42c4aeac54 (cited), flemish-vlarel-2010/p-8dd661c83759ed039a3bf548 (context), flemish-vlarel-2010/p-91d68568c345d21405d3046f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d89a8541-85ce-4798-be44-40a4ed608cc7","kind":"obligation","title":"VLAREL art. 53/7, 5° to 9°, with annex 21 (wording from 26 November 2022 and 1 October 2019): a recognised refrigeration company shows its equipment on request, ensures that its refrigeration technicians have during recognition-bound work the needed equipment, including calibrated measuring equipment and at least the annex 21 minimum equipment per certificate category (manifold, refrigerant recovery unit, certified cylinders, two-stage vacuum pump, scale, electronic leak detector of at least 5 g/year sensitivity, and others), prevents or minimises leaks, arranges recycling, reclamation or destruction of gases, and informs its staff about new technologies and new relevant environmental legislation on refrigeration installations and heat pumps","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"5° toont op verzoek het materiaal dat gebruikt wordt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"6° zorgt ervoor dat de koeltechnicus gedurende de erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen over de nodige apparatuur, instrumenten en materialen beschikt. Die apparatuur bevat gekalibreerde meetapparatuur en ten minste het materiaal, vermeld in bijlage 21, die bij dit besluit is gevoegd;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"7° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"8° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"9° licht het betrokken personeel in over nieuwe technologieën en nieuwe relevante milieuwetgeving met betrekking tot koelinstallaties en warmtepompen;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"manifold met soepele verbindingen | X | X | X"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"recuperatiegroep voor koelmiddelen waarbij na het overpompen een druk van 0,5 bar absoluut wordt bereikt | X | X | X"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"elektronische lekdetector met een lekdetectiegevoeligheid van ten minste 5 g/jaar | X | X | | X"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"tweetrapsvacuümpomp | X | X"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"weegschaal met een aanwijsnauwkeurigheid van minimaal 0,01 kg voor koelmiddelcilinders met een inhoud aan koelmiddel die kleiner is dan 30 kg, met een aanwijsnauwkeurigheid van minimaal 0,1 kg voor koelmiddelcilinders met een koelmiddelinhoud die groter is dan of gelijk is aan 30 kg, en met een minimale aanwijsnauwkeurigheid van 0,3% van de koelmiddelinhoud van de koelmiddelcilinder voor koelmiddelcilinders met een inhoud vanaf 300 kg"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :"}],"actor":{"text":"A recognised refrigeration company (art. 6, 7°, b)).","evidenceIds":["e11"]},"action":{"text":"Show equipment on request; make sure each refrigeration technician has the needed equipment, instruments and materials during recognition-bound work, including calibrated measuring equipment and at least the annex 21 list; prevent or minimise leaks; arrange recycling, reclamation or destruction; inform staff about new technologies and relevant environmental legislation.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Annex 21 sets the minimum equipment per certificate category in a table (columns for categories I to IV), for example a manifold with flexible connections, a refrigerant recovery unit reaching 0.5 bar absolute, a two-stage vacuum pump and an electronic leak detector.","evidenceIds":["e6","e7","e8","e9"]}],"quantities":[{"text":"Leak detector sensitivity at least 5 g/year; scale reading accuracy at least 0.01 kg for cylinders holding less than 30 kg of refrigerant (0.1 kg from 30 kg; 0.3% from 300 kg).","evidenceIds":["e8","e10"]}],"limitations":["The annex 21 table is extracted as plain text with 'X' columns; which item applies to which category must be read from the original table layout, which the extraction may not keep exactly.","No frequency for informing staff is set.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-361c3634d533370540abf974 (context by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

```text
ART 6.8.1.3. (vanaf 2016-09-05)
Voor niet-ingedeelde stationaire koelinstallaties gelden de voorwaarden, vermeld in artikel 5.16.3.3, § 3, 4°.
```

### flemish-vlarem-ii-1995 p-b9c4db29fbf26b73d8432dc2 (cited by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

```text
ART 6.8.2.1. (vanaf 2016-09-05)
De volgende werkzaamheden aan stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° controles op lekkage van brandbeveiligingsapparatuur als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen.
Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen moet het bedrijf waar de technicus voor brandbeveiligingsapparatuur werkt, erkend zijn als bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c), van het VLAREL.
Het eerste lid is niet van toepassing, wat brandbeveiligingsapparatuur met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen, vermeld in artikel 17/2, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende technicus voor brandbeveiligingsapparatuur. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor houders of de bijbehorende onderdelen van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995 p-a9cfcd2b9dbb68fb6ec57196 (context by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

```text
ART 6.8.3.1. (vanaf 2016-09-05)
De volgende werkzaamheden aan elektrische schakelinrichtingen met gefluoreerde broeikasgassen mogen alleen uitgevoerd worden door een erkende technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), van het VLAREL :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° terugwinning van gefluoreerde broeikasgassen.
Het eerste lid is niet van toepassing op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen, vermeld in artikel 17/3, 2°, van het VLAREL, op voorwaarde dat de werkzaamheden uitgevoerd worden onder toezicht van een erkende technicus voor elektrische schakelinrichtingen en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor elektrische schakelinrichtingen met gefluoreerde broeikasgassen.
Het eerste lid is tot 1 juli 2017 niet van toepassing voor de installatie, het onderhoud, de reparatie en de buitendienststelling van elektrische schakelinrichtingen met gefluoreerde broeikasgassen en voor de terugwinning van gefluoreerde broeikasgassen uit andere elektrische schakelinrichtingen dan hoogspanningsschakelaars.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-51bbddf11ef40c0360f1cb2d (cited by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51, lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69, lk-7f2f0cab-1e65-4283-b610-ae50d6195315, lk-ab06291e-62fb-4c21-a646-8309e070764b, lk-d21f2907-e579-4274-b4ee-6bf044251d45)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-814a94a09a6922dd4e00b772 (cited by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51, lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69, lk-7f2f0cab-1e65-4283-b610-ae50d6195315, lk-ab06291e-62fb-4c21-a646-8309e070764b, lk-d21f2907-e579-4274-b4ee-6bf044251d45)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-fe63b1fb2b5080806ac03053 (context by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

```text
6.9.0.1.
6.9.0.1. (05/03/2010 - ...)
[Afdeling 6.9.1. Winning van grondwater en boringen (ing. BVR 20 november 2009, art. 43)]
6.9.1.1.
6.9.1.1. (06/10/2024 - ...)
6.9.1.1bis.
6.9.1.1bis. (01/10/2019 - ...)
6.9.1.1ter.
6.9.1.1ter. (01/10/2019 - ...)
6.9.1.1quater.
6.9.1.1quater. (06/10/2024 - ...)
6.9.1.2.
6.9.1.2. (05/03/2010 - ...)
6.9.1.3.
6.9.1.3. (06/10/2024 - ...)
6.9.1.4.
6.9.1.4. (08/04/2025 - ...)
Afdeling 6.9.2. lozing in grondwater van huishoudelijk afvalwater
6.9.2.1.
6.9.2.1. (06/10/2024 - ...)
```

### flemish-vlarem-ii-1995 p-5ad147a377f2db4c0ea67b11 (context by lk-321b50e7-4590-42b1-a1cf-13bb53df0368, lk-3cafab6c-90ac-4aef-88d0-c70ead473425)

```text
§ 5. Voor de jaren waarin de BKG-installatie uitgesloten is van het EU-ETS geldt de verplichting, vermeld in paragraaf 1, niet. Ook voor de BKG-installaties, vermeld in rubriek 2.3.4.4 van de indelingslijst geldt de verplichting, vermeld in paragraaf 1, niet.
```

### flemish-vlarem-ii-1995 p-f289fe1ffb5ee0adb958e3b1 (cited by lk-321b50e7-4590-42b1-a1cf-13bb53df0368, lk-3cafab6c-90ac-4aef-88d0-c70ead473425)

```text
ART. 5.16.3.3. (vanaf 2026-01-01)
Koelinstallaties en warmtepompen
```

### flemish-vlarem-ii-1995 p-af0b0f3ae797ef9bb50013eb (context by lk-321b50e7-4590-42b1-a1cf-13bb53df0368, lk-3cafab6c-90ac-4aef-88d0-c70ead473425)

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

### flemish-vlarem-ii-1995 p-da4e59eb4615ddfcd60b4639 (cited by lk-321b50e7-4590-42b1-a1cf-13bb53df0368, lk-3cafab6c-90ac-4aef-88d0-c70ead473425)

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

### flemish-vlarem-ii-1995 p-407d00c046de4acd9048f66a (context by lk-3cafab6c-90ac-4aef-88d0-c70ead473425)

```text
§ 5. De bepalingen van de hiernavolgende paragrafen van dit artikel zijn van toepassing op koelinstallaties of warmtepompen met een nomi­nale koelmiddelinhoud van 3 kg of meer die gebruik maken van ozon­afbrekende stoffen en op koelinstallaties of warmtepompen die gefluoreerde broeikasgassen bevatten met een nominale koelmiddelinhoud van 5 ton CO2-equivalent of meer. De bepalingen van de hiernavolgende paragrafen van dit artikel zijn niet van toepassing op hermetisch afgesloten koelinstallaties of warmtepompen die gefluoreerde broeikasgassen bevatten met een nominale koelmiddelinhoud van minder dan 10 ton CO2-equivalent of ozonlaagafbrekende stoffen bevatten met een nominale koelmiddelinhoud van minder dan 6 kg mits dergelijke installaties als hermetisch afgesloten zijn geëtiketteerd.
```

### flemish-vlarem-ii-1995 p-81b6bad31d0cf4cf49f9650f (context by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
ART. 5.60.2. (vanaf 2022-11-26)
Groeven, graverijen, uitgravingen of andere putten mogen geheel of gedeeltelijk opgevuld worden met niet-verontreinigde bodemmaterialen, meer bepaald bodemmaterialen die een fysische scheiding hebben ondergaan en gereinigde bodemmaterialen die voor de fysische samenstelling voldoen aan de voorwaarden, vermeld in artikel 162 van het VLAREBO-besluit van 14 december 2007. In den droge wordt er opgevuld met steekvaste bodemmaterialen.
Wat de chemische samenstelling betreft, voldoen de bodematerialen aan de waarden voor vrij gebruik van bodemmaterialen, vermeld in bijlage V van het VLAREBO-besluit van 14 december 2007.
Behalve voor de bovenste laag van 150 cm waarvoor met toepassing van het standstillbeginsel de actuele milieukwaliteit moet worden gerespecteerd, kan in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit van de waarden, vermeld in het tweede lid, afgeweken worden :
1° voor groeven, graverijen, uitgravingen of andere putten die conform hun nabestemming ingedeeld worden in bestemmingstype I, II en III, tot maximaal 80 % van de overeenstemmende bodemsaneringsnormen van het overeenkomstige bestemmingstype, vermeld in bijlage IV van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;
2° voor groeven, graverijen, uitgravingen of andere putten die conform hun nabestemming ingedeeld worden in bestemmingstype IV en V, tot maximaal de waarden voor bestemmingstype III, vermeld in bijlage IV van hetzelfde besluit.
Voor elke opvulling levert de bouwheer via een studie, die een bodemsaneringsdeskundige volgens de standaardprocedure uitgevoerd heeft, het bewijs van de volgende elementen:
1° het gebruik van de bodemmaterialen als bodem heeft geen negatieve effecten op het watersysteem en kan geen bijkomende verontreiniging van het grondwater veroorzaken;
2° mogelijke blootstelling aan de verontreinigde stoffen levert geen extra risico op.
In die studie worden de milieukenmerken van de bodemmaterialen geëvalueerd afhankelijk van de milieukenmerken van de ontvangende grond.
Tevens kunnen op basis van de geologische en hy­dro­geolo­gische gegevens van de inplantingsplaats of op basis van de kwetsbaarheid van het grondwater in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit strengere waarden worden be­paald.
In functie van de plaatselijke omstandigheden en de beoogde vegetatie kan in de vergunning de bovenste laag van 150 cm waarvoor met toepassing van het standstillbeginsel de actuele milieukwaliteit moet worden gerespecteerd, tot 2 meter uitgebreid worden.
```

### flemish-vlarem-ii-1995 p-47b41c6dcc4cef7f7b796aea (cited by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69, lk-7f2f0cab-1e65-4283-b610-ae50d6195315, lk-ab06291e-62fb-4c21-a646-8309e070764b, lk-d21f2907-e579-4274-b4ee-6bf044251d45)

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

### flemish-vlarem-ii-1995 p-9d383e2397d2f6602ebad21a (cited by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69, lk-7f2f0cab-1e65-4283-b610-ae50d6195315, lk-ab06291e-62fb-4c21-a646-8309e070764b, lk-d21f2907-e579-4274-b4ee-6bf044251d45)

```text
ART 6.8.1.2. (vanaf 2022-11-26)
Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder.
Het is verboden chloorfluorkoolstoffen en halonen aan te wenden in of voorhanden te houden voor koelinstallaties en warmtepompen.
De handelingen, voorafgaand aan de ingebruikname van een koelinstallatie of een warmtepomp, worden uitgevoerd conform de bepalingen van de norm EN 378 of een gelijkwaardige code van goede praktijk.
De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel.
```

### flemish-vlarem-ii-1995 p-36e238dc91ad289c98f8ff58 (context by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69, lk-7f2f0cab-1e65-4283-b610-ae50d6195315, lk-ab06291e-62fb-4c21-a646-8309e070764b, lk-d21f2907-e579-4274-b4ee-6bf044251d45)

```text
ART 6.13.1.1. (vanaf 2022-12-12)
Dit hoofdstuk is van toepassing op de volgende inrichtingen:
1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;
2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;
3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;
4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;
5° vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-59d3933244af80437ad06d9b (context by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69, lk-7f2f0cab-1e65-4283-b610-ae50d6195315, lk-ab06291e-62fb-4c21-a646-8309e070764b, lk-d21f2907-e579-4274-b4ee-6bf044251d45)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-50e04f7371e59ac42b4124d5 (context by lk-7f2f0cab-1e65-4283-b610-ae50d6195315, lk-ab06291e-62fb-4c21-a646-8309e070764b, lk-d21f2907-e579-4274-b4ee-6bf044251d45)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-086da9c2894b8eb6b5934cb3 (cited by lk-7f2f0cab-1e65-4283-b610-ae50d6195315, lk-ab06291e-62fb-4c21-a646-8309e070764b, lk-d21f2907-e579-4274-b4ee-6bf044251d45)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-01afb5af31d38be8da93c559 (context by lk-7f2f0cab-1e65-4283-b610-ae50d6195315, lk-ab06291e-62fb-4c21-a646-8309e070764b, lk-d21f2907-e579-4274-b4ee-6bf044251d45)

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

