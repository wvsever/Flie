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
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 }
]
```

## lk-04ea1487-e057-4f5e-896b-e3db58107a57

- inputSha256: `06c9adc1af003aa175a057ca61d6a9e7939256bf4169eb7241a8e0aa47689de3`
- dependencyDigests: `{"lk-9712fb75-c4c4-4342-86ac-2ef2135376a4": "c5840345f402d880a90b41177b8f6d5de83775a200803bfacbe4a49ed11f6c93"}`
- passages: fps-asbestos-faq/p-90de5414319118468b365f02 (context), fps-asbestos-faq/p-2a17b2c439684ba793cd5277 (cited), fps-asbestos-faq/p-b8eb4932f08e16edabcc571c (context), wellbeing-at-work-code-2017/p-bd4825aaf65539e0a5f36c5b (context), wellbeing-at-work-code-2017/p-41b2119d0d8d65b66f98d5fd (cited), wellbeing-at-work-code-2017/p-a6dccb877eb938803f29b85c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-04ea1487-e057-4f5e-896b-e3db58107a57","kind":"obligation","title":"Codex on well-being at work art. VI.3-27 §§ 1, 3 and 4 (in force 22 December 2025): an employer whose workers do asbestos inventory work, fibre-concentration measurements, analyses of asbestos in materials or receive or process asbestos waste in recycling facilities makes one yearly notice on the FPS form to the local TWW directorate and keeps a detailed overview for the inspector; the Codex does not say which directorate receives it when the activities take place in several regions, and the FPS asbestos FAQ (guidance, not law) says one notice to the regional directorate of the company's registered office suffices","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"fps-asbestos-faq","passageId":"p-2a17b2c439684ba793cd5277","quote":"Moet de jaarlijkse melding voor asbestinventariseringswerkzaamheden, metingen van de asbestvezelconcentratie in de werkplaatsatmosfeer, analyses van asbest in materialen en ontvangst en/of verwerking van asbestafval in recyclagefaciliteiten in het kader van Art. VI.3-27, § 3 gebeuren t.o.v. alle regionale directies waar mogelijke activiteiten plaatsvinden?"},{"id":"e2","sourceId":"fps-asbestos-faq","passageId":"p-2a17b2c439684ba793cd5277","quote":"Het volstaat om de jaarmelding te richten aan één regionale directie van Toezicht op het Welzijn op het Werk, namelijk die waar de sociale zetel van uw onderneming gevestigd is."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"De werkgever die werkzaamheden uitvoert waarbij werknemers worden blootgesteld aan asbest, doet voor de aanvang van deze werkzaamheden een melding aan de plaatselijke directie TWW en aan zijn preventieadviseur-arbeidsarts."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"Voor asbestinventariseringswerkzaamheden, metingen van de asbestvezelconcentratie in de werkplaatsatmosfeer, analyses van asbest in materialen en ontvangst en/of verwerking van asbestafval in recyclagefaciliteiten volstaat een jaarlijkse melding."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"In deze gevallen houdt de werkgever een detailoverzicht bij dat ter beschikking wordt gehouden van de met het toezicht belaste ambtenaar."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"wordt het formulier gebruikt dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"(1)<KB 2025-12-19/29, art. 17, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-41b2119d0d8d65b66f98d5fd","quote":"<KB 2025-12-19/29, art. 17, 033; Inwerkingtreding : 22-12-2025>"}],"actor":{"text":"The employer whose workers carry out asbestos inventory work, measurements of the asbestos fibre concentration in the workplace air, analyses of asbestos in materials, or the receipt or processing of asbestos waste in recycling facilities (Codex art. VI.3-27 §§ 1 and 3). Most construction companies Flie targets do none of these activities.","evidenceIds":["e3","e4"]},"action":{"text":"Binding text: for these activities a yearly notice suffices (§ 3) instead of a notice before each work (§ 1); it is made on the form on the FPS Employment website (§ 4) to the local TWW directorate (§ 1, the directorate the notices of the article are addressed to), and the employer keeps a detailed overview available to the inspector (§ 3). Guidance, not law: the FPS asbestos FAQ answers that the yearly notice need not be sent to every regional directorate where activities may take place; it suffices to send it to one regional directorate of the Well-being at Work inspection, the one where the company's registered office is. The Codex itself does not say this.","evidenceIds":["e4","e5","e6","e3","e1","e2"]},"conditions":[{"text":"The yearly-notice regime covers only the four activities listed in § 3; any other work exposing workers to asbestos is notified before the work starts (§ 1), as recorded in lk-9712fb75-c4c4-4342-86ac-2ef2135376a4.","evidenceIds":["e4","e3"]}],"timing":[{"text":"Yearly; the Codex sets no date in the year. Art. VI.3-27 in this wording applies from 22 December 2025 (replaced by the royal decree of 19 December 2025, art. 17, per the Justel note).","evidenceIds":["e4","e7"]}],"limitations":["Research package rq-5fbcce1e5f56a3da140655f9e22e6763 (fps-asbestos-faq). Passage p-2a17b2c439684ba793cd5277.","Sources: Codex on well-being at work art. VI.3-27 (wellbeing-at-work-code-2017, Justel consolidation; passage p-41b2119d0d8d65b66f98d5fd) is the binding text and leads. The FOD WASO web page 'Vragen en antwoorden over asbest' (fps-asbestos-faq, archived snapshot; the page says it was last updated on 30/06/2026) is guidance by the federal public service, not law: it is used only for the point the Codex leaves open, which directorate receives one yearly notice for activities in several regions. The inspection may take another view; that answer is the FPS's administrative reading and not a legal rule.","Most construction companies Flie targets will not perform these activities; the proposition matters only for those that inventory asbestos, measure fibres, analyse materials or recycle asbestos waste themselves. Art. VI.3-28 (prior consultation of the committee and workers on the notice) was not restated here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w15-7785-imp): two blind Opus initial reviews (run-lr5-opus-w15-7785-a and -b) found the record led only by the FPS FAQ although Codex art. VI.3-27 is archived. Verified in p-41b2119d0d8d65b66f98d5fd: § 1 (employer notifies the local TWW directorate), § 3 (yearly notice suffices for the four activities; detailed overview for the inspector), § 4 (FPS website form) and the Justel note (in force 22 December 2025). They now lead (e3-e7); the actor is the employer; the single-directorate point stays labelled as FPS guidance because § 1 names only 'de plaatselijke directie TWW'; the earlier limitations saying the Codex and § 3 were not read are removed. DEPENDS_ON lk-9712fb75-c4c4-4342-86ac-2ef2135376a4, which states the notice duty of the whole article."],"authorityType":"MIXED","relationships":[{"type":"DEPENDS_ON","target":"lk-9712fb75-c4c4-4342-86ac-2ef2135376a4","evidenceIds":["e3","e4","e6"],"note":"The target states the binding notice duty of Codex art. VI.3-27, including the yearly notice of § 3 and the FPS form of § 4; this record adds only the FPS reading on which directorate receives the yearly notice."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.3-27. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e

- inputSha256: `7e68ef2fd5b19ef7ec8b30b91cf6a92f469de88669eeae750b9e9e4812388ec7`
- dependencyDigests: `{}`
- passages: joint-committee-royal-decree-1973-05-18/p-a74c224de0380077f9dbcac7 (context), joint-committee-royal-decree-1973-05-18/p-44b867ececa1090eb17ca268 (cited), joint-committee-royal-decree-1973-05-18/p-6053895cd1aba1a1757b0c7a (cited), joint-committee-royal-decree-1973-05-18/p-4d46ac4c70ccc09d24e8b2dc (cited), joint-committee-royal-decree-1973-05-18/p-8326da865d05c730c1d7cff0 (context), joint-committee-royal-decree-1973-05-18/p-23ee5baef45aabfe2937b550 (cited), joint-committee-royal-decree-1973-05-18/p-f738530bc066ed30459a3480 (context), joint-committee-royal-decree-1973-05-18/p-c51e3a6f54f56908317daf9c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e","kind":"definition","title":"Joint Committee for upholstery and woodworking: workers in general in furniture, wood-product and related branches","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"bevoegd voor de werknemers in het algemeen en de werkgevers uit volgende bedrijfstakken of ondernemingen]1 :"},{"id":"e2","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"het vervaardigen en afwerken van meubelen en van hun versiering, ongeacht de aangewende techniek, metalen meubelen uitgezonderd;"},{"id":"e3","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"het vervaardigen van panelen en parkettegels, het vervaardigen van triplex, multiplex en strookhout en het vervaardigen van panelen uit veredeld hout;"},{"id":"e4","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"het vervaardigen van, de handel in en het plaatsen van lijsten en van lijstwerk;"},{"id":"e5","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-6053895cd1aba1a1757b0c7a","quote":"in niet-metalen meubelen, met of zonder verdere afwerking, levering, plaatsing, onderhoud, herstelling"},{"id":"e6","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-6053895cd1aba1a1757b0c7a","quote":"van verpakkingen in hoofdzaak bestaande uit hout, houtvezelplaten, spaanderplaten of uit multiplex"},{"id":"e7","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-23ee5baef45aabfe2937b550","quote":"Inwerkingtreding : 4 augustus 1973"},{"id":"e8","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-4d46ac4c70ccc09d24e8b2dc","quote":"voor de bedienden van de ondernemingen die ressorteren onder het Paritair Comit"},{"id":"e9","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-6053895cd1aba1a1757b0c7a","quote":"en voor zover de onderneming niet ressorteert onder het Paritair Comit"},{"id":"e10","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-4d46ac4c70ccc09d24e8b2dc","quote":"is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comit"},{"id":"e11","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-4d46ac4c70ccc09d24e8b2dc","quote":"voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een productie- of handelsactiviteit.) <KB 2007-05-07/45, art. 2, 005; Inwerkingtreding : 10-06-2007>"},{"id":"e12","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-4d46ac4c70ccc09d24e8b2dc","quote":"(1)<KB 2021-03-28/03, art. 1, 006; Inwerkingtreding : 01-04-2021>"},{"id":"e13","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-4d46ac4c70ccc09d24e8b2dc","quote":"(2)<KB 2021-03-28/03, art. 2, 006; Inwerkingtreding : 01-04-2021>"},{"id":"e14","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"het vervaardigen van houten voorwerpen bestemd voor het bouwbedrijf voor zover de hoofdactiviteit van de onderneming bestaat uit het vervaardigen van die voorwerpen en met dien verstande dat de arbeidsvoorwaarden, geldig voor de ondernemingen die tot het ressort van het Paritair Comit"},{"id":"e15","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"voor het bouwbedrijf behoren, van toepassing zijn op de werklieden tewerkgesteld aan het plaatsen van voormelde houten voorwerpen;"},{"id":"e16","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-4d46ac4c70ccc09d24e8b2dc","quote":"<KB 2021-03-28/03, art. 2, 006; Inwerkingtreding : 01-04-2021>"}],"actor":{"text":"Joint Committee for upholstery and woodworking (Paritair Comité voor de stoffering en de houtbewerking).","evidenceIds":["e1"]},"action":{"text":"Is competent, since 1 April 2021 for employees in general (manual and white-collar), for the branches listed in art. 1, among them making and finishing non-metal furniture, panels, parquet tiles and plywood, frames and mouldings (including their fitting), wholesale and retail of non-metal furniture with delivery and fitting (unless the undertaking falls under the committee for large retail undertakings or for department stores), and wooden packaging; and making wooden objects intended for the building trade where making those objects is the undertaking's main activity, on the understanding that the working conditions valid for undertakings under the Joint Committee for the building trade apply to the workers employed in fitting those wooden objects (art. 1, 3°; the same rule is stated on its own in lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4).","evidenceIds":["e1","e2","e3","e4","e5","e6","e9","e14","e15"]},"exceptions":[{"text":"It is not competent for undertakings assimilated to undertakings that carry out exclusively logistics activities for third parties as defined in the scope of the Joint Committee for transport and logistics, unless those activities are an inseparable part of a production or trading activity (paragraph inserted by the royal decree of 7 May 2007, art. 2, in force 10 June 2007).","evidenceIds":["e10","e11"]},{"text":"Since 1 April 2021 it is not competent either for the white-collar staff of undertakings under the Joint Committee for independent retail or the Joint Committee for white-collar staff in international trade, transport and logistics (royal decree of 28 March 2021, art. 2).","evidenceIds":["e8","e13"]}],"timing":[{"text":"Entry into force of the decree 4 August 1973; the competence for employees in general was introduced by the royal decree of 28 March 2021, art. 1, in force 1 April 2021 (marked [1], footnote (1)).","evidenceIds":["e7","e1","e12"]}],"limitations":["Research package rq-b48ea48076a510a70a6594ec40e4b48f; reading of the royal decree of 18 May 1973 setting up the Joint Committee for upholstery and woodworking (Gazette 25 July 1973, numac 1973051807), Justel consolidated text updated to 1 April 2021.","Archived metadata: entry into force 4 August 1973; latest amendment shown in force 1 April 2021. Later changes not verified; current applicability is unverified. The committee number does not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","The reading that '[1 ...]1' marks the 2021 change follows the footnote markers in the archived page; confirm against the 2021 decree.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","LR5 improvement 2026-12-11: the logistics exclusion now has its own quotes and states its proviso (not where the logistics activities are an inseparable part of a production or trading activity), dated 10 June 2007; the white-collar exclusion is a separate exception dated 1 April 2021 by footnote (2); the 2021 dating of the general competence is now quoted from footnote (1); art. 1, 3° (wooden objects for the building trade, main-activity condition, construction working conditions for fitters) is named in the action. The royal decree of 28 March 2021 itself is not archived; the dates rest on the Justel footnotes. Formal review reset because it bound the previous digest."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e16"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-17591583-30b3-45b8-9824-bdbf0c74d172

- inputSha256: `8993d3457fb786482c726396c26776f66810b8d762b1968bcc0eac59fc39d8ff`
- dependencyDigests: `{}`
- passages: fps-employment-basic-safety-training-faq/p-223d637d5d15c786492c3bd4 (context), fps-employment-basic-safety-training-faq/p-e9d7c3fb6bc2bdf89ba641e1 (cited), fps-employment-basic-safety-training-faq/p-f4083470bc92a996ea21bec1 (context), pc124-agency-work-binding-2015-10-26/p-df21f1cf70ab7f9226add393 (context), pc124-agency-work-binding-2015-10-26/p-eddb7dfe007bab49258fe4d4 (cited), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), pc124-agency-work-binding-2015-10-26/p-e699a9bfa05b207e91682a74 (cited), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17591583-30b3-45b8-9824-bdbf0c74d172","kind":"obligation","title":"Agency-work CAO of 4 December 2014, art. 3 (PC 124, binding): the user ensures the agency worker can show an attest of a safety training of at least 16 hours, unless the worker has an end-of-apprenticeship attest, 5 years' construction experience in the last 15 years, or proof of an earlier construction safety training","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"beroep doet op een uitzendkracht, dient deze uitzendkracht de veiligheidsopleiding van 16 uur"},{"id":"e2","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"gevolgd te hebben, zoals dit is bepaald in de collectieve arbeidsovereenkomst van 4 december 2014"},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair"},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur."},{"id":"e5","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Het programma voor deze veiligheidsopleidingen wordt opgesteld en het attest wordt afgeleverd door navb-cnac Constructiv."},{"id":"e6","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Dit attest is niet vereist voor de uitzendkrachten die reeds in het bezit zijn van een attest afgeleverd door of door navb-cnac Constructiv conform verklaard, dat afgeleverd werd bij het einde van hun leertijd"},{"id":"e7","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"of die ten minste 5 jaar ervaring hebben in de bouwsector in de laatste 15 jaar"},{"id":"e8","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"of die het bewijs kunnen voorleggen dat zij reeds een veiligheidsopleiding"},{"id":"e9","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-e699a9bfa05b207e91682a74","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 4 december 2014"},{"id":"e10","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e11","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."}],"actor":{"text":"User undertaking in the construction sector (PC 124) that uses an agency worker.","evidenceIds":["e3","e4"]},"action":{"text":"The user sees to it that the agency worker can show an attest (veiligheidspas) of a safety training of at least 16 hours; the programme is set and the attest issued by Constructiv.","evidenceIds":["e4","e5","e1","e2"]},"conditions":[{"text":"The CAO applies to employers of the undertakings under joint committee 124 and the workers they employ.","evidenceIds":["e3"]}],"exceptions":[{"text":"The attest is not required for agency workers who already hold an attest issued or validated by Constructiv at the end of their apprenticeship.","evidenceIds":["e6"]},{"text":"The attest is not required for agency workers with at least 5 years' experience in the construction sector in the last 15 years.","evidenceIds":["e7"]},{"text":"The attest is not required for agency workers who can prove an earlier construction safety training (\"veiligheidsopleiding bouw\").","evidenceIds":["e8"]}],"timing":[{"text":"The CAO took effect on 1 October 2014 for an indefinite period and was made generally binding by the royal decree of 26 October 2015.","evidenceIds":["e10","e9"]}],"limitations":["Binding source: art. 3 of the CAO of 4 December 2014 (registered 125614/CO/124), annexed to the royal decree of 26 October 2015 (Gazette of 24 November 2015); the FAQ of 2 June 2026 (guidance) points to the same CAO. Whether later PC 124 agreements amended art. 3 was not checked, and the date from which the royal decree binds was not verified.","Art. 6 of the PC 124 basic safety training CAO of 12 May 2022 also treats workers meeting the conditions of art. 3 of this agency-work CAO as having met the basic safety training obligation (see lk-9c22cd0e-38b7-4367-9da8-55d17be233e9); the interaction was not analysed here.","LR5 improvement 2026-12-10: split from lk-d9a1ce9e-c46f-4c04-8790-ca62ef18ec41, which joined interns, job students and agency workers of two different kinds with different actors and sources. Research proposition, not validated; not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions. For Flie: the exemption is the company's own entry; Flie never blocks a worker on it."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d9a1ce9e-c46f-4c04-8790-ca62ef18ec41","evidenceIds":["e4","e6"],"note":"Atomic successor of the compound record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 1, Art. 3, Art. 17."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-3047e478-dc1b-4a4b-847f-7cc8b50f19b9

- inputSha256: `a6959872bbe4653739038016bdc7b96bcbb5f410ef6781b239dc0863cf5b40aa`
- dependencyDigests: `{}`
- passages: joint-committee-pc124-royal-decree-1975/p-c5ed7ba1b23ee2969a6c8b21 (context), joint-committee-pc124-royal-decree-1975/p-129ba479b0bc458ff2ed14b8 (cited), joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (cited), joint-committee-pc124-royal-decree-1975/p-5091a6aa3e0cc6d2116837ba (cited), joint-committee-pc124-royal-decree-1975/p-8db58eaaf91773b388b60d71 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3047e478-dc1b-4a4b-847f-7cc8b50f19b9","kind":"definition","title":"PC 124: works carried out by construction undertakings or assimilated to them","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"Onder de door deze ondernemingen uitgevoerde of daarmee gelijkgestelde werken vallen :"},{"id":"e2","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- metsel- en betonwerk, het metselen van ketels, nijverheidsovens en ander dergelijk werk, alsook het leggen van riolen en het bouwen van fabrieksschoorstenen;"},{"id":"e3","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- werk aan wegen, vliegveldbanen, fietspaden, voegwerk, straatwerk en wegbebakening;"},{"id":"e4","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- (slopings- en slechtingswerken met inbegrip van de afbraak en/of de verwijdering van asbest of van asbesthoudende materialen);"},{"id":"e5","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- dakbedekkingen;"},{"id":"e6","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- aanleggen van installaties voor verwarming, luchtverversing en klimaatregeling;"},{"id":"e7","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- aanleggen van sanitaire installaties, met inbegrip van waterzuiveringsinstallaties;"},{"id":"e8","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- schilderen, stofferen en behangen;"},{"id":"e9","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- aanleggen van allerlei ondergrondse leidingen, zoals watervoorziening, elektrische kabels;"},{"id":"e10","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"- bekistings- en/of ontkistingswerkzaamheden;"},{"id":"e11","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"- het plaatsen van afsluitingen;"},{"id":"e12","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"- aanleggen van zwembaden;"},{"id":"e13","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"<KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>"}],"actor":{"text":"Joint Committee for construction.","evidenceIds":["e1"]},"action":{"text":"Its scope covers the works listed in art. 1 as carried out by, or assimilated to, construction undertakings; among others masonry and concrete, sewers, road and cycle-path works, demolition including asbestos removal, roofing, heating, ventilation and air-conditioning installation, sanitary installation including water treatment, painting and wallpapering, underground pipes and cables, formwork, fencing and swimming pools.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"limitations":["Research package rq-73709c455b6a78baffa20f52bb4e9ea3; reading of the royal decree of 4 March 1975 setting up the Joint Committee for construction (Gazette 19 April 1975, numac 1975030401), Justel consolidated text updated to 21 August 2014.","Archived metadata: entry into force 29 April 1975; amendments shown up to the royal decree of 4 August 2014 (in force 1 July 2014). Whether art. 1 was amended after August 2014 was not verified; current applicability is unverified.","The committee number 124 does not appear in this text; it comes from other sources.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","The list in art. 1 is longer than summarised here (dredging, foundations, tiling, plastering, insulation, glazing, scaffolding, railway works, concrete plants and others); read the full article. Being on the list does not settle the committee when the undertaking's main activity belongs elsewhere.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-03-16","evidenceIds":["e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-37e05099-5ccf-4cee-a993-812a10e64afe

- inputSha256: `df964b6b6f9eb8f6fa0a7bf6025e4108eaa06bbfdee236aaa9129556fac282c8`
- dependencyDigests: `{}`
- passages: fps-asbestos-faq/p-b14af07954ba181225daf47c (context), fps-asbestos-faq/p-f7c58fa66ea5eba14fffd84c (cited), fps-asbestos-faq/p-8136b1120603cd08b80ac256 (context), wellbeing-at-work-code-2017/p-fa52c603c05858f286806d95 (context), wellbeing-at-work-code-2017/p-c91c062c823529c83049891d (cited), wellbeing-at-work-code-2017/p-9bc0a7bc684cb62744262ee8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37e05099-5ccf-4cee-a993-812a10e64afe","kind":"obligation","title":"Codex on well-being at work art. VI.3-37 (replaced by the royal decree of 19 December 2025, in force 22 December 2025): the employer gives all workers who are or may be exposed to asbestos a suitable theoretical and practical training before the first possible exposure, then yearly and whenever further needs are found, after prior advice of the occupational physician and the Committee, with a duration adapted to their tasks, given by a trainer with demonstrable current knowledge and practical experience, and a proof of participation; per the asbestos FAQ (guidance) exposed workers who do not remove asbestos may follow it inside the company","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"fps-asbestos-faq","passageId":"p-f7c58fa66ea5eba14fffd84c","quote":"Werknemers die blootgesteld kunnen worden aan asbest, maar die geen asbest verwijderen kunnen een opleiding intern in het bedrijf volgen. Die opleiding voldoet aan de voorwaarden van art. VI.3-37 van de codex (waaronder afstemming op de taken van de werknemers)."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c91c062c823529c83049891d","quote":"verschaft de werkgever een passende theoretische en praktische opleiding aan alle werknemers die aan asbest worden of kunnen worden blootgesteld."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c91c062c823529c83049891d","quote":"Deze opleiding wordt verstrekt voorafgaand aan de eerste mogelijke blootstelling en vervolgens jaarlijks, alsook wanneer aanvullende opleidingsbehoeften worden vastgesteld."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c91c062c823529c83049891d","quote":"De preventieadviseur-arbeidsarts en het Comit"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c91c062c823529c83049891d","quote":"De duur van deze opleiding wordt afgestemd op de taken van de betrokken werknemers."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c91c062c823529c83049891d","quote":"Deze opleiding wordt gegeven door een lesgever met aantoonbare actuele kennis van en praktijkervaring met de beroepsblootstelling aan asbest"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c91c062c823529c83049891d","quote":"krijgt een bewijs van deelname waarop de datum, duur, taal en inhoud van de opleiding worden vermeld"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c91c062c823529c83049891d","quote":"Onverminderd de toepassing van de specifieke bepalingen van de artikelen VI.3-67 tot VI.3-72"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c91c062c823529c83049891d","quote":"<KB 2025-12-19/29, art. 19, 033; Inwerkingtreding : 22-12-2025>"}],"actor":{"text":"Employer of workers who are or may be exposed to asbestos.","evidenceIds":["e2"]},"action":{"text":"Gives all such workers a suitable theoretical and practical training, with a duration adapted to their tasks, given by a trainer with demonstrable current knowledge and practical experience of occupational asbestos exposure, and gives each trained worker a proof of participation stating date, duration, language and content of the training.","evidenceIds":["e2","e5","e6","e7"]},"conditions":[{"text":"The occupational physician (prevention adviser) and the Committee give prior advice on the training programme and its implementation.","evidenceIds":["e4"]},{"text":"Per the FAQ (guidance), workers who may be exposed but do not remove asbestos (the question concerned safety coordinators) may follow this training internally in the company, provided it meets art. VI.3-37, including adaptation to their tasks.","evidenceIds":["e1"]}],"exceptions":[{"text":"Without prejudice to the specific training rules of arts. VI.3-67 to VI.3-72 for workers who demolish or remove asbestos (lk-cc437424-1686-4550-a92c-70dab1f9bca0).","evidenceIds":["e8"]}],"timing":[{"text":"Before the first possible exposure, then yearly, and also when further training needs are found.","evidenceIds":["e3"]}],"limitations":["Source of the FAQ statement: Source: FOD WASO web page 'Vragen en antwoorden over asbest' (archived snapshot; the page says it was last updated on 30/06/2026). This is guidance by the federal public service, not law and not a legal duty in itself: it explains title 3 (asbestos) and title 4 (asbestos removers) of book VI of the Codex on well-being at work, as amended by the royal decree of 19 December 2025, and the Welfare Act. Current force on 8 December 2026 not certified.","Codex text: Justel consolidated Dutch text (wellbeing-at-work-code-2017), art. VI.3-37 as replaced by art. 19 of the royal decree of 19 December 2025; the extraction breaks some accented letters and the section sign, so quotes are cut. The training content list of § 2 is not repeated here. Whether a safety coordinator is a worker of the employer concerned depends on the facts and was not assessed.","For Flie: an 'asbestos awareness' training with a yearly date per exposed worker could be recorded like other qualifications; reminders go to the office and never block check-in.","LR5 improvement 2026-12-11: created as a successor of lk-d42d995e-eed3-4c09-b92e-700d2dc5a2c8 after the initial reviews run-lr5-opus-w2-053a-a and run-lr5-opus-w2-053a-b (ATOMICITY); claims re-read against the original passages cited here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d42d995e-eed3-4c09-b92e-700d2dc5a2c8","evidenceIds":["e1"],"note":"Independently amendable claim taken out of the historical composite record, with its original evidence."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.3-37. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-506b6c2c-6180-44c1-8489-fe60bf28ba48

- inputSha256: `6e7559dcf8263016641a6a6772d6daf0c6966ab5e102419d7bd129454aa3e9ac`
- dependencyDigests: `{"lk-4aae1a0a-cf78-49f8-ada4-a8828b0e8906": "00434fabc7ba69da201b30aff80553669422d7805cc325aa78dfe8a6f44e42ad", "lk-735d44a9-0610-4ffe-ae6e-695ce1aef55a": "7fe5df1773dbfe8dbca7a74daa812fcd4fcbe177ac1a289b383c42bc8ab9dd5e"}`
- passages: fps-employment-posting-sheet-pc124-en/p-978a8636a5bbd65fa3ba785a (context), fps-employment-posting-sheet-pc124-en/p-c4d553fb5bbca9df40fa5cb1 (cited), fps-employment-posting-sheet-pc124-en/p-251ed14753465ac73626eff0 (context), fps-employment-posting-sheet-pc124-fr/p-a51072880fcf1d19696f7960 (context), fps-employment-posting-sheet-pc124-fr/p-ac99cfdccdfe9ea8d0499e3b (cited), fps-employment-posting-sheet-pc124-fr/p-b34c658e79da1f0b87cb66b1 (context), posting-act-2002/p-d82efe54064af5d9954df742 (context), posting-act-2002/p-0dce7d590b38522112e11886 (cited), posting-act-2002/p-d9cee5c8d2c750c3d3a3215f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-506b6c2c-6180-44c1-8489-fe60bf28ba48","kind":"exception","title":"Posted workers in PC 124, for work in the first 12 months of the actual posting (18 after a timely motivated notification): travel, board and lodging allowances due only for travel to or from the usual Belgian workplace or between workplaces (from 30 July 2020), not for travel from the home country","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-c4d553fb5bbca9df40fa5cb1","quote":"As from 30 July 2020, the allowances will have to be paid to posted workers only under the conditions"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-c4d553fb5bbca9df40fa5cb1","quote":"move to or from their usual workplace in Belgium, or when they are temporarily sent by their employer"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-c4d553fb5bbca9df40fa5cb1","quote":"On the other hand, they may not apply to travel between the country of origin and the workplace in"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ac99cfdccdfe9ea8d0499e3b","quote":"A partir du 30 juillet 2020, les indemnités devront être payées aux travailleurs détachés uniquement"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ac99cfdccdfe9ea8d0499e3b","quote":"Elles ne pourront par contre pas s’appliquer aux déplacements effectués entre le pays d’origine et le"},{"id":"e6","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"In afwijking van het eerste lid worden de conventionele bepalingen die algemeen verbindend verklaard zijn door de Koning"},{"id":"e7","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"slechts beschouwd als arbeids-, loon- en tewerkstellingsvoorwaarden in zoverre zij betrekking hebben op de reis-, maaltijd- en verblijfkosten die gedetacheerde werknemers maken wanneer zij moeten reizen van en naar hun gewone werkplaats in Belgi"},{"id":"e8","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"twaalf maanden overschrijdt, moet de werkgever, voor wat de arbeidsprestaties betreft die na deze twaalf maanden worden gepresteerd, vanaf 30 juli 2020 de arbeids-, loon- en tewerkstellingsvoorwaarden naleven die zijn neergelegd in:"},{"id":"e9","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"de conventionele bepalingen die algemeen verbindend verklaard zijn door de Koning overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit"},{"id":"e10","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"de bepalingen die voorzien in bijdragen aan aanvullende pensioenregelingen."},{"id":"e11","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"Het eerste lid is niet van toepassing op een bijkomende periode van zes maanden die begint te lopen op de eerste dag van de dertiende maand van de detachering"},{"id":"e12","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"een gemotiveerde kennisgeving verstrekt aan de door de koning aangewezen ambtenaren."},{"id":"e13","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"indien de werkgever een gedetacheerde werknemer vervangt door een andere gedetacheerde werknemer, die op dezelfde plaats dezelfde taak uitvoert"},{"id":"e14","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"(1)<W 2020-06-12/05, art. 6, 005; Inwerkingtreding : 30-07-2020>"},{"id":"e15","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"<W 2020-06-12/05, art. 6, 005; Inwerkingtreding : 30-07-2020>"}],"actor":{"text":"A foreign employer posting workers to Belgium in PC 124.","evidenceIds":["e1","e4"]},"action":{"text":"For work performed in Belgium during the first twelve months of the actual posting (or the first eighteen months after a timely motivated notification), owes the sector's generally binding travel, board and lodging allowances to posted workers only under article 5 § 1, second subparagraph, of the Act of 5 March 2002: when they must travel to or from their usual workplace in Belgium, or are temporarily sent from it to another workplace.","evidenceIds":["e1","e2","e4","e6","e7","e8"]},"conditions":[{"text":"The limitation is a derogation from art. 5 § 1, first subparagraph, of the Act of 5 March 2002 ('In afwijking van het eerste lid') and covers only generally binding collective-agreement provisions on travel, meal and lodging costs. It governs work performed before the actual posting in Belgium exceeds twelve months, or eighteen months where the employer or its agent gave the designated officials a motivated notification before the end of the twelfth month (art. 5 § 2, fourth and fifth subparagraphs). When a posted worker is replaced by another doing the same task at the same place, the periods of the successive workers are added together (art. 5 § 2, second subparagraph).","evidenceIds":["e6","e7","e8","e11","e12","e13"]}],"exceptions":[{"text":"The allowances do not apply to travel between the country of origin and the workplace in Belgium.","evidenceIds":["e3","e5"]},{"text":"Long-term posting (art. 5 § 2 of the Act of 5 March 2002, from 30 July 2020): for work performed after the actual posting exceeds twelve months (eighteen after a timely motivated notification), the employer must comply with the generally binding collective-agreement provisions, except those on the conclusion and termination of the employment contract (including the non-compete clause) and those on supplementary pension contributions; § 2 does not repeat the travel-cost limitation of § 1, second subparagraph. How the PC 124 agreements' own travel, board and lodging conditions then apply to a posted worker (including travel from the home country) is not settled by the sheet or the Act and stays unknown. Negative scenario: for work in the fourteenth month of a posting for which no motivated notification was given, this record's limitation is not the applicable rule.","evidenceIds":["e8","e9","e10","e11","e12","e14"]}],"timing":[{"text":"From 30 July 2020 (art. 5 of the Act of 5 March 2002 as replaced by the Act of 12 June 2020, in force 30 July 2020).","evidenceIds":["e1","e4","e14"]},{"text":"Applies to work in the first twelve months of the actual posting, or eighteen months after a motivated notification given before the end of the twelfth month.","evidenceIds":["e8","e11","e12"]}],"limitations":["Research packages rq-45a441b61022837d9bd4a1968a2d0d57, rq-835b074f5a2367847f413d16aacefef8 (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Reflects Directive (EU) 2018/957 as transposed into the Act of 5 March 2002; verify article 5 of the Act.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","LR5 improvement 2026-12-12: after review run-lr5-opus-fullctx-w9p92-a (EXCEPTIONS), the record now cites the archived Act of 5 March 2002, art. 5 (posting-act-2002, p-0dce7d590b38522112e11886), not the FPS sheet alone. The travel-cost limitation of § 1, second subparagraph, is a derogation from § 1 only; § 2 (long-term posting, after twelve months or eighteen with a motivated notification) does not repeat it. Title, action, conditions, timing and exceptions are limited to the first twelve (or eighteen) months, with a long-term posting exception whose effect on the PC 124 allowances stays unknown, and DEPENDS_ON links to lk-4aae1a0a (art. 5 § 1) and lk-735d44a9 (art. 5 § 2). The underlying PC 124 board/lodging and travel agreements were not re-read for this change."],"relationships":[{"type":"DEPENDS_ON","target":"lk-4aae1a0a-cf78-49f8-ada4-a8828b0e8906","evidenceIds":["e1","e6","e7"],"note":"The sheet applies to PC 124 the limitation of art. 5 § 1, second subparagraph, of the Act of 5 March 2002, recorded in lk-4aae1a0a."},{"type":"DEPENDS_ON","target":"lk-735d44a9-0610-4ffe-ae6e-695ce1aef55a","evidenceIds":["e8","e11"],"note":"The limitation holds only until the long-term posting rule of art. 5 § 2 (twelve or eighteen months), recorded in lk-735d44a9, takes over."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-07-30","evidenceIds":["e15"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 5. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4

- inputSha256: `84834e4a762e80a834278203b62663b68aa69962785fa485280cc6b0592f8976`
- dependencyDigests: `{}`
- passages: joint-committee-royal-decree-1973-05-18/p-a74c224de0380077f9dbcac7 (context), joint-committee-royal-decree-1973-05-18/p-44b867ececa1090eb17ca268 (cited), joint-committee-royal-decree-1973-05-18/p-6053895cd1aba1a1757b0c7a (context), joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (context), joint-committee-pc124-royal-decree-1975/p-5091a6aa3e0cc6d2116837ba (cited), joint-committee-pc124-royal-decree-1975/p-8db58eaaf91773b388b60d71 (context), joint-committee-pc124-royal-decree-1975/p-87150b8ed5571b7e039a88b9 (context), joint-committee-pc124-royal-decree-1975/p-0a9019546cbeccacc75dc80f (cited), joint-committee-pc124-royal-decree-1975/p-2fe60992d7820e45523daae8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4","kind":"exception","title":"Wooden building products: woodworking committee for makers, but construction working conditions for the workers who fit them","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"het vervaardigen van houten voorwerpen bestemd voor het bouwbedrijf voor zover de hoofdactiviteit van de onderneming bestaat uit het vervaardigen van die voorwerpen"},{"id":"e2","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"van toepassing zijn op de werklieden tewerkgesteld aan het plaatsen van voormelde houten voorwerpen;"},{"id":"e3","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"b) de ondernemingen die zich bezighouden met de fabricage en tevens het plaatsen van alle houten voorwerpen en produkten, die door bestemming onroerend worden, of enkel en alleen met het plaatsen ervan."},{"id":"e4","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"<KB 1987-03-11/30, art. 1, 003; Inwerkingtreding : 29-03-1987>"},{"id":"e5","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-0a9019546cbeccacc75dc80f","quote":"Inwerkingtreding : 29 april 1975"}],"actor":{"text":"Undertakings whose main activity is making wooden objects for the construction industry.","evidenceIds":["e1"]},"action":{"text":"Fall under the woodworking committee (art. 1, 3°), but the working conditions valid for undertakings under the construction committee apply to their workers employed in fitting those wooden objects.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The royal decree of 4 March 1975 places under the construction committee undertakings that both make and fit, or only fit, wooden objects that become immovable by destination.","evidenceIds":["e3"]}],"limitations":["Research package rq-b48ea48076a510a70a6594ec40e4b48f; reading of the royal decree of 18 May 1973 setting up the Joint Committee for upholstery and woodworking (Gazette 25 July 1973, numac 1973051807), Justel consolidated text updated to 1 April 2021.","Archived metadata: entry into force 4 August 1973; latest amendment shown in force 1 April 2021. Later changes not verified; current applicability is unverified. The committee number does not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","How 'main activity' is measured and how the two texts are reconciled for a joinery firm that also fits is not stated; ask the social secretariat or the FPS Employment scope service.","Also cites joint-committee-pc124-royal-decree-1975 (research package rq-73709c455b6a78baffa20f52bb4e9ea3).","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1987-03-29","evidenceIds":["e4","e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-67e95639-28d3-4660-bd83-c3159f4635fd

- inputSha256: `aec8e85138a2f8bdab0b48fdd561cb2f736930f2582f8d99732c17030c959f8b`
- dependencyDigests: `{}`
- passages: joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (context), joint-committee-pc124-royal-decree-1975/p-5091a6aa3e0cc6d2116837ba (cited), joint-committee-pc124-royal-decree-1975/p-8db58eaaf91773b388b60d71 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-67e95639-28d3-4660-bd83-c3159f4635fd","kind":"definition","title":"PC 124 also covers wooden fixtures fitted in buildings and occasional builders who hire construction workers to build for sale","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"b) de ondernemingen die zich bezighouden met de fabricage en tevens het plaatsen van alle houten voorwerpen en produkten, die door bestemming onroerend worden, of enkel en alleen met het plaatsen ervan."},{"id":"e2","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"die normaal geen activiteiten in de bouwsector uitoefenen maar occasioneel toch bouwwerken in eigen beheer uitvoeren met daartoe speciaal in dienst genomen werklieden uit de bouwsector en met de bedoeling het gebouwde geheel of gedeeltelijk te verkopen."},{"id":"e3","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"De bevoegdheid van het paritair comit"},{"id":"e4","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"is beperkt tot de duur van die bouwwerken en tot voormelde werklieden."},{"id":"e5","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"<KB 1987-10-01/31, art. 1, 002; Inwerkingtreding : 26-10-1987>"}],"actor":{"text":"Joint Committee for construction.","evidenceIds":["e1"]},"action":{"text":"Is also competent for undertakings that both make and fit, or only fit, wooden objects and products that become immovable by destination; and for undertakings or private persons not normally active in construction that occasionally build under their own management with specially hired construction workers, intending to sell all or part of the building.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For occasional builders the competence is limited to the duration of those works and to those workers.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-73709c455b6a78baffa20f52bb4e9ea3; reading of the royal decree of 4 March 1975 setting up the Joint Committee for construction (Gazette 19 April 1975, numac 1975030401), Justel consolidated text updated to 21 August 2014.","Archived metadata: entry into force 29 April 1975; amendments shown up to the royal decree of 4 August 2014 (in force 1 July 2014). Whether art. 1 was amended after August 2014 was not verified; current applicability is unverified.","The committee number 124 does not appear in this text; it comes from other sources.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","Point b) interacts with art. 1, 3° of the royal decree of 18 May 1973 (woodworking committee): see the separate proposition on that border.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1987-10-26","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6fc5fae8-b5e7-45e8-af87-c1b9d86b8a94

- inputSha256: `f88cbc6084bb9dc990bf4a63a2d7c5c7b0ce9e272c443142ef7e5ab53d51d7f0`
- dependencyDigests: `{}`
- passages: holiday-illness-act-2023-07-17/p-07285b1e31ec79ee3ef1dbf7 (context), holiday-illness-act-2023-07-17/p-cecfbf768664ea7e02bb2cce (cited), holiday-illness-act-2023-07-17/p-d039277dbb8ac7ede8c0d711 (context), holiday-illness-act-2023-07-17/p-13b3ee9b922644fe100e0683 (context), holiday-illness-act-2023-07-17/p-422a4e9c2d6aad2ddaeefb01 (cited), holiday-illness-act-2023-07-17/p-f1513e3c877b59dd9a8f63b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6fc5fae8-b5e7-45e8-af87-c1b9d86b8a94","kind":"financial","title":"Illness during annual holiday: employer owes normal pay for the coinciding days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"Voor de dagen van arbeidsongeschiktheid die samenvallen met een periode van jaarlijkse vakantie als bedoeld in het eerste lid, heeft de werknemer ten laste van zijn werkgever recht op zijn normale loon overeenkomstig de artikelen 52, 70, 71 en 112."},{"id":"e2","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-422a4e9c2d6aad2ddaeefb01","quote":"Inwerkingtreding : 1 januari 2024"}],"actor":{"text":"Employer of an employee who becomes unfit for work during annual holiday (art. 31/2, second paragraph, Employment Contracts Act).","evidenceIds":["e1"]},"action":{"text":"Pays the employee's normal wage for the days of incapacity that coincide with the holiday, in accordance with arts. 52, 70, 71 and 112 of the Employment Contracts Act (guaranteed wage rules).","evidenceIds":["e1"]},"conditions":[{"text":"Only for incapacity days coinciding with a holiday period referred to in the first paragraph, i.e. a period of annual holiday during which incapacity through illness or accident arises.","evidenceIds":["e1"]}],"limitations":["Research package rq-3e7d75bf6aab48c7aa0d88ce0411c6fe; reading of the Act of 17 July 2023 (Gazette 31 July 2023, numac 2023203842) as published on Justel, an amending act, not a consolidated text of the Employment Contracts Act of 3 July 1978.","The archived page states entry into force on 1 January 2024 (art. 6). Later amendments of art. 31/2 and its current consolidated wording were not checked; current applicability is unverified.","Arts. 52, 70, 71 and 112 of the Employment Contracts Act (guaranteed wage periods by worker category) are not in this source; the amount, duration and any sickness-fund takeover were not verified. Flie computes no pay.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","Second-reader check 2026-12-08: removed \"and reported as required there\" from the condition: the second paragraph of art. 31/2 refers to the holiday period of the first paragraph and does not itself make the pay conditional on the formalities. Whether a late or missing certificate affects pay (general rule of art. 31) was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e2"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-78649ed2-bfa6-45ec-8e24-992c787ced06

- inputSha256: `b89dc683a9f7444ca57ad63801a5b30f5128ee817479a335451b060231f7e2df`
- dependencyDigests: `{}`
- passages: joint-committee-pc124-royal-decree-1975/p-129ba479b0bc458ff2ed14b8 (cited), joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (cited), joint-committee-pc124-royal-decree-1975/p-5091a6aa3e0cc6d2116837ba (cited), joint-committee-pc124-royal-decree-1975/p-8db58eaaf91773b388b60d71 (context), joint-committee-pc124-royal-decree-1975/p-c5ed7ba1b23ee2969a6c8b21 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78649ed2-bfa6-45ec-8e24-992c787ced06","kind":"exception","title":"PC 124 borders: chemical-product know-how, quarry stone-cutting, gardening, metal trusses, logistics and seagoing dredging staff","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken"},{"id":"e2","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- timmerwerk, met uitzondering van het monteren van metalen gebinten;"},{"id":"e3","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"tenzij zulks de bijkomstige activiteit is van een onderneming die onder het Paritair Comit"},{"id":"e4","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"- steenhouwersarbeid, met uitzondering van die arbeid welke onder het Paritair Comit"},{"id":"e5","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comit"},{"id":"e6","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"niet bevoegd voor het varend personeel van de ondernemingen die baggerwerken op zee uitvoeren."},{"id":"e7","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- tegel- en mozaiekwerk en elke andere muur- en grondbekleding, met uitzondering van hout;"},{"id":"e8","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"<KB 2014-08-04/09, art. 1, 007; Inwerkingtreding : 01-07-2014>"}],"actor":{"text":"Joint Committee for construction.","evidenceIds":["e1"]},"action":{"text":"Its listed works carry stated exclusions that point to other committees.","evidenceIds":["e1","e4"]},"exceptions":[{"text":"Insulation, façade injection, joints, concrete repair, chemical-product processing and waterproofing exclude making the chemical products and their further application where it needs special knowledge of chemical processes or techniques.","evidenceIds":["e1"]},{"text":"Carpentry excludes assembling metal trusses; wall and floor covering excludes wood.","evidenceIds":["e2","e7"]},{"text":"Preparing playgrounds, sports grounds, parks and gardens is excluded when it is the side activity of an undertaking under the committee for horticulture.","evidenceIds":["e3"]},{"text":"Stone-cutting is excluded where it falls under the committee for quarrying.","evidenceIds":["e4"]},{"text":"Undertakings assimilated to those doing only logistics for third parties are excluded, unless the activities are an inseparable part of a trading activity.","evidenceIds":["e5"]},{"text":"Since 1 July 2014 the committee is not competent for seagoing staff of undertakings doing dredging at sea.","evidenceIds":["e6"]}],"limitations":["Research package rq-73709c455b6a78baffa20f52bb4e9ea3; reading of the royal decree of 4 March 1975 setting up the Joint Committee for construction (Gazette 19 April 1975, numac 1975030401), Justel consolidated text updated to 21 August 2014.","Archived metadata: entry into force 29 April 1975; amendments shown up to the royal decree of 4 August 2014 (in force 1 July 2014). Whether art. 1 was amended after August 2014 was not verified; current applicability is unverified.","The committee number 124 does not appear in this text; it comes from other sources.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","The matching scope of the receiving committees (quarrying, merchant navy, chemicals) is in the royal decrees of 9 February 1971 and 5 July 1978, covered by separate propositions.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7e293d99-5592-4fee-b8ea-f24ea75483a6

- inputSha256: `f68106fb5fa2b3e2bb64c5ba42b0f618e8619eab3201aa057a554b43497ed62c`
- dependencyDigests: `{}`
- passages: holiday-illness-act-2023-07-17/p-07285b1e31ec79ee3ef1dbf7 (context), holiday-illness-act-2023-07-17/p-cecfbf768664ea7e02bb2cce (cited), holiday-illness-act-2023-07-17/p-d039277dbb8ac7ede8c0d711 (cited), holiday-illness-act-2023-07-17/p-98fad5db12597ff6fceb89fd (context), holiday-illness-act-2023-07-17/p-a11a4cc80c07e2a1b8a973d7 (context), holiday-illness-act-2023-07-17/p-4fe06a836c213e4ab490f716 (cited), holiday-illness-act-2023-07-17/p-59fde3d83431dcf34e4eb767 (context), holiday-illness-act-2023-07-17/p-13b3ee9b922644fe100e0683 (context), holiday-illness-act-2023-07-17/p-422a4e9c2d6aad2ddaeefb01 (cited), holiday-illness-act-2023-07-17/p-f1513e3c877b59dd9a8f63b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7e293d99-5592-4fee-b8ea-f24ea75483a6","kind":"obligation","title":"Illness during annual holiday: worker reports a stay address and always hands in a medical certificate","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"Wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie, brengt de werknemer zijn werkgever onmiddellijk op de hoogte van zijn verblijfsadres indien hij zich niet op zijn thuisadres bevindt"},{"id":"e2","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"steeds een geneeskundig getuigschrift voor aan de werkgever"},{"id":"e3","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"Het geneeskundig getuigschrift maakt melding van de arbeidsongeschiktheid, alsmede van de waarschijnlijke duur ervan, en of de werknemer zich met het oog op de controle al dan niet naar een andere plaats mag begeven."},{"id":"e4","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"In geval van overmacht maakt de werknemer het geneeskundig getuigschrift over binnen een redelijke termijn."},{"id":"e5","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-d039277dbb8ac7ede8c0d711","quote":"de door de werknemer na te leven formaliteiten wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie"},{"id":"e6","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-4fe06a836c213e4ab490f716","quote":"Art. 6. Deze wet treedt in werking op 1 januari 2024."},{"id":"e7","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-422a4e9c2d6aad2ddaeefb01","quote":"Inwerkingtreding : 1 januari 2024"}],"actor":{"text":"Employee under an employment contract (Employment Contracts Act, new art. 31/2) who becomes unfit for work through illness or accident during a period of annual holiday.","evidenceIds":["e1"]},"action":{"text":"Informs the employer immediately of the address where they stay if not at home, and always hands the employer a medical certificate, by derogation from the usual certificate rules of art. 31, § 2, second paragraph, and § 2/1.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The certificate states the incapacity, its probable duration and whether the worker may go elsewhere with a view to medical control.","evidenceIds":["e3"]}],"exceptions":[{"text":"Force majeure: the certificate is sent within a reasonable time instead.","evidenceIds":["e4"]}],"timing":[{"text":"Address notice 'onmiddellijk' (immediately). Art. 6 of the amending act sets entry into force on 1 January 2024.","evidenceIds":["e1","e6"]},{"text":"Art. 3 of the same act adds to the work-rules content (Act of 8 April 1965, art. 6, § 1, 10°, c)) the formalities the worker must follow in this case; the work rules therefore must mention them (whether and when a company had to update its rules is not verified).","evidenceIds":["e5"]}],"limitations":["Research package rq-3e7d75bf6aab48c7aa0d88ce0411c6fe; reading of the Act of 17 July 2023 (Gazette 31 July 2023, numac 2023203842) as published on Justel, an amending act, not a consolidated text of the Employment Contracts Act of 3 July 1978.","The archived page states entry into force on 1 January 2024 (art. 6). Later amendments of art. 31/2 and its current consolidated wording were not checked; current applicability is unverified.","The general certificate rules of art. 31, § 2 and § 2/1 of the Employment Contracts Act (for example the exemption from a certificate for short absences) are not in this source and were not read.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e7"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 2, Art. 3, Art. 6."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-86541588-24e4-4a89-8af1-bf61d911611e

- inputSha256: `15e64a59fcfd64a098c26ef753e816790fb8d4dce0362bb45d6885d59b25ce4a`
- dependencyDigests: `{}`
- passages: holiday-illness-act-2023-07-17/p-07285b1e31ec79ee3ef1dbf7 (context), holiday-illness-act-2023-07-17/p-cecfbf768664ea7e02bb2cce (cited), holiday-illness-act-2023-07-17/p-d039277dbb8ac7ede8c0d711 (context), holiday-illness-act-2023-07-17/p-13b3ee9b922644fe100e0683 (context), holiday-illness-act-2023-07-17/p-422a4e9c2d6aad2ddaeefb01 (cited), holiday-illness-act-2023-07-17/p-f1513e3c877b59dd9a8f63b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-86541588-24e4-4a89-8af1-bf61d911611e","kind":"deadline","title":"Illness during annual holiday: request to keep holiday days is due at the latest with the medical certificate","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"Uiterlijk op het moment dat hij het geneeskundig getuigschrift bedoeld in het eerste lid voorlegt"},{"id":"e2","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"deelt de werknemer die gebruik wenst te maken van zijn recht op behoud van zijn vakantiedagen vanaf het einde van de periode van arbeidsongeschiktheid, deze vraag aan de werkgever mee"},{"id":"e3","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"onverminderd zijn recht op behoud van zijn vakantiedagen die samenvallen met deze arbeidsongeschiktheid"},{"id":"e4","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-cecfbf768664ea7e02bb2cce","quote":"Het gebruik van dit specifiek model van geneeskundig getuigschrift is facultatief."},{"id":"e5","sourceId":"holiday-illness-act-2023-07-17","passageId":"p-422a4e9c2d6aad2ddaeefb01","quote":"Inwerkingtreding : 1 januari 2024"}],"actor":{"text":"Employee who fell ill during annual holiday and wants to keep holiday days from the end of the incapacity.","evidenceIds":["e2"]},"action":{"text":"Communicates this request to the employer.","evidenceIds":["e2"]},"conditions":[{"text":"The King may set a specific certificate model after advice of the National Labour Council; its use is optional.","evidenceIds":["e4"]}],"exceptions":[{"text":"The right to keep the holiday days that coincide with the incapacity, as set by the royal decree of 30 March 1967, applies regardless ('onverminderd').","evidenceIds":["e3"]}],"timing":[{"text":"At the latest when handing in the medical certificate (as provided by art. 31, § 2, third paragraph).","evidenceIds":["e1"]}],"limitations":["Research package rq-3e7d75bf6aab48c7aa0d88ce0411c6fe; reading of the Act of 17 July 2023 (Gazette 31 July 2023, numac 2023203842) as published on Justel, an amending act, not a consolidated text of the Employment Contracts Act of 3 July 1978.","The archived page states entry into force on 1 January 2024 (art. 6). Later amendments of art. 31/2 and its current consolidated wording were not checked; current applicability is unverified.","The text does not say what happens to a request made after the certificate; that consequence is not inferred. The 1967 holiday decree rules on keeping coinciding days (art. 68 as replaced in 2023) are covered by separate propositions on holiday-royal-decree-2023-02-08.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e5"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-b18f1288-1abf-4994-9411-b8616a268719

- inputSha256: `8045cd0a2f31f3e6f2bdad9ec4bc1731cacc3ed8c4238199985e98c6f6f7cd28`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-0f3516436078da9655d7fa8a (cited), fps-employment-posting-sheet-pc124-en/p-8f994aea36f0b3fb7f786498 (cited), fps-employment-posting-sheet-pc124-en/p-da3dbf7067a2ca7d7b5ae579 (cited), fps-employment-posting-sheet-pc124-en/p-9f688e26c6ad8890ce8c5ea4 (context), fps-employment-posting-sheet-pc124-en/p-b44440f33bf8ec0b7fe32e8f (cited), fps-employment-posting-sheet-pc124-en/p-719be04aa876464aca2df40d (cited), fps-employment-posting-sheet-pc124-en/p-aa030808effcd61b2fe65905 (context), fps-employment-posting-sheet-pc124-en/p-dac06528176c6ee3041c7ed8 (context), pc124-cao-2005-12-22-working-time/p-8afbcd50ed5009305b0cc396 (context), pc124-cao-2005-12-22-working-time/p-cf2f751f43d0143cd8c7a445 (cited), pc124-cao-2005-12-22-working-time/p-754ec217d2a1f4ba5a2c3ba9 (context), pc124-cao-2005-12-22-working-time/p-b0d2593af847ed46c9083ad6 (context), pc124-cao-2005-12-22-working-time/p-d5ababe5f83bce3283636483 (cited), pc124-cao-2005-12-22-working-time/p-8c773676840b4835506e28fe (context), pc124-cao-2005-12-22-working-time/p-d4115ea9d46aa56f7158a392 (context), pc124-cao-2005-12-22-working-time/p-a69b4039acd31f4d4a276269 (cited), pc124-cao-2005-12-22-working-time/p-a3dc2c4bcb7313d4faed831d (cited), pc124-cao-2005-12-22-working-time/p-b329a3d546e3e5d554a6434c (context), pc124-cao-2005-12-22-working-time/p-c9193ac3896d8796b5a6f5c2 (cited), pc124-cao-2005-12-22-working-time/p-13557efdf521117ee6a05f38 (context), pc124-cao-2005-12-22-working-time/p-8f4ee4c3eddcd42a66f77c33 (context), pc124-cao-2005-12-22-working-time/p-63d3123d63bc90c984f5ded3 (cited), pc124-cao-2005-12-22-working-time/p-48b823c28ee12ee5dd86147b (cited), pc124-cao-2005-12-22-working-time/p-491c64f5ab751b917871e70c (context), pc124-cao-2005-12-22-working-time/p-a20fc9ad7ae77bdaffa6e630 (cited), pc124-cao-2005-12-22-working-time/p-80a71aaa840cbd68dfb3dad1 (context), pc124-cao-2005-12-22-working-time/p-b86231c5b42aec4efa9d70cb (context), pc124-cao-2005-12-22-working-time/p-914ef690f303c9b0135d8c17 (cited), pc124-cao-2005-12-22-working-time/p-27762598926a4a6086a1fe8e (context), pc124-cao-2005-12-22-working-time/p-e5361f062f926b56d3ab0dac (cited), pc124-cao-2005-12-22-working-time/p-ac96c6fd42bc4b2bc5562810 (cited), pc124-cao-2005-12-22-working-time/p-ff4fab2d9dc9040a3b4f4f8e (cited), pc124-cao-2005-12-22-working-time/p-7926c6e52eb96b8d735a488d (cited), pc124-cao-2005-12-22-working-time/p-b699af3c3138ed6b484961c7 (cited), pc124-cao-2005-12-22-working-time/p-e6c928bee848122efab82903 (cited), pc124-cao-2005-12-22-working-time/p-f9067ba0ac580f4270931905 (context), fps-employment-posting-sheet-pc124-en/p-3f38561865cc3f8c9e2292f7 (context), pc124-cao-2005-12-22-working-time/p-c32737637b3f1b2b4519b300 (cited), pc124-cao-2005-12-22-working-time/p-5c90e93e41e1fa77bf18743b (cited), pc124-cao-2005-12-22-working-time/p-e5d66ea11cd43200b45c0dd7 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b18f1288-1abf-4994-9411-b8616a268719","kind":"exception","title":"PC 124 sectoral flexible week (CLA 78810 arts. 14-20 and 36-50): after accession and approval, the employer may raise the 40-hour week by up to 5 hours to meet production needs, at most 1 extra hour a day Monday to Friday; the 40-hour average over 12 months is kept by full paid rest days (one per 8 extra hours, granted as art. 17 prescribes); extra hours are paid at the normal rate when the rest days are granted","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-8f994aea36f0b3fb7f786498","quote":"Art. 16. By applying the sectorial regulation of the flexible working week, the employer may adjust the"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-8f994aea36f0b3fb7f786498","quote":"increase up to 5 hours."},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-8f994aea36f0b3fb7f786498","quote":"to Friday, extending the working hours up to 1 hour per day as compared to the daily working hours"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-da3dbf7067a2ca7d7b5ae579","quote":"Art. 17. § 1. Compliance with the weekly duration referred to in Article 8 shall be done by granting full"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-719be04aa876464aca2df40d","quote":"Art. 49. The additional hours of the week credit referred to in Art.16 or Art.30 shall be paid at the"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-719be04aa876464aca2df40d","quote":"The wage for these additional hours will be paid at the moment the full rest days are granted."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0f3516436078da9655d7fa8a","quote":"Art. 14. The sectorial regulation of flexible working week is an alternative to the scheme organized by"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf2f751f43d0143cd8c7a445","quote":"visées à l'article 1 e r , après que l'employeur ait"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf2f751f43d0143cd8c7a445","quote":"adhéré au régime sectoriel conformément aux"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d5ababe5f83bce3283636483","quote":"§ 4. L'employeur joint à son formulaire d'adhésion"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"est considéré comme ayant été approuvé."},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"En cas de refus motivé d'approbation dans le délai"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9193ac3896d8796b5a6f5c2","quote":"dans un délai de six semaines à"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-63d3123d63bc90c984f5ded3","quote":"semaine de travail flexible entraîne renonciation,"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-63d3123d63bc90c984f5ded3","quote":"régime général visé à l'article 12."},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"d'un contrat de travail à durée indéterminée ou"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"d'un contrat de travail pour un travail nettement"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"s'engage à maintenir le niveau de l'emploi dans"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a3dc2c4bcb7313d4faed831d","quote":"Article 47. § 1 e r . L'employeur joint les horaires de"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e5361f062f926b56d3ab0dac","quote":"§ 2. Les ouvriers sont préalablement informés, par"},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e5361f062f926b56d3ab0dac","quote":"la voie d'affichage dans les locaux de l'entreprise"},{"id":"e22","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"§ 2. La compensation s'opère à raison d'un jour de"},{"id":"e23","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"repos par tranche de 8 heures complémentaires"},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"mois visée à l'article 48 dès que survient:"},{"id":"e25","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"• une ou plusieurs journées d'intempéries qui, à"},{"id":"e26","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"• une période de manque de travail pour causes"},{"id":"e27","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b699af3c3138ed6b484961c7","quote":"§ 3. Le repos ne peut être octroyé à d'autres"},{"id":"e28","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b699af3c3138ed6b484961c7","quote":"• la limite interne de 65 heures visée à l'article"},{"id":"e29","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b699af3c3138ed6b484961c7","quote":"le solde d'heures complémentaires avant la fin"},{"id":"e30","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e6c928bee848122efab82903","quote":"17 doit coïncider avec un jour durant lequel"},{"id":"e31","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b44440f33bf8ec0b7fe32e8f","quote":"Art. 48. The average working week of 40 hours shall be observed over a continuous period of 12"},{"id":"e32","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b44440f33bf8ec0b7fe32e8f","quote":"so, the period is determined from 1 April to 31 March of the following year."},{"id":"e33","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"période est fixée du 1 e r avril au 31 mars de l'année"},{"id":"e34","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5c90e93e41e1fa77bf18743b","quote":"être payée au plus tard au premier jour de paie qui"},{"id":"e35","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"concurrence d'un nombre maximum de 5 heures."},{"id":"e36","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"du lundi au vendredi à raison d'une heure par jour"},{"id":"e37","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"rémunérées au taux normal du salaire horaire de"},{"id":"e38","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"semaine de travail flexible permet à l'employeur"},{"id":"e39","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"l'article 8 aux besoins de la production, en"},{"id":"e40","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ff4fab2d9dc9040a3b4f4f8e","quote":"de jours complets de repos rémunérés."},{"id":"e41","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"}],"actor":{"text":"PC 124 employer applying the sectoral flexible working week (alternative to Labour Act article 20bis).","evidenceIds":["e1","e7"]},"action":{"text":"May adapt the 40-hour week of art. 8 to the needs of production by raising it by up to 5 hours; the week credit is used Monday to Friday, at most 1 hour a day above the daily hours in the work rules. Compliance with the art. 8 weekly duration is achieved by granting full paid rest days.","evidenceIds":["e1","e2","e3","e4","e35","e36","e38","e39","e40"]},"conditions":[{"text":"The regime applies only after the employer has acceded to it under the procedures of chapter 6 (art. 20): act of accession or joint accession agreement, with a document listing the schedules that may be applied (art. 40 § 4), approved by the Restricted Committee, which decides within six weeks of the complete file (extendable by two); without a decision in time the accession is deemed approved, after a reasoned refusal it does not count as made under the CLA (arts. 45-46).","evidenceIds":["e8","e9","e10","e11","e12","e13"]},{"text":"Using the sectoral flexible week means waiving, during the application period, the general flexible-week regime of Labour Act art. 20bis (arts. 14-15).","evidenceIds":["e7","e14","e15"]},{"text":"The workers concerned must be employed under an open-ended contract or a contract for clearly defined work (art. 36), and the firm undertakes to maintain its level of employment during the application period (art. 38).","evidenceIds":["e16","e17","e18"]},{"text":"The schedules are added to the work rules, which amends them for the application period, and the workers are informed beforehand, by posting in the firm's premises or on the sites, of the weekly schedule resulting from the use of the credit (art. 47).","evidenceIds":["e19","e20","e21"]}],"timing":[{"text":"One rest day per 8 extra hours worked, granted during the uninterrupted 12-month period of art. 48 as soon as one or more bad-weather days, or a period of lack of work for economic reasons, occur that would otherwise have justified temporary unemployment of these workers (art. 17 § 2).","evidenceIds":["e22","e23","e24","e25","e26"]},{"text":"Rest may be granted at other moments only if the internal limit of 65 hours referred to in Labour Act art. 26bis is reached, or the days of § 2 are insufficient to clear the balance of extra hours before the end of the 12-month period (art. 17 § 3).","evidenceIds":["e27","e28","e29"]},{"text":"The rest day must fall on a day on which the worker would normally have worked (art. 18).","evidenceIds":["e30"]},{"text":"The 40-hour average is respected over an uninterrupted period of 12 months whose start and end the employer sets in the application deed; failing that, 1 April to 31 March of the following year (art. 48).","evidenceIds":["e31","e32","e33"]},{"text":"If the rest cannot be granted before the employment contract ends, the extra hours are paid at the latest on the first pay day after the contract ends (art. 50).","evidenceIds":["e34"]}],"quantities":[{"text":"Up to 5 extra hours a week, at most 1 extra hour a day, Monday to Friday.","evidenceIds":["e2","e3","e35","e36"]},{"text":"Extra week-credit hours are paid at the normal hourly rate when the rest days are granted (art. 49).","evidenceIds":["e5","e6","e37"]}],"limitations":["Research packages rq-5b9b1c7013e48234863d6b173d10278e, rq-835b074f5a2367847f413d16aacefef8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-0f3516436078da9655d7fa8a.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Working-time organisation CLA of 22 December 2005 (78810), amended by CLAs of 8 October 2009 (96322) and 26 June 2023 (181723), as summarised on the sheet.","Application requires the procedures of the CLA (application deed, work rules), not detailed in these passages.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","LR5 improvement 2026-12-11: two independent reviews (package lp-f81bf31a3c3471a1617eaa29) found the kind 'obligation' wrong and the conditions missing. The kind is now 'exception' (the regime permits a derogation from the art. 8 weekly duration; the schema has no permission kind); the employer's duties are the rest days and payment. The conditions and timing of arts. 15, 17 §§ 2-3, 18, 20, 36, 38, 40 § 4, 45-48 and 50 are added from the deposited CLA of 22 December 2005 (78810/CO/124, pc124-cao-2005-12-22-working-time), and art. 16 now reads 'needs of production' instead of 'increased production'. The note that the application procedures are not detailed is superseded. The art. 17 § 3 reference to an internal limit of 65 hours is quoted as written; whether the later changes to Labour Act art. 26bis and CLA 123050 (91/143 hours) change that limit for this regime was not settled here. The monthly statements, Fund control and the employer's specific advantage (arts. 21-28, 51-52) are not part of this record; related records: lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-f7267aaa-4d51-433a-84a9-945468ee851d, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356, lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09. The royal decree of 24 September 2006 declaring CLA 78810 generally binding was not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e41"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 20, Art. 40, Art. 46, Art. 45, Art. 15, Art. 36, Art. 38, Art. 47, Art. 17, Art. 18, Art. 48, Art. 50, Art. 16, Art. 49."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-d885f416-3b43-4c83-b5b8-b0ec1affc278

- inputSha256: `cf2bcf215ca2884ca8155c8f49b748d3a90f30646a805cebe3d8cb11e51e17c1`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-76ae5e191c08787c798f1f2a (context), flemish-vlarel-2010/p-2f1ab0b86c51f5c9cc91e005 (cited), flemish-vlarel-2010/p-4231c24754e7bbb6c900f1ef (context), flemish-vlarel-2010/p-eb67d00fbd14f563e246a333 (cited), flemish-vlarel-2010/p-3a147df33c14acbed9ef6e2b (context), flemish-vlarel-2010/p-cfe03cf9301d75f9a4ba137d (cited), flemish-vlarel-2010/p-57fe9d67e6164d2be1c509e9 (cited), flemish-vlarel-2010/p-bec3f23ff7c74fa209f2f831 (cited), flemish-vlarel-2010/p-5b1e53c1fb8f6c3a9f603c17 (cited), flemish-vlarel-2010/p-bff4906aba0bcfe29f3f59ac (cited), flemish-vlarel-2010/p-ac782eee8cc7e6de59027777 (context), flemish-vlarel-2010/p-f48d1adac3aa1ec725448dcc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d885f416-3b43-4c83-b5b8-b0ec1affc278","kind":"deadline","title":"VLAREL arts. 2, 7 and 29 (general recognition procedure): VLAREL applies to the environmental recognitions listed in its art. 6; a recognition is granted when the applicant proves that it meets the general and special recognition conditions of chapter 4, taking into account equivalent conditions already met in another Belgian region or EEA state; the leading official decides within ninety days of the complete file, may extend this once by at most thirty days (time limits of order), and grants the recognition for an indefinite term","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-2f1ab0b86c51f5c9cc91e005","versionStart":"2011-01-01","quote":"De bepalingen van dit besluit zijn van toepassing op de erkenningen, vermeld in artikel 6"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-eb67d00fbd14f563e246a333","versionStart":"2011-01-01","quote":"Met behoud van de toepassing van de bepalingen inzake erkenning van rechtswege wordt de erkenning verleend als de aanvrager het bewijs levert dat hij voldoet aan de algemene en bijzondere erkenningsvoorwaarden die overeenkomstig hoofdstuk 4 van toepassing zijn op de aangevraagde erkenning."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-eb67d00fbd14f563e246a333","versionStart":"2011-01-01","quote":"Bij het onderzoek en de beslissing over de erkenningsaanvraag wordt rekening gehouden met de gelijkwaardige erkenningsvoorwaarden waaraan de aanvrager al in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte heeft voldaan."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-57fe9d67e6164d2be1c509e9","versionStart":"2019-10-01","quote":"neemt een beslissing tot het volledig of gedeeltelijk weigeren of verlenen van de erkenning binnen een termijn van negentig dagen, te rekenen vanaf de dag na de datum van de indiening van het volledige dossier door de aanvrager."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-bec3f23ff7c74fa209f2f831","versionStart":"2019-10-01","quote":"kan indien noodzakelijk de termijn, vermeld in paragraaf 1, met maximaal dertig dagen verlengen."},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-5b1e53c1fb8f6c3a9f603c17","versionStart":"2019-10-01","quote":"worden voor de toepassing van dit besluit geacht termijnen van orde te zijn."},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-bff4906aba0bcfe29f3f59ac","versionStart":"2019-10-01","quote":"De erkenning wordt verleend voor onbepaalde termijn."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-57fe9d67e6164d2be1c509e9","versionStart":"2019-10-01","quote":"De leidinggevende ambtenaar van het agentschap of departement waartoe de bevoegde afdeling behoort of zijn afgevaardigde,"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-cfe03cf9301d75f9a4ba137d","versionStart":"2019-10-01","quote":"ART. 29. (vanaf 2019-10-01)"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-2f1ab0b86c51f5c9cc91e005","versionStart":"2011-01-01","quote":"ART. 2. (vanaf 2011-01-01)"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-eb67d00fbd14f563e246a333","versionStart":"2011-01-01","quote":"ART. 7. (vanaf 2011-01-01)"}],"actor":{"text":"The leading official of the agency or department to which the competent division belongs (or a delegate), deciding on applications for the environmental recognitions listed in VLAREL art. 6.","evidenceIds":["e1","e8","e4"]},"action":{"text":"Grants the recognition wholly or partly when the applicant proves that it meets the applicable general and special recognition conditions of chapter 4, or refuses it.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Equivalent recognition conditions the applicant already met in another Belgian region or another EEA state are taken into account.","evidenceIds":["e3"]}],"timing":[{"text":"Decision within ninety days from the day after the complete file was filed; the term can be extended by at most thirty days; both terms are deemed time limits of order.","evidenceIds":["e4","e5","e6"]},{"text":"The recognition is granted for an indefinite term.","evidenceIds":["e7"]}],"quantities":[{"text":"90 days, extendable by at most 30 days.","evidenceIds":["e4","e5"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","Art. 28 (acknowledgement of receipt within thirty days, incomplete applications deemed definitively incomplete after ninety days, advice from other authorities deemed favourable after thirty days, hearing on request) and art. 30 (notification of the decision within fourteen days by registered letter or electronic message) were read but not restated. Art. 28 has a new version from 1 January 2027 (p-7eb596e2cbdd0bfca9f73135 onwards) whose only visible change is the removal of the environmental coordinator category (art. 6, 3°, a)) from § 6. Art. 26: this chapter does not apply to recognitions by law.","An indefinite term means a recognition has no fixed expiry date, but it can lapse or be suspended by law (art. 55, see lk-7d67a560-96d0-4bf9-847d-2d2765587650) or be suspended or withdrawn (art. 54, see lk-da7e7b51-a2a2-422b-85b0-c9b03019e7fe). A construction company that hires a laboratory or expert takes no part in this procedure.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e9","e10","e11"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 29, Art. 2, Art. 7. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dae08f54-571d-4a42-8892-524f066133cd

- inputSha256: `9a4930451f00ba8e86849899126a1009931e1f9747744c5557670719ee247570`
- dependencyDigests: `{}`
- passages: fps-asbestos-faq/p-f7c58fa66ea5eba14fffd84c (context), fps-asbestos-faq/p-8136b1120603cd08b80ac256 (cited), fps-asbestos-faq/p-459aa907fe6f9766ab7b8b13 (context), wellbeing-at-work-code-2017/p-b7d52d6c3f2196fd1b1a04df (context), wellbeing-at-work-code-2017/p-14f4b0da4c8305b041c2f895 (cited), wellbeing-at-work-code-2017/p-1931a5369c5242784459dd23 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), wellbeing-at-work-code-2017/p-8cb19f28e8b0de08efebca09 (context), wellbeing-at-work-code-2017/p-313c70db84f1b5c0babc80f6 (cited), wellbeing-at-work-code-2017/p-3d318244f777fa2aef748ae0 (context), wellbeing-at-work-code-2017/p-c91c062c823529c83049891d (context), wellbeing-at-work-code-2017/p-9bc0a7bc684cb62744262ee8 (cited), wellbeing-at-work-code-2017/p-4895cfdfd4bddcf0c4ddbb37 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dae08f54-571d-4a42-8892-524f066133cd","kind":"obligation","title":"Codex on well-being at work art. VI.3-47 (replaced by the royal decree of 19 December 2025, in force 22 December 2025), restated by the asbestos FAQ: for repair or maintenance works where the limit value may be exceeded despite technical measures (chapter IX, art. VI.3-41), the employer ensures respirators are individually fitted and checks the fit, in particular by careful yearly fit tests and fit checks before each use (the same sentence in art. VI.3-38 § 3 g) applies to other asbestos work where respirators are needed to respect the limit value, unless the risk analysis shows it is not necessary); the well-being inspectorate's position (guidance, not law) is that it does not accept the Singh Thattha beard-cover technique with tight-fitting respiratory protection","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"fps-asbestos-faq","passageId":"p-8136b1120603cd08b80ac256","quote":"dient de werkgever ervoor te zorgen dat de ademhalingstoestellen individueel aangepast zijn en gaat hij na of ze goed aansluiten, met name door het nauwgezet uitvoeren van de gepaste jaarlijkse fit tests, evenals de gepaste fit checks vóór elk gebruik."},{"id":"e2","sourceId":"fps-asbestos-faq","passageId":"p-8136b1120603cd08b80ac256","quote":"De AD TWW aanvaard het gebruik van deze techniek niet bij het gebruik van nauw aansluitende ademhalingsbescherming."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-14f4b0da4c8305b041c2f895","quote":"De werkgever zorgt ervoor dat de ademhalingstoestellen individueel aangepast zijn, en gaat na of ze goed aansluiten, met name door het nauwgezet uitvoeren van de gepaste jaarlijkse fit tests, evenals de gepaste fit checks v"},{"id":"e4","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-313c70db84f1b5c0babc80f6","quote":"Voor bepaalde werkzaamheden zoals herstel en onderhoud waarvan wordt verwacht dat ondanks"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bc0a7bc684cb62744262ee8","quote":"Tenzij uit de resultaten van de risicoanalyse blijkt dat het niet noodzakelijk is"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-14f4b0da4c8305b041c2f895","quote":"<KB 2025-12-19/29, art. 25, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e8","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-313c70db84f1b5c0babc80f6","quote":"<KB 2025-12-19/29, art. 22, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer whose workers carry out asbestos repair or maintenance works where the limit value may be exceeded despite all possible preventive technical measures (Codex book VI title 3, chapter IX, art. VI.3-41), and who provides respiratory protective equipment under art. VI.3-47.","evidenceIds":["e5","e3","e1"]},"action":{"text":"Ensures the respirators are individually adapted and checks that they fit well, in particular through careful yearly fit tests and fit checks before each use (Codex art. VI.3-47, second paragraph; binding text, restated by the FAQ).","evidenceIds":["e3","e1"]},"conditions":[{"text":"Art. VI.3-47 sits in chapter IX of title 3 and applies to works such as repair and maintenance where the limit value is expected to be exceeded despite all possible preventive technical measures (art. VI.3-41). Outside chapter IX the same fit-test sentence is part of art. VI.3-38 § 3 g), which applies where respirators are needed to respect the limit value and only unless the results of the risk analysis show it is not necessary (recorded in lk-52fbd6c4-4e8b-46e8-baa5-1823df4ce219). Where under art. VI.3-38 § 3 the risk analysis shows the measures are not necessary, that article does not require the fit tests.","evidenceIds":["e5","e6","e3"]},{"text":"Position of the Directorate-General for Supervision of Well-being at Work (guidance, not law and not an exception): it does not accept the Singh Thattha beard-cover technique with tight-fitting respiratory protection (reasons given: limited evidence, conflict with ISO 16975-3:2017 and with manufacturers' instructions).","evidenceIds":["e2"]}],"timing":[{"text":"The fit-test sentence of art. VI.3-47 applies from 22 December 2025, the entry into force of the royal decree of 19 December 2025.","evidenceIds":["e4"]}],"quantities":[{"text":"Fit test: yearly; fit check: before each use.","evidenceIds":["e3","e1"]}],"limitations":["Research package rq-5fbcce1e5f56a3da140655f9e22e6763 (fps-asbestos-faq). Passage p-8136b1120603cd08b80ac256.","Source: FOD WASO web page 'Vragen en antwoorden over asbest' (archived snapshot; the page says it was last updated on 30/06/2026). This is guidance by the federal public service, not law and not a legal duty in itself: it explains title 3 (asbestos) and title 4 (asbestos removers) of book VI of the Codex on well-being at work, as amended by the royal decree of 19 December 2025, and the Welfare Act. Current force on 8 December 2026 not certified.","For Flie: an annual fit-test date per worker could be stored like other qualifications; reminders go to the office. Recording beards or religious practice is personal data Flie should not collect.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: after the initial reviews run-lr5-opus-w2-053a-a and run-lr5-opus-w2-053a-b the fit-test duty is stated as binding Codex text: art. VI.3-47 as replaced by art. 25 of the royal decree of 19 December 2025 (Justel consolidated Codex, wellbeing-at-work-code-2017; the word 'vóór' is broken in the extraction, so e3 ends before it). The same sentence appears in art. VI.3-38 § 3, recorded in lk-52fbd6c4-4e8b-46e8-baa5-1823df4ce219. Only the refusal of the Singh Thattha technique is the inspectorate's position, now a guidance condition and no longer an exception. The statement that the Codex was not read is withdrawn.","LR5 improvement 2026-12-11: after the final reviews run-lr5-opus-w2-finF3-a and run-lr5-opus-w2-finF3-b (SCOPE) the title, actor and a new condition state that art. VI.3-47 covers chapter IX works (art. VI.3-41, e5) and that its twin in art. VI.3-38 § 3 g) applies unless the risk analysis shows it is not necessary (e6). The FAQ restates the sentence without either limit."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e7","e8","e9","e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.3-47, Art. 64, Art. VI.3-41, Art. VI.3-38. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e3c8e4c3-1536-46e1-974e-659fd9499265

- inputSha256: `a02162189f9fbc2e33f21daf95d0eb2c04c9a455b1dca698e0d9368093e3dd3c`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-1f3d05c51717b1f9bfe77818 (context), flemish-vlarel-2010/p-50b825ed4a911447f9135521 (cited), flemish-vlarel-2010/p-6f92b5cdf415e47aba6a0218 (cited), flemish-vlarel-2010/p-b024633a541c1fd9497f19c4 (cited), flemish-vlarel-2010/p-9da35cc98254fd7af4cc4ef6 (context), flemish-vlarel-2010/p-f7303587a0275ae8a3cf6602 (context), flemish-vlarel-2010/p-740f522dd82d6aab540b7dca (cited), flemish-vlarel-2010/p-954b418dc41d212db7f2c850 (context), flemish-vlarel-2010/p-4033bf8fb1cf3f812aa1f3e3 (context), flemish-vlarel-2010/p-8addb2e4b3ce6dbcfaf589e7 (cited), flemish-vlarel-2010/p-73fffb037c9368ea9134a624 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e3c8e4c3-1536-46e1-974e-659fd9499265","kind":"definition","title":"VLAREL art. 103, §§ 5-7 (version from 30 September 2017; transitional rule tied to VLAREL's entry into force on 1 January 2011): an environmental expert recognised on that date in the discipline surface and groundwater, or a water-analysis laboratory recognised under the decree of 29 June 1994, is recognised as a laboratory in the discipline water (subdomains waste water, surface water, groundwater and drinking water); one recognised in the discipline air, as a laboratory in the discipline air; one recognised in the discipline soil, subdomain soil protection, as a laboratory in the discipline soil, subdomain soil protection","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-50b825ed4a911447f9135521","versionStart":"2017-09-30","quote":"Een milieudeskundige die op de datum van de inwerkingtreding van dit besluit erkend is in de discipline oppervlakte- en grondwater of een laboratorium voor wateranalyse, dat op de datum van de inwerkingtreding van dit besluit erkend is volgens het besluit van de Vlaamse Regering van 29 juni 1994 tot vaststelling van de voorwaarden voor de erkenning van laboratoria voor wateranalyse, is met toepassing van dit besluit erkend als een laboratorium in de discipline water, deeldomeinen afvalwater, oppervlaktewater, grondwater en drinkwater."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-6f92b5cdf415e47aba6a0218","versionStart":"2017-09-30","quote":"Een milieudeskundige die op de datum van de inwerkingtreding van dit besluit erkend is in de discipline lucht is met toepassing van dit besluit erkend als een laboratorium in de discipline lucht."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-b024633a541c1fd9497f19c4","versionStart":"2017-09-30","quote":"Een milieudeskundige die op de datum van de inwerkingtreding van dit besluit erkend is in de discipline bodem, deeldomein bodembescherming, is met toepassing van dit besluit erkend als een laboratorium in de discipline bodem, deeldomein bodembescherming."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-740f522dd82d6aab540b7dca","versionStart":"2013-05-03","quote":"Dit besluit treedt in werking op 1 januari 2011."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-8addb2e4b3ce6dbcfaf589e7","versionStart":"2017-09-30","quote":"ART. 103. (vanaf 2017-09-30)"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-740f522dd82d6aab540b7dca","versionStart":"2013-05-03","quote":"ART. 105. (vanaf 2013-05-03)"}],"actor":{"text":"Environmental experts and water-analysis laboratories that held one of the listed recognitions on the date VLAREL entered into force (1 January 2011).","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Are, by application of VLAREL, recognised as the corresponding VLAREL laboratory: water (all four subdomains), air, or soil in the subdomain soil protection.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Reference date: the entry into force of VLAREL, 1 January 2011 (art. 105).","evidenceIds":["e4"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-c9826de5-f288-4254-b297-c9a715f62071 after the blind Opus initial reviews of package lp-532444defb52af1c39d4d0dc (sessions run-lr5-opus-w19-5324-a and run-lr5-opus-w19-5324-b); this successor holds only the VLAREL art. 103, §§ 5-7 transitional mapping, a one-time rule tied to 1 January 2011 and a different instrument from VLAREM II art. 1.3.1.1 (lk-7c5862e8-47f9-4268-a6c0-a362cb701ff2, lk-444610b9-7f12-4d0d-8eac-0fc10d5b32a8, lk-87343708-74d4-4070-8fd9-706591956b0e). § 7 maps to the subdomain soil protection, not soil remediation.","Force: the archived VLAREL (flemish-vlarel-2010) lists art. 103 in its version from 30 September 2017 with no end date; art. 105 (version from 3 May 2013) gives the entry into force. Whether a recognition deemed under these paragraphs is still valid today depends on later VLAREL rules on duration, renewal and withdrawal, which were not read; the record does not say any laboratory is recognised now.","Older permits or documents that still say 'milieudeskundige in de discipline lucht' or 'oppervlakte- en grondwater' can be read with this mapping, but a human should confirm the reading for a specific permit.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c9826de5-f288-4254-b297-c9a715f62071","evidenceIds":["e1","e2","e3"],"note":"Atomic successor for the VLAREL art. 103, §§ 5-7 transitional mapping."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-09-30","evidenceIds":["e5","e6"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 103, Art. 105. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fps-asbestos-faq p-90de5414319118468b365f02 (context by lk-04ea1487-e057-4f5e-896b-e3db58107a57)

```text
Indien beschikbaar kunnen identificaties, opgesteld in uitvoering van gewestelijke milieuregelgeving, worden gebruikt.
Men kan ook nagaan of er een post-interventie-dossier bouw ter beschikking is en of hier informatie m.b.t. asbest in terug te vinden is (Koninklijk Besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen, artikelen 34 t.e.m. 36 (en 36bis).
Men kan aannemen dat een aantal particulieren die (nog) niet over een asbestinventaris beschikken het dak vooraf laten analyseren (bij een erkend asbestlaboratorium) om zekerheid te krijgen over de aard van het materiaal, gezien de hogere kost van asbestverwijdering.
ndien er geen twijfel is:
omdat het overduidelijk om een asbesthoudende toepassing gaat, dan wordt het als asbesthoudend verwijderd;
omdat het gebouw dateert van na 2001 en geen asbest bevat, dan zijn er geen asbestmaatregelen nodig.
In geval van twijfel dan dienen de betrokken toepassingen geïnventariseerd worden door een expert inventariseerder. De aannemer kan voor deze identificatie zelf een beroep doen op een erkend laboratorium voor de analyse van asbest in materialen (opgenomen in definitie expert-inventariseerder).
Grotere of complexere renovaties/afbraakwerken waarbij meerdere structuren of uiteenlopende materialen worden beroerd .
Indien beschikbaar kunnen identificaties, opgesteld in uitvoering van gewestelijke milieuregelgeving, worden gebruikt.
Indien niet, moet voorafgaand aan de werken een erkend asbestinventariseerder aangesteld worden om de delen van het gebouw waar interventies zullen gebeuren te inventariseren.
Vallen ook monsternemers (als deeltaak van de asbestinventariseerders) onder de bepalingen van de eenvoudige handelingen en de desbetreffende maatregelen?
Neen. Een monstername in het kader van een asbestinventaris heeft uitsluitend tot doel vast te stellen of het betrokken materiaal al dan niet asbest bevat. Het betreft een diagnostische handeling waarbij slechts zeer beperkte hoeveelheden materiaal worden verwijderd. Dit vormt geen verwijderingsactiviteit in de zin van hoofdstuk X van titel 3 van boek VI van de codex. De algemene bepalingen van deze titel zijn wél van toepassing op werkzaamheden die dergelijke monsternames omvatten.
Verbodsbepalingen
Mag mos verwijderd worden van daken met asbestcementen golfplaten of leien?
Veel asbesthoudende daken op basis van asbestcement golfplaten of leien hebben hun levensduur van 30 tot 50 jaar reeds bereikt of overschreden en zijn verweerd onder invloed van de weersomstandigheden. Door uitloging van de cementmatrix door de weerselementen kunnen asbestvezels losraken of uit de matrix worden verwijderd. Zelfs het gebruik van water met een gewone tuinslang bij het reinigen kan leiden tot het vrijstellen van zeer kleine druppeltjes van de spuitnevel die asbestvezels bevatten en dit kan ook leiden tot contaminatie van oppervlakken in de omgeving met asbestvezels.
Asbestcementdaken zijn vaak begroeid met mos en korstmossen. Mos- en korstmosgroei kan ook de vezelvrijgave beperken. Door laboratoriumanalyses worden regelmatig vezels in mos aangetroffen. Het verwijderen van mos kan juist vezels losmaken en verspreiden. Om de mogelijke blootstelling aan asbestvezels te beperken dient verwijderen van het mos vermeden te worden. De beste oplossing is om asbestcementdaken te verwijderen en zeker niet te reinigingen en opnieuw in te kapselen door het aanbrengen van een coating. Immers, bij het beheer van asbesthoudende materialen dient prioriteit gegeven te worden aan verwijdering, zoals bepaald in artikel VI.3-11 van de codex.
Moet een dak van asbestcement (golfplaten/leien) dat niet zichtbaar beschadigd is verwijderd worden?
Dergelijk dak moet niet onmiddellijk verwijderd worden. Echter, veel asbestcementen daken (golfplaten of leien) hebben hun levensduur van 30 tot 50 jaar reeds bereikt of overschreden en zijn verweerd onder invloed van de weersomstandigheden. Door uitloging van de cementmatrix door de weerselementen kunnen asbestvezels losraken of uit de matrix worden verwijderd.
Dit dak moet in de asbestinventaris vermeld worden, en er moet een jaarlijkse visuele inspectie plaatsvinden van de toestand van het dak. De werknemers moeten op de hoogte zijn van de aanwezigheid van asbest en weten dat bepaalde manipulaties blootstelling aan asbest kunnen veroorzaken en preventiemaatregelen vereisen.
In het beheersplan moeten maatregelen worden vermeld die genomen worden met een overeenkomstige werkplanning wanneer blijkt dat het asbest en het asbesthoudend materiaal in slechte staat verkeert of zich bevindt op plaatsen waar het beroerd of beschadigd kan worden. Hierbij wordt prioriteit toegekend aan de verwijdering van asbesthoudend materiaal.
```

### fps-asbestos-faq p-2a17b2c439684ba793cd5277 (cited by lk-04ea1487-e057-4f5e-896b-e3db58107a57)

```text
Melding
Moet de jaarlijkse melding voor asbestinventariseringswerkzaamheden, metingen van de asbestvezelconcentratie in de werkplaatsatmosfeer, analyses van asbest in materialen en ontvangst en/of verwerking van asbestafval in recyclagefaciliteiten in het kader van Art. VI.3-27, § 3 gebeuren t.o.v. alle regionale directies waar mogelijke activiteiten plaatsvinden?
Neen.
Het volstaat om de jaarmelding te richten aan één regionale directie van Toezicht op het Welzijn op het Werk, namelijk die waar de sociale zetel van uw onderneming gevestigd is.
Metingen
Wie kan de blootstelling aan asbest meten? Kan ik een meting aanvragen en over de resultaten ervan geïnformeerd worden?
De werkgever is verantwoordelijk voor de meting van de blootstelling aan asbest. Hij doet daarvoor een beroep op een erkend laboratorium. Vanaf 21 december 2029 zal dit een erkend en geaccrediteerd laboratorium moeten zijn.
Werknemers krijgen inzage in de resultaten van de verrichte metingen en krijgen uitleg over de betekenis ervan.
Wanneer u zich afvraagt of er metingen moeten gebeuren, kan u zich in eerste instantie via uw hiërarchische lijn informeren.
Indien dat geen bevredigend resultaat oplevert, kan u zich wenden tot het Comité voor preventie en bescherming op het werk van uw bedrijf (of, indien dat er niet is, de vakbondsafvaardiging), of tot de diensten voor Preventie en Bescherming op het werk, die allen betrokken zijn bij het risicobeheersingssysteem in uw bedrijf en u steeds over de resultaten van de risicoanalyse kunnen inlichten.
In het geval u na contact met bovengenoemde instanties nog twijfels hebt, kan u met uw vragen steeds terecht bij de regionale directie van het Toezicht op het Welzijn op het Werk die bevoegd is voor uw werkgever.
Is het toegestaan om voor luchtmetingen op asbestvezels de monsternemingen te laten uitvoeren door de Externe Preventiedienst, indien de analyse van de monsters gebeurt door een erkend laboratorium?
Neen, titel 3 betreffende asbest van boek VI van de codex (art. VI.3-2, 7°) zegt duidelijk dat de meting bestaat uit de monsterneming, de analyse, en de berekening van het resultaat.
Wanneer een meting door een erkend laboratorium vereist is wil dat dus zeggen dat datzelfde labo de monsterneming moet uitvoeren.
Asbestverwijdering: Eenvoudige handelingen
Hoe kan ik opgenomen worden in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen?
Via het formulier ‘Melding m.b.t. de opname in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen (DOCX, 105.54 KB)’. Vul dit formulier in en stuur het naar het adres dat op het formulier vermeld staat.
Moet een onderneming die op de lijst voor eenvoudige handelingen wil komen ook over een kwaliteitsborgingssysteem beschikken?
Een dergelijke onderneming moet niet over een formeel kwaliteitssysteem beschikken; de naleving van het referentieel in bijlage VI.4-2 garandeert een bepaalde kwaliteitsgarantie.
Verwijderen van hechtgebonden asbest binnenshuis (asbestcement) vastgehecht d.m.v. schroeven: mag dat volgens de techniek van de eenvoudige handelingen gebeuren?
```

### fps-asbestos-faq p-b8eb4932f08e16edabcc571c (context by lk-04ea1487-e057-4f5e-896b-e3db58107a57)

```text
De techniek van de eenvoudige handelingen mag onder meer worden toegepast bij de verwijdering van hechtgebonden asbest die niet beschadigd is of waarbij er geen vrije vezels zichtbaar zijn en waarbij verwijdering geen aanleiding geeft tot een wijziging van de toestand (bijlage VI.3-2, A, 1° van de codex) en als kan voldaan worden aan de andere voorwaarden voor het gebruik van deze techniek.
Specifiek voor schroeven kan dat enkel als het over harde platen gaat en de schroeven eenvoudig kunnen losgedraaid worden zonder vezels in de omgeving te verspreiden. Bij verroeste schroeven en schroeven die blokkeren kan dit zeker niet. Enkel als men in de risicoanalyse kan aantonen dat deze techniek minder risico’s voor de werknemers meebrengt, kan dit toegepast worden.
Waarom werd de bepaling van “< 0,01 vezel/cm³ in de omgevingslucht” weggelaten voor eenvoudige handelingen?
Wegens de toenemende verwering van de bestaande asbestcementen toepassingen die inmiddels minimaal bijna 30 jaar oud zijn, zal de omgevingsconcentratie van minder dan 0,01 vezel/cm³ in een aantal gevallen niet meer gehaald kunnen worden. Dit neemt niet weg dat het nog altijd verplicht is om alle mogelijke middelen in te zetten om de vrijstelling van asbeststof, dus asbestvezels, zo laag als technisch mogelijk te houden.
Asbestverwijdering: De couveusezak-methode
Wat verstaat men onder "open lucht", betekent dit bijvoorbeeld werken uit te voeren zonder dak boven de werkplaats? Is een afdak waaronder zich een leiding bevindt, "open lucht"? Is een gebouw waar de gevel is verwijderd, "open lucht"?
Voor het verwijderen van isolatie rond leidingen die losgebonden asbest bevat, kan de couveusezak-methode worden toegepast in de open lucht (dus: in buitenlucht, onder de blote hemel) voor zover de gebruiksvoorwaarden, zoals vermeld in artikel VI.3-55 van de codex, worden vervuld. De bedoeling is dat de buitenlucht vrij spel heeft op de plaats van de verwijdering zodat er geen ophoping van vezels kan ontstaan bij incidenten met asbestzakken.
In gesloten ruimten mag de couveusezak-methode enkel worden toegepast indien dezelfde gebruiksvoorwaarden worden vervuld en indien uit de risicoanalyse volgt dat de toepassing van deze methode betere garanties biedt voor het welzijn van de werknemers dan de techniek van de hermetisch afgesloten zone.
De hermetisch afgesloten zone
Is het noodzakelijk dat de mensen na 2 uur uit de zone komen (heel de procedure moeten volgen), of kan er in zone een rustpauze worden ingelast en hoelang is deze dan?
Ja: geen enkele werknemer mag langer dan 2 uur ononderbroken in een hermetisch afgesloten zone werken. Men begint te werken binnen de zone vanaf het moment dat men de individuele beschermingsmiddelen draagt.
Onder bepaalde voorwaarden zijn echter uitzonderingen mogelijk. De preventieadviseur-arbeidsarts moet hiervoor dan wel een gunstig advies geven.
Soms wordt er als argument aangehaald dat het in de winter oncomfortabel is voor de werknemers om elke 2 uur een douche te nemen. Daarom willen wij er de aandacht op vestigen dat de douches aan bepaalde comfortregels moeten voldoen (b.v. de temperatuur van de douchecabine 22°C en de temperatuur van het water 36 tot 38°C).
Daarnaast moet er in dit verband altijd een procedure bestaan voor situaties van overmatige warmte of koude.
Kan er uitzonderlijk afgeweken worden van het plaatsen van een materiaalsas en mag het asbestafval bijgevolg in de hermetische zone bewaard worden tot na de vrijgave (visuele inspectie en vrijgavemetingen)?
Er moet, zoals de wetgeving het voorziet, altijd een afzonderlijke materiaalsas voorzien worden indien de techniek van de hermetische zone wordt toegepast (Bijlage VI.3-4 Punt 1.A,5°).
De inspecteurs van TWW kunnen in zeer specifieke gevallen geen gevolg verbinden aan het ontbreken van een materiaalsas, indien het aangetoond kan worden dat het om technische redenen niet mogelijk is om een materiaalsas te plaatsen en wanneer dit uitvoerig geargumenteerd is in het werkplan.
Wanneer in uitzonderlijke situaties het personeelssas toch dienst moet doen als materiaalsas, zal dat ook moeten blijken in de verslagen van de luchtmetingen. Opdat de metingen tijdens de werken representatief zouden zijn, dienen de handelingen waarbij het asbestafval en materiaal via het personeelssas naar binnen of naar buiten wordt gedragen inbegrepen te zijn in de periode waarin de metingen tijdens de werken vallen. Hiervoor zullen concrete afspraken moeten gemaakt worden tussen het erkende labo en de asbestverwijderaar.
In het werkplan moet ook beschreven staan op welke manier de “personeelsstroom” en de “materiaal/afvalstroom” tijdens de werken (strikt) gescheiden wordt.
Het asbestafval mag nooit in de hermetische zone gestapeld blijven op het moment van de visuele inspectie en van de vrijgavemeting.
```

### wellbeing-at-work-code-2017 p-bd4825aaf65539e0a5f36c5b (context by lk-04ea1487-e057-4f5e-896b-e3db58107a57)

```text
Art. VI.3-26. � 1. Het asbestgehalte in de lucht wordt ten minste maandelijks gemeten en telkens wanneer zich een technische wijziging voordoet.
Deze meetfrequentie kan verminderd worden tot ��nmaal om de drie maanden wanneer beide volgende voorwaarden vervuld zijn :
1� de situatie op de arbeidsplaats zich niet wezenlijk wijzigt;
2� de resultaten van de twee vorige metingen niet hoger liggen dan de helft van de grenswaarde voor asbestvezels.
� 2. Wanneer groepen werknemers op dezelfde plaats identieke of gelijkaardige taken uitvoeren en hun gezondheid derhalve aan hetzelfde risico wordt blootgesteld, mag de monsterneming groepsgewijze worden verricht en mogen de resultaten van individuele monsternemingen derhalve worden ge�xtrapoleerd naar de individuen van die groep.
HOOFDSTUK VII. - Algemene maatregelen bij blootstelling aan asbest
Afdeling 1. - Melding
```

### wellbeing-at-work-code-2017 p-41b2119d0d8d65b66f98d5fd (cited by lk-04ea1487-e057-4f5e-896b-e3db58107a57)

```text
Art. VI.3-27.[1 � 1. De werkgever die werkzaamheden uitvoert waarbij werknemers worden blootgesteld aan asbest, doet voor de aanvang van deze werkzaamheden een melding aan de plaatselijke directie TWW en aan zijn preventieadviseur-arbeidsarts.
Telkens wanneer een verandering in de arbeidsomstandigheden kan leiden tot een aanzienlijke toename van de blootstelling aan asbest, wordt een nieuwe melding gedaan.
� 2. Voor werken omschreven in hoofdstuk X, wordt, onder voorbehoud van de bepalingen van artikel 45 van het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen, deze melding uiterlijk vijftien kalenderdagen voor de geplande aanvang van de werkzaamheden gedaan.
Wanneer de aanvangsdatum en/of de duur van de werkzaamheden wegens onvoorziene omstandigheden veranderen na de initi�le melding, wordt deze wijziging zo snel mogelijk aan de plaatselijke directie TWW gemeld en gemotiveerd.
In geval van hoogdringende werken kan in afwijking van het eerste lid een spoedmelding aan de plaatselijke directie TWW gedaan worden. Er is een schriftelijk akkoord van deze directie nodig om de werken met spoed uit te voeren.
� 3. Voor asbestinventariseringswerkzaamheden, metingen van de asbestvezelconcentratie in de werkplaatsatmosfeer, analyses van asbest in materialen en ontvangst en/of verwerking van asbestafval in recyclagefaciliteiten volstaat een jaarlijkse melding. In deze gevallen houdt de werkgever een detailoverzicht bij dat ter beschikking wordt gehouden van de met het toezicht belaste ambtenaar.
� 4. Voor de meldingen bedoeld in � 1, � 2, eerste lid en � 3 wordt het formulier gebruikt dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.]1
----------
(1)<KB 2025-12-19/29, art. 17, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-a6dccb877eb938803f29b85c (context by lk-04ea1487-e057-4f5e-896b-e3db58107a57)

```text
Art. VI.3-28.[1 � 1. Voorafgaand aan de melding bedoeld in artikel VI.3-27, � 1, eerste lid, � 2, eerste lid en � 3, raadpleegt de werkgever zijn Comit� en de betrokken werknemers.
� 2. Deze melding wordt eveneens overgemaakt aan de werkgever van de onderneming die bedrijvig is op de plaats waar de werken zullen worden uitgevoerd.
De werkgever bedoeld in het eerste lid informeert volgende personen of organen over deze melding:
1� de preventieadviseur-arbeidsarts;
2� de preventieadviseur arbeidsveiligheid;
3� het Comit�, opgericht in zijn onderneming.]1
----------
(1)<KB 2025-12-19/29, art. 18, 033; Inwerkingtreding : 22-12-2025>
Afdeling 2. - Register
```

### joint-committee-royal-decree-1973-05-18 p-a74c224de0380077f9dbcac7 (context by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e, lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4)

```text
Tekst
```

### joint-committee-royal-decree-1973-05-18 p-44b867ececa1090eb17ca268 (cited by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e, lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4)

```text
Artikel 1.<KB 1987-03-11/30, art. 1, 003; Inwerkingtreding : 29-03-1987> Er wordt een paritair comité opgericht "Paritair Comité voor de stoffering en de houtbewerking" genaamd, [1 bevoegd voor de werknemers in het algemeen en de werkgevers uit volgende bedrijfstakken of ondernemingen]1 :
1° het vervaardigen en afwerken van meubelen en van hun versiering, ongeacht de aangewende techniek, metalen meubelen uitgezonderd;
onder "meubelen" wordt verstaan elk voorwerp dat of elke toerusting die deel uitmaakt van een woning of van om het even welk ander gebouw, ondermeer :
a) zetels,
b) kinder-, tuin-, school-, strand-, kampeer-, laboratorium-, kliniek-, kerk-, keuken-, kantoor-, radio- en T.V.-meubelen,
c) isothermische meubelen,
d) hakborden en meubelen voor slagerijen,
e) toonbanken,
f) piano's, orgels, harmoniums en andere houten muziekinstrumenten,
2° het ineenzetten en het afwerken van matrassen uit rubber of uit soortgelijke vervangingsstoffen wanneer deze activiteiten verricht worden in ondernemingen waar meubelen vervaardigd worden;
3° het vervaardigen van houten voorwerpen bestemd voor het bouwbedrijf voor zover de hoofdactiviteit van de onderneming bestaat uit het vervaardigen van die voorwerpen en met dien verstande dat de arbeidsvoorwaarden, geldig voor de ondernemingen die tot het ressort van het Paritair Comité voor het bouwbedrijf behoren, van toepassing zijn op de werklieden tewerkgesteld aan het plaatsen van voormelde houten voorwerpen;
(4° het vervaardigen van panelen en parkettegels, het vervaardigen van triplex, multiplex en strookhout en het vervaardigen van panelen uit veredeld hout;) <KB 1991-06-19/31, art. 1, 004; Inwerkingtreding : 1991-07-20>
5° het vervaardigen van lijkkisten;
(6° het verhuren en/of het plaatsen van alle materieel, met uitzondering van geluids-, beeld-, signalisatie- en belichtingsinstallaties, voor het inrichten van beurzen, tentoonstellingen, feestelijkheden;) <KB 1991-06-19/31, art. 1, 004; Inwerkingtreding : 1991-07-20>
(7° het vervaardigen, ongeacht de aangewende techniek, het verhuren en/of het plaatsen van stands, toneel-, feest- of televisiedecors, tribunes;) <KB 1991-06-19/31, art. 1, 004; Inwerkingtreding : 1991-07-20>
8° de kistenmakerijen, de klompenmakerijen, de kuiperijen, het vaatwerk en de wagenmakerijen;
9° de mandenmakerijen, met inbegrip van elke vervaardiging uit teenwilg, rotan, riet of uit enig andere vervangingsstof;
10° het vervaardigen van brandhout;
11° het vervaardigen van voorwerpen uit kurk of uit kurkagglomeraat;
12° het vervaardigen van, de handel in en het plaatsen van lijsten en van lijstwerk;
```

### joint-committee-royal-decree-1973-05-18 p-6053895cd1aba1a1757b0c7a (cited by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e, lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4)

```text
13° het vervaardigen van borstels en van penselen, met inbegrip van het bereiden van de vezels en van het haar;
14° het vervaardigen van sportartikelen, met inbegrip van duivensportartikelen, van turn- en visgereedschap, uit hout, rotan of uit enig andere vervangingsstof;
(15° de groot- en/of kleinhandel, met inbegrip van de in- en uitvoer, in niet-metalen meubelen, met of zonder verdere afwerking, levering, plaatsing, onderhoud, herstelling en voor zover de onderneming niet ressorteert onder het Paritair Comité voor de grote kleinhandelszaken of het Paritair Comité voor de warenhuizen.) <KB 1991-06-19/31, art. 1, 004; Inwerkingtreding : 1991-07-20>
16° het vervaardigen van speelgoed en van kinderwagens tenzij het geraamte hiervan uit metaal, plastiek of uit enig andere vervangingsstof is vervaardigd en de bewerking of de montage van voormelde voorwerpen een techniek of een vakkennis vereisen eigen aan de metaal-, machine- en electrische bouw;
17° de houtdraaierijen, ondermeer het vervaardigen van :
a) hakken en schoenleesten uit hout of uit vervangingsstoffen,
b) onderdelen uit hout of uit vervangingsstoffen voor de textielnijverheid,
c) houten pijpen,
d) ladders,
e) kapstokken,
f) houten modellen,
g) riemschijven,
h) andere kleine voorwerpen uit hout, houtmeel of uit enig andere vervangingsstof wanneer de bewerking hiervan een techniek of een vakkennis vereist eigen aan de houtbewerking,
18° het vervaardigen van stoppen, met uitzondering van deze in metaal of in plastiek;
19° het opslaan van meubelen, op voorwaarde dat die activiteit in ondergeschikte orde niet tot een vervoersactiviteit behoort (en deze activiteit een onlosmakelijk onderdeel vormt van een productie- of handelsactiviteit); <KB 2007-05-07/45, art. 1, 1°, 005; Inwerkingtreding : 10-06-2007>
20° het vervaardigen van houtvezels en houtwol;
21° het vervaardigen of het laten vervaardigen, ongeacht de aangewende techniek, of het verhandelen, en dit in alle stadia van de afwerking, van verpakkingen in hoofdzaak bestaande uit hout, houtvezelplaten, spaanderplaten of uit multiplex, ondermeer van kisten en kratten, fruit- en groentenkisten, laadborden, kabelhaspels, vaten, schotten en van enig ander voorwerp dat rechtstreeks of onrechtstreeks betrekking heeft op voormelde voorbeelden van verpakking;
voor de toepassing van het eerste lid wordt onder "ondernemingen die verpakkingen laten vervaardigen" verstaan, de ondernemingen waarvan de hoofdactiviteit bestaat in het vervaardigen van verpakkingen maar die daarvoor gedeeltelijk een beroep doen op onderaannemers;
het terugwinnen, het opslaan (op voorwaarde dat deze activiteit een onlosmakelijk onderdeel vormt van een productie- of handelsactiviteit), het herstellen [1 , het verhuren]1 of het verhandelen van de in het eerste lid bedoelde verpakkingen of het laten verrichten van voormelde activiteiten door derden; <KB 2007-05-07/45, art. 1, 2°, 005; Inwerkingtreding : 10-06-2007>
de ondernemingen, met uitsluiting van deze die tot het ressort van het Paritair Comité voor het havenbedrijf behoren, waarvan de werklieden in hoofdzaak tewerkgesteld zijn aan het vervaardigen, ongeacht de aangewende techniek en dit in alle stadia van de afwerking, van industriële verpakkingen, in hoofdzaak bestaande uit hout, houtvezelplaten, spaanderplaten of uit multiplex, met het oog op de opslag, het vervoer of de distributie van goederen.
```

### joint-committee-royal-decree-1973-05-18 p-4d46ac4c70ccc09d24e8b2dc (cited by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e)

```text
(22° het verhuren van ruimten voor tentoonstellingen, beurzen, feestelijkheden, het al dan niet bestendig uitstallen van koopwaar, manifestaties van welke aard ook;
23° het inrichten van stands, tentoonstellingen, beurzen.) <KB 1991-06-19/31, art. 2, 004; Inwerkingtreding : 1991-07-20>
(Het paritair comité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een productie- of handelsactiviteit.) <KB 2007-05-07/45, art. 2, 005; Inwerkingtreding : 10-06-2007>
[2 Het paritair comité is evenmin bevoegd voor de bedienden van de ondernemingen die ressorteren onder het Paritair Comité voor de zelfstandige kleinhandel of het Paritair Comité voor de bedienden uit de internationale handel, het vervoer en de logistiek.]2
----------
(1)<KB 2021-03-28/03, art. 1, 006; Inwerkingtreding : 01-04-2021>
(2)<KB 2021-03-28/03, art. 2, 006; Inwerkingtreding : 01-04-2021>
```

### joint-committee-royal-decree-1973-05-18 p-8326da865d05c730c1d7cff0 (context by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 1973051804
Naar boven
Naar boven
```

### joint-committee-royal-decree-1973-05-18 p-23ee5baef45aabfe2937b550 (cited by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e)

```text
Titel
1973051807
18 MEI 1973. - Koninklijk besluit tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor de stoffering en de houtbewerking. (NOTA : Raadpleging van vroegere versies vanaf 26-07-1983 en tekstbijwerking tot 01-04-2021)
Publicatie: 25 juli 1973
Nummer: 1973051807
bladzijde: 8656
Dossiernummer: 1973-05-18/04
Inwerkingtreding : 4 augustus 1973
5 gearchiveerde versies
3 uitvoeringbesluiten
```

### joint-committee-royal-decree-1973-05-18 p-f738530bc066ed30459a3480 (context by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e)

```text
Inhoudstafel
```

### joint-committee-royal-decree-1973-05-18 p-c51e3a6f54f56908317daf9c (context by lk-0751ac2f-79d3-4d63-b3c0-cc1401ffbd1e)

```text
Art. 2. <Opheffingsbepaling>
```

### fps-employment-basic-safety-training-faq p-223d637d5d15c786492c3bd4 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Stagiairs e.d. worden inderdaad gelijkgesteld met werknemers en de verplichting tot het volgen van
de basisveiligheidsopleiding is van tel, behalve als de stagiair tijdens zijn opleiding op school bv. reeds
een VCA opleiding heeft gevolgd, welke geleid heeft tot een VCA attest. Dit is iets dat vele technische
scholen aanbieden aan hun leerlingen. Zij kunnen ook vrijgesteld worden van de opleiding indien zij
in toepassing van het leerplan van de school een opleiding hebben genoten die aantoonbaar voldoet
aan de doelstellingen van de basisveiligheidsopleiding uit het KB TMB. Wanneer het gaat om zgn.
“kijkstages” waarbij de stagiair een bezoek brengt aan een bouwplaats, verrichten deze stagiairs
geen bouwactiviteiten en is de basisveiligheidsopleiding vanuit strikt juridisch oogpunt niet vereist.
Desalniettemin is het absoluut aan te raden dat deze stagiairs toch deze opleiding gevolgd hebben
omdat zij jong zijn en onervaren. In elk geval moeten zij wel op de hoogte gebracht worden van de
risico’s en preventiemaatregelen van toepassing op een tijdelijke of mobiele bouwplaats.
Moeten jobstudenten de basisveiligheidsopleiding gevolgd hebben?
Jobstudenten zijn werknemers, aangezien zij tewerkgesteld worden met een arbeidsovereenkomst.
Zij moeten dus de basisveiligheidsopleiding volgen. Indien de jobstudent arbeid uitvoert die in de lijn
ligt van zijn professionele opleiding kan er een vrijstelling zijn van de basisveiligheidsopleiding, indien
deze jobstudent tijdens zijn opleiding op school bv. reeds met succes een VCA-opleiding heeft
gevolgd. Daarnaast moet ook rekening gehouden worden met de specifieke regels die van toepassing
zijn op de tewerkstelling van jongeren.
Moeten uitzendkrachten de basisveiligheidsopleiding gevolgd hebben?
Uitzendkrachten zijn werknemers, aangezien zij tewerkgesteld worden met een
```

### fps-employment-basic-safety-training-faq p-e9d7c3fb6bc2bdf89ba641e1 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
arbeidsovereenkomst voor uitzendarbeid.
Wanneer een aannemer die niet valt onder het ressort van het paritair comité voor het bouwbedrijf
een beroep doet op een uitzendkracht, zorgt deze gebruiker ervoor dat de uitzendkracht de
basisveiligheidsopleiding beschreven in de regelgeving over tijdelijke of mobiele bouwplaatsen heeft
gevolgd.
Pagina 4 van 10
Versie 2/6/2026
Wanneer een aannemer die valt onder het ressort van het paritair comité voor het bouwbedrijf een
beroep doet op een uitzendkracht, dient deze uitzendkracht de veiligheidsopleiding van 16 uur
gevolgd te hebben, zoals dit is bepaald in de collectieve arbeidsovereenkomst van 4 december 2014
tot vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het Bouwbedrijf,
algemeen verbindend verklaard bij koninklijk besluit van 26 oktober 2015 (B.S. 24 november 2015).
INHOUD, VORM, ORGANISATIE EN OGENBLIK VAN DE OPLEIDING
Wanneer moet de opleiding gevolgd worden? En hoe kan men deze termijn respecteren voor
stagiairs en personen met contracten van korte duur, zoals jobstudenten?
De opleiding moet in principe gevolgd worden voor de aanvang van de tewerkstelling op de bouwplaats
en uiterlijk binnen een maand na het begin van die tewerkstelling. Indien de leerling-stagiair of
jobstudent tijdens zijn schoolse opleiding een opleiding genoten heeft die aantoonbaar voldoet aan
de doelstellingen van de basisveiligheidsopleiding uit het KB TMB, dan is deze leerling-stagiair of
jobstudent vrijgesteld van het volgen van de basisveiligheidsopleiding. Uiteraard moet hij wel nog
```

### fps-employment-basic-safety-training-faq p-f4083470bc92a996ea21bec1 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
steeds de informatie ontvangen over de specifieke risico’s en preventiemaatregelen eigen aan de
bouwplaats waar hij wordt tewerkgesteld.
Kan de opleiding online gegeven worden en is zelfstudie mogelijk?
```

### pc124-agency-work-binding-2015-10-26 p-df21f1cf70ab7f9226add393 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 26 oktober 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 4 december 2014
Vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (Overeenkomst geregistreerd op 3 maart 2015 onder het nummer 125614/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-agency-work-binding-2015-10-26 p-eddb7dfe007bab49258fe4d4 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "fbz-fse Constructiv" : het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse Constructiv";
- "navb-cnac Constructiv" : het Nationaal Actiecomité voor Veiligheid en Hygiëne in het Bouwbedrijf - navb-cnac Constructiv.
Voor de toepassing van deze collectieve arbeidsovereenkomst worden met werknemers gelijkgesteld de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon. Worden met werkgevers gelijkgesteld, de personen die de hierboven genoemde met werknemers gelijkgestelde personen tewerkstellen.
HOOFDSTUK II. - Gevallen waarin uitzendarbeid toegelaten is in het bouwbedrijf
```

### pc124-agency-work-binding-2015-10-26 p-b8253394cb8ee94ef9ec5fbd (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Art. 2. Deze collectieve arbeidsovereenkomst stelt de voorwaarden en de modaliteiten vast waarbij uitzendarbeid in het bouwbedrijf toegelaten is en bepaalt de voorwaarden waaraan de gebruikers moeten voldoen.
```

### pc124-agency-work-binding-2015-10-26 p-502fe3da9537254ce449a857 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Art. 3. Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :
- bij vervanging van een werkonbekwame vaste arbeider die met een arbeidsovereenkomst verbonden is met een onderneming bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst;
- bij tijdelijke vermeerdering van het werkvolume;
- bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom).
In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur.
Het programma voor deze veiligheidsopleidingen wordt opgesteld en het attest wordt afgeleverd door navb-cnac Constructiv.
Dit attest is niet vereist voor de uitzendkrachten die reeds in het bezit zijn van een attest afgeleverd door of door navb-cnac Constructiv conform verklaard, dat afgeleverd werd bij het einde van hun leertijd of die ten minste 5 jaar ervaring hebben in de bouwsector in de laatste 15 jaar of die het bewijs kunnen voorleggen dat zij reeds een veiligheidsopleiding "bouw" hebben genoten.
Daarenboven moet de uitzendkracht in het bezit zijn van een C 3.2 A werkloosheidsdocument dat afgeleverd werd door fbz-fse Constructiv op naam van het uitzendkantoor en door hen vervolledigd wordt met de naam en het adres van de uitzendkracht.
Commentaar
Onderhavige collectieve arbeidsovereenkomst geldt als verduidelijking van de beperkingen en voorwaarden vastgelegd in de collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid. Overeenkomstig de bepalingen van deze collectieve arbeidsovereenkomst kunnen de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst enkel beroep doen op uitzendkrachten in de drie opgesomde gevallen.
De beperkingen op het gebruik van uitzendarbeid in de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst zijn ingegeven door veiligheidsoverwegingen als bescherming van de uitzendkracht. Zo is het noodzakelijk dat de uitzendkracht een attest kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding bouw heeft gevolgd. Het programma van deze veiligheidsopleidingen wordt opgesteld door het sectoraal instituut voor de veiligheid en de preventie in de bouwsector "navb-cnac Constructiv".
De statistieken arbeidsongevallen tonen aan dat de ongevallen zich vooral situeren in sectoren waar voornamelijk handenarbeid wordt verricht. Arbeiders die actief zijn in de bouwsector en de uitzendsector lopen een groter risico op arbeidsongevallen dan arbeiders tewerkgesteld in andere minder arbeidsintensieve sectoren.
Bovendien tonen dezelfde statistieken aan dat uitzendkrachten twee keer meer kansen hebben op een arbeidsongeval dan een vaste arbeider. Zo lag in 2012 het aantal arbeidsongevallen bij de uitzendkrachten op 129 voor 1000 uitzendkrachten terwijl het aantal arbeidsongevallen amper op 64 voor 1000 arbeiders ligt bij de bedrijven van de privésector zonder uitzendkrachten.
Deze vaststellingen rechtvaardigen het nemen van bijzondere maatregelen ter bescherming van de veiligheid en de gezondheid van de uitzendkrachten.
```

### pc124-agency-work-binding-2015-10-26 p-b17925d98682f03f4cfb403c (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
§ 1. De vervanging van een werkonbekwame vaste arbeider
```

### pc124-agency-work-binding-2015-10-26 p-63336353d48f250131c92cca (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
26 OKTOBER 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 4 december 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-agency-work-binding-2015-10-26 p-e699a9bfa05b207e91682a74 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 4 december 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf.
```

### pc124-agency-work-binding-2015-10-26 p-678d0f38b769f0c626480bac (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Art. 16. Het Paritair Comité voor het bouwbedrijf dient jaarlijks het activiteitenverslag, opgesteld door de uitzendkantoren, te ontvangen. Deze verslagen dienen als basis voor de evaluatie van de uitzendarbeid bouw.
Het Paritair Comité voor het bouwbedrijf zal de uitzendarbeid in de bouwsector evalueren.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-agency-work-binding-2015-10-26 p-f5954f81477001ba9dd045d4 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Art. 17. Deze collectieve arbeidsovereenkomst vervangt deze van 24 juni 2005, gesloten in het Paritair Comité voor het bouwbedrijf, houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 76243/CO/124) en deze van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 24 juni 2005 houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 116030/CO/124).
Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur.
Zij kan door elk van de ondertekenende partijen worden opgezegd mits inachtneming van een opzeggingstermijn van 12 maanden bij een ter post aangetekende brief gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 26 oktober 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-agency-work-binding-2015-10-26 p-ef84c562e88cba7c27aa44d6 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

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

### joint-committee-pc124-royal-decree-1975 p-c5ed7ba1b23ee2969a6c8b21 (context by lk-3047e478-dc1b-4a4b-847f-7cc8b50f19b9, lk-78649ed2-bfa6-45ec-8e24-992c787ced06)

```text
Tekst
```

### joint-committee-pc124-royal-decree-1975 p-129ba479b0bc458ff2ed14b8 (cited by lk-3047e478-dc1b-4a4b-847f-7cc8b50f19b9, lk-78649ed2-bfa6-45ec-8e24-992c787ced06)

```text
Artikel 1.Er wordt een paritair comité opgericht, genaamd "Paritair Comité voor het bouwbedrijf", dat bevoegd is voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers, te weten :
a) de ondernemingen waarvan de gewone activiteiten bestaan in de opbouw, de verbouwing, de afbouw, het onderhoud, de herstelling of het slopen van bouwwerken :
- de ondernemingen en de particulieren, die geregeld gebouwen optrekken voor eigen rekening of voor de verkoop ervan;
- de ondernemingen waarvan de gewone activiteiten bestaan in het verhuren van materieel aan de voornoemde ondernemingen;
(- de ondernemingen voor zee- en stroomonderzoek , voor zover zij van geen ander paritair comité afhangen; (Het paritair comité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit;) <KB 2007-05-07/46, art. 1, 006; Inwerkingtreding : 10-06-2007>
- de ondernemingen in onroerende goederen). <KB 15-10-1982>
(- de ondernemingen waarvan de gewone activiteiten bestaan in de groothandel in nieuwe en/of gerecupereerde bouwmaterialen, met uitzondering van die ondernemingen waarvan de aldaar tewerkgestelde arbeiders omwille van de specifieke aard van de verhandelde bouwmaterialen onder een ander Paritair Comité ressorteren.
Onder groothandel in bouwmaterialen wordt verstaan : aankopen, verkopen, vervoeren, op voorraad houden, verpakken en alle andere activiteiten die met handeldrijven in bouwmaterialen verband houden.
Onder bouwmaterialen wordt verstaan : de grondstoffen, afgewerkte materialen, benodigdheden voor het optrekken, onderhouden of herstellen van bouwwerken;
- de ondernemingen waarvan de gewone activiteiten bestaan in het behandelen, opslaan, sorteren en verwerken van afvalstoffen, andere reststoffen en grond die bij deze bouwwerken vrijkomen; en dit ongeacht de gebruikte technieken en ongeacht de gebruikte producten, met uitzondering van de terugwinning en/of de verwerking van afval van kunststoffen of andere scheikundige producten alsook de exploitatie, de industriële behandeling en terugwinning van afvalstoffen, nevenproducten en bezinksels door fysico-chemische en/of chemische procédés;
- de studiebureaus voor grondonderzoek en stabiliteitsstudies;) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
Onder de door deze ondernemingen uitgevoerde of daarmee gelijkgestelde werken vallen :
- zee- en rivierwerken, met inbegrip van het vlot trekken van boten en schepen, alsmede het opruimen van wrakken;
- baggerwerken;
- (grondwerk en/of graafwerk, met inbegrip van boren, diepboren, uitgraven van putten, draineren en verlagen van de grondwaterstand, reinigen van het grondwater dat ontstaat naar aanleiding van grond- en/of graafwerken); <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
- funderingswerken, met inbegrip van heipalen, paalplanken en grondverbeteringswerken door welk systeem ook;
- werk aan wegen, vliegveldbanen, fietspaden, voegwerk, straatwerk en wegbebakening;
- metsel- en betonwerk, het metselen van ketels, nijverheidsovens en ander dergelijk werk, alsook het leggen van riolen en het bouwen van fabrieksschoorstenen;
- de fabricage en tevens het plaatsen van prefabelementen, zo deze activiteiten hoofdzakelijk door de onderneming worden uitgevoerd;
- het plaatsen van prefabelementen;
```

### joint-committee-pc124-royal-decree-1975 p-16d4ad7389f19fed11c98005 (cited by lk-3047e478-dc1b-4a4b-847f-7cc8b50f19b9, lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4, lk-67e95639-28d3-4660-bd83-c3159f4635fd, lk-78649ed2-bfa6-45ec-8e24-992c787ced06)

```text
- het restaureren, reinigen en wassen van gevels en monumenten;
- (slopings- en slechtingswerken met inbegrip van de afbraak en/of de verwijdering van asbest of van asbesthoudende materialen); <KB 1995-03-16/32, art. 1, 004; Inwerkingtreding : 29-03-1995>
- asfalteren en bitumeren;
- tegel- en mozaiekwerk en elke andere muur- en grondbekleding, met uitzondering van hout;
- stukadoors- en pleisterwerk;
- voegwerk;
- stuc- en staffwerk;
- (thermische en/of akoestische isoleringen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken); <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
- dakbedekkingen;
- timmerwerk, met uitzondering van het monteren van metalen gebinten;
- glas-, spiegel- en glas-in-loodwerk en het verwerken van alle doorschijnende of doorzichtige materialen (benevens het inzetten van vensterglas, veiligheidsglas, spiegels, glas in lood en alle andere doorschijnende of doorzichtige materialen, het bouwen van wanden en daken van glasbeton, het voorbereidend en bijkomend werk dat voor de uitvoering ervan nodig is);
- schilderen, stofferen en behangen;
- marmerwerk;
- aanleggen van installaties voor verwarming, luchtverversing en klimaatregeling;
- aanleggen van sanitaire installaties, met inbegrip van waterzuiveringsinstallaties;
- aanleggen en onderhoud van spoorwegen;
- oprichten van steigers;
- het geschikt maken voor de aanleg van speelpleinen, sportterreinen, parken, tuinen, tenzij zulks de bijkomstige activiteit is van een onderneming die onder het Paritair Comité voor het tuinbouwbedrijf ressorteert;
- aanleggen van allerlei ondergrondse leidingen, zoals watervoorziening, elektrische kabels;
- (...) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
```

### joint-committee-pc124-royal-decree-1975 p-5091a6aa3e0cc6d2116837ba (cited by lk-3047e478-dc1b-4a4b-847f-7cc8b50f19b9, lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4, lk-67e95639-28d3-4660-bd83-c3159f4635fd, lk-78649ed2-bfa6-45ec-8e24-992c787ced06)

```text
- (de betonbereiding in daartoe speciaal uitgeruste centrales en/of de levering van beton aan de verbruikers); <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
- het maken en/of het plaatsen van sierschoorstenen;
- het plaatsen van afsluitingen;
- steenhouwersarbeid, met uitzondering van die arbeid welke onder het Paritair Comité voor het groefbedrijf ressorteert;
- het vervoer te water eventueel door een der hiervoren genoemde ondernemingen ter uitvoering van de gewone activiteit van deze onderneming;
(- aanmaak van asfalt uitsluitend voor wegenbouw in daartoe speciaal uitgeruste centrales;
- bekistings- en/of ontkistingswerkzaamheden;
- aanleggen van zwembaden;
- injecteren van gevels en/of wanden, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- aanbrengen van voegen aan bruggen en/of wegen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- betonherstelling en/of betonhars, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- verwerking van scheikundige producten in het bouwproces en/of in het onderhoud of restauratie van gebouwen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- bedekken en/of waterdichtmaken van bouwwerken en kunstwerken, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- bodemsaneringswerken, waarvoor geen specifieke chemische procédés worden gebruikt, met inbegrip van ex situ en in situ reiniging, opslaan en/of behandelen van uitgegraven en getransporteerde grond;
- de verwerking van inerte en niet-gevaarlijke afvalstoffen in installaties die overwegend dienen voor afvalstoffen afkomstig van bouwwerken;) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
b) de ondernemingen die zich bezighouden met de fabricage en tevens het plaatsen van alle houten voorwerpen en produkten, die door bestemming onroerend worden, of enkel en alleen met het plaatsen ervan.
(Tot de bevoegdheid van het paritair comité behoren eveneens, de ondernemingen, met name de natuurlijke personen of de rechtspersonen, of de particulieren, die normaal geen activiteiten in de bouwsector uitoefenen maar occasioneel toch bouwwerken in eigen beheer uitvoeren met daartoe speciaal in dienst genomen werklieden uit de bouwsector en met de bedoeling het gebouwde geheel of gedeeltelijk te verkopen. De bevoegdheid van het paritair comité is beperkt tot de duur van die bouwwerken en tot voormelde werklieden.) <KB 1987-10-01/31, art. 1, 002; Inwerkingtreding : 26-10-1987>
[1 Het paritair comité is niet bevoegd voor het varend personeel van de ondernemingen die baggerwerken op zee uitvoeren.]1
----------
(1)<KB 2014-08-04/09, art. 1, 007; Inwerkingtreding : 01-07-2014>
```

### joint-committee-pc124-royal-decree-1975 p-8db58eaaf91773b388b60d71 (context by lk-3047e478-dc1b-4a4b-847f-7cc8b50f19b9, lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4, lk-67e95639-28d3-4660-bd83-c3159f4635fd, lk-78649ed2-bfa6-45ec-8e24-992c787ced06)

```text
Art. 2. Het Paritair Comité voor het bouwbedrijf bestaat uit (vierendertig) gewone en (vierendertig) plaatsvervangende leden. <KB 07-05-1975>
```

### fps-asbestos-faq p-b14af07954ba181225daf47c (context by lk-37e05099-5ccf-4cee-a993-812a10e64afe)

```text
Eerst en vooral: deze vraag is breder dan louter werken met asbest (ze geldt in feite voor alle tijdelijke en mobiele bouwplaatsen): hoe kan een zelfstandige aannemer zonder personeel weten of er nog actoren op de werf komen?
Een goede eerste stap is altijd om aan de opdrachtgever te vragen of de asbestverwijdering deel uitmaakt van een groter project.
Bijvoorbeeld: wanneer een asbesthoudend dak wordt verwijderd, is het logisch dat er daarna een nieuw dak moet worden geplaatst.
De asbestverwijderaar kan dus informeren wie dat nieuwe dak zal plaatsen en of daarbij werknemers worden ingezet. Wanneer alle werken tot één project behoren én er na de asbestverwijdering nog werknemers aanwezig zullen zijn, is Titel 3 van toepassing.
Bovendien, als het zou gaan om sloopwerken van asbest aan een bouwwerk, hebben wij onmiddellijk te maken met een tijdelijke mobiele bouwplaats. Wanneer meerdere aannemers op zo’n bouwplaats actief zijn, tegelijk of na elkaar, moet er een veiligheidscoördinator aangesteld worden, zeker als er werknemers aanwezig zullen zijn. De veiligheidscoördinator zal contact opnemen met de asbestverwijderaar en hem informeren dat er nog werknemers op de werf zullen aanwezig zijn.
Een aannemer die met zijn personeel een nieuw dak komt leggen, zal trouwens ook op de hoogte zijn van de reglementering inzake bouwplaatsen met alle mogelijke risico’s die zich daar kunnen voordoen. Die aannemer zal dan normaal gezien aan de opdrachtgever de vraag stellen wie het dak heeft verwijderd en of er asbest mee gemoeid was.
Dus, de asbestverwijderaar kan zelf de vraag stellen aan de opdrachtgever, bij alle soorten van asbestverwijdering, om zeker te zijn dat er niemand na hem komt of hij kan ervan op de hoogte gebracht worden door een andere partij op de werf.
Het is ook altijd een goede praktijk om de vraag schriftelijk te stellen en het antwoord bij te houden. Dat kan heel eenvoudig via een korte email tijdens de voorbereidingen van de werken. De opdrachtgever kan verklaren dat hij niet van plan is om nog andere werken te laten uitvoeren, of als wel, dat hij niet weet of de volgende aannemer personeel zal meenemen. Hij kan dan ook de contactgegevens van die aannemer doorgeven aan de asbestverwijderaar, dan kan hij zelf bij die persoon informeren .
Wat zijn de termijnen waarbinnen een aanvraag tot erkenning voor asbestverwijdering of een opname in de lijst voor eenvoudige handelingen behandeld worden?
Erkenning : de tijd tussen de indiening van een erkenningsaanvraag en de beslissing om de erkenning al dan niet toe te kennen, bedraagt gemiddeld 3 tot 6 maanden. Deze doorlooptijd is een schatting en hangt af van de volledigheid en complexiteit van de aanvraag.
Opname in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen : de tijd tussen de indiening van de melding en de opname in de lijst bedraagt gemiddeld enkele dagen.
Deze schattingen van doorlooptijd kan u op de website vinden in de procedures voor erkenning en opname in lijsten.
Opleiding
Hoe kan ik opgenomen worden in de lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering?
Via het formulier ‘Melding m.b.t. de opname in de lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering (DOCX, 115.89 KB)’. Vul dit formulier in en stuur het naar het adres dat op het formulier vermeld staat.
Voor werknemers die enkel “eenvoudige handelingen” uitvoeren is een opleiding van 8 uur voldoende; zijn er ook jaarlijkse bijscholingen? Moeten werknemers uit ander EU-landen eenzelfde opleiding volgen?
Jaarlijkse bijscholing is nodig.
Buitenlandse firma’s die in België werken moeten de Belgische regelgeving respecteren. Hun werknemers moeten dus ook de door de Belgische regelgeving verplichte opleiding volgen.
In het buitenland gevolgde opleidingen met equivalente inhoud zijn toegelaten, mits er een bijkomende opleiding wordt verstrekt over de Belgische reglementering (onder de vorm van een bijscholing).
Het koninklijk besluit van 19 december 2025 legt nieuwe eisen op met betrekking tot opleiding. Moeten mijn werknemers opnieuw een basisopleiding volgen, of – wanneer zij minder dan een jaar geleden een bijscholing hebben gevolgd – opnieuw een bijscholing?
```

### fps-asbestos-faq p-f7c58fa66ea5eba14fffd84c (cited by lk-37e05099-5ccf-4cee-a993-812a10e64afe, lk-dae08f54-571d-4a42-8892-524f066133cd)

```text
Neen. De basisopleiding en de bijscholingen die werden gegeven in het vorige systeem blijven geldig.
Mag ik als externe organisator lesgeven in de lokalen van een bedrijf dat op mij beroep doet om haar werknemers op te leiden?
Ja. Indien je opgenomen bent in de lijst van lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering, en voldoet aan de bepalingen van artikel VI.3-70 van de codex. De lokalen moeten geschikt zijn voor de opleiding, en er moet geschikt lesmateriaal ter plaatse beschikbaar zijn. Voor de praktijkoefeningen betekent dit dat de werkomstandigheden van een bouwplaats voor de sloop of verwijdering van asbest of asbesthoudende materialen kunnen worden gesimuleerd, zonder dat hiervoor asbest of asbesthoudende materialen worden gebruikt: m.a.w. praktijkopleiding op een werf is niet toegelaten. De met toezicht belaste ambtenaren moeten toegang hebben tot deze sites.
Dienen de veiligheidscoördinatoren (die op werven in aanraking kunnen komen met asbest) ook de opleiding van asbest te volgen, zo ja welke dient hiervoor te worden gevolgd?
Werknemers die blootgesteld kunnen worden aan asbest, maar die geen asbest verwijderen kunnen een opleiding intern in het bedrijf volgen. Die opleiding voldoet aan de voorwaarden van art. VI.3-37 van de codex (waaronder afstemming op de taken van de werknemers).
Word ik als een externe organisator beschouwd als ik als asbest-deskundige in mijn eigen bedrijf lesgeef?
Neen.
Diverse praktische vragen
Is het verplicht om de ter beschikking gestelde template te gebruiken voor bijvoorbeeld de melding van de werken, de asbestinventaris, … of mag een bedrijf een eigen template opstellen waarin minimaal dezelfde informatie is opgenomen?
We vragen dat de templates op onze website zo veel mogelijk gebruikt worden, maar in principe kan een onderneming ook een eigen template opstellen. Als zij daarvoor kiest, draagt zij wel de verantwoordelijkheid voor de volledige overeenstemming tussen de gebruikte documenten en de templates die ter beschikking worden gesteld door de FOD Werkgelegenheid (art. I.1-5, § 2 van de Codex over het welzijn op het werk).
In ons bedrijf is er in een lokaal met losgebonden asbest in zeer slechte staat (gedeeltelijk afgebrokkeld). Wat moet daarmee gebeuren?
Indien dit vastgesteld wordt dient de bevoegde preventiedienst, de hiërarchische lijn en de werkgever geïnformeerd te worden.
Dit lokaal moet onmiddellijk worden afgesloten zodat er geen werknemers meer kunnen worden blootgesteld.
Gezien het ernstig en onmiddellijk gevaar van een dergelijke situatie, hebben werknemers het recht deze zone te verlaten zoals bepaald in art. I.2-26 van de codex.
Het beheersprogramma moet geactualiseerd worden zodat er prioriteit gegeven worden aan verwijdering. Het asbest moet zo snel mogelijk verwijderd worden door een erkende verwijderaar.
Hoe worden asbesthoudende vinyltegels verwijderd?
Indien bij de plaatsing van deze tegels geen asbesthoudende lijm werd gebruikt, kunnen deze tegels worden verwijderd volgens de methode van eenvoudige handelingen, op voorwaarde dat aan alle daarbij horende voorwaarden kan worden voldaan.
Zodra de lijm echter wel asbest bevat, moet de verwijdering van zowel de tegels als de bijhorende asbesthoudende lijm plaatsvinden in een hermetisch afgesloten zone.
Verwijdering van asbestbevattende bitumineuze lijm:
De techniek van de eenvoudige behandeling wordt enkel toegepast in geval van werkzaamheden waarbij hechtgebonden asbest wordt verwijderd dat niet beschadigd is, of wanneer er geen zichtbare vrije vezels aanwezig zijn en wanneer de verwijdering geen wijziging van de toestand veroorzaakt .
```

### fps-asbestos-faq p-8136b1120603cd08b80ac256 (cited by lk-37e05099-5ccf-4cee-a993-812a10e64afe, lk-dae08f54-571d-4a42-8892-524f066133cd)

```text
Het beitelen of het verdunnen van de lijm met een chemisch middel brengt echter wel een wijziging van de toestand teweeg.
De verwijdering van bitumineuze lijm die asbest bevat, moet bijgevolg worden uitgevoerd door een erkend bedrijf met behulp van de techniek van een hermetisch afgesloten zone
Verwijdering van tegels die asbest bevatten en die zijn geplaatst met asbestbevattende bitumineuze lijm:
Gelet op het bovenstaande, moet de verwijdering van vinyltegels die asbest bevatten, en geplaatst zijn met asbestbevattende bitumineuze lijm, worden uitgevoerd door een erkend bedrijf met behulp van de techniek van de hermetisch afgesloten zone.
Verwijdering van tegels die asbest bevatten die niet geplaatst werden met asbestbevattende bitumineuze lijm:
De verwijdering van vloerplaten (vinyl) die asbest bevatten maar niet zijn geplaatst met behulp van asbestbevattende bitumineuze lijm, kan echter worden uitgevoerd volgens de techniek van de eenvoudige handelingen, door een onderneming die opgenomen is in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen of door een onderneming, erkend voor sloop- of verwijderingswerkzaamheden waarbij belangrijke hoeveelheden asbest kunnen vrijkomen , onder de voorwaarden zoals vastgelegd in bijlage VI.3-2‑B.
Welke rustpauzes moeten er gerespecteerd worden bij het dragen van een volgelaatsmaker? Worden die pauzes beschouwd als arbeidstijd?
Ja, deze rustpauzes worden beschouwd als arbeidstijd. De frequentie en duur van de rustpauzes wordt bepaald op basis van de resultaten van de risicoanalyse (inclusief informatie i.v.m. beperkingen van de fabrikant indien beschikbaar). Bij deze risicoanalyse moet ook rekening worden gehouden met de invloed van overmatige warmte, e.d. in combinatie met het werken met een volgelaatsmasker (thermische omgevingsfactoren).
Mag bij een fittest de Singh Thattha-techniek gebruikt worden?
Conform de bepalingen van de Codex Boek VI, titel 3 (Asbest) dient de werkgever ervoor te zorgen dat de ademhalingstoestellen individueel aangepast zijn en gaat hij na of ze goed aansluiten, met name door het nauwgezet uitvoeren van de gepaste jaarlijkse fit tests, evenals de gepaste fit checks vóór elk gebruik.
De Singh Thattha-techniek is vernoemd naar een chirurg uit het Verenigd Koninkrijk die een soort van baard-band heeft ontwikkeld die de baard kan bedekken om een gladder oppervlak te creëren voor een masker. Deze techniek is ontwikkeld in Covid 19 periode, door de Sikh-gemeenschap, die omwille van religieuze redenen een baard hebben. Het is ontwikkeld vanuit de ziekenhuissector en voor tandartsen die omwille van praktische redenen niet zomaar een Versaflosysteem met helm kunnen gebruiken (zoals ook in het wetenschappelijk artikel (*) aangehaald). Het gaat dus om een vrij specifieke sector en is ontwikkeld voor een specifieke doelgroep.
De AD TWW aanvaard het gebruik van deze techniek niet bij het gebruik van nauw aansluitende ademhalingsbescherming. Hiervoor kunnen verschillende redenen aangehaald te worden:
De gepubliceerde studies hierrond leveren slechts beperkt bewijs dat een goede afsluiting tegen het gezicht wordt bereikt en behouden blijft, of dat de afsluiting en bescherming voorspelbaar en betrouwbaar is waarbij de werknemer hierdoor voldoende wordt beschermd.
De techniek zelf is in tegenspraak met de bepalingen van de internationale norm (ISO 16975-3:2017 Ademhalingsbeschermingsmiddelen – Selectie, gebruik en onderhoud), waarin in deel 3: ‘Procedures voor het testen van de pasvorm’ staat: “6.3.2 Vreemde voorwerpen – Er mag geen pasvormtest worden uitgevoerd als er vreemde voorwerpen of stoffen aanwezig zijn tussen het afdichtingsvlak van het ademhalingsmasker en het gezicht of de hals”;
De techniek is ook in strijd met de gebruiksaanwijzingen van de fabrikanten van nauwaansluitende maskers met betrekking tot de goede aansluiting.
Het ‘National Institute of Safety & Health’ (NIOSH) en de ‘Health & Safety Executive’ (HSE) uit het VK bevelen deze praktijk ook niet aan.
(*)Under-mask beard cover (Singh Thattha technique) for donning respirator masks in COVID-19 patient care
R. Singh a, *, H.S. Safri a, S. Singh b, B.S. Ubhi c, G. Singh c, G.S. Alg d, G. Randhawa e, S. Gill a
Regelgeving
Codex - Boek VI - Titel 3 – Asbest (PDF, 342.63 KB)
```

### wellbeing-at-work-code-2017 p-fa52c603c05858f286806d95 (context by lk-37e05099-5ccf-4cee-a993-812a10e64afe)

```text
Art. VI.3-36. V��r elke werkzaamheid waarbij de werknemers tijdens hun werk worden blootgesteld aan asbest krijgen deze werknemers en het Comit� de gepaste voorlichting over :
1� de mogelijke risico's voor de gezondheid van blootstelling aan asbest;
2� de grenswaarde en de noodzaak van toezicht op het asbestgehalte in de lucht;
3� de voorschriften betreffende hygi�nische maatregelen, met inbegrip van het rookverbod;
4� de te nemen voorzorgsmaatregelen voor het dragen en gebruiken van beschermingsmiddelen en -kledij;
5� de bijzondere voorzorgsmaatregelen om de blootstelling aan asbest zo laag mogelijk te houden.
Ingeval van werkzaamheden uitgevoerd op tijdelijke of mobiele bouwplaatsen, wordt het Comit� regelmatig ingelicht.
Afdeling 5. - Opleiding van de werknemers
```

### wellbeing-at-work-code-2017 p-c91c062c823529c83049891d (cited by lk-37e05099-5ccf-4cee-a993-812a10e64afe, lk-dae08f54-571d-4a42-8892-524f066133cd)

```text
Art. VI.3-37.[1 � 1. Onverminderd de toepassing van de specifieke bepalingen van de artikelen VI.3-67 tot VI.3-72, verschaft de werkgever een passende theoretische en praktische opleiding aan alle werknemers die aan asbest worden of kunnen worden blootgesteld.
Deze opleiding wordt verstrekt voorafgaand aan de eerste mogelijke blootstelling en vervolgens jaarlijks, alsook wanneer aanvullende opleidingsbehoeften worden vastgesteld. De preventieadviseur-arbeidsarts en het Comit� geven een voorafgaand advies over het opleidingsprogramma en zijn uitvoering.
De duur van deze opleiding wordt afgestemd op de taken van de betrokken werknemers.
� 2. De inhoud van deze opleiding is voor de werknemers gemakkelijk te begrijpen. Zij wordt afgestemd op de kenmerken van het beroep van de werknemers en de specifieke taken en werkmethoden die met het beroep gepaard gaan. Zij verschaft hun de nodige actuele kennis en vaardigheden inzake preventie en veiligheid, met name met betrekking tot:
1� de eigenschappen van asbest en de effecten van asbest op de gezondheid bij blootstelling aan asbest, met inbegrip van het synergetische effect van roken;
2� de soorten producten of materialen die asbest kunnen bevatten en hun aanwending in installaties en gebouwen;
3� de handelingen die zouden kunnen leiden tot blootstelling aan asbest en het belang van preventieve controles om zulke blootstelling tot een minimum te beperken;
4� de vereisten en voorschriften inzake het gezondheidstoezicht;
5� de veilige werkmethoden, beschermingsmiddelen en meettechnieken;
6� het dragen en gebruiken van PBM met inbegrip van de rol, de keuze, de beperkingen, het juiste gebruik en praktische kennis ervan, met bijzondere aandacht voor ademhalingstoestellen;
7� de noodprocedures, met inbegrip van eerste hulp op de bouwplaats;
8� de ontsmettingsprocedures;
9� de verwijdering van afvalstoffen;
10� de reglementering inzake de bescherming van werknemers tegen de blootstelling aan asbest.
� 3. Deze opleiding wordt gegeven door een lesgever met aantoonbare actuele kennis van en praktijkervaring met de beroepsblootstelling aan asbest ingevolge de werkzaamheden van de werknemers waarvoor de opleiding bedoeld is.
Het gebruikte les- en cursusmateriaal, en de documentatie die aantoont dat de lesgever voldoet aan deze voorwaarden, worden ter beschikking gehouden van de met het toezicht belaste ambtenaar.
� 4. Iedere werknemer die de opleiding heeft gevolgd, krijgt een bewijs van deelname waarop de datum, duur, taal en inhoud van de opleiding worden vermeld, evenals de naam en kwalificatie van de lesgever.]1
----------
(1)<KB 2025-12-19/29, art. 19, 033; Inwerkingtreding : 22-12-2025>
Afdeling 6. - Algemene technische preventiemaatregelen
```

### wellbeing-at-work-code-2017 p-9bc0a7bc684cb62744262ee8 (cited by lk-37e05099-5ccf-4cee-a993-812a10e64afe, lk-dae08f54-571d-4a42-8892-524f066133cd)

```text
Art. VI.3-38.� 1. [2 Onder voorbehoud van de toepassing van boek VI, titel 2, wordt bij alle werkzaamheden waarbij werknemers tijdens hun werk worden blootgesteld aan asbest, de blootstelling van werknemers aan stof afkomstig van asbest of asbesthoudende materialen op de arbeidsplaats tot een minimum beperkt en wordt zij in ieder geval zo laag gehouden als technisch mogelijk is onder de grenswaarde bedoeld in artikel VI.3-2, 4�.]2
De werkgever neemt hiertoe de volgende maatregelen :
a) v��r aanvang van de werken stelt hij de [1 preventieadviseur-arbeidsarts]1 en de preventieadviseur arbeidsveiligheid hiervan op de hoogte;
b) [2 het aantal werknemers dat aan asbeststof wordt of kan worden blootgesteld, wordt zo klein mogelijk gehouden;]2
c) [2 de werkproc�d�s zijn zo ingericht dat er geen asbeststof vrijkomt of, indien dat onmogelijk is, dat wordt vermeden dat asbeststof vrijkomt in de lucht, door middel van maatregelen zoals:
- de onderdrukking van asbeststof;
- de afzuiging van asbeststof bij de bron;
- het continu laten neerslaan van in de lucht zwevende asbestvezels;]2
d) enkel handwerktuigen en mechanische werktuigen met lage snelheid die enkel grof stof of snijdsels doen ontstaan, mogen gebruikt worden;
e) alle lokalen en uitrustingen die dienen voor de behandeling van asbest of die met asbest of asbesthoudend materiaal in contact komen, kunnen en worden doeltreffend en regelmatig gereinigd en onderhouden;
f) asbest en materialen waaruit asbestvezels vrijkomen of stof dat asbest bevat, worden opgeborgen en vervoerd in daartoe geschikte gesloten verpakkingen die voldoende bestand zijn tegen stoten en scheuren en gekenmerkt overeenkomstig de bepalingen van de bijlage bij het koninklijk besluit van 23 oktober 2001;
[2 g) de werknemers ondergaan een passende ontsmettingsprocedure;
h) bij werkzaamheden in gesloten ruimten wordt adequate bescherming gewaarborgd;]2
� 2. V��r de aanvang van de werken stelt de werkgever de procedures vast om het afval te verwijderen.
Er worden maatregelen genomen om te beletten dat asbestafval zou gemengd worden met ander bouw- en sloopafval.
De afvalstoffen worden zo spoedig mogelijk verzameld, verpakt volgens de bepalingen van � 1, tweede lid, f) en van de arbeidsplaats weggevoerd.
De in deze paragraaf bedoelde afvalstoffen worden vervolgens behandeld overeenkomstig de in het betrokken Gewest geldende bepalingen.
� 3. Tenzij uit de resultaten van de risicoanalyse blijkt dat het niet noodzakelijk is, neemt de werkgever bovendien de volgende maatregelen :
a) de plaatsen waar de werken worden uitgevoerd, worden, volgens de bepalingen van artikel VI.2-6, afgebakend en gesignaleerd met borden die het gevaar van asbest aanduiden en de gevolgen die het voor de gezondheid kan hebben;
b) enkel de werknemers die ze voor hun werk of hun functie moeten betreden, hebben toegang tot deze plaatsen;
```

### fps-employment-posting-sheet-pc124-en p-978a8636a5bbd65fa3ba785a (context by lk-506b6c2c-6180-44c1-8489-fe60bf28ba48)

```text
Art. 2. For work within the confines of petrochemical installations in operation, an indexed wage
supplement shall be paid. This wage supplement is fixed per 1 October 2001 at 0.466 EUR per hour.
```

### fps-employment-posting-sheet-pc124-en p-c4d553fb5bbca9df40fa5cb1 (cited by lk-506b6c2c-6180-44c1-8489-fe60bf28ba48)

```text
Art. 3. This additional salary is only granted for the time spent on work performed on the places
concerned.
2.2.9.2 Entry into force
Art.4. This CLA comes into effect on 1 April 1990 and is concluded for an indefinite period.
3 Reimbursement of Travel, Board and Lodging
expenses
As from 30 July 2020, the allowances will have to be paid to posted workers only under the conditions
mentioned in Article 5, paragraph 1, subparagraph 2, of the Act of 5 March 2002 concerning the
working, remuneration and employment conditions in case of posting of workers in Belgium and the
monitoring thereof. In other words, they will only have to be paid when the posted workers have to
move to or from their usual workplace in Belgium, or when they are temporarily sent by their employer
from that workplace to another workplace).
On the other hand, they may not apply to travel between the country of origin and the workplace in
Belgium.
3.1 Boarding and housing costs
CLA of 12 June 2014 (123026) (R.D.21/04/2015 - B.O.G. 08/05/2015)
indexed housing allowance: EURO 16.95 (10/2026)
indexed boarding reimbursement: EURO 35.48 (10/ 2026)
3.1.1 Boarding and housing
```

### fps-employment-posting-sheet-pc124-en p-251ed14753465ac73626eff0 (context by lk-506b6c2c-6180-44c1-8489-fe60bf28ba48)

```text
Art. 4. When the blue collar worker is employed on a building site that is far away from his place of
residence and returning home daily is impossible, the employer shall provide him proper boarding and
housing.
```

### fps-employment-posting-sheet-pc124-fr p-a51072880fcf1d19696f7960 (context by lk-506b6c2c-6180-44c1-8489-fe60bf28ba48)

```text
Art. 3. Ce supplément de salaire n’est octroyé que pour le temps consacré aux travaux exécutés sur
les lieux concernés.
2.2.9.2 Entrée en vigueur
```

### fps-employment-posting-sheet-pc124-fr p-ac99cfdccdfe9ea8d0499e3b (cited by lk-506b6c2c-6180-44c1-8489-fe60bf28ba48)

```text
Art. 4. Cette CCT entre en vigueur le 1er avril 1990 et est conclue pour une durée indéterminée.
3 Remboursement des dépenses de Voyage, de
Logement et de Nourriture
A partir du 30 juillet 2020, les indemnités devront être payées aux travailleurs détachés uniquement
dans les conditions mentionnées par l’article 5, paragraphe 1 er, alinéa 2, de la loi du 5 mars 2002
concernant les conditions de travail, de rémunération et d’emploi en cas de détachement de
travailleurs en Belgique et le respect de celles-ci. Autrement dit, elles ne devront être payées
que lorsque les travailleurs détachés doivent se déplacer vers ou depuis leur lieu de travail habituel en
CP 124 24
Dernière adaptation: 13/10/2026
Belgique, ou lorsqu’ils sont temporairement envoyés par leur employeur de ce lieu de travail vers un
autre lieu de travail).
Elles ne pourront par contre pas s’appliquer aux déplacements effectués entre le pays d’origine et le
lieu de travail en Belgique.
3.1 Nourriture et logement
CCT du 12 juin 2014 (123026) (A.R. 21/04/2015 - M.B. 08/05/2015)
Indemnité de logement indexée : 16,95 EUR (10/2026)
Indemnité de nourriture indexée: 35,48 EUR (10/2026)
3.1.1 Logement et nourriture
```

### fps-employment-posting-sheet-pc124-fr p-b34c658e79da1f0b87cb66b1 (context by lk-506b6c2c-6180-44c1-8489-fe60bf28ba48)

```text
Art. 4. Lorsque l'ouvrier est occupé sur un lieu de travail situé à une telle distance de son domicile qu'il
ne peut rentrer journellement chez lui, l'employeur est tenu de lui fournir un logis et une nourriture
convenables
```

### posting-act-2002 p-d82efe54064af5d9954df742 (context by lk-506b6c2c-6180-44c1-8489-fe60bf28ba48)

```text
Art. 4.[1 Deze wet is niet van toepassing op :
1° het varend personeel van de koopvaardij en op hun werkgevers;
2° op de bestuurder die bilaterale vervoersactiviteiten met betrekking tot goederenvervoer verricht en op zijn werkgever;
3° op de bestuurder die een bilaterale vervoersactiviteit met betrekking tot goederenvervoer verricht en daarnaast één laad- en/of losactiviteit verricht in het of de landen die hij doorkruist, op voorwaarde dat deze bestuurder de goederen niet laadt en lost in hetzelfde land, en op zijn werkgever.
Vanaf de datum vanaf dewelke slimme tachografen verplicht moeten worden ingebouwd in de voertuigen die voor het eerst worden geregistreerd in een lidstaat, overeenkomstig de Verordening (EU) nr. 165/2014, geldt deze uitsluiting enkel voor de bestuurder die gebruik maakt van dergelijke voertuigen waarin slimme tachografen zijn aangesloten, overeenkomstig de artikelen 8, 9 en 10 van die Verordening, en op zijn werkgever;
4° op de bestuurder die een bilaterale vervoersactiviteit met betrekking tot goederenvervoer verricht naar het land van vestiging van de werkgever en daarnaast ten hoogste twee laad- en/of losactiviteiten verricht in de landen die hij doorkruist op voorwaarde, enerzijds, dat de bestuurder de goederen niet zowel laadt als lost in hetzelfde land en, anderzijds, dat die bilaterale vervoersactiviteit werd voorafgegaan door een in het land van vestiging van de werkgever aangevangen vervoersactiviteit waarbij geen extra activiteit werd verricht, en op zijn werkgever.
Vanaf de datum vanaf dewelke slimme tachografen verplicht moeten worden ingebouwd in de voertuigen die voor het eerst worden geregistreerd in een lidstaat overeenkomstig de Verordening (EU) nr. 165/2014, geldt deze uitsluiting enkel voor de bestuurder die gebruik maakt van dergelijke voertuigen waarin slimme tachografen zijn aangesloten, overeenkomstig de artikelen 8, 9 en 10 van die Verordening, en op zijn werkgever;
5° op de bestuurder die in België het begin- of eindtraject doet van gecombineerd vervoer, indien het wegtraject op zich bestaat uit bilaterale vervoersactiviteiten met betrekking tot goederenvervoer, en op zijn werkgever;
6° op de bestuurder die in het kader van activiteiten in de sector van het wegvervoer bilaterale vervoersactiviteiten in het personenvervoer verricht, en op zijn werkgever wanneer dergelijke vervoersactiviteit voor de bestuurder bestaat uit :
- het meenemen van passagiers uit het land van vestiging van de werkgever en hen afzetten in België;
- het meenemen van passagiers uit België en hen afzetten in het land van vestiging van de werkgever;
- het meenemen en afzetten van passagiers in het land waar de werkgever is gevestigd om plaatselijke excursies uit te voeren in België, overeenkomstig Verordening (EG) nr. 1073/2009;
7° op de bestuurder die, in het kader van activiteiten in de sector van het wegvervoer, bilaterale vervoersactiviteiten in het personenvervoer verricht, in de zin van de bepaling onder 6° en die eenmaal passagiers laat in- en/of uitstappen in de landen die hij doorkruist, mits de bestuurder geen personenvervoersdiensten tussen twee locaties binnen het doorkruiste land aanbiedt, en op zijn werkgever. Hetzelfde geldt voor de terugrit.
Vanaf de datum vanaf dewelke slimme tachografen verplicht moeten worden ingebouwd in de voertuigen die voor het eerst worden geregistreerd in een lidstaat, overeenkomstig de Verordening (EU) nr. 165/2014, geldt deze uitsluiting enkel voor de bestuurder die gebruik maakt van dergelijke voertuigen waarin slimme tachografen zijn aangesloten, overeenkomstig de artikelen 8, 9 en 10 van die Verordening, en op zijn werkgever;
8° op de bestuurder die in het kader van activiteiten in de sector van het wegvervoer, het Belgisch grondgebied enkel doorkruist, zonder dat er vracht wordt geladen of gelost en zonder dat er passagiers in- of uitstappen, en op zijn werkgever.]1
----------
(1)<W 2022-06-19/01, art. 7, 006; Inwerkingtreding : 11-07-2022>
HOOFDSTUK II. - Toepasselijke regels in geval van [1 detachering]1 van werknemers in België.
----------
(1)<W 2020-06-12/05, art. 5, 005; Inwerkingtreding : 30-07-2020>
```

### posting-act-2002 p-0dce7d590b38522112e11886 (cited by lk-506b6c2c-6180-44c1-8489-fe60bf28ba48)

```text
Art. 5.[1 § 1. De werkgever die in België een gedetacheerde werknemer tewerkstelt, is ertoe gehouden, voor de arbeidsprestaties die er worden verricht, de arbeids-, loon- en tewerkstellingsvoorwaarden na te leven die bepaald worden door wettelijke en bestuursrechtelijke bepalingen die strafrechtelijk beteugeld worden, alsook door conventionele bepalingen die door de Koning algemeen verbindend verklaard zijn overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
In afwijking van het eerste lid worden de conventionele bepalingen die algemeen verbindend verklaard zijn door de Koning overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités en die voorzien in de betaling van toeslagen of een vergoeding van uitgaven voor reis-, maaltijd- en verblijfkosten voor werknemers die beroepshalve van huis zijn, slechts beschouwd als arbeids-, loon- en tewerkstellingsvoorwaarden in zoverre zij betrekking hebben op de reis-, maaltijd- en verblijfkosten die gedetacheerde werknemers maken wanneer zij moeten reizen van en naar hun gewone werkplaats in België, of wanneer zij door hun werkgever tijdelijk vanuit die gewone werkplaats naar een andere werkplaats worden gezonden.
In afwijking van het eerste lid worden de conventionele bepalingen die door de Koning algemeen verbindend verklaard zijn overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités en voorzien in bijdragen aan aanvullende pensioenregelingen, niet beschouwd als arbeids-, loon- en tewerkstellingsvoorwaarden.
Onverminderd het tweede en derde lid kan de Koning andere maatregelen treffen met betrekking tot de in het eerste lid bedoelde arbeids-, loon- en tewerkstellingsvoorwaarden, voor zover het maatregelen van openbare orde betreft.
§ 2. Wanneer de daadwerkelijke duur van de detachering in België twaalf maanden overschrijdt, moet de werkgever, voor wat de arbeidsprestaties betreft die na deze twaalf maanden worden gepresteerd, vanaf 30 juli 2020 de arbeids-, loon- en tewerkstellingsvoorwaarden naleven die zijn neergelegd in:
- de wettelijke en bestuursrechtelijke bepalingen, met uitzondering van de bepalingen over de procedures, formaliteiten en voorwaarden van de sluiting en de beëindiging van de arbeidsovereenkomst met inbegrip van het concurrentiebeding, en
- de conventionele bepalingen die algemeen verbindend verklaard zijn door de Koning overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, met uitzondering van, enerzijds, de bepalingen over de procedures, de formaliteiten en de voorwaarden van de sluiting en de beëindiging van de arbeidsovereenkomst, met inbegrip van het concurrentiebeding en, anderzijds, de bepalingen die voorzien in bijdragen aan aanvullende pensioenregelingen.
Voor de toepassing van het eerste lid moet men, indien de werkgever een gedetacheerde werknemer vervangt door een andere gedetacheerde werknemer, die op dezelfde plaats dezelfde taak uitvoert, voor de duur van de tewerkstelling van de vervangende werknemer de tewerkstellingsperiodes in België van elke afzonderlijke, betrokken gedetacheerde werknemer bij elkaar optellen.
Om te bepalen of de in het tweede lid bedoelde gedetacheerde werknemer daadwerkelijk dezelfde taak uitvoert op dezelfde plaats als de gedetacheerde werknemer die hij vervangt, wordt er onder andere rekening gehouden met de aard van de te verrichten diensten, de uit te voeren werkzaamheden en het adres of de adressen van de plaats van tewerkstelling.
Het eerste lid is niet van toepassing op een bijkomende periode van zes maanden die begint te lopen op de eerste dag van de dertiende maand van de detachering zoals bedoeld in het eerste lid, voor zover de werkgever van de gedetacheerde werknemer of zijn lasthebber, binnen de termijnen voorzien in het vijfde lid, een gemotiveerde kennisgeving verstrekt aan de door de koning aangewezen ambtenaren.
De kennisgeving, zoals bepaald in het vierde lid moet worden gedaan:
- voor het einde van de twaalfde maand van de tewerkstelling van de gedetacheerde werknemer, of
- op 30 juli 2020, in het geval dat de detachering op die datum reeds langer dan twaalf maanden duurt, maar nog geen achttien maanden.
De Koning bepaalt de wijze van mededeling en de gegevens die moeten worden opgenomen in de kennisgeving, zoals bedoeld in het vierde lid.
[2 Met het oog op de toepassing van het eerste lid wordt de detachering, in geval van tewerkstelling van een bestuurder door een werkgever in het kader van activiteiten in de sector van het wegvervoer, geacht te zijn beëindigd wanneer de bestuurder bij het verrichten van het internationaal vervoer van goederen of personen het Belgisch grondgebied verlaat. Deze detacheringsperiode wordt niet gecumuleerd met eerdere detacheringsperiodes in het kader van dergelijke internationale activiteiten van dezelfde bestuurder of van de bestuurder die hij vervangt.]2
§ 3. Onder loonvoorwaarden, zoals bedoeld in paragrafen 1 en 2 wordt verstaan: de lonen, voordelen en vergoedingen die verschuldigd zijn krachtens wettelijke en bestuursrechtelijke bepalingen die strafrechtelijk gesanctioneerd worden, alsook door conventionele bepalingen die door de Koning overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités algemeen verbindend zijn verklaard, met uitzondering van bijdragen aan aanvullende pensioenregelingen.]1
----------
(1)<W 2020-06-12/05, art. 6, 005; Inwerkingtreding : 30-07-2020>
(2)<W 2022-06-19/01, art. 8, 006; Inwerkingtreding : 11-07-2022>
```

### posting-act-2002 p-d9cee5c8d2c750c3d3a3215f (context by lk-506b6c2c-6180-44c1-8489-fe60bf28ba48)

```text
Art. 6. § 1. In geval van werkzaamheden met het oog op de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaken van een overeenkomst voor de levering van goederen, die noodzakelijk zijn voor het in werking stellen van het geleverde goed en uitgevoerd worden door gekwalificeerde en/of gespecialiseerde werknemers van de leverende onderneming, is artikel 5 niet van toepassing, voor wat de loonvoorwaarden en de reglementering inzake jaarlijkse vakantie betreft, wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt.
§ 2. Paragraaf 1 is niet van toepassing op de door de Koning bepaalde activiteiten in de bouwsector.
```

### joint-committee-pc124-royal-decree-1975 p-87150b8ed5571b7e039a88b9 (context by lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 1975030401
Naar boven
Naar boven
```

