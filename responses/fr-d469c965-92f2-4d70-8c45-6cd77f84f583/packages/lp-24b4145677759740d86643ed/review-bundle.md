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

## lk-409a84c2-8771-48a0-abe4-1012f1839c5d

- inputSha256: `8b465086d90d9b1521d2acbeafbca528c5cda23d852bd4c313d378d09b6233ca`
- dependencyDigests: `{"lk-03196a07-9781-4d3d-aa8d-6c8b854a20e4": "053d6a7539136851901eeb7dd61c7a1d4d20f5d31a99cdb612654aff12109331", "lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6": "7cb5a9976b5ea76405f127c48737f9fcc21e808accda6bae05753c9291bba51f"}`
- passages: flemish-permit-government-decree-2015/p-69895b3f44ba44374f4103b1 (cited), flemish-permit-government-decree-2015/p-f3c4c9293170448c0da47777 (cited), flemish-permit-government-decree-2015/p-64ee1fc6d2c7fc15b63a0f65 (cited), flemish-permit-government-decree-2015/p-b447d78815d982366734fd74 (context), flemish-permit-government-decree-2015/p-2a39630564231c3c48a68b3d (context), flemish-permit-decree-2014/p-ce3621ff4b2c0a36eec7c686 (context), flemish-permit-decree-2014/p-20818f5d529b7a4d6e4fe6bc (cited), flemish-permit-decree-2014/p-d404a2c2e05d2279ac855364 (cited), flemish-permit-decree-2014/p-2c38e20ce50ebd8c9651c9ae (context)

```json
{"schemaVersion":"1.2.0","id":"lk-409a84c2-8771-48a0-abe4-1012f1839c5d","kind":"threshold","title":"Flemish Environmental Permit Government Decree 2015, art. 13, first paragraph, 1°, read with art. 11, 2° (versions from 23 October 2020): for a project that exclusively concerns permit-requiring urban-planning works, parcelling or the adjustment of a parcelling permit, the simplified permit procedure applies to urban-planning works that either conform to a municipal or provincial spatial implementation plan, special zoning plan (BPA) or unexpired parcelling permit, or do not involve buildings or constructions above 20 m (or raising those above 20 m by more than 5 m), infrastructure works longer than 500 m, function changes over 500 m² gross ground area (bruto grondoppervlakte), deviations from parcelling rules or listed VCRO derogations, and, only outside industrial areas in the broad sense, buildings over 500 m² gross ground area or 3000 m³ gross volume, or deforestation, significant relief changes, land use or recreational grounds over more than 1000 m²; it does not apply where the application must include an environmental impact report, a safety report or an appropriate assessment, or where a municipal council decision on a municipal road is required (art. 17, §§ 3 and 4, of the decree of 25 April 2014)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"1° aanvragen voor projecten die stedenbouwkundige handelingen omvatten, de vergunningsaanvragen voor projecten of voor veranderingen daaraan, waarbij de aangevraagde stedenbouwkundige handelingen voldoen aan een van de volgende voorwaarden :"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"a) de handelingen worden uitgevoerd in een gebied waarvoor een gemeentelijk of provinciaal ruimtelijk uitvoeringsplan, een bijzonder plan van aanleg of een niet-vervallen verkaveling bestaat, en het aangevraagde is in overeenstemming met de bepalingen van het gemeentelijk of provinciaal ruimtelijk uitvoeringsplan, het bijzonder plan van aanleg of de niet-vervallen verkaveling;"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"1) i) het oprichten van gebouwen of constructies met een hoogte van meer dan twintig meter;\nii) het verbouwen van lagere gebouwen of constructies waardoor die een hoogte van meer dan twintig meter bereiken;\niii) het verhogen van gebouwen of constructies die hoger zijn dan twintig meter met meer dan vijf meter;\n2) het oprichten of wijzigen van infrastructuurwerken met een lengte van meer dan 500 meter;"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"i) het oprichten van gebouwen of constructies met een bruto grondoppervlakte van meer dan 500 vierkante meter;"},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"i) het oprichten van gebouwen of constructies met een brutovolume van meer dan 3000 kubieke meter;"},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"5) uitgevoerd buiten een industriegebied in de ruime zin en telkens met een grondoppervlakte van meer dan 1000 vierkante meter :\ni) het ontbossen;\nii) het aanmerkelijk wijzigen van het reliëf van de bodem;\niii) het gewoonlijk gebruiken, aanleggen of inrichten van een grond;"},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-64ee1fc6d2c7fc15b63a0f65","versionId":"1406271","versionStart":"2020-10-23","quote":"6) het geheel of gedeeltelijk wijzigen van de hoofdfunctie van een bebouwd onroerend goed met het oog op een nieuwe functie, met een bruto grondoppervlakte van meer dan 500 vierkante meter;\n7) aanvragen die afwijken van verkavelingsvoorschriften;"},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-64ee1fc6d2c7fc15b63a0f65","versionId":"1406271","versionStart":"2020-10-23","quote":"9) aanvragen waarvoor de toepassing is vereist van artikel 4.4.1, 4.4.3, 4.4.6, 4.4.7, 4.4.9/1, 4.4.16 tot en met 4.4.23 en 4.4.26, § 2, van de VCRO;"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-64ee1fc6d2c7fc15b63a0f65","versionId":"1406271","versionStart":"2020-10-23","quote":"In het eerste lid wordt verstaan onder industriegebied in de ruime zin : elk gebied dat hoofdzakelijk bestemd is voor industrie en bedrijvigheid, zoals gebied voor vervuilende industrie, gebied voor milieubelastende industrie, gebied voor ambachtelijke bedrijven en kleine en middelgrote ondernemingen, regionaal bedrijventerrein of lokaal bedrijventerrein."},{"id":"e10","sourceId":"flemish-permit-government-decree-2015","passageId":"p-64ee1fc6d2c7fc15b63a0f65","versionId":"1406271","versionStart":"2020-10-23","quote":"iv) het aanleggen of wijzigen van recreatieve terreinen;"},{"id":"e11","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"De vereenvoudigde vergunningsprocedure is van toepassing op :"},{"id":"e12","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"b) de handelingen hebben geen betrekking op :"},{"id":"e13","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"Conform artikel 17, § 2, van het decreet van 25 april 2014 en met behoud van de toepassing van artikel 17, § 3 en § 4, van het decreet van 25 april 2014 is de vereenvoudigde vergunningsprocedure van toepassing op een vergunningsaanvraag voor :"},{"id":"e14","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"2° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige stedenbouwkundige handelingen, het verkavelen van gronden of de bijstelling van een omgevingsvergunning voor het verkavelen van gronden : de projecten, vermeld in artikel 13 van dit besluit, of veranderingen daaraan;"},{"id":"e15","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"5° in geval van een project dat betrekking heeft op minstens twee van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014 : de projecten, vermeld in artikel 14 van dit besluit, of veranderingen eraan."},{"id":"e16","sourceId":"flemish-permit-decree-2014","passageId":"p-20818f5d529b7a4d6e4fe6bc","versionId":"1382418","versionStart":"2019-09-01","versionEnd":"2999-12-31","quote":"§ 3. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor de vergunningsaanvraag minstens een van de volgende bijlagen moet omvatten:\n1° een milieueffectrapport;\n2° een veiligheidsrapport;\n3° een passende beoordeling als vermeld in artikel 36ter, § 3, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu."},{"id":"e17","sourceId":"flemish-permit-decree-2014","passageId":"p-d404a2c2e05d2279ac855364","versionId":"1382418","versionStart":"2019-09-01","versionEnd":"2999-12-31","quote":"§ 4. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor met toepassing van artikel 31 een beslissing van de gemeenteraad vereist is over de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg."}],"actor":{"text":"Applicant for an environmental permit for urban-planning works (stedenbouwkundige handelingen) and the competent authority.","evidenceIds":["e1"]},"action":{"text":"The application follows the simplified permit procedure when the requested works meet one of the two alternative conditions a) or b), unless art. 17, § 3 or § 4, of the decree of 25 April 2014 excludes it.","evidenceIds":["e11","e1","e13","e16","e17"]},"conditions":[{"text":"Through art. 11, 2°, the art. 13 cases apply to a project that exclusively concerns permit-requiring urban-planning works, the parcelling of land or the adjustment of a parcelling permit; a project concerning at least two of the permit duties of art. 5, 1°, of the decree of 25 April 2014 falls under art. 11, 5°, and art. 14 (not read here) instead.","evidenceIds":["e13","e14","e15"]},{"text":"Condition a): the works are in an area covered by a municipal or provincial spatial implementation plan, a special zoning plan (BPA) or an unexpired parcelling permit and conform to it.","evidenceIds":["e2"]},{"text":"Condition b): the works do not involve any of the listed larger categories (height, length, area, volume, land use, function change, deviations from parcelling rules, listed VCRO derogations).","evidenceIds":["e12","e3","e4","e5","e6","e10","e7","e8"]},{"text":"The area, volume and land-use limits in b) 3) to 5) apply only outside an industrial area in the broad sense, which covers areas mainly intended for industry and business, including areas for crafts and SMEs and regional or local business parks.","evidenceIds":["e4","e5","e6","e9"]}],"exceptions":[{"text":"Art. 11 applies the simplified procedure 'met behoud van de toepassing van artikel 17, § 3 en § 4' of the decree of 25 April 2014: it does not apply to projects whose application must include at least one of an environmental impact report, a safety report or an appropriate assessment under art. 36ter, § 3, of the decree of 21 October 1997 (§ 3), nor to projects for which a decision of the municipal council on the construction, change, relocation or abolition of a municipal road is required under art. 31 (§ 4).","evidenceIds":["e13","e16","e17"]}],"quantities":[{"text":"Height: erecting buildings or constructions above 20 m, converting lower ones so they exceed 20 m, or raising those above 20 m by more than 5 m; infrastructure works longer than 500 m.","evidenceIds":["e3"]},{"text":"Outside industrial areas: erecting buildings or constructions over 500 m² gross ground area (bruto grondoppervlakte) or over 3000 m³ gross volume; converting smaller ones so that they reach that area or exceed that volume; extending them by more than 500 m² or by more than 3000 m³.","evidenceIds":["e4","e5"]},{"text":"Only outside industrial areas, each over more than 1000 m²: deforestation, significant relief changes, habitual use or laying out of land, and creating or changing recreational grounds. Wherever the works are: function changes of a built property over 500 m² gross ground area (bruto grondoppervlakte).","evidenceIds":["e6","e10","e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 13 is shown in its version from 23 October 2020. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","The 'simplified procedure' reading for urban-planning works rests on art. 11, 2°, which refers to this article; art. 13, 1°, b), 1) ii), 3) ii)-iii) and 4) ii)-iii) are only summarised. VCRO articles referred to in point 9) and the parcelling, plan and zoning status of any site were not checked. Points 2° (parcelling) and 3° (military installations) are not covered.","The archive lists a future version of art. 17 of the decree of 25 April 2014 without a fixed start date (shown as 3000-01-01), whose text concerns the competent authorities rather than the simplified procedure; when and in what form that renumbered text enters into force is unknown, and it was not applied here.","LR5 improvement 2026-12-23: added the scope of art. 11, 2° (only projects exclusively concerning urban-planning works, parcelling or parcelling adjustments; mixed projects under art. 11, 5°, and art. 14) and the exclusions of art. 17, §§ 3 and 4, of the decree of 25 April 2014, quoted from the archived version of 1 September 2019, after the INITIAL_REVIEW findings of claude-w25-rev-a, claude-w25-rev-b and chatgpt-20261220-1724-lr7c-f93b; 'bruto grondoppervlakte' is now rendered as gross ground area with the Dutch term, and the conversion and extension limbs of points 3) and 4) are stated separately.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-03196a07-9781-4d3d-aa8d-6c8b854a20e4","evidenceIds":["e13","e16","e17"],"note":"Art. 11 applies the simplified procedure subject to art. 17, §§ 3 and 4, of the decree of 25 April 2014, recorded in the target."},{"type":"DEPENDS_ON","target":"lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6","evidenceIds":["e13","e14"],"note":"Art. 11, 2°, recorded in the target, makes the art. 13 projects subject to the simplified procedure only for projects exclusively concerning urban-planning works, parcelling or parcelling adjustments."}]}
```

## lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769

