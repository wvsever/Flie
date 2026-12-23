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
  "seconds": 9.2,
  "detail": "run by the remote factory executor at 95244c72abc0ef92e2067ad3052279227c409446"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.7,
  "detail": "run by the remote factory executor at 95244c72abc0ef92e2067ad3052279227c409446"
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

## lk-408360ec-33dc-4ca9-8f79-21bea130a36a

- inputSha256: `544e12714a8c156e629ffd7aa02b3c31cc4578b4896fc96ea252990e19234889`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-a8ca442caf8b92d029def3b1 (context), flemish-vlarebo-2007/p-3f25c0c310ea490484d1ec0e (cited), flemish-vlarebo-2007/p-85afec1b9c7133d09bfdbd11 (context), flemish-vlarebo-2007/p-4f7cc932ed30d95d38a4bd51 (context), flemish-vlarebo-2007/p-d37e6331c3be775f7b67dab2 (cited), flemish-vlarebo-2007/p-57d6aa2d8ec269ac464ec189 (cited), flemish-vlarebo-2007/p-4c26cbbf4b8071721c8ef43e (cited), flemish-vlarebo-2007/p-e4eade3c2e83b957d11b808d (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-408360ec-33dc-4ca9-8f79-21bea130a36a","kind":"reference","title":"VLAREBO Annex I (version from 1 April 2019): historical rubric 29.5.7, degreasing of metals or metal objects with organic solvents, categories O and B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3f25c0c310ea490484d1ec0e","versionId":"1356683","versionStart":"2019-04-01","quote":"Metalen of voorwerpen uit metaal (bewerking of behandeling van)"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"29.5.7."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"Ontvetten van metalen of voorwerpen van metaal door middel van:"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"gehalogeneerde oplosmiddelen of oplosmiddelen met een ontvlammingspunt tot en met 55° C met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"10 l tot en met 1.000 l, wanneer de inrichting volledig is gelegen in een industriegebied"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"O"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"10 l tot en met 300 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"O"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 1.000 l tot en met 5.000 l wanneer de inrichting volledig is gelegen in een industriegebied"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 300 l tot en met 5.000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 5.000 l"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"andere organische oplosmiddelen met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 1.000 l tot en met 5.000 l wanneer de inrichting volledig is gelegen in een industriegebied"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 300 l tot en met 5.000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 5.000 l"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e24","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e25","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e26","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e27","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e28","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e29","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e30","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e31","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation whose operation began before 1 June 2015 and that matches archived rubric 29.5.7. The table classifies installations; it does not name a contractor.","evidenceIds":["e2","e3","e18"]},"action":{"text":"The archived table lists category O for the small volumes of 1° and category B for the larger volumes of 1° and 2°.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17"]},"conditions":[{"text":"Operation began before 1 June 2015, and the actual installation matches the description of the row. For operations begun after 31 May 2015, column 8 of the classification list applies, not this row.","evidenceIds":["e18","e25","e26"]},{"text":"The rubric number is only indicative. The wording, references and the explanations, notes and exceptions are those of the VLAREM I classification list as in force on 31 May 2015 (footnotes 1 to 4).","evidenceIds":["e21","e22","e23","e24"]},{"text":"The row is part of rubric 29.5, working or treatment of metals or metal objects.","evidenceIds":["e1"]},{"text":"The volume is the total capacity of the treatment and rinsing baths or, if no such baths are used, of the vessels that collect the chemicals used.","evidenceIds":["e4","e13"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e27","e28","e29","e30","e31"]}],"timing":[{"text":"Annex I legend: category O: exploratory soil investigation at transfer, closure and bankruptcy; category B: exploratory soil investigation at transfer, closure and bankruptcy and every ten years.","evidenceIds":["e19","e20"]}],"quantities":[{"text":"1°, halogenated solvents or solvents with a flash point up to and including 55 °C, 10 to 1,000 litres entirely in an industrial area, or 10 to 300 litres wholly or partly elsewhere: category O.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"1°, more than 1,000 to 5,000 litres entirely in an industrial area, more than 300 to 5,000 litres wholly or partly elsewhere, or more than 5,000 litres anywhere: category B.","evidenceIds":["e4","e9","e10","e11","e12"]},{"text":"2°, other organic solvents, more than 1,000 to 5,000 litres entirely in an industrial area, more than 300 to 5,000 litres wholly or partly elsewhere, or more than 5,000 litres anywhere: category B.","evidenceIds":["e13","e14","e15","e16","e12","e17"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period and the specific facts.","Row hierarchy and category letters checked against the archived HTML table (global rows 631 to 641).","The category alone does not settle the actual due date of an investigation or whether a new one is required. Check arts. 61 and 62 (art. 62 has another archived version from 6 December 2026), the exemptions of art. 64 and the site history.","The VLAREM I list as in force on 31 May 2015 is not in the archive, so its notes and exceptions for this rubric are unknown. No general duty for a construction site or a contractor follows from this row.","For other organic solvents (2°) the archived table lists no band a), so smaller volumes are not classified by this row.","Degreasing without organic solvents is not covered by this row. Whether an installation also falls under rubric 29.5.5 was not settled.","The same row appears in another archived version of the annex for rubric 29 (from 1 April 2019)."]}
```

## lk-554d663e-8b4d-455a-8365-baf03cd53cee

- inputSha256: `8cbf8a40db5e947477b89b5a84bdd4661299c43a3bb1ad82a307eb87cdcf0112`
- dependencyDigests: `{"lk-706711d3-e828-4e53-9730-a88642876483": "d5cb6285cc0717fbcad35f6cebfdbcba8ce14ac004e5164fea1cf093f4c22c70"}`
- passages: flemish-vlarebo-2007/p-1dcc6a7498e57c4cd9aaf0db (context), flemish-vlarebo-2007/p-25f01f101b82cc522e5f68f3 (cited), flemish-vlarebo-2007/p-063c3a200428a00c97dc32d5 (context), flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (cited), flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (cited), flemish-vlarebo-2007/p-295fd8943f03fcd11670796f (context), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-2d72bfa64d923795dc21819e (cited), flemish-vlarebo-2007/p-e3e00eb355a6fcd537cf0338 (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context), flemish-vlarebo-2007/p-6fb322968c4e242d4c43e1da (context)

```json
{"schemaVersion":"1.2.0","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"authorityType":"LEGISLATION","id":"lk-554d663e-8b4d-455a-8365-baf03cd53cee","kind":"obligation","title":"VLAREBO art. 200, second paragraph (version from 23 January 2025): in the art. 200 procedure for works for which no technical report is required (art. 173/1, § 1, second paragraph, first sentence), the works contractor reports the quantity of soil materials delivered to the recognised soil management organisation after the works are carried out","evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-25f01f101b82cc522e5f68f3","versionId":"1520657","versionStart":"2025-01-23","quote":"Na de uitvoering van de werken meldt de uitvoerder van de werken de hoeveelheid geleverde bodemmaterialen aan de erkende bodembeheerorganisatie."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-25f01f101b82cc522e5f68f3","versionId":"1520657","versionStart":"2025-01-23","quote":"Voor de start van het transport, vermeld in artikel artikel 173/1, §1, tweede lid, meldt de uitvoerder van de werken het transport van de bodemmaterialen aan de erkende bodembeheerorganisatie."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"Voor de werken waarvoor geen technisch verslag moet worden opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 200."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-2d72bfa64d923795dc21819e","versionId":"1494947","versionStart":"2024-09-01","quote":"uitvoerder van de werken : de natuurlijke persoon of rechtspersoon die de werken uitvoert in opdracht en voor rekening van de initiatiefnemer van de werken;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen"}],"actor":{"text":"Works contractor (uitvoerder van de werken: the natural or legal person carrying out the works on the instructions and for the account of the initiator of the works, art. 158, 10°).","evidenceIds":["e1","e4"]},"action":{"text":"Reports the quantity of soil materials delivered to the recognised soil management organisation.","evidenceIds":["e1"]},"conditions":[{"text":"Works for which no technical report has to be drawn up (art. 173 exemptions): art. 173/1, § 1, second paragraph, first sentence sends the transport report for those works to the procedure of art. 200, whose second paragraph sets this quantity report. Art. 200, second paragraph does not itself say that it applies only where a transport report was made under its first paragraph; whether it applies where art. 173/1, § 2 lifts the transport report (vehicles below 3.5 tonnes) or where the report takes the form of a mutual agreement under art. 173/1, § 3 is not stated and stays unknown.","evidenceIds":["e3","e2","e1","e6"]},{"text":"Scope: chapter on the traceability and use of soil materials as soil, for structural soil use or in a form-stable product (art. 159).","evidenceIds":["e5"]}],"timing":[{"text":"After the works are carried out; no number of days is set.","evidenceIds":["e1"]}],"limitations":["Text read in the archived Codex Vlaanderen consolidation of VLAREBO (flemish-vlarebo-2007): art. 173/1 version 1356545 from 1 April 2019, open-ended; art. 173 version 1356544 and art. 159 version 1356530 from 1 April 2019; art. 158 version 1494947 from 1 September 2024; art. 190 version 1356563 from 1 April 2019; art. 200 version 1520657 from 23 January 2025. No later or future version of these articles is archived; the archived Flemish government decree of 16 October 2026 (Chapter 5) amends VLAREBO arts. 62, 135, 137, 140, 155 and inserts 157/1-157/2, not these articles. The Codex consolidation is a reading aid; the Belgian Official Gazette was not checked.","Not stated in the text and unknown: whether the art. 173/1, § 2 derogation, which says that transport with vehicles or vehicle combinations with a maximum authorised mass below 3.5 tonnes need not be reported ('het transport ... niet worden gemeld'), also lifts this after-works quantity report; whether the art. 173/1, § 3 mutual-agreement form for organised regular removal (utility works, grondbrij) also covers it; and whether 'delivered' (geleverde) refers to the quantity reported before transport or to each place of destination. Flie must not treat the quantity report as waived on either ground. The pre-transport report is held in lk-706711d3-e828-4e53-9730-a88642876483.","The text sets no form, channel or number of days; any OVAM or soil management organisation tool is guidance.","Codes of good practice and OVAM or soil-management-organisation procedures and forms are guidance and were not used as law. VLAREBO enforcement and sanctions (Environmental Code/DABM) are outside this record.","LR5 improvement 2026-12-16: split from lk-95e03745-0c58-414b-b8a6-e524e0963574, which blind Opus final review run-lr5-opus-w19-g3-fa (package lp-0d77897d31fc26dc446cf73b) found joined two art. 200 duties with different triggers and timing: the report before the transport starts (first paragraph) and the report of the quantity delivered after the works (second paragraph); review -fb passed the record. This record holds only the after-works report of the quantity delivered (art. 200, second paragraph). Quotations re-checked against VLAREBO arts. 173/1 (version 1356545) and 200 (version 1520657).","Separate rules not stated here: art. 174/1 requires the works contractor and the carrier of soil materials to be registered (aangemeld) with a recognised soil management organisation for the works of art. 173 and for the transport; the works contractor's duty to hold the client's declaration that no technical report is required (art. 173/1, § 1, second paragraph, second sentence) is in lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45.","LR5 improvement 2026-12-23: following GPT-6.2 review chatgpt-20261220-1724-c9e8 (CONDITIONS, MAJOR), the title and first condition no longer present the transport report under art. 200, first paragraph as a trigger of the quantity report; art. 200, second paragraph is now stated without that trigger and its reach where art. 173/1, § 2 or § 3 applies is recorded as unknown. The archived versions and the Codex-only reading (CURRENCY, MAJOR) are bounded in the first limitation; art. 174/1 registration is named as a separate rule. Arts. 173, 173/1, 174/1 and 200 re-read in the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"relationships":[{"type":"SPLIT_FROM","target":"lk-95e03745-0c58-414b-b8a6-e524e0963574","evidenceIds":["e1"],"note":"Atomic successor: the after-works report of the quantity of soil materials delivered (art. 200, second paragraph)."},{"type":"DEPENDS_ON","target":"lk-706711d3-e828-4e53-9730-a88642876483","evidenceIds":["e2","e3"],"note":"The quantity report closes the art. 200 procedure whose pre-transport report is held in the target record."}]}
```

## lk-706711d3-e828-4e53-9730-a88642876483

- inputSha256: `d5cb6285cc0717fbcad35f6cebfdbcba8ce14ac004e5164fea1cf093f4c22c70`
- dependencyDigests: `{"lk-3b97731e-7026-40a6-a1c5-6492fec690fe": "6d0a655178e2a8690a6b57a26f2bf366e45353c93632fab4fff6de02d06a477f"}`
- passages: flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (cited), flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (cited), flemish-vlarebo-2007/p-295fd8943f03fcd11670796f (cited), flemish-vlarebo-2007/p-1dcc6a7498e57c4cd9aaf0db (context), flemish-vlarebo-2007/p-25f01f101b82cc522e5f68f3 (cited), flemish-vlarebo-2007/p-063c3a200428a00c97dc32d5 (context), flemish-vlarebo-2007/p-dcf381ee159f8c2e0a5c57d3 (cited), flemish-vlarebo-2007/p-b7b5d8f93331c28ffc46611f (context), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-2d72bfa64d923795dc21819e (cited), flemish-vlarebo-2007/p-e3e00eb355a6fcd537cf0338 (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context), flemish-vlarebo-2007/p-6fb322968c4e242d4c43e1da (context)

```json
{"schemaVersion":"1.2.0","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"authorityType":"LEGISLATION","id":"lk-706711d3-e828-4e53-9730-a88642876483","kind":"obligation","title":"VLAREBO art. 173/1, § 1, second paragraph, first sentence and art. 200, first paragraph (version from 23 January 2025): for works for which no technical report is required, the works contractor reports the transport of the soil materials to the recognised soil management organisation before the transport starts, with six data items; not for vehicles below 3.5 tonnes","evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"Voor de werken waarvoor geen technisch verslag moet worden opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 200."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-25f01f101b82cc522e5f68f3","versionId":"1520657","versionStart":"2025-01-23","quote":"Voor de start van het transport, vermeld in artikel artikel 173/1, §1, tweede lid, meldt de uitvoerder van de werken het transport van de bodemmaterialen aan de erkende bodembeheerorganisatie."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-25f01f101b82cc522e5f68f3","versionId":"1520657","versionStart":"2025-01-23","quote":"De melding bevat al de volgende gegevens :"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-25f01f101b82cc522e5f68f3","versionId":"1520657","versionStart":"2025-01-23","quote":"6° de totale hoeveelheid bodemmaterialen waarop de melding betrekking heeft."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-295fd8943f03fcd11670796f","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-dcf381ee159f8c2e0a5c57d3","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 3. Voor de georganiseerde regelmatige afvoer naar een vaste vergunde inrichting van bodemmaterialen, afkomstig van werken aan nutsvoorzieningen, kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-dcf381ee159f8c2e0a5c57d3","versionId":"1356545","versionStart":"2019-04-01","quote":"Voor de georganiseerde regelmatige afvoer van grondbrij kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie."},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-2d72bfa64d923795dc21819e","versionId":"1494947","versionStart":"2024-09-01","quote":"uitvoerder van de werken : de natuurlijke persoon of rechtspersoon die de werken uitvoert in opdracht en voor rekening van de initiatiefnemer van de werken;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"In afwijking van de gevallen, vermeld in het eerste lid, 1° en 2°, wordt toch een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt als de bodemmaterialen afkomstig zijn van een partij die is samengesteld uit verschillende kleine partijen uitgegraven bodem, bagger- en ruimingsspecie of bentonietslib die van herkomst verschillen, en als het totale volume van de samengestelde partij bodemmaterialen groter is of was dan 250 m3."}],"actor":{"text":"Works contractor (uitvoerder van de werken: the natural or legal person carrying out the works on the instructions and for the account of the initiator of the works, art. 158, 10°).","evidenceIds":["e2","e9"]},"action":{"text":"Before the transport starts, reports the transport of the soil materials to the recognised soil management organisation; the report contains the identity of the works contractor and of the carrier, the transport date, the place of origin, the place of destination and the total quantity of soil materials it concerns (art. 200, first paragraph, 1° to 6°).","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"No technical report has to be drawn up for the works: one of the cases of art. 173, first paragraph, 1° to 4° applies (stated in lk-3b97731e-7026-40a6-a1c5-6492fec690fe), and for cases 1° and 2° the soil materials do not come from a batch composed of several small batches of different origin whose total volume is or was more than 250 m3 (art. 173, second paragraph), in which case a technical report is still required.","evidenceIds":["e1","e11","e12"]},{"text":"Scope: Chapter on the traceability and use of soil materials as soil, for structural soil use or in a form-stable product (art. 159).","evidenceIds":["e10"]}],"exceptions":[{"text":"No report is required for transport with vehicles or vehicle combinations with a maximum authorised mass below 3.5 tonnes (art. 173/1, § 2; also stated in lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a).","evidenceIds":["e6"]},{"text":"Alternative form: for organised regular removal of soil materials from utility works to a fixed permitted installation, and for organised regular removal of grondbrij, the report may take the form of a mutual agreement with the recognised soil management organisation (art. 173/1, § 3).","evidenceIds":["e7","e8"]}],"timing":[{"text":"Before the start of the transport; no number of days is set.","evidenceIds":["e2"]}],"limitations":["Text read in the archived Codex Vlaanderen consolidation of VLAREBO (flemish-vlarebo-2007): art. 173/1 version 1356545 from 1 April 2019, open-ended; art. 173 version 1356544 and art. 159 version 1356530 from 1 April 2019; art. 158 version 1494947 from 1 September 2024; art. 190 version 1356563 from 1 April 2019; art. 200 version 1520657 from 23 January 2025. No later or future version of these articles is archived; the archived Flemish government decree of 16 October 2026 (Chapter 5) amends VLAREBO arts. 62, 135, 137, 140, 155 and inserts 157/1-157/2, not these articles. The Codex consolidation is a reading aid; the Belgian Official Gazette was not checked.","Art. 200 lists six data items (1° to 6°); only the opening words and item 6° are quoted, the others are paraphrased in the action. The text sets no form or channel; any OVAM or soil management organisation tool is guidance. The after-works report of the quantity delivered (art. 200, second paragraph) is held in lk-554d663e-8b4d-455a-8365-baf03cd53cee. The duty to hold the client's (bouwheer's) declaration that no technical report is required (art. 173/1, § 1, second paragraph, second sentence) is not restated here.","Codes of good practice and OVAM or soil-management-organisation procedures and forms are guidance and were not used as law. VLAREBO enforcement and sanctions (Environmental Code/DABM) are outside this record.","History: this content was first split in LR5 from lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7 into lk-95e03745-0c58-414b-b8a6-e524e0963574, which is now split again.","LR5 improvement 2026-12-16: split from lk-95e03745-0c58-414b-b8a6-e524e0963574, which blind Opus final review run-lr5-opus-w19-g3-fa (package lp-0d77897d31fc26dc446cf73b) found joined two art. 200 duties with different triggers and timing: the report before the transport starts (first paragraph) and the report of the quantity delivered after the works (second paragraph); review -fb passed the record. This record holds only the pre-transport report of art. 173/1, § 1, second paragraph, first sentence and art. 200, first paragraph, with the § 2 vehicle-mass exception and the § 3 mutual-agreement form. Quotations re-checked against VLAREBO arts. 173/1 (version 1356545) and 200 (version 1520657).","Separate duties not stated or lifted here: the works contractor holds the client's (bouwheer's) declaration that no technical report is required (art. 173/1, § 1, second paragraph, second sentence; lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45); art. 173/1, § 2 by its words lifts only the transport report, not that declaration; art. 174/1 requires the works contractor and the carrier to be registered (aangemeld) with a recognised soil management organisation for the works of art. 173 and for the transport. Whether the art. 173 exemption applies to given works depends on project facts and, for art. 173, first paragraph, 2° and 3°, on codes of good practice that are not archived as law.","LR5 improvement 2026-12-23: following GPT-6.2 review chatgpt-20261220-1724-c9e8 (COVERAGE, MAJOR), the first condition now names the art. 173, first paragraph cases and quotes the art. 173, second paragraph override for composite batches above 250 m3 (e12), and the client's declaration and art. 174/1 registration are named as separate duties that § 2 does not lift. CURRENCY (MAJOR) is bounded by the first limitation (Codex reading aid, Official Gazette not checked). Arts. 173, 173/1, 174/1 and 200 re-read in the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"relationships":[{"type":"SPLIT_FROM","target":"lk-95e03745-0c58-414b-b8a6-e524e0963574","evidenceIds":["e1","e2"],"note":"Atomic successor: the pre-transport report (art. 173/1, § 1, second paragraph, first sentence, with art. 200, first paragraph)."},{"type":"DEPENDS_ON","target":"lk-3b97731e-7026-40a6-a1c5-6492fec690fe","evidenceIds":["e1","e11"],"note":"Whether a technical report is required follows from art. 173, stated in that record."}]}
```

## lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c

- inputSha256: `9b2818be3cd7b9ce4c1f78e276387ba6cf6cde6ec86a6c7ec6caf6990722c5da`
- dependencyDigests: `{"lk-3b97731e-7026-40a6-a1c5-6492fec690fe": "6d0a655178e2a8690a6b57a26f2bf366e45353c93632fab4fff6de02d06a477f"}`
- passages: flemish-vlarebo-2007/p-c291e6e0fa839e4a512a9b43 (context), flemish-vlarebo-2007/p-fcd344d321691957008896b5 (cited), flemish-vlarebo-2007/p-e5e98eef7c06a9d9ab5010b8 (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context), flemish-vlarebo-2007/p-6fb322968c4e242d4c43e1da (context), flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (cited), flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c","kind":"obligation","title":"VLAREBO art. 190, § 2, first paragraph: for works requiring a technical report, the transport of soil materials to an intermediate storage site, a soil-cleaning centre or a dredging-spoil storage and treatment facility is reported to the recognised soil management organisation, with the seven listed data items","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"§ 2. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, wordt het transport naar een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie gemeld aan de erkende bodembeheerorganisatie. De melding bevat al de volgende gegevens :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"1° de identiteit van de uitvoerder van de werken;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"2° de identiteit van de vervoerder;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"3° de verwijzing naar de conformverklaring, als die aanwezig is;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"4° de datum van transport van de bodemmaterialen;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"5° de plaats van oorsprong van de bodemmaterialen;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"6° de plaats van bestemming van de bodemmaterialen;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"7° de totale hoeveelheid bodemmaterialen waarop de melding betrekking heeft."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen :"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen :"}],"actor":{"text":"Not designated: art. 190, § 2, first paragraph is in the passive form ('wordt ... gemeld') and does not name who reports the transport. The executor of the works and the carrier appear only as data items of the report. Who must report stays unknown.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Report the transport of the soil materials to an intermediate storage site, a soil-cleaning centre or a facility for the storage and treatment of dredging and clearing spoil to the recognised soil management organisation.","evidenceIds":["e1"]},"conditions":[{"text":"Applies, within the earth-moving chapter (art. 159), to works for which a technical report must be drawn up (art. 173), and only to transport to one of the three facility types named.","evidenceIds":["e1","e10","e11"]},{"text":"The report contains all of: 1° the identity of the executor of the works; 2° the identity of the carrier; 3° the reference to the declaration of conformity, if there is one; 4° the date of transport; 5° the place of origin; 6° the place of destination; 7° the total quantity of soil materials covered by the report.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREBO (flemish-vlarebo-2007): art. 190 in its version 1356563 from 1 April 2019, arts. 159, 173 and 173/1 from 1 April 2019; no later or future version of these articles is archived (the future versions from 6 December 2026 concern arts. 62, 135, 137, 140, 155, 157/1, 157/2, 211 and 212 only). No transitional article on art. 190, § 2 was found in the archived consolidation. OVAM and soil management organisation procedures, forms and web pages are guidance and were not used.","Scope: the earth-moving chapter regulates the traceability and use of soil materials as soil, for structural soil use and in a dimensionally stable product (art. 159). Whether a technical report is required follows from art. 173 (record lk-3b97731e-7026-40a6-a1c5-6492fec690fe): not, in summary, for less than 250 m3 from non-suspect land, for less than 250 m3 from suspect land used within the cadastral work zone under the code of good practice, for reuse within the zone for on-site use under the code of good practice, or for soil materials from a remediation project used under its conformity certificate; but a report is again required where a composite batch of small batches of different origin exceeds or exceeded 250 m3.","Art. 173/1, § 1, first paragraph applies the procedure of art. 190, § 2, first paragraph to works whose technical report is drawn up only after the works, in one of the three facility types; that route is the separate record lk-8a600daa-36c3-4f97-9be4-e180f6b4565d. Art. 173/1, § 2 exempts transport with vehicles or vehicle combinations with a maximum authorised mass under 3.5 tonnes from reporting, by derogation from art. 173/1, § 1 (record lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a), and art. 173/1, § 3 lets the report take the form of a mutual agreement with the recognised soil management organisation for organised regular removal of soil materials from utility works to a fixed permitted installation and for organised regular removal of grondbrij; whether either paragraph also reaches transport reported directly under art. 190, § 2 is not settled by the archived text and stays unknown.","Art. 190, § 2 sets no deadline for the report. The receiving facility's separate duty to report receipt (art. 190, § 2, second paragraph) is in record lk-dbc794ce-892f-4161-85cc-04ae8c833f57. Transport to other destinations is governed by art. 190, § 1 and § 3, not by this record.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-16: split from the compound record lk-a204d28f-32f4-4e43-bb2c-32ca19b62b2d, which two blind Opus reviews (run-lr5-opus-w19-e5a9-a and -b, ATOMICITY, MAJOR) found joined the transport report of art. 190, § 2, first paragraph with the receiving facility's own receipt report (second paragraph) as a 'condition'. This successor states the transport report only. Following the reviewers' ACTOR findings (MINOR), the reporting party is no longer stated as 'works and transport participants': the text does not name it. The art. 173 scope (SCOPE, MINOR) and the art. 159 chapter scope were added. Quotations e1 to e8 come from the original.","In the archived VLAREBO text, the articles that refer to art. 190 (arts. 173/1, 201 and 201/3) do not assign the report of art. 190, § 2, first paragraph to a named person or set a deadline for it, and no other archived binding provision doing so was found; both stay unknown. Flie must not assign the report to the works contractor or the carrier because their identities are data items of the report.","LR5 improvement 2026-12-23: following blind Opus review claude-w25-rev-a (ATOMICITY, MINOR), the art. 173/1, § 1, first-paragraph route was removed from the first condition, with its quotation (e12), and kept as a cross-reference to lk-8a600daa-36c3-4f97-9be4-e180f6b4565d; following run-lr5-opus-w19-g3-fa (EXCEPTIONS, MINOR), the art. 173/1, § 3 mutual-agreement form is named with its unknown reach. The unnamed reporter and the absence of a deadline (GPT-6.2 reviews, EVIDENCE/COVERAGE, MAJOR) remain unknown: no archived binding provision naming them was found. Arts. 173/1, 190, 201 and 201/3 re-read."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a204d28f-32f4-4e43-bb2c-32ca19b62b2d","evidenceIds":["e1"],"note":"Atomic successor of lk-a204d28f-32f4-4e43-bb2c-32ca19b62b2d: the transport report of art. 190, § 2, first paragraph."},{"type":"DEPENDS_ON","target":"lk-3b97731e-7026-40a6-a1c5-6492fec690fe","evidenceIds":["e1","e11"],"note":"Art. 190, § 2 applies to 'werken waarvoor een technisch verslag moet worden opgemaakt'; art. 173 determines when a technical report is required."}]}
```