### joint-committee-pc124-royal-decree-1975 p-0a9019546cbeccacc75dc80f (cited by lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4)

```text
Titel
1975030401
4 MAART 1975. - Koninklijk besluit tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan. (NOTA : Raadpleging van vroegere versies vanaf 16-10-1987 en tekstbijwerking tot 21-08-2014)
Publicatie: 19 april 1975
Nummer: 1975030401
bladzijde: 4844
Dossiernummer: 1975-03-04/01
Inwerkingtreding : 29 april 1975
6 gearchiveerde versies
4 uitvoeringbesluiten
```

### joint-committee-pc124-royal-decree-1975 p-2fe60992d7820e45523daae8 (context by lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4)

```text
Inhoudstafel
```

### holiday-illness-act-2023-07-17 p-07285b1e31ec79ee3ef1dbf7 (context by lk-6fc5fae8-b5e7-45e8-af87-c1b9d86b8a94, lk-7e293d99-5592-4fee-b8ea-f24ea75483a6, lk-86541588-24e4-4a89-8af1-bf61d911611e)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
```

### holiday-illness-act-2023-07-17 p-cecfbf768664ea7e02bb2cce (cited by lk-6fc5fae8-b5e7-45e8-af87-c1b9d86b8a94, lk-7e293d99-5592-4fee-b8ea-f24ea75483a6, lk-86541588-24e4-4a89-8af1-bf61d911611e)

```text
Art. 2. In de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten wordt een artikel 31/2 ingevoegd, luidende:
"Art. 31/2. Wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie, brengt de werknemer zijn werkgever onmiddellijk op de hoogte van zijn verblijfsadres indien hij zich niet op zijn thuisadres bevindt en legt hij, in afwijking van artikel 31, § 2, tweede lid, en § 2/1, steeds een geneeskundig getuigschrift voor aan de werkgever. Het geneeskundig getuigschrift maakt melding van de arbeidsongeschiktheid, alsmede van de waarschijnlijke duur ervan, en of de werknemer zich met het oog op de controle al dan niet naar een andere plaats mag begeven. In geval van overmacht maakt de werknemer het geneeskundig getuigschrift over binnen een redelijke termijn.
Voor de dagen van arbeidsongeschiktheid die samenvallen met een periode van jaarlijkse vakantie als bedoeld in het eerste lid, heeft de werknemer ten laste van zijn werkgever recht op zijn normale loon overeenkomstig de artikelen 52, 70, 71 en 112.
Uiterlijk op het moment dat hij het geneeskundig getuigschrift bedoeld in het eerste lid voorlegt overeenkomstig artikel 31, § 2, derde lid, deelt de werknemer die gebruik wenst te maken van zijn recht op behoud van zijn vakantiedagen vanaf het einde van de periode van arbeidsongeschiktheid, deze vraag aan de werkgever mee, onverminderd zijn recht op behoud van zijn vakantiedagen die samenvallen met deze arbeidsongeschiktheid, zoals bepaald in het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers.
De Koning kan, na advies van de Nationale Arbeidsraad, een specifiek model van geneeskundig getuigschrift vaststellen voor de arbeidsongeschiktheid die zich voordoet tijdens een periode van jaarlijkse vakantie. Het gebruik van dit specifiek model van geneeskundig getuigschrift is facultatief.".
```

### holiday-illness-act-2023-07-17 p-d039277dbb8ac7ede8c0d711 (cited by lk-6fc5fae8-b5e7-45e8-af87-c1b9d86b8a94, lk-7e293d99-5592-4fee-b8ea-f24ea75483a6, lk-86541588-24e4-4a89-8af1-bf61d911611e)

```text
Art. 3. Artikel 6, § 1, 10°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, vervangen bij de wet van 12 augustus 2000, wordt aangevuld met een punt c), luidende:
"c) de door de werknemer na te leven formaliteiten wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie, die worden bepaald in artikel 31/2 van de 3 juli 1978 betreffende de arbeidsovereenkomsten;".
```

### holiday-illness-act-2023-07-17 p-13b3ee9b922644fe100e0683 (context by lk-6fc5fae8-b5e7-45e8-af87-c1b9d86b8a94, lk-7e293d99-5592-4fee-b8ea-f24ea75483a6, lk-86541588-24e4-4a89-8af1-bf61d911611e)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2023071708
Naar boven
Naar boven
```