- inputSha256: `a5452bcdd82a4955ae38eae6b497b1ab97bfa7f174053f08863137c5525b0c41`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-964338148644d1b38ef50ff6 (context), flemish-single-desk-premiums-decree-2022-02-04/p-6f4848c2cc4d55170fd4bb4f (cited), flemish-single-desk-premiums-decree-2022-02-04/p-37b28655a808fcbd443e7d0f (cited), flemish-single-desk-premiums-decree-2022-02-04/p-ac52bfad5e28fefa8e518381 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-9d167620e95f83a986da6e62 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769","kind":"obligation","title":"Flemish single-desk premiums decree of 4 February 2022, arts. 1-3: a single desk is set up for requesting, handling and paying the Flemish renovation allowance (Housing Code decision Book 5, Part 5, Title 3, ch. 1) and the energy premiums of Energy Decision art. 6.4.1/6; Wonen in Vlaanderen and VEKA handle the requests, the electricity distribution system operators pay and recover; a request is filed electronically and contains among others a detailed list of the works, copies of the invoices and a certificate from the contractor on the works carried out; on request the applicant shows the approved plans and the planning permit dated before the works started","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6f4848c2cc4d55170fd4bb4f","quote":"wordt een uniek loket opgericht om de aanvraag, de behandeling, de verwerking en de uitbetaling te faciliteren van de volgende premies of tegemoetkomingen:"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-37b28655a808fcbd443e7d0f","quote":"De elektriciteitsdistributienetbeheerders of hun werkmaatschappij staan in voor de uitbetaling van de tegemoetkomingen en de premies, vermeld in artikel 1, in het kader van het unieke loket."},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"De aanvragen, vermeld in artikel 1, kunnen bij het unieke loket worden ingediend vanaf [1 1 september 2025]1. Hiervoor stelt het unieke loket een elektronisch formulier ter beschikking."},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"2� een gedetailleerde opsomming van de uitgevoerde werkzaamheden;\n3� een kopie van de facturen die betrekking hebben op de in aanmerking komende investeringskosten;\n4� een attest van de aannemer over de uitgevoerde werkzaamheden;"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"De aanvrager legt op eenvoudig verzoek van het unieke loket een kopie van de goedgekeurde plannen en de stedenbouwkundige vergunning, die dateren van voor de aanvang van de werkzaamheden, voor aan het unieke loket."},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"De aanvrager legt op eenvoudig verzoek van het unieke loket aanvullende bewijsstukken voor om de uitvoering van de werkzaamheden te staven en de voorwaarden van de tegemoetkoming na te gaan."},{"id":"e7","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-37b28655a808fcbd443e7d0f","quote":"Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid [1 Wonen in Vlaanderen"}],"actor":{"text":"The applicant for a Flemish renovation allowance or energy premium (resident, landlord or investor).","evidenceIds":["e3"]},"action":{"text":"Files the request electronically through the single desk with the listed documents, including the contractor's certificate on the works carried out.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Wonen in Vlaanderen (and VEKA) handle the requests; the distribution system operators pay out and recover.","evidenceIds":["e1","e2","e7"]},{"text":"On simple request the applicant shows the approved plans and planning permit dated before the works, and further evidence of the works.","evidenceIds":["e5","e6"]}],"timing":[{"text":"The archived consolidated text says requests can be filed from 1 September 2025, a date inserted by BVR 2025-05-23/10; the original start date was not read.","evidenceIds":["e3"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…). The extraction replaces symbols such as § and ° with U+FFFD.","Most articles of this decree replace or insert articles of the Energy Decision of 19 November 2010 or the Decision Flemish Housing Code 2021 as they read in 2022; the current consolidated versions of those decisions were not read, so the amounts, dates and conditions may since have been changed, closed or replaced (for example by the later 'Mijn VerbouwPremie' rules). Treat this as the 2022 wording, not as the rule in force today.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","For a contractor, the practical point is that clients will ask for a certificate on the works carried out, in a form approved by the agencies (art. 3, last paragraph, not quoted); the form itself was not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-4d4b032b-5974-42d5-acf8-3308a46ce843

- inputSha256: `29f1a48f5ae0f1e5a80443943b1358d8b7de7c3bcffa67458bea8e0080636b14`
- dependencyDigests: `{}`
- passages: flemish-sewage-plant-discharge-decree-2014/p-29361e8d12a648e6f96c6f0a (context), flemish-sewage-plant-discharge-decree-2014/p-c19928d3461a2b074766f8d5 (cited), flemish-sewage-plant-discharge-decree-2014/p-e9b2d9d0210027c2d8f09d24 (context), flemish-sewage-plant-discharge-decree-2014/p-f156aafd38e30bb521f919cc (context), flemish-sewage-plant-discharge-decree-2014/p-022a43be5b3b959dfcef0457 (cited), flemish-sewage-plant-discharge-decree-2014/p-8c09f0add4ebabaaf3d0438d (context), flemish-sewage-plant-discharge-decree-2014/p-30714ca56bbea108fc0ca32f (context), flemish-sewage-plant-discharge-decree-2014/p-372b3947e7a60414a5d54bf8 (cited), flemish-sewage-plant-discharge-decree-2014/p-c194e50f0fa976b713d6fec6 (context), flemish-sewage-plant-discharge-decree-2014/p-53f2b9264b03920873ed8ea5 (context), flemish-sewage-plant-discharge-decree-2014/p-eafafcd57f1d64287f5463ef (cited), flemish-sewage-plant-discharge-decree-2014/p-bd6e5be734238273df198db7 (context), flemish-sewage-plant-discharge-decree-2014/p-e37d94f053dd73f3715687cc (cited), flemish-sewage-plant-discharge-decree-2014/p-8fcc48ad5361f301107abd27 (context), flemish-sewage-plant-discharge-decree-2014/p-5ee8901224f57ad2248b262d (context), flemish-sewage-plant-discharge-decree-2014/p-2329699ea5fd59e361793797 (cited), flemish-sewage-plant-discharge-decree-2014/p-3c46348ad5024d74adaee818 (context), flemish-integral-water-policy-decree-2018-codified/p-3b84570554dbd2835884b4b0 (context), flemish-integral-water-policy-decree-2018-codified/p-638b4e6340bf9254e701d353 (cited), flemish-integral-water-policy-decree-2018-codified/p-e00d013f49a9c02a4fff279b (cited), flemish-integral-water-policy-decree-2018-codified/p-1d07296aa7072abb39b834fb (cited), flemish-integral-water-policy-decree-2018-codified/p-1c113466c7756898300f6c66 (context), flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-2d44f5903010f804aab1e814 (context), flemish-vlarem-ii-1995/p-3fafaac3c3276ca2d8722b8b (cited), flemish-vlarem-ii-1995/p-de0cff12491d34fb83946353 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4d4b032b-5974-42d5-acf8-3308a46ce843","kind":"obligation","title":"Site dewatering onto a public sewage treatment plant: under art. 2.6.2.1 of the integral water policy decree (codified 2018) the Vennootschap (nv Aquafin) concludes a sanitation contract with the operator at the operator's request or where the permit requires one, covering non-household waste water from dewatering ('bronbemaling') discharged into a public sewer connected to an operational treatment plant, for a period fixed in advance; under the Flemish government decree of 21 February 2014, arts. 1, 6, 9, 10, 22 and 25, a standard contract is available for dewatering, and the dewatering contract includes how the fee is calculated and contains a timetable agreed before the discharge; the start and end dates may be indicative, and the operator informs Aquafin of the actual start and end of the discharge at the latest 48 hours after each; the contract is void if the discharge starts without a valid timetable; the application must include the operator's details, the location, estimated flow, make and serial number of the flow meters, start and end dates and the acknowledgement of the dewatering notification, and the operator signs the contract proposal within 28 days on pain of nullity","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-c19928d3461a2b074766f8d5","versionId":"1380028","versionStart":"2019-01-01","quote":"18° de bronbemaling: bemaling die technisch noodzakelijk is voor de verwezenlijking van bouwkundige werken of de aanleg van openbare nutsvoorzieningen als vermeld in subrubriek 53.2 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e2","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-022a43be5b3b959dfcef0457","versionId":"1237944","versionStart":"2014-04-19","quote":"Er zijn minstens typecontracten beschikbaar voor permanente lozingen, tijdelijke lozingen en bronbemalingen."},{"id":"e3","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-372b3947e7a60414a5d54bf8","versionId":"1380030","versionStart":"2019-01-01","quote":"In geval van een bronbemaling bevat het saneringscontract de berekeningswijze van de vergoeding V, vermeld in artikel 2.6.2.1, § 3, van het decreet van 18 juli 2003."},{"id":"e4","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-eafafcd57f1d64287f5463ef","versionId":"1237948","versionStart":"2014-04-19","quote":"In geval van een lozing ten gevolge van een bronbemaling kan de begin- en einddatum indicatief aangegeven worden, waarbij de exploitant uiterlijk 48 uur na respectievelijk de start ende beëindiging van de lozing de nv Aquafin op de hoogte brengt van de werkelijke begin- en einddatum."},{"id":"e5","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-eafafcd57f1d64287f5463ef","versionId":"1237948","versionStart":"2014-04-19","quote":"Het tijdschema wordt in elk geval voorafgaand aan de lozing in overleg tussen de nv Aquafin en de exploitant opgesteld."},{"id":"e6","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-eafafcd57f1d64287f5463ef","versionId":"1237948","versionStart":"2014-04-19","quote":"Het saneringscontract is van rechtswege nietig als de lozing aangevat wordt zonder een geldig tijdschema. In elk geval blijft de verbrekingsvergoeding verschuldigd."},{"id":"e7","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-e37d94f053dd73f3715687cc","versionId":"1380032","versionStart":"2019-01-01","quote":"De exploitant richt een aanvraag om een saneringscontract te sluiten aan de nv Aquafin."},{"id":"e8","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-e37d94f053dd73f3715687cc","versionId":"1380032","versionStart":"2019-01-01","quote":"In geval van een bronbemaling worden minstens de volgende documenten of gegevens bij de aanvraag gevoegd:\n1° de naam, het adres, het telefoonnummer en, in voorkomend geval, de btw-gegevens van de (maatschappelijke zetel van de) exploitant;\n2° de locatie, het geschatte debiet, het merk- en serienummer van de debietmeters;\n3° de start- en einddatum van de bronbemaling;\n4° de aktename van de melding van de bronbemaling."},{"id":"e9","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-2329699ea5fd59e361793797","versionId":"1237963","versionStart":"2014-04-19","quote":"Uiterlijk achtentwintigdagen na de ontvangst van het contractvoorstel, vermeld in artikel 23, tweede lid, en in artikel 24, tweede en vierde lid, ondertekent de exploitant het contractvoorstel en legt het ondertekende saneringscontract voor aan de nv Aquafin via een kennisgeving, op straffe van nietigheid."},{"id":"e10","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-638b4e6340bf9254e701d353","versionStart":"2023-01-23","quote":"De Vennootschap sluit in het kader van de aan haar toevertrouwde taken, vermeld in artikel 2.6.1.1.1., §2, en onder toezicht van de Vlaamse Milieumaatschappij, een saneringscontract met de exploitant op vraag van de exploitant zelf of wanneer dit als bijzondere voorwaarde in haar lozings- of omgevingsvergunning werd opgenomen en de exploitant aldus verplicht is een saneringscontract te sluiten."},{"id":"e11","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-638b4e6340bf9254e701d353","versionStart":"2023-01-23","quote":"Het saneringscontract heeft betrekking op de sanering van het geloosde afvalwater dat afkomstig is uit de normale bedrijfsactiviteiten, vermeld in de omgevings- of lozingsvergunning of dat afkomstig is uit een bronbemaling waarvoor een schriftelijke toelating van de Vennootschap verkregen werd overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem."},{"id":"e12","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-638b4e6340bf9254e701d353","versionStart":"2023-01-23","quote":"De lozing kan permanent of tijdelijk van aard zijn, maar vindt steeds plaats gedurende een op voorhand vastgelegde periode en is niet het gevolg van een calamiteit als vermeld in artikel 2.6.2.2., §1, tweede lid."},{"id":"e13","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-e00d013f49a9c02a4fff279b","versionStart":"2023-01-23","quote":"§2. Het afvalwater dat het voorwerp uitmaakt van dit saneringscontract:\n1° is niet afkomstig uit huishoudelijke activiteiten."},{"id":"e14","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-e00d013f49a9c02a4fff279b","versionStart":"2023-01-23","quote":"2° en wordt geloosd in:\na) een openbare riolering aangesloten op een operationele openbare rioolwaterzuiveringsinstallatie;\nb) een operationele openbare rioolwaterzuiveringsinstallatie via een bestaande privaatrechtelijke of ten laste van de vergunde exploitant aan de Vennootschap voor uitvoering opgedragen toevoerleiding;"},{"id":"e15","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-e00d013f49a9c02a4fff279b","versionStart":"2023-01-23","quote":"3° en maakt het voorwerp uit van een omgevings- of lozingsvergunning of een schriftelijke toelating van de Vennootschap voor het lozen van water afkomstig van een bronbemaling overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem."},{"id":"e16","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-1d07296aa7072abb39b834fb","versionStart":"2023-01-23","quote":"2° de meldingsprocedure voor de lozing;\n3° een tijdschema van de geplande lozing en de vuilvrachten die conform de vergunning verwerkt kunnen worden;\n4° voor lozingen ten gevolge van een bronbemaling de wijze waarop de vergoeding V berekend wordt."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fafaac3c3276ca2d8722b8b","versionStart":"2025-04-08","quote":"Volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie."},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:\n53.2. | 1° | | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | | | | | 3"},{"id":"e20","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en\n53.2. | 2° | | a) | | | | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en\n53.2. | 2° | | | | | | 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3\n53.2. | 2° | | | | | | 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N\n53.2. | 2° | | b) | | | | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N\n| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1 | W, T | N"},{"id":"e21","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld:"},{"id":"e22","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling."}],"actor":{"text":"The operator ('exploitant') of site dewatering for building or utility works whose water is discharged onto a public sewage treatment plant under a sanitation contract with nv Aquafin (the 'Vennootschap'), which concludes the contract under the supervision of the Flemish Environment Agency (VMM).","evidenceIds":["e1","e7","e10"]},"action":{"text":"Applies to Aquafin with the listed documents, agrees the timetable before the discharge, signs the contract proposal in time and reports the actual start and end of the discharge within 48 hours of each.","evidenceIds":["e7","e8","e5","e9","e4"]},"conditions":[{"text":"A sanitation contract is concluded at the operator's own request, or because the discharge or environmental permit imposes it as a special condition. It covers waste water from normal business activities named in the permit, or from dewatering for which the Vennootschap gave written consent under VLAREM II art. 5.53.6.1.1, § 2; the discharge may be permanent or temporary but always takes place during a period fixed in advance and is not the result of a calamity.","evidenceIds":["e10","e11","e12"]},{"text":"The contracted waste water is not from household activities, is discharged into a public sewer connected to an operational public treatment plant (or directly into such a plant through a supply pipe, or into a sewer whose connection is planned in the zoning plan), and is covered by a permit or by the Vennootschap's written consent for discharging dewatering water. The contract contains at least the notification procedure for the discharge, a timetable of the planned discharge and, for dewatering, how the fee V is calculated.","evidenceIds":["e13","e14","e15","e16"]},{"text":"'Bronbemaling' is dewatering technically needed to carry out building works or to lay public utilities, as in sub-rubric 53.2 of the classification list; standard contracts exist for it, and its contract includes how the fee V is calculated.","evidenceIds":["e1","e2","e3"]},{"text":"The application contains at least: name, address, telephone number and, where applicable, VAT details of the operator; location, estimated flow and make and serial number of the flow meters; start and end date; the acknowledgement of the dewatering notification.","evidenceIds":["e8"]},{"text":"In VLAREM II as it reads since 8 April 2025, subsection 5.53.6.1 applies to sub-rubric 53.2 dewatering, and dewatering water above 10 m³ per hour may be discharged into a public sewer connected to a treatment plant only with the express consent of that plant's operator.","evidenceIds":["e17","e18"]}],"exceptions":[{"text":"None stated, but the contract is void by law if the discharge starts without a valid timetable; the termination fee remains due.","evidenceIds":["e6"]}],"timing":[{"text":"The timetable is drawn up with Aquafin before the discharge; for dewatering the start and end dates may be indicative, and Aquafin is told the actual start and end at the latest 48 hours after each.","evidenceIds":["e4","e5"]},{"text":"The operator signs the contract proposal and returns it to Aquafin within 28 days of receiving it, on pain of nullity.","evidenceIds":["e9"]}],"quantities":[{"text":"Sub-rubric 53.2 (annex 1, version from 3 November 2026, Codex article version 1553171): a net pumped volume per IIOA of at most 30,000 m³ is class 3 (notification); more than 30,000 up to 180,000 m³ is class 3 where the water table is lowered to at most 4 m below ground level and at most 1,000 m³ a day is pumped, otherwise class 2; more than 180,000 m³ is class 1. Outside protection zone type III, dewatering technically needed for works or utilities of less than 1,000 m³ a day and less than 10,000 m³ a year, lowering the water table to at most 4 m below ground level during at most 14 days after the start, is not classified.","evidenceIds":["e19","e20","e21","e22"]}],"limitations":["Phase-2 follow-up of research batch P1-077 (rb-b40045c2fd9392c3225dc356), 9 December 2026, written from texts archived after the batch's first pass; see docs/legal-knowledge/research-results/p1-077.md.","Source: flemish-sewage-plant-discharge-decree-2014 (Codex Vlaanderen WetgevingDocument 1023994, numac 2014035342), archived from Codex on 9 December 2026. Codex shows arts. 6, 10 and 25 in versions from 19 April 2014 and arts. 1, 9 and 22 in versions from 1 January 2019, with no future version. A consolidation is not the Official Gazette: the Gazette texts were not read. Art. 2.6.2.1 of the integral water policy decree is quoted from flemish-integral-water-policy-decree-2018-codified (Codex Vlaanderen WetgevingDocument 1030008, the decree of 18 July 2003 as coordinated on 15 June 2018, numac 201815130), in its version from 23 January 2023 with no end date when saved on 10 December 2026; this too is a consolidation. VLAREM II arts. 5.53.6.1.1 and 5.53.6.1.3 are quoted from flemish-vlarem-ii-1995 (versions from 8 April 2025) and rubric 53 from flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 (version from 3 November 2026 to 25 September 2027). The industrial emissions decree of 1 October 2026 (art. 41, 198° to 200°) changed in rubric 53 only sub-rubric 53.3 (a cross-reference), 53.9 (repealed) and 53.11 (column 6), not the exceptions or sub-rubric 53.2; the next version, from 26 September 2027 (flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26), changes only sub-rubric 53.3 and leaves the rubric 53 exceptions and sub-rubric 53.2 quoted here word for word the same.","Cross-reference conflict, unsettled (documentation only). Art. 2.6.2.1 §§ 1 and 2 (version from 23 January 2023) tie the dewatering contract to a written consent of the Vennootschap given 'overeenkomstig artikel 5.53.6.1.1, §2' of VLAREM II. Since 8 April 2025 art. 5.53.6.1.1 has a single paragraph, the scope sentence, and no § 2; the consent rule now in VLAREM II is art. 5.53.6.1.3, § 5, second subparagraph, which requires the express consent of the treatment plant's operator for more than 10 m³ per hour discharged into a public sewer connected to a treatment plant. Reading A: the decree's reference is to be read as pointing to that successor rule, so a dewatering contract covers water discharged with the plant operator's consent (in practice above 10 m³ per hour). Reading B: the reference points to a paragraph that no longer exists, so for dewatering the contract rests only on the operator's request or a permit condition (§ 1, first subparagraph) and the permit route of § 2, 3°. The saved texts do not settle which applies, and the wording of no earlier version of art. 5.53.6.1.1 is archived: the saved decree of 23 December 2011 (flemish-environment-technical-update-decree-2011-12-23, art. 136, passage p-7dbbf3ce0b9ecd5981b701fa) repeals § 1 of that article from 31 March 2012, which shows that the article then had more than one paragraph but not what § 2 said; neither reading is chosen here. It is documentation only because no Flie behaviour depends on it: the contract reference and the 48-hour reminder are office data. Which dewatering discharges need a contract in practice is for the company to confirm with Aquafin. The dewatering notification itself (rubric 53.2) and the general dewatering discharge rules of VLAREM II (see lk-5875fe4f and lk-c6609597) are separate. The acknowledgement of the notification required by art. 22 exists only for class 3 dewatering; for class 2 or 1 dewatering there is a permit instead, and dewatering not classified under exception d. has neither; what such an application includes instead is not stated in the passages. Who is the 'exploitant' of site dewatering (the contractor, the developer or the client) is not settled by the passages.","Art. 10 reads 'de start ende beëindiging' (sic); the quote keeps the source spelling. The 48-hour period is counted from the actual start and the actual end; calendar or working hours are not specified.","For Flie: a site with dewatering could carry, as office data, the contract reference and a reminder to report the actual start and end to Aquafin within 48 hours, off by default under Company choices; Flie must not send the report or claim it was made unless the company records it.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-633ae558-f6a1-421a-8aae-fd88e967efba

- inputSha256: `fd401a991b876835451070eeefb86a2fb6f1b0ad44748adc46c84e380420bc84`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-64ee1fc6d2c7fc15b63a0f65 (context), flemish-permit-government-decree-2015/p-b447d78815d982366734fd74 (cited), flemish-permit-government-decree-2015/p-f131e4fc86b254a6fdbb8b5b (context), flemish-permit-government-decree-2015/p-15669fa538a338555791d202 (context), flemish-permit-government-decree-2015/p-5d6a793a0a30eb1b8fd9f09b (cited), flemish-permit-government-decree-2015/p-3969f3eee05d7e7949b87027 (context), flemish-permit-government-decree-2015/p-c51c4419d192d22f7de07ed5 (cited), flemish-permit-government-decree-2015/p-52fbbefb001f5f7a602c288b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-633ae558-f6a1-421a-8aae-fd88e967efba","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, art. 23, § 1 (version from 23 October 2020): before the public inquiry the municipality sends the notice text to the owners of parcels within 100 m of a class 1 classified installation, and to owners of adjacent parcels for class 2 installations, for urban-planning works or parcelling on parcels with a cadastral number and for retail activities (adjacent owners by secure delivery), except for line infrastructure and adjustments of parcelling permits; with combined notices the widest applies","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b447d78815d982366734fd74","versionId":"1406272","versionStart":"2020-10-23","quote":"§ 1. Als de vergunningsaanvraag betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit van de eerste klasse, brengt de gemeente de eigenaars van de percelen op de hoogte als hun gebouwen of percelen in een straal van 100 meter liggen rond :"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b447d78815d982366734fd74","versionId":"1406272","versionStart":"2020-10-23","quote":"Als de vergunningsaanvraag betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit van de tweede klasse, stelt de gemeente de eigenaars van de aanpalende percelen in kennis van het openbaar onderzoek."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b447d78815d982366734fd74","versionId":"1406272","versionStart":"2020-10-23","quote":"Als de vergunningsaanvraag betrekking heeft op stedenbouwkundige handelingen op een perceel met een kadastraal nummer of het verkavelen van gronden met een kadastraal nummer of kleinhandelsactiviteiten, stelt de gemeente de eigenaars van de aanpalende percelen in kennis tenzij de vergunningsaanvraag betrekking heeft op :\n1° lijninfrastructuren en aanhorigheden;"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b447d78815d982366734fd74","versionId":"1406272","versionStart":"2020-10-23","quote":"De inkennisstelling, vermeld in het eerste, tweede en derde lid, gebeurt door de tekst, vermeld in artikel 18, voor de aanvang van het openbaar onderzoek te bezorgen op volgende wijze :\n1° bij beveiligde zending voor wat betreft de eigenaars van aanpalende percelen;\n2° bij gewone of beveiligde zending in de andere gevallen."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b447d78815d982366734fd74","versionId":"1406272","versionStart":"2020-10-23","quote":"In het tweede, derde en vierde lid wordt verstaan onder aanpalend perceel : een perceel met kadastraal nummer dat op minstens één punt grenst aan de plaats waar het voorwerp van de vergunningsaanvraag zal worden uitgevoerd of aan percelen in eigendom van de vergunningsaanvrager, die palen aan die plaats."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b447d78815d982366734fd74","versionId":"1406272","versionStart":"2020-10-23","quote":"Bij een combinatie van kennisgevingen als vermeld in het eerste, tweede of derde lid, geldt de ruimste kennisgeving."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b447d78815d982366734fd74","versionId":"1406272","versionStart":"2020-10-23","quote":"2° de bijstelling van de omgevingsvergunning voor het verkavelen van gronden. In dat geval gebeurt de individuele kennisgeving overeenkomstig artikel 85 of artikel 86 van het decreet van 25 april 2014."},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-5d6a793a0a30eb1b8fd9f09b","versionId":"1283631","versionStart":"2017-02-23","quote":"In afwijking van het derde lid wordt een vergunningsaanvraag voor projecten of voor veranderingen aan projecten die uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten omvatten, bekendgemaakt door :\n1° de publicatie op de website van de bevoegde overheid, conform artikel 21;\n2° in voorkomend geval, de publicatie in een dag- of weekblad, conform artikel 22;\n3° de analoge of digitale terinzagelegging van de vergunningsaanvraag in :\na) het gemeentehuis in geval van uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten in één gemeente, conform artikel 24;\nb) het provinciehuis van de provincie of provincies waar het voorwerp van de vergunningsaanvraag voor bovengemeentelijke mobiele of verplaatsbare projecten uitgevoerd zal worden, conform artikel 24;\n4° in voorkomend geval, een informatievergadering, conform artikel 25."},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c51c4419d192d22f7de07ed5","versionId":"1406272","versionStart":"2020-10-23","quote":"§ 3. De gemeente zoekt de namen en adressen van de eigenaars en de haar gekende gebruikers op."}],"actor":{"text":"The municipality where the project will be carried out.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Sends the public-inquiry notice text (art. 18) to the owners concerned before the inquiry starts: adjacent owners by secure delivery, others by ordinary or secure delivery.","evidenceIds":["e4"]},"conditions":[{"text":"Class 1 classified installation or activity: owners of buildings or parcels within a 100 m radius of the parcel boundaries (or of the outer limits where there is no cadastral number).","evidenceIds":["e1"]},{"text":"Class 2 classified installation or activity: owners of adjacent parcels (second paragraph).","evidenceIds":["e2"]},{"text":"Urban-planning works on a parcel with a cadastral number, parcelling of land with a cadastral number, or retail activities: owners of adjacent parcels (third paragraph). The text attaches 'met een kadastraal nummer' to the works and to the parcelling; retail activities are listed separately.","evidenceIds":["e3"]},{"text":"An adjacent parcel is a cadastral parcel touching at least at one point the place of the project or parcels of the applicant that border that place.","evidenceIds":["e5"]},{"text":"The municipality looks up the names and addresses of the owners and of the users known to it (§ 3).","evidenceIds":["e9"]}],"exceptions":[{"text":"No adjacent-owner notice under the third paragraph for line infrastructure and its appurtenances, nor for adjustments of parcelling permits (those follow arts. 85 or 86 of the decree of 25 April 2014).","evidenceIds":["e3","e7"]},{"text":"Art. 16, fourth paragraph: an application for a project, or a change to a project, consisting exclusively of mobile or movable installations or activities is announced by the competent authority's website, where applicable a newspaper, inspection at the town hall or provincial house and where applicable an information meeting; individual notice under art. 23 is not among those means.","evidenceIds":["e8"]}],"timing":[{"text":"The notice is sent before the start of the public inquiry.","evidenceIds":["e4"]}],"quantities":[{"text":"Radius of 100 m for class 1 installations; where several notices combine, the widest applies.","evidenceIds":["e1","e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 23 is shown in its version from 23 October 2020. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","This is a duty of the municipality, not of the applicant or contractor; art. 18 (content of the notice text) was read. Art. 23, § 2 (notice to the beneficiaries of easements or contractual land-use obligations named in a parcelling application) is not covered.","LR5 improvement 2026-12-23: separated the class 2 and the third-paragraph cases and corrected the title and condition, which read the cadastral-number qualifier as applying to retail activities, after the INITIAL_REVIEW finding of chatgpt-20261220-1724-lr7c-f93b; added art. 16, fourth paragraph (no individual notice for exclusively mobile or movable projects) and art. 23, § 3, after the finding of claude-w25-rev-a.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-6645c996-0e5a-4644-8094-ac2d6e36945d