## lk-8a600daa-36c3-4f97-9be4-e180f6b4565d

- inputSha256: `acc397d6a34efe554d88eda84192c27c4c8632ee3c8189b1dd88c46254080073`
- dependencyDigests: `{"lk-3b97731e-7026-40a6-a1c5-6492fec690fe": "6d0a655178e2a8690a6b57a26f2bf366e45353c93632fab4fff6de02d06a477f", "lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c": "9b2818be3cd7b9ce4c1f78e276387ba6cf6cde6ec86a6c7ec6caf6990722c5da"}`
- passages: flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (cited), flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (cited), flemish-vlarebo-2007/p-295fd8943f03fcd11670796f (cited), flemish-vlarebo-2007/p-c291e6e0fa839e4a512a9b43 (context), flemish-vlarebo-2007/p-fcd344d321691957008896b5 (cited), flemish-vlarebo-2007/p-e5e98eef7c06a9d9ab5010b8 (context), flemish-vlarebo-2007/p-dcf381ee159f8c2e0a5c57d3 (cited), flemish-vlarebo-2007/p-b7b5d8f93331c28ffc46611f (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context), flemish-vlarebo-2007/p-6fb322968c4e242d4c43e1da (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8a600daa-36c3-4f97-9be4-e180f6b4565d","kind":"obligation","title":"VLAREBO art. 173/1, § 1, first paragraph: transport report under art. 190, § 2 where the technical report is drawn up after the works","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 1. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, maar waarbij dat technisch verslag pas na de uitvoering van de werken in een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie wordt opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 190, § 2, eerste lid."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"Voor de werken waarvoor een technisch verslag moet worden opgemaakt, wordt het transport naar een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie gemeld aan de erkende bodembeheerorganisatie."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-295fd8943f03fcd11670796f","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-dcf381ee159f8c2e0a5c57d3","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 3. Voor de georganiseerde regelmatige afvoer naar een vaste vergunde inrichting van bodemmaterialen, afkomstig van werken aan nutsvoorzieningen, kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-dcf381ee159f8c2e0a5c57d3","versionId":"1356545","versionStart":"2019-04-01","quote":"Voor de georganiseerde regelmatige afvoer van grondbrij kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen"}],"actor":{"text":"Not named: art. 173/1, § 1, first paragraph and art. 190, § 2 use the passive voice ('wordt ... gemeld') and do not say who reports; the report must identify the works contractor and the carrier (art. 190, § 2).","evidenceIds":["e1","e2"]},"action":{"text":"Report the transport of the soil materials to the recognised soil management organisation following the procedure of art. 190, § 2, first paragraph.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The works require a technical report under art. 173 (none of its exemptions applies), but the technical report is drawn up only after the works, in an intermediate storage site, a soil-cleaning centre or an installation for the storage and treatment of dredging and clearance sediment.","evidenceIds":["e1","e7"]},{"text":"Scope: Chapter on the traceability and use of soil materials as soil, for structural soil use or in a form-stable product (art. 159).","evidenceIds":["e6"]}],"exceptions":[{"text":"No report is required for transport with vehicles or vehicle combinations with a maximum authorised mass below 3.5 tonnes (art. 173/1, § 2; also stated in lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a).","evidenceIds":["e3"]},{"text":"Alternative form: for organised regular removal of soil materials from utility works to a fixed permitted installation, and for organised regular removal of grondbrij, the report may take the form of a mutual agreement with the recognised soil management organisation (art. 173/1, § 3).","evidenceIds":["e4","e5"]}],"limitations":["Split in LR5 from lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7.","LR5 improvement 2026-12-16: split from the compound record lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7, which two blind Opus initial reviews (run-lr5-opus-w19-c4c2-a and -b, package lp-c4c26a36f17ed1d901e77ee0) found to bundle the art. 173/1 transport-report routes with the separate duty to hold the client's declaration (reviewer b: MAJOR ATOMICITY; reviewer a: MINOR). This record states the art. 173/1, § 1, first-paragraph route (art. 190, § 2), with the § 2 vehicle-mass exception and the § 3 mutual-agreement form. Quotations re-checked against the archived text; the original keeps its text and history.","The data the report must contain (art. 190, § 2, first paragraph) are in lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c and the receiving facility's own receipt report (art. 190, § 2, second paragraph) is in lk-dbc794ce-892f-4161-85cc-04ae8c833f57; neither is restated here. Both succeed the retired record lk-a204d28f-32f4-4e43-bb2c-32ca19b62b2d (split).","Text read in the archived Codex Vlaanderen consolidation of VLAREBO (flemish-vlarebo-2007): art. 173/1 version 1356545 from 1 April 2019, open-ended; art. 173 version 1356544 and art. 159 version 1356530 from 1 April 2019; art. 158 version 1494947 from 1 September 2024; art. 190 version 1356563 from 1 April 2019; art. 200 version 1520657 from 23 January 2025. No later or future version of these articles is archived; the archived Flemish government decree of 16 October 2026 (Chapter 5) amends VLAREBO arts. 62, 135, 137, 140, 155 and inserts 157/1-157/2, not these articles. The Codex consolidation is a reading aid; the Belgian Official Gazette was not checked.","Codes of good practice and OVAM or soil-management-organisation procedures and forms are guidance and were not used as law. VLAREBO enforcement and sanctions (Environmental Code/DABM) are outside this record.","LR5 improvement 2026-12-16: the DEPENDS_ON link and the text pointed at lk-a204d28f-32f4-4e43-bb2c-32ca19b62b2d, a retired SPLIT record (orchestrator graph finding DEPENDENCY_ON_INACTIVE); retargeted to lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c, which states the art. 190, § 2, first-paragraph procedure that art. 173/1, § 1 names. Art. 173/1 and art. 190 were re-checked against the archived text; no other change.","Who makes this report and by when stays unknown: art. 173/1, § 1, first paragraph and art. 190, § 2 are passive and set no time, the VLAREBO articles that refer to art. 190 (arts. 173/1, 201 and 201/3) name neither, and no other archived binding provision doing so was found. Flie must not infer a works contractor filing duty or a deadline from the passive wording or from the data items of the report. The separate route for works for which no technical report is required (art. 173/1, § 1, second paragraph, with art. 200) is in lk-706711d3-e828-4e53-9730-a88642876483.","LR5 improvement 2026-12-23: GPT-6.2 reviews (EVIDENCE and COVERAGE, MAJOR) asked to keep the reporter unknown and not to infer a deadline; the record already left the actor unnamed and now states that no archived binding provision naming the reporter or a deadline was found, and separates the art. 200 route. CURRENCY is bounded by the version limitation (Codex reading aid, Official Gazette not checked). Arts. 173/1, 190, 201 and 201/3 re-read.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7","evidenceIds":["e1"],"note":"Atomic successor: art. 173/1, § 1, first paragraph (transport report under art. 190, § 2 where the technical report is drawn up after the works)."},{"type":"DEPENDS_ON","target":"lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c","evidenceIds":["e1","e2"],"note":"Art. 173/1, § 1 refers to the reporting procedure of art. 190, § 2, first paragraph (transport report and its seven data items), stated in that record."},{"type":"DEPENDS_ON","target":"lk-3b97731e-7026-40a6-a1c5-6492fec690fe","evidenceIds":["e1","e7"],"note":"Whether a technical report must be drawn up follows from art. 173, stated in that record."}]}
```

## lk-9171b990-599f-4633-b210-92e067e9ce47

- inputSha256: `11b4b09c52eb95a3d2a2c1703cb52abbd9e8886c9e5fe813f0b2a8e0e318c362`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-3d3e56c52256521450770ea3 (context), flemish-vlarebo-2007/p-211a0a16ab69d9fd54fad1d6 (cited), flemish-vlarebo-2007/p-adb0e26abd8d88e0c81e6d97 (cited), flemish-vlarebo-2007/p-81a5676c58d5407c79e14f09 (cited), flemish-vlarebo-2007/p-e24bb05df6e631048bfbff36 (context), flemish-vlarebo-2007/p-2cbe065bf1affb44895dc88f (context), flemish-vlarebo-2007/p-219013ce0d38d0a56b7e895d (cited), flemish-vlarebo-2007/p-190e473b2c77fe39c29bc926 (context), flemish-vlarebo-2007/p-eb92c516f96038dc542bba95 (context), flemish-vlarebo-2007/p-8f35e07cd7ab84c0668ecf47 (cited), flemish-vlarebo-2007/p-65f4a05bd43f104430b3bc88 (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-2d72bfa64d923795dc21819e (cited), flemish-vlarebo-2007/p-e3e00eb355a6fcd537cf0338 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9171b990-599f-4633-b210-92e067e9ce47","kind":"exception","title":"VLAREBO art. 197 (version from 1 April 2019): for the use of less than 250 m3 of soil materials that meet arts. 161, § 1 and 162 or arts. 168 and 169, the soil management report may be issued under the small-quantities procedure of arts. 198 and 199 instead of arts. 192 and 196","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-211a0a16ab69d9fd54fad1d6","versionId":"1356629","versionStart":"2019-04-01","quote":"In afwijking van artikel 192 en 196 kan voor het gebruik van een hoeveelheid bodemmaterialen die kleiner dan 250 m3 is en die voldoet aan de voorwaarden, vermeld in artikel 161, § 1, en artikel 162, of aan de voorwaarden, vermeld in artikel 168 en 169, voor de uitreiking van een bodembeheerrapport de procedure, vermeld in artikel 198 en 199, gevolgd worden."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-adb0e26abd8d88e0c81e6d97","versionId":"1356631","versionStart":"2019-04-01","quote":"De uitvoerder van de werken bezorgt een ontvangstverklaring aan de erkende bodembeheerorganisatie, de erkende tussentijdse opslagplaats, het erkende grondreinigingscentrum of de erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie die de grondverzettoelating heeft uitgereikt."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-81a5676c58d5407c79e14f09","versionId":"1356633","versionStart":"2019-04-01","quote":"Op basis van de ontvangstverklaring en een lijst met verschillende bestemmingen reikt de erkende bodembeheerorganisatie, de erkende tussentijdse opslagplaats, het erkende grondreinigingscentrum of de erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie een bodembeheerrapport uit."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-81a5676c58d5407c79e14f09","versionId":"1356633","versionStart":"2019-04-01","quote":"De uitvoerder van de werken bezorgt een kopie van het bodembeheerrapport aan de initiatiefnemer van de werken."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-219013ce0d38d0a56b7e895d","versionId":"1356532","versionStart":"2019-04-01","quote":"Er wordt nagegaan of aan de voorwaarden, vermeld in paragraaf 1, is voldaan aan de hand van een technisch verslag."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-8f35e07cd7ab84c0668ecf47","versionId":"1356539","versionStart":"2019-04-01","quote":"Er wordt nagegaan of aan de voorwaarden, vermeld in paragraaf 1 tot en met paragraaf 3, is voldaan aan de hand van een technisch verslag."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-2d72bfa64d923795dc21819e","versionId":"1494947","versionStart":"2024-09-01","quote":"uitvoerder van de werken : de natuurlijke persoon of rechtspersoon die de werken uitvoert in opdracht en voor rekening van de initiatiefnemer van de werken;"}],"actor":{"text":"Not named: art. 197 is passive ('kan ... de procedure, vermeld in artikel 198 en 199, gevolgd worden'). In the art. 198-199 procedure the works contractor (uitvoerder van de werken, art. 158, 10°) delivers the receipt declaration to the recognised soil management organisation, recognised intermediate storage site, recognised soil-cleaning centre or recognised dredging-spoil storage and treatment facility that issued the soil-moving permit (grondverzettoelating) (art. 198); the recognised soil management organisation, intermediate storage site, soil-cleaning centre or dredging-spoil facility issues the soil management report (art. 199); and the works contractor sends a copy of it to the initiator of the works.","evidenceIds":["e1","e2","e3","e4","e8"]},"action":{"text":"The soil management report may ('kan') be issued under the procedure of arts. 198 and 199 instead of arts. 192 and 196: on the basis of the receipt declaration and a list of different destinations, the recognised body issues the soil management report (art. 199). The option changes the procedure for issuing the report; it does not lift the soil management report.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The quantity of soil materials used is less than 250 m3 ('kleiner dan 250 m3').","evidenceIds":["e1"]},{"text":"The soil materials meet either the conditions of art. 161, § 1 and art. 162 (use as soil) or the conditions of arts. 168 and 169 (structural soil use or use in a form-stable product).","evidenceIds":["e1"]},{"text":"Compliance with art. 161, § 1 and with art. 168, §§ 1 to 3 is checked by means of a technical report (art. 161, § 4; art. 168, § 5).","evidenceIds":["e5","e6"]},{"text":"Scope: chapter on the traceability and use of soil materials as soil, for structural soil use or in a form-stable product (art. 159).","evidenceIds":["e7"]}],"quantities":[{"text":"Less than 250 m³.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Codex version 1356629. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","Art. 197 stands in the sub-section 'Procedure voor kleine hoeveelheden' and derogates from the receipt-declaration procedures of arts. 192 and 196; art. 182 adds that, for this procedure, the soil-moving permit is issued on the basis of a declaration that the soil materials will be delivered to different destinations. No ACTIVE record states arts. 192 or 196, so no EXCEPTION_TO link is added. Arts. 161, 162, 168 and 169 are not restated here. Text read in the archived Codex Vlaanderen consolidation of VLAREBO: arts. 197, 198, 199, 192 and 196 in versions from 1 April 2019, open-ended; no later or future version of these articles is archived. The Codex consolidation is a reading aid; the Belgian Official Gazette was not checked.","LR5 improvement 2026-12-23: following blind Opus review claude-w25-rev-a (ACTOR, MAJOR) and the GPT-6.2 and Opus reviews (COVERAGE, CONDITIONS, ACTOR, SCOPE), the invented actor 'Person using qualifying soil materials' was replaced by the passive reading of art. 197 with the art. 198-199 roles quoted (works contractor, issuing body, initiator); the strict volume bound and the alternative condition sets are now conditions; the technical-report check of arts. 161, § 4 and 168, § 5 and the art. 159 scope were added; the title names art. 197. The formal review no longer binds this digest and was set to null. Arts. 159, 161, 162, 168, 169, 182, 192, 196, 197, 198 and 199 re-read.","No executable rule, eligibility determination or government submission."]}
```

