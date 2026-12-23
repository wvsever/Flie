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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at ce29bdb9cd11a2a745613fac34d7a5d2a1d1378c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.7,
  "detail": "run by the remote factory executor at ce29bdb9cd11a2a745613fac34d7a5d2a1d1378c"
 }
]
```

## lk-4fbf01be-8364-4297-993d-3db84b8afbc5

- inputSha256: `3c07ca32695e1d27959e7ec04a71f1792704356bb6ce3efe0602273ccbcf0ddd`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-e4739f06d7c97adcce7f7b7f (context), flemish-heritage-government-decree-2014/p-719229bce3d96ed2b866c7e1 (cited), flemish-heritage-government-decree-2014/p-4206944b4c7fc9e5dfdcf3b6 (context), flemish-heritage-government-decree-2014/p-fdc6de8f31d40275c970a804 (context), flemish-heritage-government-decree-2014/p-36d769862251ffbb050f7b50 (cited), flemish-heritage-government-decree-2014/p-44b62fc537ca20622ba62e10 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-576f7b8ec00a882e8d499a04 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-7dd6385670316275e32659bc (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-c21912fa6039338795468ed4 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-d371d3dc3db90efbb37f2f9c (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-5227b720824589aaaee1f0bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4fbf01be-8364-4297-993d-3db84b8afbc5","kind":"financial","title":"Heritage call project subsidy (article 10.3.2): the call sets the rate, between 60% and 90% of the acceptable project costs","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-719229bce3d96ed2b866c7e1","versionId":"1542444","versionStart":"2026-04-15","quote":"§1. Alleen kosten die direct en uitsluitend verbonden zijn aan de projecten vermeld in artikel 10.3.2, komen in aanmerking voor subsidiëring. In de projectoproep, vermeld in artikel 10.3.2 wordt het subsidiepercentage bepaald en kunnen de nadere modaliteiten bepaald worden over de subsidiabele en niet-subsidiabele projectkosten."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-719229bce3d96ed2b866c7e1","versionId":"1542444","versionStart":"2026-04-15","quote":"De projectsubsidie bedraagt minimaal 60% en maximaal 90% van de totale aanvaardbare projectkosten."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-719229bce3d96ed2b866c7e1","versionId":"1542444","versionStart":"2026-04-15","quote":"De projectsubsidie kan alleen toegekend worden voor het deel van de projectkosten dat niet gefinancierd wordt of zal worden door een andere Vlaamse overheidsinstantie dan het agentschap of door een andere nationale of internationale publiekrechtelijke rechtspersoon. De projectsubsidie wordt in voorkomend geval verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde projectkosten."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"2° het subsidiepercentage;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"3° het maximumbedrag van de subsidie;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"4° de subsidiabele en niet-subsidiabele projectkosten;"},{"id":"e7","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-7dd6385670316275e32659bc","quote":"Op projectoproepen voor een projectsubsidie als vermeld in artikel 10.3.6 van het Onroerenderfgoedbesluit van 16 mei 2014, die gelanceerd zijn vóór de datum van inwerkingtreding van dit besluit, zijn de regels die golden voorafgaand aan die datum van toepassing."},{"id":"e8","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-d371d3dc3db90efbb37f2f9c","quote":"Dit besluit treedt in werking op 15 april 2026."}],"actor":{"text":"Applicant for a project subsidy under a project call (article 10.3.2)","evidenceIds":["e1","e2","e3"]},"action":{"text":"Can receive a project subsidy at the percentage that the project call fixes. The call must fix it at no less than 60% and no more than 90% of the total acceptable project costs. The call also fixes the maximum amount of the subsidy and which project costs are eligible and not eligible.","evidenceIds":["e1","e2","e4","e5","e6"]},"conditions":[{"text":"The project call was launched on or after 15 April 2026. A call launched before that date follows the rules that applied before it.","evidenceIds":["e7","e8"]},{"text":"Only costs directly and exclusively linked to the project are eligible.","evidenceIds":["e1"]},{"text":"The subsidy covers only the part of the project costs that is not and will not be financed by a Flemish public body other than the agency, or by another national or international legal person governed by public law.","evidenceIds":["e3"]}],"quantities":[{"text":"Percentage: fixed in the call, at least 60% and at most 90% of the total acceptable project costs.","evidenceIds":["e1","e2"]},{"text":"Cap on all public contributions together: 100% of the total and proven project costs. The subsidy is reduced to that level where necessary.","evidenceIds":["e3"]}],"limitations":["Draft reading of archived Article 10.3.4. (Codex version 1542444; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","60% and 90% are only the limits for the call. The rate and the maximum amount for a given project are UNKNOWN without the call itself; no call is archived. The text of article 10.3.4 in force before 15 April 2026 is not archived, so the rate for older calls is UNKNOWN. Negative scenario: a project outside a call falls under the separate scheme of article 10.3.19, with its own rate.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv2c, the rate is stated as a figure that the call fixes within the two limits (articles 10.3.4 and 10.3.6), and the transitional rule of articles 30 and 32 of the decree of 3 April 2026 was added as a condition. Not split: cost basis, rate and public-funding cap are steps of one calculation."]}
```

## lk-515b130a-31dc-4b15-9b4b-2e8b8eae56db

- inputSha256: `40540b94ebbf30a4e1ba80631e6d6280f685fd2a7641953890e585ce91dacb64`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-272760a4740992a96812d71a (context), flemish-heritage-government-decree-2014/p-c5e203b990d0e081a1464465 (cited), flemish-heritage-government-decree-2014/p-5cf0838dd232939e43c0bee6 (context), flemish-heritage-government-decree-2014/p-956344d087f210715b4766fa (context), flemish-heritage-government-decree-2014/p-620bb173aa058ff33de25015 (cited), flemish-heritage-government-decree-2014/p-1dab705f6f8be445ebc8d379 (context), flemish-heritage-government-decree-2014/p-f9373afb163cae12bef081ee (context), flemish-heritage-government-decree-2014/p-83536a21a12f422287032a9b (cited), flemish-heritage-government-decree-2014/p-59607df1caadce51ed8bcb0f (context), flemish-heritage-local-policy-amendment-2022-09-02/p-31655195145a0f4e0b2e61b2 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-3cf81165dfd58070517cc72a (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-ef22941f26e87e0ccd86ac9a (context), flemish-heritage-local-policy-amendment-2022-09-02/p-4307bba4e6b3180e441d2cee (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-d4e0a5aac38050c91ea89027 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-515b130a-31dc-4b15-9b4b-2e8b8eae56db","kind":"obligation","title":"Recognised intermunicipal heritage service: application to adjust the recognition after a change in composition, and effect on the recognition","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c5e203b990d0e081a1464465","versionId":"1455943","versionStart":"2026-01-01","quote":"Als de samenstelling van een erkende intergemeentelijke onroerenderfgoeddienst wijzigt, vraagt de erkende intergemeentelijke onroerenderfgoeddienst een aanpassing van de erkenning aan."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c5e203b990d0e081a1464465","versionId":"1455943","versionStart":"2026-01-01","quote":"De aanvraag beschrijft de wijziging en toont aan hoe de intergemeentelijke onroerenderfgoeddienst door de wijziging blijft voldoen aan de voorwaarden, vermeld in artikel 3.3.1. en 3.3.2 door middel van een aanvulling van de aanvraag op basis waarvan de intergemeentelijke onroerenderfgoeddienst erkend werd. De procedure verloopt overeenkomstig de erkenningsprocedure, vermeld in artikel 3.3.3 tot en met 3.3.7."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c5e203b990d0e081a1464465","versionId":"1455943","versionStart":"2026-01-01","quote":"Als de intergemeentelijke onroerenderfgoeddienst door de wijziging niet meer voldoet aan de voorwaarden vermeld in artikel 3.3.1 en 3.3.2, wordt de erkenning ingetrokken overeenkomstig artikel 3.3.14 en 3.3.15."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c5e203b990d0e081a1464465","versionId":"1455943","versionStart":"2026-01-01","quote":"Als door een wijziging van zijn samenstelling de erkende intergemeentelijke onroerenderfgoeddienst niet meer voldoet aan de voorwaarde vermeld in artikel 3.3.1, eerste lid, 3°, blijft de erkenning, in afwijking van het derde lid, nog gelden voor twee jaar vanaf de wijziging van de samenstelling, als al de volgende voorwaarden zijn vervuld:"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c5e203b990d0e081a1464465","versionId":"1455943","versionStart":"2026-01-01","quote":"1° met uitzondering van de voormelde voorwaarde, zijn alle andere voorwaarden vermeld in artikel 3.3.1 en 3.3.2 vervuld;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c5e203b990d0e081a1464465","versionId":"1455943","versionStart":"2026-01-01","quote":"2° de erkende intergemeentelijke onroerenderfgoeddienst kan aantonen dat hij binnen twee jaar opnieuw kan voldoen aan de voorwaarde vermeld in artikel 3.3.1, eerste lid, 3°."},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c5e203b990d0e081a1464465","versionId":"1455943","versionStart":"2026-01-01","quote":"Na afloop van de termijn van twee jaar vermeld in het vierde lid wordt de erkenning ingetrokken conform artikel 3.3.14 en 3.3.15 als de intergemeentelijke onroerenderfgoeddienst op dat moment nog altijd niet voldoet aan al de voorwaarden vermeld in artikel 3.3.1 en 3.3.2."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-620bb173aa058ff33de25015","versionId":"1455936","versionStart":"2026-01-01","quote":"a) minstens 100.000 inwoners tellen die ingeschreven zijn in het bevolkingsregister van de gemeenten die deel uitmaken van het werkingsgebied van de intergemeentelijke onroerenderfgoeddienst;"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-620bb173aa058ff33de25015","versionId":"1455936","versionStart":"2026-01-01","quote":"b) een werkingsgebied van minstens 250 km2 omvatten. Als de oppervlakte van de bijbehorende referentieregio minder dan 500 km2 bedraagt, volstaat het dat het werkingsgebied van de intergemeentelijke onroerenderfgoeddienst minstens 50% van de oppervlakte van de referentieregio omvat."},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-83536a21a12f422287032a9b","versionId":"1361039","versionStart":"2019-01-01","quote":"De aanvrager bezorgt het volledig ingevulde formulier samen met de gevraagde bijlagen uiterlijk op 15 januari aan het agentschap."},{"id":"e11","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-3cf81165dfd58070517cc72a","quote":"Tot 1 januari 2027 zijn op erkende intergemeentelijke onroerenderfgoeddiensten die zijn erkend vóór 1 januari 2026 of een lopende samenwerkingsovereenkomst hebben afgesloten vóór 1 januari 2026, de bepalingen met betrekking tot de erkenning en subsidiëring van intergemeentelijke onroerenderfgoeddiensten van toepassing zoals die golden op het moment van de erkenning of het afsluiten van de samenwerkingsovereenkomst."},{"id":"e12","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-4307bba4e6b3180e441d2cee","quote":"a) artikel 11 tot en met 18 en artikel 46 tot en met 54 die in werking treden op 1 januari 2026;"}],"actor":{"text":"Recognised intermunicipal heritage service whose composition changes","evidenceIds":["e1"]},"action":{"text":"Applies for an adjustment of its recognition. The application describes the change and shows, as a supplement to the original application, how the service still meets the conditions of articles 3.3.1 and 3.3.2. If the change means that it no longer meets those conditions, the recognition is withdrawn, subject to the two-year exception.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The composition of the recognised service changes.","evidenceIds":["e1"]}],"exceptions":[{"text":"If the change means that the service no longer meets the size condition of article 3.3.1, first paragraph, 3° (at least 100,000 inhabitants, or a working area of at least 250 km², or at least 50% of the reference region if that region is smaller than 500 km²), the recognition stays valid for two years from the change. Both of these must be met: all other conditions of articles 3.3.1 and 3.3.2 are fulfilled, and the service can show that it can meet the size condition again within two years. If it still does not meet all conditions when the two years end, the recognition is withdrawn.","evidenceIds":["e4","e5","e6","e7","e8","e9"]},{"text":"Until 1 January 2027, a service recognised before 1 January 2026, or with a running cooperation agreement concluded before that date, follows the recognition rules that applied when it was recognised or concluded the agreement, not this text.","evidenceIds":["e11"]}],"timing":[{"text":"The adjustment follows the recognition procedure of articles 3.3.3 to 3.3.7. The completed form and its annexes must reach the agency by 15 January.","evidenceIds":["e2","e10"]},{"text":"The two-year exception runs from the change in composition. It has been in the text since 1 January 2026.","evidenceIds":["e4","e12"]}],"limitations":["Draft reading of archived Article 3.3.17. (Codex version 1455943; publisher start 2026-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The text of articles 3.3.1, 3.3.2 and 3.3.17 in force before 1 January 2026 is not archived in full, so the exact conditions for services under the transitional rule are UNKNOWN here. Article 3.3.17 does not say within which period after the change the application must follow. The withdrawal procedure of articles 3.3.14 and 3.3.15 is separate. Negative scenario: a service whose composition does not change has no duty under this article.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv2c, the two-year exception and the withdrawal after its end (article 3.3.17, fourth and fifth paragraphs), the transitional rule of article 92 of the decree of 2 September 2022 and the filing date of article 3.3.3 were added. Not split: the effects on the recognition have the same trigger, the change in composition that the application reports."]}
```

## lk-57a67ef1-c183-4c55-89c1-585db4d61122

- inputSha256: `9ad634b90eb59db3f99133404a4b118c0cfc4eebf9b98f1a418eb8317e611362`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-09e529ee3ec0e2e28b53ae70 (context), flemish-heritage-government-decree-2014/p-efb5f03a4245bd41c8ed551e (cited), flemish-heritage-government-decree-2014/p-31175e6dd360ca70838c5888 (cited), flemish-heritage-government-decree-2014/p-c908f6d3e7f38c1ddeda3a96 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-57a67ef1-c183-4c55-89c1-585db4d61122","kind":"deadline","title":"Multi-year heritage premium agreement: request before 1 September for the advance for a phase","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-efb5f03a4245bd41c8ed551e","versionId":"1413768","versionStart":"2020-12-15","quote":"De bijdrage van het Vlaamse Gewest voor een bepaalde fase kan als voorschot aan de premienemer worden uitbetaald. De premienemer dient daarvoor voor 1 september van het desbetreffende jaar schriftelijk of via het daarvoor voorziene digitale platform een verzoek in tot uitbetaling van de middelen die voor dat jaar vastgelegd zijn bij het agentschap. Na de ontvangst van dat verzoek, en na het akkoord van het agentschap, zal de bijdrage van het Vlaamse Gewest die voor de desbetreffende fase is vastgelegd, integraal als voorschot uitbetaald worden."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-31175e6dd360ca70838c5888","versionId":"1413769","versionStart":"2020-12-15","quote":"Voor de laatste fase uit de meerjarenpremieovereenkomst kan alleen een voorschot van 50% gevraagd worden."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-31175e6dd360ca70838c5888","versionId":"1413769","versionStart":"2020-12-15","quote":"Het agentschap gaat pas over tot de uitbetaling van het resterende saldo na een volledige controle van het einddossier, dat ingediend moet worden door de premienemer na afloop van de werken of diensten en binnen de termijn die daarvoor vastgesteld is in de meerjarenpremieovereenkomst."}],"actor":{"text":"Beneficiary of a premium under a multi-year premium agreement","evidenceIds":["e1","e2"]},"action":{"text":"To receive the contribution of the Flemish Region for a phase as an advance, asks the agency, in writing or through the designated digital platform, to pay out the funds committed for the year concerned. After the agency agrees, the contribution committed for that phase is paid in full as an advance.","evidenceIds":["e1"]},"conditions":[{"text":"The advance concerns a given phase of a multi-year premium agreement.","evidenceIds":["e1","e2"]},{"text":"The agency has received the request and agrees.","evidenceIds":["e1"]}],"exceptions":[{"text":"For the last phase of the agreement, only a 50% advance can be requested. The agency pays the remaining balance only after a full check of the final file, which the beneficiary submits after the works or services end and within the period set in the agreement (lk-f8560214-6252-4b42-903e-00f6af2ff878).","evidenceIds":["e2","e3"]}],"timing":[{"text":"Before 1 September of the year concerned; 1 September itself is too late.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived Article 11.4.11. (Codex version 1413768; publisher start 2020-12-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The article does not say what follows if the request is filed on or after 1 September. The decree of 11 December 2020 that produced the archived version, with its transitional articles, is not archived. Whether applications filed before 15 December 2020 follow older rules is UNKNOWN. Negative scenario: for the last phase, a request for payment in full as an advance does not fit this rule.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv2c, the exception for the last phase (article 11.4.12, first paragraph) was added, and the scope (a phase of a multi-year premium agreement), the payment in full and the deadline were made explicit."]}
```

## lk-5ddae7ad-3264-4a42-b0c7-3ece756c6d24

- inputSha256: `c71288997a9cd04affd6e7f087f952994d39117a70bd44ea3ad6bd57a61aecfb`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-f111b6cde5f7ee1fe48ea4be (context), flemish-heritage-government-decree-2014/p-5a9477eef7b5422f448b026e (cited), flemish-heritage-government-decree-2014/p-0312a5e83c656965f9bcf6df (context), flemish-heritage-government-decree-2014/p-fc3ab7b818d2afec661cf9d9 (context), flemish-heritage-government-decree-2014/p-256275836e4157226e8ebedd (cited), flemish-heritage-government-decree-2014/p-46f7820c57c054bd45230458 (cited), flemish-heritage-government-decree-2014/p-92786868a0052424e84000c9 (context), flemish-heritage-government-decree-2014/p-6ead9b535dee7b476e253736 (context), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (cited), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-31655195145a0f4e0b2e61b2 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-3cf81165dfd58070517cc72a (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-ef22941f26e87e0ccd86ac9a (context), flemish-heritage-local-policy-amendment-2022-09-02/p-d616efd169e81240851940f5 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-c5b3be53b74f1a53eb1f6a6b (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-f14326da82529cf50d7d4685 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-4307bba4e6b3180e441d2cee (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-d4e0a5aac38050c91ea89027 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5ddae7ad-3264-4a42-b0c7-3ece756c6d24","kind":"deadline","title":"Intermunicipal heritage service: subsidy application for a cooperation agreement by 15 January of the first or fourth year of the local policy cycle","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-5a9477eef7b5422f448b026e","versionId":"1455980","versionStart":"2026-01-01","quote":"De samenwerkingsovereenkomst heeft een looptijd van drie jaar of zes jaar."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-5a9477eef7b5422f448b026e","versionId":"1455980","versionStart":"2026-01-01","quote":"De aanvrager dient de subsidieaanvraag schriftelijk in bij het agentschap uiterlijk op 15 januari van het eerste of het vierde jaar van de lokale beleidscyclus. In het eerste geval heeft de samenwerkingsovereenkomst een looptijd van zes jaar. In het tweede geval heeft de samenwerkingsovereenkomst een looptijd van drie jaar. De samenwerkingsovereenkomst vangt aan op 1 januari van het jaar dat volgt op het jaar waarin de subsidieaanvraag is goedgekeurd."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-256275836e4157226e8ebedd","versionId":"1255534","versionStart":"2015-01-01","quote":"een subsidie toekennen aan een erkende intergemeentelijke onroerenderfgoeddienst in het kader van een samenwerkingsovereenkomst."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-46f7820c57c054bd45230458","versionId":"1255537","versionStart":"2015-01-01","quote":"De aanvrager kan de subsidieaanvraag gelijktijdig indienen met de aanvraag tot erkenning als intergemeentelijke onroerenderfgoeddienst, vermeld in artikel 3.3.3."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e0e66d658ac1d467a329734f","versionId":"1497978","versionStart":"2025-01-01","quote":"13° lokale beleidscyclus: de beleidscyclus van zes jaar die gekoppeld is aan de lokale bestuursperiode en die begint in het tweede jaar dat volgt op de lokale verkiezingen en eindigt op het einde van het jaar na de daaropvolgende verkiezingen;"},{"id":"e6","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-3cf81165dfd58070517cc72a","quote":"Tot 1 januari 2027 zijn op erkende intergemeentelijke onroerenderfgoeddiensten die zijn erkend vóór 1 januari 2026 of een lopende samenwerkingsovereenkomst hebben afgesloten vóór 1 januari 2026, de bepalingen met betrekking tot de erkenning en subsidiëring van intergemeentelijke onroerenderfgoeddiensten van toepassing zoals die golden op het moment van de erkenning of het afsluiten van de samenwerkingsovereenkomst."},{"id":"e7","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-c5b3be53b74f1a53eb1f6a6b","quote":"wordt de zinsnede \"vanaf 1 januari tot uiterlijk 1 juli\" vervangen door de zinsnede \"uiterlijk op 15 januari\"."},{"id":"e8","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-4307bba4e6b3180e441d2cee","quote":"a) artikel 11 tot en met 18 en artikel 46 tot en met 54 die in werking treden op 1 januari 2026;"}],"actor":{"text":"Recognised intermunicipal heritage service, or an applicant that files for this recognition at the same time","evidenceIds":["e2","e3","e4"]},"action":{"text":"Files the subsidy application in writing with the agency by 15 January of the first or the fourth year of the local policy cycle. An application in the first year leads to a six-year cooperation agreement, one in the fourth year to a three-year agreement.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The subsidy is granted to a recognised intermunicipal heritage service under a cooperation agreement.","evidenceIds":["e3"]}],"exceptions":[{"text":"Until 1 January 2027, a service recognised before 1 January 2026, or with a running cooperation agreement concluded before that date, follows the subsidy rules that applied when it was recognised or concluded the agreement. The deadline of 15 January is not established for those services in that period.","evidenceIds":["e6"]}],"timing":[{"text":"Deadline: 15 January at the latest. This date has been in the text since 1 January 2026; it replaced the window \"from 1 January until 1 July at the latest\".","evidenceIds":["e2","e7","e8"]},{"text":"Local policy cycle: six years, linked to the term of the local councils. It begins in the second year after the local elections and ends at the end of the year after the next elections.","evidenceIds":["e5"]},{"text":"The agreement starts on 1 January of the year after the year in which the application is approved.","evidenceIds":["e2"]}],"limitations":["Draft reading of archived Article 10.1.2. (Codex version 1455980; publisher start 2026-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The older version of article 10.1.2 is not archived as full text; only the replaced words are quoted in article 46 of the decree of 2 September 2022. Whether the window until 1 July was the rule for a given service under the transitional rule depends on when it was recognised or concluded the agreement and is UNKNOWN here. Negative scenario: in the second, third, fifth and sixth years of the cycle this article provides no filing date.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv2c, the transitional rule of article 92 and the earlier window replaced by article 46 of the decree of 2 September 2022 were added, the actor was limited to recognised services and simultaneous applicants for recognition, and the definition of the local policy cycle was quoted."]}
```

## lk-68c2172c-d75c-45d2-8000-df758de35ff1

- inputSha256: `f8455a1690e4fe060be63810071c4fe75ceb91c6d4866a5c732937f433c1eb71`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-4bca3fa844743fcd2438773c (context), flemish-heritage-government-decree-2014/p-78bc76eedd9c834497c1448d (cited), flemish-heritage-government-decree-2014/p-3a22c9fe35168d6061fd595d (cited), flemish-heritage-government-decree-2014/p-96a7a86c085652d1ffc5e498 (context), flemish-heritage-government-decree-2014/p-8206755bd00c21209306e2af (context), flemish-heritage-government-decree-2014/p-1d4e1708303a07c48419d413 (cited), flemish-heritage-government-decree-2014/p-0fd1508f81da67b19dbf755f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-68c2172c-d75c-45d2-8000-df758de35ff1","kind":"financial","title":"Heritage municipality subsidised under a cooperation agreement: yearly 80% advance by 1 April and balance after supervision","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-78bc76eedd9c834497c1448d","versionId":"1456007","versionStart":"2023-01-01","quote":"De subsidie wordt gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks beschikbaar gesteld in de vorm van een voorschot en een saldo:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-78bc76eedd9c834497c1448d","versionId":"1456007","versionStart":"2023-01-01","quote":"1° een voorschot van 80 % van het jaarlijkse subsidiebedrag wordt uitbetaald uiterlijk op 1 april van het lopende werkingsjaar;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-78bc76eedd9c834497c1448d","versionId":"1456007","versionStart":"2023-01-01","quote":"2° een saldo van het jaarlijkse subsidiebedrag wordt uitbetaald na de uitvoering van het jaarlijkse toezicht op de aanwending van de subsidie, vermeld in artikel 10.1.40, op basis van verantwoorde kosten."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3a22c9fe35168d6061fd595d","versionId":"1456008","versionStart":"2023-01-01","quote":"Als er bij het jaarlijkse toezicht ernstige tekortkomingen worden vastgesteld, wordt het saldo niet of slechts gedeeltelijk uitbetaald."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1d4e1708303a07c48419d413","versionId":"1455999","versionStart":"2023-01-01","quote":"Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een gemeente erkend zijn overeenkomstig artikel 3.2.4."}],"actor":{"text":"Recognised heritage municipality subsidised under a cooperation agreement, as the recipient of the payments. The article names no paying authority.","evidenceIds":["e1","e2","e3","e5"]},"action":{"text":"Receives the subsidy each year of the cooperation agreement in two parts: an advance of 80% of the yearly subsidy amount, and a balance paid after the yearly supervision of the use of the subsidy, on the basis of justified costs.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The balance is paid only after the yearly supervision under article 10.1.40 and on the basis of justified costs.","evidenceIds":["e3"]}],"exceptions":[{"text":"If the yearly supervision finds serious shortcomings, the balance is not paid or is paid only in part.","evidenceIds":["e4"]}],"timing":[{"text":"Advance: no later than 1 April of the current operating year.","evidenceIds":["e2"]},{"text":"Balance: after the yearly supervision. The article gives no date.","evidenceIds":["e3"]}],"quantities":[{"text":"Advance: 80% of the yearly subsidy amount.","evidenceIds":["e2"]}],"limitations":["Draft reading of archived Article 10.1.39. (Codex version 1456007; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The decree does not define serious shortcomings, nor who decides how much of the balance is withheld. Negative scenario: a recognised municipality without a cooperation agreement subsidy receives neither payment.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv2c, the reduction or refusal of the balance for serious shortcomings (article 10.1.40, last paragraph) was added as an exception, and the municipality is now described as the recipient of the payments."]}
```