- inputSha256: `49d11f938c55a82d1497ff07797a9b6306c86de0f2e039aa5aa3bd77ca2097d6`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-15669fa538a338555791d202 (context), flemish-permit-government-decree-2015/p-5d6a793a0a30eb1b8fd9f09b (cited), flemish-permit-government-decree-2015/p-3969f3eee05d7e7949b87027 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6645c996-0e5a-4644-8094-ac2d6e36945d","kind":"deadline","title":"Flemish Environmental Permit Government Decree 2015, art. 16 (version from 23 February 2017): where a public inquiry must be held it lasts thirty days and starts within ten days after the application is declared admissible and complete (or after a decision to hold a new inquiry); without such a declaration the ten days run from the fortieth day after filing; the application is announced by a poster on the site (art. 20), the municipal website (art. 21), where applicable a newspaper (art. 22) and individual notice (art. 23), inspection at the town hall (art. 24) and where applicable an information meeting (art. 25)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-5d6a793a0a30eb1b8fd9f09b","versionId":"1283631","versionStart":"2017-02-23","quote":"Als een openbaar onderzoek moet worden gehouden, duurt dat onderzoek dertig dagen en begint het binnen de periode van tien dagen :\n1° na de datum waarop de vergunningsaanvraag ontvankelijk en volledig is verklaard in geval van een eerste openbaar onderzoek in eerste aanleg;\n2° in voorkomend geval, na de datum van de beslissing van de bevoegde overheid om een openbaar onderzoek te organiseren naar aanleiding van de toepassing van een administratieve lus of een wijziging van de vergunningsaanvraag."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-5d6a793a0a30eb1b8fd9f09b","versionId":"1283631","versionStart":"2017-02-23","quote":"Bij gebrek aan een ontvankelijk- en volledigverklaring begint de termijn van tien dagen, vermeld in het eerste lid, 1°, te lopen op de veertigste dag na de indiening van de vergunningsaanvraag."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-5d6a793a0a30eb1b8fd9f09b","versionId":"1283631","versionStart":"2017-02-23","quote":"De vergunningsaanvraag wordt bekendgemaakt door :\n1° de aanplakking van een affiche op de plaats waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 20;\n2° de publicatie op de website van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 21;\n3° in voorkomend geval, de publicatie in een dag- of weekblad, conform artikel 22;\n4° in voorkomend geval, de individuele kennisgeving, conform artikel 23;\n5° de analoge of digitale terinzagelegging van de vergunningsaanvraag in het gemeentehuis van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 24;\n6° in voorkomend geval, een informatievergadering, conform artikel 25."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-5d6a793a0a30eb1b8fd9f09b","versionId":"1283631","versionStart":"2017-02-23","quote":"In afwijking van het derde lid wordt een vergunningsaanvraag voor projecten of voor veranderingen aan projecten die uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten omvatten, bekendgemaakt door :\n1° de publicatie op de website van de bevoegde overheid, conform artikel 21;\n2° in voorkomend geval, de publicatie in een dag- of weekblad, conform artikel 22;\n3° de analoge of digitale terinzagelegging van de vergunningsaanvraag in :\na) het gemeentehuis in geval van uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten in één gemeente, conform artikel 24;\nb) het provinciehuis van de provincie of provincies waar het voorwerp van de vergunningsaanvraag voor bovengemeentelijke mobiele of verplaatsbare projecten uitgevoerd zal worden, conform artikel 24;\n4° in voorkomend geval, een informatievergadering, conform artikel 25."}],"actor":{"text":"The competent authority and the municipality handling an environmental permit application that needs a public inquiry, and the applicant on whose project site the poster hangs. Art. 16 itself names no actor; see the limitation on art. 20.","evidenceIds":["e1","e3"]},"action":{"text":"Hold a thirty-day public inquiry, announced by a poster at the place of the project, the municipal website, inspection at the town hall and, where applicable, a newspaper, individual notice and an information meeting.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Applies where a public inquiry must be held (the ordinary procedure).","evidenceIds":["e1"]}],"exceptions":[{"text":"Projects or changes to projects consisting exclusively of mobile or movable installations or activities are announced, by way of derogation from the third paragraph, by the competent authority's website, where applicable a newspaper, inspection at the town hall (one municipality) or the provincial house (supra-municipal) and where applicable an information meeting; neither a poster on site nor individual notice is listed.","evidenceIds":["e4"]}],"timing":[{"text":"The inquiry lasts thirty days and starts within ten days after the admissibility and completeness declaration (first inquiry in first instance) or after the decision to hold a new inquiry after an administrative loop or a change of the application.","evidenceIds":["e1"]},{"text":"Without an admissibility and completeness declaration, the ten-day period of the first paragraph, 1° (first inquiry in first instance), starts on the fortieth day after the application was filed.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 16 is shown in its version from 23 February 2017. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Arts. 21 to 25 (website, newspaper, individual notice, inspection and information meeting) were only partly read. Art. 20 was read at review: the applicant puts up the poster at the latest on the day before the inquiry starts and tells the municipality the start date. That rule is the subject of proposition lk-094b16cf-3765-4d54-9197-718ba89652df and is not quoted here.","LR5 improvement 2026-12-23: the exception for exclusively mobile or movable projects now also states that individual notice is not listed and names the provincial house, and the fortieth-day rule is tied to the first paragraph, 1°, after the INITIAL_REVIEW finding of chatgpt-20261220-1724-lr7c-f93b.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-78d679ee-5d26-4dcc-a22a-b043401cb703

- inputSha256: `da6a0e8bff37e0183d98123852d0a27d21b2695ed07e3a8dcfbb0c78881e7877`
- dependencyDigests: `{"lk-16f9c461-c017-4f9c-95de-f48eee389a6e": "f04d858a8e4912d59e72ec51ef3722363d945b3dc4978674f29d7ab2b582ca78"}`
- passages: flemish-permit-government-decree-2015/p-b033d1d21b53676655cc739a (context), flemish-permit-government-decree-2015/p-e66cd6e0167741ef6015116b (cited), flemish-permit-government-decree-2015/p-e39d50677352962150c226ee (context), flemish-permit-government-decree-2015/p-8349a9db556a545c61a388ae (context), flemish-permit-government-decree-2015/p-5701eba84a2f7c2c8cbd1188 (cited), flemish-permit-government-decree-2015/p-432c1e8ea46fc1ea03c6928a (context), flemish-permit-government-decree-2015/p-210d1e485da16de9934cc604 (context), flemish-permit-government-decree-2015/p-c9e3c6766e6d8eddb339fbed (cited), flemish-permit-government-decree-2015/p-aaaf6ce63de61d159d3d2665 (cited), flemish-permit-government-decree-2015/p-a2f9df86f592152890c7f7ef (context), flemish-permit-government-decree-2015/p-fbd9b40a36d01bb02e624818 (context), flemish-permit-government-decree-2015/p-b3f44cc1262a6736cc25673b (cited), flemish-permit-government-decree-2015/p-bc73f0c32978fcf91bbbb400 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78d679ee-5d26-4dcc-a22a-b043401cb703","kind":"reference","title":"Flemish Environmental Permit Government Decree 2015, art. 97, § 1 (version from 23 October 2020) and annex 4 (form OV-04-191001, version from 24 September 2021): the operator to whom an environmental permit for the operation of a classified installation or activity is transferred notifies the transfer before it takes place, by secure delivery, to the authority competent for the project before the transfer, using the annex 4 form and the addenda it designates; the form covers the transfer of an environmental licence or of such a permit, states that a mere change of the operator's name is not a transfer and need not be notified, has signature parts for the previous and the new operator, and requires the structured fields the omgevingsloket offers to be filled in","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e66cd6e0167741ef6015116b","versionId":"1433962","versionStart":"2021-09-24","quote":"Melding van de overdracht van een vergunning voor de exploitatie van een ingedeelde inrichting of activiteit"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e66cd6e0167741ef6015116b","versionId":"1433962","versionStart":"2021-09-24","quote":"U kunt met dit formulier een melding indienen van:\n- de overdracht van een milieuvergunning;\n- de overdracht van een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit.\nEen loutere naamsverandering van een exploitant is geen overdracht en moet dus niet gemeld worden."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e66cd6e0167741ef6015116b","versionId":"1433962","versionStart":"2021-09-24","quote":"Als het omgevingsloket bij specifieke vragen alleen de mogelijkheid biedt om gestructureerde velden in te vullen, bent u verplicht die velden in te vullen. U mag die informatie niet elders opladen."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-5701eba84a2f7c2c8cbd1188","versionId":"1433962","versionStart":"2021-09-24","quote":"Als er een dossiertaks betaald moet worden, voegt u het betalingsbewijs als bijlage F2 bij dit formulier."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e66cd6e0167741ef6015116b","versionId":"1433962","versionStart":"2021-09-24","quote":"OV-04-191001"},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c9e3c6766e6d8eddb339fbed","versionId":"1433962","versionStart":"2021-09-24","quote":"7. Ondertekening door de vorige exploitant"},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-aaaf6ce63de61d159d3d2665","versionId":"1433962","versionStart":"2021-09-24","quote":"8. Ondertekening door de nieuwe exploitant"},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b3f44cc1262a6736cc25673b","versionId":"1406298","versionStart":"2020-10-23","quote":"§ 1. De overdracht van een omgevingsvergunning wat betreft de exploitatie van een ingedeelde inrichting of activiteit, vermeld in artikel 79 van het decreet van 25 april 2014, wordt door de exploitant aan wie de omgevingsvergunning wordt overgedragen, voorafgaand aan de overdracht met een beveiligde zending gemeld aan de overheid die bevoegd is voor het project vóór de overdracht conform artikel 15 van het decreet van 25 april 2014.\nDe exploitant gebruikt hiertoe :\n1° het formulier, opgenomen in bijlage 4, die bij dit besluit is gevoegd;\n2° de in het formulier aangewezen addenda uit de addenda-bibliotheek die is opgenomen in bijlage 2, die bij dit besluit is gevoegd.\nDe melding omvat de gegevens die als verplicht in te vullen of bij te voegen voorgeschreven zijn in het formulier en de desbetreffende addenda."}],"actor":{"text":"The operator to whom the permit is transferred notifies the transfer (art. 97, § 1); the form has signature parts for the previous and for the new operator.","evidenceIds":["e8","e6","e7"]},"action":{"text":"Notifies the transfer, before it takes place, to the authority competent for the project before the transfer, using form OV-04-191001 (annex 4) and the addenda the form designates, with the data the form marks as mandatory, and fills in the structured fields the omgevingsloket offers.","evidenceIds":["e8","e1","e5","e2","e3"]},"conditions":[{"text":"If a file fee (dossiertaks) is due, proof of payment is attached as annex F2.","evidenceIds":["e4"]}],"exceptions":[{"text":"The form's explanatory text states that a mere change of the operator's name is not a transfer and need not be notified.","evidenceIds":["e2"]}],"timing":[{"text":"Before the transfer (voorafgaand aan de overdracht).","evidenceIds":["e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); annex 4 (form OV-04-191001) is shown in its version from 24 September 2021. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Art. 97, § 1 was read in its version from 23 October 2020; it implements art. 79 of the decree of 25 April 2014 (lk-16f9c461-c017-4f9c-95de-f48eee389a6e). Art. 97, § 1 says secure delivery, while art. 153/1 (version from 3 November 2020) requires notifications to be filed digitally and art. 147, 7°, names the notification procedure of arts. 97 and 98 among the procedures on the exchange platform; how these provisions combine for a transfer notification is not settled here. The effect of the notification and whether a dossier fee is due were not checked.","The statement about name changes and the structured-fields instruction are the form's explanatory text; how the name-change statement applies to a change of legal form, merger or sale of a business was not examined.","LR5 improvement 2026-12-23: the actor and timing now follow art. 97, § 1 (the transferee operator notifies before the transfer, to the authority competent before it) instead of being inferred from the form's two signature parts, after the INITIAL_REVIEW findings of claude-w25-rev-a, claude-w25-rev-b and chatgpt-20261220-1724-lr7c-f93b; the name-change statement and structured-fields instruction are labelled as form text.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-16f9c461-c017-4f9c-95de-f48eee389a6e","evidenceIds":["e8"],"note":"Art. 97, § 1 governs the notification of the transfer 'vermeld in artikel 79 van het decreet van 25 april 2014', recorded in the target."}]}
```

## lk-8a055ea1-2ee8-48ae-8c96-f060c69b3ba8

- inputSha256: `8734073521e3af2c4ba9b95f01eac4a7c15eea470277bbe770aae648136c0c8c`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-2049b53d8cd3f5477dfc1d31 (context), flemish-permit-government-decree-2015/p-05e9afb5583136f27dcc912b (cited), flemish-permit-government-decree-2015/p-550ecbbf195299025ac43477 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8a055ea1-2ee8-48ae-8c96-f060c69b3ba8","kind":"obligation","title":"Omgevingsvergunningsbesluit addendum B25 (rainwater and surface water, version from 1 December 2025): an application or notification states whether the project lies in a flood-prone area and how that is taken into account, and whether it concerns works in a watercourse bed without authorisation or within the five-metre easement zone along an unnavigable watercourse; detailed plans are then added to obtain the watercourse manager's authorisation or advice, and under the notification procedure no authorisation can be obtained, so a separate request to the watercourse manager is needed","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-05e9afb5583136f27dcc912b","versionId":"1534814","versionStart":"2025-12-01","quote":"1 Ligt het project in een overstromingsgevoelig gebied?\nU kunt dit nagaan op www.waterinfo.be/informatieplicht.\nja. Motiveer op welke wijze daarmee rekening is gehouden.\nMogelijke maatregelen zijn overstromingsveilig bouwen en het gebruiken van aangepaste machines en opslaglocaties."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-05e9afb5583136f27dcc912b","versionId":"1534814","versionStart":"2025-12-01","quote":"2 Heeft de aanvraag betrekking op werken aan de bedding van de waterloop waarvoor nog geen machtiging is verkregen of op werken binnen de vijf meter erfdienstbaarheidszone langs een onbevaarbare waterloop?"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-05e9afb5583136f27dcc912b","versionId":"1534814","versionStart":"2025-12-01","quote":"ja. Voeg bij dit formulier detailplannen van de werken om de noodzakelijke machtiging of het advies van de waterloopbeheerder te verkrijgen. U kan geen machtiging verkrijgen als de meldingsprocedure wordt gevolgd. In dat geval dient u bijkomend een aparte vraag tot machtiging te stellen aan de waterloopbeheerder."}],"actor":{"text":"Applicant or notifier of urban-development works or a classified activity near a watercourse or in a flood-prone area.","evidenceIds":["e1","e2"]},"action":{"text":"States the flood-prone status with the measures taken, and for works in a watercourse bed or within 5 m of an unnavigable watercourse adds detailed plans for the watercourse manager's authorisation or advice.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Works in the bed of a watercourse without authorisation yet, or within the 5 m easement zone along an unnavigable watercourse.","evidenceIds":["e2"]},{"text":"The form adds that no authorisation can be obtained when the notification procedure is followed; a separate request for authorisation must then be made to the watercourse manager.","evidenceIds":["e3"]}],"quantities":[{"text":"5 m easement zone along unnavigable watercourses.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 1 December 2025. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The Act of 28 December 1967 on unnavigable watercourses is archived (flemish-unnavigable-watercourses-act-1967-12-28) and was read in part, not quoted: art. 12, § 1 (version from 20 July 2024) requires persons other than the competent water manager to obtain the water manager's authorisation before carrying out works on, over or under the watercourse, and a favourable advice of the water manager on an application for an environmental permit for urban-planning works or parcelling counts as authorisation if its conditions are imposed in the permit; art. 17 (version from 29 June 2019) refers to a strip of five metres from the end of the bank zone within which no compensation is due for passage and for depositing cuttings and harmless dredgings. Whether the form's 'five-metre easement zone' rests on art. 17 or on other provisions (including the Water Code) was not established.","For Flie, a site flag 'works within 5 m of a watercourse' could remind the office to check that the client holds the authorisation; Flie must not treat that flag as proof that one exists.","LR5 improvement 2026-12-23: the notification-procedure statement moved from exceptions to conditions, as it adds a separate request rather than excepting the duty (finding of claude-w25-rev-a), and the limitation on the 1967 Act now says what its arts. 12 and 17 provide (finding of claude-w25-rev-b). The record still joins two form questions with different triggers (flood-prone area; watercourse works); the split proposed by claude-w25-rev-b was not made in this improvement.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-8dbbfd3e-71cb-4330-a390-60f34ddc052d

- inputSha256: `018abe480233539cbee6340ee27e88d06d381eb5012704fd80b2984b55c3d631`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-05ade4ed7b0d7b82fbaef4da (context), flemish-permit-government-decree-2015/p-e4438a8473343096bd3cbd7d (cited), flemish-permit-government-decree-2015/p-4a11852eb9cc7740cdedcb95 (cited), flemish-permit-government-decree-2015/p-d5895503adb930932c41a466 (cited), flemish-permit-government-decree-2015/p-d4ae9971ef48fb225f0c9888 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8dbbfd3e-71cb-4330-a390-60f34ddc052d","kind":"reference","title":"Flemish Environmental Permit Government Decree 2015, art. 48, §§ 1-2 (version from 1 December 2025): a decision on a permit application contains at least the application date and, where applicable, the date the appeal was filed, the location, the applicant's or operator's name and address (with installation number and, where applicable, enterprise number), references to advice and objections, where an OVR was drawn up a reference to its approval and how it was dealt with, where a project-MER was drawn up the reasoned conclusion, the mitigation measures and, where applicable, monitoring procedures, the reasoning, where applicable the permit duration, a reference to the lapse periods of arts. 99, 101, 102 and 103 of the decree of 25 April 2014, the conditions and charges (a reference sufficing for general and sectoral environmental conditions and for an authorised derogation), project phases with reference moments, how to appeal, and for changes to classified installations an updated permit situation listing permitted rubrics, maximum capacity and the special environmental conditions that still have effect","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e4438a8473343096bd3cbd7d","versionId":"1533856","versionStart":"2025-12-01","quote":"§ 1. De beslissing over de vergunningsaanvraag bevat ten minste de volgende gegevens :\n1° de datum van de vergunningsaanvraag en, in voorkomend geval, de datum van de indiening van het beroep;\n2° de ligging van het voorwerp van de vergunningsaanvraag;\n3° de naam en het adres van de aanvrager of exploitant;\n3° /1 met betrekking tot de ingedeelde inrichting of activiteit, het inrichtingsnummer en in voorkomend geval het ondernemingsnummer van de exploitant;"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e4438a8473343096bd3cbd7d","versionId":"1533856","versionStart":"2025-12-01","quote":"8° in voorkomend geval, de duur van de vergunning en de reden daarvoor;\n9° in geval van vergunning, een verwijzing naar de termijnen, vermeld in artikel 99 en 101, respectievelijk 102 en 103 van het decreet van 25 april 2014;"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e4438a8473343096bd3cbd7d","versionId":"1533856","versionStart":"2025-12-01","quote":"10° in voorkomend geval, de voorwaarden en lasten die verbonden worden aan de omgevingsvergunning."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e4438a8473343096bd3cbd7d","versionId":"1533856","versionStart":"2025-12-01","quote":"11° in voorkomend geval, de verschillende fasen of onderdelen van een project met eventueel daarbij behorende referentiemomenten;\n12° de geactualiseerde vergunningssituatie op het vlak van de exploitatie van de ingedeelde inrichtingen of activiteiten als de omgevingsvergunning betrekking heeft op de verandering van de exploitatie van een ingedeelde inrichting of activiteit;"},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-d5895503adb930932c41a466","versionId":"1533856","versionStart":"2025-12-01","quote":"§ 2. De geactualiseerde vergunningssituatie van het project, vermeld in paragraaf 1, 12°, omvat de volgende onderdelen :\n1° alle vergunde of gemelde indelingsrubrieken van ingedeelde inrichtingen of activiteiten die deel uitmaken van het project;\n2° in voorkomend geval, de capaciteit die of het vermogen dat maximaal toegestaan is voor de indelingsrubriek waaronder de ingedeelde inrichting of activiteit valt;\n3° een opsomming van de bijzondere milieuvoorwaarden die al van toepassing zijn of dan worden opgelegd, met uitzondering van de bijzondere milieuvoorwaarden die als gevolg van hun tijdelijke karakter, van een veranderde exploitatie of van een wettelijke of reglementaire bepaling geen uitwerking meer hebben."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e4438a8473343096bd3cbd7d","versionId":"1533856","versionStart":"2025-12-01","quote":"7° een motivering van de beslissing, onder meer rekening houdend met :\na) in voorkomend geval, de beoordelingsgronden, vastgesteld bij of krachtens de decreten, vermeld in artikel 3, tweede lid, van het decreet van 25 april 2014;\nb) in voorkomend geval, het ondeelbare karakter van de beslissing omdat meerdere vergunningsplichtige aspecten onlosmakelijk met elkaar verbonden zijn;"},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-4a11852eb9cc7740cdedcb95","versionId":"1533856","versionStart":"2025-12-01","quote":"13° de mogelijkheid en de modaliteiten van beroep tegen de genomen beslissing."},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e4438a8473343096bd3cbd7d","versionId":"1533856","versionStart":"2025-12-01","quote":"4° in voorkomend geval, een verwijzing naar de adviezen die de adviesinstanties, vermeld in artikel 35, 37, 38/1 of 38/3, het adviserend schepencollege en, in voorkomend geval, de POVC of de GOVC hebben uitgebracht in de aanleg in kwestie, en de wijze waarop daarmee is omgegaan;"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e4438a8473343096bd3cbd7d","versionId":"1533856","versionStart":"2025-12-01","quote":"6° in voorkomend geval, een verwijzing naar de aard van de standpunten, opmerkingen en bezwaren die zijn ingediend tijdens het openbaar onderzoek in de aanleg in kwestie, en de wijze waarop daarmee werd omgegaan;"},{"id":"e10","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e4438a8473343096bd3cbd7d","versionId":"1533856","versionStart":"2025-12-01","quote":"5° als een OVR is opgemaakt: een verwijzing naar de beslissing over de goedkeuring van het OVR en de wijze waarop met het OVR is omgegaan;"},{"id":"e11","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e4438a8473343096bd3cbd7d","versionId":"1533856","versionStart":"2025-12-01","quote":"5° /1 als een project-MER is opgemaakt:\na) de gemotiveerde conclusie van de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014, over de aanzienlijke effecten van het project op het milieu. Bij het nemen van de gemotiveerde conclusie wordt rekening gehouden met de resultaten van het onderzoek van het VECM, vermeld in artikel 4.4.7, §3, van het DABM en met de adviezen, standpunten, opmerkingen en bezwaren die zijn uitgebracht in het kader van de gevolgde vergunningsprocedure;\nb) een beschrijving van alle kenmerken van het project of de geplande maatregelen om aanzienlijke nadelige effecten op het milieu te vermijden, te voorkomen of te beperken en, indien mogelijk, te compenseren en, in voorkomend geval, monitoringsmaatregelen;\nc) in voorkomend geval de vaststelling van de procedures voor de monitoring van de aanzienlijke nadelige milieueffecten die door de aanvrager uitgevoerd moeten worden, als er op basis van andere wetgeving geen andere monitoringsregeling is vastgesteld."},{"id":"e12","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e4438a8473343096bd3cbd7d","versionId":"1533856","versionStart":"2025-12-01","quote":"In geval van algemene en sectorale milieuvoorwaarden kan conform artikel 33, 47 of 66, § 4, van het decreet van 25 april 2014 volstaan worden met een verwijzing daarnaar. Als een afwijking van de algemene en sectorale milieuvoorwaarden is toegestaan met toepassing van artikel 5.4.8 van het DABM, kan volstaan worden met een verwijzing naar die afwijking en de voorwaarden waaronder ze is verleend;"}],"actor":{"text":"The competent authority deciding on an environmental permit application.","evidenceIds":["e1"]},"action":{"text":"Includes at least the listed data in the decision, including references to the permit's lapse periods, the conditions and charges, how to appeal and, where applicable, phases and the updated permit situation.","evidenceIds":["e1","e2","e3","e4","e7"]},"conditions":[{"text":"The reference to the lapse periods (arts. 99 and 101, respectively 102 and 103, of the decree of 25 April 2014) is required when a permit is granted.","evidenceIds":["e2"]},{"text":"The decision is reasoned (7°), taking into account, among other things, the assessment grounds and, where applicable, the indivisible character of the decision.","evidenceIds":["e6"]},{"text":"The updated permit situation is required when the permit concerns a change of the operation of a classified installation or activity; it lists all permitted or notified rubrics, where applicable the maximum permitted capacity or power, and the special environmental conditions that apply or are imposed.","evidenceIds":["e4","e5"]},{"text":"Where applicable the decision refers to the advice given and to the nature of the views, remarks and objections from the public inquiry, and says how they were dealt with (4° and 6°).","evidenceIds":["e8","e9"]},{"text":"Where an OVR (omgevingsveiligheidsrapport) was drawn up: a reference to the decision approving it and how it was dealt with (5°). Where a project-MER was drawn up: the competent authority's reasoned conclusion on the project's significant effects on the environment, a description of the features or measures to avoid, prevent, limit and if possible offset significant adverse effects and, where applicable, monitoring measures, and where applicable the procedures for monitoring to be carried out by the applicant (5°/1).","evidenceIds":["e10","e11"]},{"text":"For general and sectoral environmental conditions a reference to them suffices, and for a derogation authorised under art. 5.4.8 DABM a reference to the derogation and its conditions suffices (10°).","evidenceIds":["e3","e12"]},{"text":"The decision states the possibility of appeal against it and how to appeal (13°).","evidenceIds":["e7"]}],"timing":[{"text":"Where applicable the decision states the permit duration and the reason, and the phases or parts of a project with their reference moments.","evidenceIds":["e2","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 48 is shown in its version from 1 December 2025. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Arts. 99 to 103 of the decree of 25 April 2014 (lapse of the permit when works are not started or are interrupted) were not read; the decision refers to those periods, and no lapse period is stated here.","LR5 improvement 2026-12-23: added points 5° (OVR) and 5°/1 (project-MER), the reference rule of 10° and, in the title, the appeal filing date, the name and address and the exclusion in § 2, 3°, of special conditions that no longer have effect, after the INITIAL_REVIEW findings of chatgpt-20261220-1724-lr7c-f93b and claude-w25-rev-a.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321

- inputSha256: `3d71f030d9a0323881bcc4191e5f257ae6a33713d77525cd0043953c9fcc325e`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-c6f958634064c866f7ee5033 (cited), flemish-permit-government-decree-2015/p-18764b6c74793145d89df5de (cited), flemish-permit-government-decree-2015/p-0c67ca6956ccf0d47ef6f4fd (context), flemish-permit-government-decree-2015/p-9866069a63e559d5b7a456a5 (context), flemish-permit-government-decree-2015/p-ad48a4af4c997e9ac0b3dca8 (cited), flemish-permit-government-decree-2015/p-f502453b0b7e5f00cb55615d (context), flemish-permit-government-decree-2015/p-56635c8b4898ed410d004b82 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321","kind":"reference","title":"Omgevingsvergunningsbesluit notification form OV-07 (version from 1 December 2025) and addendum R53B (version from 3 November 2026): in a notification, dewatering of rubrics 53.1.1° (test dewatering), 53.2 (temporary dewatering) and 53.5 (permanent dewatering) and discharge of dewatering water of rubric 3.8 are described in addendum R53B and boreholes of rubric 55 in addendum R55, and only the addendum questions marked with a 3 must be answered; R53B lists which questions apply to each rubric","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-18764b6c74793145d89df5de","versionId":"1534556","versionStart":"2025-12-01","quote":"3.8 lozen van bemalingswater R53B"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-18764b6c74793145d89df5de","versionId":"1534556","versionStart":"2025-12-01","quote":"53.1.1°, 53.2, 53.5 bemalingen R53B"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-18764b6c74793145d89df5de","versionId":"1534556","versionStart":"2025-12-01","quote":"55 boringen R55"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"bij een proefbemaling (indelingsrubriek 53.1.1°): vraag 1, 2, 4, 5, 11, 12 en 13;\nbij een tijdelijke bemaling (indelingsrubriek 53.2): vraag 1, en 4 tot en met 13;\nbij een permanente bemaling (indelingsrubriek 53.5): vraag 3 tot en met 13, en 16 tot en met 18;\nbij een lozing van bemalingswater (indelingsrubriek 3.8): vraag 14 tot en met 15."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c6f958634064c866f7ee5033","versionId":"1534556","versionStart":"2025-12-01","quote":"3.5 Als de melding betrekking heeft op een of meer van de indelingsrubrieken en omschrijvingen uit de onderstaande tabel, voegt u de gegevens die gevraagd worden in het bijbehorende addendum, als bijlage bij dit formulier. U hoeft alleen de vragen te beantwoorden die gekenmerkt zijn met een 3."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"Voor de indelingsrubrieken 53.1.1°, 53.2 en 53.11.1° vult u een nettodebiet in, voor de indelingsrubriek 53.11.2° vult u bijkomend een brutodebiet in."}],"actor":{"text":"A person filing a notification with form OV-07 that concerns a dewatering, a discharge of dewatering water or a borehole. The rubric-to-addendum table quoted is that of the notification form; the permit-application form was not read.","evidenceIds":["e1","e2","e3","e5"]},"action":{"text":"Attaches addendum R53B (dewatering and dewatering-water discharge) or R55 (boreholes) and answers, of the questions R53B lists for the rubric concerned, those marked with a 3.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Addendum R53B asks for a net flow for rubrics 53.1.1°, 53.2 and 53.11.1° and additionally for a gross flow for rubric 53.11.2°.","evidenceIds":["e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 1 December 2025 (OV-07 table) and 3 November 2026 (addendum R53B). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The classification list (VLAREM I annex 1, rubrics 3.8, 53 and 55) and its class thresholds were not read here; whether a given site dewatering is classified, and in which class, was not verified.","This is a form-routing rule: it does not establish whether an activity is classified, in which class, or whether a permit or a notification is required. R53B also refers to rubrics 53.11.1° and 53.11.2° for net and gross flows (e6), which the OV-07 table does not list; how those rubrics are routed was not verified.","LR5 improvement 2026-12-23: added the OV-07 point 3.5 limit (only questions marked with a 3 are answered in a notification), restricted the actor to the notifier because the quoted table is that of the notification form, and added the form-routing limitation and the 53.11 reference, after the INITIAL_REVIEW findings of claude-w25-rev-a, claude-w25-rev-b and the chatgpt-lr7c-20261220-1725-e7b3 review.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-b3170017-b064-48d7-94f1-e17330faafda

- inputSha256: `9a714c2cd18520393d80a6c4a75ca251a90eda030a368b975f6330c7edf9f583`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-0b10f6680b331fa6ea4ad361 (context), flemish-rainwater-decree-2023/p-4dc82e955b7e7db11736821e (cited), flemish-rainwater-decree-2023/p-8faf2910091eda98ca68b45c (cited), flemish-rainwater-decree-2023/p-2b787a53633803d64dc26bf8 (context), flemish-rainwater-decree-2023/p-ed6c05103523fcca6b93f65d (cited), flemish-rainwater-decree-2023/p-857b0d04ecf6d4978f69fcaa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b3170017-b064-48d7-94f1-e17330faafda","kind":"amendment","title":"Flemish rainwater regulation 2023 arts. 13, 14 and 16 (in force 2 October 2023): they amend the Flemish government decree of 16 July 2010 on works exempt from an environmental permit so that strictly necessary accesses and driveways to buildings (art. 2.1, 9°; art. 3.1, 8°) and to agricultural buildings (art. 5.2, 3°) are exempt only if the rainwater falling on them infiltrates naturally into the soil on the own property, and the exemption does not cover vaulting over or piping ditches; art. 2.1, 8° and 11° gain the same natural-infiltration condition","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4dc82e955b7e7db11736821e","quote":"1° aan punt 8° wordt de volgende zinsnede toegevoegd:\n“en voor zover het hemelwater dat op de niet-overdekte constructies valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert”;"},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4dc82e955b7e7db11736821e","quote":"“9° de strikt noodzakelijke toegangen tot en opritten naar het gebouw of de gebouwen, voor zover het hemelwater dat erop valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten;”;"},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4dc82e955b7e7db11736821e","quote":"“Het hemelwater dat op de bijgebouwen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodem;”."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-8faf2910091eda98ca68b45c","quote":"In artikel 3.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2014, 15 juli 2016 en 7 mei 2021, wordt het punt 8° vervangen door wat volgt:"},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ed6c05103523fcca6b93f65d","quote":"“3° de strikt noodzakelijke toegangen tot en opritten naar de agrarische bedrijfsgebouwen, inclusief de bedrijfswoning, voor zover het hemelwater dat erop valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten;”."},{"id":"e6","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4dc82e955b7e7db11736821e","quote":"In artikel 2.1 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is"}],"actor":{"text":"Owners and contractors laying driveways, accesses, uncovered constructions or outbuildings as permit-exempt works in Flanders.","evidenceIds":["e6"]},"action":{"text":"Rely on the permit exemption for these works only if the rainwater falling on them infiltrates naturally on the own property.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"Natural infiltration of rainwater on the own property for uncovered constructions (art. 2.1, 8°), accesses and driveways (art. 2.1, 9°; art. 3.1, 8°; art. 5.2, 3°) and outbuildings (art. 2.1, 11°).","evidenceIds":["e1","e2","e3","e4","e5"]}],"exceptions":[{"text":"Vaulting over or piping ditches is never covered by the exemption for accesses and driveways.","evidenceIds":["e2","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 10 February 2023 (Hemelwaterverordening 2023), recorded as the consolidation applicable on 7 December 2026 (SHA-256 c9b2685c…); the article is marked '02/10/2023 - ...'. Later amendments were not checked. Art. 19 required provincial and municipal planning regulations to be brought into line within 24 months; whether a local regulation adds rules for a given site was not checked.","These are amending articles; the consolidated exemption decree of 16 July 2010 was not read here (the regional register notes it was read elsewhere). Art. 3.1 concerns buildings other than dwellings and art. 5.2 agricultural areas according to the regulation's headings; the replaced art. 3.1, 8° has the same wording as art. 2.1, 9°. Arts. 15, 17 and 18 make similar changes and were read as context only.","Whether a planned driveway or paving is permit-exempt is decided by the company and its client on the full exemption decree; Flie could at most show this condition as a reminder.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-permit-government-decree-2015 p-69895b3f44ba44374f4103b1 (cited by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
Conform artikel 17, § 2, van het decreet van 25 april 2014 en met behoud van de toepassing van artikel 17, § 3 en § 4, van het decreet van 25 april 2014 is de vereenvoudigde vergunningsprocedure van toepassing op een vergunningsaanvraag voor :
1° in geval van een project dat uitsluitend betrekking heeft op de vergunningsplichtige exploitatie van een ingedeelde inrichting of activiteit :
a) een beperkte verandering van een ingedeelde inrichting of activiteit als vermeld in artikel 12 van dit besluit;
b) een ingedeelde inrichting of activiteit die uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM, of de veranderingen daaraan;
c) een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door aanvulling of wijziging van de indelingslijst;
d) een verandering door wijziging of uitbreiding van een vergunningsplichtige ingedeelde inrichting of activiteit waarbij de aangevraagde verandering uitsluitend een indelingsrubriek van de derde klasse omvat;
e) een verandering door uitbreiding van een vergunningsplichtige ingedeelde inrichting of activiteit waarbij de aangevraagde verandering uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM.
2° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige stedenbouwkundige handelingen, het verkavelen van gronden of de bijstelling van een omgevingsvergunning voor het verkavelen van gronden : de projecten, vermeld in artikel 13 van dit besluit, of veranderingen daaraan;
3° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige kleinhandelsactiviteiten met een netto handelsoppervlakte van maximaal 20.000 vierkante meter;
4° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige wijzigingen van de vegetatie als vermeld in artikel 9bis, § 7, en artikel 13, § 4 en § 5, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
5° in geval van een project dat betrekking heeft op minstens twee van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014 : de projecten, vermeld in artikel 14 van dit besluit, of veranderingen eraan.
```

### flemish-permit-government-decree-2015 p-f3c4c9293170448c0da47777 (cited by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
De vereenvoudigde vergunningsprocedure is van toepassing op :
1° aanvragen voor projecten die stedenbouwkundige handelingen omvatten, de vergunningsaanvragen voor projecten of voor veranderingen daaraan, waarbij de aangevraagde stedenbouwkundige handelingen voldoen aan een van de volgende voorwaarden :
a) de handelingen worden uitgevoerd in een gebied waarvoor een gemeentelijk of provinciaal ruimtelijk uitvoeringsplan, een bijzonder plan van aanleg of een niet-vervallen verkaveling bestaat, en het aangevraagde is in overeenstemming met de bepalingen van het gemeentelijk of provinciaal ruimtelijk uitvoeringsplan, het bijzonder plan van aanleg of de niet-vervallen verkaveling;
b) de handelingen hebben geen betrekking op :
1) i) het oprichten van gebouwen of constructies met een hoogte van meer dan twintig meter;
ii) het verbouwen van lagere gebouwen of constructies waardoor die een hoogte van meer dan twintig meter bereiken;
iii) het verhogen van gebouwen of constructies die hoger zijn dan twintig meter met meer dan vijf meter;
2) het oprichten of wijzigen van infrastructuurwerken met een lengte van meer dan 500 meter;
3) uitgevoerd buiten industriegebied in de ruime zin :
i) het oprichten van gebouwen of constructies met een bruto grondoppervlakte van meer dan 500 vierkante meter;
ii) het verbouwen van kleinere gebouwen en constructies waardoor die dezelfde oppervlakte bereiken;
iii) het uitbreiden van gebouwen of constructies met meer dan 500 vierkante meter;
4) uitgevoerd buiten een industriegebied in de ruime zin :
i) het oprichten van gebouwen of constructies met een brutovolume van meer dan 3000 kubieke meter;
ii) het verbouwen van kleinere gebouwen of constructies waardoor die een brutovolume van meer dan 3000 kubieke meter bereiken;
iii) het uitbreiden van gebouwen of constructies met meer dan 3000 kubieke meter;
5) uitgevoerd buiten een industriegebied in de ruime zin en telkens met een grondoppervlakte van meer dan 1000 vierkante meter :
i) het ontbossen;
ii) het aanmerkelijk wijzigen van het reliëf van de bodem;
iii) het gewoonlijk gebruiken, aanleggen of inrichten van een grond;
```

### flemish-permit-government-decree-2015 p-64ee1fc6d2c7fc15b63a0f65 (cited by lk-409a84c2-8771-48a0-abe4-1012f1839c5d, lk-633ae558-f6a1-421a-8aae-fd88e967efba)

```text
iv) het aanleggen of wijzigen van recreatieve terreinen;
6) het geheel of gedeeltelijk wijzigen van de hoofdfunctie van een bebouwd onroerend goed met het oog op een nieuwe functie, met een bruto grondoppervlakte van meer dan 500 vierkante meter;
7) aanvragen die afwijken van verkavelingsvoorschriften;
8) ...;
9) aanvragen waarvoor de toepassing is vereist van artikel 4.4.1, 4.4.3, 4.4.6, 4.4.7, 4.4.9/1, 4.4.16 tot en met 4.4.23 en 4.4.26, § 2, van de VCRO;
2° aanvragen voor een omgevingsvergunning voor het verkavelen van gronden of voor de bijstelling van een dergelijke omgevingsvergunning als aan al de volgende voorwaarden is voldaan :
a) de kavels waarop de aanvraag betrekking heeft, liggen in een gebied waarvoor een goedgekeurd provinciaal of gemeentelijk ruimtelijk uitvoeringsplan of een goedgekeurd bijzonder plan van aanleg geldt;
b) de aanvraag is in overeenstemming met het voor de kavels geldende plan, vermeld in punt a);
c) het voor de kavels geldende plan, vermeld in punt a), bevat zowel bestemmingsvoorschriften als voorschriften voor de inplanting, de grootte en het uiterlijk van de constructies;
3° aanvragen van de militaire overheid tot oprichting van militaire installaties en gebouwen in gebieden die op de plannen van aanleg of op de ruimtelijke uitvoeringsplannen aangegeven zijn als militair domein als ze voorkomen op een lijst die gevoegd is bij een protocol, gesloten tussen de minister van Landsverdediging en de Vlaamse minister, bevoegd voor de ruimtelijke ordening, dat in het Belgisch Staatsblad is bekendgemaakt.
In het eerste lid wordt verstaan onder industriegebied in de ruime zin : elk gebied dat hoofdzakelijk bestemd is voor industrie en bedrijvigheid, zoals gebied voor vervuilende industrie, gebied voor milieubelastende industrie, gebied voor ambachtelijke bedrijven en kleine en middelgrote ondernemingen, regionaal bedrijventerrein of lokaal bedrijventerrein.
```

### flemish-permit-government-decree-2015 p-b447d78815d982366734fd74 (cited by lk-409a84c2-8771-48a0-abe4-1012f1839c5d, lk-633ae558-f6a1-421a-8aae-fd88e967efba)

```text
§ 1. Als de vergunningsaanvraag betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit van de eerste klasse, brengt de gemeente de eigenaars van de percelen op de hoogte als hun gebouwen of percelen in een straal van 100 meter liggen rond :
1° de perceelsgrenzen van de ingedeelde inrichting of activiteit, als de vergunningsaanvraag betrekking heeft op een perceel met een kadastraal nummer;
2° de uiterste grenzen van de ingedeelde inrichting of activiteit, als de vergunningsaanvraag betrekking heeft op een perceel zonder kadastraal nummer.
Als de vergunningsaanvraag betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit van de tweede klasse, stelt de gemeente de eigenaars van de aanpalende percelen in kennis van het openbaar onderzoek.
Als de vergunningsaanvraag betrekking heeft op stedenbouwkundige handelingen op een perceel met een kadastraal nummer of het verkavelen van gronden met een kadastraal nummer of kleinhandelsactiviteiten, stelt de gemeente de eigenaars van de aanpalende percelen in kennis tenzij de vergunningsaanvraag betrekking heeft op :
1° lijninfrastructuren en aanhorigheden;
2° de bijstelling van de omgevingsvergunning voor het verkavelen van gronden. In dat geval gebeurt de individuele kennisgeving overeenkomstig artikel 85 of artikel 86 van het decreet van 25 april 2014.
De inkennisstelling, vermeld in het eerste, tweede en derde lid, gebeurt door de tekst, vermeld in artikel 18, voor de aanvang van het openbaar onderzoek te bezorgen op volgende wijze :
1° bij beveiligde zending voor wat betreft de eigenaars van aanpalende percelen;
2° bij gewone of beveiligde zending in de andere gevallen.
In het tweede, derde en vierde lid wordt verstaan onder aanpalend perceel : een perceel met kadastraal nummer dat op minstens één punt grenst aan de plaats waar het voorwerp van de vergunningsaanvraag zal worden uitgevoerd of aan percelen in eigendom van de vergunningsaanvrager, die palen aan die plaats.
Bij een combinatie van kennisgevingen als vermeld in het eerste, tweede of derde lid, geldt de ruimste kennisgeving.
```

### flemish-permit-government-decree-2015 p-2a39630564231c3c48a68b3d (context by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
De gewestelijke omgevingsambtenaar is in eerste administratieve aanleg bevoegd om een beslissing te nemen over de volgende vergunningsaanvragen :
1° de vergunningsaanvragen, vermeld in artikel 15 van het decreet van 25 april 2014, waarvoor de Vlaamse Regering in eerste administratieve aanleg bevoegd is, als de aanvragen worden behandeld conform de vereenvoudigde vergunningsprocedure;
2° de vergunningsaanvragen, vermeld in artikel 15 van het decreet van 25 april 2014, waarvoor de Vlaamse Regering in eerste administratieve aanleg bevoegd is, als de aanvragen worden behandeld conform de gewone procedure en het advies van de gewestelijke omgevingsvergunningscommissie in de desbetreffende aanleg niet hoeft te worden gevraagd.
De gewestelijke omgevingsambtenaar is bevoegd om een beslissing te nemen over beroepen tegen beslissingen over vergunningsaanvragen, waarvoor de deputatie in eerste administratieve aanleg bevoegd is, als de aanvragen behandeld zijn conform de vereenvoudigde vergunningsprocedure.
In procedures waarvoor de beslissingsbevoegdheid zich op gewestelijk niveau situeert, is de gewestelijke omgevingsambtenaar gemachtigd om:
1° te beslissen over de toepassing van:
a) de administratieve lus, vermeld in artikel 13 van het decreet van 25 april 2014;
b) het toestaan van wijzigingen aan de vergunningsaanvraag, vermeld in artikel 30, 45 en 64 van het decreet van 25 april 2014;
2° het vergunningsbesluit aan te passen conform artikel 79 van het decreet van 25 april 2014.
De regeling, vermeld in het eerste, tweede en derde lid, houdt niet in dat de Vlaamse Regering de mogelijkheid om beslissingen te nemen, verliest.
```