## lk-baccbdbd-5446-492c-923a-828d4096c1ec

- inputSha256: `fbac87131bc07ac5bb1aedcd8ca19f81a79ea465730ceda80d92357307e40713`
- dependencyDigests: `{"lk-3b97731e-7026-40a6-a1c5-6492fec690fe": "6d0a655178e2a8690a6b57a26f2bf366e45353c93632fab4fff6de02d06a477f"}`
- passages: flemish-vlarebo-2007/p-4613ac0cc13557defaa4b94f (cited), flemish-vlarebo-2007/p-ffd2c1bd1894b612c1eaa928 (cited), flemish-vlarebo-2007/p-5b3997170ee9cfef5e708127 (context), flemish-vlarebo-2007/p-b8f6596f4517a004d3865321 (context), flemish-vlarebo-2007/p-bf45410f94ed1d44358ad3be (cited), flemish-vlarebo-2007/p-4f0f61b35826dae2b9e41d6b (context), flemish-vlarebo-2007/p-10b8318dac3173ea2343bd56 (context), flemish-vlarebo-2007/p-6fb322968c4e242d4c43e1da (context), flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (cited), flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-baccbdbd-5446-492c-923a-828d4096c1ec","kind":"obligation","title":"VLAREBO art. 180, second paragraph, 18° (version from 2 June 2025): for earthworks in which more than 2500 m3 is excavated deeper than 2 m below ground level, the technical report contains an assessment of the potential of the soil to be excavated as an alternative to a primary surface mineral","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-ffd2c1bd1894b612c1eaa928","versionId":"1526757","versionStart":"2025-06-02","quote":"16° de voorwaarden en uitvoeringsbepalingen waaronder de bodemmaterialen kunnen worden uitgegraven, gebaggerd of geruimd;"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-ffd2c1bd1894b612c1eaa928","versionId":"1526757","versionStart":"2025-06-02","quote":"17° de voorwaarden en uitvoeringsbepalingen waaronder de bodemmaterialen kunnen worden gebruikt;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-ffd2c1bd1894b612c1eaa928","versionId":"1526757","versionStart":"2025-06-02","quote":"18° de inschatting van het potentieel van de uit te graven bodem om als alternatief voor een primaire oppervlaktedelfstof in aanmerking te komen, als het gaat om grondwerken waarbij meer dan 2500 m3 dieper dan 2 m-mv uitgegraven wordt."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-bf45410f94ed1d44358ad3be","versionId":"1356548","versionStart":"2019-04-01","quote":"De verplichting om het technisch verslag op te maken berust bij de initiatiefnemer van de werken."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-4613ac0cc13557defaa4b94f","versionId":"1526757","versionStart":"2025-06-02","quote":"Het technisch verslag wordt onder leiding van een bodemsaneringsdeskundige opgemaakt op basis van een representatieve bemonstering en ingediend volgens de standaardprocedure voor de opmaak van een technisch verslag die op voorstel van de OVAM wordt vastgesteld door de minister."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4613ac0cc13557defaa4b94f","versionId":"1526757","versionStart":"2025-06-02","quote":"Het technisch verslag bevat al de volgende gegevens :"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen"}],"actor":{"text":"The initiator of the works (initiatiefnemer), who bears the duty to have the technical report drawn up (art. 175; the duty can be taken over by the installations listed there). The report is drawn up under the direction of a soil remediation expert (bodemsaneringsdeskundige) on the basis of representative sampling and submitted under the standard procedure set by the minister on OVAM's proposal (art. 180, first paragraph).","evidenceIds":["e4","e5"]},"action":{"text":"Include in the technical report an assessment of the potential of the soil to be excavated to qualify as an alternative to a primary surface mineral. It is one of the items the technical report contains, beside the conditions for excavation (16°) and for use (17°); the text requires an assessment, not the use of the soil as a mineral substitute.","evidenceIds":["e6","e3","e1","e2"]},"conditions":[{"text":"Earthworks in which more than 2500 m3 is excavated deeper than 2 m below ground level ('meer dan 2500 m3 dieper dan 2 m-mv').","evidenceIds":["e3"]},{"text":"A technical report must be drawn up for the works (art. 173; not in one of its exemption cases), within the chapter scope of art. 159 (use as soil, structural soil use, form-stable product).","evidenceIds":["e7","e8"]}],"quantities":[{"text":"More than 2500 m3 excavated deeper than 2 m below ground level (m-mv).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from archived Codex version 1526757. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","Text read in the archived Codex Vlaanderen consolidation of VLAREBO: art. 180 version 1526757 from 2 June 2025, open-ended (no later or future version archived); arts. 159, 173 and 175 versions from 1 April 2019. The amending act that gave art. 180 this wording and any transitional rule for item 18° are not archived and stay unknown. The standard procedure for drawing up a technical report and any OVAM guidance on the assessment were not read and are not law in this record. The Codex consolidation is a reading aid; the Belgian Official Gazette was not checked.","LR5 improvement 2026-12-23: following the GPT-6.2 reviews (COVERAGE, MAJOR) and the Opus reviews (ACTOR, EVIDENCE, SCOPE, MINOR), the actor is now the initiator of the works (art. 175) with the report drawn up under a soil remediation expert (art. 180, first paragraph); the operative opening words of the item list are quoted (e6) and the claims rest on item 18° (e3), with 16° and 17° kept only to show it is a separate item; the art. 173/159 technical-report scope and a DEPENDS_ON link to lk-3b97731e-7026-40a6-a1c5-6492fec690fe were added; kind changed from threshold to obligation; the title names art. 180, 18°. The formal review no longer binds this digest and was set to null. Arts. 159, 173, 175 and 180 re-read.","No executable rule, eligibility determination or government submission."],"relationships":[{"type":"DEPENDS_ON","target":"lk-3b97731e-7026-40a6-a1c5-6492fec690fe","evidenceIds":["e7"],"note":"Whether a technical report must be drawn up follows from art. 173, stated in that record."}]}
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