## lk-6993e460-eb30-48f8-a323-9f198666c7f4

- inputSha256: `fd8eab5d23ae099856d810e4b23efa3e32c17aaf4b58c70a63a1770826d6acb3`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-a1b1e86a90b94ed025eb06d0 (context), flemish-heritage-government-decree-2014/p-2177b6017a1ad215767bc56c (cited), flemish-heritage-government-decree-2014/p-32fd83054b57e561b74ae892 (context), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (context), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (cited), flemish-heritage-government-decree-2014/p-9eab03632a41c60c0d8d7f41 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6993e460-eb30-48f8-a323-9f198666c7f4","kind":"prohibition","title":"Heritage premium via call: no start before the official notification of the ministerial award decision","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-2177b6017a1ad215767bc56c","versionId":"1413732","versionStart":"2020-12-15","quote":"De werken en diensten waarvoor een erfgoedpremie via oproep wordt gevraagd, mogen pas worden gestart na de toekenning van de premie op straffe van verlies ervan."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"25° toekenning: de officiële kennisgeving aan de premienemer van het ministerieel besluit waarbij het bedrag van de erfgoedpremie via oproep wordt vastgesteld;"}],"actor":{"text":"Party for whose works or services a heritage premium via call is requested","evidenceIds":["e1"]},"action":{"text":"Must not start the works or services concerned before the award, on pain of losing the premium. \"Award\" means the official notification to the premium beneficiary of the ministerial decision that fixes the amount of the premium.","evidenceIds":["e1","e2"]},"conditions":[{"text":"A heritage premium via call is requested for the works or services.","evidenceIds":["e1"]}],"timing":[{"text":"The start is allowed only after that official notification. A start after the minister has decided but before the notification is too early.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 11.2.27/1; version 1413732 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","The decree of 2 July 2021 on the 2021 recovery calls, which derogates from parts of this decree, is not archived. Whether those calls allowed an earlier start is UNKNOWN. The decree of 11 December 2020 that produced the archived version, with its transitional articles, is not archived. Whether applications filed before 15 December 2020 follow older rules is UNKNOWN. Negative scenario: an application under the standard procedure has its own start rule (article 11.2.17) and is outside this record.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv2c, the statutory definition of award (article 2, 25°) was quoted and the earliest start was tied to the official notification."]}
```

## lk-72eadc8c-4ea3-422e-9e27-56a10b168c76

- inputSha256: `42ae5644d0b10b4d9cd92b91de95a137be61a7a48919a4d27767dbc54f3aec9f`
- dependencyDigests: `{"lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd": "bf5a312164985d152ced8f027efd6a7d6bb89cdde4f31c64627a16642e2f1d34"}`
- passages: flemish-heritage-government-decree-2014/p-77f01e3be6e73ec8d363d6ec (context), flemish-heritage-government-decree-2014/p-e4e7c7b945e986d367a33cf4 (cited), flemish-heritage-government-decree-2014/p-f111b6cde5f7ee1fe48ea4be (context), flemish-heritage-government-decree-2014/p-c287c84370d725990e92141d (context), flemish-heritage-government-decree-2014/p-b31cb4cab469d51deb5f5793 (cited), flemish-heritage-government-decree-2014/p-9c82bf749c3857115034677b (context), flemish-heritage-decree-2013/p-7e283504d6da9fccb48f70a7 (context), flemish-heritage-decree-2013/p-c8a4a3d264a87226098f1907 (cited), flemish-heritage-decree-2013/p-17d70a887ea9bba5ba202708 (context), flemish-heritage-decree-2013/p-42aa173faa968871440d7e45 (context), flemish-heritage-decree-2013/p-22bf7b174dcee510fb97a0a9 (cited), flemish-heritage-decree-2013/p-1b566d6c40db3b1ec5fca8f6 (context), flemish-heritage-government-decree-2014/p-5d959453f7cab7b537f9c2e0 (context), flemish-heritage-government-decree-2014/p-b0cdeb3df3fe6aa0e2e4f79a (cited), flemish-heritage-government-decree-2014/p-f3352869d63c2d2c14d08e2f (cited), flemish-heritage-government-decree-2014/p-0e5a990d3a474372ddb8b232 (context), flemish-heritage-government-decree-2014/p-366c27092409ec55fde17112 (cited), flemish-heritage-government-decree-2014/p-82868714a79eab6b3db037b4 (context), flemish-heritage-government-decree-2014/p-7a567f1665d31aca195f80cb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-72eadc8c-4ea3-422e-9e27-56a10b168c76","kind":"deadline","title":"Protected townscape notification and conditional waiting period","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e4e7c7b945e986d367a33cf4","versionId":"1455978","versionStart":"2023-01-01","quote":"Voor handelingen aan of in beschermde stads- of dorpsgezichten, als vermeld in artikel 6.2.5 of het beschermingsbesluit die zichtbaar zijn vanaf de openbare weg en niet zijn vrijgesteld van toelating of melding in een goedgekeurd beheersplan als vermeld in artikel 8.1.4, § 1, eerste lid, 9° wordt schriftelijk of via het daartoe voorziene digitale platform een melding ingediend bij het college van burgemeester en schepenen."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e4e7c7b945e986d367a33cf4","versionId":"1455978","versionStart":"2023-01-01","quote":"Die handelingen mogen worden aangevat vanaf de dertigste dag na de datum van de melding in het eerste lid, behalve als het college van burgemeester en schepenen de aanmelder voordien per beveiligde zending of via het daartoe voorziene digitale platform op de hoogte brengt dat de aangemelde handelingen van die aard zijn dat ze de wezenlijke eigenschappen van het beschermde stads- of dorpsgezicht verstoren."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e4e7c7b945e986d367a33cf4","versionId":"1455978","versionStart":"2023-01-01","quote":"Tenzij het gaat om een erkende onroerenderfgoedgemeente, bezorgt het college van burgemeester en schepenen onverwijld na de kennisgeving vermeld in het tweede lid de melding aan het agentschap. Het agentschap of de erkende onroerenderfgoedgemeente behandelt de melding als een toelating overeenkomstig artikel 6.3.2 tot en met 6.3.11. De termijn van behandeling vermeld in artikel 6.3.5, eerste lid gaat in op de dag waarop de melding, vermeld in het eerste lid, is doorgestuurd naar het agentschap, of in voorkomend geval, vanaf de dag waarop het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente de kennisgeving vermeld in het tweede lid heeft verstuurd aan de aanmelder. De handelingen kunnen slechts worden aangevat nadat het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente een toelating heeft verleend."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b31cb4cab469d51deb5f5793","versionId":"1455974","versionStart":"2023-01-01","quote":"Als voor de handelingen, vermeld in het eerste lid, ook een toelating vereist is omwille van een bescherming als monument, cultuurhistorisch landschap of archeologische site, geldt de meldingsprocedure, vermeld in artikel 6.3.12, niet."},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-c8a4a3d264a87226098f1907","versionId":"1546587","versionStart":"2026-07-23","quote":"Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e4e7c7b945e986d367a33cf4","versionId":"1455978","versionStart":"2023-01-01","quote":"Om een gebouw of een constructie in een beschermd stads- of dorpsgezicht volledig of gedeeltelijk te slopen, op te trekken, te plaatsen of te herbouwen wordt een toelating gevraagd conform artikel 6.3.2 tot en met 6.3.11."},{"id":"e7","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"De Vlaamse Regering kan een toelating verlenen voor de gedeeltelijke sloop van een beschermd monument en voor de gehele of gedeeltelijke sloop of voor het optrekken, plaatsen of herbouwen van een gebouw of constructie in een beschermd stads- en dorpsgezicht als dat de erfgoedwaarde ervan niet wezenlijk aantast."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b0cdeb3df3fe6aa0e2e4f79a","versionId":"1278832","versionStart":"2016-01-01","quote":"Als geen beslissing is genomen binnen de termijn, vermeld in het eerste lid, wordt de toelating geacht te zijn goedgekeurd."},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-366c27092409ec55fde17112","versionId":"1361346","versionStart":"2019-01-01","quote":"De aanvrager mag alleen gebruik maken van de toelating, als hij niet binnen een termijn van dertig dagen, die ingaat op de dag na de dag van aanplakking of op de dag na de dag waarop de laatste belanghebbende de mededeling, vermeld in artikel 6.3.7, 2°, heeft ontvangen, op de hoogte is gebracht van de instelling van een schorsend administratief beroep, als vermeld in artikel 6.3.14."},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3352869d63c2d2c14d08e2f","versionId":"1278834","versionStart":"2016-01-01","quote":"Als een uitdrukkelijke of stilzwijgende toelating wordt verleend, moet de aanvrager:"}],"actor":{"text":"Person planning listed publicly visible works in a protected townscape or village view","evidenceIds":["e1"]},"action":{"text":"Submit written or digital notification to the municipal executive. If the executive timely notifies the applicant of interference with essential properties, the notification becomes an authorization procedure and work requires authorization.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The works are listed in Article 6.2.5 or the protection decision and visible from the public road.","evidenceIds":["e1"]},{"text":"No other permit or authorization listed in Heritage Decree Article 6.4.4 paragraph 1 is required.","evidenceIds":["e5"]}],"exceptions":[{"text":"Approved management plan expressly exempts the intervention from authorization or notification.","evidenceIds":["e1"]},{"text":"Notification procedure does not apply if overlapping monument, cultural-historical landscape or archaeological-site protection also requires authorization.","evidenceIds":["e4"]},{"text":"Full or partial demolition, erection, placement or rebuilding of a building or construction in the protected townscape or village view is subject to the separate authorization procedure under Article 6.3.12, last paragraph, rather than notification alone; Article 6.4.7 additionally requires that heritage value not be substantially impaired.","evidenceIds":["e6","e7"]}],"timing":[{"text":"For works actually within the notification route, and absent earlier adverse notification, commencement is permitted from the thirtieth day after notification; this waiting period is not sufficient for the separately authorized acts.","evidenceIds":["e2","e6"]},{"text":"After timely adverse notification, commencement requires authorization under Articles 6.3.2–6.3.11, including the deemed approval rule in Article 6.3.5; the authorization decision period begins on referral to the agency or, in a recognized heritage municipality, dispatch of the adverse notification to the notifier. Expiry of the original notification period alone does not grant authorization.","evidenceIds":["e3","e8"]},{"text":"An express or deemed authorization may not be used at once. The applicant must first post the grant at the site or notify the interested parties (Article 6.3.7). Work may start only if the applicant was not informed of a suspensive administrative appeal within thirty days. That term starts on the day after posting, or on the day after the last interested party received the notice.","evidenceIds":["e3","e9","e10"]}],"limitations":["Draft reading of archived Article 6.3.12. (Codex version 1455978; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The notification file contents, referral procedure and separate authorization for demolition, erection, placement or rebuilding are separate requirements under Article 6.3.12; the waiting period is not a general permission to commence.","The thirty days after posting or notice (Article 6.3.8) are separate from the thirty days after the notification (Article 6.3.12). The effect of a suspensive appeal and its outcome (Article 6.3.14 and following) are not stated in this record.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv2c, the waiting term of Article 6.3.8 after an express or deemed authorization was added to the timing, with a link to the notice duty of Article 6.3.7."],"relationships":[{"type":"DEPENDS_ON","target":"lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd","evidenceIds":["e9","e10"],"note":"The thirty-day appeal term of Article 6.3.8 starts from the posting or notice of the grant that this target describes."}]}
```

## lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71