### flemish-permit-decree-2014 p-ce3621ff4b2c0a36eec7c686 (context by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
§ 2. De vereenvoudigde vergunningsprocedure is van toepassing voor:
1° een beperkte verandering van een vergund project;
2° een project dat uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM;
3° de exploitatie van een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door aanvulling of wijziging van de indelingslijst, tenzij de wijziging of aanvulling van de indelingslijst tot gevolg heeft dat een milieueffectrapport of een omgevingsveiligheidsrapport moet worden opgesteld of een passende beoordeling moet worden uitgevoerd;
4° de types van projecten die door de Vlaamse Regering worden aangewezen.
De Vlaamse Regering bepaalt de criteria waaronder de vergunningverlenende overheid vaststelt dat een verandering van een vergund project beperkt is als vermeld in het eerste lid, 1°.
```

### flemish-permit-decree-2014 p-20818f5d529b7a4d6e4fe6bc (cited by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
§ 3. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor de vergunningsaanvraag minstens een van de volgende bijlagen moet omvatten:
1° een milieueffectrapport;
2° een veiligheidsrapport;
3° een passende beoordeling als vermeld in artikel 36ter, § 3, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu.
```

### flemish-permit-decree-2014 p-d404a2c2e05d2279ac855364 (cited by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
§ 4. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor met toepassing van artikel 31 een beslissing van de gemeenteraad vereist is over de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg.
```

### flemish-permit-decree-2014 p-2c38e20ce50ebd8c9651c9ae (context by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
§ 1. Als de aanvraag de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg omvat, roept het college van burgemeester en schepenen, in voorkomend geval op verzoek van de bevoegde overheid, vermeld in artikel 15, de gemeenteraad samen om te beslissen over de aanleg, wijziging, verplaatsing of opheffing van de gemeenteweg.
De gemeenteraad spreekt zich uit over de ligging, de breedte en de uitrusting van de gemeenteweg, en over de eventuele opname in het openbaar domein. Hierbij wordt rekening gehouden met de doelstellingen en principes, vermeld in artikel 3 en 4 van het decreet van 3 mei 2019 houdende de gemeentewegen, en in voorkomend geval met het gemeentelijk beleidskader en afwegingskader, vermeld in artikel 6 van het decreet van 3 mei 2019 houdende de gemeentewegen. De gemeenteraad kan daarbij voorwaarden opleggen en lasten verbinden, die de bevoegde overheid in de eventuele vergunning opneemt.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-964338148644d1b38ef50ff6 (context by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Tekst
Hoofdstuk 1. - Oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies
Afdeling 1. - Oprichting uniek loket
```

