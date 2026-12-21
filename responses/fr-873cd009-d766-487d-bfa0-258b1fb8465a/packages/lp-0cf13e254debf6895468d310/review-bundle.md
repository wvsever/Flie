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
  "seconds": 10.7,
  "detail": "run by the remote factory executor at 25aea64338cd812174641936e4cdf7e54b52160b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.5,
  "detail": "run by the remote factory executor at 25aea64338cd812174641936e4cdf7e54b52160b"
 }
]
```

## lk-07fa74d0-855f-454c-8f7d-be38f9dea8db

- inputSha256: `1ceb210133981382b2b9f9aa33764ab24159b3ebd01e505b5c35952bcb0b517f`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-c6811e36d20ff58989a2dc30 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-07eb2ebb82cb67391885fc34 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-ee1947cf76b3130ca81e50d7 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-f7cce2f204ad4694d0ea1408 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-57ae1811c145dda158379e08 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-340716f46485b863b2814211 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-07fa74d0-855f-454c-8f7d-be38f9dea8db","kind":"obligation","title":"Flemish traffic regulation art. 55, with art. 52 (from 1 June 2027): signalling works on the public road is the duty of whoever carries out the works; priority, prohibition, mandatory, stopping and parking signs or temporary lane markings may only be placed with the authorisation of the Flemish minister or delegate (motorways) or the mayor or delegate (other public roads), the authorisation always names the signs used, and the executor removes them as soon as the works end; the ministers set how works and obstructions are signalled","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"Art. 55. Het signaleren van werken op de openbare weg valt ten laste van diegene die de werken uitvoert."},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"Als verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden, moeten worden gebruikt, mogen die verkeerstekens alleen worden aangebracht op voorwaarde dat daarvoor toelating is gegeven door een van de volgende personen:"},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, of de gemachtigde van de minister, als het een autosnelweg betreft;"},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"de burgemeester of de gemachtigde van de burgemeester, als het een andere openbare weg betreft dan de openbare weg, vermeld in punt 1"},{"id":"e5","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"De toelating, vermeld in het tweede lid, bepaalt altijd de verkeerstekens die zullen worden gebruikt."},{"id":"e6","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"Diegene die de werken uitvoert neemt de verkeerstekens, vermeld in het tweede lid, weg, zodra de werken zijn be�indigd."},{"id":"e7","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-57ae1811c145dda158379e08","quote":"bepalen samen de minimale afmetingen en de bijzondere plaatsingsvoorwaarden van de verkeerstekens"},{"id":"e8","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-57ae1811c145dda158379e08","quote":"en ook de manier waarop de werken en verkeersbelemmeringen worden gesignaleerd."}],"actor":{"text":"Whoever carries out works on the public road in the Flemish Region (contractor or other executor).","evidenceIds":["e1"]},"action":{"text":"Signals the works; places priority, prohibition, mandatory, stopping and parking signs or temporary lane markings only with the required authorisation, and removes them as soon as the works end.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"Authorisation from the Flemish minister for mobility and transport or the minister's delegate on a motorway, and from the mayor or the mayor's delegate on any other public road.","evidenceIds":["e3","e4"]},{"text":"The authorisation always specifies the signs to be used.","evidenceIds":["e5"]},{"text":"The minimum dimensions and placement of signs, and how works and obstructions are signalled, are set jointly by the two Flemish ministers (art. 52).","evidenceIds":["e7","e8"]}],"timing":[{"text":"Signs placed under the authorisation are removed as soon as the works have ended.","evidenceIds":["e6"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The extraction replaces some characters (§, °, ë) with a replacement character; the quotations keep it. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","How works must be signalled (dimensions, placement) is left to a joint decree of the two ministers (art. 52), not archived; whether the ministerial decree of 7 May 1999 continues to apply in Flanders is unknown (see REG-21d350fa).","Art. 55 does not say that the authorisation must be kept on site; this proposition claims no such duty.","Flie could keep, per site, the authorisation reference, the signs it names and the date they were removed as the company's own record; it should not decide whether an authorisation is needed.","Terms take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road (art. 2), which is not archived with this source and was not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-141dd9e1-aef5-4ddb-ae25-59cef321576c

- inputSha256: `8c1dde6b857f7844b73ee6775dfc5539c1683084af23b68287cdf8087dab169d`
- dependencyDigests: `{}`
- passages: flemish-supplementary-traffic-regulations-decree-2008-05-16/p-c4b5c293552bad510c250e43 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-acdcc323c1d8e63d83885564 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-028d9b04174da38322faa5a4 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-44f7e9e233a6a0c33e63aefc (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-0c3ae8d803aed96d20c5818e (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-39c0b730522ee33b08f67242 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-7e9fd63c04d80dd7c2e7af45 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-3e6ec4fb0300b26c5ccc4b00 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-012c9649bf4573273f082f6c (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-5566286e9ed06aec86bcb6e1 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-7e457991cce9dea11f8d2e0c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-141dd9e1-aef5-4ddb-ae25-59cef321576c","kind":"obligation","title":"Flemish decree of 16 May 2008 on supplementary traffic regulations and the placing and cost of traffic signs, arts. 7, 8 and 10 (Codex Vlaanderen, article versions from 5 April 2009): works in progress on the public road are marked by whoever carries out the works; obstructions are marked by whoever caused them, and if that person fails the road authority does it at that person's cost; other traffic signs are placed by the authority managing the road, and the authority that placed them bears their cost","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-acdcc323c1d8e63d83885564","versionId":"1108482","versionStart":"2009-04-05","quote":"Werken in uitvoering op de openbare weg worden aangeduid door degene die de werken uitvoert."},{"id":"e2","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-acdcc323c1d8e63d83885564","versionId":"1108482","versionStart":"2009-04-05","quote":"Verkeersbelemmeringen worden aangeduid door degene die ze heeft doen ontstaan. Ingeval hij hierin tekortschiet neemt de overheid die het beheer over de weg heeft die verplichting op zich."},{"id":"e3","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-44f7e9e233a6a0c33e63aefc","versionId":"1108484","versionStart":"2009-04-05","quote":"De kosten van de aanduiding van de verkeersbelemmering die de overheid die het beheer over de weg heeft, heeft gedaan ingeval degene die de hindernis heeft doen ontstaan dit nalaat, worden evenwel door die laatste gedragen."},{"id":"e4","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-c4b5c293552bad510c250e43","versionId":"1108481","versionStart":"2009-04-05","quote":"De verkeerstekens worden geplaatst door de overheid die het beheer over de weg heeft."},{"id":"e5","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-7e9fd63c04d80dd7c2e7af45","versionId":"1108475","versionStart":"2009-04-05","quote":"Dit decreet regelt een gewestaangelegenheid."},{"id":"e6","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-5566286e9ed06aec86bcb6e1","versionId":"1108489","versionStart":"2009-04-05","quote":"De Vlaamse Regering bepaalt de datum waarop dit decreet in werking treedt."},{"id":"e7","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-44f7e9e233a6a0c33e63aefc","versionId":"1108484","versionStart":"2009-04-05","quote":"De kosten, verbonden aan het plaatsen, onderhouden en vernieuwen van de verkeerstekens, worden gedragen door de overheid die ze heeft geplaatst."}],"actor":{"text":"Whoever carries out works on the public road in the Flemish Region (for example a construction company), or causes an obstruction there.","evidenceIds":["e1","e2","e5"]},"action":{"text":"Mark the works in progress, or the obstruction caused, on the public road.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Other traffic signs are placed by the authority managing the road (art. 7); the cost of placing, maintaining and renewing traffic signs is borne by the authority that placed them (art. 10).","evidenceIds":["e4","e7"]}],"exceptions":[{"text":"If whoever caused an obstruction fails to mark it, the road authority takes over the obligation and the cost of that marking is borne by whoever caused the obstruction.","evidenceIds":["e2","e3"]}],"timing":[{"text":"The decree entered into force on a date set by the Flemish Government; the Codex article versions start on 5 April 2009.","evidenceIds":["e6"]}],"limitations":["Quoted from the Codex Vlaanderen copy of the Flemish decree of 16 May 2008 (source flemish-supplementary-traffic-regulations-decree-2008-05-16); the version dates are Codex's article-version dates, not dates read from the Gazette or the implementing decree.","How works must be marked (signs, distances, lights, the road-works permit or signalling permit a road authority or municipality may require) is not in this decree and was not read: it is in the Highway Code, the ministerial decree on road signs and in municipal or regional rules. Whether the register entry REG-21d350fa-36ce-433c-9ee8-9e67afa27362 already covers these sources was not checked.","Who 'carries out the works' when a main contractor uses a subcontractor is not stated in the quoted text; contracts usually settle it, and that was not examined.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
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

## lk-727cf6b8-b0e5-4268-8fee-77964b08b099

- inputSha256: `ac44e0288606a0a2e1f5522b6e74c2cb22fb2b87ba3342a5d6e4636103425a51`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-c00a75c77bfe7fca58bfa324 (context), flemish-rainwater-decree-2023/p-b9bb62197a1b895e2d3ed92c (cited), flemish-rainwater-decree-2023/p-18a7fac83783015e8050afec (context), flemish-rainwater-decree-2023/p-0df3d7900a5b86d2279d7853 (context), flemish-rainwater-decree-2023/p-80ac819dd79e2985fc3d1a7e (cited), flemish-rainwater-decree-2023/p-71f295c02bdfd03acc21c734 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-727cf6b8-b0e5-4268-8fee-77964b08b099","kind":"obligation","title":"Flemish rainwater regulation 2023 art. 10 (version from 2 October 2023): part or all of the roofs of the building concerned, including existing roofs not yet connected, are connected to the rainwater tank, infiltration or buffer facility, and part or all of the paving, including existing paving, to the infiltration or buffer facility, at least for the counted drained surface, unless this needs additional pipes under or through existing buildings or other regulation forbids it","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-b9bb62197a1b895e2d3ed92c","quote":"Een deel van of alle daken van de overdekte constructie of het gebouw in kwestie, met inbegrip van de bestaande daken, voor zover deze nog niet zijn aangesloten, worden op de hemelwaterput, de infiltratievoorziening of de buffervoorziening aangesloten, behalve als daarvoor bijkomende leidingen onder of door bestaande gebouwen moeten worden aangelegd of als dat door andere regelgeving wordt verboden. Het aan te sluiten deel is minstens zo groot als de in rekening te brengen afwaterende oppervlakte van de daken, berekend overeenkomstig artikel 8, §2, 2°."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-b9bb62197a1b895e2d3ed92c","quote":"Een deel van of alle verhardingen, met inbegrip van de bestaande verhardingen, voor zover deze nog niet zijn aangesloten, worden op de infiltratievoorziening of de buffervoorziening aangesloten, behalve als daarvoor bijkomende leidingen onder of door bestaande gebouwen moeten worden aangelegd of als dat door andere regelgeving wordt verboden. Het aan te sluiten deel is minstens zo groot als de in rekening te brengen afwaterende oppervlakte van de verhardingen, berekend overeenkomstig artikel 8, §2, 1°."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-80ac819dd79e2985fc3d1a7e","quote":"Voor de delen van het dakoppervlak die voorzien zijn van een groendak, is de aansluiting op een hemelwaterput niet verplicht."}],"actor":{"text":"Whoever carries out the acts of art. 4 and installs the rainwater facilities.","evidenceIds":["e1","e2"]},"action":{"text":"Connects roofs to the rainwater tank, infiltration or buffer facility and paving to the infiltration or buffer facility, including existing roofs and paving not yet connected.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Not where additional pipes under or through existing buildings would be needed, or where other regulation forbids the connection.","evidenceIds":["e1","e2"]},{"text":"Roof parts fitted with a green roof need not be connected to a rainwater tank (art. 7 § 5); that paragraph speaks only of the tank, not of the infiltration or buffer facility.","evidenceIds":["e3"]}],"quantities":[{"text":"The connected part is at least as large as the counted drained surface of the roofs (art. 8 § 2, 2°) and of the paving (art. 8 § 2, 1°).","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 10 February 2023 (Hemelwaterverordening 2023), recorded as the consolidation applicable on 7 December 2026 (SHA-256 c9b2685c…); the article is marked '02/10/2023 - ...'. Later amendments were not checked. Art. 19 required provincial and municipal planning regulations to be brought into line within 24 months; whether a local regulation adds rules for a given site was not checked.","The obligations apply to the acts listed in art. 4 (building, rebuilding, extending or converting covered constructions with drainage works, laying or relaying paving, new drainage) unless rainwater infiltrates naturally on own land; the decree addresses the permit applicant and builder, and whether a contractor's own works trigger it was not assessed.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-79e5a18b-750e-40be-92ff-4198872fe339

- inputSha256: `d2917449ecfb8ab4bf6e2273c1f75cf959763cdaa65db136e2734970193de803`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-7f7c3c0f6cd4cf1c1043fac6 (context), flemish-rainwater-decree-2023/p-ee8b8648599b4ed5b6bd6ebb (cited), flemish-rainwater-decree-2023/p-b3b325da54cf5b29399eb0f7 (context), flemish-rainwater-decree-2023/p-4d314f3b8558fb42708b064a (context), flemish-rainwater-decree-2023/p-79831a29e6baba146fb84b03 (cited), flemish-rainwater-decree-2023/p-d136b0b9ac76a72317a40337 (context), flemish-rainwater-decree-2023/p-23e3f63568f9f8939ad78680 (context), flemish-rainwater-decree-2023/p-4ae7427e20598f1879a24da5 (cited), flemish-rainwater-decree-2023/p-b466c1412f4c722eaa405bf6 (context), flemish-rainwater-decree-2023/p-e94f9e2614bdee4a677462dc (context), flemish-rainwater-decree-2023/p-ec0930d70a614f2ba8a749b4 (cited), flemish-rainwater-decree-2023/p-6b7e26b6ec659c8dd57080e9 (context), flemish-rainwater-decree-2023/p-c8a47cc8e4e4852933e7840c (context), flemish-rainwater-decree-2023/p-da557c0e46e3344e6ad37b43 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-79e5a18b-750e-40be-92ff-4198872fe339","kind":"exception","title":"Rainwater Regulation 2023 arts. 4 and 22 (in force from 2 October 2023): acts on public domain fully exempt from permit under art. 10 of the exemption decree of 16 July 2010 fall outside the regulation and are carried out under the code of good practice for sewer systems of 20 August 2012; replacing the top layer of paving is not relaying when a foundation layer is present and kept; the obligations apply to public domain for permit applications filed from 7 January 2025, except public domain that is part of a land-subdivision application; the explanatory report names a local trench, speed ramps, raised junctions and trenches made only to lay or change a utility as examples outside the regulation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ee8b8648599b4ed5b6bd6ebb","quote":"Het vervangen van de afwerkingslaag van een verharding wordt niet beschouwd als het heraanleggen van een verharding, als een funderingslaag aanwezig is en behouden blijft."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ee8b8648599b4ed5b6bd6ebb","quote":"Handelingen op openbaar domein die volledig van vergunning vrijgesteld zijn op basis van artikel 10 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, vallen niet onder dit besluit. Deze handelingen worden uitgevoerd conform het ministerieel besluit van 20 augustus 2012 tot vaststelling van een code van goede praktijk voor het ontwerp en de aanleg van rioleringssystemen"},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"De verplichtingen, opgenomen in dit besluit, zijn van toepassing op het openbaar domein op aanvragen voor een omgevingsvergunning, ingediend vanaf 7 januari 2025, met uitzondering van het openbaar domein dat deel uitmaakt van een aanvraag tot omgevingsvergunning voor het verkavelen van gronden."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4ae7427e20598f1879a24da5","quote":"Vallen bijgevolg niet onder de verordening: een plaatselijke sleuf, de aanleg van een verkeersdrempel, een verhoogd kruispunt en dergelijke."},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4ae7427e20598f1879a24da5","quote":"Ook sleuven, die gemaakt worden over lange afstand, maar louter om een nutsvoorziening aan te leggen of te wijzigen, worden uitgesloten van het toepassingsgebied."},{"id":"e6","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ec0930d70a614f2ba8a749b4","quote":"Het is hier dus belangrijk om te benadrukken dat dit voor vrijgestelde handelingen zoals de heraanleg van wegen binnen het bestaande profiel, geen vrijgeleide is om niets te doen. De code legt ook voor deze vrijgestelde handelingen (zowel aan gemeentewegen als aan gewestwegen) eisen op rond infiltratie en buffering."},{"id":"e7","sourceId":"flemish-rainwater-decree-2023","passageId":"p-da557c0e46e3344e6ad37b43","quote":"Met heraanleg wordt bedoeld dat ook de funderingslaag wordt vervangen."},{"id":"e8","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ec0930d70a614f2ba8a749b4","quote":"Zodra voor het project van de wegenwerken op openbaar domein een vergunning nodig is, geldt de verordening, met inbegrip van de uitzonderingsregeling."}],"actor":{"text":"Road and utility works on public domain (road authority and the contractors who carry out the works).","evidenceIds":["e2","e5"]},"action":{"text":"Acts fully exempt from permit under art. 10 of the exemption decree fall outside the regulation but follow the code of good practice for sewer systems.","evidenceIds":["e2","e6"]},"conditions":[{"text":"The exclusion covers only acts fully exempt from a permit under art. 10 of the exemption decree; per the report, once the road-works project needs a permit the regulation applies, including its exception rule.","evidenceIds":["e2","e8"]},{"text":"Replacing only the top layer while a foundation layer is present and kept is not relaying paving; per the report, relaying means the foundation is also replaced.","evidenceIds":["e1","e7"]}],"exceptions":[{"text":"Per the explanatory report: local trenches, speed ramps, raised junctions and long trenches made only to lay or change a utility fall outside the regulation.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Public-domain obligations apply to permit applications filed from 7 January 2025, except public domain that is part of a land-subdivision application.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 10 February 2023 establishing a regional urban-development regulation on rainwater (Hemelwaterverordening van 2023), 'Geconsolideerde versie die geldt op 07/12/2026' (SHA-256 c9b2685c…). The articles are shown as '( 02/10/2023 - ... )'; any amendment after the archive date was not verified.","Quotations from the report to the Flemish Government and the Council of State advice reproduced in the same Codex document are explanatory legislative history, not binding text; the operative article governs where they differ.","Art. 10 of the exemption decree of 16 July 2010 is archived (flemish-permit-free-acts-decree-2010-07-16) and recorded in lk-e13cab2c-e8ed-4448-8753-ad2bcf503c93; which road or utility works are 'fully exempt' must be checked against that article, not against the report. The report's list of art. 10 exemptions paraphrases the text as it stood in 2023 and differs from the archived text (updated to 26 November 2026): for example, art. 10, 2° now withholds the exemption for changing an existing paving only where a permeable paving is replaced by a non-permeable one, and 6° now concerns covered cycle sheds. The code of good practice of 20 August 2012 is not archived and was not read. Arts. 21 and 22 are also recorded in lk-af24bb53-dc42-4d59-bed9-dac3b857de36.","For a road or utility contractor in Flie, a work order flag could record whether the client says the works are permit-exempt; Flie must not decide this.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-827f6d2e-8ad9-45f7-b71c-033530861c5d

- inputSha256: `78168989a5b7e233f4f6b7c2cacaf9df998d9c2425edda418fdb415af632bc9b`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-1d9be1dc2daecbd80806940c (context), flemish-rainwater-decree-2023/p-1e8423ac283d9964237eb30a (cited), flemish-rainwater-decree-2023/p-eadbb54f4e2b1e31f758349d (cited), flemish-rainwater-decree-2023/p-c0dde57d3fb24129a823557f (cited), flemish-rainwater-decree-2023/p-50078d8aa3150b14ad0ac494 (cited), flemish-rainwater-decree-2023/p-c00a75c77bfe7fca58bfa324 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-827f6d2e-8ad9-45f7-b71c-033530861c5d","kind":"obligation","title":"Flemish rainwater regulation 2023 art. 8 §§ 3-6 (version from 2 October 2023): infiltration facilities are built above ground unless the applicant shows with reasons that underground construction is unavoidable; the infiltration surface is at least 8% of the counted drained surface and the buffer volume at least 33 litres per m²; above 1000 m² of drained surface and a depth over 50 cm the permit application shows with a groundwater level measurement and at least three infiltration tests that the design is justified; volumes are measured between the lowest outlet and the average highest groundwater level; the emergency overflow lies less than 30 cm below ground level","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-1e8423ac283d9964237eb30a","quote":"Infiltratievoorzieningen worden bovengronds aangelegd, tenzij de vergunningsaanvrager gemotiveerd aantoont dat de ondergrondse aanleg onvermijdbaar is."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-eadbb54f4e2b1e31f758349d","quote":"De infiltratieoppervlakte van de infiltratievoorziening bedraagt minimaal 8% van de in rekening te brengen afwaterende oppervlakte, vermeld in paragraaf 2. Het buffervolume van de infiltratievoorziening bedraagt minimaal 33 liter per vierkante meter in rekening te brengen afwaterende oppervlakte als vermeld in paragraaf 2."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-eadbb54f4e2b1e31f758349d","quote":"Als de in rekening te brengen en aan te sluiten afwaterende oppervlakte vermeld in paragraaf 2, groter is dan 1.000 vierkante meter, en de infiltratievoorziening dieper dan 50 centimeter is, wordt in de vergunningsaanvraag aan de hand van een grondwaterpeilmeting en minstens drie infiltratieproeven aangetoond dat de wijze van aanleg verantwoord is."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-c0dde57d3fb24129a823557f","quote":"Het infiltratievolume en de infiltratieoppervlakte van de infiltratievoorziening worden bepaald tussen de laagst gelegen afvoer en de gemiddelde hoogste grondwaterstand of de bodem van de infiltratievoorziening als die zich boven de gemiddelde hoogste grondwaterstand bevindt. Tot op een diepte van 50 centimeter wordt geacht dat de bodem boven de gemiddelde hoogste grondwaterstand gelegen is, tenzij uit de meting vermeld in paragraaf 4 dit anders blijkt te zijn."},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-50078d8aa3150b14ad0ac494","quote":"De noodoverlaat van infiltratievoorzieningen wordt aangelegd conform artikel 6.2.2.1.2, §4, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, met uitzondering van de verplichting voor gebruik. De noodoverlaat bevindt zich op minder dan 30 centimeter onder het maaiveld."}],"actor":{"text":"The permit applicant and whoever designs and builds the infiltration facility.","evidenceIds":["e1","e3"]},"action":{"text":"Builds the infiltration facility above ground with at least the minimum infiltration surface and buffer volume, and places the emergency overflow less than 30 cm below ground level.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"Above 1000 m² of counted and connected drained surface and a facility deeper than 50 cm, the permit application must justify the design with a groundwater level measurement and at least three infiltration tests.","evidenceIds":["e3"]}],"exceptions":[{"text":"Underground construction only if the applicant shows with reasons that it is unavoidable.","evidenceIds":["e1"]},{"text":"The overflow follows VLAREM II art. 6.2.2.1.2 § 4 except the duty of use.","evidenceIds":["e5"]}],"quantities":[{"text":"Infiltration surface at least 8% and buffer volume at least 33 l/m² of the counted drained surface.","evidenceIds":["e2"]},{"text":"Volume and surface counted between the lowest outlet and the average highest groundwater level (or the bottom of the facility if higher); up to 50 cm depth the bottom is presumed above that level unless the measurement shows otherwise.","evidenceIds":["e4"]},{"text":"Overflow less than 30 cm below ground level.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 10 February 2023 (Hemelwaterverordening 2023), recorded as the consolidation applicable on 7 December 2026 (SHA-256 c9b2685c…); the article is marked '02/10/2023 - ...'. Later amendments were not checked. Art. 19 required provincial and municipal planning regulations to be brought into line within 24 months; whether a local regulation adds rules for a given site was not checked.","The obligations apply to the acts listed in art. 4 (building, rebuilding, extending or converting covered constructions with drainage works, laying or relaying paving, new drainage) unless rainwater infiltrates naturally on own land; the decree addresses the permit applicant and builder, and whether a contractor's own works trigger it was not assessed.","VLAREM II art. 6.2.2.1.2 § 4 was not re-read for this proposition.","Where the site team builds the facility, a site checklist could hold the measured dimensions and overflow depth as the company's own record; Flie should not decide whether underground construction was justified.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-ad6fc243-c570-4930-b2a9-a1bbc78b7784

- inputSha256: `32838a51d0c21826225d2c9b2faf9fb4233a854c57e7ac4efd4b4717f478d5ff`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-641c0b256ecdd9d03acdab91 (context), flemish-rainwater-decree-2023/p-984a8ea5d8c4c9b46133884a (cited), flemish-rainwater-decree-2023/p-b09ec17a05dacada80469ba9 (context), flemish-rainwater-decree-2023/p-369c0c446e7550f408167c35 (context), flemish-rainwater-decree-2023/p-0df3d7900a5b86d2279d7853 (cited), flemish-rainwater-decree-2023/p-80ac819dd79e2985fc3d1a7e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ad6fc243-c570-4930-b2a9-a1bbc78b7784","kind":"obligation","title":"Flemish rainwater regulation 2023 art. 7 § 4 (version from 2 October 2023): every rainwater tank (hemelwaterput) is fitted with a working pump and one or more tap points unless they can be fed by gravity; supply pipes run to every toilet, to the planned washing-machine location of each connected dwelling and to the garden, the collected water is used as much as possible for uses not needing drinking-water quality, the emergency overflow goes to an infiltration or buffer facility where present or required (otherwise it meets VLAREM II art. 6.2.2.1.2 § 4), and the tank volume is the whole volume below the overflow","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-984a8ea5d8c4c9b46133884a","quote":"Bij nieuwbouw of herbouw van een gebouw, bij verbouwing van een bestaand gebouw met werken aan de afwatering of uitbreiding van een bestaand gebouw, dat een woongelegenheid bevat, is de plaatsing van een of meer hemelwaterputten verplicht."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-0df3d7900a5b86d2279d7853","quote":"Elke hemelwaterput wordt uitgerust met een operationele pompinstallatie en een of meer aftappunten die het gebruik van het opgevangen hemelwater mogelijk maken, tenzij de aftappunten gravitair gevoed kunnen worden."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-0df3d7900a5b86d2279d7853","quote":"Er worden aanvoerleidingen aangelegd naar elk toilet en naar de plaats waar de wasmachine is gepland, van elke aan te sluiten woongelegenheid, en naar de tuin, indien aanwezig. Het opgevangen hemelwater wordt maximaal gebruikt voor toepassingen waar geen drinkwaterkwaliteit voor nodig is, waaronder toiletspoeling, poetswater, wasmachine en gebruik buiten."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-0df3d7900a5b86d2279d7853","quote":"De noodoverlaat van de hemelwaterput wordt aangesloten op een infiltratievoorziening of een buffervoorziening als die aanwezig of verplicht is conform artikel 8 of 9 van dit besluit. Als dat niet het geval is, voldoet de noodoverlaat aan de bepalingen, vermeld in artikel 6.2.2.1.2, §4, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne."},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-0df3d7900a5b86d2279d7853","quote":"Het volume van de hemelwaterput wordt bepaald als het volledige volume water dat opgevangen kan worden onder de noodoverlaat of onder het peil waarop het water op een andere wijze de hemelwaterput kan verlaten in geval van gecombineerde voorzieningen."}],"actor":{"text":"Whoever builds, rebuilds, converts with drainage works or extends a building or covered construction for which art. 7 requires a rainwater tank (in practice the builder and the installer who fits the tank).","evidenceIds":["e1","e2"]},"action":{"text":"Fits each rainwater tank with a working pump and tap points, lays supply pipes to every toilet, the planned washing-machine place of each connected dwelling and the garden, and connects the emergency overflow to an infiltration or buffer facility or, failing that, as VLAREM II art. 6.2.2.1.2 § 4 requires.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Art. 7 § 1 makes a tank compulsory for new building, rebuilding, conversion with drainage works or extension of a building containing a dwelling (§§ 2-3 cover several dwellings and buildings without a dwelling).","evidenceIds":["e1"]}],"exceptions":[{"text":"No pump is needed where the tap points can be fed by gravity.","evidenceIds":["e2"]},{"text":"Supply to the garden only if there is a garden.","evidenceIds":["e3"]}],"quantities":[{"text":"The tank volume counted is the whole volume of water that can be held below the emergency overflow (or below the level where water can otherwise leave a combined facility).","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 10 February 2023 (Hemelwaterverordening 2023), recorded as the consolidation applicable on 7 December 2026 (SHA-256 c9b2685c…); the article is marked '02/10/2023 - ...'. Later amendments were not checked. Art. 19 required provincial and municipal planning regulations to be brought into line within 24 months; whether a local regulation adds rules for a given site was not checked.","The obligations apply to the acts listed in art. 4 (building, rebuilding, extending or converting covered constructions with drainage works, laying or relaying paving, new drainage) unless rainwater infiltrates naturally on own land; the decree addresses the permit applicant and builder, and whether a contractor's own works trigger it was not assessed.","Art. 7 §§ 1-3 set minimum tank volumes (5000 to 10,000 litres by roof area for one dwelling, 100 litres per m² of horizontal roof otherwise); they were read as context and are not claimed here. Art. 12 lets the permit authority grant exceptions on a reasoned request.","A completion checklist in Flie could remind the installer of the pump, tap points and supply pipes; it cannot judge whether the permit or an exception changes them.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-af24bb53-dc42-4d59-bed9-dac3b857de36

- inputSha256: `69d31509cd3b75cb89ef2dd0e76a574eb018c1768fc2ef9506cd707cc97ecc93`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-4d314f3b8558fb42708b064a (cited), flemish-rainwater-decree-2023/p-79831a29e6baba146fb84b03 (cited), flemish-rainwater-decree-2023/p-d136b0b9ac76a72317a40337 (context), flemish-rainwater-decree-2023/p-e3688f1408c29b7fd82ba8d4 (context), flemish-rainwater-guidance/p-b5ff6c568c5d35ecafd135c4 (cited), flemish-rainwater-guidance/p-5efee06dc3f0f6afdf61581a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-af24bb53-dc42-4d59-bed9-dac3b857de36","kind":"deadline","title":"Flemish rainwater regulation 2023 arts. 21-22: the regulation entered into force on 2 October 2023 and does not apply to permit applications and notifications filed before that date, nor to permit-exempt acts started before it; its obligations apply to public domain in environmental permit applications filed from 7 January 2025, except public domain that is part of an application for subdividing land; the Flemish rainwater guidance page repeats these dates","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"Dit besluit treedt in werking op 2 oktober 2023."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"De verplichtingen, opgenomen in dit besluit, zijn van toepassing op het openbaar domein op aanvragen voor een omgevingsvergunning, ingediend vanaf 7 januari 2025, met uitzondering van het openbaar domein dat deel uitmaakt van een aanvraag tot omgevingsvergunning voor het verkavelen van gronden."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4d314f3b8558fb42708b064a","quote":"Dit besluit is niet van toepassing op vergunningsaanvragen en meldingen die voor de datum van de inwerkingtreding van dit besluit worden ingediend.\nDit besluit is niet van toepassing op van vergunning vrijgestelde handelingen die voor de datum van de inwerkingtreding van dit besluit zijn aangevat."},{"id":"e4","sourceId":"flemish-rainwater-guidance","passageId":"p-b5ff6c568c5d35ecafd135c4","quote":"De Hemelwaterverordening 2023 geldt sinds 2 oktober 2023. Werken bij (her)aanleg van openbaar domein moeten aan de verplichtingen van de verordening voldoen vanaf 7 januari 2025, behalve als het openbaar domein deel uitmaakt van een aanvraag tot omgevingsvergunning voor het verkavelen van gronden."}],"actor":{"text":"Permit applicants, notifiers and those carrying out permit-exempt acts (including public road and public domain works) in Flanders.","evidenceIds":["e2","e3"]},"action":{"text":"Apply the 2023 regulation to applications and notifications filed, and exempt acts started, from 2 October 2023; for public domain, to permit applications filed from 7 January 2025.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Applications and notifications filed, and exempt acts started, before 2 October 2023 are outside the regulation.","evidenceIds":["e3"]},{"text":"Public domain that is part of an application for subdividing land is not covered by the 7 January 2025 rule.","evidenceIds":["e2"]}],"timing":[{"text":"Entry into force: 2 October 2023.","evidenceIds":["e1","e4"]},{"text":"Public domain: permit applications filed from 7 January 2025.","evidenceIds":["e2","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 10 February 2023 (Hemelwaterverordening 2023), recorded as the consolidation applicable on 7 December 2026 (SHA-256 c9b2685c…); the article is marked '02/10/2023 - ...'. Later amendments were not checked. Art. 19 required provincial and municipal planning regulations to be brought into line within 24 months; whether a local regulation adds rules for a given site was not checked.","The guidance page (flemish-rainwater-guidance, INSTRUCTION, SHA-256 a5e14834…) is an archived text snapshot of a government web page, not law; it agrees with art. 22 on both dates. The rest of that page (flood-safe building, accessibility) states no rule.","Art. 4, last subparagraph, excludes public-domain acts fully exempt under art. 10 of the exemption decree of 16 July 2010; that was read as context and is not claimed here.","For a site record, the filing date of the permit application (or the start date of exempt works) decides which rainwater rules apply; Flie can store that date but should not decide applicability.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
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

### flemish-traffic-regulation-government-decree-2024-07-19 p-c6811e36d20ff58989a2dc30 (context by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 54. Het is verboden op de openbare weg reclameborden, uithangborden of andere inrichtingen aan te brengen die voldoen aan een van de volgende voorwaarden:
1� ze kunnen de bestuurders verblinden;
2� ze kunnen de bestuurders in dwaling brengen;
3� ze stellen verkeersborden voor of bootsen ze na, ook al is het maar gedeeltelijk;
4� ze kunnen van ver met verkeersborden worden verward;
5� ze verminderen op enige andere wijze, dan de wijze, vermeld in punt 1� tot en met 4�, de doelmatigheid van de verkeersborden.
Het is verboden een luminositeit met een rode of groene tint te geven aan alle reclameborden, uithangborden of inrichtingen die zich, binnen een afstand van 75 meter van een verkeerslicht, op minder dan zeven meter boven de grond bevinden.
Afdeling 2. - Signalisatie van werken en verkeersbelemmeringen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-07eb2ebb82cb67391885fc34 (cited by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 55. Het signaleren van werken op de openbare weg valt ten laste van diegene die de werken uitvoert.
Als verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden, moeten worden gebruikt, mogen die verkeerstekens alleen worden aangebracht op voorwaarde dat daarvoor toelating is gegeven door een van de volgende personen:
1� de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, of de gemachtigde van de minister, als het een autosnelweg betreft;
2� de burgemeester of de gemachtigde van de burgemeester, als het een andere openbare weg betreft dan de openbare weg, vermeld in punt 1�.
De toelating, vermeld in het tweede lid, bepaalt altijd de verkeerstekens die zullen worden gebruikt.
Diegene die de werken uitvoert neemt de verkeerstekens, vermeld in het tweede lid, weg, zodra de werken zijn be�indigd.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-ee1947cf76b3130ca81e50d7 (context by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 56. Verkeersbelemmeringen worden gesignaleerd door een van de volgende instanties of personen:
1� de overheid die het beheer van de openbare weg heeft, als het een belemmering betreft die niet te wijten is aan de daad van een derde;
2� diegene die de belemmering in het leven geroepen heeft.
Als diegene die de belemmering in het leven geroepen heeft, in gebreke blijft, signaleert de overheid die verantwoordelijk is voor het beheer van de openbare weg de verkeersbelemmeringen.
De kosten die voortvloeien uit de toepassing van het tweede lid, kunnen door die overheid teruggevorderd worden van de in gebreke gebleven persoon.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-f7cce2f204ad4694d0ea1408 (context by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 51. De Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, kunnen ieder wat hem of haar betreft, in het kader van experimenten of pilootprojecten, bij wijze van uitzondering, onder de voorwaarden die ze vaststellen en beperkt in de tijd, afwijkingen toestaan op de bepalingen van dit besluit.
HOOFDSTUK 7. - Verkeerstekens
Afdeling 1. - Algemene bepalingen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-57ae1811c145dda158379e08 (cited by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 52. De Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, bepalen samen de minimale afmetingen en de bijzondere plaatsingsvoorwaarden van de verkeerstekens, met uitzondering van de verkeerstekens met betrekking tot douanestroken, aan overwegen en kruisingen met spoorwegen en op de militaire wegen, en ook de manier waarop de werken en verkeersbelemmeringen worden gesignaleerd.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-340716f46485b863b2814211 (context by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 53. De verkeerstekens op de openbare weg mogen alleen worden aangebracht door personen die daarvoor bevoegd zijn.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-c4b5c293552bad510c250e43 (cited by lk-141dd9e1-aef5-4ddb-ae25-59cef321576c)

```text
De verkeerstekens worden geplaatst door de overheid die het beheer over de weg heeft.
Verkeerstekens op een kruispunt waar wegen van verschillende wegbeheerders samenkomen, worden evenwel geplaatst door de hoogste overheid die één of meer van de samenkomende wegen beheert.
Verkeerstekens die betrekking hebben op de in artikel 6 van dit decreet bedoelde wegen worden door het Vlaamse Gewest geplaatst.
In afwijking van de vorige leden, kan de Vlaamse Regering onder de door haar gestelde voorwaarden de gemeente eveneens toelaten verkeerstekens te plaatsen op provincie- of gewestwegen of de in artikel 6, eerste lid, van dit decreet bedoelde wegen.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-acdcc323c1d8e63d83885564 (cited by lk-141dd9e1-aef5-4ddb-ae25-59cef321576c)