### flemish-vlarebo-2007 p-a8ca442caf8b92d029def3b1 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
29.4.
Metaalgieterijen en metaalpoeders:
29.4.1.
Gieterijen
```

### flemish-vlarebo-2007 p-3f25c0c310ea490484d1ec0e (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Met gebruik van smeltkroezen, met een totaal inhoudsvermogen van:
a)
1 dm3 tot en met 1 m3
A
b)
meer dan 1 m3
B
29.4.2.
Metaalpoeders (inrichtingen voor het vervaardigen van)
B,I
29.4.3.
Inrichtingen voor het vervaardigen van metaaloxiden
B,I
29.5.
Metalen of voorwerpen uit metaal (bewerking of behandeling van)
29.5.2.
Smederijen, andere dan deze bedoeld in rubriek 29.5.1, en inrichtingen voor het mechanisch behandelen van metalen en het vervaardigen van voorwerpen uit metaal met een geïnstalleerde totale drijfkracht van:
1°
a)
5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied
```

### flemish-vlarebo-2007 p-85afec1b9c7133d09bfdbd11 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
O
b)
5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
29.5.3.
Inrichtingen voor het thermisch behandelen van metalen of voorwerpen uit metaal met een thermisch vermogen van:
```

### flemish-vlarebo-2007 p-4f7cc932ed30d95d38a4bd51 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
B
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
29.5.5.
Oppervlaktebehandeling, met inbegrip van ontvetting van metalen door middel van een elektrolytisch of chemisch procedé, als de gezamenlijke inhoud van de gebruikte behandelingsbaden en spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën, als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, uit de volgende volumes bestaat:
2°
a)
meer dan 1.000 liter tot en met 5.000 liter als de inrichting volledig in een industriegebied ligt;
A
b)
meer dan 300 liter tot en met 5.000 liter, als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt;
A
3°
meer dan 5.000 liter, voor een andere installatie dan die vermeld in punt 4;
B
4°
meer dan 30.000 liter inhoud van alleen de behandelingsbaden (exclusief spoelbaden).
B
29.5.6.
```