- inputSha256: `6558da3e93ec0b917241b8a17f997a019d5185eb3242e459a44e3d50edaf53e1`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-8a7a49bdc140e03c56767424 (context), flemish-heritage-government-decree-2014/p-d77919e2dd92b0c4e63bd22f (cited), flemish-heritage-government-decree-2014/p-e852d30840138a812c833e22 (context), flemish-heritage-government-decree-2014/p-b5c78c37a7f6e849c665a572 (context), flemish-heritage-government-decree-2014/p-1c8418d57d659b261990bdb2 (cited), flemish-heritage-government-decree-2014/p-6edf155aba8b5f496e6a820b (context), flemish-heritage-government-decree-2014/p-1b1d244964c072d9c121ce92 (context), flemish-heritage-government-decree-2014/p-f4a8fd9f820797d657e666aa (cited), flemish-heritage-government-decree-2014/p-1215e3a1308454601fa32964 (context), flemish-heritage-government-decree-2014/p-529aad8212086a9a778037f1 (context), flemish-heritage-government-decree-2014/p-80513826d57eb928397caffd (cited), flemish-heritage-government-decree-2014/p-ceb0692427a7f212f24e3c8b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71","kind":"financial","title":"Increased heritage premium of 60% for six categories of protected heritage","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"Een verhoogde erfgoedpremie van 60% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor het beheer van of voor werkzaamheden of diensten aan of in:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"1° beschermde monumenten die voor een erkende eredienst zijn bestemd. Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een verhoogde premie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van valorisatie, medegebruik, neven- of herbestemming;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"2° beschermde goederen die eigendom zijn van een gemeente, autonoom gemeentebedrijf, OCMW, welzijnsvereniging of een woonmaatschappij, die een publieksfunctie hebben, tenzij ze in hoofdzaak een commerciële of andere bestemming hebben die economische opbrengsten genereert. Als het gebouw bestemd is voor de eredienst, moet ook voldaan worden aan de voorwaarden, vermeld in punt 1° ;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"3° onderwijsgebouwen;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"4° als monument beschermde, maalvaardige en voor het publiek ontsloten molens;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"5° ZEN-erfgoed als vermeld in een goedgekeurd beheersplan;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"6° erkend open erfgoed of onroerend erfgoed dat ontwikkeld wordt tot open erfgoed volgens het ontwikkelingstraject in het beheersplan, vermeld in artikel 8.1.4."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"In het eerste lid, 2° wordt verstaan onder publieksfunctie: openstaan voor het publiek of bedoeld zijn voor gemeenschappelijk gebruik, ook al is de toegang beperkt tot een of meer welbepaalde categorieën van personen, met uitzondering van de zones die alleen toegankelijk zijn voor werknemers."},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c8418d57d659b261990bdb2","versionId":"1361427","versionStart":"2019-01-01","quote":"Voor de verhoogde erfgoedpremie voor erkend of te ontwikkelen open erfgoed, vermeld in artikel 11.2.10, eerste lid, 6°, gelden de volgende bijkomende voorwaarden:"},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f4a8fd9f820797d657e666aa","versionId":"1553531","versionStart":"2026-12-03","quote":"2° het totaalbudget en in voorkomend geval, afwijkende premiepercentages;"},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-80513826d57eb928397caffd","versionId":"1413719","versionStart":"2020-12-15","quote":"Bij de standaardprocedure, vermeld in onderafdeling 8 en 9, wordt maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking genomen."},{"id":"e12","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-80513826d57eb928397caffd","versionId":"1413719","versionStart":"2020-12-15","quote":"De minister kan na mededeling aan de Vlaamse Regering beslissen om het maximale bedrag van de aanvaarde kostenraming, vermeld in het eerste lid, te verlagen. Het bedrag van de aanvaarde kostenraming kan niet lager zijn dan 50.000 euro, exclusief btw."},{"id":"e13","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-80513826d57eb928397caffd","versionId":"1413719","versionStart":"2020-12-15","quote":"Voor ontvankelijke premieaanvragen die ingediend zijn vóór de beslissing tot verlaging of wijziging, wordt het bedrag van de maximale aanvaarde kostenraming toegepast dat gold voor de verlaging of wijziging."}],"actor":{"text":"Beneficiary of a heritage premium for property in one of the six listed categories","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Receives an increased heritage premium of 60% of the accepted cost estimate, excluding VAT, for the management of the property or for works or services to or in it.","evidenceIds":["e1"]},"conditions":[{"text":"The property falls in at least one of six alternative categories: (1) protected monuments intended for a recognised religion, but Roman Catholic buildings other than cathedrals only if a current church policy plan designates them for a use other than worship (valorisation, shared use, secondary use or a new use); (2) protected property owned by a municipality, autonomous municipal company, OCMW, welfare association or housing company that has a public function, unless its main use is commercial or another use that generates economic returns; a building intended for worship must also meet the conditions of category 1; (3) educational buildings; (4) mills protected as a monument that are able to grind and are open to the public; (5) ZEN heritage as stated in an approved management plan; (6) recognised open heritage, or heritage being developed into open heritage along the development path in the management plan.","evidenceIds":["e2","e3","e4","e5","e6","e7"]},{"text":"Public function in category 2 means open to the public or meant for common use, even if access is limited to one or more specific categories of persons. Zones accessible only to employees do not count.","evidenceIds":["e8"]},{"text":"For open heritage (category 6), the additional conditions of article 11.2.11 also apply.","evidenceIds":["e9"]}],"exceptions":[{"text":"For a heritage premium via call, the call may set different premium percentages.","evidenceIds":["e10"]}],"quantities":[{"text":"60% of the accepted cost estimate, excluding VAT.","evidenceIds":["e1"]},{"text":"Under the standard procedure, at most EUR 250,000, excluding VAT, of the accepted cost estimate counts. The minister may lower this maximum, but not below EUR 50,000, excluding VAT. Admissible applications filed before such a decision keep the earlier maximum.","evidenceIds":["e11","e12","e13"]}],"limitations":["Draft reading of archived Article 11.2.10. (Codex version 1497983; publisher start 2025-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","No ministerial decision that lowers the maximum cost estimate is archived, so the maximum now in use is UNKNOWN. The decree of 20 December 2024 behind the version of 1 January 2025, with its transitional articles, is not archived; the rule for applications filed before 2025 is UNKNOWN. The quoted article 11.2.27/2 is the version from 3 December 2026; whether earlier calls could also set different percentages was not checked.","Article 11.2.11 also provides for repayment if the open-heritage conditions are not met; that rule is not stated here. The difference in cost base between the two procedures is in lk-89c13456-a739-4959-83cc-033e6f04e107. Negative scenario: a protected town hall let mainly as a commercial venue is outside category 2.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv2c, the six categories with their restrictions, the definition of public function, the possible different percentages in a call and the maximum cost estimate under the standard procedure were added. Not split: one rate with alternative categories."]}
```

## lk-7ead6225-7e4d-4f14-8443-9165860f1e19

- inputSha256: `fbda6771622dcb827cf4f59a6661ede2c13ae42781d27de84da35b91fdc57da7`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-24edd3d08255af35aa6b27c8 (context), flemish-heritage-government-decree-2014/p-b798339e976fafd3154c55f9 (cited), flemish-heritage-government-decree-2014/p-cf34630773a7a366b970c3f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7ead6225-7e4d-4f14-8443-9165860f1e19","kind":"obligation","title":"Heritage operating subsidy (article 10.1.44): substantive and financial reports with the request for the balance","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b798339e976fafd3154c55f9","versionId":"1553527","versionStart":"2026-12-03","quote":"De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, dient bij het opvragen van het subsidiesaldo, vermeld in artikel 10.1.51, de volgende rapporten in bij het agentschap over het gebruik van de subsidie:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b798339e976fafd3154c55f9","versionId":"1553527","versionStart":"2026-12-03","quote":"1° een inhoudelijk rapport met daarin minstens de volgende elementen:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b798339e976fafd3154c55f9","versionId":"1553527","versionStart":"2026-12-03","quote":"a) een overzicht van de gesubsidieerde activiteiten;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b798339e976fafd3154c55f9","versionId":"1553527","versionStart":"2026-12-03","quote":"b) een verantwoording die aantoont dat de doelstellingen en de indicatoren die zijn opgenomen in het toekenningsbesluit, vermeld in 10.1.48, zijn behaald, met een duidelijke toelichting bij de doelstellingen en indicatoren die niet zijn behaald;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b798339e976fafd3154c55f9","versionId":"1553527","versionStart":"2026-12-03","quote":"2° een financieel rapport met daarin minstens de volgende elementen:"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b798339e976fafd3154c55f9","versionId":"1553527","versionStart":"2026-12-03","quote":"a) een gedetailleerde financiële afrekening;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b798339e976fafd3154c55f9","versionId":"1553527","versionStart":"2026-12-03","quote":"b) een staat van de werkelijke inkomsten die betrekking hebben op de gesubsidieerde activiteiten;"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b798339e976fafd3154c55f9","versionId":"1553527","versionStart":"2026-12-03","quote":"c) als de begunstigde voor dezelfde gesubsidieerde activiteiten ook subsidies van andere overheden ontvangt, worden die in dit rapport opgenomen;"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b798339e976fafd3154c55f9","versionId":"1553527","versionStart":"2026-12-03","quote":"d) bijkomende stavingstukkenstukken als het agentschap die opvraagt."},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b798339e976fafd3154c55f9","versionId":"1553527","versionStart":"2026-12-03","quote":"De minister kan in het toekenningsbesluit, vermeld in artikel 10.1.48, specifieke modaliteiten voor de rapportering, het toezicht en de evaluatie van de subsidie bepalen. De minister kan ook tussentijdse rapportering opvragen."}],"actor":{"text":"Beneficiary of an operating subsidy under article 10.1.44, first paragraph","evidenceIds":["e1"]},"action":{"text":"Submits two reports on the use of the subsidy to the agency. The substantive report contains at least an overview of the subsidised activities and a justification showing that the objectives and indicators of the award decision were met, with a clear explanation of those that were not met. The financial report contains at least a detailed financial account, a statement of the actual income relating to the subsidised activities, any subsidies received from other authorities for the same activities, and further supporting documents if the agency asks for them.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"The beneficiary requests the balance of the subsidy (article 10.1.51).","evidenceIds":["e1"]},{"text":"The award decision may set specific reporting rules, and the minister may also ask for interim reports.","evidenceIds":["e10"]}],"timing":[{"text":"With the request for the balance. The article gives no calendar date.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived Article 10.1.52. (Codex version 1553527; publisher start 2026-12-03T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The decree that inserted this version from 3 December 2026, with its transitional articles, is not archived. Whether an operating subsidy awarded before that date falls under this article is UNKNOWN. The specific reporting rules depend on the award decision. Negative scenario: a request for an advance does not trigger these two reports under this article.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv2c, the minimum content of the financial report (point 2°), the explanation of unmet objectives and indicators, and the possible further reporting rules and interim reports were added. Not split: two parts of one report duty with one actor and one trigger."]}
```

## lk-81c25356-4c21-4aab-9a77-9875111d1d4f

- inputSha256: `85613aad9c80750c81df6634b1c211f5930bafd812e8eca284da30010c125199`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-d9a2cba640566331b10c008a (cited), flemish-heritage-government-decree-2014/p-4cc720d16bdf288ec3e83d65 (cited), flemish-heritage-government-decree-2014/p-3af2591d9175b9e3374a1020 (context), flemish-heritage-government-decree-2014/p-7eceecaddcf1ae61c5292ef5 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ce46be4facd1c609f4b68412 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-60af0d4f696b2d05997e535a (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-8d3fc0bc3a7ad6aa5254d4c0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-81c25356-4c21-4aab-9a77-9875111d1d4f","kind":"financial","title":"Premium for archaeological investigation of human inhumation remains: 60% of the amount from the ministerial variables, only from EUR 25,000 and up to EUR 500,000","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4cc720d16bdf288ec3e83d65","versionId":"1456027","versionStart":"2023-01-01","quote":"De premie voor archeologisch onderzoek van menselijke inhumatieresten wordt berekend door de variabelen die overeenstemmen met het uitgevoerde onderzoek van menselijke inhumatieresten, toe te passen en dat bedrag te vermenigvuldigen met 60%."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4cc720d16bdf288ec3e83d65","versionId":"1456027","versionStart":"2023-01-01","quote":"De minister stelt de variabelen, vermeld in het eerste lid, vast. Om de premie voor archeologisch onderzoek van menselijke inhumatieresten te berekenen, zijn de variabelen van toepassing die gelden op het moment van de aanvang van de archeologische opgraving."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4cc720d16bdf288ec3e83d65","versionId":"1456027","versionStart":"2023-01-01","quote":"De premie voor archeologisch onderzoek van menselijke inhumatieresten bedraagt maximaal 500.000 euro."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d9a2cba640566331b10c008a","versionId":"1456026","versionStart":"2023-01-01","quote":"Voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet kan een premie voor archeologisch onderzoek van menselijke inhumatieresten worden toegekend als aan al de volgende voorwaarden is voldaan:"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d9a2cba640566331b10c008a","versionId":"1456026","versionStart":"2023-01-01","quote":"1° de archeologische opgraving moet uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit, de code van goede praktijk en de omschrijving in de archeologienota of nota waarvan akte genomen is;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d9a2cba640566331b10c008a","versionId":"1456026","versionStart":"2023-01-01","quote":"2° de premienemer mag de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d9a2cba640566331b10c008a","versionId":"1456026","versionStart":"2023-01-01","quote":"3° het bedrag van de premie dat is berekend conform artikel 11.11.4 van dit besluit, op basis van het uitgevoerde onderzoek van menselijke inhumatieresten, bedraagt minstens 25.000 euro."},{"id":"e8","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-60af0d4f696b2d05997e535a","quote":"Archeologisch onderzoek van menselijke inhumatieresten komt alleen in aanmerking voor de premie vermeld in artikel 11.11.1 van het Onroerenderfgoedbesluit van 16 mei 2014 als het veldwerk van dat onderzoek aanvangt na 1 januari 2023."}],"actor":{"text":"Authority calculating human inhumation remains research premium","evidenceIds":["e1","e2","e3"]},"action":{"text":"Applies the variables that match the investigation carried out, as fixed by the minister and in force when the archaeological excavation started, and multiplies the result by 60%. The premium is at most EUR 500,000. A calculated premium below EUR 25,000 gives no premium.","evidenceIds":["e1","e2","e3","e4","e7"]},"conditions":[{"text":"The excavation belongs to a project within the scope of Article 5.4.1 of the Heritage Decree.","evidenceIds":["e4"]},{"text":"The calculated amount of the premium is at least EUR 25,000.","evidenceIds":["e4","e7"]},{"text":"The excavation was carried out in accordance with the Heritage Decree of 12 July 2013, the government decree, the code of good practice and the description in the archaeology note or note of which formal notice was taken.","evidenceIds":["e4","e5"]},{"text":"In the last ten years the beneficiary was not found guilty, by a final judicial or administrative decision, of taking part in an infringement or offence under the heritage legislation listed in Article 11.11.2, 2°, or under the heritage legislation of a Member State of the European Union.","evidenceIds":["e4","e6"]},{"text":"The fieldwork of the investigation starts after 1 January 2023 (Article 88 of the Flemish Government decree of 2 September 2022).","evidenceIds":["e8"]}],"quantities":[{"text":"Rate: 60% of the amount that follows from the variables.","evidenceIds":["e1"]},{"text":"Minimum calculated premium: EUR 25,000 (inclusive).","evidenceIds":["e7"]},{"text":"Maximum premium: EUR 500,000.","evidenceIds":["e3"]}],"limitations":["Draft reading of archived Article 11.11.3. (Codex version 1456027; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","Article 11.11.2, 3°, refers for the calculation to Article 11.11.4, but the calculation is in Article 11.11.3; Article 11.11.4 is about other public contributions. The reference is read here as meaning Article 11.11.3. This is an interpretation.","The ministerial decision that fixes the variables is not archived, so the amounts behind the calculation are UNKNOWN. The premium also depends on the available budget (Article 11.11.1). The limit of one premium per compulsory investigation is in lk-21b7f3cc-fb84-4353-8755-f368fdf153d8.","Negative scenario: a calculated premium of EUR 24,000 gives no premium.","LR5 improvement 2026-12-23: the EUR 25,000 minimum, the other cumulative conditions of Article 11.11.2 and the start date of Article 88 added (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac)."]}
```

## lk-8a636701-8aee-4a95-962b-656af14e6cf8

- inputSha256: `88ce7f7215f5a0f833790e8248f6a5c6493aa96a5705933f14a6921764874b88`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-cb052cbe03d786e48850146d (context), flemish-heritage-government-decree-2014/p-50ec3d7bdd948fc56bdb34e4 (cited), flemish-heritage-government-decree-2014/p-021d499dd05e11edb897b204 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-3da58d345204887cdccd5510 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ce46be4facd1c609f4b68412 (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-60af0d4f696b2d05997e535a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8a636701-8aee-4a95-962b-656af14e6cf8","kind":"exception","title":"Premium for archaeological pre-investigation with ground disturbance (Government decree Article 11.10.1): no premium for projects of listed public clients, utility or network operators or the real estate sector, or for certain sales before completion","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-50ec3d7bdd948fc56bdb34e4","versionId":"1456023","versionStart":"2023-01-01","quote":"In de volgende gevallen wordt er geen premie voor archeologisch vooronderzoek met ingreep in de bodem toegekend bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-50ec3d7bdd948fc56bdb34e4","versionId":"1456023","versionStart":"2023-01-01","quote":"1° het is een project in opdracht van de Vlaamse overheid, de Belgische staat, een federale instelling, een andere deelstaat, een provincie, autonoom provinciebedrijf, een provinciaal extern verzelfstandigd agentschap, een gemeente, een autonoom gemeentebedrijf, een intergemeentelijk samenwerkingsverband, een OCMW, een welzijnsvereniging, een sociale huisvestingsmaatschappij;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-50ec3d7bdd948fc56bdb34e4","versionId":"1456023","versionStart":"2023-01-01","quote":"2° het is een project in opdracht van een nutsbedrijf of van een beheerder van distributienetten, -netwerken of infrastructuur voor openbare nutsvoorzieningen;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-50ec3d7bdd948fc56bdb34e4","versionId":"1456023","versionStart":"2023-01-01","quote":"3° de opdrachtgever van het project behoort tot de vastgoedsector;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-50ec3d7bdd948fc56bdb34e4","versionId":"1456023","versionStart":"2023-01-01","quote":"4° het is een project waarbij er een overeenkomst werd gesloten tot eigendomsovergang van een te bouwen, of in aanbouw zijnde huis of appartement, mits het huis of het appartement tot huisvesting of tot beroepsdoeleinden en huisvesting is bestemd en de koper of de opdrachtgever volgens de overeenkomst verplicht is vóór de voltooiing van het gebouw een of meer stortingen te doen."},{"id":"e6","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-ce46be4facd1c609f4b68412","quote":"Als de archeologienota of de nota vóór 1 januari 2023 werd gemeld voor aktename, wordt de aanvraag voor een premie voor archeologisch vooronderzoek met ingreep in de bodem vermeld in artikel 11.10.2 van het Onroerenderfgoedbesluit van 16 mei 2014 behandeld conform de regels die golden voorafgaand aan die datum."}],"actor":{"text":"Applicant for intrusive preliminary research premium","evidenceIds":["e1","e2","e3"]},"action":{"text":"Receives no premium if the project falls in one of the four excluded categories.","evidenceIds":["e1"]},"conditions":[{"text":"The project falls within the scope of Article 5.4.1 of the Heritage Decree of 12 July 2013.","evidenceIds":["e1"]},{"text":"Category 1: the project is commissioned by the Flemish government, the Belgian State, a federal institution, another federated entity, a province, an autonomous provincial company, a provincial externally autonomised agency, a municipality, an autonomous municipal company, an intermunicipal partnership, a public centre for social welfare (OCMW), a welfare association or a social housing company.","evidenceIds":["e1","e2"]},{"text":"Category 2: the project is commissioned by a utility company or by an operator of distribution grids, networks or infrastructure for public utilities.","evidenceIds":["e1","e3"]},{"text":"Category 3: the client of the project belongs to the real estate sector.","evidenceIds":["e1","e4"]},{"text":"Category 4: an agreement was concluded to transfer the ownership of a house or apartment to be built or under construction, the house or apartment is intended for housing or for professional purposes and housing, and the agreement obliges the buyer or client to make one or more payments before the building is completed.","evidenceIds":["e1","e5"]}],"exceptions":[{"text":"Transitional rule (Article 87 of the Flemish Government decree of 2 September 2022): if the archaeology note or the note was notified for formal notice before 1 January 2023, the premium application is handled under the rules that applied before that date.","evidenceIds":["e6"]}],"limitations":["Draft reading of archived Article 11.10.1. (Codex version 1456023; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The decree does not define the \"real estate sector\" (\"vastgoedsector\"); whether a given construction company or developer belongs to it is not settled by this text. The four categories are alternatives, and the article gives no other exclusion.","The text of Article 11.10.1 before 1 January 2023 is not archived here, so the exclusions for applications under the transitional rule are UNKNOWN. With deferred research an old archaeology note can still lead to an application now (Article 11.10.8, second paragraph, in lk-a2964e6e-d022-412f-928d-96ac4a6fbb2b).","Negative scenario: a project that a private owner commissions for the owner's own use, without such a sale, is not excluded by this article.","LR5 improvement 2026-12-23: exclusions 3 and 4 and the transitional rule of Article 87 added, and the public clients named in full (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac)."]}
```

## lk-997efe95-68dc-4667-8d2a-6208181c0ba1

- inputSha256: `87b88bbb5c8d31376bd885f40ceb42c8d18a6b3598cec0db1bd1ae8b3f302d79`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-1ed86bc489fcfbbe4bf57fa5 (cited), flemish-heritage-government-decree-2014/p-cb052cbe03d786e48850146d (cited), flemish-heritage-government-decree-2014/p-50ec3d7bdd948fc56bdb34e4 (context), flemish-heritage-government-decree-2014/p-1a8ad461cfc3f39bb19ef64e (context), flemish-heritage-local-policy-amendment-2022-09-02/p-be397d9a2c7b83a769289244 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-3da58d345204887cdccd5510 (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-ce46be4facd1c609f4b68412 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-997efe95-68dc-4667-8d2a-6208181c0ba1","kind":"financial","title":"Premium for excessive excavation costs (Government decree Article 11.7.3): conditions on the excavation and on the beneficiary","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-cb052cbe03d786e48850146d","versionId":"1456022","versionStart":"2023-01-01","quote":"Een premie voor buitensporige opgravingskosten kan worden toegekend voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-cb052cbe03d786e48850146d","versionId":"1456022","versionStart":"2023-01-01","quote":"Om in aanmerking te komen voor een premie voor buitensporige opgravingskosten:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-cb052cbe03d786e48850146d","versionId":"1456022","versionStart":"2023-01-01","quote":"1° moet de archeologische opgraving uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit en de omschrijving in de archeologienota of nota waarvan akte genomen is;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-cb052cbe03d786e48850146d","versionId":"1456022","versionStart":"2023-01-01","quote":"2° mag de premienemer de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1ed86bc489fcfbbe4bf57fa5","versionId":"1456021","versionStart":"2023-01-01","quote":"In de volgende gevallen wordt er geen premie voor buitensporige opgravingskosten toegekend voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013:"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1ed86bc489fcfbbe4bf57fa5","versionId":"1456021","versionStart":"2023-01-01","quote":"1° het is een project in opdracht van de Vlaamse overheid, de Belgische staat, een federale instelling, een andere deelstaat, een provincie, autonoom provinciebedrijf, een provinciaal extern verzelfstandigd agentschap, een gemeente, een autonoom gemeentebedrijf, een intergemeentelijk samenwerkingsverband, een OCMW, een welzijnsvereniging, een sociale huisvestingsmaatschappij;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1ed86bc489fcfbbe4bf57fa5","versionId":"1456021","versionStart":"2023-01-01","quote":"2° het is een project in opdracht van een nutsbedrijf of van een beheerder van distributienetten, -netwerken of infrastructuur voor openbare nutsvoorzieningen;"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1ed86bc489fcfbbe4bf57fa5","versionId":"1456021","versionStart":"2023-01-01","quote":"3° de opdrachtgever van het project behoort tot de vastgoedsector;"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1ed86bc489fcfbbe4bf57fa5","versionId":"1456021","versionStart":"2023-01-01","quote":"4° het is een project waarbij er een overeenkomst werd gesloten tot eigendomsovergang van een te bouwen, of in aanbouw zijnde huis of appartement, mits het huis of het appartement tot huisvesting of tot beroepsdoeleinden en huisvesting is bestemd en de koper of de opdrachtgever volgens de overeenkomst verplicht is vóór de voltooiing van het gebouw een of meer stortingen te doen."},{"id":"e10","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-3da58d345204887cdccd5510","quote":"Als het archeologierapport vóór 1 januari 2023 werd bezorgd, wordt de aanvraag voor een premie voor buitensporige opgravingskosten vermeld in artikel 11.7.2 behandeld conform de regels die golden voorafgaand aan die datum."}],"actor":{"text":"Premium applicant for archaeological excavations within article 5.4.1 projects","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Can receive the premium only if both conditions are met: a compliant excavation, and no final finding of guilt under heritage legislation in the last ten years.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The archaeological excavation belongs to a project within the scope of Article 5.4.1 of the Heritage Decree.","evidenceIds":["e1"]},{"text":"The excavation was carried out in accordance with the Heritage Decree of 12 July 2013, the government decree and the description in the archaeology note or note of which formal notice was taken.","evidenceIds":["e2","e3"]},{"text":"In the last ten years the beneficiary was not found guilty, by a final judicial or administrative decision, of taking part in an infringement or offence under the heritage legislation listed in Article 11.7.3, 2°, or under the heritage legislation of a Member State of the European Union.","evidenceIds":["e2","e4"]}],"exceptions":[{"text":"No premium is granted in the four cases of Article 11.7.1: projects commissioned by listed public clients; projects commissioned by a utility company or network operator; projects whose client belongs to the real estate sector; and projects with an agreement to transfer a house or apartment to be built or under construction under which payments are due before completion. The full text is in lk-a39c280a-9e1e-4a53-9004-990d59220bd7.","evidenceIds":["e5","e6","e7","e8","e9"]},{"text":"Transitional rule (Article 86 of the Flemish Government decree of 2 September 2022): if the archaeology report was delivered before 1 January 2023, the premium application is handled under the rules that applied before that date.","evidenceIds":["e10"]}],"limitations":["Draft reading of archived Article 11.7.3. (Codex version 1456022; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The earlier text is not archived here, so its content is UNKNOWN. Because the application term is 120 days from the filing of the archaeology report (Article 11.7.8, in lk-55a1460e-fd70-432a-a166-5d2dae8525c0), this transitional rule is now mainly historical.","The premium also depends on the available budget (Article 11.7.2). An accusation suspends commitment or payment, and a final finding of guilt ends the right to the premium (Article 11.7.10); this is not stated here as a rule.","Negative scenario: a developer in the real estate sector that meets both conditions of Article 11.7.3 still gets no premium.","LR5 improvement 2026-12-23: both conditions stated in full, and the exclusions of Article 11.7.1 and the transitional rule of Article 86 added (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac)."]}
```

## lk-a1b10115-2fae-4c13-9457-a6d185faefee

- inputSha256: `5e443a562776fa883080f71329dfc553f288cb7945d7db285c70c5aa109e0d5a`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-119ddcca6ba7ae1f2d2ebaf4 (context), flemish-heritage-government-decree-2014/p-4c3070287d6332dd4df57add (cited), flemish-heritage-government-decree-2014/p-49b4984aa0701d94703309c4 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-31655195145a0f4e0b2e61b2 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-3cf81165dfd58070517cc72a (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-ef22941f26e87e0ccd86ac9a (context), flemish-heritage-government-decree-2014/p-6ead9b535dee7b476e253736 (context), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (cited), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a1b10115-2fae-4c13-9457-a6d185faefee","kind":"deadline","title":"Recognised intermunicipal heritage service: report on the heritage policy plan by 30 April of the second and fifth year of the local policy cycle","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4c3070287d6332dd4df57add","versionId":"1455940","versionStart":"2026-01-01","quote":"De erkende intergemeentelijke onroerenderfgoeddienst rapporteert over de uitvoering van zijn onroerenderfgoedbeleidsplan uiterlijk op 30 april van het tweede en het vijfde jaar van de lokale beleidscyclus, behalve als de aanvraag tot erkenning het jaar voordien werd ingediend."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4c3070287d6332dd4df57add","versionId":"1455940","versionStart":"2026-01-01","quote":"Als de erkende intergemeentelijke onroerenderfgoeddienst een samenwerkingsovereenkomst als vermeld in artikel 10.1.1 heeft afgesloten, rapporteert de erkende intergemeentelijke onroerenderfgoeddienst, in afwijking van het eerste lid, conform de termijnen bepaald in die samenwerkingsovereenkomst."},{"id":"e3","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-3cf81165dfd58070517cc72a","quote":"Tot 1 januari 2027 zijn op erkende intergemeentelijke onroerenderfgoeddiensten die zijn erkend vóór 1 januari 2026 of een lopende samenwerkingsovereenkomst hebben afgesloten vóór 1 januari 2026, de bepalingen met betrekking tot de erkenning en subsidiëring van intergemeentelijke onroerenderfgoeddiensten van toepassing zoals die golden op het moment van de erkenning of het afsluiten van de samenwerkingsovereenkomst."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e0e66d658ac1d467a329734f","versionId":"1497978","versionStart":"2025-01-01","quote":"13° lokale beleidscyclus: de beleidscyclus van zes jaar die gekoppeld is aan de lokale bestuursperiode en die begint in het tweede jaar dat volgt op de lokale verkiezingen en eindigt op het einde van het jaar na de daaropvolgende verkiezingen;"}],"actor":{"text":"Recognized intermunicipal heritage service","evidenceIds":["e1","e2"]},"action":{"text":"Reports on the implementation of its heritage policy plan.","evidenceIds":["e1"]},"exceptions":[{"text":"No report is due under this rule if the application for recognition was filed in the previous year.","evidenceIds":["e1"]},{"text":"A service that concluded a cooperation agreement under Article 10.1.1 reports according to the terms in that agreement instead.","evidenceIds":["e2"]},{"text":"Transitional rule (Article 92 of the Flemish Government decree of 2 September 2022): until 1 January 2027, a recognised intermunicipal heritage service that was recognised before 1 January 2026, or that concluded a still running cooperation agreement before 1 January 2026, stays under the recognition and subsidy provisions that applied when it was recognised or when the agreement was concluded. This record does not state those earlier provisions.","evidenceIds":["e3"]}],"timing":[{"text":"By 30 April at the latest of the second and the fifth year of the local policy cycle.","evidenceIds":["e1"]},{"text":"The local policy cycle lasts six years. It is tied to the local term of office, starts in the second year after the local elections and ends at the end of the year after the next elections.","evidenceIds":["e4"]}],"limitations":["Draft reading of archived Article 3.3.9. (Codex version 1455940; publisher start 2026-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The earlier version of the recognition and subsidy provisions is not archived here, so its content is UNKNOWN. Article 92 does not say which moment counts for a service recognised before 2026 that concluded a new agreement in 2026; this is unresolved.","Article 3.3.9 stands in the section on the recognition of intermunicipal heritage services (Chapter 3, Section 3). It is therefore read as one of the recognition provisions that Article 92 keeps in their earlier version; Article 92 does not name it.","Negative scenario: if a service applied for recognition in 2026 and 2027 is the second year of the cycle, it has no report due under the first paragraph by 30 April 2027.","LR5 improvement 2026-12-23: transitional rule of Article 92 and the definition of the local policy cycle added, and the recognition exception reworded (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac)."]}
```

## lk-a2964e6e-d022-412f-928d-96ac4a6fbb2b

- inputSha256: `4debba26491bdf8515b448fb0568302ad4fbb5a1d478698b6350dddfc64d92f2`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-2c39ca5babedd770b0edf13f (context), flemish-heritage-government-decree-2014/p-297194025d36ab07855d1f0f (cited), flemish-heritage-government-decree-2014/p-02add0d9ea5c60ac718ae954 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a2964e6e-d022-412f-928d-96ac4a6fbb2b","kind":"deadline","title":"Premium for archaeological pre-investigation with ground disturbance: application within 120 days of the formal notice taken of the archaeology note, or of the later note after deferred research","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-297194025d36ab07855d1f0f","versionId":"1368528","versionStart":"2019-04-01","quote":"De premie voor archeologisch vooronderzoek met ingreep in de bodem kan aangevraagd worden vanaf de aktename van de archeologienota tot 120 dagen erna."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-297194025d36ab07855d1f0f","versionId":"1368528","versionStart":"2019-04-01","quote":"Als de archeologienota uitgesteld archeologisch vooronderzoek met ingreep in de bodem als maatregel bevat omdat toepassing is gemaakt van de procedure, vermeld in artikel 5.4.12 tot en met 5.4.19 van het Onroerenderfgoeddecreet van 12 juli 2013, kan de premie pas aangevraagd worden vanaf de aktename van de nota die volgt op de uitvoering van dat uitgestelde vooronderzoek met ingreep in de bodem, tot 120 dagen erna."}],"actor":{"text":"Applicant for archaeological preliminary investigation premium","evidenceIds":["e1","e2"]},"action":{"text":"Applies for the premium within the window that starts with the formal notice taken of the archaeology note.","evidenceIds":["e1"]},"exceptions":[{"text":"Deferred research: if the archaeology note contains deferred pre-investigation with ground disturbance as a measure, because the procedure of Articles 5.4.12 to 5.4.19 of the Heritage Decree of 12 July 2013 was used, the premium can be applied for only from the formal notice taken of the note that follows the completion of that deferred research, until 120 days after it.","evidenceIds":["e2"]}],"timing":[{"text":"Ordinary case: from the formal notice taken of the archaeology note until 120 days after it.","evidenceIds":["e1"]},{"text":"Deferred research: from the formal notice taken of the later note until 120 days after it.","evidenceIds":["e2"]}],"limitations":["Unreviewed research from archived Art. 11.10.8; version 1368528 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-dc985dbce79ae57f42da44e361a8c919. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","The projects that are excluded from this premium, and the transitional rule for notes notified before 1 January 2023, are in lk-8a636701-8aee-4a95-962b-656af14e6cf8.","Negative scenario: with deferred research, an application after the formal notice of the archaeology note but before that of the later note is too early.","LR5 improvement 2026-12-23: quotation e2 extended to the whole sentence and the condition for the later window stated (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac)."]}
```

## lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5

- inputSha256: `63ce7df3c995f6e3cb9e60df560872b4d34bd9514a0a74fa47f2fd38b00865b5`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-bd0d60ea34323f9a86625ceb (cited), flemish-heritage-government-decree-2014/p-4da9103c9bcc56953abc13c3 (cited), flemish-heritage-government-decree-2014/p-1680c77ef0978984a66b57a0 (context), flemish-heritage-decree-2013/p-7924f883295310a084c6e444 (context), flemish-heritage-decree-2013/p-a219c3b1945528a37c6dc6bf (cited), flemish-heritage-decree-2013/p-bb84cc4a554a6b08d51e4faa (context), flemish-heritage-government-decree-2014/p-318d73ecc59d95c4b2f64cc8 (context), flemish-heritage-decree-2013/p-ebd1e5d501dd0751c2a0bbf4 (context), flemish-heritage-decree-2013/p-594963e020bc05018a7b2659 (cited), flemish-heritage-decree-2013/p-475cb2fe3aac6d5b45b67b93 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5","kind":"deadline","title":"Inventoried heritage: request of the recognised heritage municipality for missing documents within twenty days, and deemed refusal of the authorisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4da9103c9bcc56953abc13c3","versionId":"1455963","versionStart":"2023-01-01","quote":"De erkende onroerenderfgoedgemeente gaat na of voldaan is aan alle voorwaarden, vermeld in artikel 4.2.6, en of de dossiergegevens een onderzoek ten gronde toelaten."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4da9103c9bcc56953abc13c3","versionId":"1455963","versionStart":"2023-01-01","quote":"Als de aanvraag onvolledig is of geen onderzoek ten gronde toelaat, kan de erkende onroerenderfgoedgemeente binnen een termijn van twintig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de toelating geacht te zijn geweigerd. De erkende onroerenderfgoedgemeente brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-a219c3b1945528a37c6dc6bf","versionId":"1455664","versionStart":"2023-01-01","quote":"Voor handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van dit decreet, is een voorafgaande toelating van de erkende onroerenderfgoedgemeente vereist als al de volgende voorwaarden zijn voldaan:"},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-a219c3b1945528a37c6dc6bf","versionId":"1455664","versionStart":"2023-01-01","quote":"1° de onroerenderfgoedgemeente heeft voor die handelingen een toelatingsplicht als vermeld in artikel 4.1.1, derde lid, opgelegd;"},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-a219c3b1945528a37c6dc6bf","versionId":"1455664","versionStart":"2023-01-01","quote":"2° voor die handelingen is geen omgevingsvergunning, geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu."},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-bd0d60ea34323f9a86625ceb","versionId":"1455962","versionStart":"2023-01-01","quote":"De aanvraag van een toelating als vermeld in artikel 4.1.10/1, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013, wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente waar het onroerend goed ligt."},{"id":"e7","sourceId":"flemish-heritage-decree-2013","passageId":"p-594963e020bc05018a7b2659","versionId":"1455621","versionStart":"2023-01-01","quote":"3° de inventaris van bouwkundig erfgoed;"},{"id":"e8","sourceId":"flemish-heritage-decree-2013","passageId":"p-594963e020bc05018a7b2659","versionId":"1455621","versionStart":"2023-01-01","quote":"4° de inventaris van landschappelijk erfgoed."}],"actor":{"text":"The recognised heritage municipality that handles an application for authorisation for acts on inventoried property.","evidenceIds":["e1","e2","e6"]},"action":{"text":"Can ask the applicant, in writing or through the designated digital platform, to add the missing data or documents, and sets the term for doing so. If the applicant does not add them in that term, the authorisation is deemed refused, and the municipality informs the applicant of this in writing or through the platform.","evidenceIds":["e2"]},"conditions":[{"text":"The authorisation is the one of Article 4.1.10/1, § 1, of the Heritage Decree: it concerns acts on immovable property in an established inventory of architectural heritage or landscape heritage.","evidenceIds":["e3","e6","e7","e8"]},{"text":"The recognised heritage municipality imposed an authorisation duty for those acts.","evidenceIds":["e3","e4"]},{"text":"The acts need no environmental permit, and no permit, authorisation, exemption or derogation under the Forest Decree of 13 June 1990 or the decree of 21 October 1997 on nature conservation.","evidenceIds":["e3","e5"]},{"text":"The application is incomplete, or the data in the file do not permit an assessment on the merits.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Request by the municipality: within twenty days, starting on the day after the application was filed.","evidenceIds":["e2"]},{"text":"Answer by the applicant: within the term that the municipality sets.","evidenceIds":["e2"]}],"limitations":["Draft reading of archived Article 4.2.7. (Codex version 1455963; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The article itself does not repeat this scope. It follows from its place in the subsection on the authorisation procedure for acts on inventoried property (Chapter 4, Section 2, Subsection 3) and from Article 4.2.6.","For protected property a separate article applies (Article 6.3.3), under which the heritage agency can also be the authority; see lk-608a44c2-22b8-46b3-bbb6-00ca56383ab9.","Negative scenario: this record does not govern an application for acts on a protected monument.","LR5 improvement 2026-12-23: scope limited to the authorisation for inventoried property, and the second trigger and the notice of the deemed refusal added (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac)."]}
```