### flemish-single-desk-premiums-decree-2022-02-04 p-6f4848c2cc4d55170fd4bb4f (cited by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Artikel 1.Conform artikel 12.6.1, § 1 van het Energiedecreet van 8 mei 2009 en artikel 5.75/1, § 1 van de Vlaamse Codex Wonen van 2021 wordt een uniek loket opgericht om de aanvraag, de behandeling, de verwerking en de uitbetaling te faciliteren van de volgende premies of tegemoetkomingen:
1° de tegemoetkoming, vermeld in Boek 5, Deel 5, Titel 3, hoofdstuk 1 van het besluit Vlaamse Codex Wonen van 2021;
2°[1 de premies, vermeld in artikel 6.4.1/6, &#1031; 1, van het Energiebesluit van 19 november 2010.]1.
----------
(1)<BVR 2023-06-16/13, art. 109, 006; Inwerkingtreding : 07-09-2023>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-37b28655a808fcbd443e7d0f (cited by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Art. 2.Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid [1 Wonen in Vlaanderen dat is opgericht bij het besluit van de Vlaamse Regering van 16 december 2005 tot oprichting van het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen in Vlaanderen]1, hierna agentschap genoemd, wordt conform artikel 12.6.1, § 2, eerste lid van het Energiedecreet en artikel 5.75/1, § 2 van de Vlaamse Codex Wonen van 2021, belast met de behandeling en verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.
[2 Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Vlaams Energie- en Klimaatagentschap, dat is opgericht bij titel II van het Energiebesluit van 19 november 2010, hierna het VEKA genoemd, wordt conform artikel 12.6.1, § 2, eerste lid van het Energiedecreet van 8 mei 2009 en artikel 5.75/1, § 2 van de Vlaamse Codex Wonen van 2021, belast met de behandeling en verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.]2
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij staan mee in voor de behandeling en de verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij staan in voor de uitbetaling van de tegemoetkomingen en de premies, vermeld in artikel 1, in het kader van het unieke loket.
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij vorderen de onterecht uitbetaalde tegemoetkomingen en premies, vermeld in artikel 1, terug.
Als uitgekeerde tegemoetkomingen of premies worden teruggevorderd, gelden de volgende specifieke regelingen:
1° de teruggevorderde tegemoetkomingen waarvoor een vergoeding is toegekend conform artikel 5.192 van het Besluit Vlaamse Codex Wonen van 2021, worden met toepassing van artikel 5.2 van de Vlaamse Codex Wonen van 2021 toegewezen aan het Fonds voor de Huisvesting;
2° de teruggevorderde premies waarvoor een vergoeding is toegekend conform artikel 6.4.1/12 van het Energiebesluit van 19 november 2010, worden met toepassing van artikel 3.2.1, § 2, 2° van het Energiedecreet van 8 mei 2009 toegewezen aan het Energiefonds;
3° de teruggevorderde premies of tegemoetkomingen waarvoor geen vergoeding is toegekend conform punt 1° of 2°, worden toegewezen aan de elektriciteitsdistributienetbeheerder die is aangewezen voor het geografisch gebied waar het gebouw waarvoor de teruggevorderde premie of tegemoetkoming is uitgekeerd, ligt.
Als er voor een premie of tegemoetkoming een samenloop is tussen meerdere vergoedingen als vermeld in artikel 5.192 van het Besluit Vlaamse Codex Wonen van 2021 en artikel 6.4.1/12 van het Energiebesluit van 19 november 2010, wordt de teruggevorderde premie of tegemoetkoming, in afwijking van het vijfde lid, naar verhouding toegewezen aan het Fonds voor de Huisvesting, het Energiefonds, en de elektriciteitsdistributienetbeheerder, overeenkomstig het aandeel in de financiering ervan.
Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Vlaams Energie- en Klimaatagentschap, dat is opgericht bij het besluit van de Vlaamse regering van 19 november 2010, [2 ...]2 genoemd, wordt, conform artikel 13.1.1 van het Energiedecreet, belast met de controle op de taken uitgevoerd door de elektriciteitsdistributienetbeheerders of hun werkmaatschappij.
De verdeling van de taken, vermeld in dit artikel, tussen het agentschap en de elektriciteitsdistributienetbeheerders of hun werkmaatschappij en het VEKA, binnen het unieke loket, wordt verder gedetailleerd vastgelegd in een samenwerkingsovereenkomst.
----------
(1)<BVR 2023-12-08/12, art. 33, 004; Inwerkingtreding : 08-01-2024>
(2)<BVR 2024-05-03/42, art. 104, 008; Inwerkingtreding : 05-07-2024>
Afdeling 2. - Procedure voor aanvragen ingediend via het unieke loket
```

### flemish-single-desk-premiums-decree-2022-02-04 p-ac52bfad5e28fefa8e518381 (cited by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Art. 3.De aanvragen, vermeld in artikel 1, kunnen bij het unieke loket worden ingediend vanaf [1 1 september 2025]1. Hiervoor stelt het unieke loket een elektronisch formulier ter beschikking.
De aanvragen, vermeld in artikel 1, bevatten:
1° het digitaal ondertekende en volledig ingevulde aanvraagformulier;
2° een gedetailleerde opsomming van de uitgevoerde werkzaamheden;
3° een kopie van de facturen die betrekking hebben op de in aanmerking komende investeringskosten;
4° een attest van de aannemer over de uitgevoerde werkzaamheden;
5° het huurcontract met een woonmaatschappij, vermeld in artikel 4.36 van de Vlaamse Codex Wonen van 2021, als de verhuurder, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, de aanvraag indient;
6° in voorkomend geval, het attest, vermeld in artikel 5.189, § 2, eerste lid, 6°, a) van het Besluit Vlaamse Codex Wonen van 2021;
7° alle bewijsstukken die opgelegd zijn door de Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid;
8° in voorkomend geval, de meest recente attesten van de werkgever, die de noodzakelijke gegevens bevatten op basis waarvan het belastbaar inkomen en de van belasting vrijgestelde beroepsinkomsten uit het buitenland of verworven bij een Europese of internationale instelling kunnen worden vastgesteld, als de aanvrager een ambtenaar van de Europese Unie of een andere internationale organisatie is;
9° in voorkomend geval, het meest recente buitenlandse aanslagbiljet waaruit het belastbaar inkomen en de van belasting vrijgestelde beroepsinkomsten kunnen worden vastgesteld, als de aanvrager in het buitenland werkt.
De aanvrager legt op eenvoudig verzoek van het unieke loket een kopie van de goedgekeurde plannen en de stedenbouwkundige vergunning, die dateren van voor de aanvang van de werkzaamheden, voor aan het unieke loket.
De aanvrager legt op eenvoudig verzoek van het unieke loket de originelen van de documenten, vermeld in het eerste lid, punt 3° tot en met 9°, voor.
De aanvrager legt op eenvoudig verzoek van het unieke loket aanvullende bewijsstukken voor om de uitvoering van de werkzaamheden te staven en de voorwaarden van de tegemoetkoming na te gaan.
Het elektronisch formulier, vermeld in het eerste lid, alsook iedere wijziging aan het elektronisch formulier en in voorkomend geval de bijbehorende attesten die moeten worden gebruikt om de premies en de tegemoetkomingen, vermeld in artikel 1, te verkrijgen, worden ter goedkeuring voorgelegd aan het agentschap en het VEKA.
----------
(1)<BVR 2025-05-23/10, art. 34, 009; Inwerkingtreding : 01-07-2025>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-9d167620e95f83a986da6e62 (context by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Art. 4.§ 1. Het unieke loket bezorgt de aanvrager binnen een maand na de ontvangst van de aanvraag een ontvangstmelding met een elektronisch bericht of per brief, als de aanvrager daar expliciet om verzoekt, met vermelding van het verdere verloop van de procedure.
§ 2. Binnen [1 zes]1 maanden na de aanvraagdatum wordt het overzicht van de elementen die nuttig zijn voor de berekening van de tegemoetkoming of de premie, vermeld in artikel 1, desgevallend aangevuld met het overzicht van de facturen die in aanmerking worden genomen, of de beslissing tot weigering van de tegemoetkoming of de premie, vermeld in artikel 1, bezorgd aan de aanvrager via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt.
§ 3. Als de aanvrager het niet eens is met het overzicht, vermeld in paragraaf 2, kan die binnen een maand na de ontvangst ervan met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld, beroep instellen. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de beslissing in beroep overgemaakt aan de aanvrager via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
De aanvrager kan een beslissing tot weigering van de tegemoetkoming of de premie, vermeld in artikel 1, betwisten door binnen een maand na de ontvangst ervan beroep in te stellen bij het unieke loket, met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de weigering bevestigd, of worden de aangepaste berekeningselementen aan de aanvrager bezorgd via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
Als de aanvrager binnen [1 zes]1 maanden na de aanvraagdatum noch een beslissing tot weigering, noch het overzicht, vermeld in paragraaf 2, heeft ontvangen, kan de aanvrager binnen een maand, na deze termijn van [1 zes]1 maanden beroep aantekenen bij het unieke loket tegen het stilzitten met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de aanvraag geweigerd, of worden de berekeningselementen aan de aanvrager bezorgd. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
§ 4. Het unieke loket bezorgt de definitieve beslissing tot het verlenen van de tegemoetkoming aan de aanvrager met een elektronisch bericht of per brief, als de aanvrager daar expliciet om verzoekt, en betaalt de tegemoetkoming uit binnen [1 tien]1 maanden na de aanvraagdatum. De tegemoetkoming wordt uitbetaald aan de aanvrager.
De aanvrager houdt de betalingsbewijzen gedurende twee jaar na de uitbetaling van de tegemoetkomingen ter beschikking van het unieke loket en legt ze onmiddellijk voor op eenvoudig verzoek van het unieke loket.
§ 5. [1 ...]1.
----------
(1)<BVR 2025-05-23/10, art. 35, 009; Inwerkingtreding : 01-07-2025>
```

### flemish-sewage-plant-discharge-decree-2014 p-29361e8d12a648e6f96c6f0a (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, is belast met de uitvoering van dit besluit.
```

### flemish-sewage-plant-discharge-decree-2014 p-c19928d3461a2b074766f8d5 (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
In dit besluit wordt verstaan onder:
1° de minister: de Vlaamse minister, bevoegd voor het leefmilieu;
2° dag: kalenderdag;
3° kennisgeving: een schriftelijke mededeling die gedaan kan worden door middel van een aangetekende brief met ontvangstbewijs of door afgifte tegen ontvangstbewijs;
4° het decreet van 18 juli 2003: het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
5° VLAREM I: het besluit van de Vlaamse Regering van 6 februari 1991 houdende vaststelling van het Vlaams reglement betreffende de milieuvergunning;
6° VLAREM II: het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
7° het besluit van de Vlaamse Regering van 28 juni 2002: het besluit van de Vlaamse Regering van 28 juni 2002 tot uitvoering van het titel IV, hoofdstuk II en titel V, hoofdstuk IV van het decreet van 18 juli 2003;
8° de VMM: de Vlaamse Milieumaatschappij, vermeld in artikel 10.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
9° de economische toezichthouder: de instantie die belast is met het economische toezicht, vermeld in artikel 10.2.3, § 1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
10° de nv Aquafin: de naamloze vennootschap, vermeld in artikel 2.6.1.1.1., § 1, van het decreet van 18 juli 2003;
11° de toezichthouder, bevoegd voor milieuhandhaving: de toezichthouder die bevoegd is voor milieuhandhaving, vermeld in artikel 12, 1°, van het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
12° vergunning: een lozings- of omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, respectievelijk verleend overeenkomstig het decreet van 18 juli 2003 of het decreet van 25 april 2014 betreffende de omgevingsvergunning, of het bodemsaneringsattest ter uitvoering van het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
13° bedrijfsafvalwater: alle afvalwater dat niet afkomstig is van huishoudelijke activiteiten als vermeld als hoofdactiviteit met nummer 56 in de bijlage bij de wet van 26 maart 1971;
14° saneringscontract: het contract, vermeld in artikel 2.6.2.1. en 2.6.2.2 van het decreet van 18 juli 2003 inzake de sanering van afvalwater dat niet afkomstig is van huishoudelijke activiteiten;
15° permanente lozing: de lozing van afvalwater overeenkomstig de voorwaarden, vermeld in artikel 2.6.2.1 van het decreet van 18 juli 2003,dat afkomstig is uit normale bedrijfsactiviteiten gedurende de volledige en in principe ononderbroken looptijd van de vergunning voor exploitanten die het hele jaar door actief zijn, of tijdens de periodes van activiteit voor de exploitanten die slechts een gedeelte van het jaar activiteiten ontwikkelen;
16° tijdelijke lozing: de lozing van afvalwater overeenkomstig de voorwaarden, vermeld in artikel 2.6.2.1 van het decreet van 18 juli 2003, dat afkomstig is uit normale bedrijfsactiviteiten gedurende al dan niet periodieke korte of middellange periodes als vermeld in de vergunning van de exploitant en die verschillend is van een permanente lozing;
17° de noodlozing: de lozing overeenkomstig de voorwaarden, vermeld in artikel 2.6.2.2 van het decreet van 18 juli 2003;
18° de bronbemaling: bemaling die technisch noodzakelijk is voor de verwezenlijking van bouwkundige werken of de aanleg van openbare nutsvoorzieningen als vermeld in subrubriek 53.2 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
19° RWZI: openbare rioolwaterzuiveringsinstallatie voor de behandeling van afvalwater dat aangevoerd wordt via openbare riolen of collectoren als vermeld in de rubriek 3.6.4 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en overeenkomstig de beheersovereenkomst, vermeld in artikel 2.6.1.1.1, § 2, van het decreet van 18 juli 2003, die geëxploiteerd wordt door de nv Aquafin ter uitvoering van de beleidstaken, vermeld in hoofdstuk 2.3 van VLAREM II;
```

### flemish-sewage-plant-discharge-decree-2014 p-e9b2d9d0210027c2d8f09d24 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
20° RWZI restcapaciteit: de overblijvende capaciteit als de RWZI-ontwerpcapaciteit groter is dan de minimale capaciteit die noodzakelijk is voor de behandeling van het aangevoerde huishoudelijk (stedelijk) afvalwater;
21° capaciteit van de biologische straat: het debiet per dag (m3/d) waarvoor de biologische straat van de RWZI gedimensioneerd is, zonder rekening te houden met de piekfactordie de discontinue aanvoer van huishoudelijk afvalwater in rekening brengt (zijnde 1,714, namelijk Q24u/Q14u);
22° Qverg: het vergunde dagdebiet (m3/d) dat door de exploitant geloosd mag worden;
23° verdund afvalwater: afvalwater waarvan de biologische zuurstofvraag (BZV) gemiddeld lager is dan 100 mg/l.
```

### flemish-sewage-plant-discharge-decree-2014 p-f156aafd38e30bb521f919cc (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Als uit de beoordeling van de aansluitbaarheid van het bedrijfsafvalwater op de RWZI, vermeld in artikel 2, § 1, vierde lid, punt 6°, blijkt dat de verwerking van het bedrijfsafvalwater van de exploitant specifieke investeringsmaatregelen of specifieke exploitatiemaatregelen voor de RWZI vereist, wordt in de vergunning van de exploitant als bijzondere voorwaarde opgelegd dat een saneringscontract gesloten wordt.
```

### flemish-sewage-plant-discharge-decree-2014 p-022a43be5b3b959dfcef0457 (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
De economische toezichthouder stelt, in overleg met de nv Aquafin, de nadere vorm van en de richtlijnen voor de saneringscontracten vast. Er zijn minstens typecontracten beschikbaar voor permanente lozingen, tijdelijke lozingen en bronbemalingen.
De nv Aquafin bepaalt, onder toezicht van de economische toezichthouder, de berekeningswijze en de tarieven van de kosten.
```

### flemish-sewage-plant-discharge-decree-2014 p-8c09f0add4ebabaaf3d0438d (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Als de verwerking van het bedrijfsafvalwater van de exploitant specifieke investeringsmaatregelen vereist, worden de specifieke investeringskosten expliciet opgenomen in het saneringscontract. Het saneringscontract beschrijft daarbij minstens:
1° de motivering, de wijze van vaststelling en het bedrag van de specifieke investeringskosten;
2° de wijze van de facturatie van de specifieke investeringskosten aan de exploitant;
3° de voorwaarden voor het aanrekenen van de specifieke investeringskosten aan de exploitant;
4° de eigenaar van de investeringen;
5° de verbrekingsvergoeding ingeval van vroegtijdige stopzetting van de overeenkomst.
```

### flemish-sewage-plant-discharge-decree-2014 p-30714ca56bbea108fc0ca32f (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
§ 2. De andere bedrijfsafvalwaters kunnen in principe, als de werking van de RWZI of het transport naar de RWZI niet wordt verstoord, geloosd worden op een RWZI.
```

### flemish-sewage-plant-discharge-decree-2014 p-372b3947e7a60414a5d54bf8 (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
In geval van een bronbemaling bevat het saneringscontract de berekeningswijze van de vergoeding V, vermeld in artikel 2.6.2.1, § 3, van het decreet van 18 juli 2003.
```

### flemish-sewage-plant-discharge-decree-2014 p-c194e50f0fa976b713d6fec6 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Het saneringscontract beschrijft de berekeningswijze van de vergoeding voor de sanering van het geloosde bedrijfsafvalwater tijdens de noodlozing en de tarieven van de administratieve kosten en de specifieke exploitatiekosten. De vergoeding wordt berekend op basis van het geloosde bedrijfsafvalwater tijdens de noodlozing of, bij gebrek daaraan, op basis van het ongezuiverde bedrijfsafvalwater. De duur en frequentie van de noodlozing worden in rekening gebracht via een progressief tarief. De vergoeding bedraagt maximaal het bedrag van de heffing overeenkomstig artikel 4.2.2.1.10, § 1, van het decreet van 18 juli 2003. Naast de vergoeding kunnen, als dat van toepassing is, administratieve kosten of specifieke exploitatiekosten aangerekend worden.
Het saneringscontract vermeldt de wijze van de facturatie van de vergoeding voor de sanering van het geloosde bedrijfsafvalwater tijdens de noodlozing, van de administratieve kosten en van de specifieke exploitatiekosten aan de exploitant.
Als er zes maanden na het beëindigen van de noodlozing geen geldige analyseresultaten of debietgegevens beschikbaar zijn overeenkomstig de bepalingen in artikel 16, vervalt de aanrekening van de vergoeding door de nv Aquafin en worden de kosten voor de sanering van het geloosde bedrijfsafvalwater tijdens de noodlozing door de VMM aangerekend overeenkomstig artikel 4.2.2.1.10, § 1, van het decreet van 18 juli 2003.
```

### flemish-sewage-plant-discharge-decree-2014 p-53f2b9264b03920873ed8ea5 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Als de verwerking van het bedrijfsafvalwater van de exploitant specifieke exploitatiemaatregelen vereist, worden de specifieke exploitatiekosten expliciet opgenomen in het saneringscontract. Het saneringscontract beschrijft daarbij minstens:
1° de motivering, de wijze van vaststelling en het tarief van de specifieke exploitatiekosten;
2° de wijze van de facturatie van de specifieke exploitatiekosten aan de exploitant;
3° de voorwaarden voor het aanrekenen van de specifieke exploitatiekosten aan de exploitant.
```

### flemish-sewage-plant-discharge-decree-2014 p-eafafcd57f1d64287f5463ef (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Het saneringscontract bevat een tijdschema waarop minstens de begin- en einddatum van de lozing vermeld zijn. In geval van een tijdelijke lozing vermeldt het tijdschema ook de tijdstippen waarop het afvalwater geloosd kan worden. In geval van een lozing ten gevolge van een bronbemaling kan de begin- en einddatum indicatief aangegeven worden, waarbij de exploitant uiterlijk 48 uur na respectievelijk de start ende beëindiging van de lozing de nv Aquafin op de hoogte brengt van de werkelijke begin- en einddatum.
Het saneringscontract vermeldt de geldigheidsduur van het tijdschema en de procedure voor het vastleggen van een hernieuwd tijdschema. Het tijdschema wordt in elk geval voorafgaand aan de lozing in overleg tussen de nv Aquafin en de exploitant opgesteld.
Het saneringscontract is van rechtswege nietig als de lozing aangevat wordt zonder een geldig tijdschema. In elk geval blijft de verbrekingsvergoeding verschuldigd.
```

### flemish-sewage-plant-discharge-decree-2014 p-bd6e5be734238273df198db7 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Het saneringscontract vermeldt de toegelaten vuilvrachten, alsook de samenstelling en het debiet van het afvalwater dat tijdens de lozing verwerkt kan worden. Die zijn in overeenstemming met de bepalingen van de vergunning van de exploitant en kunnen, in aanvulling op het tijdschema, vermeld in artikel 10, tijdsgebonden zijn.
```

### flemish-sewage-plant-discharge-decree-2014 p-e37d94f053dd73f3715687cc (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
De exploitant richt een aanvraag om een saneringscontract te sluiten aan de nv Aquafin. Als de aanvraag volledig is, is de aanvraagdatum de datum waarop de nv Aquafin de aanvraag ontvangt. De exploitant wordt daarvan schriftelijk op de hoogte gebracht door de nv Aquafin. Als de aanvraag onvolledig is, vraagt de nv Aquafin de ontbrekende gegevens op bij de exploitant. De aanvraagdatum is de datum waarop de nv Aquafin alle ontbrekende gegevens ontvangen heeft. De exploitant wordt daarvan schriftelijk op de hoogte gebracht door de nv Aquafin.
In geval van een permanente of tijdelijke lozing worden minstens de volgende documenten of gegevens bij de aanvraag gevoegd:
1° de vigerende vergunningen;
2° de motivering van de aanvraag, als het contract niet verplicht is volgens de vergunning;
3° de actuele samenstelling van het bedrijfsafvalwater in geval van een permanente lozing, de actuele samenstelling van het ongezuiverde en voorgezuiverde bedrijfsafvalwater in geval van een tijdelijke lozing;
4° de berekeningsnota van de heffing op de waterverontreiniging van de twee laatst vastgestelde heffingsjaren, als de exploitant heffingsplichtig was;
5° de geplande duur of periode van de lozing, de gevraagde vrachten en de samenstelling van het bedrijfsafvalwater, die als uitgangspunt gelden voor het contract.
In geval van een noodlozing worden minstens de volgende documenten of gegevens bij de aanvraag gevoegd:
1° de vigerende vergunningen of een schriftelijke verklaring van de exploitant als vermeld in artikel 2.6.2.2, § 2, 3°, van het decreet van 18 juli 2003;
2° de technische uitvoering van de noodaansluiting;
3° de actuele samenstelling van het ongezuiverde bedrijfsafvalwater, als die beschikbaar is op het tijdstip van de aanvraag;
4° de samenstelling van het geloosde bedrijfsafvalwater, als de noodlozing plaatsvond voorafgaand aan de aanvraag.
In geval van een bronbemaling worden minstens de volgende documenten of gegevens bij de aanvraag gevoegd:
1° de naam, het adres, het telefoonnummer en, in voorkomend geval, de btw-gegevens van de (maatschappelijke zetel van de) exploitant;
2° de locatie, het geschatte debiet, het merk- en serienummer van de debietmeters;
3° de start- en einddatum van de bronbemaling;
4° de aktename van de melding van de bronbemaling.
```

### flemish-sewage-plant-discharge-decree-2014 p-8fcc48ad5361f301107abd27 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Saneringscontracten die niet voldoen aan de bepalingen van dit besluit, zijn geen saneringscontracten als vermeld in artikel 2.6.2.1 en 2.6.2.2 van het decreet van 18 juli 2003. De specifieke investeringsmaatregelen en de specifieke exploitatiemaatregelen die daardoor niet vergoed worden door de exploitant, zijn ten laste van de nv Aquafin en kunnen niet beschouwd worden als redelijke kosten als vermeld in de overeenkomst, vermeld in artikel 2.6.1.1, § 2, van het voormelde decreet.
```

### flemish-sewage-plant-discharge-decree-2014 p-5ee8901224f57ad2248b262d (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
De VMM deelt, uiterlijk eenentwintigdagen na de ontvangst van het gemotiveerde contractvoorstel van de nv Aquafin, vermeld in artikel 23, eerste lid, haar advies over het contractvoorstel mee aan de nv Aquafin. Bij gebrek aan een advies binnen de gestelde termijn wordt de VMM geacht een gunstig advies te hebben uitgebracht.
Als het advies van de VMM gunstig is, deelt de nv Aquafin, uiterlijk veertiendagen na de ontvangst van het advies van de VMM, het door haar ondertekende contractvoorstel via een kennisgeving mee aan de exploitant.
Als het advies van de VMM niet gunstig is, legt de VMM, uiterlijk eenentwintig dagen na de ontvangst van het gemotiveerde contractvoorstel van de nv Aquafin, haar advies samen met het gemotiveerde contractvoorstel via een kennisgeving voor aan de minister.
De minister neemt, binnen eenentwintig dagen na de ontvangst van het gemotiveerde contractvoorstel en het advies van de VMM, een beslissing over het contractvoorstel en deelt die beslissing mee aan de nv Aquafin en aan de VMM. De nv Aquafin past het contractvoorstel overeenkomstig de beslissing van de minister aan. Als de minister geen beslissing neemt binnen de gestelde termijn, wordt het contractvoorstel door de nv Aquafin overeenkomstig het advies van de VMM aangepast. De nv Aquafin deelt het door haar ondertekende en aangepaste contractvoorstel, binnen veertien dagen na de ontvangst van de beslissing van de minister of na het verstrijken van de gestelde termijn, via een kennisgeving mee aan de exploitant.
```

### flemish-sewage-plant-discharge-decree-2014 p-2329699ea5fd59e361793797 (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Uiterlijk achtentwintigdagen na de ontvangst van het contractvoorstel, vermeld in artikel 23, tweede lid, en in artikel 24, tweede en vierde lid, ondertekent de exploitant het contractvoorstel en legt het ondertekende saneringscontract voor aan de nv Aquafin via een kennisgeving, op straffe van nietigheid.
Als de exploitant binnen de termijn, vermeld in artikel 29, eerste lid, beroep instelt tegen het contractvoorstel van de nv Aquafin, geldt het door de exploitant niet-ondertekende contractvoorstel als saneringscontract tot de datum waarop over het beroep uitspraak wordt gedaan. In afwijking van het eerste lid, ondertekent de exploitant in voorkomend geval het in beroep bevestigde of het na de uitspraak in beroep aangepaste en door de nv Aquafin ondertekende contractvoorstel op straffe van nietigheid en stuurt het naar de nv Aquafin binnen achtentwintig dagen.
```

### flemish-sewage-plant-discharge-decree-2014 p-3c46348ad5024d74adaee818 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Uiterlijk veertien dagen na de ontvangst van het door beide partijen ondertekende saneringscontract legt de nv Aquafin een afschrift van het ondertekende saneringscontract voor aan de VMM.
```

### flemish-integral-water-policy-decree-2018-codified p-3b84570554dbd2835884b4b0 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
ART 2.6.2.1. (vanaf 2023-01-23)
```

### flemish-integral-water-policy-decree-2018-codified p-638b4e6340bf9254e701d353 (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
§1. De Vennootschap sluit in het kader van de aan haar toevertrouwde taken, vermeld in artikel 2.6.1.1.1., §2, en onder toezicht van de Vlaamse Milieumaatschappij, een saneringscontract met de exploitant op vraag van de exploitant zelf of wanneer dit als bijzondere voorwaarde in haar lozings- of omgevingsvergunning werd opgenomen en de exploitant aldus verplicht is een saneringscontract te sluiten.
Het saneringscontract heeft betrekking op de sanering van het geloosde afvalwater dat afkomstig is uit de normale bedrijfsactiviteiten, vermeld in de omgevings- of lozingsvergunning of dat afkomstig is uit een bronbemaling waarvoor een schriftelijke toelating van de Vennootschap verkregen werd overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem.
De lozing kan permanent of tijdelijk van aard zijn, maar vindt steeds plaats gedurende een op voorhand vastgelegde periode en is niet het gevolg van een calamiteit als vermeld in artikel 2.6.2.2., §1, tweede lid.
Het afvalwater kan afkomstig zijn van het water geleverd door een openbare watervoorzieningsmaatschappij of van een eigen waterwinning.
```

### flemish-integral-water-policy-decree-2018-codified p-e00d013f49a9c02a4fff279b (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
§2. Het afvalwater dat het voorwerp uitmaakt van dit saneringscontract:
1° is niet afkomstig uit huishoudelijke activiteiten. Het omvat dus alle afvalwater afkomstig van activiteiten als vermeld in de bijlage 5, met uitzondering van de activiteit 56 « lozingen uit huishoudelijke activiteiten »;
2° en wordt geloosd in:
a) een openbare riolering aangesloten op een operationele openbare rioolwaterzuiveringsinstallatie;
b) een operationele openbare rioolwaterzuiveringsinstallatie via een bestaande privaatrechtelijke of ten laste van de vergunde exploitant aan de Vennootschap voor uitvoering opgedragen toevoerleiding;
c) een openbare riolering waarvan de aansluiting op een operationele of overeenkomstig artikel 2.6.1.1.1., §2 ter uitvoering aan de Vennootschap opgedragen openbare waterzuiveringsinstallatie is voorzien op basis van het zoneringsplan, vermeld in artikel 10.2.3, §1, 20°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, geldig op 1 januari van het jaar in kwestie;
3° en maakt het voorwerp uit van een omgevings- of lozingsvergunning of een schriftelijke toelating van de Vennootschap voor het lozen van water afkomstig van een bronbemaling overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem.
```

### flemish-integral-water-policy-decree-2018-codified p-1d07296aa7072abb39b834fb (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
§3. De Vlaamse Regering legt nadere regels vast inzake:
1° de vorm van de saneringscontracten, dit op voorstel van de Vlaamse Milieumaatschappij;
2° de voorwaarden voor het sluiten van een contract indien dit niet verplicht is in de lozings- of omgevingsvergunning;
3° de te volgen procedure voor het sluiten van een saneringscontract;
4° de inhoudelijke vermeldingen van het contract;
5° de verwerkbaarheid van het afvalwater op een rioolwaterzuiveringsinstallatie.
Hierbij zullen de bepalingen van het contract inhoudelijk minstens bevatten:
1° in hoofde van de Vennootschap, een opsomming en de berekeningswijze van de specifieke investeringskosten of exploitatiekosten, noodzakelijk voor de verwerking van het afvalwater;
2° de meldingsprocedure voor de lozing;
3° een tijdschema van de geplande lozing en de vuilvrachten die conform de vergunning verwerkt kunnen worden;
4° voor lozingen ten gevolge van een bronbemaling de wijze waarop de vergoeding V berekend wordt.
```

### flemish-integral-water-policy-decree-2018-codified p-1c113466c7756898300f6c66 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
ART 2.6.2.2. (vanaf 2023-01-23)
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-2d44f5903010f804aab1e814 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
§4. Het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt of nuttig hergebruikt kan worden, wordt geloosd in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, tenzij die conform de beste beschikbare technieken niet bereikbaar zijn.
```

### flemish-vlarem-ii-1995 p-3fafaac3c3276ca2d8722b8b (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
§5. Lozing op een openbare riolering is alleen toegestaan als het conform de beste beschikbare technieken niet mogelijk is om zich op een andere manier van dat water te ontdoen. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag bemalingswater niet geloosd worden in de openbare riolering als via openbaar domein een kunstmatige afvoer voor hemelwater of oppervlaktewater bereikt kan worden door een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat.
Volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
De lozing van het bemalingswater veroorzaakt geen wateroverlast voor derden.
```

### flemish-vlarem-ii-1995 p-de0cff12491d34fb83946353 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
ART 5.53.6.1.4. (vanaf 2025-04-08)
Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting een meetinrichting als vermeld in artikel 5.53.3.2.
In afwijking van artikel 5.53.3.1 wordt een ontluchtingssysteem bij bovengrondse pompen niet beschouwd als een aftappunt, op voorwaarde dat niet-gebruikte aansluitpunten van het ontluchtingssysteem lekdicht afgesloten zijn en de eventueel open delen van het systeem minstens met een aangehecht rooster met openingen van maximaal 50 x 50 mm of met een gelijkwaardig alternatief worden afgedekt.
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | | | | | | | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | | | | | | | 2 | G
49.3. | […] | | | | | | | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | | | | | | | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
51.1. | Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
51.1. | 1° | | | inrichtingen voor activiteiten van risiconiveau 1 | | | | 3
51.1. | 2° | | | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | 1 | G | N
51.1. | 3° | | | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | 1 | G | A | M2
51.1. | 4° | | | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | 1 | G | A | M2
51.2. | Pathogene organismen
51.2. | andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
51.2. | 1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | | | 1 | G | N
51.2. | 2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | | | 1 | G | A | M2
51.2. | 3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | | | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
52.1.1. | 1° | | | indirecte lozing van huishoudelijk afvalwater in grondwater | | | | 2 | W
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
52.1.1. | 2° | | | indirecte lozing van bedrijfsafvalwater in grondwater | | | | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | | | | | | | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | | | | | | | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | | | | | | | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | | | | | | | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
53.2. | 1° | | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | | | | | 3
53.2. | 2° | | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
53.2. | 2° | | a) | | | | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
53.2. | 2° | | | | | | 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
53.2. | 2° | | | | | | 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
53.2. | 2° | | b) | | | | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
53.3. | 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer | | | | | | | 1
53.3. | 2° andere bestaande drainering dan de drainering, vermeld in punt 1° | | | | | | | 3
53.3. | 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° | | | | | | | 3 | | N
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
53.3. | 4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt | | | | | | | 2
53.3. | 5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | | | | | | | 3
53.4. | ...
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn.
53.5. | In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
53.5. | 1° | | | de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.5. | | | | a) met een netto opgepompt debiet van maximaal 30.000 m³ per jaar | | | | 3
53.5. | | | | b) met een netto opgepompt debiet van meer dan 30.000 m³ per jaar; | | | | 2 | W
53.5. | 2° | | | de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | | | a) minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | | | | 3
| | | | b) minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | | | | 1 | W | N
| 3° | | | voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | | | a) met een netto opgepompt debiet van meer dan 150 m³ per jaar tot maximaal 5000 m³ per jaar; | | | | 3
| | | | b) met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | | | | 1 | W | N
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
53.6. | 1° | | | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
53.6. | | | | a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; | | | | 3
53.6. | | | | b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
```

### flemish-permit-government-decree-2015 p-f131e4fc86b254a6fdbb8b5b (context by lk-633ae558-f6a1-421a-8aae-fd88e967efba)

```text
§ 2. Als de vergunningsaanvraag voor het verkavelen van gronden vermeldt dat de inhoud ervan strijdig is met het bestaan van door de mens gevestigde erfdienstbaarheden of van bij overeenkomst vastgestelde verplichtingen met betrekking tot het grondgebruik, bezorgt de gemeente de tekst, vermeld in artikel 18, voor de aanvang van het openbaar onderzoek met een beveiligde zending aan de begunstigden van de erfdienstbaarheden of verplichtingen die met hun adres vermeld zijn in de vergunningsaanvraag.
```

### flemish-permit-government-decree-2015 p-15669fa538a338555791d202 (context by lk-633ae558-f6a1-421a-8aae-fd88e967efba, lk-6645c996-0e5a-4644-8094-ac2d6e36945d)

```text
De verandering van een vergund project die betrekking heeft op de vergunningsplichtige exploitatie van een ingedeelde inrichting of activiteit, wordt als een beperkte verandering beschouwd als de verandering geen betekenisvol bijkomend risico inhoudt voor de mens of het milieu en de hinder niet significant vergroot.
De volgende veranderingen van de exploitatie van een ingedeelde inrichting of activiteit worden in elk geval geacht een betekenisvol bijkomend risico voor de mens of het milieu in te houden of de hinder significant te vergroten :
1° de verandering door wijziging en uitbreiding, waarbij de aangevraagde verandering een nieuwe indelingsrubriek met een inrichting of activiteit van de eerste of de tweede klasse omvat;
2° de verandering door toevoeging, vermeld in artikel 5.1.1, 12°, c), van het DABM;
3° de verandering die een uitbreiding van een of meer vergunde inrichtingen of activiteiten met meer dan 50% inhoudt. De procentuele stijging van 50% wordt bepaald ten opzichte van de ingedeelde inrichting of activiteit die is vergund na het doorlopen van een procedure met een openbaar onderzoek;
4° de verandering van een GPBV-installatie die significante negatieve effecten heeft voor de mens of het milieu en de verandering van een GPBV-installatie die op zich voldoet aan de drempelwaarden van een indelingsrubriek die is aangeduid met de letter X in de vierde kolom van de indelingslijst.
```

### flemish-permit-government-decree-2015 p-5d6a793a0a30eb1b8fd9f09b (cited by lk-633ae558-f6a1-421a-8aae-fd88e967efba, lk-6645c996-0e5a-4644-8094-ac2d6e36945d)

```text
Als een openbaar onderzoek moet worden gehouden, duurt dat onderzoek dertig dagen en begint het binnen de periode van tien dagen :
1° na de datum waarop de vergunningsaanvraag ontvankelijk en volledig is verklaard in geval van een eerste openbaar onderzoek in eerste aanleg;
2° in voorkomend geval, na de datum van de beslissing van de bevoegde overheid om een openbaar onderzoek te organiseren naar aanleiding van de toepassing van een administratieve lus of een wijziging van de vergunningsaanvraag.
Bij gebrek aan een ontvankelijk- en volledigverklaring begint de termijn van tien dagen, vermeld in het eerste lid, 1°, te lopen op de veertigste dag na de indiening van de vergunningsaanvraag.
De vergunningsaanvraag wordt bekendgemaakt door :
1° de aanplakking van een affiche op de plaats waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 20;
2° de publicatie op de website van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 21;
3° in voorkomend geval, de publicatie in een dag- of weekblad, conform artikel 22;
4° in voorkomend geval, de individuele kennisgeving, conform artikel 23;
5° de analoge of digitale terinzagelegging van de vergunningsaanvraag in het gemeentehuis van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 24;
6° in voorkomend geval, een informatievergadering, conform artikel 25.
In afwijking van het derde lid wordt een vergunningsaanvraag voor projecten of voor veranderingen aan projecten die uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten omvatten, bekendgemaakt door :
1° de publicatie op de website van de bevoegde overheid, conform artikel 21;
2° in voorkomend geval, de publicatie in een dag- of weekblad, conform artikel 22;
3° de analoge of digitale terinzagelegging van de vergunningsaanvraag in :
a) het gemeentehuis in geval van uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten in één gemeente, conform artikel 24;
b) het provinciehuis van de provincie of provincies waar het voorwerp van de vergunningsaanvraag voor bovengemeentelijke mobiele of verplaatsbare projecten uitgevoerd zal worden, conform artikel 24;
4° in voorkomend geval, een informatievergadering, conform artikel 25.
```

### flemish-permit-government-decree-2015 p-3969f3eee05d7e7949b87027 (context by lk-633ae558-f6a1-421a-8aae-fd88e967efba, lk-6645c996-0e5a-4644-8094-ac2d6e36945d)

```text
De gemeente stelt de tekst ter beschikking die gebruikt wordt voor de bekendmaking, vermeld in artikel 16, derde lid, 1° tot en met 4°, of vierde lid, 1° en 2°.
De tekst, vermeld in het eerste lid, bevat minstens de volgende gegevens :
1° op welke vergunningsplicht of vergunningsplichten, vermeld in artikel 5 van het decreet van 25 april 2014, de aanvraag betrekking heeft;
1/1° een beknopte omschrijving van het voorwerp van de vergunningsaanvraag;
2° de ligging van het voorwerp van de vergunningsaanvraag;
3° de naam van de aanvrager of exploitant. Als de aanvraag wordt ondertekend door een natuurlijk persoon namens een rechtspersoon, wordt alleen de naam van de rechtspersoon vermeld;
4° de overheid die bevoegd is voor de vergunningsaanvraag;
5° de overheid waarbij relevante informatie kan worden verkregen;
6° de begin- en einddatum van het openbaar onderzoek;
7° de plaats waar de vergunningsaanvraag tijdens het openbaar onderzoek ter inzage ligt;
8° de mogelijkheid om standpunten, opmerkingen en bezwaren in te dienen over de vergunningsaanvraag of, in voorkomend geval, het nog niet goedgekeurd project-MER of nog niet goedgekeurd OVR, alsook de voorwaarden en modaliteiten waaronder ze ingediend kunnen worden;
9° in voorkomend geval, de datum, het uur en de plaats van de informatievergadering;
10° in voorkomend geval, een verwijzing naar de eerder gehouden openbare onderzoeken.
```

### flemish-permit-government-decree-2015 p-c51c4419d192d22f7de07ed5 (cited by lk-633ae558-f6a1-421a-8aae-fd88e967efba)

```text
§ 3. De gemeente zoekt de namen en adressen van de eigenaars en de haar gekende gebruikers op.
```

### flemish-permit-government-decree-2015 p-52fbbefb001f5f7a602c288b (context by lk-633ae558-f6a1-421a-8aae-fd88e967efba)

```text
§ 1. Tijdens de eerste twintig dagen van het openbaar onderzoek organiseert de gemeente, samen met de vergunningsaanvrager en het bevoegde bestuur, ten minste één informatievergadering over vergunningsaanvragen die betrekking hebben op de exploitatie van in de eerste klasse ingedeelde inrichtingen of activiteiten die een project-MER of een OVR omvatten.
Als het voorwerp van de vergunningsaanvraag in twee of meer gemeenten uitgevoerd zal worden, volstaat het om een gemeenschappelijke informatievergadering te organiseren.
```

### flemish-permit-government-decree-2015 p-b033d1d21b53676655cc739a (context by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
Met toepassing van artikel 14/1, vijfde lid, en in afwijking van artikel 14/1, tweede lid, van het decreet van 25 april 2014, worden meldingen digitaal ingediend.
```

### flemish-permit-government-decree-2015 p-e66cd6e0167741ef6015116b (cited by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
Melding van de overdracht van een vergunning voor de exploitatie van een ingedeelde inrichting of activiteit
OV-04-191001
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Waarvoor dient dit formulier?
U kunt met dit formulier een melding indienen van:
- de overdracht van een milieuvergunning;
- de overdracht van een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit.
Een loutere naamsverandering van een exploitant is geen overdracht en moet dus niet gemeld worden.
Hoe vult u dit formulier in?
De aanvraag bestaat uit:
een hoofdformulier: dit aanvraagformulier;
een nevenformulier: de addenda.
Bij sommige vragen wordt u doorverwezen naar addenda waar u een vraag moet beantwoorden of waar u gedetailleerde informatie krijgt over documenten die u bij uw aanvraag moet voegen. Als het omgevingsloket bij specifieke vragen alleen de mogelijkheid biedt om gestructureerde velden in te vullen, bent u verplicht die velden in te vullen. U mag die informatie niet elders opladen.
```

### flemish-permit-government-decree-2015 p-e39d50677352962150c226ee (context by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
1. Algemene gegevens
1.1
Vul de identificatiegegevens van de melding van de overdracht in.
naam van de overdracht
eigen referentie
```

### flemish-permit-government-decree-2015 p-8349a9db556a545c61a388ae (context by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
2. Gegevens van de ingedeelde inrichting of activiteit
2.1
Geef een korte, niet-technische omschrijving van de ingedeelde inrichting of activiteit in een document dat u als bijlage C1 bij dit formulier voegt.
2.2
Waar ligt de ingedeelde inrichting of activiteit?
Als de ingedeelde inrichting of activiteit geen adres heeft, beschrijft u de ligging in een document dat u als bijlage C2 bij dit formulier voegt. Het inrichtingsnummer hoeft u alleen in te vullen als de ingedeelde inrichting of activiteit al over een inrichtingsnummer beschikt.
straat en nummer
postnummer en gemeente
inrichtingsnummer
2.3
Teken het situeringsplan volgens de richtlijnen, vermeld in addendum A1, en voeg het als bijlage A1 bij dit formulier.
2.4
Voeg de gegevens die gevraagd worden in addendum C14 als bijlage C14 bij dit formulier om een overzicht te geven van de voor de ingedeelde inrichting of activiteit geacteerde meldingen, de actueel geldende milieuvergunningen en de door de minister verleende afwijkingen. U hoeft bijlage C14 alleen bij dit formulier te voegen als er nog geen omgevingsvergunning voor de exploitatie of verandering van een ingedeelde inrichting of activiteit is verkregen.
```

### flemish-permit-government-decree-2015 p-5701eba84a2f7c2c8cbd1188 (cited by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
3. Gegevens over de procedure
3.1
Als er een dossiertaks betaald moet worden, voegt u het betalingsbewijs als bijlage F2 bij dit formulier.
3.2
Heeft de melding van de overdracht betrekking op een Vlaams of een provinciaal project?
De lijsten waarin is opgenomen of een project Vlaams of provinciaal is, vindt u op www.omgevingsloket.be.
een Vlaams project of een onderdeel ervan. Welke rubrieken van de lijst van Vlaamse projecten zijn van toepassing?
een provinciaal project dat geen Vlaams project of een onderdeel ervan is. Welke rubrieken van de lijst van provinciale projecten zijn van toepassing?
noch een Vlaams project, noch een provinciaal project, noch een onderdeel ervan
```

### flemish-permit-government-decree-2015 p-432c1e8ea46fc1ea03c6928a (context by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
4. Gegevens van de vorige exploitant
4.1
Kruis aan wat van toepassing is.
Neem de gegevens van eventuele mede-exploitanten op in addendum H1 en voeg het als bijlage H1 bij dit formulier.
De vorige exploitant is een natuurlijk persoon. Ga naar vraag 4.2.
De vorige exploitant is een rechtspersoon. Ga naar vraag 4.3.
4.2
Vul de gegevens in van de vorige exploitant van de ingedeelde inrichting of activiteit.
Als de exploitant geen rijksregisternummer heeft, hoeft u het rijksregisternummer niet in te vullen. Als u deze vraag beantwoord hebt, gaat u naar vraag 4.5.
aanspreektitel
de heer
mevrouw
voornaam
achternaam
rijksregisternummer
4.3
Vul de gegevens in van de vorige exploitant van de ingedeelde inrichting of activiteit.
Als de exploitant een buitenlandse onderneming of een onderneming in oprichting is, hoeft u het ondernemingsnummer niet in te vullen.
naam
rechtsvorm
```

### flemish-permit-government-decree-2015 p-210d1e485da16de9934cc604 (context by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
6. Overzichtslijst van de bijlagen
6.1
Kruis de bijlagen aan die u bij dit formulier voegt.
bijlage A1: situeringsplan
bijlage C1: korte, niet-technische omschrijving van het voorwerp van de aanvraag
bijlage C2: ligging van de ingedeelde inrichting of activiteit
bijlage C14: overzicht van de geacteerde meldingen, de actuele milieuvergunningen en de door de minister verleende afwijkingen
bijlage F2: bewijs van betaling van dossiertaks
bijlage H1: gegevens van de mede-exploitant
```

### flemish-permit-government-decree-2015 p-c9e3c6766e6d8eddb339fbed (cited by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
7. Ondertekening door de vorige exploitant
7.1
Vul de onderstaande verklaring in.
Ik verklaar dat alle gegevens in dit formulier en in de bijgevoegde bijlagen correct en volledig zijn ingevuld.
datum
dag
maand
jaar
handtekening
voor- en achternaam
```

### flemish-permit-government-decree-2015 p-aaaf6ce63de61d159d3d2665 (cited by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
8. Ondertekening door de nieuwe exploitant
8.1
Vul de onderstaande verklaring in.
Ik verklaar dat alle gegevens in dit formulier en in de bijgevoegde bijlagen correct en volledig zijn ingevuld.
datum
dag
maand
jaar
handtekening
voor- en achternaam
```

### flemish-permit-government-decree-2015 p-a2f9df86f592152890c7f7ef (context by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
Het bevoegde bestuur stelt zijn beslissing over de melding met een beveiligde zending ter beschikking van de persoon die de melding heeft verricht, binnen de termijn, vermeld in artikel 111, tweede en derde lid, van het decreet van 25 april 2014. Als de melding wordt geacht te zijn geakteerd, genereert het omgevingsloket na het verstrijken van de termijn, vermeld in artikel 111, tweede lid, van het decreet van 25 april 2014, een tekst die bevestigt dat er niet tijdig een beslissing genomen is of ter kennis gebracht is aan de persoon die de melding heeft verricht, met de gegevens, vermeld in artikel 138, § 2, tweede lid.
Uiterlijk tien dagen na de datum van de aktename of na het verstrijken van de termijn, vermeld in artikel 111, tweede lid, van het decreet van 25 april 2014, stelt het bevoegde bestuur de meldingsakte met een digitale zending ter beschikking van :
1° de afdeling van de VMM bevoegd voor grondwater als de melding betrekking heeft op indelingsrubriek 52 tot en met 56;
2° de nv Aquafin als de melding betrekking heeft op de indelingsrubrieken 3, 53.1 tot en met 53.5, 53.9 en 53.11;
3° de VLM als de melding betrekking heeft op de exploitatie van een inrichting of activiteit die ingedeeld is in een of meer van de indelingsrubrieken 9.3 tot en met 9.8 of 28.2;
4° de afdeling van de VMM, bevoegd voor het lozen van afvalwater en de emissie van afvalgassen in de atmosfeer, als de melding betrekking heeft op indelingsrubriek 3.
```

### flemish-permit-government-decree-2015 p-fbd9b40a36d01bb02e624818 (context by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
Als de vergunningsaanvrager of de beroepsindiener gevraagd heeft om gehoord te worden, organiseert het bevoegde bestuur, conform artikel 62, eerste lid, 2°, van het decreet van 25 april 2014, een hoorzitting van de vergunningsaanvrager of de beroepsindiener met :
1° de deputatie, een bestendig afgevaardigde die de deputatie gemachtigd heeft, de provinciale omgevingsambtenaar of een ambtenaar die de provinciale omgevingsambtenaar gemachtigd heeft, als de deputatie de bevoegde overheid is;
2° de Vlaamse Regering, de Vlaamse minister, bevoegd voor de ruimtelijke ordening of de Vlaamse minister, bevoegd voor het leefmilieu, de gewestelijke omgevingsambtenaar of een door die laatste ambtenaar gemachtigde ambtenaar van niveau A als de Vlaamse Regering de bevoegde overheid is.
Als de beroepsindiener gevraagd heeft om gehoord te worden, wordt de vergunningsaanvrager altijd op die hoorzitting uitgenodigd, ook als hij niet uitdrukkelijk gevraagd heeft om gehoord te worden.
De bevoegde overheid of de provinciale of gewestelijke omgevingsambtenaar kan beslissen om de hoorzitting alleen schriftelijk, via teleconferentie of via videoconferentie te houden op voorwaarde dat alle personen die gehoord wensen te worden, hiermee akkoord gaan.
De vertegenwoordiger van het bevoegde bestuur kan afhankelijk van de agenda de spreektijd en het maximale aantal vertegenwoordigers van de vergunningsaanvrager of beroepsindiener bepalen.
```

### flemish-permit-government-decree-2015 p-b3f44cc1262a6736cc25673b (cited by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
§ 1. De overdracht van een omgevingsvergunning wat betreft de exploitatie van een ingedeelde inrichting of activiteit, vermeld in artikel 79 van het decreet van 25 april 2014, wordt door de exploitant aan wie de omgevingsvergunning wordt overgedragen, voorafgaand aan de overdracht met een beveiligde zending gemeld aan de overheid die bevoegd is voor het project vóór de overdracht conform artikel 15 van het decreet van 25 april 2014.
De exploitant gebruikt hiertoe :
1° het formulier, opgenomen in bijlage 4, die bij dit besluit is gevoegd;
2° de in het formulier aangewezen addenda uit de addenda-bibliotheek die is opgenomen in bijlage 2, die bij dit besluit is gevoegd.
De melding omvat de gegevens die als verplicht in te vullen of bij te voegen voorgeschreven zijn in het formulier en de desbetreffende addenda.
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het leefmilieu, zijn gemachtigd gezamenlijk het formulier en de addenda-bibliotheek, vermeld in het tweede lid, en de dossiersamenstelling te wijzigen, waarbij minstens de volgende gegevens worden gevraagd :
1° het voorwerp van de overdracht, met inbegrip van de gecoördineerde toestand van de vergunde inrichting of activiteit, zoals deze na overdracht geldt;
2° de identificatiegegevens van de betrokken exploitanten.
```

### flemish-permit-government-decree-2015 p-bc73f0c32978fcf91bbbb400 (context by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
§ 2. ...
```

### flemish-permit-government-decree-2015 p-2049b53d8cd3f5477dfc1d31 (context by lk-8a055ea1-2ee8-48ae-8c96-f060c69b3ba8)

```text
21
Hoe is de vrijstaande publiciteit bevestigd?
op een nieuwe constructie
op een te wijzigen constructie
op een bestaande constructie
22
Vul de gegevens over de vrijstaande publiciteit in.
grootste hoogte ten opzichte van het maaiveld
m
aantal vlakken met publiciteit
```

### flemish-permit-government-decree-2015 p-05e9afb5583136f27dcc912b (cited by lk-8a055ea1-2ee8-48ae-8c96-f060c69b3ba8)

```text
Addendum B25 Hemelwater en oppervlaktewater
1 Ligt het project in een overstromingsgevoelig gebied?
U kunt dit nagaan op www.waterinfo.be/informatieplicht.
ja. Motiveer op welke wijze daarmee rekening is gehouden.
Mogelijke maatregelen zijn overstromingsveilig bouwen en het gebruiken van aangepaste machines en opslaglocaties.
nee
2 Heeft de aanvraag betrekking op werken aan de bedding van de waterloop waarvoor nog geen machtiging is verkregen of op werken binnen de vijf meter erfdienstbaarheidszone langs een onbevaarbare waterloop?
ja. Voeg bij dit formulier detailplannen van de werken om de noodzakelijke machtiging of het advies van de waterloopbeheerder te verkrijgen. U kan geen machtiging verkrijgen als de meldingsprocedure wordt gevolgd. In dat geval dient u bijkomend een aparte vraag tot machtiging te stellen aan de waterloopbeheerder.
nee
3 Waarop heeft deze aanvraag betrekking?
stedenbouwkundige handelingen. Ga naar vraag 4.
de verkaveling van gronden. Ga naar vraag 5.
4 Waarop heeft uw dossier betrekking?
Op basis van uw antwoord op deze vraag wordt bepaald of de Hemelwaterverordening van 2023 van toepassing is. U kunt een of meer hokjes aankruisen.
overdekte constructies bouwen of herbouwen, bestaande overdekte constructies verbouwen met werken aan de afwatering, of uitbreiden. Werken aan de afwatering zijn werken aan een bestaand gebouw of bestaande overdekte constructie waarbij de afvoer van zowel afval- en hemelwater ingrijpend wordt aangepast. Vul addendum B25a in en voeg het als bijlage B25a bij dit formulier. Ga naar vraag 6.
verhardingen aanleggen, heraanleggen of uitbreiden.
Vul addendum B25a in en voeg het als bijlage B25a bij dit formulier. Ga naar vraag 6.
het aanleggen van een afwatering voor de constructies of de verhardingen, vermeld bij de twee bovenstaande aankruishokjes, waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde.
Vul addendum B25a in en voeg het als bijlage B25a bij dit formulier. Ga naar vraag 6
geen van de bovenstaande mogelijkheden. U hoeft geen verdere vragen in dit addendum in te vullen.
```

### flemish-permit-government-decree-2015 p-550ecbbf195299025ac43477 (context by lk-8a055ea1-2ee8-48ae-8c96-f060c69b3ba8)

```text
5 Waarop heeft uw dossier betrekking?
Op basis van uw antwoord op deze vraag wordt bepaald of de Hemelwaterverordening van 2023 van toepassing is. U kunt een of meer hokjes aankruisen.
verhardingen aanleggen, heraanleggen of uitbreiden.
Vul addendum B25b in en voeg het als bijlage B25b bij dit formulier. Ga naar vraag 8.
het aanleggen van een afwatering voor de verhardingen, vermeld in het bovenstaande hokje, waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde.
Vul addendum B25b in en voeg het als bijlage B25b bij dit formulier Ga naar vraag 8.
geen van de bovenstaande mogelijkheden. U hoeft geen verdere vragen in dit addendum in te vullen.
6 Betreffen het deels bestaande constructies of verhardingen en bedraagt de som van de totale verharde oppervlakte van de site meer dan 1000 m²?
Onder verharde oppervlakte worden verhardingen en overdekte constructies verstaan.
ja. Ga naar vraag 7.
nee. Ga naar vraag 8.
7 Geef een omschrijving van de situatie zoals die uiteindelijk voor de volledige site zal gelden:
de bronbeperkende maatregelen (bijvoorbeeld waterdoorlatende verhardingen, vegetatiedaken);
de totale verharde oppervlakte van afstromend hemelwater dat niet verontreinigd is (m²);
het totale volume aan hemelwaterputten (l);
het aandeel hemelwater dat wordt geïnfiltreerd (m² oppervlakte afstromend hemelwater);
de aard en de beschrijving van de infiltratievoorziening;
het volume van de infiltratievoorziening (l);
de oppervlakte van de infiltratievoorziening (m²);
het aandeel hemelwater dat wordt gebufferd (m² oppervlakte afstromend hemelwater);
```

### flemish-permit-government-decree-2015 p-05ade4ed7b0d7b82fbaef4da (context by lk-8dbbfd3e-71cb-4330-a390-60f34ddc052d)

```text
De Vlaamse Regering, de gewestelijke omgevingsambtenaar of een persoon die gemachtigd is door de Vlaamse Regering of de gewestelijke omgevingsambtenaar, vraagt het advies van de GOVC over vergunningsaanvragen voor projecten of voor veranderingen aan projecten die de gewone vergunningsprocedure doorlopen en die beantwoorden aan een van de volgende voorwaarden :
1° de Vlaamse Regering is de in eerste administratieve aanleg bevoegde overheid en de aanvraag beantwoordt aan een van de volgende voorwaarden :
a) het gaat om een aanvraag van een vergunning voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste klasse;
b) een project-MER is opgesteld;
c) de opmaak van een mobiliteitsstudie is vereist;
d) minstens vijf adviezen als vermeld in artikel 35, 37, 38/1 en 38/3, moeten worden ingewonnen, de adviezen van de afdeling RO, van de afdeling Milieu, bevoegd voor de omgevingsvergunning, en van de ASTRID-veiligheidscommissie, vermeld in artikel 35, § 17, niet inbegrepen;
2° het gaat om een beroep tegen de beslissing van de deputatie, waarbij de POVC de vergunningsaanvraag in eerste administratieve aanleg conform artikel 41, tweede lid, moest adviseren.
```

### flemish-permit-government-decree-2015 p-e4438a8473343096bd3cbd7d (cited by lk-8dbbfd3e-71cb-4330-a390-60f34ddc052d)

```text
§ 1. De beslissing over de vergunningsaanvraag bevat ten minste de volgende gegevens :
1° de datum van de vergunningsaanvraag en, in voorkomend geval, de datum van de indiening van het beroep;
2° de ligging van het voorwerp van de vergunningsaanvraag;
3° de naam en het adres van de aanvrager of exploitant;
3° /1 met betrekking tot de ingedeelde inrichting of activiteit, het inrichtingsnummer en in voorkomend geval het ondernemingsnummer van de exploitant;
4° in voorkomend geval, een verwijzing naar de adviezen die de adviesinstanties, vermeld in artikel 35, 37, 38/1 of 38/3, het adviserend schepencollege en, in voorkomend geval, de POVC of de GOVC hebben uitgebracht in de aanleg in kwestie, en de wijze waarop daarmee is omgegaan;
5° als een OVR is opgemaakt: een verwijzing naar de beslissing over de goedkeuring van het OVR en de wijze waarop met het OVR is omgegaan;
5° /1 als een project-MER is opgemaakt:
a) de gemotiveerde conclusie van de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014, over de aanzienlijke effecten van het project op het milieu. Bij het nemen van de gemotiveerde conclusie wordt rekening gehouden met de resultaten van het onderzoek van het VECM, vermeld in artikel 4.4.7, §3, van het DABM en met de adviezen, standpunten, opmerkingen en bezwaren die zijn uitgebracht in het kader van de gevolgde vergunningsprocedure;
b) een beschrijving van alle kenmerken van het project of de geplande maatregelen om aanzienlijke nadelige effecten op het milieu te vermijden, te voorkomen of te beperken en, indien mogelijk, te compenseren en, in voorkomend geval, monitoringsmaatregelen;
c) in voorkomend geval de vaststelling van de procedures voor de monitoring van de aanzienlijke nadelige milieueffecten die door de aanvrager uitgevoerd moeten worden, als er op basis van andere wetgeving geen andere monitoringsregeling is vastgesteld.
6° in voorkomend geval, een verwijzing naar de aard van de standpunten, opmerkingen en bezwaren die zijn ingediend tijdens het openbaar onderzoek in de aanleg in kwestie, en de wijze waarop daarmee werd omgegaan;
7° een motivering van de beslissing, onder meer rekening houdend met :
a) in voorkomend geval, de beoordelingsgronden, vastgesteld bij of krachtens de decreten, vermeld in artikel 3, tweede lid, van het decreet van 25 april 2014;
b) in voorkomend geval, het ondeelbare karakter van de beslissing omdat meerdere vergunningsplichtige aspecten onlosmakelijk met elkaar verbonden zijn;
8° in voorkomend geval, de duur van de vergunning en de reden daarvoor;
9° in geval van vergunning, een verwijzing naar de termijnen, vermeld in artikel 99 en 101, respectievelijk 102 en 103 van het decreet van 25 april 2014;
10° in voorkomend geval, de voorwaarden en lasten die verbonden worden aan de omgevingsvergunning. In geval van algemene en sectorale milieuvoorwaarden kan conform artikel 33, 47 of 66, § 4, van het decreet van 25 april 2014 volstaan worden met een verwijzing daarnaar. Als een afwijking van de algemene en sectorale milieuvoorwaarden is toegestaan met toepassing van artikel 5.4.8 van het DABM, kan volstaan worden met een verwijzing naar die afwijking en de voorwaarden waaronder ze is verleend;
11° in voorkomend geval, de verschillende fasen of onderdelen van een project met eventueel daarbij behorende referentiemomenten;
12° de geactualiseerde vergunningssituatie op het vlak van de exploitatie van de ingedeelde inrichtingen of activiteiten als de omgevingsvergunning betrekking heeft op de verandering van de exploitatie van een ingedeelde inrichting of activiteit;
```

### flemish-permit-government-decree-2015 p-4a11852eb9cc7740cdedcb95 (cited by lk-8dbbfd3e-71cb-4330-a390-60f34ddc052d)

```text
13° de mogelijkheid en de modaliteiten van beroep tegen de genomen beslissing.
```

### flemish-permit-government-decree-2015 p-d5895503adb930932c41a466 (cited by lk-8dbbfd3e-71cb-4330-a390-60f34ddc052d)

```text
§ 2. De geactualiseerde vergunningssituatie van het project, vermeld in paragraaf 1, 12°, omvat de volgende onderdelen :
1° alle vergunde of gemelde indelingsrubrieken van ingedeelde inrichtingen of activiteiten die deel uitmaken van het project;
2° in voorkomend geval, de capaciteit die of het vermogen dat maximaal toegestaan is voor de indelingsrubriek waaronder de ingedeelde inrichting of activiteit valt;
3° een opsomming van de bijzondere milieuvoorwaarden die al van toepassing zijn of dan worden opgelegd, met uitzondering van de bijzondere milieuvoorwaarden die als gevolg van hun tijdelijke karakter, van een veranderde exploitatie of van een wettelijke of reglementaire bepaling geen uitwerking meer hebben.
```

### flemish-permit-government-decree-2015 p-d4ae9971ef48fb225f0c9888 (context by lk-8dbbfd3e-71cb-4330-a390-60f34ddc052d)

```text
§ 3. De Vlaamse minister, bevoegd voor de ruimtelijke ordening en de Vlaamse minister, bevoegd voor het leefmilieu, kunnen een of meer modelbesluiten vaststellen.
```

### flemish-permit-government-decree-2015 p-c6f958634064c866f7ee5033 (cited by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
3. Gegevens van de ingedeelde inrichting of activiteit
U vult dit onderdeel in voor de exploitatie van elke ingedeelde inrichting of activiteit waarop uw melding betrekking heeft.
3.1 Geef een korte, niet-technische omschrijving van het voorwerp van de melding in een document dat u als bijlage C1 bij dit formulier voegt.
3.2 Waar ligt de ingedeelde inrichting of activiteit, of waar is ze gepland?
Als de ingedeelde inrichting of activiteit geen adres heeft, beschrijft u de ligging in een document dat u als bijlage C2 bij dit formulier voegt. Het inrichtingsnummer hoeft u alleen in te vullen als de ingedeelde inrichting of activiteit al over een inrichtingsnummer beschikt.
straat en nummer
postnummer en gemeente
inrichtingsnummer
3.3 Kruis aan waarop de melding betrekking heeft.
de melding van een nieuwe ingedeelde inrichting of activiteit van klasse 3
de melding van een verandering van een al eerder gemelde ingedeelde inrichting of activiteit die na de verandering ingedeeld blijft als inrichting of activiteit van klasse 3
de melding van een niet-ingedeelde inrichting of activiteit die meldingsplichtig is geworden door aanvulling of wijziging van de indelingslijst
3.4 Welke indelingsrubrieken zijn van toepassing op de ingedeelde inrichting of activiteit?
Vul hiervoor de tabel, vermeld in addendum C4A, in. Voeg de tabel als bijlage C4 bij dit formulier.
3.5 Als de melding betrekking heeft op een of meer van de indelingsrubrieken en omschrijvingen uit de onderstaande tabel, voegt u de gegevens die gevraagd worden in het bijbehorende addendum, als bijlage bij dit formulier. U hoeft alleen de vragen te beantwoorden die gekenmerkt zijn met een 3.
Nummer de bijlagen zoals aangegeven in deel 8 van dit formulier.
indelingsrubriek omschrijving van de inrichting of activiteit addendum
2.2 of 2.3 of 2.4 verwerking van afvalstoffen R2A
3, behalve 3.8 lozing van afvalwater en koelwater (ander dan bemalingswater) R3
3.2 of 3.6.1 lozing van huishoudelijk afvalwater R3A
```