### flemish-vlarebo-2007 p-d37e6331c3be775f7b67dab2 (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Aanbrengen van deklagen van gesmolten metaal
a)
met een verwerkingscapaciteit van meer dan 2 ton ruwstaal per uur
B
b)
door indompeling, in baden met een vloeibaar metaal (verzinken, vertinnen, enz.) en met een gezamenlijk inhoudsvermogen van de baden en de spoelbaden :
2°
meer dan 300 l tot en met 5.000 l
B
3°
meer dan 5.000 l
B
29.5.7.
Ontvetten van metalen of voorwerpen van metaal door middel van:
1°
gehalogeneerde oplosmiddelen of oplosmiddelen met een ontvlammingspunt tot en met 55° C met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
a)
1)
10 l tot en met 1.000 l, wanneer de inrichting volledig is gelegen in een industriegebied
O
```

### flemish-vlarebo-2007 p-57d6aa2d8ec269ac464ec189 (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
2)
10 l tot en met 300 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
b)
1)
meer dan 1.000 l tot en met 5.000 l wanneer de inrichting volledig is gelegen in een industriegebied
B
2)
meer dan 300 l tot en met 5.000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
c)
meer dan 5.000 l
B
2°
andere organische oplosmiddelen met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
b)
1)
meer dan 1.000 l tot en met 5.000 l wanneer de inrichting volledig is gelegen in een industriegebied
B
2)
```

### flemish-vlarebo-2007 p-4c26cbbf4b8071721c8ef43e (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
meer dan 300 l tot en met 5.000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
c)
meer dan 5.000 l
B
29.5.8.
Inrichting voor het uitstampen van metalen door middel van springstoffen
O
29.5.9.
Installaties voor de verwerking van ferrometalen door:
-
warmwalsen;
-
koudwalsen van vlakke platen;
-
smeden met hamers;
-
het aanbrengen van deklagen van gesmolten metaal;
met een productiecapaciteit van 100.000 ton per jaar of meer.
B
```

### flemish-vlarebo-2007 p-e4eade3c2e83b957d11b808d (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
29.5.10.
Thermisch reinigen van metalen voorwerpen met het oog op onderhoud of reiniging voor gebruik in de oorspronkelijke functie door middel van pyrolyseovens, wervelbed of gelijkaardige installaties voor het verwijderen van bedekkingsmiddelen en voedingsresten, met een totaal thermisch vermogen van:
2°
Overige:
a)
tot en met 0,2 MW, waarbij wel een of meer van de in 29.5.10.2.1° vermelde verwijderingsactiviteiten plaatsvinden;
O
b)
meer dan 0,2 MW.
A
Rubriek30. MINERALE INDUSTRIE (niet-metaalachtige producten, bouwmaterialen en soortgelijke materialen) zie ook rubriek 20.3
30.2.
De productie van:
1°
voorwerpen uit klei, gips, asse, enz. of ceramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van deze bedoeld in rubriek 20.3.5, 30.2.2° en 30.9, met een totaal geïnstalleerde drijfkracht van :
b)
meer dan 10 kW tot en met 200 kW
O
c)
meer dan 200 kW
```

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld.
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1)
Omschrijving en Subrubrieken (2) (3) (4)
Categorie
Rubriek 1. AARDOLIE OF AARDOLIEPRODUCTEN
1.1.
Niet in rubriek 20.1.2. begrepen inrichtingen voor de raffinage, voor de distillatie, het kraken, het vergassen of enige andere wijze van verwerking van aardolie of aardolieproducten (Voor het raffineren van ruwe aardolie: zie rubriek 20.1.2.)
B
1.2.
Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg
A
1.3.
Commerciële winning van aardolie wanneer de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt
B
1.4.
Installaties voor de opslag van aardolie, petrochemische of chemische producten met een opslagcapaciteit van 100.000 ton of meer
```

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
B
1.5.
Winning van andere dan in 1.3 genoemde vloeibare koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond
B
Rubriek 2. AFVALSTOFFEN
2.
Afvalstoffen
inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten.
2.1
Opslag en overslag van afvalstoffen
2.1.1.
Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden
A
2.1.2.
Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:
b)
meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten
A
c)
meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is
```