## lk-a39c280a-9e1e-4a53-9004-990d59220bd7

- inputSha256: `4215016bf22710c3bb6e0ba9c6c7d8f860b1ac19893ec8202ef39c9cdc8af713`
- dependencyDigests: `{"lk-997efe95-68dc-4667-8d2a-6208181c0ba1": "87b88bbb5c8d31376bd885f40ceb42c8d18a6b3598cec0db1bd1ae8b3f302d79"}`
- passages: flemish-heritage-government-decree-2014/p-1a8ad461cfc3f39bb19ef64e (context), flemish-heritage-government-decree-2014/p-1ed86bc489fcfbbe4bf57fa5 (cited), flemish-heritage-government-decree-2014/p-cb052cbe03d786e48850146d (context), flemish-heritage-local-policy-amendment-2022-09-02/p-be397d9a2c7b83a769289244 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-3da58d345204887cdccd5510 (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-ce46be4facd1c609f4b68412 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a39c280a-9e1e-4a53-9004-990d59220bd7","kind":"exception","title":"Premium for excessive excavation costs (Government decree Article 11.7.1): no premium for projects of listed public clients, utility or network operators or the real estate sector, or for certain sales before completion","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1ed86bc489fcfbbe4bf57fa5","versionId":"1456021","versionStart":"2023-01-01","quote":"In de volgende gevallen wordt er geen premie voor buitensporige opgravingskosten toegekend voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1ed86bc489fcfbbe4bf57fa5","versionId":"1456021","versionStart":"2023-01-01","quote":"1° het is een project in opdracht van de Vlaamse overheid, de Belgische staat, een federale instelling, een andere deelstaat, een provincie, autonoom provinciebedrijf, een provinciaal extern verzelfstandigd agentschap, een gemeente, een autonoom gemeentebedrijf, een intergemeentelijk samenwerkingsverband, een OCMW, een welzijnsvereniging, een sociale huisvestingsmaatschappij;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1ed86bc489fcfbbe4bf57fa5","versionId":"1456021","versionStart":"2023-01-01","quote":"2° het is een project in opdracht van een nutsbedrijf of van een beheerder van distributienetten, -netwerken of infrastructuur voor openbare nutsvoorzieningen;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1ed86bc489fcfbbe4bf57fa5","versionId":"1456021","versionStart":"2023-01-01","quote":"3° de opdrachtgever van het project behoort tot de vastgoedsector;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1ed86bc489fcfbbe4bf57fa5","versionId":"1456021","versionStart":"2023-01-01","quote":"4° het is een project waarbij er een overeenkomst werd gesloten tot eigendomsovergang van een te bouwen, of in aanbouw zijnde huis of appartement, mits het huis of het appartement tot huisvesting of tot beroepsdoeleinden en huisvesting is bestemd en de koper of de opdrachtgever volgens de overeenkomst verplicht is vóór de voltooiing van het gebouw een of meer stortingen te doen."},{"id":"e6","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-3da58d345204887cdccd5510","quote":"Als het archeologierapport vóór 1 januari 2023 werd bezorgd, wordt de aanvraag voor een premie voor buitensporige opgravingskosten vermeld in artikel 11.7.2 behandeld conform de regels die golden voorafgaand aan die datum."}],"actor":{"text":"Applicant for excessive excavation cost premium","evidenceIds":["e1","e2","e3"]},"action":{"text":"Receives no premium if the project falls in one of the four excluded categories.","evidenceIds":["e1"]},"conditions":[{"text":"The archaeological excavation belongs to a project within the scope of Article 5.4.1 of the Heritage Decree of 12 July 2013.","evidenceIds":["e1"]},{"text":"Category 1: the project is commissioned by the Flemish government, the Belgian State, a federal institution, another federated entity, a province, an autonomous provincial company, a provincial externally autonomised agency, a municipality, an autonomous municipal company, an intermunicipal partnership, a public centre for social welfare (OCMW), a welfare association or a social housing company.","evidenceIds":["e1","e2"]},{"text":"Category 2: the project is commissioned by a utility company or by an operator of distribution grids, networks or infrastructure for public utilities.","evidenceIds":["e1","e3"]},{"text":"Category 3: the client of the project belongs to the real estate sector.","evidenceIds":["e1","e4"]},{"text":"Category 4: an agreement was concluded to transfer the ownership of a house or apartment to be built or under construction, the house or apartment is intended for housing or for professional purposes and housing, and the agreement obliges the buyer or client to make one or more payments before the building is completed.","evidenceIds":["e1","e5"]}],"exceptions":[{"text":"Transitional rule (Article 86 of the Flemish Government decree of 2 September 2022): if the archaeology report was delivered before 1 January 2023, the premium application is handled under the rules that applied before that date.","evidenceIds":["e6"]}],"limitations":["Draft reading of archived Article 11.7.1. (Codex version 1456021; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The decree does not define the \"real estate sector\" (\"vastgoedsector\"); whether a given construction company or developer belongs to it is not settled by this text. The four categories are alternatives, and the article gives no other exclusion.","The earlier text is not archived here, so its content is UNKNOWN. Because the application term is 120 days from the filing of the archaeology report (Article 11.7.8, in lk-55a1460e-fd70-432a-a166-5d2dae8525c0), this transitional rule is now mainly historical.","Negative scenario: a project that a private owner commissions for the owner's own use, without such a sale, is not excluded by this article.","LR5 improvement 2026-12-23: exclusions 3 and 4 and the transitional rule of Article 86 added, the public clients named in full, and the link to the conditions of Article 11.7.3 made (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac)."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-997efe95-68dc-4667-8d2a-6208181c0ba1","evidenceIds":["e1"],"note":"Refuses the premium in four cases, even if the conditions of Article 11.7.3 are met."}]}
```

## lk-a6010b72-2277-4e65-a5e6-b5186ace6219

- inputSha256: `48cbe2ea710aab3ef4e8c26955057f948a9500b1beab0054e62ebca2419be551`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-36d769862251ffbb050f7b50 (context), flemish-heritage-government-decree-2014/p-44b62fc537ca20622ba62e10 (cited), flemish-heritage-government-decree-2014/p-98c6f44056d44dea4cedb7bf (context), flemish-heritage-subsidy-amendment-2026-04-03/p-576f7b8ec00a882e8d499a04 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-7dd6385670316275e32659bc (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-c21912fa6039338795468ed4 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-d371d3dc3db90efbb37f2f9c (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-5227b720824589aaaee1f0bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a6010b72-2277-4e65-a5e6-b5186ace6219","kind":"deadline","title":"Heritage project subsidy after a call (article 10.3.7): the application dossier is filed before the filing term in the call has expired","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-44b62fc537ca20622ba62e10","versionId":"1542448","versionStart":"2026-04-15","quote":"Uiterlijk vóór de indieningstermijn in de projectoproep is verstreken, dient de aanvrager schriftelijk of via het daarvoor voorziene digitale platform een aanvraagdossier in bij het agentschap."},{"id":"e2","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-7dd6385670316275e32659bc","quote":"Op projectoproepen voor een projectsubsidie als vermeld in artikel 10.3.6 van het Onroerenderfgoedbesluit van 16 mei 2014, die gelanceerd zijn vóór de datum van inwerkingtreding van dit besluit, zijn de regels die golden voorafgaand aan die datum van toepassing."},{"id":"e3","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-d371d3dc3db90efbb37f2f9c","quote":"Dit besluit treedt in werking op 15 april 2026."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-44b62fc537ca20622ba62e10","versionId":"1542448","versionStart":"2026-04-15","quote":"Het aanvraagdossier bevat al de volgende elementen:"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-44b62fc537ca20622ba62e10","versionId":"1542448","versionStart":"2026-04-15","quote":"Als de aanvrager nalaat de ontbrekende gegevens of documenten in te dienen binnen de termijn vermeld in het verzoek tot aanvulling, vermeld in het derde lid of niet voldoet aan de deelnemingsvoorwaarden, wordt de aanvraag onontvankelijk verklaard"}],"actor":{"text":"Project subsidy applicant","evidenceIds":["e1"]},"action":{"text":"Files an application dossier with all the elements of Article 10.3.7, second paragraph, with the agency, in writing or through the designated digital platform.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The project call was launched on or after 15 April 2026.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Transitional rule (Article 30 of the Flemish Government decree of 3 April 2026): a call launched before 15 April 2026 follows the rules that applied before that date.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Before the filing term stated in the project call has expired.","evidenceIds":["e1"]},{"text":"If the applicant does not supply missing data or documents within the term in the request to complete the file, or does not meet the participation conditions, the application is declared inadmissible.","evidenceIds":["e5"]}],"limitations":["Draft reading of archived Article 10.3.7. (Codex version 1542448; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The text of Article 10.3.7 in force before 15 April 2026 is not archived, so the rule for calls launched before that date is UNKNOWN.","The required elements are a signed application form, a description of the project, a motivation, a plan of approach and a financial plan, each with the details listed in the second paragraph. The call sets the filing term; this article gives no fixed date.","Negative scenario: a special project subsidy on the initiative of the minister (Article 10.3.19) has no call and no filing term under this article.","LR5 improvement 2026-12-23: transitional rule of Article 30, the required content and the inadmissibility added (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac)."]}
```

## lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801

- inputSha256: `474a08c8b1688a919c8fa0741a9610f389e5a5fa41d7e77fc8aec8b249283e08`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-c917d24742eb9b9326f3d9ef (context), flemish-heritage-government-decree-2014/p-ca96182dff1cc7eb76ef971a (cited), flemish-heritage-government-decree-2014/p-bfd5b4c20648952c51a58139 (context), flemish-heritage-decree-2013/p-7924f883295310a084c6e444 (context), flemish-heritage-decree-2013/p-a219c3b1945528a37c6dc6bf (cited), flemish-heritage-decree-2013/p-bb84cc4a554a6b08d51e4faa (context), flemish-heritage-government-decree-2014/p-318d73ecc59d95c4b2f64cc8 (context), flemish-heritage-government-decree-2014/p-bd0d60ea34323f9a86625ceb (cited), flemish-heritage-government-decree-2014/p-4da9103c9bcc56953abc13c3 (context), flemish-heritage-decree-2013/p-ebd1e5d501dd0751c2a0bbf4 (context), flemish-heritage-decree-2013/p-594963e020bc05018a7b2659 (cited), flemish-heritage-decree-2013/p-475cb2fe3aac6d5b45b67b93 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801","kind":"obligation","title":"Inventoried heritage: the applicant notifies the holder of the right in rem or the user that the municipal authorisation is granted","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-ca96182dff1cc7eb76ef971a","versionId":"1455966","versionStart":"2023-01-01","quote":"Als een uitdrukkelijke of stilzwijgende toelating wordt verleend, moet de aanvrager in voorkomend geval de zakelijkrechthouder of de gebruiker per beveiligde zending de mededeling bezorgen die te kennen geeft dat de toelating is verleend."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-a219c3b1945528a37c6dc6bf","versionId":"1455664","versionStart":"2023-01-01","quote":"Voor handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van dit decreet, is een voorafgaande toelating van de erkende onroerenderfgoedgemeente vereist als al de volgende voorwaarden zijn voldaan:"},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-a219c3b1945528a37c6dc6bf","versionId":"1455664","versionStart":"2023-01-01","quote":"1° de onroerenderfgoedgemeente heeft voor die handelingen een toelatingsplicht als vermeld in artikel 4.1.1, derde lid, opgelegd;"},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-a219c3b1945528a37c6dc6bf","versionId":"1455664","versionStart":"2023-01-01","quote":"2° voor die handelingen is geen omgevingsvergunning, geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-bd0d60ea34323f9a86625ceb","versionId":"1455962","versionStart":"2023-01-01","quote":"De aanvraag van een toelating als vermeld in artikel 4.1.10/1, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013, wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente waar het onroerend goed ligt."},{"id":"e6","sourceId":"flemish-heritage-decree-2013","passageId":"p-594963e020bc05018a7b2659","versionId":"1455621","versionStart":"2023-01-01","quote":"3° de inventaris van bouwkundig erfgoed;"},{"id":"e7","sourceId":"flemish-heritage-decree-2013","passageId":"p-594963e020bc05018a7b2659","versionId":"1455621","versionStart":"2023-01-01","quote":"4° de inventaris van landschappelijk erfgoed."}],"actor":{"text":"The applicant for a municipal authorisation for acts on inventoried property.","evidenceIds":["e1","e5"]},"action":{"text":"Where applicable, sends the holder of the right in rem or the user, by secured delivery, the notice that the authorisation has been granted.","evidenceIds":["e1"]},"conditions":[{"text":"The authorisation is the one of Article 4.1.10/1, § 1, of the Heritage Decree: it concerns acts on immovable property in an established inventory of architectural heritage or landscape heritage.","evidenceIds":["e2","e5","e6","e7"]},{"text":"The recognised heritage municipality imposed an authorisation duty for those acts.","evidenceIds":["e2","e3"]},{"text":"The acts need no environmental permit, and no permit, authorisation, exemption or derogation under the Forest Decree of 13 June 1990 or the decree of 21 October 1997 on nature conservation.","evidenceIds":["e2","e4"]},{"text":"The authorisation has been granted, explicitly or tacitly.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived Article 4.2.10. (Codex version 1455966; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The article itself does not repeat this scope. It follows from its place in the subsection on the authorisation procedure for acts on inventoried property (Chapter 4, Section 2, Subsection 3) and from Article 4.2.6.","For protected property a different rule applies (Article 6.3.7: a ten-day notice at the site, or secured delivery to a wider group); see lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd.","The article sets no term for the notice and does not explain \"where applicable\" (\"in voorkomend geval\"). A natural reading is that the applicant is not the holder of the right or the user, but the text does not say so.","Negative scenario: this record does not require a ten-day notice at the site.","LR5 improvement 2026-12-23: scope limited to the authorisation for inventoried property (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac)."]}
```

## lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710

- inputSha256: `7ac38c7ab59f749358f7a6a82aed5f2a9ab1b6ba3d0443651f40525963426a34`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-dfd527d85eb22ef07f06cfcd (cited), flemish-heritage-government-decree-2014/p-fcd64420a76bc80ae93d2bda (cited), flemish-heritage-government-decree-2014/p-605529a659812006b0cb54e0 (context), flemish-heritage-government-decree-2014/p-dc6ebc0dd3e5545dd9f1eda1 (context), flemish-heritage-government-decree-2014/p-fd556e00dc9b31e175109d85 (context), flemish-heritage-government-decree-2014/p-f6e80181ad0c2f1d712c3fef (cited), flemish-heritage-government-decree-2014/p-e1b1e708a57b1e7d67d86582 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710","kind":"deadline","title":"Heritage premium under the standard procedure: notice to the agency at least fifteen days before the start, with the fixed execution term","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fcd64420a76bc80ae93d2bda","versionId":"1413727","versionStart":"2020-12-15","quote":"De premienemer brengt het agentschap minstens vijftien dagen op voorhand schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start van de werken of diensten en van de vastgelegde uitvoeringstermijn."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fcd64420a76bc80ae93d2bda","versionId":"1413727","versionStart":"2020-12-15","quote":"binnen een termijn van één jaar, die ingaat op de dag na de beslissing vermeld in artikel 11.2.20, eerste lid."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"De minister beslist na inhoudelijk akkoord van het agentschap met het premiedossier over de toekenning van de premie binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-dfd527d85eb22ef07f06cfcd","versionId":"1413726","versionStart":"2020-12-15","quote":"Als het premiedossier niet in aanmerking komt voor een erfgoedpremie volgens de standaardprocedure"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f6e80181ad0c2f1d712c3fef","versionId":"1413742","versionStart":"2020-12-15","quote":"De premienemer stelt het agentschap minstens vijftien dagen op voorhand schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start van de werken of diensten."}],"actor":{"text":"Beneficiary of a heritage premium under the standard procedure","evidenceIds":["e1","e2","e4"]},"action":{"text":"Notifies the agency, in writing or through the designated digital platform, of the start of the works or services and of the fixed execution term.","evidenceIds":["e1"]},"conditions":[{"text":"The premium was granted by a decision under Article 11.2.20, first paragraph, in the standard procedure for heritage premiums.","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"A heritage premium via call has its own notice rule (Article 11.2.33): also at least fifteen days in advance, but only of the start of the works or services.","evidenceIds":["e5"]}],"timing":[{"text":"At least fifteen days in advance.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 11.2.21; version 1413727 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","The rule stands in the subsection on the standard procedure (Articles 11.2.18 to 11.2.21). The one-year term to start is in lk-21e5db3d-bbee-424c-831f-090c527c9160. The article states no sanction for a late notice.","Negative scenario: the beneficiary of a premium via call does not have to notify the fixed execution term under this article.","LR5 improvement 2026-12-23: scope limited to the standard procedure and the separate rule for calls named (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac)."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-heritage-government-decree-2014 p-e4739f06d7c97adcce7f7b7f (context by lk-4fbf01be-8364-4297-993d-3db84b8afbc5)

```text
...
```

### flemish-heritage-government-decree-2014 p-719229bce3d96ed2b866c7e1 (cited by lk-4fbf01be-8364-4297-993d-3db84b8afbc5)

```text
§1. Alleen kosten die direct en uitsluitend verbonden zijn aan de projecten vermeld in artikel 10.3.2, komen in aanmerking voor subsidiëring. In de projectoproep, vermeld in artikel 10.3.2 wordt het subsidiepercentage bepaald en kunnen de nadere modaliteiten bepaald worden over de subsidiabele en niet-subsidiabele projectkosten.
De projectsubsidie bedraagt minimaal 60% en maximaal 90% van de totale aanvaardbare projectkosten.
De projectsubsidie kan alleen toegekend worden voor het deel van de projectkosten dat niet gefinancierd wordt of zal worden door een andere Vlaamse overheidsinstantie dan het agentschap of door een andere nationale of internationale publiekrechtelijke rechtspersoon. De projectsubsidie wordt in voorkomend geval verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde projectkosten.
```

### flemish-heritage-government-decree-2014 p-4206944b4c7fc9e5dfdcf3b6 (context by lk-4fbf01be-8364-4297-993d-3db84b8afbc5)

```text
§ 2. De projectsubsidie wordt gebruikt voor het doel waarvoor ze is toegekend. Eventuele ontvangsten die voortvloeien uit het gesubsidieerde project, worden integraal gebruikt om het project uit te voeren.
```

### flemish-heritage-government-decree-2014 p-fdc6de8f31d40275c970a804 (context by lk-4fbf01be-8364-4297-993d-3db84b8afbc5)

```text
...
```

### flemish-heritage-government-decree-2014 p-36d769862251ffbb050f7b50 (cited by lk-4fbf01be-8364-4297-993d-3db84b8afbc5, lk-a6010b72-2277-4e65-a5e6-b5186ace6219)

```text
De minister lanceert een projectoproep als vermeld in artikel 10.3.2, minstens op de website van het agentschap.
In de projectoproep bepaalt de minister al de volgende elementen:
1° het thema, de doelstellingen en de doelgroep van de oproep;
2° het subsidiepercentage;
3° het maximumbedrag van de subsidie;
4° de subsidiabele en niet-subsidiabele projectkosten;
5° de maximale duurtijd en de uiterste startdatum van de projecten;
6° het totaalbudget dat beschikbaar is om de oproep tot projectsubsidieaanvragen te financieren;
7° de deelnemingsvoorwaarden;
8° de beoordelingscriteria, eventueel aangevuld met bijkomende beoordelingscriteria zoals vermeld in artikel 10.3.8, tweede lid;
9° de volgende elementen van de aanvraag- en selectieprocedure:
a) de indieningstermijn voor het aanvraagdossier;
b) de dossiersamenstelling van de subsidieaanvraag;
c) de selectieprocedure, en in voorkomend geval, de samenstelling en de nadere regels voor de werking en de organisatie van de jury;
d) de uiterste datum van de selectiebeslissing vermeld in artikel 10.3.10;
e) de wijze van openbaarmaking van de geselecteerde projecten;
10° de eventuele nadere regels over:
a) de uitvoering van en de rapportage over de voortgang van het project en de termijn waarin het inhoudelijk en financiële eindrapport vermeld in artikel 10.3.13, moet worden ingediend;
b) het toezicht op de aanwending van de subsidie en de uitbetaling van de subsidie.
```

### flemish-heritage-government-decree-2014 p-44b62fc537ca20622ba62e10 (cited by lk-4fbf01be-8364-4297-993d-3db84b8afbc5, lk-a6010b72-2277-4e65-a5e6-b5186ace6219)

```text
Uiterlijk vóór de indieningstermijn in de projectoproep is verstreken, dient de aanvrager schriftelijk of via het daarvoor voorziene digitale platform een aanvraagdossier in bij het agentschap.
Het aanvraagdossier bevat al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een inhoudelijke beschrijving van het project, die al de volgende gegevens bevat:
a) een omschrijving van de probleemstelling, vraagstelling, nood of opportuniteit die aanleiding geeft tot het project;
b) een omschrijving van een of meer doelgroepen;
c) een uitwerking van de doelstellingen en de visie van het project in functie van de beoogde meerwaarde voor de doelgroep(en);
3° een motivatie waaruit blijkt dat het project voldoet aan de deelnemingsvoorwaarden, het thema en de doelstellingen vermeld in de projectoproep;
4° een plan van aanpak, dat al de volgende gegevens bevat:
a) de totale uitvoeringstermijn van het project;
b) een stappenplan met timing en opgave van de verschillende fasen, de beoogde tussentijdse resultaten en de mijlpalen van het project;
c) de uitvoerders van het project en de personen of organisaties die erbij betrokken zijn of zullen worden in functie van hun bijdrage in de verschillende fasen;
5° een financieel plan, dat al de volgende gegevens bevat:
a) de hoofdlijnen van de begroting voor het project;
b) een raming van de benodigde personeels- en werkingsmiddelen;
c) de financieringswijze van alle kosten die inherent zijn aan het project;
d) de opgave van subsidies die al zijn verkregen, of die nog te verwachten of nog aan te vragen zijn, en die de aanvrager op grond van andere wetgeving of reglementering dan dit besluit heeft verkregen of kan verkrijgen, en welke andere actoren het project mee bekostigen.
Het agentschap gaat na of het aanvraagdossier alle elementen, vermeld in het tweede lid, bevat en of de aanvraag voldoet aan de deelnemingsvoorwaarden vermeld in de projectoproep. Als het agentschap vaststelt dat de aanvraag niet alle elementen vermeld in het tweede lid bevat, kan het agentschap de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarin dat moet gebeuren. In de projectoproep vermeld in artikel 10.3.2, kan de termijn bepaald worden waarin het agentschap om ontbrekende gegevens of documenten kan verzoeken.
Als de aanvrager nalaat de ontbrekende gegevens of documenten in te dienen binnen de termijn vermeld in het verzoek tot aanvulling, vermeld in het derde lid of niet voldoet aan de deelnemingsvoorwaarden, wordt de aanvraag onontvankelijk verklaard . Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-576f7b8ec00a882e8d499a04 (context by lk-4fbf01be-8364-4297-993d-3db84b8afbc5, lk-a6010b72-2277-4e65-a5e6-b5186ace6219)

```text
Art. 29. Aan artikel 9 van hetzelfde besluit wordt een zesde lid toegevoegd, dat luidt als volgt:
"In afwijking van het eerste en tweede lid kan de samenwerkingsovereenkomst voor bijzondere opdrachten als vermeld in artikel 6, tweede lid van het decreet van 23 november 2023 specifieke subsidiepercentages en subsidiabele en niet-subsidiabele kosten bepalen.".
HOOFDSTUK 4. - Slotbepalingen
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-7dd6385670316275e32659bc (cited by lk-4fbf01be-8364-4297-993d-3db84b8afbc5, lk-a6010b72-2277-4e65-a5e6-b5186ace6219)

```text
Art. 30. Op projectoproepen voor een projectsubsidie als vermeld in artikel 10.3.6 van het Onroerenderfgoedbesluit van 16 mei 2014, die gelanceerd zijn vóór de datum van inwerkingtreding van dit besluit, zijn de regels die golden voorafgaand aan die datum van toepassing.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-c21912fa6039338795468ed4 (context by lk-4fbf01be-8364-4297-993d-3db84b8afbc5, lk-a6010b72-2277-4e65-a5e6-b5186ace6219)

