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
  "seconds": 12.1,
  "detail": "run by the remote factory executor at c8a385ddd4fd1fb0828614f9cce77d79866f310f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.7,
  "detail": "run by the remote factory executor at c8a385ddd4fd1fb0828614f9cce77d79866f310f"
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

## lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69

- inputSha256: `40604bc1bdaf3619d031175ebb884d2ae60fa690bd72e9f2fb084ff56190f5d3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-81b6bad31d0cf4cf49f9650f (context), flemish-vlarem-ii-1995/p-47b41c6dcc4cef7f7b796aea (cited), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (cited), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-59d3933244af80437ad06d9b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-51bbddf11ef40c0360f1cb2d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-814a94a09a6922dd4e00b772 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69","kind":"obligation","title":"Work on non-classified stationary refrigeration installations and heat pumps (VLAREM II art. 6.8.1.1, section 6.8.1, wording from 26 November 2022): installation, maintenance, repair, decommissioning, leak checks and recovery of fluorinated greenhouse gases or ozone-depleting substances may be done only by a refrigeration technician recognised under VLAREL with a certificate of the matching category; for installation, maintenance, repair and decommissioning the technician's company must also be recognised as a refrigeration company; for installations with fluorinated greenhouse gases only, a registered trainee may work for at most two years under a certified technician's supervision; hermetically sealed refrigeration systems of 500 W installed motive power or less are outside chapter 6.8 (art. 6.8.1.2)","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47b41c6dcc4cef7f7b796aea","versionStart":"2022-11-26","quote":"De volgende werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie :\n1° installatie, onderhoud, reparatie en buitendienststelling;\n2° controles op lekkage van koelinstallaties of warmtepompen als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;\n3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47b41c6dcc4cef7f7b796aea","versionStart":"2022-11-26","quote":"Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen is het bedrijf waar de koeltechnicus werkt, erkend als koeltechnisch bedrijf als vermeld in artikel 6, 7°, b), van het VLAREL."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47b41c6dcc4cef7f7b796aea","versionStart":"2022-11-26","quote":"Het eerste lid is niet van toepassing, wat stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is van een certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal twee jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als koeltechnicus voor de betreffende categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47b41c6dcc4cef7f7b796aea","versionStart":"2022-11-26","quote":"Het eerste lid is niet van toepassing op een persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties of warmtepompen met een nominale koelmiddelinhoud van minder dan drie kilogram, op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift. De opleiding behandelt ten minste de onderwerpen, vermeld in de bijlage bij uitvoeringsverordening (EU) 2015/2067, over de terugwinning van ozonlaagafbrekende stoffen. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs daarvan voor."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47b41c6dcc4cef7f7b796aea","versionStart":"2022-11-26","quote":"Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47b41c6dcc4cef7f7b796aea","versionStart":"2022-11-26","quote":"Het eerste lid is niet van toepassing op een persoon die de werkzaamheden uitvoert aan koelinstallaties of warmtepompen die gefluoreerde broeikasgassen maar geen ozonlaagafbrekende stoffen bevatten, en die voldoet aan de voorwaarde, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"Afdeling 6.8.1. Niet-ingedeelde stationaire koelinstallaties (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)][en warmtepompen (ing. BVR 24 juni 2022, art. 39, I: 26 november 2022)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"6.8.1.1. (26/11/2022 - ...)"}],"actor":{"text":"Persons and companies carrying out work on non-classified stationary refrigeration installations or heat pumps containing fluorinated greenhouse gases or ozone-depleting substances (section 6.8.1 of VLAREM II; classified installations fall under art. 5.16.3.3, § 1bis).","evidenceIds":["e1","e2","e8"]},"action":{"text":"Have the listed work done only by a recognised refrigeration technician (VLAREL art. 6, 2°, e) holding a certificate of the matching category; for installation, maintenance, repair or decommissioning, the technician's employer must be recognised as a refrigeration company (VLAREL art. 6, 7°, b).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Covered activities: installation, maintenance, repair and decommissioning; leak checks under art. 4 of Regulation (EU) No 517/2014 and art. 23 of Regulation (EC) No 1005/2009; recovery of the gases. The company recognition applies only to installation, maintenance, repair and decommissioning.","evidenceIds":["e1","e2"]},{"text":"Scope: section 6.8.1 of VLAREM II, non-classified stationary refrigeration installations and heat pumps.","evidenceIds":["e8"]}],"exceptions":[{"text":"For fluorinated greenhouse gases, a person registered for training towards the certificate may do the work under supervision of a certified recognised technician who bears full responsibility, for at most two years from registration; proof of registration on request.","evidenceIds":["e3"]},{"text":"A person recovering ozone-depleting substances (not fluorinated gases) from installations with a nominal refrigerant charge below three kilograms, with proof of suitable training.","evidenceIds":["e4"]},{"text":"A person working on installations that contain fluorinated greenhouse gases but no ozone-depleting substances and who meets the condition of art. 3(3) of Implementing Regulation (EU) 2015/2067.","evidenceIds":["e6"]},{"text":"Manufacturing and repair activities at the manufacturer's sites for stationary refrigeration installations or heat pumps with fluorinated greenhouse gases.","evidenceIds":["e5"]},{"text":"Chapter 6.8, including this article, does not apply to hermetically sealed refrigeration systems with an installed motive power of 500 W or less (art. 6.8.1.2, first paragraph; stated with the rest of that article in lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd). EU certification rules are not affected by this Flemish exclusion.","evidenceIds":["e7"]}],"timing":[{"text":"Trainee exemption lasts at most two years from the date of registration for the training and ends when the person obtains recognition.","evidenceIds":["e3"]},{"text":"Article wording from 26 November 2022, still the version listed in the Codex copy of the versions in force on 13 December 2026.","evidenceIds":["e9"]}],"quantities":[{"text":"Ozone-depleting recovery exemption applies below three kilograms of nominal refrigerant charge.","evidenceIds":["e4"]},{"text":"Chapter exclusion for hermetically sealed refrigeration systems of 500 W installed motive power or less.","evidenceIds":["e7"]}],"limitations":["The text still cites Regulation (EU) No 517/2014, Regulation (EC) No 1005/2009 and Implementing Regulation (EU) 2015/2067; see the currency lines below. EU-level F-gas duties are in the eu-f-gas-regulation-2024-573 propositions.","The VLAREL recognition conditions are not claimed here (see the last limitation for the records that state them); Flie could store a technician's certificate and category as the company's own data, not as verified recognition.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) shows arts. 6.8.1.1 and 6.8.1.2 still in the version from 26 November 2022, word for word the same. Later amendments were not verified against the Belgian Official Gazette.","LR5 improvement 2026-12-16 (currency of EU references): Regulation (EU) 2024/573, art. 37(1) and (5), repealed Regulation (EU) No 517/2014 and reads references to it under the correlation table of its annex X, which maps art. 4 (leak checks) to art. 5 of Regulation 2024/573 (eu-f-gas-regulation-2024-573); the EU leak-check thresholds and frequencies are not restated here. Whether Regulation (EC) No 1005/2009, cited for ozone-depleting substances, has been replaced (the wave notes name Regulation (EU) 2024/590) could not be verified because that regulation is not archived; the current ODS reference stays unknown. The Flemish text itself was not amended to the new references.","LR5 improvement 2026-12-16 (certification references): Implementing Regulation (EU) 2024/2215, art. 11, repealed Implementing Regulation (EU) 2015/2067 and reads references to it under the correlation table of its annex II (art. 3 to art. 3); its art. 3(3) carries the same two exemptions as the old art. 3(3) (brazing, soldering or welding under supervision of a certificate holder; recovery of F-gases from WEEE equipment under 3 kg and under 5 t CO2-eq in permitted premises by trained staff of the permit holder). Its art. 10 lets holders of category I to IV certificates under 2015/2067 keep using them only after upgrading to certificate A1, A2, D or E respectively; how the Flemish 'certificate of the matching category' maps to the new types was not verified (eu-fgas-certification-implementing-regulation-2024-2215).","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w16-b729-a and -b, package lp-b72945b5900f23e72b6e526a) found the art. 6.8.1.2 chapter exclusion for hermetic systems of 500 W or less missing and the title extending the company recognition to leak checks and recovery and the trainee exemption to ozone-depleting substances; the exclusion is added with its quotation, the title follows the action and exceptions, the non-classified scope is stated with the Codex heading and the joined exception is split in two. Quotations re-checked against the archived text.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked.","The VLAREL side (source flemish-vlarel-2010) was read later: recognition by right of refrigeration technicians per category, their registrations to the owner, the five-yearly actualisation exam, and the refrigeration company's conditions, five-year records and leak-loss notices are in lk-253a81e8-61cd-470c-af0b-98a65d0cf544, lk-5911cf88-dcb7-4f65-847b-939adb14c723, lk-e42e3712-a434-4791-9bef-c9c32a96ee9d, lk-0235126e-035f-4369-bd17-710737d820c2, lk-6e64fd9e-4903-484f-84f9-84586c33aea3 and lk-a455b0e3-ff92-4e13-aa33-3eec9a48195a."]}
```

