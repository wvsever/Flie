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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 90a437f1b5931cc7f8c0f91bcde2f1ad0fabc407"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at 90a437f1b5931cc7f8c0f91bcde2f1ad0fabc407"
 }
]
```

## lk-2865ad83-b079-4dd2-a617-bdb2add1c791

- inputSha256: `f5ae213eb0d40d8ea2599ba4289995dca904068336c0675ac9ff39b7a029fd92`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-abe61b33f1ef1f0216e24513 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-b941a2d4822eb027685c83ba (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-91ed91276f3e9445e55e6270 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-70db2c298bb113deb83f12f6 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-567b2133b12a2204ce04e989 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-b6421ecf9b4749c9fd9549ba (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-a1aaf7f3be5e882467b40352 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-373cbabf766284d31a30f363 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8be5beafe9774b5a31875a07 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2865ad83-b079-4dd2-a617-bdb2add1c791","kind":"amendment","title":"Air environmental quality standards in VLAREM II (art. 2.5.1.1 § 1, as amended by art. 2 of the decree of 1 October 2026, with arts. 27 and 38, 5°, from 11 December 2026): the air standards are those of annexes 2.5.1 and 2.5.3, no longer also annex 2.5.8 (arsenic, cadmium, mercury, nickel and PAHs), which is repealed together with section 2.5.7; annex 2.5.1 (including the asbestos values) and annex 2.5.2 (dust deposition) are not replaced","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-b941a2d4822eb027685c83ba","versionStart":"2026-12-11","quote":"In artikel 2.5.1.1, §1, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, gewijzigd bij de besluiten van de Vlaamse Regering van 18 januari 2002 en 14 januari 2011, wordt de zinsnede “bijlage 2.5.1, 2.5.3 en 2.5.8” vervangen door de zinsnede “bijlage 2.5.1 en 2.5.3”."},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-567b2133b12a2204ce04e989","versionStart":"2026-12-11","quote":"wordt afdeling 2.5.7, die bestaat uit artikel 2.5.7.1 tot en met 2.5.7.4, opgeheven."},{"id":"e3","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-373cbabf766284d31a30f363","versionStart":"2026-12-11","quote":"In hetzelfde besluit worden de volgende bijlagen opgeheven:"},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-373cbabf766284d31a30f363","versionStart":"2026-12-11","quote":"5° bijlage 2.5.8, ingevoegd bij het besluit van de Vlaamse Regering van 22 december 2006"},{"id":"e5","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-b941a2d4822eb027685c83ba","versionStart":"2026-12-11","quote":"ART 2. (vanaf 2026-12-11)"},{"id":"e6","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"The Flemish Government, amending VLAREM II title II, chapter 2.5 (air).","evidenceIds":["e1"]},"action":{"text":"Replaces 'bijlage 2.5.1, 2.5.3 en 2.5.8' by 'bijlage 2.5.1 en 2.5.3' in art. 2.5.1.1 § 1, repeals section 2.5.7 (arts. 2.5.7.1 to 2.5.7.4) and repeals annex 2.5.8.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"The changes apply from 11 December 2026 (arts. 2 and 42).","evidenceIds":["e5","e6"]}],"limitations":["Annex 2.5.1 and annex 2.5.2 are not among the annexes the decree replaces or repeals (arts. 28 to 38 concern annexes 2.5.3.1 to 2.5.3.16 and 2.5.8 only), and art. 2.5.1.1 §§ 2 and 4 are not amended; this was checked against the whole archived decree, not against a later consolidation. According to the report to the Government (explanatory text, passage p-43bf98e6639f4f14e68e02c7, not law) the content of annex 2.5.8 is taken into annex 2.5.3.","The archived VLAREM II (`flemish-vlarem-ii-1995`) also refers to 'bijlage 2.5.1, 2.5.3 en 2.5.8' in annex 4.4.1 (reference concentrations for the minimum stack height); that reference is not amended by this decree and was not followed up.","Whether the asbestos values of annex 2.5.1 are used in permits or investigations near demolition or asbestos-removal sites was not researched; they are ambient standards, not site limits (see lk-b6d9ee0b-f63f-439e-898a-57c7c49076de).","Source: Flemish Government decree of 1 October 2026 (Belgian Official Gazette 1 December 2026, numac 2026008291) as archived from Codex Vlaanderen open data (SHA-256 2e85b545…6594c), plain text without version IDs. On the archive date (9 December 2026) Codex lists the operative articles under 'TOEKOMSTIGE ARTIKELVERSIES' with '(vanaf 2026-12-11)'; the authentic Gazette text and any correction or later amendment were not verified.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-348062cd-d180-41f7-9217-5d5bbbb6ff63

- inputSha256: `30e82a0593283f1a84affdb1d39018bc1f1f5d8c9a6cd9dfcf4a91f6ba3b24bb`
- dependencyDigests: `{}`
- passages: privacy-act-2018/p-264ffe75aaa351d621def37b (context), privacy-act-2018/p-5c476ae8a8995b15d860c98e (cited), privacy-act-2018/p-d69a791731925672e87d4297 (context), privacy-act-2018/p-8b8065743395230c54491edd (context), privacy-act-2018/p-b5d98621ecd749c2b646b1b0 (cited), privacy-act-2018/p-08d774e8e8b3e5707d4eff58 (context), gdpr-2016-679/p-e3bb239faac144216c22c0ff (context), gdpr-2016-679/p-3d3fa949d040e296a095c05e (cited), gdpr-2016-679/p-6a8d2ca0498f7dd225075d26 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-348062cd-d180-41f7-9217-5d5bbbb6ff63","kind":"exception","title":"GDPR administrative fines (art. 83) do not apply to public authorities and their appointees, except public-law legal persons offering goods or services on a market (Privacy Act art. 221, § 2)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"privacy-act-2018","passageId":"p-5c476ae8a8995b15d860c98e","quote":"Het artikel 83 van de Verordening is niet van toepassing op de overheid en hun aangestelden of gemachtigden, tenzij het gaat om een publiekrechtelijke rechtspersoon die goederen of diensten aanbiedt op een markt."},{"id":"e2","sourceId":"privacy-act-2018","passageId":"p-5c476ae8a8995b15d860c98e","quote":"De corrigerende bevoegdheden van de toezichthoudende autoriteit krachtens artikel 58.2 van de Verordening zijn tevens van toepassing op de artikelen 7 tot 10"},{"id":"e3","sourceId":"privacy-act-2018","passageId":"p-b5d98621ecd749c2b646b1b0","quote":"de Federale Staat, de deelstaten en lokale overheden;"},{"id":"e4","sourceId":"gdpr-2016-679","passageId":"p-3d3fa949d040e296a095c05e","quote":"kan elke lidstaat regels vaststellen betreffende de vraag of en in hoeverre administratieve geldboeten kunnen worden opgelegd aan in die lidstaat gevestigde overheidsinstanties en overheidsorganen."}],"actor":{"text":"Public authorities (as defined in art. 5) and their appointees or agents.","evidenceIds":["e1","e3"]},"action":{"text":"Are not subject to the administrative fines of art. 83 GDPR, unless they are public-law legal persons offering goods or services on a market.","evidenceIds":["e1"]},"conditions":[{"text":"The supervisory authority's corrective powers under art. 58.2 GDPR also apply to arts. 7 to 10 of this Act (among others).","evidenceIds":["e2"]},{"text":"The exemption rests on art. 83(7) GDPR, which lets each Member State decide whether and to what extent administrative fines may be imposed on public authorities and bodies established there, without prejudice to the corrective powers of art. 58(2).","evidenceIds":["e4"]}],"limitations":["Research package rq-4e1bd6971fdfd5ff6168c979a0d5a72a (p-5c476ae8a8995b15d860c98e). Art. 5 (p-b5d98621ecd749c2b646b1b0) lies outside the batch and is cited as context.","Archived Justel consolidated text of the Act of 30 July 2018 on the protection of natural persons with regard to the processing of personal data (privacy-act-2018, LEGISLATION; Justel header: published 5 September 2018, text updated to 2 April 2026). Regulation (EU) 2016/679 (GDPR), to which the Act refers, was not read for this proposition. The extraction replaces some characters with placeholders.","For Flie: a private construction company is not an 'overheid' and remains subject to GDPR fines; a municipal works department using Flie might be, unless it offers services on a market. Not legal advice. Whether a particular Flie feature meets the GDPR and this Act is for the company as controller and its advisor to assess.","9 December 2026 follow-up: art. 83(7) GDPR (gdpr-2016-679) was read and is quoted as the basis of the exemption.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd

- inputSha256: `6dbd1f4ac4e7356d2bc78c9304e66ea0ffe41316a5757b94c2abbcf82bd3aa24`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-d28563fbd22cdab8c909bdcd (context), economic-law-code-2013/p-4cd6bfec28816eb40214cf42 (cited), economic-law-code-2013/p-eecbf18074f3cb448e70b4e7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd","kind":"definition","title":"Mortgage credit agreements are concluded by handwritten or electronic signature: a qualified e-signature or seal, or another e-signature that ensures identity, consent and integrity, proven by the lender if disputed (Code of Economic Law art. VII.134 § 1)","actor":{"text":"Lenders and consumers concluding a mortgage credit agreement under Book VII, Title 4, Chapter 2.","evidenceIds":["e1"]},"action":{"text":"Conclude the agreement on a durable medium by handwritten signature or electronic signing of all contracting parties; electronic signing is either a qualified electronic signature or qualified electronic seal under Regulation (EU) No 910/2014, or another electronic signature that ensures the parties' identity, their consent to the content and the preservation of the agreement's integrity; each party with a distinct interest receives a copy.","evidenceIds":["e1","e2","e3","e5","e7"]},"conditions":[{"text":"The King may set criteria for the other electronic signature.","evidenceIds":["e6"]},{"text":"If disputed, the lender must prove that the non-qualified electronic signature actually performs those functions.","evidenceIds":["e4"]}],"limitations":["Research package rq-f3485cbd214c5a10d9553f85c990d02e (art. VII.134, p-4cd6bfec28816eb40214cf42). The article sits in the mortgage credit chapter; the consumer-credit counterpart (art. VII.78) was not read. Amendment footnotes for the signature wording were not traced; no royal decree with criteria was found.","This is a sector rule for credit agreements, not a general Belgian rule for contracts or work-order confirmations; it does not show what a construction customer's signature proves. Civil Code Book 8 and eIDAS govern that question (REG-50f8ba6a).","For Flie: it illustrates the functions Belgian law can require of a non-qualified e-signature (identity, consent to content, integrity) and that the relying party may bear the burden of proof; Flie's finger-drawn confirmation is not claimed to meet them.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026; it already shows amendments by the Act of 20 July 2026 with later commencement dates). The passage has no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition rejected by Fable; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"jurisdiction":"BE","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"De kredietovereenkomst wordt gesloten door de handmatige handtekening of de elektronische ondertekening, van alle contracterende partijen"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"of door een andere elektronische handtekening, die de identiteit van de partijen, hun instemming met de inhoud van de kredietovereenkomst en het behoud van de integriteit van deze overeenkomst verzekert."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"In geval van betwisting is het aan de kredietgever om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"Elke overeenkomstsluitende partij die een onderscheiden belang heeft, krijgt een exemplaar van de kredietovereenkomst."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"De Koning kan hiertoe criteria bepalen."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"en wordt opgesteld op een [3 duurzame gegevensdrager]3"}]}
```

## lk-51fb1c50-2f4e-43bd-a840-994e2016a668