```text
Art. 31. Ontvankelijke premieaanvragen op basis van het Varenderfgoedbesluit van 27 november 2015, ingediend vóór de datum van inwerkingtreding van dit besluit, worden behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-d371d3dc3db90efbb37f2f9c (cited by lk-4fbf01be-8364-4297-993d-3db84b8afbc5, lk-a6010b72-2277-4e65-a5e6-b5186ace6219)

```text
Art. 32. Dit besluit treedt in werking op 15 april 2026.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-5227b720824589aaaee1f0bc (context by lk-4fbf01be-8364-4297-993d-3db84b8afbc5, lk-a6010b72-2277-4e65-a5e6-b5186ace6219)

```text
Art. 33. De Vlaamse minister, bevoegd voor het onroerend erfgoed, is belast met de uitvoering van dit besluit.
```

### flemish-heritage-government-decree-2014 p-272760a4740992a96812d71a (context by lk-515b130a-31dc-4b15-9b4b-2e8b8eae56db)

```text
Het agentschap deelt de beslissingen, vermeld in artikel 3.3.12, vierde lid en artikel 3.3.13 onverwijld per beveiligde zending mee aan de intergemeentelijke onroerenderfgoeddienst. De intrekking of aanpassing van de erkenning of de opheffing van de schorsing gaat in op de dag die volgt op de dag van de kennisgeving van de beslissing aan de intergemeentelijke onroerenderfgoeddienst.
Als de minister geen beslissing neemt binnen de termijn, vermeld in artikel 3.3.12 of 3.3.13, wordt de erkenning geacht niet te zijn ingetrokken of aangepast en in voorkomend geval de schorsing te zijn opgeheven.
```

### flemish-heritage-government-decree-2014 p-c5e203b990d0e081a1464465 (cited by lk-515b130a-31dc-4b15-9b4b-2e8b8eae56db)

```text
Als de samenstelling van een erkende intergemeentelijke onroerenderfgoeddienst wijzigt, vraagt de erkende intergemeentelijke onroerenderfgoeddienst een aanpassing van de erkenning aan.
De aanvraag beschrijft de wijziging en toont aan hoe de intergemeentelijke onroerenderfgoeddienst door de wijziging blijft voldoen aan de voorwaarden, vermeld in artikel 3.3.1. en 3.3.2 door middel van een aanvulling van de aanvraag op basis waarvan de intergemeentelijke onroerenderfgoeddienst erkend werd. De procedure verloopt overeenkomstig de erkenningsprocedure, vermeld in artikel 3.3.3 tot en met 3.3.7.
Als de intergemeentelijke onroerenderfgoeddienst door de wijziging niet meer voldoet aan de voorwaarden vermeld in artikel 3.3.1 en 3.3.2, wordt de erkenning ingetrokken overeenkomstig artikel 3.3.14 en 3.3.15.
Als door een wijziging van zijn samenstelling de erkende intergemeentelijke onroerenderfgoeddienst niet meer voldoet aan de voorwaarde vermeld in artikel 3.3.1, eerste lid, 3°, blijft de erkenning, in afwijking van het derde lid, nog gelden voor twee jaar vanaf de wijziging van de samenstelling, als al de volgende voorwaarden zijn vervuld:
1° met uitzondering van de voormelde voorwaarde, zijn alle andere voorwaarden vermeld in artikel 3.3.1 en 3.3.2 vervuld;
2° de erkende intergemeentelijke onroerenderfgoeddienst kan aantonen dat hij binnen twee jaar opnieuw kan voldoen aan de voorwaarde vermeld in artikel 3.3.1, eerste lid, 3°.
Na afloop van de termijn van twee jaar vermeld in het vierde lid wordt de erkenning ingetrokken conform artikel 3.3.14 en 3.3.15 als de intergemeentelijke onroerenderfgoeddienst op dat moment nog altijd niet voldoet aan al de voorwaarden vermeld in artikel 3.3.1 en 3.3.2.
```

### flemish-heritage-government-decree-2014 p-5cf0838dd232939e43c0bee6 (context by lk-515b130a-31dc-4b15-9b4b-2e8b8eae56db)

```text
Het agentschap bezorgt, binnen een termijn van vijftien dagen, die ingaat op de dag na de ontvangst van de aanvraag, een afschrift van de ontvankelijke aanvraag aan de provincie op het grondgebied waarvan de depotinfrastructuur ligt, als de aanvrager niet beheerd wordt door de provincie. De provincie formuleert over de aanvraag een advies en bezorgt dat binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van het afschrift aan het agentschap. Als deze termijn wordt overschreden, mag aan de adviesvereiste worden voorbijgegaan.
Het agentschap kan het advies van de Commissie inwinnen over de aanvraag tot erkenning van het onroerenderfgoeddepot. De Commissie bezorgt haar advies aan het agentschap binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van de adviesvraag. Als er niet tijdig advies wordt verleend, wordt aan de adviesvraag voorbijgegaan.
```

### flemish-heritage-government-decree-2014 p-956344d087f210715b4766fa (context by lk-515b130a-31dc-4b15-9b4b-2e8b8eae56db)

```text
Als de erkenning van een onroerenderfgoedgemeente wordt ingetrokken, behandelt de gemeente de ontvankelijke meldingen, vergunnings- en toelatingsaanvragen die voor de kennisgeving van de intrekking van de erkenning zijn ingediend, overeenkomstig artikel 4.1.10, 5.4.6, 5.4.8, 5.4.12, 5.4.16 en 6.4.4, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-government-decree-2014 p-620bb173aa058ff33de25015 (cited by lk-515b130a-31dc-4b15-9b4b-2e8b8eae56db)

```text
Een intergemeentelijk samenwerkingsverband kan een aanvraag tot erkenning als intergemeentelijke onroerenderfgoeddienst indienen als het voldoet aan al de volgende voorwaarden:
1° opgericht zijn conform het decreet van 22 december 2017 over het lokaal bestuur;
2° voldoen aan de voorwaarden, vermeld in artikel 6 en 7 van het Regiodecreet van 3 februari 2023;
3° voldoen aan één van de volgende voorwaarden:
a) minstens 100.000 inwoners tellen die ingeschreven zijn in het bevolkingsregister van de gemeenten die deel uitmaken van het werkingsgebied van de intergemeentelijke onroerenderfgoeddienst;
b) een werkingsgebied van minstens 250 km2 omvatten. Als de oppervlakte van de bijbehorende referentieregio minder dan 500 km2 bedraagt, volstaat het dat het werkingsgebied van de intergemeentelijke onroerenderfgoeddienst minstens 50% van de oppervlakte van de referentieregio omvat.
Een gemeente kan slechts deel uitmaken van één erkende intergemeentelijke onroerenderfgoeddienst.
In afwijking van het tweede lid, kan een gemeente op het moment van een aanvraag tot erkenning of een aanpassing vermeld in artikel 3.3.17 tijdelijk nog deel uitmaken van een andere erkende onroerenderfgoeddienst, op voorwaarde dat die gemeente in het zelfde jaar uit die andere erkende onroerenderfgoeddienst treedt. Die uittreding gebeurt via een vraag tot aanpassing vermeld in artikel 3.3.17 of via een kennisgeving vermeld in artikel 3.3.13 waarbij de intergemeentelijke onroerenderfgoeddienst verklaart dat hij niet meer wenst erkend te zijn.
```

### flemish-heritage-government-decree-2014 p-1dab705f6f8be445ebc8d379 (context by lk-515b130a-31dc-4b15-9b4b-2e8b8eae56db)

```text
Een intergemeentelijk samenwerkingsverband kan erkend worden en erkend blijven als intergemeentelijke onroerenderfgoeddienst als het voldoet aan al de volgende voorwaarden:
1° het beschikt over een gezamenlijke omgevingsanalyse;
2° het beschikt over een gezamenlijke onderbouwde beleidsvisie die aan al de volgende voorwaarden voldoet:
a) ze is complementair aan het Vlaamse onroerenderfgoedbeleid;
b) ze beoogt het behoud, het gebruik en de herbestemming van het onroerend erfgoed dat op het grondgebied ligt van de aangesloten gemeenten;
c) ze is integraal;
d) ze is geïntegreerd;
e) ze houdt rekening met de noden van de gemeenschap;
3° het creëert draagvlak voor de gezamenlijke beleidsvisie voor onroerend erfgoed;
4° het beschikt over de nodige expertise voor een kwalitatieve opmaak en uitvoer van zijn beleidsvisie voor onroerend erfgoed. Het bouwt met het oog op expertiseverwerving een consultatienetwerk uit met relevante diensten en organisaties die betrokken zijn bij de zorg voor het onroerend erfgoed.
```

### flemish-heritage-government-decree-2014 p-f9373afb163cae12bef081ee (context by lk-515b130a-31dc-4b15-9b4b-2e8b8eae56db)

```text
Als een erkende onroerenderfgoedgemeente fuseert met een of meer gemeenten, wordt de bestaande erkenning als onroerenderfgoedgemeente automatisch overgedragen naar de nieuw gevormde gemeente.
Als de nieuwe gemeente haar erkenning als onroerenderfgoedgemeente wil behouden, neemt ze overeenkomstig artikel 3.2.2 in de nieuwe meerjarenplanning op hoe ze uitwerking zal geven aan de Vlaamse beleidsprioriteiten voor het onroerenderfgoedbeleid.
Als de nieuwe gemeente haar erkenning als onroerenderfgoedgemeente niet wil behouden, vraagt ze een intrekking overeenkomstig artikel 3.2.13.
```

### flemish-heritage-government-decree-2014 p-83536a21a12f422287032a9b (cited by lk-515b130a-31dc-4b15-9b4b-2e8b8eae56db)

```text
Het agentschap stelt op zijn website een modelformulier ter beschikking waarmee een aanvraag tot erkenning of aanpassing van de erkenning van een intergemeentelijke onroerenderfgoeddienst kan worden ingediend. Door het invullen van dat modelformulier kan het intergemeentelijk samenwerkingsverband aantonen dat het aan alle erkenningsvoorwaarden voldoet. De aanvrager bezorgt het volledig ingevulde formulier samen met de gevraagde bijlagen uiterlijk op 15 januari aan het agentschap.
```

### flemish-heritage-government-decree-2014 p-59607df1caadce51ed8bcb0f (context by lk-515b130a-31dc-4b15-9b4b-2e8b8eae56db)

```text
Uiterlijk op 30 april van het jaar van de aanvraag tot erkenning brengt de minister het intergemeentelijk samenwerkingsverband schriftelijk op de hoogte van het al dan niet aanvaarden van de erkenningsaanvraag.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-31655195145a0f4e0b2e61b2 (context by lk-515b130a-31dc-4b15-9b4b-2e8b8eae56db, lk-5ddae7ad-3264-4a42-b0c7-3ece756c6d24, lk-a1b10115-2fae-4c13-9457-a6d185faefee)

```text
Artikel 91. ( 01/01/2023 - ... )
De bijkomende subsidiëring voor een intergemeentelijke onroerenderfgoeddienst vermeld in artikel 10.1.10, tweede lid, 3° van het Onroerenderfgoedbesluit van 16 mei 2014, zoals gewijzigd door het besluit van de Vlaamse Regering van 14 december 2018, vervalt vanaf het werkingsjaar dat een of meer onroerenderfgoedgemeenten binnen het werkingsgebied van de intergemeentelijke onroerenderfgoeddienst een subsidie ontvangen op basis van een samenwerkingsovereenkomst zoals vermeld in artikel 10.1.1, eerste lid, 1° van het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-3cf81165dfd58070517cc72a (cited by lk-515b130a-31dc-4b15-9b4b-2e8b8eae56db, lk-5ddae7ad-3264-4a42-b0c7-3ece756c6d24, lk-a1b10115-2fae-4c13-9457-a6d185faefee)

```text
Artikel 92. ( 01/01/2023 - ... )
Tot 1 januari 2027 zijn op erkende intergemeentelijke onroerenderfgoeddiensten die zijn erkend vóór 1 januari 2026 of een lopende samenwerkingsovereenkomst hebben afgesloten vóór 1 januari 2026, de bepalingen met betrekking tot de erkenning en subsidiëring van intergemeentelijke onroerenderfgoeddiensten van toepassing zoals die golden op het moment van de erkenning of het afsluiten van de samenwerkingsovereenkomst.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-ef22941f26e87e0ccd86ac9a (context by lk-515b130a-31dc-4b15-9b4b-2e8b8eae56db, lk-5ddae7ad-3264-4a42-b0c7-3ece756c6d24, lk-a1b10115-2fae-4c13-9457-a6d185faefee)

```text
Artikel 93. ( 01/01/2023 - ... )
Het decreet van 10 juni 2022 tot wijziging van het Onroerenderfgoeddecreet van 12 juli 2013, wat betreft de uitvoering van de visienota lokaal erfgoedbeleid en de toekenning van beboetingsbevoegdheid aan de gewestelijke beboetingsentiteit treedt in werking op 1 januari 2023, met uitzondering van artikel 2, 2°, artikel 41, 42, 44, 2°, artikel 45, 46, 2°, 47, 48, 49, 50, 51 en 52 die in werking treden tien dagen na de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-4307bba4e6b3180e441d2cee (cited by lk-515b130a-31dc-4b15-9b4b-2e8b8eae56db, lk-5ddae7ad-3264-4a42-b0c7-3ece756c6d24)

```text
Artikel 94. ( 01/01/2023 - ... )
Dit besluit treedt in werking op 1 januari 2023, met uitzondering van:
a) artikel 11 tot en met 18 en artikel 46 tot en met 54 die in werking treden op 1 januari 2026;
b) artikel 80 tot en met 84 die in werking treden tien dagen na de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-d4e0a5aac38050c91ea89027 (context by lk-515b130a-31dc-4b15-9b4b-2e8b8eae56db, lk-5ddae7ad-3264-4a42-b0c7-3ece756c6d24)

```text
Artikel 95. ( 01/01/2023 - ... )
```

### flemish-heritage-government-decree-2014 p-09e529ee3ec0e2e28b53ae70 (context by lk-57a67ef1-c183-4c55-89c1-585db4d61122)

```text
Het dossier vermeld in artikel 11.4.8 kan gelijktijdig ingediend worden met de aanvraag van de toelating voor de geplande handelingen. Het agentschap stelt hiervoor op de website een gecombineerd aanvraagformulier ter beschikking. Een dergelijke gecombineerde aanvraag wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap.
In afwijking van artikel 6.3.5, eerste lid, wordt de behandelingstermijn verlengd tot de datum van de beslissing vermeld in het vierde lid.
In voorkomend geval stuurt het agentschap een kopie van de aanvraag en de bijhorende documenten door naar de onroerenderfgoedgemeente binnen een termijn van vijf dagen, die ingaat op de dag na de indiening van de aanvraag.
Als het agentschap akkoord gaat met het ingediende dossier, wordt dat schriftelijk of via het daarvoor voorziene digitale platform meegedeeld aan de premienemer, in voorkomend geval, samen met de beslissing van het agentschap over de toelating voor de aangevraagde werken of diensten.
```

### flemish-heritage-government-decree-2014 p-efb5f03a4245bd41c8ed551e (cited by lk-57a67ef1-c183-4c55-89c1-585db4d61122)

```text
De bijdrage van het Vlaamse Gewest voor een bepaalde fase kan als voorschot aan de premienemer worden uitbetaald. De premienemer dient daarvoor voor 1 september van het desbetreffende jaar schriftelijk of via het daarvoor voorziene digitale platform een verzoek in tot uitbetaling van de middelen die voor dat jaar vastgelegd zijn bij het agentschap. Na de ontvangst van dat verzoek, en na het akkoord van het agentschap, zal de bijdrage van het Vlaamse Gewest die voor de desbetreffende fase is vastgelegd, integraal als voorschot uitbetaald worden.
```

### flemish-heritage-government-decree-2014 p-31175e6dd360ca70838c5888 (cited by lk-57a67ef1-c183-4c55-89c1-585db4d61122)

```text
Voor de laatste fase uit de meerjarenpremieovereenkomst kan alleen een voorschot van 50% gevraagd worden. Het agentschap gaat pas over tot de uitbetaling van het resterende saldo na een volledige controle van het einddossier, dat ingediend moet worden door de premienemer na afloop van de werken of diensten en binnen de termijn die daarvoor vastgesteld is in de meerjarenpremieovereenkomst.
Als de premienemer nalaat een einddossier in te dienen binnen de daarvoor vastgelegde termijn in de meerjarenpremieovereenkomst, kan het agentschap de reeds uitbetaalde voorschotten terugvorderen.
```

### flemish-heritage-government-decree-2014 p-c908f6d3e7f38c1ddeda3a96 (context by lk-57a67ef1-c183-4c55-89c1-585db4d61122)

```text
Gedurende de looptijd van een meerjarenpremieovereenkomst voor grote of langdurige werkzaamheden aan of in beschermde goederen of in erfgoedlandschappen kunnen geen andere erfgoedpremies toegekend worden voor de desbetreffende beschermde goederen of erfgoedlandschappen, of de delen ervan die het voorwerp vormen van de overeenkomst.
```

### flemish-heritage-government-decree-2014 p-f111b6cde5f7ee1fe48ea4be (context by lk-5ddae7ad-3264-4a42-b0c7-3ece756c6d24, lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Het agentschap stelt een databank van adviezen en beslissingen over aanvragen tot het verkrijgen van een toelating digitaal beschikbaar. Die databank bevat:
1° de adviezen van het agentschap over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen, waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu ook een vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd, verleend in eerste administratieve aanleg;
2° de adviezen van de Commissie over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen, waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu geen vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd, in voorkomend geval verleend in beroep;
3° de adviezen van de Commissie over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen, waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu ook een vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd, in voorkomend geval verleend in beroep;
4° de beslissingen over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu geen vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd;
5° de in beroep genomen beslissingen over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu geen vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd;
6° de beslissingen over aanvragen tot het verkrijgen van een toelating voor handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013;
7° de adviezen vermeld in artikel 4.2.14 van dit besluit over handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-government-decree-2014 p-5a9477eef7b5422f448b026e (cited by lk-5ddae7ad-3264-4a42-b0c7-3ece756c6d24)

```text
De samenwerkingsovereenkomst heeft een looptijd van drie jaar of zes jaar.
De aanvrager dient de subsidieaanvraag schriftelijk in bij het agentschap uiterlijk op 15 januari van het eerste of het vierde jaar van de lokale beleidscyclus. In het eerste geval heeft de samenwerkingsovereenkomst een looptijd van zes jaar. In het tweede geval heeft de samenwerkingsovereenkomst een looptijd van drie jaar. De samenwerkingsovereenkomst vangt aan op 1 januari van het jaar dat volgt op het jaar waarin de subsidieaanvraag is goedgekeurd.
```

### flemish-heritage-government-decree-2014 p-0312a5e83c656965f9bcf6df (context by lk-5ddae7ad-3264-4a42-b0c7-3ece756c6d24)

```text
Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een intergemeentelijke onroerenderfgoeddienst:
1° erkend zijn overeenkomstig artikel 3.3.5;
2° aantonen dat de gemeenten die lid zijn van de intergemeentelijke onroerenderfgoeddienst gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks gezamenlijk minstens eenzelfde bedrag als de Vlaamse subsidie bijdragen aan de werking van de intergemeentelijke onroerenderfgoeddienst.
Als de erkenning van een intergemeentelijke onroerenderfgoeddienst gedurende de looptijd van de samenwerkingsovereenkomst is ingetrokken overeenkomstig artikel 3.3.12 of 3.3.13, heeft hij geen recht op een subsidie voor het jaar waarin de erkenning wordt ingetrokken en is hij gehouden tot de onmiddellijke terugbetaling van de reeds uitbetaalde subsidie van het lopende jaar, overeenkomstig artikel 13, eerste lid, 1°, van de wet van 16 mei 2003 tot vaststelling van de algemene bepalingen die gelden voor de begrotingen, de controle op de subsidies en voor de boekhouding van de gemeenschappen en de gewesten, alsook voor de organisatie van de controle door het Rekenhof.
Als de samenstelling van een intergemeentelijke onroerenderfgoeddienst gedurende de looptijd van de samenwerkingsovereenkomst gewijzigd wordt als vermeld in artikel 3.3.17, blijft de lopende samenwerkingsovereenkomst ongewijzigd gelden.
```

### flemish-heritage-government-decree-2014 p-fc3ab7b818d2afec661cf9d9 (context by lk-5ddae7ad-3264-4a42-b0c7-3ece756c6d24)

```text
De minister stelt een wedstrijdreglement vast om de kandidaat voor deelname aan de Landschapsprijs van de Raad van Europa aan te wijzen.
```

### flemish-heritage-government-decree-2014 p-256275836e4157226e8ebedd (cited by lk-5ddae7ad-3264-4a42-b0c7-3ece756c6d24)

```text
De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een subsidie toekennen aan een erkende intergemeentelijke onroerenderfgoeddienst in het kader van een samenwerkingsovereenkomst.
```

### flemish-heritage-government-decree-2014 p-46f7820c57c054bd45230458 (cited by lk-5ddae7ad-3264-4a42-b0c7-3ece756c6d24)

```text
De aanvrager kan de subsidieaanvraag gelijktijdig indienen met de aanvraag tot erkenning als intergemeentelijke onroerenderfgoeddienst, vermeld in artikel 3.3.3.
```

### flemish-heritage-government-decree-2014 p-92786868a0052424e84000c9 (context by lk-5ddae7ad-3264-4a42-b0c7-3ece756c6d24)

```text
Het agentschap beoordeelt de ontvankelijke subsidieaanvraag van de erkende intergemeentelijke onroerenderfgoeddienst en brengt daarover advies uit aan de minister.
```

### flemish-heritage-government-decree-2014 p-6ead9b535dee7b476e253736 (context by lk-5ddae7ad-3264-4a42-b0c7-3ece756c6d24, lk-a1b10115-2fae-4c13-9457-a6d185faefee)

```text
In dit besluit wordt verstaan onder:
1° behandelende agentschap: de instantie waarbij een aanvraag tot opmaak van een geïntegreerd beheersplan wordt ingediend, namelijk het agentschap of het Agentschap voor Natuur en Bos;
1° /1 beheersdienst: het agentschap of een andere Vlaamse administratieve overheid die ermee belast is de beheersovereenkomsten te sluiten en op te volgen;
2° beheersmaatregel: het werk, de dienst of de handeling die de zakelijkrechthouder of beheerder in het kader van een beheersovereenkomst verricht, laat verrichten of achterwege laat, afhankelijk van de beheersdoelstelling;
3° beheerspakket: een geheel van beheersmaatregelen die tegemoetkomen aan een specifieke beheersdoelstelling;
4° belanghebbende: de zakelijkrechthouder en de gebruiker van het onroerend goed, de zakelijkrechthouders van percelen die grenzen aan het onroerend goed, de gemeente of de provincie waarin het onroerend goed gelegen is, het agentschap en in voorkomend geval de leden van de beheerscommissie;
5° beleidsprioriteiten: de beleidsdoelstellingen die de Vlaamse Regering formuleert en waarbij ze, al dan niet met een subsidieregeling, de lokale besturen aanmoedigt of verplicht om binnen de geformuleerde doelstellingen een eigen lokaal beleid te voeren;
6° bijwerken: de bijkomende werken of diensten die, door niet voorzienbare omstandigheden, tijdens de uitvoering van goedgekeurde werken of diensten noodzakelijk blijken en niet vermeld zijn in de kostenraming op basis waarvan de erfgoedpremie werd toegekend;
7° Commissie: de Vlaamse Commissie Onroerend Erfgoed, vermeld in artikel 3.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
8° ...
9° discipline: een bepaald vakgebied, specialisme of beroep binnen de onroerenderfgoedsector;
9° /1 erfgoedgemeenschap: een gemeenschap die bestaat uit organisaties en personen die een bijzondere waarde hechten aan het onroerend erfgoed, en die dat onroerend erfgoed wil behouden en doorgeven aan de toekomstige generaties;
10° forfaitaire werkzaamheden: de werkzaamheden of diensten, opgenomen in een door de minister vastgestelde lijst, die op forfaitaire basis overeenkomstig de bedragen, vermeld in die lijst, in aanmerking komen voor de toekenning van een erfgoed- of onderzoekspremie;
10° /1 geïntegreerd beheersplan: een beheersplan waarin één gebiedsgerichte beheerplanning voor een onroerend erfgoed, voor erfgoedlandschappen, een natuurdomein of voor een ander terrein, beheerd ten behoeve van het natuurbehoud wordt vooropgesteld, en/of waarbij in geval van het overlappen van de verschillende beschermingsstatuten de verschillende beleidsdoelstellingen op elkaar worden afgestemd. Dat geïntegreerde beheersplan omvat steeds de verschillende beheerdoelstellingen en garandeert één afgestemde gebiedsgerichte visie binnen de geldende regelgeving;
11° gespecialiseerde werkzaamheden:
a) werken of diensten aan:
1) orgels, beiaarden, torenuurwerken, luiklokken;
2) historische instrumenten;
3) beeldhouwwerken of grafstenen;
4) panelen, schilderijen, muurschilderingen;
```