## lk-e6afef88-0b04-4f34-9208-0fa8d54e6666

- inputSha256: `5e8d9a1629f5dec033d354247f4090244a9bbbbafec16ddc00af2a5847b1553d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995-codex-2026-12-13/p-4c991a069bd967bd2ba75c67 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-f42711f05f4679c5faac87a0 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-0e01702574341aa8190530a2 (context), flemish-vlarem-ii-1995/p-dc0441e31a57ebdf7cfb59b3 (context), flemish-vlarem-ii-1995/p-cc02c977cf5ad294cfc2ca20 (cited), flemish-vlarem-ii-1995/p-e1bce604a095c9d9da21b6d6 (context), flemish-vlarem-ii-1995/p-16c9e0023593f4500d38f76d (cited), flemish-vlarem-ii-1995/p-1c8b3578ede7a198e7bdfb3b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e6afef88-0b04-4f34-9208-0fa8d54e6666","kind":"obligation","title":"VLAREM II art. 5.2.2.5bis.2, third to seventh paragraphs (version from 1 October 2019; subsection 5.2.2.5bis, installations storing and treating waste electrical and electronic equipment): fluorinated greenhouse gases or ozone-depleting substances from stationary refrigeration installations may only be recovered by a refrigeration technician recognised under VLAREL art. 6, 2°, e) holding a certificate of the matching category; for installations with fluorinated greenhouse gases only, a trainee enrolled for that certificate working under a recognised technician's supervision for at most two years, and a person meeting art. 3(3) of Implementing Regulation (EU) 2015/2067, are exempt; a trained person recovering only ozone-depleting substances from installations under 3 kg, and manufacturing and repair at the manufacturer's sites for F-gas installations, are also exempt","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-f42711f05f4679c5faac87a0","quote":"Subafdeling 5.2.2.5bis. Inrichtingen voor het opslaan en behandelen van afgedankte elektrische en elektronische apparaten, batterijen en accu's (ing. BVR 3 mei 2019, art. 51, I: 1 oktober 2019)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cc02c977cf5ad294cfc2ca20","versionStart":"2019-10-01","quote":"wordt niet-herbruikbare afgedankte elektrische of elektronische apparatuur op de volgende wijze verwerkt:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16c9e0023593f4500d38f76d","versionStart":"2019-10-01","quote":"Gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit stationaire koelinstallaties mogen alleen teruggewonnen worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16c9e0023593f4500d38f76d","versionStart":"2019-10-01","quote":"Het derde lid is niet van toepassing voor stationaire koelinstallaties met gefluoreerde broeikasgassen als de persoon in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is vaneen certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de terugwinning. Die vrijstelling van de erkenningsverplichting is gedurende maximaal twee jaar, vanaf de datum van de inschrijving voor de opleiding, toegestaan en vervalt als de persoon een erkenning als koeltechnicus voor de overeenkomstige categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een inschrijvingsbewijs voor."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16c9e0023593f4500d38f76d","versionStart":"2019-10-01","quote":"Het derde lid is niet van toepassing voor stationaire koelinstallaties met gefluoreerde broeikasgassen als de persoon voldoet aan de voorwaarden, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16c9e0023593f4500d38f76d","versionStart":"2019-10-01","quote":"Het derde lid is niet van toepassing als de persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties met een nominale koelmiddelinhoud van minder dan drie kilogram op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16c9e0023593f4500d38f76d","versionStart":"2019-10-01","quote":"Het derde lid is niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties met gefluoreerde broeikasgassen."}],"actor":{"text":"Person recovering fluorinated greenhouse gases or ozone-depleting substances from stationary refrigeration installations in an installation of subsection 5.2.2.5bis, and the operator of that installation.","evidenceIds":["e3","e1"]},"action":{"text":"Recover the gases only as, or through, a VLAREL-recognised refrigeration technician (art. 6, 2°, e)) holding a certificate of the matching category.","evidenceIds":["e3"]},"conditions":[{"text":"The recovery concerns fluorinated greenhouse gases or ozone-depleting substances from stationary refrigeration installations, within subsection 5.2.2.5bis.","evidenceIds":["e3","e1","e2"]}],"exceptions":[{"text":"For stationary refrigeration installations with fluorinated greenhouse gases only: a person enrolled in a training for the certificate (VLAREL art. 17/1, 2°) who works under the supervision and full responsibility of a recognised, certified technician, for at most two years from enrolment; proof of enrolment is shown on request.","evidenceIds":["e4"]},{"text":"For stationary refrigeration installations with fluorinated greenhouse gases only: a person meeting the conditions of art. 3(3) of Implementing Regulation (EU) 2015/2067.","evidenceIds":["e5"]},{"text":"A person recovering only ozone-depleting substances, not fluorinated greenhouse gases, from installations with a nominal refrigerant charge below three kilograms, with proof of suitable training.","evidenceIds":["e6"]},{"text":"Manufacturing and repair activities at the manufacturer's sites for stationary refrigeration installations with fluorinated greenhouse gases.","evidenceIds":["e7"]}],"timing":[{"text":"The trainee exemption lasts at most two years from the date of enrolment and ends when the person obtains recognition.","evidenceIds":["e4"]}],"quantities":[{"text":"Ozone-depleting-substance exemption below three kilograms of nominal refrigerant charge.","evidenceIds":["e6"]}],"limitations":["Archived Codex Vlaanderen plain-text VLAREM II (flemish-vlarem-ii-1995), art. 5.2.2.5bis.2 in the version 'vanaf 2019-10-01'. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) lists art. 5.2.2.5bis.2 still from 1 October 2019 with the same wording. Later amendments and the Belgian Official Gazette text were not verified.","Subsection 5.2.2.5bis covers installations for storing and treating waste electrical and electronic equipment, batteries and accumulators (classified installations, Part 5). Relevance to a construction company is low: only where it operates such an installation. Work on customers' refrigeration installations is governed by art. 5.16.3.3, § 1bis (lk-f64d21e3-c05c-452a-a406-279fc0d93d6c) and art. 6.8.1.1 (lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69).","The text cites Implementing Regulation (EU) 2015/2067 under Regulation (EU) No 517/2014. Implementing Regulation (EU) 2024/2215, art. 11, repealed Regulation 2015/2067 and reads references to it under its annex II (art. 3 to art. 3); its art. 3(3) carries the same two exemptions, and its art. 10 lets category I to IV certificates be used only after upgrading to A1, A2, D or E. Regulation (EU) 2024/573, art. 37, repealed Regulation 517/2014. How the Flemish 'certificate of the matching category' maps to the new types was not verified.","LR5 improvement 2026-12-16: split from the compound record lk-68a804fd-da5e-4a1a-88ae-6ed31cb2199e, which two blind Opus initial reviews (run-lr5-opus-w16-b729-a and -b, package lp-b72945b5900f23e72b6e526a) found joining independently triggered duties; this record states the reservation of recovery from stationary refrigeration installations to recognised, certified refrigeration technicians, with its four exceptions limited as in the text (art. 5.2.2.5bis.2, third to seventh paragraphs). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-68a804fd-da5e-4a1a-88ae-6ed31cb2199e","evidenceIds":["e1"],"note":"Atomic successor: the reservation of recovery from stationary refrigeration installations to recognised, certified refrigeration technicians, with its four exceptions limited as in the text (art. 5.2.2.5bis.2, third to seventh paragraphs)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-5ad147a377f2db4c0ea67b11 (context by lk-321b50e7-4590-42b1-a1cf-13bb53df0368)

```text
§ 5. Voor de jaren waarin de BKG-installatie uitgesloten is van het EU-ETS geldt de verplichting, vermeld in paragraaf 1, niet. Ook voor de BKG-installaties, vermeld in rubriek 2.3.4.4 van de indelingslijst geldt de verplichting, vermeld in paragraaf 1, niet.
```

### flemish-vlarem-ii-1995 p-f289fe1ffb5ee0adb958e3b1 (cited by lk-321b50e7-4590-42b1-a1cf-13bb53df0368)

```text
ART. 5.16.3.3. (vanaf 2026-01-01)
Koelinstallaties en warmtepompen
```

### flemish-vlarem-ii-1995 p-af0b0f3ae797ef9bb50013eb (context by lk-321b50e7-4590-42b1-a1cf-13bb53df0368)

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

### flemish-vlarem-ii-1995 p-96c670cf8f08b43a3ea7fe58 (cited by lk-321b50e7-4590-42b1-a1cf-13bb53df0368)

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

### flemish-vlarem-ii-1995 p-da4e59eb4615ddfcd60b4639 (context by lk-321b50e7-4590-42b1-a1cf-13bb53df0368)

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

### flemish-vlarem-ii-1995 p-47b41c6dcc4cef7f7b796aea (cited by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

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

### flemish-vlarem-ii-1995 p-9d383e2397d2f6602ebad21a (cited by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
ART 6.8.1.2. (vanaf 2022-11-26)
Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder.
Het is verboden chloorfluorkoolstoffen en halonen aan te wenden in of voorhanden te houden voor koelinstallaties en warmtepompen.
De handelingen, voorafgaand aan de ingebruikname van een koelinstallatie of een warmtepomp, worden uitgevoerd conform de bepalingen van de norm EN 378 of een gelijkwaardige code van goede praktijk.
De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel.
```