### holiday-illness-act-2023-07-17 p-422a4e9c2d6aad2ddaeefb01 (cited by lk-6fc5fae8-b5e7-45e8-af87-c1b9d86b8a94, lk-7e293d99-5592-4fee-b8ea-f24ea75483a6, lk-86541588-24e4-4a89-8af1-bf61d911611e)

```text
Titel
2023203842
17 JULI 2023. - Wet tot wijziging van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de wet van 8 april 1965 tot instelling van de arbeidsreglementen met betrekking tot de samenloop van jaarlijkse vakantie en arbeidsongeschiktheid
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 31 juli 2023
Nummer: 2023203842
bladzijde: 64172
Dossiernummer: 2023-07-17/08
Inwerkingtreding : 1 januari 2024
Deze tekst heeft de volgende teksten gewijzigd:
1965040816 1978070303
```

### holiday-illness-act-2023-07-17 p-f1513e3c877b59dd9a8f63b0 (context by lk-6fc5fae8-b5e7-45e8-af87-c1b9d86b8a94, lk-7e293d99-5592-4fee-b8ea-f24ea75483a6, lk-86541588-24e4-4a89-8af1-bf61d911611e)

```text
Inhoudstafel
```

### holiday-illness-act-2023-07-17 p-98fad5db12597ff6fceb89fd (context by lk-7e293d99-5592-4fee-b8ea-f24ea75483a6)