### flemish-heritage-government-decree-2014 p-e0e66d658ac1d467a329734f (cited by lk-5ddae7ad-3264-4a42-b0c7-3ece756c6d24, lk-6993e460-eb30-48f8-a323-9f198666c7f4, lk-a1b10115-2fae-4c13-9457-a6d185faefee)

```text
5) muurbekledingen, textiel;
6) tuinen of parken met erfgoedwaarde en bomen;
7) meubilair, lambriseringen, tuin- en straatmeubilair;
8) heraldische wapens en symbolen;
9) glasramen;
10) smeedwerk;
11) archeologische ensembles of sites;
12) industrieel erfgoed met inbegrip van installaties, uitrustingsstukken en onderdelen;
13) cultuurgoederen;
b) beveiligingswerken tegen diefstal, brand en blikseminslag van beschermde monumenten en de cultuurgoederen die er integrerend deel van uitmaken;
11° /1 gezondheidsindex: het prijsindexcijfer dat berekend en benoemd wordt voor de toepassing van artikel 2, § 1, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994;
11° /2 kerkenbeleidsplan: kerkenbeleidsplan vermeld in artikel 33/2 van het decreet van 7 mei 2004 betreffende de materiële organisatie en werking van de erkende erediensten;
12° kostenraming: een lijst met posten van de beoogde maatregelen, werkzaamheden en diensten, met aanduiding van de benodigde hoeveelheden en hun vermoedelijke kostprijs, al dan niet gebaseerd op de goedgekeurde lijst met forfaitaire werkzaamheden;
12° /1 ...;
12° /2 ...;
13° lokale beleidscyclus: de beleidscyclus van zes jaar die gekoppeld is aan de lokale bestuursperiode en die begint in het tweede jaar dat volgt op de lokale verkiezingen en eindigt op het einde van het jaar na de daaropvolgende verkiezingen;
14° meerwerken: de bijkomende werken of diensten die de vermoedelijke hoeveelheden die in de aanvaarde kostenraming worden vermeld, overschrijden;
14° /1 menselijke inhumatieresten: alle resten van personen die in de bodem of onder water worden aangetroffen, waarbij op de stoffelijke resten geen inwerking van vuur is opgetreden tussen het tijdstip van overlijden en de opname in de bodem of in het water;
15° minister: de Vlaamse minister, bevoegd voor het onroerend erfgoed;
16° ...;
```

### flemish-heritage-government-decree-2014 p-41a1f0bd522afebc50b1dc80 (cited by lk-5ddae7ad-3264-4a42-b0c7-3ece756c6d24, lk-6993e460-eb30-48f8-a323-9f198666c7f4, lk-a1b10115-2fae-4c13-9457-a6d185faefee)

```text
16° /1 natuurdomein: een terrein als vermeld in artikel 2, punt 55°, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
16° /2 onderhoudslogboek: een overzicht van de maatregelen die zijn genomen om onroerend erfgoed of erfgoedlandschappen in goede staat te behouden, te verbeteren of te ontwikkelen. Het onderhoudslogboek toont aan dat het consequent wordt beheerd, fysisch gezond blijft of gunstig evolueert. Het onderhoudslogboek:
a) bevat regelmatige toestandsrapporten;
b) interageert, in voorkomend geval, met de beheersdoelstellingen geformuleerd in een goedgekeurd beheersplan, en de richtlijnen, eenmalige en terugkerende maatregelen en werkzaamheden die met het oog daarop zijn voorzien;
c) is, als er geen goedgekeurd beheersplan voorhanden is, het referentiedocument en bevat altijd een toestandsrapport dat is opgemaakt aan het begin van de periode waarover wordt gerapporteerd, en een actueel toestandsrapport;
d) omvat, in het geval van open erfgoed, indicatoren die specifiek inspelen op de erkenningsvoorwaarden voor open erfgoed;
17° onderwijsgebouw: een onroerend goed dat op grond van zijn onderwijsbestemming vrijgesteld is van de onroerende voorheffing;
18° onroerenderfgoedactoren: de betrokkenen en belanghebbenden bij de zorg voor het onroerend erfgoed op het grondgebied van de gemeente;
19° ontwerper: de natuurlijke persoon of rechtspersoon die het ontwerp maakt van de werkzaamheden of diensten aan of in beschermde goederen of in erfgoedlandschappen, en ze begeleidt en controleert of het beheersplan opmaakt;
20° open erfgoed: een beschermd goed of een erfgoedlandschap, dat geheel of gedeeltelijk opengesteld wordt en als zodanig is erkend door het agentschap;
21° post: een gedetailleerde omschrijving per onderdeel van de te leveren goederen, diensten en te verrichten werkzaamheden;
22° premienemer: elkeen die opdrachtgever is van de werken of diensten, voorafgaande onderzoeken of de opmaak van het beheersplan en die de kosten ervan draagt;
22° /1 premie voor buitensporige opgravingskosten: een premie ter financiering van de buitensporige directe kosten van de verplichte en al uitgevoerde archeologische opgraving, zoals opgenomen in de archeologienota of de nota waarvan akte is genomen ter uitvoering van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
23° premie voor archeologisch vooronderzoek met ingreep in de bodem: een premie ter financiering van verplicht uitgevoerd archeologisch vooronderzoek met ingreep in de bodem bij vergunningsplichtige ingrepen in de bodem zoals opgenomen in de toelating of in de archeologienota waarvan akte is genomen ter uitvoering van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
24° regulier onderhoud: de preventieve en periodieke onderhoudswerken, gericht op het duurzaam in goede staat houden van een goed, die geen vervanging of wijziging van materiaal en uitvoeringstechniek impliceren en die geen negatieve impact op de erfgoedwaarde en geen impact op de bodem hebben;
24° /1 terrein beheerd ten behoeve van het natuurbehoud: een terrein dat beheerd wordt conform de bepalingen van hoofdstuk IIIbis van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
25° toekenning: de officiële kennisgeving aan de premienemer van het ministerieel besluit waarbij het bedrag van de erfgoedpremie via oproep wordt vastgesteld;
25° /1 toestandsrapport: een rapport over de fysische staat van onroerend erfgoed of erfgoedlandschappen waaruit de vereiste beheersmaatregelen kunnen worden afgelezen. Een toestandsrapport kan evaluaties en beheersaanbevelingen bevatten. Het rapport wordt gestaafd met duidelijk beeldmateriaal;
26° uitvoerder: de natuurlijke persoon of rechtspersoon, die het beheer van of de werkzaamheden aan onroerend erfgoed en erfgoedlandschappen uitvoert;
27° voorafgaand onderzoek: elke vorm van voorbereidend onderzoek dat noodzakelijk is voor het kwaliteitsvolle beheer of de herwaardering van een beschermd goed of een erfgoedlandschap en waarvan verondersteld mag worden dat het buiten de gebruikelijke opdracht van een eventuele ontwerper valt, met inbegrip van de werkzaamheden die nodig zijn om dat onderzoek uit te voeren;
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-d616efd169e81240851940f5 (context by lk-5ddae7ad-3264-4a42-b0c7-3ece756c6d24)

```text
Artikel 45. ( 01/01/2023 - ... )
In artikel 6.5.1 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, worden de volgende wijzigingen aangebracht:
1° in de inleidende zin worden de woorden "voor handelingen aan of in beschermde goederen" opgeheven;
2° er worden een punt 6° en 7° toegevoegd, die luiden als volgt:
"6° de beslissingen over aanvragen tot het verkrijgen van een toelating voor handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013;
7° de adviezen vermeld in artikel 4.2.14 van dit besluit over handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013.".
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-c5b3be53b74f1a53eb1f6a6b (cited by lk-5ddae7ad-3264-4a42-b0c7-3ece756c6d24)

```text
Artikel 46. ( 01/01/2026 - ... )
In artikel 10.1.2, tweede lid van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 14 december 2018, wordt de zinsnede "vanaf 1 januari tot uiterlijk 1 juli" vervangen door de zinsnede "uiterlijk op 15 januari".
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-f14326da82529cf50d7d4685 (context by lk-5ddae7ad-3264-4a42-b0c7-3ece756c6d24)

```text
Artikel 47. ( 01/01/2026 - ... )
In artikel 10.1.3 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 14 december 2018 worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt vervangen door wat volgt:
"Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een intergemeentelijke onroerenderfgoeddienst:
1° erkend zijn overeenkomstig artikel 3.3.5;
2° aantonen dat de gemeenten die lid zijn van de intergemeentelijke onroerenderfgoeddienst gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks gezamenlijk minstens eenzelfde bedrag als de Vlaamse subsidie bijdragen aan de werking van de intergemeentelijke onroerenderfgoeddienst.";
2° in het tweede lid wordt de zinsnede "artikel 13, 1° " vervangen door de zinsnede "artikel 13, eerste lid, 1° ".
```

### flemish-heritage-government-decree-2014 p-4bca3fa844743fcd2438773c (context by lk-68c2172c-d75c-45d2-8000-df758de35ff1)

```text
De subsidie omvat personeelsmiddelen voor eigen personeel en bedraagt:
1° als de subsidie wordt aangevraagd door Antwerpen, Brugge, Gent, Leuven en Mechelen: 90.000 euro;
2° als de subsidie wordt aangevraagd door een centrumstad als vermeld in artikel 19ter decies van het decreet van 5 juli 2002 tot vaststelling van de regels inzake de dotatie en de verdeling van het Vlaams Gemeentefonds, of door een gemeente waarin minstens twee werelderfgoederen gelegen zijn, met uitzondering van de steden, vermeld in punt 1° : 50.000 euro;
3° als de subsidie wordt aangevraagd door een gemeente die niet is vermeld in punt 1° of 2° : 10.000 euro.
In het eerste lid, 2° wordt verstaan onder werelderfgoed: een onroerend goed dat erkend is als werelderfgoed conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972.
```

### flemish-heritage-government-decree-2014 p-78bc76eedd9c834497c1448d (cited by lk-68c2172c-d75c-45d2-8000-df758de35ff1)

```text
De subsidie wordt gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks beschikbaar gesteld in de vorm van een voorschot en een saldo:
1° een voorschot van 80 % van het jaarlijkse subsidiebedrag wordt uitbetaald uiterlijk op 1 april van het lopende werkingsjaar;
2° een saldo van het jaarlijkse subsidiebedrag wordt uitbetaald na de uitvoering van het jaarlijkse toezicht op de aanwending van de subsidie, vermeld in artikel 10.1.40, op basis van verantwoorde kosten.
```

### flemish-heritage-government-decree-2014 p-3a22c9fe35168d6061fd595d (cited by lk-68c2172c-d75c-45d2-8000-df758de35ff1)

```text
Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht.
Met het oog op het toezicht, vermeld in het eerste lid, dient de erkende onroerenderfgoedgemeente een financiële rapportering in bij het agentschap uiterlijk op 30 april.
Met het oog op het toezicht, vermeld in het eerste lid, kan de minister nader bepalen welke kosten al dan niet in aanmerking komen voor subsidiëring.
Het agentschap brengt de erkende onroerenderfgoedgemeente schriftelijk op de hoogte van de resultaten van het jaarlijkse toezicht.
Als er bij het jaarlijkse toezicht ernstige tekortkomingen worden vastgesteld, wordt het saldo niet of slechts gedeeltelijk uitbetaald.
```

### flemish-heritage-government-decree-2014 p-96a7a86c085652d1ffc5e498 (context by lk-68c2172c-d75c-45d2-8000-df758de35ff1)

```text
Het agentschap voert jaarlijks een evaluatie uit op de naleving van de samenwerkingsovereenkomst. De erkende onroerenderfgoedgemeente bezorgt hiertoe aan het agentschap een jaarlijks rapport.
Het agentschap kan voor de evaluatie, vermeld in het eerste lid, alle initiatieven nemen die het nodig acht.
Het agentschap brengt de erkende onroerenderfgoedgemeente schriftelijk op de hoogte van de resultaten van de evaluatie, vermeld in het eerste lid.
Als er bij de jaarlijkse evaluatie ernstige tekortkomingen worden vastgesteld, kan de minister op voorstel van het agentschap beslissen om de samenwerkingsovereenkomst vervroegd te beëindigen. Die beslissing heeft dezelfde gevolgen als de beslissing over de intrekking van de erkenning.
```

### flemish-heritage-government-decree-2014 p-8206755bd00c21209306e2af (context by lk-68c2172c-d75c-45d2-8000-df758de35ff1)

```text
De samenwerkingsovereenkomst heeft een looptijd van drie jaar of zes jaar.
De aanvrager dient de subsidieaanvraag schriftelijk in bij het agentschap uiterlijk op 15 januari van het eerste of het vierde jaar van de lokale beleidscyclus. In het eerste geval heeft de samenwerkingsovereenkomst een looptijd van zes jaar. In het tweede geval heeft de samenwerkingsovereenkomst een looptijd van drie jaar. De samenwerkingsovereenkomst vangt aan op 1 januari van het jaar dat volgt op het jaar waarin de subsidieaanvraag is goedgekeurd.
```

### flemish-heritage-government-decree-2014 p-1d4e1708303a07c48419d413 (cited by lk-68c2172c-d75c-45d2-8000-df758de35ff1)

```text
Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een gemeente erkend zijn overeenkomstig artikel 3.2.4.
Als de erkenning van een onroerenderfgoedgemeente gedurende de looptijd van de samenwerkingsovereenkomst is ingetrokken overeenkomstig artikel 3.2.12 of 3.2.13, heeft zij geen recht op een subsidie voor het jaar waarin de erkenning wordt ingetrokken en is zij gehouden tot de onmiddellijke terugbetaling van de reeds uitbetaalde subsidie van het lopende jaar, overeenkomstig artikel 13, eerste lid, 1°, van de wet van 16 mei 2003 tot vaststelling van de algemene bepalingen die gelden voor de begrotingen, de controle op de subsidies en voor de boekhouding van de gemeenschappen en de gewesten, alsook voor de organisatie van de controle door het Rekenhof.
```

### flemish-heritage-government-decree-2014 p-0fd1508f81da67b19dbf755f (context by lk-68c2172c-d75c-45d2-8000-df758de35ff1)

```text
De aanvrager kan de subsidieaanvraag gelijktijdig indienen met de aanvraag tot erkenning als onroerenderfgoedgemeente, vermeld in artikel 3.2.2.
```

### flemish-heritage-government-decree-2014 p-a1b1e86a90b94ed025eb06d0 (context by lk-6993e460-eb30-48f8-a323-9f198666c7f4)

```text
Een premienemer wordt geacht afstand te doen van de erfgoedpremie als hij niet verzoekt om de uitbetaling ervan als vermeld in artikel 11.2.25, binnen een termijn van drie jaar, die ingaat op de dag na de beslissing vermeld in artikel 11.2.20.
In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming kan de termijn, vermeld in het eerste lid, eenmalig verlengd worden met maximaal drie jaar. Daarvoor richt de premienemer vóór de termijn, vermeld in het eerste lid, verstreken is, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap.
```

### flemish-heritage-government-decree-2014 p-2177b6017a1ad215767bc56c (cited by lk-6993e460-eb30-48f8-a323-9f198666c7f4)

```text
De werken en diensten waarvoor een erfgoedpremie via oproep wordt gevraagd, mogen pas worden gestart na de toekenning van de premie op straffe van verlies ervan.
```

### flemish-heritage-government-decree-2014 p-32fd83054b57e561b74ae892 (context by lk-6993e460-eb30-48f8-a323-9f198666c7f4)

```text
Een preselectiedossier als vermeld in artikel 11.2.27/5, komt in aanmerking voor een toekenning van een erfgoedpremie via oproep als het voldoet aan de volgende deelnemingsvoorwaarden:
1° het preselectiedossier is tijdig ingediend en bevat de documenten vermeld in artikel 11.2.27/5;
2° het project valt binnen het thema, de doelstelling en de doelgroep van de oproep;
3° het project wordt uitgevoerd binnen de termijn bepaald in de oproep;
4° de aanvaardbare kostenraming is gelijk aan of hoger dan het minimumbedrag bepaald in de oproep.
In de oproep kan de minister de deelnemingsvoorwaarden verduidelijken, of bijkomende voorwaarden opnemen. Hij kan daarvoor eventuele bijkomende bewijsdocumenten bepalen in de dossiersamenstelling die is opgenomen in de oproep, vermeld in artikel 11.2.27/2, tweede lid.
```

### flemish-heritage-government-decree-2014 p-9eab03632a41c60c0d8d7f41 (context by lk-6993e460-eb30-48f8-a323-9f198666c7f4)

```text
27° /1 Vlaamse overheid: de Vlaamse overheid vermeld in artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;
28° ZEN-erfgoed: beschermde onroerende goederen, erfgoedlandschappen of zelfstandige onderdelen ervan, die geen doorslaggevend economisch nut kunnen hebben of waarvan het beheer geen doorslaggevend economisch nut genereert.
```

### flemish-heritage-government-decree-2014 p-77f01e3be6e73ec8d363d6ec (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Binnen een ordetermijn van tien dagen, die ingaat op de dag na de datum van de beslissing of de dag na het verstrijken van de termijn, vermeld in artikel 6.3.20, bezorgt de minister een afschrift van de beslissing per beveiligde zending aan de indiener van het beroep en aan de aanvrager, als het beroep niet door hem is ingesteld, en neemt die beslissing op in de databank van toelatingen en adviezen, vermeld in artikel 6.5.1.
```

### flemish-heritage-government-decree-2014 p-e4e7c7b945e986d367a33cf4 (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Voor handelingen aan of in beschermde stads- of dorpsgezichten, als vermeld in artikel 6.2.5 of het beschermingsbesluit die zichtbaar zijn vanaf de openbare weg en niet zijn vrijgesteld van toelating of melding in een goedgekeurd beheersplan als vermeld in artikel 8.1.4, § 1, eerste lid, 9° wordt schriftelijk of via het daartoe voorziene digitale platform een melding ingediend bij het college van burgemeester en schepenen.
Die handelingen mogen worden aangevat vanaf de dertigste dag na de datum van de melding in het eerste lid, behalve als het college van burgemeester en schepenen de aanmelder voordien per beveiligde zending of via het daartoe voorziene digitale platform op de hoogte brengt dat de aangemelde handelingen van die aard zijn dat ze de wezenlijke eigenschappen van het beschermde stads- of dorpsgezicht verstoren.
Tenzij het gaat om een erkende onroerenderfgoedgemeente, bezorgt het college van burgemeester en schepenen onverwijld na de kennisgeving vermeld in het tweede lid de melding aan het agentschap. Het agentschap of de erkende onroerenderfgoedgemeente behandelt de melding als een toelating overeenkomstig artikel 6.3.2 tot en met 6.3.11. De termijn van behandeling vermeld in artikel 6.3.5, eerste lid gaat in op de dag waarop de melding, vermeld in het eerste lid, is doorgestuurd naar het agentschap, of in voorkomend geval, vanaf de dag waarop het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente de kennisgeving vermeld in het tweede lid heeft verstuurd aan de aanmelder. De handelingen kunnen slechts worden aangevat nadat het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente een toelating heeft verleend.
De melding, vermeld in het eerste lid, bestaat minstens uit al de volgende elementen:
1° een volledig ingevuld en ondertekend meldingsformulier dat ter beschikking wordt gesteld op de website van het agentschap of via het daartoe voorziene digitale platform;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, die in voorkomend geval uitlegt hoe die handelingen voortbouwen op het goedgekeurde beheersplan;
5° de vermelding van de vermoedelijke datum van het begin en het einde van de handelingen.
De melding, vermeld in het eerste lid, wordt in voorkomend geval geïntegreerd in de stedenbouwkundige melding, vermeld in artikel 4.2.2 van de VCRO.
Om een gebouw of een constructie in een beschermd stads- of dorpsgezicht volledig of gedeeltelijk te slopen, op te trekken, te plaatsen of te herbouwen wordt een toelating gevraagd conform artikel 6.3.2 tot en met 6.3.11.
```

### flemish-heritage-government-decree-2014 p-c287c84370d725990e92141d (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Voor de volgende handelingen aan of in beschermde stads- en dorpsgezichten geldt de procedure van artikel 6.3.12 van dit besluit:
1° ...;
2° het verwijderen, vervangen, wijzigen of verstevigen van constructieve elementen;
3° het uitvoeren van de volgende werken aan het dak en de buitenmuren van constructies:
a) het verwijderen, vervangen of wijzigen van dakbedekking en gootconstructies;
b) het aanbrengen, verwijderen, vervangen of wijzigen van de kleur, textuur of samenstelling van de afwerkingslagen;
c) het aanbrengen, verwijderen, vervangen of wijzigen van buitenschrijnwerken, deuren, ramen, luiken, poorten, inclusief de al dan niet figuratieve beglazing, beslag, hang- en sluitwerk;
d) het aanbrengen, verwijderen, vervangen of wijzigen van aard- en nagelvaste elementen, smeedijzer en beeldhouwwerk, inclusief nieuwe toevoegingen;
e) het aanbrengen, vervangen of wijzigen van opschriften, publiciteitsinrichtingen of uithangborden, met uitzondering van verkiezingspubliciteit en met uitzondering van publiciteitsinrichtingen, waarbij wordt bekendgemaakt dat het goed te koop of te huur is, op voorwaarde dat de totale maximale oppervlakte niet meer bedraagt dan 4 m²;
4° het uitvoeren van de volgende omgevingswerken:
a) het plaatsen of wijzigen van bovengrondse nutsvoorzieningen en leidingen;
b) het plaatsen of wijzigen van afsluitingen, met uitzondering van gladde schrikdraad en prikkeldraad ten behoeve van veekering;
c) het aanleggen, wijzigen of verwijderen van wegen en paden;
d) het vellen of beschadigen van bomen en struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan, en elke handeling die een wijziging van de groeiplaats en groeivorm van de bomen en de struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan tot gevolg kan hebben;
e) het aanleggen of wijzigen van verharding met een minimale gezamenlijke grondoppervlakte van 30 m² of het uitbreiden van bestaande verhardingen met minimaal 30 m², met uitzondering van verhardingen geplaatst binnen een straal van 30 meter rond een vergund of een vergund geacht gebouw;
f) het plaatsen of wijzigen van straatmeubilair, met uitzondering van niet-aard- en niet-nagelvaste elementen en verkeersborden vermeld in artikel 65 van het Koninklijk Besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
g) het aanleggen van sport- en spelinfrastructuur of parkeerplaatsen;
h) het fundamenteel en structureel wijzigen van de aanleg van tuinen of parken met erfgoedwaarde en begraafplaatsen;
5° de aanmerkelijke reliëfwijziging van de bodem;
6° elke handeling die een aanzienlijke wijziging van de landschapskenmerken tot gevolg heeft, met uitzondering van cultuurgewassen, onder meer voor de landbouw, en tuinbeplanting.
```

### flemish-heritage-government-decree-2014 p-b31cb4cab469d51deb5f5793 (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
In het eerste lid wordt verstaan onder aard- en nagelvast: duurzaam met de grond of met gebouwen of constructies verenigd.
Als voor de handelingen, vermeld in het eerste lid, ook een toelating vereist is omwille van een bescherming als monument, cultuurhistorisch landschap of archeologische site, geldt de meldingsprocedure, vermeld in artikel 6.3.12, niet.
```

### flemish-heritage-government-decree-2014 p-9c82bf749c3857115034677b (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
De volgende handelingen aan of in beschermde cultuurhistorische landschappen kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° het plaatsen van constructies met een minimale grondoppervlakte van 6 m² en een minimale hoogte van 4 meter, met uitzondering van niet-permanente en verplaatsbare constructies binnen een straal van 30 meter rond een vergund of vergund geacht gebouw;
2° het slopen, verbouwen of heropbouwen van constructies die als erfgoedelement zijn opgenomen of als karakteristiek gebouw zijn aangegeven in beschermingsbesluit;
3° het aanbrengen, vervangen of wijzigen van opschriften, publiciteitsinrichtingen of uithangborden, met uitzondering van verkiezingspubliciteit en met uitzondering van publiciteitsinrichtingen, waarbij wordt bekendgemaakt dat het goed te koop of te huur is, op voorwaarde dat de totale maximale oppervlakte niet meer bedraagt dan 4 m²;
4° het plaatsen of wijzigen van bovengrondse nutsvoorzieningen en leidingen;
5° het plaatsen of wijzigen van afsluitingen, met uitzondering van gladde schrikdraad en prikkeldraad ten behoeve van veekering;
6° het aanleggen, structureel en fundamenteel wijzigen of verwijderen van wegen en paden;
7° het vellen of beschadigen van bomen en struiken of kleine landschapselementen die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan, en elke handeling die een wijziging van de groeiplaats en groeivorm van de bomen en de struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan tot gevolg kan hebben;
8° het aanleggen of wijzigen van verharding met een minimale gezamenlijke grondoppervlakte van 30 m² of het uitbreiden van bestaande verhardingen met minimaal 30 m²;
9° het plaatsen of wijzigen van straatmeubilair, met uitzondering van niet-aard- en niet-nagelvaste elementen en verkeersborden vermeld in artikel 65 van het Koninklijk Besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
10° het aanleggen van sport- en spelinfrastructuur of parkeerplaatsen;
11° het fundamenteel en structureel wijzigen van de aanleg van tuinen of parken met erfgoedwaarde en begraafplaatsen;
12° het organiseren van grote evenementen, die het normaal gebruik van het beschermd cultuurhistorisch landschap overstijgen;
13° het scheuren van grasland of het omzetten van grasland in akkerland van:
1) historisch permanent grasland: een halfnatuurlijke vegetatie die bestaat uit grasland dat gekenmerkt wordt door het langdurig grondgebruik als graasweide, hooiland of wisselweide met cultuurhistorische waarde of met een soortenrijke vegetatie van kruiden en grassoorten waarbij het milieu meestal wordt gekenmerkt door de aanwezigheid van sloten, greppels, poelen, uitgesproken microreliëf, bronnen of kwelzones;
2) overig grasland in de groengebieden, parkgebieden, buffergebieden, bosgebieden, valleigebieden, brongebieden, agrarische gebieden met ecologisch belang, agrarische gebieden met bijzondere waarde, natuurontwikkelingsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen met als overdruk overstromingsgebied, wachtbekkens en militaire domeinen, ontginningsgebieden die een van de bestemmingen, vermeld in dit artikel, als nabestemming hebben, op de plannen van aanleg en de ruimtelijke uitvoeringsplannen met toepassing van de VCRO;
3) overig grasland in de beschermde duingebieden, aangewezen met toepassing van het decreet van 14 juli 1993 houdende maatregelen tot bescherming van de kustduinen;
14° het plaatsen of wijzigen van oeverbeschoeiing.
```