### flemish-permit-government-decree-2015 p-18764b6c74793145d89df5de (cited by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
3.4 of 3.6.3 of 3.6.6 of 3.6.7 lozing van bedrijfsafvalwater R3B
3.8 lozen van bemalingswater R53B
9.8 pelsdieren R9 en R9A
20.1.6 windturbines R20.1.6
31.1 stationaire motoren R43
43 stookinstallaties R43
53.1.2°, 53.3, 53.6 of 53.8 andere grondwaterwinning dan bemalingen R53A
53.1.1°, 53.2, 53.5 bemalingen R53B
55 boringen R55
3.6 Teken het uitvoeringsplan voor de ingedeelde inrichting of activiteit volgens de richtlijnen in addendum C8B. Voeg het uitvoeringsplan als bijlage C8B bij dit formulier.
3.7 Worden er stoffen vervaardigd of gebruikt die aan autorisatie of beperkingen volgens de REACH-Verordening onderworpen zijn?
ja. Vul addendum C9 in en voeg het als bijlage C9 bij dit formulier.
nee
3.8 Vraagt u een bijstelling van de bijzondere milieuvoorwaarden uit de meldingsakte?
ja. Vul addendum Q1 in en voeg het als bijlage Q1 bij dit formulier.
nee
3.9 Vraagt u een bijstelling van de milieuvoorwaarden in afwijking van de algemene of sectorale voorwaarden van titel II van het VLAREM?
U kunt de bijstelling alleen vragen als die mogelijkheid expliciet is opgenomen in het desbetreffende artikel.
ja. Vul addendum Q2 in en voeg het als bijlage Q2 bij dit formulier.
nee
```

### flemish-permit-government-decree-2015 p-0c67ca6956ccf0d47ef6f4fd (context by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
4. Relevante potentiële effecten van de melding op de omgeving (mens en milieu)
4.1 Heeft het project mogelijke effecten op biodiversiteit of kan de aanvraag een betekenisvolle aantasting van de natuurlijke kenmerken van een speciale beschermingszone veroorzaken, zodat een voortoets, impactscoreberekening of een passende beoordeling nodig is?
ja. Voeg de gegevens die gevraagd worden in addendum E6 als bijlage E6 bij dit formulier.
nee. Er zijn geen effecten denkbaar.
4.2 Als de melding betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit, beschrijf dan de relevante potentiële effecten van de melding op de omgeving in een document dat u als bijlage E bij dit formulier voegt.
Er kunnen relevante potentiële effecten zijn op gebied van onder meer mobiliteit, bodem, watersysteem, luchtkwaliteit, geluid en trillingen, biodiversiteit, zware ongevallen of rampen, onroerend erfgoed, ruimtelijke aspecten, gezondheid en klimaat. Mogelijk zijn er relevante cumulatieve effecten met andere projecten.
Geef ook aan welke milderende maatregelen genomen zullen worden om geen effecten te veroorzaken.
```