### flemish-vlarem-ii-1995 p-36e238dc91ad289c98f8ff58 (context by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
ART 6.13.1.1. (vanaf 2022-12-12)
Dit hoofdstuk is van toepassing op de volgende inrichtingen:
1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;
2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;
3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;
4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;
5° vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-59d3933244af80437ad06d9b (context by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-51bbddf11ef40c0360f1cb2d (cited by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-814a94a09a6922dd4e00b772 (context by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-4c991a069bd967bd2ba75c67 (context by lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-f42711f05f4679c5faac87a0 (cited by lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-0e01702574341aa8190530a2 (context by lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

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

### flemish-vlarem-ii-1995 p-dc0441e31a57ebdf7cfb59b3 (context by lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
§ 7. De exploitant beschikt over een voldoende uitgebouwde waterzuiveringsinstallatie die het afvalwater zuivert om in alle omstandigheden te voldoen aan lozingsnormen geldend voor het lozen in oppervlaktewater. Afvalwater dat niet kan behandeld worden in de afvalwaterbehandelingsinstallatie wordt afgevoerd naar een geschikte verwerkingsinrichting.
```

### flemish-vlarem-ii-1995 p-cc02c977cf5ad294cfc2ca20 (cited by lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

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

### flemish-vlarem-ii-1995 p-e1bce604a095c9d9da21b6d6 (context by lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
11) uitwendige elektrische kabels;
12) onderdelen die vuurvaste keramische vezels bevatten;
13) alle onderdelen die radioactieve stoffen bevatten;
14) alle vloeistoffen;
b) de volgende onderdelen worden als volgt behandeld:
1) beeldbuizen: de fluorescerende laag wordt afgezonderd;
2) gasontladingslampen: het kwik wordt afgezonderd.
```

### flemish-vlarem-ii-1995 p-16c9e0023593f4500d38f76d (cited by lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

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

### flemish-vlarem-ii-1995 p-1c8b3578ede7a198e7bdfb3b (context by lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
ART 5.2.2.5bis.3. (vanaf 2019-10-01)
De selectieve behandeling, vermeld in artikel 5.2.2.5bis.1 en 5.2.2.5bis.2, van materialen en onderdelen van afgedankte elektrische of elektronische apparatuur wordt, rekening houdend met milieuoverwegingen en de wenselijkheid van voorbereiding voor hergebruik en recyclage, zo toegepast dat het op milieuverantwoorde wijze voorbereiden voor hergebruik en recycleren van onderdelen van complete apparaten niet bemoeilijkt wordt.
```