```text
Art. 4. Artikel 14 van dezelfde wet, laatstelijk gewijzigd bij de wet van 7 oktober 2022, wordt aangevuld met een bepaling onder 3°, luidende:
"3° in geval van invoeging of wijziging van de in artikel 6, § 1, 10°, c) bedoelde vermelding in het arbeidsreglement.".
```

### holiday-illness-act-2023-07-17 p-a11a4cc80c07e2a1b8a973d7 (context by lk-7e293d99-5592-4fee-b8ea-f24ea75483a6)

```text
Art. 5. Deze wet zal twee jaar na de inwerkingtreding ervan worden geëvalueerd door de Nationale Arbeidsraad. Die evaluatie zal aan de Kamer van volksvertegenwoordigers worden bezorgd.
```

### holiday-illness-act-2023-07-17 p-4fe06a836c213e4ab490f716 (cited by lk-7e293d99-5592-4fee-b8ea-f24ea75483a6)

```text
Art. 6. Deze wet treedt in werking op 1 januari 2024.
```

### holiday-illness-act-2023-07-17 p-59fde3d83431dcf34e4eb767 (context by lk-7e293d99-5592-4fee-b8ea-f24ea75483a6)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be): Stukken: Doc 55 3370/ (2022/2023): 001: Wetsontwerp. 002 en 003: Amendementen. 004: Verslag. 005: Tekst aangenomen door de commissie. 006: Tekst aangenomen door de plenaire vergadering en aan de Koning ter bekrachtiging voorgelegd. Integraal verslag: 13 juli 2023
```

### fps-employment-posting-sheet-pc124-en p-0f3516436078da9655d7fa8a (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 14. The sectorial regulation of flexible working week is an alternative to the scheme organized by
Art.20bis of the labour Act of 16 March 1971.
4.4.4.2.2 Subsection 2. Additional hours
```