### flemish-vlarebo-2007 p-6bcb27c7cf08b2caff54e0ef (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
B
59.16
Extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën
1°
met een jaarlijks oplosmiddelverbruik van meer dan 10 ton
A
59.17
Vervaardiging van geneesmiddelen
1°
met een jaarlijks oplosmiddelverbruik van meer dan 50 ton
B
Rubriek 60. GROEVEN, GRAVERIJEN, UITGRAVINGEN EN ANDERE PUTTEN OPVULLEN
60
Geheel of gedeeltelijk opvullen met niet-verontreinigde uitgegraven bodem en niet verontreinigde bagger- en ruimingspecie van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers
2°
met een capaciteit van meer dan 10.000 m³
O
61.2 Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan een toepassing overeenkomstig het VLAREBO
2° met een capaciteit van meer dan 10.000 m® O
Toelichting
```

### flemish-vlarebo-2007 p-403138232dbe0e5bd7f90790 (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-5a697b216c87cb46fc87513c (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Bijlage II
```

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
De lijst van risico-inrichtingen wordt vastgesteld als volgt:
1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;
2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;
3° de uitvoering van brandblusoefeningen waarbij PFAS-houdend blusschuim gebruikt wordt of werd.
De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :
1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;
2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;
5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning.
In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-554d663e-8b4d-455a-8365-baf03cd53cee, lk-706711d3-e828-4e53-9730-a88642876483, lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
In dit hoofdstuk wordt verstaan onder :
1° bouwkundig bodemgebruik : het niet-vormvaste gebruik van bodemmaterialen in een waterwerk, dijklichaam, wegenbouwkundig werk, bouwwerk en elk ander niet-vormvast gebruik van bodemmaterialen waarin de functie van de bodemmaterialen duidelijk te onderscheiden is van de functie van de onderliggende of omringende bodem;
2° eindgebruiker :
a) de eigenaar, exploitant of gebruiker van de ontvangende grond die de opdracht heeft gegeven om de bodemmaterialen te gebruiken;
b) de eigenaar of exploitant van de vergunde inrichting die de bodemmaterialen aanvaardt om ze te gebruiken in een vormvast product;
c) de waterloopbeheerder voor de oeverdeponie van bagger- en ruimingsspecie langs onbevaarbare waterlopen en grachten, beheerd door polders of wateringen ter uitvoering van de wet van 28 december 1967 op de onbevaarbare waterlopen en het koninklijk besluit van 30 januari 1958 houdende algemeen politiereglement van de polders en van de wateringen die stellen dat aangelanden de voorwerpen en stoffen, opgehaald uit de bedding van de waterloop, moeten laten plaatsen op hun grond;
3° fysisch scheiden : het wegnemen van een deel of het geheel van de steenfractie en andere bodemvreemde materialen dan stenen uit de bodemmaterialen;
4° initiatiefnemer van de werken :
a) de bouwheer van de grondwerken op de plaats van de uitgraving;
b) de waterloopbeheerder op de plaats van het baggeren of ruimen of degene die opdracht heeft gegeven tot het baggeren of het ruimen;
c) de bouwheer van de grondwerken op de plaats waar het bentonietslib vrijkomt;
d) de exploitant van de inrichting waar de grondbrij vrijkomt;
5° kadastrale werkzone: een geheel van gronden, met soortgelijke kenmerken die een gelijkwaardig betekenisvol effect op het milieu hebben of een gelijkwaardig betekenisvol risico voor de volksgezondheid inhouden, dat afgebakend wordt met het oog op het gebruik van bodemmaterialen in het kader van de uitvoering van een project.
De soortgelijke kenmerken hebben betrekking op de bodem, de functies die de bodem vervult of zal vervullen en de activiteiten die op de bodem worden uitgeoefend, in het bijzonder:
a) het bestemmingstype, de voormalige en huidige functie van de gronden;
b) de toekomstige functie van de gronden;
c) de verontreinigingshypothese voor de bodem van de gronden;
d) de verontreinigingskarakteristieken van de bodem van de gronden:
1) de verontreinigingstoestand;
2) het verspreidingspatroon;
```

### flemish-vlarebo-2007 p-1dcc6a7498e57c4cd9aaf0db (context by lk-554d663e-8b4d-455a-8365-baf03cd53cee, lk-706711d3-e828-4e53-9730-a88642876483)

```text
Een aanvraag tot subsidiëring als vermeld in artikel 135, tweede lid, moet jaarlijks ingediend worden, uiterlijk op 31 maart van het jaar waarop de subsidie betrekking heeft.
Een aanvraag tot subsidiëring als vermeld in artikel 135, derde lid, kan ten vroegste ingediend worden samen met de erkenningsaanvraag, vermeld in artikel 127, § 1.
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een aanvraag tot subsidiëring een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van de aanvraag. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt de aangepaste aanvraag tot subsidiëring opnieuw ingediend overeenkomstig artikel 135, tweede lid. De minister zendt binnen een termijn van dertig dagen na ontvangst van de aangepaste aanvraag een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van de aangepaste aanvraag tot subsidiëring.
De Vlaamse Regering spreekt zich, uiterlijk op 30 november van het jaar waarop de subsidie betrekking heeft uit over de aanvraag tot subsidiëring. De Vlaamse Regering houdt bij dat besluit rekening met haar besluit over het voorstel van subsidiëringsprogramma en met de beschikbare begrotingskredieten. Ze kan op basis van de intussen verkregen informatie en verslagen, vermeld in artikel 138, verrekenen wat te veel of te weinig werd uitbetaald in de voorgaande jaren.
```

### flemish-vlarebo-2007 p-25f01f101b82cc522e5f68f3 (cited by lk-554d663e-8b4d-455a-8365-baf03cd53cee, lk-706711d3-e828-4e53-9730-a88642876483)

```text
Voor de start van het transport, vermeld in artikel artikel 173/1, §1, tweede lid, meldt de uitvoerder van de werken het transport van de bodemmaterialen aan de erkende bodembeheerorganisatie. De melding bevat al de volgende gegevens :
1° de identiteit van de uitvoerder van de werken;
2° de identiteit van de vervoerder;
3° de datum van transport van de bodemmaterialen;
4° de plaats van oorsprong van de bodemmaterialen;
5° de plaats van bestemming van de bodemmaterialen;
6° de totale hoeveelheid bodemmaterialen waarop de melding betrekking heeft.
Na de uitvoering van de werken meldt de uitvoerder van de werken de hoeveelheid geleverde bodemmaterialen aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-063c3a200428a00c97dc32d5 (context by lk-554d663e-8b4d-455a-8365-baf03cd53cee, lk-706711d3-e828-4e53-9730-a88642876483)

```text
Om als bodembeheerorganisatie erkend te worden en erkend te blijven, moet de organisatie aan al de volgende voorwaarden voldoen :
1° opgericht zijn als een vereniging zonder winstoogmerk conform het Wetboek van vennootschappen en verenigingen;
2° voldoende representatief zijn voor de verschillende sectoren die betrokken zijn bij het gebruik van bodemmaterialen. Een bodembeheerorganisatie is representatief als in de raad van bestuur twee of meer beroepsorganisaties die voldoende representatief zijn voor de sectoren die bij het gebruik van uitgegraven bodem betrokken zijn, een mandaat bekleden;
3° uitsluitend als statutair doel hebben om de taken die in dit besluit zijn toegewezen, uit te voeren, studiewerk over bodemmaterialen te verrichten en informatie en advies over bodemmaterialen te verstrekken. Voor de uitvoering van haar taken beschikt de bodembeheerorganisatie over een kwaliteitsborgingssysteem dat de OVAM heeft goedgekeurd;
4° een of meer natuurlijke personen in dienst hebben die samen een grondige kennis van bodemkunde of geologie, fysica en scheikunde hebben;
5° een of meer natuurlijke personen in dienst hebben die minstens drie jaar beroepservaring hebben in een milieusector die relevant is voor de uitvoering van bodemsanering of het gebruik van afvalstoffen als grondstof gedurende de zes jaar die aan de datum van de erkenningsaanvraag voorafgaan;
6° een of meer natuurlijke personen in dienst hebben die een grondige kennis van dit hoofdstuk hebben;
7° een of meer natuurlijke personen in dienst hebben met de nodige ervaring in de beoordeling van bemonsteringsprocedures en analyseresultaten en in de beoordeling van het technisch verslag op de praktische uitvoerbaarheid ervan;
8° een of meer natuurlijke personen in dienst hebben die een grondige kennis en ervaring hebben om het gebruik van bodemmaterialen overeenkomstig dit hoofdstuk te garanderen;
9° voldoen aan een kwaliteitsborgingssysteem dat de organisatie in staat stelt de taken die opgelegd zijn door of krachtens dit besluit, correct en kwaliteitsvol uit te voeren, met inbegrip van de uitvoering van steekproefsgewijze werfcontroles en van het bijhouden van de volgende registers die ter inzage van de toezichthoudende overheid liggen :
a) een klachtenregister;
b) een register van de technische verslagen, met inbegrip van de opmerkingen van de organisatie over die technische verslagen. De technische verslagen worden gedurende vijf jaar bewaard;
c) een register van de grondverzettoelatingen. De grondverzettoelatingen worden gedurende vijf jaar bewaard;
d) een register van conformverklaringen van technische verslagen. De conformverklaringen worden gedurende vijf jaar bewaard;
e) een register van bodembeheerrapporten. De bodembeheerrapporten worden gedurende vijf jaar bewaard;
f) een register waarin onregelmatigheden worden vastgesteld conform de bepalingen van het kwaliteitsborgingssysteem, vermeld in punt 3° ;
10° beschikken over een procedure die de organisatie in staat stelt bodemmaterialen te traceren, met inbegrip van het traceren via een niet-erkende tussentijdse opslagplaats, een niet-erkend grondreinigingscentrum of een niet-erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie;
11° beschikken over een procedure die de organisatie in staat stelt om een gesloten volumebalans voor de vrijgekomen bodem- en andere materialen te kunnen opmaken;
12° beschikken over een verzekering die haar beroepsaansprakelijkheid dekt;
13° wat de bestuurders en de personen die de rechtspersoon kunnen verbinden betreft : beschikken over hun burgerlijke en politieke rechten en geen strafrechtelijke veroordeling opgelopen hebben voor overtredingen van de milieuwetgeving van een lidstaat van de Europese Unie;
```

### flemish-vlarebo-2007 p-48c01337e07fd6fc22e13b6d (cited by lk-554d663e-8b4d-455a-8365-baf03cd53cee, lk-706711d3-e828-4e53-9730-a88642876483, lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d, lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen :
1° de bodemmaterialen zijn afkomstig van een niet-verdachte grond en het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt of afkomstig is van het triëren en wassen van een oogst uit de vollegrond, bedraagt minder dan 250 m3;
2° de bodemmaterialen zijn afkomstig van een verdachte grond, het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt, bedraagt minder dan 250 m3 en de bodemmaterialen worden binnen de kadastrale werkzone gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een kadastrale werkzone;
3° de bodemmaterialen worden binnen de zone voor het gebruik ter plaatse opnieuw gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een zone voor het gebruik ter plaatse;
4° de bodemmaterialen worden uitgegraven, gebaggerd of geruimd in het kader van de uitvoering van een bodemsaneringsproject en worden gebruikt volgens de voorwaarden van het conformiteitsattest van het bodemsaneringsproject of het beperkt bodemsaneringsproject.
In afwijking van de gevallen, vermeld in het eerste lid, 1° en 2°, wordt toch een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt als de bodemmaterialen afkomstig zijn van een partij die is samengesteld uit verschillende kleine partijen uitgegraven bodem, bagger- en ruimingsspecie of bentonietslib die van herkomst verschillen, en als het totale volume van de samengestelde partij bodemmaterialen groter is of was dan 250 m3.
```

### flemish-vlarebo-2007 p-8aa9def2dcd80669b66cd5f3 (cited by lk-554d663e-8b4d-455a-8365-baf03cd53cee, lk-706711d3-e828-4e53-9730-a88642876483, lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d, lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
§ 1. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, maar waarbij dat technisch verslag pas na de uitvoering van de werken in een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie wordt opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 190, § 2, eerste lid.
Voor de werken waarvoor geen technisch verslag moet worden opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 200. Als de opmaak van een technisch verslag niet verplicht is, beschikt de uitvoerder over de verklaring van de bouwheer dat er geen technisch verslag opgemaakt hoeft te worden.
```