```text
Verkeersbelemmeringen worden aangeduid door degene die ze heeft doen ontstaan. Ingeval hij hierin tekortschiet neemt de overheid die het beheer over de weg heeft die verplichting op zich.
Werken in uitvoering op de openbare weg worden aangeduid door degene die de werken uitvoert.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-028d9b04174da38322faa5a4 (context by lk-141dd9e1-aef5-4ddb-ae25-59cef321576c)

```text
Overeenkomstig artikel 15 van de gecoördineerde wetten van 16 maart 1968 betreffende de politie over het wegverkeer worden de verkeerstekens met betrekking tot overwegen en kruisingen met spoorwegen ter hoogte van deze overwegen en kruisingen geplaatst door de exploitant van de spoorweg. Op een afstand van deze overwegen en kruisingen, worden deze verkeerstekens geplaatst door de overheid die het beheer over de weg heeft.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-44f7e9e233a6a0c33e63aefc (cited by lk-141dd9e1-aef5-4ddb-ae25-59cef321576c)

```text
De kosten, verbonden aan het plaatsen, onderhouden en vernieuwen van de verkeerstekens, worden gedragen door de overheid die ze heeft geplaatst.
De kosten van de aanduiding van de verkeersbelemmering die de overheid die het beheer over de weg heeft, heeft gedaan ingeval degene die de hindernis heeft doen ontstaan dit nalaat, worden evenwel door die laatste gedragen.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-0c3ae8d803aed96d20c5818e (context by lk-141dd9e1-aef5-4ddb-ae25-59cef321576c)

```text
De aanvullende reglementen en de locaties van de verkeersborden worden opgenomen in een gegevensbank die beheerd wordt door de overheidsdienst die de Vlaamse Regering heeft aangewezen.
De Vlaamse Regering bepaalt de nadere regels met betrekking tot het beheer, de werking, en de toegang tot de gegevensbank.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-39c0b730522ee33b08f67242 (context by lk-141dd9e1-aef5-4ddb-ae25-59cef321576c)