### flemish-permit-government-decree-2015 p-9866069a63e559d5b7a456a5 (context by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
U kunt hiervoor de onderstaande tabel gebruiken.
Als er verschillende peilputten zijn, gebruikt u een kolom per peilput.
Bij naam gebruikt u dezelfde naam als in vraag 12.
Conform bijlage 5.53.1 van titel II van het VLAREM voegt u een boorverslag en putschema toe als de put al geboord is. De gegevens die hierop te vinden zijn, hoeven niet bijkomend in de tabel te worden opgenomen.
peilputten
naam: naam:
nummer op het uitvoeringsplan
(verwachte) datum aanleg
(verwachte) boorfirma
boorverslag ja nee ja nee
putschema ja nee ja nee
3 14 Voeg bij het formulier de resultaten van de debiet-, peil- en temperatuursmetingen en kwaliteitsanalyses, uitgevoerd conform de bijzondere vergunningsvoorwaarden van de bestaande vergunning, of ter uitvoering van artikel 5.53.6.2.9 en artikel 5.53.6.4.5 van titel II van het VLAREM, voor zover van toepassing. De resultaten worden toegevoegd in overzichtelijke tabellen en grafieken. U hoeft deze bijlage alleen toe te voegen als die resultaten niet gerapporteerd zijn via het IMJV.
15 Heeft de aanvraag betrekking op de winning van grondwater die behoort tot een grondwaterwinningseenheid met een totale capaciteit, inclusief de geplande grondwaterwinning, van meer dan 2500 m³ per dag of van meer dan 500.000 m³ per jaar?
De bemaling voor het verwezenlijken van werken of de aanleg van nutsvoorzieningen, of een proefbemaling, hoeft niet meegeteld te worden in de totale capaciteit. Een drainering behoort niet tot de grondwaterwinningseenheid.
ja. Voeg de volgende documenten bij het formulier:
een hydrogeologische studie. Voeg die studie toe als bijlage RH, zoals beschreven in addendum RH;
een technisch rapport waarin het effect, met inbegrip van de gevolgen op de natuur en het natuurlijk milieu, van de geplande grondwaterwinning op de openbare en private bovengrondse eigendommen is bestudeerd en omschreven.
nee
```

### flemish-permit-government-decree-2015 p-ad48a4af4c997e9ac0b3dca8 (cited by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
Addendum R53B Bemalingen
Voeg de gegevens als bijlage R53B bij het formulier.
U moet de volgende vragen beantwoorden:
bij een proefbemaling (indelingsrubriek 53.1.1°): vraag 1, 2, 4, 5, 11, 12 en 13;
bij een tijdelijke bemaling (indelingsrubriek 53.2): vraag 1, en 4 tot en met 13;
bij een permanente bemaling (indelingsrubriek 53.5): vraag 3 tot en met 13, en 16 tot en met 18;
bij een lozing van bemalingswater (indelingsrubriek 3.8): vraag 14 tot en met 15.
OS3 1 Vul de gegevens van de proef- en tijdelijke bemaling in.
Vul een nieuwe kolom in per bemalingseenheid. Een bemalingseenheid bestaat uit bemalingsinstallaties van hetzelfde type die uit dezelfde watervoerende laag grondwater onttrekken en die in dezelfde rubriek ingedeeld zijn. Voor bemalingsinstallaties van hetzelfde type moeten dus meerdere kolommen ingevuld worden, als ze bijvoorbeeld grondwater oppompen uit een andere watervoerende laag. De contour van de bemalingseenheid moet de zone omvatten waarbinnen de bemalingsfilters, bemalingsputten of drains zich bevinden, en moet binnen de contour van de IIOA gelegen zijn.
Bij naam mag u een vrij te kiezen naam invullen.
Bij type vermeldt u spanningsbemaling of ander type bemaling.
Bij maximale diepte bemalingseenheid geeft u het diepste punt op van de bemalingseenheid ten opzichte van het maaiveld.
De maximale verlaging van het grondwaterpeil wordt gedefinieerd als de verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf. U geeft die weer in meter onder het maaiveld.
Bij watervoerende laag (HCOV) gebruikt u de codering die is opgenomen in bijlage 2bis bij titel II van het VLAREM.
Voor de indelingsrubrieken 53.1.1°, 53.2 en 53.11.1° vult u een nettodebiet in, voor de indelingsrubriek 53.11.2° vult u bijkomend een brutodebiet in. Het nettodebiet is het volume opgepompt grond- of bemalingswater, verminderd met het volume grond- of bemalingswater dat in dezelfde watervoerende laag wordt teruggebracht als waaruit het is opgepompt, per tijdseenheid.
Geef aan of het een nieuwe bemalingseenheid betreft, een bestaande waar niets aan veranderd wordt, een verandering, of een (gedeeltelijke) stopzetting van een bemalingseenheid.
bemalingseenheden
naam: naam: naam: naam:
type
maximale diepte bemalingseenheid (m)
```