- inputSha256: `2bbefd2c53f4e432d90a927e38ebb9f374faff17b95a77a762f78eb9313c2f4b`
- dependencyDigests: `{}`
- passages: dpa-dpia-list-2019/p-e44a31f99e795318033d2914 (context), dpa-dpia-list-2019/p-85e7f21af37880d130053f61 (cited), dpa-dpia-list-2019/p-9dec58f51e4ce26b19c9112d (context), dpa-dpia-list-2019/p-2bbc310631ed9488a643713d (context), dpa-dpia-list-2019/p-2bd2595cbfb4a8d325c24e23 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-51fb1c50-2f4e-43bd-a840-994e2016a668","kind":"obligation","title":"DPIA trigger: automated health data from active implantable medical device","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"dpa-dpia-list-2019","passageId":"p-85e7f21af37880d130053f61","quote":"De verwerkingsverantwoordelijke die een van de voormelde verwerkingen overweegt is vanaf de\ninwerkingtreding van deze beslissing verplicht een GEB uit te voeren alvorens de verwerking aan\nte vatten."},{"id":"e2","sourceId":"dpa-dpia-list-2019","passageId":"p-2bd2595cbfb4a8d325c24e23","quote":"wanneer gezondheidsgegevens van een betrokkene op geautomatiseerde wijze worden\ningezameld aan de hand van een actieve inplantbare medische voorziening 2 ;"}],"actor":{"text":"Controller considering one of the listed processing operations.","evidenceIds":["e1"]},"action":{"text":"Carry out a data protection impact assessment.","evidenceIds":["e1"]},"conditions":[{"text":"Automated collection of health data using an active implantable medical device.","evidenceIds":["e2"]}],"timing":[{"text":"Before starting processing.","evidenceIds":["e1"]}],"limitations":["Read archived Belgian DPA Decision 01/2019, points 6 and 8–11, and GDPR article 35; verify current list and factual processing purpose, scale, necessity and role. No automatic application to Flie or executable rule.","Original published text checked; screenshot rendering unavailable. Exact quotations reproduce archived Poppler extraction including line breaks and footnote markers. Empty exceptions does not establish absence of other rules."]}
```

## lk-69ff8703-6f35-467e-831f-accd937bb11b

- inputSha256: `49ea35bff308a3d69cf71ac668dbdd0ebe144f8e53b90f0a6f96a4ac1b8399cf`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-0739f9f17e6662ec5bc9d81c (context), construction-liability-insurance-act-2019/p-51cb3af4b6e610df2a75dd09 (cited), construction-liability-insurance-act-2019/p-5546674b7bfa8a1a76c7b8d5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-69ff8703-6f35-467e-831f-accd937bb11b","kind":"deadline","title":"Surveyor insurance cancellation notice","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-51cb3af4b6e610df2a75dd09","quote":"De verzekeringsonderneming of de landmeter-expert kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de Federale Raad van landmeters-experten per aangetekende zending te hebben verwittigd uiterlijk vijftien dagen voor de inwerkingtreding van de opzegging, waarvan zij of hij tegelijkertijd de datum meedeelt."}],"actor":{"text":"Insurance undertaking or surveyor-expert.","evidenceIds":["e1"]},"action":{"text":"Notify the Federal Council by registered mail before cancellation takes effect and communicate the cancellation date.","evidenceIds":["e1"]},"timing":[{"text":"At latest fifteen days before cancellation takes effect.","evidenceIds":["e1"]}],"limitations":["Verify article 2 definitions, current consolidation, implementing measures and separate ten-year insurance regime; ordinary execution contractors are not automatically within this intellectual-services regime.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0

- inputSha256: `b7db074843dc6f25f4899ee60a1b262ec185982b0c71bd6f965bc24982d06f9b`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-c50f0401c45e6bb5d5cf126a (context), construction-liability-insurance-act-2019/p-64b3d5dff0545d8db522019b (cited), construction-liability-insurance-act-2019/p-c2e14b3ace1749ca47ec82f9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0","kind":"deadline","title":"Professional insurance administrative fine procedure decision after prosecution referral","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-64b3d5dff0545d8db522019b","quote":"wanneer het openbaar ministerie geen beslissing heeft genomen binnen een termijn van drie maanden te rekenen van de dag van ontvangst van het proces-verbaal waarin de inbreuk werd vastgelegd, beslissen de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht of de procedure voor de administratieve geldboete moet worden opgestart."}],"actor":{"text":"Competent officials under Economic Law Code article XV.60/4.","evidenceIds":["e1"]},"action":{"text":"Decide whether to start the administrative fine procedure.","evidenceIds":["e1"]},"conditions":[{"text":"This is one of the triggers under article 19/2; consult the preceding alternatives.","evidenceIds":["e1"]}],"timing":[{"text":"If the public prosecutor has made no decision within three months of receiving the infringement report.","evidenceIds":["e1"]}],"limitations":["Verify article 2 scope, current consolidated legislation, amendments and the distinct ten-year liability insurance regime.","Research proposition rejected by Fable; no executable rule. Empty claims do not establish absence of other conditions or exceptions."]}
```

## lk-84de28ce-e750-4067-979b-662591f31b3c

- inputSha256: `b911992e4bbc44f371d3148789d26f6264b1bbfc273b7ed8e1422feb4baef16b`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-0739f9f17e6662ec5bc9d81c (context), construction-liability-insurance-act-2019/p-51cb3af4b6e610df2a75dd09 (cited), construction-liability-insurance-act-2019/p-5546674b7bfa8a1a76c7b8d5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-84de28ce-e750-4067-979b-662591f31b3c","kind":"obligation","title":"Surveyor service contract council contact information","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-51cb3af4b6e610df2a75dd09","quote":"De overeenkomst voor het leveren van diensten als landmeter-expert vermeldt verplicht de contactgegevens van de Federale Raad van landmeters-experten die kan worden geraadpleegd in het kader van de naleving van de verzekeringsplicht."}],"actor":{"text":"Parties preparing a surveyor-expert services agreement.","evidenceIds":["e1"]},"action":{"text":"Include contact details for the Federal Council of surveyors-experts.","evidenceIds":["e1"]},"limitations":["Verify article 2 definitions, current consolidation, implementing measures and separate ten-year insurance regime; ordinary execution contractors are not automatically within this intellectual-services regime.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8f886b24-61e7-48f6-8c7c-441b7dc1f548

- inputSha256: `6e34e3ab30a689c25098f86a7aab799ef87f127d74f5fbc5f1559ee683199576`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-9b8a1f94c3eaeebbcd536811 (context), construction-liability-insurance-act-2019/p-7b5a14f1f0db0017e80fc5e4 (cited), construction-liability-insurance-act-2019/p-0739f9f17e6662ec5bc9d81c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8f886b24-61e7-48f6-8c7c-441b7dc1f548","kind":"obligation","title":"Professional insurance compensation fund joint contribution obligation","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-7b5a14f1f0db0017e80fc5e4","quote":"De verzekeringsondernemingen die de verzekering burgerlijke aansprakelijkheid uitbating en de verzekering burgerlijke beroepsaansprakelijkheid in de bouwsector aanbieden, zijn hoofdelijk gehouden aan de Compensatiekas de stortingen te doen die nodig zijn voor het volbrengen van haar opdracht en om haar werkingskosten te dragen, voor wat betreft de risico's getarifeerd op basis van artikel 10."}],"actor":{"text":"Insurers offering the specified operating and construction professional civil liability insurance.","evidenceIds":["e1"]},"action":{"text":"Jointly contribute amounts required for the compensation fund's mission and operating costs for risks priced under article 10.","evidenceIds":["e1"]},"limitations":["Archived 2019 act; check current consolidated legislation, scope, implementing measures and separate ten-year insurance regime.","Research proposition rejected by Fable; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-ed3839c4-8dd3-45a6-b4f3-534907370e31