### flemish-vlarebo-2007 p-295fd8943f03fcd11670796f (cited by lk-554d663e-8b4d-455a-8365-baf03cd53cee, lk-706711d3-e828-4e53-9730-a88642876483, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-2d72bfa64d923795dc21819e (cited by lk-554d663e-8b4d-455a-8365-baf03cd53cee, lk-706711d3-e828-4e53-9730-a88642876483, lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
3) de aard van de verontreiniging;
4) de ernst van de verontreiniging;
e) de specifieke toepassing van bodemmaterialen die in het verleden aangevoerd zijn.
Het project kan bestaan uit de uitvoering van natuurinrichting, landinrichting of landschapsaanleg, of de ontwikkeling van een bouwwerk, infrastructuur of een civieltechnische toepassing, of meerdere van die elementen samen, waarbij de verwezenlijking van die elementen een geografisch of operationeel samenhangend geheel vormt dat gefaseerd kan worden uitgevoerd en voorwerp kan zijn van afzonderlijke vergunningen of machtigingen;
6° ontvangende grond : de grond waarop bodemmaterialen worden gebruikt;
7° ontvanger : de natuurlijke persoon of rechtspersoon die de bodemmaterialen gebruikt voor rekening van de eindgebruiker of de eindgebruiker zelf;
8° opmetingstabel : de tabel waarop de volumes en de gebruiksmogelijkheden van de bodemmaterialen vermeld staan;
9° tussentijdse opslagplaats : de locatie voor een in de tijd beperkte opslag van bodemmaterialen in afwachting van het gebruik ervan;
10° uitvoerder van de werken : de natuurlijke persoon of rechtspersoon die de werken uitvoert in opdracht en voor rekening van de initiatiefnemer van de werken;
11° verdachte grond :
a) risicogrond;
b) grond die opgenomen is in het Grondeninformatieregister, als in een bodemonderzoek in het vaste deel van de aarde van die grond concentraties van stoffen zijn aangetroffen die hoger liggen dan de richtwaarden voor de bodemkwaliteit voor het vaste deel van de aarde;
c) openbare weg, oude wegbedding en wegberm;
d) grond waarvoor aanwijzingen bestaan van de aanwezigheid in het vaste deel van de aarde van stoffen in concentraties die hoger liggen dan de richtwaarden voor de bodemkwaliteit van het vaste deel van de aarde, en die is aangewezen door de minister;
e) waterbodem van een oppervlaktewaterlichaam waarin huishoudelijk afvalwater of bedrijfsafvalwater wordt geloosd, of die hemelwater ontvangt dat afkomstig is van een gewest-, provinciale en snelweg;
12° vormvast product : elk product waarin bodemmaterialen worden gebruikt en dat vormvast is gemaakt door bindmiddelen of thermische processen;
13° zone voor het gebruik ter plaatse : de zone waarin de bodemmaterialen op dezelfde plaats worden teruggelegd;
14° zoneringsplan : het plan van de plaats van de uitgraving, het baggeren of het ruimen waarop de verschillende gebruiksmogelijkheden van de uit te graven of van de uit te baggeren of te ruimen waterbodem grafisch worden voorgesteld, of het plan waarop de indeling van de verschillende gebruiksmogelijkheden van de deelpartijen van een partij opgeslagen bodemmaterialen grafisch worden voorgesteld.
```

### flemish-vlarebo-2007 p-e3e00eb355a6fcd537cf0338 (context by lk-554d663e-8b4d-455a-8365-baf03cd53cee, lk-706711d3-e828-4e53-9730-a88642876483, lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
Een kadastrale werkzone wordt afgebakend conform een code van goede praktijk die op voorstel van de OVAM wordt vastgesteld door de minister. De code van goede praktijk voor de afbakening van een kadastrale werkzone wordt op voorstel van de OVAM vastgesteld door de minister.
```

### flemish-vlarebo-2007 p-a37bd0d900424041353bf417 (context by lk-554d663e-8b4d-455a-8365-baf03cd53cee, lk-706711d3-e828-4e53-9730-a88642876483, lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d, lk-9171b990-599f-4633-b210-92e067e9ce47, lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
De exploitant betekent zijn gemotiveerde standpunt tot vrijstelling van de saneringsplicht als vermeld in artikel 122, § 5, van het Bodemdecreet met een brief aan de OVAM. Hij doet dat, op straffe van verval, binnen een termijn van negentig dagen na de ontvangst van de aanmaning om een beschrijvend bodemonderzoek uit te voeren of om over te gaan tot bodemsanering en uitvoering van de eventuele nazorg.
De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of voldaan is aan de voorwaarden, vermeld in artikel 122, § 5, van het Bodemdecreet. De OVAM brengt de exploitant binnen een termijn van zestig dagen na de ontvangst van het gemotiveerde standpunt op de hoogte van haar beslissing.
```

### flemish-vlarebo-2007 p-f80ce151c8ea2359416d4352 (cited by lk-554d663e-8b4d-455a-8365-baf03cd53cee, lk-706711d3-e828-4e53-9730-a88642876483, lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d, lk-9171b990-599f-4633-b210-92e067e9ce47, lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen :
1° als bodem;
2° voor bouwkundig bodemgebruik;
3° in een vormvast product.
```

### flemish-vlarebo-2007 p-66cf8286c6f6643e76f6267d (context by lk-554d663e-8b4d-455a-8365-baf03cd53cee, lk-706711d3-e828-4e53-9730-a88642876483, lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d, lk-9171b990-599f-4633-b210-92e067e9ce47, lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
Het is verboden om verscheidene partijen uitgegraven bodem met verschillende milieuhygiënische kwaliteit tijdens of na de uitgraving ervan te mengen met de bedoeling om door de lagere concentratie van één of meer stoffen die aanwezig zijn in de uitgegraven bodem, voor de aldus gemengde uitgegraven bodem een gebruiksmethode in aanmerking te laten komen die voor de niet-gemengde uitgegraven bodem niet is toegestaan.
```

### flemish-vlarebo-2007 p-6fb322968c4e242d4c43e1da (context by lk-554d663e-8b4d-455a-8365-baf03cd53cee, lk-706711d3-e828-4e53-9730-a88642876483, lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d, lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
In afwijking van artikel 168 kunnen bodemmaterialen die voldoen aan de voorwaarden voor gebruik als bodem binnen de kadastrale werkzone, vermeld in artikel 164 en 165, voor bouwkundig bodemgebruik of in een vormvast product worden gebruikt binnen de kadastrale werkzone.
```