### flemish-heritage-decree-2013 p-7e283504d6da9fccb48f70a7 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
De Vlaamse Regering kan binnen de perken van de daartoe op de begroting van de Vlaamse Gemeenschap beschikbare kredieten :
1° subsidies toekennen aan erkende onroerenderfgoedgemeenten, erkende intergemeentelijke onroerenderfgoeddiensten, erkende onroerenderfgoeddepots en andere actoren die bijdragen aan het onroerenderfgoedbeleid;
2° beheersovereenkomsten sluiten met de zakelijkrechthouder of de beheerder van een archeologische site, monument, een of meer percelen in een cultuurhistorisch landschap, stads- of dorpsgezicht of erfgoedlandschap en in het kader van de beheersovereenkomst subsidies toekennen;
3° projectsubsidies toekennen.
De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-c8a4a3d264a87226098f1907 (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
§ 1. Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:
1° zonder toelating van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt, tenzij ze zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd;
2° in geval van handelingen aan of in beschermde stads- of dorpsgezichten, zonder een voorafgaande melding bij het college van burgemeester en schepenen van de gemeente waar het beschermde goed ligt tenzij zij zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd.
De Vlaamse Regering bepaalt de nadere regels voor het aanvragen en afleveren van de toelating en melding.
```

### flemish-heritage-decree-2013 p-17d70a887ea9bba5ba202708 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
§ 2. Als voor handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden vereist is, wint de vergunningverlenende overheid in eerste aanleg advies in bij het agentschap overeenkomstig de procedurebepalingen van het decreet van 25 april 2014 betreffende de omgevingsvergunning. Dit advies heeft de gevolgen als omschreven in artikel 4.3.3 en 4.3.4 van de VCRO. Het advies toetst de voorliggende handelingen aan het actief- en passiefbehoudsbeginsel alsook aan de bepalingen van het individuele beschermingsbesluit van het betrokken onroerend erfgoed en in voorkomend geval aan de beheersdoelstellingen die zijn opgenomen in het goedgekeurde beheersplan van het onroerend erfgoed in kwestie.
```

### flemish-heritage-decree-2013 p-42aa173faa968871440d7e45 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
§ 2. Het besluit tot voorlopige wijziging vervalt van rechtswege als:
1° er geen toelating of vergunning voor de ontmanteling, de verplaatsing en de heroprichting van het onroerend goed verleend is binnen de termijn, vermeld in artikel 6.1.9 en eventueel verlengd overeenkomstig paragraaf 1, tweede lid;
2° de verwezenlijking van de toegelaten of vergunde handelingen niet wordt gestart binnen de twee jaar na het verlenen van de toelating of vergunning.
De termijn van twee jaar, vermeld in het eerste lid, 2°, wordt geschorst in de gevallen, vermeld in artikel 101 van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-heritage-decree-2013 p-22bf7b174dcee510fb97a0a9 (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
De sloop van een beschermd monument is verboden.
De Vlaamse Regering kan een toelating verlenen voor de gedeeltelijke sloop van een beschermd monument en voor de gehele of gedeeltelijke sloop of voor het optrekken, plaatsen of herbouwen van een gebouw of constructie in een beschermd stads- en dorpsgezicht als dat de erfgoedwaarde ervan niet wezenlijk aantast. De toelating vermeldt de voorwaarden waaronder de sloop en het optrekken, plaatsen of herbouwen van het gebouw of de constructie worden toegelaten.
De Vlaamse Regering kan bij een wijziging van het besluit tot definitieve bescherming wegens een verplaatsing als vermeld in artikel 6.2.1, 2°, na de vaststelling van het besluit tot voorlopige wijziging een toelating verlenen voor de gehele sloop van een beschermd goed. De toelating vermeldt de voorwaarden waaronder de ontmanteling, de verplaatsing en de heroprichting worden toegelaten.
De Vlaamse Regering kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-decree-2013 p-1b566d6c40db3b1ec5fca8f6 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Iedereen die voor eigen rekening of als tussenpersoon een beschermd goed verkoopt, verhuurt voor meer dan negen jaar, inbrengt in een vennootschap, een erfpacht of een opstalrecht vestigt of overdraagt of op andere wijze de eigendomsoverdracht met een vergeldend karakter van het goed bewerkstelligt, vermeldt in de hieraan verbonden publiciteit dat het onroerend goed beschermd is en de rechtsgevolgen die aan de bescherming verbonden zijn.
De Vlaamse Regering kan de nadere regels vaststellen voor de vorm en de modaliteiten van de vermeldingen in de publiciteit en voor de vrijstelling van deze bepalingen voor bepaalde vormen van publiciteit.
```

### flemish-heritage-government-decree-2014 p-5d959453f7cab7b537f9c2e0 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
De minister stelt een code van goede praktijk vast voor de uitvoering van en de rapportering over archeologisch vooronderzoek en archeologische opgravingen en voor het gebruik van metaaldetectoren als vermeld in artikel 5.3.1 van het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-government-decree-2014 p-b0cdeb3df3fe6aa0e2e4f79a (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Het agentschap of, in voorkomend geval, het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente neemt een beslissing over de aanvraag binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ingediend.
Als geen beslissing is genomen binnen de termijn, vermeld in het eerste lid, wordt de toelating geacht te zijn goedgekeurd.
De beslissing vermeldt de voorwaarden die van toepassing zijn.
Als de toelating voor een bepaalde duur wordt verleend, vermeldt de beslissing de duur van de toelating en de reden daarvoor.
```

### flemish-heritage-government-decree-2014 p-f3352869d63c2d2c14d08e2f (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Als een uitdrukkelijke of stilzwijgende toelating wordt verleend, moet de aanvrager:
1 een mededeling die te kennen geeft dat de toelating is verleend gedurende tien dagen op een goed zichtbare plek op de plaats waarop de toelating betrekking heeft, aanplakken;
2° ofwel aan de belanghebbenden vermeld in artikel 2, 4°, per beveiligde zending de mededeling die te kennen geeft dat de toelating is verleend bezorgen.
De aanvrager houdt de stavingsstukken hiervan ter beschikking van de instanties die, in voorkomend geval, het beroep behandelen.
```

### flemish-heritage-government-decree-2014 p-0e5a990d3a474372ddb8b232 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Als voor de handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, een omgevingsvergunning voor de exploitatie van een gedeelde inrichting of activiteit, een vergunning, toelating, machtiging, ontheffing of afwijking overeenkomstig de bepalingen van het Bosdecreet van 13 juni 1990, het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu of het decreet van 25 april 2014 betreffende de omgevingsvergunning vereist is, wordt de aanvraag van een toelating ingediend en behandeld volgens de procedure vermeld in artikel 6.4.4, § 2 en § 3, van het Onroerenderfgoeddecreet van 12 juli 2013.
Als voor de handelingen aan of in beschermde goederen geen omgevingsvergunning, geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking zoals vermeld in het eerste lid vereist is, wordt de aanvraag van een toelating voor handelingen aan of in beschermde monumenten, beschermde cultuurhistorische landschappen of beschermde archeologische sites ingediend en behandeld volgens de procedure vermeld in artikel 6.3.2 tot en met 6.3.11 van dit besluit.
```

### flemish-heritage-government-decree-2014 p-366c27092409ec55fde17112 (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
De aanvrager mag alleen gebruik maken van de toelating, als hij niet binnen een termijn van dertig dagen, die ingaat op de dag na de dag van aanplakking of op de dag na de dag waarop de laatste belanghebbende de mededeling, vermeld in artikel 6.3.7, 2°, heeft ontvangen, op de hoogte is gebracht van de instelling van een schorsend administratief beroep, als vermeld in artikel 6.3.14.
```

### flemish-heritage-government-decree-2014 p-82868714a79eab6b3db037b4 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Het beroep wordt op straffe van onontvankelijkheid ingesteld binnen een termijn van dertig dagen, ingaand:
1° de dag na de datum waarop de personen of instanties, vermeld in artikel 6.3.6 en 6.3.7, eerste lid, 2°, het afschrift van de bestreden beslissing of de mededeling ontvangen;
2° de dag na de eerste dag van de aanplakking van de bestreden beslissing overeenkomstig artikel 6.3.7, eerste lid, 1°, in de overige gevallen.
```

### flemish-heritage-government-decree-2014 p-7a567f1665d31aca195f80cb (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Als de toelating in beroep verleend wordt nadat ze in eerste aanleg is geweigerd, plakt de aanvrager gedurende tien dagen een mededeling die te kennen geeft dat de toelating is verleend op een goed zichtbare plek aan op de plaats waarop de toelating betrekking heeft.
```

### flemish-heritage-government-decree-2014 p-8a7a49bdc140e03c56767424 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De minister wijst onder de laureaten een of meerdere winnaars aan van de Onroerenderfgoedprijs. De minister bepaalt in het wedstrijdreglement het aantal winnaars.
De minister kent aan de winnaar, bovenop het bedrag vermeld in artikel 9.1.3, tweede lid, een bedrag toe van 12.500 euro.
```

### flemish-heritage-government-decree-2014 p-d77919e2dd92b0c4e63bd22f (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
Een verhoogde erfgoedpremie van 60% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor het beheer van of voor werkzaamheden of diensten aan of in:
1° beschermde monumenten die voor een erkende eredienst zijn bestemd. Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een verhoogde premie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van valorisatie, medegebruik, neven- of herbestemming;
2° beschermde goederen die eigendom zijn van een gemeente, autonoom gemeentebedrijf, OCMW, welzijnsvereniging of een woonmaatschappij, die een publieksfunctie hebben, tenzij ze in hoofdzaak een commerciële of andere bestemming hebben die economische opbrengsten genereert. Als het gebouw bestemd is voor de eredienst, moet ook voldaan worden aan de voorwaarden, vermeld in punt 1° ;
3° onderwijsgebouwen;
4° als monument beschermde, maalvaardige en voor het publiek ontsloten molens;
5° ZEN-erfgoed als vermeld in een goedgekeurd beheersplan;
6° erkend open erfgoed of onroerend erfgoed dat ontwikkeld wordt tot open erfgoed volgens het ontwikkelingstraject in het beheersplan, vermeld in artikel 8.1.4.
In het eerste lid, 2° wordt verstaan onder publieksfunctie: openstaan voor het publiek of bedoeld zijn voor gemeenschappelijk gebruik, ook al is de toegang beperkt tot een of meer welbepaalde categorieën van personen, met uitzondering van de zones die alleen toegankelijk zijn voor werknemers.
```

### flemish-heritage-government-decree-2014 p-e852d30840138a812c833e22 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De premienemer dient de aanvraag voor de erfgoedpremie volgens de standaardprocedure schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap.
Het premiedossier bevat de volgende elementen, als die van toepassing zijn:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, in voorkomend geval met duidelijke verwijzing naar de relevante bepalingen van het goedgekeurde beheersplan of de motivatie waarom een beheersplan niet nodig is;
5° een kostenraming met uitsplitsing per post of een gedetailleerde verwijzing naar de door de minister vastgestelde lijst met forfaitaire werken;
6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;
7° in voorkomend geval, een uittreksel van het onderhoudslogboek, vermeld in artikel 11.2.12, § 1, tweede lid;
8° in het geval, vermeld in artikel 11.2.12, § 2, de statuten van de stichting of de vereniging, een bewijs dat het beheer van het onroerend goed in kwestie schriftelijk eraan is toegewezen voor een periode van minstens vijf jaar en een overzicht van de onroerende goederen in het beheer van de stichting of vereniging.
De minister kan de nadere regels voor de inhoud van het premiedossier bepalen.
```

### flemish-heritage-government-decree-2014 p-b5c78c37a7f6e849c665a572 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De subsidieaanvraag is ontvankelijk als ze tijdig wordt ingediend en volledig is.
Als het agentschap vaststelt dat de aanvraag niet alle vereiste elementen, vermeld in artikel 10.1.19, eerste lid, bevat, brengt het de aanvrager binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van de subsidieaanvraag schriftelijk op de hoogte van de ontbrekende elementen.
Als de aanvrager het dossier niet aanvult binnen een termijn van veertien dagen, die ingaat op da dag na de kennisgeving van het verzoek tot aanvulling, wordt de subsidieaanvraag onontvankelijk verklaard. Het agentschap brengt de aanvrager schriftelijk op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-1c8418d57d659b261990bdb2 (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
§ 1. Voor de verhoogde erfgoedpremie voor erkend of te ontwikkelen open erfgoed, vermeld in artikel 11.2.10, eerste lid, 6°, gelden de volgende bijkomende voorwaarden:
1° in het geval van onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, leidt de ontwikkeling ervan tot een erkenning binnen een termijn van zes jaar, die ingaat op de dag nadat een eerste verhoogde premieaanvraag voor dit goed werd ingediend;
2° de locatie blijft voldoen aan de erkenningsvoorwaarden voor open erfgoed, vermeld in artikel 8.4.1, gedurende een periode van twaalf jaar, die ingaat op de dag nadat een eerste verhoogde premieaanvraag voor dat goed is ingediend. In het geval van onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, gaat die termijn in vanaf het moment van de erkenning als open erfgoed;
3° gedurende de periode van twaalf jaar, vermeld in punt 2°, is de locatie minstens vijftig dagen en driehonderd uur per jaar opengesteld. In het geval van artikel 8.1.4, § 2, derde lid, gelden de afwijkende openstellingsvoorwaarden, vermeld in het goedgekeurde beheersplan;
```

### flemish-heritage-government-decree-2014 p-6edf155aba8b5f496e6a820b (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
§ 2. In geval van overmacht en na gemotiveerd verzoek kan het agentschap afwijkingen toestaan op de termijnen vermeld in paragraaf 1, 1° en 2°.
```

### flemish-heritage-government-decree-2014 p-1b1d244964c072d9c121ce92 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De opbouw van reserve met de werkingssubsidie, vermeld in artikel 10.1.44 van dit besluit, gebeurt conform artikel 72 van het besluit Vlaamse Codex Overheidsfinanciën van 17 mei 2019.
```

### flemish-heritage-government-decree-2014 p-f4a8fd9f820797d657e666aa (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
Overeenkomstig de door de Vlaamse Regering vastgelegde oproepenkalender en thema's lanceert de minister oproepen als vermeld in artikel 11.2.27. De oproep wordt minstens bekendgemaakt op de website van het agentschap.
De oproep bevat de volgende elementen:
1° het thema, de doelstelling en de doelgroep van de oproep;
2° het totaalbudget en in voorkomend geval, afwijkende premiepercentages;
3° de verdeelwijze van het totaalbudget onder de geselecteerde projecten;
4° de volgende elementen van de aanvraag- en selectieprocedure:
a) de indieningstermijnen voor het preselectie- en premiedossier;
b) de maximale uitvoeringstermijn van het project;
c) het minimumbedrag van de aanvaardbare kostenraming en, in voorkomend geval, het maximumbedrag van de aanvaardbare kostenraming;
d) de deelnemingsvoorwaarden, eventueel aangevuld met bijkomende voorwaarden;
e) de beoordelingscriteria, eventueel aangevuld met bijkomende criteria;
f) de dossiersamenstelling van het preselectiedossier, het premiedossier en de uitbetalingsaanvraag;
g) de selectieprocedure, de samenstelling en de nadere regels over de werking en organisatie van de jury.
```

### flemish-heritage-government-decree-2014 p-1215e3a1308454601fa32964 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De premienemer dient uiterlijk op de indieningsdatum bepaald in de oproep een preselectiedossier schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap.
Het preselectiedossier bevat minstens al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een conceptnota waaruit blijkt dat het aanvraagdossier voldoet aan de deelnemingsvoorwaarden en beoordelingscriteria in de oproep;
3° een globale kostenraming;
4° in voorkomend geval, de bijkomende documenten opgesomd in de dossiersamenstelling in de oproep.
Het agentschap gaat na of het preselectiedossier voldoet aan de deelnemingsvoorwaarden. Als niet is voldaan aan de deelnemingsvoorwaarden brengt het agentschap de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
De preselectiedossiers die voldoen aan de deelnemingsvoorwaarden worden conform artikel 11.2.27/4 voor advies voorgelegd aan een jury.
De minister beslist op basis van het juryadvies welke projecten geselecteerd zijn om een premiedossier overeenkomstig artikel 11.2.28 in te dienen. De beslissing vermeldt de eventuele aanbevelingen of opmerkingen per project. Het agentschap brengt, na mededeling door de minister aan de Vlaamse Regering, de aanvragers schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-529aad8212086a9a778037f1 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De erfgoedpremie kan worden aangevraagd volgens twee procedures:
1° de standaardprocedure, waarbij maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie;
2° de procedure via oproep, waarbij de werkelijke, aanvaarde, kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie en waarbij de premienemer na toekenning ervan de werkzaamheden moet gunnen en de offertes moet indienen bij het agentschap.
```

### flemish-heritage-government-decree-2014 p-80513826d57eb928397caffd (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De erfgoedpremie wordt berekend op basis van de aanvaarde kostenraming. Bij de standaardprocedure, vermeld in onderafdeling 8 en 9, wordt maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking genomen.
De minister kan na mededeling aan de Vlaamse Regering beslissen om het maximale bedrag van de aanvaarde kostenraming, vermeld in het eerste lid, te verlagen. Het bedrag van de aanvaarde kostenraming kan niet lager zijn dan 50.000 euro, exclusief btw. De verlaging is van onbepaalde duur en geldt totdat de minister die opheft of wijzigt. Voor ontvankelijke premieaanvragen die ingediend zijn vóór de beslissing tot verlaging of wijziging, wordt het bedrag van de maximale aanvaarde kostenraming toegepast dat gold voor de verlaging of wijziging.
```

### flemish-heritage-government-decree-2014 p-ceb0692427a7f212f24e3c8b (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
...
```

### flemish-heritage-government-decree-2014 p-24edd3d08255af35aa6b27c8 (context by lk-7ead6225-7e4d-4f14-8443-9165860f1e19)

```text
De werkingssubsidie, vermeld in artikel 10.1.44, wordt uitbetaald op de momenten die zijn vastgelegd in het toekenningsbesluit conform artikel 10.1.48, eerste lid, 8°, en de subsidie wordt beschikbaar gesteld in de vorm van:
1° een of meer voorschotten;
2° een saldo na de uitvoering van het toezicht op het gebruik van de subsidie, vermeld in artikel 10.1.55.
De minister kan in het toekenningsbesluit, vermeld in artikel 10.1.48, specifieke modaliteiten voor de uitbetaling bepalen.
```

### flemish-heritage-government-decree-2014 p-b798339e976fafd3154c55f9 (cited by lk-7ead6225-7e4d-4f14-8443-9165860f1e19)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, dient bij het opvragen van het subsidiesaldo, vermeld in artikel 10.1.51, de volgende rapporten in bij het agentschap over het gebruik van de subsidie:
1° een inhoudelijk rapport met daarin minstens de volgende elementen:
a) een overzicht van de gesubsidieerde activiteiten;
b) een verantwoording die aantoont dat de doelstellingen en de indicatoren die zijn opgenomen in het toekenningsbesluit, vermeld in 10.1.48, zijn behaald, met een duidelijke toelichting bij de doelstellingen en indicatoren die niet zijn behaald;
2° een financieel rapport met daarin minstens de volgende elementen:
a) een gedetailleerde financiële afrekening;
b) een staat van de werkelijke inkomsten die betrekking hebben op de gesubsidieerde activiteiten;
c) als de begunstigde voor dezelfde gesubsidieerde activiteiten ook subsidies van andere overheden ontvangt, worden die in dit rapport opgenomen;
d) bijkomende stavingstukkenstukken als het agentschap die opvraagt.
De minister kan in het toekenningsbesluit, vermeld in artikel 10.1.48, specifieke modaliteiten voor de rapportering, het toezicht en de evaluatie van de subsidie bepalen. De minister kan ook tussentijdse rapportering opvragen. De nadere modaliteiten voor tussentijdse rapportering worden bepaald in het toekenningsbesluit, vermeld in artikel 10.1.48.
```

### flemish-heritage-government-decree-2014 p-cf34630773a7a366b970c3f7 (context by lk-7ead6225-7e4d-4f14-8443-9165860f1e19)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, verbindt zich ertoe om op elk moment, op eigen initiatief, ook buiten de rapporteringsdata en rapporteringsverplichtingen, vermeld in artikel 10.1.54 de Vlaamse overheid te informeren over dreigende afwijkingen ten opzichte van het toekenningsbesluit.
```

### flemish-heritage-government-decree-2014 p-d9a2cba640566331b10c008a (cited by lk-81c25356-4c21-4aab-9a77-9875111d1d4f)

```text
Voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet kan een premie voor archeologisch onderzoek van menselijke inhumatieresten worden toegekend als aan al de volgende voorwaarden is voldaan:
1° de archeologische opgraving moet uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit, de code van goede praktijk en de omschrijving in de archeologienota of nota waarvan akte genomen is;
2° de premienemer mag de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie;
3° het bedrag van de premie dat is berekend conform artikel 11.11.4 van dit besluit, op basis van het uitgevoerde onderzoek van menselijke inhumatieresten, bedraagt minstens 25.000 euro.
```

### flemish-heritage-government-decree-2014 p-4cc720d16bdf288ec3e83d65 (cited by lk-81c25356-4c21-4aab-9a77-9875111d1d4f)

```text
De premie voor archeologisch onderzoek van menselijke inhumatieresten wordt berekend door de variabelen die overeenstemmen met het uitgevoerde onderzoek van menselijke inhumatieresten, toe te passen en dat bedrag te vermenigvuldigen met 60%.
De minister stelt de variabelen, vermeld in het eerste lid, vast. Om de premie voor archeologisch onderzoek van menselijke inhumatieresten te berekenen, zijn de variabelen van toepassing die gelden op het moment van de aanvang van de archeologische opgraving.
De premie voor archeologisch onderzoek van menselijke inhumatieresten bedraagt maximaal 500.000 euro.
```

### flemish-heritage-government-decree-2014 p-3af2591d9175b9e3374a1020 (context by lk-81c25356-4c21-4aab-9a77-9875111d1d4f)

```text
Het archeologisch onderzoek van menselijke inhumatieresten mag ook gefinancierd worden met andere overheidsbijdragen. De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan de totale en aangetoonde kostprijs van het archeologisch onderzoek.
```

### flemish-heritage-government-decree-2014 p-7eceecaddcf1ae61c5292ef5 (context by lk-81c25356-4c21-4aab-9a77-9875111d1d4f)

```text
Binnen de perken van de daarvoor op de begroting van de Vlaamse Gemeenschap beschikbare kredieten kan een premie voor archeologisch onderzoek van menselijke inhumatieresten worden toegekend.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-ce46be4facd1c609f4b68412 (cited by lk-81c25356-4c21-4aab-9a77-9875111d1d4f, lk-8a636701-8aee-4a95-962b-656af14e6cf8, lk-997efe95-68dc-4667-8d2a-6208181c0ba1, lk-a39c280a-9e1e-4a53-9004-990d59220bd7)

```text
Artikel 87. ( 01/01/2023 - ... )
Als de archeologienota of de nota vóór 1 januari 2023 werd gemeld voor aktename, wordt de aanvraag voor een premie voor archeologisch vooronderzoek met ingreep in de bodem vermeld in artikel 11.10.2 van het Onroerenderfgoedbesluit van 16 mei 2014 behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-60af0d4f696b2d05997e535a (cited by lk-81c25356-4c21-4aab-9a77-9875111d1d4f, lk-8a636701-8aee-4a95-962b-656af14e6cf8)

```text
Artikel 88. ( 01/01/2023 - ... )
Archeologisch onderzoek van menselijke inhumatieresten komt alleen in aanmerking voor de premie vermeld in artikel 11.11.1 van het Onroerenderfgoedbesluit van 16 mei 2014 als het veldwerk van dat onderzoek aanvangt na 1 januari 2023.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-8d3fc0bc3a7ad6aa5254d4c0 (context by lk-81c25356-4c21-4aab-9a77-9875111d1d4f)

```text
Artikel 89. ( 01/01/2023 - ... )
Onroerenderfgoedgemeenten die erkend zijn voor de inwerkingtreding van dit besluit of een erkenning aanvragen in 2023, stellen in afwijking van artikel 3.2.1, eerste lid, 10° binnen een jaar na de inwerkingtreding van dit besluit een gemeentelijke verbalisant onroerend erfgoed aan.
```

### flemish-heritage-government-decree-2014 p-cb052cbe03d786e48850146d (cited by lk-8a636701-8aee-4a95-962b-656af14e6cf8, lk-997efe95-68dc-4667-8d2a-6208181c0ba1, lk-a39c280a-9e1e-4a53-9004-990d59220bd7)

```text
Een premie voor buitensporige opgravingskosten kan worden toegekend voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet.
Om in aanmerking te komen voor een premie voor buitensporige opgravingskosten:
1° moet de archeologische opgraving uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit en de omschrijving in de archeologienota of nota waarvan akte genomen is;
2° mag de premienemer de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie.
```

### flemish-heritage-government-decree-2014 p-50ec3d7bdd948fc56bdb34e4 (cited by lk-8a636701-8aee-4a95-962b-656af14e6cf8, lk-997efe95-68dc-4667-8d2a-6208181c0ba1)

```text
In de volgende gevallen wordt er geen premie voor archeologisch vooronderzoek met ingreep in de bodem toegekend bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013:
1° het is een project in opdracht van de Vlaamse overheid, de Belgische staat, een federale instelling, een andere deelstaat, een provincie, autonoom provinciebedrijf, een provinciaal extern verzelfstandigd agentschap, een gemeente, een autonoom gemeentebedrijf, een intergemeentelijk samenwerkingsverband, een OCMW, een welzijnsvereniging, een sociale huisvestingsmaatschappij;
2° het is een project in opdracht van een nutsbedrijf of van een beheerder van distributienetten, -netwerken of infrastructuur voor openbare nutsvoorzieningen;
3° de opdrachtgever van het project behoort tot de vastgoedsector;
4° het is een project waarbij er een overeenkomst werd gesloten tot eigendomsovergang van een te bouwen, of in aanbouw zijnde huis of appartement, mits het huis of het appartement tot huisvesting of tot beroepsdoeleinden en huisvesting is bestemd en de koper of de opdrachtgever volgens de overeenkomst verplicht is vóór de voltooiing van het gebouw een of meer stortingen te doen.
```

### flemish-heritage-government-decree-2014 p-021d499dd05e11edb897b204 (context by lk-8a636701-8aee-4a95-962b-656af14e6cf8)

```text
Een premie voor archeologisch vooronderzoek met ingreep in de bodem kan worden toegekend voor archeologisch vooronderzoek met ingreep in de bodem bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013.
Om in aanmerking te komen voor een premie voor archeologisch vooronderzoek met ingreep in de bodem :
1° moet het archeologisch vooronderzoek met ingreep in de bodem uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit, de omschrijving in de toelating of de archeologienota waarvan akte is genomen;
2° mag de premienemer de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-3da58d345204887cdccd5510 (cited by lk-8a636701-8aee-4a95-962b-656af14e6cf8, lk-997efe95-68dc-4667-8d2a-6208181c0ba1, lk-a39c280a-9e1e-4a53-9004-990d59220bd7)

```text
Artikel 86. ( 01/01/2023 - ... )
Als het archeologierapport vóór 1 januari 2023 werd bezorgd, wordt de aanvraag voor een premie voor buitensporige opgravingskosten vermeld in artikel 11.7.2 behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-government-decree-2014 p-1ed86bc489fcfbbe4bf57fa5 (cited by lk-997efe95-68dc-4667-8d2a-6208181c0ba1, lk-a39c280a-9e1e-4a53-9004-990d59220bd7)

```text
In de volgende gevallen wordt er geen premie voor buitensporige opgravingskosten toegekend voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013:
1° het is een project in opdracht van de Vlaamse overheid, de Belgische staat, een federale instelling, een andere deelstaat, een provincie, autonoom provinciebedrijf, een provinciaal extern verzelfstandigd agentschap, een gemeente, een autonoom gemeentebedrijf, een intergemeentelijk samenwerkingsverband, een OCMW, een welzijnsvereniging, een sociale huisvestingsmaatschappij;
2° het is een project in opdracht van een nutsbedrijf of van een beheerder van distributienetten, -netwerken of infrastructuur voor openbare nutsvoorzieningen;
3° de opdrachtgever van het project behoort tot de vastgoedsector;
4° het is een project waarbij er een overeenkomst werd gesloten tot eigendomsovergang van een te bouwen, of in aanbouw zijnde huis of appartement, mits het huis of het appartement tot huisvesting of tot beroepsdoeleinden en huisvesting is bestemd en de koper of de opdrachtgever volgens de overeenkomst verplicht is vóór de voltooiing van het gebouw een of meer stortingen te doen.
```

### flemish-heritage-government-decree-2014 p-1a8ad461cfc3f39bb19ef64e (context by lk-997efe95-68dc-4667-8d2a-6208181c0ba1, lk-a39c280a-9e1e-4a53-9004-990d59220bd7)

```text
De premienemer dient het beheersplan of het eindverslag van het voorafgaande onderzoek na oplevering van de opdracht in bij het agentschap en verzoekt schriftelijk of via het daarvoor voorziene digitale platform om de uitbetaling van de onderzoekspremie. Hij voegt ook de nodige betalingsbewijzen toe die aantonen dat de werkzaamheden of diensten die in aanmerking komen voor de premie volledig betaald zijn.
Als het beheersplan wordt goedgekeurd, of als vastgesteld wordt dat het voorafgaand onderzoek correct is uitgevoerd, gaat het agentschap over tot de uitbetaling van de onderzoekspremie.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-be397d9a2c7b83a769289244 (context by lk-997efe95-68dc-4667-8d2a-6208181c0ba1, lk-a39c280a-9e1e-4a53-9004-990d59220bd7)

```text
Artikel 85. ( 01/01/2023 - ... )
Het besluit van de Vlaamse Regering van 10 oktober 2008 betreffende het financiële en materiële beheer van de dienst met afzonderlijk beheer Vlaams Instituut voor het Onroerend Erfgoed, gewijzigd door het besluit van de Vlaamse Regering van 1 juni 2012 wordt opgeheven.
```

### flemish-heritage-government-decree-2014 p-119ddcca6ba7ae1f2d2ebaf4 (context by lk-a1b10115-2fae-4c13-9457-a6d185faefee)

```text
Op basis van het advies van het agentschap beslist de minister over de erkenning van de intergemeentelijke onroerenderfgoeddienst.
```

### flemish-heritage-government-decree-2014 p-4c3070287d6332dd4df57add (cited by lk-a1b10115-2fae-4c13-9457-a6d185faefee)

```text
De erkende intergemeentelijke onroerenderfgoeddienst rapporteert over de uitvoering van zijn onroerenderfgoedbeleidsplan uiterlijk op 30 april van het tweede en het vijfde jaar van de lokale beleidscyclus, behalve als de aanvraag tot erkenning het jaar voordien werd ingediend.
Als de erkende intergemeentelijke onroerenderfgoeddienst een samenwerkingsovereenkomst als vermeld in artikel 10.1.1 heeft afgesloten, rapporteert de erkende intergemeentelijke onroerenderfgoeddienst, in afwijking van het eerste lid, conform de termijnen bepaald in die samenwerkingsovereenkomst.
```

### flemish-heritage-government-decree-2014 p-49b4984aa0701d94703309c4 (context by lk-a1b10115-2fae-4c13-9457-a6d185faefee)

```text
Als de intergemeentelijke onroerenderfgoeddienst niet voldoet aan de erkenningsvoorwaarden of aan de rapporteringsverplichtingen of als de rapportering manifest onduidelijk is of als de intergemeentelijke onroerenderfgoeddienst onvoldoende aantoont dat hij de vooropgestelde doelstellingen heeft nagestreefd, maakt de minister binnen een termijn van negentig dagen, die ingaat op de dag na de uiterste rapportagedatum vermeld in artikel 3.3.9, per beveiligde zending bezwaar bij de intergemeentelijke onroerenderfgoeddienst. De intergemeentelijke onroerenderfgoeddienst bezorgt, binnen een termijn van zestig dagen, die ingaat op de dag na de ontvangst van het bezwaar, de minister een aangepaste rapportering of een motiverende nota met de redenen waarom bepaalde engagementen niet zijn nagekomen.
```

### flemish-heritage-government-decree-2014 p-2c39ca5babedd770b0edf13f (context by lk-a2964e6e-d022-412f-928d-96ac4a6fbb2b)

```text
Een premienemer dient de aanvraag van een premie voor archeologisch vooronderzoek met ingreep in de bodem in bij het agentschap.
Het aanvraagdossier bevat een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap.
De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen.
```

### flemish-heritage-government-decree-2014 p-297194025d36ab07855d1f0f (cited by lk-a2964e6e-d022-412f-928d-96ac4a6fbb2b)

```text
De premie voor archeologisch vooronderzoek met ingreep in de bodem kan aangevraagd worden vanaf de aktename van de archeologienota tot 120 dagen erna.
Als de archeologienota uitgesteld archeologisch vooronderzoek met ingreep in de bodem als maatregel bevat omdat toepassing is gemaakt van de procedure, vermeld in artikel 5.4.12 tot en met 5.4.19 van het Onroerenderfgoeddecreet van 12 juli 2013, kan de premie pas aangevraagd worden vanaf de aktename van de nota die volgt op de uitvoering van dat uitgestelde vooronderzoek met ingreep in de bodem, tot 120 dagen erna.
```

### flemish-heritage-government-decree-2014 p-02add0d9ea5c60ac718ae954 (context by lk-a2964e6e-d022-412f-928d-96ac4a6fbb2b)

```text
Het agentschap gaat na of de aanvraag voldoet aan artikel 11.10.7. Als de aanvraag onvolledig is, kan het agentschap binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren.
Het agentschap beslist over de aanvraag binnen een termijn van negentig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ontvangen. De aanvrager wordt hiervan schriftelijk op de hoogte gesteld.
In geval van akkoord wordt de premie voor archeologisch vooronderzoek vastgelegd, waarna een afschrift van dit besluit schriftelijk aan de aanvrager wordt bezorgd en het agentschap overgaat tot de uitbetaling van de premie.
```

### flemish-heritage-government-decree-2014 p-bd0d60ea34323f9a86625ceb (cited by lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5, lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
De aanvraag van een toelating als vermeld in artikel 4.1.10/1, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013, wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente waar het onroerend goed ligt.
De aanvraag bevat minstens al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van de erkende onroerenderfgoedgemeente of via het daarvoor voorziene digitale platform;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen;
5° de vermelding van de vermoedelijke datum van het begin en het einde van de handelingen.
```

### flemish-heritage-government-decree-2014 p-4da9103c9bcc56953abc13c3 (cited by lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5, lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
De erkende onroerenderfgoedgemeente gaat na of voldaan is aan alle voorwaarden, vermeld in artikel 4.2.6, en of de dossiergegevens een onderzoek ten gronde toelaten.
Als de aanvraag onvolledig is of geen onderzoek ten gronde toelaat, kan de erkende onroerenderfgoedgemeente binnen een termijn van twintig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de toelating geacht te zijn geweigerd. De erkende onroerenderfgoedgemeente brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
```

### flemish-heritage-government-decree-2014 p-1680c77ef0978984a66b57a0 (context by lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5)

```text
Het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente neemt een beslissing over de aanvraag binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ingediend.
Als geen beslissing is genomen binnen de termijn, vermeld in het eerste lid, wordt de toelating geacht te zijn goedgekeurd.
De beslissing vermeldt de voorwaarden die van toepassing zijn.
Als de toelating voor een bepaalde duur wordt verleend, vermeldt de beslissing de duur van de toelating en de reden daarvoor.
```

### flemish-heritage-decree-2013 p-7924f883295310a084c6e444 (context by lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5, lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
Als voor de sloop of de kap van een onroerend goed dat opgenomen is in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° en 4°, van dit decreet, een omgevingsvergunning, een vergunning, een toelating, een machtiging, een ontheffing of een afwijking overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu vereist is, geeft de vergunningverlenende overheid in haar beslissing aan hoe ze rekening heeft gehouden met de impact van de aangevraagde handelingen op de erfgoedwaarden en -kenmerken van de onroerende goederen die in de voormelde inventarissen opgenomen zijn.
```

### flemish-heritage-decree-2013 p-a219c3b1945528a37c6dc6bf (cited by lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5, lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
§ 1. Voor handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van dit decreet, is een voorafgaande toelating van de erkende onroerenderfgoedgemeente vereist als al de volgende voorwaarden zijn voldaan:
1° de onroerenderfgoedgemeente heeft voor die handelingen een toelatingsplicht als vermeld in artikel 4.1.1, derde lid, opgelegd;
2° voor die handelingen is geen omgevingsvergunning, geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu.
De erkende onroerenderfgoedgemeente gaat in voorkomend geval na of de aangevraagde handelingen rekening houden met de erfgoedwaarden en -kenmerken van de onroerende goederen in kwestie.
De Vlaamse Regering bepaalt de nadere regels voor het aanvragen en afleveren van de toelating.
Als voor handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld artikel 4.1.1, eerste lid, 3° of 4°, van dit decreet ook een toelatings- of meldingsplicht als vermeld in artikel 6.4.4, § 1, geldt omwille van een bescherming als monument, cultuurhistorisch landschap, archeologische site of stads- en dorpsgezicht, gelden voor wat betreft de afbakening van het beschermde goed voor die handelingen alleen de toelatings- of meldingsplichten die voortvloeien uit de bescherming.
```

### flemish-heritage-decree-2013 p-bb84cc4a554a6b08d51e4faa (context by lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5, lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
§ 2. Als voor handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld artikel 4.1.1, eerste lid, 3° of 4°, van dit decreet, waarvoor de onroerenderfgoedgemeente een toelatingsplicht als vermeld in artikel 4.1.1, derde lid, van dit decreet, heeft opgelegd, ook een omgevingsvergunning, een vergunning, een toelating, een machtiging, een ontheffing of een afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, gaat de vergunningverlenende overheid na of de aangevraagde handelingen rekening houden met de erfgoedwaarden en -kenmerken van het onroerend goed in kwestie.
De Vlaamse Regering bepaalt de nadere regels over de betrokkenheid van de erkende onroerenderfgoedgemeente als die niet de vergunningverlenende overheid, vermeld in paragraaf 2, eerste lid, is.
```

### flemish-heritage-government-decree-2014 p-318d73ecc59d95c4b2f64cc8 (context by lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5, lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
Als voor handelingen aan een beschermd monument, cultuurhistorisch landschap, archeologische site of stads- en dorpsgezicht die zijn vrijgesteld zijn van toelating of melding in een goedgekeurd beheersplan als vermeld in artikel 8.1.4, § 1, eerste lid, 9°, van dit besluit ook een toelatingsplicht geldt omwille van een opname in een vastgestelde inventaris als vermeld artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013 is die handeling ook vrijgesteld van de toelating die voortvloeit uit de vaststelling.
```

### flemish-heritage-decree-2013 p-ebd1e5d501dd0751c2a0bbf4 (context by lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5, lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
De melding van het voornemen om een archeologisch onderzoek met ingreep in de bodem uit te voeren, gemeld overeenkomstig de bepalingen die golden voor de datum van de inwerkingtreding van dit artikel, en waarbij die melding niet werd geweigerd door het agentschap of in voorkomend geval de onroerenderfgoedgemeente, wordt gelijkgesteld met een toelating om een archeologisch vooronderzoek uit te voeren met ingreep in de bodem.
```

### flemish-heritage-decree-2013 p-594963e020bc05018a7b2659 (cited by lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5, lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
De Vlaamse Regering kan de volgende inventarissen geheel of gedeeltelijk vaststellen:
1° de landschapsatlas;
2° de inventaris van archeologische zones;
3° de inventaris van bouwkundig erfgoed;
4° de inventaris van landschappelijk erfgoed.
De Vlaamse Regering kan de inventarissen, vermeld in het eerste lid, 3° en 4°, alleen vaststellen als die geen betrekking hebben op het grondgebied van een erkende onroerenderfgoedgemeente.
In afwijking van het eerste lid kan een erkende onroerenderfgoedgemeente voor het eigen grondgebied de inventarissen, vermeld in het eerste lid, 3° en 4°, geheel of gedeeltelijk vaststellen en voor handelingen aan bepaalde onroerende goederen die in de voormelde inventarissen opgenomen zijn toelatingsplichten opleggen. De Vlaamse Regering bepaalt een limitatieve lijst van mogelijke toelatingsplichtige handelingen zonder dat deze betrekking mogen hebben op de wijze van landbouwexploitatie en teeltkeuze.
Als de erkenning van de onroerenderfgoedgemeente wordt ingetrokken, vervallen de toelatingsplichten, vermeld in het derde lid, vanaf de dag die volgt op de dag van de bekendmaking van de intrekking van de erkenning van de onroerenderfgoedgemeente in het Belgisch Staatsblad.
```

### flemish-heritage-decree-2013 p-475cb2fe3aac6d5b45b67b93 (context by lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5, lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
De Vlaamse Regering onderwerpt de vast te stellen inventaris aan een openbaar onderzoek van zestig dagen. Dat openbaar onderzoek wordt minstens op de volgende wijzen aangekondigd:
1° door een bericht op een duidelijk zichtbare plaats in elke gemeente waar een onroerend goed ligt, dat opgenomen is in de vast te stellen inventaris;
2° door een bericht op de website van elke gemeente waar een onroerend goed ligt, dat opgenomen is in de vast te stellen inventaris;
3° door een bericht in het Belgisch Staatsblad;
4° door een berichtgeving met een breed bereik in het Vlaamse Gewest;
5° door een bericht op de website van het agentschap te publiceren.
De berichten, vermeld in het eerste lid, bevatten minstens al de volgende informatie:
1° het voorwerp van het openbaar onderzoek;
2° de begin- en einddatum van het openbaar onderzoek;
3° de wijze waarop de inventaris geraadpleegd kan worden;
4° de wijze waarop opmerkingen en bezwaren over feitelijkheden kunnen worden ingediend.
Tijdens het openbaar onderzoek:
1° kan de inventaris, vermeld in het eerste lid, geraadpleegd worden;
2° kunnen opmerkingen en bezwaren over feitelijkheden worden ingediend.
De opmerkingen en bezwaren kunnen uiterlijk de laatste dag van de termijn die is opgenomen in het bericht, ingediend worden.
Er moet geen rekening worden gehouden met opmerkingen en bezwaren die te laat zijn ingediend.
De Vlaamse Regering wint over de inventaris en over de opmerkingen en bezwaren afkomstig van het openbaar onderzoek advies in bij de Vlaamse Commissie Onroerend Erfgoed. Dat advies wordt uitgebracht binnen een vervaltermijn van dertig dagen, die ingaat op de dag na de dag waarop de Vlaamse Commissie Onroerend Erfgoed de adviesvraag heeft ontvangen. Als deze termijn wordt overschreden, mag aan de adviesvereiste worden voorbijgegaan. De Vlaams Regering kan de termijn van dertig dagen één keer verlengen met dertig dagen op verzoek van de Vlaamse Commissie Onroerend Erfgoed.
De Vlaamse Regering beslist na het advies van de Vlaamse Commissie Onroerend Erfgoed over de vaststelling.
De Vlaamse Regering kan de nadere regels voor de vaststelling van de inventarissen, het openbaar onderzoek en het advies van de Vlaamse Commissie Onroerend Erfgoed bepalen.
```

### flemish-heritage-government-decree-2014 p-98c6f44056d44dea4cedb7bf (context by lk-a6010b72-2277-4e65-a5e6-b5186ace6219)

```text
De ontvankelijke projectvoorstellen worden beoordeeld op basis van de volgende criteria:
1° de inhoudelijke kwaliteit van het project;
2° de bijdrage van het project aan de vergroting van het maatschappelijke draagvlak voor de erfgoedzorg en de positieve impact op de beoogde doelgroep of doelgroepen;
3° de maatschappelijke relevantie van het project en de voorbeeldfunctie van het project;
4° de kwaliteit van de organisatiestructuur en het projectmanagement;
5° de financiële haalbaarheid van het project.
De minister kan in de projectoproep de criteria verduidelijken of bijkomende criteria bepalen over het thema, de doelstellingen en de doelgroep van de oproep. De minister kan in de projectoproep daarvoor eventuele bijkomende bewijsdocumenten bepalen die deel uitmaken van het aanvraagdossier.
```

### flemish-heritage-government-decree-2014 p-c917d24742eb9b9326f3d9ef (context by lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
Het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente maakt de beslissing vermeld in artikel 4.2.8 binnen een ordetermijn van tien dagen, die ingaat op de dag na de datum van de beslissing of de dag na het verstrijken van de termijn, vermeld in artikel 4.2.8, eerste lid, als volgt bekend:
1° het brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de uitdrukkelijke of stilzwijgende beslissing;
2° de beslissing wordt ingeschreven in de databank van toelatingen en adviezen, vermeld in artikel 6.5.1.
```

### flemish-heritage-government-decree-2014 p-ca96182dff1cc7eb76ef971a (cited by lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
Als een uitdrukkelijke of stilzwijgende toelating wordt verleend, moet de aanvrager in voorkomend geval de zakelijkrechthouder of de gebruiker per beveiligde zending de mededeling bezorgen die te kennen geeft dat de toelating is verleend.
```

### flemish-heritage-government-decree-2014 p-bfd5b4c20648952c51a58139 (context by lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
Als dat opgenomen is in de voorwaarden van de toelating, meldt de aanvrager de start en het einde van de uitvoering van de werken aan het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente. De werken worden uitgevoerd overeenkomstig de voorwaarden die bepaald zijn in de toelating.
```

### flemish-heritage-government-decree-2014 p-dfd527d85eb22ef07f06cfcd (cited by lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710)

```text
De minister beslist na inhoudelijk akkoord van het agentschap met het premiedossier over de toekenning van de premie binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie. Het agentschap heeft de delegatie om binnen dezelfde termijn te beslissen over de toekenning van premies tot en met 50.000 euro. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing, in voorkomend geval samen met de beslissing van het agentschap over de toelating voor de aangevraagde handelingen.
Als het premiedossier onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. De termijn vermeld in het eerste lid wordt geschorst tijdens de voormelde termijn voor het toevoegen van ontbrekende gegevens of documenten. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als het premiedossier niet in aanmerking komt voor een erfgoedpremie volgens de standaardprocedure of als de waarborgen voor een vakkundige uitvoering onvoldoende worden geacht, weigert het agentschap de aanvraag binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-fcd64420a76bc80ae93d2bda (cited by lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710)

```text
De premienemer start op straffe van verval van de premie met de werken of diensten binnen een termijn van één jaar, die ingaat op de dag na de beslissing vermeld in artikel 11.2.20, eerste lid. In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming van het agentschap kan die termijn eenmalig verlengd worden met maximaal één jaar. Daarvoor richt de premienemer vóór de termijn verstreken is, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap.
De premienemer brengt het agentschap minstens vijftien dagen op voorhand schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start van de werken of diensten en van de vastgelegde uitvoeringstermijn.
In geval van verval van de premie zoals vermeld in het eerste lid, kan de premienemer voor dezelfde werken of diensten geen nieuwe premie aanvragen gedurende een periode van een jaar, die ingaat op de dag na het verstrijken van de termijn van één jaar of de verlengde termijn vermeld in het eerste lid
```

### flemish-heritage-government-decree-2014 p-605529a659812006b0cb54e0 (context by lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710)

```text
Bij de uitbetaling van de erfgoedpremie volgens de standaardprocedure wordt alleen rekening gehouden met de werken of diensten die werkelijk en volgens de regels van de kunst en volgens de beslissing vermeld in artikel 11.2.20 uitgevoerd zijn, en die, in voorkomend geval, bewezen kunnen worden aan de hand van betalingsbewijzen.
```

### flemish-heritage-government-decree-2014 p-dc6ebc0dd3e5545dd9f1eda1 (context by lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710)

```text
De aanvraag van een erfgoedpremie volgens de standaardprocedure kan gelijktijdig ingediend worden met de aanvraag van de toelating voor de geplande handelingen. Het agentschap stelt hiervoor op de website een gecombineerd aanvraagformulier ter beschikking. Een dergelijke gecombineerde aanvraag wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap.
In afwijking van artikel 6.3.5, eerste lid, wordt de behandelingstermijn van het agentschap verlengd tot 120 dagen.
In voorkomend geval stuurt het agentschap de aanvraag en de bijhorende documenten door naar de onroerenderfgoedgemeente binnen een termijn van vijf dagen, die ingaat op de dag na de indiening van de aanvraag.
```

### flemish-heritage-government-decree-2014 p-fd556e00dc9b31e175109d85 (context by lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710)

```text
...
```

### flemish-heritage-government-decree-2014 p-f6e80181ad0c2f1d712c3fef (cited by lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710)

```text
De premienemer stelt het agentschap minstens vijftien dagen op voorhand schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start van de werken of diensten.
```

### flemish-heritage-government-decree-2014 p-e1b1e708a57b1e7d67d86582 (context by lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710)

```text
De premienemer brengt het agentschap minstens vijftien dagen voor de aanvang van de werken schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start ervan en van de vastgelegde uitvoeringstermijn.
```