### fps-employment-posting-sheet-pc124-en p-8f994aea36f0b3fb7f786498 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 16. By applying the sectorial regulation of the flexible working week, the employer may adjust the
working week as referred to in Article 8, to the needs of the increasing production by a weekly duration
increase up to 5 hours.
JC 124 28
Latest modification: 13/10/2026
The week credit of additional hours referred to in paragraph 1 shall be used in the course of Monday
to Friday, extending the working hours up to 1 hour per day as compared to the daily working hours
provided for in the work rules.
```

### fps-employment-posting-sheet-pc124-en p-da3dbf7067a2ca7d7b5ae579 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 17. § 1. Compliance with the weekly duration referred to in Article 8 shall be done by granting full
paid rest days.
4.4.5 10 hours a day
4.4.5.1 Principles
```

### fps-employment-posting-sheet-pc124-en p-9f688e26c6ad8890ce8c5ea4 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 29. By applying the sectorial regulation of 10 hours per day, the employer may adjust the working
week referred to in Article 8 to the needs of production by increasing or reducing the maximum weekly
working time by 10 hours.
4.4.5.2 The additional hours.
```

### fps-employment-posting-sheet-pc124-en p-b44440f33bf8ec0b7fe32e8f (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 48. The average working week of 40 hours shall be observed over a continuous period of 12
months.
The employer determines the beginning and end of this period in his application deed, if he fails to do
so, the period is determined from 1 April to 31 March of the following year.
```