- inputSha256: `e34b920f52373c529c4fdbbfd90ad9ebe6f6a0cbfd0d497c991e0741e7dca548`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-37159422a96ab75abb419214 (context), construction-liability-insurance-act-2019/p-13ad20cbb7c05652c4593104 (cited), construction-liability-insurance-act-2019/p-c50f0401c45e6bb5d5cf126a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ed3839c4-8dd3-45a6-b4f3-534907370e31","kind":"financial","title":"Professional insurance architect settlement offer ceiling","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-13ad20cbb7c05652c4593104","quote":"De ambtenaren die zijn aangesteld door de minister bevoegd voor Economie kunnen aan de architect een transactie voorstellen, overeenkomstig artikel XV.61 van het Wetboek van economisch recht."},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-13ad20cbb7c05652c4593104","quote":"Het bedrag van de transactie mag niet hoger zijn dan het maximumbedrag van de strafrechtelijke geldboete die wegens de vastgestelde inbreuk kan worden opgelegd, verhoogd met de opdeciemen."}],"actor":{"text":"Officials appointed by the minister responsible for Economy.","evidenceIds":["e1"]},"action":{"text":"May propose a settlement to the architect under Economic Law Code article XV.61.","evidenceIds":["e1"]},"quantities":[{"text":"Settlement amount cannot exceed maximum criminal fine for the established infringement plus statutory surcharges.","evidenceIds":["e2"]}],"limitations":["Archived 2019 act; check current consolidated legislation, scope, implementing measures and separate ten-year insurance regime.","Research proposition rejected by Fable; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-fb36561a-db60-4f6e-a37c-6223d45f0275

- inputSha256: `d10757beb1191a07b240c08fcba61191d1f08f91fca7cc6085b494a83c2efa8d`
- dependencyDigests: `{}`
- passages: walloon-site-coordination-rules-decree-2015-07-16-fr/p-cd571fe52d5c5f6d690638b7 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-2b813fd5b9b3d9befe825903 (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-ec7fee2b29c314e6d8eb0a88 (cited), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-00cdacee434c2922e4c704be (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-79af082e491e321ae334be26 (cited), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-b5e7ddc50b35dbafd2cd0254 (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-2f6139dd790f359fa7d47cfd (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-8b1f74bf98c2b0089274eb18 (cited), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-efcec649cbc9f88be2a4b7d7 (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-77820d8495111190ac66684c (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-b91bdcdd744c87fab167c66b (cited), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-1cf2ce81a45f4a49fec5c687 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-0e6386bf43d20f66067e2ac8 (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-eb978c2e47064ac253163d52 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-f37b8afe4cb32f7085145de3 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-2bc894f3cfd2e49679c40cce (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-af73e24a693b5eb3329ab0d6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fb36561a-db60-4f6e-a37c-6223d45f0275","kind":"deadline","title":"Walloon global annual guarantee of cable and pipe managers: annual proof to the road or waterway manager, replenishment within 30 days after a draw, EUR 10,000 / 50,000 / 100,000 a year by number of municipalities served, tacit annual renewal (technical regulation of 20 March 2015, arts. 14 §§ 2-4 and 15 § 2)","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-2b813fd5b9b3d9befe825903","quote":"En cas de cautionnement global c'est-à-dire établi pour l'ensemble des chantiers exécutés annuellement par un ou plusieurs gestionnaire de câbles ou canalisations"},{"id":"e2","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-2b813fd5b9b3d9befe825903","quote":"ces derniers adressera/ont au gestionnaire, annuellement, la justification de la constitution du cautionnement."},{"id":"e3","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-79af082e491e321ae334be26","quote":"la justification de la constitution du cautionnement."},{"id":"e4","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-8b1f74bf98c2b0089274eb18","quote":"Letztere dem Verwalter jährlich den Nachweis der Bildung der Sicherheitsleistung."},{"id":"e5","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-b91bdcdd744c87fab167c66b","quote":"van de borgtocht aan de beheerder richten."},{"id":"e6","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-0e6386bf43d20f66067e2ac8","quote":"le gestionnaire pourra solliciter la constitution d'un cautionnement particulier de € 4/m²."},{"id":"e7","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-2b813fd5b9b3d9befe825903","quote":"il doit être reconstitué ou adapté à hauteur de la valeur initiale, dans un délai de trente jours à dater du prélèvement."},{"id":"e8","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-79af082e491e321ae334be26","quote":"dans un délai de trente jours à dater du prélèvement."},{"id":"e9","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-8b1f74bf98c2b0089274eb18","quote":"Wenn die Sicherheitsleistung abgebucht wird, muss sie innerhalb einer Frist von 30 Tagen ab der Abbuchung neu"},{"id":"e10","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-b91bdcdd744c87fab167c66b","quote":"binnen een termijn van dertig dagen"},{"id":"e11","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-2bc894f3cfd2e49679c40cce","quote":"Le cautionnement global est reconduit tacitement d'année en année."},{"id":"e12","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-ec7fee2b29c314e6d8eb0a88","quote":"un montant de € 10.000/an de une à 5 communes;"},{"id":"e13","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-ec7fee2b29c314e6d8eb0a88","quote":"un montant de € 50.000/an de 6 à 25 communes;"},{"id":"e14","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-ec7fee2b29c314e6d8eb0a88","quote":"un montant de € 100.000/an de 26 à 262 communes."}],"actor":{"text":"The cable or pipe manager(s) holding a global guarantee covering all sites they execute in a year.","evidenceIds":["e1"]},"action":{"text":"Send the road or waterway manager, every year, proof that the global guarantee has been constituted, and restore or adapt it to its initial value after any draw.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"If the global guarantee is below EUR 4 per m² for a given site, the manager may require a specific guarantee of EUR 4 per m².","evidenceIds":["e6"]}],"timing":[{"text":"Within thirty days of a draw on the guarantee.","evidenceIds":["e7","e8","e9","e10"]},{"text":"The global guarantee is tacitly renewed from year to year.","evidenceIds":["e11"]}],"quantities":[{"text":"Annual amount by municipalities served: EUR 10,000 for 1 to 5, EUR 50,000 for 6 to 25, EUR 100,000 for 26 to 262.","evidenceIds":["e12","e13","e14"]}],"limitations":["Read in the Wallex French text of the Walloon government decree of 16 July 2015 approving the technical regulation of 20 March 2015 of the Site Coordination Commission (LEGISLATION; Wallex shows it in force from 12 September 2015) and in the Belgian Official Gazette of 2 September 2015 (SECONDARY extraction with the French, German and Dutch versions). The decree of 30 April 2009 on the information, coordination and organisation of sites under, on or above roads and watercourses, to which every article refers, is not archived and was not read. Later amendments and force on 8 December 2026 were not verified. The gazette OCR renders the euro sign as 'S'.","Addressed to cable and pipe managers (utilities); a construction company is concerned only if it holds such a role or works under one, which this text does not settle.","Research proposition rejected by Fable; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-abe61b33f1ef1f0216e24513 (context by lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
35° stedelijkeachtergrondlocaties: plaatsen in stedelijke en voorstedelijke gebieden waar de niveaus representatief zijn voor de blootstelling van de stedelijke bevolking in het algemeen;
36° stikstofoxiden: de som van het totale aantal volumedelen per miljard (ppbv) van stikstofmonoxide (NO) en stikstofdioxide (NO2), uitgedrukt in massaconcentratie-eenheden van stikstofdioxide (µg/m³);
37° stof: deeltjes van om het even welke vorm, structuur of dichtheid die in de gasfase onder bemonsteringscondities verstrooid zijn en die kunnen worden opgevangen door filtering onder specifiek omschreven omstandigheden na representatieve bemonstering van het gas dat moet worden geanalyseerd, en die vóór de filter en op de filter achterblijven;
38° streefwaarde: een niveau dat op basis van wetenschappelijke kennis is vastgesteld met het doel schadelijke gevolgen voor de gezondheid van de mens of het milieu te vermijden, te voorkomen of te verminderen en dat voor zover mogelijk binnen een bepaalde termijn moet worden bereikt;
39° territoriale eenheid voor gemiddelde blootstelling: een deel van het grondgebied van het Vlaams Gewest dat door de Vlaamse Milieumaatschappij is aangewezen om de gemiddelde-blootstellingsindex te bepalen, en dat overeenkomt met een NUTS 1- of NUTS 2-regio als vermeld in Verordening (EG) nr. 1059/2003 van het Europees Parlement en de Raad of een combinatie van twee of meer aangrenzende NUTS 1- of NUTS 2-regio’s, op voorwaarde dat hun totale gecombineerde omvang kleiner is dan het gehele grondgebied van die lidstaat en niet groter dan 85.000 km²;
40° totaal gasvormig kwik: elementaire kwikdamp (HG°) en reactief gasvormig kwik, namelijk in water oplosbare kwikverbindingen met een voldoende hoge dampdruk om in de gasfase te bestaan;
41° totale depositie: de totale massa aan verontreinigende stoffen die binnen een gegeven gebied en gegeven tijdspanne van de atmosfeer wordt overgebracht naar oppervlakten zoals bodem, vegetatie, water of gebouwen;
42° ultrafijne deeltjes: deeltjes met een diameter van minder dan of gelijk aan 100 nm, waarbij ultrafijne deeltjes worden gemeten als deeltjesaantalconcentratie per kubieke centimeter voor een groottebereik met een ondergrens van 10 nm en voor een groottebereik zonder beperking voor de bovengrens;
43° vaste metingen: metingen die gedurende ten minste één kalenderjaar op vaste locaties worden uitgevoerd op bemonsteringspunten, hetzij continu, hetzij door aselecte bemonstering, om de niveaus te bepalen overeenkomstig de desbetreffende gegevenskwaliteitsdoelstellingen;
44° verplichtingen om de gemiddelde blootstelling te verminderen: een procentuele vermindering van de gemiddelde blootstelling van de bevolking, uitgedrukt als een gemiddelde-blootstellingsindex, van een territoriale eenheid voor gemiddelde blootstelling, die wordt vastgesteld met het doel de schadelijke gevolgen voor de gezondheid van de mens te verminderen, die binnen een bepaalde termijn moet worden bereikt en die niet meer mag worden overschreden als die eenmaal bereikt is;
45° vluchtige organische stoffen, afgekort VOS: organische stoffen van antropogene en biogene bronnen, uitgezonderd methaan, die onder invloed van zonlicht door reactie met stikstofoxiden fotochemische oxidanten kunnen produceren;
46° zone: een door de Vlaamse Milieumaatschappij afgebakend gedeelte van het grondgebied van het Vlaams Gewest met het oog op de beoordeling en het beheer van de luchtkwaliteit;
47° zwarte koolstof: koolstofhoudende aerosolen die door lichtabsorptie worden gemeten;
48° zwaveloxiden (SOX): alle zwavelverbindingen die worden uitgedrukt als zwaveldioxide, waaronder zwaveldioxide (SO2), zwaveltrioxide (SO3), zwavelzuur (H2SO4) en gereduceerde zwavelverbindingen, zoals waterstofsulfide (H2S), mercaptanen en dimethylsulfiden.”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-b941a2d4822eb027685c83ba (cited by lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
ART 2. (vanaf 2026-12-11)
In artikel 2.5.1.1, §1, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, gewijzigd bij de besluiten van de Vlaamse Regering van 18 januari 2002 en 14 januari 2011, wordt de zinsnede “bijlage 2.5.1, 2.5.3 en 2.5.8” vervangen door de zinsnede “bijlage 2.5.1 en 2.5.3”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-91ed91276f3e9445e55e6270 (context by lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
ART 3. (vanaf 2026-12-11)
In artikel 2.5.2.1.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door wat volgt:
“Deze afdeling voorziet in de gedeeltelijke omzetting van Richtlijn 2024/2881 van het Europees Parlement en de Raad van 23 oktober 2024 betreffende de luchtkwaliteit en schonere lucht voor Europa.
Deze afdeling bevat bepalingen inzake luchtkwaliteit die bijdragen tot het terugbrengen van de luchtverontreiniging tot nul, zodat de luchtkwaliteit in Vlaanderen geleidelijk wordt verbeterd tot zij niveaus bereikt die niet langer als schadelijk voor de gezondheid van de mens, de natuurlijke ecosystemen en de biodiversiteit worden beschouwd, zoals bepaald door de beste beschikbare en meest recente wetenschappelijke inzichten, en om zo te helpen uiterlijk in 2050 een gifvrij milieu te verwezenlijken.”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-70db2c298bb113deb83f12f6 (context by lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
ART 26. (vanaf 2026-12-11)
Er wordt een artikel 2.5.2.5.2 in hetzelfde besluit ingevoegd dat luidt als volgt:
“Art. 2.5.2.5.2. Er wordt voor gezorgd dat de Europese Commissie informatie over de luchtkwaliteit ter beschikking wordt gesteld binnen de vereiste termijn conform de uitvoeringshandelingen, vermeld in artikel 23, §5, van richtlijn (EU) 2024/2881 van het Europees Parlement en de Raad van 23 oktober 2024 betreffende de luchtkwaliteit en schonere lucht voor Europa, en ongeacht de naleving van de gegevenskwaliteitsdoelstellingen voor gegevensdekking, vermeld in punt B van bijlage 2.5.3.5, die bij dit besluit is gevoegd.
Met het oog op de toetsing aan de grenswaarden, de streefwaarden, de verplichtingen om de gemiddelde blootstelling te verminderen en de kritieke niveaus, wordt de informatie, vermeld in het eerste lid, uiterlijk negen maanden na het einde van elk kalenderjaar ter beschikking van de Europese Commissie gesteld. De informatie bevat de volgende elementen:
1° de wijzigingen die dat jaar zijn aangebracht in de lijst en de afbakening van zones of territoriale eenheden voor gemiddelde blootstelling die met toepassing van artikel 2.5.2.1.4. zijn vastgesteld;
2° de lijst van zones en territoriale eenheden voor gemiddelde blootstelling en de beoordeelde niveaus van verontreinigende stoffen;
3° voor zones waarin de niveaus van een of meer verontreinigende stoffen hoger zijn dan de grenswaarden, streefwaarden of kritieke niveaus en voor territoriale eenheden voor gemiddelde blootstelling waar de niveaus van een of meer verontreinigende stoffen hoger zijn dan het niveau dat wordt bepaald door de verplichtingen om de gemiddelde blootstelling te verminderen:
a) de data waarop en de perioden waarin die niveaus zijn geconstateerd;
b) als dat van toepassing is, een beoordeling over de bijdragen aan de beoordeelde niveaus van natuurlijke bronnen en opgewervelde deeltjes nadat in de winter zand en zout op de wegen gestrooid zijn, zoals bezorgd aan de Europese Commissie met toepassing van artikel 2.5.2.3.5 en 2.5.2.3.6.
Er wordt aan de Europese Commissie conform het eerste lid informatie meegedeeld over de geregistreerde niveaus en de duur van de perioden waarin de alarmdrempel of de informatiedrempel is overschreden.
De informatie, vermeld in punt D van bijlage 2.5.3.4, die bij dit besluit is gevoegd, wordt aan de Europese Commissie binnen negentig dagen nadat de Europese Commissie daarom verzocht heeft verstrekt.”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-567b2133b12a2204ce04e989 (cited by lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
ART 27. (vanaf 2026-12-11)
In hetzelfde besluit, het laatst gewijzigd bij het ministerieel besluit van 29 april 2025, wordt afdeling 2.5.7, die bestaat uit artikel 2.5.7.1 tot en met 2.5.7.4, opgeheven.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-b6421ecf9b4749c9fd9549ba (context by lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
ART 28. (vanaf 2026-12-11)
Bijlage 2.5.3.1 van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 december 2016, wordt vervangen door de bijlage die als bijlage 1 bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-a1aaf7f3be5e882467b40352 (context by lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
ART 37. (vanaf 2026-12-11)
Bijlage 2.5.3.10 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door de bijlage die als bijlage 10 bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-373cbabf766284d31a30f363 (cited by lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
ART 38. (vanaf 2026-12-11)
In hetzelfde besluit worden de volgende bijlagen opgeheven:
1° bijlage 2.5.3.11, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 23
december 2011;
2° bijlage 2.5.3.12, bijlage 5.3.13 en bijlage 2.5.3.14, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011;
3° bijlage 2.5.3.15, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 oktober 2017 en 3 mei 2019;
4° bijlage 2.5.3.16, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011;
5° bijlage 2.5.8, ingevoegd bij het besluit van de Vlaamse Regering van 22 december 2006 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 december 2016, 10 februari 2017 en 28 april 2023.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-8be5beafe9774b5a31875a07 (context by lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
ART 39. (vanaf 2026-12-11)
In artikel 2, punt 5° van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater, vervangen bij het besluit van de Vlaamse Regering van 1 maart 2013 en gewijzigd bij het besluit van de Vlaamse Regering van 18 maart 2016, wordt de zinsnede “het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die het toezicht uitoefent op de toepassing van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door de zinsnede “artikel 2, 10° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-c90ed5593e03d4c2b486bac3 (context by lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
Artikel 10
10. Artikel 10, lid 1, tweede alinea, van richtlijn (EU) 2024/2881 schrijft voor dat lidstaten waarvan het grondgebied groter is dan 10.000 km² maar niet groter dan 100.000 km², ten minste één monitoringsupersite op een ruraleachtergrondlocatie instellen. Deze verplichting wordt niet hernomen in het ontworpen besluit.
In omzetting van artikel 10, lid 4, van richtlijn (EU) 2024/2881, bepaalt het ontworpen artikel 2.5.2.2.4, § 1, tweede lid, van titel II van het VLAREM:
“De Vlaamse Milieumaatschappij mag met de andere gewesten en/of met een of meer aangrenzende lidstaten van de Europese Unie samenwerken om een of meer bijkomende, gezamenlijke monitoringsupersites op stedelijkeachtergrondlocaties of rurale achtergrondlocaties in te stellen.”
Teneinde in een correcte omzetting van richtlijn (EU) 2024/2881 te voorzien, dient er daarbij over te worden gewaakt dat op het grondgebied van het Koninkrijk België minstens één monitoringsupersite op een ruraleachtergrondlocatie wordt ingesteld, al dan niet in samenwerking met andere bevoegde overheden.
Artikelen 43 tot 46
11. De artikelen 43 tot 46 dienen te worden vernummerd tot de artikelen 40 tot 43.
Bijlage 6
12. Verscheidene bepalingen van richtlijn (EU) 2024/2881 bevatten machtigingen aan de Europese Commissie. Dergelijke bepalingen behoeven, omwille van hun aard zelf, geen omzetting in de interne rechtsorde. Bovendien kan het omzetten van dergelijke bepalingen ten onrechte de indruk wekken dat de bevoegdheden van de Commissie worden ingeperkt door de ontworpen bepalingen, wat de rechtszekerheid niet ten goede komt.
In dit verband dient te worden gewezen op de hiernavolgende passage onder punt B van de ontworpen bijlage 2.5.3.6 bij titel II van het VLAREM (bijlage 6 bij het ontwerp):
“De Europese Commissie kan vereisen dat er een verslag wordt opgesteld en wordt ingediend dat de gelijkwaardigheid van de methode, overeenkomstig het eerste lid van dit punt aantoont.
Bij de beoordeling van de aanvaardbaarheid van het in het tweede lid van dit punt bedoelde verslag, verwijst de Europese Commissie naar haar richtsnoeren inzake het aantonen van gelijkwaardigheid. Als de Vlaamse Milieumaatschappij tussentijdse factoren heeft gebruikt om bij benadering tot gelijkwaardigheid te komen, wordt het feit dat er bij benadering sprake is van gelijkwaardigheid bevestigd of gewijzigd aan de hand van die richtsnoeren.”
Het verdient aanbeveling deze passage om te werken, zodat ze wordt benaderd vanuit het perspectief van de Vlaamse Milieumaatschappij.
TOEKOMSTIGE ARTIKELVERSIES
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-045547985e3d7e305a6b281d (cited by lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
ART 42. (vanaf 2026-12-11)
Dit besluit treedt in werking op 11 december 2026.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-7639db3215d3d9d6563feb16 (context by lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
ART 43. (vanaf 2026-12-11)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### privacy-act-2018 p-264ffe75aaa351d621def37b (context by lk-348062cd-d180-41f7-9217-5d5bbbb6ff63)

```text
Art. 220. � 1. De betrokkene heeft het recht om een orgaan, een organisatie, of een vereniging zonder winstoogmerk de opdracht te geven een klacht namens hem in te dienen en namens hem de administratieve of gerechtelijke beroepen uit te oefenen, hetzij aan de bevoegde toezichthoudende autoriteit, hetzij aan de rechterlijke macht als bepaald in de bijzondere wetten, het Gerechtelijk Wetboek en het Wetboek van strafvordering.
� 2. Bij de geschillen voorzien in paragraaf 1, moet een orgaan, een organisatie of een vereniging zonder winstoogmerk :
1� op geldige wijze zijn opgericht in overeenstemming met de Belgische wetgeving;
2� rechtspersoonlijkheid bezitten;
3� statutaire doelstellingen van openbaar belang hebben;
4� actief zijn op het gebied van de bescherming van de rechten en vrijheden van de betrokkenen in het kader van de bescherming van de persoonsgegevens en dit sedert ten minste drie jaar.
� 3. Het orgaan, de organisatie of vereniging zonder winstoogmerk bewijst door de voorlegging van haar activiteitenverslagen of van enig ander stuk, dat zijn activiteit minstens drie jaar effectief is geweest, dat het overeenstemt met haar maatschappelijk doel en dat deze activiteit betrekking heeft op de bescherming van persoonsgegevens.
TITEL 6. - Sancties
HOOFDSTUK I. - Administratieve sancties
```

### privacy-act-2018 p-5c476ae8a8995b15d860c98e (cited by lk-348062cd-d180-41f7-9217-5d5bbbb6ff63)

```text
Art. 221. � 1. De corrigerende bevoegdheden van de toezichthoudende autoriteit krachtens artikel 58.2 van de Verordening zijn tevens van toepassing op de artikelen 7 tot 10, 20 tot 24, 28 tot 70 van titel 2 en op titel 4 van deze wet.
Onverminderd bijzondere bepalingen, is het eerste lid niet van toepassing op de verwerkingen van door artikel 26, 7�, b), bedoelde bevoegde overheden in de uitoefening van hun rechterlijke taken.
� 2. Het artikel 83 van de Verordening is niet van toepassing op de overheid en hun aangestelden of gemachtigden, tenzij het gaat om een publiekrechtelijke rechtspersoon die goederen of diensten aanbiedt op een markt.
HOOFDSTUK II. - Strafsancties
```

### privacy-act-2018 p-d69a791731925672e87d4297 (context by lk-348062cd-d180-41f7-9217-5d5bbbb6ff63)

```text
Art. 222.De verwerkingsverantwoordelijke of de verwerker, zijn aangestelde of gemachtigde, de bevoegde overheid, zoals bedoeld in titels 1 en 2, wordt gestraft met een [1 straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 120.000 euro bedraagt]1 wanneer :
1� de persoonsgegevens verwerkt worden zonder wettelijke basis in overeenstemming met artikel 6 van de Verordening en de artikelen 29, � 1, en 33, � 1, van deze wet, inbegrepen de voorwaarden voor de toestemming en verdere verwerking;
2� de persoonsgegevens verwerkt worden in overtreding van de voorwaarden opgelegd door artikel 5 van de Verordening en artikel 28 van deze wet, met ernstige nalatigheid of kwaadwillig;
3� de verwerking waartegen ingevolge artikel 21.1 van de Verordening bezwaar is gemaakt, wordt gehandhaafd zonder dwingende wettige redenen;
4� de doorgifte van persoonsgegevens aan een ontvanger in een derde land of een internationale organisatie, gebeurt in overtreding van de waarborgen, voorwaarden of uitzonderingen voorzien in de artikelen 44 tot 49 van de Verordening of de artikelen 66 tot 70 van deze wet met ernstige nalatigheid of kwaadwillig;
5� de door de toezichthoudende autoriteit vastgestelde corrigerende maatregel voor de tijdelijke of definitieve beperking van stromen in overeenstemming met artikel 58.2.f) van de Verordening niet wordt gerespecteerd;
6� de door de toezichthoudende autoriteit vastgestelde corrigerende maatregel in de zin van artikel 58.2.d) van de Verordening niet wordt gerespecteerd;
7� de wettelijke verificatie- en controle-opdrachten van de bevoegde toezichthoudende overheid, haar leden of deskundigen werden belemmerd;
8� weerspannigheid, in de zin van artikel 269 van het Strafwetboek, werd gepleegd ten aanzien van de leden van de toezichthoudende autoriteit;
9� de certificering bedoeld in artikel 42 van de Verordening wordt opge�ist of certificeringszegels voor gegevensbescherming worden openbaar gebruikt, ook al zijn die certificeringen, zegels of merktekens niet afgeleverd door een geaccrediteerde entiteit of worden ze gebruikt nadat de geldigheid van de certificering, de zegel of het merkteken is verlopen;
10� de certificering bedoeld in artikel 42 van de Verordening is verkregen op basis van valse documenten of onjuiste documenten;
11� taken worden uitgevoerd als een certificeringsorgaan, ook al is deze niet geaccrediteerd door de bevoegde nationale accreditatie-instantie;
12� het certificeringsorgaan niet voldoet aan de beginselen en taken waaraan het onderworpen is, zoals bepaald in de artikelen 42 en 43 van de Verordening;
13� de taken van het in artikel 41 van de Verordening bedoelde orgaan worden uitgevoerd zonder accreditatie van de bevoegde toezichthoudende autoriteit;
14� het geaccrediteerde orgaan bedoeld in artikel 41 van de Verordening niet de passende maatregelen heeft genomen in geval van een inbreuk op de gedragscode zoals bedoeld in artikel 41.4 van de Verordening.
----------
(1)<W 2026-03-30/01, art. 194, 009; Inwerkingtreding : 01-09-2026>
```

### privacy-act-2018 p-8b8065743395230c54491edd (context by lk-348062cd-d180-41f7-9217-5d5bbbb6ff63)

```text
Art. 4. � 1. Deze wet is van toepassing op de verwerking van persoonsgegevens in het kader van de activiteiten van een vestiging van een verwerkingsverantwoordelijke of een verwerker op het Belgische grondgebied, ongeacht of de verwerking al dan niet op het Belgische grondgebied plaatsvindt.
� 2. Deze wet is van toepassing op de verwerking van persoonsgegevens van betrokkenen die zich op het Belgische grondgebied bevinden, door een niet in de Europese Unie gevestigde verwerkingsverantwoordelijke of verwerker, wanneer de verwerking verband houdt met :
1� het aanbieden van goederen of diensten aan deze betrokkenen op het Belgische grondgebied, ongeacht of een betaling door de betrokkenen is vereist; of
2� het monitoren van het gedrag van deze personen, voor zover dit gedrag op het Belgische grondgebied plaatsvindt.
� 3. In afwijking van paragraaf 1, wanneer de verwerkingsverantwoordelijke gevestigd is in een lidstaat van de Europese Unie en beroep doet op een verwerker met vestiging op het Belgische grondgebied is het recht van de lidstaat in kwestie van toepassing op de verwerker voor zover de verwerking plaatsvindt op het grondgebied van deze lidstaat.
� 4. Deze wet is van toepassing op de verwerking van persoonsgegevens door een verwerkingsverantwoordelijke die niet op het Belgische grondgebied is gevestigd, maar op een plaats waar krachtens het internationaal publiekrecht het Belgische recht van toepassing is.
```

### privacy-act-2018 p-b5d98621ecd749c2b646b1b0 (cited by lk-348062cd-d180-41f7-9217-5d5bbbb6ff63)

```text
Art. 5. De definities van de Verordening zijn van toepassing.
Voor de toepassing van deze wet wordt verstaan onder "overheid" :
1� de Federale Staat, de deelstaten en lokale overheden;
2� de rechtspersonen van publiek recht die van de Federale Staat, de deelstaten of lokale overheden afhangen;
3� de personen, ongeacht hun vorm en aard, die :
- opgericht zijn met het specifieke doel te voorzien in behoeften van algemeen belang die niet van industri�le of commerci�le aard zijn; en
- rechtspersoonlijkheid hebben; en
- waarvan hetzij de activiteiten in hoofdzaak door de overheden of instellingen vermeld in de bepalingen onder 1� of 2�, worden gefinancierd, hetzij het beheer onderworpen is aan toezicht door deze overheden of instellingen, hetzij de leden van het bestuursorgaan, leidinggevend orgaan of toezichthoudend orgaan voor meer dan de helft door deze overheden of instellingen zijn aangewezen;
4� de verenigingen bestaande uit ��n of meer overheden als bedoeld in de bepalingen onder 1�, 2� of 3�.
TITEL 1. - De bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens
HOOFDSTUK I. - Algemene bepaling
```

### privacy-act-2018 p-08d774e8e8b3e5707d4eff58 (context by lk-348062cd-d180-41f7-9217-5d5bbbb6ff63)

```text
Art. 6. Onverminderd bijzondere bepalingen, geeft deze titel uitvoering aan de Verordening.
HOOFDSTUK II. - Beginselen van verwerking
```

### gdpr-2016-679 p-e3bb239faac144216c22c0ff (context by lk-348062cd-d180-41f7-9217-5d5bbbb6ff63)

```text
i)
de naleving van de in artikel 58, lid 2, genoemde maatregelen, voor zover die eerder ten aanzien van de verwerkingsverantwoordelijke of de verwerker in kwestie met betrekking tot dezelfde aangelegenheid zijn genomen;
j)
het aansluiten bij goedgekeurde gedragscodes overeenkomstig artikel 40 of van goedgekeurde certificeringsmechanismen overeenkomstig artikel 42; en
k)
elke andere op de omstandigheden van de zaak toepasselijke verzwarende of verzachtende factor, zoals gemaakte financiële winsten, of vermeden verliezen, die al dan niet rechtstreeks uit de inbreuk voortvloeien.
3. Indien een verwerkingsverantwoordelijke of een verwerker opzettelijk of uit nalatigheid met betrekking tot dezelfde of daarmee verband houdende verwerkingsactiviteiten een inbreuk pleegt op meerdere bepalingen van deze verordening, is de totale geldboete niet hoger dan die voor de zwaarste inbreuk.
4. Inbreuken op onderstaande bepalingen zijn overeenkomstig lid 2 onderworpen aan administratieve geldboeten tot 10 000 000 EUR of, voor een onderneming, tot 2 % van de totale wereldwijde jaaromzet in het voorgaande boekjaar, indien dit cijfer hoger is:
a)
de verplichtingen van de verwerkingsverantwoordelijke en de verwerker overeenkomstig de artikelen 8, 11, 25 tot en met 39, en 42 en 43;
b)
de verplichtingen van het certificeringsorgaan overeenkomstig de artikelen 42 en 43;
c)
de verplichtingen van het toezichthoudend orgaan overeenkomstig artikel 41, lid 4.
5. Inbreuken op onderstaande bepalingen zijn overeenkomstig lid 2 onderworpen aan administratieve geldboeten tot 20 000 000 EUR of, voor een onderneming, tot 4 % van de totale wereldwijde jaaromzet in het voorgaande boekjaar, indien dit cijfer hoger is:
a)
de basisbeginselen inzake verwerking, met inbegrip van de voorwaarden voor toestemming, overeenkomstig de artikelen 5, 6, 7 en 9;
b)
de rechten van de betrokkenen overeenkomstig de artikelen 12 tot en met 22;
c)
```

### gdpr-2016-679 p-3d3fa949d040e296a095c05e (cited by lk-348062cd-d180-41f7-9217-5d5bbbb6ff63)

```text
de doorgiften van persoonsgegevens aan een ontvanger in een derde land of een internationale organisatie overeenkomstig de artikelen 44 tot en met 49;
d)
alle verplichtingen uit hoofde van krachtens hoofdstuk IX door de lidstaten vastgesteldrecht;
e)
niet-naleving van een bevel of een tijdelijke of definitieve verwerkingsbeperking of een opschorting van gegevensstromen door de toezichthoudende autoriteit overeenkomstig artikel 58, lid 2, of niet-verlening van toegang in strijd met artikel 58, lid 1.
6. Niet-naleving van een bevel van de toezichthoudende autoriteit als bedoeld in artikel 58, lid 2, is overeenkomstig lid 2 van dit artikel onderworpen aan administratieve geldboeten tot 20 000 000 EUR of, voor een onderneming, tot 4 % van de totale wereldwijde jaaromzet in het voorgaande boekjaar, indien dit cijfer hoger is.
7. Onverminderd de bevoegdheden tot het nemen van corrigerende maatregelen van de toezichthoudende autoriteiten overeenkomstig artikel 58, lid 2, kan elke lidstaat regels vaststellen betreffende de vraag of en in hoeverre administratieve geldboeten kunnen worden opgelegd aan in die lidstaat gevestigde overheidsinstanties en overheidsorganen.
8. De uitoefening door de toezichthoudende autoriteit van haar bevoegdheden uit hoofde van dit artikel is onderworpen aan passende procedurele waarborgen overeenkomstig het Unierecht en het lidstatelijke recht, waaronder een doeltreffende voorziening in rechte en eerlijke rechtsbedeling.
9. Wanneer het rechtsstelsel van de lidstaat niet voorziet in administratieve geldboeten, kan dit artikel aldus worden toegepast dat geldboeten worden geïnitieerd door de bevoegde toezichthoudende autoriteit en opgelegd door bevoegde nationale gerechten, waarbij wordt gewaarborgd dat deze rechtsmiddelen doeltreffend zijn en eenzelfde effect hebben als de door toezichthoudende autoriteiten opgelegde administratieve geldboeten. De boeten zijn in elk geval doeltreffend, evenredig en afschrikkend. Die lidstaten delen de Commissie uiterlijk op 25 mei 2018 de wetgevingsbepalingen mee die zij op grond van dit lid vaststellen, alsmede onverwijld alle latere wijzigingen daarvan en alle daarop van invloed zijnde wijzigingswetgeving.
```

### gdpr-2016-679 p-6a8d2ca0498f7dd225075d26 (context by lk-348062cd-d180-41f7-9217-5d5bbbb6ff63)

```text
Artikel 84
Sancties
1. De lidstaten stellen de regels inzake andere sancties vast die van toepassing zijn op inbreuken op deze verordening, in het bijzonder op inbreuken die niet aan administratieve geldboeten onderworpen zijn overeenkomstig artikel 83, en treffen alle nodige maatregelen om ervoor te zorgen dat zij worden toegepast. Die sancties zijn doeltreffend, evenredig en afschrikkend.
2. Elke lidstaat deelt de Commissie uiterlijk op 25 mei 2018 de overeenkomstig lid 1 vastgestelde wetgevingsbepalingen mee, alsook onverwijld alle latere wijzigingen daarvan.
HOOFDSTUK IX
Bepalingen in verband met specifieke situaties op het gebied van gegevensverwerking
```

### economic-law-code-2013 p-d28563fbd22cdab8c909bdcd (context by lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd)

```text
Onderafdeling 8. - [1 Sluiten van de kredietovereenkomst.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
```

### economic-law-code-2013 p-4cd6bfec28816eb40214cf42 (cited by lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd)

```text
Art. VII.134.[1 � 1. De kredietovereenkomst wordt gesloten door de handmatige handtekening of de elektronische ondertekening, van alle contracterende partijen en wordt opgesteld op een [3 duurzame gegevensdrager]3 die het geheel van alle contractuele voorwaarden en vermeldingen bedoeld in dit artikel bevat. Elke overeenkomstsluitende partij die een onderscheiden belang heeft, krijgt een exemplaar van de kredietovereenkomst. De kredietbemiddelaar ontvangt een afschrift van het kredietaanbod of, desgevallend, van de kredietovereenkomst.
De elektronische ondertekening bedoeld in het eerste lid gebeurt :
[2 - door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel, bedoeld in respectievelijk artikel 3.12. en 3.27. van verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG;
- of door een andere elektronische handtekening, die de identiteit van de partijen, hun instemming met de inhoud van de kredietovereenkomst en het behoud van de integriteit van deze overeenkomst verzekert. De Koning kan hiertoe criteria bepalen. In geval van betwisting is het aan de kredietgever om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert.]2
Het aflossingsplan bedoeld in � 3, 4�, van dit artikel, maakt integraal deel uit van de kredietovereenkomst.
Bij een kredietopening met een roerende bestemming en onderworpen aan het herroepingsrecht, laat de consument zijn handtekening voorafgaan door de vermelding van het kredietbedrag : "Gelezen en goedgekeurd voor... euro op krediet.". Bij alle overige kredietovereenkomsten met een roerende bestemming en onderworpen aan het herroepingsrecht laat de consument zijn handtekening voorafgaan door de vermelding van het totale door de consument terug te betalen bedrag : "Gelezen en goedgekeurd voor... euro terug te betalen.". In beide gevallen vermeldt de consument de datum en het juiste adres van de ondertekening van het contract.
� 2. De kredietovereenkomst of, desgevallend, het kredietaanbod, vermeldt op beknopte en duidelijke wijze :
1� het soort krediet;
2� de naam, voornaam, geboorteplaats en -datum alsook de woonplaats van de consument en, desgevallend, de personen die een zekerheid stellen;
3� de identiteit van de kredietgever met inbegrip van zijn ondernemingsnummer, zijn geografisch adres dat relevant is voor de betrekkingen met de consument evenals de benaming en het adres van het bevoegde toezichthoudend bestuur bij de FOD Economie;
4� desgevallend, de identiteit van de kredietbemiddelaar met inbegrip van zijn ondernemingsnummer, zijn geografisch adres dat relevant is voor de betrekkingen met de consument evenals de benaming en het adres van het bevoegde toezichthoudend bestuur bij de FOD Economie;
5� de duur van de kredietovereenkomst;
6� het kredietbedrag en de voorwaarden voor kredietopneming;
7� de periodieke rentevoet, de debetrentevoet, de voorwaarden die de toepassing van deze rentevoeten regelen en, bij veranderlijke rentevoeten de oorspronkelijke waarde van de referte-index of debetrentevoet, en de termijnen, voorwaarden en procedures voor wijziging ervan. Indien naargelang van de verschillende omstandigheden verschillende debetrentevoeten worden toegepast, wordt deze informatie met betrekking tot alle toepasselijke rentevoeten verstrekt;
8� het jaarlijkse kostenpercentage en het totale door de consument te betalen bedrag, berekend bij het sluiten van de kredietovereenkomst. Alle bij de berekening van dit percentage gebruikte veronderstellingen worden vermeld. De vermelding in het door het consument aanvaarde kredietaanbod van het jaarlijkse kostenpercentage met alle veronderstellingen volstaat en dient niet hernieuwd te worden in de authentieke akte die de totstandkoming van de kredietovereenkomst bevestigt;
9� de te volgen procedure om een einde te stellen aan de kredietovereenkomst;
10� de clausule : "Deze overeenkomst maakt het voorwerp uit van registratie in de Centrale voor Kredieten aan Particulieren overeenkomstig artikel VII.148 van boek VII van het Wetboek van economisch recht";
11� de doeleinden van de verwerking in de Centrale;
12� de naam van de Centrale;
13� het bestaan van een recht op toegang, op verbetering en op uitwissing van de gegevens alsook de bewaartermijnen van deze laatste;
```

### economic-law-code-2013 p-eecbf18074f3cb448e70b4e7 (context by lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd)

```text
14� desgevallend, de dossierkosten.
� 3. Naast de informatie bedoeld in � 2, vermeldt de kredietovereenkomst of, desgevallend het kredietaanbod, op beknopte en duidelijke wijze :
1� indien over het krediet door middel van een betaalinstrument kan worden beschikt, de regelen toepasselijk krachtens de wetgeving op de betalingsdiensten in geval van verlies, diefstal of onrechtmatig gebruik van de kaart of titel, evenals, desgevallend, het maximum bedrag ten belope waarvan de consument het risico draagt voortvloeiend uit onrechtmatig gebruik ervan door een derde;
2� in geval van een krediet in de vorm van uitstel van betaling voor een goed of een dienst of van gelieerde kredietovereenkomsten, het goed of de dienst en de contante prijs daarvan;
3� de termijnbedragen, de betalingstermijnen en het aantal van de door de consument te verrichten betalingen, met inbegrip van een eventueel voorschot en, in voorkomend geval, de volgorde waarin de betalingen aan de verschillende openstaande saldi tegen verschillende debetrentevoeten worden toegerekend met het oog op aflossing;
4� in geval van aflossing van kapitaal, de termijnbedragen bestaande uit de aflossingsstorting en de intresten evenals de tijdstippen waarop en de voorwaarden waaronder deze bedragen moeten worden betaald. Het bijgevoegde aflossingsplan geeft de samenstelling van ieder termijnbedrag aan, alsook het verschuldigd blijvend saldo na iedere betaling.
Wanneer een vermindering van de periodieke rentevoet wordt toegestaan, geeft het aflossingsplan de te betalen termijnbedragen evenals de verschuldigde saldi aan, rekening houdend met die vermindering. Wijzigt de vermindering, dan wordt een nieuw aflossingsplan medegedeeld, dat met de wijzigingen rekening houdt;
5� bij wedersamenstelling van het kapitaal, de tijdstippen waarop en de voorwaarden waaronder de intresten dienen betaald en de wedersamenstellende betalingen dienen uitgevoerd te worden en de verbintenis dat het kapitaal van het toegevoegd contract zal aangewend worden voor de terugbetaling van het opgenomen kredietbedrag.
Indien voor eenzelfde kapitaal meerdere wijzen van aflossing of wedersamenstelling worden gebruikt, duidt de kredietovereenkomst aan op welk gedeelte van het kapitaal elke wijze betrekking heeft.
Wanneer noch aflossing noch wedersamenstelling van het kapitaal is bedongen, vermeldt de kredietovereenkomst de tijdstippen en de voorwaarden van betaling van de intresten en terugkerende en niet terugkerende kosten;
6� de eventuele kosten voor het aanhouden van een of meer rekeningen voor de boeking van zowel betalingen als kredietopnemingen, tenzij het openen van een rekening facultatief is, tezamen met de kosten voor het gebruik van een betaalmiddel voor zowel betalingen als kredietopnemingen, andere uit de kredietovereenkomst voortvloeiende kosten, alsmede de voorwaarden waaronder die kosten kunnen worden gewijzigd overeenkomstig artikel VII.145;
7� de op het tijdstip van het sluiten van de kredietovereenkomst geldende nalatigheidsintrestvoet ingeval van betalingsachterstand, de wijzigingsmodaliteiten van deze rentevoet en, in voorkomend geval, de kosten van niet-nakoming;
8� een waarschuwing betreffende de gevolgen van wanbetaling;
9� desgevallend, dat notariskosten in rekening worden gebracht;
10� desgevallend, de gevraagde zekerheden en verzekeringen;
11� het al dan niet bestaan van een herroepingsrecht en de termijn voor de uitoefening daarvan, alsmede andere uitoefeningsvoorwaarden, zoals informatie over de verplichting voor de consument om overeenkomstig artikel VII.138, het opgenomen kapitaal en de rente terug te betalen en het bedrag van de rente per dag;
12� informatie over de uit artikel VII.147/6 voortvloeiende rechten en de voorwaarden voor de uitoefening daarvan;
13� het recht op vervroegde terugbetaling, de te volgen procedure alsmede, in voorkomend geval, informatie over het recht van de kredietgever op een vergoeding en de wijze waarop deze vergoeding wordt bepaald met inbegrip van de modaliteiten bedoeld in artikel VII.147/11, � 3, in geval van wedersamenstelling van het kapitaal;
14� de klachten- en de buitengerechtelijke beroepsprocedures die voor de consument overeenkomstig boek XVI openstaan met inbegrip van het geografisch adres van de instelling waartoe de consument zijn klachten kan richten, waaronder de benaming en het adres van de Algemene Directie Economische Inspectie bij de FOD Economie;
15� in voorkomend geval, de overige bedingen en contractvoorwaarden.
```

### dpa-dpia-list-2019 p-e44a31f99e795318033d2914 (context by lk-51fb1c50-2f4e-43bd-a840-994e2016a668)

```text
Artikel 4(14) van de AVG definieert “biometrische gegevens” als persoonsgegevens die het resultaat zijn van een specifieke
technische verwerking met betrekking tot de fysieke, fysiologische of gedragsgerelateerde kenmerken van een natuurlijke
persoon op grond waarvan eenduidige identificatie van die natuurlijke persoon mogelijk is of wordt bevestigd, zoals
gezichtsafbeeldingen of vingerafdrukgegevens.
2
Het gaat om elke actieve medische voorziening die is ontworpen om geheel of gedeeltelijk te worden ingeplant in het menselijk
lichaam of in een natuurlijke opening en bedoeld is om er te blijven na de interventie.
3
De bijzondere categorieën gegevens omvatten, overeenkomstig artikel 9 van de AVG, in het bijzonder persoonsgegevens over
ras of etnische afkomst, politieke opvattingen, religieuze of levensbeschouwelijke overtuigingen, lidmaatschap van een vakbond,
alsook de verwerking van genetische gegevens, biometrische gegevens met het oog op de unieke identificatie van een
natuurlijke persoon, gegevens over de gezondheid of gegevens met betrekking tot iemands seksueel gedrag of seksuele
gerichtheid.
Beslissing AS 01/2019 - 4/5
huishoudelijke apparaten, connected toys, smart cities, slimme energiemeters, enz.) en deze
verwerking dient om de economische situatie, de gezondheid, de persoonlijke voorkeuren of
interesses, betrouwbaarheid of gedrag, locatie of verplaatsingen van natuurlijke personen te
analyseren of te voorspellen;
7) wanneer er sprake is van een grootschalige en/of systematische verwerking van telefonie-,
internet- of andere communicatiegegevens, metagegevens of locatiegegevens van of
```

### dpa-dpia-list-2019 p-85e7f21af37880d130053f61 (cited by lk-51fb1c50-2f4e-43bd-a840-994e2016a668)

```text
herleidbaar tot natuurlijke personen (bijvoorbeeld wifi-tracking of verwerking van
locatiegegevens van reizigers in het openbaar vervoer) wanneer de verwerking niet strikt
noodzakelijk is voor een door de betrokkene gevraagde dienst;
8) wanneer er sprake is van grootschalige verwerkingen van persoonsgegevens waarbij op
systematische wijze via geautomatiseerde verwerking gedrag 4 van natuurlijke personen
geobserveerd, verzameld, vastgelegd of beïnvloed wordt, inclusief voor
advertentiedoeleinden.
7. Deze lijst gaat als bijlage bij de Aanbeveling 01/2018 en vervangt de ontwerplijst die voorheen
was bijgevoegd.
8. De verwerkingsverantwoordelijke die een van de voormelde verwerkingen overweegt is vanaf de
inwerkingtreding van deze beslissing verplicht een GEB uit te voeren alvorens de verwerking aan
te vatten.
9. Het Algemeen secretariaat vestigt de aandacht van de verwerkingsverantwoordelijken op het feit
dat het ontbreken van een type verwerkingsactiviteit in de bovenstaande lijst, niet uitsluit dat een
GEB dient te worden uitgevoerd. Het gaat erom rekening te houden met de artikelen 35.1 en 35.3.
10. Het Algemeen secretariaat vestigt er nog de aandacht op dat deze lijsten evolutief zijn en
aangepast kunnen worden wanneer blijkt dat zij hun beoogde doel niet bereiken. Artikel 10 van
het RIO bepaalt immers « Zesmaandelijks wordt de lijst desgevallend geactualiseerd, o.m. in
functie van de evolutie van nieuwe technologieën ».
4
```

### dpa-dpia-list-2019 p-9dec58f51e4ce26b19c9112d (context by lk-51fb1c50-2f4e-43bd-a840-994e2016a668)

```text
Bijv. kijk-, luister-, surf-, klik-, fysiek-, of aankoopgedrag.
Beslissing AS 01/2019 - 5/5
11. De huidige beslissing zal gepubliceerd worden op de website van de GBA en zal in
werking treden op 1 april 2019.
(get.) An Machtens (get.) Willem Debeuckelaere
Wnd. administrateur Voorzitter
Directeur van het algemeen secretariaat
```

### dpa-dpia-list-2019 p-2bbc310631ed9488a643713d (context by lk-51fb1c50-2f4e-43bd-a840-994e2016a668)

```text
dienen die opnieuw werd herwerkt, rekening houdend met de verkregen feedback en met artikel
35 en de richtsnoeren van de Groep 29. Zodoende kon zij op 28 februari 2018 haar aanbeveling .
01/2018 goedkeuren waarbij onder meer een ontwerplijst was gevoegd met .
verwerkingsactiviteiten die de verplichte uitvoering van een GEB impliceren. .
3. De Autoriteit heeft dit ontwerp vervolgens geratificeerd teneinde het voor advies voor te leggen
aan het Comité, conform de procedure van artikel 64 van de AVG.
4. Op 25 september 2018 heeft het Comité een advies uitgebracht dat wijzigingen impliceert aan de
ontwerplijst die door de Commissie werd goedgekeurd en vervolgens door de Autoriteit
geratificeerd.
Beslissing AS 01/2019 - 3/5
5. Het Algemeen secretariaat, overeenkomstig artikel 20, §1, 2° van de WOG belast met het opstellen
van de lijst betreffende de GEB, heeft aldus rekening gehouden met de door het Comité in zijn
advies geformuleerde opmerkingen en bedenkingen, alsook met de door de Groep 29 in zijn
richtsnoeren weerhouden criteria en legde een aangepaste ontwerplijst voor aan het Comité.
6. Na validering door dit laatste en raadpleging van het Directiecomité van de Autoriteit, keurt het
Algemeen secretariaat met onderhavige beslissing de volgende lijst goed:
1) wanneer de verwerking gebruik maakt van biometrische gegevens1 met het oog op de unieke
identificatie van betrokkenen die zich in een openbare ruimte bevinden of in privéruimten die
toegankelijk zijn voor het publiek;
2) wanneer persoonsgegevens ingezameld worden bij derden om vervolgens in aanmerking te
```

### dpa-dpia-list-2019 p-2bd2595cbfb4a8d325c24e23 (cited by lk-51fb1c50-2f4e-43bd-a840-994e2016a668)

```text
worden genomen bij de beslissing om een welbepaalde dienstverleningsovereenkomst met
een natuurlijke persoon te weigeren of stop te zetten;
3) wanneer gezondheidsgegevens van een betrokkene op geautomatiseerde wijze worden
ingezameld aan de hand van een actieve inplantbare medische voorziening 2 ;
4) wanneer er op grote schaal gegevens ingezameld worden bij derden teneinde de
economische situatie, gezondheid, persoonlijke voorkeuren of interesses, betrouwbaarheid
of gedrag, locatie of verplaatsingen van natuurlijke personen te analyseren of voorspellen;
5) wanneer er op systematische wijze bijzondere categorieën van persoonsgegevens in de zin
van artikel 9 van de AVG3 of gegevens van zeer persoonlijke aard (zoals gegevens over
armoede, werkloosheid, betrokkenheid van jeugdzorg of maatschappelijk werk, gegevens
omtrent huishoudelijke en privé-activiteiten, locatiegegevens) systematisch worden
uitgewisseld tussen meerdere verwerkingsverantwoordelijken;
6) wanneer er sprake is van een grootschalige verwerking van gegevens die gegeneerd worden
door middel van toestellen met sensoren die via het internet of via een ander medium
gegevens versturen (‘internet of things’- toepassingen, zoals slimme televisies, slimme
1
```

### construction-liability-insurance-act-2019 p-0739f9f17e6662ec5bc9d81c (context by lk-69ff8703-6f35-467e-831f-accd937bb11b, lk-84de28ce-e750-4067-979b-662591f31b3c, lk-8f886b24-61e7-48f6-8c7c-441b7dc1f548)

```text
Art. 12. � 1. De verzekeringsonderneming stelt uiterlijk op 31 maart van elk jaar aan de bevoegde Raad van de Orde van Architecten een elektronische lijst ter beschikking van de architecten die bij haar een verzekeringsovereenkomst gesloten hebben met vermelding van het ondernemingsnummer en de naam van de architect, zijn inschrijvingsnummer bij de Orde van Architecten, het nummer van de verzekeringspolis en de begin- en einddatum van de verzekeringsdekking.
De verzekeringsonderneming of de architect kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de bevoegde Raad van de Orde van Architecten per aangetekende zending te hebben verwittigd, uiterlijk vijftien dagen voor de inwerkingtreding van de opzegging waarvan hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de bevoegde Raad van de Orde van Architecten via een elektronische lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
� 2. De verzekeringsondernemingen die hun zetel hebben in een andere lidstaat van de Europese Economische Ruimte bezorgen aan de bevoegde Orde van Architecten een attest waaruit blijkt dat de dekking gelijkwaardig of in wezen vergelijkbaar is met een verzekering die conform deze wet en haar uitvoeringsbesluiten is. Een aanvullende garantie kan desgevallend worden ge�ist als de verzekeringsdekking niet in overeenstemming met deze wet blijkt te zijn.
De verzekeringsonderneming of de architect kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de bevoegde Raad van de Orde van Architecten per aangetekende brief te hebben verwittigd, uiterlijk vijftiendagen voor de inwerkingtreding van de opzegging waarvan hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de bevoegde Raad van de Orde van Architecten via een lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
� 3. De architectuurovereenkomst vermeldt verplicht het inschrijvingsnummer van de architect bij de Orde van Architecten, evenals de contactgegevens van de bevoegde Raad van de Orde van architecten die kan worden geraadpleegd met het oog op de naleving van de verzekeringsplicht.
� 4. Wanneer het beroep van architect uitgevoerd wordt door een rechtspersoon conform deze wet, zijn alle zaakvoerders, actieve vennoten, bestuurders en leden van het directiecomit� hoofdelijk aansprakelijk voor de betaling van de verzekeringspremies.
```

### construction-liability-insurance-act-2019 p-51cb3af4b6e610df2a75dd09 (cited by lk-69ff8703-6f35-467e-831f-accd937bb11b, lk-84de28ce-e750-4067-979b-662591f31b3c)

```text
Art. 13. � 1. De verzekeringsonderneming moet uiterlijk op 31 maart van elk jaar aan de Federale Raad van landmeters-experten een elektronische lijst bezorgen van de landmeters-experten die een verzekeringsovereenkomst hebben afgesloten. Dit document bevat het ondernemingsnummer en de naam van de landmeter-expert, zijn inschrijvingsnummer bij de Federale Raad van landmeters-experten, het nummer van de verzekeringspolis en de begin- en einddatum van de verzekeringsdekking.
De verzekeringsonderneming of de landmeter-expert kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de Federale Raad van landmeters-experten per aangetekende zending te hebben verwittigd uiterlijk vijftien dagen voor de inwerkingtreding van de opzegging, waarvan zij of hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de Federale Raad van landmeters-experten via een elektronische lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
� 2. De verzekeringsondernemingen die gevestigd zijn in een andere lidstaat van de Europese Economische Ruimte bezorgen de Federale Raad van landmeters-experten een attest dat het mogelijk maakt te bepalen of de dekking equivalent of in essentie vergelijkbaar is met een verzekering conform deze wet en haar uitvoeringsbesluiten. Er kan eventueel een bijkomende garantie ge�ist worden als de verzekeringsdekking niet conform blijkt met deze wet.
De verzekeringsonderneming of de landmeter-expert kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de Federale Raad van landmeters-experten per aangetekende zending te hebben verwittigd uiterlijk vijftien dagen voor de inwerkingtreding van de opzegging, waarvan zij of hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de Federale Raad van landmeters-experten via een elektronische lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
� 3. De overeenkomst voor het leveren van diensten als landmeter-expert vermeldt verplicht de contactgegevens van de Federale Raad van landmeters-experten die kan worden geraadpleegd in het kader van de naleving van de verzekeringsplicht.
� 4. Wanneer het beroep van landmeter-expert uitgevoerd wordt door een rechtspersoon conform deze wet, zijn alle zaakvoerders, actieve vennoten, bestuurders en leden van het directiecomit� hoofdelijk aansprakelijk voor de betaling van de verzekeringspremies.
```

### construction-liability-insurance-act-2019 p-5546674b7bfa8a1a76c7b8d5 (context by lk-69ff8703-6f35-467e-831f-accd937bb11b, lk-84de28ce-e750-4067-979b-662591f31b3c)

```text
Art. 14. � 1. Alle contractuele documenten opgesteld door een architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverleners in de bouwsector vermelden:
1� de naam en het ondernemingsnummer van de verzekeringsonderneming;
2� het nummer van de verzekeringsovereenkomst.
� 2. Op de werf overhandigt elke architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverlener in de bouwsector een exemplaar van het attest van verzekering op het eerste verzoek waarbij de verzekeringsonderneming bevestigd dat de verzekeringsdekking in overeenstemming is met deze wet en haar uitvoeringsbesluiten.
De Koning kan de vorm en de modaliteiten van dit attest bepalen.
HOOFDSTUK 6. - Opsporing, vaststelling en beteugeling van de inbreuken begaan door de landmeter-expert, veiligheids- en gezondheidsco�rdinator of de andere dienstverleners in de bouwsector
```

### construction-liability-insurance-act-2019 p-c50f0401c45e6bb5d5cf126a (context by lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0, lk-ed3839c4-8dd3-45a6-b4f3-534907370e31)

```text
Art. 19/1. [1 � 1. De inbreuken van de architect op deze wet en haar uitvoeringsbesluiten, kunnen het voorwerp uitmaken van:
1� de toepassing van de transactieprocedure bedoeld in artikel 19;
2� een administratieve vervolging met toepassing van de procedure bedoeld in titel 1/2 van boek XV van het Wetboek van economisch recht;
3� een strafrechtelijke vervolging.
� 2. De vervolging gebeurt overeenkomstig titel 1/1 van boek XV van het Wetboek van economisch recht.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 191, 002; Inwerkingtreding : 31-03-2024>
```

### construction-liability-insurance-act-2019 p-64b3d5dff0545d8db522019b (cited by lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0)

```text
Art. 19/2. [1 Het openbaar ministerie bezorgt aan de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht een kennisgeving van zijn beslissing om al dan niet strafvervolging in te stellen, of al dan niet een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of een bemiddeling in strafzaken bedoeld in artikel 216ter van hetzelfde Wetboek voor te stellen.
Wanneer het openbaar ministerie ervan afziet een strafvervolging in te stellen, of een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of een bemiddeling in strafzaken bedoeld in artikel 216ter van hetzelfde Wetboek voor te stellen, of wanneer het openbaar ministerie geen beslissing heeft genomen binnen een termijn van drie maanden te rekenen van de dag van ontvangst van het proces-verbaal waarin de inbreuk werd vastgelegd, beslissen de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht of de procedure voor de administratieve geldboete moet worden opgestart.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 192, 002; Inwerkingtreding : 31-03-2024>
```

### construction-liability-insurance-act-2019 p-c2e14b3ace1749ca47ec82f9 (context by lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0)

```text
Art. 19/3. [1 Indien het openbaar ministerie afziet van een strafvervolging in te stellen, een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of een bemiddeling in strafzaken bedoeld in artikel 216ter van het Wetboek van strafvordering voor te stellen, bezorgt het een afschrift van de procedurestukken van het aanvullend opsporingsonderzoek aan de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 193, 002; Inwerkingtreding : 31-03-2024>
```

### construction-liability-insurance-act-2019 p-9b8a1f94c3eaeebbcd536811 (context by lk-8f886b24-61e7-48f6-8c7c-441b7dc1f548)

```text
Art. 10. � 1. Het Tariferingsbureau vermeld in hoofdstuk 4 van de wet betreffende de verplichte verzekering inzake de tienjarige burgerlijke aansprakelijkheid, is eveneens bevoegd om de premie en de voorwaarden waaronder een verzekeringsonderneming een persoon dekt die gehouden is tot de verzekeringsplicht krachtens deze wet, en die geen dekking vindt op de markt, vast te stellen.
� 2. Iedere persoon onderworpen aan de verzekeringsplicht krachtens deze wet kan bij het Tariferingsbureau een aanvraag indienen als ten minste drie verzekeringsondernemingen waartoe de persoon zich heeft gewend, geweigerd hebben hem een dekking toe te staan.
De Koning kan bijkomende voorwaarden vastleggen voor aanvaarding van de verzekeringsaanvraag en deze moduleren voor bepaalde risicocategorie�n die Hij bepaalt.
Het Tariferingsbureau legt de premie vast rekening houdend met het risico dat de verzekeringnemer vertoont. Het kan zelf voorwaarden opleggen om het risico dat de verzekeringnemer vertoont te verminderen.
Indien het Bureau een risico weigert te dekken, motiveert het zijn beslissing.
� 3. De Koning legt de voorwaarden vast voor de werking van het Bureau en de verplichtingen van de verzekeringsondernemingen.
```

### construction-liability-insurance-act-2019 p-7b5a14f1f0db0017e80fc5e4 (cited by lk-8f886b24-61e7-48f6-8c7c-441b7dc1f548)

```text
Art. 11. � 1. De minister erkent, onder de voorwaarden die door de Koning bepaald zijn, een compensatiekas die als opdracht heeft, de resultaten van het beheer van de risico's die onder de voorwaarden van het Bureau zijn getarifeerd te verdelen, en te voorzien in de werkingskosten van het Bureau.
De Compensatiekas kan dezelfde zijn als deze voorzien bij artikel 10/1 van de wet betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid.
� 2. De minister keurt de statuten goed en regelt de controle op de activiteiten van de Compensatiekas. Hij wijst de handelingen aan die in het Belgisch Staatsblad moeten worden bekendgemaakt. Zo nodig stelt de minister de Compensatiekas in.
� 3. De verzekeringsondernemingen die de verzekering burgerlijke aansprakelijkheid uitbating en de verzekering burgerlijke beroepsaansprakelijkheid in de bouwsector aanbieden, zijn hoofdelijk gehouden aan de Compensatiekas de stortingen te doen die nodig zijn voor het volbrengen van haar opdracht en om haar werkingskosten te dragen, voor wat betreft de risico's getarifeerd op basis van artikel 10.
Indien de Compensatiekas door de minister is ingesteld, legt een ministerieel besluit de regels vast voor het berekenen van de stortingen die door de verzekeringsondernemingen moeten worden gedaan.
� 4. De minister kan de erkenning intrekken indien de Compensatiekas niet handelt overeenkomstig de wetten, reglementen of haar statuten.
In dat geval kan de FSMA alle passende maatregelen nemen tot vrijwaring van de rechten van de verzekeringnemers, de verzekerden en de benadeelden.
HOOFDSTUK 5. - Bewijs
```

### construction-liability-insurance-act-2019 p-37159422a96ab75abb419214 (context by lk-ed3839c4-8dd3-45a6-b4f3-534907370e31)

```text
Art. 18. Wanneer zij een inbreuk vaststellen op deze wet of haar uitvoeringsbesluiten, kunnen de in artikel 17, � 1, bedoelde ambtenaren aan de overtreder een waarschuwing richten waarbij die tot stopzetting van de handeling wordt aangemaand, overeenkomstig artikel XV.31 van het Wetboek van economisch recht.
```

### construction-liability-insurance-act-2019 p-13ad20cbb7c05652c4593104 (cited by lk-ed3839c4-8dd3-45a6-b4f3-534907370e31)

```text
Art. 19.De ambtenaren die zijn aangesteld door de minister bevoegd voor Economie kunnen aan de architect een transactie voorstellen, overeenkomstig artikel XV.61 van het Wetboek van economisch recht.
[1 Het bedrag van de transactie mag niet hoger zijn dan het maximumbedrag van de strafrechtelijke geldboete die wegens de vastgestelde inbreuk kan worden opgelegd, verhoogd met de opdeciemen.
De betalings- en inningswijzen van deze transactie worden door de Koning vastgesteld.]1
----------
(1)<W 2024-02-09/19, art. 190, 002; Inwerkingtreding : 31-03-2024>
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-cd571fe52d5c5f6d690638b7 (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§1 er. En cas de cautionnement constitué par chantier, celui-ci doit être constitué par le bénéficiaire de l'autorisation d'exécution de chantier, au plus tard cinq jours avant le début des travaux et en cas d'urgence, il sera constitué dès que possible. Le montant s'élève à € 8/m² par surface de chantier.
La justification se donne selon le cas par la production au gestionnaire:
1° soit du récépissé de dépôt de la Caisse des Dépôts et Consignations ou d'un organisme public remplissant une fonction similaire;
2° soit d'un avis de débit remis par l'établissement de crédit ou l'entreprise d'assurances;
3° soit de la reconnaissance de dépôt délivrée par le caissier de l'État ou par un organisme public remplissant une fonction similaire;
4° soit de l'original de l'acte de caution solidaire visé par la Caisse des Dépôts et Consignations ou par un organisme public remplissant une fonction similaire;
5° soit de l'original de l'acte d'engagement établi par l'établissement de crédit ou l'entreprise d'assurances accordant une garantie.
Ces documents, signés par le déposant, indiquent au profit de qui le cautionnement est constitué, son affectation par l'indication sommaire des travaux couverts, ainsi que le nom, prénom et l'adresse complète du/des gestionnaires de câbles et canalisations et éventuellement, du tiers qui a effectué le dépôt pour compte du/des gestionnaire(s) de câbles ou de canalisations, avec la mention « bailleur de fonds » ou « mandataire » suivant le cas.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-2b813fd5b9b3d9befe825903 (cited by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§2. En cas de cautionnement global c'est-à-dire établi pour l'ensemble des chantiers exécutés annuellement par un ou plusieurs gestionnaire de câbles ou canalisations, ces derniers adressera/ont au gestionnaire, annuellement, la justification de la constitution du cautionnement.
Lorsque le cautionnement fait l'objet d'un prélèvement, il doit être reconstitué ou adapté à hauteur de la valeur initiale, dans un délai de trente jours à dater du prélèvement.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-ec7fee2b29c314e6d8eb0a88 (cited by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§3. Le montant du cautionnement pour l'ensemble des chantiers exécutés annuellement est fixé en fonction du nombre de communes desservies par le gestionnaire de câbles ou canalisations concerné:
– un montant de € 10.000/an de une à 5 communes;
– un montant de € 50.000/an de 6 à 25 communes;
– un montant de € 100.000/an de 26 à 262 communes.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-00cdacee434c2922e4c704be (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 1er. En cas de cautionnement constitué par chantier, celui-ci doit être constitué par le bénéficiaire de l’autorisation
d’exécution de chantier, au plus tard cinq jours avant le début des travaux et en cas d’urgence, il sera constitué dès que
possible. Le montant s’élève à S 8/m2 par surface de chantier.
La justification se donne selon le cas par la production au gestionnaire :
1o soit du récépissé de dépôt de la Caisse des Dépôts et Consignations ou d’un organisme public remplissant une
fonction similaire;
2o soit d’un avis de débit remis par l’établissement de crédit ou l’entreprise d’assurances;
3o soit de la reconnaissance de dépôt délivrée par le caissier de l’Etat ou par un organisme public remplissant une
fonction similaire;
4o soit de l’original de l’acte de caution solidaire visé par la Caisse des Dépôts et Consignations ou par un
organisme public remplissant une fonction similaire;
MONITEUR BELGE — 02.09.2015 — BELGISCH STAATSBLAD 55951
5o soit de l’original de l’acte d’engagement établi par l’établissement de crédit ou l’entreprise d’assurances
accordant une garantie.
Ces documents, signés par le déposant, indiquent au profit de qui le cautionnement est constitué, son affectation
par l’indication sommaire des travaux couverts, ainsi que le nom, prénom et l’adresse complète du/des gestionnaires
de câbles et canalisations et éventuellement, du tiers qui a effectué le dépôt pour compte du/des gestionnaire(s) de
câbles ou de canalisations, avec la mention ″bailleur de fonds″ ou ″mandataire″ suivant le cas.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-79af082e491e321ae334be26 (cited by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 2. En cas de cautionnement global c’est-à-dire établi pour l’ensemble des chantiers exécutés annuellement par un
ou plusieurs gestionnaire de câbles ou canalisations, ces derniers adressera/ont au gestionnaire, annuellement,
la justification de la constitution du cautionnement.
Lorsque le cautionnement fait l’objet d’un prélèvement, il doit être reconstitué ou adapté à hauteur de la valeur
initiale, dans un délai de trente jours à dater du prélèvement.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-b5e7ddc50b35dbafd2cd0254 (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 3. Le montant du cautionnement pour l’ensemble des chantiers exécutés annuellement est fixé en fonction du
nombre de communes desservies par le gestionnaire de câbles ou canalisations concerné :
- un montant de S 10.000/an de une à 5 communes;
- un montant de S 50.000/an de 6 à 25 communes;
- un montant de S 100.000/an de 26 à 262 communes.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-2f6139dd790f359fa7d47cfd (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 1 - Im Falle einer für eine einzelne Baustelle gebildeten Sicherheitsleistung, muss diese spätestens fünf Tage vor
Beginn der Arbeiten und im Dringlichkeitsfall so schnell wie möglich vom Inhaber der Genehmigung zur
Durchführung von Baustellen gebildet werden. Der Betrag beläuft sich auf S 8/m2 Baustellenfläche.
Dem Verwalter werden je nach Fall folgende Unterlagen zum Nachweis vorgelegt:
1o entweder die Bescheinigung der Einzahlung bei der Hinterlegungs- und Konsignationskasse oder einer
öffentlichen Einrichtung, die eine ähnliche Funktion erfüllt;
2o oder den vom Kreditinstitut oder Versicherungsunternehmen ausgestellten Kontoauszug;
3o oder die vom Staatskassierer oder von einer öffentlichen Einrichtung, die eine ähnliche Funktion erfüllt,
ausgestellte Hinterlegungsbescheinigung;
4o oder das von der Hinterlegungs- und Konsignationskasse oder einer öffentlichen Einrichtung, die eine ähnliche
Funktion erfüllt, betroffene Original der Urkunde der Solidarbürgschaft;
5o oder das Original der von dem eine Garantie gewährenden Kreditinstitut oder Versicherungsunternehmen
ausgestellten Verpflichtungserklärung.
Diese von dem Hinterleger unterzeichneten Unterlagen vermerken, zu wessen Gunsten die Sicherheitsleistung
angelegt wird, deren Zweckbestimmung unter kurz gefasster Angabe der gedeckten Arbeiten, sowie Name, Vorname
und vollständige Anschrift des Verwalters bzw. der Verwalter von Kabeln und Leitungen und gegebenenfalls der
Drittperson, die die Hinterlegung für Rechnung des Verwalters bzw. der Verwalter von Kabeln und Leitungen
durchgeführt hat, mit dem Vermerk je nach Fall ″Geldgeber″ oder ″Mandatträger″.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-8b1f74bf98c2b0089274eb18 (cited by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 2 - Im Falle einer globalen, das heißt für die gesamten jährlich von einem oder mehreren Verwaltern von Kabeln
oder Leitungen durchgeführten Baustellen errichteten Sicherheitsleistung, übermittelt Letzterer bzw. übermitteln
Letztere dem Verwalter jährlich den Nachweis der Bildung der Sicherheitsleistung.
Wenn die Sicherheitsleistung abgebucht wird, muss sie innerhalb einer Frist von 30 Tagen ab der Abbuchung neu
gebildet oder an den ursprünglichen Wert angepasst werden.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-efcec649cbc9f88be2a4b7d7 (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 3 - Der Betrag der Sicherheitsleistung für die gesamten jährlich durchgeführten Baustellen wird im Verhältnis zur
Anzahl der von dem betroffenen Verwalter von Kabeln oder Leitungen versorgten Gemeinden festgelegt:
- ein Betrag von S 10.000/Jahr für eine bis 5 Gemeinden;
- ein Betrag von S 50.000/Jahr für 6 bis 25 Gemeinden;
- ein Betrag von S 100.000/Jahr für 26 bis 262 Gemeinden.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-77820d8495111190ac66684c (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 1. In geval van borgtocht gesteld per werf moet de borgtocht worden gesteld door de begunstigde van de
machtiging tot uitvoering van een werf, uiterlijk vijf dagen vóór het begin van de werken en in geval van nood zal hij
zo vlug mogelijk worden gesteld. Het bedrag bedraagt S 8/m2 per oppervlakte van de werf.
Het bewijs wordt geleverd door overlegging aan de beheerder van, naargelang het geval :
1o hetzij een ontvangstbewijs van de Deposito- en Consignatiekas of van een openbare instelling die een
gelijkaardige functie vervult;
2o hetzij een debetbericht van de kredietinstelling of van de verzekeringsonderneming;
3o hetzij het deposito-attest van de Rijkskassier of van een openbare instelling die een gelijkaardige functie vervult;
4o hetzij de originele akte van solidaire borg, geviseerd door de Deposito- en Consignatiekas of een openbare
instelling die een gelijkaardige functie vervult;
5o hetzij het origineel van de verbintenisakte opgemaakt door de kredietinstelling of de verzekeringsonderneming
die een waarborg heeft toegestaan.
Deze documenten, ondertekend door de deponent, vermelden waarvoor de borgtocht werd gesteld en de
bestemming, bestaande uit de beknopte gegevens betreffende de gedekte werken, alsmede de naam, de voornaam en
het volledige adres van de beheerder(s) van de kabels en leidingen en eventueel deze van de derde die voor rekening
van de beheerder(s) van de kabels of leidingen het deposito heeft verricht, met de vermelding ″geldschieter″
of ″gemachtigde″, naargelang het geval.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-b91bdcdd744c87fab167c66b (cited by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 2. Bij een globale borgtocht, d.w.z. opgesteld voor het geheel van de werven die jaarlijks door één of meerdere
beheerders van de kabels of leidingen wordt uitgevoerd, zullen laatstgenoemden, jaarlijks, het bewijs van de stelling
van de borgtocht aan de beheerder richten.
Wanneer de borgtocht het voorwerp uitmaakt van een afhouding, moet hij binnen een termijn van dertig dagen
te rekenen van de afhouding, opnieuw op de oorspronkelijke waarde worden gebracht of aangepast.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-1cf2ce81a45f4a49fec5c687 (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 3. Het bedrag van de borgtocht voor het geheel van de werven die jaarlijks worden uitgevoerd, wordt vastgelegd
in functie van het aantal gemeenten bediend door de betrokken beheerder van kabels of leidingen :
- een bedrag van S 10.000/jaar van één tot 5 gemeenten;
- een bedrag van S 50.000/jaar van 6 tot 25 gemeenten;
- een bedrag van S 100.000/jaar van 26 tot 262 gemeenten.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-0e6386bf43d20f66067e2ac8 (cited by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§4. Si le cautionnement global est inférieur à € 4/m² pour le chantier considéré, le gestionnaire pourra solliciter la constitution d'un cautionnement particulier de € 4/m².
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-eb978c2e47064ac253163d52 (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
Art. 15. Libération du cautionnement.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-f37b8afe4cb32f7085145de3 (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§1 er. En cas de cautionnement chantier par chantier, à la fin du chantier, le bénéficiaire de l'autorisation d'exécution de chantier introduit la demande de libération auprès du gestionnaire.
Il joint à cette demande l'attestation délivrée par le Comité technique, visée à l'article 35, §2 du décret.
Le gestionnaire délivre main levée au garant ou dépositaire des fonds à l'établissement de crédit ou à l'entreprise d'assurances dans les quinze jours qui suivent le jour de la réception de la demande.
Au-delà de ce délai, le bénéficiaire de l'autorisation d'exécution de chantier a droit au paiement des frais exposés pour le maintien de la garantie accordée par l'établissement de crédit ou par l'entreprise d'assurances.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-2bc894f3cfd2e49679c40cce (cited by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§2. Le cautionnement global est reconduit tacitement d'année en année.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-af73e24a693b5eb3329ab0d6 (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
Art. 16. Plan de récolement.
La remise des attestions prévues aux articles 35 et 38 du décret entraîne la libération du cautionnement.
Vu pour être annexé à l'arrêté du Gouvernement wallon du 16 juillet 2015 approuvant le règlement technique de la Commission de coordination des chantiers du 20 mars 2015 fixant les modalités d'application prévues aux articles 8, 11, 14, 15, 16, 17, 23 et 29 du décret du 30 avril 2009 relatif à l'information, la coordination et l'organisation des chantiers sous, sur et au-dessus des voiries ou des cours d'eau.
Namur, le 16 juillet 2015.
Le Ministre-Président, P. MAGNETTE Le Ministre des Pouvoirs locaux, de la Ville, du Logement et de l'Énergie, P. FURLAN
Conseil d’Etat
Lien
M.B. du 02/09/2015, p. 55947
(Numac : 2015203921)
En vigueur du 12/09/2015 au ...
Du 12/09/2015 au ...
Thème(s)
Mon compte
Nom d'utilisateur
Mot de passe
Nom d'utilisateur et/ou mot de passe invalide
Mot de passe oublié ?
Inscrivez-vous dès maintenant !
```