### flemish-vlarebo-2007 p-dcf381ee159f8c2e0a5c57d3 (cited by lk-706711d3-e828-4e53-9730-a88642876483, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
§ 3. Voor de georganiseerde regelmatige afvoer naar een vaste vergunde inrichting van bodemmaterialen, afkomstig van werken aan nutsvoorzieningen, kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie.
Voor de georganiseerde regelmatige afvoer van grondbrij kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-b7b5d8f93331c28ffc46611f (context by lk-706711d3-e828-4e53-9730-a88642876483, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
De initiatiefnemer van de werken neemt de nodige maatregelen opdat het technisch verslag en de conformverklaring ervan deel uitmaken van de aanbestedingsdocumenten, de prijsvraag of de contractuele documenten.
```

### flemish-vlarebo-2007 p-c291e6e0fa839e4a512a9b43 (context by lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
§ 1. Voordat de bodemmaterialen worden verplaatst, vraagt de uitvoerder van de werken een grondverzettoelating aan bij de erkende bodembeheerorganisatie, waaraan de startdatum van de werken is gemeld.
De erkende bodembeheerorganisatie beoordeelt het beoogde gebruik van de bodemmaterialen volgens het kwaliteitsborgingssysteem van de erkende bodembeheerorganisaties.
Als de bodematerialen voldoen voor het beoogde gebruik, staat de erkende bodembeheerorganisatie toe dat de bodemmaterialen verplaatst worden naar de plaats van gebruik en reikt ze binnen vijf werkdagen na de ontvangst van de aanvraag een grondverzettoelating uit. In geval van beroep tegen de conformverklaring van het technisch verslag conform artikel 188, tweede lid, wordt de termijn opgeschort.
```

### flemish-vlarebo-2007 p-fcd344d321691957008896b5 (cited by lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
§ 2. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, wordt het transport naar een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie gemeld aan de erkende bodembeheerorganisatie. De melding bevat al de volgende gegevens :
1° de identiteit van de uitvoerder van de werken;
2° de identiteit van de vervoerder;
3° de verwijzing naar de conformverklaring, als die aanwezig is;
4° de datum van transport van de bodemmaterialen;
5° de plaats van oorsprong van de bodemmaterialen;
6° de plaats van bestemming van de bodemmaterialen;
7° de totale hoeveelheid bodemmaterialen waarop de melding betrekking heeft.
De tussentijdse opslagplaats, het grondreinigingscentrum of de inrichting voor de opslag en behandeling van bagger- en ruimingsspecie meldt de ontvangst van de bodemmaterialen aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-e5e98eef7c06a9d9ab5010b8 (context by lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
§ 3. Voor het transport van bodemmaterialen naar andere bestemmingen dan de bestemmingen, vermeld in paragraaf 1 en 2, meldt de uitvoerder van de werken het volume en de kwaliteit van dat transport aan een erkende bodembeheerorganisatie, om een gesloten volumebalans van de bodemmaterialen te kunnen opmaken.
```

### flemish-vlarebo-2007 p-3d3e56c52256521450770ea3 (context by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
De ontvanger bevestigt de geleverde hoeveelheden met een ontvangstverklaring. De uitvoerder van de werken bezorgt een ontvangstverklaring aan de erkende tussentijdse opslagplaats, het erkende grondreinigingscentrum of de erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie. De ontvangstverklaring bevestigt dat de bodemmaterialen conform de grondverzettoelating zijn geleverd en gebruikt zullen worden conform de grondverzettoelating.
Op basis van de ontvangstverklaring maakt de erkende tussentijdse opslagplaats, het erkende grondreinigingscentrum of de erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie het bodembeheerrapport op en bezorgt een kopie ervan aan de eindgebruiker.
```

### flemish-vlarebo-2007 p-211a0a16ab69d9fd54fad1d6 (cited by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
In afwijking van artikel 192 en 196 kan voor het gebruik van een hoeveelheid bodemmaterialen die kleiner dan 250 m3 is en die voldoet aan de voorwaarden, vermeld in artikel 161, § 1, en artikel 162, of aan de voorwaarden, vermeld in artikel 168 en 169, voor de uitreiking van een bodembeheerrapport de procedure, vermeld in artikel 198 en 199, gevolgd worden.
```

### flemish-vlarebo-2007 p-adb0e26abd8d88e0c81e6d97 (cited by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
De uitvoerder van de werken bezorgt een ontvangstverklaring aan de erkende bodembeheerorganisatie, de erkende tussentijdse opslagplaats, het erkende grondreinigingscentrum of de erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie die de grondverzettoelating heeft uitgereikt. De ontvangstverklaring bevestigt dat de bodemmaterialen op de plaats van bestemming zijn geleverd en gebruikt zullen worden overeenkomstig de grondverzettoelating.
De ontvangstverklaring vormt onderdeel van de procedure die de bodembeheerorganisatie toelaat het beoogde gebruik te controleren.
```

### flemish-vlarebo-2007 p-81a5676c58d5407c79e14f09 (cited by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
Op basis van de ontvangstverklaring en een lijst met verschillende bestemmingen reikt de erkende bodembeheerorganisatie, de erkende tussentijdse opslagplaats, het erkende grondreinigingscentrum of de erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie een bodembeheerrapport uit.
De uitvoerder van de werken bezorgt een kopie van het bodembeheerrapport aan de initiatiefnemer van de werken.
```

### flemish-vlarebo-2007 p-e24bb05df6e631048bfbff36 (context by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
§ 1. Voorafgaand aan de bagger- of ruimingswerken wordt een technisch verslag opgemaakt. De initiatiefnemer van de werken bezorgt het technisch verslag aan een erkende bodembeheerorganisatie.
De erkende bodembeheerorganisatie behandelt het technisch verslag volgens de procedure, vermeld in artikel 185 tot en met 188.
```

### flemish-vlarebo-2007 p-2cbe065bf1affb44895dc88f (context by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
§ 3. In afwijking van paragraaf 1 en 2 kan bagger- en ruimingsspecie die vanuit bouwtechnisch of milieukundig oogpunt niet valoriseerbaar is om te gebruiken als bodem, worden verwijderd conform de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Het potentieel tot valorisatie van bagger- en ruimingsspecie die vanuit bouwtechnisch of milieukundig oogpunt geschikt is, wordt bepaald op basis van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen.
```

### flemish-vlarebo-2007 p-219013ce0d38d0a56b7e895d (cited by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
§ 4. Er wordt nagegaan of aan de voorwaarden, vermeld in paragraaf 1, is voldaan aan de hand van een technisch verslag.
Er wordt nagegaan of aan de voorwaarden, vermeld in paragraaf 2, is voldaan aan de hand van een technisch verslag en een studie van de ontvangende grond.
De reinigbaarheid, vermeld in paragraaf 2, 5°, laatste zin, en de valorisatie, vermeld in paragraaf 3, worden beoordeeld conform een code van goede praktijk die op voorstel van de OVAM wordt vastgesteld door de minister.
```

### flemish-vlarebo-2007 p-190e473b2c77fe39c29bc926 (context by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
Met behoud van de toepassing van de voorwaarden, vermeld in artikel 161, kunnen bodemmaterialen alleen als bodem worden gebruikt onder de drie volgende voorwaarden :
1° het gehalte aan stenen die niet van nature aanwezig zijn, bedraagt maximaal vijf massaprocent;
2° de afmeting van de stenen die niet van nature aanwezig zijn, is niet groter dan vijftig millimeter. Voor de opvulling van een groeve, graverij, uitgraving of andere put, vergund conform rubriek 60 van bijlage 1 van VLAREM II, kunnen, behalve voor de bovenste laag van 150 centimeter, de stenen die niet van nature aanwezig zijn, een afmeting van maximaal tweehonderd millimeter hebben, op voorwaarde dat het gehalte aan die grotere stenen maximaal één massaprocent bedraagt;
3° het gehalte aan andere bodemvreemde materialen bedraagt maximaal één massa- en volumeprocent.
```

### flemish-vlarebo-2007 p-eb92c516f96038dc542bba95 (context by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
§ 4. In afwijking van paragraaf 1 tot en met 3 kan bagger- en ruimingsspecie die vanuit bouwtechnisch of milieukundig oogpunt niet valoriseerbaar is om te gebruiken voor bouwkundig bodemgebruik of in een vormvast product, worden verwijderd conform de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Het potentieel tot valorisatie van bagger- en ruimingsspecie die vanuit bouwtechnisch of milieukundig oogpunt geschikt is, wordt bepaald op basis van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen.
```

### flemish-vlarebo-2007 p-8f35e07cd7ab84c0668ecf47 (cited by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
§ 5. Er wordt nagegaan of aan de voorwaarden, vermeld in paragraaf 1 tot en met paragraaf 3, is voldaan aan de hand van een technisch verslag.
De reinigbaarheid, vermeld in paragraaf 3, tweede lid, laatste zin, en de valorisatie, vermeld in paragraaf 4, worden beoordeeld conform een code van goede praktijk die op voorstel van de OVAM wordt vastgesteld door de minister.
```

### flemish-vlarebo-2007 p-65f4a05bd43f104430b3bc88 (context by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
Met behoud van de toepassing van artikel 168 kunnen bodemmaterialen alleen voor bouwkundig bodemgebruik of in een vormvast product worden gebruikt onder de twee volgende voorwaarden :
1° het gehalte aan stenen en steenachtige materialen die niet van nature aanwezig zijn, bedraagt maximaal vijfentwintig massaprocent;
2° het gehalte aan andere bodemvreemde materialen dan stenen of steenachtig materiaal bedraagt maximaal één massa- en volumeprocent.
```

### flemish-vlarebo-2007 p-4613ac0cc13557defaa4b94f (cited by lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
Het technisch verslag wordt onder leiding van een bodemsaneringsdeskundige opgemaakt op basis van een representatieve bemonstering en ingediend volgens de standaardprocedure voor de opmaak van een technisch verslag die op voorstel van de OVAM wordt vastgesteld door de minister.
Het technisch verslag bevat al de volgende gegevens :
1° de identificatie van de grond waar de bodemmaterialen uitgegraven, gebaggerd of geruimd worden;
2° de identiteit van de eigenaar van de grond of de beheerder van de waterloop waar de bodemmaterialen uitgegraven, gebaggerd of geruimd worden;
3° het adres van de inrichting en de identiteit van de exploitant van de inrichting waar de grondbrij vrijkwam;
4° het adres van de inrichting en de identiteit van de exploitant van de inrichting waar de bodemmaterialen in afwachting van het gebruik ervan opgeslagen zijn;
5° het historische onderzoek van de grond;
6° een motivering van de verdachte parameters in de bodemmaterialen;
7° de identiteit van de initiatiefnemer van de werken;
8° een duidelijke omschrijving van de werken;
9° de karakterisering van de andere materialen dan de bodemmaterialen die tijdens de uitvoering van de werken vrijkomen;
10° het zoneringsplan en de opmetingstabel, als dat van toepassing is;
11° het verslag van de bemonstering en het verslag van de analyse van representatieve mengmonsters met vermelding van de naam van het laboratorium;
12° de verklaring van de bodemsaneringsdeskundige dat de bodemmaterialen bemonsterd en geanalyseerd zijn overeenkomstig de bepalingen van dit besluit;
13° de volgende gegevens, als de bodemmaterialen binnen de kadastrale werkzone gebruikt worden :
a) de afbakening van de kadastrale werkzone;
b) de voorwaarden waaronder de bodemmaterialen binnen de kadastrale werkzone gebruikt mogen worden, als dat van toepassing is;
c) de voorwaarden voor de tussentijdse opslag van de bodemmaterialen, als dat van toepassing is;
14° het gehalte aan stenen, steenachtig materiaal en andere bodemvreemde materialen in de bodemmaterialen;
15° de interpretatie en de besluiten op basis van de bemonstering en de analyseresultaten. Om bij de uitvoering van de werken een gesloten volumebalans voor de vrijgekomen bodemmaterialen en andere materialen te kunnen opmaken, wordt het volume van de deelpartijen die niet in aanmerking komen voor gebruik conform de bepalingen voor het gebruik en de traceerbaarheid van bodemmaterialen, vermeld in titel III, hoofdstuk XIII van dit besluit, mee opgenomen in de besluitvorming van het technisch verslag;
```

### flemish-vlarebo-2007 p-ffd2c1bd1894b612c1eaa928 (cited by lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
16° de voorwaarden en uitvoeringsbepalingen waaronder de bodemmaterialen kunnen worden uitgegraven, gebaggerd of geruimd;
17° de voorwaarden en uitvoeringsbepalingen waaronder de bodemmaterialen kunnen worden gebruikt;
18° de inschatting van het potentieel van de uit te graven bodem om als alternatief voor een primaire oppervlaktedelfstof in aanmerking te komen, als het gaat om grondwerken waarbij meer dan 2500 m3 dieper dan 2 m-mv uitgegraven wordt.
```

### flemish-vlarebo-2007 p-5b3997170ee9cfef5e708127 (context by lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
§ 1. De studie van de ontvangende grond wordt opgemaakt en ingediend onder leiding van een bodemsaneringsdeskundige volgens een standaardprocedure die de minister op voorstel van de OVAM vaststelt.
```

### flemish-vlarebo-2007 p-b8f6596f4517a004d3865321 (context by lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
Voor de uitvoering van de werken, vermeld in artikel 173, en voor het transport van de bodemmaterialen is de uitvoerder van de werken en de vervoerder van bodemmaterialen aangemeld bij een erkende bodembeheerorganisatie.
Voor de opslag en de behandeling van bodemmaterialen is de tussentijdse opslagplaats, het grondreinigingscentrum of de inrichting voor de opslag en behandeling van bagger- en ruimingsspecie aangemeld bij een erkende bodembeheerorganisatie.
De aanmelding bij een erkende bodembeheerorganisatie wordt gedaan met de volgende administratieve gegevens : naam, straat en nummer, postnummer en gemeente, land, telefoonnummer, faxnummer, contactpersoon, e-mailadres, voor Belgische ondernemingen het ondernemingsnummer en voor buitenlandse ondernemingen het btw-nummer.
```

### flemish-vlarebo-2007 p-bf45410f94ed1d44358ad3be (cited by lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
De verplichting om het technisch verslag op te maken berust bij de initiatiefnemer van de werken.
De verplichting om het technisch verslag op te maken kan door de volgende inrichtingen worden overgenomen :
1° een vergunde inrichting als vermeld in subrubriek 20.3.5 of rubriek 30 van bijlage 1 van VLAREM II, voor de bodemmaterialen die die inrichting aanvaard heeft met het oog op de verwerking ervan;
2° een grondreinigingscentrum, vergund conform de bepalingen van de bevoegde overheid, voor de bodemmaterialen die dat centrum aanvaard heeft met het oog op de reiniging ervan;
3° een tussentijdse opslagplaats, waarbij aan de vergunnings- of meldingsplicht voldaan is, voor bodemmaterialen die die opslagplaats aanvaard heeft;
4° een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie, vergund conform de bepalingen van de bevoegde overheid, voor de bagger- en ruimingsspecie die die inrichting aanvaard heeft.
```

### flemish-vlarebo-2007 p-4f0f61b35826dae2b9e41d6b (context by lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
Het technisch verslag wordt opgemaakt voordat de bodemmaterialen worden gebruikt.
```

### flemish-vlarebo-2007 p-10b8318dac3173ea2343bd56 (context by lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
...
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