### fps-employment-posting-sheet-pc124-en p-719be04aa876464aca2df40d (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 49. The additional hours of the week credit referred to in Art.16 or Art.30 shall be paid at the
normal rate of the hourly wage of the worker concerned.
The wage for these additional hours will be paid at the moment the full rest days are granted.
4.4.7 Other work regimes
```

### fps-employment-posting-sheet-pc124-en p-aa030808effcd61b2fe65905 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 53. The weekly working hours specified in Article 8 should be spread over the 6 days of the week
according to an agreement between the employer and the Trade Union delegation in the following
cases:
• Work undergoing the influence of the tides;
• Work which, because of its special nature, is subject to interruptions of varying duration;
JC 124 29
Latest modification: 13/10/2026
• Work carried out by specialized teams for the maintenance and repair of company equipment.
In the absence of a Trade Union delegation, the spreading referred to in paragraph 1 shall be done
according to an agreement between the employer and the blue collar worker.
```

### fps-employment-posting-sheet-pc124-en p-dac06528176c6ee3041c7ed8 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 12. This Agreement does not change the free choice of the companies to apply the general regime
of the flexible working week, as organized by the provisions of art.20bis of the Labour Act of 16 March
1971.
4.4.4.2 Sectorial regulation
4.4.4.2.1 Subsection 1. Principle
```

### pc124-cao-2005-12-22-working-time p-8afbcd50ed5009305b0cc396 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
artikel 3 van de collectieve arbeidsovereenkomst de la convention collective de travail du 29
van 29 september 2005 ter uitvoering van artikel septembre 2005 portant exécution de l'article 26bis
26bis van de arbeidswet van 16 maart 1971. de la loi du 16 mars 1971 sur le travail.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Onderafdelinci 3. ToepassinQsvoorwaarden Sous-section 3. Conditions d'application du régime
```