### flemish-permit-government-decree-2015 p-f502453b0b7e5f00cb55615d (context by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
maximale verlaging van het grondwaterpeil (m)
watervoerende laag (HCOV)
maximaal netto dagdebiet (m³/dag)
maximaal bruto dagdebiet (m³/dag)
termijn (aantal dagen)
indelingsrubriek
ook ingedeeld in 53.11
3
2 Geef aan wat er met het onttrokken grondwater, afkomstig van de proefbemaling (indelingsrubriek 53.1.1°), gebeurt.
weer in de ondergrond brengen
nuttig gebruik
lozing in oppervlaktewater of kunstmatige afvoerweg voor hemelwater. Ga naar vraag 11.
lozing in openbare riolering. Ga naar vraag 11.
Motiveer de bovenstaande keuze.
Bespreek de noodzaak van de proefbemaling, en welke parameters u zult onderzoeken.
OS3 3 Vul de gegevens van de permanente bemaling in.
Vul een nieuwe kolom in per bemalingseenheid. Een bemalingseenheid bestaat uit bemalingsinstallaties van hetzelfde type die uit dezelfde watervoerende laag grondwater onttrekken en die in dezelfde rubriek ingedeeld zijn. Voor bemalingsinstallaties van hetzelfde type moeten dus meerdere kolommen ingevuld worden, als ze bijvoorbeeld grondwater oppompen uit een andere watervoerende laag. De contour van de bemalingseenheid moet de zone omvatten waarbinnen de bemalingsfilters, bemalingsputten of drains zich bevinden, en moet binnen de contour van de IIOA gelegen zijn.
Bij naam mag u een vrij te kiezen naam invullen.
Bij type vermeldt u verbuisde boorput, niet-verbuisde boorput, filterput, batterij, ringput/steenput, drainagebuis of ander type.
Bij maximale diepte bemalingseenheid geeft u het diepste punt op van de bemalingseenheid ten opzichte van het maaiveld.
```

### flemish-permit-government-decree-2015 p-56635c8b4898ed410d004b82 (context by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
handelingen binnen in gebouwen. Vul addendum B17 in en voeg het als bijlage B17 bij dit formulier
vellen van bomen of reliëfwijzigingen. Vul addendum B20 in en voeg het als bijlage B20 bij dit formulier
2.2 Bent u al begonnen met de uitvoering van de stedenbouwkundige handelingen die u nu meldt?
Ja, er is geen proces-verbaal opgesteld.
Ja, er is een proces-verbaal opgesteld. Vul de gegevens in van het proces-verbaal.
datum dag maand jaar
opsteller
Ja, er is een rechterlijke uitspraak gedaan. Vul de gegevens in van de rechterlijke uitspraak.
datum dag maand jaar
opsteller
nee
2.3 Ga na of de voorziene stedenbouwkundige handelingen geen problemen met zich meebrengen op het vlak van waterhuishouding.
Vul hiertoe addendum B25 in en voeg het als bijlage B25 bij dit formulier.
"
2.4 Voeg de plannen en de documenten over de stedenbouwkundige handelingen bij dit formulier. Maak het dossier op volgens het van toepassing zijnde normenboek, dat de Vlaamse administratie ter beschikking stelt. Voeg de plannen en documenten als bijlage B27.X bij dit formulier, waarbij u de X invult overeenkomstig het normenboek.
```

### flemish-rainwater-decree-2023 p-0b10f6680b331fa6ea4ad361 (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Hoofdstuk 5. Wijzigingsbepalingen (... - ...)
```

### flemish-rainwater-decree-2023 p-4dc82e955b7e7db11736821e (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 13. ( 02/10/2023 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 16/07/2010 Besluit van de Vlaamse Regering tot bepaling van [stedenbouwkundige] handelingen waarvoor geen [omgevingsvergunning] nodig is 2.1.
Inhoud
In artikel 2.1 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 juli 2020, worden de volgende wijzigingen doorgevoerd:
1° aan punt 8° wordt de volgende zinsnede toegevoegd:
“en voor zover het hemelwater dat op de niet-overdekte constructies valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert”;
2° het punt 9° wordt vervangen door wat volgt:
“9° de strikt noodzakelijke toegangen tot en opritten naar het gebouw of de gebouwen, voor zover het hemelwater dat erop valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten;”;
3° aan punt 11° wordt de volgende zin toegevoegd:
“Het hemelwater dat op de bijgebouwen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodem;”.
```

### flemish-rainwater-decree-2023 p-8faf2910091eda98ca68b45c (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 14. ( 02/10/2023 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 16/07/2010 Besluit van de Vlaamse Regering tot bepaling van [stedenbouwkundige] handelingen waarvoor geen [omgevingsvergunning] nodig is 3.1.
Inhoud
In artikel 3.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2014, 15 juli 2016 en 7 mei 2021, wordt het punt 8° vervangen door wat volgt:
“8° de strikt noodzakelijke toegangen tot en opritten naar het gebouw of de gebouwen, voor zover het hemelwater dat erop valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten;”.
```

### flemish-rainwater-decree-2023 p-2b787a53633803d64dc26bf8 (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 15. ( 02/10/2023 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 16/07/2010 Besluit van de Vlaamse Regering tot bepaling van [stedenbouwkundige] handelingen waarvoor geen [omgevingsvergunning] nodig is 4.4.
Inhoud
Aan artikel 4.4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 juli 2016, wordt een punt 6° toegevoegd, dat luidt als volgt:
“6° het hemelwater dat op de constructies valt, infiltreert op natuurlijke wijze op het eigen goed in de bodem.”.
```

### flemish-rainwater-decree-2023 p-ed6c05103523fcca6b93f65d (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 16. ( 02/10/2023 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 16/07/2010 Besluit van de Vlaamse Regering tot bepaling van [stedenbouwkundige] handelingen waarvoor geen [omgevingsvergunning] nodig is 5.2.
Inhoud
In artikel 5.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 17 januari 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015, 15 juli 2016, 7 mei 2021 en 25 november 2022, wordt het punt 3° vervangen door wat volgt:
“3° de strikt noodzakelijke toegangen tot en opritten naar de agrarische bedrijfsgebouwen, inclusief de bedrijfswoning, voor zover het hemelwater dat erop valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten;”.
```

### flemish-rainwater-decree-2023 p-857b0d04ecf6d4978f69fcaa (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 17. ( 02/10/2023 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 16/07/2010 Besluit van de Vlaamse Regering tot bepaling van [stedenbouwkundige] handelingen waarvoor geen [omgevingsvergunning] nodig is 8.2.
Inhoud
In artikel 8.2 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 28 september 2018, wordt punt 7° hernomen in de volgende lezing:
“7° het hemelwater dat op de gebouwen, constructies en verhardingen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodem.”.
```

