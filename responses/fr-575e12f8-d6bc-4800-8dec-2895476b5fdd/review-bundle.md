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
  "seconds": 13.6,
  "detail": "run by the remote factory executor at 19a05b1f428423299e33d5bd79244c34b723fb18"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.3,
  "detail": "run by the remote factory executor at 19a05b1f428423299e33d5bd79244c34b723fb18"
 }
]
```

## lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6

- inputSha256: `9eee408dcb130c4bdafc0031e421a22bb3bb8f2f6815f4cec20c89da274b4a36`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-508541dfef0bcab145f74053 (context), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-2061dc798424c68dab4aea1e (cited), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-927acc6d06ba78886a452eaf (cited), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-e9c2f6a1c2229f14cca7c263 (cited), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-5b6100036b3d0d1d1c13fd7a (cited), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-671451bbcf20e727765a0dca (context), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-477f740024154757ab82286e (context), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-40242da123239211dac8adde (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-178665fce925f4138e9727f4 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-820b1d019443bbba5e87a059 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-6a0595aee902b3ef6999339c (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-7de17f325e2ea96aa16445cd (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-415354cbf074d458b1e3f21e (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-22fe59e43e635d93bfd91e50 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-e63ae39aa7295325930e6aa1 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-a3ca05d5aa8a8962789d71f2 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-f9861c850f8b55981cd291d4 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-1d8b15ef759f7e833d1b5eec (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6","kind":"financial","title":"PC 124: once more than 24 days of bad-weather or economic temporary unemployment are paid, Constructiv recovers the legal indemnities from the employer, including those for the first 24 days; frost periods excluded (CAO 5 February 2026 art. 15)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-2061dc798424c68dab4aea1e","quote":"Artil<el 15. § 1. Onverminderd de bepalingen"},{"id":"e2","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-2061dc798424c68dab4aea1e","quote":"bepaald, de terugbetaling van de bij artikel 13"},{"id":"e3","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-2061dc798424c68dab4aea1e","quote":"bedoelde wettelijke vergoedingen (of het"},{"id":"e4","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-2061dc798424c68dab4aea1e","quote":"gedeelte van de vergoedingen-bouw dat"},{"id":"e5","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-2061dc798424c68dab4aea1e","quote":"a) Er zijn wettelijke vergoedingen toegekend"},{"id":"e6","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-2061dc798424c68dab4aea1e","quote":"werkloosheid ingevolge weerverlet (in de 6-"},{"id":"e7","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-927acc6d06ba78886a452eaf","quote":"b) Er zijn wettelijl<e vergoedingen toegekend"},{"id":"e8","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-927acc6d06ba78886a452eaf","quote":"werkloosheid wegens gebrek aan werk om"},{"id":"e9","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-927acc6d06ba78886a452eaf","quote":"Bij de berekening van deze drempels wordt"},{"id":"e10","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-927acc6d06ba78886a452eaf","quote":"vorstperiodes of periodes van blijvende sneeuw"},{"id":"e11","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-927acc6d06ba78886a452eaf","quote":"blijvende sneeuw worden niet teruggevorderd."},{"id":"e12","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-e9c2f6a1c2229f14cca7c263","quote":"§ 2. Voor de arbeiders die houder zijn van een"},{"id":"e13","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-e9c2f6a1c2229f14cca7c263","quote":"vergoedingen (als gedeelte van de vergoeding-"},{"id":"e14","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-e9c2f6a1c2229f14cca7c263","quote":"a) Voor de eerste 24 dagen tijdelijke"},{"id":"e15","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-e9c2f6a1c2229f14cca7c263","quote":"b) Voor de eerste 24 dagen tijdelijl<e"},{"id":"e16","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-5b6100036b3d0d1d1c13fd7a","quote":"§ 3. Voor de arbeiders die niet bedoeld zijn"},{"id":"e17","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-5b6100036b3d0d1d1c13fd7a","quote":"voor alle dagen tijdelijke werkloosheid"},{"id":"e18","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-5b6100036b3d0d1d1c13fd7a","quote":"60ste dag), ook al werd slechts één van de twee"},{"id":"e19","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-5b6100036b3d0d1d1c13fd7a","quote":"15 €/dag vanaf de 36ste t.e.m. de 44ste dag:"},{"id":"e20","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-5b6100036b3d0d1d1c13fd7a","quote":"30 €/dag vanaf de 45ste t.e.m. de 60ste dag."},{"id":"e21","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-40242da123239211dac8adde","quote":"Ze treedt in werking op 1 oktober 2025 en houdt"},{"id":"e22","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-40242da123239211dac8adde","quote":"op van kracht te zijn op 30 september 2027."},{"id":"e23","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-40242da123239211dac8adde","quote":"(registratienummer 181715/CO/124) op."},{"id":"e24","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-820b1d019443bbba5e87a059","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026"},{"id":"e25","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-7de17f325e2ea96aa16445cd","quote":"Inhoudstafel van 12 november 2026"},{"id":"e26","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-6a0595aee902b3ef6999339c","quote":"(Overeenkomst geregistreerd op 7 april 2026 onder het nummer 199120/CO/124)"},{"id":"e27","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-e63ae39aa7295325930e6aa1","quote":"Ze treedt in werking op 1 oktober 2025 en houdt op van kracht te zijn op 30 september 2027."},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e31","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e32","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e33","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-f9861c850f8b55981cd291d4","quote":"Deze collectieve arbeidsovereenkomst is eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in § 1, 1ste lid, en op het uitzendkantoor dat hen ter beschikking stelt."}],"actor":{"text":"PC 124 employer that put workers on temporary unemployment during the current service year. The agreement also applies to agency workers placed with such an undertaking and to the agency that places them (art. 1, § 2).","evidenceIds":["e1","e33"]},"action":{"text":"Must reimburse Constructiv the legal indemnities (art. 13; paid alone or as part of the construction allowance) paid by the payment institutions, once one or both 24-day thresholds are exceeded.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Thresholds: legal indemnities granted for more than 24 days of temporary unemployment due to bad weather, or for more than 24 days for economic reasons (6-day week).","evidenceIds":["e5","e6","e7","e8"]},{"text":"Workers holding a valid \"rechthebbende\" legitimation card: recovery of the legal-indemnity part of the construction allowance for the first 24 days of the category whose threshold is exceeded.","evidenceIds":["e12","e13","e14","e15"]},{"text":"Other workers: recovery for all days of bad-weather and economic temporary unemployment (up to the 60th day), even if only one of the two thresholds is exceeded.","evidenceIds":["e16","e17","e18"]}],"exceptions":[{"text":"Legal indemnities paid for frost or persistent-snow periods (art. 2) do not count towards the thresholds and are not recovered.","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"Fixed-term CAO in force from 1 October 2025 to 30 September 2027; it abrogates the CAO of 26 June 2023 (181715/CO/124) from 1 October 2025.","evidenceIds":["e21","e22","e23"]},{"text":"Binding force: the agreement of 5 February 2026 (199120/CO/124) was made generally binding by the royal decree of 22 October 2026 (art. 1), published in the Belgian Official Gazette of 12 November 2026. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement started on 1 October 2025, more than a year before 12 November 2026, so it is generally binding only from 12 November 2025, for all employers and workers within its scope (art. 31). From 1 October to 11 November 2025 it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e24","e25","e26","e27","e28","e29","e30","e31"]}],"quantities":[{"text":"24-day thresholds; for non-card-holders with economic unemployment, a surcharge of EUR 15 per day for days 36-44 and EUR 30 per day for days 45-60.","evidenceIds":["e5","e7","e19","e20"]}],"limitations":["Research package rq-53a2e2a5a315944b9ae73fd50877a856 (p-2061dc798424c68dab4aea1e, p-927acc6d06ba78886a452eaf, p-e9c2f6a1c2229f14cca7c263, p-5b6100036b3d0d1d1c13fd7a, p-40242da123239211dac8adde). Index labels \"Art. 14\" are mechanical; the text is art. 15.","Reading of § 2 (card holders, first 24 days) together with art. 12 (days 25-60 of the construction allowance) as a combined recovery from day 1 once the threshold is passed is an interpretation to verify with Constructiv.","The replaced CAO of 26 June 2023 (181715/CO/124) is not archived in the repository. \"Service year\" (dienstjaar) is Constructiv's year running 1 October-30 September (see art. 7 § 2 of this CAO); this reading of the term was not separately verified.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 5 February 2026 on supplementary unemployment allowances (199120/CO/124) was declared generally binding by royal decree of 22 October 2026 (archived as pc124-supplementary-unemployment-cao-binding-2026-10-22, Official Gazette 12 November 2026), whose annex reproduces the agreement. Evidence quotes come from the deposited copy, not from the Gazette text. The agreement is generally binding from 12 November 2025 (see timing).","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-11-12","evidenceIds":["e27","e25","e28","e29"],"note":"Safe start for every PC 124 employer. The agreement itself is in force from 1 October 2025 and bound the signatory organisations and their member employers from that day. The royal decree that makes it generally binding was published on 12 November 2026 and can work back at most one year (art. 32 of the Act of 5 December 1968), so it binds the other employers from 12 November 2025. The date is derived from these texts."},"applicationUntil":{"status":"KNOWN","value":"2027-10-01","evidenceIds":["e27","e32"],"note":"Exclusive. The agreement ends on 30 September 2027, and the binding royal decree ends with it (art. 33 of the Act of 5 December 1968)."},"verifiedOn":"2026-12-24"}}
```

## lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7

- inputSha256: `db5114b3f17f986bde291f6d156a327dbf97b15ec773b2c28deaae16ac48c756`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-797736335d705e6b4d1521e3 (context), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-05d5d9a728afb4c1fb637acb (cited), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-c3c33c3569ca843015e7de4d (context), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-9746cc2ea87a082b13778d73 (cited), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-508541dfef0bcab145f74053 (cited), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-2061dc798424c68dab4aea1e (context), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-477f740024154757ab82286e (context), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-40242da123239211dac8adde (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-178665fce925f4138e9727f4 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-820b1d019443bbba5e87a059 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-6a0595aee902b3ef6999339c (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-7de17f325e2ea96aa16445cd (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-22fe59e43e635d93bfd91e50 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-e63ae39aa7295325930e6aa1 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-a3ca05d5aa8a8962789d71f2 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-415354cbf074d458b1e3f21e (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-f9861c850f8b55981cd291d4 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-1d8b15ef759f7e833d1b5eec (context), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7","kind":"obligation","title":"PC 124 employer pays the legal indemnity of at least EUR 2 per day of temporary unemployment when Constructiv pays none (CAO 5 February 2026 art. 14 c)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-05d5d9a728afb4c1fb637acb","quote":"§ 8 van de wet van 3 juli 1978 betreffende de"},{"id":"e2","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-9746cc2ea87a082b13778d73","quote":"c) Voor de dagen tijdelijke werkloosheid"},{"id":"e3","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-9746cc2ea87a082b13778d73","quote":"wegens schorsing van de arbeids-"},{"id":"e4","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-508541dfef0bcab145f74053","quote":"50 en 51 van de voormelde wet van 3 juli"},{"id":"e5","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-508541dfef0bcab145f74053","quote":"1978 waarvoor Constructiv noch een"},{"id":"e6","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-508541dfef0bcab145f74053","quote":"de wettelijke vergoeding toekent, betaalt de"},{"id":"e7","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-508541dfef0bcab145f74053","quote":"werkgever de wettelijke vergoeding aan de"},{"id":"e8","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-508541dfef0bcab145f74053","quote":"Als bewijs van uitputting van zijn rechten bij"},{"id":"e9","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-508541dfef0bcab145f74053","quote":"uitbetalingsinstelling een attest dat hij aan"},{"id":"e10","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-508541dfef0bcab145f74053","quote":"zijn werkgever moet overhandigen om de"},{"id":"e11","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-508541dfef0bcab145f74053","quote":"datum vanaf wanneer de werkgever moet"},{"id":"e12","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-508541dfef0bcab145f74053","quote":"tussenkomen tot op het einde van het"},{"id":"e13","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-508541dfef0bcab145f74053","quote":"vergoeding bedraagt minimum 2 € per dag"},{"id":"e14","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-9746cc2ea87a082b13778d73","quote":"belope van 60 dagen per dienstjaar"},{"id":"e15","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-40242da123239211dac8adde","quote":"Ze treedt in werking op 1 oktober 2025 en houdt"},{"id":"e16","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-40242da123239211dac8adde","quote":"op van kracht te zijn op 30 september 2027."},{"id":"e17","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-40242da123239211dac8adde","quote":"(registratienummer 181715/CO/124) op."},{"id":"e18","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-820b1d019443bbba5e87a059","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van aanvullende werkloosheidsuitkeringen en van de wettelijke vergoeding."},{"id":"e19","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-7de17f325e2ea96aa16445cd","quote":"Inhoudstafel van 12 november 2026"},{"id":"e20","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-e63ae39aa7295325930e6aa1","quote":"Ze treedt in werking op 1 oktober 2025 en houdt op van kracht te zijn op 30 september 2027."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding"},{"id":"e23","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-f9861c850f8b55981cd291d4","quote":"Deze collectieve arbeidsovereenkomst is eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in § 1, 1ste lid, en op het uitzendkantoor dat hen ter beschikking stelt."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."}],"actor":{"text":"PC 124 employer of a worker on temporary unemployment under arts. 49, 50 or 51 of the Employment Contracts Act of 3 July 1978 (bad weather, technical breakdown, economic reasons). The agreement also applies to agency workers placed with such an undertaking and to the agency that places them (art. 1, § 2).","evidenceIds":["e2","e3","e4","e23"]},"action":{"text":"Pays the worker the legal indemnity (supplement under art. 51 § 8 of the Employment Contracts Act) for the days for which Constructiv grants neither a frost allowance, a construction allowance nor the legal indemnity.","evidenceIds":["e1","e5","e6","e7"]},"conditions":[{"text":"The worker proves exhaustion of his Constructiv rights with an attestation from his payment institution and hands it to the employer to obtain payment; the attestation states from which date until the end of the service year the employer must pay.","evidenceIds":["e8","e9","e10","e11","e12"]},{"text":"Context: for holders of a valid \"rechthebbende\" card the legal indemnity is included in the frost and construction allowances (art. 14 a); for other workers receiving the main unemployment benefit the payment institutions pay it (EUR 2 per day in a 5-day week) for frost days and for up to 60 other days of economic, bad-weather or technical temporary unemployment per service year (art. 14 b). The employer's duty covers the days for which Constructiv grants none of these.","evidenceIds":["e14"]}],"timing":[{"text":"From the date stated on the attestation until the end of the service year.","evidenceIds":["e11","e12"]},{"text":"Fixed-term CAO in force from 1 October 2025 to 30 September 2027; it abrogates the CAO of 26 June 2023 (181715/CO/124) from 1 October 2025.","evidenceIds":["e15","e16","e17"]},{"text":"General binding force: the agreement (199120/CO/124) was made generally binding by the royal decree of 22 October 2026 (Belgian Official Gazette of 12 November 2026), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 October 2025, more than a year before 12 November 2026, so it is generally binding only from 12 November 2025. From 1 October to 11 November 2025 it bound the signatory organisations, the employers that are members of them or signed it, and their workers (art. 19 of that Act); the position of other PC 124 employers in that period is not settled here.","evidenceIds":["e18","e19","e20","e21","e22"]}],"quantities":[{"text":"At least EUR 2 per day of temporary unemployment.","evidenceIds":["e13"]}],"limitations":["Research package rq-53a2e2a5a315944b9ae73fd50877a856 (p-508541dfef0bcab145f74053, p-40242da123239211dac8adde). Art. 14 c starts on the preceding passage p-9746cc2ea87a082b13778d73 (context).","The statutory supplement itself (art. 51 § 8 of the Act of 3 July 1978, at least EUR 2 per day not worked) is recorded in lk-2999ef4b-ec18-43e4-9771-f22ab0ab85e4 and, together with this agreement, in lk-829a947b-1d97-4472-94db-ac9edd53818f; this agreement only organises who pays it in PC 124.","The replaced CAO of 26 June 2023 (181715/CO/124) is not archived in the repository. The agreement of 3 July 2025 (made generally binding by royal decree of 11 January 2026, Official Gazette 23 January 2026, archived as pc124-extension-cao-2025-07-03-binding-2026-01-11) extended it to 31 December 2025 (art. 3, p-dc25936b21812f56c7487233), but the agreement of 5 February 2026 abrogates it from 1 October 2025. \"Service year\" (dienstjaar) is Constructiv's year running 1 October-30 September (see art. 7 § 2 of this CAO); this reading of the term was not separately verified.","For Flie, an attestation from the worker triggers an employer payroll item per temporary-unemployment day; amount and day count should come from the payroll provider.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 5 February 2026 on supplementary unemployment allowances (199120/CO/124) was declared generally binding by royal decree of 22 October 2026 (archived as pc124-supplementary-unemployment-cao-binding-2026-10-22, Official Gazette 12 November 2026), whose annex reproduces the agreement. Evidence quotes come from the deposited copy, not from the Gazette text; the start of the general binding force is in the timing claims.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-11-12","evidenceIds":["e20","e19","e21"],"note":"Safe start for every PC 124 employer. The agreement itself is in force from 1 October 2025 and bound the signatory organisations and their member employers from that day. The royal decree that makes it generally binding was published on 12 November 2026 and can work back at most one year (art. 32 of the Act of 5 December 1968), so it binds the other employers from 12 November 2025. The date is derived from these texts."},"applicationUntil":{"status":"KNOWN","value":"2027-10-01","evidenceIds":["e20","e24"],"note":"Exclusive. The agreement ends on 30 September 2027, and the binding royal decree ends with it (art. 33 of the Act of 5 December 1968). The duty in the Act of 3 July 1978, art. 51 § 8, does not end with the agreement."},"verifiedOn":"2026-12-24"}}
```

## lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57

- inputSha256: `dfa0e8ed45796acef183fcec26dbac0dd8d09ad62d1e4f038cd1b22415c59dbc`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-2948dc404ba31f41886950e8 (context), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-5453c2c5112bc2f5c7b45822 (cited), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-0ea898163a1e40d7fa3afd09 (context), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-d16a56faadbf462865fda424 (cited), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-0e6e0c103d353545e4f57ec3 (context), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-e67d877084703633e9a4f6b0 (context), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-ff1364b00a66687dc78d3fbd (cited), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-1f6d6708cf524a0cd8bde090 (cited), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-8e74cbfa4c9ad384e4bfda26 (cited), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-797736335d705e6b4d1521e3 (cited), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-05d5d9a728afb4c1fb637acb (context), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-477f740024154757ab82286e (context), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-40242da123239211dac8adde (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-178665fce925f4138e9727f4 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-820b1d019443bbba5e87a059 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-6a0595aee902b3ef6999339c (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-7de17f325e2ea96aa16445cd (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-22fe59e43e635d93bfd91e50 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-e63ae39aa7295325930e6aa1 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-a3ca05d5aa8a8962789d71f2 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-415354cbf074d458b1e3f21e (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-f9861c850f8b55981cd291d4 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-1d8b15ef759f7e833d1b5eec (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-0f467bce42cf53ba9aa15334 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-e36b614ca2907dd347815613 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-2dbc7ed67d4974624a43feb3 (context), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57","kind":"financial","title":"PC 124: Constructiv recovers construction allowances from the employer above 24 days of bad-weather or economic temporary unemployment, with surcharges for economic days 36-60","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-5453c2c5112bc2f5c7b45822","quote":"Artil<el 4. De vergoeding-bouw wordt"},{"id":"e2","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-d16a56faadbf462865fda424","quote":"60 dagen (kredietdagen) per dienstjaar, met"},{"id":"e3","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-ff1364b00a66687dc78d3fbd","quote":"Artikel 12. § 1. Onverminderd de bepalingen"},{"id":"e4","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-ff1364b00a66687dc78d3fbd","quote":"arbeidsovereenkomst, vordert Constructiv van"},{"id":"e5","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-ff1364b00a66687dc78d3fbd","quote":"bepaald, de terugbetaling van de aanvullende"},{"id":"e6","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-ff1364b00a66687dc78d3fbd","quote":"werden gesteld door die werkgever tijdens het"},{"id":"e7","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-ff1364b00a66687dc78d3fbd","quote":"volgende twee drempels overschrijdt:"},{"id":"e8","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-ff1364b00a66687dc78d3fbd","quote":"meer dan 24 dagen tijdelijke werl<loosheid"},{"id":"e9","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-ff1364b00a66687dc78d3fbd","quote":"ingevolge weerverlet (in de 6-dagenweel<);"},{"id":"e10","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-1f6d6708cf524a0cd8bde090","quote":"wegens gebrek aan werk om economische"},{"id":"e11","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-8e74cbfa4c9ad384e4bfda26","quote":"werkloosheid ingevolge weerverlet boven de"},{"id":"e12","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-8e74cbfa4c9ad384e4bfda26","quote":"vermelde drempel van 24 dagen (tot en met de"},{"id":"e13","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-8e74cbfa4c9ad384e4bfda26","quote":"so= dag)."},{"id":"e14","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-797736335d705e6b4d1521e3","quote":"de dagen tijdelijl<e werl<loosheid wegens gebrek"},{"id":"e15","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-797736335d705e6b4d1521e3","quote":"aan werk om economische redenen boven de"},{"id":"e16","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-797736335d705e6b4d1521e3","quote":"60sle dag), In dat geval wordt het bedrag dat de"},{"id":"e17","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-797736335d705e6b4d1521e3","quote":"werkgever moet terugbetalen verhoogd met:"},{"id":"e18","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-797736335d705e6b4d1521e3","quote":"15 €/dag vanaf de 36sle t.e.m. de 44sle dag;"},{"id":"e19","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-797736335d705e6b4d1521e3","quote":"- 30 €/dag vanaf de 45sle t.e.m. de 60sle dag."},{"id":"e20","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-40242da123239211dac8adde","quote":"Ze treedt in werking op 1 oktober 2025 en houdt"},{"id":"e21","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-40242da123239211dac8adde","quote":"op van kracht te zijn op 30 september 2027."},{"id":"e22","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-40242da123239211dac8adde","quote":"(registratienummer 181715/CO/124) op."},{"id":"e23","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-820b1d019443bbba5e87a059","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van aanvullende werkloosheidsuitkeringen en van de wettelijke vergoeding."},{"id":"e24","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-7de17f325e2ea96aa16445cd","quote":"Inhoudstafel van 12 november 2026"},{"id":"e25","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-e63ae39aa7295325930e6aa1","quote":"Ze treedt in werking op 1 oktober 2025 en houdt op van kracht te zijn op 30 september 2027."},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding"},{"id":"e28","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-f9861c850f8b55981cd291d4","quote":"Deze collectieve arbeidsovereenkomst is eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in § 1, 1ste lid, en op het uitzendkantoor dat hen ter beschikking stelt."},{"id":"e29","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-e36b614ca2907dd347815613","quote":"komen de vergoedingen-bouw uitbetaald tijdens geprogrammeerde winteropleidingen niet in mindering op het aantal kredietdagen"},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."}],"actor":{"text":"PC 124 employer that put workers on temporary unemployment during the current service year. The agreement also applies to agency workers placed with such an undertaking and to the agency that places them (art. 1, § 2).","evidenceIds":["e4","e6","e28"]},"action":{"text":"Must reimburse Constructiv the supplementary construction allowances (vergoeding-bouw) paid to its workers beyond the 24-day threshold.","evidenceIds":["e1","e3","e4","e5","e7"]},"conditions":[{"text":"Threshold (a): construction allowances granted for more than 24 days of temporary unemployment due to bad weather (6-day week); recovery covers the bad-weather days above 24, up to the 60th day.","evidenceIds":["e8","e9","e11","e12","e13"]},{"text":"Threshold (b): construction allowances granted for more than 24 days of temporary unemployment for economic reasons (6-day week); recovery covers the economic days above 24, up to the 60th day.","evidenceIds":["e10","e14","e15","e16"]},{"text":"The construction allowance is paid for at most 60 credit days per service year; allowances paid during programmed winter training are not deducted from those credit days (art. 5, § 2).","evidenceIds":["e2","e29"]}],"timing":[{"text":"Fixed-term CAO in force from 1 October 2025 to 30 September 2027; it abrogates the CAO of 26 June 2023 (181715/CO/124) from 1 October 2025.","evidenceIds":["e20","e21","e22"]},{"text":"General binding force: the agreement (199120/CO/124) was made generally binding by the royal decree of 22 October 2026 (Belgian Official Gazette of 12 November 2026), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 October 2025, more than a year before 12 November 2026, so it is generally binding only from 12 November 2025. From 1 October to 11 November 2025 it bound the signatory organisations, the employers that are members of them or signed it, and their workers (art. 19 of that Act); the position of other PC 124 employers in that period is not settled here.","evidenceIds":["e23","e24","e25","e26","e27"]}],"quantities":[{"text":"Recovery from day 25 up to day 60 per category; for economic unemployment the amount is increased by EUR 15 per day for days 36-44 and EUR 30 per day for days 45-60.","evidenceIds":["e12","e13","e16","e17","e18","e19"]}],"limitations":["Research package rq-53a2e2a5a315944b9ae73fd50877a856 (p-ff1364b00a66687dc78d3fbd, p-8e74cbfa4c9ad384e4bfda26, p-797736335d705e6b4d1521e3, p-40242da123239211dac8adde). Threshold (b) continues on p-1f6d6708cf524a0cd8bde090 (context).","OCR: \"so= dag\" in § 2 and \"60sle\" in § 3 are read as \"60ste\" (60th day); the French column of § 3 also reads \"so=\" while the surcharge lines read \"60sle\"/\"60ème\". The Gazette annex of the binding royal decree reads \"60ste dag\" in both paragraphs and confirms the surcharge brackets (36th to 44th day, 45th to 60th day).","The daily allowance amounts of art. 7 § 1 (EUR 6.34-10.85 by wage category, raised by EUR 0.50 to EUR 6.84-11.35 from 1 April 2026) are outside the assigned passages and were not proposed here.","This record covers art. 12 only, which applies without prejudice to chapter VIII of the agreement. Under art. 15 of that chapter Constructiv also recovers the legal indemnity from the employer, including for the first 24 days once a threshold is exceeded; that recovery is recorded in lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6.","The replaced CAO of 26 June 2023 (181715/CO/124) is not archived in the repository. The agreement of 3 July 2025 (made generally binding by royal decree of 11 January 2026, Official Gazette 23 January 2026, archived as pc124-extension-cao-2025-07-03-binding-2026-01-11) extended it to 31 December 2025 (art. 3, p-dc25936b21812f56c7487233), but the agreement of 5 February 2026 abrogates it from 1 October 2025. \"Service year\" (dienstjaar) is Constructiv's year running 1 October-30 September (see art. 7 § 2 of this CAO); this reading of the term was not separately verified.","For Flie, the employer's count of bad-weather and economic temporary unemployment days per service year is cost-relevant; Constructiv calculates the recovery.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 5 February 2026 on supplementary unemployment allowances (199120/CO/124) was declared generally binding by royal decree of 22 October 2026 (archived as pc124-supplementary-unemployment-cao-binding-2026-10-22, Official Gazette 12 November 2026), whose annex reproduces the agreement. Evidence quotes come from the deposited copy, not from the Gazette text; the start of the general binding force is in the timing claims.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-11-12","evidenceIds":["e25","e24","e26"],"note":"Safe start for every PC 124 employer. The agreement itself is in force from 1 October 2025 and bound the signatory organisations and their member employers from that day. The royal decree that makes it generally binding was published on 12 November 2026 and can work back at most one year (art. 32 of the Act of 5 December 1968), so it binds the other employers from 12 November 2025. The date is derived from these texts."},"applicationUntil":{"status":"KNOWN","value":"2027-10-01","evidenceIds":["e25","e30"],"note":"Exclusive. The agreement ends on 30 September 2027, and the binding royal decree ends with it (art. 33 of the Act of 5 December 1968)."},"verifiedOn":"2026-12-24"}}
```

## lk-91db312c-7e82-47f5-b6bf-7979e68665cc

- inputSha256: `ba69622bb07d675f9ed1b44526c7e1e50a84584274ab3b3b493edd1e1cd7f21e`
- dependencyDigests: `{}`
- passages: pc124-economic-unemployment-conditions-royal-decree-1999/p-38d7ef5b3df4aaab34669d0a (context), pc124-economic-unemployment-conditions-royal-decree-1999/p-9991731915a3f8bc48272048 (cited), pc124-economic-unemployment-conditions-royal-decree-1999/p-8f2f0dd862bfd97e585fddb6 (context), pc124-economic-unemployment-conditions-royal-decree-1999/p-a087ad00e1eb1c22b98f39f6 (context), pc124-economic-unemployment-conditions-royal-decree-1999/p-69a922011347120e4bde28aa (cited), pc124-economic-unemployment-conditions-royal-decree-1999/p-ffb0389bcaac6c53b3b4149f (cited), pc124-economic-unemployment-conditions-royal-decree-1999/p-a37ef78f49b68b4839ec08e5 (cited), pc124-economic-unemployment-conditions-royal-decree-1999/p-891ec3e063d3584d7b1b30f7 (cited), pc124-economic-unemployment-conditions-royal-decree-1999/p-14272cf856eed6cef0cd8f62 (cited), pc124-economic-unemployment-conditions-royal-decree-1999/p-28dc1cebc43e4116ab61fe76 (cited), pc124-economic-unemployment-conditions-royal-decree-1999/p-88b608a8501ed7ba82788a34 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-91db312c-7e82-47f5-b6bf-7979e68665cc","kind":"obligation","title":"Royal decree of 3 May 1999 (PC 124 economic unemployment, expired 1 June 2000): full suspension for lack of work required notice to workers by posting or individual writing at the latest on Wednesday for a Monday start, at most eight weeks, and a registered copy to the RVA office the same Wednesday","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-economic-unemployment-conditions-royal-decree-1999","passageId":"p-9991731915a3f8bc48272048","quote":"Inwerkingtreding : 1 juni 1999"},{"id":"e2","sourceId":"pc124-economic-unemployment-conditions-royal-decree-1999","passageId":"p-9991731915a3f8bc48272048","quote":"Opheffing : 1 juni 2000"},{"id":"e3","sourceId":"pc124-economic-unemployment-conditions-royal-decree-1999","passageId":"p-69a922011347120e4bde28aa","quote":"Artikel 1. Dit besluit is van toepassing op de werkgevers en op de werklieden die onder het Paritair Comit"},{"id":"e4","sourceId":"pc124-economic-unemployment-conditions-royal-decree-1999","passageId":"p-ffb0389bcaac6c53b3b4149f","quote":"Bij gebrek aan werk wegens economische oorzaken, mag de uitvoering van de arbeidsovereenkomst voor werklieden geheel worden geschorst, mits er een kennisgeving wordt gedaan"},{"id":"e5","sourceId":"pc124-economic-unemployment-conditions-royal-decree-1999","passageId":"p-ffb0389bcaac6c53b3b4149f","quote":"hetzij door aanplakking van een bericht, wanneer alle werklieden van de onderneming of van een bouwplaats collectief werkloos worden gesteld"},{"id":"e6","sourceId":"pc124-economic-unemployment-conditions-royal-decree-1999","passageId":"p-ffb0389bcaac6c53b3b4149f","quote":"hetzij door overhandiging aan de werkman van een geschrift, wanneer slechts een gedeelte van de werklieden van de onderneming of van een bepaalde bouwplaats werkloos worden gesteld."},{"id":"e7","sourceId":"pc124-economic-unemployment-conditions-royal-decree-1999","passageId":"p-ffb0389bcaac6c53b3b4149f","quote":"Het geschrift wordt per post verstuurd aan de werkman, die wegens gerechtvaardigde afwezigheid geen kennis kon nemen van het bericht"},{"id":"e8","sourceId":"pc124-economic-unemployment-conditions-royal-decree-1999","passageId":"p-ffb0389bcaac6c53b3b4149f","quote":"De kennisgeving moet ten laatste op een woensdag gebeuren, opdat de volledige schorsing de volgende maandag kan beginnen te lopen."},{"id":"e9","sourceId":"pc124-economic-unemployment-conditions-royal-decree-1999","passageId":"p-a37ef78f49b68b4839ec08e5","quote":"mag acht weken niet overschrijden."},{"id":"e10","sourceId":"pc124-economic-unemployment-conditions-royal-decree-1999","passageId":"p-891ec3e063d3584d7b1b30f7","quote":"Een kopie van het bericht of het dubbel van het geschrift, zoals bedoeld in artikel 2, moet onder een bij de post aangetekende omslag"},{"id":"e11","sourceId":"pc124-economic-unemployment-conditions-royal-decree-1999","passageId":"p-891ec3e063d3584d7b1b30f7","quote":"ten laatste de woensdag van de week waarin de kennisgeving geschiedt, worden gezonden aan het bureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is."},{"id":"e12","sourceId":"pc124-economic-unemployment-conditions-royal-decree-1999","passageId":"p-14272cf856eed6cef0cd8f62","quote":"vermelden de datum waarop de volledige schorsing van de uitvoering van de overeenkomst zal ingaan en de datum waarop die schorsing een einde zal nemen."},{"id":"e13","sourceId":"pc124-economic-unemployment-conditions-royal-decree-1999","passageId":"p-14272cf856eed6cef0cd8f62","quote":"De in artikel 4 bedoelde mededeling vermeldt daarenboven de economische oorzaken die de volledige schorsing van de uitvoering van de overeenkomst rechtvaardigen"},{"id":"e14","sourceId":"pc124-economic-unemployment-conditions-royal-decree-1999","passageId":"p-28dc1cebc43e4116ab61fe76","quote":"Art. 6. Dit besluit treedt in werking op 1 juni 1999 en treedt buiten werking op 1 juni 2000."},{"id":"e15","sourceId":"pc124-economic-unemployment-conditions-royal-decree-1999","passageId":"p-ffb0389bcaac6c53b3b4149f","quote":"of het geschrift niet in ontvangst kon nemen."}],"actor":{"text":"Employers and blue-collar workers under Joint Committee 124 (construction), from 1 June 1999 to 1 June 2000.","evidenceIds":["e1","e2","e3"]},"action":{"text":"The employer could fully suspend a blue-collar worker's contract for lack of work for economic reasons only after notice: a posted notice when all workers of the undertaking or of a site were made unemployed collectively, or a written notice handed to each worker when only part of them were; a copy had to be sent by registered post to the local RVA office.","evidenceIds":["e4","e5","e6","e10","e11"]},"conditions":[{"text":"The written notice was sent by post to a worker who, because of a justified absence, could not take note of the posted notice or could not receive the written notice.","evidenceIds":["e7","e15"]},{"text":"The notice and the RVA communication state the start and end dates of the suspension; the RVA communication also states the economic causes and either the names, first names and addresses of the workers or the departments concerned.","evidenceIds":["e12","e13"]}],"timing":[{"text":"Notice at the latest on a Wednesday so that the full suspension can start the following Monday; the copy to the RVA at the latest on the Wednesday of the week of the notice.","evidenceIds":["e8","e11"]},{"text":"In force from 1 June 1999; ceased to apply on 1 June 2000 (art. 6).","evidenceIds":["e1","e2","e14"]}],"quantities":[{"text":"Full suspension of at most eight weeks.","evidenceIds":["e9"]}],"limitations":["Research package rq-0ef0c66549072e1050203166f628d75b (batch P1-041). Assigned passages: p-ffb0389bcaac6c53b3b4149f (art. 2) and p-891ec3e063d3584d7b1b30f7 (art. 4); arts. 1, 3, 5 and the Justel title block are context.","Royal decree of 3 May 1999 (Official Gazette 23 June 1999, Numac 1999012342) under art. 51 § 1 of the Employment Contracts Act of 3 July 1978, temporary: art. 6 sets entry into force on 1 June 1999 and expiry on 1 June 2000 (repository status SUPERSEDED). Historical only; it is not the current regime.","The current PC 124 regime for economic unemployment is in the royal decree of 30 July 2010 (archived as pc124-economic-unemployment-royal-decree-2010) and art. 51 of the Act of 3 July 1978 (see lk-8f6da454 for the general seven-day notice and electronic RVA notice). Do not confuse this decree with the other royal decree of 3 May 1999 on the monthly RVA notification for PC 124, repealed by the royal decree of 13 March 2011, or with the royal decree of 3 May 1999 on the 'normal wage' (lk-9e084cd6).","HTML Gazette or Justel text extracted per block; accented characters are partly replaced by '�' in the extraction and quotes stop before them.","For Flie: no current effect; useful only to explain historical temporary-unemployment records from 1999-2000.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1999-06-01","evidenceIds":["e14"],"note":"Art. 6: in force on 1 June 1999. The decree was published only on 23 June 1999."},"applicationUntil":{"status":"KNOWN","value":"2000-06-01","evidenceIds":["e14"],"note":"Exclusive. Art. 6: the decree ceases to be in force on 1 June 2000, so 31 May 2000 was its last day."},"verifiedOn":"2026-12-24"}}
```

## lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1

- inputSha256: `e6c302a996456b040673b20a5f048cf4cfa88320037bc4f7b7838f70ac18cfe0`
- dependencyDigests: `{}`
- passages: pc124-frost-allowance-cao-binding-2026-10-22/p-2b414d13ba3c8d114aa4c723 (cited), pc124-frost-allowance-cao-binding-2026-10-22/p-74b2983a37aeb1a97e5d37f9 (context), pc124-frost-allowance-cao-binding-2026-10-22/p-e1b317f43f114b740cfd560b (cited), pc124-frost-allowance-cao-binding-2026-10-22/p-68463ed5995582570f8cc08d (cited), pc124-frost-allowance-cao-binding-2026-10-22/p-0b9d784ee296c1515f31e12b (cited), pc124-frost-allowance-cao-binding-2026-10-22/p-aec7793199330205ea199cbd (context), pc124-frost-allowance-cao-binding-2026-10-22/p-ce04b1587e2c6c7ba1095a3a (cited), pc124-frost-allowance-cao-binding-2026-10-22/p-2e23de1f99482586f80ad717 (context), pc124-frost-allowance-cao-binding-2026-10-22/p-3ecf8d6fe3b0810663b0d6d6 (context), pc124-frost-allowance-binding-royal-decree-2024-01-25/p-aaca73633bd0c594d0a9885b (cited), pc124-frost-allowance-binding-royal-decree-2024-01-25/p-d02693866e6fd6015d86aa28 (context), pc124-frost-allowance-binding-royal-decree-2024-01-25/p-720d476872879c25be56962e (cited), pc124-frost-allowance-binding-royal-decree-2024-01-25/p-a5298f5f76e3e046bbf545e0 (cited), pc124-frost-allowance-binding-royal-decree-2024-01-25/p-746162a0c9474b2ef944a6ec (context), pc124-frost-allowance-binding-royal-decree-2024-01-25/p-7be01f6da141a5e6107f0ad2 (context), pc124-frost-allowance-binding-royal-decree-2024-01-25/p-29dcde44c655e801fa4cba10 (cited), pc124-frost-allowance-binding-royal-decree-2024-01-25/p-37e70d16c9e564d609779d3c (context), pc124-frost-allowance-binding-royal-decree-2024-01-25/p-90d9f928caf5e92a5115033c (context), pc124-frost-allowance-binding-royal-decree-2024-01-25/p-f25afb6117ae18f7e10ebd5f (cited), pc124-frost-allowance-binding-royal-decree-2024-01-25/p-52f5a3edfb216d840a7eefbe (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-dc25936b21812f56c7487233 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-f46b02ed20d9b6c550a4695b (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-305534be350c536eb620f16c (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a55451a476d8bf4a01688b77 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-ad492a1848842f83193deeff (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-2d9531bf87846732f48f85de (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-fa62c8147e946f7cb029fb13 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-570a9cf8be09073fa704809f (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a90632d1e1e2ae50188db9df (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-45832e2b742ea7f37a7887e7 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1","kind":"reference","title":"Royal decree of 22 October 2026 (Official Gazette 12 November 2026) makes generally binding the PC 124 CAO of 5 February 2026 on Constructiv's special supplementary frost allowance (199118/CO/124), which runs from 1 October 2025 to 30 September 2027 and repeals 181716/CO/124 from 1 October 2025","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-frost-allowance-cao-binding-2026-10-22","passageId":"p-2b414d13ba3c8d114aa4c723","quote":"Inhoudstafel van 12 november 2026"},{"id":"e2","sourceId":"pc124-frost-allowance-cao-binding-2026-10-22","passageId":"p-e1b317f43f114b740cfd560b","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026"},{"id":"e3","sourceId":"pc124-frost-allowance-cao-binding-2026-10-22","passageId":"p-68463ed5995582570f8cc08d","quote":"Toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding (Overeenkomst geregistreerd op 7 april 2026 onder het nummer 199118/CO/124)"},{"id":"e4","sourceId":"pc124-frost-allowance-cao-binding-2026-10-22","passageId":"p-ce04b1587e2c6c7ba1095a3a","quote":"Art. 7. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 oktober 2025 en houdt op van kracht te zijn op 30 september 2027."},{"id":"e5","sourceId":"pc124-frost-allowance-cao-binding-2026-10-22","passageId":"p-ce04b1587e2c6c7ba1095a3a","quote":"Deze collectieve arbeidsovereenkomst heft vanaf 1 oktober 2025 de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding (registratienummer 181716/CO/124) op."},{"id":"e6","sourceId":"pc124-frost-allowance-cao-binding-2026-10-22","passageId":"p-0b9d784ee296c1515f31e12b","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comit"},{"id":"e7","sourceId":"pc124-frost-allowance-binding-royal-decree-2024-01-25","passageId":"p-aaca73633bd0c594d0a9885b","quote":"Inhoudstafel van 15 februari 2024"},{"id":"e8","sourceId":"pc124-frost-allowance-binding-royal-decree-2024-01-25","passageId":"p-720d476872879c25be56962e","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e9","sourceId":"pc124-frost-allowance-binding-royal-decree-2024-01-25","passageId":"p-a5298f5f76e3e046bbf545e0","quote":"(Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181716/CO/124)"},{"id":"e10","sourceId":"pc124-frost-allowance-binding-royal-decree-2024-01-25","passageId":"p-29dcde44c655e801fa4cba10","quote":"Art. 3. Het forfaitair dagbedrag van de bijzondere aanvullende vorstvergoeding is gelijk aan 5,35 EUR bruto"},{"id":"e11","sourceId":"pc124-frost-allowance-binding-royal-decree-2024-01-25","passageId":"p-f25afb6117ae18f7e10ebd5f","quote":"Ze treedt in werking op 1 oktober 2023 en houdt op van kracht te zijn op 30 september 2025."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"de bekendmaking ervan terugwerken."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding"},{"id":"e16","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-f46b02ed20d9b6c550a4695b","quote":"(registratienummer : 181716/CO/124) wordt artikel 7 vervangen door de volgende bepaling :\n\"Art. 7. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 oktober 2023 en houdt op van kracht te zijn op 31 december 2025.\"."},{"id":"e17","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-ad492a1848842f83193deeff","quote":"In afwijking op het 1ste lid treden de artikelen 3 en 4 in werking op 1 oktober 2025 en houden op van kracht te zijn op 31 december 2025."},{"id":"e18","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-570a9cf8be09073fa704809f","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 3 juli 2025"},{"id":"e19","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-45832e2b742ea7f37a7887e7","quote":"Inhoudstafel van 23 januari 2026"},{"id":"e20","sourceId":"pc124-frost-allowance-cao-binding-2026-10-22","passageId":"p-ce04b1587e2c6c7ba1095a3a","quote":"Ze treedt in werking op 1 oktober 2025 en houdt op van kracht te zijn op 30 september 2027."}],"actor":{"text":"Employers and blue-collar workers under Joint Committee 124 (construction).","evidenceIds":["e6"]},"action":{"text":"The royal decree declares generally binding the annexed agreement of 5 February 2026 on the special supplementary frost allowance paid by Constructiv (registered 7 April 2026 under 199118/CO/124).","evidenceIds":["e2","e3"]},"timing":[{"text":"The agreement is concluded for a fixed term from 1 October 2025 to 30 September 2027 and repeals from 1 October 2025 the agreement of 26 June 2023 on the same allowance (181716/CO/124).","evidenceIds":["e4","e5"]},{"text":"Royal decree published in the Official Gazette of 12 November 2026.","evidenceIds":["e1"]},{"text":"Under art. 32 of the Act of 5 December 1968 the general-binding royal decree takes effect from the agreement's entry into force but can never take effect more than one year before its publication: with publication on 12 November 2026, the decree takes effect from 12 November 2025, not from 1 October 2025. From 1 October 2025 to 11 November 2025 the agreement binds only the signatory organisations, the employers that are members of them or signed it, and their workers (art. 19); which rules on this allowance bind other PC 124 employers in that period, including the extended agreement of 26 June 2023, is not settled here. Under art. 33 the decree ceases to have effect when the fixed term ends (30 September 2027).","evidenceIds":["e1","e4","e12","e13","e14","e15"]},{"text":"The repealed agreement of 26 June 2023 (registered 21 August 2023 under 181716/CO/124) had itself been made generally binding by royal decree of 25 January 2024 (Official Gazette 15 February 2024); its Gazette annex gives EUR 5.35 gross a day and a term from 1 October 2023 to 30 September 2025. The agreement of 3 July 2025 (made generally binding by royal decree of 11 January 2026, Official Gazette 23 January 2026) extended that term to 31 December 2025 (art. 4, in force from 1 October 2025 under art. 14), but the agreement of 5 February 2026 repeals the 2023 agreement from 1 October 2025.","evidenceIds":["e7","e8","e9","e10","e11","e16","e17","e18","e19","e5"]}],"limitations":["Research package rq-5b7fb757f2bb01f37c6974ca5b6db628 (batch P1-041). Assigned passage: p-ce04b1587e2c6c7ba1095a3a (art. 7 of the annexed agreement and the closing formula); art. 1 of the decree, the annex heading and art. 1 of the agreement are context.","Royal decree of 22 October 2026 (legislation, Numac 2026202561) under art. 28 of the Act of 5 December 1968; the annex is the sectoral agreement. The decree itself contains no entry-into-force clause in the archived text; its effect follows arts. 32 and 33 of the Act of 5 December 1968 (see timing).","The substance of the agreement (EUR 6 gross per day for bad-weather days with frost allowance in the winters named in art. 2, paid by Constructiv in June 2026 and June 2027, minimum EUR 15) is already stated, from the deposited agreement, in lk-86a0cd96 (batch P1-040), which also records this binding decree; this proposition does not repeat it. The Gazette annex carries the same dates as the deposited text, including the drafting question on which winters are meant (noted in lk-86a0cd96). The repealed agreement 181716/CO/124 is now archived as pc124-cao-2023-06-26-special-frost-allowance (deposited text) and its binding royal decree of 25 January 2024 (Official Gazette 15 February 2024, numac 2024200094) as pc124-frost-allowance-binding-royal-decree-2024-01-25, whose annex matches the deposited text on arts. 2, 3, 4 and 7 (compared 9 December 2026): EUR 5.35 gross a day (art. 3) for the winters 1 October 2022 - 30 April 2023 and 1 October 2023 - 30 April 2024 (art. 2), paid by Constructiv in June 2024 and June 2025 (art. 4), in force 1 October 2023 to 30 September 2025 (art. 7), a term that the agreement of 3 July 2025 (194542/CO/124, archived as pc124-extension-cao-2025-07-03-binding-2026-01-11, art. 4) extended to 31 December 2025.","HTML Gazette or Justel text extracted per block; accented characters are partly replaced by '�' in the extraction and quotes stop before them.","For Flie: the frost allowance agreement is generally binding on every PC 124 employer from 12 November 2025 (art. 32 of the Act of 5 December 1968) until 30 September 2027; for 1 October 2025 to 11 November 2025 it binds only employers bound under art. 19 of that Act (see timing for the extended 2023 agreement). Constructiv pays the allowance, the employer only records bad-weather days correctly.","LR5 improvement 2026-12-16: the date of general binding effect, previously 'not analysed' and described as 'normally the agreement's own start, retroactively', is now derived from art. 32 of the Act of 5 December 1968 (archived as collective-agreements-act-1968): no more than one year before publication on 12 November 2026, so from 12 November 2025; art. 19 (binding on signatories and members before that) and art. 33 (end of effect at expiry of the fixed term) added; the Flie note is dated accordingly.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-11-12","evidenceIds":["e20","e1","e12","e13"],"note":"Safe start for every PC 124 employer. The agreement itself is in force from 1 October 2025 and bound the signatory organisations and their member employers from that day. The royal decree that makes it generally binding was published on 12 November 2026 and can work back at most one year (art. 32 of the Act of 5 December 1968), so it binds the other employers from 12 November 2025. The date is derived from these texts."},"applicationUntil":{"status":"KNOWN","value":"2027-10-01","evidenceIds":["e20","e14"],"note":"Exclusive. The agreement ends on 30 September 2027, and the binding royal decree ends with it (art. 33 of the Act of 5 December 1968)."},"verifiedOn":"2026-12-24"}}
```

## lk-44b538b8-f7ee-4d5f-8d4d-6da301ee38c1

- inputSha256: `89b6679a2830b2d543e81fbae2bb91d82e5fe82c6fad6c1e207a9efa3e26f1c0`
- dependencyDigests: `{"lk-85e730cb-2391-4fba-b812-63f2c58e0cab": "ee02d1ecaeae43041f7aff94a4b2282c3039743d662ae107321cf6eec1c4e919", "lk-e56a6027-9a83-4511-8447-c6457d227bc3": "756c6ac284e672f2ad9351627f28c69235debbddb9575304a405f9d0f671073a", "lk-eaed5143-e23d-4a30-8b76-016ae9e6b671": "70f0b50024fbac1ee38f112ab307f67f6fdf1f5a48790d644050071e8a420070"}`
- passages: programme-act-2023-12-22/p-c9a192b1149e2e4c883e550f (cited), programme-act-2023-12-22/p-5294aead765ac16d3fcd1313 (cited), programme-act-2023-12-22/p-fd19196207bd85e22342d353 (context), royal-decree-38-1967/p-ea1fb4337703c7a8a84c0742 (context), royal-decree-38-1967/p-ab88a441f6e72d3673616af4 (cited), royal-decree-38-1967/p-79e03f34c9e05ef215393aee (cited), royal-decree-38-1967/p-b0609055748760742e101aa4 (cited), programme-act-2023-12-22/p-9456777709dcfcc56f039770 (context), royal-decree-38-1967/p-d4fc40376c422faa2f6e736c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-44b538b8-f7ee-4d5f-8d4d-6da301ee38c1","kind":"deadline","title":"Transitional, expired (art. 78 Programme Act 22 December 2023; 1 July to 31 December 2024): companies and self-employed persons performing art. 30bis construction works had to send the art. 23bis/1 working-partner and art. 23bis/2 helper information for persons already active or starting in the semester of entry into force before the end of that semester","actor":{"text":"(§ 1) A company within art. 23bis/1 of royal decree no. 38 (subject to Belgian corporate tax or non-resident tax and performing works within art. 30bis, § 1, 1°, a) of the Act of 27 June 1969) in which a person starts an activity as working partner during the semester of entry into force of art. 23bis/1, or already carried one out at that entry into force; (§ 2) a self-employed person within art. 23bis/2 (performing such works) assisted by a helper who starts as helper during the semester of entry into force of art. 23bis/2, or was already active as helper at that entry into force.","evidenceIds":["e1","e2","e3","e5"]},"action":{"text":"Had to send the information referred to in art. 23bis/1 (working partners) or art. 23bis/2 (helpers) concerning those persons, that is the information to be entered in the Crossroads Bank for Enterprises (KBO) under those articles, before the end of the semester of entry into force of the respective article.","evidenceIds":["e1","e2","e4","e6"]},"conditions":[{"text":"Company duty (§ 1): the company is subject to Belgian corporate tax or Belgian non-resident tax and performs works within art. 30bis, § 1, 1°, a) of the Act of 27 June 1969 (scope of art. 23bis/1, to which art. 78 refers).","evidenceIds":["e1","e3"]},{"text":"Self-employed duty (§ 2): the self-employed person performs works within art. 30bis, § 1, 1°, a) of the Act of 27 June 1969 (scope of art. 23bis/2, to which art. 78 refers).","evidenceIds":["e2","e5"]},{"text":"The working partner or helper either started in that capacity during the semester of entry into force of the relevant article, or was already active at that entry into force. A person who starts later falls under the ordinary timing of art. 23bis/1 or 23bis/2 (before the start), not under this transitional deadline.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Before the end of the semester of entry into force of art. 23bis/1 (working partners) or art. 23bis/2 (helpers) ('vóór het einde van het semester van de inwerkingtreding').","evidenceIds":["e1","e2"]},{"text":"Arts. 23bis/1 and 23bis/2 entered into force on 1 July 2024 (Justel notes; art. 77 sets 1 July 2024 as the latest date). The semester of entry into force therefore ended on 31 December 2024; art. 78 does not print that date.","evidenceIds":["e7","e8","e9"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Evidence is the archived Dutch consolidated eJustice text of the Programme Act of 22 December 2023 (NUMAC 2023048600, published 29 December 2023, text updated to 2 July 2026). It shows art. 78 as enacted, not the current consolidated wording of art. 23bis/1 and 23bis/2 of royal decree no. 38; check later amendments of Royal Decree no. 38 and the French text in the Belgian Official Gazette.","Split from lk-c64ce158-f637-4f6e-b2b1-ab5153bdd601 (art. 78 part). The semester is that of the entry into force of art. 23bis/1 and 23bis/2, whose commencement depends on art. 77 (lk-85e730cb-2391-4fba-b812-63f2c58e0cab). With a start on 1 July 2024 the semester ended on 31 December 2024; that is an inference, not a statement in art. 78, and the archive holds no royal decree that sets an earlier start.","The Justel notes in royal-decree-38-1967 give arts. 23bis/1 to 23bis/3 an entry into force of 1 July 2024 (p-79e03f34c9e05ef215393aee, p-b0609055748760742e101aa4, p-d4fc40376c422faa2f6e736c); the first two are quoted here as evidence of the start. Current force not certified.","LR5 improvement 2026-12-11: actor and title narrowed to the scope of arts. 23bis/1 and 23bis/2 of royal decree no. 38 (companies subject to Belgian corporate or non-resident tax performing art. 30bis, § 1, 1°, a) works; self-employed persons performing such works), with the 'during the semester of entry into force' qualifier for starters; scope passages cited as e3-e6 and conditions added. The definitions of working partner and helper, the ordinary before-start/15-day rule and the KBO data items are in lk-eaed5143-e23d-4a30-8b76-016ae9e6b671 and lk-e56a6027-9a83-4511-8447-c6457d227bc3, now linked as DEPENDS_ON. Arts. 23bis/1 and 23bis/2 allow the King to extend the scope to other sectors after advice; no such extension is archived, so whether it exists is unknown. Negative scenario: an IT-services company with working partners that performs no art. 30bis works has no duty under art. 78. Not split: §§ 1 and 2 share one transitional trigger and deadline and the rule is historical (on the Justel date of 1 July 2024 the deadline was 31 December 2024); a split would add no product behaviour.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2023-12-22 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"jurisdiction":"BE","regulatoryIds":["REG-96ac678f-1845-4ae9-9916-89baa3ad985f"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-5294aead765ac16d3fcd1313","quote":"Art. 78. § 1. De vennootschap waarin een persoon een activiteit aanvat als werkend vennoot tijdens het semester van inwerkingtreding van artikel 23bis/1, is gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.\nVoor de werkende vennoten die hun activiteit reeds uitoefenden in een vennootschap op het ogenblik van de inwerkingtreding van artikel 23bis/1, is deze vennootschap gehouden om de inlichtingen met betrekking tot de werkende vennoten door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel."},{"id":"e2","sourceId":"programme-act-2023-12-22","passageId":"p-5294aead765ac16d3fcd1313","quote":"§ 2. De zelfstandige die bijgestaan wordt door een helper die een activiteit als helper aanvat tijdens het semester van inwerkingtreding van artikel 23bis/2, is ertoe gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.\nVoor de helpers die hun activiteit reeds uitoefenden op het ogenblik van de inwerkingtreding van artikel 23bis/2, is de zelfstandige ertoe gehouden om de inlichtingen met betrekking tot de helpers door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel."},{"id":"e3","sourceId":"royal-decree-38-1967","passageId":"p-ab88a441f6e72d3673616af4","quote":"De vennootschappen die onderworpen zijn aan de Belgische vennootschapsbelasting of de\nBelgische belasting der niet-inwoners die werken uitoefenen zoals bedoeld in artikel 30bis, § 1, 1°, a), van de wet"},{"id":"e4","sourceId":"royal-decree-38-1967","passageId":"p-ab88a441f6e72d3673616af4","quote":"zijn gehouden de exacte inlichtingen betreffende hun werkende vennoten in te schrijven\nen bij te werken in de Kruispuntbank van Ondernemingen."},{"id":"e5","sourceId":"royal-decree-38-1967","passageId":"p-79e03f34c9e05ef215393aee","quote":"Art. 23bis/2. [1 De zelfstandigen die werken uitoefenen zoals bedoeld in artikel 30bis, § 1, 1°, a), van de wet van"},{"id":"e6","sourceId":"royal-decree-38-1967","passageId":"p-79e03f34c9e05ef215393aee","quote":"der arbeiders, zijn gehouden de exacte inlichtingen betreffende hun helpers in te schrijven en bij te werken in de"},{"id":"e7","sourceId":"programme-act-2023-12-22","passageId":"p-c9a192b1149e2e4c883e550f","quote":"Art. 77. Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024."},{"id":"e8","sourceId":"royal-decree-38-1967","passageId":"p-79e03f34c9e05ef215393aee","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 69, 098; Inwerkingtreding : 01-07-2024>"},{"id":"e9","sourceId":"royal-decree-38-1967","passageId":"p-b0609055748760742e101aa4","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 70, 098; Inwerkingtreding : 01-07-2024>"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-c64ce158-f637-4f6e-b2b1-ab5153bdd601","evidenceIds":["e1","e2"],"note":"Art. 78 (transitional registration) part of the compound original; the art. 77 commencement is the other successor."},{"type":"DEPENDS_ON","target":"lk-85e730cb-2391-4fba-b812-63f2c58e0cab","evidenceIds":["e1","e2"],"note":"The semester is that of the entry into force of art. 23bis/1 and 23bis/2; the commencement of the chapter is set under art. 77."},{"type":"DEPENDS_ON","target":"lk-eaed5143-e23d-4a30-8b76-016ae9e6b671","evidenceIds":["e1","e3","e4"],"note":"Art. 78, § 1 refers to 'de inlichtingen bedoeld in voornoemd artikel' (art. 23bis/1); scope, data items and definition of working partner are set there."},{"type":"DEPENDS_ON","target":"lk-e56a6027-9a83-4511-8447-c6457d227bc3","evidenceIds":["e2","e5","e6"],"note":"Art. 78, § 2 refers to 'de inlichtingen bedoeld in voornoemd artikel' (art. 23bis/2); scope, data items and definition of helper are set there."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e7","e8","e9"],"note":"Art. 77 brings the chapter into force on a date set by the King and at the latest on 1 July 2024. Justel gives 1 July 2024 for arts. 23bis/1 and 23bis/2 of royal decree no. 38, and no archived decree sets an earlier date."},"applicationUntil":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e8","e9"],"note":"Exclusive, derived. Art. 78 sets the deadline before the end of the semester of entry into force; with a start on 1 July 2024 and semester read as half a calendar year, that is 31 December 2024. The ordinary duty to register and update working partners and helpers continues (lk-eaed5143-e23d-4a30-8b76-016ae9e6b671, lk-e56a6027-9a83-4511-8447-c6457d227bc3)."},"verifiedOn":"2026-12-24"}}
```

## lk-12a15605-d780-473b-80eb-38c33f5b4d7d

- inputSha256: `ce0499499aeb179853c44d853b1c43587e311f5f449517d72451404bc052ec15`
- dependencyDigests: `{}`
- passages: regulation-883-2004/p-c92d2e11ad459bfd1cc0185e (context), regulation-883-2004/p-104fc250d549b287976c612f (cited), regulation-883-2004/p-aa0b61fbb52c8888be5777f8 (context), regulation-883-2004/p-582f62f6ce19353abb0938bb (context), regulation-883-2004/p-47420abef75c7c4b302d1bed (cited), regulation-883-2004/p-929d2bd098fc7acfa2684f06 (cited), regulation-883-2004/p-55a6f46e3cbab5c871c0016f (context), regulation-2026-2359/p-f79dbe8d64d8b761e4481bfa (context), regulation-2026-2359/p-f880cffeacdecf33a0ece6be (cited), regulation-2026-2359/p-7478eac879f9585eb29ffa0d (cited), regulation-2026-2359/p-53052d383bdd498d86d110a6 (context), regulation-2026-2359/p-07113991e8f55ed504360849 (cited), regulation-2026-2359/p-4071660e424aba3682771012 (context), regulation-2026-2359/p-27486a866acba65c82509887 (context), regulation-2026-2359/p-26430a3d7fca4f4ed8277019 (cited), regulation-883-2004/p-d7ea572abd5b675cd7f9026d (context), regulation-883-2004/p-53660ddec1f167ee7169e9b6 (cited), regulation-883-2004/p-3e63b912f51ab4ff9d2c1799 (context), regulation-987-2009/p-028f40dfd592b6be383566e4 (context), regulation-987-2009/p-b578b7262175ca22893f0d3e (cited), regulation-987-2009/p-8d5425b180f77fa04e981c41 (context), regulation-2026-2359/p-022581b920ee3659c8d09a2d (context), regulation-2026-2359/p-b23b03f23fab5ba94763f678 (cited), regulation-2026-2359/p-f497cb4b40d1caa512c1b0ca (context), regulation-2026-2359/p-3eba7a516d8ad24555e2dd47 (cited), regulation-2026-2359/p-5f855b04f36f14c23623f72a (context), regulation-2026-2359/p-bcf8c9f9d9ee50354c493b2f (context), regulation-2026-2359/p-f30b80ea110fc729dcc4e466 (cited), regulation-2026-2359/p-705b0bf70ec5b9cf8ac465e8 (context), regulation-2026-2359/p-05c42a6d7b67f3a66b58ab11 (context), regulation-2026-2359/p-563448dbb6ea659b63e85bc0 (cited), regulation-2026-2359/p-c2eb02f6b388e4ea12619a20 (context), regulation-2026-2359/p-34d0cc58f341e6b29708001f (context), regulation-2026-2359/p-3777ca83369a0e86a1515a9e (cited), regulation-2026-2359/p-e9f2e843faa93704c5ff6cbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-12a15605-d780-473b-80eb-38c33f5b4d7d","kind":"definition","title":"Regulation (EC) 883/2004 art. 11(2) (wording applying until 1 November 2028): for Title II, persons receiving cash benefits because or as a consequence of their activity as an employed or self-employed person are considered to be pursuing that activity, except for invalidity, old-age and survivors' benefits, benefits for accidents at work and occupational diseases, and sickness benefits covering treatment for an unlimited period","jurisdiction":"EU","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"regulation-883-2004","passageId":"p-104fc250d549b287976c612f","quote":"worden de personen die een uitkering ontvangen omdat of als gevolg van het feit dat zij een werkzaamheid uitvoeren in loondienst of een werkzaamheid anders dan in loondienst, beschouwd als personen die die werkzaamheid verrichten."},{"id":"e2","sourceId":"regulation-883-2004","passageId":"p-104fc250d549b287976c612f","quote":"Deze regel geldt niet voor uitkeringen bij invaliditeit, ouderdom of aan nabestaanden, prestaties in verband met arbeidsongevallen en beroepsziekten, of prestaties bij ziekte voor behandeling voor onbepaalde tijd."},{"id":"e3","sourceId":"regulation-883-2004","passageId":"p-47420abef75c7c4b302d1bed","quote":"Deze verordening is van toepassing op onderdanen van een lidstaat, staatlozen en vluchtelingen, die in een van de lidstaten wonen, en op wie de wetgeving van een of meer lidstaten van toepassing is of geweest is, alsmede op hun gezinsleden en hun nabestaanden."},{"id":"e4","sourceId":"regulation-883-2004","passageId":"p-929d2bd098fc7acfa2684f06","quote":"Deze verordening is van toepassing op alle wetgeving betreffende de volgende takken van sociale zekerheid:"},{"id":"e5","sourceId":"regulation-883-2004","passageId":"p-929d2bd098fc7acfa2684f06","quote":"sociale en medische bijstand of"},{"id":"e6","sourceId":"regulation-2026-2359","passageId":"p-f880cffeacdecf33a0ece6be","quote":"prestaties bij ziekte en langdurige zorg"},{"id":"e7","sourceId":"regulation-2026-2359","passageId":"p-07113991e8f55ed504360849","quote":"artikel 3, lid 1, punt a);"},{"id":"e8","sourceId":"regulation-2026-2359","passageId":"p-26430a3d7fca4f4ed8277019","quote":"de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf 2 november 2028:"},{"id":"e9","sourceId":"regulation-883-2004","passageId":"p-53660ddec1f167ee7169e9b6","quote":"Zij is van toepassing met ingang van de datum van inwerkingtreding van de toepassingsverordening."},{"id":"e10","sourceId":"regulation-987-2009","passageId":"p-b578b7262175ca22893f0d3e","quote":"treedt in werking op 1 mei 2010."},{"id":"e11","sourceId":"regulation-2026-2359","passageId":"p-b23b03f23fab5ba94763f678","quote":"artikel 91 wordt vervangen door:"},{"id":"e12","sourceId":"regulation-2026-2359","passageId":"p-b23b03f23fab5ba94763f678","quote":"Zij is van toepassing vanaf 1 mei 2010."},{"id":"e13","sourceId":"regulation-2026-2359","passageId":"p-3eba7a516d8ad24555e2dd47","quote":"27.10.2026"},{"id":"e14","sourceId":"regulation-2026-2359","passageId":"p-f30b80ea110fc729dcc4e466","quote":"Deze verordening treedt in werking op de eerste dag van de maand na de datum van bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e15","sourceId":"regulation-2026-2359","passageId":"p-7478eac879f9585eb29ffa0d","quote":"Die regel geldt niet voor invaliditeits-, ouderdoms- of nabestaandenpensioenen, uitkeringen bij arbeidsongevallen of beroepsziekten, of uitkeringen bij langdurige zorg die aan de zorgbehoevende worden verstrekt."},{"id":"e16","sourceId":"regulation-2026-2359","passageId":"p-563448dbb6ea659b63e85bc0","quote":"artikel 11, lid 2;"},{"id":"e17","sourceId":"regulation-2026-2359","passageId":"p-3777ca83369a0e86a1515a9e","quote":"blijft de wetgeving die van toepassing was vóór die datum van toepassing gedurende een overgangsperiode zolang de situatie onveranderd blijft"},{"id":"e18","sourceId":"regulation-2026-2359","passageId":"p-3777ca83369a0e86a1515a9e","quote":"Die overgangsperiode eindigt in elk geval op 2 november 2036."},{"id":"e19","sourceId":"regulation-2026-2359","passageId":"p-3777ca83369a0e86a1515a9e","quote":"De betrokken persoon kan verzoeken dat de overgangsperiode niet langer op hem of haar van toepassing is."},{"id":"e20","sourceId":"regulation-2026-2359","passageId":"p-3777ca83369a0e86a1515a9e","quote":"Dit lid is niet van toepassing op artikel 12."},{"id":"e21","sourceId":"regulation-2026-2359","passageId":"p-26430a3d7fca4f4ed8277019","quote":"de artikelen 87 ter, 88, 88 bis, 88 ter en 88 quater;"}],"actor":{"text":"Persons receiving a benefit because or as a consequence of their employed or self-employed activity, and the institutions determining the applicable legislation under Title II.","evidenceIds":["e1"]},"action":{"text":"For the purposes of Title II, persons receiving a benefit because or as a consequence of their activity as an employed or self-employed person are considered to be pursuing that activity.","evidenceIds":["e1"]},"conditions":[{"text":"Scope of Regulation 883/2004: personal scope (art. 2(1)) covers nationals of a Member State, stateless persons and refugees residing in a Member State who are or have been subject to the legislation of one or more Member States, and their family members and survivors; material scope (art. 3(1)) covers all legislation on the listed branches of social security (sickness, maternity and equivalent paternity, invalidity, old-age, survivors', accidents at work and occupational diseases, death grants, unemployment, pre-retirement and family benefits); it does not apply to social and medical assistance or to the victim-compensation benefits listed in art. 3(5). From 2 November 2028 art. 3(1)(a) reads 'sickness and long-term care benefits' (Regulation (EU) 2026/2359, new art. 91, third paragraph, point 2(b)).","evidenceIds":["e3","e4","e5","e6","e7","e8"]}],"exceptions":[{"text":"The rule does not apply to invalidity, old-age or survivors' benefits, benefits in respect of accidents at work or occupational diseases, or sickness benefits covering treatment for an unlimited period (wording applying until 1 November 2028).","evidenceIds":["e2"]}],"timing":[{"text":"Regulation 883/2004 applies from the entry into force of the implementing Regulation (EC) No 987/2009, 1 May 2010 (art. 91 of Regulation 883/2004; art. 97 of Regulation 987/2009). Art. 91 was replaced by Regulation (EU) 2026/2359 (published 27 October 2026, in force on the first day of the following month, 1 November 2026); the new art. 91 keeps 1 May 2010 as the date of application and sets later application dates only for the provisions that regulation amends.","evidenceIds":["e9","e10","e11","e12","e13","e14"]},{"text":"From 2 November 2028 (Regulation (EU) 2026/2359; new art. 91, third paragraph, point 2(d)) art. 11(2) is replaced; the exclusions then read: invalidity, old-age or survivors' pensions, benefits in respect of accidents at work or occupational diseases, or long-term care benefits provided to the person in need of care.","evidenceIds":["e15","e16","e8"]},{"text":"Transitional (art. 87 ter(4), inserted by Regulation (EU) 2026/2359 and applying from 1 November 2026): where, under Title II, the legislation of another Member State applies to a person than the legislation applicable before 2 November 2028, the earlier legislation keeps applying for a transitional period as long as the situation remains unchanged, ending on 2 November 2036 at the latest; the person may ask that the transitional period no longer applies. This paragraph does not apply to art. 12.","evidenceIds":["e17","e18","e19","e20","e21"]}],"limitations":["Research package rq-1f929ca9b7993921d5afe2ce611f07e0. Passage p-104fc250d549b287976c612f is art. 11 of Regulation 883/2004; only paragraph 2 is stated here. The general rules of art. 11(1) and (3)(a) are in lk-3be04ade-be44-4fed-add2-46c495e60a8f.","Source: EUR-Lex consolidated Dutch text of Regulation (EC) No 883/2004 (CELEX 02004R0883, consolidation of 31.07.2019, regulation-883-2004); the archived copy states it is for information only and that only the Official Journal texts are authentic. The only later amending act is Regulation (EU) 2026/2359 (regulation-2026-2359, published 27 October 2026, in force 1 November 2026), most of whose changes apply only from 2 November 2028 under the new art. 91. The archived consolidation of 1 November 2026 (regulation-883-2004-consolidated-2026-11-01) already prints wording that applies only from 2 November 2028 without marking it, so it is not cited as current law. EU regulation, directly applicable in Belgium; no national transposition, collective agreement or guidance is involved.","For Flie: relevant when a worker receives a work-related benefit (for example sickness pay) while working in more than one State; Flie does not determine the applicable legislation.","LR5 improvement 2026-12-16: split from the compound record lk-c9abec78-fad5-4339-a7fd-a30c30c47662; this record states art. 11(2) (benefit recipients treated as pursuing the activity) with its replacement from 2 November 2028 and the transitional rule of art. 87 ter(4). The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c9abec78-fad5-4339-a7fd-a30c30c47662","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-05-01","evidenceIds":["e9","e10","e12"],"note":"Regulation 883/2004 applies from the entry into force of Regulation 987/2009, 1 May 2010 (art. 91; art. 97 of Regulation 987/2009); the new art. 91 repeats that date. The archived consolidation shows no amendment of art. 11(2). Some quoted words of art. 3(5) come from Regulation (EC) No 988/2009, published on 30 October 2009, before this date; that regulation is not archived. The transitional rule of art. 87 ter(4) mentioned under timing applies only from 1 November 2026."},"applicationUntil":{"status":"KNOWN","value":"2028-11-02","evidenceIds":["e8","e16"],"note":"Exclusive end: the last day is 1 November 2028. Regulation (EU) 2026/2359 replaces art. 11(2) from 2 November 2028 (new art. 91, third paragraph, point 2(d)). The basic rule stays the same; the excluded benefits change."},"verifiedOn":"2026-12-24"}}
```

## lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6

- inputSha256: `15659bd8d14994492a8cb7957ff4f57bb24b87b60c0315da97622b61c81b153c`
- dependencyDigests: `{}`
- passages: regulation-883-2004/p-06f6f4e7c6fcd6fcdf1585e4 (context), regulation-883-2004/p-982b17d48e7c0eaa396f3d53 (cited), regulation-883-2004/p-dd1dc295ae6c1ddbd42b21de (context), regulation-2026-2359/p-86a7b71f869fdb76fc34b275 (context), regulation-2026-2359/p-17ff80bf562dfcd8e73f753b (cited), regulation-2026-2359/p-a947aef1f48fd79d4c8d9e56 (context), regulation-883-2004/p-582f62f6ce19353abb0938bb (context), regulation-883-2004/p-47420abef75c7c4b302d1bed (cited), regulation-883-2004/p-929d2bd098fc7acfa2684f06 (cited), regulation-883-2004/p-55a6f46e3cbab5c871c0016f (context), regulation-883-2004/p-d7ea572abd5b675cd7f9026d (context), regulation-883-2004/p-53660ddec1f167ee7169e9b6 (cited), regulation-883-2004/p-3e63b912f51ab4ff9d2c1799 (context), regulation-987-2009/p-028f40dfd592b6be383566e4 (context), regulation-987-2009/p-b578b7262175ca22893f0d3e (cited), regulation-987-2009/p-8d5425b180f77fa04e981c41 (context), regulation-2026-2359/p-022581b920ee3659c8d09a2d (context), regulation-2026-2359/p-b23b03f23fab5ba94763f678 (cited), regulation-2026-2359/p-f497cb4b40d1caa512c1b0ca (context), regulation-2026-2359/p-3eba7a516d8ad24555e2dd47 (cited), regulation-2026-2359/p-5f855b04f36f14c23623f72a (context), regulation-2026-2359/p-bcf8c9f9d9ee50354c493b2f (context), regulation-2026-2359/p-f30b80ea110fc729dcc4e466 (cited), regulation-2026-2359/p-705b0bf70ec5b9cf8ac465e8 (context), regulation-2026-2359/p-4c5c3c371febfc1f4adbe4da (context), regulation-2026-2359/p-e46b3f486f30f6833307a1cf (cited), regulation-2026-2359/p-9b17d642f62be8ff389e3733 (context), regulation-2026-2359/p-34d0cc58f341e6b29708001f (context), regulation-2026-2359/p-3777ca83369a0e86a1515a9e (cited), regulation-2026-2359/p-e9f2e843faa93704c5ff6cbd (context), regulation-2026-2359/p-27486a866acba65c82509887 (context), regulation-2026-2359/p-26430a3d7fca4f4ed8277019 (cited), regulation-2026-2359/p-53052d383bdd498d86d110a6 (context), regulation-2026-2359/p-e23a302db7edf9755ea9d8bc (cited), regulation-2026-2359/p-2b9459fa2b0852f20809d1a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6","kind":"financial","title":"Regulation (EC) 883/2004 art. 65(6)-(8) (wording applying until 1 November 2028): benefits paid by the institution of the place of residence under art. 65(5) remain at its expense, but the competent institution of the state whose legislation last applied reimburses their full amount for at most the first three months, or five months where the person worked at least twelve months in the preceding 24 months in that state, capped at that state's benefit amount; member states may agree other arrangements or waive reimbursement; the replaced art. 65 applicable from 2 November 2028 contains no such rule","jurisdiction":"EU","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"relationships":[{"type":"SPLIT_FROM","target":"lk-eb12383d-ec40-4de4-ba39-55bdb01eaeef","evidenceIds":["e1"],"note":"Atomic successor: art. 65(6)-(8) (reimbursement between institutions)."}],"evidence":[{"id":"e1","sourceId":"regulation-883-2004","passageId":"p-982b17d48e7c0eaa396f3d53","quote":"De door het orgaan van de woonplaats verleende uitkeringen krachtens lid 5 blijven ten laste van dit orgaan."},{"id":"e2","sourceId":"regulation-883-2004","passageId":"p-982b17d48e7c0eaa396f3d53","quote":"vergoedt het bevoegde orgaan van de lidstaat aan welks wetgeving de betrokkene het laatst onderworpen was, echter het orgaan van de woonplaats volledig voor de uitkeringen die gedurende ten hoogste de eerste drie maanden door laatstgenoemd orgaan zijn verstrekt."},{"id":"e3","sourceId":"regulation-883-2004","passageId":"p-982b17d48e7c0eaa396f3d53","quote":"De vergoeding over dit tijdvak mag niet hoger zijn dan de werkloosheidsuitkeringen krachtens de wetgeving van de bevoegde lidstaat."},{"id":"e4","sourceId":"regulation-883-2004","passageId":"p-982b17d48e7c0eaa396f3d53","quote":"In het in lid 5, onder b), bedoelde geval wordt het tijdvak waarin er uitkeringen uit hoofde van artikel 64 worden verleend, afgetrokken van het in de tweede zin van dit lid bedoelde tijdvak."},{"id":"e5","sourceId":"regulation-883-2004","passageId":"p-982b17d48e7c0eaa396f3d53","quote":"Het in lid 6 bedoelde tijdvak van vergoeding wordt evenwel op vijf maanden gebracht wanneer de betrokkene tijdens de voorafgaande 24 maanden gedurende tijdvakken van ten minste twaalf maanden al dan niet in loondienst heeft gewerkt"},{"id":"e6","sourceId":"regulation-883-2004","passageId":"p-982b17d48e7c0eaa396f3d53","quote":"Voor de toepassing van de leden 6 en 7 kunnen twee of meer lidstaten of hun bevoegde autoriteiten andere wijzen van vergoeding vaststellen of van iedere vergoeding tussen de onder hun bevoegdheid vallende organen afzien."},{"id":"e7","sourceId":"regulation-2026-2359","passageId":"p-17ff80bf562dfcd8e73f753b","quote":"artikel 65 wordt vervangen door:"},{"id":"e8","sourceId":"regulation-883-2004","passageId":"p-47420abef75c7c4b302d1bed","quote":"Deze verordening is van toepassing op onderdanen van een lidstaat, staatlozen en vluchtelingen, die in een van de lidstaten wonen, en op wie de wetgeving van een of meer lidstaten van toepassing is of geweest is, alsmede op hun gezinsleden en hun nabestaanden."},{"id":"e9","sourceId":"regulation-883-2004","passageId":"p-929d2bd098fc7acfa2684f06","quote":"h) uitkeringen bij werkloosheid;"},{"id":"e10","sourceId":"regulation-883-2004","passageId":"p-929d2bd098fc7acfa2684f06","quote":"5. Deze verordening is niet van toepassing op:"},{"id":"e11","sourceId":"regulation-883-2004","passageId":"p-929d2bd098fc7acfa2684f06","quote":"a) sociale en medische bijstand of"},{"id":"e12","sourceId":"regulation-883-2004","passageId":"p-53660ddec1f167ee7169e9b6","quote":"Zij is van toepassing met ingang van de datum van inwerkingtreding van de toepassingsverordening."},{"id":"e13","sourceId":"regulation-987-2009","passageId":"p-b578b7262175ca22893f0d3e","quote":"treedt in werking op 1 mei 2010."},{"id":"e14","sourceId":"regulation-2026-2359","passageId":"p-b23b03f23fab5ba94763f678","quote":"artikel 91 wordt vervangen door:"},{"id":"e15","sourceId":"regulation-2026-2359","passageId":"p-b23b03f23fab5ba94763f678","quote":"Zij is van toepassing vanaf 1 mei 2010."},{"id":"e16","sourceId":"regulation-2026-2359","passageId":"p-3eba7a516d8ad24555e2dd47","quote":"27.10.2026"},{"id":"e17","sourceId":"regulation-2026-2359","passageId":"p-f30b80ea110fc729dcc4e466","quote":"Deze verordening treedt in werking op de eerste dag van de maand na de datum van bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e18","sourceId":"regulation-2026-2359","passageId":"p-e46b3f486f30f6833307a1cf","quote":"de artikelen 64 bis, 65 en 65 bis;"},{"id":"e19","sourceId":"regulation-2026-2359","passageId":"p-3777ca83369a0e86a1515a9e","quote":"Aan de in artikel 91, derde alinea, van deze verordening of in artikel 97, tweede alinea, van de toepassingsverordening bedoelde bepalingen kunnen geen rechten worden ontleend vóór de daarin bedoelde relevante datums van toepassing."},{"id":"e20","sourceId":"regulation-2026-2359","passageId":"p-26430a3d7fca4f4ed8277019","quote":"de artikelen 87 ter, 88, 88 bis, 88 ter en 88 quater;"},{"id":"e21","sourceId":"regulation-2026-2359","passageId":"p-26430a3d7fca4f4ed8277019","quote":"de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf 2 november 2028:"},{"id":"e22","sourceId":"regulation-2026-2359","passageId":"p-3777ca83369a0e86a1515a9e","quote":"6. Titel III, hoofdstuk 6, in de versie die van kracht was vóór 1 november 2026, blijft van toepassing op werkloosheidsuitkeringen waarvoor aanvragen werden ingediend vóór de relevante datum van toepassing zoals vastgesteld in artikel 91, derde, vierde en vijfde alinea."},{"id":"e23","sourceId":"regulation-2026-2359","passageId":"p-e23a302db7edf9755ea9d8bc","quote":"zijn de artikelen 65, 65 bis en 86, in de versie die van kracht was vóór 1 november 2026 van toepassing tot en met 2 november 2031."},{"id":"e24","sourceId":"regulation-2026-2359","passageId":"p-e23a302db7edf9755ea9d8bc","quote":"tot en met 2 november 2033"}],"actor":{"text":"The institution of the place of residence that paid benefits under art. 65(5), and the competent institution of the member state to whose legislation the unemployed person was last subject.","evidenceIds":["e1","e2"]},"action":{"text":"The benefits remain at the expense of the institution of the place of residence; the competent institution of the state of last legislation reimburses it the full amount of the benefits it provided during at most the first three months (art. 65(6)).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope: the Regulation applies to nationals of a member state, stateless persons and refugees residing in a member state who are or have been subject to the legislation of one or more member states, and to their family members and survivors (art. 2(1)); Title III, chapter 6 (unemployment benefits) applies to legislation on unemployment benefits (art. 3(1)(h)). It does not apply to social and medical assistance or to benefits for which a member state assumes liability for damage to persons, such as for victims of war, crime or terror (art. 3(5)).","evidenceIds":["e8","e9","e10","e11"]},{"text":"The reimbursement for that period may not exceed the unemployment benefits payable under the legislation of the competent state; in the art. 65(5)(b) case, the period during which benefits under art. 64 are provided is deducted from it (art. 65(6)).","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Two or more member states or their competent authorities may agree other methods of reimbursement or waive all reimbursement between their institutions (art. 65(8)).","evidenceIds":["e6"]}],"timing":[{"text":"The Regulation applies from the entry into force of the implementing Regulation (EC) No 987/2009, which is 1 May 2010 (art. 91 of Regulation 883/2004 and art. 97 of Regulation 987/2009). Art. 91 was replaced by Regulation (EU) 2026/2359 (published on 27 October 2026, in force on the first day of the following month, 1 November 2026, under its art. 3); the new art. 91 keeps 1 May 2010 as the date of application and sets later application dates for the provisions that regulation amends.","evidenceIds":["e12","e13","e14","e15","e16","e17"]},{"text":"Regulation (EU) 2026/2359 replaces art. 65, applicable from 2 November 2028 (new art. 91, third paragraph, point 2); no rights can be derived from the new wording before that date (art. 87 ter(1), applicable from 1 November 2026), and Title III, chapter 6 in its version before 1 November 2026 keeps applying to unemployment benefit claims filed before the relevant application date (art. 87 ter(6)). For persons for whom Luxembourg was the competent member state during their last activity, the old arts. 65, 65 bis and 86 apply up to and including 2 November 2031, which Luxembourg may extend up to and including 2 November 2033 (new art. 91, fourth and fifth paragraphs).","evidenceIds":["e18","e19","e20","e21","e22","e23","e24"]},{"text":"The replaced art. 65 (Regulation (EU) 2026/2359), applicable from 2 November 2028, contains no paragraph on reimbursement between institutions.","evidenceIds":["e7"]}],"quantities":[{"text":"The reimbursement period is at most the first three months of benefits, extended to five months where the person, during the preceding 24 months, completed periods of employment or self-employment of at least twelve months in the member state to whose legislation he was last subject, where those periods count for the unemployment benefit right (art. 65(7)).","evidenceIds":["e2","e5"]}],"limitations":["Source: EUR-Lex consolidated Dutch text of Regulation (EC) No 883/2004 (CELEX 02004R0883, consolidation of 31.07.2019). The archived copy itself states it is for information only and not legally binding; only the Official Journal texts are authentic. Checked 8 December 2026 against the EUR-Lex consolidation of 1 November 2026 (regulation-883-2004-consolidated-2026-11-01): the only later amending act is Regulation (EU) 2026/2359 (regulation-2026-2359), in force 1 November 2026, most of whose changes apply only from 2 November 2028 under the new art. 91. That 2026 consolidation already prints the wording applying from 2 November 2028 (for example art. 12) without marking it as not yet applicable, so the 2019 consolidation remains the cited wording for today, apart from the provisions the new art. 91 applies from 1 November 2026 (among them arts. 11(5), 86 and 87 bis(2)). It is an EU regulation, directly applicable in Belgium; no collective agreement or guidance is involved.","Regulation (EC) 987/2009 arts. 54-70 (implementing rules for unemployment benefits, including registration and reimbursement between institutions) and Administrative Commission decision U3 on partial unemployment are not archived or were not read for this record.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish the absence of further conditions or exceptions.","Whether and where reimbursement between institutions is regulated after 2 November 2028 (for example in Regulation 987/2009 as amended) was not verified.","For Flie: no behaviour; reimbursement is between institutions.","LR5 improvement 2026-12-16: successor of lk-eb12383d-ec40-4de4-ba39-55bdb01eaeef, split because that record was compound; this record keeps art. 65(6)-(8), the reimbursement between institutions, which is a different actor and rule from the unemployed person's entitlement."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-05-01","evidenceIds":["e12","e13","e15"],"note":"Regulation 883/2004 applies from the entry into force of Regulation 987/2009, 1 May 2010 (art. 91; art. 97 of Regulation 987/2009); the new art. 91 repeats that date. The archived consolidation shows no amendment of art. 65(6)-(8). Some quoted words of art. 3(5) come from Regulation (EC) No 988/2009, published on 30 October 2009, before this date; that regulation is not archived. The transitional rules of art. 87 ter mentioned under timing apply only from 1 November 2026."},"applicationUntil":{"status":"KNOWN","value":"2028-11-02","evidenceIds":["e21","e18","e23","e22"],"note":"Exclusive end: the last day is 1 November 2028. Regulation (EU) 2026/2359 replaces art. 65 from 2 November 2028 (new art. 91, third paragraph, point 2(m)). The new art. 65 has no rule on reimbursement between institutions. Exceptions: for persons for whom Luxembourg was the competent State during their last activity the old wording applies up to and including 2 November 2031 (or 2033 if Luxembourg extends it), and it stays in force for unemployment benefit claims filed before the relevant date (art. 87 ter(6))."},"verifiedOn":"2026-12-24"}}
```

## lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2

- inputSha256: `e90e47f173774c52c54d7eac928071c87336adc29eb350840338a7d61db67626`
- dependencyDigests: `{}`
- passages: regulation-883-2004/p-06f6f4e7c6fcd6fcdf1585e4 (context), regulation-883-2004/p-982b17d48e7c0eaa396f3d53 (cited), regulation-883-2004/p-dd1dc295ae6c1ddbd42b21de (context), regulation-883-2004/p-03977fbbe2e325369a91e424 (context), regulation-883-2004/p-ac15830d76dc2fd49eb069c9 (cited), regulation-883-2004/p-798648cdda0877be132ed77a (context), regulation-2026-2359/p-86a7b71f869fdb76fc34b275 (context), regulation-2026-2359/p-17ff80bf562dfcd8e73f753b (cited), regulation-2026-2359/p-a947aef1f48fd79d4c8d9e56 (context), regulation-883-2004/p-582f62f6ce19353abb0938bb (context), regulation-883-2004/p-47420abef75c7c4b302d1bed (cited), regulation-883-2004/p-929d2bd098fc7acfa2684f06 (cited), regulation-883-2004/p-55a6f46e3cbab5c871c0016f (context), regulation-883-2004/p-d7ea572abd5b675cd7f9026d (context), regulation-883-2004/p-53660ddec1f167ee7169e9b6 (cited), regulation-883-2004/p-3e63b912f51ab4ff9d2c1799 (context), regulation-987-2009/p-028f40dfd592b6be383566e4 (context), regulation-987-2009/p-b578b7262175ca22893f0d3e (cited), regulation-987-2009/p-8d5425b180f77fa04e981c41 (context), regulation-2026-2359/p-022581b920ee3659c8d09a2d (context), regulation-2026-2359/p-b23b03f23fab5ba94763f678 (cited), regulation-2026-2359/p-f497cb4b40d1caa512c1b0ca (context), regulation-2026-2359/p-3eba7a516d8ad24555e2dd47 (cited), regulation-2026-2359/p-5f855b04f36f14c23623f72a (context), regulation-2026-2359/p-bcf8c9f9d9ee50354c493b2f (context), regulation-2026-2359/p-f30b80ea110fc729dcc4e466 (cited), regulation-2026-2359/p-705b0bf70ec5b9cf8ac465e8 (context), regulation-2026-2359/p-4c5c3c371febfc1f4adbe4da (context), regulation-2026-2359/p-e46b3f486f30f6833307a1cf (cited), regulation-2026-2359/p-9b17d642f62be8ff389e3733 (context), regulation-2026-2359/p-34d0cc58f341e6b29708001f (context), regulation-2026-2359/p-3777ca83369a0e86a1515a9e (cited), regulation-2026-2359/p-e9f2e843faa93704c5ff6cbd (context), regulation-2026-2359/p-27486a866acba65c82509887 (context), regulation-2026-2359/p-26430a3d7fca4f4ed8277019 (cited), regulation-2026-2359/p-53052d383bdd498d86d110a6 (context), regulation-2026-2359/p-e23a302db7edf9755ea9d8bc (cited), regulation-2026-2359/p-2b9459fa2b0852f20809d1a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2","kind":"obligation","title":"Regulation (EC) 883/2004 art. 65(1) (wording applying until 1 November 2028): a partially or intermittently unemployed person who, during the last activity, resided in a member state other than the competent state makes himself available to the employer or to the employment services of the competent state and receives that state's benefits, paid by its institution, as if residing there; the replaced art. 65(1) keeps this for partial and intermittent unemployment from 2 November 2028","jurisdiction":"EU","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"relationships":[{"type":"SPLIT_FROM","target":"lk-eb12383d-ec40-4de4-ba39-55bdb01eaeef","evidenceIds":["e1"],"note":"Atomic successor: art. 65(1) (partially or intermittently unemployed persons)."}],"evidence":[{"id":"e1","sourceId":"regulation-883-2004","passageId":"p-982b17d48e7c0eaa396f3d53","quote":"De gedeeltelijke of door onvoorziene omstandighedenwerkloos geraakte werkloze die tijdens het verrichten van zijn laatste werkzaamheden, al dan niet in loondienst, in een andere dan de bevoegde lidstaat woonde, moet zich ter beschikking van zijn werkgever of van de arbeidsvoorzieningsdiensten van de bevoegde lidstaat stellen."},{"id":"e2","sourceId":"regulation-883-2004","passageId":"p-982b17d48e7c0eaa396f3d53","quote":"Hij heeft recht op uitkering volgens de wetgeving van de bevoegde lidstaat alsof hij in die lidstaat woonde. Deze uitkering wordt door het orgaan van de bevoegde lidstaat verleend."},{"id":"e3","sourceId":"regulation-883-2004","passageId":"p-ac15830d76dc2fd49eb069c9","quote":"wordt onder „grensarbeider” verstaan eenieder die werkzaamheden al dan niet in loondienst verricht in een lidstaat maar die woont in een andere lidstaat, waarnaar hij in beginsel dagelijks of ten minste eenmaal per week terugkeert;"},{"id":"e4","sourceId":"regulation-2026-2359","passageId":"p-17ff80bf562dfcd8e73f753b","quote":"Een persoon die volledig, gedeeltelijk of met tussenpozen werkloos is en die tijdens het verrichten van zijn of haar laatste werkzaamheden, al dan niet in loondienst, in een andere dan de bevoegde lidstaat woonde, stelt zich ter beschikking van de diensten voor arbeidsvoorziening van de bevoegde lidstaat"},{"id":"e5","sourceId":"regulation-2026-2359","passageId":"p-17ff80bf562dfcd8e73f753b","quote":"van de werkgever voor wie hij of zij beschikbaar blijft"},{"id":"e6","sourceId":"regulation-883-2004","passageId":"p-47420abef75c7c4b302d1bed","quote":"Deze verordening is van toepassing op onderdanen van een lidstaat, staatlozen en vluchtelingen, die in een van de lidstaten wonen, en op wie de wetgeving van een of meer lidstaten van toepassing is of geweest is, alsmede op hun gezinsleden en hun nabestaanden."},{"id":"e7","sourceId":"regulation-883-2004","passageId":"p-929d2bd098fc7acfa2684f06","quote":"h) uitkeringen bij werkloosheid;"},{"id":"e8","sourceId":"regulation-883-2004","passageId":"p-929d2bd098fc7acfa2684f06","quote":"5. Deze verordening is niet van toepassing op:"},{"id":"e9","sourceId":"regulation-883-2004","passageId":"p-929d2bd098fc7acfa2684f06","quote":"a) sociale en medische bijstand of"},{"id":"e10","sourceId":"regulation-883-2004","passageId":"p-53660ddec1f167ee7169e9b6","quote":"Zij is van toepassing met ingang van de datum van inwerkingtreding van de toepassingsverordening."},{"id":"e11","sourceId":"regulation-987-2009","passageId":"p-b578b7262175ca22893f0d3e","quote":"treedt in werking op 1 mei 2010."},{"id":"e12","sourceId":"regulation-2026-2359","passageId":"p-b23b03f23fab5ba94763f678","quote":"artikel 91 wordt vervangen door:"},{"id":"e13","sourceId":"regulation-2026-2359","passageId":"p-b23b03f23fab5ba94763f678","quote":"Zij is van toepassing vanaf 1 mei 2010."},{"id":"e14","sourceId":"regulation-2026-2359","passageId":"p-3eba7a516d8ad24555e2dd47","quote":"27.10.2026"},{"id":"e15","sourceId":"regulation-2026-2359","passageId":"p-f30b80ea110fc729dcc4e466","quote":"Deze verordening treedt in werking op de eerste dag van de maand na de datum van bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e16","sourceId":"regulation-2026-2359","passageId":"p-e46b3f486f30f6833307a1cf","quote":"de artikelen 64 bis, 65 en 65 bis;"},{"id":"e17","sourceId":"regulation-2026-2359","passageId":"p-3777ca83369a0e86a1515a9e","quote":"Aan de in artikel 91, derde alinea, van deze verordening of in artikel 97, tweede alinea, van de toepassingsverordening bedoelde bepalingen kunnen geen rechten worden ontleend vóór de daarin bedoelde relevante datums van toepassing."},{"id":"e18","sourceId":"regulation-2026-2359","passageId":"p-26430a3d7fca4f4ed8277019","quote":"de artikelen 87 ter, 88, 88 bis, 88 ter en 88 quater;"},{"id":"e19","sourceId":"regulation-2026-2359","passageId":"p-26430a3d7fca4f4ed8277019","quote":"de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf 2 november 2028:"},{"id":"e20","sourceId":"regulation-2026-2359","passageId":"p-3777ca83369a0e86a1515a9e","quote":"6. Titel III, hoofdstuk 6, in de versie die van kracht was vóór 1 november 2026, blijft van toepassing op werkloosheidsuitkeringen waarvoor aanvragen werden ingediend vóór de relevante datum van toepassing zoals vastgesteld in artikel 91, derde, vierde en vijfde alinea."},{"id":"e21","sourceId":"regulation-2026-2359","passageId":"p-e23a302db7edf9755ea9d8bc","quote":"zijn de artikelen 65, 65 bis en 86, in de versie die van kracht was vóór 1 november 2026 van toepassing tot en met 2 november 2031."},{"id":"e22","sourceId":"regulation-2026-2359","passageId":"p-e23a302db7edf9755ea9d8bc","quote":"tot en met 2 november 2033"}],"actor":{"text":"A partially or intermittently unemployed person who, during the last activity as an employed or self-employed person, resided in a member state other than the competent state, for example a frontier worker within art. 1(f) who lives in France or the Netherlands and works for a Belgian employer; the institution of the competent state pays.","evidenceIds":["e1","e3"]},"action":{"text":"Makes himself available to his employer or to the employment services of the competent state, and is entitled to benefits under the legislation of the competent state as if he resided in that state; the benefits are provided by the institution of the competent state.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope: the Regulation applies to nationals of a member state, stateless persons and refugees residing in a member state who are or have been subject to the legislation of one or more member states, and to their family members and survivors (art. 2(1)); Title III, chapter 6 (unemployment benefits) applies to legislation on unemployment benefits (art. 3(1)(h)). It does not apply to social and medical assistance or to benefits for which a member state assumes liability for damage to persons, such as for victims of war, crime or terror (art. 3(5)).","evidenceIds":["e6","e7","e8","e9"]}],"timing":[{"text":"The Regulation applies from the entry into force of the implementing Regulation (EC) No 987/2009, which is 1 May 2010 (art. 91 of Regulation 883/2004 and art. 97 of Regulation 987/2009). Art. 91 was replaced by Regulation (EU) 2026/2359 (published on 27 October 2026, in force on the first day of the following month, 1 November 2026, under its art. 3); the new art. 91 keeps 1 May 2010 as the date of application and sets later application dates for the provisions that regulation amends.","evidenceIds":["e10","e11","e12","e13","e14","e15"]},{"text":"Regulation (EU) 2026/2359 replaces art. 65, applicable from 2 November 2028 (new art. 91, third paragraph, point 2); no rights can be derived from the new wording before that date (art. 87 ter(1), applicable from 1 November 2026), and Title III, chapter 6 in its version before 1 November 2026 keeps applying to unemployment benefit claims filed before the relevant application date (art. 87 ter(6)). For persons for whom Luxembourg was the competent member state during their last activity, the old arts. 65, 65 bis and 86 apply up to and including 2 November 2031, which Luxembourg may extend up to and including 2 November 2033 (new art. 91, fourth and fifth paragraphs).","evidenceIds":["e16","e17","e18","e19","e20","e21","e22"]},{"text":"Under the replaced art. 65(1), a person who is partially or intermittently unemployed and who resided outside the competent state during the last activity makes himself or herself available to the employment services of the competent state or, where applicable, to the employer for whom he or she remains available, and receives benefits under the competent state's legislation as if residing there.","evidenceIds":["e4","e5"]}],"limitations":["Source: EUR-Lex consolidated Dutch text of Regulation (EC) No 883/2004 (CELEX 02004R0883, consolidation of 31.07.2019). The archived copy itself states it is for information only and not legally binding; only the Official Journal texts are authentic. Checked 8 December 2026 against the EUR-Lex consolidation of 1 November 2026 (regulation-883-2004-consolidated-2026-11-01): the only later amending act is Regulation (EU) 2026/2359 (regulation-2026-2359), in force 1 November 2026, most of whose changes apply only from 2 November 2028 under the new art. 91. That 2026 consolidation already prints the wording applying from 2 November 2028 (for example art. 12) without marking it as not yet applicable, so the 2019 consolidation remains the cited wording for today, apart from the provisions the new art. 91 applies from 1 November 2026 (among them arts. 11(5), 86 and 87 bis(2)). It is an EU regulation, directly applicable in Belgium; no collective agreement or guidance is involved.","Regulation (EC) 987/2009 arts. 54-70 (implementing rules for unemployment benefits, including registration and reimbursement between institutions) and Administrative Commission decision U3 on partial unemployment are not archived or were not read for this record.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish the absence of further conditions or exceptions.","Reading for Flie, not text of the Regulation: Belgian temporary unemployment (tijdelijke werkloosheid) is treated as partial or intermittent unemployment within art. 65(1); the Administrative Commission's interpretation of partial unemployment (decision U3) was not read. Existing proposition lk-fe69c734-cfe8-414c-8b1e-836d986c038c (ministerial decree of 1991) records the Belgian rule that a frontier worker living abroad who is temporarily unemployed in Belgium may receive benefits despite foreign residence.","For Flie: temporary-unemployment days of workers living abroad are declared in Belgium as for resident workers; Flie should not exclude them from temporary-unemployment exports because of a foreign address.","LR5 improvement 2026-12-16: successor of lk-eb12383d-ec40-4de4-ba39-55bdb01eaeef, split because that record was compound; this record keeps art. 65(1) for partially or intermittently unemployed persons; the temporary-unemployment example is moved from the action to a limitation as Flie's reading."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-05-01","evidenceIds":["e10","e11","e13"],"note":"Regulation 883/2004 applies from the entry into force of Regulation 987/2009, 1 May 2010 (art. 91; art. 97 of Regulation 987/2009); the new art. 91 repeats that date. The archived consolidation shows no amendment of art. 65(1). Some quoted words of art. 3(5) come from Regulation (EC) No 988/2009, published on 30 October 2009, before this date; that regulation is not archived. The transitional rules of art. 87 ter mentioned under timing apply only from 1 November 2026."},"applicationUntil":{"status":"KNOWN","value":"2028-11-02","evidenceIds":["e19","e16","e21","e20"],"note":"Exclusive end: the last day is 1 November 2028. Regulation (EU) 2026/2359 replaces art. 65 from 2 November 2028 (new art. 91, third paragraph, point 2(m)). The new art. 65(1) keeps the rule for partial and intermittent unemployment in other words. Exceptions: for persons for whom Luxembourg was the competent State during their last activity the old wording applies up to and including 2 November 2031 (or 2033 if Luxembourg extends it), and it stays in force for unemployment benefit claims filed before the relevant date (art. 87 ter(6))."},"verifiedOn":"2026-12-24"}}
```

## lk-2646977a-1cdb-4e05-8db6-c77c208930b4

- inputSha256: `eb32e1cffe1c1663a75142274cab4576b8a6f593dc3d43be6cee082a6061ef69`
- dependencyDigests: `{}`
- passages: regulation-883-2004/p-cb0820a190bcc265e9200fe1 (context), regulation-883-2004/p-fa26442a76c3dac2a4166ca1 (cited), regulation-883-2004/p-130ecd3909defe9223dbfb50 (context), regulation-2026-2359/p-a0bf645590964f373032c640 (context), regulation-2026-2359/p-d0fbb15eae4c83b62c105642 (cited), regulation-2026-2359/p-e60cc07d8729281abbebd495 (context), regulation-883-2004/p-582f62f6ce19353abb0938bb (context), regulation-883-2004/p-47420abef75c7c4b302d1bed (cited), regulation-883-2004/p-929d2bd098fc7acfa2684f06 (cited), regulation-883-2004/p-55a6f46e3cbab5c871c0016f (context), regulation-883-2004/p-d7ea572abd5b675cd7f9026d (context), regulation-883-2004/p-53660ddec1f167ee7169e9b6 (cited), regulation-883-2004/p-3e63b912f51ab4ff9d2c1799 (context), regulation-987-2009/p-028f40dfd592b6be383566e4 (context), regulation-987-2009/p-b578b7262175ca22893f0d3e (cited), regulation-987-2009/p-8d5425b180f77fa04e981c41 (context), regulation-2026-2359/p-022581b920ee3659c8d09a2d (context), regulation-2026-2359/p-b23b03f23fab5ba94763f678 (cited), regulation-2026-2359/p-f497cb4b40d1caa512c1b0ca (context), regulation-2026-2359/p-3eba7a516d8ad24555e2dd47 (cited), regulation-2026-2359/p-5f855b04f36f14c23623f72a (context), regulation-2026-2359/p-bcf8c9f9d9ee50354c493b2f (context), regulation-2026-2359/p-f30b80ea110fc729dcc4e466 (cited), regulation-2026-2359/p-705b0bf70ec5b9cf8ac465e8 (context), regulation-2026-2359/p-8db9202dd6678d2fdebfcb67 (context), regulation-2026-2359/p-4c5c3c371febfc1f4adbe4da (cited), regulation-2026-2359/p-e46b3f486f30f6833307a1cf (context), regulation-2026-2359/p-34d0cc58f341e6b29708001f (context), regulation-2026-2359/p-3777ca83369a0e86a1515a9e (cited), regulation-2026-2359/p-e9f2e843faa93704c5ff6cbd (context), regulation-2026-2359/p-27486a866acba65c82509887 (context), regulation-2026-2359/p-26430a3d7fca4f4ed8277019 (cited), regulation-2026-2359/p-53052d383bdd498d86d110a6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2646977a-1cdb-4e05-8db6-c77c208930b4","kind":"obligation","title":"Regulation (EC) 883/2004 art. 62 (wording applying until 1 November 2028): the competent institution whose legislation bases unemployment benefits on previous pay or professional income takes into account only the pay or income received for the last activity under its legislation, also where that legislation uses a reference period partly completed under another member state's legislation; by derogation, for wholly unemployed persons under art. 65(5)(a) the institution of the place of residence takes into account the pay or income received in the member state whose legislation applied to the last activity; art. 62 is replaced from 2 November 2028","jurisdiction":"EU","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"relationships":[{"type":"SPLIT_FROM","target":"lk-eb12383d-ec40-4de4-ba39-55bdb01eaeef","evidenceIds":["e1"],"note":"Atomic successor: art. 62 (calculation of unemployment benefits)."}],"evidence":[{"id":"e1","sourceId":"regulation-883-2004","passageId":"p-fa26442a76c3dac2a4166ca1","quote":"houdt uitsluitend rekening met het loon of het beroepsinkomen dat betrokkene heeft genoten voor de laatste werkzaamheden, al dan niet in loondienst, die hij onder die wetgeving heeft verricht."},{"id":"e2","sourceId":"regulation-883-2004","passageId":"p-fa26442a76c3dac2a4166ca1","quote":"Het in lid 1 bepaalde geldt ook indien de door het bevoegde orgaan toegepaste wetgeving voorziet in een specifieke referentieperiode"},{"id":"e3","sourceId":"regulation-883-2004","passageId":"p-fa26442a76c3dac2a4166ca1","quote":"In afwijking van de leden 1 en 2 houdt het orgaan van de woonplaats voor de in artikel 65, lid 5, onder a), bedoelde"},{"id":"e4","sourceId":"regulation-883-2004","passageId":"p-fa26442a76c3dac2a4166ca1","quote":"rekening met het loon of het beroepsinkomen dat de betrokkene heeft genoten in de lidstaat aan de wetgeving waaraan hij tijdens het verrichten van zijn laatste werkzaamheden, al dan niet in loondienst, onderworpen was, overeenkomstig de toepassingsverordening."},{"id":"e5","sourceId":"regulation-2026-2359","passageId":"p-d0fbb15eae4c83b62c105642","quote":"houdt het orgaan van de lidstaat van de woonplaats voor de in artikel 65, lid 2, eerste en tweede alinea, bedoelde werklozen onder de voorwaarden en beperkingen van de door dat orgaan toegepaste wetgeving"},{"id":"e6","sourceId":"regulation-883-2004","passageId":"p-47420abef75c7c4b302d1bed","quote":"Deze verordening is van toepassing op onderdanen van een lidstaat, staatlozen en vluchtelingen, die in een van de lidstaten wonen, en op wie de wetgeving van een of meer lidstaten van toepassing is of geweest is, alsmede op hun gezinsleden en hun nabestaanden."},{"id":"e7","sourceId":"regulation-883-2004","passageId":"p-929d2bd098fc7acfa2684f06","quote":"h) uitkeringen bij werkloosheid;"},{"id":"e8","sourceId":"regulation-883-2004","passageId":"p-929d2bd098fc7acfa2684f06","quote":"5. Deze verordening is niet van toepassing op:"},{"id":"e9","sourceId":"regulation-883-2004","passageId":"p-929d2bd098fc7acfa2684f06","quote":"a) sociale en medische bijstand of"},{"id":"e10","sourceId":"regulation-883-2004","passageId":"p-53660ddec1f167ee7169e9b6","quote":"Zij is van toepassing met ingang van de datum van inwerkingtreding van de toepassingsverordening."},{"id":"e11","sourceId":"regulation-987-2009","passageId":"p-b578b7262175ca22893f0d3e","quote":"treedt in werking op 1 mei 2010."},{"id":"e12","sourceId":"regulation-2026-2359","passageId":"p-b23b03f23fab5ba94763f678","quote":"artikel 91 wordt vervangen door:"},{"id":"e13","sourceId":"regulation-2026-2359","passageId":"p-b23b03f23fab5ba94763f678","quote":"Zij is van toepassing vanaf 1 mei 2010."},{"id":"e14","sourceId":"regulation-2026-2359","passageId":"p-3eba7a516d8ad24555e2dd47","quote":"27.10.2026"},{"id":"e15","sourceId":"regulation-2026-2359","passageId":"p-f30b80ea110fc729dcc4e466","quote":"Deze verordening treedt in werking op de eerste dag van de maand na de datum van bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e16","sourceId":"regulation-2026-2359","passageId":"p-4c5c3c371febfc1f4adbe4da","quote":"de artikelen 33 bis, 34, 60 bis, 61, 62 en 63;"},{"id":"e17","sourceId":"regulation-2026-2359","passageId":"p-3777ca83369a0e86a1515a9e","quote":"Aan de in artikel 91, derde alinea, van deze verordening of in artikel 97, tweede alinea, van de toepassingsverordening bedoelde bepalingen kunnen geen rechten worden ontleend vóór de daarin bedoelde relevante datums van toepassing."},{"id":"e18","sourceId":"regulation-2026-2359","passageId":"p-26430a3d7fca4f4ed8277019","quote":"de artikelen 87 ter, 88, 88 bis, 88 ter en 88 quater;"},{"id":"e19","sourceId":"regulation-2026-2359","passageId":"p-26430a3d7fca4f4ed8277019","quote":"de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf 2 november 2028:"},{"id":"e20","sourceId":"regulation-2026-2359","passageId":"p-3777ca83369a0e86a1515a9e","quote":"6. Titel III, hoofdstuk 6, in de versie die van kracht was vóór 1 november 2026, blijft van toepassing op werkloosheidsuitkeringen waarvoor aanvragen werden ingediend vóór de relevante datum van toepassing zoals vastgesteld in artikel 91, derde, vierde en vijfde alinea."}],"actor":{"text":"The competent institution of a member state whose legislation bases the calculation of unemployment benefits on previous pay or professional income; for the art. 62(3) derogation, the institution of the place of residence.","evidenceIds":["e1","e3"]},"action":{"text":"Takes into account exclusively the pay or professional income the person received for the last activity as an employed or self-employed person under that legislation (art. 62(1)); this also applies where its legislation provides for a specific reference period for determining the pay and the person was subject to another member state's legislation for all or part of that period (art. 62(2)).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope: the Regulation applies to nationals of a member state, stateless persons and refugees residing in a member state who are or have been subject to the legislation of one or more member states, and to their family members and survivors (art. 2(1)); Title III, chapter 6 (unemployment benefits) applies to legislation on unemployment benefits (art. 3(1)(h)). It does not apply to social and medical assistance or to benefits for which a member state assumes liability for damage to persons, such as for victims of war, crime or terror (art. 3(5)).","evidenceIds":["e6","e7","e8","e9"]}],"exceptions":[{"text":"Art. 62(3): by derogation from paragraphs 1 and 2, for wholly unemployed persons under art. 65(5)(a) (those who receive benefits from the state of residence), the institution of the place of residence takes into account the pay or professional income received in the member state to whose legislation the person was subject during the last activity, in accordance with the implementing Regulation.","evidenceIds":["e3","e4"]}],"timing":[{"text":"The Regulation applies from the entry into force of the implementing Regulation (EC) No 987/2009, which is 1 May 2010 (art. 91 of Regulation 883/2004 and art. 97 of Regulation 987/2009). Art. 91 was replaced by Regulation (EU) 2026/2359 (published on 27 October 2026, in force on the first day of the following month, 1 November 2026, under its art. 3); the new art. 91 keeps 1 May 2010 as the date of application and sets later application dates for the provisions that regulation amends.","evidenceIds":["e10","e11","e12","e13","e14","e15"]},{"text":"Regulation (EU) 2026/2359 replaces arts. 61, 62 and 63, applicable from 2 November 2028 (new art. 91, third paragraph, point 2); no rights can be derived from the new wording before that date (art. 87 ter(1), applicable from 1 November 2026), and Title III, chapter 6 in its version before 1 November 2026 keeps applying to unemployment benefit claims filed before the relevant application date (art. 87 ter(6)).","evidenceIds":["e16","e17","e18","e19","e20"]},{"text":"Under the replaced art. 62(3), applicable from 2 November 2028, the derogation concerns the unemployed persons of the new art. 65(2), first and second subparagraphs, and the institution of the state of residence takes the pay or income of the state of last activity into account under the conditions and limits of the legislation it applies.","evidenceIds":["e5"]}],"limitations":["Source: EUR-Lex consolidated Dutch text of Regulation (EC) No 883/2004 (CELEX 02004R0883, consolidation of 31.07.2019). The archived copy itself states it is for information only and not legally binding; only the Official Journal texts are authentic. Checked 8 December 2026 against the EUR-Lex consolidation of 1 November 2026 (regulation-883-2004-consolidated-2026-11-01): the only later amending act is Regulation (EU) 2026/2359 (regulation-2026-2359), in force 1 November 2026, most of whose changes apply only from 2 November 2028 under the new art. 91. That 2026 consolidation already prints the wording applying from 2 November 2028 (for example art. 12) without marking it as not yet applicable, so the 2019 consolidation remains the cited wording for today, apart from the provisions the new art. 91 applies from 1 November 2026 (among them arts. 11(5), 86 and 87 bis(2)). It is an EU regulation, directly applicable in Belgium; no collective agreement or guidance is involved.","Regulation (EC) 987/2009 arts. 54-70 (implementing rules for unemployment benefits, including registration and reimbursement between institutions) and Administrative Commission decision U3 on partial unemployment are not archived or were not read for this record.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish the absence of further conditions or exceptions.","For Flie: background only; the calculation is made by the paying institution. Pay data Flie exports for Belgian payroll are not affected.","LR5 improvement 2026-12-16: successor of lk-eb12383d-ec40-4de4-ba39-55bdb01eaeef, split because that record was compound; this record keeps art. 62 (calculation), now with the art. 62(3) derogation for wholly unemployed persons paid by the state of residence, which the original omitted."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-05-01","evidenceIds":["e10","e11","e13"],"note":"Regulation 883/2004 applies from the entry into force of Regulation 987/2009, 1 May 2010 (art. 91; art. 97 of Regulation 987/2009); the new art. 91 repeats that date. Some quoted words of arts. 3(5) and 62(3) come from Regulation (EC) No 988/2009, published on 30 October 2009, before this date; that regulation is not archived. The transitional rules of art. 87 ter mentioned under timing apply only from 1 November 2026."},"applicationUntil":{"status":"KNOWN","value":"2028-11-02","evidenceIds":["e19","e16","e20"],"note":"Exclusive end: the last day is 1 November 2028. Regulation (EU) 2026/2359 replaces art. 62 from 2 November 2028 (new art. 91, third paragraph, point 2(k)). The old wording stays in force for unemployment benefit claims filed before the relevant date (art. 87 ter(6))."},"verifiedOn":"2026-12-24"}}
```

## lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c

- inputSha256: `1054255fe7b9f3a64f6d5683e8d1df230ad154ee6fd3ce1a4a67e3adee20aabb`
- dependencyDigests: `{"lk-3be04ade-be44-4fed-add2-46c495e60a8f": "8bde4a3b65380ee539a600f53fd82f1f3938fa4b779aa1aed862933a9a85b124"}`
- passages: regulation-883-2004/p-104fc250d549b287976c612f (cited), regulation-883-2004/p-aa0b61fbb52c8888be5777f8 (cited), regulation-883-2004/p-6ac6661fe02f41f701c7f4d5 (context), regulation-883-2004/p-c92d2e11ad459bfd1cc0185e (context), regulation-987-2009/p-7e80022cbe5140351ed85eed (context), regulation-987-2009/p-36d2b74a6f81793c8514ba77 (cited), regulation-987-2009/p-14da2dcabc8480d9c6486e45 (context), regulation-883-2004/p-582f62f6ce19353abb0938bb (context), regulation-883-2004/p-47420abef75c7c4b302d1bed (cited), regulation-883-2004/p-929d2bd098fc7acfa2684f06 (cited), regulation-883-2004/p-55a6f46e3cbab5c871c0016f (context), regulation-2026-2359/p-f79dbe8d64d8b761e4481bfa (context), regulation-2026-2359/p-f880cffeacdecf33a0ece6be (cited), regulation-2026-2359/p-7478eac879f9585eb29ffa0d (context), regulation-2026-2359/p-53052d383bdd498d86d110a6 (context), regulation-2026-2359/p-07113991e8f55ed504360849 (cited), regulation-2026-2359/p-4071660e424aba3682771012 (context), regulation-2026-2359/p-27486a866acba65c82509887 (context), regulation-2026-2359/p-26430a3d7fca4f4ed8277019 (cited), regulation-883-2004/p-d7ea572abd5b675cd7f9026d (context), regulation-883-2004/p-53660ddec1f167ee7169e9b6 (cited), regulation-883-2004/p-3e63b912f51ab4ff9d2c1799 (context), regulation-987-2009/p-028f40dfd592b6be383566e4 (context), regulation-987-2009/p-b578b7262175ca22893f0d3e (cited), regulation-987-2009/p-8d5425b180f77fa04e981c41 (context), regulation-2026-2359/p-022581b920ee3659c8d09a2d (context), regulation-2026-2359/p-b23b03f23fab5ba94763f678 (cited), regulation-2026-2359/p-f497cb4b40d1caa512c1b0ca (context), regulation-2026-2359/p-3eba7a516d8ad24555e2dd47 (cited), regulation-2026-2359/p-5f855b04f36f14c23623f72a (context), regulation-2026-2359/p-bcf8c9f9d9ee50354c493b2f (context), regulation-2026-2359/p-f30b80ea110fc729dcc4e466 (cited), regulation-2026-2359/p-705b0bf70ec5b9cf8ac465e8 (context), regulation-2026-2359/p-05c42a6d7b67f3a66b58ab11 (cited), regulation-2026-2359/p-bf6124462938c9af618f3c2a (context), regulation-2026-2359/p-563448dbb6ea659b63e85bc0 (context), regulation-2026-2359/p-c2eb02f6b388e4ea12619a20 (cited), regulation-2026-2359/p-e4003bfbf7dedbde7acb2087 (context), regulation-2026-2359/p-e6f321eac2307a5e851701cd (context), regulation-2026-2359/p-e858080c59d2258d79be2c2c (cited), regulation-2026-2359/p-881451f6aa8810f620fa97f9 (context), regulation-2026-2359/p-9f47d9262e892844887f5fe9 (context), regulation-2026-2359/p-0058c39a454565d0ed93ac6c (cited), regulation-2026-2359/p-968fa0415d14dd04dbba8acd (context), regulation-2026-2359/p-1c90f872fc4fbe130f1544c3 (context), regulation-2026-2359/p-622834784ce283d907f058a7 (cited), regulation-2026-2359/p-34d0cc58f341e6b29708001f (context), regulation-2026-2359/p-3777ca83369a0e86a1515a9e (cited), regulation-2026-2359/p-e9f2e843faa93704c5ff6cbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c","kind":"obligation","title":"Regulation (EC) 883/2004 art. 12(2) (wording applying until 1 November 2028): a person who normally pursues a self-employed activity in a Member State and goes to pursue a similar activity in another Member State remains subject to the legislation of the first State if the anticipated duration of that activity does not exceed 24 months","jurisdiction":"EU","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"regulation-883-2004","passageId":"p-aa0b61fbb52c8888be5777f8","quote":"Op degene die in een lidstaat werkzaamheden anders dan in loondienst pleegt te verrichten en werkzaamheden van gelijke aard in een andere lidstaat gaat verrichten, blijft de wetgeving van eerstbedoelde lidstaat van toepassing, mits de te verwachten duur van die werkzaamheden niet meer dan vierentwintig maanden bedraagt."},{"id":"e2","sourceId":"regulation-883-2004","passageId":"p-104fc250d549b287976c612f","quote":"Behoudens de artikelen 12 tot en met 16:"},{"id":"e3","sourceId":"regulation-987-2009","passageId":"p-36d2b74a6f81793c8514ba77","quote":"iemand die normaliter substantiële werkzaamheden verricht op het grondgebied van de lidstaat waar hij is gevestigd"},{"id":"e4","sourceId":"regulation-987-2009","passageId":"p-36d2b74a6f81793c8514ba77","quote":"Met name moet hij zijn werkzaamheden reeds enige tijd hebben uitgeoefend voor de datum waarop hij een beroep wenst te doen op dat artikel"},{"id":"e5","sourceId":"regulation-987-2009","passageId":"p-36d2b74a6f81793c8514ba77","quote":"de feitelijke aard van de werkzaamheid en niet het feit dat deze werkzaamheden eventueel door deze andere lidstaat als werkzaamheden in loondienst of anders dan in loondienst worden betiteld"},{"id":"e6","sourceId":"regulation-883-2004","passageId":"p-47420abef75c7c4b302d1bed","quote":"Deze verordening is van toepassing op onderdanen van een lidstaat, staatlozen en vluchtelingen, die in een van de lidstaten wonen, en op wie de wetgeving van een of meer lidstaten van toepassing is of geweest is, alsmede op hun gezinsleden en hun nabestaanden."},{"id":"e7","sourceId":"regulation-883-2004","passageId":"p-929d2bd098fc7acfa2684f06","quote":"Deze verordening is van toepassing op alle wetgeving betreffende de volgende takken van sociale zekerheid:"},{"id":"e8","sourceId":"regulation-883-2004","passageId":"p-929d2bd098fc7acfa2684f06","quote":"sociale en medische bijstand of"},{"id":"e9","sourceId":"regulation-2026-2359","passageId":"p-f880cffeacdecf33a0ece6be","quote":"prestaties bij ziekte en langdurige zorg"},{"id":"e10","sourceId":"regulation-2026-2359","passageId":"p-07113991e8f55ed504360849","quote":"artikel 3, lid 1, punt a);"},{"id":"e11","sourceId":"regulation-2026-2359","passageId":"p-26430a3d7fca4f4ed8277019","quote":"de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf 2 november 2028:"},{"id":"e12","sourceId":"regulation-883-2004","passageId":"p-53660ddec1f167ee7169e9b6","quote":"Zij is van toepassing met ingang van de datum van inwerkingtreding van de toepassingsverordening."},{"id":"e13","sourceId":"regulation-987-2009","passageId":"p-b578b7262175ca22893f0d3e","quote":"treedt in werking op 1 mei 2010."},{"id":"e14","sourceId":"regulation-2026-2359","passageId":"p-b23b03f23fab5ba94763f678","quote":"artikel 91 wordt vervangen door:"},{"id":"e15","sourceId":"regulation-2026-2359","passageId":"p-b23b03f23fab5ba94763f678","quote":"Zij is van toepassing vanaf 1 mei 2010."},{"id":"e16","sourceId":"regulation-2026-2359","passageId":"p-3eba7a516d8ad24555e2dd47","quote":"27.10.2026"},{"id":"e17","sourceId":"regulation-2026-2359","passageId":"p-f30b80ea110fc729dcc4e466","quote":"Deze verordening treedt in werking op de eerste dag van de maand na de datum van bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e18","sourceId":"regulation-2026-2359","passageId":"p-05c42a6d7b67f3a66b58ab11","quote":"mits de te verwachten duur van die werkzaamheden niet meer dan 24 maanden bedraagt en de persoon geen andere eerder op grond van lid 1 uitgezonden persoon in loondienst of een in dit lid bedoelde persoon die werkzaamheden anders dan in loondienst verricht, vervangt"},{"id":"e19","sourceId":"regulation-2026-2359","passageId":"p-c2eb02f6b388e4ea12619a20","quote":"artikel 12;"},{"id":"e20","sourceId":"regulation-2026-2359","passageId":"p-e858080c59d2258d79be2c2c","quote":"Met name moet die persoon zijn of haar werkzaamheden reeds voor een periode van ten minste drie maanden hebben uitgeoefend"},{"id":"e21","sourceId":"regulation-2026-2359","passageId":"p-0058c39a454565d0ed93ac6c","quote":"artikel 14, leden 1, 1 bis, 3, 5 bis, 10 en 12;"},{"id":"e22","sourceId":"regulation-2026-2359","passageId":"p-622834784ce283d907f058a7","quote":"de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf 2 november 2028:"},{"id":"e23","sourceId":"regulation-2026-2359","passageId":"p-e858080c59d2258d79be2c2c","quote":"gedurende in totaal 24 maanden werkzaamheden, al dan niet in loondienst, in een andere lidstaat heeft verricht, met onderbrekingen van niet meer dan twee maanden"},{"id":"e24","sourceId":"regulation-2026-2359","passageId":"p-e858080c59d2258d79be2c2c","quote":"In specifieke omstandigheden mag op grond van artikel 16, lid 1, van de basisverordening een afwijking worden verleend."},{"id":"e25","sourceId":"regulation-2026-2359","passageId":"p-3777ca83369a0e86a1515a9e","quote":"Dit lid is niet van toepassing op artikel 12."},{"id":"e26","sourceId":"regulation-2026-2359","passageId":"p-3777ca83369a0e86a1515a9e","quote":"Artikel 12, in de versie die van kracht was vóór 1 november 2026, blijft van toepassing op werknemers die zijn uitgezonden naar of personen die werkzaamheden anders dan in loondienst verrichten en die vergelijkbare werkzaamheden verrichten in een andere lidstaat vóór 2 november 2028."},{"id":"e27","sourceId":"regulation-2026-2359","passageId":"p-26430a3d7fca4f4ed8277019","quote":"de artikelen 87 ter, 88, 88 bis, 88 ter en 88 quater;"}],"actor":{"text":"A self-employed person who normally works in one Member State and goes to pursue a similar activity in another Member State, and the competent institutions.","evidenceIds":["e1"]},"action":{"text":"The legislation of the Member State where the person normally pursues the self-employed activity continues to apply to him or her.","evidenceIds":["e1"]},"conditions":[{"text":"The activity in the other Member State is of a similar nature and its anticipated duration does not exceed 24 months.","evidenceIds":["e1"]},{"text":"Art. 14(3) and (4) of Regulation 987/2009 clarify the rule: the person must normally carry out substantial activities in the Member State where he or she is established and must have pursued the activity for some time before relying on art. 12(2); whether the activity is similar depends on its actual nature, not on how the other State classifies it.","evidenceIds":["e3","e4","e5"]},{"text":"Scope of Regulation 883/2004: personal scope (art. 2(1)) covers nationals of a Member State, stateless persons and refugees residing in a Member State who are or have been subject to the legislation of one or more Member States, and their family members and survivors; material scope (art. 3(1)) covers all legislation on the listed branches of social security (sickness, maternity and equivalent paternity, invalidity, old-age, survivors', accidents at work and occupational diseases, death grants, unemployment, pre-retirement and family benefits); it does not apply to social and medical assistance or to the victim-compensation benefits listed in art. 3(5). From 2 November 2028 art. 3(1)(a) reads 'sickness and long-term care benefits' (Regulation (EU) 2026/2359, new art. 91, third paragraph, point 2(b)).","evidenceIds":["e6","e7","e8","e9","e10","e11"]}],"timing":[{"text":"Regulation 883/2004 applies from the entry into force of the implementing Regulation (EC) No 987/2009, 1 May 2010 (art. 91 of Regulation 883/2004; art. 97 of Regulation 987/2009). Art. 91 was replaced by Regulation (EU) 2026/2359 (published 27 October 2026, in force on the first day of the following month, 1 November 2026); the new art. 91 keeps 1 May 2010 as the date of application and sets later application dates only for the provisions that regulation amends.","evidenceIds":["e12","e13","e14","e15","e16","e17"]},{"text":"From 2 November 2028 (Regulation (EU) 2026/2359; new art. 91, third paragraph, point 2(e)) art. 12(2) is replaced: the person must also not replace another person previously posted under art. 12(1) or a self-employed person under art. 12(2), and a new art. 12(3) governs replacement. From the same date art. 14(3) of Regulation 987/2009 requires the activity to have been pursued for at least three months before relying on art. 12(2) (new art. 97, second paragraph, point 2(b)); art. 14(1 bis) of that Regulation, applying from the same date, also bars a renewed application of art. 12(2) to the same State after 24 months in total there until two months have passed, subject to a derogation under art. 16(1).","evidenceIds":["e18","e19","e11","e20","e21","e22","e23","e24"]},{"text":"Art. 12 in its wording in force before 1 November 2026 keeps applying to employees posted, and to self-employed persons pursuing similar work, in another Member State before 2 November 2028; the general transitional period of art. 87 ter(4) does not apply to art. 12 (art. 87 ter(4), last two sentences, inserted by Regulation (EU) 2026/2359 and applying from 1 November 2026).","evidenceIds":["e25","e26","e27"]}],"quantities":[{"text":"Anticipated duration of the activity: no more than 24 months.","evidenceIds":["e1"]}],"limitations":["Research package rq-1f929ca9b7993921d5afe2ce611f07e0. Passage p-aa0b61fbb52c8888be5777f8 is art. 12 of Regulation 883/2004; only paragraph 2 is stated here (2019 consolidation). The posting rule for employees (art. 12(1)) is in lk-0c983594-9785-4a56-a9bb-6df8d6bef4f3; the general rule (art. 11(1), (3)(a)) in lk-3be04ade-be44-4fed-add2-46c495e60a8f. Art. 14(3) and (4) of Regulation 987/2009 are cited as context from the 2009 text, which the consolidation of 1 January 2018 does not change.","Source: EUR-Lex consolidated Dutch text of Regulation (EC) No 883/2004 (CELEX 02004R0883, consolidation of 31.07.2019, regulation-883-2004); the archived copy states it is for information only and that only the Official Journal texts are authentic. The only later amending act is Regulation (EU) 2026/2359 (regulation-2026-2359, published 27 October 2026, in force 1 November 2026), most of whose changes apply only from 2 November 2028 under the new art. 91. The archived consolidation of 1 November 2026 (regulation-883-2004-consolidated-2026-11-01) already prints wording that applies only from 2 November 2028 without marking it, so it is not cited as current law. EU regulation, directly applicable in Belgium; no national transposition, collective agreement or guidance is involved.","Existing Limosa propositions (Programme Act 2006) and lk-63e46081 (Posting Act 2002) concern Belgian labour-law and declaration duties; this proposition concerns only which social security legislation applies.","For Flie: relevant to self-employed subcontractors from other Member States working on Belgian sites; Flie does not determine the applicable legislation.","LR5 improvement 2026-12-16: split from the compound record lk-c9abec78-fad5-4339-a7fd-a30c30c47662; this record states the rule for self-employed persons pursuing similar work in another Member State (art. 12(2)) with its replacement from 2 November 2028. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c9abec78-fad5-4339-a7fd-a30c30c47662","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived texts."},{"type":"EXCEPTION_TO","target":"lk-3be04ade-be44-4fed-add2-46c495e60a8f","evidenceIds":["e2"],"note":"Art. 11(3) applies subject to arts. 12 to 16; art. 12(2) derogates from the lex loci laboris for self-employed persons."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-05-01","evidenceIds":["e12","e13","e15"],"note":"Regulation 883/2004 applies from the entry into force of Regulation 987/2009, 1 May 2010 (art. 91; art. 97 of Regulation 987/2009); the new art. 91 repeats that date. The archived consolidations show no amendment of art. 12(2) or of art. 14(3) and (4) of Regulation 987/2009. Some quoted words of art. 3(5) come from Regulation (EC) No 988/2009, published on 30 October 2009, before this date; that regulation is not archived. The transitional rule of art. 87 ter(4) mentioned under timing applies only from 1 November 2026."},"applicationUntil":{"status":"KNOWN","value":"2028-11-02","evidenceIds":["e11","e19","e26"],"note":"Exclusive end: the last day is 1 November 2028. Regulation (EU) 2026/2359 replaces art. 12 from 2 November 2028 (new art. 91, third paragraph, point 2(e)). The old wording stays in force for persons already working in another Member State before that date (art. 87 ter(4))."},"verifiedOn":"2026-12-24"}}
```

## lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d

- inputSha256: `9e667fec680aa7bece5c478cbf23af7710b06bcf4ce6b0cec2ffc5ad75862b8c`
- dependencyDigests: `{}`
- passages: regulation-883-2004/p-69966260bb26725fd303a380 (context), regulation-883-2004/p-ff869b55c86cbeb816e5eeac (cited), regulation-883-2004/p-a7284eb6b8ad446ec605fc53 (context), regulation-883-2004/p-582f62f6ce19353abb0938bb (context), regulation-883-2004/p-47420abef75c7c4b302d1bed (cited), regulation-883-2004/p-929d2bd098fc7acfa2684f06 (cited), regulation-883-2004/p-55a6f46e3cbab5c871c0016f (context), regulation-2026-2359/p-f79dbe8d64d8b761e4481bfa (context), regulation-2026-2359/p-f880cffeacdecf33a0ece6be (cited), regulation-2026-2359/p-7478eac879f9585eb29ffa0d (context), regulation-2026-2359/p-53052d383bdd498d86d110a6 (context), regulation-2026-2359/p-07113991e8f55ed504360849 (cited), regulation-2026-2359/p-4071660e424aba3682771012 (context), regulation-2026-2359/p-27486a866acba65c82509887 (context), regulation-2026-2359/p-26430a3d7fca4f4ed8277019 (cited), regulation-883-2004/p-d7ea572abd5b675cd7f9026d (context), regulation-883-2004/p-53660ddec1f167ee7169e9b6 (cited), regulation-883-2004/p-3e63b912f51ab4ff9d2c1799 (context), regulation-987-2009/p-028f40dfd592b6be383566e4 (context), regulation-987-2009/p-b578b7262175ca22893f0d3e (cited), regulation-987-2009/p-8d5425b180f77fa04e981c41 (context), regulation-2026-2359/p-022581b920ee3659c8d09a2d (context), regulation-2026-2359/p-b23b03f23fab5ba94763f678 (cited), regulation-2026-2359/p-f497cb4b40d1caa512c1b0ca (context), regulation-2026-2359/p-3eba7a516d8ad24555e2dd47 (cited), regulation-2026-2359/p-5f855b04f36f14c23623f72a (context), regulation-2026-2359/p-bcf8c9f9d9ee50354c493b2f (context), regulation-2026-2359/p-f30b80ea110fc729dcc4e466 (cited), regulation-2026-2359/p-705b0bf70ec5b9cf8ac465e8 (context), regulation-2026-2359/p-34d0cc58f341e6b29708001f (context), regulation-2026-2359/p-3777ca83369a0e86a1515a9e (cited), regulation-2026-2359/p-e9f2e843faa93704c5ff6cbd (context), regulation-883-2004/p-0c90e60084faaaf1377796fc (context), regulation-883-2004/p-a55b713b1e9a227bea60fd52 (cited), regulation-883-2004/p-454e38ee3ea2bf246000d097 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d","kind":"reference","title":"Regulation (EC) 883/2004 art. 87 bis(1) (historical; ended at the latest in June 2022): a person whose applicable legislation under Title II changed because of the entry into force of Regulation (EU) No 465/2012 stayed under the former legislation while the situation continued, for at most ten years, unless he or she applied to end the transitional period","jurisdiction":"EU","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"regulation-883-2004","passageId":"p-ff869b55c86cbeb816e5eeac","quote":"Indien een persoon als gevolg van de inwerkingtreding van Verordening (EU) nr. 465/2012, overeenkomstig titel II van deze verordening, onderworpen is aan de wetgeving van een andere lidstaat dan die waaraan hij onderworpen was voor die inwerkingtreding"},{"id":"e2","sourceId":"regulation-883-2004","passageId":"p-ff869b55c86cbeb816e5eeac","quote":"blijft hij onderworpen aan de wetgeving van de lidstaat die toepasselijk was voor die datum gedurende een overgangsperiode die voortduurt zo lang als de desbetreffende situatie blijft bestaan, en in ieder geval niet langer dan tien jaar na de datum van inwerkingtreding van Verordening (EU) nr. 465/2012."},{"id":"e3","sourceId":"regulation-883-2004","passageId":"p-ff869b55c86cbeb816e5eeac","quote":"Deze persoon kan een aanvraag indienen dat de overgangsperiode niet langer op hem van toepassing zou zijn."},{"id":"e4","sourceId":"regulation-883-2004","passageId":"p-ff869b55c86cbeb816e5eeac","quote":"Aanvragen die zijn ingediend uiterlijk op 29 september 2012 worden geacht van kracht te zijn geworden op 28 juni 2012."},{"id":"e5","sourceId":"regulation-883-2004","passageId":"p-ff869b55c86cbeb816e5eeac","quote":"Deze aanvraag wordt ingediend bij het door de bevoegde autoriteit van de lidstaat van de woonplaats aangewezen orgaan."},{"id":"e6","sourceId":"regulation-883-2004","passageId":"p-47420abef75c7c4b302d1bed","quote":"Deze verordening is van toepassing op onderdanen van een lidstaat, staatlozen en vluchtelingen, die in een van de lidstaten wonen, en op wie de wetgeving van een of meer lidstaten van toepassing is of geweest is, alsmede op hun gezinsleden en hun nabestaanden."},{"id":"e7","sourceId":"regulation-883-2004","passageId":"p-929d2bd098fc7acfa2684f06","quote":"Deze verordening is van toepassing op alle wetgeving betreffende de volgende takken van sociale zekerheid:"},{"id":"e8","sourceId":"regulation-883-2004","passageId":"p-929d2bd098fc7acfa2684f06","quote":"sociale en medische bijstand of"},{"id":"e9","sourceId":"regulation-2026-2359","passageId":"p-f880cffeacdecf33a0ece6be","quote":"prestaties bij ziekte en langdurige zorg"},{"id":"e10","sourceId":"regulation-2026-2359","passageId":"p-07113991e8f55ed504360849","quote":"artikel 3, lid 1, punt a);"},{"id":"e11","sourceId":"regulation-2026-2359","passageId":"p-26430a3d7fca4f4ed8277019","quote":"de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf 2 november 2028:"},{"id":"e12","sourceId":"regulation-883-2004","passageId":"p-53660ddec1f167ee7169e9b6","quote":"Zij is van toepassing met ingang van de datum van inwerkingtreding van de toepassingsverordening."},{"id":"e13","sourceId":"regulation-987-2009","passageId":"p-b578b7262175ca22893f0d3e","quote":"treedt in werking op 1 mei 2010."},{"id":"e14","sourceId":"regulation-2026-2359","passageId":"p-b23b03f23fab5ba94763f678","quote":"artikel 91 wordt vervangen door:"},{"id":"e15","sourceId":"regulation-2026-2359","passageId":"p-b23b03f23fab5ba94763f678","quote":"Zij is van toepassing vanaf 1 mei 2010."},{"id":"e16","sourceId":"regulation-2026-2359","passageId":"p-3eba7a516d8ad24555e2dd47","quote":"27.10.2026"},{"id":"e17","sourceId":"regulation-2026-2359","passageId":"p-f30b80ea110fc729dcc4e466","quote":"Deze verordening treedt in werking op de eerste dag van de maand na de datum van bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e18","sourceId":"regulation-2026-2359","passageId":"p-3777ca83369a0e86a1515a9e","quote":"in artikel 87 bis wordt lid 2 geschrapt;"},{"id":"e19","sourceId":"regulation-2026-2359","passageId":"p-26430a3d7fca4f4ed8277019","quote":"artikel 87 bis, lid 2;"},{"id":"e20","sourceId":"regulation-2026-2359","passageId":"p-b23b03f23fab5ba94763f678","quote":"de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf die datum:"},{"sourceId":"regulation-883-2004","passageId":"p-ff869b55c86cbeb816e5eeac","quote":"Aanvragen die zijn ingediend na 29 september 2012 worden van kracht op de eerste dag van de maand die volgt op de indiening van die aanvragen.","id":"e21"},{"id":"e22","sourceId":"regulation-883-2004","passageId":"p-a55b713b1e9a227bea60fd52","quote":"VERORDENING (EU) Nr. 465/2012 VAN HET EUROPEES PARLEMENT EN DE RAAD van 22 mei 2012\nL 149\n4\n8.6.2012"}],"actor":{"text":"Persons who, as a result of the entry into force of Regulation (EU) No 465/2012, became subject under Title II of Regulation 883/2004 to the legislation of a Member State other than the one they were subject to before, and the institution designated by the competent authority of the Member State of residence.","evidenceIds":["e1","e5"]},"action":{"text":"Such a person remained subject to the legislation of the Member State applicable before that entry into force for a transitional period lasting as long as the relevant situation continued, and in any case no longer than ten years after the entry into force of Regulation (EU) No 465/2012, unless he or she requested that the transitional period no longer apply.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Scope of Regulation 883/2004: personal scope (art. 2(1)) covers nationals of a Member State, stateless persons and refugees residing in a Member State who are or have been subject to the legislation of one or more Member States, and their family members and survivors; material scope (art. 3(1)) covers all legislation on the listed branches of social security (sickness, maternity and equivalent paternity, invalidity, old-age, survivors', accidents at work and occupational diseases, death grants, unemployment, pre-retirement and family benefits); it does not apply to social and medical assistance or to the victim-compensation benefits listed in art. 3(5). From 2 November 2028 art. 3(1)(a) reads 'sickness and long-term care benefits' (Regulation (EU) 2026/2359, new art. 91, third paragraph, point 2(b)).","evidenceIds":["e6","e7","e8","e9","e10","e11"]},{"text":"Request: submitted to the institution designated by the competent authority of the Member State of residence; requests submitted by 29 September 2012 were deemed to take effect on 28 June 2012, requests submitted after 29 September 2012 take effect on the first day of the month following submission.","evidenceIds":["e5","e4","e21"]}],"timing":[{"text":"Regulation 883/2004 applies from the entry into force of the implementing Regulation (EC) No 987/2009, 1 May 2010 (art. 91 of Regulation 883/2004; art. 97 of Regulation 987/2009). Art. 91 was replaced by Regulation (EU) 2026/2359 (published 27 October 2026, in force on the first day of the following month, 1 November 2026); the new art. 91 keeps 1 May 2010 as the date of application and sets later application dates only for the provisions that regulation amends.","evidenceIds":["e12","e13","e14","e15","e16","e17"]},{"text":"From 1 November 2026 (Regulation (EU) 2026/2359; new art. 91, third paragraph, point 1(e)) art. 87 bis(2) (the Administrative Commission's 2014 report on art. 65 bis) is deleted; art. 87 bis(1) is not amended.","evidenceIds":["e18","e19","e20"]}],"quantities":[{"text":"Transitional period of at most ten years after the entry into force of Regulation (EU) No 465/2012, so until June 2022 at the latest.","evidenceIds":["e2","e4"]}],"limitations":["Research package rq-88058a0a5cc71bd15dc6451998020cd1. Art. 87 bis(1) of Regulation 883/2004 (passage p-ff869b55c86cbeb816e5eeac), inserted by the amendment marked M3 in the consolidation. The separate transitional rule of art. 87(8) for the change from Regulation (EEC) No 1408/71 is in lk-915bfbdd-c2bf-4426-9433-6a039a8537da; the general temporal rules of art. 87(1)-(2) are in lk-e6964f6c-ac29-48a6-90cb-ec67852c1369; the new transitional period of art. 87 ter(4) belongs to the proposition on the application dates of Regulation (EU) 2026/2359 (lk-ba6ce528-898f-464f-9596-ec8a8c87ef41).","Historical: Regulation (EU) No 465/2012 is not archived; its entry into force on 28 June 2012 is inferred from the deemed effective date in art. 87 bis(1), and the end of the ten-year period (28 June 2022) is derived, not stated in the text; the transitional period has ended and no longer applies to current situations.","Source: EUR-Lex consolidated Dutch text of Regulation (EC) No 883/2004 (CELEX 02004R0883, consolidation of 31.07.2019, regulation-883-2004); the archived copy states it is for information only and that only the Official Journal texts are authentic. The only later amending act is Regulation (EU) 2026/2359 (regulation-2026-2359, published 27 October 2026, in force 1 November 2026), most of whose changes apply only from 2 November 2028 under the new art. 91. The archived consolidation of 1 November 2026 (regulation-883-2004-consolidated-2026-11-01) already prints wording that applies only from 2 November 2028 without marking it, so it is not cited as current law. EU regulation, directly applicable in Belgium; no national transposition, collective agreement or guidance is involved.","For Flie: historical; no current behaviour.","LR5 improvement 2026-12-16: split from lk-ebad491e-7dbe-44f6-a6c5-5e1332613565, which joined two independently amendable transitional rules; this successor states only art. 87 bis(1), with its request procedure now including the verbatim rule for requests after 29 September 2012, and the deletion of art. 87 bis(2).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ebad491e-7dbe-44f6-a6c5-5e1332613565","evidenceIds":["e1","e2"],"note":"Atomic successor for art. 87 bis(1), from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-06-28","evidenceIds":["e4","e1","e22"],"note":"Entry into force of Regulation (EU) No 465/2012, read from art. 87 bis(1): requests made by 29 September 2012 took effect on 28 June 2012. That is also the twentieth day after its publication on 8 June 2012. The regulation itself is not archived, so its own start clause was not read."},"applicationUntil":{"status":"KNOWN","value":"2022-06-28","evidenceIds":["e2","e4"],"note":"Exclusive end, calculated: at most ten years after the entry into force on 28 June 2012. The text gives no calendar date; counted differently, 28 June 2022 itself could still be included. For a person whose situation changed, or who asked for it, the period ended earlier."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-508541dfef0bcab145f74053 (cited by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7)

```text
50 en 51 van de voormelde wet van 3 juli précitée du 3 juillet 1978, pour lesquels
1978 waarvoor Constructiv noch een Constructiv n'octroie ni d'indemnité-gel ou
vorstvergoeding of vergoodlng-bouw, noch d'indemnité-construction, ni l'indemnité
de wettelijke vergoeding toekent, betaalt de légale, c'est l'employeur qui paie
werkgever de wettelijke vergoeding aan de l'indemnité légale à l'ouvrier.
arbeider.
Als bewijs van uitputting van zijn rechten bij Comme preuve de l'épuisement de ses
Constructiv, ontvangt de arbeider van zijn droits auprès de Constructiv, l'ouvrier reçoit
uitbetalingsinstelling een attest dat hij aan de son organisme de paiement une
zijn werkgever moet overhandigen om de attestation qu'il doit remettre à son
betaling te bekomen. Het attest vermeldt de employeur pour obtenir le paiement de
datum vanaf wanneer de werkgever moet l'indemnité légale. Sur l'attestation figure la
tussenkomen tot op het einde van het date à partir de laquelle l'employeur doit
dienstjaar. De door de werkgever te betalen intervenir jusqu'à la fin de l'exercice.
vergoeding bedraagt minimum 2 € per dag L'indemnité que l'employeur doit payer
tijdelijke werkloosheid. s'élève au moins à 2 € par jour de chômage
temporaire.
Hoofdstul< 8 - Chapitre 8 - Modalités de récupération
Terugvorderingsmodaliteiten van de de l'indemnité légale
wettelijl<e vergoeding
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-2061dc798424c68dab4aea1e (cited by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7)

```text
Artil<el 15. § 1. Onverminderd de bepalingen Article 15. § 'l ". Sous réserve des dispositions
van hootdstuk 6 van deze collectieve arbeids- du chapitre 6 de la présente convention
overeenkomst, vordert Constructiv van de collective de travail, Constructiv réclamera à
werkgever, binnen de perken zoals hierna l'employeur, dans les limites telles que fixées
bepaald, de terugbetaling van de bij artikel 13 ci-après, le remboursement des indemnités
bedoelde wettelijke vergoedingen (of het légales visées à l'article 13 (ou la partie
gedeelte van de vergoedingen-bouw dat correspondante des indemnités-construction),
daarmee overeenstemt), die de instellingen que les institutions visées à l'article 8 ont
bedoeld in artikel 8 uitbetaald hebben aan de payées aux ouvriers qui ont été mis en chômage
arbeiders die tijdelijk werkloos werden gesteld temporaire par l'employeur durant l'exercice en
door die werkgever tijdens het lopende cours, si le nombre d'indemnités légales (soit
dienstjaar, wanneer het aantal wettelijke octroyées seules, soit en tant que partie des
vergoedingen (hetzij alleen toegekend, hetzij als indemnités-construction) dépasse l'un ou les
gedeelte van de vergoedingen- bouw) één of deux seuils suivants:
beide van de volgende twee drempels
overschrijdt:
a) Er zijn wettelijke vergoedingen toegekend a) Des indemnités légales sont octroyées pour
voor meer dan 24 dagen tijdelijke plus de 24 jours de chômage temporaire
werkloosheid ingevolge weerverlet (in de 6- pour cause d'intempéries (dans un régime 6
dagenweek); jours semaine) ;
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-927acc6d06ba78886a452eaf (cited by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6)

```text
b) Er zijn wettelijl<e vergoedingen toegekend b) Des indemnités légales sont octroyées pour
voor meer dan 24 dagen tijdelijke plus de 24 jours de chômage temporaire par
werkloosheid wegens gebrek aan werk om suite de manque de travail résultant de
economische redenen (in de 6-dagenweek). causes économiques (dans un régime 6
jours semaine).
Aanvullende werkloosheidsuitkeringen - CAO - 05/02/2026 - CCT - Allocations complémentaires de chômage - 8
Bij de berekening van deze drempels wordt Lors du calcul de ces seuils, les indemnités
geen rekening gehouden met de wettelijke légales payées (soit seules, soit comme partie
vergoedingen betaald (hetzij alleen, hetzij als des indemnités-gel) pour les périodes de gel ou
gedeelte van de vergoedingen-vorst) voor de pour les périodes de neige persistante visées à
vorstperiodes of periodes van blijvende sneeuw l'article 2 ne sont pas prise en compte. Les
bedoeld in artikel2. De wettelijke vergoedingen indemnités légales payées pour ces périodes
betaald voor deze vorstperiodes of periodes van de gel ou de neige persistante ne sont pas
blijvende sneeuw worden niet teruggevorderd. récupérées.
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-e9c2f6a1c2229f14cca7c263 (cited by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6)

```text
§ 2. Voor de arbeiders die houder zijn van een § 2. Pour les ouvriers détenteurs d'une carte de
legitimatiekaart "rechthebbende" geldig voor légitimation "ayant droit" valable pour
het lopende dienstjaar, vordert Constructiv van l'exercice en cours, Constructiv réclame à
de werkgever de terugbetaling van de wettelijke l'employeur le remboursement des indemnités
vergoedingen (als gedeelte van de vergoeding- légales (comme partie de l'indemnité-
bouw): construction) :
a) Voor de eerste 24 dagen tijdelijke a) Pour les 24 premiers jours de chômage
werl<loosheid ingevolge weerverlet wanneer temporaire pour cause d'intempérie
vergoedingen-bouw zijn toegekend voor lorsque des indemnités-construction sont
meer dan 24 dagen tijdelijke werkloosheid octroyées pour plus de 24 jours chômage
ingevolge weerverlet (in de 6-dagenweek); temporaire pour cause d'intempérie (dans
un régime 6 jours semaine) ;
b) Voor de eerste 24 dagen tijdelijl<e b) Pour les 24 premiers jours de chômage
werkloosheid wegens gebrek aan werk om temporaire par suite de manque de travail
economische redenen wanneer résultant de causes économiques lorsque
vergoedingen-bouw zijn toegekend voor des indemnités-construction sont
meer dan 24 dagen tijdelijke werkloosheid octroyées pour plus de 24 jours chômage
wegens gebrek aan werk om economische temporaire par suite de manque de travail
redenen (in de 6-dagenweek). résultant de causes économiques (dans un
régime 6 jours semaine).
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-5b6100036b3d0d1d1c13fd7a (cited by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6)

```text
§ 3. Voor de arbeiders die niet bedoeld zijn § 3. Pour les ouvriers qui ne sont pas visés au §
onder § 2 vordert Constructiv van de werkgever 2, Constructiv réclame à l'employeur le
de terugbetaling van de wettelijke vergoedingen remboursement des indemnités légales pour
voor alle dagen tijdelijke werkloosheid tous les jours de chômage économique pour
lngevolge weerverlet en wegens gebrel< aan cause d'intempéries et par suite de manque de
werl< om economische redenen (tot en met de travail résultant de causes économiques
60ste dag), ook al werd slechts één van de twee (jusqu'au 60ème jour inclus), même si l'un de ces
voormelde drempels overschreden. deux seuils seulement a été dépassé.
Indien de wettelijke vergoeding werd uitbetaald Au cas où l'indemnité légale aurait été payée
voor tijdelijke werkloosheid wegens gebrek aan pour du chômage temporaire par suite de
werk om economische redenen, wordt het manque de travail résultant de causes
bedrag dat de werkgever moet terugbetalen économiques, le montant à rembourser par
verhoogd met: l'employeur est majoré de :
15 €/dag vanaf de 36ste t.e.m. de 44ste dag: 15 €/jour du 36ème au 44ème jour inclus;
30 €/dag vanaf de 45ste t.e.m. de 60ste dag. - 30 €/jour du 45ème au 60ème jour inclus.
Aanvullende werl<loosheidsuitl<eringen - CAO 05/02/2026 - CCT - Allocations complémentaires de chômage - 9
Hoofdstul< 9 - Algemene bepalingen Chapitre 9 - Dispositions générales
Artikel16. De bij artikel12 van de statuten van Article 16. L'organisme patronal prévu par
Constructiv voorziene patronale instelling is l'article 12 des statuts de Constructiv est
belast met de administratieve, chargé de l'organisation administrative,
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-671451bbcf20e727765a0dca (context by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6)

```text
boekhoudkundige en financiële organisatie van comptable et financière des opérations
de verrichtingen die voortspruiten uit de résultant de l'application de cette convention
toepassing van deze collectieve arbeids- collective de travail.
overeenkomst.
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-477f740024154757ab82286e (context by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Artikel 17. De bijzondere gevallen die niet op Article 17. Les cas particuliers qui ne peuvent
grond van de bepalingen van deze collectieve être résolus conformément aux dispositions de
arbeidsovereenkomst kunnen worden opgelost cette convention collective de travail sont
worden door de meest gerede partij voorgelegd soumis par la partie la plus diligente au Comité
aan het Beheerscomité bedoeld in artikel 21 de gestion prévu à l'article 21 des statuts de
van de statuten van Constructiv. Constructiv.
Hoofdstul< 10 - Geldigheidsduur Chapitre 10 - Durée de validité
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-40242da123239211dac8adde (cited by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Artikel 18. Deze collectieve arbeidsovereen- Article 18. Cette convention collective de
komst wordt gesloten voor een bepaalde duur. travail est conclue pour une durée déterminée.
Ze treedt in werking op 1 oktober 2025 en houdt Elle entre en vigueur le 1er octobre 2025 et
op van kracht te zijn op 30 september 2027. expire le 30 septembre 2027.
Deze collectieve arbeidsovereenkomst heft Cette convention collective de travail abroge la
vanaf 1 oktober 2025 de collectieve arbeids- convention collective de travail du 26 juin 2023
overeenkomst van 26 juni 2023 betreffende de relative à l'octroi des allocations complémen-
toekenning van aanvullende werkloosheids- taires de chômage et de l'indemnité légale
uitkeringen en van de wettelijke vergoeding (numéro d'enregistrement 181715/CO/124) à
(registratienummer 181715/CO/124) op. partir du 1er octobre 2025.
Aanvullende werkloosheidsuitl<eringen - CAO - 05/02/2026 - CCT - Allocations complémentaires de chômage -10
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-178665fce925f4138e9727f4 (context by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
22 OKTOBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van aanvullende werkloosheidsuitkeringen en van de wettelijke vergoeding (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-820b1d019443bbba5e87a059 (cited by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van aanvullende werkloosheidsuitkeringen en van de wettelijke vergoeding.
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-6a0595aee902b3ef6999339c (cited by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 22 oktober 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad:
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 5 februari 2026
Toekenning van aanvullende werkloosheidsuitkeringen en van de wettelijke vergoeding (Overeenkomst geregistreerd op 7 april 2026 onder het nummer 199120/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-7de17f325e2ea96aa16445cd (cited by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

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
Belgisch Staatsblad
Inhoudstafel van 12 november 2026
Numac : 2026202557
2026202557
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-415354cbf074d458b1e3f21e (context by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Artikel 1. § 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de sector van het bouwbedrijf (PC 124).
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-22fe59e43e635d93bfd91e50 (context by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Art. 17. De bijzondere gevallen die niet op grond van de bepalingen van deze collectieve arbeidsovereenkomst kunnen worden opgelost worden door de meest gerede partij voorgelegd aan het beheerscomité bedoeld in artikel 21 van de statuten van Constructiv.
HOOFDSTUK X. - Geldigheidsduur
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-e63ae39aa7295325930e6aa1 (cited by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Art. 18. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 oktober 2025 en houdt op van kracht te zijn op 30 september 2027.
Deze collectieve arbeidsovereenkomst heft vanaf 1 oktober 2025 de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning van aanvullende werkloosheidsuitkeringen en van de wettelijke vergoeding (registratienummer 181715/CO/124) op.
Gezien om te worden gevoegd bij het koninklijk besluit van 22 oktober 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-a3ca05d5aa8a8962789d71f2 (context by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-11-12&lg_txt=n&numac_search=2026202557 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 12 november 2026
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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57, lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57, lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (cited by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57, lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57, lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 18.[1 § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57, lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57, lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### collective-agreements-act-1968 p-36a9cc3e736c8903030147ce (context by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57, lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 34. De Koning kan het besluit tot algemeen verbindend verklaring geheel of gedeeltelijk opheffen, in de mate waarin de overeenkomst niet meer beantwoordt aan de toestand en de voorwaarden die de algemeen verbindend verklaring hebben verantwoord.
De Minister kan evenwel slechts dan de Koning voorstellen dit besluit op te heffen indien het paritair orgaan, waarin de overeenkomst werd gesloten, met deze opheffing zijn instemming betuigd heeft.
De Koning kan eveneens het besluit tot algemeen verbindend verklaring opheffen wanneer de overeenkomst een bepaling bevat die ingevolge artikel 9 of 10 nietig is. Is de nietigheid ontstaan na de inwerkingtreding van het besluit, dan wordt dit opgeheven met ingang van de datum waarop de nietigheid is ontstaan.
Indien de Minister overweegt aan de Koning voor te stellen het besluit op te heffen in toepassing van het bij het derde lid bepaalde, verwittigt hij vooraf het betrokken paritair orgaan.
HOOFDSTUK III. _ PARITAIRE COMITES.
AFDELING I. _ OPRICHTING EN BEVOEGDHEID.
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-f9861c850f8b55981cd291d4 (cited by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
§ 2. Deze collectieve arbeidsovereenkomst is eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in § 1, 1ste lid, en op het uitzendkantoor dat hen ter beschikking stelt.
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-1d8b15ef759f7e833d1b5eec (context by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
§ 3. Deze collectieve arbeidsovereenkomst heeft tot doel de verordenende bepalingen vast te stellen in verband met de toekenning van de vorstvergoeding en de vergoeding-bouw aan de arbeiders die gerechtigd zijn de hoofdwerkloosheidsuitkering te ontvangen. Zij stelt ook de verordenende bepalingen vast met betrekking tot de toekenning van de wettelijke vergoeding bedoeld bij artikel 51, § 8 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
HOOFDSTUK II. Toekenningsvoorwaarden van de vorstvergoeding
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-797736335d705e6b4d1521e3 (cited by lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
§ 3. Wanneer vergoedingen-bouw werden § 3. Lorsque des indemnités-construction ont
toegekend voor meer dan 24 dagen tijdelijke été octroyées pour plus de 24 jours de chômage
werkloosheid wegens gebrek aan werk om temporaire par suite de manque de travail
economische redenen (in de 6-dagenweek), résultant de causes économiques (dans un
vordert Constructiv van de werkgever de régime 6 jours semaine), Constructiv réclame à
terugbetaling van de vergoedingen-bouw voor l'employeur le remboursement des
de dagen tijdelijl<e werl<loosheid wegens gebrek indemnités-construction pour les jours de
aan werk om economische redenen boven de chômage temporaire par suite de manque de
vermelde drempel van 24 dagen (tot en met de travail résultant de causes économiques
60sle dag), In dat geval wordt het bedrag dat de dépassant le seuil précité des 24 jours
werkgever moet terugbetalen verhoogd met: (jusqu'au so= jour inclus). Dans ce cas, le
montant à rembourser par l'employeur est
majoré de:
15 €/dag vanaf de 36sle t.e.m. de 44sle dag; 15 €/jour du 36ème au 44ème jour inclus;
- 30 €/dag vanaf de 45sle t.e.m. de 60sle dag. - 30 €/jour du 45ème au 60ème jour inclus.
Aanvullende werkloosheidsuitkeringen - CAO - 05/02/2026 - CCT - Allocations complémentaires de chômage 6
Hoofdstuk 7 - Betalingsmodaliteiten van Chapitre 7 - Modalités de paiement de
de wettelijke vergoeding l'indemnité légale
Artikel13. De vergoeding bedoeld in artikel51, Article 13. L'indemnité visée à l'article 51, § 8
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-05d5d9a728afb4c1fb637acb (cited by lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
§ 8 van de wet van 3 juli 1978 betreffende de de la loi du 3 juillet 1978 relative aux contrats de
arbeidsovereenkomsten (hierna "wettelijke travail (ci-après dénommé "indemnité légale")
vergoeding" genoemd) wordt uitbetaald door de est effectué par les organismes de paiement
bij artikel 8 van de statuten van Constructiv visés à l'article 8 des statuts de Constructiv, en
beoogde uitbetalingsinstellingen, mits naleving observant les procédures arrêtées de commun
van de procedures die ter zake in gemeen accord avec le Conseil d'administration de
overleg worden vastgesteld met de Raad van Constructiv.
Bestuur van Constructiv.
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-c3c33c3569ca843015e7de4d (context by lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7)

```text
Artikel 14. De betaling van de wettelijke Article 14. Le paiement de l'indemnité légale
vergoeding is als volgt geregeld: s'effectue selon les règles suivantes:
a) Voor de arbeiders die houder zijn van een a) Pour les ouvriers détenteurs d'une carte de
Iegitimatiekaart "rechthebbende" geldlg légitimation "ayant droit" valable pour
voor het lopende dienstjaar is de wettelijke l'exercice en cours, l'indemnité légale est
vergoeding begrepen in de comprise dans les indemnités-gel ou les
vorstvergoedingen en vergoedingen-bouw indemnités-construction octroyées en
die in toepassing van deze collectieve vertu de la présente convention collective
arbeidsovereenkomst worden toegekend. de travail.
b) Aan de arbeiders die niet bedoeld zijn onder b) Aux ouvriers autres que ceux visés sous a)
a) en die de hoofdwerl<loosheidsuitkering et qui bénéficient de l'allocation principale
genieten, betalen de ultbetallngs- de chômage, les organismes de paiement
instellingen de wettelijke vergoeding: paient l'indemnité légale:
El Voor de dagen tijdelijke werkloosheid El Pour les jours de chômage temporaire
waarvoor zij de vorstvergoeding in pour lesquels ils auraient pu bénéficier
toepassing van hoofdstuk 2 van deze de l'indemnité-gel en application du
overeenkomst hadden kunnen chapitre 2 de la présente convention,
genieten, mochten zij recht hebben s'ils avaient eu le droit à cette
gehad op deze vergoeding; indemnité;
El Voor de andere dagen tijdelijke El Pour les autres jours de chômage
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-9746cc2ea87a082b13778d73 (cited by lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7)

```text
werkloosheid ten gevolge van gebrek temporaire par suite de manque de
aan werk om economische redenen, travail résultant de causes
weerverlet of technische stoornis, ten économiques, d'intempéries ou d'un
belope van 60 dagen per dienstjaar accident technique, à concurrence de
(uitgedrukt in een regeling van 6 60 jours par exercice (exprimé dans un
vergoedbare dagen per week). régime de 6 jours indemnisables par
semaine).
De vergoeding bedraagt 2 € per dagtijdelijke L'indemnité s'élève à 2 € par jour de
werkloosheid uitgedrukt in een regeling van chômage temporaire exprimé dans un
5 vergoedbare dagen per week (het aantal régime de 5 jours indemnisables par
vergoede dagen dat uitgedrukt is in een semaine (le nombre de jours indemnisés
regeling van 6 vergoedbare dagen per week exprimé dans un régime de 6 jours
wordt omgezet naar het overeenstemmend indemnisables par semaine est converti
aantal dagen in een regeling van 5 pour obtenir le nombre de jours
vergoedbare dagen per week). correspondant dans un régime de 5 jours
indemnisables par semaine).
Aanvullende werkloosheidsuitkeringen - CAO - 05/02/2026 - CCT - Allocations complémentaires de chômage - 7
c) Voor de dagen tijdelijke werkloosheid c) Pour les jours de chômage temporaire
wegens schorsing van de arbeids- résultant d'une suspension du contrat de
overeenkomst bedoeld in de artikelen 49, travail visée aux articles 49,50 et 51 de la loi
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-2948dc404ba31f41886950e8 (context by lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
vorstperiodes of periodes van blijvende persistante reconnues indemnisables par le
sneeuw, waarvan de raad van bestuur van conseil d'administration de Constructiv pour la
Constructiv heeft aanvaard dat ze voor zone d'indemnisation dans laquelle est situé le
vergoeding in aanmerking komen voor de lieu d'occupation, s'ils ont été mis en chômage
vergoedingszone waarin de plaats van de temporaire par suite de gel ou de neige
tewerkstelling gelegen is, indien zij wegens persistante ou pour la zone d'indemnisation
vorst of blijvende sneeuw tijdelijk werkloos dans laquelle est situé leur domicile s'ils sont
gesteld worden of voor de vergoedingszone en chômage temporaire pour un autre motif.
waarin hun woonplaats gelegen is, indien zij
voor een andere reden tijdelijk werkloos zijn.
Artikel3. De vorstvergoeding wordt aan de in Article 3. L'indemnité-gel n'est pas payée aux
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-5453c2c5112bc2f5c7b45822 (cited by lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
artikel 1 beoogde arbeiders niet uitbetaald ouvriers visés à l'article 1er pendant les périodes
gedurende de rustperiodes vastgesteld in de repos fixées en exécution de l'arrêté royal n°
uitvoering van het koninl<lijk besluit nr. 213 van 213 du 26 septembre 1983 relatif à la durée du
26 september 1983 betreffende de arbeidsduur travail dans les entreprises ressortissant à la
in de ondernemingen die onder het Paritair Commission paritaire de la construction, ni
Comité voor het Bouwbedrijf ressorteren, noch pendant les périodes de repos fixées par une
gedurende de rustperiodes vastgesteld bij een convention collective de travail conclue au sein
collectieve arbeidsovereenkomst gesloten in de la Commission paritaire de la construction.
het Paritair Comité voor het Bouwbedrijf.
Hoofdstuk 3 - Toekenningsvoorwaarden Chapitre 3 - Conditions d'octroi de
van de vergoeding-bouw l'indemnité-construction
Artil<el 4. De vergoeding-bouw wordt Article 4. L'indemnité-construction est
toegekend aan de arbeiders die houder zijn van octroyée aux ouvriers détenteurs de la carte de
een legitimatiekaart "rechthebbende", geldig légitimation "ayant droit" valable pour l'exercice
voor het lopende dienstjaar, die door een in en cours, mis en chômage par un employeur
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-0ea898163a1e40d7fa3afd09 (context by lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
artikel 1 beoogde werkgever werkloos worden visé à l'article 1er pendant les périodes de
gesteld gedurende de werl<loosheidsperiodes, chômage autres que celles couvertes par
andere dan deze vergoed door de l'indemnité-gel.
vorstvergoed lng,
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-d16a56faadbf462865fda424 (cited by lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Artikel 5. § 1. De vergoeding-bouw wordt Article 5. § 1er. L'indemnité-construction est
uitbetaald aan de begunstigden ten belope van payée aux bénéficiaires jusqu'à concurrence de
60 dagen (kredietdagen) per dienstjaar, met 60 jours (jours de crédit) par exercice, étant
dien verstande dat dit aantal is uitgedrukt entendu que ce nombre est exprimé en régime
rekening houdend met een regeling van zes d'indemnisation de 6 jours par semaine.
vergoedbare dagen per week.
Aanvullende werkloosheidsuitkeringen - CAO - 05/02/2026 - CCT - Allocations complémentaires de chômage - 2
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-0e6e0c103d353545e4f57ec3 (context by lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
§ 2. In afwijking op de 1ste paragraaf komen de § 2. Par dérogation au paragraphe 1er, les
vergoedingen-bouw uitbetaald tijdens indemnités-construction payées durant les
geprogrammeerde winteropleidingen niet in formations hivernales planifiées ne sont pas
mindering op het aantal kredietdagen bepaald déduites du nombre de jours de crédit fixé au
in de 1ste paragraaf. paragraphe 1er.
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-e67d877084703633e9a4f6b0 (context by lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Artikel 11. De aanvullende werkloos- Article 11. Les allocations complémentairesde
heidsultkeringen worden niet ultgekeerd aan de chômage ne sont pas payées aux ouvriers qui
arbeiders die tevens het statu ut hebben van ont également le statut d'indépendant à titre
zelfstandige in bijberoep in het bouwbedrijf. complémentaire dans le secteur de la
construction.
Hoofdstul< 6- Chapitre 6 - Modalités de récupération
Terugvorderingsmodaliteiten van de des allocations complémentaires de
aanvullende werldoosheidsuitl<eringen chômage
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-ff1364b00a66687dc78d3fbd (cited by lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Artikel 12. § 1. Onverminderd de bepalingen Article 12. § 1er. Sous réserve des dispositions
van hoofdstuk 8 van deze collectieve du chapitre 8 de cette convention collective de
arbeidsovereenkomst, vordert Constructiv van traval, Constructiv réclamera à l'employeur,
de werkgever, binnen de perken zoals hierna dans les limites fixées ci-après, le
bepaald, de terugbetaling van de aanvullende remboursement des indemnités-construction
vergoeding-bouw, bedoeld bij artikel 4, die de visées à l'article 4, que les institutions visées à
Aanvullende werkloosheidsuitkeringen - CAO - 05/02/2026 - CCT - Allocations complémentaires de chômage - 5
instellingen bedoeld in artikel 8 uitbetaald l'article 8 ont payées aux ouvriers qui ont été
hebben aan de arbeiders die tijdelijk werkloos mis en chômage temporaire par l'employeur
werden gesteld door die werkgever tijdens het durant l'exercice en cours, si le nombre de
lopende dienstjaar, wanneer het aantal jours-construction dépasse l'un ou les deux
vergoedingen-bouw één of beide van de seuils suivants:
volgende twee drempels overschrijdt:
a) Er zijn vergoedingen-bouw toegekend voor a) Des indemnités-construction sont
meer dan 24 dagen tijdelijke werl<loosheid octroyées pour plus de 24 jours de
ingevolge weerverlet (in de 6-dagenweel<); chômage temporaire pour cause
d'intempéries (dans un régime 6 jours
semaine) ;
b) Er zijn vergoedingen-bouw toegekend voor b) Des indemnités-construction sont
meer dan 24 dagen tijdelijke werkloosheid octroyées pour plus de 24 jours de
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-1f6d6708cf524a0cd8bde090 (cited by lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
wegens gebrek aan werk om economische chômage temporaire par suite de manque
redenen (in de 6-dagenweek). de travail résultant de causes
économiques (dans un régime 6 jours
semaine).
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-8e74cbfa4c9ad384e4bfda26 (cited by lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
§ 2. Wanneer vergoedingen-bouw werden § 2. Lorsque des indemnités-construction ont
toegekend voor meer dan 24 dagen tijdelijke été octroyées pour plus de 24 jours de chômage
werkloosheid ingevolge weerverlet (in de 6- temporaire pour cause d'intempéries (dans un
dagenweek), vordert Constructiv van de régime 6 jours semaine), Constructiv réclame à
werkgever de terugbetaling van de l'employeur le remboursement, des
vergoedingen-bouw voor de dagen tijdelijke indemnités-construction pour les jours de
werkloosheid ingevolge weerverlet boven de chômage temporaire pour cause d'intempéries
vermelde drempel van 24 dagen (tot en met de dépassant le seuil précité des 24 jours
so= dag). (jusqu'au so= jour inclus).
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-0f467bce42cf53ba9aa15334 (context by lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Art. 5. § 1. De vergoeding-bouw wordt uitbetaald aan de begunstigden ten belope van 60 dagen (kredietdagen) per dienstjaar, met dien verstande dat dit aantal is uitgedrukt rekening houdend met een regeling van 6 vergoedbare dagen per week.
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-e36b614ca2907dd347815613 (cited by lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
§ 2. In afwijking op de 1ste paragraaf komen de vergoedingen-bouw uitbetaald tijdens geprogrammeerde winteropleidingen niet in mindering op het aantal kredietdagen bepaald in de 1ste paragraaf.
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-2dbc7ed67d4974624a43feb3 (context by lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Art. 6. De vergoeding-bouw wordt niet uitbetaald gedurende de periodes tijdens welke het recht op de vorstvergoeding openstaat, noch gedurende de rustperiodes vastgesteld in uitvoering van voormeld koninklijk besluit nr. 213 van 26 september 1983, noch gedurende de rustperiodes vastgesteld bij een collectieve arbeidsovereenkomst gesloten in het Paritair Comité voor het bouwbedrijf.
HOOFDSTUK IV. - Bedrag van de aanvullende werkloosheidsuitkeringen
```

### pc124-economic-unemployment-conditions-royal-decree-1999 p-38d7ef5b3df4aaab34669d0a (context by lk-91db312c-7e82-47f5-b6bf-7979e68665cc)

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
Dossiernummer : 1999050368
Naar boven
Naar boven
```

### pc124-economic-unemployment-conditions-royal-decree-1999 p-9991731915a3f8bc48272048 (cited by lk-91db312c-7e82-47f5-b6bf-7979e68665cc)

```text
Titel
1999012342
3 MEI 1999. - Koninklijk besluit tot vaststelling, voor de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren, van de voorwaarden waaronder het gebrek aan werk wegens economische oorzaken, de uitvoering van de arbeidsovereenkomst voor werklieden geheel schorst.
Bron: Tewerkstelling en Arbeid
Publicatie: 23 juni 1999
Nummer: 1999012342
bladzijde: 23698
Dossiernummer: 1999-05-03/68
Inwerkingtreding : 1 juni 1999
Opheffing : 1 juni 2000
```

### pc124-economic-unemployment-conditions-royal-decree-1999 p-8f2f0dd862bfd97e585fddb6 (context by lk-91db312c-7e82-47f5-b6bf-7979e68665cc)

```text
Inhoudstafel
```

### pc124-economic-unemployment-conditions-royal-decree-1999 p-a087ad00e1eb1c22b98f39f6 (context by lk-91db312c-7e82-47f5-b6bf-7979e68665cc)

```text
Tekst
```

### pc124-economic-unemployment-conditions-royal-decree-1999 p-69a922011347120e4bde28aa (cited by lk-91db312c-7e82-47f5-b6bf-7979e68665cc)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en op de werklieden die onder het Paritair Comité voor het bouwbedrijf ressorteren.
```

### pc124-economic-unemployment-conditions-royal-decree-1999 p-ffb0389bcaac6c53b3b4149f (cited by lk-91db312c-7e82-47f5-b6bf-7979e68665cc)

```text
Art. 2. Bij gebrek aan werk wegens economische oorzaken, mag de uitvoering van de arbeidsovereenkomst voor werklieden geheel worden geschorst, mits er een kennisgeving wordt gedaan, hetzij door aanplakking van een bericht, wanneer alle werklieden van de onderneming of van een bouwplaats collectief werkloos worden gesteld, hetzij door overhandiging aan de werkman van een geschrift, wanneer slechts een gedeelte van de werklieden van de onderneming of van een bepaalde bouwplaats werkloos worden gesteld.
Het geschrift wordt per post verstuurd aan de werkman, die wegens gerechtvaardigde afwezigheid geen kennis kon nemen van het bericht, of het geschrift niet in ontvangst kon nemen.
De kennisgeving moet ten laatste op een woensdag gebeuren, opdat de volledige schorsing de volgende maandag kan beginnen te lopen.
```

### pc124-economic-unemployment-conditions-royal-decree-1999 p-a37ef78f49b68b4839ec08e5 (cited by lk-91db312c-7e82-47f5-b6bf-7979e68665cc)

```text
Art. 3. De duur van de volledige schorsing van de uitvoering van de arbeidsovereenkomst voor werklieden, bij gebrek aan werk wegens economische oorzaken, mag acht weken niet overschrijden.
```

### pc124-economic-unemployment-conditions-royal-decree-1999 p-891ec3e063d3584d7b1b30f7 (cited by lk-91db312c-7e82-47f5-b6bf-7979e68665cc)

```text
Art. 4. Een kopie van het bericht of het dubbel van het geschrift, zoals bedoeld in artikel 2, moet onder een bij de post aangetekende omslag, ten laatste de woensdag van de week waarin de kennisgeving geschiedt, worden gezonden aan het bureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.
```

### pc124-economic-unemployment-conditions-royal-decree-1999 p-14272cf856eed6cef0cd8f62 (cited by lk-91db312c-7e82-47f5-b6bf-7979e68665cc)

```text
Art. 5. De in artikel 2 bedoelde kennisgeving en de in artikel 4 bedoelde mededeling vermelden de datum waarop de volledige schorsing van de uitvoering van de overeenkomst zal ingaan en de datum waarop die schorsing een einde zal nemen.
De in artikel 4 bedoelde mededeling vermeldt daarenboven de economische oorzaken die de volledige schorsing van de uitvoering van de overeenkomst rechtvaardigen en hetzij de naam, de voornamen en het adres van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst.
```

### pc124-economic-unemployment-conditions-royal-decree-1999 p-28dc1cebc43e4116ab61fe76 (cited by lk-91db312c-7e82-47f5-b6bf-7979e68665cc)

```text
Art. 6. Dit besluit treedt in werking op 1 juni 1999 en treedt buiten werking op 1 juni 2000.
```

### pc124-economic-unemployment-conditions-royal-decree-1999 p-88b608a8501ed7ba82788a34 (context by lk-91db312c-7e82-47f5-b6bf-7979e68665cc)

```text
Art. 7. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 mei 1999.
ALBERT
Van Koningswege :
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### pc124-frost-allowance-cao-binding-2026-10-22 p-2b414d13ba3c8d114aa4c723 (cited by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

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
Belgisch Staatsblad
Inhoudstafel van 12 november 2026
Numac : 2026202561
2026202561
```

### pc124-frost-allowance-cao-binding-2026-10-22 p-74b2983a37aeb1a97e5d37f9 (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
22 OKTOBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-frost-allowance-cao-binding-2026-10-22 p-e1b317f43f114b740cfd560b (cited by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding.
```

### pc124-frost-allowance-cao-binding-2026-10-22 p-68463ed5995582570f8cc08d (cited by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 22 oktober 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad:
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 5 februari 2026
Toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding (Overeenkomst geregistreerd op 7 april 2026 onder het nummer 199118/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-frost-allowance-cao-binding-2026-10-22 p-0b9d784ee296c1515f31e12b (cited by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de sector van het bouwbedrijf (PC 124).
HOOFDSTUK II. - Toekenningsvoorwaarden
```

### pc124-frost-allowance-cao-binding-2026-10-22 p-aec7793199330205ea199cbd (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 6. De bijzondere gevallen die niet op grond van deze collectieve arbeidsovereenkomst kunnen worden opgelost, worden door de meest gerede partij voorgelegd aan het beheerscomité bedoeld in artikel 21 van de statuten van Constructiv.
HOOFDSTUK V. - Geldigheidsduur
```

### pc124-frost-allowance-cao-binding-2026-10-22 p-ce04b1587e2c6c7ba1095a3a (cited by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 7. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 oktober 2025 en houdt op van kracht te zijn op 30 september 2027.
Deze collectieve arbeidsovereenkomst heft vanaf 1 oktober 2025 de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding (registratienummer 181716/CO/124) op.
Gezien om te worden gevoegd bij het koninklijk besluit van 22 oktober 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-frost-allowance-cao-binding-2026-10-22 p-2e23de1f99482586f80ad717 (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-11-12&lg_txt=n&numac_search=2026202561 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 12 november 2026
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

### pc124-frost-allowance-cao-binding-2026-10-22 p-3ecf8d6fe3b0810663b0d6d6 (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 2. Constructiv kent een bijzondere aanvullende vorstvergoeding toe aan de arbeiders, bedoeld in artikel 1, voor de dagen waarop zij in de periode van 1 oktober 2024 tot en met 30 april 2025 en in de periode van 1 oktober 2025 tot en met 30 april 2026 door hun werkgever tijdelijk werkloos werden gesteld wegens weerverlet en waarvoor zij vorstvergoedingen hebben ontvangen.
HOOFDSTUK III. - Bedrag van de bijzondere aanvullende vorstvergoeding
```

### pc124-frost-allowance-binding-royal-decree-2024-01-25 p-aaca73633bd0c594d0a9885b (cited by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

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
Belgisch Staatsblad
Inhoudstafel van 15 februari 2024
Numac : 2024200094
2024200094
```

### pc124-frost-allowance-binding-royal-decree-2024-01-25 p-d02693866e6fd6015d86aa28 (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
25 JANUARI 2024. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-frost-allowance-binding-royal-decree-2024-01-25 p-720d476872879c25be56962e (cited by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding.
```

### pc124-frost-allowance-binding-royal-decree-2024-01-25 p-a5298f5f76e3e046bbf545e0 (cited by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te 25 januari 2024.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 26 juni 2023
Toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding (Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181716/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-frost-allowance-binding-royal-decree-2024-01-25 p-746162a0c9474b2ef944a6ec (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de sector van het bouwbedrijf (PC 124).
HOOFDSTUK II. - Toekenningsvoorwaarden
```

### pc124-frost-allowance-binding-royal-decree-2024-01-25 p-7be01f6da141a5e6107f0ad2 (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 2. Constructiv kent een bijzondere aanvullende vorstvergoeding toe aan de arbeiders, bedoeld in artikel 1, voor de dagen waarop zij in de periode van 1 oktober 2022 tot en met 30 april 2023 en in de periode van 1 oktober 2023 tot en met 30 april 2024 door hun werkgever tijdelijk werkloos werden gesteld wegens weerverlet en waarvoor zij vorstvergoedingen hebben ontvangen.
HOOFDSTUK III. - Bedrag van de bijzondere aanvullende vorstvergoeding
```

### pc124-frost-allowance-binding-royal-decree-2024-01-25 p-29dcde44c655e801fa4cba10 (cited by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 3. Het forfaitair dagbedrag van de bijzondere aanvullende vorstvergoeding is gelijk aan 5,35 EUR bruto, in het stelsel van de 6-dagenweek.
HOOFDSTUK IV. - Diverse bepalingen
```

### pc124-frost-allowance-binding-royal-decree-2024-01-25 p-37e70d16c9e564d609779d3c (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 4. De bijzondere aanvullende vorstvergoeding wordt aan de gerechtigden respectievelijk in de loop van de maanden juni 2024 en juni 2025 uitbetaald door Constructiv, op basis van de inlichtingen verstrekt door de bij artikel 8 van de statuten van Constructiv beoogde uitbetalingsinstellingen.
De vergoeding wordt slechts uitbetaald wanneer ze minimum 15 EUR bedraagt. In voorkomend geval wordt ze samen met de vergoeding voor het volgende dienstjaar uitbetaald indien het totaal van de vergoedingen minimum 15 EUR bedraagt.
```

### pc124-frost-allowance-binding-royal-decree-2024-01-25 p-90d9f928caf5e92a5115033c (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 6. De bijzondere gevallen die niet op grond van deze collectieve arbeidsovereenkomst kunnen worden opgelost, worden door de meest gerede partij voorgelegd aan het beheerscomité bedoeld in artikel 21 van de statuten van Constructiv.
HOOFDSTUK V. - Geldigheidsduur
```

### pc124-frost-allowance-binding-royal-decree-2024-01-25 p-f25afb6117ae18f7e10ebd5f (cited by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 7. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 oktober 2023 en houdt op van kracht te zijn op 30 september 2025.
Gezien om te worden gevoegd bij het koninklijk besluit van 25 januari 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-frost-allowance-binding-royal-decree-2024-01-25 p-52f5a3edfb216d840a7eefbe (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2024-02-15&lg_txt=n&numac_search=2024200094 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 15 februari 2024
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

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-dc25936b21812f56c7487233 (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 3. In de collectieve arbeidsovereenkomst van 26 juni 2023 tot toekenning van aanvullende werkloosheidsuitkeringen en van de wettelijke vergoeding (registratienummer : 181715/CO/124) wordt artikel 18 vervangen door de volgende bepaling :
"Art. 18. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 oktober 2023 en houdt op van kracht te zijn op 31 december 2025.".
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-f46b02ed20d9b6c550a4695b (cited by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 4. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding (registratienummer : 181716/CO/124) wordt artikel 7 vervangen door de volgende bepaling :
"Art. 7. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 oktober 2023 en houdt op van kracht te zijn op 31 december 2025.".
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-305534be350c536eb620f16c (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 5. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning van een vakantiegeld aan sommige invalide arbeiders van de bouwnijverheid (registratienummer : 181719/CO/124) wordt artikel 12 vervangen door de volgende bepaling :
"Art. 12. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2023 en houdt op van kracht te zijn op 31 december 2025.".
HOOFDSTUK III. - Verlenging van de collectieve arbeidsovereenkomst betreffende het tijdskrediet met motief
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-a55451a476d8bf4a01688b77 (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 13. In de collectieve arbeidsovereenkomst van 14 september 2023 betreffende de organisatie van een sectoraal outplacement (registratienummer : 183902/CO/124), wordt artikel 24, 1ste lid vervangen door de volgende bepaling :
"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2023 en verstrijkt op 31 december 2025.".
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-ad492a1848842f83193deeff (cited by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 14. Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2025 en houdt op van kracht te zijn op 31 december 2025.
In afwijking op het 1ste lid treden de artikelen 3 en 4 in werking op 1 oktober 2025 en houden op van kracht te zijn op 31 december 2025.
In afwijking op het 1ste lid treden de artikelen 6 en 13 in werking op 1 juli 2025 en houden op van kracht te zijn op 31 december 2025.
Gezien om te worden gevoegd bij het koninklijk besluit van 11 januari 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-2d9531bf87846732f48f85de (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-01-23&lg_txt=n&numac_search=2025202474 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 23 januari 2026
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

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-fa62c8147e946f7cb029fb13 (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
11 JANUARI 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 3 juli 2025, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de verlenging van bepaalde collectieve arbeidsovereenkomsten afgesloten in uitvoering van het sectoraal akkoord 2023-2024 (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-570a9cf8be09073fa704809f (cited by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 3 juli 2025, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de verlenging van bepaalde collectieve arbeidsovereenkomsten afgesloten in uitvoering van het sectoraal akkoord 2023-2024.
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-a90632d1e1e2ae50188db9df (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 11 januari 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 3 juli 2025
Verlenging van bepaalde collectieve arbeidsovereenkomsten afgesloten in uitvoering van het sectoraal akkoord 2023-2024 (Overeenkomst geregistreerd op 23 juli 2025 onder het nummer 194542/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-45832e2b742ea7f37a7887e7 (cited by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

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
Belgisch Staatsblad
Inhoudstafel van 23 januari 2026
Numac : 2025202474
2025202474
```

### programme-act-2023-12-22 p-c9a192b1149e2e4c883e550f (cited by lk-44b538b8-f7ee-4d5f-8d4d-6da301ee38c1)

```text
Art. 77. Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024.
```

### programme-act-2023-12-22 p-5294aead765ac16d3fcd1313 (cited by lk-44b538b8-f7ee-4d5f-8d4d-6da301ee38c1)

```text
Art. 78. § 1. De vennootschap waarin een persoon een activiteit aanvat als werkend vennoot tijdens het semester van inwerkingtreding van artikel 23bis/1, is gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de werkende vennoten die hun activiteit reeds uitoefenden in een vennootschap op het ogenblik van de inwerkingtreding van artikel 23bis/1, is deze vennootschap gehouden om de inlichtingen met betrekking tot de werkende vennoten door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
§ 2. De zelfstandige die bijgestaan wordt door een helper die een activiteit als helper aanvat tijdens het semester van inwerkingtreding van artikel 23bis/2, is ertoe gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de helpers die hun activiteit reeds uitoefenden op het ogenblik van de inwerkingtreding van artikel 23bis/2, is de zelfstandige ertoe gehouden om de inlichtingen met betrekking tot de helpers door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
HOOFDSTUK 2. - Mentaal welzijn op het werk voor zelfstandigen
Afdeling 1. - Wijziging van het koninklijk besluit nr. 38 houdende inrichting van het sociaal statuut der zelfstandigen
```

### programme-act-2023-12-22 p-fd19196207bd85e22342d353 (context by lk-44b538b8-f7ee-4d5f-8d4d-6da301ee38c1)

```text
Art. 79. In artikel 20 van het koninklijk besluit nr. 38 houdende inrichting van het sociaal statuut der zelfstandigen, laatst gewijzigd bij de wet van 7 mei 2019, worden de volgende wijzigingen aangebracht:
1° paragraaf 1, vierde lid wordt aangevuld met d), luidende:
"d) hun aangeslotenen te sensibiliseren en te ondersteunen om hun mentaal welzijn op het werk te bevorderen.";
2° een paragraaf 2bis/1wordt ingevoegd, luidende:
" § 2bis/1. Teneinde het mentaal welzijn van hun aangeslotenen bij het uitoefenen van hun beroepsactiviteit te bevorderen, dienen een aantal diensten te worden ingevuld door de in § 1 bedoelde kassen en de in § 3 bedoelde Nationale Hulpkas.
Deze diensten omvatten:
1° sensibilisering en promotie;
2° vroege detectie en screening;
3° secundaire preventie;
4° begeleiding naar aangepaste hulp of ondersteuning;
5° opleiding van de medewerkers van hun eerstelijns-- dienstverlening.
De diensten bedoeld in het tweede lid, 1°, 4° en 5° zijn verplicht.
De Koning kan het aantal verplichte diensten uitbreiden met de diensten vermeld in het tweede lid, 2° en/of 3°.
De in het tweede lid bedoelde diensten beantwoorden aan de volgende criteria:
1° ze zijn vraaggestuurd en gedifferentieerd op basis van de noden op het terrein, rekening houdend met de verschillende beroepscategorieën en fases binnen de loopbaan van de zelfstandige;
2° ze zijn gericht op de ondersteuning van de individuele zelfstandige of ze stimuleren de interactie en uitwisseling tussen zelfstandigen op lokaal, regionaal en/of nationaal niveau;
3° ze houden rekening met de werk- en/of privé-- omgeving;
4° ze kaderen binnen een gebundelde aanpak waarbij er samenwerking is met andere actoren;
5° ze zijn kwaliteitsvol met aandacht voor toegankelijkheid, lage financiële drempels, wetenschappelijk onderbouwd karakter en efficiënt inzetten van middelen en de klanttevredenheid.
De uitvoering door de kassen van de in het tweede lid vermelde diensten wordt begeleid, opgevolgd en geëvalueerd door de dienst Externe Audit bedoeld in artikel 21, § 9, onder toezicht van het Toezichtcomité Externe Audit, bedoeld in artikel 21, § 10, overeenkomstig de bepalingen van artikel 20, § 2. De evaluatie gebeurt op basis van de in het vijfde lid vernoemde criteria.
```

### royal-decree-38-1967 p-ea1fb4337703c7a8a84c0742 (context by lk-44b538b8-f7ee-4d5f-8d4d-6da301ee38c1)

```text
Art. 23bis.<W 2008-12-22/32, art. 201, 052; Inwerkingtreding : 08-01-2009> § 1. De openbare en private
instellingen evenals natuurlijke personen en rechtspersonen, zijn verplicht aan de behoorlijk gemachtigde
ambtenaren van het Rijksinstituut en van [4 de Directie-generaal Zelfstandigen van de Federale Overheidsdienst
Sociale Zekerheid]4 alle nodige inlichtingen mede te delen, en inzage te verlenen in boeken, registers,
documenten, banden of gelijk welke andere informatiedragers met het oog op de toepassing van het sociaal
statuut der zelfstandigen.
De door deze ambtenaren opgestelde stukken hebben bewijskracht tot het tegendeel is bewezen. Het bewijs
van het tegendeel kan met alle rechtsmiddelen worden geleverd.
[1 De vaststellingen gedaan door de sociale inspecteurs van de andere sociale inspectiediensten, bedoeld in [3
het Sociaal Strafwetboek]3, de officieren van gerechtelijke politie of door de ambtenaren belast met het toezicht
op de naleving van andere wetgevingen kunnen met hun bewijskracht gebruikt worden door de ambtenaren van
het Rijksinstituut.]1
```

### royal-decree-38-1967 p-ab88a441f6e72d3673616af4 (cited by lk-44b538b8-f7ee-4d5f-8d4d-6da301ee38c1)

```text
§ 2. [2 De sociaal inspecteurs en de sociaal controleurs van het Rijksinstituut]2 zien toe op de naleving van de
verplichtingen die voortvloeien uit de toepassing van dit besluit en van de stelsels bedoeld in artikel 18. Onder
meer vergewissen zij zich ervan of de zelfstandigen die gehouden zijn zich aan te sluiten bij een sociale
verzekeringskas voor zelfstandigen deze verplichting naleven.
[2 De sociaal inspecteurs en de sociaal controleurs van het Rijksinstituut oefenen dit toezicht uit
overeenkomstig de bepalingen van [3 het Sociaal Strafwetboek]3.]2
[2 ...]2
[2 ...]2
[2 ...]2
----------
(1)<W 2009-12-23/04, art. 93, 054; Inwerkingtreding : 01-04-2010>
(2)<W 2010-04-28/01, art. 88, 055; Inwerkingtreding : 20-05-2010>
(3)<W 2016-02-29/09, art. 76, 068; Inwerkingtreding : 01-05-2016>
(4)<W 2019-05-07/07, art. 5, 083; Inwerkingtreding : 01-04-2019>
Art. 23bis/1. [1 De vennootschappen die onderworpen zijn aan de Belgische vennootschapsbelasting of de
Belgische belasting der niet-inwoners die werken uitoefenen zoals bedoeld in artikel 30bis, § 1, 1°, a), van de wet
van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke
zekerheid der arbeiders, zijn gehouden de exacte inlichtingen betreffende hun werkende vennoten in te schrijven
en bij te werken in de Kruispuntbank van Ondernemingen. Deze inlichtingen zijn de identificatiegegevens van de
werkend vennoot, namelijk de naam, de voornaam, het rijksregisternummer of bis-nummer van de werkend
```

### royal-decree-38-1967 p-79e03f34c9e05ef215393aee (cited by lk-44b538b8-f7ee-4d5f-8d4d-6da301ee38c1)

```text
vennoot, alsook de begin- en einddatum van zijn activiteit als werkend vennoot in de vennootschap.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren,
na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies
uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of
het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen
vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der
zelfstandigen.
Vóór het ogenblik waarop de werkend vennoot zijn activiteiten in de vennootschap begint als werkend vennoot
en, in geval van het einde van deze activiteit, ten laatste binnen vijftien dagen volgend op de datum van dit einde,
delen de vennootschappen via elektronische weg de in het eerste lid bedoelde inlichtingen mee aan de
Kruispuntbank van Ondernemingen.
Voor de toepassing van dit artikel dient beschouwd te worden als werkend vennoot, iedere houder van
minstens één aandeel in een vennootschap bedoeld in het eerste lid, die in België persoonlijk een reële activiteit
uitoefent binnen die vennootschap zonder dat hij, voor deze activiteit, aangegeven wordt in het stelsel van de
loontrekkenden op het ogenblik waarop deze activiteit wordt uitgeoefend.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 69, 098; Inwerkingtreding : 01-07-2024>
Art. 23bis/2. [1 De zelfstandigen die werken uitoefenen zoals bedoeld in artikel 30bis, § 1, 1°, a), van de wet van
27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid
der arbeiders, zijn gehouden de exacte inlichtingen betreffende hun helpers in te schrijven en bij te werken in de
```

### royal-decree-38-1967 p-b0609055748760742e101aa4 (cited by lk-44b538b8-f7ee-4d5f-8d4d-6da301ee38c1)

```text
Kruispuntbank van Ondernemingen. Deze inlichtingen zijn de identificatiegegevens van de helper, namelijk de
naam, de voornaam, het rijksregisternummer of bis-nummer van de helper, alsook de begin- en einddatum van
zijn activiteit als helper.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren,
na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies
uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of
het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen
vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der
zelfstandigen.
Voor de toepassing van dit artikel dient beschouwd te worden als helper, de personen bedoeld in artikel 6, met
Pagina 30 van 38 Copyright Belgisch S taatsblad 09-06-2026
uitzondering van de personen bedoeld in de artikelen 7 en 7bis.
Vóór het ogenblik waarop de helper zijn activiteiten begint als helper en, in geval van het einde van deze
activiteit, ten laatste binnen vijftien dagen volgend op de datum van dit einde, delen de zelfstandigen via
elektronische weg de in het eerste lid bedoelde inlichtingen mee aan de Kruispuntbank van Ondernemingen.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 70, 098; Inwerkingtreding : 01-07-2024>
Art. 23bis/3.[1 Met het oog op de preventie, de vaststelling, de vervolging en de bestraffing van de inbreuken op
de wetgeving die tot haar respectieve bevoegdheid behoort, heeft het Rijksinstituut voor de sociale
verzekeringen der zelfstandigen toegang tot de gegevens bedoeld in artikel 23bis/1 en 23bis/2 van dit besluit en
```

### programme-act-2023-12-22 p-9456777709dcfcc56f039770 (context by lk-44b538b8-f7ee-4d5f-8d4d-6da301ee38c1)

```text
Art. 76. In artikel III.29, § 1, van hetzelfde wetboek worden de bepalingen 8° /1 en 8° /2 ingevoegd, luidende:
"8° /1 de naam en voornaam van de werkende vennoten;
8° /2 de naam en voornaam van de helpers;".
Afdeling 3. - Inwerkingtreding en overgangsbepalingen
```

### royal-decree-38-1967 p-d4fc40376c422faa2f6e736c (context by lk-44b538b8-f7ee-4d5f-8d4d-6da301ee38c1)

```text
artikel III.29 van het Wetboek van economisch recht en kan het deze gegevens en informatie kruisen met andere
gegevens.
De Koning bepaalt de voorwaarden en toepassingsmodaliteiten [2 van de gegevensverwerking]2.]1
[2 Indien de vennootschap of de zelfstandige de verplichting tot mededeling van de gegevens met betrekking
tot de werkende vennoten of helpers, bedoeld in de artikelen 23bis/1 en 23bis/2, niet heeft vervuld, is het
Rijksinstituut gemachtigd om zelf over te gaan tot de inschrijving en de bijwerking van deze gegevens in de
Kruispuntbank van Ondernemingen.]2
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 71, 098; Inwerkingtreding : 01-07-2024>
(2)<W 2026-05-30/01, art. 144, 100; Inwerkingtreding : 11-06-2026>
```

### regulation-883-2004 p-c92d2e11ad459bfd1cc0185e (context by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c)

```text
Artikel 10
Voorkoming van samenloop van prestaties
Tenzij anders bepaald, kan krachtens deze verordening geen recht worden verkregen of behouden op verscheidene prestaties van dezelfde aard die betrekking hebben op eenzelfde tijdvak van verplichte verzekering.
TITEL II
VASTSTELLING VAN DE TOEPASSELIJKE WETGEVING
```

### regulation-883-2004 p-104fc250d549b287976c612f (cited by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c)

```text
Artikel 11
Algemene regels
1. Degenen op wie deze verordening van toepassing is, zijn slechts aan de wetgeving van één lidstaat onderworpen. Welke die wetgeving is, wordt overeenkomstig deze titel vastgesteld.
2. Voor de toepassing van deze titel worden de personen die een uitkering ontvangen omdat of als gevolg van het feit dat zij een werkzaamheid uitvoeren in loondienst of een werkzaamheid anders dan in loondienst, beschouwd als personen die die werkzaamheid verrichten. Deze regel geldt niet voor uitkeringen bij invaliditeit, ouderdom of aan nabestaanden, prestaties in verband met arbeidsongevallen en beroepsziekten, of prestaties bij ziekte voor behandeling voor onbepaalde tijd.
3. Behoudens de artikelen 12 tot en met 16:
a) geldt voor degene die werkzaamheden al dan niet in loondienst verricht in een lidstaat, de wetgeving van die lidstaat;
b) geldt voor ambtenaren de wetgeving van de lidstaat waaronder de dienst waarbij zij werkzaam zijn, ressorteert;
c) geldt voor degene die een werkloosheidsuitkering ontvangt overeenkomstig artikel 65 volgens de wetgeving van de lidstaat van zijn woonplaats, de wetgeving van die lidstaat;
d) geldt voor degene die wordt opgeroepen of opnieuw wordt opgeroepen voor militaire dienst of vervangende burgerdienst in een lidstaat, de wetgeving van die lidstaat;
e) geldt voor eenieder op wie de bepalingen van de onderdelen a) tot en met d) niet van toepassing zijn, de wetgeving van de lidstaat van zijn woonplaats, onverminderd andere bepalingen van deze verordening die hem prestaties garanderen krachtens de wetgeving van een of meer andere lidstaten.
4. Voor de toepassing van deze titel worden al dan niet in loondienst verrichte werkzaamheden die normaliter plaatsvinden aan boord van een zeeschip dat onder de vlag van een lidstaat vaart, beschouwd als werkzaamheden die worden verricht in die lidstaat. Niettemin geldt voor degene die werkzaamheden in loondienst verricht aan boord van een zeeschip dat onder de vlag van een lidstaat vaart en voor die werkzaamheden wordt betaald door een onderneming of een persoon die zijn zetel of domicilie in een andere lidstaat heeft, de wetgeving van laatstgenoemde lidstaat, indien hij zijn woonplaats in die lidstaat heeft. De onderneming of de persoon die het loon betaalt, wordt voor de toepassing van genoemde wetgeving als werkgever aangemerkt.
▼M3
5. Werkzaamheden van een lid van het cockpit- of het cabinepersoneel dat met betrekking tot luchtpassagiers of luchtvrachtvervoer diensten verricht, worden beschouwd als werkzaamheden die worden verricht in de lidstaat waar het lid zijn thuisbasis heeft zoals omschreven in bijlage III bij Verordening (EEG) nr. 3922/91.
▼C1
```

### regulation-883-2004 p-aa0b61fbb52c8888be5777f8 (cited by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c)

```text
Artikel 12
Bijzondere regels
▼M3
1. Degene die werkzaamheden in loondienst verricht in een lidstaat voor rekening van een werkgever die daar zijn werkzaamheden normaliter verricht, en die door deze werkgever wordt gedetacheerd om voor zijn rekening werkzaamheden in een andere lidstaat te verrichten, blijft onderworpen aan de wetgeving van de eerstbedoelde lidstaat, mits de te verwachten duur van die werkzaamheden niet meer dan 24 maanden bedraagt en de betrokkene niet wordt uitgezonden om een andere gedetacheerde persoon te vervangen.
▼C1
2. Op degene die in een lidstaat werkzaamheden anders dan in loondienst pleegt te verrichten en werkzaamheden van gelijke aard in een andere lidstaat gaat verrichten, blijft de wetgeving van eerstbedoelde lidstaat van toepassing, mits de te verwachten duur van die werkzaamheden niet meer dan vierentwintig maanden bedraagt.
```

### regulation-883-2004 p-582f62f6ce19353abb0938bb (context by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, lk-2646977a-1cdb-4e05-8db6-c77c208930b4, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
v) worden onder „tijdvakken van wonen” verstaan de tijdvakken die als zodanig worden omschreven of aangemerkt ingevolge de wetgeving waaronder zij zijn vervuld, of geacht worden te zijn vervuld;
▼M1
v bis) onder „verstrekkingen” wordt verstaan:
i) in de zin van titel III, hoofdstuk 1 (prestaties bij ziekte en moederschaps- en daarmee gelijkgestelde vaderschapsuitkeringen): verstrekkingen waarin voorzien wordt door de wetgeving van een lidstaat en welke bedoeld zijn om de kosten van medische verzorging en de met deze verzorging verbonden producten en diensten te verstrekken, beschikbaar te stellen, rechtstreeks te betalen of terug te betalen. Daartoe behoren verstrekkingen bij langdurige zorg;
ii) in de zin van titel III, hoofdstuk 2 (arbeidsongevallen en beroepsziekten): alle verstrekkingen in verband met arbeidsongevallen en beroepsziekten zoals die worden omschreven onder punt i) hierboven en waarin wordt voorzien uit hoofde van de regelingen van de lidstaten voor arbeidsongevallen en beroepsziekten;
▼C1
w) omvat de term „pensioen” tevens renten, als afkoopsom uitgekeerde bedragen die in de plaats daarvan kunnen treden en terugstortingen van premies of bijdragen, alsmede, behoudens het bepaalde in titel III, verhogingen in verband met aanpassing aan het loon- of prijsniveau of aanvullende uitkeringen;
x) worden onder „uitkeringen bij vervroegde uittreding” verstaan: alle uitkeringen, met uitzondering van een werkloosheidsuitkering en een vervroegde ouderdomsuitkering, die vanaf een bepaalde leeftijd worden verstrekt aan de werknemer die zijn beroepsactiviteiten heeft verminderd, beëindigd of opgeschort, tot de leeftijd waarop hij recht heeft op een ouderdomspensioen of een vervroegd ouderdomspensioen en waaraan niet de voorwaarde verbonden is dat de rechthebbende zich ter beschikking stelt van de arbeidsvoorzieningsdiensten van de bevoegde lidstaat; onder een „vervroegde ouderdomsprestatie” wordt verstaan een prestatie die wordt verstrekt voordat de leeftijd is bereikt die normaliter geldt voor het recht op pensioen en die bij het bereiken van die leeftijd wordt doorbetaald of door een andere ouderdomsprestatie wordt vervangen;
y) wordt onder „overlijdensuitkering” verstaan een bedrag ineens dat bij overlijden wordt uitgekeerd, met uitzondering van de onder w) bedoelde bedragen die als afkoopsom worden uitgekeerd;
z) worden onder „gezinsbijslagen” verstaan alle verstrekkingen en uitkeringen ter tegemoetkoming van de gezinslasten, met uitzondering van voorschotten op onderhoudsbijdragen, en de in bijlage I vermelde bijzondere uitkeringen bij geboorte of adoptie.
```

### regulation-883-2004 p-47420abef75c7c4b302d1bed (cited by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, lk-2646977a-1cdb-4e05-8db6-c77c208930b4, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
Artikel 2
Personele werkingssfeer
1. Deze verordening is van toepassing op onderdanen van een lidstaat, staatlozen en vluchtelingen, die in een van de lidstaten wonen, en op wie de wetgeving van een of meer lidstaten van toepassing is of geweest is, alsmede op hun gezinsleden en hun nabestaanden.
2. Tevens is deze verordening van toepassing op de nabestaanden van de personen op wie de wetgeving van een of meer lidstaten van toepassing is geweest, ongeacht de nationaliteit van die personen, indien hun nabestaanden onderdanen van één van de lidstaten, staatlozen of vluchtelingen zijn die in één van de lidstaten wonen.
```

### regulation-883-2004 p-929d2bd098fc7acfa2684f06 (cited by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, lk-2646977a-1cdb-4e05-8db6-c77c208930b4, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
Artikel 3
Materiële werkingssfeer
1. Deze verordening is van toepassing op alle wetgeving betreffende de volgende takken van sociale zekerheid:
a) prestaties bij ziekte;
b) moederschaps- en daarmee gelijkgestelde vaderschapsuitkeringen;
c) uitkeringen bij invaliditeit;
d) uitkeringen bij ouderdom;
e) uitkeringen aan nabestaanden;
f) prestaties bij arbeidsongevallen en beroepsziekten;
g) uitkeringen bij overlijden;
h) uitkeringen bij werkloosheid;
i) uitkeringen bij vervroegde uittreding;
j) gezinsbijslagen.
2. Tenzij in bijlage XI anders is bepaald, deze verordening van toepassing op de algemene en bijzondere stelsels van sociale zekerheid, al dan niet op premie- of bijdragebetaling berustend, alsmede op de stelsels betreffende de verplichtingen van een werkgever of een reder.
3. Deze verordening is tevens van toepassing op bijzondere, niet op premie- of bijdragebetaling berustende prestaties, als bedoeld in artikel 70.
4. Titel III laat de wettelijke voorschriften van een lidstaat met betrekking tot de verplichtingen van de reder onverlet.
▼M1
5. Deze verordening is niet van toepassing op:
a) sociale en medische bijstand of
b) prestaties in verband waarmee een lidstaat de aansprakelijkheid voor aan personen toegebrachte schade op zich neemt en voorziet in schadeloosstelling, zoals voor slachtoffers van oorlogshandelingen en militair optreden of de gevolgen daarvan, slachtoffers van criminaliteit, moord of terreurdaden, slachtoffers van schade die hun door overheidsdienaren in functie werd toegebracht, of slachtoffers die om politieke of religieuze redenen of omwille van hun afstamming nadeel werd berokkend.
```

### regulation-883-2004 p-55a6f46e3cbab5c871c0016f (context by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, lk-2646977a-1cdb-4e05-8db6-c77c208930b4, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
▼C1
```

### regulation-2026-2359 p-f79dbe8d64d8b761e4481bfa (context by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
artikel 1 wordt als volgt gewijzigd:
a)
in punt i), 1), wordt punt ii) vervangen door:
“ii)
wat betreft verstrekkingen op grond van titel III, hoofdstuk 1, eenieder die als gezinslid wordt beschreven of erkend, of als huisgenoot wordt aangemerkt door de wetgeving van de lidstaat waar hij of zij woont;”
;
b)
in punt v bis) wordt punt i) vervangen door:
“i)
voor de toepassing van titel III, hoofdstuk 1, wat betreft prestaties bij ziekte en moederschaps- en daarmee gelijkgestelde vaderschapsuitkeringen en verstrekkingen uit hoofde van de wetgeving van een lidstaat die bedoeld zijn om medische zorg en de daarmee samenhangende producten en diensten te verstrekken, beschikbaar te stellen, of de kosten daarvoor rechtstreeks te betalen of terug te betalen;
i bis)
in de zin van titel III, hoofdstuk 1, wat betreft prestaties bij langdurige zorg, verstrekkingen uit hoofde van de wetgeving van een lidstaat die bedoeld zijn om langdurige zorg als bedoeld in punt v ter) van dit artikel te verstrekken, beschikbaar te stellen, of de kosten daarvoor rechtstreeks te betalen of terug te betalen;”
;
c)
het volgende punt wordt ingevoegd:
“v ter)
“prestaties bij langdurige zorg”: verstrekkingen of uitkeringen die bedoeld zijn om te voorzien in de zorgbehoeften van personen die wegens gebrekkige gezondheid aanzienlijke bijstand van een of meer andere personen nodig hebben om gedurende langere tijd essentiële activiteiten in het dagelijkse leven uit te voeren, teneinde hun persoonlijke autonomie te bevorderen, met inbegrip van uitkeringen die met hetzelfde oogmerk toegekend zijn aan de persoon die dergelijke bijstand verleent;”
;
11)
in artikel 3, lid 1, wordt punt a) vervangen door:
```

### regulation-2026-2359 p-f880cffeacdecf33a0ece6be (cited by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
“a)
prestaties bij ziekte en langdurige zorg;”
;
12)
in artikel 9 wordt lid 1 vervangen door:
“1. De lidstaten stellen de Commissie schriftelijk in kennis van verklaringen overeenkomstig artikel 1, punt l), van wetgeving en regelingen als bedoeld in artikel 3, van verdragen als bedoeld in artikel 8, lid 2, van minimumprestaties als bedoeld in artikel 58 en van alle inhoudelijke wijzigingen die later daaraan worden aangebracht. In dergelijke kennisgevingen wordt de datum vermeld waarop deze verordening van toepassing zal zijn op de door de lidstaten genoemde regelingen.”
;
13)
```

### regulation-2026-2359 p-7478eac879f9585eb29ffa0d (cited by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
artikel 11 wordt als volgt gewijzigd:
a)
lid 2 wordt vervangen door:
“2. Voor de toepassing van deze titel worden personen die een uitkering ontvangen vanwege of als gevolg van het feit dat zij werkzaamheden, al dan niet in loondienst, verrichten, beschouwd als personen die die werkzaamheden verrichten. Die regel geldt niet voor invaliditeits-, ouderdoms- of nabestaandenpensioenen, uitkeringen bij arbeidsongevallen of beroepsziekten, of uitkeringen bij langdurige zorg die aan de zorgbehoevende worden verstrekt.”
;
b)
lid 5 wordt vervangen door:
“5. Werkzaamheden van een lid van het cockpit- of het cabinepersoneel dat met betrekking tot luchtpassagiers of luchtvrachtvervoer diensten verricht, worden beschouwd als werkzaamheden die worden verricht in de lidstaat waar het lid zijn thuisbasis heeft zoals omschreven in subdeel FTL van bijlage III bij Verordening (EU) nr. 965/2012.”
;
14)
```

### regulation-2026-2359 p-53052d383bdd498d86d110a6 (context by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, lk-2646977a-1cdb-4e05-8db6-c77c208930b4, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
artikel 1, punt i), 1), ii), punt v bis), i), punt v bis), i bis), en punt v ter);
b)
```

### regulation-2026-2359 p-07113991e8f55ed504360849 (cited by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
artikel 3, lid 1, punt a);
c)
```

### regulation-2026-2359 p-4071660e424aba3682771012 (context by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
artikel 9, lid 1;
d)
```

### regulation-2026-2359 p-27486a866acba65c82509887 (context by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, lk-2646977a-1cdb-4e05-8db6-c77c208930b4, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
artikel 72, punt e bis);
d)
de artikelen 75 bis en 86;
e)
```

### regulation-2026-2359 p-26430a3d7fca4f4ed8277019 (cited by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, lk-2646977a-1cdb-4e05-8db6-c77c208930b4, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
artikel 87 bis, lid 2;
f)
de artikelen 87 ter, 88, 88 bis, 88 ter en 88 quater;
g)
de bijlagen I, II, III, IV, VI, VIII, IX, X en XI.
2)
de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf 2 november 2028:
a)
```

### regulation-883-2004 p-d7ea572abd5b675cd7f9026d (context by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, lk-2646977a-1cdb-4e05-8db6-c77c208930b4, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
Artikel 90
Intrekkingen
1. Verordening (EEG) nr. 1408/71 wordt met ingang van de toepassingsdatum van deze verordening ingetrokken.
Verordening (EEG) nr. 1408/71 blijft evenwel van kracht en de rechtsgevolgen ervan worden gehandhaafd voor:
a) Verordening (EG) nr. 859/2003 van de Raad van 14 mei 2003 tot uitbreiding van de bepalingen van Verordening (EEG) nr. 1408/71 en Verordening (EEG) nr. 574/72 tot onderdanen van derde landen die enkel door hun nationaliteit nog niet onder deze bepalingen vallen ( 2 ), zulks zolang genoemde verordening niet wordt ingetrokken of gewijzigd;
b) Verordening (EEG) nr. 1661/85 van de Raad van 13 juni 1985 tot vaststelling van de technische aanpassingen van de communautaire regelingen op het gebied van de sociale zekerheid van migrerende werknemers met betrekking tot Groenland ( 3 ), zulks zolang genoemde verordening niet wordt ingetrokken of gewijzigd;
c) de Overeenkomst betreffende de Europese Economische Ruimte ( 4 ), de Overeenkomst tussen de Europese Gemeenschap en haar lidstaten, enerzijds, en de Zwitserse Bondsstaat, anderzijds, over het vrije verkeer van personen ( 5 ) alsmede andere overeenkomsten die een verwijzing bevatten naar Verordening (EEG) nr. 1408/71, zulks zolang genoemde overeenkomsten niet worden gewijzigd als gevolg van deze verordening.
2. Verwijzingen naar Verordening (EEG) nr. 1408/71 in Richtlijn 98/49/EG van de Raad van 29 juni 1998 betreffende de bescherming van de rechten op aanvullend pensioen van werknemers en zelfstandigen die zich binnen de Gemeenschap verplaatsen ( 6 ) moeten worden gelezen als verwijzingen naar deze verordening.
```

### regulation-883-2004 p-53660ddec1f167ee7169e9b6 (cited by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, lk-2646977a-1cdb-4e05-8db6-c77c208930b4, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
Artikel 91
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van de datum van inwerkingtreding van de toepassingsverordening.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
VOORSCHOTTEN OP ONDERHOUDSVERPLICHTINGEN, BIJZONDERE UITKERINGEN BIJ GEBOORTE OF ADOPTIE
(artikel 1, onder z))
I. Voorschotten op onderhoudsverplichtingen
▼M1
BELGIË
▼C1
Voorschotten op onderhoudsgelden als bedoeld in de wet van 21 februari 2003 tot oprichting van een Dienst voor alimentatievorderingen bij de FOD Financiën.
▼M1
BULGARIJE
Onderhoudsbetalingen door de staat uit hoofde van artikel 92 van het Gezinswetboek.
▼M1
DENEMARKEN
▼C1
Voorschotbetaling voor kinderalimentatie uit hoofde van de Wet betreffende prestaties voor kinderen.
```

### regulation-883-2004 p-3e63b912f51ab4ff9d2c1799 (context by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, lk-2646977a-1cdb-4e05-8db6-c77c208930b4, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
Voorschotbetaling voor kinderalimentatie geconsolideerd door Wet nr. 765 van 11 september 2002.
▼M1
DUITSLAND
▼C1
Voorschotten op de onderhoudsverplichtingen uit hoofde van de Duitse wet inzake voorschotten op onderhoudsverplichtingen (Unterhaltungsvorschussgesetz) van 23 juli 1979.
▼M1
ESTLAND
Onderhoudsuitkeringen uit hoofde van de Wet inzake onderhoudsuitkeringen van 21 februari 2007.
SPANJE
Voorschotten op onderhoudsbetalingen uit hoofde van Koninklijk Decreet nr. 1618/2007 van 7 december 2007.
▼M1
FRANKRIJK
▼C1
Gezinssteuntoelage voor een kind van wie een van de ouders of beide ouders in gebreke blijven of niet in staat zijn hun onderhoudsverplichtingen te voldoen of de door een rechter opgelegde onderhoudsbetalingen te verrichten.
▼M5
KROATIË
Door de sociale diensten uitgekeerde voorschotten op de onderhoudsverplichtingen uit hoofde van de gezinswet (Staatsblad 116/03, als gewijzigd)
▼M1
LITOUWEN
Betalingen van het fonds voor het onderhoud van kinderen uit hoofde van de Wet inzake kinderonderhoud.
```

### regulation-987-2009 p-028f40dfd592b6be383566e4 (context by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, lk-2646977a-1cdb-4e05-8db6-c77c208930b4, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
Artikel 96
Intrekking
1. Verordening (EEG) nr. 574/72 wordt met ingang van 1 mei 2010 ingetrokken.
Verordening (EEG) nr. 574/72 blijft evenwel van kracht en behoudt haar rechtsgevolgen voor de toepassing van:
a)
Verordening (EG) nr. 859/2003 van de Raad van 14 mei 2003 tot uitbreiding van de bepalingen van Verordening (EEG) nr. 1408/71 en Verordening (EEG) nr. 574/72 tot onderdanen van derde landen die enkel door hun nationaliteit nog niet onder deze bepalingen vallen (6), zulks zolang die verordening niet wordt ingetrokken of gewijzigd;
b)
Verordening (EEG) nr. 1661/85 van de Raad van 13 juni 1985 tot vaststelling van de technische aanpassingen van de communautaire regelingen op het gebied van de sociale zekerheid van migrerende werknemers met betrekking tot Groenland (7), zulks zolang die verordening niet wordt ingetrokken of gewijzigd;
c)
de Overeenkomst betreffende de Europese Economische Ruimte (8), de Overeenkomst tussen de Europese Gemeenschap en haar lidstaten, enerzijds, en de Zwitserse Bondsstaat, anderzijds, over het vrije verkeer van personen (9), alsmede andere overeenkomsten die een verwijzing bevatten naar Verordening (EEG) nr. 574/72, zulks zolang deze overeenkomsten niet worden gewijzigd als gevolg van deze verordening.
2. Verwijzingen naar Verordening (EEG) nr. 574/72 in Richtlijn 98/49/EG van de Raad van 29 juni 1998 betreffende de bescherming van de rechten op aanvullend pensioen van werknemers en zelfstandigen die zich binnen de Gemeenschap verplaatsen (10), en meer in het algemeen in alle andere handelingen van de Gemeenschap, moeten worden gelezen als verwijzingen naar de toepassingsverordening.
```

### regulation-987-2009 p-b578b7262175ca22893f0d3e (cited by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, lk-2646977a-1cdb-4e05-8db6-c77c208930b4, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
Artikel 97
Bekendmaking en inwerkingtreding
Deze verordening wordt bekendgemaakt in het Publicatieblad van de Europese Unie en treedt in werking op 1 mei 2010.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Straatsburg, 16 september 2009.
Voor het Europees Parlement
De voorzitter
J. BUZEK
Voor de Raad
De voorzitster
C. MALMSTRÖM
(1) PB L 166 van 30.4.2004, blz. 1.
(2) PB C 324 van 30.12.2006, blz. 59.
(3) Advies van het Europees Parlement van 9 juli 2008 (nog niet bekendgemaakt in het Publicatieblad), gemeenschappelijk standpunt van de Raad van 17 december 2008 (PB C 38 E van 17.2.2009, blz. 26) en standpunt van het Europees Parlement van 22 april 2009. Besluit van de Raad van 27 juli 2009.
(4) PB L 150 van 10.6.2008, blz. 28.
(5) PB L 74 van 27.3.1972, blz. 1.
(6) PB L 124 van 20.5.2003, blz. 1.
(7) PB L 160 van 20.6.1985, blz. 7.
(8) PB L 1 van 3.1.1994, blz. 1.
(9) PB L 114 van 30.4.2002, blz. 6.
```

### regulation-987-2009 p-8d5425b180f77fa04e981c41 (context by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, lk-2646977a-1cdb-4e05-8db6-c77c208930b4, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
(10) PB L 209 van 25.7.1998, blz. 46.
BIJLAGE 1
Van kracht gebleven toepassingsbepalingen van bilaterale overeenkomsten, en nieuwe bilaterale uitvoeringsovereenkomsten
(bedoeld in artikel 8, lid 1, en artikel 9, lid 2, van de toepassingsverordening)
BELGIË — DENEMARKEN
Briefwisseling van 8 mei 2006 en 21 juni 2006 betreffende de overeenkomst inzake de vergoeding van het werkelijke bedrag van de prestatie die is verleend aan de gezinsleden van een in België verzekerde persoon die al dan niet in loondienst werkzaam is, in het geval dat het gezinslid in Denemarken verblijft, en aan in België verzekerde, maar in Denemarken verblijvende gepensioneerden en/of hun gezinsleden
BELGIË — DUITSLAND
Akkoord van 29 januari 1969 betreffende de inning en terugvordering van socialezekerheidsbijdragen
BELGIË — IERLAND
Briefwisseling van 19 mei 1981 en 28 juli 1981 betreffende artikel 36, lid 3, en artikel 70, lid 3, van Verordening (EEG) nr. 1408/71 (wederzijds afzien van vergoeding van de kosten van verstrekkingen en werkloosheidsuitkeringen uit hoofde van de hoofdstukken 1 en 6 van titel III van Verordening (EEG) nr. 1408/71) en artikel 105, lid 2, van Verordening (EEG) nr. 574/72 (wederzijds afzien van vergoeding van de kosten van administratieve en medische controles)
BELGIË — SPANJE
Overeenkomst van 25 mei 1999 over de vergoeding van de uitgaven voor verstrekkingen die verleend zijn overeenkomstig de Verordeningen (EEG) nr. 1408/71 en (EEG) nr. 574/72
BELGIË — FRANKRIJK
a)
Akkoord van 4 juli 1984 inzake de geneeskundige controles van in het ene land verblijvende en in het andere land tewerkgestelde grensarbeiders
b)
Overeenkomst van 14 mei 1976 betreffende het afzien van vergoeding van de kosten van administratieve en medische controle, gesloten op grond van artikel 105, lid 2, van Verordening (EEG) nr. 574/72
c)
Akkoord van 3 oktober 1977 ter uitvoering van artikel 92 van Verordening (EEG) nr. 1408/71 (inning van socialezekerheidspremies)
d)
```

### regulation-2026-2359 p-022581b920ee3659c8d09a2d (context by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, lk-2646977a-1cdb-4e05-8db6-c77c208930b4, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
Artikel 88 quater
Comitéprocedure
1. De Commissie wordt bijgestaan door een comité. Het comité is een comité in de zin van Verordening (EU) nr. 182/2011.
2. Wanneer naar dit artikel wordt verwezen, is artikel 5 van Verordening (EU) nr. 182/2011 van toepassing.”
;
39)
```

### regulation-2026-2359 p-b23b03f23fab5ba94763f678 (cited by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, lk-2646977a-1cdb-4e05-8db6-c77c208930b4, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
artikel 91 wordt vervangen door:
“Artikel 91
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na haar bekendmaking in het Publicatieblad van de Europese Unie.
Zij is van toepassing vanaf 1 mei 2010.
Niettegenstaande de tweede alinea, gelden de volgende datums van toepassing:
1)
de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf die datum:
a)
```

### regulation-2026-2359 p-f497cb4b40d1caa512c1b0ca (context by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, lk-2646977a-1cdb-4e05-8db6-c77c208930b4, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
artikel 11, lid 5;
b)
```

### regulation-2026-2359 p-3eba7a516d8ad24555e2dd47 (cited by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, lk-2646977a-1cdb-4e05-8db6-c77c208930b4, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
Publicatieblad
van de Europese Unie
NL
L-serie
2026/2359
27.10.2026
VERORDENING (EU) 2026/2359 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 7 oktober 2026
tot wijziging van Verordening (EG) nr. 883/2004 betreffende de coördinatie van de socialezekerheidsstelsels en Verordening (EG) nr. 987/2009 tot vaststelling van de wijze van toepassing van Verordening (EG) nr. 883/2004
(Voor de EER en Zwitserland relevante tekst)
HET EUROPEES PARLEMENT EN DE RAAD VAN DE EUROPESE UNIE,
Gezien het Verdrag betreffende de werking van de Europese Unie, en met name artikel 48,
Gezien het voorstel van de Europese Commissie,
Na toezending van het ontwerp van wetgevingshandeling aan de nationale parlementen,
Gezien het advies van het Europees Economisch en Sociaal Comité (1),
Gezien het advies van het Comité van de Regio’s (2),
Handelend volgens de gewone wetgevingsprocedure (3),
Overwegende hetgeen volgt:
(1)
Met ingang van 1 mei 2010 is op basis van de Verordeningen (EG) nr. 883/2004 (4) en (EG) nr. 987/2009 (5) van het Europees Parlement en de Raad een gemoderniseerd stelsel voor de coördinatie van de sociale zekerheid van toepassing geworden.
```

### regulation-2026-2359 p-5f855b04f36f14c23623f72a (context by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, lk-2646977a-1cdb-4e05-8db6-c77c208930b4, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d; excerpt; retrieve the complete passage with source.passages)

```text
(2)
De Verordeningen (EG) nr. 883/2004 en (EG) nr. 987/2009 zijn gewijzigd bij Verordening (EU) nr. 465/2012 van het Europees Parlement en de Raad (6), met name op het gebied van de vaststelling van de toepasselijke wetgeving en werkloosheidsuitkeringen, en om technische aanpassingen aan te brengen in de verwijzingen naar nationale wetgeving in de bijlagen bij Verordening (EG) nr. 883/2004.
(3)
Uit evaluaties en discussies in de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels (de “Administratieve Commissie”) is naar voren gekomen dat het moderniseringsproces op het gebied van prestaties bij langdurige zorg, werkloosheidsuitkeringen en gezinsbijslagen moet worden voortgezet om de regels met betrekking tot die prestaties eerlijker, duidelijker en gemakkelijker toepasbaar te maken door middel van uitwisseling van ervaringen en uitwisseling van goede administratieve praktijken. Om dergelijke uitwisselingen te vergemakkelijken, moet het gebruik van nieuwe technologieën ook worden bevorderd.
(4)
Het blijft van essentieel belang dat de coördinatieregels gelijke tred houden met de veranderende juridische en maatschappelijke context waarin zij functioneren, en wel door het burgers gemakkelijker te maken hun rechten uit te oefenen en tegelijk te zorgen voor juridische duidelijkheid, een eerlijke en billijke verdeling van de financiële lasten tussen de organen van de betrokken lidstaten, administratieve eenvoud en uitvoerbaarheid van de regels.
(5)
Prestaties bij langdurige zorg zijn tot dusver niet expliciet opgenomen in de materiële werkingssfeer van Verordening (EG) nr. 883/2004, maar worden in beginsel gecoördineerd overeenkomstig de regels die gelden voor prestaties bij ziekte, wat heeft geleid tot rechtsonzekerheid voor zowel de organen als de personen die aanspraak maken op prestaties bij langdurige zorg. Er moet binnen die verordening een stabiel juridisch kader worden ontwikkeld dat passend is voor prestaties bij langdurige zorg, waarbij de coördinatie als prestaties bij ziekte als algemene regel behouden blijft, met inbegrip van een duidelijke definitie en een lijst van dergelijke prestaties.
(6)
Op het gebied van werkloosheidsuitkeringen moeten de regels voor de samentelling van tijdvakken van verzekering door alle lidstaten op dezelfde wijze worden toegepast.
(7)
Om er zeker van te zijn dat er een reële band bestaat tussen de werkloze en de arbeidsmarkt van de lidstaat die de werkloosheidsuitkering toekent, moet voor de regels inzake de samentelling van tijdvakken met het oog op de toekenning van het recht op een werkloosheidsuitkering, met uitzondering van volledig werkloze grensoverschrijdende werknemers als bedoeld in artikel 65, leden 2, 3 en 5, van Verordening (EG) nr. 883/2004, de voorwaarde gelden dat de verzekerde laatstelijk een ononderbroken tijdvak van ten minste één maand verzekerd is geweest, werkzaamheden in loondienst of anders dan in loondienst heeft verricht in die lidstaat, en aldus gedurende een vooraf bepaald tijdvak heeft bijgedragen aan de financiering van de werkloosheidsregeling van die lidstaat. Indien een dergelijk tijdvak niet in de lidstaat van meest recente verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst is vervuld, moet de vorige lidstaat waar die persoon een tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst heeft vervuld, bevoegd worden, mits de persoon een ononderbroken tijdvak van ten minste één maand in die lidstaat heeft vervuld. Inschrijving bij de diensten voor arbeidsvoorziening van de lidstaat van laatste verzekering moet hetzelfde effect hebben als inschrijving bij de diensten voor arbeidsvoorziening van de lidstaat waar de werkloze persoon voorheen verzekerd was. Indien de persoon het vereiste tijdvak in geen van die lidstaten heeft vervuld, moet de lidstaat van meest recente verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst bevoegd worden.
(8)
Teneinde werklozen die naar een andere lidstaat verhuizen meer mogelijkheden te geven om naar werk te zoeken, betere kansen te bieden om te herintegreren op de arbeidsmarkt en om discrepanties tussen gevraagde en aangeboden vaardigheden, over de grenzen heen, aan te pakken, moeten de lidstaten kunnen besluiten de periode waarin werkloosheidsuitkeringen kunnen worden meegenomen, te verlengen tot het einde van de periode waarin de persoon recht heeft op een uitkering.
(9)
Werklozen die tijdens hun meest recente werkzaamheden in een andere dan de bevoegde lidstaat woonden en die in die andere lidstaat blijven wonen of daarnaar terugkeren, moeten een uitkering ontvangen overeenkomstig de wetgeving van de bevoegde lidstaat, mits zij in de lidstaat van hun meest recente werkzaamheden ononderbroken tijdvakken van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst van ten minste 22 weken hebben vervuld (het “tijdvak van aansluiting”, ook wel “affiliatieperiode” genoemd). Voor de berekening van het tijdvak van aansluiting mogen alleen ononderbroken tijdvakken van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst die uit hoofde van de wetgeving van de bevoegde lidstaat zijn vervuld, in aanmerking worden genomen. Afhankelijk van de voltooiing van het tijdvak van aansluiting is het aan de bevoegde lidstaat om te beoordelen of de persoon voldoet aan de in de nationale wetgeving van die lidstaat vastgelegde voorwaarden voor het recht op een werkloosheidsuitkering, alsof hij of zij in die lidstaat woonde. De persoon moet voldoen aan de verplichtingen die zijn vastgelegd in de toepasselijke wetgeving van de bevoegde lidstaat. Indien de persoon besluit zich ter beschikking te stellen van de diensten voor arbeidsvoorziening van een andere lidstaat om daar werk te zoeken, moet hij of zij voldoen aan de voorwaarden in de wetgeving van die andere lidstaat en zich onderwerpen aan de 
[... 2364 more characters]
```

### regulation-2026-2359 p-bcf8c9f9d9ee50354c493b2f (context by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, lk-2646977a-1cdb-4e05-8db6-c77c208930b4, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
artikel 64 in de versie die in werking treedt op 1 november 2026, is van toepassing vanaf 1 januari 2027.
Niettegenstaande de punten 1) en 2) van de tweede alinea van dit artikel met betrekking tot personen voor wie, gedurende hun laatste werkzaamheden in loondienst of werkzaamheden anders dan in loondienst, Luxemburg de bevoegde lidstaat was, zijn de artikelen 56 en 70 en bijlage 5, in de versie die van kracht was vóór 1 november 2026, van toepassing tot en met 2 november 2031. Gedurende die periode is artikel 56 bis niet van toepassing op Luxemburg.
Luxemburg kan de Commissie ervan in kennis stellen dat het noodzakelijk is de in de derde alinea bedoelde termijn te verlengen tot en met 2 november 2033. Een dergelijke kennisgeving van verlenging wordt binnen een redelijke termijn vóór het einde van de in de derde alinea bedoelde termijn gedaan. De kennisgeving wordt bekendgemaakt in het Publicatieblad van de Europese Unie.”
;
53)
de bijlagen bij Verordening (EG) nr. 987/2009 worden gewijzigd overeenkomstig bijlage II bij deze verordening.
```

### regulation-2026-2359 p-f30b80ea110fc729dcc4e466 (cited by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, lk-2646977a-1cdb-4e05-8db6-c77c208930b4, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
Artikel 3
Inwerkingtreding en datum van toepassing
Deze verordening treedt in werking op de eerste dag van de maand na de datum van bekendmaking ervan in het Publicatieblad van de Europese Unie.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Straatsburg, 7 oktober 2026.
Voor het Europees Parlement
De voorzitter
R. METSOLA
Voor de Raad
De voorzitter
T. BYRNE
(1) PB C 345 van 13.10.2017, blz. 85.
(2) PB C 342 van 12.10.2017, blz. 65.
(3) Standpunt van het Europees Parlement van 7 juli 2026 (nog niet bekendgemaakt in het Publicatieblad) en besluit van de Raad van 28 september 2026.
(4) Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad van 29 april 2004 betreffende de coördinatie van de socialezekerheidsstelsels (PB L 166 van 30.4.2004, blz. 1, ELI: http://data.europa.eu/eli/reg/2004/883/oj).
(5) Verordening (EG) nr. 987/2009 van het Europees Parlement en de Raad van 16 september 2009 tot vaststelling van de wijze van toepassing van Verordening (EG) nr. 883/2004 betreffende de coördinatie van de socialezekerheidsstelsels (PB L 284 van 30.10.2009, blz. 1, ELI: http://data.europa.eu/eli/reg/2009/987/oj).
(6) Verordening (EU) nr. 465/2012 van het Europees Parlement en de Raad van 22 mei 2012 tot wijziging van Verordening (EG) nr. 883/2004 betreffende de coördinatie van de socialezekerheidsstelsels en Verordening (EG) nr. 987/2009 tot vaststelling van de wijze van toepassing van Verordening (EG) nr. 883/2004 (PB L 149 van 8.6.2012, blz. 4, ELI: http://data.europa.eu/eli/reg/2012/465/oj).
(7) Arrest van het Hof van Justitie van 13 juni 2014, Wiering, C-347/12, ECLI:EU:C:2014:300.
(8) PB L 123 van 12.5.2016, blz. 1, ELI: http://data.europa.eu/eli/agree_interinstit/2016/512/oj.
(9) Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) (PB L 119 van 4.5.2016, blz. 1, ELI: http://data.europa.eu/eli/reg/2016/679/oj).
```

### regulation-2026-2359 p-705b0bf70ec5b9cf8ac465e8 (context by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, lk-2646977a-1cdb-4e05-8db6-c77c208930b4, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
(10) Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad van 16 februari 2011 tot vaststelling van de algemene voorschriften en beginselen die van toepassing zijn op de wijze waarop de lidstaten de uitoefening van de uitvoeringsbevoegdheden door de Commissie controleren (PB L 55 van 28.2.2011, blz. 13, ELI: http://data.europa.eu/eli/reg/2011/182/oj).
(11) Richtlijn 2008/55/EG van de Raad van 26 mei 2008 betreffende de wederzijdse bijstand inzake de invordering van schuldvorderingen die voortvloeien uit bepaalde bijdragen, rechten en belastingen, alsmede uit andere maatregelen (PB L 150 van 10.6.2008, blz. 28, ELI: http://data.europa.eu/eli/dir/2008/55/oj).
(12) Richtlijn 2010/24/EU van de Raad van 16 maart 2010 betreffende de wederzijdse bijstand inzake de invordering van schuldvorderingen die voortvloeien uit belastingen, rechten en andere maatregelen (PB L 84 van 31.3.2010, blz. 1, ELI: http://data.europa.eu/eli/dir/2010/24/oj).
(13) Het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland is sinds 31 januari 2020 geen lidstaat meer. Op grond van het Akkoord inzake de terugtrekking van het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland uit de Europese Unie en de Europese Gemeenschap voor Atoomenergie blijven de Verordeningen (EG) nr. 883/2004 en (EG) nr. 987/2009 van toepassing op en in het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland met betrekking tot de in de artikelen 30, 32 en 33 van dat akkoord bedoelde personen.
(14) Verordening (EG) nr. 45/2001 van het Europees Parlement en de Raad van 18 december 2000 betreffende de bescherming van natuurlĳke personen in verband met de verwerking van persoonsgegevens door de communautaire instellingen en organen en betreffende het vrĳe verkeer van die gegevens (PB L 8 van 12.1.2001, blz. 1, ELI: http://data.europa.eu/eli/reg/2001/45/oj).
BIJLAGE I
Wijzigingen van de bijlagen bij Verordening (EG) nr. 883/2004
De bijlagen bij Verordening (EG) nr. 883/2004 worden als volgt gewijzigd:
1)
bijlage I wordt als volgt gewijzigd:
a)
deel I wordt als volgt gewijzigd:
i)
de volgende rubriek wordt ingevoegd na de rubriek “BULGARIJE”:
“TSJECHIË
Voorschotten op onderhoudsverplichtingen volgens de Wet inzake voorschotten op onderhoudsverplichtingen (nr. 588/2020 Coll.)”;
ii)
de rubriek “ESTLAND” wordt vervangen door:
“ESTLAND
Onderhoudsverplichtingen uit hoofde van de Wet gezinsbijslagen van 1 januari 2017”;
```

### regulation-2026-2359 p-05c42a6d7b67f3a66b58ab11 (cited by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c)

```text
artikel 12 wordt vervangen door:
“Artikel 12
Bijzondere regels
1. Op een persoon die in een lidstaat werkzaamheden in loondienst verricht voor rekening van een werkgever die daar zijn werkzaamheden normaliter verricht, en die door die werkgever wordt uitgezonden om voor zijn rekening werkzaamheden in een andere lidstaat te verrichten, blijft de wetgeving van de eerstbedoelde lidstaat van toepassing, mits de te verwachten duur van die werkzaamheden niet meer dan 24 maanden bedraagt en de persoon niet een andere eerder op grond van dit lid uitgezonden persoon in loondienst of een in lid 2 bedoelde persoon die werkzaamheden anders dan in loondienst verricht, vervangt.
2. Op een persoon die normaliter in een lidstaat werkzaamheden anders dan in loondienst verricht en werkzaamheden van soortgelijke aard in een andere lidstaat gaat verrichten, blijft de wetgeving van de eerste lidstaat van toepassing, mits de te verwachten duur van die werkzaamheden niet meer dan 24 maanden bedraagt en de persoon geen andere eerder op grond van lid 1 uitgezonden persoon in loondienst of een in dit lid bedoelde persoon die werkzaamheden anders dan in loondienst verricht, vervangt.
3. Indien een in lid 1 bedoelde persoon in loondienst of een in lid 2 bedoelde persoon die werkzaamheden anders dan in loondienst verricht, het werk of de werkzaamheden niet afmaakt in de andere lidstaat en vervangen wordt door een andere persoon, blijft de wetgeving van de lidstaat vanwaar de andere persoon is uitgezonden of waarin hij of zij normaliter werkzaamheden anders dan in loondienst verricht, op de andere persoon van toepassing, mits de totale duur van het werk of de werkzaamheden die door alle betrokken personen in de andere lidstaat zijn verricht, niet meer dan 24 maanden bedraagt en er aan de andere in lid 1 of lid 2 vastgestelde voorwaarden is voldaan.”
;
15)
in artikel 13 wordt lid 5 vervangen door:
“4 bis. Op de persoon die werkzaamheden in loondienst of anders dan in loondienst verricht in de ene lidstaat en tegelijkertijd een werkloosheidsuitkering van een andere lidstaat ontvangt, is de wetgeving van toepassing van de lidstaat die de werkloosheidsuitkering betaalt.
5. De in de leden 1 tot en met 4 bis bedoelde personen worden voor de toepassing van de overeenkomstig die bepalingen vastgestelde wetgeving beschouwd alsof zij al hun werkzaamheden in loondienst of anders dan in loondienst in de betrokken lidstaat verrichtten en al hun inkomsten aldaar verkregen.”
;
16)
in titel III wordt de titel van hoofdstuk 1 vervangen door:
“Prestaties bij ziekte, langdurige zorg, en moederschaps- en daarmee gelijkgestelde vaderschapsuitkeringen”
;
17)
in artikel 19 wordt lid 1 vervangen door:
“1. Tenzij anders bepaald op grond van lid 2, hebben een verzekerde en zijn of haar gezinsleden die verblijven in een andere lidstaat dan de bevoegde lidstaat, recht op de verstrekkingen die tijdens het verblijf noodzakelijk worden op medische gronden of vanwege de noodzaak van langdurige zorg, met inachtneming van de aard van de verstrekkingen en de verwachte duur van het verblijf. In die verstrekkingen wordt namens het bevoegde orgaan door het orgaan van de lidstaat van de verblijfplaats voorzien, overeenkomstig de bepalingen van de wetgeving van die lidstaat, alsof de betrokkene uit hoofde van die wetgeving verzekerd was.”
;
```

### regulation-2026-2359 p-563448dbb6ea659b63e85bc0 (cited by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c)

```text
artikel 11, lid 2;
e)
```

### regulation-2026-2359 p-c2eb02f6b388e4ea12619a20 (cited by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c)

```text
artikel 12;
f)
```

### regulation-2026-2359 p-34d0cc58f341e6b29708001f (context by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, lk-2646977a-1cdb-4e05-8db6-c77c208930b4, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
indien de Commissie daarom verzoekt, advies uit te brengen in een vroeg stadium van de voorbereiding van de in artikel 88 ter van deze verordening en in artikel 86 bis van de toepassingsverordening bedoelde uitvoeringshandelingen en aan de Commissie ter zake dienende voorstellen te doen met het oog op de herziening van die uitvoeringshandelingen;”
;
33)
het volgende artikel wordt ingevoegd in “Titel V DIVERSE BEPALINGEN”:
“Artikel 75 bis
Verplichting van de bevoegde autoriteiten
1. De bevoegde autoriteiten zorgen er in overeenstemming met hun nationale recht en nationale praktijken voor dat de betrokken organen op de hoogte zijn van alle wettelijke en andere bepalingen, met inbegrip van de besluiten van de Administratieve Commissie, op de gebieden en overeenkomstig de voorwaarden van deze verordening en van de toepassingsverordening, en die toepassen.
2. Met het oog op de correcte vaststelling van de toepasselijke wetgeving bevorderen de bevoegde autoriteiten waar passend de samenwerking tussen hun organen en andere betrokken diensten, zoals arbeidsinspecties, in hun lidstaten.”
;
34)
```

### regulation-2026-2359 p-3777ca83369a0e86a1515a9e (cited by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, lk-2646977a-1cdb-4e05-8db6-c77c208930b4, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
artikel 86 wordt geschrapt, onverminderd artikel 91, vierde en vijfde alinea;
35)
in artikel 87 bis wordt lid 2 geschrapt;
36)
het volgende artikel wordt ingevoegd:
“Artikel 87 ter
Overgangsbepaling betreffende de bepalingen als bedoeld in artikel 91 van deze verordening en in artikel 97 van de toepassingsverordening
1. Aan de in artikel 91, derde alinea, van deze verordening of in artikel 97, tweede alinea, van de toepassingsverordening bedoelde bepalingen kunnen geen rechten worden ontleend vóór de daarin bedoelde relevante datums van toepassing.
2. Voor de vaststelling van de op grond van artikel 91, derde, vierde en vijfde alinea, van deze verordening en artikel 97, tweede, derde en vierde alinea, van de toepassingsverordening ontleende rechten wordt door de betrokken lidstaat rekening gehouden met alle tijdvakken van verzekering en, indien passend, alle tijdvakken van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst, of alle tijdvakken van wonen, die uit hoofde van de wetgeving van een lidstaat vóór de relevante in die bepalingen vervatte datums van toepassing zijn vervuld.
3. Met inachtneming van lid 1 van dit artikel kunnen op grond van de bepalingen als bedoeld in artikel 91, derde alinea, van deze verordening en in artikel 97, tweede alinea, van de toepassingsverordening ook rechten ontstaan zelfs indien zij verband houden met een gebeurtenis die vóór de datum van toepassing van die bepalingen in de betrokken lidstaat heeft plaatsgevonden.
4. Indien op een persoon op grond van titel II van deze verordening wetgeving van een andere lidstaat van toepassing is dan de wetgeving die op hem of haar van toepassing was vóór 2 november 2028, blijft de wetgeving die van toepassing was vóór die datum van toepassing gedurende een overgangsperiode zolang de situatie onveranderd blijft. Die overgangsperiode eindigt in elk geval op 2 november 2036.
De betrokken persoon kan verzoeken dat de overgangsperiode niet langer op hem of haar van toepassing is. Die aanvraag wordt ingediend bij het door de bevoegde autoriteit van de lidstaat van de woonplaats aangewezen orgaan. Aanvragen die op of vóór 2 januari 2029 worden ingediend, worden geacht ingediend te zijn op 2 november 2028. Verzoeken die na 2 januari 2029 worden ingediend, worden geacht ingediend te zijn op de eerste dag van de maand volgend op de datum van indiening ervan.
Dit lid is niet van toepassing op artikel 12. Artikel 12, in de versie die van kracht was vóór 1 november 2026, blijft van toepassing op werknemers die zijn uitgezonden naar of personen die werkzaamheden anders dan in loondienst verrichten en die vergelijkbare werkzaamheden verrichten in een andere lidstaat vóór 2 november 2028.
5. Titel III, hoofdstuk 1, in de versie die van kracht was vóór 1 november 2026, blijft van toepassing op prestaties bij langdurige zorg waarvoor de aanvragen werden ingediend vóór 2 november 2028.
6. Titel III, hoofdstuk 6, in de versie die van kracht was vóór 1 november 2026, blijft van toepassing op werkloosheidsuitkeringen waarvoor aanvragen werden ingediend vóór de relevante datum van toepassing zoals vastgesteld in artikel 91, derde, vierde en vijfde alinea.
7. Titel III, hoofdstuk 8, in de versie die van kracht was vóór 1 november 2026, blijft van toepassing op gezinsbijslagen voor kinderen die zijn geboren vóór 2 november 2028.”
;
37)
```

### regulation-2026-2359 p-e9f2e843faa93704c5ff6cbd (context by lk-12a15605-d780-473b-80eb-38c33f5b4d7d, lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, lk-2646977a-1cdb-4e05-8db6-c77c208930b4, lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c, lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
artikel 88 wordt vervangen door:
“Artikel 88
Delegeren van de bevoegdheid om de bijlagen te wijzigen
De Commissie is bevoegd overeenkomstig artikel 88 bis gedelegeerde handelingen vast te stellen om de bijlagen bij deze verordening en bij de toepassingsverordening periodiek te wijzigen op verzoek van de Administratieve Commissie.
```

### regulation-883-2004 p-06f6f4e7c6fcd6fcdf1585e4 (context by lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2)

```text
Artikel 64
Werklozen die zich naar het grondgebied van een andere lidstaat begeven
1. De volledig werkloze die voldoet aan de bij de wetgeving van de bevoegde lidstaat gestelde voorwaarden om recht te hebben op uitkeringen die zich naar een andere lidstaat begeeft om daar werk te zoeken, behoudt het recht op werkloosheidsuitkering onder de hieronder aangegeven voorwaarden en beperkingen:
a) vóór vertrek dient de werkloze gedurende ten minste vier weken na de aanvang van zijn werkloosheid als werkzoekende ingeschreven te zijn geweest en ter beschikking van de diensten voor arbeidsvoorziening van de bevoegde lidstaat te zijn gebleven. De bevoegde diensten of organen kunnen hem evenwel toestemming geven vóór het verstrijken van deze termijn te vertrekken;
b) de werkloze dient zich als werkzoekende in te schrijven bij de diensten voor arbeidsvoorziening van de lidstaat waar hij heen is gegaan, zich te onderwerpen aan de daar georganiseerde controle en zich aan de voorwaarden krachtens de wetgeving van die lidstaat te houden. Deze voorwaarde wordt als vervuld beschouwd voor het tijdvak dat aan de inschrijving voorafgaat, indien de inschrijving plaatsvindt binnen zeven dagen na de datum waarop hij niet meer ter beschikking stond van de diensten voor arbeidsvoorziening van de lidstaat die hij heeft verlaten. In uitzonderingsgevallen kunnen de bevoegde diensten of organen deze termijn verlengen;
c) het recht op uitkering wordt gehandhaafd gedurende een tijdvak van drie maanden vanaf de datum waarop de werkloze niet langer ter beschikking stond van de diensten voor arbeidsvoorziening van de lidstaat die hij heeft verlaten, zonder dat de totale duur waarover uitkering wordt verleend, de totale duur mag overschrijden waarover hij krachtens de wetgeving van bedoelde lidstaat recht op uitkeringheeft. De periode van drie maanden kan door de bevoegde dienst of het bevoegde orgaan tot maximaal zes maanden worden verlengd;
d) de uitkering wordt door en voor rekening van het bevoegde orgaan verleend volgens de door dit orgaan toegepaste wetgeving.
2. Indien de betrokkene bij of vóór het verstrijken van het tijdvak waarover hij krachtens lid 1, onder c), recht op uitkering heeft, naar de bevoegde lidstaat terugkeert, behoudt hij het recht op uitkeringovereenkomstig de wetgeving van deze lidstaat; hij verliest elk recht op uitkering krachtens de wetgeving van de bevoegde lidstaat, indien hij niet bij of vóór het verstrijken van dit tijdvak naar deze staat terugkeert, behoudens gunstiger bepalingen in die wetgeving. In uitzonderingsgevallen kunnen de bevoegde diensten of organen de betrokken persoon toestaan op een latere datum terug te keren met behoud van zijn recht op uitkering.
3. Behoudens gunstiger wetgeving van de bevoegde lidstaat, bedraagt het totale tijdvak tussen twee tijdvakken van arbeid waarin het recht op uitkeringen op grond van lid 1 wordt gehandhaafd ten hoogste drie maanden. Deze periode kan door de bevoegde diensten of het bevoegde orgaan tot maximaal zes maanden worden verlengd.
4. De wijze van uitwisseling van informatie, samenwerking en wederzijdse bijstandverlening tussen de organen en diensten van de bevoegde lidstaat en die van de lidstaat waarheen de betrokkene zich begeeft om werk te zoeken, wordt vastgesteld in de toepassingsverordening.
```

### regulation-883-2004 p-982b17d48e7c0eaa396f3d53 (cited by lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2)

```text
Artikel 65
Werklozen die tijdens het verrichten van hun laatste werkzaamheden in een andere dan de bevoegde lidstaat woonden
1. De gedeeltelijke of door onvoorziene omstandighedenwerkloos geraakte werkloze die tijdens het verrichten van zijn laatste werkzaamheden, al dan niet in loondienst, in een andere dan de bevoegde lidstaat woonde, moet zich ter beschikking van zijn werkgever of van de arbeidsvoorzieningsdiensten van de bevoegde lidstaat stellen. Hij heeft recht op uitkering volgens de wetgeving van de bevoegde lidstaat alsof hij in die lidstaat woonde. Deze uitkering wordt door het orgaan van de bevoegde lidstaat verleend.
2. De volledig werkloze, die tijdens het verrichten van zijn laatste werkzaamheden, al dan niet in loondienst, in een andere dan de bevoegde lidstaat woonde en in die lidstaat blijft wonen of ernaar terugkeert, stelt zich ter beschikking van de arbeidsvoorzieningsdiensten van de lidstaat waar hij woont. Onverminderd de toepassing van artikel 64 mag een volledig werkloze zich daarnaast ter beschikking stellen van de arbeidsvoorzieningsdiensten van de lidstaat waar hij zijn laatste werkzaamheden, al dan niet in loondienst, heeft verricht.
Een werkloze die geen grensarbeider is en die niet terugkeert naar de lidstaat van zijn woonplaats, stelt zich ter beschikking te stellen van de arbeidsvoorzieningsdiensten van de lidstaat aan de wetgeving waarvan hij het laatst onderworpen was.
3. De in lid 2, eerste zin, bedoelde werkloze registreert zich als werkzoekende bij de bevoegde diensten voor arbeidsvoorziening van de lidstaat waar hij woont, wordt onderworpen aan de daar georganiseerde controles, en houdt zich aan de door de wetgeving van die lidstaat gestelde voorwaarden. Indien hij zich tevens als werkzoekende wenst in te registreren in de lidstaat waar hij zijn laatste werkzaamheden, al dan niet in loondienst, heeft verricht, voldoet hij volledig aan de in die lidstaat geldende verplichtingen.
4. De uitvoering van lid 2, tweede zin, en van lid 3, tweede zin, alsmede de regelingen voor de uitwisseling van informatie, de samenwerking en wederzijdse bijstandverlening tussen de organen en diensten van de lidstaat van de woonplaats en de lidstaat waar de betrokkene het laatst werkzaamheden heeft verricht, worden vastgesteld in de toepassingsverordening.
5.
a) De in lid 2, eerste en tweede zin, bedoelde werkloze heeft recht op uitkering volgens de wetgeving van de lidstaat waar hij woont, alsof hij tijdens het verrichten van zijn laatste werkzaamheden, al dan niet in loondienst aan die wetgeving onderworpen was. Deze prestaties worden verleend door het orgaan van de woonplaats.
b) Een werknemer die geen grensarbeider is, en aan wie uitkering is verleend voor rekening van het bevoegde orgaan van de lidstaat aan welks wetgeving hij het laatst onderworpen was, heeft echter bij zijn terugkeer naar de lidstaat van de woonplaats, eerst recht op uitkering overeenkomstig artikel 64, waarbij het recht op uitkering krachtens onderdeel a) geschorst wordt, zolang hij recht op uitkering heeft krachtens de wetgeving waaraan hij het laatst onderworpen was.
6. De door het orgaan van de woonplaats verleende uitkeringen krachtens lid 5 blijven ten laste van dit orgaan. Onverminderd lid 7 vergoedt het bevoegde orgaan van de lidstaat aan welks wetgeving de betrokkene het laatst onderworpen was, echter het orgaan van de woonplaats volledig voor de uitkeringen die gedurende ten hoogste de eerste drie maanden door laatstgenoemd orgaan zijn verstrekt. De vergoeding over dit tijdvak mag niet hoger zijn dan de werkloosheidsuitkeringen krachtens de wetgeving van de bevoegde lidstaat. In het in lid 5, onder b), bedoelde geval wordt het tijdvak waarin er uitkeringen uit hoofde van artikel 64 worden verleend, afgetrokken van het in de tweede zin van dit lid bedoelde tijdvak. De bijzonderheden betreffende de vergoeding worden vastgesteld in de toepassingsverordening.
7. Het in lid 6 bedoelde tijdvak van vergoeding wordt evenwel op vijf maanden gebracht wanneer de betrokkene tijdens de voorafgaande 24 maanden gedurende tijdvakken van ten minste twaalf maanden al dan niet in loondienst heeft gewerkt in de lidstaten aan welks wetgeving hij het laatst onderworpen was, indien die tijdvakken in aanmerking komen voor de vaststelling van het recht op werkloosheidsuitkering.
8. Voor de toepassing van de leden 6 en 7 kunnen twee of meer lidstaten of hun bevoegde autoriteiten andere wijzen van vergoeding vaststellen of van iedere vergoeding tussen de onder hun bevoegdheid vallende organen afzien.
▼M3
```

### regulation-883-2004 p-dd1dc295ae6c1ddbd42b21de (context by lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2)

```text
Artikel 65 bis
Bijzondere bepalingen voor volledig werkloze grensarbeiders anders dan in loondienst indien personen anders dan in loondienst werkzaam in de lidstaat waar zij wonen niet onder een werkloosheidsverzekeringsstelsel vallen
1. In afwijking van artikel 65 schrijft de volledig werkloze die als grensarbeider het laatst tijdvakken van verzekering anders dan in loondienst of tijdvakken van anders dan in loondienst verrichte werkzaamheden heeft vervuld die worden erkend voor het verlenen van recht op een werkloosheidsuitkering in een andere lidstaat dan de lidstaat van zijn woonplaats en wiens lidstaat van woonplaats ervan kennis heeft gegeven dat er voor geen enkele categorie van personen anders dan in loondienst werkzaam een mogelijkheid bestaat om in die lidstaat van woonplaats onder een werkloosheidsuitkeringsstelsel te vallen, zich in bij, en stelt hij zich ter beschikking van de diensten voor arbeidsvoorziening van de lidstaat waar hij zijn laatste werkzaamheid anders dan in loondienst heeft uitgeoefend en voldoet hij, wanneer hij om uitkeringen verzoekt, zonder onderbreking aan de voorwaarden die in de wetgeving van deze lidstaat zijn vastgesteld. De volledig werkloze kan zich aanvullend tevens ter beschikking stellen van de diensten voor arbeidsvoorziening in de lidstaat van zijn woonplaats.
2. De in lid 1 bedoelde volledig werkloze ontvangt uitkeringen van de lidstaat aan de wetgeving waarvan hij het laatst onderworpen was overeenkomstig de wetgeving van die lidstaat.
3. Indien de in lid 1 bedoelde volledig werkloze zich niet of niet langer ter beschikking wenst te stellen van de diensten voor arbeidsvoorziening van de lidstaat waar hij het laatst werkzaam was, nadat hij zich daar heeft ingeschreven, en werk wenst te zoeken in de lidstaat van zijn woonplaats, is artikel 64, behalve, lid 1, onder a), van overeenkomstige toepassing. Het bevoegde orgaan kan het in de eerste zin van artikel 64, lid 1, onder c), genoemde tijdvak verlengen tot het einde van de periode waarin een recht op uitkering bestaat.
▼C1
HOOFDSTUK 7
Uitkeringen bij vervroegde uittreding
```

### regulation-2026-2359 p-86a7b71f869fdb76fc34b275 (context by lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2)

```text
artikel 64 wordt als volgt gewijzigd:
a)
in lid 1 wordt punt c) vervangen door:
“c)
de werkloze behoudt het recht op uitkering gedurende een tijdvak van zes maanden vanaf de datum waarop de werkloze niet langer ter beschikking stond van de diensten voor arbeidsvoorziening van de lidstaat die hij of zij heeft verlaten, zonder dat de totale duur waarover de uitkering wordt toegekend, de totale duur mag overschrijden waarin hij of zij uit hoofde van de wetgeving van die lidstaat recht op een uitkering heeft; de bevoegde diensten of organen kunnen de termijn van zes maanden verlengen tot het einde van de periode waarin die persoon recht heeft op een uitkering;”
;
b)
lid 3 wordt vervangen door:
“3. Tenzij de wetgeving van de bevoegde lidstaat gunstiger is, bedraagt het totale tijdvak tussen twee tijdvakken van werkzaamheden in loondienst waarin een werkloze uit hoofde van lid 1 van dit artikel en artikel 64 bis zijn of haar recht op uitkeringen behoudt, zes maanden; die periode kan door de bevoegde diensten of het bevoegde orgaan worden verlengd tot het einde van de periode waarin de persoon recht heeft op een uitkering.”
;
27)
het volgende artikel wordt ingevoegd:
“Artikel 64 bis
Bijzondere regels voor werklozen die naar een andere lidstaat verhuizen zonder te voldoen aan de voorwaarden vastgelegd in artikel 61, lid 1, en in artikel 64
1. In de in artikel 61, lid 2, bedoelde situatie kent de lidstaat die bevoegd wordt, overeenkomstig zijn wetgeving de werkloosheidsuitkering toe gedurende de in artikel 64, lid 1, punt c), vastgestelde periode, als de werkloze zich ter beschikking stelt van de diensten voor arbeidsvoorziening van de lidstaat van het meest recente tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst en zich houdt aan de uit hoofde van de wetgeving van die lidstaat vastgestelde voorwaarden. Inschrijving bij de diensten voor arbeidsvoorziening van de lidstaat van het meest recente tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst heeft hetzelfde rechtsgevolg als de inschrijving bij de diensten voor arbeidsvoorziening van de bevoegde lidstaat. Artikel 64, leden 2, 3 en 4, is van overeenkomstige toepassing.
2. Indien de in lid 1 bedoelde werkloze werk wenst te zoeken in een andere lidstaat dan de lidstaat die bevoegd is voor de werkloosheidsuitkering of dan de lidstaat van het meest recente tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst, is artikel 64 van overeenkomstige toepassing. Daartoe wordt artikel 64, lid 1, punt a), gelezen als een verwijzing naar de diensten voor arbeidsvoorziening van de lidstaat van het meest recente tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst.”
;
28)
```

### regulation-2026-2359 p-17ff80bf562dfcd8e73f753b (cited by lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2)

```text
artikel 65 wordt vervangen door:
“Artikel 65
Werklozen die in een andere lidstaat dan de bevoegde lidstaat woonden
1. Een persoon die volledig, gedeeltelijk of met tussenpozen werkloos is en die tijdens het verrichten van zijn of haar laatste werkzaamheden, al dan niet in loondienst, in een andere dan de bevoegde lidstaat woonde, stelt zich ter beschikking van de diensten voor arbeidsvoorziening van de bevoegde lidstaat, of, in het geval van personen die gedeeltelijk of met tussenpozen werkloos zijn, indien van toepassing, van de werkgever voor wie hij of zij beschikbaar blijft.
Die persoon ontvangt een uitkering overeenkomstig de wetgeving van de bevoegde lidstaat, alsof hij of zij in die lidstaat woonde, en is onderworpen aan de rechten en plichten die door die wetgeving zijn vastgelegd. Die uitkering wordt door het orgaan van de bevoegde lidstaat verstrekt.
2. In afwijking van lid 1 stelt een volledig werkloze zich ter beschikking van de diensten voor arbeidsvoorziening in de lidstaat van de woonplaats, mits:
a)
die persoon tijdens het verrichten van zijn of haar laatste werkzaamheden, al dan niet in loondienst, in een andere lidstaat woonde dan de bevoegde lidstaat;
b)
die persoon blijft wonen in of is teruggekeerd naar de lidstaat van de woonplaats, en
c)
die persoon niet een ononderbroken tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst van 22 weken uitsluitend uit hoofde van de wetgeving van de bevoegde lidstaat heeft vervuld.
De in de eerste alinea bedoelde volledig werkloze ontvangt een uitkering overeenkomstig de wetgeving van de lidstaat van de woonplaats, alsof hij of zij alle tijdvakken van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst uit hoofde van de wetgeving van die lidstaat had vervuld. Die uitkering wordt verstrekt door het orgaan van de lidstaat van de woonplaats.
Een in dit lid bedoelde volledig werkloze die recht zou hebben op een werkloosheidsuitkering uitsluitend uit hoofde van de nationale wetgeving van de bevoegde lidstaat zonder de toepassing van artikel 6 van deze verordening, kan zich, bij wijze van alternatief, ter beschikking stellen van de diensten voor arbeidsvoorziening van die lidstaat en ontvangt een uitkering overeenkomstig de wetgeving van die lidstaat alsof hij of zij daar woonde.
3. Lid 2 van dit artikel is niet van toepassing op een volledig werkloze die tijdens het verrichten van zijn of haar laatste werkzaamheden alvorens werkloos te worden, tijdvakken van verzekering voor werkzaamheden anders dan in loondienst of tijdvakken van anders dan in loondienst verrichte werkzaamheden heeft vervuld die zijn erkend met het oog op het recht op een werkloosheidsuitkering in een andere lidstaat dan de lidstaat waar hij of zij woont, en van wie de lidstaat van de woonplaats op grond van artikel 9 een kennisgeving heeft ingediend waarin wordt verklaard dat geen enkele categorie personen die werkzaamheden anders dan in loondienst verrichten, gedekt is door een stelsel van werkloosheidsuitkeringen van die lidstaat.
4. Als een in lid 1, in de derde alinea van lid 2, of in lid 3 van dit artikel bedoelde volledig werkloze zich niet of niet langer ter beschikking wenst te stellen van de diensten voor arbeidsvoorziening van de bevoegde lidstaat, na zich daar eerder te hebben ingeschreven, en besluit werk te zoeken in de lidstaat van de woonplaats, is artikel 64, met uitzondering van lid 1, punt a), van overeenkomstige toepassing.
5. Indien een in lid 4 bedoelde volledig werkloze besluit werk te zoeken in de lidstaat van de woonplaats en hij of zij eerder tijdvakken van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst heeft vervuld uit hoofde van de wetgeving van die lidstaat, samengeteld met tijdvakken die vervuld zijn in de lidstaat waar hij of zij het laatst werkzaamheden heeft verricht en in andere lidstaten waar hij of zij eerder werkzaamheden heeft verricht, kan hij of zij na afloop van het tijdvak waarin hij of zij op grond van lid 4 een werkloosheidsuitkering ontvangt van het orgaan van de bevoegde lidstaat, aanspraak maken op een werkloosheidsuitkering uit hoofde van de wetgeving van de lidstaat van de woonplaats alsof hij of zij alle tijdvakken in die lidstaat had vervuld. Het bevoegde orgaan van de lidstaat van de woonplaats verstrekt een werkloosheidsuitkering overeenkomstig de wetgeving van die lidstaat. Het tijdvak waarin de werkloze uit hoofde van de wetgeving van de bevoegde lidstaat een uitkering heeft ontvangen, wordt in mindering gebracht op het overeenkomstige tijdvak waarin uit hoofde van de wetgeving van de lidstaat van de woonplaats recht op een uitkering bestaat.
6. Een in dit artikel bedoelde volledig werkloze die zich ter beschikking stelt van de diensten voor arbeidsvoorziening van de lidstaat die de uitkering uit hoofde van lid 1 of lid 2 verstrekt, kan zich aanvullend ter beschikking stellen van de diensten voor arbeidsvoorziening van de bevoegde lidstaat of de lidstaat van de woonplaats.”
;
29)
```

### regulation-2026-2359 p-a947aef1f48fd79d4c8d9e56 (context by lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2)

```text
artikel 65 bis wordt geschrapt;
30)
in artikel 68 wordt lid 2 vervangen door:
“2. Bij samenloop van rechten worden de gezinsbijslagen toegekend overeenkomstig de wetgeving die volgens lid 1 als prioritair is aangemerkt. De rechten op gezinsbijslagen die verschuldigd zijn krachtens andere betrokken wetgeving, worden geschorst tot aan het bedrag dat bij de wetgeving van de eerste lidstaat is vastgesteld voor soortgelijke uitkeringen, en zo nodig wordt het deel dat dat bedrag overschrijdt, uitbetaald in de vorm van een aanvullende toeslag. Die aanvullende toeslag hoeft echter niet te worden uitgekeerd voor kinderen die in een andere lidstaat wonen, indien het recht op de uitkering in kwestie alleen op woonplaats gebaseerd is.
2 bis. Voor de berekening van de aanvullende toeslag voor gezinsbijslagen uit hoofde van lid 2 zijn er twee categorieën van soortgelijke uitkeringen:
a)
gezinsuitkeringen die in de eerste plaats bedoeld zijn ter vervanging van gederfd inkomen, volledig of gedeeltelijk, of van inkomen dat de persoon niet kan verdienen wegens het opvoeden van kinderen; en
b)
andere gezinsbijslagen dan die bedoeld in punt a).”
;
31)
het volgende artikel wordt ingevoegd:
“Artikel 68 ter
Bijzondere bepaling voor gezinsuitkeringen die bedoeld zijn ter vervanging van inkomen gedurende het tijdvak waarin kinderen worden opgevoed
1. In deel I van bijlage XIII bij deze verordening vermelde gezinsbijslagen, zoals bedoeld in artikel 68, lid 2 bis, punt a) van deze verordening, worden uit hoofde van de wetgeving van de bevoegde lidstaat alleen aan de persoon op wie die wetgeving van toepassing is, toegekend. Er geldt geen afgeleid recht op dergelijke uitkeringen. Artikel 68 bis van deze verordening is niet van toepassing op dergelijke uitkeringen en het bevoegde orgaan is niet verplicht rekening te houden met een op grond van artikel 60, lid 1, van de toepassingsverordening ingediende aanvraag door de andere ouder, een voogd of een orgaan dat de voogdij over het kind of de kinderen uitoefent.
2. In afwijking van artikel 68, lid 2, kan een lidstaat bij samenloop van rechten uit hoofde van andere betrokken wetgeving een in lid 1 van dit artikel bedoelde gezinsbijslag volledig aan een begunstigde toekennen, ongeacht het bij de eerste wetgeving vastgestelde bedrag. Lidstaten die een dergelijke afwijking toepassen, worden in deel 2 van bijlage XIII vermeld met een verwijzing naar de gezinsbijslag waarop de afwijking van toepassing is.”
;
32)
in artikel 72 wordt het volgende punt ingevoegd:
“e bis)
```

### regulation-2026-2359 p-4c5c3c371febfc1f4adbe4da (cited by lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, lk-2646977a-1cdb-4e05-8db6-c77c208930b4)

```text
artikel 32, lid 3;
k)
de artikelen 33 bis, 34, 60 bis, 61, 62 en 63;
l)
```

### regulation-2026-2359 p-e46b3f486f30f6833307a1cf (cited by lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2, lk-2646977a-1cdb-4e05-8db6-c77c208930b4)

```text
artikel 64, lid 1, punt c), en artikel 64, lid 3;
m)
de artikelen 64 bis, 65 en 65 bis;
n)
```

### regulation-2026-2359 p-9b17d642f62be8ff389e3733 (context by lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2)

```text
artikel 68, leden 2 en 2 bis;
o)
```

### regulation-2026-2359 p-e23a302db7edf9755ea9d8bc (cited by lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2)

```text
artikel 68 ter;
p)
de bijlagen XII en XIII.
Niettegenstaande de derde alinea van dit artikel, met betrekking tot personen voor wie gedurende hun laatste werkzaamheden in loondienst of werkzaamheden anders dan in loondienst Luxemburg de bevoegde lidstaat was, zijn de artikelen 65, 65 bis en 86, in de versie die van kracht was vóór 1 november 2026 van toepassing tot en met 2 november 2031.
Luxemburg kan de Commissie ervan in kennis stellen dat het noodzakelijk is de in de vierde alinea bedoelde termijn te verlengen tot en met 2 november 2033. Een dergelijke kennisgeving van verlenging wordt binnen een redelijke termijn vóór het einde van de in de vierde alinea bedoelde termijn gedaan. Die kennisgeving wordt bekendgemaakt in het Publicatieblad van de Europese Unie.”
;
40)
de bijlagen bij Verordening (EG) nr. 883/2004 worden gewijzigd overeenkomstig bijlage I bij deze verordening.
```

### regulation-2026-2359 p-2b9459fa2b0852f20809d1a2 (context by lk-12dc6a1c-92fd-41cc-b34a-381b22dddaf6, lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2)

```text
Artikel 2
Verordening (EG) nr. 987/2009 wordt als volgt gewijzigd:
1)
de volgende overweging wordt ingevoegd:
“(12 bis)
Indien een persoon in twee of meer lidstaten werkzaamheden verricht, moet met het oog op de vaststelling van de zetel of het domicilie van een onderneming rekening worden gehouden met een reeks factoren om te bepalen waar de essentiële beslissingen van de onderneming worden genomen en waar de centrale bestuurstaken worden uitgeoefend. Voorbeelden van dergelijke factoren zijn de omzet, de plaatsen waar haar algemene vergaderingen worden gehouden en het gewoonlijke karakter van de verrichte werkzaamheden. De lijst van voorbeelden van dergelijke factoren is niet uitputtend en andere factoren kunnen relevant zijn voor het bepalen van de zetel of het domicilie van een onderneming, in het kader van een algemene beoordeling, waarbij naar behoren rekening wordt gehouden met elke relevante factor naargelang de omstandigheden van het geval.”
;
2)
de volgende overwegingen worden ingevoegd:
“(13 bis)
Indien een werknemer of een persoon die werkzaamheden anders dan in loondienst verricht, zijn of haar werkzaamheden verricht in een andere lidstaat dan de op grond van artikel 12 van de basisverordening bevoegde lidstaat, moet het bevoegde orgaan van de lidstaat waarvan de wetgeving van toepassing is, daarvan vooraf in kennis worden gesteld en moet een verklaring zoals bedoeld in artikel 19, lid 2, van deze verordening worden aangevraagd. Het verstrekken van informatie voorafgaand aan de uitoefening van de werkzaamheden stelt de bevoegde organen in staat de situatie van de betrokkenen vooraf te beoordelen en van meet af aan te zorgen voor de correcte vaststelling en toepassing van de socialezekerheidswetgeving die op grond van titel II van de basisverordening van toepassing is, waardoor de uitoefening van het vrije verkeer van werknemers en het vrij verrichten van diensten wordt vergemakkelijkt en de rechtszekerheid met betrekking tot de socialezekerheidsdekking van de betrokkene wordt vergroot. Het maakt ook een betere coördinatie tussen de nationale autoriteiten mogelijk, met inbegrip van de planning van controles. Indien dat gerechtvaardigd is op basis van de aard of de duur van de activiteit, is het passend te bepalen dat het verstrekken van dergelijke voorafgaande informatie, en met name de verplichting om een dergelijke verklaring aan te vragen, niet van toepassing mag zijn op zakenreizen of activiteiten met een totale duur van niet meer dan drie opeenvolgende dagen werk binnen een periode van dertig opeenvolgende dagen.
(13 ter)
Activiteiten in de bouwsector vertonen specifieke kenmerken die hen onderscheiden van activiteiten in andere economische sectoren. Het grote aantal gedetacheerde werknemers in de bouwsector vormt een groot deel van de PDA1’s die uit hoofde van artikel 12 van de basisverordening worden afgegeven, en uit de beschikbare analyses blijkt dat fraude, onregelmatigheden of misbruikpraktijken vaak met betrekking tot die activiteiten worden opgespoord. Uit de beschikbare gegevens blijkt ook dat zowel het aantal arbeidsongevallen, met inbegrip van dodelijke ongevallen, als de frequentie van arbeidsongevallen bijzonder hoog is in de bouwsector. De combinatie van die kenmerken betekent dat het vrijstellen van werkzaamheden in de bouwsector van de verplichting om het bevoegde orgaan vooraf in kennis te stellen en de verklaring betreffende de toepasselijke wetgeving aan te vragen in het geval van werkzaamheden die maximaal drie dagen duren, de verwezenlijking van de doelstellingen van de basisverordening en van deze verordening in gevaar kan brengen. Bovendien draagt het behouden van die verplichting voor activiteiten in de bouwsector bij tot de handhavingswerkzaamheden van de nationale arbeidsinspecties of andere bevoegde autoriteiten, die gebruik zullen maken van de gegevens die worden gegenereerd om risicobeoordelingen uit te voeren en frauduleuze of onrechtmatige praktijken doeltreffend op te sporen.
(13 quater)
Om de correcte toepassing van deze verordening te waarborgen, is het van het grootste belang ervoor te zorgen dat de verplichting om het bevoegde orgaan vooraf in kennis te stellen en de verklaring betreffende de toepasselijke wetgeving aan te vragen, wordt nageleefd. Daartoe kunnen de lidstaten overeenkomstig het nationale recht evenredige maatregelen nemen tegen de werkgever of, in het geval van een persoon die geen werkzaamheden in loondienst verricht, tegen de betrokkene die verzuimt te voldoen aan die verplichtingen.
(13 quinquies)
Om werkzoekenden te helpen bij het vinden van werk moeten de lidstaten, rekening houdend met de omstandigheden in de grensregio’s, leden en partners van het Europees netwerk van diensten voor arbeidsvoorziening (Eures) aanmoedigen om deel te nemen aan specifieke samenwerkings- en dienstenstructuren, en waarborgen dat werkzoekenden die in een andere lidstaat dan de bevoegde lidstaat wonen, toegang hebben tot de in grensoverschrijdende regio’s verleende ondersteunende diensten.
(13 sexies)
Wanneer een werkloze die een werkloosheidsuitkering ontvangt, besluit naar een andere lidstaat te gaan om daar werk te zoeken, moeten de lidstaat die de uitkering betaalt en de lidstaat waar de betrokkene werk gaat zoeken de betrokkene informeren over de ondersteunende diensten die door Eures worden verleend, onder meer via zijn portaal, en over de mogelijkheid om zich bij Eures in te schrijven om zijn of haar kansen op het vinden van werk in de andere lidstaat te vergroten. De lidstaat die de uitkering betaalt, kan overwegen de betrokkene richtsnoeren te verstrekken om zich bij Eures te registreren.”
;
```

### regulation-883-2004 p-03977fbbe2e325369a91e424 (context by lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2)

```text
Gerectificeerd bij:
►C1
Rectificatie, PB L 200, 7.6.2004, blz. 1 (nr. 883/2004)
▼B
▼C1
VERORDENING (EG) Nr. 883/2004 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 29 april 2004
betreffende de coördinatie van de socialezekerheidsstelsels
(Voor de EER en Zwitserland relevante tekst)
TITEL I
ALGEMENE BEPALINGEN
```

### regulation-883-2004 p-ac15830d76dc2fd49eb069c9 (cited by lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2)

```text
Artikel 1
Definities
Voor de toepassing van deze verordening:
a) worden onder „werkzaamheden in loondienst” verstaan werkzaamheden of daarmee gelijkgestelde situaties die als zodanig worden beschouwd voor de toepassing van de socialezekerheidswetgeving van de lidstaat waar die werkzaamheden worden verricht, of waar die gelijkgestelde situaties zich voordoen;
b) worden onder „werkzaamheden anders dan in loondienst” verstaan werkzaamheden of daarmee gelijkgestelde situaties die als zodanig worden beschouwd voor de toepassing van de socialezekerheidswetgeving van de lidstaat waar die werkzaamheden worden verricht, of waar die gelijkgestelde situaties zich voordoen;
c) wordt onder „verzekerde”, ten aanzien van de onder titel III, hoofdstukken 1 en 3, vallende takken van sociale zekerheid, verstaan iedere persoon die voldoet aan de voorwaarden die voor het recht op prestaties worden gesteld door de wetgeving van de uit hoofde van titel II bevoegde lidstaat, met inachtneming van de bepalingen van deze verordening;
d) wordt onder „ambtenaar” verstaan de persoon die door de lidstaat waaronder de dienst waarbij hij werkzaam is, ressorteert, wordt beschouwd als ambtenaar of daarmee gelijkgestelde persoon;
e) wordt onder „bijzonder stelsel voor ambtenaren” verstaan elk stelsel van sociale zekerheid dat verschilt van het algemeen stelsel van sociale zekerheid dat van toepassing is op werknemers in de betreffende lidstaat en waaraan alle, of bepaalde categorieën van, ambtenaren rechtstreeks onderworpen zijn;
f) wordt onder „grensarbeider” verstaan eenieder die werkzaamheden al dan niet in loondienst verricht in een lidstaat maar die woont in een andere lidstaat, waarnaar hij in beginsel dagelijks of ten minste eenmaal per week terugkeert;
g) heeft de term „vluchteling” de betekenis welke daaraan wordt toegekend in artikel 1 van het op 28 juli 1951 te Genève ondertekende Verdrag betreffende de status van vluchtelingen;
h) heeft de term „staatloze” de betekenis welke daaraan wordt toegekend in artikel 1 van het op 28 september 1954 te New York ondertekende Verdrag betreffende de status van staatlozen;
i) wordt onder „gezinslid” verstaan:
1.
i) eenieder die als gezinslid wordt aangemerkt of erkend of als huisgenoot wordt aangeduid door de wetgeving krachtens welke de prestaties worden verleend;
ii) wat betreft verstrekkingen overeenkomstig titel III, hoofdstuk 1 inzake prestaties bij ziekte, en moederschaps- en daarmee gelijkgestelde vaderschapsuitkeringen, eenieder die als gezinslid wordt aangemerkt of erkend dan wel als huisgenoot wordt aangemerkt krachtens de wetgeving van de lidstaat waar de betrokkene woont.
2. Indien in de krachtens onderdeel 1 toepasselijke wetgeving van een lidstaat geen onderscheid wordt gemaakt tussen gezinsleden en de overige personen op wie deze wetgeving van toepassing is, worden de echtgeno(o)t(e), de minderjarige kinderen en de meerderjarige kinderen die recht op onderhoud hebben, als gezinsleden beschouwd.
3. Indien een persoon volgens de onderdelen 1 en 2 toepasselijke wetgeving slechts als gezinslid of huisgenoot wordt beschouwd wanneer hij bij de verzekerde of de gepensioneerde inwoont, wordt aan deze voorwaarde geacht te zijn voldaan indien de betrokkene in hoofdzaak op kosten van de verzekerde of de gepensioneerde wordt onderhouden;
j) wordt onder „woonplaats” verstaan de plaats waar een persoon pleegt te wonen;
k) wordt onder „verblijfplaats” verstaan de tijdelijke verblijfplaats;
l) wordt ten aanzien van elke lidstaat onder „wetgeving” verstaan de wetten, regelingen, statutaire bepalingen en alle andere uitvoeringsmaatregelen die betrekking hebben op de in artikel 3, lid 1, bedoelde takken van sociale zekerheid.
```

### regulation-883-2004 p-798648cdda0877be132ed77a (context by lk-1de4a6f3-a099-4d0e-a02c-aace94e5bfe2)

```text
Contractuele bepalingen vallen niet onder deze term. Wel blijft de term gelden voor contractuele bepalingen die een verzekeringsplicht instellen die is afgeleid van de in de eerste zin bedoelde wetten of regelingen die bij een besluit van het bevoegde overheidsorgaan algemeen verbindend zijn verklaard, dan wel een ruimere werkingssfeer hebben gekregen, mits de betrokken lidstaat een verklaring in die zin opstelt waarvan hij de voorzitter van het Europees Parlement en de voorzitter van de Raad van de Europese Unie in kennis stelt. Deze verklaring wordt bekendgemaakt in het Publicatieblad van de Europese Unie;
m) wordt ten aanzien van elke lidstaat onder „bevoegde autoriteit” verstaan de minister of ministers, dan wel een andere, vergelijkbare autoriteit, onder wie in de gehele betrokken staat of in een deel daarvan de regelingen inzake sociale zekerheid ressorteren;
n) wordt onder „Administratieve Commissie” verstaan de commissie bedoeld in artikel 71;
▼M9
n bis) wordt onder „Europese Arbeidsautoriteit” het orgaan verstaan dat bij Verordening (EU) 2019/1149 van het Europees Parlement en de Raad ( 1 ) is opgericht en wordt bedoeld in artikel 74 bis;
▼C1
o) wordt onder „toepassingsverordening” verstaan de verordening bedoeld in artikel 89;
p) wordt ten aanzien van elke lidstaat onder „orgaan” verstaan het lichaam dat of de autoriteit die belast is met de uitvoering van de gehele wetgeving of een deel daarvan;
q) wordt onder „bevoegd orgaan” verstaan:
i) het orgaan waarbij de betrokkene is verzekerd op het tijdstip waarop hij om prestaties verzoekt,
of
ii) het orgaan ten opzichte waarvan de betrokkene aanspraak op prestaties heeft of zou hebben, indien hij of een of meer van zijn gezinsleden zouden wonen in de lidstaat waar dit orgaan zich bevindt,
of
iii) het door de bevoegde autoriteit van de betrokken lidstaat aangewezen orgaan,
of
iv) indien het een regeling betreft inzake de verplichtingen van de werkgever ten aanzien van de in artikel 3, lid 1, bedoelde prestaties, de werkgever of de betrokken verzekeraar, dan wel bij ontstentenis van dezen, het lichaam dat of de autoriteit die door de bevoegde autoriteit van de betrokken lidstaat is aangewezen;
r) worden onder „orgaan van de woonplaats” en „orgaan van de verblijfplaats” verstaan, het orgaan dat ter plaatse waar de betrokkene woont, bevoegd is de prestaties te verlenen, respectievelijk het orgaan dat ter plaatse waar de betrokkene verblijft, bevoegd is de prestaties te verlenen, volgens de wetgeving die door dit orgaan wordt toegepast, of, indien een zodanig orgaan niet bestaat, het door de bevoegde autoriteit van de betrokken lidstaat aangewezen orgaan;
s) wordt onder „bevoegde lidstaat” verstaan de lidstaat waar het bevoegde orgaan zich bevindt;
t) worden onder „tijdvakken van verzekering” verstaan de tijdvakken van premie- of bijdragebetaling, van werkzaamheden in loondienst of van anders dan in loondienst verrichte werkzaamheden, die als tijdvakken van verzekering worden omschreven of aangemerkt op grond van de wetgeving waaronder zij zijn vervuld, of geacht worden te zijn vervuld, alsmede alle met deze tijdvakken gelijkgestelde tijdvakken, voorzover zij door die wetgeving als gelijkgesteld met tijdvakken van verzekering zijn erkend;
u) worden onder „tijdvakken van werkzaamheden in loondienst” en „tijdvakken van anders dan in loondienst verrichte werkzaamheden” verstaan de tijdvakken die als zodanig worden omschreven of aangemerkt op grond van de wetgeving waaronder zij zijn vervuld, alsmede alle met deze tijdvakken gelijkgestelde tijdvakken, voorzover zij door die wetgeving als gelijkgesteld met tijdvakken van werkzaamheden in loondienst of met tijdvakken van anders dan in loondienst verrichte werkzaamheden zijn erkend;
```

### regulation-883-2004 p-cb0820a190bcc265e9200fe1 (context by lk-2646977a-1cdb-4e05-8db6-c77c208930b4)

```text
Artikel 61
Specifieke regels voor de samentelling van tijdvakken van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst
1. Het bevoegde orgaan van een lidstaat waarvan de wetgeving het verkrijgen, het behoud, het herstel of de duur van het recht op uitkeringafhankelijk stelt van de vervulling van tijdvakken van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst, houdt, voorzover nodig, rekening met de krachtens de wetgeving van elke andere lidstaat vervulde tijdvakken van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst, alsof deze tijdvakken overeenkomstig de door dat orgaan toegepaste wetgeving waren vervuld.
Wanneer echter de toepasselijke wetgeving het recht op uitkeringafhankelijk stelt van de vervulling van tijdvakken van verzekering, worden de krachtens de wetgeving van een andere lidstaat vervulde tijdvakken van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst slechts in aanmerking genomen op voorwaarde dat deze tijdvakken als tijdvakken van verzekering aangemerkt zouden zijn als zij overeenkomstig de toepasselijke wetgeving waren vervuld.
2. Behoudens in de in artikel 65, lid 5, onder a), bedoelde gevallen, wordt de toepassing van lid 1 afhankelijk gesteld van de voorwaarde dat de betrokkene laatstelijk, overeenkomstig de wetgeving op grond waarvan de uitkeringen worden aangevraagd, het volgende heeft vervuld:
— tijdvakken van verzekering, indien deze wetgeving tijdvakken van verzekering vereist;
— tijdvakken van werkzaamheden in loondienst, indien deze wetgeving tijdvakken van werkzaamheden in loondienst vereist;
— tijdvakken van werkzaamheden anders dan in loondienst, indien deze wetgeving tijdvakken van werkzaamheden anders dan in loondienst vereist.
```

### regulation-883-2004 p-fa26442a76c3dac2a4166ca1 (cited by lk-2646977a-1cdb-4e05-8db6-c77c208930b4)

```text
Artikel 62
Berekening van de uitkering
1. Het bevoegde orgaan van een lidstaat waarvan de wetgeving bepaalt dat voor de berekening van de uitkering wordt uitgegaan van het vroegere loon of beroepsinkomen, houdt uitsluitend rekening met het loon of het beroepsinkomen dat betrokkene heeft genoten voor de laatste werkzaamheden, al dan niet in loondienst, die hij onder die wetgeving heeft verricht.
2. Het in lid 1 bepaalde geldt ook indien de door het bevoegde orgaan toegepaste wetgeving voorziet in een specifieke referentieperiode voor de vaststelling van het loon dat als basis dient voor de berekening van de uitkeringen alsmede indien de betrokkene gedurende de gehele periode of een gedeelte ervan onder de wetgeving van een andere lidstaat viel.
3. In afwijking van de leden 1 en 2 houdt het orgaan van de woonplaats voor de in artikel 65, lid 5, onder a), bedoelde ►M1 werklozen ◄ rekening met het loon of het beroepsinkomen dat de betrokkene heeft genoten in de lidstaat aan de wetgeving waaraan hij tijdens het verrichten van zijn laatste werkzaamheden, al dan niet in loondienst, onderworpen was, overeenkomstig de toepassingsverordening.
▼M3
```

### regulation-883-2004 p-130ecd3909defe9223dbfb50 (context by lk-2646977a-1cdb-4e05-8db6-c77c208930b4)

```text
Artikel 63
Bijzondere bepalingen voor de opheffing van de bepalingen inzake de woonplaats
Voor de toepassing van dit hoofdstuk geldt artikel 7 slechts in de gevallen bedoeld in de artikelen 64, 65 en 65 bis, en binnen de daarin vermelde grenzen.
▼C1
```

### regulation-2026-2359 p-a0bf645590964f373032c640 (context by lk-2646977a-1cdb-4e05-8db6-c77c208930b4)

```text
Bijzondere regels voor de samentelling van tijdvakken van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst en de bevoegdheid voor het uitbetalen van werkloosheidsuitkeringen
1. Met uitzondering van de in artikel 65, leden 2, 3 en 5, bedoelde volledig werklozen, wordt de toepassing van de artikelen 6 en 60 bis door de lidstaat van het meest recente tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst, afhankelijk gesteld van de voorwaarde dat de betrokkene laatstelijk een ononderbroken tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst van ten minste één maand heeft vervuld overeenkomstig de wetgeving van de lidstaat uit hoofde waarvan de uitkeringen worden aangevraagd.
2. Als een werkloze geen ononderbroken tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst van ten minste één maand heeft vervuld, overeenkomstig de wetgeving van de in lid 1 bedoelde lidstaat, heeft die persoon recht op een werkloosheidsuitkering overeenkomstig de wetgeving van de vorige lidstaat waar hij of zij een tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst heeft vervuld, mits dat een ononderbroken tijdvak van ten minste één maand was. De lidstaat die op grond van dit lid bevoegd wordt, kent de werkloosheidsuitkeringen toe, na voor zover nodig de artikelen 6 en 60 bis te hebben toegepast, en overeenkomstig artikel 64 bis.
3. Indien een werkloze in één van de in lid 1 of 2 van dit artikel genoemde lidstaten geen ononderbroken tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst van ten minste één maand heeft vervuld, wordt de lidstaat van laatste verzekering, werkzaamheden in loondienst of werkzaamheden anders dan in loondienst, bevoegd en kent die de werkloosheidsuitkering toe overeenkomstig zijn wetgeving, na voor zover nodig de artikelen 6 en 60 bis te hebben toegepast.
```

### regulation-2026-2359 p-d0fbb15eae4c83b62c105642 (cited by lk-2646977a-1cdb-4e05-8db6-c77c208930b4)

```text
Artikel 62
Berekening van de uitkering
1. Het bevoegde orgaan van een lidstaat waarvan de wetgeving bepaalt dat voor de berekening van de uitkering wordt uitgegaan van het vroegere loon of beroepsinkomen, houdt uitsluitend rekening met het loon of het beroepsinkomen dat de betrokkene heeft genoten voor de laatste werkzaamheden, al dan niet in loondienst, die hij of zij uit hoofde van die wetgeving heeft verricht.
2. Lid 1 geldt ook indien de door het bevoegde orgaan toegepaste wetgeving voorziet in een specifieke referentieperiode voor de vaststelling van het loon of beroepsinkomen die als basis dient voor de berekening van de uitkering en waarbij de betrokkene gedurende de gehele periode of een gedeelte ervan onder de wetgeving van een andere lidstaat viel.
3. In afwijking van de leden 1 en 2 van dit artikel, houdt het orgaan van de lidstaat van de woonplaats voor de in artikel 65, lid 2, eerste en tweede alinea, bedoelde werklozen onder de voorwaarden en beperkingen van de door dat orgaan toegepaste wetgeving, rekening met het loon of het beroepsinkomen dat de betrokkene heeft genoten in de lidstaat aan de wetgeving waarvan hij of zij tijdens het verrichten van zijn laatste werkzaamheden, al dan niet in loondienst, onderworpen was, overeenkomstig de toepassingsverordening.
```

### regulation-2026-2359 p-e60cc07d8729281abbebd495 (context by lk-2646977a-1cdb-4e05-8db6-c77c208930b4)

```text
Artikel 63
Bijzondere bepalingen voor de opheffing van de bepalingen inzake de woonplaats
Voor de toepassing van dit hoofdstuk geldt artikel 7 slechts in de gevallen bedoeld in de artikelen 64, 64 bis en 65 en binnen de daarin beschreven grenzen.”
;
26)
```

### regulation-2026-2359 p-8db9202dd6678d2fdebfcb67 (context by lk-2646977a-1cdb-4e05-8db6-c77c208930b4)

```text
artikel 30;
j)
```

### regulation-883-2004 p-6ac6661fe02f41f701c7f4d5 (context by lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c)

```text
Artikel 13
Verrichten van werkzaamheden in twee of meer lidstaten
▼M3
1. Op degene die in twee of meer lidstaten werkzaamheden in loondienst pleegt te verrichten, is van toepassing:
a) de wetgeving van de lidstaat waar hij woont, indien hij aldaar een substantieel gedeelte van zijn werkzaamheden verricht, of
b) indien hij niet een substantieel gedeelte van zijn werkzaamheden verricht in de lidstaat waar hij woont:
i) de wetgeving van de lidstaat waar de zetel of het domicilie van de onderneming of de werkgever zich bevindt, indien hij in dienst is van één onderneming of werkgever, of
ii) de wetgeving van de lidstaat waar de zetel of het domicilie van de ondernemingen of de werkgevers zich bevindt, indien hij in dienst is van twee of meer ondernemingen of werkgevers die hun zetel of domicilie in slechts één lidstaat hebben, of
iii) de wetgeving van de lidstaat waar de zetel of het domicilie van de onderneming of de werkgever zich bevindt, niet zijnde de lidstaat waar hij woont, indien hij in dienst is van twee of meer ondernemingen of werkgevers die hun zetel of domicilie hebben in twee lidstaten, waarvan één de lidstaat is waar de betrokkene woont, of
iv) de wetgeving van de lidstaat waar hij woont, indien hij in dienst is van twee of meer ondernemingen of werkgevers, waarvan ten minste twee hun zetel of domicilie in verschillende lidstaten hebben, niet zijnde de lidstaat waar de betrokkene woont.
▼C1
2. Op degene die in twee of meer lidstaten werkzaamheden anders dan in loondienst pleegt te verrichten, is van toepassing:
a) de wetgeving van de lidstaat waar hij woont, indien hij aldaar een substantieel gedeelte van zijn werkzaamheden verricht,
of
b) de wetgeving van de lidstaat waar zich het centrum van belangen van zijn werkzaamheden bevindt, indien hij niet woont in een van de lidstaten waar hij een substantieel gedeelte van zijn werkzaamheden verricht.
3. Op degene die in verschillende lidstaten werkzaamheden in loondienst en werkzaamheden anders dan in loondienst pleegt te verrichten, is de wetgeving van toepassing van de lidstaat waar hij werkzaamheden in loondienst verricht of, indien hij dergelijke werkzaamheden verricht in twee of meer lidstaten, de overeenkomstig lid 1 vastgestelde wetgeving.
4. Op degene die werkzaam is als ambtenaar in een lidstaat en al dan niet in loondienst een werkzaamheid verricht in een of meer andere lidstaten is de wetgeving van toepassing van de lidstaat waaronder de dienst ressorteert waarbij hij werkzaam is.
5. De in de leden 1 tot en met 4 bedoelde personen worden voor de toepassing van de overeenkomstig deze bepalingen vastgestelde wetgeving beschouwd alsof zij de bedoelde werkzaamheden volledig verrichtten in de betrokken lidstaat en daar al hun inkomsten verkregen.
```

### regulation-987-2009 p-7e80022cbe5140351ed85eed (context by lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c)

```text
in het geval van tijdvakken die in gedeelten worden uitgedrukt, worden deze omgerekend naar de volgende kleinere gehele eenheid, door toepassing van de punten b) en c). Gedeelten van jaren worden omgerekend in maanden, tenzij de betrokken regeling is gebaseerd op kwartalen;
e)
indien de omrekening op grond van dit lid leidt tot een gedeelte van een eenheid, wordt het resultaat afgerond naar de volgende hogere gehele eenheid.
2. De toepassing van lid 1 mag er niet toe leiden dat de som van de tijdvakken die gedurende één kalenderjaar zijn vervuld, een totaal oplevert van meer dan de in de laatste kolom van de tabel in lid 1, onder b), vermelde dagen, dan tweeënvijftig weken, dan twaalf maanden of dan vier kwartalen.
Indien de om te rekenen tijdvakken overeenkomen met het maximale aantal tijdvakken per jaar op grond van de wetgeving van de lidstaat waar zij zijn vervuld, mag de toepassing van lid 1 in één kalenderjaar niet leiden tot tijdvakken die korter zijn dan het eventuele maximale aantal tijdvakken per jaar waarin de betrokken wetgeving voorziet.
3. De omrekening wordt uitgevoerd, hetzij in een enkele operatie die betrekking heeft op alle tijdvakken die als een geheel zijn meegedeeld, hetzij voor elk jaar indien de tijdvakken op jaarbasis zijn meegedeeld.
4. Wanneer een orgaan tijdvakken in dagen meedeelt, geeft het tegelijkertijd aan of de toegepaste regeling is gebaseerd op vijf, zes of zeven dagen.
TITEL II
VASTSTELLING VAN DE TOEPASSELIJKE WETGEVING
```

### regulation-987-2009 p-36d2b74a6f81793c8514ba77 (cited by lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c)

```text
Artikel 14
Verduidelijkingen bij de artikelen 12 en 13 van de basisverordening
1. Voor de toepassing van artikel 12, lid 1, van de basisverordening slaat degene „die werkzaamheden in loondienst verricht in een lidstaat voor rekening van een werkgever die daar zijn werkzaamheden normaliter verricht, en die door deze werkgever naar een andere lidstaat wordt gedetacheerd” ook op een persoon die is aangeworven met het oog op detachering naar een andere lidstaat, op voorwaarde dat de betrokkene, onmiddellijk voor het begin van zijn werkzaamheden in loondienst, reeds onderworpen is aan de wetgeving van de lidstaat waar zijn werkgever gevestigd is.
2. Voor de toepassing van artikel 12, lid 1, van de basisverordening hebben de woorden „die daar zijn werkzaamheden normaliter verricht” betrekking op een werkgever die normaliter op het grondgebied van de lidstaat waar hij is gevestigd substantiële werkzaamheden verricht die verder gaan dan louter intern beheer. Dit wordt vastgesteld aan de hand van alle criteria die de door de werkgever uitgevoerde werkzaamheden kenmerken. De ter zake dienende criteria moeten zijn toegesneden op de specifieke kenmerken van elke werkgever en de ware aard van de werkzaamheden.
3. Voor de toepassing van artikel 12, lid 2, van de basisverordening is degene „die werkzaamheden anders dan in loondienst pleegt te verrichten” iemand die normaliter substantiële werkzaamheden verricht op het grondgebied van de lidstaat waar hij is gevestigd. Met name moet hij zijn werkzaamheden reeds enige tijd hebben uitgeoefend voor de datum waarop hij een beroep wenst te doen op dat artikel en, gedurende iedere periode van tijdelijke werkzaamheden in een andere lidstaat, in de lidstaat waar hij is gevestigd de nodige voorwaarden blijven vervullen voor de uitoefening van zijn werkzaamheden zodat hij hiermee kan doorgaan na zijn terugkeer.
4. Voor de toepassing van artikel 12, lid 2, van de basisverordening is het criterium om te bepalen of de werkzaamheden anders dan in loondienst die een persoon in een andere lidstaat gaat uitoefenen, „van gelijke aard” zijn als de werkzaamheden die hij normaliter anders dan in loondienst verricht, de feitelijke aard van de werkzaamheid en niet het feit dat deze werkzaamheden eventueel door deze andere lidstaat als werkzaamheden in loondienst of anders dan in loondienst worden betiteld.
5. Voor de toepassing van artikel 13, lid 1, van de basisverordening wordt onder degene die „in twee of meer lidstaten werkzaamheden in loondienst pleegt te verrichten” met name verstaan, iemand die
a)
terwijl hij een werkzaamheid in een andere lidstaat voortzet, gelijktijdig een andere afzonderlijke werkzaamheid uitoefent op het grondgebied van één of meer andere lidstaten, ongeacht de duur en de aard van deze afzonderlijke werkzaamheid;
b)
permanent in twee of meer lidstaten elkaar afwisselende werkzaamheden uitoefent, met uitzondering van marginale werkzaamheden, ongeacht de frequentie of het al dan niet regelmatige karakter van de afwisseling.
6. Voor de toepassing van artikel 13, lid 2, van de basisverordening wordt onder degene die „in twee of meer lidstaten werkzaamheden anders dan in loondienst pleegt te verrichten” met name verstaan, iemand die gelijktijdig of afwisselend op het grondgebied van twee of meer lidstaten een of meer afzonderlijke werkzaamheden anders dan in loondienst uitoefent, ongeacht de aard van deze anders dan in loondienst verrichte werkzaamheden.
7. Ten behoeve van het onderscheid tussen de in de leden 5 en 6 bedoelde werkzaamheden en de in artikel 12, leden 1 en 2, van de basisverordening bedoelde gevallen, is de duur van de werkzaamheid in een of meer lidstaten (of zij permanent, dan wel ad hoc of tijdelijk van aard is) doorslaggevend. Daartoe wordt een algemene beoordeling verricht van alle relevante feiten, waaronder met name, met betrekking tot een persoon in loondienst, de in de arbeidsovereenkomst bepaalde arbeidsplaats.
8. Voor de toepassing van artikel 13, leden 1 en 2, van de basisverordening betekent een „substantieel gedeelte van de werkzaamheden die in loondienst of anders dan in loondienst” in een lidstaat worden verricht dat een kwantitatief substantieel deel van alle werkzaamheden in loondienst of anders dan in loondienst daar wordt verricht, zonder dat het hierbij noodzakelijkerwijs om het grootste deel van deze werkzaamheden hoeft te gaan.
De beoordeling of een substantieel gedeelte van de werkzaamheden in een lidstaat wordt verricht, gebeurt mede op grond van de volgende indicatieve criteria:
a)
in geval van een werkzaamheid in loondienst, de arbeidstijd en/of de bezoldiging, en
b)
in geval van een werkzaamheid anders dan in loondienst, de omzet, de arbeidstijd, het aantal verleende diensten en/of het inkomen.
In het kader van een algemene beoordeling geldt een aandeel van minder dan 25 % voor de bovengenoemde criteria als indicatie dat een substantieel gedeelte van de werkzaamheden niet in de betrokken lidstaat wordt verricht.
```

### regulation-987-2009 p-14da2dcabc8480d9c6486e45 (context by lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c)

```text
9. Voor de toepassing van artikel 13, lid 2, onder b), van de basisverordening wordt het „centrum van belangen” van anders dan in loondienst verrichte werkzaamheden van een persoon bepaald aan de hand van alle elementen waaruit zijn beroepswerkzaamheden bestaan, met name de vaste en blijvende plaats van waaruit hij zijn werkzaamheden verricht, de gebruikelijke aard of de duur van de uitgeoefende werkzaamheden, het aantal verleende diensten, alsmede de intentie van de betrokkene zoals die uit alle omstandigheden blijkt.
10. Voor de vaststelling van de toepasselijke wetgeving op grond van de leden 8 en 9, houden de betrokken organen rekening met de verwachte situatie in de volgende twaalf kalendermaanden.
11. Degene die zijn werkzaamheid in loondienst in twee of meer lidstaten voor rekening van een buiten het grondgebied van de Unie gevestigde werkgever verricht en in een lidstaat woont zonder daar een substantiële werkzaamheid te verrichten, valt onder de wetgeving van de lidstaat van de woonplaats.
```

### regulation-2026-2359 p-bf6124462938c9af618f3c2a (context by lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c)

```text
18)
in artikel 20 wordt lid 1 vervangen door:
“1. Tenzij in deze verordening anders is bepaald, moet een verzekerde die naar een andere lidstaat reist met het oogmerk gedurende het verblijf verstrekkingen zoals bedoeld in artikel 1, punt v bis), i), te ontvangen, daarvoor toestemming van het bevoegde orgaan vragen.”
;
19)
```

### regulation-2026-2359 p-e4003bfbf7dedbde7acb2087 (context by lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c)

```text
artikel 13, leden 4 bis en 5;
g)
```

### regulation-2026-2359 p-e6f321eac2307a5e851701cd (context by lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c)

```text
;
10)
```

### regulation-2026-2359 p-e858080c59d2258d79be2c2c (cited by lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c)

```text
artikel 14 wordt als volgt gewijzigd:
a)
lid 1 wordt vervangen door:
“1. Voor de toepassing van artikel 12, lid 1, van de basisverordening slaat degene “die werkzaamheden in loondienst verricht in een lidstaat voor rekening van een werkgever die daar zijn of haar werkzaamheden normaliter verricht, en die door die werkgever naar een andere lidstaat wordt uitgezonden” ook op een persoon die is aangenomen met het oog op uitzending naar een andere lidstaat, op voorwaarde dat de betrokkene, voor een periode van ten minste drie maanden onmiddellijk vóór het begin van zijn of haar werkzaamheden in loondienst, reeds onderworpen was aan de wetgeving van de lidstaat waar de werkgever gevestigd is.”
;
b)
het volgende lid wordt ingevoegd:
“1 bis. Nadat een persoon op grond van artikel 12, lid 1 of 2, van de basisverordening gedurende in totaal 24 maanden werkzaamheden, al dan niet in loondienst, in een andere lidstaat heeft verricht, met onderbrekingen van niet meer dan twee maanden, is artikel 12, lid 1 of 2, van de basisverordening niet van toepassing op die persoon met betrekking tot die lidstaat totdat ten minste twee maanden zijn verstreken na het einde van de vorige periode van werkzaamheden daar. In specifieke omstandigheden mag op grond van artikel 16, lid 1, van de basisverordening een afwijking worden verleend.”
;
c)
lid 3 wordt vervangen door:
“3. Voor de toepassing van artikel 12, lid 2, van de basisverordening verwijzen de woorden “die werkzaamheden anders dan in loondienst pleegt te verrichten” naar degene die gewoonlijk substantiële werkzaamheden verricht op het grondgebied van de lidstaat waar hij of zij gevestigd is. Met name moet die persoon zijn of haar werkzaamheden reeds voor een periode van ten minste drie maanden hebben uitgeoefend voor de datum waarop hij of zij een beroep wenst te doen op dat artikel en, gedurende iedere periode van tijdelijke werkzaamheden in een andere lidstaat, in de lidstaat waar hij of zij is gevestigd de voorwaarden blijven vervullen voor de uitoefening van zijn of haar werkzaamheden zodat hij of zij die na terugkeer kan voortzetten.”
;
d)
lid 5 bis wordt vervangen door:
“5 bis. Voor de toepassing van titel II van de basisverordening wordt onder “zetel of domicilie” verstaan de zetel of het domicilie waar de voornaamste beslissingen betreffende de onderneming worden genomen en waar de centrale bestuurstaken worden uitgeoefend.
De vaststelling van de zetel die of het domicilie dat relevant is voor het bepalen van de toepasselijke wetgeving vindt plaats in het kader van een algemene beoordeling op basis van factoren die relevant zijn voor de zaak, waarbij naar behoren rekening wordt gehouden met elke relevante factor, afhankelijk van de omstandigheden van de zaak. De Administratieve Commissie legt de gedetailleerde regelingen voor de vaststelling vast.”
;
e)
lid 10 wordt vervangen door:
```

### regulation-2026-2359 p-881451f6aa8810f620fa97f9 (context by lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c)

```text
“10. De bepaling van de toepasselijke wetgeving uit hoofde van artikel 13 van de basisverordening geldt voor ten hoogste 24 maanden, rekening houdend met de verwachte situatie in de volgende twaalf kalendermaanden.
Na die periode van 24 maanden wordt de toepasselijke wetgeving opnieuw beoordeeld in het licht van de situatie van de betrokkene.”
;
f)
het volgende lid wordt toegevoegd:
“12. Voor de toepassing van artikel 13 van de basisverordening in verband met een persoon die buiten het grondgebied van de Unie woont en zijn of haar werkzaamheden al dan niet in loondienst in twee of meer lidstaten verricht, zijn de bepalingen van de basisverordening en van de toepassingsverordening betreffende de vaststelling van de toepasselijke wetgeving van overeenkomstige toepassing, mits zijn of haar woonplaats wordt geacht zich in de lidstaat te bevinden waar hij of zij het grootste deel van zijn of haar werkzaamheden in de zin van arbeidstijd binnen het grondgebied van de Unie verricht.”
;
11)
```

### regulation-2026-2359 p-9f47d9262e892844887f5fe9 (context by lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c)

```text
artikel 5, leden 2 tot en met 5;
b)
```

### regulation-2026-2359 p-0058c39a454565d0ed93ac6c (cited by lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c)

```text
artikel 14, leden 1, 1 bis, 3, 5 bis, 10 en 12;
c)
```

### regulation-2026-2359 p-968fa0415d14dd04dbba8acd (context by lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c)

```text
artikel 15;
d)
```

### regulation-2026-2359 p-1c90f872fc4fbe130f1544c3 (context by lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c)

```text
artikel 89, lid 3;
o)
artikelen 92, 93 en 94 bis;
p)
```

### regulation-2026-2359 p-622834784ce283d907f058a7 (cited by lk-2964e1e8-a35f-450e-ae5a-4809805ffd6c)

```text
artikel 96, leden 1 en 1 bis;
q)
bijlage 1;
2)
de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf 2 november 2028:
a)
```

### regulation-883-2004 p-69966260bb26725fd303a380 (context by lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
Artikel 87
Overgangsbepalingen
1. Aan deze verordening kan geen enkel recht worden ontleend voor het tijdvak dat aan de datum van haar toepassing voorafgaat.
2. Voor de vaststelling van de aan deze verordening te ontlenen rechten wordt rekening gehouden met elk tijdvak van verzekering, alsmede eventueel met elk tijdvak van werkzaamheden in loondienst, van werkzaamheden anders dan in loondienst of van wonen, dat krachtens de wetgeving van de betrokken lidstaat de datum van haar toepassing in deze lidstaat is vervuld.
3. Onverminderd lid 1 ontstaat krachtens deze verordening ook dan een recht, indien dit recht in verband staat met een gebeurtenis die vóór de datum van haar toepassing in de betrokken lidstaat heeft plaatsgevonden.
4. Elke prestatie die in verband met de nationaliteit van de betrokkene dan wel met diens woonplaats niet is toegekend dan wel is geschorst, wordt op verzoek van de betrokkene toegekend of hervat met ingang van de datum van toepassing van deze verordening in de betrokken lidstaat, mits de vroeger toegekende rechten niet in de vorm van een afkoopsom zijn vereffend.
5. De rechten van de betrokkene wier pensioen vóór de datum van toepassing van deze verordening in een lidstaat werd toegekend, kunnen op verzoek van de betrokkene worden herzien met inachtneming van deze verordening.
6. Indien het in lid 4 of 5 bedoelde verzoek binnen twee jaar na de datum van toepassing van deze verordening in een lidstaat wordt ingediend, worden de aan deze verordening te ontlenen rechten met ingang van die datum verkregen, zonder dat de wetgeving van enige lidstaat met betrekking tot het verval of de verjaring van rechten op de betrokkenen kan worden toegepast.
7. Indien het in lid 4 of 5 bedoelde verzoek na afloop van de termijn van twee jaar na de datum van toepassing van deze verordening in de betrokken lidstaat wordt ingediend, worden de niet vervallen of verjaarde rechten met ingang van de datum waarop het verzoek is ingediend, verkregen, tenzij gunstiger bepalingen van de wetgeving van enig lidstaat van toepassing zijn.
▼M1
8. Indien een persoon op grond van deze verordening is onderworpen aan de wetgeving van een andere lidstaat dan die waaraan die persoon op grond van titel II van Verordening (EEG) nr. 1408/71 onderworpen is, blijft de betrokkene onderworpen aan deze wetgeving zolang de desbetreffende situatie voortduurt, maar in elk geval niet langer dan 10 jaar te rekenen vanaf de toepassingsdatum van deze verordening, tenzij hij een aanvraag indient om onderworpen te worden aan de wetgeving die op grond van deze verordening van toepassing is. Indien de aanvraag binnen een termijn van drie maanden vanaf de toepassingsdatum van deze verordening wordt ingediend bij het bevoegde orgaan van de lidstaat waarvan de wetgeving op grond van deze verordening van toepassing is, is deze wetgeving op betrokkene van toepassing vanaf de toepassingsdatum van deze verordening. Indien de aanvraag wordt ingediend nadat deze termijn verstreken is, is genoemde wetgeving op betrokkene van toepassing vanaf de eerste dag van de volgende maand.
▼C1
9. Artikel 55 van deze verordening is uitsluitend van toepassing op pensioenen waarop artikel 46 quater van Verordening (EEG) nr. 1408/71 op de toepassingsdatum van deze verordening niet van toepassing is.
10. Artikel 65, lid 2, tweede zin, en lid 3, tweede zin, is uiterlijk twee jaar na de toepassingsdatum van deze verordening in Luxemburg van toepassing.
▼M1
10 bis. De vermeldingen in bijlage III betreffende Estland, Spanje, Italië, Litouwen, Hongarije en Nederland verliezen hun werking 4 jaar na de datum van toepassing van deze verordening.
10 ter. De in bijlage III opgenomen lijst wordt uiterlijk op 31 oktober 2014 geëvalueerd aan de hand van een verslag van de Administratieve Commissie. Dit verslag omvat een effectbeoordeling van het belang, de frequentie, de omvang en de kosten, zowel absoluut als relatief, van de toepassing van de bepalingen in bijlage III. Het verslag bevat ook de mogelijke gevolgen van een intrekking van deze bepalingen voor de lidstaten die na de in lid 10 bis bedoelde datum nog in deze bijlage blijven opgenomen. In het licht van dat verslag besluit de Commissie over de indiening van een voorstel om de lijst te herzien en deze in beginsel in te trekken, tenzij uit het verslag van de Administratieve Commissie dringende redenen blijken om dat niet te doen.
▼C1
11. De lidstaten zien erop toe dat passende informatie wordt verstrekt met betrekking tot de wijzigingen in de rechten en plichten die worden ingevoerd bij deze verordening en de toepassingsverordening.
▼M3
```

### regulation-883-2004 p-ff869b55c86cbeb816e5eeac (cited by lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
Artikel 87 bis
Overgangsbepalingen voor de toepassing van Verordening (EU) nr. 465/2012
1. Indien een persoon als gevolg van de inwerkingtreding van Verordening (EU) nr. 465/2012, overeenkomstig titel II van deze verordening, onderworpen is aan de wetgeving van een andere lidstaat dan die waaraan hij onderworpen was voor die inwerkingtreding, blijft hij onderworpen aan de wetgeving van de lidstaat die toepasselijk was voor die datum gedurende een overgangsperiode die voortduurt zo lang als de desbetreffende situatie blijft bestaan, en in ieder geval niet langer dan tien jaar na de datum van inwerkingtreding van Verordening (EU) nr. 465/2012. Deze persoon kan een aanvraag indienen dat de overgangsperiode niet langer op hem van toepassing zou zijn. Deze aanvraag wordt ingediend bij het door de bevoegde autoriteit van de lidstaat van de woonplaats aangewezen orgaan. Aanvragen die zijn ingediend uiterlijk op 29 september 2012 worden geacht van kracht te zijn geworden op 28 juni 2012. Aanvragen die zijn ingediend na 29 september 2012 worden van kracht op de eerste dag van de maand die volgt op de indiening van die aanvragen.
2. Uiterlijk op 29 juni 2014 beoordeelt de Administratieve Commissie de uitvoering van de bepalingen in artikel 65 bis van deze verordening en dient zij een verslag in over de toepassing ervan. Op basis van dit verslag kan de Europese Commissie in voorkomend geval voorstellen indienen om deze bepalingen te wijzigen.
▼C1
```

### regulation-883-2004 p-a7284eb6b8ad446ec605fc53 (context by lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
Artikel 88
Bijwerking van de bijlagen
De bijlagen van deze verordening zullen regelmatig worden herzien.
```

### regulation-883-2004 p-0c90e60084faaaf1377796fc (context by lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
02004R0883 — NL — 31.07.2019 — 008.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
▼C1
VERORDENING (EG) Nr. 883/2004 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 29 april 2004
betreffende de coördinatie van de socialezekerheidsstelsels
(Voor de EER en Zwitserland relevante tekst)
▼B
(PB L 166 van 30.4.2004, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EG) Nr. 988/2009 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 september 2009
L 284
43
30.10.2009
```

### regulation-883-2004 p-a55b713b1e9a227bea60fd52 (cited by lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
►M2
VERORDENING (EU) Nr. 1244/2010 VAN DE COMMISSIE van 9 december 2010
L 338
35
22.12.2010
►M3
VERORDENING (EU) Nr. 465/2012 VAN HET EUROPEES PARLEMENT EN DE RAAD van 22 mei 2012
L 149
4
8.6.2012
►M4
VERORDENING (EU) Nr. 1224/2012 VAN DE COMMISSIE van 18 december 2012
L 349
45
19.12.2012
►M5
VERORDENING (EU) Nr. 517/2013 VAN DE RAAD van 13 mei 2013
L 158
1
10.6.2013
```

### regulation-883-2004 p-454e38ee3ea2bf246000d097 (context by lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d)

```text
►M6
VERORDENING (EU) Nr. 1372/2013 VAN DE COMMISSIE van 19 december 2013
L 346
27
20.12.2013
►M7
Gewijzigd bij: VERORDENING (EU) Nr. 1368/2014 VAN DE COMMISSIE van 17 december 2014
L 366
15
20.12.2014
►M8
VERORDENING (EU) 2017/492 VAN DE COMMISSIE van 21 maart 2017
L 76
13
22.3.2017
►M9
VERORDENING (EU) 2019/1149 VAN HET EUROPEES PARLEMENT EN DE RAAD van 20 juni 2019
L 186
21
11.7.2019
```