### pc124-cao-2005-12-22-working-time p-cf2f751f43d0143cd8c7a445 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 20. Het sectoraal stelsel van de flexibele Article 20. Le régime sectoriel de la semaine de
werkweek is van toepassing in de ondernemingen travail flexible est applicable dans les entreprises
bedoeld in artikel 1, nadat de werkgever tôt de visées à l'article 1 e r , après que l'employeur ait
sectorale regeling is toegetreden volgens de pro- adhéré au régime sectoriel conformément aux
cédures en regels van hoofdstuk 6. procédures et modalités déterminées par le
chapitre 6.
```

### pc124-cao-2005-12-22-working-time p-754ec217d2a1f4ba5a2c3ba9 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 21. De toetreding tôt de sectorale regeling Article 21. L'adhésion du régime sectoriel de la
van de flexibele arbeidsweek houdt in dat de semaine de travail flexible comporte l'engagement
werkgever er zich toe verbindt de contrôle- de l'employeur de respecter les procédures de
procédures op de compensatie van het bij artikel contrôle de la compensation du crédit d'heures
16 bedoelde urenkrediet en de toekenning van het visé à l'article 16 et de l'octroi de l'avantage
bij artikel 24 bedoelde specifiek voordeel, na te spécifique visé à l'article 24.
leven.
Onderafdelinq 4. Regels voor het toezicht op de Sous-section 4. Modalités de contrôle de la
compensatie van de biikomende uren compensation des heures complémentaires
```

### pc124-cao-2005-12-22-working-time p-b0d2593af847ed46c9083ad6 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 3. De andere ondernemingen gebruiken het ad § 3. Les autres entreprises utilisent le formulaire
hoc-toetredingsformulier met het opschrift "collec- d'adhésion ad hoc intitulé "convention collective
tieve toetredingsovereenkomst" d'adhésion
```

### pc124-cao-2005-12-22-working-time p-d5ababe5f83bce3283636483 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 4. De werkgever voegt bij zijn toetredings- § 4. L'employeur joint à son formulaire d'adhésion
formulier een document dat de verschillende uur- un document comportant les différents horaires de
roosters bevat die in toepassing van de sectorale travail susceptibles d'être appliqués dans
regeling van de flexibele arbeidsweek in de onder- l'entreprise.
neming kunnen worden toegepast.
```

### pc124-cao-2005-12-22-working-time p-8c773676840b4835506e28fe (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 42. § 1. In de ondernemingen bedoeld bij Article 42. § 1 e r . Pour les entreprises visées à
```

### pc124-cao-2005-12-22-working-time p-d4115ea9d46aa56f7158a392 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 3. De bevoegdheid van het Beperkt Comité is § 3. La compétence du Comité restreint est
strikt beperkt tôt het nazicht van de conformiteit strictement limitée à la vérification de la conformité
van de toetredingsovereenkomsten en -akten met des actes et des conventions d'adhésion aux
de bepalingen van deze overeenkomst. dispositions de cette convention.
```

### pc124-cao-2005-12-22-working-time p-a69b4039acd31f4d4a276269 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 46. De Voorzitter van het Paritair comité Article 46. Le président de la Commission paritaire
brengt de werkgever binnen 8 dagen op de hoogte informe l'employeur dans les 8 jours de la décision
van de beslissing van het beperkt comité. arrêtée par le Comité restreint.
Indien binnen de in artikel 45 bedoelde termijn A défaut d'une décision dans le délai visé à l'article
geen beslissing wordt genomen, wordt de toetre- 45, la convention d'adhésion ou l'acte d'adhésion
dingsovereenkomst of -akte als goedgekeurd be- est considéré comme ayant été approuvé.
schouwd.
In geval van een gemotiveerde weigering tôt goed- En cas de refus motivé d'approbation dans le délai
keuring binnen de in artikel 45 bedoelde termijn, visé à l'article 45, la convention ou l'acte d'adhé-
kan de toetredingsovereenkomst of -akte niet wor- sion ne peuvent être considérés comme ayant été
den beschouwd als opgesteld in uitvoering van établis en exécution de cette convention.
huidige overeenkomst.
Onderafdelina 3 Uitvoehna Sous-section 3. Mise en oeuvre
```

### pc124-cao-2005-12-22-working-time p-a3dc2c4bcb7313d4faed831d (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 47 § 1. De werkgever voegt de uurroosters Article 47. § 1 e r . L'employeur joint les horaires de
bij zijn arbeidsreglement. Die toevoeging brengt, travail à son règlement de travail. Cet ajout
tijdens de toepassingsduur, van rechtswege de entraîne de plein droit modification du règlement
wijziging van het arbeidsreglement mee. de travail pendant la période d'application.
```

### pc124-cao-2005-12-22-working-time p-b329a3d546e3e5d554a6434c (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 44. Het bestaan van het Beperkt Comité, Article 44. L'existence du Comité restreint, institué
bij artikel 56 van de collectieve arbeidsovereen- au sein de la Commission paritaire de la
komst van *11 mei 1995 betreffende de bevordering construction par l'article 56 de la convention
van de tewerkstelling in 1995-1996 opgericht bin- collective de travail du 11 mai 1995 relative à la
nen het Paritair Comité voor het Bouwbedrijf, wordt promotion de l'emploi en 1995 et 1996, est
voor de geldigheidsduur van deze collectieve ar- prolongée pour la durée de validité de cette
beidsovereenkomst verlengd. Dit Comité beslist convention collective. Ce Comité se prononce sur
over de aanvragen tôt goedkeuring van de toetre- les demandes d'approbation des actes et
dingsakten en -overeenkomsten tôt de sectorale conventions d'adhésion aux régimes sectoriels.
regelingen.
CAO 22/12/2005 12 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-c9193ac3896d8796b5a6f5c2 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 45. § 1. Het Beperkt Comité spreekt zich uit Article 45. § 1 e r . Le Comité restreint se prononce
bij gemotiveerde beslissing. par décision motivée.
Deze beslissing wordt genomen bij eenparigheid Cette décision est prise, à l'unanimité des mem-
van de aanwezige leden, binnen een termijn van bres présents, dans un délai de six semaines à
zes weken vanaf de datum waarop de Voorzitter dater du jour de la réception, par le Président de la
van het Paritair comité het volledige dossier heeft Commission paritaire, du dossier complet tel que
ontvangen, zoals omschreven in paragraaf 2. défini au paragraphe 2.
Op gemotiveerd verzoek van een lid van het Be- Sur demande motivée d'un membre du Comité
perkt Comité, kan de bij lid 1 bedoelde termijn van restreint, le délai de six semaines visé à l'alinéa 1 e '
zes weken met twee weken worden verlengd. De peut être prolongé d'une période de deux semai-
Voorzitter van het Paritair comité brengt de werk- nes. Le Président de la Commission paritaire in-
gever op de hoogte van de verlenging van de ter- forme l'employeur de la prolongation du délai.
mijn.
```

### pc124-cao-2005-12-22-working-time p-13557efdf521117ee6a05f38 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 2. Het dossier is volledig wanneer het aile in § 2. Le dossier est complet lorsqu'il comporte tous
deze overeenkomst vastgestelde documenten en les documents et éléments déterminés par la
elementen bevat. présente convention.
```

### pc124-cao-2005-12-22-working-time p-8f4ee4c3eddcd42a66f77c33 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 14. De sectorale regeling van de flexibele Article 14. Le régime sectoriel de la semaine de
arbeidsweek is een alternatief voor de regeling die travail flexible est une alternative au régime
door artikel 20bis van de arbeidswet van 16 maart organisé par l'article 20bis de la loi du 16 mars
1971 wordt georganiseerd. 1971 sur le travail.
```

### pc124-cao-2005-12-22-working-time p-63d3123d63bc90c984f5ded3 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 15. De toepassing van de sectorale Article 15. L'utilisation du régime sectoriel de la
regeling van de flexibele arbeidsweek impliceert semaine de travail flexible entraîne renonciation,
dat gedurende de toepassingsperiode afstand durant la période d'application, à l'application du
wordt gedaan van de toepassing van de in artikel régime général visé à l'article 12.
12 bedoelde algemene regeling.
Onderafdeling 2 Biikomende uren Sous-section 2. Les heures complémentaires
```