```text
De Vlaamse Regering stelt de aanvullende reglementen vast die betrekking hebben op voor het openbaar verkeer openstaande wegen in de domeinbossen en de bosreservaten zoals bedoeld in het bosdecreet van 13 juni 1990, en in de natuurreservaten, het VEN of onderdelen ervan en de speciale beschermingszones of onderdelen ervan zoals bedoeld in het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu.
In afwijking van het eerste lid kan de Vlaamse Regering onder de door haar gestelde voorwaarden de gemeenten eveneens toelaten aanvullende reglementen vast te stellen op de in het eerste lid bedoelde wegen.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-7e9fd63c04d80dd7c2e7af45 (cited by lk-141dd9e1-aef5-4ddb-ae25-59cef321576c)

```text
Dit decreet regelt een gewestaangelegenheid.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-3e6ec4fb0300b26c5ccc4b00 (context by lk-141dd9e1-aef5-4ddb-ae25-59cef321576c)

```text
In dit decreet wordt verstaan onder :
1°gewestweg : openbare weg die wordt beheerd door het Vlaamse Gewest;
2° autosnelweg : gewestweg die bij de categorie van de autosnelwegen is ingedeeld overeenkomstig artikel 1 van de wet van 12 juli 1956 tot vaststelling van het statuut der autosnelwegen;
3° provincieweg : openbare weg die wordt beheerd door de provincie;
4° gemeenteweg : openbare weg die wordt beheerd door de gemeente;
5° plaatsing : het plaatsen of wegnemen van verkeerstekens.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-012c9649bf4573273f082f6c (context by lk-141dd9e1-aef5-4ddb-ae25-59cef321576c)

```text
In artikel 12 van de gecoördineerde wetten van 16 maart 1968 betreffende de politie over het wegverkeer worden na de woorden "krachtens de artikelen 2 en 3 van de wet van 12 juli 1956 tot vaststelling van het statuut der autosnelwegen" de volgende woorden ingevoegd : ", of krachtens het decreet van 16 mei 2008 betreffende de aanvullende reglementen op het wegverkeer en de plaatsing en bekostiging van de verkeerstekens".
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-5566286e9ed06aec86bcb6e1 (cited by lk-141dd9e1-aef5-4ddb-ae25-59cef321576c)