### pc124-cao-2005-12-22-working-time p-48b823c28ee12ee5dd86147b (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 16. Door de toepassing van de sectorale Article 16. L'application du régime sectoriel de la
regeling van de flexibele arbeidsweek mag de semaine de travail flexible permet à l'employeur
werkgever de bij artikel 8 bedoelde wekelijkse d'adapter la durée hebdomadaire de travail visée à
arbeidsduur aanpassen aan de behoeften van de l'article 8 aux besoins de la production, en
productie door deze wekelijkse duur met maximum augmentant cette durée hebdomadaire à
5 uur te verhogen concurrence d'un nombre maximum de 5 heures.
Het in lid 1 bedoelde weekkrediet aan bijkomende Le crédit hebdomadaire d'heures complémentaires
uren wordt gebruikt in de loop van maandag tôt visé à l'alinéa 1 e r est utilisé au cours des journées
vrijdag, ten beloop van maximaal 1 uur per dag ten du lundi au vendredi à raison d'une heure par jour
opzichte van de in het arbeidsreglement voorziene au maximum par rapport à la durée journalière de
dagelijkse arbeidsduur. travail inscrite dans le règlement de travail.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-491c64f5ab751b917871e70c (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 35. Het sectoraal stelsel van de 10 uren Article 35. Le régime sectoriel des 10 heures par
per dag is van toepassing in de ondernemingen jour est applicable dans les entreprises visées à
bedoeld in artikel 1, nadat de werkgever tôt de l'article 1 e r , après que l'employeur ait adhéré au
sectorale regeling is toegetreden volgens de régime sectoriel conformément aux procédures et
procédures en regels van hoofdstuk 6. modalités déterminées par le chapitre 6.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
t
Hoofdstuk 6 - Gemeenschappelijke bepa- Chapitre 6 - Dispositions communes aux
lingen voor de flexibele arbeidsregelingen régimes de travail flexibles
Afdeling 1. Beainselen Section 1. Principes
```

### pc124-cao-2005-12-22-working-time p-a20fc9ad7ae77bdaffa6e630 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 36. De arbeiders die betrokken zijn bij de Article 36. Les ouvriers concernés par l'application
toepassing van een in hoofdstuk 4, afdeling 2, of d'un régime de travail visé au chapitre 4, section 2
hoofdstuk 5 bedoelde arbeidsregeling, moeten ou chapitre 5 doivent être occupés dans le cadre
worden tewerkgesteld met een arbeidsovereen- d'un contrat de travail à durée indéterminée ou
komst voor onbepaalde tijd of een arbeidsovereen- d'un contrat de travail pour un travail nettement
komst voor een duidelijk omschreven werk. défini.
```

### pc124-cao-2005-12-22-working-time p-80a71aaa840cbd68dfb3dad1 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 37. § 1. Bij schorsing van de uitvoering van Article 37. § 1 e r . En cas de suspension de
de arbeidsovereenkomst wegens arbeidsonge- l'exécution du contrat de travail pour cause
schiktheid, is het gewaarborgd loon ten laste van d'incapacité de travail, la rémunération garantie
de werkgever gelijk aan een vijfde van het loon due à charge de l'employeur est égale à un
voor de in artikel 8 bedoelde wekelijkse arbeids- cinquième de la rémunération afférente à la durée
duur. de travail hebdomadaire visée à l'art. 8.
```

### pc124-cao-2005-12-22-working-time p-b86231c5b42aec4efa9d70cb (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 2 De in §1 voorgeschreven regel, geldt onder § 2 La règle définie au § 1 e r s'applique notamment
meer voor: à:
• het loon verloren wegens de carensdag zoals • la rémunération perdue en raison du jour de
bepaald in artikel 52, §1, tweede lid van de wet carence prévu à l'article 52, § 1 e r , deuxième
van 3 juli 1978 betreffende de arbeidsovereen- alinéa, de la loi du 3 juillet 1978 relative aux
komsten; contrats de travail;
• het loon verschuldigd voor een afwezigheids- • la rémunération due pour un jour d'absence
dag bedoeld bij artikel 30 van voornoemde wet visé à l'article 30 de la loi du 3 juillet 1978
van 3 juli 1978 (kort verzuim); précitée (petits chômages);
• het loon verschuldigd voor een feestdag over- • la rémunération due pour un jour férié en
eenkomstig artikel 14 van de wet van 4 januari application de l'article 14 de la loi du 4 janvier
1974 betreffende de feestdagen. 1974 relative aux jours fériés.
```

### pc124-cao-2005-12-22-working-time p-914ef690f303c9b0135d8c17 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 38. Tijdens de toepassing van een in Article 38. Pendant la durée d'application d'un
hoofdstuk 4, afdeling 2, of hoofdstuk 5 bedoelde régime de travail visé au chapitre 4, section 2 ou
arbeidsregeling, moet de in artikel 1 bedoelde on- au chapitre 5, l'entreprise visée à l'article 1 e r
dememing zich ertoe verbinden het tewerkstel- s'engage à maintenir le niveau de l'emploi dans
lingspeil in de onderneming te behouden geduren- l'entreprise durant la période d'application.
de de toepassingsperiode.
Afdelina 2 Toetredinqsprocedure Section 2. Procédure d'adhésion
Onderafdelinq 1. ToetredinQsmodaliteiten Sous-section 1. Modalités d'adhésion
```

### pc124-cao-2005-12-22-working-time p-27762598926a4a6086a1fe8e (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 39. De toetreding gebeurt voor een période Article 39. L'adhésion s'opère pour une durée
die minimum 1 en maximum 2 toepassingsperio- comportant au minimum une période d'application
den bevat. Onder toepassingsperiode van de rege- et au maximum deux périodes d'application Par
ling, verstaat men de bij artikel 48 bedoelde onon- période d'application du régime, on entend la
derbroken période van 12 maanden. période ininterrompue de 12 mois visée à l'article
48.
CAO 22/12/2005 10 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-e5361f062f926b56d3ab0dac (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 2. De arbeiders worden voorafgaandelijk, via § 2. Les ouvriers sont préalablement informés, par
aanplakking in de gebouwen van de onderneming la voie d'affichage dans les locaux de l'entreprise
of op de bouwplaatsen, ingelicht over het ou sur les chantiers, de l'horaire hebdomadaire de
wekelijkse uurrooster dat voortvloeit uit het gebruik travail résultant de l'utilisation du crédit visé à
van het bij artikel 16 of 30 bedoelde krediet. l'article 16 ou à l'article 30.
CAO 22/12/2005 13 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Afdeling 3. Naleving van de gemiddelde Section 3. Respect de la durée moyenne de travail
arbeidsduur
```

### pc124-cao-2005-12-22-working-time p-ac96c6fd42bc4b2bc5562810 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 48. De gemiddelde wekelijkse arbeidsduur Article 48. La durée hebdomadaire moyenne de
van 40 uur moet worden nageleefd over een travail de 40 heures doit être respectée sur une
ononderbroken période van 12 maanden. période ininterrompue de 12 mois.
De werkgever bepaalt begin en einde van deze L'employeur détermine le début et la fin de cette
période in zijn toepassingsakte; indien hij dit période dans son acte d'application; à défaut, la
nalaat, wordt de période vastgesteld van 1 april tôt période est fixée du 1 e r avril au 31 mars de l'année
31 maart van het volgende jaar. suivante.
```

### pc124-cao-2005-12-22-working-time p-ff4fab2d9dc9040a3b4f4f8e (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 17. § 1. De naleving van de bij artikel 8 Article 17. § 1 e r . Le respect de la durée
bedoelde wekelijkse duur gebeurt door de hebdomadaire fixée à l'article 8 s'opère par l'octroi
toekenning van volledige betaalde rustdagen. de jours complets de repos rémunérés.
```

### pc124-cao-2005-12-22-working-time p-7926c6e52eb96b8d735a488d (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 2. De compensatie gebeurt door één inhaalrust- § 2. La compensation s'opère à raison d'un jour de
dag per 8 bijkomende uren die werden gepres- repos par tranche de 8 heures complémentaires
teerd. Zij moet aan de betrokken arbeiders worden prestées. Elle doit être octroyée aux ouvriers
toegekend tijdens de ononderbroken période van concernés durant la période ininterrompue de 12
12 maanden, bedoeld in artikel 48, zodra: mois visée à l'article 48 dès que survient:
• één of meerdere dagen slecht weer voor- • une ou plusieurs journées d'intempéries qui, à
komen die, indien er geen rustdagen waren défaut de repos, auraient justifié la mise en
geweest, de tijdelijke werkloosheid van deze chômage temporaire de ces ouvriers;
arbeiders zouden gerechtvaardigd hebben;
• zich een période van gebrek aan werk om • une période de manque de travail pour causes
economische redenen aandient die, indien er économiques qui, à défaut de repos, aurait
geen rustdagen waren geweest, de tijdelijke justifié la mise en chômage temporaire de ces
werkloosheid van deze arbeiders zou ouvriers.
gerechtvaardigd hebben.
```

### pc124-cao-2005-12-22-working-time p-b699af3c3138ed6b484961c7 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 3. De rust mag slechts op andere ogenblikken § 3. Le repos ne peut être octroyé à d'autres
dan bedoeld in paragraaf 2 worden toegekend moments que ceux visés au paragraphe 2 que
wanneer: dans les cas où:
• de interne limiet van 65 uren, bedoeld in artikel • la limite interne de 65 heures visée à l'article
26bis van de arbeidswet van 16 maart 1971, 26bis de la loi du 16 mars 1971 sur le travail
werd bereikt; est atteinte;
• de dagen of périodes die in paragraaf 2 wor- • les journées ou périodes déterminées par le
den bepaald, onvoldoende zijn om het saldo paragraphe 2 sont insuffisantes pour résorber
van bijkomende uren weg te werken vôôr het le solde d'heures complémentaires avant la fin
einde van de ononderbroken période van 12 de la période ininterrompue de 12 mois visée à
maanden, bedoeld in artikel 48. l'article 48.
```

### pc124-cao-2005-12-22-working-time p-e6c928bee848122efab82903 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 18. De bij artikel 17 bedoelde inhaalrust Article 18. Le repos compensatoire visé à l'article
moet samenvallen met een dag waarop de 17 doit coïncider avec un jour durant lequel
arbeider normaal zou hebben gewerkt indien deze l'ouvrier aurait normalement travaillé si cet ouvrier
arbeider geen inhaalrust overeenkomstig de n'avait pas bénéficié du repos compensatoire
bepalingen van dit artikel 17 had genoten. conformément aux dispositions de cet article 17.
```

### pc124-cao-2005-12-22-working-time p-f9067ba0ac580f4270931905 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 19. De bepaling van artikel 17, § 3 doet Article 19. La disposition de l'article 17, § 3 ne
geen afbreuk aan de toepassing van de regel van porte pas préjudice à l'application de la limite
de interne grens van 130 uren, vastgesteld bij interne des 130 heures déterminée par l'article 3
```

### fps-employment-posting-sheet-pc124-en p-3f38561865cc3f8c9e2292f7 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 36. The blue collar workers involved in the application of labour legislation referred to in Chapter
IV, Section 2, or Chapter V, shall be employed with a permanent employment contract or an
employment contract for a specific project.
4.4.6.2 Compliance with the average working hours
```

### pc124-cao-2005-12-22-working-time p-c32737637b3f1b2b4519b300 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 49. De bijkomende uren van het bij artikel Article 49. Les heures complémentaires du crédit
16 of bij artikel 30 bedoelde weekkrediet worden hebdomadaire visé aux articles 16 ou 30 sont
betaald aan het normale tarief van het uurloon van rémunérées au taux normal du salaire horaire de
de betrokken arbeider. l'ouvrier concerné.
Het loon voor deze bijkomende uren wordt betaald La rémunération de ces heures complémentaires
op het ogenblik dat de in artikel 17 of 32, § 2 en 3 est payée au moment de l'octroi des jours com-
bedoelde volledige rustdagen worden toegekend. plets de repos visés aux articles 17 ou 32, § 2 et 3.
```

### pc124-cao-2005-12-22-working-time p-5c90e93e41e1fa77bf18743b (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 50. Indien de inhaalrust niet kan worden Article 50. Lorsque le repos compensatoire ne
toegekend vôôr het einde van de arbeids- peut être octroyé avant la fin du contrat de travail,
overeenkomst moet het loon voor de bijkomende la rémunération des heures complémentaires doit
uren worden betaald, uiterlijk op de eerste être payée au plus tard au premier jour de paie qui
betaaldag die volgt op de datum waarop de suit la date à laquelle le contrat de travail a pris fin.
arbeidsovereenkomst eindigt.
Afdeling 4. Loondocumenten Section 4. Documents de paie
```

### pc124-cao-2005-12-22-working-time p-e5d66ea11cd43200b45c0dd7 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 51. Bij elke definitieve betaling van het Article 51. Lors de chaque règlement définitif de la
maandloon: rémunération du mois, l'employeur:
• vermeldt de werkgever in de afrekening voor • mentionne dans le décompte remis à l'ouvrier
de arbeider het aantal bijkomende uren waar- le nombre d'heures complémentaires pour
voor de betaling is uitgesteld overeenkomstig lequel la rémunération est différée
```

### pc124-cao-2005-12-22-working-time p-f1b48c3367ead4ddac11371f (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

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

### pc124-cao-2005-12-22-working-time p-58aaff95c440fed03e42dc72 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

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

### pc124-cao-2005-12-22-working-time p-a0583a6602a169e2ac122523 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### flemish-vlarel-2010 p-76ae5e191c08787c798f1f2a (context by lk-d885f416-3b43-4c83-b5b8-b0ec1affc278)

```text
Gelet op het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
Gelet op het besluit van de Vlaamse Regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie;
Gelet op het besluit van de Vlaamse Regering van 8 juli 2005 tot instelling van een bedrijfstoeslagregeling en tot vaststelling van bepaalde steunregelingen voor landbouwers en tot toepassing van de randvoorwaarden, artikel 9;
Gelet op het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van stooktoestellen voor verwarming van gebouwen of voor de aanmaak van warm verbruikswater;
Gelet op het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
Gelet op het akkoord van de Vlaamse minister, bevoegd voor de begroting, gegeven op 22 september 2010;
Gelet op advies 48.780/3 van de Raad van State, gegeven op 26 oktober 2010, met toepassing van artikel 84, § 1, eerste lid, 1°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op voorstel van de Vlaamse minister van Leefmilieu, Natuur en Cultuur;
Na beraadslaging,
Besluit :
```

### flemish-vlarel-2010 p-2f1ab0b86c51f5c9cc91e005 (cited by lk-d885f416-3b43-4c83-b5b8-b0ec1affc278)

```text
ART. 2. (vanaf 2011-01-01)
De bepalingen van dit besluit zijn van toepassing op de erkenningen, vermeld in artikel 6, die bij wet, decreet en de uitvoeringsbesluiten ervan, worden ingesteld voor het uitoefenen van bepaalde functies, het verstrekken van opleidingen, het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses door rechtspersonen of natuurlijke personen.
```

### flemish-vlarel-2010 p-4231c24754e7bbb6c900f1ef (context by lk-d885f416-3b43-4c83-b5b8-b0ec1affc278)

```text
ART. 3. (vanaf 2011-01-01)
De minister kan de bijlagen bij dit besluit wijzigen, met uitzondering van bijlage 11.
```

### flemish-vlarel-2010 p-eb67d00fbd14f563e246a333 (cited by lk-d885f416-3b43-4c83-b5b8-b0ec1affc278)

```text
ART. 7. (vanaf 2011-01-01)
Met behoud van de toepassing van de bepalingen inzake erkenning van rechtswege wordt de erkenning verleend als de aanvrager het bewijs levert dat hij voldoet aan de algemene en bijzondere erkenningsvoorwaarden die overeenkomstig hoofdstuk 4 van toepassing zijn op de aangevraagde erkenning.
Bij het onderzoek en de beslissing over de erkenningsaanvraag wordt rekening gehouden met de gelijkwaardige erkenningsvoorwaarden waaraan de aanvrager al in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte heeft voldaan.
```

### flemish-vlarel-2010 p-3a147df33c14acbed9ef6e2b (context by lk-d885f416-3b43-4c83-b5b8-b0ec1affc278)

```text
ART. 10. (vanaf 2011-01-01)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 6, 1°, b) :
1° een natuurlijke persoon zijn;
2° a) hetzij minstens de graad van bachelor uit een afstudeerrichting of opleiding, vermeld in bijlage 5, die bij dit besluit is gevoegd, of een daarmee gelijkgeschakelde graad hebben behaald, en minstens één jaar praktische ervaring in de discipline bodemcorrosie hebben verworven binnen vijf jaar voorafgaand aan de erkenningsaanvraag;
b) hetzij minstens de opleiding secundaire of secundaire technische leergangen hebben genoten of een gelijkwaardig getuigschrift of certificaat hebben behaald, en minstens vijf jaar praktische ervaring in de discipline bodemcorrosie, hebben verworven binnen tien jaar voorafgaand aan de erkenningsaanvraag.
```

### flemish-vlarel-2010 p-cfe03cf9301d75f9a4ba137d (cited by lk-d885f416-3b43-4c83-b5b8-b0ec1affc278)

```text
ART. 29. (vanaf 2019-10-01)
```

### flemish-vlarel-2010 p-57fe9d67e6164d2be1c509e9 (cited by lk-d885f416-3b43-4c83-b5b8-b0ec1affc278)

```text
§ 1. De leidinggevende ambtenaar van het agentschap of departement waartoe de bevoegde afdeling behoort of zijn afgevaardigde, neemt een beslissing tot het volledig of gedeeltelijk weigeren of verlenen van de erkenning binnen een termijn van negentig dagen, te rekenen vanaf de dag na de datum van de indiening van het volledige dossier door de aanvrager.
```

### flemish-vlarel-2010 p-bec3f23ff7c74fa209f2f831 (cited by lk-d885f416-3b43-4c83-b5b8-b0ec1affc278)

```text
§ 2. De leidinggevende ambtenaar van het agentschap of departement waartoe de bevoegde afdeling behoort of zijn afgevaardigde, kan indien noodzakelijk de termijn, vermeld in paragraaf 1, met maximaal dertig dagen verlengen. De bevoegde afdeling, als de aanvraag elektronisch werd ingediend het één-loket, brengt de aanvrager op de hoogte van de beslissing tot termijnverlenging voor de normale beslissingstermijn is verstreken.
```

### flemish-vlarel-2010 p-5b1e53c1fb8f6c3a9f603c17 (cited by lk-d885f416-3b43-4c83-b5b8-b0ec1affc278)

```text
§ 3. De beslissingstermijnen, vermeld in paragraaf 1 en 2, worden voor de toepassing van dit besluit geacht termijnen van orde te zijn.
```

### flemish-vlarel-2010 p-bff4906aba0bcfe29f3f59ac (cited by lk-d885f416-3b43-4c83-b5b8-b0ec1affc278)

```text
§ 4. De erkenning wordt verleend voor onbepaalde termijn.
```

### flemish-vlarel-2010 p-ac782eee8cc7e6de59027777 (context by lk-d885f416-3b43-4c83-b5b8-b0ec1affc278)

```text
ART. 31. (vanaf 2019-10-01)
```

### flemish-vlarel-2010 p-f48d1adac3aa1ec725448dcc (context by lk-d885f416-3b43-4c83-b5b8-b0ec1affc278)

```text
ART 24/6. (vanaf 2019-10-01)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een opleidingscentrum voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 6, 4°, k) :
1° beschikken over degelijke procedures om het examen, vermeld in artikel 43/9, § 1, te organiseren;
2° een examenjury samenstellen, waarbij aan de volgende voorwaarden wordt voldaan :
a) de voorzitter van de examenjury is master in de ingenieurswetenschappen, master in de bio-ingenieurswetenschappen, master in de industriële wetenschappen of een persoon met minstens drie jaar aantoonbare ervaring in het afnemen van examens met betrekking tot de terugwinning van bepaalde oplosmiddelen op basis van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen;
b) minstens twee leden van de examenjury zijn specialisten in de materie over het terugwinnen van bepaalde oplosmiddelen op basis van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit apparatuur.
```

### fps-asbestos-faq p-459aa907fe6f9766ab7b8b13 (context by lk-dae08f54-571d-4a42-8892-524f066133cd)

```text
Downloaden
Codex - Boek VI - Titel 4 - Specifieke bepalingen voor asbestverwijderaars (PDF, 292.88 KB)
Downloaden
In de eerste plaats bij de preventieadviseur van de interne en/of de externe dienst voor preventie en bescherming.
In de tweede plaats bij de bevoegde regionale directie van het Toezicht op het Welzijn op het Werk.
Over de interpretatie van de regelgeving: schriftelijk bij de Algemene Directie Humanisering van de Arbeid.
```

### wellbeing-at-work-code-2017 p-b7d52d6c3f2196fd1b1a04df (context by lk-dae08f54-571d-4a42-8892-524f066133cd)

```text
Art. VI.3-46. Overeenkomstig de bepalingen inzake de veiligheids- en gezondheidssignalering van titel 6 van boek III, worden er borden geplaatst die ervoor waarschuwen dat een overschrijding van de grenswaarde mogelijk is, en dat de werkzone enkel toegankelijk is voor daartoe opgeleide werknemers.
```

### wellbeing-at-work-code-2017 p-14f4b0da4c8305b041c2f895 (cited by lk-dae08f54-571d-4a42-8892-524f066133cd)

```text
Art. VI.3-47.[1 De werkgever stelt passende ademhalingstoestellen en andere PBM, waarvan het dragen verplicht is, ter beschikking van de werknemers in overeenstemming met boek IX, titel 2, en waakt erover dat deze PBM op de juiste wijze worden gebruikt.
De werkgever zorgt ervoor dat de ademhalingstoestellen individueel aangepast zijn, en gaat na of ze goed aansluiten, met name door het nauwgezet uitvoeren van de gepaste jaarlijkse fit tests, evenals de gepaste fit checks v��r elk gebruik.]1
----------
(1)<KB 2025-12-19/29, art. 25, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-1931a5369c5242784459dd23 (context by lk-dae08f54-571d-4a42-8892-524f066133cd)

```text
Art. VI.3-48. Hij stelt het programma op van de vezelmetingen, en een verslag over het gevolg dat eraan wordt gegeven.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-0cc1987e56eea22086438cbd (context by lk-dae08f54-571d-4a42-8892-524f066133cd)

```text
Art. 63. In de bijlage VI.3-4 van dezelfde codex, vervangen bij dit besluit, wordt de zin "Voor metingen uitgevoerd volgens de norm NBN T96-102 bedraagt de minimum monsternemingsduur vier uur en het minimaal aangezogen volume 0,48 kubieke meter." telkens opgeheven met ingang van 21 december 2027.
HOOFDSTUK VI. - Inwerkingtreding
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-045c78685d1a0fd3205db4b9 (cited by lk-dae08f54-571d-4a42-8892-524f066133cd)

```text
Art. 64. Dit besluit treedt in werking op 22 december 2025.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-1c0597f8381199cfb901d061 (context by lk-dae08f54-571d-4a42-8892-524f066133cd)

```text
Art. 65. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Nota
(1) Verwijzingen naar het Belgisch Staatsblad:
Wet van 4 augustus 1996,
Belgisch Staatsblad van 18 september 1996;
Wet van 7 april 1999,
Belgisch Staatsblad van 20 april 1999;
Wet van 10 januari 2007,
Belgisch Staatsblad van 6 juni 2007;
Wet van 28 februari 2014,
Belgisch Staatsblad van 28 april 2014;
Wet van 20 december 2020,
Belgisch Staatsblad van 30 december 2020;
Codex over het welzijn op het werk,
Belgisch Staatsblad van 2 juni 2017;
Koninklijk besluit van 14 mei 2019,
Belgisch Staatsblad van 11 juni 2019.
BIJLAGEN.
Art. N1. Bijlage 1.
BIJLAGE I BIJ HET KONINKLIJK BESLUIT VAN 19 DECEMBER 2025 TOT WIJZIGING VAN DE CODEX OVER HET WELZIJN OP HET WERK MET BETREKKING TOT ASBEST
```

### wellbeing-at-work-code-2017 p-8cb19f28e8b0de08efebca09 (context by lk-dae08f54-571d-4a42-8892-524f066133cd)

```text
Art. VI.3-40.
<Opgeheven bij KB 2025-12-19/29, art. 21, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK IX. - Specifieke technische preventiemaatregelen bij herstel- of onderhoudswerkzaamheden waarbij verwacht wordt dat ondanks preventieve technische maatregelen de grenswaarde kan overschreden worden
```

### wellbeing-at-work-code-2017 p-313c70db84f1b5c0babc80f6 (cited by lk-dae08f54-571d-4a42-8892-524f066133cd)

```text
Art. VI.3-41.Voor bepaalde werkzaamheden zoals herstel en onderhoud waarvan wordt verwacht dat ondanks [1 het treffen van alle mogelijke]1 preventieve technische maatregelen ter beperking van de asbestvezelconcentratie in de lucht, de grenswaarde kan overschreden worden, stelt de werkgever de beschermingsmaatregelen vast, bedoeld in dit hoofdstuk, en past ze toe.
Deze maatregelen worden v��r de aanvang van de werken voorgelegd voor advies aan het Comit�.
----------
(1)<KB 2025-12-19/29, art. 22, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-3d318244f777fa2aef748ae0 (context by lk-dae08f54-571d-4a42-8892-524f066133cd)

```text
Art. VI.3-42.V��r het uitvoeren van de eigenlijke werkzaamheden en voor zover dit technisch mogelijk is, bij werken aan installaties, machines, ketels, enz., onderzoekt de werkgever of en in hoeverre het asbest of het asbesthoudend materiaal eerst moet worden [1 behandeld, waarbij hij prioriteit geeft aan de verwijdering van het asbest of de asbesthoudende materialen boven andere vormen van behandeling, zoals herstelling of inkapseling]1.
Indien het asbest moet verwijderd worden, past hij de bepalingen van hoofdstuk X van deze titel toe.
----------
(1)<KB 2025-12-19/29, art. 23, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-4895cfdfd4bddcf0c4ddbb37 (context by lk-dae08f54-571d-4a42-8892-524f066133cd)

```text
c) er worden ruimtes ingericht waar de werknemers zonder gevaar voor besmetting door asbestvezels kunnen eten en drinken;
d) de passende werkkledij en beschermkledij die overeenkomstig de bepalingen van boek IX, titel 2 en 3 ter beschikking wordt gesteld van de werknemers, worden dermate opgeborgen dat de werk- en de beschermkledij de normale kledij niet kunnen besmetten.
Het is de werknemers verboden de werkkledij en beschermkledij buiten het bedrijf te brengen.
Indien het bedrijf niet zelf voor de reiniging ervan zorgt, wordt werkkledij en beschermkledij gewassen in daartoe bijzonder uitgeruste, buiten het bedrijf gelegen wasserijen. In dat geval wordt de kledij in hermetisch gesloten verpakkingen vervoerd;
e) indien het werk in een stoffige atmosfeer gebeurt, worden passende en adequate sanitaire voorzieningen met douches ter beschikking gesteld van de werknemers;
f) de PBM worden, overeenkomstig de desbetreffende bepalingen, op een daartoe aangewezen plaats bewaard, voor ieder gebruik gecontroleerd en na ieder gebruik gereinigd en tijdig hersteld en vervangen;
g) wanneer de blootstelling niet met andere middelen kan worden beperkt en de naleving van de grenswaarde het dragen van individuele ademhalingstoestellen vereist, mag dit niet blijvend zijn en wordt het voor iedere werknemer tot het strikt noodzakelijke beperkt. Voor werkzaamheden waarbij het dragen van individuele ademhalingstoestellen vereist is, worden rustpauzes voorzien, afhankelijk van de fysieke en klimatologische belasting. [2 De werkgever zorgt ervoor dat de ademhalingstoestellen individueel aangepast zijn en gaat na of ze goed aansluiten, met name door het nauwgezet uitvoeren van de gepaste jaarlijkse fit tests, evenals de gepaste fit checks v��r elk gebruik.]2
De bepaling van de rustperiodes gebeurt na voorafgaand advies van de leden van het Comit� en van de [1 preventieadviseur-arbeidsarts]1 en in samenspraak met de betrokken werknemers.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2025-12-19/29, art. 20, 033; Inwerkingtreding : 22-12-2025>
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-660f71dbe15d7ccba0ab2768 (context by lk-dae08f54-571d-4a42-8892-524f066133cd)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2025121929
Naar boven
Naar boven
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-8e061aaeb0b8b2b35102ca90 (cited by lk-dae08f54-571d-4a42-8892-524f066133cd)

```text
Titel
2025009525
19 DECEMBER 2025. - Koninklijk besluit tot wijziging van de codex over het welzijn op het werk met betrekking tot asbest
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 30 december 2025
Nummer: 2025009525
bladzijde: 98810
Dossiernummer: 2025-12-19/29
Inwerkingtreding : 22 december 2025
Deze tekst wijzigt de volgende tekst:
2017A10461
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-7bd2a642b9440042f2fe8897 (context by lk-dae08f54-571d-4a42-8892-524f066133cd)

```text
Inhoudstafel
HOOFDSTUK I. - Inleidende bepaling
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-dae08f54-571d-4a42-8892-524f066133cd)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2017042827
Naar boven
Naar boven
```

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-dae08f54-571d-4a42-8892-524f066133cd)

```text
Titel
2017A10461
28 APRIL 2017. - Codex over het welzijn op het werk (2017)(NOTA : Raadpleging van vroegere versies vanaf 02-06-2017 en tekstbijwerking tot 03-06-2026)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 2 juni 2017
Nummer: 2017A10461
bladzijde: 60905
Dossiernummer: 2017-04-28/27
Inwerkingtreding : 12 juni 2017
33 gearchiveerde versies
24 uitvoeringbesluiten
```

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-dae08f54-571d-4a42-8892-524f066133cd)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### flemish-vlarel-2010 p-1f3d05c51717b1f9bfe77818 (context by lk-e3c8e4c3-1536-46e1-974e-659fd9499265)

```text
§ 4. Een MER-deskundige die op de datum van de inwerkingtreding van dit besluit erkend is in de discipline lucht is met toepassing van dit besluit erkend als een MER-deskundige in de discipline lucht, deeldomeinen geur en luchtverontreiniging.
§ 4/1. Een MER-deskundige die op de datum van de inwerkingtreding van dit besluit erkend is in de discipline geluid en trillingen, is met toepassing van dit besluit erkend als MER-deskundige in de discipline geluid en trillingen voor de deeldomeinen geluid en trillingen.
```

### flemish-vlarel-2010 p-50b825ed4a911447f9135521 (cited by lk-e3c8e4c3-1536-46e1-974e-659fd9499265)

```text
§ 5. Een milieudeskundige die op de datum van de inwerkingtreding van dit besluit erkend is in de discipline oppervlakte- en grondwater of een laboratorium voor wateranalyse, dat op de datum van de inwerkingtreding van dit besluit erkend is volgens het besluit van de Vlaamse Regering van 29 juni 1994 tot vaststelling van de voorwaarden voor de erkenning van laboratoria voor wateranalyse, is met toepassing van dit besluit erkend als een laboratorium in de discipline water, deeldomeinen afvalwater, oppervlaktewater, grondwater en drinkwater.
```

### flemish-vlarel-2010 p-6f92b5cdf415e47aba6a0218 (cited by lk-e3c8e4c3-1536-46e1-974e-659fd9499265)

```text
§ 6. Een milieudeskundige die op de datum van de inwerkingtreding van dit besluit erkend is in de discipline lucht is met toepassing van dit besluit erkend als een laboratorium in de discipline lucht.
```

### flemish-vlarel-2010 p-b024633a541c1fd9497f19c4 (cited by lk-e3c8e4c3-1536-46e1-974e-659fd9499265)

```text
§ 7. Een milieudeskundige die op de datum van de inwerkingtreding van dit besluit erkend is in de discipline bodem, deeldomein bodembescherming, is met toepassing van dit besluit erkend als een laboratorium in de discipline bodem, deeldomein bodembescherming.
```

### flemish-vlarel-2010 p-9da35cc98254fd7af4cc4ef6 (context by lk-e3c8e4c3-1536-46e1-974e-659fd9499265)

```text
§ 8. Een milieudeskundige die op de datum van de inwerkingtreding van dit besluit erkend is in de discipline geluid en trillingen, is met toepassing van dit besluit erkend als milieudeskundige in de discipline geluid en trillingen voor de deeldomeinen geluid en trillingen.
```

### flemish-vlarel-2010 p-f7303587a0275ae8a3cf6602 (context by lk-e3c8e4c3-1536-46e1-974e-659fd9499265)

```text
ART. 103/3. (vanaf 2013-05-03)
De personen aan wie de afdeling, bevoegd voor bodembeheer, in het kader van artikel 36, 6°, van het VLAREBO handtekeningsbevoegdheid heeft verleend voor de vereiste vijf jaar ervaring in het leiden van de bodemsanering en voor de vereiste drie jaar ervaring in het uitvoeren van bodemonderzoeken, krijgen van rechtswege uiterlijk tot 31 december 2017 de handtekeningsbevoegdheid, vermeld in artikel 53/4, § 2, tweede lid, van dit besluit, met behoud van de toepassing van artikel 53/4, § 3, van dit besluit.
```

### flemish-vlarel-2010 p-740f522dd82d6aab540b7dca (cited by lk-e3c8e4c3-1536-46e1-974e-659fd9499265)

```text
ART. 105. (vanaf 2013-05-03)
Dit besluit treedt in werking op 1 januari 2011.
```

### flemish-vlarel-2010 p-954b418dc41d212db7f2c850 (context by lk-e3c8e4c3-1536-46e1-974e-659fd9499265)

```text
ART. 30. (vanaf 2013-05-03)
De beslissing wordt binnen een termijn van veertien dagen, te rekenen vanaf de dag na de datum van de ondertekening van de beslissing, betekend door de bevoegde afdeling met een aangetekende brief of, als de aanvraag elektronisch werd ingediend, met een elektronisch bericht van het één-loket. Bij de betekening van de beslissing worden ook de beschikbare rechtsmiddelen, de bevoegde instanties die er kennis van nemen, alsook de te respecteren formaliteiten en termijnen vermeld.
(vanaf 2013-05-03)
Een erkend opleidingscentrum als vermeld in artikel 6, 4°, b), heeft in zijn werkplaats minstens de volgende toestellen, apparaten en didactische hulpmiddelen :
1° operationele stookketel-brandercombinaties, representatief voor de markt, die voldoende variatie bieden en de volgende kenmerken hebben :
a) verschillende merken en types;
b) verschillende bouwjaren;
c) verschillende stookketelvermogens en branderdebieten;
d) branders met en zonder olievoorverwarming;
e) mogelijkheid tot regeling van de trek in de schoorsteen;
f) mogelijkheid tot voeding van de brander via een eenpijps- en een tweepijpssysteem, en met verschillende soorten vloeibare brandstof.
Het aantal combinaties is in overeenstemming met het aantal leerlingen, op voorwaarde dat per groep van drie leerlingen die tegelijkertijd de opleiding beginnen, er minstens één combinatie is;
2° didactische panelen regeltechniek, met inbegrip van een weersafhankelijke regeling;
3° een didactisch paneel simulatie branderwerking;
4° een testbank voor sproeiers, met mogelijkheid tot het verwisselen van de sproeier en het regelen van de oliedruk;
5° een testbank voor transformatoren en ontsteking;
6° een testbank voor pompen;
7° een simulatiepaneel of de didactische uitvoering van een volledige centraleverwarmingsinstallatie met stookketel/brander, aquastaat, voorziening voor sanitair warm water, ruimteverwarming, kamerthermostaat, buitenvoeler, drie- en/of vierwegmengkraan;
8° doorsneden van stookketels en branders;
9° doorsneden van pompen;
```

### flemish-vlarel-2010 p-4033bf8fb1cf3f812aa1f3e3 (context by lk-e3c8e4c3-1536-46e1-974e-659fd9499265)

```text
- handgereedschap : sleutels, schroevendraaiers en tangen | X | X | X
- digitale thermometer met contactsonde of infraroodthermometer | X | X
```

### flemish-vlarel-2010 p-8addb2e4b3ce6dbcfaf589e7 (cited by lk-e3c8e4c3-1536-46e1-974e-659fd9499265)

```text
ART. 103. (vanaf 2017-09-30)
```

### flemish-vlarel-2010 p-73fffb037c9368ea9134a624 (context by lk-e3c8e4c3-1536-46e1-974e-659fd9499265)

```text
§ 1. Een MER-deskundige die op de datum van de inwerkingtreding van dit besluit erkend is in de discipline monumenten en landschappen en materiële goederen in het algemeen of in de discipline onroerend erfgoed en materiële goederen in het algemeen, is met toepassing van dit besluit erkend in de discipline landschap, bouwkundig erfgoed en archeologie waarbij de erkenning voor de deeldomeinen cultureel erfgoed en materiële goederen in het algemeen nu geldt als erkenning voor de deeldomeinen bouwkundig erfgoed en archeologie en de erkenning voor het deeldomein onroerend erfgoed nu geldt als erkenning voor het deeldomein bouwkundig erfgoed.
```