```text
De Vlaamse Regering bepaalt de datum waarop dit decreet in werking treedt.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-7e457991cce9dea11f8d2e0c (context by lk-141dd9e1-aef5-4ddb-ae25-59cef321576c)

```text
§ 1. Onder voorbehoud van artikel 6, stelt de gemeente de aanvullende reglementen vast op de gemeentewegen die zich op haar grondgebied bevinden.
In afwijking van artikel 43, § 2, 2°, van het Gemeentedecreet van 15 juli 2005 kan de gemeenteraad die bevoegdheid toevertrouwen aan het college van burgemeester en schepenen.
De gemeente deelt de tekst van de aanvullende reglementen op de gemeentewegen mee aan de Vlaamse Regering.
De gemeente vermeldt in die mededeling de locaties waar ze de verkeersborden ter uitvoering van het aanvullend reglement plaatst.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-964338148644d1b38ef50ff6 (context by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Tekst
Hoofdstuk 1. - Oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies
Afdeling 1. - Oprichting uniek loket
```

### flemish-single-desk-premiums-decree-2022-02-04 p-6f4848c2cc4d55170fd4bb4f (cited by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Artikel 1.Conform artikel 12.6.1, � 1 van het Energiedecreet van 8 mei 2009 en artikel 5.75/1, � 1 van de Vlaamse Codex Wonen van 2021 wordt een uniek loket opgericht om de aanvraag, de behandeling, de verwerking en de uitbetaling te faciliteren van de volgende premies of tegemoetkomingen:
1� de tegemoetkoming, vermeld in Boek 5, Deel 5, Titel 3, hoofdstuk 1 van het besluit Vlaamse Codex Wonen van 2021;
2�[1 de premies, vermeld in artikel 6.4.1/6, &#1031; 1, van het Energiebesluit van 19 november 2010.]1.
----------
(1)<BVR 2023-06-16/13, art. 109, 006; Inwerkingtreding : 07-09-2023>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-37b28655a808fcbd443e7d0f (cited by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Art. 2.Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid [1 Wonen in Vlaanderen dat is opgericht bij het besluit van de Vlaamse Regering van 16 december 2005 tot oprichting van het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen in Vlaanderen]1, hierna agentschap genoemd, wordt conform artikel 12.6.1, � 2, eerste lid van het Energiedecreet en artikel 5.75/1, � 2 van de Vlaamse Codex Wonen van 2021, belast met de behandeling en verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.
[2 Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Vlaams Energie- en Klimaatagentschap, dat is opgericht bij titel II van het Energiebesluit van 19 november 2010, hierna het VEKA genoemd, wordt conform artikel 12.6.1, � 2, eerste lid van het Energiedecreet van 8 mei 2009 en artikel 5.75/1, � 2 van de Vlaamse Codex Wonen van 2021, belast met de behandeling en verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.]2
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij staan mee in voor de behandeling en de verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij staan in voor de uitbetaling van de tegemoetkomingen en de premies, vermeld in artikel 1, in het kader van het unieke loket.
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij vorderen de onterecht uitbetaalde tegemoetkomingen en premies, vermeld in artikel 1, terug.
Als uitgekeerde tegemoetkomingen of premies worden teruggevorderd, gelden de volgende specifieke regelingen:
1� de teruggevorderde tegemoetkomingen waarvoor een vergoeding is toegekend conform artikel 5.192 van het Besluit Vlaamse Codex Wonen van 2021, worden met toepassing van artikel 5.2 van de Vlaamse Codex Wonen van 2021 toegewezen aan het Fonds voor de Huisvesting;
2� de teruggevorderde premies waarvoor een vergoeding is toegekend conform artikel 6.4.1/12 van het Energiebesluit van 19 november 2010, worden met toepassing van artikel 3.2.1, � 2, 2� van het Energiedecreet van 8 mei 2009 toegewezen aan het Energiefonds;
3� de teruggevorderde premies of tegemoetkomingen waarvoor geen vergoeding is toegekend conform punt 1� of 2�, worden toegewezen aan de elektriciteitsdistributienetbeheerder die is aangewezen voor het geografisch gebied waar het gebouw waarvoor de teruggevorderde premie of tegemoetkoming is uitgekeerd, ligt.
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
1� het digitaal ondertekende en volledig ingevulde aanvraagformulier;
2� een gedetailleerde opsomming van de uitgevoerde werkzaamheden;
3� een kopie van de facturen die betrekking hebben op de in aanmerking komende investeringskosten;
4� een attest van de aannemer over de uitgevoerde werkzaamheden;
5� het huurcontract met een woonmaatschappij, vermeld in artikel 4.36 van de Vlaamse Codex Wonen van 2021, als de verhuurder, vermeld in artikel 5.186, eerste lid, 8� van het Besluit Vlaamse Codex Wonen van 2021, de aanvraag indient;
6� in voorkomend geval, het attest, vermeld in artikel 5.189, � 2, eerste lid, 6�, a) van het Besluit Vlaamse Codex Wonen van 2021;
7� alle bewijsstukken die opgelegd zijn door de Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid;
8� in voorkomend geval, de meest recente attesten van de werkgever, die de noodzakelijke gegevens bevatten op basis waarvan het belastbaar inkomen en de van belasting vrijgestelde beroepsinkomsten uit het buitenland of verworven bij een Europese of internationale instelling kunnen worden vastgesteld, als de aanvrager een ambtenaar van de Europese Unie of een andere internationale organisatie is;
9� in voorkomend geval, het meest recente buitenlandse aanslagbiljet waaruit het belastbaar inkomen en de van belasting vrijgestelde beroepsinkomsten kunnen worden vastgesteld, als de aanvrager in het buitenland werkt.
De aanvrager legt op eenvoudig verzoek van het unieke loket een kopie van de goedgekeurde plannen en de stedenbouwkundige vergunning, die dateren van voor de aanvang van de werkzaamheden, voor aan het unieke loket.
De aanvrager legt op eenvoudig verzoek van het unieke loket de originelen van de documenten, vermeld in het eerste lid, punt 3� tot en met 9�, voor.
De aanvrager legt op eenvoudig verzoek van het unieke loket aanvullende bewijsstukken voor om de uitvoering van de werkzaamheden te staven en de voorwaarden van de tegemoetkoming na te gaan.
Het elektronisch formulier, vermeld in het eerste lid, alsook iedere wijziging aan het elektronisch formulier en in voorkomend geval de bijbehorende attesten die moeten worden gebruikt om de premies en de tegemoetkomingen, vermeld in artikel 1, te verkrijgen, worden ter goedkeuring voorgelegd aan het agentschap en het VEKA.
----------
(1)<BVR 2025-05-23/10, art. 34, 009; Inwerkingtreding : 01-07-2025>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-9d167620e95f83a986da6e62 (context by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Art. 4.� 1. Het unieke loket bezorgt de aanvrager binnen een maand na de ontvangst van de aanvraag een ontvangstmelding met een elektronisch bericht of per brief, als de aanvrager daar expliciet om verzoekt, met vermelding van het verdere verloop van de procedure.
� 2. Binnen [1 zes]1 maanden na de aanvraagdatum wordt het overzicht van de elementen die nuttig zijn voor de berekening van de tegemoetkoming of de premie, vermeld in artikel 1, desgevallend aangevuld met het overzicht van de facturen die in aanmerking worden genomen, of de beslissing tot weigering van de tegemoetkoming of de premie, vermeld in artikel 1, bezorgd aan de aanvrager via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt.
� 3. Als de aanvrager het niet eens is met het overzicht, vermeld in paragraaf 2, kan die binnen een maand na de ontvangst ervan met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld, beroep instellen. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de beslissing in beroep overgemaakt aan de aanvrager via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
De aanvrager kan een beslissing tot weigering van de tegemoetkoming of de premie, vermeld in artikel 1, betwisten door binnen een maand na de ontvangst ervan beroep in te stellen bij het unieke loket, met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de weigering bevestigd, of worden de aangepaste berekeningselementen aan de aanvrager bezorgd via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
Als de aanvrager binnen [1 zes]1 maanden na de aanvraagdatum noch een beslissing tot weigering, noch het overzicht, vermeld in paragraaf 2, heeft ontvangen, kan de aanvrager binnen een maand, na deze termijn van [1 zes]1 maanden beroep aantekenen bij het unieke loket tegen het stilzitten met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de aanvraag geweigerd, of worden de berekeningselementen aan de aanvrager bezorgd. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
� 4. Het unieke loket bezorgt de definitieve beslissing tot het verlenen van de tegemoetkoming aan de aanvrager met een elektronisch bericht of per brief, als de aanvrager daar expliciet om verzoekt, en betaalt de tegemoetkoming uit binnen [1 tien]1 maanden na de aanvraagdatum. De tegemoetkoming wordt uitbetaald aan de aanvrager.
De aanvrager houdt de betalingsbewijzen gedurende twee jaar na de uitbetaling van de tegemoetkomingen ter beschikking van het unieke loket en legt ze onmiddellijk voor op eenvoudig verzoek van het unieke loket.
� 5. [1 ...]1.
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

### flemish-rainwater-decree-2023 p-c00a75c77bfe7fca58bfa324 (context by lk-727cf6b8-b0e5-4268-8fee-77964b08b099, lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
Artikel 9. ( 02/10/2023 - ... )
Als er om technische redenen geen infiltratievoorziening kan worden aangelegd, wordt een buffervoorziening aangelegd als de in rekening te brengen afwaterende oppervlakte groter dan of gelijk is aan 1000 vierkante meter. Het volume van de buffervoorziening bedraagt 43 liter per vierkante meter van de in rekening te brengen afwaterende oppervlakte, die is bepaald conform artikel 8, §2, met een maximaal lozingsdebiet van 5 l/s/ha van de in rekening te brengen afwaterende oppervlakte, die is bepaald conform artikel 8, §2.
Het volume van de buffervoorziening wordt bepaald tussen de hoogte van de noodoverlaat en de vertraagde afvoer.
De noodoverlaat van de buffervoorziening wordt aangelegd conform artikel 6.2.2.1.2, §4, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, met uitzondering van de verplichting voor gebruik.
```

### flemish-rainwater-decree-2023 p-b9bb62197a1b895e2d3ed92c (cited by lk-727cf6b8-b0e5-4268-8fee-77964b08b099)

```text
Artikel 10. ( 02/10/2023 - ... )
Met betrekking tot het aansluiten van daken en verhardingen op de geplande voorzieningen zijn de volgende regels van toepassing.
Een deel van of alle daken van de overdekte constructie of het gebouw in kwestie, met inbegrip van de bestaande daken, voor zover deze nog niet zijn aangesloten, worden op de hemelwaterput, de infiltratievoorziening of de buffervoorziening aangesloten, behalve als daarvoor bijkomende leidingen onder of door bestaande gebouwen moeten worden aangelegd of als dat door andere regelgeving wordt verboden. Het aan te sluiten deel is minstens zo groot als de in rekening te brengen afwaterende oppervlakte van de daken, berekend overeenkomstig artikel 8, §2, 2°.
Een deel van of alle verhardingen, met inbegrip van de bestaande verhardingen, voor zover deze nog niet zijn aangesloten, worden op de infiltratievoorziening of de buffervoorziening aangesloten, behalve als daarvoor bijkomende leidingen onder of door bestaande gebouwen moeten worden aangelegd of als dat door andere regelgeving wordt verboden. Het aan te sluiten deel is minstens zo groot als de in rekening te brengen afwaterende oppervlakte van de verhardingen, berekend overeenkomstig artikel 8, §2, 1°.
```

### flemish-rainwater-decree-2023 p-18a7fac83783015e8050afec (context by lk-727cf6b8-b0e5-4268-8fee-77964b08b099)

```text
Artikel 11. ( 02/10/2023 - ... )
Aan de bepalingen van dit besluit kan worden voldaan door de aanleg van afzonderlijke voorzieningen of door de aanleg van collectieve voorzieningen voor verschillende overdekte constructies of verhardingen. Collectieve voorzieningen worden gedimensioneerd op basis van de som van de oppervlakten die erop aangesloten worden. Het geheel van afzonderlijke voorzieningen die onderling uitwisselbaar zijn, wordt beschouwd als collectieve voorziening.
Als de aanvrager ervoor kiest om aan de verplichtingen, opgenomen in dit besluit, gedeeltelijk of volledig collectief te voldoen, wordt dat in de omgevingsvergunningsaanvraag afdoende aangetoond. In de aanvraag wordt bijgevolg duidelijk opgenomen welke oppervlakten al zijn aangesloten op de collectieve voorziening om te garanderen dat er nog voldoende ruimte beschikbaar is. Op basis van de voormelde oplijsting wordt gegarandeerd dat de totale afstroming nog altijd in overeenstemming is met de normen, vermeld in artikel 7, 8 en 9.
Voor elk project met nieuwe of her aan te leggen wegenis is een collectieve infiltratievoorziening verplicht, gedimensioneerd conform artikel 8, §4. Als er om technische redenen geen collectieve infiltratievoorziening kan worden aangelegd, wordt een collectieve buffervoorziening, gedimensioneerd conform artikel 9, aangelegd als de in rekening te brengen afwaterende oppervlakte groter dan of gelijk is aan 1000 vierkante meter. De afwaterende oppervlakte is gelijk aan de aan te sluiten wegverharding vermeerderd met 80 vierkante meter per bebouwbaar perceel binnen het project of per bebouwbaar perceel dat grenst aan het openbaar domein. De verplichtingen op de individuele percelen, vermeld in de artikelen 7, 8 en 9 van dit besluit, blijven van toepassing.
```

### flemish-rainwater-decree-2023 p-0df3d7900a5b86d2279d7853 (cited by lk-727cf6b8-b0e5-4268-8fee-77964b08b099, lk-ad6fc243-c570-4930-b2a9-a1bbc78b7784)

```text
§4. Elke hemelwaterput wordt uitgerust met een operationele pompinstallatie en een of meer aftappunten die het gebruik van het opgevangen hemelwater mogelijk maken, tenzij de aftappunten gravitair gevoed kunnen worden. Er worden aanvoerleidingen aangelegd naar elk toilet en naar de plaats waar de wasmachine is gepland, van elke aan te sluiten woongelegenheid, en naar de tuin, indien aanwezig. Het opgevangen hemelwater wordt maximaal gebruikt voor toepassingen waar geen drinkwaterkwaliteit voor nodig is, waaronder toiletspoeling, poetswater, wasmachine en gebruik buiten.
De noodoverlaat van de hemelwaterput wordt aangesloten op een infiltratievoorziening of een buffervoorziening als die aanwezig of verplicht is conform artikel 8 of 9 van dit besluit. Als dat niet het geval is, voldoet de noodoverlaat aan de bepalingen, vermeld in artikel 6.2.2.1.2, §4, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne.
Het volume van de hemelwaterput wordt bepaald als het volledige volume water dat opgevangen kan worden onder de noodoverlaat of onder het peil waarop het water op een andere wijze de hemelwaterput kan verlaten in geval van gecombineerde voorzieningen.
```

### flemish-rainwater-decree-2023 p-80ac819dd79e2985fc3d1a7e (cited by lk-727cf6b8-b0e5-4268-8fee-77964b08b099, lk-ad6fc243-c570-4930-b2a9-a1bbc78b7784)

```text
§5. Voor de delen van het dakoppervlak die voorzien zijn van een groendak, is de aansluiting op een hemelwaterput niet verplicht.
```

### flemish-rainwater-decree-2023 p-71f295c02bdfd03acc21c734 (context by lk-727cf6b8-b0e5-4268-8fee-77964b08b099)

```text
§6. De in rekening te brengen afwaterende oppervlakte voor de dimensionering van een hemelwaterput is de som van de horizontale dakoppervlakten van de nieuw te bouwen of de te herbouwen of verbouwen overdekte constructies of de horizontale dakoppervlakte van de uitbreiding van de overdekte constructies.
Bij uitbreiding van bestaande dakoppervlakten wordt de oppervlakte vermeld in het eerste lid vermeerderd met minimaal twee keer de oppervlakte vermeld in het eerste lid, maar nooit meer dan de volledige horizontale dakoppervlakte van de bestaande constructie waar tegenaan gebouwd wordt.
Om de in rekening te brengen afwaterende oppervlakte, vermeld in het eerste en tweede lid, te bepalen, worden de horizontale dakoppervlakten van de delen van de daken die zijn uitgerust met een groendak met een minimale opslagcapaciteit van 50 liter per vierkante meter door twee gedeeld.
```

### flemish-rainwater-decree-2023 p-7f7c3c0f6cd4cf1c1043fac6 (context by lk-79e5a18b-750e-40be-92ff-4198872fe339)

```text
Artikel 3. ( 02/10/2023 - ... )
Deze verordening bevat bepalingen over:
1° het omgaan met hemelwater en de scheiding van hemelwater en afvalwater;
2° het gebruik van hemelwater;
3° de infiltratie, buffering en lozing van hemelwater afkomstig van verhardingen en overdekte constructies.
```

### flemish-rainwater-decree-2023 p-ee8b8648599b4ed5b6bd6ebb (cited by lk-79e5a18b-750e-40be-92ff-4198872fe339)

```text
Artikel 4. ( 02/10/2023 - ... )
Tenzij het hemelwater dat erop valt op eigen terrein in de onverharde zone infiltreert zonder dat hiervoor een afvoersysteem moet worden aangelegd, met uitzondering van dakgoten en standpijpen, is dit besluit van toepassing op volgende handelingen op privaat en openbaar domein:
1° overdekte constructies bouwen of herbouwen, bestaande overdekte constructies verbouwen met werken aan de afwatering of uitbreiden;
2° verhardingen aanleggen, heraanleggen of uitbreiden;
3° het aanleggen van een afwatering voor de constructies of de verhardingen vermeld in punt 1° of 2°, waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde.
De onverharde zone, vermeld in het eerste lid, heeft een minimale oppervlakte van een vierde van de afwaterende oppervlakte, vermeld in artikel 8, §2. De oppervlakte waaronder zich ondergrondse constructies bevinden, die verhinderen dat het hemelwater infiltreert, wordt niet in rekening gebracht bij de onverharde zone.
Als hemelwater door contact met delen van de verharding zo vervuild is dat het als afvalwater wordt beschouwd, vallen die delen niet onder dit besluit.
Het vervangen van de afwerkingslaag van een verharding wordt niet beschouwd als het heraanleggen van een verharding, als een funderingslaag aanwezig is en behouden blijft.
Handelingen op openbaar domein die volledig van vergunning vrijgesteld zijn op basis van artikel 10 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, vallen niet onder dit besluit. Deze handelingen worden uitgevoerd conform het ministerieel besluit van 20 augustus 2012 tot vaststelling van een code van goede praktijk voor het ontwerp en de aanleg van rioleringssystemen in uitvoering van artikel 2.3.6.3, § 3, tweede lid, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne.
```

### flemish-rainwater-decree-2023 p-b3b325da54cf5b29399eb0f7 (context by lk-79e5a18b-750e-40be-92ff-4198872fe339)

```text
Hoofdstuk 3. Algemene bepalingen (... - ...)
```

### flemish-rainwater-decree-2023 p-4d314f3b8558fb42708b064a (cited by lk-79e5a18b-750e-40be-92ff-4198872fe339, lk-af24bb53-dc42-4d59-bed9-dac3b857de36)

```text
Artikel 21. ( 02/10/2023 - ... )
Dit besluit is niet van toepassing op vergunningsaanvragen en meldingen die voor de datum van de inwerkingtreding van dit besluit worden ingediend.
Dit besluit is niet van toepassing op van vergunning vrijgestelde handelingen die voor de datum van de inwerkingtreding van dit besluit zijn aangevat.
```

### flemish-rainwater-decree-2023 p-79831a29e6baba146fb84b03 (cited by lk-79e5a18b-750e-40be-92ff-4198872fe339, lk-af24bb53-dc42-4d59-bed9-dac3b857de36)

```text
Artikel 22. ( 02/10/2023 - ... )
Dit besluit treedt in werking op 2 oktober 2023.
De verplichtingen, opgenomen in dit besluit, zijn van toepassing op het openbaar domein op aanvragen voor een omgevingsvergunning, ingediend vanaf 7 januari 2025, met uitzondering van het openbaar domein dat deel uitmaakt van een aanvraag tot omgevingsvergunning voor het verkavelen van gronden.
```

### flemish-rainwater-decree-2023 p-d136b0b9ac76a72317a40337 (context by lk-79e5a18b-750e-40be-92ff-4198872fe339, lk-af24bb53-dc42-4d59-bed9-dac3b857de36)

```text
Artikel 23. ( 02/10/2023 - ... )
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
Vlaamse Codex, officiële website van de Vlaamse Overheid - https://codex.vlaanderen.be
Geconsolideerde versie die geldt op 07/12/2026
```

### flemish-rainwater-decree-2023 p-23e3f63568f9f8939ad78680 (context by lk-79e5a18b-750e-40be-92ff-4198872fe339)

```text
•Ook van toepassing op openbaar wegdomein
De bepaling dat de verordening niet van toepassing is op openbaar wegdomein wordt niet langer behouden.
Op deze manier wordt niet langer de boodschap gegeven dat maatregelen voor het openbaar domein niet van toepassing of relevant zijn. Hoewel heel wat wegbeheerders en rioolbeheerders dit op een correcte en duurzame wijze integreren in projecten, blijft dit voor meerdere projecten terugkomen als argument om geen maatregelen toe te passen op openbaar domein.
Hierbij wordt wel gewezen op het feit dat heel wat projecten op openbaar wegdomein kunnen genieten van een vrijstelling van vergunning. Vallen deze handelingen onder artikel 10 van het Vrijstellingenbesluit, dan is deze verordening niet van toepassing. (zie verder)
Op openbaar domein gaat de voorkeur naar globale of collectieve oplossingen voor grote gehelen wegenis. Dat is praktisch zeer moeilijk bij kleine ingrepen, zoals de heraanleg van een kruispunt, of de plaatsing van een bushokje.
Deze ingrepen zijn vandaag de dag vrijgesteld van vergunning op openbaar domein. Voorliggende verordening sluit zich hier dan ook bij aan: in die situaties waarin er een vrijstelling van vergunning geldt op openbaar domein, geldt ook de niet-toepassing van de verordening. Op die manier vallen kleine constructies op openbaar domein, zoals bushokjes, buiten toepassing van de verordening (en dienen ze ook geen beroep te doen op de uitzonderingsregel).
De VVSG vraagt duidelijkheid wanneer een werk in bestaande infrastructuur moet voldoen aan de nieuwe normen. Meer bepaald zou het moeten gaan om ingrijpende werken (in principe een volledige herinrichting) waarbij de afwatering kan aangepast worden of wordt aangepast.
Zoals aangegeven wordt verduidelijkt dat het vervangen van de afwerkingslaag van een verharding niet beschouwd wordt als het heraanleggen van een verharding, als een funderingslaag aanwezig is en behouden blijft. Daarnaast wordt voorliggende verordening afgestemd met het Vrijstellingenbesluit, door die handelingen op openbaar domein die vrijgesteld zijn van een vergunning, ook buiten het toepassingsgebied te houden. Hierdoor zullen deze niet langer moeten voldoen aan de verordening en in voorkomend geval een uitzondering moeten aanvragen.
Zoals door de adviesraden wordt opgemerkt is het mogelijk dat de gekozen voorziening bij wegenisprojecten een eind van de wegenwerken zelf vandaan ligt. Het is mogelijk om één omgevingsvergunning te vragen voor twee locaties tegelijk (de wegenis en de voorziening). (SARO randnr. 25, SERV-Minaraad p. 9)
Op openbaar domein ligt de focus doorgaans op infiltratie, maar ook hier kunnen initiatiefnemers denken aan mogelijkheden tot gebruik.
Daarnaast is het ook niet zo dat de strenger wordende verordening een negatieve impact zal hebben op de `time to permit' en de kost voor een heel aantal wegenisprojecten op openbaar domein. Openbaar domein moet nu ook reeds voldoen aan de code van goede praktijk voor rioleringssystemen, die ook stelt dat er moet geïnfiltreerd worden.
•Buiten het toepassingsgebied van de verordening
Infiltratie op eigen terrein zonder noodzaak van een afvoersysteem
De verordening is niet van toepassing als het hemelwater op eigen terrein in de onverharde zone infiltreert zonder dat hiervoor een afvoersysteem moet worden aangelegd, dakgoten en standpijpen uitgezonderd.
De onverharde zone moet een minimale oppervlakte hebben van een vierde van de afwaterende oppervlakte die in rekening moet worden gebracht en aangesloten moet worden voor de dimensionering van een infiltratievoorziening.
Tijdens het openbaar onderzoek werd gevraagd om naast een minimale oppervlakte van de onverharde zone ook een minimaal volume te voorzien, om te vermijden dat het hemelwater bij hevige regenval onmiddellijk afvloeit naar andere percelen.
Het is echter niet de bedoeling om de dimensionering van een infiltratievoorziening aan de onverharde zone te koppelen. Er kan in principe op twee manieren voldaan worden door ofwel een voldoende grote onverharde oppervlakte te gebruiken om het water naar af te voeren ofwel door een infiltratievoorziening aan te leggen. Bij hevige neerslag zullen beide steeds afvoer van water genereren, daar zit immers geen verschil op.
Door de oppervlakte van de onverharde zone te koppelen aan de afwaterende oppervlakte, zal deze oppervlakte voor infiltratie groter worden naarmate de overdekte constructies of verhardingen groter worden.
De SARO vindt het evident dat de oppervlakte waarop het water kan insijpelen voldoende groot moet zijn om het hemelwater op te vangen. Het is in die zin positief dat het voorliggend besluit verduidelijkt dat de onverharde zone een minimale oppervlakte van een vierde van de afwaterende oppervlakte moet hebben. De raad merkt daarnaast op dat het desgevallend wenselijk kan zijn om de onverharde zone -met het oog op de creatie van extra buffervolume- uit te voeren als een verlaging van het maaiveld en dat de onverharde zone niet mag afwateren naar percelen van derden. (SARO randnr. 11) De verordening maakt dit mogelijk. Bovendien blijven de bepalingen van het Burgerlijk Wetboek van toepassing.
Zijn er in de onverharde zone ondergrondse constructies aanwezig die verhinderen dat het hemelwater infiltreert, zal de oppervlakte boven deze constructies niet in aanmerking komen. Hierbij kan bijvoorbeeld gedacht worden aan kelders, ondergrondse parkings en dergelijke.
```

### flemish-rainwater-decree-2023 p-4ae7427e20598f1879a24da5 (cited by lk-79e5a18b-750e-40be-92ff-4198872fe339)

```text
Handelingen die zijn opgenomen in artikel 10 van het Vrijstellingenbesluit
Zowel tijdens het openbaar onderzoek als tijdens de overlegvergadering met VVSG en VVP kwam de vraag naar boven om bepaalde handelingen op openbaar domein uit te sluiten van voorliggende verordening.
Dit ging vooral over lokale heraanleg van een verharding kleine constructies of sleuven.
In artikel 10 van het Vrijstellingenbesluit zijn verschillende handelingen opgenomen waarvoor geen vergunning nodig is. Voor de transparantie en eenvoud wordt voorgesteld deze handelingen uit te sluiten van het toepassingsgebied van voorliggende verordening.
Zo bevat dit artikel 10 een vrijstelling voor:
-de aanleg van verhardingen met een oppervlakte 300 m2 of minder en met een reliëfwijziging van minder dan 50 cm (1° )
-het geheel of gedeeltelijk wijzigen van een bestaande verharding. De vrijstelling geldt niet als de bestaande weg een aardeweg, grindweg, steengruisweg of kasseiweg is of als de bestaande weg een waterdoorlatend karakter heeft (2° )
-de aanleg van verhoogde kruispunten, verkeersdrempels en andere verkeersremmende ingrepen binnen de bestaande verhardingsbreedte (3° )
Vallen bijgevolg niet onder de verordening: een plaatselijke sleuf, de aanleg van een verkeersdrempel, een verhoogd kruispunt en dergelijke. Bij deze punctuele wijzigingen is het niet realistisch om een volledige heraanleg van het ondergronds rioleringsstelsel met infiltratievoorzieningen op te leggen.
Ook sleuven, die gemaakt worden over lange afstand, maar louter om een nutsvoorziening aan te leggen of te wijzigen, worden uitgesloten van het toepassingsgebied. Het is niet steeds realistisch om in zo'n geval de aanleg van een gescheiden stelsel en infiltratievoorzieningen op te leggen.
Er geldt immers een vrijstelling voor gebruikelijke ondergrondse constructies en aansluitingen, zoals installaties voor het transport of de distributie van drinkwater, afvalwater, elektriciteit, aardgas, warmte- en koudenetleidingen en andere nutsvoorzieningen (4° ).
Daarnaast worden ook kleine gebouwen en overdekte constructies op openbaar domein uitgesloten van het toepassingsgebied van voorliggende verordening. Op openbaar domein gaat de voorkeur naar globale of collectieve oplossingen voor grote gehelen wegenis.
Er is immers geen omgevingsvergunning voor stedenbouwkundige handelingen nodig voor de gebruikelijke aanhorigheden (5° ) en de technische constructies van algemeen belang met een maximaal volume van 30 kubieke meter en een maximale hoogte van 5 meter (6° )
Hierbij kan gedacht worden aan bushokjes of elektriciteitscabines. Globale of collectieve oplossing zijn praktisch zeer moeilijk bij kleine ingrepen.
In veel gevallen zouden deze constructies niet voldoen aan de bepalingen van de verordening (geen mogelijkheid tot plaatsing hemelwaterput) waardoor deze gebruik zouden moeten maken van de uitzonderingsregel. Dit zou impliceren dat deze juist daarvoor een vergunningsprocedure zouden moeten doorlopen, wat niet wenselijk wordt geacht voor dergelijke constructies op openbaar domein.
Vandaar wordt ervoor geopteerd dat voorliggende verordening niet van toepassing is op deze handelingen.
Als voorbeeld van constructies waarop de verordening ook niet van toepassing is, kan worden verwezen naar tunnels die volledig ondergronds liggen. Tunnels hebben geen afvoersysteem van het water dat boven op de tunnel valt. Het brugdek zelf ontvangt wel water en dit water wordt opgevangen en afgevoerd en zal dus onderhevig zijn aan bronmaatregelen. Dit wil echter niet zeggen dat er een hemelwaterput moet voorzien worden aangezien het in de spraakgebruikelijke betekenis over verharding gaat. Bij een tunnel moet de oppervlakte van de overdekte rijbaan niet worden in rekening gebracht. Er valt immers geen water op. Enkel de oppervlakte van de niet overdekte rijweg die naar de tunnel leidt, moet worden in rekening gebracht.
Veel kleine aanpassingen aan bestaande verhardingen op openbaar domein zullen dan ook niet onder de verordening vallen. (zie vraag SARO randnr. 9)
Afvalwater en grijs water
Het toepassingsgebied van de verordening focust op proper regenwater.
```

### flemish-rainwater-decree-2023 p-b466c1412f4c722eaa405bf6 (context by lk-79e5a18b-750e-40be-92ff-4198872fe339)

```text
Als hemelwater door contact met delen van de verharding zo vervuild is dat het als afvalwater moet worden beschouwd, vallen die delen niet onder dit besluit.
Er worden geen randvoorwaarden voor afvalwater opgelegd; dit wordt in andere regelgeving gevat. Er wordt dan ook geen onderscheid gemaakt tussen afvalwater als resultaat van bv. een industrieel proces (met een min of meer constant debiet) en (potentieel) vervuild hemelwater (dat gekenmerkt kan worden door grote piekdebieten).
Daarnaast kan een vergunningverlenende overheid steeds extra randvoorwaarden opleggen aan de afstroom van vervuilde oppervlaktes om een te grote impact op het afwaartse stelsel te ondervangen.
Via de watertoets kan dit bij vergunningverlening voor ingedeelde inrichtingen of activiteiten worden meegenomen.
De SERV en de Minaraad merken op dat hemelwater ook door contact met een overdekte constructie vervuild kan geraken. (SERV-Minaraad p. 15) De gevallen waarin dit zou voorvallen zijn echter zeer beperkt: bv. door een volledige woning te voorzien van een loden dak. De vragen die zich hierbij stellen, spelen eerder op vergunningenvlak dan als algemene regel bij de hemelwaterverordening.
Hoofdstuk 3. Algemene bepalingen
```

### flemish-rainwater-decree-2023 p-e94f9e2614bdee4a677462dc (context by lk-79e5a18b-750e-40be-92ff-4198872fe339)

```text
Artikel 2.3.1 van de Vlaamse Codex Ruimtelijke Ordening (de "VCRO") lijst de stedenbouwkundige voorschriften op die geregeld kunnen worden bij een verordening.
Op grond van dit artikel kan de Vlaamse Regering een verordening vaststellen met de nodige stedenbouwkundige voorschriften om te zorgen voor onder meer:
"1° de gezondheid, de instandhouding, de stevigheid, de fraaiheid en de esthetische waarde van de bouwwerken, de installaties en hun omgeving, en ook hun veiligheid, met name de beveiliging tegen brand en overstroming;
4° de aanleg van voorzieningen, met name de water-, gas- en elektriciteitsvoorziening, de verwarming, de telecommunicatie, de opvang van afvalwater en regenwater, de afvalophaling en de windmolens;
9° de maatregelen inzake het ruimtelijk begrenzen van milieuhinder en het waarborgen van een adequate waterhuishouding;"
1.2 Uitgangspunten
Vasthouden, bergen en pas in laatste instantie afvoeren van water is al lang een van de leidende principes in het integraal waterbeleid. De hemelwaterverordening die vandaag van toepassing is en ook de eerdere hemelverordeningen, hebben hieraan stelselmatig verder invulling gegeven. De impact van weersextremen laat zich echter meer en meer voelen, waardoor een grondige evaluatie van dit bronbeleid noodzakelijk was. De voorbije jaren werden immers gekenmerkt door enerzijds extreme regenval met grootschalige overstromingen in juli 2021 en anderzijds langdurige droogteperiodes in vijf van de voorbije zes jaren. De doelstelling moet dan ook zijn om water maximaal ter plaatse te houden. Op deze manier kunnen we droogteperiodes overbruggen en de impact van verharding op overstromingen terugdringen.
Elke druppel die op verhardingen valt, moet dan ook maximaal ter plaatse worden gehouden en mag niet afstromen. De uitgangspositie is dan ook dat iedereen, zowel particulier als openbaar bestuur, water opvangt en bijhoudt.
Met de voorliggende verordening, willen we hieraan concreet invulling geven, door onder meer in te zetten op volgende aspecten:
- Regenwater is een belangrijke bron van water die het gebruik van andere hoogwaardige waterbronnen kan beperken. In alle projecten zal daarom maximaal moeten ingezet worden op het gebruik van regenwater, waar dit omwille van kwaliteitsredenen mogelijk is. Door in te zetten op voldoende opvang, maximaal hergebruik en het verruimen van de toepassing bij verbouwingen, kan er versneld ingezet worden op het gebruik van regenwater en de afbouw van andere hoogwaardige waterbronnen. Door de putvolumes groter te maken, houden we rekening met de langere droogteperiodes die in de toekomst worden verwacht.
- Het onderscheid tussen verhardingen voor particulier en openbaar domein is vanuit wateroogpunt compleet nutteloos. Verharding is verharding en zal aanleiding geven voor zowel droogte als overstroming indien er geen bronbeleid wordt toegepast. Daarom wordt dit kunstmatig onderscheid opgeheven. Het is ook moeilijk te verantwoorden dat publieke actoren geen voorbeeldrol zouden opnemen.
- Optimale oplossingen kunnen groeien uit een samenwerking over de perceelsgrenzen heen of tussen publieke en private actoren. We willen daarom zeer nadrukkelijk de mogelijkheid bieden op alle vlakken voor het regenwaterbeheer om tot gezamenlijke oplossingen te komen. Op die manier kan een groot verhard plein bijvoorbeeld een waterbron worden voor een naastgelegen industrieterrein met een grote watervraag. Dit geeft bijgevolg de juridische mogelijkheid voor de actie uit de Blue Deal voor het maximaal inzetten op grootschalige opvang en hergebruik van hemelwater.
- De klimaatextremen zetten het bronbeleid onder druk . Met het voorliggende voorstel zetten we in op het optrekken van de veiligheden naar de huidige neerslagkarakteristieken. Deze aanpak biedt de mogelijkheid om op basis van de Ukkel neerslagreeksen de klimaatevolutie te volgen door cyclisch te evalueren of de normeringen nog afdoende zijn. Daarnaast wordt er met het voorgaande voorstel niet gekozen voor ofwel droogtebestrijding ofwel reduceren van piekdebieten, maar wordt ingezet op beide. De normeringen zijn dus niet alleen afgestemd op de grotere weersextremen die zich voordoen, maar kunnen zowel aan piekdebieten als aan droogte een antwoord bieden.
2. Algemene opmerkingen
Op 15 juli 2022 keurde de Vlaamse Regering principeel een ontwerp verordening goed. Deze ontwerpverordening werd onderworpen aan een openbaar onderzoek, werd voorgelegd aan de strategische adviesraden en werd besproken tijdens een overlegvergadering met de VVSG en de VVP.
Algemene opmerkingen in adviezen, de overlegvergadering of uit reacties die niet gekoppeld zijn aan een bepaald artikel worden in dit onderdeel behandeld.
Opmerkingen in adviezen of uit bezwaren die wel betrekking hebben op een specifiek artikel, worden bij dat artikel in de artikelsgewijze bespreking behandeld.
Voor de herkenbaarheid wordt telkens de betrokken instantie onderlijnd aangegeven:
- Strategische Adviesraad Ruimtelijke Ordening - Onroerend Erfgoed: SARO
- Sociaal-Economische Raad van Vlaanderen: SERV
```

### flemish-rainwater-decree-2023 p-ec0930d70a614f2ba8a749b4 (cited by lk-79e5a18b-750e-40be-92ff-4198872fe339)

```text
- Milieu- en Natuurraad van Vlaanderen: Minaraad
- Vereniging van Vlaamse Steden en Gemeenten: VVSG
- Vereniging van de Vlaamse Provincies: VVP
Gelet op redenen van privacy wordt wel de inhoud van de bezwaren behandeld, maar wordt de naam van de bezwaarindiener niet kenbaar gemaakt als het een natuurlijke persoon betreft.
2.1 Belang van een technisch achtergronddocument met heldere toelichtingen
Niet enkel de strategische adviesraden, maar ook de VVSG en VVP en meerdere bezwaarindieners vragen een technisch achtergronddocument met toelichting.
Deze vraag kan worden bijgetreden. Net zoals er bij de huidige verordening zo'n document bestaat, zal dat ook worden opgemaakt bij de nieuwe verordening. Vertrekpunt daarbij zal dit verslag zijn.
Sensibilisering en ondersteuning zullen hier ook deel van uitmaken.
2.2 Uitbreiding van het toepassingsgebied naar het openbaar domein
De Minaraad, SERV en de SARO gaan akkoord met deze uitbreiding van het toepassingsgebied en zijn van oordeel dat openbare besturen hier een voorbeeldfunctie uitoefenen.
De drie raden vragen wel een duidelijke link met de Code van goede praktijk voor rioleringssystemen.
De SERV en de Minaraad merken hierbij op dat hemelwater dat afstroomt van wegverharding soms dermate vervuild zal zijn en als afvalwater moet beschouwd worden, waardoor de verordening niet van toepassing is. Dit klopt voor zover het hemelwater dermate vervuild is dat het conform VLAREM als afvalwater wordt beschouwd. Zelden zal het hemelwater dat op wegverharding valt, als dusdanig te beschouwen zijn. Anders zou quasi alle hemelwater dat op openbare wegenis valt, naar waterzuiveringsinstallaties moeten worden afgevoerd. Reeds jaren wordt echter aanbevolen om hemelwater dat op wegenis valt, ook in de bodem te infiltreren. Wel wordt erkend dat lijninfrastructuur op het openbaar wegdomein een specifieke context heeft. Gezien de specifieke context van infrastructuurwerken op openbaar domein - veelal lijninfrastructuur waar grote behoefte is aan maatwerk / meer gedetailleerde dimensioneringsregels- vinden de adviesraden het evenwel belangrijk dat de Code van goede praktijk er maatwerk faciliteert.
De code van goede praktijk rioleringen zal geactualiseerd worden naar hetzelfde ambitieniveau als de nieuwe verordening.
De VVSG gaat akkoord dat het ambitieniveau voor vasthouden van water in het privaat en publiek domein gelijk moet zijn, maar merkt op dat het openbaar domein en privaat domein een behoorlijk verschillende context kennen. Gezien deze specifieke context vindt de VVSG dat het openbaar domein onder het toepassingsgebied van de verordening kan vallen als er een duidelijke link is met de code van goede praktijk (die niet duidelijk genoeg zou zijn) dan wel dat het openbaar domein louter onder het toepassingsgebied van de code van goede praktijk valt en niet onder het toepassingsgebied van de verordening.
Deze code van goede praktijk kan een kader vormen voor de uitzonderingen. Dit garandeert een voldoende duidelijke link tussen het feit dat de bepalingen van de hemelwaterverordening algemeen geldend zijn en als startwaarde kunnen functioneren om naar een optimalisatieproces te gaan. Het is niet nodig om de code expliciet op te nemen in de verordening.
Het openbaar domein terug weghalen uit het toepassingsgebied van de verordening in het geval dit onder de code van goede praktijk valt is niet wenselijk. Bedoeling is juist om de toepassing daar wel van toepassing te maken.
Wel is het zo dat de verordening zoals principieel goedgekeurd op 15 juli 2022 een ongewenst neveneffect had. Wanneer het ging over van vergunning vrijgestelde werken op openbaar domein (zoals heraanleg van een weg in een stads- of dorpskern binnen de bestaande verhardingsbreedte), dan moest de verordening worden nageleefd. Had men in zo'n geval een uitzondering nodig op de verordening, bijvoorbeeld omdat er onvoldoende plek was om infiltratievoorzieningen aan te leggen conform de maatvoering van de verordening, dan kon dit enkel na toestaan van een uitzondering, dus na het aanvragen van een vergunning. Talrijke wegenwerken zouden zo van vergunningsvrij vergunningsplichtig worden. Met deze toename van administratieve overlast is niemand gebaat. Daarom wordt naar aanleiding van een aantal bezwaren die hierop wezen, de verordening aangepast. De vrijgestelde handelingen, opgesomd in artikel 10 van het vrijstellingsbesluit vallen op openbaar domein niet onder de verordening. Het gaat hier over heraanleg van wegen, maar ook over de plaatsing van schuilhuisjes, de aanleg van 300 m2 verharding, de aanleg van een verhoogd kruispunt of verkeersdrempel, enzovoort.
Op deze vrijgestelde handelingen blijft wel de code van goede praktijk voor rioleringsstelsels van toepassing. Het is hier dus belangrijk om te benadrukken dat dit voor vrijgestelde handelingen zoals de heraanleg van wegen binnen het bestaande profiel, geen vrijgeleide is om niets te doen. De code legt ook voor deze vrijgestelde handelingen (zowel aan gemeentewegen als aan gewestwegen) eisen op rond infiltratie en buffering.
Zodra voor het project van de wegenwerken op openbaar domein een vergunning nodig is, geldt de verordening, met inbegrip van de uitzonderingsregeling. Een integraal infrastructuurproject dat een bestaande weg of kruispunt opbreekt en vervangt door een nieuwe weg of kruispunt, waarbij de verharding wordt uitgebreid en/of buiten de bestaande rooilijnen gegaan wordt, is in beginsel integraal vergunningsplichtig en zal dus aan de verordening moeten voldoen. Een duidelijk afsplitsbaar deel van het project, bv. een vrijliggende carpoolparking, kan - los van de rest van het project - wel of niet vergund worden en kan in kader van de verordening dan ook apart beoordeeld worden.
2.3 Evaluatie
```

### flemish-rainwater-decree-2023 p-6b7e26b6ec659c8dd57080e9 (context by lk-79e5a18b-750e-40be-92ff-4198872fe339)

```text
De SERV en de Minaraad vragen om een evaluatiebepaling in te voegen in de verordening om tijdig te kunnen bijsturen i.f.v. de klimaatverandering. Een regelmatige toetsing van de nieuwe normen aan de reële evolutie van de klimaatverandering en in samenhang met andere beleidsinstrumenten is noodzakelijk. (SERV-Minaraad p. 8)
De VVSG stelt dat de aanpassing geen rekening houdt met bijvoorbeeld een hoog - impactscenario en dat de nieuwe normen geregeld getoetst zullen moeten worden aan de reële evolutie van de klimaatverandering. Deze vraag kwam ook naar boven tijdens het openbaar onderzoek.
Hierop kan geantwoord worden dat ook al bevatte de verordening van 2013 geen evaluatiebepaling, het beleid de noodzaak aanvoelde om de verordening bij te sturen. Een verplichte evaluatie inschrijven is niet noodzakelijk. Hiermee zou de huidige Vlaamse Regering immers verplichtingen opleggen aan een toekomstige Vlaamse Regering, wat juridisch niet bepaald aangewezen is.
2.4. Specifiek voor de Vlaamse strategische adviesraden
• De strategische adviesraden zijn in globo positief over de gewestelijke hemelwaterverordening.
Zo onderschrijft de SARO de noodzaak aan een grondige aanscherping van het huidige bronbeleid en vindt ze het positief dat daarbij verder invulling wordt gegeven aan de leidende principes `vasthouden, bergen en pas in laatste instantie afvoeren van water' van het integraal waterbeleid.
Ook de SERV en de Minaraad onderschrijven de noodzaak van een inhoudelijke aanscherping in functie van de klimaatverandering. Het is positief dat hierbij expliciet wordt ingezet op wateroverlast én droogtebestrijding. De voorkeur van de strategische adviesraden gaat hierbij uit naar blauwgroene oplossingen.
• Handhaving
De SERV en de Minaraad wijzen erop dat de doelmatigheid van de hemelwaterverordening staat of valt met de handhaving ervan. Ze vragen om gekende knelpunten weg te werken via een adequate ondersteuning. Het belang van een goede en performante handhaving kan worden bijgetreden.
Het gaat hier o.a. over sensibilisering rond het onontvankelijk verklaren van vergunningsaanvragen als gegevens ontbreken, of het eventueel aanpassen van de criteria bij de verplichte keuring van de privéwaterafvoer.
Maatregelen daarrond nemen valt echter buiten de scope van het opstellen van een verordening.
• Sensibilisering
Ook pleiten de SERV en de Minaraad voor een sensibiliseringscampagne die de voordelen van hemelwater(her)gebruik, buffering en infiltratie in de verf zet. Ze vragen ook aandacht voor kwetsbare gezinnen die de investeringen om te voldoen aan de verordening niet kunnen betalen. Voor die groep moet bij prioriteit gewerkt worden aan collectieve oplossingen. Daarbij is bijzondere aandacht nodig voor kwetsbare stedelijke wijken, waar de bevolkingsdichtheid hoger dan gemiddeld is en de koopkracht lager. (SERV-Minaraad p. 11)
Ook de SARO vraagt op een aantal plaatsen in haar advies aandacht voor sensibilisering.
Ook voor de VVSG is een goede ondersteuning en sensibilisering essentieel. Tijdens de overlegvergadering werden meerdere mogelijkheden, zoals richtsnoeren, FAQ, .. overlopen.
De noodzaak aan communicatie en sensibilisering kan worden bijgetreden. De eerste afspraken hierrond zijn reeds gemaakt binnen de CIW, en tussen VMM en departement Omgeving. De opmerking rond de kwetsbare gezinnen is moeilijker te begrijpen. Wie niet bouwt, moet ook geen ingrepen doen om te voldoen aan de verordening. Enkel wanneer men bouwt of verhard moet men ingrepen doen. Die bedragen een fractie van de bouwkosten zelf.
• Legistieke kwaliteit
De SERV en Minaraad vragen om een aantal begrippen te verduidelijken, bepaalde inconsistenties weg te werken en de legistieke kwaliteit van het besluit te verbeteren. (SERV-Minaraad p. 11 e.v.)
Het gebruik van definities is conform de omzendbrief regelgevingstechniek: Definities uit hogere regelingen worden geacht geldig te zijn voor de uitvoeringsbesluiten ervan (definities in VCRO bijvoorbeeld). Om discrepanties te vermijden met definities in andere sectorale regelgeving, wordt naar die andere sectorale regelgeving verwezen (bv. VLAREM)
Er werd getracht de verschillen en inconsistenties tussen de bepalingen in het besluit en de toelichting in het verslag aan de Vlaamse Regering weg te werken. Ook nummering werd gecontroleerd.
```

### flemish-rainwater-decree-2023 p-c8a47cc8e4e4852933e7840c (context by lk-79e5a18b-750e-40be-92ff-4198872fe339)

```text
Artikel 3 en artikel 4 van de Hemelwaterverordening van 2013 worden samengenomen en sterk vereenvoudigd. Op deze manier moet het toepassingsgebied van de hemelwaterverordening duidelijk zijn, zonder dat het onderscheid tussen welke aspecten er onder toepassingsgebied van de verordening vallen en welke niet verspreid is over twee artikels.
Het toepassingsgebied wordt verder verfijnd en afgebakend.
• Hemelwater
• Overdekte constructies bouwen of herbouwen, bestaande overdekte constructies verbouwen met werken aan de afwatering of uitbreiden
• Verhardingen aanleggen, heraanleggen of uitbreiden
• Aanleggen van een afwatering voor de constructies of de verhardingen waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde
• Ook van toepassing op openbaar wegdomein
• Buiten het toepassingsgebied van de verordening
Het artikel verduidelijkt dat het om verhardingen of daken moet gaan waar het regenwater op valt. In dat opzicht vallen verhardingen waar er geen rechtstreekse regenval is, niet onder de verordening. Hier kan bijvoorbeeld gedacht worden aan verhardingen in tunnels, in ondergrondse garages, e.d.
Omdat de vrijgestelde werken binnen het openbaar domein niet onderworpen worden aan de hemelwaterverordening, wordt de link gelegd met de code van goede praktijk voor het ontwerp, de aanleg en het onderhoud van de rioleringssystemen (het ministerieel besluit van 20 augustus 2012 tot vaststelling van een code van goede praktijk voor het ontwerp en de aanleg van rioleringssystemen in uitvoering van artikel 2.3.6.3, § 3, tweede lid, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne).
•Hemelwater
Voorliggende verordening gaat niet over het water van douche, bad, wasmachine en condenswater van de droger, zogenaamd grijs water, dat eventueel hergebruikt zou worden.
Of infiltratie van regenwater gemengd met zogenaamd grijs water wel wenselijk is of dat dit dan eerder als droogweerafvoer moet beschouwd worden, moet verder onderzocht worden. Eens er een duidelijk kader is voor dergelijke pilootprojecten, moet bekeken worden in welke regelgeving dit best wordt geïntegreerd. Vermoedelijk zal dit niet de hemelwaterverordening zijn.
De SARO merkt op dat er best een uitzondering wordt voorzien voor vervuild hemelwater dat op het eigen terrein wordt gezuiverd (bv. middels een KWS-afscheider of coalescentiefilter) en volgens de VLAREM regelgeving vervolgens geloosd kan worden, aangezien dit ook een impact heeft op het watersysteem. (SARO randnr. 11) Dit hoort evenwel eerder tot VLAREM dan tot de hemelwaterverordening.
•Overdekte constructies bouwen of herbouwen, bestaande overdekte constructies verbouwen met werken aan de afwatering of uitbreiden
Voorliggende verordening wordt genomen in uitvoering van de VCRO, zodat de in de VCRO opgenomen definities ook gelden voor deze verordening. Dit betreft (zie art. 4.1.1 VCRO):
3° constructie : een gebouw, een bouwwerk, een vaste inrichting, een verharding, al dan niet bestaande uit duurzame materialen, in de grond ingebouwd, aan de grond bevestigd of op de grond steunend omwille van de stabiliteit, en bestemd om ter plaatse te blijven staan of liggen, ook al kan het goed uit elkaar genomen worden, verplaatst worden, of is het goed volledig ondergronds;
6° herbouwen : een constructie volledig afbreken, of méér dan veertig procent van de buitenmuren van een constructie afbreken, en binnen het bestaande bouwvolume van de geheel of gedeeltelijk afgebroken constructie een nieuwe constructie bouwen;
12° verbouwen : aanpassingswerken doorvoeren binnen het bestaande bouwvolume van een constructie waarvan de buitenmuren voor ten minste zestig procent behouden worden. Het aanbrengen van isolatie aan de buitenzijde van een woning tot een maximum van 26 centimeter wordt beschouwd als aanpassingswerken binnen het bestaande bouwvolume;
De term verbouwen wordt mee opgenomen in de verordening, op deze manier kunnen ook ingrijpende renovaties onder het toepassingsgebied van de verordening vallen. Aangezien niet elke renovatie even ingrijpend is, wordt de mogelijkheid gegeven aan de vergunningverlener om dit te beoordelen en al dan niet randvoorwaarden op te leggen. Er wordt al wel verduidelijkt dat het verbouwingen moeten zijn met werken aan de afwatering.
```

### flemish-rainwater-decree-2023 p-da557c0e46e3344e6ad37b43 (cited by lk-79e5a18b-750e-40be-92ff-4198872fe339)

```text
Tijdens het openbaar onderzoek gaf één bezwaarindiener aan dat de koppeling het toepassingsgebied te zeer inperkt. Elke verbouwing waarbij het afvoerstelsel van afval- en hemelwater kan aangepast worden, zou moeten leiden tot het plaatsen van een hemelwaterput.
De VVSG merkt op dat het feit dat er bij verbouwingen zowel werken aan de afvalwaterafvoer als aan de regenwaterafvoer moeten zijn, vooraleer de verordening van toepassing is, er voor zorgt dat enkele evidente opportuniteiten onbenut blijven. (VVSG overlegvergadering)
Er wordt echter voor geopteerd om niet bij quasi elke verbouwing een hemelwaterput te verplichten, maar dit enkel te doen als naast de afvoer van hemelwater, ook deze van afvalwater ingrijpend wordt aangepast. Het is niet de bedoeling om verbouwers grote bijkomende kosten te laten maken voor werken aan de afwatering indien deze niet gepland waren.
Bij het uitbreiden van bestaande constructies is de link met werken aan de afwatering niet (langer) opgenomen. Alle uitbreidingen van bestaande overdekte constructies vallen voortaan onder het toepassingsgebied van de verordening, ook al wordt het hemelwater- en afvalwatersysteem van de bestaande constructie niet grondig gewijzigd.
De op 15 juli 2022 principieel goedgekeurde tekst koppelde bij het toepassingsgebied uitbreidingen en verbouwingen van overdekte constructies aan werken aan de afwatering. Dit zou een versoepeling inhouden op het vlak van het uitbreiden van overdekte constructies, alsook wat betreft de aanleg van een afwatering voor overdekte constructies of verhardingen groter dan 40m2 waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde. (SARO randnr. 8, SERV-Minaraad p.10, VVSG overlegvergadering)
Wat betreft uitbreidingen kan worden meegegeven dat alle uitbreidingen nu gevat zijn, ook deze zonder werken aan de afwatering.
Doordat bij een uitbreiding niet langer de koppeling gemaakt wordt met werken aan de afwatering, is het niet langer nodig het onderscheid tussen uitbreidingen en nieuwbouw te verduidelijken. Wel zal bij uitbreiding in een aantal gevallen rekening gehouden worden met de reeds bestaande constructie. Elke situatie waarbij een overdekte constructie tegen een andere overdekte constructie van dezelfde eigenaar wordt gebouwd, is een uitbreiding (bijvoorbeeld een carport tegen een woning).(SERV-Minaraad p. 10)
Er wordt afgestapt van de oppervlakte eenheid van 40 m2 vanaf wanneer de verordening van toepassing zou zijn. Dit om de boodschap mee te geven dat ongeacht de gebouwde of verharde oppervlakte, er steeds aandacht moet zijn voor het watersysteem. Hierdoor is de verordening van toepassing ongeacht of constructies vergunningsplichtig dan wel vrijgesteld zijn.
Verder wordt verduidelijkt vanaf wanneer er voldoende onverharde zone aanwezig is om te spreken van infiltratie op eigen terrein, namelijk een minimale onverharde zone van 25% waarin respectievelijk het gebouw of de verharding kan afwateren. Die zone kan bestaan uit planten of gewoon gazon. Daar het hemelwater moet kunnen infiltreren in deze onverharde zone zonder dat hiervoor een afvoersysteem moet worden voorzien, houdt dit in dat de onverharde zone in de buurt ligt (en op eigen terrein). Dit is een principe dat al langer werd opgelegd via het watertoetsadvies en bijgevolg ook best een juridische verankering krijgt. Het kan immers niet de bedoeling zijn om een zeer grote verharde oppervlakte op een heel kleine groenzone aan te sluiten, waardoor er vooral bovengrondse afstroming zal plaatsvinden.
De SARO ondersteunt deze keuze om de ondergrenzen voor de verplichte plaatsing van een hemelwaterput te schrappen. (SARO randnr. 12)
Voor kleine verhardingen (zoals een terras, een oprit, een tuinpad, ...) en kleine daken (zoals van een tuinhuis, een veranda, ...) is het aangewezen dat men het water gewoon in de tuin laat infiltreren. Doet men dat, dan is de verordening met zijn berekeningen niet van toepassing.
De SARO is van oordeel dat met de uitbreiding van het toepassingsgebied (geen ondergrens & verbouwen) aandacht zal gaan naar het waterbeheer van een brede range aan projecten. Door de uitbreiding wordt er bovendien verder ingezet op het `win-backprincipe'.
De SARO kan deze beslissingen dan ook ondersteunen.
•Verhardingen aanleggen, heraanleggen of uitbreiden
De verordening is verder enkel van toepassing als verhardingen worden aangelegd of heraangelegd.
Met heraanleg wordt bedoeld dat ook de funderingslaag wordt vervangen. Het vervangen van de afwerkingslaag van een verharding is geen heraanleg als een funderingslaag aanwezig is en behouden blijft. Dit wordt ook beschouwd als een louter onderhoudswerk, zoals gedefinieerd in de VCRO.
•Aanleggen van een afwatering voor de constructies of de verhardingen waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde
De op 15 juli 2022 principieel goedgekeurde tekst bevatte niet langer dit onderdeel van het toepassingsgebied. De SARO merkte terecht op dat dit een versoepeling zou inhouden op het vlak van het uitbreiden van overdekte constructies, alsook wat betreft de aanleg van een afwatering voor overdekte constructies of verhardingen groter dan 40m2 waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde. (SARO randnr. 8)
Ook de SERV en de Minaraad merkten terecht op dat dit niet langer de verordening zou vallen. (SERV-Minaraad p. 9)
Dit onderdeel van het toepassingsgebied wordt dan ook hernomen uit de hemelwaterverordening van 2013.
```

### flemish-rainwater-decree-2023 p-1d9be1dc2daecbd80806940c (context by lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
§2. De in rekening te brengen afwaterende oppervlakte voor de dimensionering van een infiltratievoorziening is de som van:
1° als het verhardingen betreft:
a) de oppervlakte van de verhardingen die nieuw aangelegd of heraangelegd worden of de oppervlakte van de uitbreiding van de verharding, met uitzondering van de waterdoorlatende verhardingen die een hellingspercentage van minder dan 2% hebben;
b) bij uitbreiding van bestaande verhardingen, die niet tot het openbaar domein behoren, wordt de oppervlakte vermeld in punt a) vermeerderd met minimaal twee keer de oppervlakte vermeld in punt a), maar nooit meer dan de oppervlakte van de volledige bestaande verharding;
2° als het dakoppervlakten betreft, de totale oppervlakte berekend in artikel 7, §6.
Als in een nieuwe hemelwaterput wordt voorzien die voldoet aan de bepalingen van artikel 7 of als reeds een bestaande hemelwaterput aanwezig is waarop wordt aangesloten conform artikel 7, kan de in rekening te brengen afwaterende oppervlakte, vermeld in het eerste lid, verminderd worden met 30 vierkante meter per aangesloten woongelegenheid. Als er geen woongelegenheden aanwezig zijn, mag de in rekening te brengen afwaterende oppervlakte, vermeld in het eerste lid, verminderd worden met 30 vierkante meter. Wordt een grotere hemelwaterput aangelegd dan vereist door de verordening en een groter gebruik van het hemelwater in de hemelwaterput dan normaal verzekerd, mag de afwaterende oppervlakte met een overeenkomstig aantal vierkante meter verminderd worden, mits de vergunningsaanvrager dit gemotiveerd aantoont.
```

### flemish-rainwater-decree-2023 p-1e8423ac283d9964237eb30a (cited by lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
§3. Infiltratievoorzieningen worden bovengronds aangelegd, tenzij de vergunningsaanvrager gemotiveerd aantoont dat de ondergrondse aanleg onvermijdbaar is.
```

### flemish-rainwater-decree-2023 p-eadbb54f4e2b1e31f758349d (cited by lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
§4. De infiltratieoppervlakte van de infiltratievoorziening bedraagt minimaal 8% van de in rekening te brengen afwaterende oppervlakte, vermeld in paragraaf 2. Het buffervolume van de infiltratievoorziening bedraagt minimaal 33 liter per vierkante meter in rekening te brengen afwaterende oppervlakte als vermeld in paragraaf 2.
Als de in rekening te brengen en aan te sluiten afwaterende oppervlakte vermeld in paragraaf 2, groter is dan 1.000 vierkante meter, en de infiltratievoorziening dieper dan 50 centimeter is, wordt in de vergunningsaanvraag aan de hand van een grondwaterpeilmeting en minstens drie infiltratieproeven aangetoond dat de wijze van aanleg verantwoord is.
```

### flemish-rainwater-decree-2023 p-c0dde57d3fb24129a823557f (cited by lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
§5. Het infiltratievolume en de infiltratieoppervlakte van de infiltratievoorziening worden bepaald tussen de laagst gelegen afvoer en de gemiddelde hoogste grondwaterstand of de bodem van de infiltratievoorziening als die zich boven de gemiddelde hoogste grondwaterstand bevindt. Tot op een diepte van 50 centimeter wordt geacht dat de bodem boven de gemiddelde hoogste grondwaterstand gelegen is, tenzij uit de meting vermeld in paragraaf 4 dit anders blijkt te zijn.
```

### flemish-rainwater-decree-2023 p-50078d8aa3150b14ad0ac494 (cited by lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
§6. De noodoverlaat van infiltratievoorzieningen wordt aangelegd conform artikel 6.2.2.1.2, §4, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, met uitzondering van de verplichting voor gebruik. De noodoverlaat bevindt zich op minder dan 30 centimeter onder het maaiveld.
```

### flemish-rainwater-decree-2023 p-641c0b256ecdd9d03acdab91 (context by lk-ad6fc243-c570-4930-b2a9-a1bbc78b7784)

```text
Artikel 7. ( 02/10/2023 - ... )
```

### flemish-rainwater-decree-2023 p-984a8ea5d8c4c9b46133884a (cited by lk-ad6fc243-c570-4930-b2a9-a1bbc78b7784)

```text
§1. Bij nieuwbouw of herbouw van een gebouw, bij verbouwing van een bestaand gebouw met werken aan de afwatering of uitbreiding van een bestaand gebouw, dat een woongelegenheid bevat, is de plaatsing van een of meer hemelwaterputten verplicht.
Het minimale volume van de hemelwaterput of hemelwaterputten bedraagt:
1° bij een horizontale dakoppervlakte kleiner dan 80 vierkante meter: 5000 liter;
2° bij een horizontale dakoppervlakte vanaf 80 vierkante meter, maar kleiner dan 120 vierkante meter: 7500 liter;
3° bij een horizontale dakoppervlakte vanaf 120 vierkante meter, maar kleiner dan 200 vierkante meter: 10.000 liter;
4° bij een horizontale dakoppervlakte vanaf 200 vierkante meter: minimaal 100 liter per vierkante meter horizontale dakoppervlakte tenzij uit de aanvraag blijkt dat de gebruiksmogelijkheden niet in verhouding zijn tot het vastgelegde volume.
Als het een herbouw of verbouwing met werken aan de afwatering of uitbreiding betreft en er al een hemelwaterput voor het bestaande gebouw aanwezig is, dan is de plaatsing van een bijkomende hemelwaterput niet verplicht.
```

### flemish-rainwater-decree-2023 p-b09ec17a05dacada80469ba9 (context by lk-ad6fc243-c570-4930-b2a9-a1bbc78b7784)

```text
§2. Bij nieuwbouw of herbouw van een gebouw, bij verbouwing van een bestaand gebouw met werken aan de afwatering of uitbreiding van een bestaand gebouw, met meerdere woongelegenheden is de plaatsing van een of meer hemelwaterputten verplicht.
Het volume van de hemelwaterput of hemelwaterputten bedraagt minimaal 100 liter per vierkante meter horizontale dakoppervlakte. Per overschreden schijf putvolume van 5000 liter wordt minimaal een woongelegenheid op de hemelwaterput aangesloten, met een minimum van één, voor zover er voldoende woongelegenheden aanwezig zijn.
Als het een herbouw of verbouwing met werken aan de afwatering of uitbreiding betreft en er al een hemelwaterput voor het bestaande gebouw aanwezig is, dan is de plaatsing van een bijkomende hemelwaterput niet verplicht.
```

### flemish-rainwater-decree-2023 p-369c0c446e7550f408167c35 (context by lk-ad6fc243-c570-4930-b2a9-a1bbc78b7784)

```text
§3. Bij nieuwbouw of herbouw van een overdekte constructie, bij verbouwing van een bestaande overdekte constructie met werken aan de afwatering of uitbreiding van een bestaande overdekte constructie, die geen enkele woongelegenheid bevat, is de plaatsing van een of meer hemelwaterputten verplicht tenzij kan worden aangetoond dat er geen gebruiksmogelijkheden zijn voor opgevangen hemelwater. Als er geen gebruiksmogelijkheden zijn en ook in de toekomst redelijkerwijze niet beschikbaar zullen zijn voor het opgevangen hemelwater wordt het water geïnfiltreerd of gebufferd.
Het volume van de hemelwaterput of hemelwaterputten bedraagt minimaal 100 liter per vierkante meter horizontale dakoppervlakte tenzij wordt aangetoond dat de gebruiksmogelijkheden niet in verhouding zijn tot het vastgelegde volume.
Als het een herbouw of verbouwing met werken aan de afwatering of uitbreiding betreft en er al een hemelwaterput voor het bestaande gebouw aanwezig is, dan is de plaatsing van een bijkomende hemelwaterput voor het bijkomend volume pas verplicht als die bijkomende put minimaal 10.000 liter zou moeten zijn.
```

### flemish-rainwater-decree-2023 p-e3688f1408c29b7fd82ba8d4 (context by lk-af24bb53-dc42-4d59-bed9-dac3b857de36)

```text
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 16.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 13.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 14.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 17.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 18.
Inhoud
Het besluit van de Vlaamse Regering van 5 juli 2013 houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater, gewijzigd bij de besluiten van de Vlaamse Regering van 15 juli 2016 en 26 april 2019, wordt opgeheven.
```

### flemish-rainwater-guidance p-b5ff6c568c5d35ecafd135c4 (cited by lk-af24bb53-dc42-4d59-bed9-dac3b857de36)

```text
Gedaan met laden. U bevindt zich op: De Vlaamse Hemelwaterverordening Ruimtelijke ordening en omgeving
De Vlaamse Hemelwaterverordening
De Vlaamse Regering keurde op 10 februari 2023 een nieuwe aangescherpte hemelwaterverordening goed, ter vervanging van de regelgeving van 2013.
De hemelwaterverordening legt bepalingen op rond de behandeling van hemelwater bij (ver)bouwen. De Hemelwaterverordening 2023 geldt sinds 2 oktober 2023. Werken bij (her)aanleg van openbaar domein moeten aan de verplichtingen van de verordening voldoen vanaf 7 januari 2025, behalve als het openbaar domein deel uitmaakt van een aanvraag tot omgevingsvergunning voor het verkavelen van gronden.
Overstromingsveilig bouwen? Hou vanaf het begin ook rekening met toegankelijkheid.
Zet in op het informeren en bewustmaken van ontwerpers en bouwheren, dat zowel de toegankelijkheidsverordening als de hemelwaterverordening gelden. De twee verordeningen moeten gevolgd worden. Het gaat om slim drempelloze oplossingen zoeken.
Controleer de overstromingsgevoeligheid van het gebied en geef hen ook die informatie.
Lees de gewestelijke hemelwaterverordening op de website van het Departement Omgeving.
Extra info
Overstromingsveilig bouwen en wonen (Coördinatiecommissie Integraal Waterbeleid)opent in nieuw venster
Overstromingsveilig bouwen en wonen (Coördinatiecommissie Integraal Waterbeleid)Overstromingsveilig bouwen en wonen (Coördinatiecommissie Integraal Waterbeleid)
Individuele bescherming tegen overstroming
Individuele bescherming tegen overstromingIndividuele bescherming tegen overstroming
Brochure • november 2023
Waterinfo.be - Geoloket Watertoetsopent in nieuw venster
Waterinfo.be - Geoloket WatertoetsWaterinfo.be - Geoloket Watertoets
Overstromingsschade voorkomen (Vlaamse Milieumaatschappij)opent in nieuw venster
Overstromingsschade voorkomen (Vlaamse Milieumaatschappij)Overstromingsschade voorkomen (Vlaamse Milieumaatschappij)
Nieuwsbrief
Schrijf je in op de nieuwsbrief en blijf op de hoogte van het laatste nieuws rond toegankelijkheid.
```

### flemish-rainwater-guidance p-5efee06dc3f0f6afdf61581a (context by lk-af24bb53-dc42-4d59-bed9-dac3b857de36)

```text
Inschrijven
Overzicht
Overheden en professionelen
Mensen met een handicap
Studenten en docenten
Toegankelijkheid en Universal Design
Snel naar
Portfolio
Toolboxen
Word vrijwilliger
Agenda toegankelijke evenementen
Over Inter
Contacteer ons
Nieuws
Publicaties
Vacatures
Volg Inter op
Facebook opent in nieuw venster Instagram opent in nieuw venster Linkedin opent in nieuw venster
Sluit definitie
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

