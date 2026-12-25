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
  "seconds": 12.6,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.9,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 }
]
```

## lk-2fb046b9-1a83-4e02-8d54-e3c86deda756

- inputSha256: `e7e8d7a75f74d00e0d67f702d54e4f5debad27caf8cd1ef81d1a6a81cded0eee`
- dependencyDigests: `{}`
- passages: flemish-lez-decree-2015/p-0f550b07b6ea7aeb5c426347 (context), flemish-lez-decree-2015/p-c325ce9e30cd4611c43da583 (cited), flemish-lez-decree-2015/p-223bde785245491726227446 (cited), flemish-lez-decree-2015/p-b393dce7e28eb2b98af31678 (cited), flemish-lez-decree-2015/p-d3541c15746e7eaee55773c6 (cited), flemish-lez-decree-2015/p-59f85e62fc8bb49fa3f0fa66 (cited), flemish-lez-decree-2015/p-5e1bba7fc8ff1b8dcb564f3b (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-39c0b730522ee33b08f67242 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-c4b5c293552bad510c250e43 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-acdcc323c1d8e63d83885564 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-028d9b04174da38322faa5a4 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-44f7e9e233a6a0c33e63aefc (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-0c3ae8d803aed96d20c5818e (context), flemish-lez-government-decree-2016/p-7ec2adc337ffd1ad0a236fe7 (context), flemish-lez-government-decree-2016/p-73690381e41ae8e949c5f69c (cited), flemish-lez-government-decree-2016/p-f8a1c6741efd42183cf353ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2fb046b9-1a83-4e02-8d54-e3c86deda756","kind":"definition","title":"Flemish LEZ decree of 27 November 2015, arts. 3 and 4 (versions from 1 March 2016): a low-emission zone (LEZ) is a zone with a selective admission policy for motor vehicles according to the environmental nuisance they cause; a municipality may introduce one by municipal regulation on the municipal and regional roads in its territory, except motorways, with traffic signs F 117 and F 118; the Flemish Government sets which motor vehicles are admitted without more (with registration where it requires it), and the municipality subjects the other vehicles to a ban or to conditions that discourage polluting vehicles","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-decree-2015","passageId":"p-c325ce9e30cd4611c43da583","versionId":"1278502","versionStart":"2016-03-01","quote":"§ 1. Een lage-emissiezone is een zone waarin voor de leefbaarheid, in het bijzonder ter beperking van milieu- en gezondheidshinder door een slechte luchtkwaliteit, een selectief toelatingsbeleid voor motorvoertuigen wordt gehanteerd in relatie tot de door die voertuigen veroorzaakte milieuhinder."},{"id":"e2","sourceId":"flemish-lez-decree-2015","passageId":"p-223bde785245491726227446","versionId":"1278502","versionStart":"2016-03-01","quote":"§ 2. Een gemeente kan met een gemeentelijk reglement een LEZ invoeren op de gemeente- en de gewestwegen die zich op haar grondgebied bevinden, met uitzondering van de autosnelwegen."},{"id":"e3","sourceId":"flemish-lez-decree-2015","passageId":"p-b393dce7e28eb2b98af31678","versionId":"1278502","versionStart":"2016-03-01","quote":"Het plaatsen van de verkeersborden betreffende de LEZ, meer bepaald de verkeersborden F 117 en F 118, vermeld in artikel 71.2 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, gebeurt conform de bepalingen van het decreet van 16 mei 2008 betreffende de aanvullende reglementen op het wegverkeer en de plaatsing en bekostiging van de verkeerstekens."},{"id":"e4","sourceId":"flemish-lez-decree-2015","passageId":"p-d3541c15746e7eaee55773c6","versionId":"1278503","versionStart":"2016-03-01","quote":"§ 1. De Vlaamse Regering bepaalt de motorvoertuigen waarvoor de toegang tot een LEZ zonder meer toegelaten is, met in voorkomend geval een registratie bij een gemeente die een LEZ op haar grondgebied invoert."},{"id":"e5","sourceId":"flemish-lez-decree-2015","passageId":"p-59f85e62fc8bb49fa3f0fa66","versionId":"1278503","versionStart":"2016-03-01","quote":"§ 2. Voor de motorvoertuigen die niet onder toepassing van paragraaf 1 vallen, onderwerpt de gemeente die op haar grondgebied een LEZ invoert, de toegang tot de LEZ aan een verbod of aan voorwaarden die van dien aard zijn dat zij het gebruik van de LEZ door voertuigen die milieuhinder veroorzaken, afremmen."},{"id":"e6","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-c4b5c293552bad510c250e43","versionId":"1108481","versionStart":"2009-04-05","quote":"De verkeerstekens worden geplaatst door de overheid die het beheer over de weg heeft."},{"id":"e7","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-c4b5c293552bad510c250e43","versionId":"1108481","versionStart":"2009-04-05","quote":"In afwijking van de vorige leden, kan de Vlaamse Regering onder de door haar gestelde voorwaarden de gemeente eveneens toelaten verkeerstekens te plaatsen op provincie- of gewestwegen"},{"id":"e8","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-44f7e9e233a6a0c33e63aefc","versionId":"1108484","versionStart":"2009-04-05","quote":"De kosten, verbonden aan het plaatsen, onderhouden en vernieuwen van de verkeerstekens, worden gedragen door de overheid die ze heeft geplaatst."},{"id":"e9","sourceId":"flemish-lez-government-decree-2016","passageId":"p-73690381e41ae8e949c5f69c","versionId":"1286759","versionStart":"2016-03-01","quote":"De volgende regelgevende teksten treden in werking op 1 maart 2016:\n1° het decreet van 27 november 2015;"}],"actor":{"text":"A Flemish municipality that introduces a low-emission zone.","evidenceIds":["e2","e5"]},"action":{"text":"Introduces the LEZ by municipal regulation on municipal and regional roads in its territory and subjects access by vehicles not admitted under the regional rules to a ban or to conditions.","evidenceIds":["e2","e5"]},"conditions":[{"text":"A LEZ is a zone with a selective admission policy for motor vehicles in relation to the environmental nuisance they cause, to limit nuisance from poor air quality.","evidenceIds":["e1"]},{"text":"The Flemish Government determines which motor vehicles are admitted without more, where applicable with a registration with the municipality.","evidenceIds":["e4"]},{"text":"The LEZ traffic signs F 117 and F 118 (art. 71.2 of the Highway Code) are placed under the decree of 16 May 2008 on supplementary traffic regulations.","evidenceIds":["e3"]},{"text":"Under the decree of 16 May 2008, traffic signs are placed by the authority managing the road, and the authority that placed them bears the cost of placing, maintaining and renewing them; a municipality may place signs on provincial or regional roads only where the Flemish Government allows it on its conditions.","evidenceIds":["e6","e7","e8"]}],"exceptions":[{"text":"Motorways are excluded from a municipal LEZ.","evidenceIds":["e2"]}],"timing":[{"text":"Article versions from 1 March 2016 in the archived consolidation.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish decree of 27 November 2015 on low-emission zones (SHA-256 fe615328…); the article versions quoted carry no end date in the copy. Whether they are still the versions in force on 9 December 2026, and any amendment after the copy was made, was not verified.","Each municipality's own LEZ regulation (zone boundary, dates, permits, prices and fine amounts) is not part of these sources and decides how the regional framework is applied on a given street; only the Ghent and Antwerp regulations are recorded in the regulatory register.","The decree of 16 May 2008 was read in its Codex copy (article versions from 5 April 2009) only for who places the signs and bears the cost (arts. 7 and 10); its art. 8, on marking works on the public road, is in lk-141dd9e1-aef5-4ddb-ae25-59cef321576c. The Highway Code (art. 71.2) was not read; the meaning of signs F 117 and F 118 (start and end of the zone) is an assumption from the general context, not from these quotations.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-01","evidenceIds":["e9","e1","e2","e4","e5"],"note":"Art. 9 of the Flemish Government Decree of 26 February 2016 puts the LEZ Decree of 27 November 2015 in force on 1 March 2016. Arts. 3 and 4 are archived in versions of that day, with no later one. The quoted Arts. 7 and 10 of the Traffic Signs Decree of 16 May 2008 are older (5 April 2009). A given zone starts only with the regulation of its municipality."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-33a546b7-bec6-41cf-934f-40b783a71a78

- inputSha256: `ba8a173fceaa91e509e737a4580dbc5a7f4e21dcc6ef8204729063ce64f53fd0`
- dependencyDigests: `{}`
- passages: constitutional-court-2025-174/p-2958b4db38b046a869fd0928 (context), constitutional-court-2025-174/p-e6ab5d3f1932a75eddede661 (cited), constitutional-court-2025-174/p-f8b0173257b0f9dd44e7abae (context), constitutional-court-2025-174/p-65a3e5b300cb4a38a3d961ec (context), constitutional-court-2025-174/p-dd1f8558cdecd411b99ba9a9 (cited), constitutional-court-2025-174/p-395aca3b886c5ccf844cb3b5 (cited), constitutional-court-2025-174/p-ee1cc3c310caaa96f0602bce (cited), constitutional-court-2025-174/p-2352f17391c74f369ea3e84b (context), constitutional-court-2025-174/p-24597d4f0198aaf6dcc52e61 (context), constitutional-court-2025-174/p-5bf9fb43b75c349e611280a7 (cited), constitutional-court-2025-174/p-78ce7d1ec3f043a1bcb97167 (context), constitutional-court-2025-174/p-3dc8d06fbe7c4a8250ad52e9 (context), constitutional-court-2025-174/p-2a5f9962e09dbc20f88ea347 (cited), constitutional-court-2025-174/p-2645d44cfd0e9fd4825ad150 (context), constitutional-court-2025-174/p-1a0a04a2f338394a190e6b99 (context), constitutional-court-2025-174/p-296fd802d3b3106f5ccc4b7f (cited), constitutional-court-2025-174/p-30c725e45c95e6032c456f1e (context), constitutional-court-2025-174/p-f715ccabbc32588a3164d4d3 (context), constitutional-court-2025-174/p-63ff331061057ae2d3ca66bd (cited), constitutional-court-special-act-1989-01-06/p-8c2195896ca316d073d7f76a (context), constitutional-court-special-act-1989-01-06/p-c3615120f92e2778333bf984 (cited), constitutional-court-special-act-1989-01-06/p-5e8ce41780f34ff015886051 (cited), constitutional-court-special-act-1989-01-06/p-ba12bfa95c182f776ff21336 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-33a546b7-bec6-41cf-934f-40b783a71a78","kind":"amendment","title":"Constitutional Court ruling 174/2025 of 11 December 2025: the Court annulled the Brussels ordinance of 21 March 2025 that had re-admitted to the low-emission zone until 31 December 2026, with retroactive effect to 1 January 2025, M and N1 vehicles with a Euro 5 diesel or Euro 2 petrol or gas engine and all N2, N3 and L vehicles; the Court holds that the 2025 stage of the zone entered into force on 1 January 2025 and that the postponement was an unjustified significant step back under article 23 of the Constitution","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"constitutional-court-2025-174","passageId":"p-e6ab5d3f1932a75eddede661","quote":"vernietigt de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025\n« tot wijziging van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht,\nKlimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in de lage-emissiezone\ntot 31 december 2026 »."},{"id":"e2","sourceId":"constitutional-court-2025-174","passageId":"p-e6ab5d3f1932a75eddede661","quote":"B.10. Het enige middel is gegrond."},{"id":"e3","sourceId":"constitutional-court-2025-174","passageId":"p-dd1f8558cdecd411b99ba9a9","quote":"B.1.5. Met toepassing van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing\nzijn de toegangsbeperkingen voor de lage-emissiezone bedoeld in het met het besluit van\n30 juni 2022 ingevoerde tijdschema bijgevolg in werking getreden op 1 januari 2025."},{"id":"e4","sourceId":"constitutional-court-2025-174","passageId":"p-395aca3b886c5ccf844cb3b5","quote":"1° de motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II,\nKlasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II en N1-III, indien ze een\ndieselmotor hebben die ten minste voldoet aan euronorm V of 5, 5a of 5b, of een benzine- of\naardgasmotor hebben die ten minste voldoet aan euronorm II of 2;\n2° de motorvoertuigen van de categorieën N2, N3, L1, L2, L3, L4, L5, L6 en L7."},{"id":"e5","sourceId":"constitutional-court-2025-174","passageId":"p-ee1cc3c310caaa96f0602bce","quote":"Art. 3. Deze ordonnantie heeft uitwerking met ingang van 1 januari 2025 »."},{"id":"e6","sourceId":"constitutional-court-2025-174","passageId":"p-5bf9fb43b75c349e611280a7","quote":"heeft de inwerkingtreding\nvan de fase 2025 van de lage-emissiezone wel degelijk plaatsgevonden, niettegenstaande de\nbedoeling van de ordonnantiegever om ze uit te stellen – waarop de ordonnantie van\n17 oktober 2024 steunt ‒, en ofschoon de administratie feitelijk heeft geoordeeld dat de\nvooropgestelde deadline was verschoven. De zin van een wetsbepaling kan immers niet worden\nomgebogen door verklaringen die aan de aanneming ervan zijn voorafgegaan, te laten voorgaan\nop de duidelijke tekst van die bepaling."},{"id":"e7","sourceId":"constitutional-court-2025-174","passageId":"p-5bf9fb43b75c349e611280a7","quote":"Het gaat met name om Euro 5-\ndieselvoertuigen (ingeschreven tussen 1 januari 2011 en 31 augustus 2015) en Euro 2-benzine-,\nLPG- en CNG-voertuigen (ingeschreven tussen 1 januari 1997 en 31 december 2000)."},{"id":"e8","sourceId":"constitutional-court-2025-174","passageId":"p-2a5f9962e09dbc20f88ea347","quote":"B.7.4. Bijgevolg betekent het opnieuw toelaten in de lage-emissiezone, gedurende twee\njaar, van voertuigen die tot 28 jaar geleden konden zijn ingeschreven, rekening houdend met\nhet feit dat de oudere voertuigen eveneens de meest vervuilende voertuigen zijn, een\naanzienlijke achteruitgang van het beschermingsniveau"},{"id":"e9","sourceId":"constitutional-court-2025-174","passageId":"p-296fd802d3b3106f5ccc4b7f","quote":"Zo maken de geplande veranderingen sommige beroepsbeoefenaars, zoals\nthuisverplegers en pakjesbezorgers, en aannemers en ambachtslieden in het algemeen bijzonder\nkwetsbaar."},{"id":"e10","sourceId":"constitutional-court-2025-174","passageId":"p-63ff331061057ae2d3ca66bd","quote":"In dat verband is het door de bestreden maatregel ingevoerde uitstel algemeen en niet\ndoelgericht."},{"id":"e11","sourceId":"constitutional-court-2025-174","passageId":"p-e6ab5d3f1932a75eddede661","quote":"kan de omstandigheid dat de andere gewesten het\ntijdschema van hun eigen lage-emissiezones hebben uitgesteld, voorts een aanzienlijke\nachteruitgang van het beschermingsniveau van het recht op gezondheid en van het recht op een\ngezond leefmilieu niet verantwoorden."},{"id":"e12","sourceId":"constitutional-court-2025-174","passageId":"p-e6ab5d3f1932a75eddede661","quote":"Grondwettelijk Hof, op 11 december 2025."},{"id":"e13","sourceId":"constitutional-court-2025-174","passageId":"p-5bf9fb43b75c349e611280a7","quote":"Bovendien verdwijnt het beschermingsniveau dat wordt\ngeboden door de van toepassing zijnde wetgeving, in de zin van artikel 23 van de Grondwet,\nniet om reden dat die wetgeving bepalingen bevat, zoals de gedoogperiode en de\novergangsperiode, die ertoe strekken de draagwijdte ervan voor een beperkte tijd te verlichten."},{"id":"e14","sourceId":"constitutional-court-special-act-1989-01-06","passageId":"p-c3615120f92e2778333bf984","quote":"Zo het Hof dit nodig oordeelt, wijst het, bij wege van algemene beschikking, die gevolgen van de vernietigde bepalingen aan welke als gehandhaafd moeten worden beschouwd of voorlopig gehandhaafd worden voor de termijn die het vaststelt."},{"id":"e15","sourceId":"constitutional-court-special-act-1989-01-06","passageId":"p-5e8ce41780f34ff015886051","quote":"De door het [1 Grondwettelijk Hof]1 gewezen vernietigingsarresten hebben een absoluut gezag van gewijsde vanaf hun bekendmaking in het Belgisch Staatsblad."}],"actor":{"text":"Constitutional Court, on an action for annulment of the Brussels ordinance of 21 March 2025 amending art. 3.2.16 of the Brussels Code of Air, Climate and Energy Management (BWLKE); affects owners and drivers of vehicles in the Brussels low-emission zone, including contractors' vans and lorries.","evidenceIds":["e1","e4"]},"action":{"text":"Annuls the ordinance of 21 March 2025 'teneinde bepaalde voertuigen toe te laten in de lage-emissiezone tot 31 december 2026'.","evidenceIds":["e1","e12"]},"conditions":[{"text":"The annulled ordinance had admitted until 31 December 2026, besides vehicles already admitted after 1 January 2025 under the government decree of 25 January 2018, M1, M2, M3 and N1 vehicles with a diesel engine of at least Euro V/5 or a petrol or natural-gas engine of at least Euro II/2, and all N2, N3 and L1 to L7 vehicles, with effect from 1 January 2025.","evidenceIds":["e4","e5"]},{"text":"The Court holds that the LEZ access restrictions of the timetable introduced by the decree of 30 June 2022 entered into force on 1 January 2025, despite the legislator's intention to postpone them and although the administration in fact treated the deadline as moved. The Court adds that the protection level does not disappear because the legislation contains provisions, such as the tolerance period and the transition period, that soften its scope for a limited time.","evidenceIds":["e3","e6","e13"]},{"text":"The re-admitted vehicles were notably Euro 5 diesel vehicles registered between 1 January 2011 and 31 August 2015 and Euro 2 petrol, LPG and CNG vehicles registered between 1 January 1997 and 31 December 2000; re-admitting them for two years was a significant reduction of the protection level of the right to health and to a healthy environment.","evidenceIds":["e7","e8"]},{"text":"The single plea under article 23 of the Constitution was upheld: the general, untargeted postponement was not justified by protecting low-income households or certain professions (the preparatory works named contractors and craftsmen among them), nor by other regions postponing their own zones.","evidenceIds":["e2","e9","e10","e11"]}],"timing":[{"text":"Judgment of 11 December 2025. The operative part as extracted annuls the ordinance and contains no clause maintaining any of its effects; under art. 8, third paragraph, of the special act of 6 January 1989 on the Constitutional Court, the Court indicates by general provision the effects of annulled provisions to be maintained where it considers this necessary. Under art. 9, § 1 of that act an annulment judgment has absolute authority of res judicata from its publication in the Belgian Official Gazette.","evidenceIds":["e1","e12","e14","e15"]}],"limitations":["Research package rq-38a0a8239897ab949703a87b05520608 (batch P1-104), with context passages of the same judgment outside the package (operative part, B.6, the text of the annulled ordinance). Source: Dutch PDF of ruling 174/2025 from the Court's website as archived; case law, not a statutory rule.","This proposition does not list the 2025 LEZ criteria themselves; those are in the government decree of 25 January 2018 as amended on 30 June 2022 (art. 5, § 1, 3°), read under REG-a369e077-a654-4e3f-b307-d2831aaaa87f and ADR 0035. The quoted Euro classes and registration periods are the Court's description, not a vehicle check. Whether fines issued or not issued in 2025 for the affected vehicles were later regularised, and any later Brussels legislation on the 2025 or 2028 stages after 11 December 2025, were not verified.","Entry into force on 1 January 2025 is the Court's holding on the access criteria; it does not say from which date fines were imposed. The judgment itself mentions a tolerance period and a transition period (B.6.1) and describes the decree's three-month tolerance period (art. 19), day pass (art. 6) and individual derogations (art. 8) in B.1.2 and B.8.2; those rules were not read here and not turned into claims.","Related propositions: lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194 records art. 3.2.16, § 6 of the Code in the wording that the annulled ordinance of 21 March 2025 gave it (Justel consolidation updated to 28 March 2025) and, since the follow-up of 10 December 2026, names this ruling and this proposition as its successor; lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b records art. 20 of the LEZ decree, under which for vehicles excluded from 2025 the transition period (no fine) ends per vehicle on the first day an infringement is found.","Special act of 6 January 1989 (constitutional-court-special-act-1989-01-06, Justel consolidation updated to 29 July 2026): only arts. 8 and 9 were relied on. The date on which ruling 174/2025 was published in the Belgian Official Gazette is not in the archive. The act does not say in the passages read that an annulment works retroactively; that the annulled ordinance is treated as never having existed is the usual reading, not a quotation.","The judgment cites the initial wording of art. 3.2.16 and the decree's day-pass and derogation system as context; those are covered by other propositions on the decree (for example lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93 and lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2). It names no private applicant in the cited passages; personal health details of applicants in other passages were deliberately not quoted.","Successor of the suspension recorded in the proposition on ruling 115/2025 written in the same batch. Research proposition only; no executable rule and not legal advice. Empty claim collections mean nothing was recorded, not that no further conditions, exceptions or effects exist."]}
```

## lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3

- inputSha256: `2aa124a731c847eeb125053907e7c1a6495aace2e36e7f179cd430721b8af8df`
- dependencyDigests: `{}`
- passages: brussels-lez-gazette-2022-07-11/p-bcf31ec2d216e141ec7ea368 (context), brussels-lez-gazette-2022-07-11/p-2e5ec32683a601d3cbef204f (cited), brussels-lez-gazette-2022-07-11/p-d5d30d1a60d7e0c17e3f9be1 (context), brussels-lez-gazette-2022-07-11/p-5af9e3e17b5bbba425d6626e (context), brussels-lez-gazette-2022-07-11/p-e5db6c3a593038809375e356 (cited), brussels-lez-gazette-2022-07-11/p-c3068d1788823fc4d59b3135 (cited), brussels-lez-gazette-2022-07-11/p-fb8a5e230b60c7460dfba926 (context), brussels-lez-gazette-2022-07-11/p-5f0ca26cfd5e1eefbc669d9e (context), brussels-lez-gazette-2022-07-11/p-ea878d9191ddf102690c80d1 (cited), brussels-lez-gazette-2022-07-11/p-346d6806cf8436039271cea5 (cited), brussels-lez-gazette-2022-07-11/p-d14b4cc1785c0b165de48666 (context), brussels-lez-gazette-2022-07-11/p-feb6a00afdcf7dccf53a5fa0 (cited), brussels-lez-gazette-2022-07-11/p-22d575a39748881e55effe1c (cited), brussels-lez-gazette-2022-07-11/p-0457a69302ab9e33461a91ec (context), brussels-lez-gazette-2022-07-11/p-fda4b72ebe0f8709da855131 (context), brussels-lez-gazette-2022-07-11/p-57b2efd56d9d5898a3a8d4d8 (cited), brussels-lez-gazette-2022-07-11/p-ecc5b8da5380941236150bec (context), brussels-lez-gazette-2022-07-11/p-378998b001a1c4b181edad26 (context), brussels-lez-gazette-2022-07-11/p-e7496c1439a0f9b2c4241612 (cited), brussels-lez-gazette-2022-07-11/p-fdbd9a0101ac056454001b02 (context), brussels-lez-gazette-2022-07-11/p-e0a32375f48ff0e21d6e0137 (cited), brussels-lez-gazette-2022-07-11/p-51296c12a5d7292f03f9eb8d (context), brussels-lez-gazette-2022-07-11/p-382b3c06d950bd1b9815bb93 (context), brussels-lez-gazette-2022-07-11/p-e77528766f491c72afbe4b29 (cited), brussels-lez-gazette-2022-07-11/p-14f03bb454ae41e3d0a41f91 (cited), brussels-lez-gazette-2022-07-11/p-914ade3c3000af11d70957a8 (context), brussels-lez-gazette-2022-07-11/p-552ef62876efbe071fb10edc (context), brussels-lez-gazette-2022-07-11/p-8f02280cdf7a8401bdcf1840 (cited), brussels-lez-gazette-2022-07-11/p-b1c9bfa02d1c00679ef716f3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3","kind":"amendment","title":"Brussels government decree of 30 June 2022 (Belgian Official Gazette 11 July 2022) amending the LEZ decree of 25 January 2018 to introduce the 2025-2036 criteria: it replaces art. 1 (definitions, including N2/N3 and the LEZ day pass) and art. 5 (access table from 1 January 2025 with the VIe step only for N2 above 2,610 kg reference mass and N3; derogations including, until 31 December 2024, vehicles outside M and N1; correction of the LEZ database on the basis of the certificate of conformity), allows 24 day passes a year from 15 July 2022 at 20, 50 or 35 EUR, replaces art. 20, second paragraph (transition for vehicles excluded from 2025 ends at the first infringement), and enters into force on publication, except art. 13 (annex 2) with effect from 1 April 2021","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-2e5ec32683a601d3cbef204f","quote":"30 JUNI 2022. — Besluit van de Brusselse Hoofdstedelijke Regering"},{"id":"e2","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-2e5ec32683a601d3cbef204f","quote":"emissiezone gericht op de invoering van de criteria voor 2025 - 2036"},{"id":"e3","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-e5db6c3a593038809375e356","quote":"categorie N2 en N3, bedoeld in artikel 1, § 1, 2, van het koninklijk"},{"id":"e4","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-c3068d1788823fc4d59b3135","quote":"18° LEZ-dagpas: een betalende toelating die een specifiek motorvoer-"},{"id":"e5","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-ea878d9191ddf102690c80d1","quote":"Art. 3. Artikel 5 van hetzelfde besluit, gewijzigd bij de besluiten van"},{"id":"e6","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-ea878d9191ddf102690c80d1","quote":"ber 2020, wordt vervangen als volgt:"},{"id":"e7","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-346d6806cf8436039271cea5","quote":"3° Vanaf 1 januari 2025, in functie van hun categorie, brandstof en"},{"id":"e8","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-feb6a00afdcf7dccf53a5fa0","quote":"* alleen voor N2 waarvan de referentiemassa meer dan 2.610 kg bedraagt en voor N3/"},{"id":"e9","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-22d575a39748881e55effe1c","quote":"de lage-emissiezone toegelaten worden na een afwijking voor de"},{"id":"e10","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-57b2efd56d9d5898a3a8d4d8","quote":"18° tot en met 31 december 2024, de motorvoertuigen die niet"},{"id":"e11","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-e7496c1439a0f9b2c4241612","quote":"§ 5. Indien op basis van het Europese gelijkvormigheidsattest of een"},{"id":"e12","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-e0a32375f48ff0e21d6e0137","quote":"kalenderjaar vanaf 15 juli 2022.”;"},{"id":"e13","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-e0a32375f48ff0e21d6e0137","quote":"vastgesteld op 20 EUR voor motorvoertuigen die vallen onder de"},{"id":"e14","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-e0a32375f48ff0e21d6e0137","quote":"categorie L1, L2, L3, L4, L5, L6 en L7, op 50 EUR voor de voertuigen die"},{"id":"e15","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-e77528766f491c72afbe4b29","quote":"Art. 11. Artikel 20, tweede lid van hetzelfde besluit, wordt vervan-"},{"id":"e16","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-14f03bb454ae41e3d0a41f91","quote":"steld voor het voertuig.”."},{"id":"e17","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-8f02280cdf7a8401bdcf1840","quote":"Art. 14. Het besluit treedt in werking op de dag van publicatie in het"},{"id":"e18","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-8f02280cdf7a8401bdcf1840","quote":"met ingang vanaf 1 april 2021."},{"id":"e19","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-2e5ec32683a601d3cbef204f","quote":"BELGISCH STAATSBLAD — 11.07.2022 — MONITEUR BELGE 55403"}],"actor":{"text":"Brussels-Capital Region government (amending act); its rules address keepers and drivers of vehicles in the Brussels LEZ.","evidenceIds":["e1"]},"action":{"text":"Amends the LEZ decree of 25 January 2018 to introduce the access criteria for 2025-2036: replaces art. 1 (definitions, including N2 and N3 vehicles and the LEZ day pass) and art. 5, including the table from 1 January 2025, the footnote limiting the VIe step to N2 above 2,610 kg reference mass and N3, the derogation list and the correction of LEZ data on the basis of the EC certificate of conformity.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e11"]},"exceptions":[{"text":"The replaced art. 5 § 2, 18° provides a derogation up to and including 31 December 2024 for motor vehicles outside the listed M and N1 categories.","evidenceIds":["e10"]}],"timing":[{"text":"Art. 20, second paragraph replaced: for vehicles excluded from 2025 or later, the transition period ends per vehicle on the day a first infringement is found.","evidenceIds":["e15","e16"]},{"text":"In force on the day of publication in the Belgian Official Gazette (11 July 2022), except art. 13 (replacement of annex 2), which has effect from 1 April 2021.","evidenceIds":["e17","e18","e19"]}],"quantities":[{"text":"Art. 6 as amended: day pass at most 24 times per calendar year from 15 July 2022; fee 20 EUR for categories L1-L7, 50 EUR for N2 and N3, 35 EUR otherwise.","evidenceIds":["e12","e13","e14"]}],"limitations":["Archived Gazette issue of 11 July 2022 (SHA-256 34831179…), extracted from the PDF; the Dutch and French columns are interleaved line by line in the extraction, so quotes are short single-column fragments. The table of art. 5 is in the text layer with each row split over two or three lines; annexes 1 and 2 use an embedded font and are not readable in the text layer (read them as page images; brussels-lez-annex-1-gazette-2022 is a secondary copy of the annex 1 pages).","This is the 2022 amending act as published; the current consolidated text (to 9 July 2026) is covered by separate propositions from the same batch quoting brussels-lez-decree-2018 and its newer copy. Later texts, all archived, changed or were held to affect parts of this regime: the decree of 14 March 2024 (brussels-lez-decree-2024-03-14; among others the L1/L2 petrol cells of the table, one cell of annex 1 and the late purchase of a day pass), the ordinances of 17 October 2024 and 21 March 2025 (brussels-lez-postponement-ordinance-2024-10-17, brussels-lez-ordinance-2025-03-21), Constitutional Court ruling 174/2025 annulling the latter and holding that the 2025 timetable entered into force on 1 January 2025 (constitutional-court-2025-174), and the decree of 17 September 2026 renaming Brussel Fiscaliteit (brussels-lez-amendment-2026-09-17).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-3950e698-c1ff-4ffe-a7b8-105a0e7dbee4

- inputSha256: `baf52425bc81795452fe83c4fa383b6dfaf54e54917ee229d223edf0f0e1db0a`
- dependencyDigests: `{}`
- passages: flemish-lez-amendment-decree-2024-04-26/p-4636eb36b2602903b8cccd3a (cited), flemish-lez-amendment-decree-2024-04-26/p-ac52739bd3a3f411b4e55eb5 (cited), flemish-lez-amendment-decree-2024-04-26/p-69a8bec4e52f5a1823927523 (cited), flemish-lez-amendment-decree-2024-04-26/p-47047d7638a6f757253f78fa (cited), flemish-lez-amendment-decree-2024-04-26/p-0f669f562bac441875b87748 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3950e698-c1ff-4ffe-a7b8-105a0e7dbee4","kind":"amendment","title":"Flemish government decree of 26 April 2024 amending the LEZ decree of 26 February 2016 (Codex Vlaanderen; in force on publication, Codex version date 16 May 2024): art. 1 adds to the always-admitted vehicles of art. 2 § 1, 4° point m) — vehicles not registered in Belgium first used more than thirty years ago, for five years — and point n) — vehicles registered in Belgium under one of the plates of art. 4 § 2 of the ministerial decree of 23 July 2001 if first used more than thirty years ago; art. 2 replaces art. 4 § 1, first paragraph, so that foreign vehicles under m) and all Belgian vehicles under n) must register; its stated motive is to admit oldtimers older than thirty years so that their owners are not fined from 27 April 2024","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-ac52739bd3a3f411b4e55eb5","versionId":"1503778","versionStart":"2024-05-16","quote":"m) de voertuigen die niet in België ingeschreven zijn die sedert meer dan dertig jaar in gebruik zijn genomen. De toegang geldt voor 5 jaar;"},{"id":"e2","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-ac52739bd3a3f411b4e55eb5","versionId":"1503778","versionStart":"2024-05-16","quote":"n) de voertuigen ingeschreven in België onder één van de kentekenplaten bedoeld in artikel 4, § 2 van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, indien ze sedert meer dan dertig jaar in gebruik zijn genomen.\"."},{"id":"e3","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-69a8bec4e52f5a1823927523","versionId":"1503779","versionStart":"2024-05-16","quote":"4° de voertuigen, vermeld in artikel 2, §1, eerste lid, 4°, n), van dit besluit.”."},{"id":"e4","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-69a8bec4e52f5a1823927523","versionId":"1503779","versionStart":"2024-05-16","quote":"1° buitenlandse voertuigen die vallen onder categorie M, N of T en die voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, §1, eerste lid, 1° tot en met 4°, a), en 4°, m), van dit besluit;"},{"id":"e5","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-47047d7638a6f757253f78fa","versionId":"1503780","versionStart":"2024-05-16","quote":"Dit besluit treedt in werking op de datum van de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e6","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-4636eb36b2602903b8cccd3a","versionId":"1503777","quote":"oldtimers die ouder dan dertig jaar zijn, toelaten in de lage-emissiezones in Vlaanderen."},{"id":"e7","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-4636eb36b2602903b8cccd3a","versionId":"1503777","quote":"Om te vermijden dat er boetes uitgeschreven worden aan eigenaars van oldtimers die vanaf 27 april 2024 12 keer per jaar tegen betaling de lage emissiezone kunnen binnenrijden, is een aanpassing van het besluit op korte termijn nodig"},{"id":"e8","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-ac52739bd3a3f411b4e55eb5","versionId":"1503778","versionStart":"2024-05-16","quote":"Aan artikel 2, §1, 4°, van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones, vervangen bij het besluit van de Vlaamse Regering van 22 september 2023, worden een punt m) en n) toegevoegd, die luiden als volgt:"}],"actor":{"text":"The Flemish Government, amending the LEZ implementing decree of 26 February 2016 as amended on 22 September 2023.","evidenceIds":["e8"]},"action":{"text":"Adds points m) and n) to the always-admitted vehicles and widens the registration duty of art. 4 § 1 to them.","evidenceIds":["e8","e1","e2","e3","e4"]},"conditions":[{"text":"Point m): vehicles not registered in Belgium that were first put into use more than thirty years ago; access for five years.","evidenceIds":["e1"]},{"text":"Point n): vehicles registered in Belgium under a plate of art. 4 § 2 of the ministerial decree of 23 July 2001 and first put into use more than thirty years ago.","evidenceIds":["e2"]},{"text":"Registration is required for foreign M, N and T vehicles meeting the access conditions or point m), and for the vehicles of point n).","evidenceIds":["e4","e3"]},{"text":"Stated motive: to admit oldtimers over thirty years old, so that their owners are not fined from 27 April 2024, when the 2023 changes take effect.","evidenceIds":["e6","e7"]}],"timing":[{"text":"In force on the date of publication in the Belgian Official Gazette (Codex version date 16 May 2024).","evidenceIds":["e5"]}],"limitations":["Quoted from the Codex Vlaanderen copy of the Flemish government decree of 26 April 2024 (source flemish-lez-amendment-decree-2024-04-26, Codex document 1039727). The version dates the check prints are Codex's article-version dates; they are the dates the amendments took effect in the consolidated decree, not dates read from a Gazette.","Points m) and n) are kept in the wording in force from 15 December 2025 (lk-cd79b01a-eebc-4ca1-b72f-0ef742478cc3), and art. 4 § 1 as replaced here is lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6. The plates of art. 4 § 2 of the ministerial decree of 23 July 2001 are the plates with index letter 'O' (and reserved plates with an 'Oldtimer' vignette) quoted in lk-cd79b01a-eebc-4ca1-b72f-0ef742478cc3. The publication date in the Gazette was not read; the Council of State gave urgent advice on 26 April 2024 per the preamble. Flie ships no zone criteria (ADR 0035); this is history and context for a company that records LEZ facts per vehicle.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-05-16","evidenceIds":["e5","e1","e2","e4"],"note":"Art. 3 of the Flemish Government Decree of 26 April 2024 puts it in force on the day of its publication in the Belgian Official Gazette; the archived Codex Vlaanderen copy starts all its articles on 16 May 2024. The Gazette page itself is not archived."},"applicationUntil":{"status":"UNKNOWN","note":"This act has no end date. Points m) and n) were restated from 15 December 2025, when the Decree of 28 November 2025 replaced Art. 2 § 1 of the LEZ decree; its Art. 4 § 1 is archived without an end date."},"verifiedOn":"2026-12-25"}}
```

## lk-5d99b653-7e2e-4689-853a-4a6dd345296f

- inputSha256: `9b922d180bbf91eb254a55c631afc6ad4cdf34301640c241c8c0acadb611828b`
- dependencyDigests: `{}`
- passages: flemish-lez-amendment-decree-2019-09-06/p-ba1a447448efb2f95f1208a1 (cited), flemish-lez-amendment-decree-2019-09-06/p-66cedbf30007429a51cd0639 (cited), flemish-lez-amendment-decree-2019-09-06/p-458f0fd5ef659b473d39ce57 (cited), flemish-lez-amendment-decree-2019-09-06/p-f9d7bbacd636fb4df66f7147 (cited), flemish-lez-amendment-decree-2019-09-06/p-f4ed3d947f606081100234e8 (cited), flemish-lez-amendment-decree-2019-09-06/p-29015e9c2464068b8e20f4fe (context), flemish-lez-amendment-decree-2019-09-06/p-ecd7a95b5786e8fed007a010 (context), flemish-lez-amendment-decree-2019-09-06/p-9549e4d5632fe24532f1c6d8 (cited), flemish-lez-amendment-decree-2019-09-06/p-5bf4a26f9af7b1baf8944688 (context), flemish-lez-amendment-decree-2019-09-06/p-73ecc533f7004dbc81b0469b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5d99b653-7e2e-4689-853a-4a6dd345296f","kind":"amendment","title":"Flemish government decree of 6 September 2019 amending the LEZ decree of 26 February 2016 (Codex Vlaanderen; in force on the first day of the month after ten days from publication, which Codex dates 1 November 2019, except art. 2, in force 1 January 2020): art. 1 replaces the DIV database by the Crossroads Bank for Vehicles and defines the national contact point; art. 2 amends art. 2 as replaced on 31 March 2017 — it adds for category T stage V from 1 January 2028, makes access under exemptions e) and f) last five years instead of until the next change of the criteria and extends f) to vehicles adapted for driving by a person with a disability, redefines the wheelchair lift of h), adds point j) admitting T vehicles under 130 kW until 31 December 2028, treats LPG and bio-ethanol vehicles as petrol, lets an unknown emission norm also be looked up in foreign registers through the national contact point, replaces the T table of § 3 by one for T of 130 kW or more ending with stage V from 1 January 2019, replaces the 24-hour limit of § 5 by 'the day' after entering, adds stage V to the definitions and repeals the wheelchair-lift definition; art. 3 replaces art. 4 on registration (foreign M, N and T vehicles meeting the criteria, vehicles under exemptions e), f) and h) not meeting them, T under 130 kW until 2028; registration at the latest the day after entering)","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"In artikel 2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017, worden de volgende wijzigingen aangebracht:"},{"id":"e2","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"\"d) vanaf 1 januari 2028: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase V;\";"},{"id":"e3","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"vervangen door de zin \"De toegang geldt voor vijf jaar;\";"},{"id":"e4","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"\"j) tot en met 31 december 2028 de motorvoertuigen van de categorie T met een vermogen lager dan 130kW."},{"id":"e5","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"\"Voor de toepassing van dit besluit worden voertuigen die werken op lpg of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor.\";"},{"id":"e6","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"in paragraaf 3 worden de woorden \"databank van DIV\" vervangen door het woord \"Kruispuntbank\";"},{"id":"e7","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"de woorden \"of als de emissienorm niet is opgenomen in de gegevens uit de buitenlandse kentekenregisters die via het nationaal contactpunt toegankelijk zijn voor het beheer en de handhaving van een LEZ\" ingevoegd;"},{"id":"e8","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"\"6° voor voertuigen van de categorie T met een vermogen gelijk aan of hoger dan 130 kW:"},{"id":"e9","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-458f0fd5ef659b473d39ce57","versionId":"1387014","versionStart":"2020-01-01","quote":"vanaf 1 januari 2019 fase V"},{"id":"e10","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-458f0fd5ef659b473d39ce57","versionId":"1387014","versionStart":"2020-01-01","quote":"in paragraaf 5 wordt de zinsnede \"24 uur\" vervangen door de woorden \"de dag\" en worden de woorden \"databank van DIV\" vervangen door het woord \"Kruispuntbank\";"},{"id":"e11","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-458f0fd5ef659b473d39ce57","versionId":"1387014","versionStart":"2020-01-01","quote":"in paragraaf 6, 1°, wordt de zinsnede \"en IV\" vervangen door de zinsnede \", IV en V\";"},{"id":"e12","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-458f0fd5ef659b473d39ce57","versionId":"1387014","versionStart":"2020-01-01","quote":"in paragraaf 6 wordt punt 8° opgeheven."},{"id":"e13","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-f9d7bbacd636fb4df66f7147","versionId":"1387015","versionStart":"2019-11-01","quote":"Artikel 4 van hetzelfde besluit wordt vervangen door wat volgt:"},{"id":"e14","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-f9d7bbacd636fb4df66f7147","versionId":"1387015","versionStart":"2019-11-01","quote":"buitenlandse voertuigen die vallen onder categorie M, N of T en die voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, § 1, eerste lid, 1° tot en met 4°, a), van dit besluit;"},{"id":"e15","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-f9d7bbacd636fb4df66f7147","versionId":"1387015","versionStart":"2019-11-01","quote":"3° tot en met 31 december 2028 voor de voertuigen van categorie T met een vermogen lager dan 130 kW die niet voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, § 1, eerste lid, 3°, b) tot en met d), van dit besluit."},{"id":"e16","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-f4ed3d947f606081100234e8","versionId":"1387015","versionStart":"2019-11-01","quote":"De registratie moet plaatsvinden uiterlijk de dag nadat het voertuig de LEZ heeft betreden."},{"id":"e17","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-9549e4d5632fe24532f1c6d8","versionId":"1387018","versionStart":"2019-11-01","quote":"Dit besluit treedt in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van tien dagen, die ingaat op de dag na de bekendmaking ervan in het Belgisch Staatsblad, met uitzondering van artikel 2, dat in werking treedt op 1 januari 2020."},{"id":"e18","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-ba1a447448efb2f95f1208a1","versionId":"1387013","versionStart":"2019-11-01","quote":"\"2° Kruispuntbank: de Kruispuntbank van de voertuigen, vermeld in artikel 4 van de wet van 19 mei 2010 houdende oprichting van de Kruispuntbank van de voertuigen;\";"},{"id":"e19","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"in paragraaf 1, 4°, f), worden tussen de woorden \"personen met een handicap\" en de zinsnede \", waarvoor\" de woorden \"of voor het besturen door een persoon met een handicap\" ingevoegd;"}],"actor":{"text":"The Flemish Government, amending the LEZ implementing decree of 26 February 2016.","evidenceIds":["e1","e13"]},"action":{"text":"Amends art. 1 (Crossroads Bank, national contact point), art. 2 as replaced on 31 March 2017 (§§ 1, 3, 5 and 6) and replaces art. 4 (registration duty).","evidenceIds":["e18","e1","e13"]},"conditions":[{"text":"Category T: stage V required from 1 January 2028 (new point 3°, d)); T vehicles under 130 kW always admitted until 31 December 2028 (new point 4°, j)).","evidenceIds":["e2","e4"]},{"text":"Exemptions e) and f): access lasts five years; f) also covers vehicles adapted for driving by a person with a disability.","evidenceIds":["e3","e19"]},{"text":"LPG and bio-ethanol vehicles are treated as petrol vehicles.","evidenceIds":["e5"]},{"text":"Unknown emission norm: Belgian vehicles are checked in the Crossroads Bank instead of the DIV database; for foreign vehicles the norm also counts as unknown when it is not in the foreign registers reachable through the national contact point; the T table now covers T of 130 kW or more and ends with stage V from 1 January 2019.","evidenceIds":["e6","e7","e8","e9"]},{"text":"Correction of the LEZ database: by 'the day' after entering instead of 24 hours; DIV replaced by the Crossroads Bank.","evidenceIds":["e10"]},{"text":"Definitions: stage V added to the non-road engine stages; point 8° (wheelchair lift) repealed.","evidenceIds":["e11","e12"]},{"text":"New art. 4: registration is mandatory for foreign M, N and T vehicles that meet the access conditions and, until 31 December 2028, for T vehicles under 130 kW not meeting the stage conditions of art. 2 § 1, 3°, b) to d); registration at the latest the day after entering the LEZ.","evidenceIds":["e13","e14","e15","e16"]}],"timing":[{"text":"In force on the first day of the month following ten days after publication in the Belgian Official Gazette, except art. 2 (the changes to art. 2), in force on 1 January 2020.","evidenceIds":["e17"]}],"limitations":["Quoted from the Codex Vlaanderen copy of the Flemish government decree of 6 September 2019 (Gazette 3 October 2019, numac 2019014794) (source flemish-lez-amendment-decree-2019-09-06, Codex document 1032307). The version dates the check prints are Codex's article-version dates; they are the dates the amendments took effect in the consolidated decree, not dates read from a Gazette.","The date 1 November 2019 for the articles other than art. 2 is Codex's version date (passage dates printed by the check), consistent with publication on 3 October 2019 as recorded in docs/legal-sources.md; the Gazette itself was not read.","Art. 2 did not change art. 2 § 1, 2° (the M and N stages of the 2017 wording) or § 1, 3°, a) to c); those stood until the decree of 22 September 2023 (lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3) replaced § 1 from 27 April 2024. The cross-reference to art. 2 § 1, 3°, b) to d) in the new art. 4 § 1, 3° fitted the 2019 text, where 3° had points a) to d); it was kept in 2023 and 2024 and no longer fits since the decree of 28 November 2025 left 3° with points a) and b) (see lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6).","Arts. 4 and 5 (LEZ supervisors, immediate collection and consignation, art. 7 of the decree of 26 February 2016) are not claimed here. Flie ships no zone criteria (ADR 0035); this is history and context for a company that records LEZ facts per vehicle.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3

- inputSha256: `d2419bb2463eb623bba4a5481f2852db22d2421116906a1d5ad723b5e3695274`
- dependencyDigests: `{}`
- passages: flemish-lez-amendment-decree-2023-09-22/p-d91f2a45902e61af10c23c9e (cited), flemish-lez-amendment-decree-2023-09-22/p-77edff6124651ccc0d87333c (cited), flemish-lez-amendment-decree-2023-09-22/p-f0aae65fc568aab35e5e7188 (context), flemish-lez-amendment-decree-2023-09-22/p-7bbc98139f770ebf4aef1ca9 (cited), flemish-lez-amendment-decree-2023-09-22/p-8f2a730ac4abe21fe8f43196 (context), flemish-lez-amendment-decree-2023-09-22/p-a6683353b441e3e9125e7149 (cited), flemish-lez-amendment-decree-2023-09-22/p-4e617b78d7d23bcba0e9f679 (cited), flemish-lez-amendment-decree-2023-09-22/p-6be11df4baecf4b4f56119f9 (context), flemish-lez-amendment-decree-2023-09-22/p-a054d158df4241ca25d91d1a (cited), flemish-lez-amendment-decree-2023-09-22/p-21b3c77baf83c0c2aa412be5 (context), flemish-lez-amendment-decree-2024-04-26/p-4636eb36b2602903b8cccd3a (cited), flemish-lez-amendment-decree-2024-04-26/p-ac52739bd3a3f411b4e55eb5 (context), flemish-lez-amendment-decree-2023-09-22/p-4a459a5e3a5756247c528e22 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3","kind":"amendment","title":"Flemish government decree of 22 September 2023 amending the LEZ decree of 26 February 2016 (Codex Vlaanderen; in force six months after publication, on 27 April 2024): art. 1 adds definitions, among them the LEZ day pass (a paid permission for one vehicle on the calendar day bought until 6.00 the next day); art. 2 replaces art. 2 § 1 as a whole (the 2017 access stages and always-admitted list, see lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036), replaces the § 3 table for N2 vehicles up to 2610 kg, adds to § 5 that municipalities may impose regularisation conditions on late registration, and replaces the definitions of § 6; art. 3 replaces art. 3 (municipal conditions: individual permits for at most one year, renewable, for listed vehicle groups, and a day pass on at most twelve days a year for any vehicle); art. 4 extends the registration duty of art. 4 § 1, 2° to the vehicles of points g) and j) of art. 2 § 1, 4° (when they do not meet the access conditions) and extends the T under 130 kW date to 31 December 2030; its stated motives include no longer exempting plug-in hybrids, meeting Council of State judgment no. 252.839 of 1 February 2022 and clarifying the next stages","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"In artikel 2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017 en gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2019, worden de volgende wijzigingen aangebracht:"},{"id":"e2","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"1° paragraaf 1 wordt vervangen door wat volgt:"},{"id":"e3","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-7bbc98139f770ebf4aef1ca9","versionId":"1485901","versionStart":"2024-04-27","quote":"2° in paragraaf 3, 4°, wordt de tabel vervangen door wat volgt:"},{"id":"e4","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-7bbc98139f770ebf4aef1ca9","versionId":"1485901","versionStart":"2024-04-27","quote":"“Bij laattijdige registratie kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.”;"},{"id":"e5","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-7bbc98139f770ebf4aef1ca9","versionId":"1485901","versionStart":"2024-04-27","quote":"4° paragraaf 6 wordt vervangen door wat volgt:"},{"id":"e6","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a6683353b441e3e9125e7149","versionId":"1485902","versionStart":"2024-04-27","quote":"Artikel 3 van hetzelfde besluit wordt vervangen door wat volgt:"},{"id":"e7","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-4e617b78d7d23bcba0e9f679","versionId":"1485903","versionStart":"2024-04-27","quote":"in punt 3° wordt de zinsnede “tot en met 31 december 2028” vervangen door de zinsnede “tot en met 31 december 2030”."},{"id":"e8","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a054d158df4241ca25d91d1a","versionId":"1485905","versionStart":"2024-04-27","quote":"Dit besluit treedt in werking 6 maanden na de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e9","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-4636eb36b2602903b8cccd3a","versionId":"1503777","quote":"omdat op 27 april 2024 de wijzigingen aan het LEZ-besluit in werking treden"},{"id":"e10","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-4a459a5e3a5756247c528e22","versionId":"1485899","quote":"Net zoals voor de verkeersbelastingen wordt ervoor gekozen plug-in hybride wagens niet langer vrij te stellen, maar deze voertuigen net als de andere voertuigen te behandelen op basis van hun euronorm."},{"id":"e11","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-4a459a5e3a5756247c528e22","versionId":"1485899","quote":"Er moet tegemoet gekomen worden aan het arrest van de Raad van State dd. 1 februari 2022 (arrest nr. 252.839)."},{"id":"e12","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-4a459a5e3a5756247c528e22","versionId":"1485899","quote":"Het is nodig om duidelijkheid te geven over de volgende fasen voor wat betreft de toegang van voertuigen tot de LEZ."},{"id":"e13","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-d91f2a45902e61af10c23c9e","versionId":"1485900","versionStart":"2024-04-27","quote":"13° LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig toegang verschaft tot de lage emissiezone en enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien;”."},{"id":"e14","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a6683353b441e3e9125e7149","versionId":"1485902","versionStart":"2024-04-27","quote":"3° onverminderd punt 2° kan aan alle voertuigen op maximaal twaalf dagen per jaar een LEZ-dagpas toegekend worden."},{"id":"e15","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a6683353b441e3e9125e7149","versionId":"1485902","versionStart":"2024-04-27","quote":"2° een individuele toelating voor een voertuig wordt altijd in de tijd beperkt tot maximaal één jaar en is hernieuwbaar en kan worden verleend aan de volgende categorieën van voertuigen:"},{"id":"e16","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-4e617b78d7d23bcba0e9f679","versionId":"1485903","versionStart":"2024-04-27","quote":"in punt 2° wordt de zinsnede “artikel 2, §1, eerste lid, 4°, e), f) en h)” vervangen door de zinsnede “artikel 2, §1, eerste lid, 4°, e), f), g), h) en j)”;"},{"id":"e17","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-4a459a5e3a5756247c528e22","versionId":"1485899","quote":"Anderzijds worden de afwijkingsmogelijkheden voor bussen met een verlaagde instap geschrapt omdat deze afwijking oneigenlijk gebruikt wordt."}],"actor":{"text":"The Flemish Government, amending the LEZ implementing decree of 26 February 2016.","evidenceIds":["e1","e6"]},"action":{"text":"Replaces art. 2 § 1 and § 6 and art. 3, amends art. 2 §§ 3 and 5 and art. 4 § 1, and adds definitions to art. 1.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e16","e13"]},"conditions":[{"text":"New definition: a LEZ day pass is a paid permission for one specific motor vehicle, valid only on the calendar day bought until 6.00 the next calendar day; under the new art. 3 any vehicle may get a day pass on at most twelve days a year.","evidenceIds":["e13","e14"]},{"text":"New art. 3: an individual permit is always limited to at most one year, renewable, and may be granted to listed vehicle groups.","evidenceIds":["e15"]},{"text":"Late registration: municipalities may impose additional regularisation conditions (added to art. 2 § 5).","evidenceIds":["e4"]},{"text":"Registration duty (art. 4 § 1): the vehicles of points g) and j) of art. 2 § 1, 4° are added to point 2° (vehicles that must register when they do not meet the access conditions); the date in point 3° (T under 130 kW) moves from 31 December 2028 to 31 December 2030.","evidenceIds":["e16","e7"]},{"text":"Stated motives: plug-in hybrids are no longer exempt but judged on their Euro norm, as for road taxes; the decree meets Council of State judgment no. 252.839 of 1 February 2022; it clarifies the next access stages; the derogation for low-floor buses is removed because it was misused.","evidenceIds":["e10","e11","e12","e17"]}],"timing":[{"text":"In force six months after publication in the Belgian Official Gazette; the preamble of the decree of 26 April 2024 states that the changes take effect on 27 April 2024, which is also Codex's version date.","evidenceIds":["e8","e9"]}],"limitations":["Quoted from the Codex Vlaanderen copy of the Flemish government decree of 22 September 2023 (source flemish-lez-amendment-decree-2023-09-22, Codex document 1038882). The version dates the check prints are Codex's article-version dates; they are the dates the amendments took effect in the consolidated decree, not dates read from a Gazette.","The decree of 22 September 2023 was in force from 27 April 2024 until the decree of 28 November 2025 (in force 15 December 2025) replaced art. 2 § 1 and art. 3 again (lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223); its § 3, § 5 and § 6 changes and the art. 1 definitions remain in the consolidated text. The judgment of the Council of State it refers to was not read.","Art. 5 of the decree (municipalities confirm the start of the new conditions under art. 3 § 2 of the LEZ decree of 27 November 2015) was read but not claimed; its effect on a municipal regulation was not verified. Flie ships no zone criteria (ADR 0035); this is history and context for a company that records LEZ facts per vehicle.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-87dcd732-4c20-456a-a0dc-d63b93e96314

- inputSha256: `1866a24690a816fca481befd57217677ca761a1ae89f455963046ea4f513996d`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2024-03-14/p-dae1a769b48a1d947ffd58bf (context), brussels-lez-decree-2024-03-14/p-c13bde9c0a7aff6b697be2ae (cited), brussels-lez-decree-2024-03-14/p-1ded4343fc036942bf8fe52d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-87dcd732-4c20-456a-a0dc-d63b93e96314","kind":"amendment","title":"Brussels LEZ annex correction for specified heavy vehicle category","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-c13bde9c0a7aff6b697be2ae","quote":"Voertuigen van categorie M3, N3 of N2 waarvan de referentiemassa meer dan 2.610 kg bedraagt"},{"id":"e2","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-c13bde9c0a7aff6b697be2ae","quote":"in de laatste rij, tweede kolom, worden de woorden \"Euro Ve\" vervangen door de woorden \"Euro VIe\"."}],"actor":{"text":"Regulatory amendment of the LEZ annex for the specified vehicle categories.","evidenceIds":["e1","e2"]},"action":{"text":"Replace Euro Ve with Euro VIe in the last row, second column of the specified table.","evidenceIds":["e2"]},"conditions":[{"text":"Table point 5 for categories M3, N3 or N2 with reference mass exceeding 2,610 kg.","evidenceIds":["e1"]}],"quantities":[{"text":"Reference mass threshold exceeds 2,610 kg.","evidenceIds":["e1"]}],"limitations":["Research package rq-0b68fdb1c90f27f68e4a88e850abf430; archived Brussels decree of 14 March 2024, NUMAC 2024002730, amending the LEZ decree of 25 January 2018. Verify authentic publication, current consolidated wording, later amendments and applicable exceptions before using this proposition.","No executable rule. Empty collections do not imply absence.","Do not infer a general admission criterion from a single table cell. Inspect full annex, row/column semantics, effective period, later amendments and actual vehicle classification."]}
```

## lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036

- inputSha256: `3bd98c2edc7a9dfbcccc914cf9fa6c520b1b9a731416047cc3fc65339b69a1af`
- dependencyDigests: `{}`
- passages: flemish-lez-amendment-decree-2023-09-22/p-d91f2a45902e61af10c23c9e (context), flemish-lez-amendment-decree-2023-09-22/p-77edff6124651ccc0d87333c (cited), flemish-lez-amendment-decree-2023-09-22/p-f0aae65fc568aab35e5e7188 (cited), flemish-lez-amendment-decree-2023-09-22/p-7bbc98139f770ebf4aef1ca9 (cited), flemish-lez-amendment-decree-2023-09-22/p-8f2a730ac4abe21fe8f43196 (context), flemish-lez-government-decree-2025-11-28/p-892dacde8be074035ca6b403 (context), flemish-lez-government-decree-2025-11-28/p-b6f2c08f8db2b3ab8b7bdbf2 (cited), flemish-lez-government-decree-2025-11-28/p-a354e8a9fef68c3e5fc882bc (context), flemish-lez-government-decree-2025-11-28/p-5eb532cb5c7e17e243841078 (context), flemish-lez-government-decree-2025-11-28/p-b310428ff76e687f962ed399 (cited), flemish-lez-government-decree-2025-11-28/p-5b76479122165e8deabba71e (context), flemish-lez-amendment-decree-2023-09-22/p-6be11df4baecf4b4f56119f9 (context), flemish-lez-amendment-decree-2023-09-22/p-a054d158df4241ca25d91d1a (cited), flemish-lez-amendment-decree-2023-09-22/p-21b3c77baf83c0c2aa412be5 (context), flemish-lez-amendment-decree-2024-04-26/p-4636eb36b2602903b8cccd3a (cited), flemish-lez-amendment-decree-2024-04-26/p-ac52739bd3a3f411b4e55eb5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036","kind":"threshold","title":"Flemish low-emission zones, access stages under the 2023 wording (government decree of 26 February 2016, art. 2 § 1 as replaced by the decree of 22 September 2023; historical wording, applicable from 27 April 2024 to 14 December 2025): for M and N vehicles diesel Euro 5/V or petrol and natural gas Euro 2/II from 1 January 2020 to 31 December 2025, then diesel Euro 6/VI or petrol and gas Euro 3/III in 2026 and 2027 (in 2027 for listed M classes and N), diesel Euro 6d (M1, M2 class III or B, N) or Euro VI (buses and coaches of class III or B, N) and petrol or gas Euro 4 from 2028 to 2030, stricter steps from 2031 to 2034 and Euro VIe for heavy buses, N2 and N3 from 2035; for T vehicles stage IIIb until 31 December 2025, stage IV from 2026 and stage V from 2028; always admitted: electric and hydrogen vehicles (plug-in hybrids no longer), mobile cranes under art. 1 § 2, 74 of the royal decree of 15 March 1968, T under 130 kW until 31 December 2030 and other listed groups; LPG, natural gas and bio-ethanol count as petrol and hybrids are judged on their combustion engine; the decree of 28 November 2025 replaced § 1 again from 15 December 2025, keeping only the stages to 2019 and from 1 January 2020, so none of the stages from 2026 ever applied","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"1° paragraaf 1 wordt vervangen door wat volgt:"},{"id":"e2","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"b) vanaf 1 januari 2020 tot en met 31 december 2025: een van de volgende soorten motorvoertuigen:"},{"id":"e3","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"c) vanaf 1 januari 2026 tot en met 31 december 2026: een van de volgende soorten motorvoertuigen:"},{"id":"e4","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"1) motorvoertuigen van de categorie M en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm VI of 6;"},{"id":"e5","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"2) motorvoertuigen van de categorie M en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm III of 3;"},{"id":"e6","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"e) vanaf 1 januari 2028 tot en met 31 december 2030: een van de volgende soorten motorvoertuigen:"},{"id":"e7","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"1) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm 6d;"},{"id":"e8","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"f) vanaf 1 januari 2031 tot en met 31 december 2034: een van de volgende soorten motorvoertuigen:"},{"id":"e9","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"g) vanaf 1 januari 2035: motorvoertuigen van de categorie M2, klasse III of klasse B, de categorie M3, klasse III of klasse B, de categorie N2 en de categorie N3 waarvan de benzine-, aardgas- of dieselmotor ten minste voldoet aan Euronorm VIe;"},{"id":"e10","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"b) vanaf 1 januari 2020 tot en met 31 december 2025: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIb;"},{"id":"e11","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"c) vanaf 1 januari 2026: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IV;"},{"id":"e12","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"d) vanaf 1 januari 2028: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase V;"},{"id":"e13","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"a) elektrische voertuigen of door waterstof aangedreven voertuigen;"},{"id":"e14","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-7bbc98139f770ebf4aef1ca9","versionId":"1485901","versionStart":"2024-04-27","quote":"k) mobiele kranen als vermeld in artikel 1, §2, 74, van het koninklijk besluit van 15 maart 1968;"},{"id":"e15","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-7bbc98139f770ebf4aef1ca9","versionId":"1485901","versionStart":"2024-04-27","quote":"l) tot en met 31 december 2030: de motorvoertuigen van de categorie T met een vermogen lager dan 130kW."},{"id":"e16","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-7bbc98139f770ebf4aef1ca9","versionId":"1485901","versionStart":"2024-04-27","quote":"Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen toegang op basis van hun verbrandingsmotor.”"},{"id":"e17","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"d) vanaf 1 januari 2027 tot en met 31 december 2027: een van de volgende soorten motorvoertuigen:"},{"id":"e18","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"2) motorvoertuigen van de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm VI;"},{"id":"e19","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b6f2c08f8db2b3ab8b7bdbf2","versionId":"1535065","versionStart":"2025-12-15","quote":"wordt paragraaf 1 vervangen door wat volgt:"},{"id":"e20","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b6f2c08f8db2b3ab8b7bdbf2","versionId":"1535065","versionStart":"2025-12-15","quote":"b) vanaf 1 januari 2020:"},{"id":"e21","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b310428ff76e687f962ed399","versionId":"1535068","versionStart":"2025-12-15","quote":"Dit besluit treedt in werking op 15 december 2025."},{"id":"e22","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a054d158df4241ca25d91d1a","versionId":"1485905","versionStart":"2024-04-27","quote":"Dit besluit treedt in werking 6 maanden na de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e23","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-4636eb36b2602903b8cccd3a","versionId":"1503777","quote":"omdat op 27 april 2024 de wijzigingen aan het LEZ-besluit in werking treden"}],"actor":{"text":"Holder or driver of a motor vehicle of category M, N or T entering a Flemish LEZ.","evidenceIds":["e1","e2"]},"action":{"text":"Under the 2023 wording, the vehicle was admitted only if it met the Euro norm or emission stage set for its category, fuel and period, unless always admitted.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"conditions":[{"text":"M and N, 2026: diesel at least Euro VI or 6, petrol or natural gas at least Euro III or 3; 2027: the same for M1, M2 and M3 of class III or B and N.","evidenceIds":["e3","e4","e5","e17"]},{"text":"M and N, 2028 to 2030: diesel at least Euro 6d for M1, M2 class III or B and N, or Euro VI for M2 and M3 of class III or B and N; petrol or gas at least Euro 4.","evidenceIds":["e6","e7","e18"]},{"text":"From 2031 to 2034 further steps; from 1 January 2035 Euro VIe for M2 and M3 of class III or B, N2 and N3.","evidenceIds":["e8","e9"]},{"text":"Category T: stage IIIb until 31 December 2025, stage IV from 1 January 2026, stage V from 1 January 2028.","evidenceIds":["e10","e11","e12"]},{"text":"LPG, natural gas and bio-ethanol vehicles count as petrol; hybrids are admitted on the basis of their combustion engine.","evidenceIds":["e16"]}],"exceptions":[{"text":"Always admitted, among others: electric and hydrogen vehicles (plug-in hybrids are no longer in the list), mobile cranes under art. 1 § 2, 74 of the royal decree of 15 March 1968, and T vehicles under 130 kW until 31 December 2030.","evidenceIds":["e13","e14","e15"]}],"timing":[{"text":"This wording applied from 27 April 2024 (six months after publication; date stated in the preamble of the decree of 26 April 2024).","evidenceIds":["e22","e23"]},{"text":"The decree of 28 November 2025 replaced § 1 from 15 December 2025; for M and N it keeps only the 2016-2019 stage and the stage 'from 1 January 2020' without end date, so the stages from 1 January 2026 of the 2023 wording never took effect.","evidenceIds":["e19","e20","e21"]}],"limitations":["Quoted from the Codex Vlaanderen copy of the Flemish government decree of 22 September 2023 (source flemish-lez-amendment-decree-2023-09-22, Codex document 1038882). The version dates the check prints are Codex's article-version dates; they are the dates the amendments took effect in the consolidated decree, not dates read from a Gazette.","Only some rows of the 2023 § 1 are quoted; points 2°, d) and f) list further vehicle classes, and points b) to j) of 4° the social and disability exemptions (now in lk-cd79b01a-eebc-4ca1-b72f-0ef742478cc3 in their 2025 wording). The wording in force from 15 December 2025 is lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a; the 2017 wording it replaced is lk-e0d92153-7351-4c90-af85-44b80950ee16 (M and N), lk-bffff4e5-fd40-4d86-8b02-deca459886f3 (T) and lk-676dac31-6049-4efc-8015-6664d1c266d2 (always admitted). The amending decree itself is lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3.","A pending annulment action against the decree of 28 November 2025 is recorded in Codex metadata (see lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223); what an annulment would mean for the 2023 stages was not examined. Municipal regulations (Ghent, Antwerp) may have announced dates based on the 2023 wording; they were not read here. Flie ships no zone criteria (ADR 0035); this is history and context for a company that records LEZ facts per vehicle.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40

- inputSha256: `1bdba60687320345c977c9a9d58de56c6ddeae03d9ec4dcc14569f9966f08df0`
- dependencyDigests: `{}`
- passages: constitutional-court-2025-115/p-b9604698bf1afeaacebbe95b (cited), constitutional-court-2025-115/p-ef1129257c2a4cb844ac767e (cited), constitutional-court-2025-115/p-1abbf3ac6e8423684d63b527 (context), constitutional-court-2025-115/p-74414279c0b51514fc5b119a (cited), constitutional-court-2025-115/p-b9806dd2968d24968255078b (context), constitutional-court-2025-115/p-ae0af05f60a9316e567e5e1f (context), constitutional-court-2025-115/p-848737e7de9143a25a85f6f6 (cited), constitutional-court-2025-115/p-ba5eb31563d4e1dd9f135686 (context), constitutional-court-2025-115/p-0044d4165e5e12f33d3c25f9 (context), constitutional-court-2025-115/p-2a0cea71dfd73dce31d2a3d0 (context), constitutional-court-2025-115/p-fa947e697992a8e8dd648408 (cited), constitutional-court-2025-115/p-960652c733b00668b10c3222 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40","kind":"reference","title":"Constitutional Court ruling 115/2025 of 11 September 2025: the Court suspended the Brussels ordinance of 21 March 2025 that re-admitted certain vehicles to the low-emission zone until 31 December 2026, finding the plea under article 23 of the Constitution serious; it describes the 2025 timetable in force since 1 January 2025 (M1, N1 and M2 diesel at least Euro 6; M3, N2 and N3 diesel at least Euro VI; petrol, LPG and CNG at least Euro 3 or Euro III)","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"constitutional-court-2025-115","passageId":"p-ef1129257c2a4cb844ac767e","quote":"schorst de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025 « tot\nwijziging van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht,\nKlimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in de lage-emissiezone\ntot 31 december 2026 »."},{"id":"e2","sourceId":"constitutional-court-2025-115","passageId":"p-ef1129257c2a4cb844ac767e","quote":"Grondwettelijk Hof, op 11 september 2025."},{"id":"e3","sourceId":"constitutional-court-2025-115","passageId":"p-74414279c0b51514fc5b119a","quote":"omvat dat is vastgesteld in de tabel van artikel 5, § 1, 3°, die in werking is getreden op 1 januari\n2025. Dat tijdschema voorziet erin dat enkel de volgende categorieën van voertuigen in de lage-\nemissiezone zijn toegelaten : M1, N1-I, N1-II, N1-III en M2 (Diesel minimum Euro 6, Benzine,\nLPG, CNG minimum Euro 3); M3 van klasse I, II, en A, M3 van klasse III en B, N2 en N3\n(Diesel minimum Euro VI, Benzine, LPG, CNG minimum Euro III); L1, L2 (Benzine, LPG,\nCNG minimum Euro 5); L3, L4 en L5 (Benzine, LPG, CNG minimum Euro 3)."},{"id":"e4","sourceId":"constitutional-court-2025-115","passageId":"p-74414279c0b51514fc5b119a","quote":"B.9.2. Met de bestreden ordonnantie worden bepaalde voertuigen die niet in de lage-\nemissiezone mochten rondrijden op 1 januari 2025, opnieuw tot die zone toegelaten, met\nterugwerkende kracht tot die datum, tot 31 december 2026."},{"id":"e5","sourceId":"constitutional-court-2025-115","passageId":"p-74414279c0b51514fc5b119a","quote":"kan die inwerkingtreding niet worden betwist, niettegenstaande de bedoeling waarop de\nordonnantie van 17 oktober 2024 steunt en het feit dat de administratie feitelijk de verkeerde\nwetgeving heeft toegepast. De zin van een wetsbepaling kan immers niet worden omgebogen\ndoor verklaringen die aan de aanneming ervan zijn voorafgegaan, te laten voorgaan op de\nduidelijke tekst van die bepaling."},{"id":"e6","sourceId":"constitutional-court-2025-115","passageId":"p-848737e7de9143a25a85f6f6","quote":"- de middelen die worden aangevoerd moeten ernstig zijn;\n- de onmiddellijke uitvoering van de bestreden maatregel moet een moeilijk te herstellen\nernstig nadeel kunnen berokkenen."},{"id":"e7","sourceId":"constitutional-court-2025-115","passageId":"p-b9604698bf1afeaacebbe95b","quote":"dient het middel dat is afgeleid uit de schending\nvan artikel 23 van de Grondwet als ernstig te worden beschouwd"},{"id":"e8","sourceId":"constitutional-court-2025-115","passageId":"p-fa947e697992a8e8dd648408","quote":"Zo maken de geplande veranderingen sommige beroepsbeoefenaars, zoals\nthuisverplegers en pakjesbezorgers, en aannemers en ambachtslieden in het algemeen bijzonder\nkwetsbaar."},{"id":"e9","sourceId":"constitutional-court-2025-115","passageId":"p-b9604698bf1afeaacebbe95b","quote":"B.12. Ten aanzien van de specifieke realiteit van het Brusselse Hoofdstedelijke Gewest,\nmet name van de context van het er bestaande drukke wegverkeer, en bij ontstentenis van een\nverplichting tot samenwerking ter zake, kan de omstandigheid dat de andere gewesten het\ntijdschema van hun eigen lage-emissiezones hebben uitgesteld, voorts een aanzienlijke\nachteruitgang van het beschermingsniveau van het recht op gezondheid en van het recht op een\ngezond leefmilieu op zich niet verantwoorden."},{"id":"e10","sourceId":"constitutional-court-2025-115","passageId":"p-b9604698bf1afeaacebbe95b","quote":"B.14. Daar is voldaan aan de twee in artikel 20, 1°, van de bijzondere wet van 6 januari"},{"id":"e11","sourceId":"constitutional-court-2025-115","passageId":"p-ef1129257c2a4cb844ac767e","quote":"1989 voorgeschreven grondvoorwaarden om tot de schorsing te kunnen besluiten, dient deze te\nworden bevolen."}],"actor":{"text":"Constitutional Court, on an application to suspend the Brussels ordinance of 21 March 2025; relevant to owners and drivers of vehicles in the Brussels low-emission zone.","evidenceIds":["e1"]},"action":{"text":"Suspends the ordinance of 21 March 2025 that admitted certain vehicles to the low-emission zone until 31 December 2026.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Suspension requires both a serious plea and a risk of serious harm that is difficult to repair; the Court found the plea based on article 23 of the Constitution serious and held both conditions met (B.14).","evidenceIds":["e6","e7","e10","e11"]},{"text":"The Court describes the timetable of the 2018 decree, as replaced by the decree of 30 June 2022 (table of art. 5, § 1, 3°), as having entered into force on 1 January 2025: only M1, N1-I, N1-II, N1-III and M2 with diesel at least Euro 6 or petrol, LPG or CNG at least Euro 3; M3, N2 and N3 with diesel at least Euro VI or petrol, LPG or CNG at least Euro III; and listed L categories are admitted.","evidenceIds":["e3","e5"]},{"text":"The suspended ordinance re-admitted, retroactively from 1 January 2025 until 31 December 2026, vehicles not allowed in the zone on 1 January 2025.","evidenceIds":["e4"]},{"text":"The postponement's justification in the preparatory works named contractors and craftsmen among professionals needing their own vehicle; the Court did not find the other regions' postponements a sufficient justification.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Ruling of 11 September 2025; a suspension is provisional pending the ruling on annulment.","evidenceIds":["e2"]}],"limitations":["Research package rq-20eaa290fc66e91ba120bd26f30d3709 and rq-fed3332268f742cae60f94ae2284ef41 (batch P1-104). Source: Dutch PDF of ruling 115/2025 from the Court's website as archived; case law, not a statutory rule.","Historical: superseded by ruling 174/2025 of 11 December 2025, which annulled the same ordinance; see the successor proposition lk-33a546b7-bec6-41cf-934f-40b783a71a78. The Euro criteria quoted are the Court's summary of the decree table; Flie must take vehicle criteria from the decree itself (REG-a369e077-a654-4e3f-b307-d2831aaaa87f, ADR 0035), not from this judgment. The listed L categories and their limits were not checked against the decree.","Passages describing a minor applicant's health and other applicants' identity were read for the harm condition but deliberately not quoted (no personal data).","Research proposition only; no executable rule and not legal advice. Empty claim collections mean nothing was recorded, not that no further conditions, exceptions or effects exist."]}
```

## lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2

- inputSha256: `8561cae8b94c258a7a714fbd41198090262385817762b5e43fc9c791535536e5`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2024-03-14/p-80e4e4c9ebcd1f962c981f24 (context), brussels-lez-decree-2024-03-14/p-0299c0c237396fbf7972cccb (cited), brussels-lez-decree-2024-03-14/p-dada938609ad70edf55137ef (context), brussels-lez-decree-2024-03-14/p-c13bde9c0a7aff6b697be2ae (context), brussels-lez-decree-2024-03-14/p-1ded4343fc036942bf8fe52d (cited), brussels-lez-decree-2024-03-14/p-ae8186a4b17ef6f709f88d4b (context), brussels-lez-decree-2024-03-14/p-e51683e78c4cf5b158892870 (context), brussels-lez-decree-2024-03-14/p-e503f007db3deec9a824c91f (cited), brussels-lez-decree-2024-03-14/p-0236988158e4bc22d4716474 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2","kind":"deadline","title":"Brussels LEZ day pass purchase and conditional late regularisation","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-0299c0c237396fbf7972cccb","quote":"Elke LEZ-dagpas dient te worden aangeschaft voordat het betrokken voertuig in de lage-emissiezone rijdt."},{"id":"e2","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-0299c0c237396fbf7972cccb","quote":"uiterlijk op de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed."},{"id":"e3","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-0299c0c237396fbf7972cccb","quote":"Indien de bestuurder in de onmogelijkheid was om vooraf een LEZ-dagpas te kopen"},{"id":"e4","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-0299c0c237396fbf7972cccb","quote":"Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse."},{"id":"e5","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-1ded4343fc036942bf8fe52d","quote":"De artikelen 4 en 6, b) treedt in werking op de dag van publicatie in het Belgisch Staatsblad."},{"id":"e6","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-e503f007db3deec9a824c91f","quote":"Publicatie: 26 maart 2024"}],"actor":{"text":"Driver of the vehicle for which a LEZ day pass is required.","evidenceIds":["e1","e3"]},"action":{"text":"Purchase the required day pass before driving into the zone.","evidenceIds":["e1"]},"conditions":[{"text":"If prior purchase was impossible, the amendment allows late purchase.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"If stopped by mobile control, regularise on the spot.","evidenceIds":["e4"]}],"timing":[{"text":"Normally before entry; conditional late purchase by the fifth day following the day of entry.","evidenceIds":["e1","e2","e3"]},{"text":"Article 4 takes effect on publication, indicated as 26 March 2024 in the archive.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-0b68fdb1c90f27f68e4a88e850abf430; archived Brussels decree of 14 March 2024, NUMAC 2024002730, amending the LEZ decree of 25 January 2018. Verify authentic publication, current consolidated wording, later amendments and applicable exceptions before using this proposition.","No executable rule. Empty collections do not imply absence.","Check eligibility, price, yearly pass limits and current payment channels separately. Do not treat the five-day period as an unconditional grace period."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-lez-decree-2015 p-0f550b07b6ea7aeb5c426347 (context by lk-2fb046b9-1a83-4e02-8d54-e3c86deda756)

```text
Dit decreet regelt een gewestaangelegenheid.
```

### flemish-lez-decree-2015 p-c325ce9e30cd4611c43da583 (cited by lk-2fb046b9-1a83-4e02-8d54-e3c86deda756)

```text
§ 1. Een lage-emissiezone is een zone waarin voor de leefbaarheid, in het bijzonder ter beperking van milieu- en gezondheidshinder door een slechte luchtkwaliteit, een selectief toelatingsbeleid voor motorvoertuigen wordt gehanteerd in relatie tot de door die voertuigen veroorzaakte milieuhinder.
```

### flemish-lez-decree-2015 p-223bde785245491726227446 (cited by lk-2fb046b9-1a83-4e02-8d54-e3c86deda756)

```text
§ 2. Een gemeente kan met een gemeentelijk reglement een LEZ invoeren op de gemeente- en de gewestwegen die zich op haar grondgebied bevinden, met uitzondering van de autosnelwegen.
```

### flemish-lez-decree-2015 p-b393dce7e28eb2b98af31678 (cited by lk-2fb046b9-1a83-4e02-8d54-e3c86deda756)

```text
§ 3. Het plaatsen van de verkeersborden betreffende de LEZ, meer bepaald de verkeersborden F 117 en F 118, vermeld in artikel 71.2 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, gebeurt conform de bepalingen van het decreet van 16 mei 2008 betreffende de aanvullende reglementen op het wegverkeer en de plaatsing en bekostiging van de verkeerstekens.
Als de verkeersborden betreffende de LEZ die ingevoerd werd door de gemeente overeenkomstig paragraaf 2 geplaatst moeten worden op een gewestweg, is artikel 4 van het voormelde decreet altijd van toepassing.
```

### flemish-lez-decree-2015 p-d3541c15746e7eaee55773c6 (cited by lk-2fb046b9-1a83-4e02-8d54-e3c86deda756)

```text
§ 1. De Vlaamse Regering bepaalt de motorvoertuigen waarvoor de toegang tot een LEZ zonder meer toegelaten is, met in voorkomend geval een registratie bij een gemeente die een LEZ op haar grondgebied invoert.
De Vlaamse Regering bepaalt de gevallen waarin de registratie, vermeld in het eerste lid, verplicht is.
```

### flemish-lez-decree-2015 p-59f85e62fc8bb49fa3f0fa66 (cited by lk-2fb046b9-1a83-4e02-8d54-e3c86deda756)

```text
§ 2. Voor de motorvoertuigen die niet onder toepassing van paragraaf 1 vallen, onderwerpt de gemeente die op haar grondgebied een LEZ invoert, de toegang tot de LEZ aan een verbod of aan voorwaarden die van dien aard zijn dat zij het gebruik van de LEZ door voertuigen die milieuhinder veroorzaken, afremmen.
De Vlaamse Regering kan nadere regels bepalen met betrekking tot de voorwaarden en het verbod, vermeld in het eerste lid.
```

### flemish-lez-decree-2015 p-5e1bba7fc8ff1b8dcb564f3b (context by lk-2fb046b9-1a83-4e02-8d54-e3c86deda756)

```text
Voor de motorvoertuigen, vermeld in artikel 4, § 2, kan een gemeente de toegang tot een LEZ verbinden aan de betaling van een geldsom, daarbij gebruikmakend van de haar beschikbare financieringstechnieken. Deze geldsom komt voor rekening van de titularis van de nummerplaat, van de bestuurder van het betrokken voertuig of in voorkomend geval van de aanvrager van de toegang tot de LEZ. Deze zijn hoofdelijk gehouden tot betaling van de geldsom.
De mogelijkheden tot invordering en handhaving die in dit decreet worden bepaald, sluiten niet uit dat de gemeente in de gevallen, vermeld in het eerste lid, gebruikmaakt van de toepasselijke invorderings- en handhavingsmogelijkheden, zoals onder meer vermeld in artikel 94 van het Gemeentedecreet van 15 juli 2005 en artikel 5 en 6 van het decreet van 30 mei 2008 betreffende de vestiging, de invordering en de geschillenprocedure van provincie- en gemeentebelastingen.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-39c0b730522ee33b08f67242 (context by lk-2fb046b9-1a83-4e02-8d54-e3c86deda756)

```text
De Vlaamse Regering stelt de aanvullende reglementen vast die betrekking hebben op voor het openbaar verkeer openstaande wegen in de domeinbossen en de bosreservaten zoals bedoeld in het bosdecreet van 13 juni 1990, en in de natuurreservaten, het VEN of onderdelen ervan en de speciale beschermingszones of onderdelen ervan zoals bedoeld in het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu.
In afwijking van het eerste lid kan de Vlaamse Regering onder de door haar gestelde voorwaarden de gemeenten eveneens toelaten aanvullende reglementen vast te stellen op de in het eerste lid bedoelde wegen.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-c4b5c293552bad510c250e43 (cited by lk-2fb046b9-1a83-4e02-8d54-e3c86deda756)

```text
De verkeerstekens worden geplaatst door de overheid die het beheer over de weg heeft.
Verkeerstekens op een kruispunt waar wegen van verschillende wegbeheerders samenkomen, worden evenwel geplaatst door de hoogste overheid die één of meer van de samenkomende wegen beheert.
Verkeerstekens die betrekking hebben op de in artikel 6 van dit decreet bedoelde wegen worden door het Vlaamse Gewest geplaatst.
In afwijking van de vorige leden, kan de Vlaamse Regering onder de door haar gestelde voorwaarden de gemeente eveneens toelaten verkeerstekens te plaatsen op provincie- of gewestwegen of de in artikel 6, eerste lid, van dit decreet bedoelde wegen.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-acdcc323c1d8e63d83885564 (context by lk-2fb046b9-1a83-4e02-8d54-e3c86deda756)

```text
Verkeersbelemmeringen worden aangeduid door degene die ze heeft doen ontstaan. Ingeval hij hierin tekortschiet neemt de overheid die het beheer over de weg heeft die verplichting op zich.
Werken in uitvoering op de openbare weg worden aangeduid door degene die de werken uitvoert.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-028d9b04174da38322faa5a4 (context by lk-2fb046b9-1a83-4e02-8d54-e3c86deda756)

```text
Overeenkomstig artikel 15 van de gecoördineerde wetten van 16 maart 1968 betreffende de politie over het wegverkeer worden de verkeerstekens met betrekking tot overwegen en kruisingen met spoorwegen ter hoogte van deze overwegen en kruisingen geplaatst door de exploitant van de spoorweg. Op een afstand van deze overwegen en kruisingen, worden deze verkeerstekens geplaatst door de overheid die het beheer over de weg heeft.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-44f7e9e233a6a0c33e63aefc (cited by lk-2fb046b9-1a83-4e02-8d54-e3c86deda756)

```text
De kosten, verbonden aan het plaatsen, onderhouden en vernieuwen van de verkeerstekens, worden gedragen door de overheid die ze heeft geplaatst.
De kosten van de aanduiding van de verkeersbelemmering die de overheid die het beheer over de weg heeft, heeft gedaan ingeval degene die de hindernis heeft doen ontstaan dit nalaat, worden evenwel door die laatste gedragen.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-0c3ae8d803aed96d20c5818e (context by lk-2fb046b9-1a83-4e02-8d54-e3c86deda756)

```text
De aanvullende reglementen en de locaties van de verkeersborden worden opgenomen in een gegevensbank die beheerd wordt door de overheidsdienst die de Vlaamse Regering heeft aangewezen.
De Vlaamse Regering bepaalt de nadere regels met betrekking tot het beheer, de werking, en de toegang tot de gegevensbank.
```

### flemish-lez-government-decree-2016 p-7ec2adc337ffd1ad0a236fe7 (context by lk-2fb046b9-1a83-4e02-8d54-e3c86deda756)

```text
Aan artikel 2.63 van de Wegcode, ingevoegd bij het koninklijk besluit van 21 juli 2014, wordt de volgende zin toegevoegd:
"Voor het Vlaamse Gewest wordt het selectieve toelatingsbeleid geregeld door het decreet van 27 november 2015 betreffende lage-emissiezones.".
```

### flemish-lez-government-decree-2016 p-73690381e41ae8e949c5f69c (cited by lk-2fb046b9-1a83-4e02-8d54-e3c86deda756)

```text
De volgende regelgevende teksten treden in werking op 1 maart 2016:
1° het decreet van 27 november 2015;
2° dit besluit.
```

### flemish-lez-government-decree-2016 p-f8a1c6741efd42183cf353ef (context by lk-2fb046b9-1a83-4e02-8d54-e3c86deda756)

```text
De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, is belast met de uitvoering van dit besluit.
```

### constitutional-court-2025-174 p-2958b4db38b046a869fd0928 (context by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
die studie zijn er doelgroepen die kunnen worden afgebakend, met dien verstande dat « in het
Brussels Gewest […] 5,7 % van de gedepriveerde huishoudens een auto [bezit] » (ibid., p. 45).
Rekening houdend met hetgeen in B.8.2 is vermeld, kan de aangevoerde hoogdringendheid,
namelijk de zeer korte tijdspanne tussen de verkiezingen van 2024 en de datum van
1 januari 2025, op zich niet volstaan om de ontstentenis van specifieke
begeleidingsmaatregelen te verantwoorden.
Een groot aantal personen kan dus, als gevolg van de bestreden veralgemeende maatregel,
verontreinigende stoffen blijven uitstoten die in de eerste plaats de personen zullen treffen die
de maatregel evenwel beoogt te beschermen. In dat opzicht kan de loutere opeenvolging van
gezondheids-, energie- en inflatiecrisissen niet zulk een onevenredige weerslag van de
doorgevoerde wijziging verantwoorden. Ook de verwijzing naar het draagvlak bij de bevolking
kan geen verantwoording bieden voor een maatregel die afbreuk doet aan de rechten van een
bepaalde bevolkingscategorie.
ECLI:BE:GHCC:2025:ARR.174
22
B.8.4. Rekening houdend met die elementen, kan het argument dat is afgeleid uit de
bescherming van de gezinnen met een laag inkomen, de aanzienlijke achteruitgang van het
beschermingsniveau van het recht op gezondheid en van het recht op een gezond leefmilieu die
de bestreden veralgemeende maatregel met zich meebrengt, niet verantwoorden.
B.9. Ten aanzien van de specifieke realiteit van het Brusselse Hoofdstedelijke Gewest,
```

### constitutional-court-2025-174 p-e6ab5d3f1932a75eddede661 (cited by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
met name van de context van het daar bestaande drukke wegverkeer, en bij ontstentenis van
een verplichting tot samenwerking ter zake, kan de omstandigheid dat de andere gewesten het
tijdschema van hun eigen lage-emissiezones hebben uitgesteld, voorts een aanzienlijke
achteruitgang van het beschermingsniveau van het recht op gezondheid en van het recht op een
gezond leefmilieu niet verantwoorden. Het is overigens niet aangetoond dat het niet uitstellen
van de inwerkingtreding van de fase 2025 van de lage-emissiezone tot een economische
afzondering van het Brusselse Hoofdstedelijke Gewest leidt. Het feit dat er tal van pendelaars
zijn, van wie overigens niet is aangetoond dat hun voertuig door het uitstel wordt getroffen,
doet daaraan geen afbreuk.
B.10. Het enige middel is gegrond.
ECLI:BE:GHCC:2025:ARR.174
23
Om die redenen,
het Hof
vernietigt de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025
« tot wijziging van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht,
Klimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in de lage-emissiezone
tot 31 december 2026 ».
Aldus gewezen in het Frans, het Nederlands en het Duits, overeenkomstig artikel 65 van
de bijzondere wet van 6 januari 1989 op het Grondwettelijk Hof, op 11 december 2025.
```

### constitutional-court-2025-174 p-f8b0173257b0f9dd44e7abae (context by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
De griffier, De voorzitter,
Frank Meersschaut Pierre Nihoul
ECLI:BE:GHCC:2025:ARR.174
```

### constitutional-court-2025-174 p-65a3e5b300cb4a38a3d961ec (context by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
Art. 3. Deze ordonnantie treedt in werking op 1 januari 2025 ».
Niettegenstaande de bewoordingen van de voormelde ordonnantie blijkt uit de lezing van
```

### constitutional-court-2025-174 p-dd1f8558cdecd411b99ba9a9 (cited by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
artikel 3.2.16, § 6, zoals ingevoegd bij die ordonnantie, dat er geen enkele wijziging werd
doorgevoerd voor de voertuigen die vanaf 2025 worden toegelaten en verboden in de lage-
emissiezone.
B.1.5. Met toepassing van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing
zijn de toegangsbeperkingen voor de lage-emissiezone bedoeld in het met het besluit van
30 juni 2022 ingevoerde tijdschema bijgevolg in werking getreden op 1 januari 2025.
B.1.6. De bestreden ordonnantie van het Brusselse Hoofdstedelijke Gewest van
21 maart 2025 « tot wijziging van de ordonnantie van 2 mei 2013 houdende het Brussels
Wetboek van Lucht, Klimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in
de lage-emissiezone tot 31 december 2026 » (hierna : de ordonnantie van 21 maart 2025)
bepaalt :
ECLI:BE:GHCC:2025:ARR.174
13
« Art. 2. In artikel 3.2.16 van de ordonnantie van 2 mei 2013 houdende het Brussels
Wetboek van Lucht, Klimaat en Energiebeheersing wordt paragraaf 6, ingevoegd bij de
ordonnantie van 17 oktober 2024, vervangen als volgt :
‘ § 6. Naast de motorvoertuigen waarvoor de toegang tot de lage-emissiezone na
1 januari 2025 reeds toegelaten is op grond van het besluit van de Brusselse Hoofdstedelijke
Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone, zijn
toegelaten om toegang te hebben tot de lage-emissiezone tot en met 31 december 2026 :
```

### constitutional-court-2025-174 p-395aca3b886c5ccf844cb3b5 (cited by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
1° de motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II,
Klasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II en N1-III, indien ze een
dieselmotor hebben die ten minste voldoet aan euronorm V of 5, 5a of 5b, of een benzine- of
aardgasmotor hebben die ten minste voldoet aan euronorm II of 2;
2° de motorvoertuigen van de categorieën N2, N3, L1, L2, L3, L4, L5, L6 en L7. ’.
```

### constitutional-court-2025-174 p-ee1cc3c310caaa96f0602bce (cited by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
Art. 3. Deze ordonnantie heeft uitwerking met ingang van 1 januari 2025 ».
B.2.1. De parlementaire voorbereiding van de bestreden ordonnantie vermeldt :
« Door de goedkeuring van de ordonnantie van 17 oktober 2024 die ertoe strekt de
uitvoeringsdatum van de volgende fase van de lage-emissiezone (LEZ) vast te stellen op
1 januari 2027, heeft het parlement reeds de wens geuit om de inwerkingtreding van de nieuwe
fase van de lage-emissiezone uit te stellen.
Deze ordonnantie voegde met name een zesde paragraaf toe aan artikel 3.2.16 van het
BWLKE [Brussels Wetboek van Lucht, Klimaat en Energiebeheersing], die tot doel had om de
inwerkingtreding van de volgende fase van de LEZ uit te stellen van 1 januari 2025 naar
1 januari 2027.
Het is evenwel gebleken dat deze nieuwe zesde paragraaf van artikel 3.2.16 van het
BWLKE die intentie, vanuit juridisch oogpunt, niet duidelijk genoeg vertaalde.
Om alle twijfels of interpretaties met betrekking tot het uitstel van de volgende fase van de
LEZ te voorkomen en om de in de pers aangekondigde gerechtelijke betwistingen hieromtrent
te voorkomen, wordt artikel 3.2.16, § 6, van het BWLKE aangepast.
Deze aanpassing zal, met terugwerkende kracht, in werking treden op 1 januari 2025, de
datum van de inwerkingtreding van de ordonnantie van 17 oktober 2024 die ertoe strekt de
uitvoeringsdatum van de volgende fase van de lage-emissiezone (LEZ) vast te stellen op
1 januari 2027.
De wil van de wetgever om de volgende fase van de LEZ uit te stellen werd duidelijk
```

### constitutional-court-2025-174 p-2352f17391c74f369ea3e84b (context by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
uitgedrukt in de voorbereidende werkzaamheden en deze werd ook via de pers aangekondigd
op het moment van de goedkeuring van deze ordonnantie. Het is ook op deze manier dat de
betrokken administraties de ordonnantie hebben geïnterpreteerd. Zij zijn overgegaan tot de
aanpassing van hun communicatie, gedrag en planning. Ook de burgers werden in die zin
geïnformeerd.
ECLI:BE:GHCC:2025:ARR.174
14
Dit voorstel van ordonnantie beoogt dan ook om de rechtszekerheid te garanderen vanaf
1 januari 2025 » (Parl. St., Brussels Hoofdstedelijk Parlement, 2024-2025, A-79/1, p. 2).
B.2.2. In haar advies nr. 77.511/1 van 28 februari 2025 heeft de afdeling wetgeving van
de Raad van State opgemerkt :
« Zelfs wanneer men zich op het standpunt zou stellen dat het relevante tijdstip voor het
beoordelen van de standstill-verplichting zich zou situeren bij de aanname van de ordonnantie
van 17 oktober 2024, mag, anders dan lijkt te worden aangevoerd in de toelichting bij het
voorstel dat daartoe leidde, uit het feit dat de uitgestelde beperkingen nog niet van toepassing
waren, niet worden afgeleid dat er geen achteruitgang in het beschermingsniveau zou kunnen
zijn. Teneinde de inachtneming van de in artikel 23 van de Grondwet vervatte standstill-
verplichting te toetsen, dient rekening te worden gehouden met de eventuele achteruitgang die
zou worden waargenomen tussen het waarborgniveau dat werd geboden door de regelgeving
vóór de wijzigingen en het waarborgniveau dat wordt geboden na diezelfde wijzigingen. Het
```

### constitutional-court-2025-174 p-24597d4f0198aaf6dcc52e61 (context by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
Die rechten omvatten inzonderheid :
[…]
2° het recht op […] bescherming van de gezondheid […];
[…]
4° het recht op de bescherming van een gezond leefmilieu;
[…] ».
B.5.2. Artikel 23 van de Grondwet bepaalt dat ieder het recht heeft om een menswaardig
leven te leiden. Daartoe waarborgen de onderscheiden wetgevers, rekening houdend met de
overeenkomstige plichten, de economische, sociale en culturele rechten, waarvan ze de
voorwaarden voor de uitoefening bepalen. Artikel 23 van de Grondwet bepaalt niet wat die
rechten, waarvan enkel het beginsel wordt uitgedrukt, impliceren, waarbij elke wetgever ermee
is belast die rechten te waarborgen, overeenkomstig het tweede lid van dat artikel, rekening
houdend met de overeenkomstige plichten.
ECLI:BE:GHCC:2025:ARR.174
16
B.5.3. Artikel 23, derde lid, 2° en 4°, van de Grondwet draagt de bevoegde wetgevers op
om het recht op bescherming van de gezondheid en het recht op de bescherming van een gezond
leefmilieu te waarborgen. Ter bescherming van de menselijke gezondheid en het leefmilieu is
het van bijzonder belang dat de uitstoot van schadelijke luchtverontreinigende stoffen wordt
vermeden, voorkomen of verminderd.
```

### constitutional-court-2025-174 p-5bf9fb43b75c349e611280a7 (cited by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
B.5.4. Artikel 23 van de Grondwet bevat een standstill-verplichting die eraan in de weg
staat dat de bevoegde wetgever het beschermingsniveau dat wordt geboden door de van
toepassing zijnde wetgeving, in aanzienlijke mate vermindert zonder redelijke verantwoording.
B.6.1. In tegenstelling tot wat de tussenkomende partij aanvoert, heeft de inwerkingtreding
van de fase 2025 van de lage-emissiezone wel degelijk plaatsgevonden, niettegenstaande de
bedoeling van de ordonnantiegever om ze uit te stellen – waarop de ordonnantie van
17 oktober 2024 steunt ‒, en ofschoon de administratie feitelijk heeft geoordeeld dat de
vooropgestelde deadline was verschoven. De zin van een wetsbepaling kan immers niet worden
omgebogen door verklaringen die aan de aanneming ervan zijn voorafgegaan, te laten voorgaan
op de duidelijke tekst van die bepaling. Bovendien verdwijnt het beschermingsniveau dat wordt
geboden door de van toepassing zijnde wetgeving, in de zin van artikel 23 van de Grondwet,
niet om reden dat die wetgeving bepalingen bevat, zoals de gedoogperiode en de
overgangsperiode, die ertoe strekken de draagwijdte ervan voor een beperkte tijd te verlichten.
B.6.2. Ingevolge de bestreden ordonnantie worden bepaalde voertuigen die niet in de lage-
emissiezone mochten rondrijden op 1 januari 2025, opnieuw tot die zone toegelaten, met
terugwerkende kracht tot die datum, tot 31 december 2026. Het gaat met name om Euro 5-
dieselvoertuigen (ingeschreven tussen 1 januari 2011 en 31 augustus 2015) en Euro 2-benzine-,
LPG- en CNG-voertuigen (ingeschreven tussen 1 januari 1997 en 31 december 2000). Zoals de
Raad van State heeft opgemerkt, vermindert de Brusselse ordonnantiegever, door een dergelijk
uitstel, het beschermingsniveau van het recht op gezondheid en van het recht op een gezond
```

### constitutional-court-2025-174 p-78ce7d1ec3f043a1bcb97167 (context by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
leefmilieu.
B.7.1. De bescherming van het leefmilieu en van de gezondheid vormt een belangrijke
maatschappelijke bekommernis. In dat opzicht passen de normen met betrekking tot de
luchtkwaliteit in een internationale context. Op Europees niveau is de toepasselijke norm de
richtlijn 2008/50/EG van het Europees Parlement en de Raad van 21 mei 2008 « betreffende de
ECLI:BE:GHCC:2025:ARR.174
17
luchtkwaliteit en schonere lucht voor Europa », gewijzigd en vervolgens herschikt bij de
richtlijn (EU) 2024/2881 van het Europees Parlement en de Raad van 23 oktober 2024
« betreffende de luchtkwaliteit en schonere lucht voor Europa (herschikking) » (hierna : de
richtlijn van 23 oktober 2024). De aanhef van die richtlijn vermeldt dat « de Commissie zich
ertoe [heeft] verbonden om de luchtkwaliteit verder te verbeteren en de luchtkwaliteitsnormen
van de Unie beter op de aanbevelingen van de Wereldgezondheidsorganisatie (WHO) af te
stemmen ». De WHO publiceert immers regelmatig richtsnoeren met betrekking tot de
luchtkwaliteit met als hoofddoel « luchtkwaliteitsniveaus voor te leggen die zijn vastgesteld op
basis van gezondheid en uitgedrukt in korte- of langetermijnconcentraties […] en die worden
gegeven voor zes belangrijke luchtverontreinigende stoffen : PM2,5-deeltjes, PM10-deeltjes,
ozon, stikstofdioxide, zwaveldioxide en koolmonoxide » (WHO, Lignes directrices OMS
relatives à la qualité de l’air, Résumé d’orientation, 2021, eigen vertaling).
B.7.2. In het licht van de voormelde doelstellingen beoogt het door het besluit van
```

### constitutional-court-2025-174 p-3dc8d06fbe7c4a8250ad52e9 (context by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
30 juni 2022 ingevoerde tijdschema een blijvende en geleidelijke inspanning op lange termijn.
Overeenkomstig artikel 7bis van de Grondwet dienen de federale Staat, de gemeenschappen en
de gewesten bij de uitoefening van hun respectieve bevoegdheden de doelstellingen van een
duurzame ontwikkeling in haar sociale, economische en milieugebonden aspecten na te streven,
rekening houdend met de solidariteit tussen de generaties. Tijdens de parlementaire
voorbereiding van de herziening van de Grondwet tot invoeging van een titel Ibis en een
```

### constitutional-court-2025-174 p-2a5f9962e09dbc20f88ea347 (cited by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
artikel 7bis betreffende de duurzame ontwikkeling als algemene beleidsdoelstelling, werd erop
gewezen dat onder de vrijwaring van de « milieugebonden aspecten » ook de « opwarming van
het klimaat » moet worden verstaan, « waarvan anderen de gevolgen zullen moeten dragen »
(Parl. St., Senaat, 2005-2006, nr. 3-1778/2, p. 54). Door geruime tijd op voorhand te voorzien
in een dergelijk tijdschema, dat de inspanningen inzake luchtverontreiniging ononderbroken
spreidt, hebben de ordonnantiegever en de Brusselse Hoofdstedelijke Regering rekening
gehouden met de gevolgen van hun beleid voor de toekomstige generaties.
B.7.3. Uit het verslag 2023 met betrekking tot de evaluatie van de lage-emissiezone door
de Brusselse overheid blijkt dat het tijdschema van die zone, in de periode van 2018 tot eind
2023, het mogelijk heeft gemaakt om de uitstoot van stikstofoxides (NOx) met 36 %, de uitstoot
van roet (black carbon) met 65 % en de NO2-concentratie met 30 % te verminderen langs de
drukste wegen. Het verslag vermeldt eveneens een prospectieve studie waarin was voorzien dat
ECLI:BE:GHCC:2025:ARR.174
18
de impact, volgens hetzelfde tijdschema, van 2022 tot 2025, het grootst zou zijn op de wegen
met een hoge verkeersdichtheid.
B.7.4. Bijgevolg betekent het opnieuw toelaten in de lage-emissiezone, gedurende twee
jaar, van voertuigen die tot 28 jaar geleden konden zijn ingeschreven, rekening houdend met
het feit dat de oudere voertuigen eveneens de meest vervuilende voertuigen zijn, een
aanzienlijke achteruitgang van het beschermingsniveau van het recht op gezondheid en van het
```

### constitutional-court-2025-174 p-2645d44cfd0e9fd4825ad150 (context by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
recht op een gezond leefmilieu.
B.7.5. Die achteruitgang is des te aanzienlijker in het licht van het overzicht van de
wetenschappelijke literatuur dat werd opgesteld door de overheidsinstelling Sciensano, waaruit
blijkt dat tal van studies aantonen dat luchtverontreiniging negatieve effecten heeft op de
gezondheid, in het bijzonder voor de categorie van kwetsbare personen waartoe kinderen
behoren (Sciensano, « Determinanten van Gezondheid : Luchtkwaliteit, Health Status Report »,
25 maart 2024, Brussel, België,
https://www.gezondbelgie.be/nl/gezondheidstoestand/determinanten-van-
gezondheid/luchtkwaliteit). Het uitstel van een maatregel tot verbetering van de luchtkwaliteit,
waarvan de doeltreffendheid is erkend, kan, zelfs indien het tot twee jaar wordt beperkt, tot een
aanzienlijke verslechtering leiden van de gezondheidstoestand van de personen die reeds ernstig
lijden onder de luchtverontreiniging en die zich op het betrokken grondgebied bevinden.
B.8.1. Bij ontstentenis van een bijzondere verantwoording in de parlementaire
voorbereiding van de bestreden ordonnantie, dient, zoals daarin wordt aangegeven, te worden
verwezen naar de parlementaire voorbereiding van de ordonnantie van 17 oktober 2024 :
« 2.1. Een inwerkingtreding op 1 januari 2025 is sociaal onrechtvaardig
De huidige regeling voorziet vanaf 1 januari 2025 immers niet in voldoende geschikte
begeleidende maatregelen voor bepaalde gezinnen en mensen die om beroepsredenen hun
wagen nodig blijven hebben.
De bestaande begeleidende maatregelen (Brussel’Airpremie, mobility coach) zijn erop
```

### constitutional-court-2025-174 p-1a0a04a2f338394a190e6b99 (context by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
gericht gezinnen en bedrijven te helpen afstand te doen van hun voertuig en in plaats daarvan
te opteren voor een alternatief vervoermiddel (openbaar vervoer, fiets, deelauto, taxi).
Tot nu toe konden vooral mensen met voldoende middelen zich een auto van de nieuwe
generatie aanschaffen. Het is echter van het allergrootste belang om aandacht te hebben voor
wie niet zonder voertuig kan en het geld niet heeft om het te vervangen.
ECLI:BE:GHCC:2025:ARR.174
19
Bovendien is de aankoop van een voertuig dat voldoet aan de volgende maatstaven van de
LEZ, een zware investering voor tal van gezinnen die door de hoge levensduurte in het gewest
al krap bij kas zitten. De situatie is nog ingewikkelder voor gezinnen die hun wagen nodig
hebben om naar het werk te rijden, en dan in het bijzonder voor de inwoners van de stadsrand
waar de verbindingen met het openbaar vervoer minder goed zijn.
Daardoor kan de volgende fase van de LEZ leiden tot sociale uitsluiting en mensen
economisch kwetsbaar maken, omdat ze niet langer zelf vrij zullen kunnen kiezen hoe ze zich
verplaatsen, maar ze ertoe genoopt zullen zijn hun keuze te laten afhangen van externe en/of
maatschappelijke factoren (voornamelijk sociaal-economisch profiel, leeftijd, handicap,
zorgbehoevendheid en aanwezigheid van kinderen in het gezin, maar ook het algemene
vervoersaanbod, ruimtelijke ordening, werkplek (bijvoorbeeld in de rand), werkuren, financiële
middelen van het gezin, woonkosten en de mate waarin die samenhangen met de
verplaatsingsafstand, gezondheid enzovoort).
```

### constitutional-court-2025-174 p-296fd802d3b3106f5ccc4b7f (cited by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
Gezinnen met een laag inkomen beschikken doorgaans het minst vaak over een
motorvoertuig, maar tegelijk worden net zij het meest getroffen door de inwerkingtreding van
de nieuwe fase, aangezien zij meestal een oud voertuig bezitten en de grootste moeite
ondervinden om het te vervangen.
Door de toegang voor die voertuigen te beperken, zullen bijgevolg op de eerste plaats
gezinnen met een laag inkomen en eenoudergezinnen worden benadeeld die zich geen ander
voertuig kunnen veroorloven.
Er dient op gewezen dat tal van Brusselse gezinnen economisch zwaar hebben geleden
onder de opeenvolgende crisissen van de voorbije jaren (corona- en energiecrisis) en dat de
huidige werkelijkheid er dus anders uitziet dan in 2018.
2.2. Een inwerkingtreding op 1 januari 2025 zal grote economische en maatschappelijke
gevolgen hebben
De hoge aankoopprijs van een nieuw voertuig zou wel eens negatief kunnen doorwegen
voor allerlei werkende mensen die een eigen voertuig nodig hebben om hun beroep te kunnen
uitoefenen. Zo maken de geplande veranderingen sommige beroepsbeoefenaars, zoals
thuisverplegers en pakjesbezorgers, en aannemers en ambachtslieden in het algemeen bijzonder
kwetsbaar. Deze mensen moeten zich vaak met grote regelmaat en op wisselende tijdstippen
verplaatsen, wat het voor hen weinig praktisch of zelfs onmogelijk maakt om het openbaar
vervoer te gebruiken. Niet al deze beroepsbeoefenaars hebben echter voldoende financiële
middelen om hun voertuig te vervangen door een exemplaar dat voldoet aan de normen.
```

### constitutional-court-2025-174 p-30c725e45c95e6032c456f1e (context by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
Wanneer ze zich geen aangepast voertuig kunnen aanschaffen, dreigen ze terecht te komen in
een situatie waarin ze niet in staat zijn hun beroep verder uit te oefenen, wat niet alleen een
weerslag zou hebben op hun inkomen, maar ook op de kwaliteit van de dienstverlening aan de
bevolking en op het economische weefsel van het gewest in het algemeen.
2.3 Door de inwerkingtreding uit te stellen, moet het mogelijk worden gemaakt samen te
werken met de andere gewesten en te voorkomen dat het gewest economisch wordt afgezonderd
In de Belgische context is het essentieel om rekening te houden met de beslissingen van de
andere gewesten in verband met lage-emissiezones (LEZ).
ECLI:BE:GHCC:2025:ARR.174
20
Vlaanderen heeft besloten om de volgende fase van de Vlaamse LEZ uit te stellen, terwijl
Wallonië zijn plannen voor een LEZ heeft ingetrokken. Door vast te houden aan de
vooropgestelde deadline van 31 december 2024 en zo het tegenovergestelde te doen van de
aanpassingen die Vlaanderen en Wallonië hebben doorgevoerd, dreigt de hoofdstad voortaan
economisch geïsoleerd te raken, met alle nadelige gevolgen vandien voor haar economische
weefsel en algemene aantrekkingskracht. De voorgestelde herziening moet het pad effenen om
intenser overleg te plegen over de volgende fasen en beter samen te werken met de andere
gewesten om de uitvoeringstermijnen zo goed mogelijk op elkaar af te stemmen » (Parl. St.,
Brussels Hoofdstedelijk Parlement, G.Z. 2024, A-10/1, pp. 3-4).
B.8.2. Uit de voormelde parlementaire voorbereiding blijkt dat de ordonnantiegever het
```

### constitutional-court-2025-174 p-f715ccabbc32588a3164d4d3 (context by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
uitstel van de fase 2025 van de lage-emissiezone, die op 1 januari van hetzelfde jaar in werking
is getreden, wil verantwoorden door te verwijzen naar de situatie van de gezinnen met een laag
inkomen en van bepaalde beroepsbeoefenaars. De ordonnantiegever voert echter geen
elementen aan die de bewering staven volgens welke de te beschermen bevolkingscategorie in
werkelijkheid meestal de oudste voertuigen bezit. In dat verband geeft het door de
tussenkomende partij aangevoerde cijfer van 35 000 mogelijk betrokken wagens geen antwoord
op de vraag wie de eigenaars van die wagens zijn. Een dergelijke bewering lijkt daarentegen in
strijd met de conclusies van het verslag van het Observatorium voor Gezondheid en Welzijn
van Brussel-Hoofdstad (Vivalis Brussel, Gezondheidsindicatoren van het Brussels Gewest,
2024, p. 78).
Er wordt ook niet verduidelijkt hoeveel het werkelijk kost om van een niet-toegelaten
voertuig over te gaan naar een voertuig dat volgens het oorspronkelijke tijdschema in de lage-
emissiezone is toegelaten. Uit niets blijkt dat de aankoop van een tweedehandsvoertuig dat
enkele jaren nieuwer is dan het oudere voertuig, waarin reeds in 2018 en meer nog in 2022 kon
worden voorzien, de door de ordonnantiegever aangevoerde belangrijke hindernis vormt. Die
bewering geldt des te meer voor zelfstandigen, die fiscale stimuli ter zake genieten. Ten slotte,
zoals de verzoekende partijen opmerken, liet de geldende regeling reeds een zekere flexibiliteit
toe voor de gebruikers die het meest afhankelijk zijn van hun voertuig, meer bepaald via een
systeem van afwijkingen op de beperking van het toegangsrecht tot de lage-emissiezones,
volgens de aard, het type en het gebruik van het betreffende motorvoertuig en volgens socio-
```

### constitutional-court-2025-174 p-63ff331061057ae2d3ca66bd (cited by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
economische criteria, evenals in geval van uitzonderlijke situaties die beperkt zijn in de tijd
(artikel 8 van het besluit van 25 januari 2018), maar ook via een « dagpas »-systeem waarmee
toegang wordt verleend tot de zone (artikel 6 van hetzelfde besluit).
ECLI:BE:GHCC:2025:ARR.174
21
In tegenstelling tot wat de tussenkomende partij betoogt, is het middel niet gericht tegen
de ontstentenis van maatregelen waarmee de voorbereiding van de bestreden ordonnantie
gepaard had moeten gaan. Het Hof is niet bevoegd om te oordelen dat aan de aanneming van
een wetskrachtige norm raadplegingen, studies of deskundigenonderzoeken hadden moeten
voorafgaan, maar het kan met dergelijke informatie rekening houden bij zijn onderzoek van de
bestreden ordonnantie in het licht van artikel 23 van de Grondwet.
B.8.3. Zoals de verzoekende partijen opmerken en zoals uit tal van studies blijkt, met name
uit een studie van het voormelde Observatorium, is de beoogde bevolkingscategorie overigens
eveneens de categorie die het meest kwetsbaar is voor luchtverontreiniging en de eruit
voortvloeiende gezondheidsproblemen.
In dat verband is het door de bestreden maatregel ingevoerde uitstel algemeen en niet
doelgericht. De door de tussenkomende partij vermelde studie van Brussel Mobiliteit van
juli 2025, die ertoe strekt autoafhankelijkheid en kansarmoede in de hoofdstad te analyseren,
bevat precies de aanbeveling om « specifieke begeleidingsmaatregelen » in te voeren
(Brussel Mobiliteit, juli 2025, Autoafhankelijkheid en kansarmoede in Brussel, p. 43). Volgens
```

### constitutional-court-special-act-1989-01-06 p-8c2195896ca316d073d7f76a (context by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
Art. 7. De verzoekende partij voegt bij haar verzoekschrift een afschrift van de wet, het decreet of de in (artikel 134 van de Grondwet) bedoelde regel waartegen het beroep gericht is, en, in voorkomend geval, van de bijlagen ervan. <W 2003-03-09/47, art. 27, 006; Inwerkingtreding : 21-04-2003>
Indien het beroep wordt ingesteld door de Ministerraad, door de Executieve van een Gemeenschap of een Gewest of door de voorzitter van een wetgevende vergadering, voegt de verzoekende partij daarenboven bij haar verzoekschrift een voor eensluidend verklaard afschrift van de beslissing waarbij zij besloten heeft het beroep in te stellen.
Indien een rechtspersoon het beroep instelt of in het geding tussenkomt, legt deze partij, op het eerste verzoek, het bewijs voor, (van de beslissing om het beroep in te stellen of voort te zetten of om tussen te komen en, wanneer haar statuten moeten worden bekendgemaakt in de bijlagen bij het Belgisch Staatsblad, een kopie van die bekendmaking). <W 2003-03-09/47, art. 4, 006; Inwerkingtreding : 21-04-2003>
```

### constitutional-court-special-act-1989-01-06 p-c3615120f92e2778333bf984 (cited by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
Art. 8.Indien het beroep gegrond is, vernietigt het [1 Grondwettelijk Hof]1 geheel of ten dele de wet, het decreet of de in (artikel 134 van de Grondwet) bedoelde regel waartegen het beroep is gericht. <W 2003-03-09/47, art. 27, 006; Inwerkingtreding : 21-04-2003>
[2 Indien het Hof een decreet of een in artikel 134 van de Grondwet bedoelde regel, die overeenkomstig artikel 92bis/1 van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen werd aangenomen, geheel of gedeeltelijk vernietigt, vernietigt het ook de overeenstemmende bepalingen die in het decreet of de decreten, of de regel of regels als bedoeld in artikel 134 van de Grondwet, voorkomen die gelijktijdig werd(en) aangenomen.]2
Zo het Hof dit nodig oordeelt, wijst het, bij wege van algemene beschikking, die gevolgen van de vernietigde bepalingen aan welke als gehandhaafd moeten worden beschouwd of voorlopig gehandhaafd worden voor de termijn die het vaststelt.
----------
(1)<W 2010-02-21/01, art. 9, 009; Inwerkingtreding : 08-03-2010>
(2)<W 2014-01-06/52, art. 4, 010; Inwerkingtreding : 10-02-2014>
Afdeling II. - Gevolgen van de vernietigingsarresten.
```

### constitutional-court-special-act-1989-01-06 p-5e8ce41780f34ff015886051 (cited by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
Art. 9. § 1. De door het [1 Grondwettelijk Hof]1 gewezen vernietigingsarresten hebben een absoluut gezag van gewijsde vanaf hun bekendmaking in het Belgisch Staatsblad.
§ 2. De door het [1 Grondwettelijk Hof]1 gewezen arresten waarbij beroepen tot vernietiging verworpen worden, zijn bindend voor de rechtscolleges wat de door die arresten beslechte rechtspunten betreft.
----------
(1)<W 2010-02-21/01, art. 10, 009; Inwerkingtreding : 08-03-2010>
```

### constitutional-court-special-act-1989-01-06 p-ba12bfa95c182f776ff21336 (context by lk-33a546b7-bec6-41cf-934f-40b783a71a78)

```text
Art. 10.De in kracht van gewijsde gegane beslissing van een strafgerecht kan, in zoverre zij gegrond is op een bepaling van een wet, een decreet of een in (artikel 134 van de Grondwet) bedoelde regel die vervolgens door het [1 Grondwettelijk Hof]1 is vernietigd, of op een verordening ter uitvoering van zodanige wet, decreet of in (artikel 134 van de Grondwet) bedoelde regel, geheel of ten dele worden ingetrokken door het gerecht dat die beslissing heeft gewezen. <W 2003-03-09/47, art. 27, 006; Inwerkingtreding : 21-04-2003>
----------
(1)<W 2010-02-21/01, art. 11, 009; Inwerkingtreding : 08-03-2010>
```

### brussels-lez-gazette-2022-07-11 p-bcf31ec2d216e141ec7ea368 (context by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
Art. 2. Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad bekendgemaakt wordt.
Namen, 9 juni 2022.
Voor de Regering:
De Minister-President,
E. DI RUPO
De Minister van Economie, Buitenlandse Handel, Onderzoek, Innovatie, Digitale Technologieën,
Ruimtelijke Ordening, Landbouw, het ″IFAPME″, en de Vaardigheidscentra,
W. BORSUS
De Vice-Minister-President en Minister van Klimaat, Energie, Infrastructuren en Mobiliteit,
Ph. HENRY
De Minister van Werk, Vorming, Gezondheid, Sociale Actie en Sociale Economie,
Gelijke Kansen en Vrouwenrechten,
Ch. MORREALE
De Minister van Ambtenarenzaken, Informatica, Administratieve Vereenvoudiging, belast met Kinderbijslag,
Toerisme, Erfgoed en Verkeersveiligheid,
V. DE BUE
De Minister van Huisvesting, Plaatselijke Besturen, en Stedenbeleid,
Ch. COLLIGNON
De Minister van Begroting en Financiën, Luchthavens en Sportinfrastructuren,
A. DOLIMONT
```

### brussels-lez-gazette-2022-07-11 p-2e5ec32683a601d3cbef204f (cited by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
De Minister van Leefmilieu, Natuur, Bossen, Landelijke Aangelegenheden en Dierenwelzijn,
C. TELLIER
BELGISCH STAATSBLAD — 11.07.2022 — MONITEUR BELGE 55403
BRUSSELS HOOFDSTEDELIJK GEWEST — REGION DE BRUXELLES-CAPITALE
BRUSSELS HOOFDSTEDELIJK GEWEST REGION DE BRUXELLES-CAPITALE
[C − 2022/15259] [C − 2022/15259]
30 JUNI 2022. — Besluit van de Brusselse Hoofdstedelijke Regering 30 JUIN 2022. — Arrêté du Gouvernement de la Région de Bruxelles-
tot wijziging van het besluit van de Brusselse Hoofdstedelijke Capitale modifiant l’arrêté du Gouvernement de la Région de
Regering van 25 januari 2018 betreffende het instellen van een lage- Bruxelles-Capitale du 25 janvier 2018 relatif à la création d’une
emissiezone gericht op de invoering van de criteria voor 2025 - 2036 zone de basses émissions visant à introduire les critères pour la
période 2025-2036
De Brusselse Hoofdstedelijke Regering, Le Gouvernement de la Région de Bruxelles-Capitale,
Gelet op de bijzondere wet van 8 augustus 1980 tot hervorming der Vu la loi spéciale du 8 août 1980 de réformes institutionnelles,
instellingen, artikel 87, het laatst gewijzigd bij de bijzondere wet l’article 87, modifié en dernier lieu par la loi spéciale du 6 janvier 2014;
van 6 januari 2014;
Gelet op de bijzondere wet van 12 januari 1989 met betrekking tot de Vu la loi spéciale du 12 janvier 1989 relative aux Institutions
Brusselse Instellingen, artikel 40, § 1; bruxelloises, l’article 40, § 1er
Gelet op het Brussels Wetboek van Lucht, Klimaat en Energiebeheer- Vu le Code bruxellois de l’Air, du Climat et de la Maîtrise de
sing, artikel 1.5.1, vervangen bij de ordonnantie van 17 juni 2021, l’Énergie, l’article 1.5.1, remplacé par l’ordonnance du 17 juin 2021,
```

### brussels-lez-gazette-2022-07-11 p-d5d30d1a60d7e0c17e3f9be1 (context by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
artikel 3.2.16, vervangen bij de ordonnantie van 7 december 2017, en de l’article 3.2.16, remplacé par l’ordonnance du 7 décembre 2017, et les
artikelen 3.2.17, 3.2.19, en 3.4.1/1, ingevoegd bij de ordonnantie articles 3.2.17, 3.2.19, et 3.4.1/1, insérés par l’ordonnance du 7 décem-
van 7 december 2017; bre 2017 ;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering Vu l’arrêté du Gouvernement de la Région de Bruxelles-Capitale
van 25 januari 2018 betreffene het instellen van een lage-emissiezone; du 25 janvier 2018 relatif à la création d’une zone de basses émissions ;
Gelet op het advies van de Inspectie van Financiën van 27 mei 2021; Vu l’avis de l’Inspection des Finances donné le 27 mai 2021 ;
Gelet op de toestemming van de minister van Begroting, gegeven Vu l’accord du Ministre du Budget donné le 25 mai 2021 ;
op 25 mei 2021;
Gelet op de Gelijke kansentest zoals beoogd in artikel 2, § 1 van de Vu le test d’égalité des chances visé à l’article 2, § 1er de l’ordonnance
ordonnantie van 4 oktober 2018 tot invoering van de gelijke kansentest, du 4 octobre 2018 tendant à l’introduction du test d’égalité des chances,
uitgevoerd op 25/05/2021; réalisé le 25/05/2021 ;
Gelet op het advies van de Gewestelijke Mobiliteitscommissie van Vu l’avis de la Commission régionale de la Mobilité de la Région de
het Brussels Hoofdstedelijk Gewest gegeven op 06/09/2021; Bruxelles-Capitale donné le 06/09/2021 ;
Gelet op het advies van de Raad voor het Leefmilieu van het Brussels Vu l’avis du Conseil de l’environnement de la Région de Bruxelles-
Hoofdstedelijk Gewest, gegeven op 15/09/2021; Capitale donné le 15/09/2021 ;
Gelet op het advies van de Economische en Sociale Raad van het Vu l’avis du Conseil économique et social de la Région de Bruxelles-
Brussels Hoofdstedelijk Gewest, gegeven op 16/09/2021; Capitale, rendu le 16/09/2021
Gelet op het advies van de Gegevensbeschermingsautoriteit, gegeven Vu l’avis de l’Autorité de protection des données, donné
op 22/04/2022; le 22/04/ 2022 ;
Gelet op de mededeling aan de Europese Commissie, op 17 augus- Vu la notification auprès de la Commisison européenne du 17 août 2021
```

### brussels-lez-gazette-2022-07-11 p-5af9e3e17b5bbba425d6626e (context by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
van 15 maart 1968 en waarvan de referentiemassa minder is dan of du 15 mars 1968 et dont la masse de référence est inférieure ou égale
gelijk is aan 1.305 kg, overeenstemmend met gewichtsklassen N1-I; à 1 305 kg, correspondant aux classes de poids N1-I ;
7° Motorvoertuigen van categorie N1-II: motorvoertuigen uit catego- 7° Véhicules à moteur de la catégorie N1-II : véhicules à moteur
rie N1, bedoeld in artikel 1, §1, 2., van het koninklijk besluit relevant de la catégorie N1, visée à l’article 1er, § 1er, 2., de l’arrêté royal
van 15 maart 1968 en waarvan de referentiemassa meer bedraagt dan du 15 mars 1968 et dont la masse de référence est supérieure à 1 305 kg
1.305 kg, en niet meer dan of gelijk is aan 1.760 kg, overeenstemmend et inférieure ou égale à 1 760 kg, correspondant aux classes de poids
met gewichtsklassen N1-II; N1-II ;
8° Motorvoertuigen van categorie N1-III: motorvoertuigen uit cate- 8° Véhicules à moteur de la catégorie N1-III : véhicules à moteur
gorie N1, bedoeld in artikel 1, § 1, 2°, van het koninklijk besluit relevant de la catégorie N1, visée à l’article 1er, § 1er, 2., de l’arrêté royal
van 15 maart 1968 en waarvan de referentiemassa meer bedraagt dan du 15 mars 1968 et dont la masse de référence est supérieure à 1 760 kg,
1.760 kg, overeenstemmend met gewichtsklassen N1-III; correspondant aux classes de poids N1-III ;
9° Referentiemassa: de referentiemassa, opgenomen in artikel 3, 3, 9° Masse de référence : la masse de référence, reprise dans
van Verordening (EG) nr. 715/2007 van het Europees Parlement en de l’article 3, 3, du Règlement (CE) n° 715/2007 du Parlement européen et
Raad van 20 juni 2007 betreffende de typegoedkeuring van motorvoer- du Conseil du 20 juin 2007 relatif à la réception des véhicules à moteur
tuigen met betrekking tot emissies van lichte personen- en bedrijfsvoer- au regard des émissions des véhicules particuliers et utilitaires légers
tuigen (Euro 5 en Euro 6) en de toegang tot reparatie- en onderhoud- (Euro 5 et Euro 6) et aux informations sur la réparation et l’entretien des
sinformatie; het betreft de massa van het voertuig in rijklare toestand, véhicules ; il s’agit de la masse du véhicule en ordre de marche moins
verminderd met een massa van 75 kg voor de bestuurder en la masse uniforme du conducteur de 75 kg, augmentée d’une masse
vermeerderd met een massa van 100 kg; uniforme de 100 kg ;
10° Motorvoertuigen van categorie N2 en N3: motorvoertuigen uit 10° Véhicules à moteur de la catégorie N2 et N3 : les véhicules à
```

### brussels-lez-gazette-2022-07-11 p-e5db6c3a593038809375e356 (cited by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
categorie N2 en N3, bedoeld in artikel 1, § 1, 2, van het koninklijk moteur relevant des catégories N2 et N3, visées à l’article 1er, § 1er, 2, de
besluit van 15 maart 1968; l’arrêté royal du 15 mars 1968 ;
11° Motorvoertuigen van categorie L1, L2, L3, L4, L5, L6, L7: 11° Véhicules à moteur de la catégorie L1, L2, L3, L4, L5, L6, L7 : les
motorvoertuigen uit categorie L1, L2, L3, L4, L5, L6, L7, bedoeld in het véhicules à moteur relevant des catégories L1, L2, L3, L4, L5, L6, L7,
koninklijk besluit van 10 oktober 1974 houdende algemeen reglement visées dans l’arrêté royal du 10 octobre 1974 portant règlement général
op de technische eisen waaraan de bromfietsen, de motorfietsen en hun sur les conditions techniques auxquelles doivent répondre les cyclomo-
aanhangwagens moeten voldoen.; teurs et les motocyclettes ainsi que leurs remorques ;
12° Euronorm I, II, III, IV, V, EEV, VI, VId ou VIe: de norm die van 12° Euronorme I, II, III, IV, V, EEV, VI, VId ou VIe : la norme
toepassing is op de voertuigen uit de categorieën M3 die voldoen aan applicable aux véhicules des catégories M3 répondant aux normes
de emissienormen, bedoeld in de Europese richtlijnen 88/77/EEG d’émissions, visées dans les directives européennes 88/77/CEE et 2005/
en 2005/55/EG en in de verordening (EG) nr. 595/2009; 55/CE et dans le règlement (CE) N° 595/2009 ;
13° Euronorm 1, 2, 3, 4, 5, 6, 6d-TEMP of 6d: de norm die van 13° Euronorme 1, 2, 3, 4, 5, 6, 6d-TEMP ou 6d : la norme applicable
toepassing is op de personenwagens en lichte bedrijfsvoertuigen die aux voitures particulières et véhicules utilitaires légers répondant aux
voldoen aan de corresponderende emissienormen, bedoeld in richtlijn 70/ normes d’émission correspondantes, visées dans la directive 70/220/
220/EEG en in de verordeningen (EG) nrs. 715/2007 en 136/2014; CEE et dans les règlements (CE) N° 715/2007 et 136/2014 ;
14° Aardgas: vloeibaar of samengeperst aardgas; 14° Gaz naturel : gaz naturel liquéfié ou compressé ;
15° Koninklijk besluit van 15 maart 1968: het koninklijk besluit 15° Arrêté royal du 15 mars 1968 : l’arrêté royal du 15 mars 1968
van 15 maart 1968 houdende algemeen reglement op de technische portant règlement général sur les conditions techniques auxquelles
eisen waaraan de auto’s, hun aanhangwagens, hun onderdelen en hun doivent répondre les véhicules automobiles et leurs remorques, leurs
veiligheidstoebehoren moeten voldoen; éléments ainsi que les accessoires de sécurité ;
```

### brussels-lez-gazette-2022-07-11 p-c3068d1788823fc4d59b3135 (cited by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
16° Ring: openbare weg ingedeeld in de categorie van de autosnel- 16° Ring : voirie publique classée dans la catégorie des autoroutes et
wegen en ″Ring om Brussel″ genoemd in het koninklijk besluit dénommé « Ring de Bruxelles » par l’arrêté royal du 15 mai 1981
van 15 mei 1981 waarbij de autosnelweg ″Ring om Brussel″ aan het soumettant l’autoroute « Ring de Bruxelles » au régime institué par la
stelsel van de wet van 12 juli 1956 tot vaststelling van het statuut der loi du 12 juillet 1956 établissant le statut des autoroutes ;
autosnelwegen wordt onderworpen;
BELGISCH STAATSBLAD — 11.07.2022 — MONITEUR BELGE 55405
17° Verhoogde tegemoetkoming: de verhoogde tegemoetkoming, 17° Intervention majorée : l’intervention majorée, visée à l’article 37,
bedoeld bij artikel 37, § 19, van de wet betreffende de verplichte § 19, de la loi relative à l’assurance obligatoire soins de santé et
verzekering voor geneeskundige verzorging en uitkeringen, gecoördi- indemnités, coordonnée le 14 juillet 1994 ;
neerd op 14 juli 1994;
18° LEZ-dagpas: een betalende toelating die een specifiek motorvoer- 18° Pass LEZ d’une journée : une autorisation payante donnant à un
tuig de toegang verschaft tot de lage-emissiezone en die enkel geldig is véhicule à moteur spécifique l’accès à la zone de basses émissions et qui
op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en n’est valable que le jour calendrier pour lequel le pass d’une journée a
met 6.00 uur van de kalenderdag nadien; été acheté, jusqu’à 6 h 00 le lendemain ;
19° ANPR camera: camera die automatisch nummerplaten herkent; 19° caméra ANPR : caméra qui reconnaît automatiquement les
plaques d’immatriculation ;
20° Elektrisch voertuig: voertuig dat uitsluitend aangedreven wordt 20° Véhicule électrique : véhicule propulsé uniquement par un
door een elektromotor; moteur électrique ;
21° Voertuig dat werkt op waterstof: voertuig dat waterstof gebruikt 21° Véhicule qui fonctionne à l’hydrogène : véhicule utilisant
als enige energiebron; l’hydrogène comme seule source d’énergie ;
```

### brussels-lez-gazette-2022-07-11 p-fb8a5e230b60c7460dfba926 (context by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
22° Brussel Mobiliteit: Administratie van de Gewestelijk Overheids- 22° Bruxelles Mobilité : Administration du Service Public Régional de
dienst Brussel belast met uitrustingen, infrastructuur en vervoer; Bruxelles chargée des équipements, des infrastructures et des déplace-
ments ;
23° Brussel Preventie en Veiligheid: Brussel Preventie en Veiligheid 23° Bruxelles Prévention et Sécurité : Bruxelles Prévention et Sécurité
zoals opgericht door de Ordonnantie van 28 mei 2015 tot oprichting van tel que créé par l’ordonnance du 28 mai 2015 créant un organisme
een instelling van openbaar nut waarin het beheer van het preventie- en d’intérêt public centralisant la gestion de la politique de prévention et
veiligheidsbeleid in het Brussels Hoofdstedelijk Gewest is samenge- de sécurité en Région de Bruxelles-Capitale ;
bracht;
24° Voertuig met plug-in hybride motorisatie: voertuig dat een 24° Véhicule à motorisation plug-in hybride : véhicule qui combine
dubbele motor combineert, een verbrandingsmotor enerzijds en een une double motorisation, thermique d’un côté et électrique de l’autre
elektromotor anderzijds, waarvan de tractiebatterij ontworpen is om te pour lequel la batterie de traction est conçue pour être chargée par
worden opgeladen door aansluiting op een externe energiebron; branchement à une source d’énergie extérieure ;
25° Geofencingtechnologie: geolokaliseringstechnologie waarmee gega- 25° Technologie de geo-fencing : technologie de géolocalisation qui
randeerd kan worden dat het plug-in hybride voertuig uitsluitend de permet de garantir que le véhicule plug-in hybride utilise uniquement
elektromotor gebruikt binnen de Lage-emissiezone. la motorisation électrique au sein de la Zone de Basses Émissions ;
26°: Landbouwvoertuigen: voertuigen van categorie T en C zoals 26° véhicules agricoles : les véhicules à moteur relevant des
opgenomen in artikel 1, §1, 5. en 6. van het Koninklijk Besluit catégories T et C, visée à l’article 1er, § 1er, 5. et 6. de l’arrêté royal
van 15 maart 1968. du 15 mars 1968. ».
```

### brussels-lez-gazette-2022-07-11 p-5f0ca26cfd5e1eefbc669d9e (context by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
Art. 2. Artikel 3 van hetzelfde besluit wordt vervangen als volgt: Art. 2. L’article 3 du même arrêté est remplacé par ce qui suit :
“Art. 3. Voor de toepassing van dit besluit worden hybride voertui- « Art. 3. Pour l’application du présent arrêté, les véhicules hybrides
gen op dezelfde wijze behandeld als de andere motorvoertuigen..” sont traités comme les autres véhicules ’à moteur. ».
```

### brussels-lez-gazette-2022-07-11 p-ea878d9191ddf102690c80d1 (cited by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
Art. 3. Artikel 5 van hetzelfde besluit, gewijzigd bij de besluiten van Art. 3. L’article 5 du même arrêté, modifié par les arrêtés du
de Brusselse Hoofdstedelijke Regering van 20 mei 2020 en 17 decem- Gouvernement de la Région de Bruxelles-Capitale du 20 mai 2020 et
ber 2020, wordt vervangen als volgt: du 17 décembre 2020, est remplacé par ce qui suit :
« Art. 5. § 1. Zonder afbreuk te doen aan paragraaf 2, gezien de « Art. 5. § 1er. Sans préjudice du paragraphe 2, compte tenu des
emissies van luchtverontreinigende stoffen van de gemotoriseerde émissions de polluants atmosphériques du véhicule concerné, l’accès à
voertuigen, is de toegang tot de lage-emissiezone enkel toegelaten voor: la zone de basses émissions est uniquement autorisé pour :
1° de gemotoriseerde voertuigen waarvan de motor geen luchtver- 1° les véhicules dont le moteur n’émet aucun polluant atmosphéri-
ontreinigende stoffen uitstoot, zoals elektrische voertuigen en de que, tels que les véhicules électriques et les véhicules qui fonctionnent
voertuigen die werken op waterstof; à hydrogène ;
2° de motorvoertuigen van categorie M1, M2 en M3 van klasse I, 2° les véhicules à moteur de la catégorie M1, M2 et M3 de Classe I,
klasse II, klasse III, klasse A, klasse B en N1-1, N1-II, en N1-III die Classe II, Classe III, Classe A, Classe B, N1-I, N1-II et N1-III qui
voldoen aan de volgende voorwaarden: remplissent les conditions suivantes :
a) vanaf 1 januari 2018 tot en met 31 december 2018,: a) à partir du 1er janvier 2018 jusqu’au 31 décembre 2018 :
1) waarvan de dieselmotor ten minste voldoet aan de euronorm II 1) dont le moteur diesel répond au moins à l’euronorme II ou 2 ;
of 2;
2) de voertuigen met een benzine- of aardgasmotor; 2) avec moteur à essence ou au gaz naturel ;
b) vanaf 1 januari 2019 tot en met 31 december 2019: b) à partir du 1er janvier 2019 jusqu’au 31 décembre 2019 :
1) waarvan de dieselmotor ten minste voldoet aan de euronorm III 1) dont le moteur diesel répond au moins à l’euronorme III ou 3 ;
of 3;
2) waarvan de benzine- of aardgasmotor ten minste voldoet aan de 2) dont le moteur à essence ou au gaz naturel répond au moins à
```

### brussels-lez-gazette-2022-07-11 p-346d6806cf8436039271cea5 (cited by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
euronorm II of 2; l’euronorme II ou 2 ;
c) vanaf 1 januari 2020 tot en met 31 december 2021: c) à partir du 1er janvier 2020 jusqu’au 31 décembre 2021 :
1) de voertuigen waarvan de dieselmotor ten minste voldoet aan de 1) dont le moteur diesel répond au moins à l’euronorme IV ou 4 ;
euronorm IV of 4;
2) de voertuigen waarvan de benzine- of aardgasmotor ten minste 2) dont le moteur à essence ou au gaz naturel répond au moins à
voldoet aan de euronorm II of 2; l’euronorme II ou 2 ;
d) vanaf 1 januari 2022 tot en met 31 december 2024: d) à partir du 1er janvier 2022 jusqu’au 31 décembre 2024 :
1) waarvan de dieselmotor ten minste voldoet aan de euronorm V 1) dont le moteur diesel répond au moins à l’euronorme V ou 5, 5a
of 5, 5a of 5b; ou 5b ;
2) waarvan de benzine- of aardgasmotor ten minste voldoet aan de 2) dont le moteur à essence ou au gaz naturel répond au moins à
euronorm II of 2; l’euronorme II ou 2 ;
55406 BELGISCH STAATSBLAD — 11.07.2022 — MONITEUR BELGE
3° Vanaf 1 januari 2025, in functie van hun categorie, brandstof en 3° à partir du 1er janvier 2025, en fonction de leur catégorie, carburant
euronorm, de voertuigen zoals vermeld in de volgende tabel, volgens et norme euro, les véhicules tels que mentionnés dans le tableau suivant
het tijdschema dat in diezelfde tabel is vastgesteld: selon l’échéancier déterminé par le même tableau :
Categorieën van voertuigen/ Brandstof/ 2025 2028 2030 2035 2036
Catégories de véhicules Carburant
M1 Diesel Minimum Minimum Verbod Verbod Verbod
Euro 6 Euro 6d Interdiction Interdiction Interdiction
Benzine, LPG, CNG Minimum Minimum Minimum Verbod Verbod
```

### brussels-lez-gazette-2022-07-11 p-d14b4cc1785c0b165de48666 (context by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
Essence, LPG, CNG Euro 3 Euro 4 Euro 6d Interdiction Interdiction
N1-I Diesel Minimum Minimum Verbod Verbod Verbod
Euro 6 Euro 6d Interdiction Interdiction Interdiction
Benzine, LPG, CNG Minimum Minimum Minimum Verbod Verbod
Essence, LPG, CNG Euro 3 Euro 4 Euro 6d Interdiction Interdiction
N1-II; N1-III; M2 Diesel Minimum Minimum Minimum Verbod Verbod
Euro 6 Euro 6d- Euro 6d Interdiction Interdiction
TEMP
Benzine, LPG, CNG Minimum Minimum Minimum Verbod Verbod
Essence, LPG, CNG Euro 3 Euro 4 Euro 6d Interdiction Interdiction
M3 van klasse I, II en A / Diesel Minimum Minimum Minimum Minimum Verbod
M3 de classe I, II, et A Euro VI Euro VI Euro VI Euro VId Interdiction
Benzine, LPG, CNG Minimum Minimum Minimum Minimum Verbod
Essence, LPG, CNG Euro III Euro IV Euro VI Euro VId Interdiction
M3 van klasse III en B / Diesel Minimum Minimum Minimum Minimum Minimum
M3 de classe III et B Euro VI Euro VI Euro VI Euro VId Euro VIe
Benzine, LPG, CNG Minimum Minimum Minimum Minimum Minimum
Essence LPG, CNG Euro III Euro IV Euro VI Euro VId Euro VIe
N2; N3 Diesel Minimum Minimum Minimum Minimum Minimum
Euro VI Euro VI Euro VId Euro VIe* Euro VIe*
```

### brussels-lez-gazette-2022-07-11 p-feb6a00afdcf7dccf53a5fa0 (cited by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
Benzine, LPG, CNG Minimum Minimum Minimum Minimum Minimum
Essence, LPG, CNG Euro III Euro IV Euro VId Euro VIe* Euro VIe*
L1, L2 Diesel Verbod Verbod Verbod Verbod Verbod
Interdiction Interdiction Interdiction Interdiction Interdiction
Benzine, LPG, CNG Minimum Verbod Verbod Verbod Verbod
Essence, LPG, CNG Euro 5 Interdiction Interdiction Interdiction Interdiction
L3, L4, L5, L6, L7 Diesel Verbod Verbod Verbod Verbod Verbod
Interdiction Interdiction Interdiction Interdiction Interdiction
Benzine, LPG, CNG Minimum Minimum Minimum Verbod Verbod
Essence, LPG, CNG Euro 3** Euro 4 Euro 5 Interdiction Interdiction
* alleen voor N2 waarvan de referentiemassa meer dan 2.610 kg bedraagt en voor N3/
uniquement pour N2 dont la masse réf. > 2 610 kg et les N3
** alleen voor L3, L4, L5/
uniquement pour L3, L4, L5
```

### brussels-lez-gazette-2022-07-11 p-22d575a39748881e55effe1c (cited by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
§ 2. Gelet op de aard, het type of het gebruik van het betreffende § 2. Compte tenu de la nature, du type ou de l’utilisation du véhicule
motorvoertuig, evenals socio-economische criteria, kan de toegang tot à moteur concerné ainsi que des critères socio-économiques, l’accès à la
de lage-emissiezone toegelaten worden na een afwijking voor de zone de basses émissions peut être autorisé sur dérogation pour :
volgende motorvoertuigen:
1° de voertuigen voor speciale doeleinden in de betekenis van het 1° les véhicules à usage spécial au sens de l’arrêté royal du
koninklijk besluit van 15 maart 1968 die voldoen aan de definitie van 15 mars 1968 qui répondent à la définition d’auto-caravane ;
kampeerwagen;
2° de voertuigen die specifiek aangepast zijn voor het vervoeren van 2° les véhicules spécifiquement adaptés au transport de personnes
personen met een handicap of voor het besturen door een persoon met handicapées ou à la conduite par une personne handicapée, pour
een handicap, waarvoor door de bevoegde openbare instantie een lesquels une approbation d’adaptation d’un véhicule a été délivrée par
goedkeuring van aanpassing van een voertuig is afgeleverd of een l’instance publique compétente ou une preuve équivalente de l’adap-
gelijkaardig bewijs van aanpassing van het voertuig ingeval van tation du véhicule en cas d’absence de cette approbation et dont le
afwezigheid van deze goedkeuring en waarvan de nummerplaathou- titulaire de la plaque d’immatriculation ou une personne, domiciliée à
der of een persoon die op het adres van de nummerplaathouder l’adresse du titulaire de la plaque d’immatriculation, est titulaire de la
gedomicilieerd is, houder is van de speciale kaart bedoeld in arti- carte spéciale, visée à l’article 27.4.3 du Code de la route, ou d’un
kel 27.4.3. van de Wegcode of van een gelijkgesteld document zoals document assimilé tel que visé à l’article 27.4.1 du Code de la route ;
bedoeld in artikel 27.4.1 van de Wegcode;
3° de voertuigen waarvan de titularis van de nummerplaat of een 3° les véhicules dont le titulaire de la plaque d’immatriculation ou
persoon die op het adres van de nummerplaathouder gedomicilieerd is, une personne, domiciliée à l’adresse du titulaire de la plaque d’imma-
recht heeft op een verhoogde tegemoetkoming en houder is van de triculation a droit à une intervention majorée et est titulaire de la carte
```

### brussels-lez-gazette-2022-07-11 p-0457a69302ab9e33461a91ec (context by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
speciale kaart, vermeld in artikel 27.4.3 van de Wegcode. De afwijking spéciale, visée à l’article 27.4.3 du Code de la route. La dérogation ne
kan per speciale kaart slechts voor één enkel voertuig worden peut être demandée que pour un seul véhicule par carte spéciale ;
gevraagd;
BELGISCH STAATSBLAD — 11.07.2022 — MONITEUR BELGE 55407
4° de voertuigen die uitgerust zijn met een geïntegreerd systeem dat 4° les véhicules équipés d’un système intégré dans ou au véhicule et
in of aan het voertuig gemonteerd is en dat bestemd is om te worden qui est destiné à l’embarquement d’une personne en fauteuil roulant et
gebruikt om de rolstoel samen met de gebruiker in het voertuig te non visés au point 2°. Cette dérogation n’est pas accordée aux véhicules
plaatsen en die niet zijn vermeld in punt 2°. Deze afwijking wordt niet de la catégorie M2 et M3, classe A, code carrosserie CV, classe I, code
toegekend aan de voertuigen van categorie M2 en M3, klasse A, carrosserie CE, CF, CG en CH et classe II, code carrosserie CM, CN, CO
koetswerkcode CV, klasse I, koetswerkcode CE, CF, CG en CH en klasse en CP, tel que visés à l’article 1er, § 1er, de l’arrêté royal du 15 mars 1968 ;
II, koetswerkcode CM, CN, CO en CP, zoals bedoeld in artikel 1, § 1,
van het koninklijk besluit van 15 maart 1968 ;
5° de voertuigen die niet in België ingeschreven zijn die sedert meer 5° les véhicules mis en circulation depuis plus de trente ans qui ne
dan dertig jaar in gebruik zijn genomen; sont pas immatriculés en Belgique ;
6° de voertuigen ingeschreven in België onder één van de kenteken- 6° les véhicules immatriculés en Belgique sous une des plaques
platen bedoeld in artikel 4, §3 van het ministerieel besluit van d’immatriculation telles que précisées à l’article 4, § 3, de l’arrêté
23 juli 2001 betreffende de inschrijving van voertuigen, indien ze meer ministériel du 23 juillet 2001 relatif à l’immatriculation de véhicules et
dan dertig jaar in gebruik zijn genomen; qui sont en circulation depuis plus de trente ans ;
7° de voertuigen die sedert meer dan dertig jaar in gebruik zijn 7° les véhicules mis en circulation depuis plus de trente ans et qui
genomen en die gebruikt worden voor toeristische vrijetijdsdoeleinden sont utilisés à des fins de loisirs touristiques ou autres fins commercia-
```

### brussels-lez-gazette-2022-07-11 p-fda4b72ebe0f8709da855131 (context by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
of andere commerciële doeleinden waarvoor het ″oldtimer voertuig″ les pour lesquels le véhicule « oldtimer » fait partie du « business
deel uitmaakt van het ″businessconcept″; concept » ;
8° de voertuigen die in noodsituaties of bij reddingswerken worden 8° les véhicules utilisés en situation d’urgence ou opération de
gebruikt op verzoek van de brandweer, de politie, het leger, de civiele sauvetage à la demande des pompiers, de la police, de l’armée, de la
bescherming of de wegenautoriteiten; protection civile ou des autorités routières ;
9° de voertuigen die speciaal uitgerust zijn voor het onderhoud en de 9° les véhicules spécialement équipés pour l’entretien et le contrôle
controle van infrastructuren en installaties van algemeen nut; d’infrastructures et d’installations d’intérêt général ;
10° de voertuigen die speciaal aangepast zijn voor markten, kermis- 10° les véhicules adaptés spécialement pour les marchés, les foires,
sen, optochten en ambulante handel, evenals voor de productie van les parades et les commerces ambulants ainsi que pour la production
audiovisuele films; des films ;
11° uitzonderlijk vervoer met een geldige vergunning voor uitzon- 11° les transports exceptionnels disposant d’une autorisation valide
derlijk vervoer afgeleverd door de bevoegde autoriteit; de transport exceptionnel délivrée par l’autorité compétente ;
12° mobiele kranen, zoals bedoeld in artikel 1, § 1, 9 van het 12° les grues mobiles telles que visées à l’article 1er, § 1er, 9, de l’arrêté
koninklijk besluit van 15 maart 1968; royal du 15 mars 1968 ;
13° de voertuigen van klasse M2 en M3 van klasse I, II en A met een 13° les véhicules à motorisation plug-in hybride de la catégorie M2 et
plug-in hybride motorisatie die uitgerust zijn met geofencingtechnolo- M3 de Classe I, II et A équipés avec la technologie de geo-fencing ;
gie.
14° de voertuigen van categorie M1 met 8 zitplaatsen, die van de 14° les véhicules à moteur de la catégorie M1 comprenant, outre le
bestuurder niet meegerekend, van categorie M2, van categorie M3 en siège du conducteur, 8 places assises, ainsi que les véhicules à moteur
van categorie N1-I, N1-II en N1-III die exclusief worden ingezet voor de la catégorie M2, de la catégorie M3 et de la catégorie N1-I, N1-II et
```

### brussels-lez-gazette-2022-07-11 p-57b2efd56d9d5898a3a8d4d8 (cited by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
het schoolvervoer en voor het collectief vervoer van personen met een N1-III qui sont exclusivement utilisés pour le transport scolaire ou pour
handicap, in voorvallend geval, samen met hun materiaal of goeder- le transport collectif de personnes avec un handicap, avec leur matériel
en,en die voor het eerst ingeschreven zijn voor 31 december 2025, en dit ou marchandises le cas échéant, et qui sont immatriculés pour la
tot het voertuig in kwestie de levensduur van 11 jaar bereikt vanaf de première fois avant le 31 décembre 2025, et ce jusqu’à ce que le véhicule
eerste inschrijving; en question atteigne l’âge de 11 ans à compter de la date de première
immatriculation ;
15° de prioritaire voertuigen, bedoeld in artikel 37 van de Wegcode; 15° les véhicules prioritaires visés à l’article 37 du Code de la route ;
16° de voertuigen van de krijgsmacht; 16° les véhicules des forces armées ;
17° de landbouwvoertuigen; 17° les véhicules agricoles ;
18° tot en met 31 december 2024, de motorvoertuigen die niet 18° jusqu’au 31 décembre 2024, les véhicules à moteur autres que
beantwoorden aan de categorieën M1, M2, M3 klasse I, klasse II, klasse ceux répondant des catégories M1, M2 et M3 de Classe I, Classe II,
III, klasse A, klasse B, en N1-I, N1-II en N1-III, en de motorvoertuigen Classe III, Classe A, Classe B, N1-I, N1-II et N1-III, ainsi que les
van categorie N1 met carrosseriecode BC zoals opgenomen in arti- véhicules à moteur de la catégorie N1 avec le code carrosserie BC visé
kel 1.2. van het Koninklijk Besluit van 15 maart 1968. à l’article 1er, 2. de l’arrêté royal du 15 mars 1968.
```

### brussels-lez-gazette-2022-07-11 p-ecc5b8da5380941236150bec (context by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
§ 3. De afwijkingen voorzien in paragraaf 2 worden toegekend door § 3. Les dérogations visées au paragraphe 2 sont accordées par
Brussel Fiscaliteit volgens de procedure voorzien in artikel 8. Bruxelles-Fiscalité selon la procédure définie à l’article 8.
```

### brussels-lez-gazette-2022-07-11 p-378998b001a1c4b181edad26 (context by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
§ 4. Zonder afbreuk te doen aan de afwijking bedoeld in paragraaf 5 § 4. Sans préjudice de la dérogation visée au paragraphe 5, lorsque
wordt de euronorm van een voertuig wanneer deze niet gekend is l’euronorme d’un véhicule n’est pas connue conformément à l’alinéa
overeenkomstig het volgende lid, bepaald op basis van de datum van suivant, elle est déterminée sur la base de la date de première
eerste inschrijving van het voertuig, in overeenstemming met bijlage 1. immatriculation du véhicule conformément à l’annexe 1.
De emissienorm van een nationaal voertuig is niet gekend wanneer La norme d’émission d’un véhicule national n’est pas connue lorsque
dit gegeven niet in de databank van de openbare dienst belast met de cette donnée ne figure pas dans la base de données du service public
inschrijving van de voertuigen is opgenomen. De emissienorm van een chargé de l’immatriculation des véhicules. La norme d’émission d’un
buitenlands voertuig is niet gekend wanneer dit gegeven niet op het véhicule étranger n’est pas connue lorsque cette donnée ne figure pas
inschrijvingsbewijs staat. sur le certificat d’immatriculation.
```

### brussels-lez-gazette-2022-07-11 p-e7496c1439a0f9b2c4241612 (cited by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
§ 5. Indien op basis van het Europese gelijkvormigheidsattest of een § 5. Si, sur la base du certificat de conformité CEE ou d’un autre
ander document aanvaard door een overheidsinstantie, een andere document accepté par une instance publique, une autre norme
emissienorm, een andere categorie of een ander brandstoftype van het d’émission, une autre catégorie ou un autre type de carburant du
voertuig dan vermeld in de DIV en/of LEZ-databank kan worden véhicule que celle ou celui repris(e) dans la base de données DIV et/ou
aangetoond, kan de houder van het voertuig de emissienorm, de LEZ peut être déduite, le titulaire du véhicule peut faire adapter la
categorie of het brandstoftype in de LEZ-databank laten aanpassen met norme d’émission, la catégorie ou le type de carburant dans la base de
behulp van deze documenten door een aanvraag tot afwijking in te données LEZ à l’aide de ces documents en introduisant une demande
dienen bij Brussel Fiscaliteit, zoals bepaald in artikel 8, leden 1 tot en de dérogation auprès de Bruxelles Fiscalité, telle que définie à l’article 8,
met 9. alinéa 1er à 9.
```

### brussels-lez-gazette-2022-07-11 p-fdbd9a0101ac056454001b02 (context by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
§ 6. Indien, in geval een verkeersgeleiding of wegomleiding door § 6. Si, en cas de déviation ou contournement du trafic imposé par la
politie of wegbeheerder wordt opgelegd, het doorgaand verkeer van police ou le gestionnaire de voirie, le trafic de transit de l’extérieur de
buiten de lage-emissiezone verplicht wordt omgeleid via de lage- la zone de basses émissions est obligatoirement dévié en passant à
emissiezone en dat deze situatie ervoor zorgt dat een voertuig, dat niet l’intérieur de la zone de basses émissions et que cette situation fait en
beantwoordt aan de toelatingscriteria, de lage-emissiezone binnen rijdt, sorte qu’un véhicule ne répondant pas aux critères d’accès circule dans
zal er voor dit voertuig geen administratieve boete worden opgelegd.” la zone de basses émissions, aucune amende administrative ne sera
infligée pour ce véhicule. ».
55408 BELGISCH STAATSBLAD — 11.07.2022 — MONITEUR BELGE
```

### brussels-lez-gazette-2022-07-11 p-e0a32375f48ff0e21d6e0137 (cited by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
Art. 4. In artikel 6 van hetzelfde besluit worden de volgende Art. 4. Dans l’article 6 du même arrêté, les modifications suivantes
wijzigingen aangebracht: sont apportées :
1° in §2, eerste lid wordt de zin “De LEZ-dagpas kan maximaal 8 keer 1° au paragraphe 2, alinéa 1er, la phrase « Le pass LEZ d’une journée
per kalenderjaar aangekocht en gebruikt worden door de betrokken peut être acheté au maximum 8 fois sur une année calendrier et utilisé
nummerplaat” aangevuld met de woorden “en maximaal 24 keer per par la plaque d’immatriculation concernée » est complétée par les mots
kalenderjaar vanaf 15 juli 2022.”; « et au maximum 24 fois par année à partir du 15 juillet 2022 » ;
2° in §4 wordt de zin “Het retributietarief wordt vastgesteld op 35 2° au paragraphe 4, la phrase « Le tarif de rétribution est fixé à 35
EUR.” vervangen door de volgende zin: “Het retributietarief wordt EUR. » est remplacée par la phrase « Le tarif de rétribution est fixé à 20
vastgesteld op 20 EUR voor motorvoertuigen die vallen onder de EUR pour les véhicules à moteur des catégories L1, L2, L3, L4, L5, L6 et
categorie L1, L2, L3, L4, L5, L6 en L7, op 50 EUR voor de voertuigen die L7 ; à 50 EUR pour les véhicules à moteur des catégories N2 et N3 et à
vallen onder categorie N2 en N3 en op 35 EUR voor alle andere 35 euros pour tous les autres véhicules concernés. ».
betrokken voertuigen.”.
```

### brussels-lez-gazette-2022-07-11 p-51296c12a5d7292f03f9eb8d (context by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
Art. 5. In artikel 8 van hetzelfde besluit, gewijzigd bij de besluiten Art. 5. Dans l’article 8 du même arrêté, modifié par les arrêtés du
van de Brusselse Hoofdstedelijke Regering van 20 mei 2020 en Gouvernement de la Région de Bruxelles-Capitale du 20 mai 2020 et du
17 december 2020, worden de volgende wijzigingen aangebracht : 17 décembre 2020, les modifications suivantes sont apportées :
1° in het eerste lid, worden de woorden “zoals bedoeld in artikel 5, 1° à l’alinéa 1er, les mots « telle que visée à l’article 5, § 3 » sont
§3” vervangen door de woorden “met betrekking tot een voertuig remplacés par les mots « concernant un véhicule visé à l’article 5, § 2,
opgenomen in artikel 5, §2, 1° (indien het voertuig niet ingeschreven is 1° (si le véhicule n’est pas immatriculé en Belgique), 2°, 3°, 4° et 7° à
in België), 2°, 3°, 4° en 7° tot en met 14°”. 14 » ;
2° Tussen lid 9 en lid 10 wordt een volgend lid opgenomen: 2° un alinéa rédigé comme suit est inséré entre les alinéas 9 et 10 :
“ Brussel Fiscaliteit kent afwijkingen toe met betrekking tot de « Bruxelles-Fiscalité accorde les dérogations concernant les véhicules
voertuigen opgenomen in artikel 5, §2, 1° (indien de voertuigen visés à l’article 5, § 2, 1° (si les véhicules sont immatriculés en Belgique),
ingeschreven zijn in België), 5°, 6°, en 15° tot en met 18° op basis van de 5°, 6° et 15° à 18° sur la base des informations visées à l’article 17, 1° et
informatie opgenomen in artikel 17, 1° en 5°. Brussel Fiscaliteit 5°. Bruxelles-Fiscalité publie les dérogations sur son site internet. ».
publiceert de afwijkingen op zijn website.
```

### brussels-lez-gazette-2022-07-11 p-382b3c06d950bd1b9815bb93 (context by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
Art. 10. In artikel 19, tweede lid van hetzelfde besluit worden de Art. 10. À l’article 19, alinéa 2 du même arrêté, les mots « ou
woorden “of een verwitting in het geval van een overgangsperiode in l’avertissement dans la situation d’une période de transition en
uitvoering van artikel 20 van dit besluit” ingevoegd tussen de woorden exécution de l’article 20 de cet arrêté » sont insérés entre les mots « pour
“waarvoor een boete” en “werd opgelegd”. laquelle l’amende » et « a été infliguée ».
BELGISCH STAATSBLAD — 11.07.2022 — MONITEUR BELGE 55409
```

### brussels-lez-gazette-2022-07-11 p-e77528766f491c72afbe4b29 (cited by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
Art. 11. Artikel 20, tweede lid van hetzelfde besluit, wordt vervan- Art. 11. Dans l’article 20, du même arrêté, l’alinéa 2 est remplacé par
gen als volgt: ce qui suit :
“Voor de voertuigen die door de verstrenging van de toegangscriteria « Pour les véhicules qui sont nouvellement exclus de la zone de
van de lage-emissiezone niet meer toegelaten zijn vanaf 2019, 2020 en basses émissions en vertu du renforcement de la réglementation lié à
2022, is in uitvoering van artikel 3.4.1/1 § 3 van het Wetboek een l’entrée en vigueur des phases de la zone de basses émissions pour les
overgangsperiode van 3 maanden voorzien. années 2019, 2020 et 2022, la période transitoire visée à l’article 3.4.1/1.,
```

### brussels-lez-gazette-2022-07-11 p-14f03bb454ae41e3d0a41f91 (cited by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
§ 3, du Code est de 3 mois.
Voor voertuigen die niet meer toegelaten zijn sinds de verstrenging Pour les véhicules qui sont nouvellement exclus de la zone de basses
van de toegangscriteria in 2025 of latere jaren, eindigt de overgangspe- émissions en vertu du renforcement de la réglementation lié à l’entrée
riode, zoals voorzien in artikel 3.4.1/1, §3 van het Wetboek, per en vigueur de la phase de la zone de basses émissions pour l’année 2025
betrokken voertuig, de eerste dag dat een overtreding wordt vastge- et les années suivantes, la période transitoire, visée à l’article 3.4.1/1,
steld voor het voertuig.”. § 3, du Code se termine, par véhicule concerné, le jour où une première
infraction a été constatée pour le véhicule concerné. ».
```

### brussels-lez-gazette-2022-07-11 p-914ade3c3000af11d70957a8 (context by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
Art. 12. Bijlage 1 van hetzelfde besluit wordt vervangen door de Art. 12. L’annexe 1 du même arrêté est remplacée par l’annexe 1 du
bijlage 1 van dit besluit. présent arrêté.
```

### brussels-lez-gazette-2022-07-11 p-552ef62876efbe071fb10edc (context by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
Art. 13. Bijlage 2 van hetzelfde besluit wordt vervangen door de Art. 13. L’annexe 2 du même arrêté est remplacée par l’annexe 2 du
bijlage 2 van dit besluit. présent arrêté.
```

### brussels-lez-gazette-2022-07-11 p-8f02280cdf7a8401bdcf1840 (cited by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
Art. 14. Het besluit treedt in werking op de dag van publicatie in het Art. 14. Le présent arrêté entre en vigueur le jour de sa publication
Belgisch Staatsblad, behalve wat betreft artikel 13, dat uitwerking heeft au Moniteur belge, à l’exception de l’article 13 qui produit ses effets à
met ingang vanaf 1 april 2021. compter du 1er avril 2021.
```

### brussels-lez-gazette-2022-07-11 p-b1c9bfa02d1c00679ef716f3 (context by lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3)

```text
Art. 15. De minister bevoegd voor Leefmilieu, de minister bevoegd Art. 15. Le Ministre qui a l’Environnement dans ses attributions, le
voor Financiën en de minister bevoegd voor Mobiliteit worden, elk ministre qui a les Finances dans ses attributions et le ministre qui a la
voor wat zijn specifieke bevoegdheden betreft, belast met de uitvoering Mobilité dans ses attributions sont chargés, chacun en ce qui le
van dit besluit. concerne, de l’exécution du présent arrêté.
Brussel, 30 juni 2022. Bruxelles, le 30 juin 2022.
De Minister-President van de Le Ministre-Président du
Brusselse Hoofdstedelijke Regering, Gouvernement de la Région de Bruxelles-Capitale,
R. VERVOORT R. VERVOORT
De Minister van Mobiliteit, La Ministre de la Mobilité,
Openbare Werken en verkeersveiligheid, des Travaux publics et de la sécurité routière,
E. VAN DEN BRANDT E. VAN DEN BRANDT
De Minister van Klimaattransitie, Le Ministre de la Transition climatique,
Leefmilieu, Energie en Participatieve Democratie, de l’Environnement, de l’Énergie et de la Démocratie participative,
A. MARON A. MARON
De Minister van Financiën, Begroting, Openbaar Ambt, Le Ministre des Finances, du Budget, de la Fonction publique,
de Promotie van Meertaligheid en van het Imago van Brussel, de la Promotion du Multilinguisme et de l’Image de Bruxelles,
S. GATZ S. GATZ
De Minister belast met Werk en Beroepsopleiding, Le Ministre de l’Emploi et de la Formation professionnelle, de la
Digitalisering, de Plaatselijke Besturen en Dierenwelzijn, Transition numérique, des Pouvoirs locaux et du Bien-être animal,
B. CLERFAYT B. CLERFAYT
```

### flemish-lez-amendment-decree-2024-04-26 p-4636eb36b2602903b8cccd3a (cited by lk-3950e698-c1ff-4ffe-a7b8-105a0e7dbee4, lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3, lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036)

```text
Rechtsgrond
Dit besluit is gebaseerd op:
- het decreet van 27 november 2015 betreffende lage-emissiezones, artikel 4, §1, artikel 5, gewijzigd bij de decreten van 8 juni 2018 en 7 december 2018, artikel 8, vervangen bij het decreet van 3 mei 2019, en artikel 10, gewijzigd bij het decreet van 3 mei 2019.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financiën heeft advies gegeven op 27 maart 2024.
- De Raad van State heeft spoedeisend advies gegeven op 26 april 2024 omdat op 27 april 2024 de wijzigingen aan het LEZ-besluit in werking treden. Om te vermijden dat er boetes uitgeschreven worden aan eigenaars van oldtimers die vanaf 27 april 2024 12 keer per jaar tegen betaling de lage emissiezone kunnen binnenrijden, is een aanpassing van het besluit op korte termijn nodig..
Motivering
Dit besluit is gebaseerd op het volgende motief:
- oldtimers die ouder dan dertig jaar zijn, toelaten in de lage-emissiezones in Vlaanderen.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-lez-amendment-decree-2024-04-26 p-ac52739bd3a3f411b4e55eb5 (cited by lk-3950e698-c1ff-4ffe-a7b8-105a0e7dbee4, lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3, lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036)

```text
Aan artikel 2, §1, 4°, van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones, vervangen bij het besluit van de Vlaamse Regering van 22 september 2023, worden een punt m) en n) toegevoegd, die luiden als volgt:
"m) de voertuigen die niet in België ingeschreven zijn die sedert meer dan dertig jaar in gebruik zijn genomen. De toegang geldt voor 5 jaar;
n) de voertuigen ingeschreven in België onder één van de kentekenplaten bedoeld in artikel 4, § 2 van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, indien ze sedert meer dan dertig jaar in gebruik zijn genomen.".
```

### flemish-lez-amendment-decree-2024-04-26 p-69a8bec4e52f5a1823927523 (cited by lk-3950e698-c1ff-4ffe-a7b8-105a0e7dbee4)

```text
In artikel 4, §1, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 6 september 2019 en gewijzigd bij het besluit van de Vlaamse Regering van 22 september 2023, wordt het eerste lid vervangen door wat volgt:
“Ter uitvoering van artikel 4, §1, van het decreet van 27 november 2015 is de registratie verplicht voor de volgende voertuigen:
1° buitenlandse voertuigen die vallen onder categorie M, N of T en die voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, §1, eerste lid, 1° tot en met 4°, a), en 4°, m), van dit besluit;
2° de voertuigen, vermeld in artikel 2, §1, eerste lid, 4°, e), f), g), h) en j), als ze niet voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, §1, eerste lid, 2°, en 4°, a), van dit besluit;
3° tot en met 31 december 2030 voor de voertuigen van categorie T met een vermogen lager dan 130 kW die niet voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, §1, eerste lid, 3°, b) tot en met d), van dit besluit;
4° de voertuigen, vermeld in artikel 2, §1, eerste lid, 4°, n), van dit besluit.”.
```

### flemish-lez-amendment-decree-2024-04-26 p-47047d7638a6f757253f78fa (cited by lk-3950e698-c1ff-4ffe-a7b8-105a0e7dbee4)

```text
Dit besluit treedt in werking op de datum van de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-lez-amendment-decree-2024-04-26 p-0f669f562bac441875b87748 (context by lk-3950e698-c1ff-4ffe-a7b8-105a0e7dbee4)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-lez-amendment-decree-2019-09-06 p-ba1a447448efb2f95f1208a1 (cited by lk-5d99b653-7e2e-4689-853a-4a6dd345296f)

```text
In artikel 1 van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones worden de volgende wijzigingen aangebracht:
1° punt 2° wordt vervangen door wat volgt:
"2° Kruispuntbank: de Kruispuntbank van de voertuigen, vermeld in artikel 4 van de wet van 19 mei 2010 houdende oprichting van de Kruispuntbank van de voertuigen;";
2° er wordt een punt 11° toegevoegd, dat luidt als volgt:
"11° nationaal contactpunt: het Nationaal contactpunt, vermeld in artikel 2, 16°, van de wet van 19 mei 2010 houdende oprichting van de Kruispuntbank van de voertuigen.".
```

### flemish-lez-amendment-decree-2019-09-06 p-66cedbf30007429a51cd0639 (cited by lk-5d99b653-7e2e-4689-853a-4a6dd345296f)

```text
In artikel 2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017, worden de volgende wijzigingen aangebracht:
1° aan paragraaf 1, 3°, wordt een punt d) toegevoegd, dat luidt als volgt:
"d) vanaf 1 januari 2028: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase V;";
2° in paragraaf 1, 4°, e), wordt de zin "De toegang kan slechts voor één voertuig per speciale kaart aangevraagd worden en geldt tot de eerstvolgende wijziging van de toegangsvoorwaarden, vermeld in punt 2° ;" vervangen door de zin "De toegang geldt voor vijf jaar;";
3° in paragraaf 1, 4°, f), worden tussen de woorden "personen met een handicap" en de zinsnede ", waarvoor" de woorden "of voor het besturen door een persoon met een handicap" ingevoegd;
4° in paragraaf 1, 4°, f), wordt de zin "De toegang kan alleen aangevraagd worden voor voertuigen die vóór de invoering van de toegangsvoorwaarden, vermeld in punt 2°, ingeschreven zijn op naam van de betrokken titularis van de nummerplaat, en geldt tot de eerstvolgende wijziging van de toegangsvoorwaarden, vermeld in punt 2° ;" vervangen door de zin "De toegang geldt voor vijf jaar;";
5° in paragraaf 1, 4°, h), worden de woorden "een rolstoellift" vervangen door de woorden "een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen";
6° in paragraaf 1, 4°, wordt een punt j) toegevoegd dat luidt als volgt:
"j) tot en met 31 december 2028 de motorvoertuigen van de categorie T met een vermogen lager dan 130kW.
7° aan paragraaf 1 wordt een tweede lid toegevoegd, dat luidt als volgt:
"Voor de toepassing van dit besluit worden voertuigen die werken op lpg of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor.";
8° in paragraaf 3 worden de woorden "databank van DIV" vervangen door het woord "Kruispuntbank";
9° in paragraaf 3 worden tussen het woord "staat" en de woorden "De volgende" de woorden "of als de emissienorm niet is opgenomen in de gegevens uit de buitenlandse kentekenregisters die via het nationaal contactpunt toegankelijk zijn voor het beheer en de handhaving van een LEZ" ingevoegd;
10° in paragraaf 3 wordt punt 6° vervangen door wat volgt:
"6° voor voertuigen van de categorie T met een vermogen gelijk aan of hoger dan 130 kW:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 januari 1999 tot en met 31 december 2001 fase I
vanaf 1 januari 2002 tot en met 31 december 2005 fase II
vanaf 1 januari 2006 tot en met 31 december 2010 fase IIIa
vanaf 1 januari 2011 tot en met 31 december 2013 fase IIIb
```

### flemish-lez-amendment-decree-2019-09-06 p-458f0fd5ef659b473d39ce57 (cited by lk-5d99b653-7e2e-4689-853a-4a6dd345296f)

```text
vanaf 1 januari 2014 tot en met 31 december 2018 fase IV
vanaf 1 januari 2019 fase V
11° in paragraaf 5 wordt de zinsnede "24 uur" vervangen door de woorden "de dag" en worden de woorden "databank van DIV" vervangen door het woord "Kruispuntbank";
12° in paragraaf 6, 1°, wordt de zinsnede "en IV" vervangen door de zinsnede ", IV en V";
13° aan paragraaf 6, 1°, wordt de zinsnede "en verordening (EU) 2016/1628 van het Europees Parlement en de Raad van 14 september 2016 inzake voorschriften met betrekking tot emissiegrenswaarden voor verontreinigende gassen en deeltjes en typegoedkeuring voor in niet voor de weg bestemde mobiele machines gemonteerde interne verbrandingsmotoren, tot wijziging van Verordeningen (EU) nr. 1024/2012 en (EU) nr. 167/2013, en tot wijziging en intrekking van Richtlijn 97/68/EG" toegevoegd;
14° in paragraaf 6 wordt punt 8° opgeheven.
```

### flemish-lez-amendment-decree-2019-09-06 p-f9d7bbacd636fb4df66f7147 (cited by lk-5d99b653-7e2e-4689-853a-4a6dd345296f)

```text
Artikel 4 van hetzelfde besluit wordt vervangen door wat volgt:
"Art. 4. § 1. Ter uitvoering van artikel 4, § 1, van het decreet van 27 november 2015 is de registratie verplicht voor de volgende voertuigen:
1° buitenlandse voertuigen die vallen onder categorie M, N of T en die voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, § 1, eerste lid, 1° tot en met 4°, a), van dit besluit;
2° de voertuigen, vermeld in artikel 2, § 1, eerste lid, 4°, e), f) en h), als ze niet voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, § 1, eerste lid, 2° en 4°, a), van dit besluit;
3° tot en met 31 december 2028 voor de voertuigen van categorie T met een vermogen lager dan 130 kW die niet voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, § 1, eerste lid, 3°, b) tot en met d), van dit besluit.
In afwijking van het eerste lid geldt er geen registratieverplichting voor:
1° voertuigen die al in de LEZ-databank zijn geregistreerd, op voorwaarde dat de nummerplaat die bij het geregistreerde voertuig hoort, niet is gewijzigd;
2° buitenlandse voertuigen waarvan de gegevens uit de kentekenregisters van de betrokken landen kunnen worden opgevraagd via het nationaal contactpunt.
```

### flemish-lez-amendment-decree-2019-09-06 p-f4ed3d947f606081100234e8 (cited by lk-5d99b653-7e2e-4689-853a-4a6dd345296f)

```text
§ 2. De registratie moet plaatsvinden uiterlijk de dag nadat het voertuig de LEZ heeft betreden. Bij laattijdige registratie kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.".
```

### flemish-lez-amendment-decree-2019-09-06 p-29015e9c2464068b8e20f4fe (context by lk-5d99b653-7e2e-4689-853a-4a6dd345296f)

```text
In artikel 6, tweede lid, van hetzelfde besluit wordt het woord "vaststeller" telkens vervangen door het woord "LEZ-toezichthouder".
```

### flemish-lez-amendment-decree-2019-09-06 p-ecd7a95b5786e8fed007a010 (context by lk-5d99b653-7e2e-4689-853a-4a6dd345296f)

```text
In artikel 7 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "inning bedoeld" vervangen door de zinsnede "inning en de consignatie, vermeld";
2° in het eerste lid wordt de zinsnede "artikel 10, § 9" vervangen door de zinsnede "artikel 10, § 9 en § 10,";
3° het tweede lid wordt opgeheven;
4° in het bestaande derde lid, dat het tweede lid wordt, wordt het woord "betaling" vervangen door het woord "inning";
5° na het bestaande derde lid, dat het tweede lid wordt, wordt een lid ingevoegd, dat luidt als volgt:
"Van de betaling die wordt uitgevoerd in het kader van een consignatie, wordt melding gemaakt in het verslag van vaststelling dat overeenkomstig artikel 10, § 10, vijfde lid, van het decreet van 27 november 2015, persoonlijk overhandigd wordt aan de overtreder.";
6° in het vijfde lid wordt tussen het woord "inning" en het woord "bepalen" de zinsnede "en de consignatie, vermeld in artikel 10, § 9 en § 10, van het decreet van 27 november 2015," ingevoegd.
```

### flemish-lez-amendment-decree-2019-09-06 p-9549e4d5632fe24532f1c6d8 (cited by lk-5d99b653-7e2e-4689-853a-4a6dd345296f)

```text
Dit besluit treedt in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van tien dagen, die ingaat op de dag na de bekendmaking ervan in het Belgisch Staatsblad, met uitzondering van artikel 2, dat in werking treedt op 1 januari 2020.
```

### flemish-lez-amendment-decree-2019-09-06 p-5bf4a26f9af7b1baf8944688 (context by lk-5d99b653-7e2e-4689-853a-4a6dd345296f)

```text
De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, is belast met de uitvoering van dit besluit.
```

### flemish-lez-amendment-decree-2019-09-06 p-73ecc533f7004dbc81b0469b (context by lk-5d99b653-7e2e-4689-853a-4a6dd345296f)

```text
DE VLAAMSE REGERING,
Gelet op het decreet van 27 november 2015 betreffende lage-emissiezones, artikel 4, § 1, artikel 8, vervangen bij het decreet van 3 mei 2019, artikel 10, § 9, gewijzigd bij het decreet van 3 mei 2019, en § 10, ingevoegd bij het decreet van 3 mei 2019;
Gelet op het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones;
Gelet op het advies van de Inspectie van Financiën, gegeven op 1 juli 2019;
Gelet op advies 66.485/1/V van de Raad van State, gegeven op 29 augustus 2019, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op voorstel van de Vlaamse minister van Omgeving, Natuur en Landbouw;
Na beraadslaging,
Besluit :
```

### flemish-lez-amendment-decree-2023-09-22 p-d91f2a45902e61af10c23c9e (cited by lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3, lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036)

```text
In artikel 1 van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones, gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2019, worden de volgende wijzigingen aangebracht:
1° een punt 7°/1 wordt ingevoegd, dat luidt als volgt:
“7°/1 koninklijk besluit van 15 maart 1968: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;”;
2° een punt 12° en 13° worden toegevoegd, die luiden als volgt:
“12° ceremonieel vervoer: vervoer vermeld in artikel 2, 1°, van het ministerieel besluit van 21 december 2020 over de emissienormen voor ceremonieel vervoer en het vervoer van personen met verminderde mobiliteit én uitsluitend vergund als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende het individueel bezoldigd personenvervoer;
13° LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig toegang verschaft tot de lage emissiezone en enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien;”.
```

### flemish-lez-amendment-decree-2023-09-22 p-77edff6124651ccc0d87333c (cited by lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3, lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036)

```text
In artikel 2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017 en gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2019, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen door wat volgt:
“§1. Ter uitvoering van artikel 4, §1, van het decreet van 27 november 2015 is de toegang tot een LEZ toegestaan voor de voertuigen die vallen onder een of meer van de volgende categorieën:
1° de motorvoertuigen die niet behoren tot de motorvoertuigen van categorie M, N of T;
2° de motorvoertuigen van de categorie M en N die voldoen aan de volgende voorwaarden:
a) vanaf 1 maart 2016 tot en met 31 december 2019: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm IV of 4;
2) motorvoertuigen waarvan de dieselmotor voldoet aan Euronorm III of 3, op voorwaarde dat die voertuigen uitgerust zijn met een roetfilter die de bevoegde instantie heeft gecertificeerd en die minstens 30% van het roet opvangt;
3) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm I of 1;
b) vanaf 1 januari 2020 tot en met 31 december 2025: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm V of 5;
2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm II of 2;
c) vanaf 1 januari 2026 tot en met 31 december 2026: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen van de categorie M en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm VI of 6;
2) motorvoertuigen van de categorie M en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm III of 3;
d) vanaf 1 januari 2027 tot en met 31 december 2027: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm VI of 6;
2) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm III of 3;
e) vanaf 1 januari 2028 tot en met 31 december 2030: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm 6d;
```

### flemish-lez-amendment-decree-2023-09-22 p-f0aae65fc568aab35e5e7188 (cited by lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3, lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036)

```text
2) motorvoertuigen van de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm VI;
3) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm IV of 4;
f) vanaf 1 januari 2031 tot en met 31 december 2034: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen van de categorie M2, klasse III of B, de categorie M3, klasse III of B, de categorie N2 en de categorie N3 waarvan de dieselmotor ten minste voldoet aan Euronorm VI;
2) motorvoertuigen van de categorie M2, klasse III of B, van de categorie N1, klasse II of III en van de categorie N2 waarvan de dieselmotor ten minste voldoet aan Euronorm 6d;
3) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm VI of 6;
g) vanaf 1 januari 2035: motorvoertuigen van de categorie M2, klasse III of klasse B, de categorie M3, klasse III of klasse B, de categorie N2 en de categorie N3 waarvan de benzine-, aardgas- of dieselmotor ten minste voldoet aan Euronorm VIe;
3° de motorvoertuigen van de categorie T die voldoen aan de volgende voorwaarden:
a) vanaf 1 januari 2016 tot en met 31 december 2019: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIa;
b) vanaf 1 januari 2020 tot en met 31 december 2025: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIb;
c) vanaf 1 januari 2026: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IV;
d) vanaf 1 januari 2028: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase V;
4° in afwijking van punt 1°, 2° en 3° zijn al de volgende voertuigen altijd toegelaten:
a) elektrische voertuigen of door waterstof aangedreven voertuigen;
b) de prioritaire voertuigen, vermeld in artikel 37 van de Wegcode;
c) uitzonderlijke voertuigen als vermeld in artikel 3 van het koninklijk besluit van 2 juni 2010 betreffende het wegverkeer van uitzonderlijke voertuigen, die beschikken over een geldige vergunning;
d) de voertuigen van de krijgsmacht;
e) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op hetzelfde adres als de titularis van de nummerplaat, recht heeft op een verhoogde tegemoetkoming en houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode. De toegang geldt voor vijf jaar;
f) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap of voor het besturen door een persoon met een handicap, waarvoor de bevoegde overheidsinstantie een goedkeuring van de aanpassing van een voertuig heeft afgeleverd, en waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode. De toegang geldt voor vijf jaar;
g) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, geregistreerd is als mantelzorger met sociaal voordeel en waarbij de zorgvrager of de titularis van de nummerplaat gedomicilieerd is in de LEZ. De toegang geldt voor vijf jaar;
```

### flemish-lez-amendment-decree-2023-09-22 p-7bbc98139f770ebf4aef1ca9 (cited by lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3, lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036)

```text
h) de voertuigen die voorzien zijn van een automatische schakeling, waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode en bovendien beschikt over een rijgeschiktheidsattest waarop de code 10.02 vermeld wordt. De toegang geldt voor vijf jaar;
i) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap en die worden ingeschakeld in het kader van het decreet van 21 december 2012 tot compensatie van de openbaredienstverplichting tot het vervoer van personen met een handicap of een ernstig beperkte mobiliteit;
j) de voertuigen die uitgerust zijn met een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen, en die geen voertuigen zijn als vermeld in punt e), f), g) of i). De voormelde afwijking wordt niet toegekend aan de voertuigen van de categorie M2 en M3 voor klasse A, koetswerkcode CV, klasse I, koetswerkcode CE, CF, CG en CH en klasse II, koetswerkcode CM, CN, CO en CP als vermeld in artikel 1, §1, van het koninklijk besluit van 15 maart 1968. De toegang geldt voor vijf jaar;
k) mobiele kranen als vermeld in artikel 1, §2, 74, van het koninklijk besluit van 15 maart 1968;
l) tot en met 31 december 2030: de motorvoertuigen van de categorie T met een vermogen lager dan 130kW.
Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen toegang op basis van hun verbrandingsmotor.”
2° in paragraaf 3, 4°, wordt de tabel vervangen door wat volgt:
“
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 oktober 1993 tot en met 30 september 1996 euro I
vanaf 1 oktober 1996 tot en met 30 september 2001 euro II
vanaf 1 oktober 2001 tot en met 30 september 2006 euro III
vanaf 1 oktober 2006 tot en met 31 december 2011 euro IV
vanaf 1 januari 2012 tot en met 31 augustus 2016 euro 5
vanaf 1 september 2016 tot en met 31 december 2021 euro 6
Vanaf 1 januari 2022 euro 6d
”;
3° aan paragraaf 5 wordt de volgende zin toegevoegd:
“Bij laattijdige registratie kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.”;
4° paragraaf 6 wordt vervangen door wat volgt:
```

### flemish-lez-amendment-decree-2023-09-22 p-8f2a730ac4abe21fe8f43196 (context by lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3, lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036)

```text
“§6. In dit artikel wordt verstaan onder:
1° emissienorm van fase I, II, IIIa, IIIb, IV en V: de norm voor motorvoertuigen die niet voor de weg bestemd zijn en die voldoen aan de emissiestandaarden, vermeld in richtlijn nr. 97/68/EG van het Europees Parlement en de Raad van 16 december 1997 betreffende de onderlinge aanpassing van de wetgevingen van de lidstaten inzake maatregelen tegen de uitstoot van verontreinigende gassen en deeltjes door inwendige verbrandingsmotoren die worden gemonteerd in niet voor de weg bestemde mobiele machines en verordening (EU) 2016/1628 van het Europees Parlement en de Raad van 14 september 2016 inzake voorschriften met betrekking tot emissiegrenswaarden voor verontreinigende gassen en deeltjes en typegoedkeuring voor in niet voor de weg bestemde mobiele machines gemonteerde interne verbrandingsmotoren, tot wijziging van Verordeningen (EU) nr. 1024/2012 en (EU) nr. 167/2013, en tot wijziging en intrekking van Richtlijn 97/68/EG;
2° Euronorm I, II, III, IV, V, EEV, VI en VIe: de norm voor zwaar vervoer dat voldoet aan de emissiestandaarden, vermeld in richtlijn 88/77/EEG van de Raad van 3 december 1987 inzake de onderlinge aanpassing van de wetgevingen van de Lid-Staten met betrekking tot de maatregelen die moeten worden genomen tegen de emissie van gasvormige verontreinigingen door dieselmotoren, bestemd voor het aandrijven van voertuigen, richtlijn 2005/55/EG van het Europees Parlement en de Raad van 28 september 2005 inzake de onderlinge aanpassing van de wetgevingen van de lidstaten met betrekking tot maatregelen tegen de emissie van verontreinigende gassen en deeltjes door voertuigmotoren met compressieontsteking en de emissie van verontreinigende gassen door op aardgas of vloeibaar petroleumgas lopende voertuigmotoren met elektrische ontsteking en verordening (EG) nr. 595/2009 van het Europees Parlement en de Raad van 18 juni 2009 betreffende de typegoedkeuring van motorvoertuigen en motoren met betrekking tot emissies van zware bedrijfsvoertuigen (Euro VI) en de toegang tot reparatie- en onderhoudsinformatie, tot wijziging van verordening (EG) nr. 715/2007 en richtlijn 2007/46/EG en tot intrekking van de richtlijnen 80/1269/EEG, 2005/55/EG en 2005/78/EG;
3° Euronorm 1, 2, 3, 4, 5, 6, 6d-temp en 6d: voor de voertuigen van categorie M en N de norm voor personenwagens en lichte vrachtauto's die voldoen aan de bijbehorende emissiestandaarden, vermeld in richtlijn 70/220/EEG van de Raad van 20 maart 1970 inzake de onderlinge aanpassing van de wetgevingen der Lid-Staten met betrekking tot de maatregelen die moeten worden genomen tegen de luchtverontreiniging door gassen afkomstig van motoren met elektrische ontsteking in motorvoertuigen, verordening (EG) nr. 715/2007 van het Europees Parlement en de Raad van 20 juni 2007 betreffende de typegoedkeuring van motorvoertuigen met betrekking tot emissies van lichte personen- en bedrijfsvoertuigen (Euro 5 en Euro 6) en de toegang tot reparatie- en onderhoudsinformatie, en verordening (EG) nr. 692/2008 wat de emissies van lichte personen- en bedrijfsvoertuigen (Euro 6) betreft;
4° gewichtsklasse I, II en III: de gewichtsklasse van een bestelwagen, vermeld in bijlage I bij de voormelde verordening (EG) nr. 715/2007;
5° referentiemassa: de referentiemassa, vermeld in artikel 3, punt 3, van de voormelde verordening (EG) nr. 715/2007;
6° verblijfsregister: de vermelding van het feit dat een minderjarige gedeeltelijk, al dan niet op gelijkmatig verdeelde wijze, verblijft bij de ouder die huisvesting verleent, als vermeld in artikel 1, eerste lid, 31° en 32°, van het koninklijk besluit van 16 juli 1992 tot vaststelling van de informatie die opgenomen wordt in de bevolkingsregisters en in het vreemdelingenregister;
7° klasse I, II, III, A en B: de klasse van de voertuigen van categorie M2 en M3, vermeld in artikel 1 van het koninklijk besluit van 15 maart 1968;
8° hybridevoertuig: een voertuig, aangedreven door een elektrische motor en een verbrandingsmotor.
De emissiestandaarden, vermeld in paragraaf 1, 1° tot en met 3°, zijn opgenomen in de bijlage die bij dit besluit is gevoegd.”.
```

### flemish-lez-amendment-decree-2023-09-22 p-a6683353b441e3e9125e7149 (cited by lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3)

```text
Artikel 3 van hetzelfde besluit wordt vervangen door wat volgt:
“Art. 3. Bij het onderwerpen aan voorwaarden voor toegang tot een LEZ ter uitvoering van artikel 4, §2, van het decreet van 27 november 2015 gelden de volgende bepalingen:
1° de toegangsvoorwaarden worden gedifferentieerd in functie van de emissie van de voertuigen, waarbij voertuigen met hogere emissies aan strengere voorwaarden worden onderworpen. Hierop kan een uitzondering voorzien worden voor ceremonieel vervoer, voor voertuigen die blijkens hun bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle, onderhoud van infrastructuur en installaties van algemeen belang, en voor voertuigen die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
2° een individuele toelating voor een voertuig wordt altijd in de tijd beperkt tot maximaal één jaar en is hernieuwbaar en kan worden verleend aan de volgende categorieën van voertuigen:
a) voertuigen van categorie M en N, andere dan de voertuigen vermeld in 1°, waarvan de dieselmotor ten minste voldoet aan de volgende normen:
1) tot en met 31 december 2025: euro 4 of euro IV;
2) tot en met 31 december 2027: euro 5 of euro V;
3) tot en met 31 december 2030: euro 6 of euro VI;
4) vanaf 1 januari 2031: euro 6d of euro VI;
b) voertuigen van categorie M en N, andere dan de voertuigen vermeld in 1°, waarvan de benzinemotor ten minste voldoet aan de volgende normen:
1) tot en met 31 december 2034: euro 5 of euro V;
2) vanaf 1 januari 2035: euro 6 of euro VI;
c) voertuigen bedoeld in artikel 3, 1°, tweede lid, van dit besluit;
d) voertuigen voor ambulante handel, markten en foren;
3° onverminderd punt 2° kan aan alle voertuigen op maximaal twaalf dagen per jaar een LEZ-dagpas toegekend worden. Bij de toekenning van een LEZ-dagpas is geen verdere differentiatie in functie van emissies vereist;
4° De gemeenten bepalen de verdere toekenningsvoorwaarden van een individuele toelating en van de LEZ-dagpas. Bij de toekenning van een individuele toelating vermeld in punt 2°, a) en b), houdt de gemeente rekening met een mogelijk beperkte financiële draagkracht van de titularis van de nummerplaat. Er is sprake van een beperkte financiële draagkracht als de titularis recht heeft op een verhoogde tegemoetkoming.
Als een voertuig een LEZ betreedt zonder voorafgaande individuele toelating, kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.”.
```

### flemish-lez-amendment-decree-2023-09-22 p-4e617b78d7d23bcba0e9f679 (cited by lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3)

```text
Aan artikel 4, §1, eerste lid, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 6 september 2019, worden de volgende wijzigingen aangebracht:
1° in punt 2° wordt de zinsnede “artikel 2, §1, eerste lid, 4°, e), f) en h)” vervangen door de zinsnede “artikel 2, §1, eerste lid, 4°, e), f), g), h) en j)”;
2° in punt 3° wordt de zinsnede “tot en met 31 december 2028” vervangen door de zinsnede “tot en met 31 december 2030”.
```

### flemish-lez-amendment-decree-2023-09-22 p-6be11df4baecf4b4f56119f9 (context by lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3, lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036)

```text
De gemeenten bevestigen het ingaan van nieuwe voorwaarden vermeld in art.2, 1°, 2° en 3° zoals bepaald in art.3, §2 van het Decreet betreffende lage-emissiezones.
```

### flemish-lez-amendment-decree-2023-09-22 p-a054d158df4241ca25d91d1a (cited by lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3, lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036)

```text
Dit besluit treedt in werking 6 maanden na de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-lez-amendment-decree-2023-09-22 p-21b3c77baf83c0c2aa412be5 (context by lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3, lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036)

```text
De Vlaamse minister, bevoegd voor omgeving, is belast met de uitvoering van dit besluit.
```

### flemish-lez-amendment-decree-2023-09-22 p-4a459a5e3a5756247c528e22 (cited by lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3)

```text
Rechtsgronden
Dit besluit is gebaseerd op:
- het decreet van 27 november 2015 betreffende lage-emissiezones, artikel 4, §1, en artikel 5, gewijzigd bij de decreten van 8 juni 2018 en 7 december 2018, artikel 8, vervangen bij het decreet van 3 mei 2019, en artikel 10, gewijzigd bij het decreet van 3 mei 2019.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financiën heeft advies gegeven op 17 augustus 2022;
- De Milieu- en Natuurraad van Vlaanderen (MINA-raad) heeft advies gegeven op 24 november 2022;
- Er is op 20 juli 2023 bij de Raad van State een aanvraag ingediend voor een advies binnen 30 dagen, verlengd met 15 dagen, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973. Het advies is niet meegedeeld binnen die termijn. Daarom wordt artikel 84, § 4, tweede lid, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973, toegepast.
Motivering
Dit besluit is gebaseerd op de volgende motieven:
- De ervaring leert dat het besluit onvoldoende rekening houdt met bepaalde specifieke situaties. Daarom wordt een aantal sociale correcties aangebracht: de vrijstellingen worden uitgebreid naar de ouders van een gehandicapt kind dat bij de andere ouder is geregistreerd, naar mantelzorgers waarbij de mantelzorger en/of de zorgvrager gedomicilieerd is in de LEZ en naar voertuigen die omwille van medische redenen voorzien zijn van een automatische schakeling. De toepassing van het sociale tarief wordt niet langer enkel voorbehouden aan inwoners van de LEZ. Anderzijds worden de afwijkingsmogelijkheden voor bussen met een verlaagde instap geschrapt omdat deze afwijking oneigenlijk gebruikt wordt.
- Er zijn beperkte juridisch-technische correcties nodig, vooral wat betreft de verwijzingen naar het KB van 15 maart 1968.
- Net zoals voor de verkeersbelastingen wordt ervoor gekozen plug-in hybride wagens niet langer vrij te stellen, maar deze voertuigen net als de andere voertuigen te behandelen op basis van hun euronorm.
- Er moet tegemoet gekomen worden aan het arrest van de Raad van State dd. 1 februari 2022 (arrest nr. 252.839).
- Het is nodig om duidelijkheid te geven over de volgende fasen voor wat betreft de toegang van voertuigen tot de LEZ.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### brussels-lez-decree-2024-03-14 p-dae1a769b48a1d947ffd58bf (context by lk-87dcd732-4c20-456a-a0dc-d63b93e96314)

```text
Art. 6. In artikel 9 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
a) in het eerste lid worden de woorden "met uitzondering van de voertuigen bedoeld in artikel 5, § 2, 1° " opgeheven;
b) het derde lid wordt vervangen als volgt:
"Elke registratie dient, voordat het betrokken voertuig in de lage-emissiezone rijdt, aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. Indien de bestuurder in de onmogelijkheid was om zich vooraf te registreren, kan de registratie, nog worden aangevraagd uiterlijk de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse."
```

### brussels-lez-decree-2024-03-14 p-c13bde9c0a7aff6b697be2ae (cited by lk-87dcd732-4c20-456a-a0dc-d63b93e96314, lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Art. 7. In bijlage 1 bij hetzelfde besluit, in de tabel onder punt "5. Voertuigen van categorie M3, N3 of N2 waarvan de referentiemassa meer dan 2.610 kg bedraagt", in de laatste rij, tweede kolom, worden de woorden "Euro Ve" vervangen door de woorden "Euro VIe".
```

### brussels-lez-decree-2024-03-14 p-1ded4343fc036942bf8fe52d (cited by lk-87dcd732-4c20-456a-a0dc-d63b93e96314, lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Art. 8. De artikelen 4 en 6, b) treedt in werking op de dag van publicatie in het Belgisch Staatsblad.
De artikelen 3, a), b) en c), en 6, a), treden in werking op 1 januari 2025.
```

### flemish-lez-government-decree-2025-11-28 p-892dacde8be074035ca6b403 (context by lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036)

```text
Rechtsgronden
Dit besluit is gebaseerd op:
- het decreet van 27 november 2015 betreffende lage-emissiezones, artikel 4, § 1, eerste lid, en § 2, tweede lid.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financiën heeft advies (KS/2025003362) gegeven op 17 september 2025.
- De Raad van State heeft advies 78.245/1 gegeven op 22 oktober 2025.
Motivering
Dit besluit is gebaseerd op de volgende motieven:
- Op basis van de huidige luchtkwaliteitsnormen is in het regeerakkoord opgenomen dat het wettelijk kader niet verder verstrengt dan de voorwaarden die op 1 september 2023 van kracht waren.
- De lokale overheden kunnen zelf bepalen aan welke voertuigen ze een individuele toelating toekennen om af te wijken van de toelatingsvoorwaarden in de LEZ.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-lez-government-decree-2025-11-28 p-b6f2c08f8db2b3ab8b7bdbf2 (cited by lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036)

```text
In artikel 2 van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017 en gewijzigd bij de besluiten van de Vlaamse Regering van 6 september 2019, 22 september 2023 en 26 april 2024, wordt paragraaf 1 vervangen door wat volgt:
"§ 1. Ter uitvoering van artikel 4, § 1, van het decreet van 27 november 2015 is de toegang tot een LEZ toegestaan voor de voertuigen die vallen onder een of meer van de volgende categorieën:
1° de motorvoertuigen die niet behoren tot de motorvoertuigen van categorie M, N of T;
2° de motorvoertuigen van de categorie M en N die voldoen aan de volgende voorwaarden:
a) vanaf 1 maart 2016 tot en met 31 december 2019:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm IV of 4;
2) motorvoertuigen waarvan de dieselmotor voldoet aan Euronorm III of 3, op voorwaarde dat die voertuigen uitgerust zijn met een roetfilter die de bevoegde instantie heeft gecertificeerd en die minstens 30% van het roet opvangt;
3) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm I of 1;
b) vanaf 1 januari 2020:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm V of 5;
2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm II of 2;
3° de motorvoertuigen van de categorie T die voldoen aan de volgende voorwaarden:
a) vanaf 1 januari 2016 tot en met 31 december 2019: de motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIa;
b) vanaf 1 januari 2020: de motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIb;
4° in afwijking van punt 1°, 2° en 3° zijn al de volgende voertuigen altijd toegelaten:
a) elektrische voertuigen of door waterstof aangedreven voertuigen;
b) de prioritaire voertuigen, vermeld in artikel 37 van de Wegcode;
c) uitzonderlijke voertuigen als vermeld in artikel 3 van het koninklijk besluit van 2 juni 2010 betreffende het wegverkeer van uitzonderlijke voertuigen, die beschikken over een geldige vergunning;
d) de voertuigen van de krijgsmacht;
e) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op hetzelfde adres als de titularis van de nummerplaat, recht heeft op een verhoogde tegemoetkoming en houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode. De toegang geldt voor vijf jaar;
```

### flemish-lez-government-decree-2025-11-28 p-a354e8a9fef68c3e5fc882bc (context by lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036)

```text
f) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap of voor het besturen door een persoon met een handicap, waarvoor de bevoegde overheidsinstantie een goedkeuring van de aanpassing van een voertuig heeft afgeleverd, en waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode. De toegang geldt voor vijf jaar;
g) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, geregistreerd is als mantelzorger met sociaal voordeel en waarbij de zorgvrager of de titularis van de nummerplaat gedomicilieerd is in de LEZ. De toegang geldt voor vijf jaar;
h) de voertuigen die voorzien zijn van een automatische schakeling, waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode, en bovendien beschikt over een rijgeschiktheidsattest waarop de code 10.02 vermeld wordt. De toegang geldt voor vijf jaar;
i) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap en die worden ingeschakeld in het kader van de toepassing van het decreet van 21 december 2012 tot compensatie van de openbaredienstverplichting tot het vervoer van personen met een handicap of een ernstig beperkte mobiliteit;
j) de voertuigen die uitgerust zijn met een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen, en die geen voertuigen zijn als vermeld in punt e), f), g) of i). De afwijking wordt niet toegekend aan de voertuigen van de categorie M2 en M3 voor klasse A, koetswerkcode CV, klasse I, koetswerkcode CE, CF, CG en CH en klasse II, koetswerkcode CM, CN, CO en CP als vermeld in artikel 1, § 1, van het koninklijk besluit van 15 maart 1968. De toegang geldt voor vijf jaar;
k) mobiele kranen als vermeld in artikel 1, § 2, 74, van het koninklijk besluit van 15 maart 1968;
l) tot en met 31 december 2030: de motorvoertuigen van de categorie T met een vermogen lager dan 130kW;
m) de voertuigen die niet in België ingeschreven zijn die sinds meer dan dertig jaar in gebruik zijn genomen. De toegang geldt voor vijf jaar;
n) de voertuigen die in België ingeschreven zijn onder een van de kentekenplaten, vermeld in artikel 4, § 2, van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, als ze sinds meer dan dertig jaar in gebruik zijn genomen.
Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen toegang op basis van hun verbrandingsmotor.".
```

### flemish-lez-government-decree-2025-11-28 p-5eb532cb5c7e17e243841078 (context by lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036)

```text
In artikel 2 van hetzelfde besluit wordt een zesde paragraaf toegevoegd:
"§ 6. Op basis van het voortgangsrapport dat in het kader van het Luchtbeleidsplan wordt opgesteld, zal de Vlaamse Regering, en voor het eerst in 2027, de effecten van de LEZ evalueren. In functie hiervan zal zij een beslissing nemen over, indien nodig, het verstrengen van de toegangsvoorwaarden vermeld in § 1 of, indien mogelijk, het afschaffen van het LEZ-kader.".
```

### flemish-lez-government-decree-2025-11-28 p-b310428ff76e687f962ed399 (cited by lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036)

```text
Dit besluit treedt in werking op 15 december 2025.
```

### flemish-lez-government-decree-2025-11-28 p-5b76479122165e8deabba71e (context by lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### constitutional-court-2025-115 p-b9604698bf1afeaacebbe95b (cited by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
doet aan de rechten van een bepaalde bevolkingscategorie.
B.11.4. Rekening houdend met die elementen, blijkt niet dat het argument dat is afgeleid
uit de bescherming van de gezinnen met een laag inkomen de aanzienlijke achteruitgang kan
verantwoorden van het beschermingsniveau van het recht op gezondheid en van het recht op
een gezond leefmilieu die de bestreden veralgemeende maatregel met zich meebrengt.
B.12. Ten aanzien van de specifieke realiteit van het Brusselse Hoofdstedelijke Gewest,
met name van de context van het er bestaande drukke wegverkeer, en bij ontstentenis van een
verplichting tot samenwerking ter zake, kan de omstandigheid dat de andere gewesten het
tijdschema van hun eigen lage-emissiezones hebben uitgesteld, voorts een aanzienlijke
achteruitgang van het beschermingsniveau van het recht op gezondheid en van het recht op een
gezond leefmilieu op zich niet verantwoorden. Het is overigens niet aangetoond dat het niet
uitstellen van de inwerkingtreding van de fase 2025 van de lage-emissiezone tot een
economische afzondering van het Brusselse Hoofdstedelijke Gewest leidt. Het feit dat er tal van
pendelaars zijn, van wie overigens niet is aangetoond dat hun voertuig door het uitstel wordt
getroffen, doet daaraan geen afbreuk.
B.13. In het beperkte kader van het onderzoek waartoe het Hof vermag over te gaan bij de
behandeling van de vordering tot schorsing, dient het middel dat is afgeleid uit de schending
van artikel 23 van de Grondwet als ernstig te worden beschouwd in de zin van artikel 20, 1°,
van de bijzondere wet van 6 januari 1989.
B.14. Daar is voldaan aan de twee in artikel 20, 1°, van de bijzondere wet van 6 januari
```

### constitutional-court-2025-115 p-ef1129257c2a4cb844ac767e (cited by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
1989 voorgeschreven grondvoorwaarden om tot de schorsing te kunnen besluiten, dient deze te
worden bevolen.
ECLI:BE:GHCC:2025:ARR.115
22
Om die redenen,
het Hof
schorst de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025 « tot
wijziging van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht,
Klimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in de lage-emissiezone
tot 31 december 2026 ».
Aldus gewezen in het Frans, het Nederlands en het Duits, overeenkomstig artikel 65 van
de bijzondere wet van 6 januari 1989 op het Grondwettelijk Hof, op 11 september 2025.
De griffier, De voorzitter,
Nicolas Dupont Pierre Nihoul
ECLI:BE:GHCC:2025:ARR.115
```

### constitutional-court-2025-115 p-1abbf3ac6e8423684d63b527 (context by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
B.8.2. Artikel 23 van de Grondwet bepaalt dat ieder het recht heeft om een menswaardig
leven te leiden. Daartoe waarborgen de onderscheiden wetgevers, rekening houdend met de
overeenkomstige plichten, de economische, sociale en culturele rechten, waarvan ze de
voorwaarden voor de uitoefening bepalen. Artikel 23 van de Grondwet bepaalt niet wat die
rechten, waarvan enkel het beginsel wordt uitgedrukt, impliceren, waarbij elke wetgever ermee
is belast die rechten te waarborgen, overeenkomstig het tweede lid van dat artikel, rekening
houdend met de overeenkomstige plichten.
B.8.3. Artikel 23, derde lid, 2° en 4°, van de Grondwet draagt de bevoegde wetgevers op
om het recht op bescherming van de gezondheid en het recht op de bescherming van een gezond
ECLI:BE:GHCC:2025:ARR.115
16
leefmilieu te waarborgen. Ter bescherming van de menselijke gezondheid en het leefmilieu, is
het van bijzonder belang dat de uitstoot van schadelijke luchtverontreinigende stoffen wordt
vermeden, voorkomen of verminderd.
B.8.4. Artikel 23 van de Grondwet bevat een standstill-verplichting die eraan in de weg
staat dat de bevoegde wetgever het beschermingsniveau dat wordt geboden door de van
toepassing zijnde wetgeving, in aanzienlijke mate vermindert zonder redelijke verantwoording.
B.9.1. Zoals in B.1.5 is vermeld, is de toepasselijke versie van artikel 3.2.16 van het
Brussels Wetboek van Lucht, Klimaat en Energiebeheersing bij de aanneming van de bestreden
ordonnantie, de versie die ten uitvoer was gelegd bij artikel 5 van het besluit van 25 januari
```

### constitutional-court-2025-115 p-74414279c0b51514fc5b119a (cited by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
2018, zoals vervangen bij het besluit van 30 juni 2022, dat meer in het bijzonder het tijdschema
omvat dat is vastgesteld in de tabel van artikel 5, § 1, 3°, die in werking is getreden op 1 januari
2025. Dat tijdschema voorziet erin dat enkel de volgende categorieën van voertuigen in de lage-
emissiezone zijn toegelaten : M1, N1-I, N1-II, N1-III en M2 (Diesel minimum Euro 6, Benzine,
LPG, CNG minimum Euro 3); M3 van klasse I, II, en A, M3 van klasse III en B, N2 en N3
(Diesel minimum Euro VI, Benzine, LPG, CNG minimum Euro III); L1, L2 (Benzine, LPG,
CNG minimum Euro 5); L3, L4 en L5 (Benzine, LPG, CNG minimum Euro 3). De lage-
emissiezone in het algemeen, en het voormelde tijdschema in het bijzonder, zijn gebaseerd op
de positieve effecten ervan op de vermindering van de broeikasgasemissies, die bijdraagt tot
een doeltreffende bescherming van het leefmilieu en van het klimaat en tot de verbetering van
de luchtkwaliteit.
In tegenstelling tot wat de voorzitter van het Brussels Hoofdstedelijk Parlement aanvoert,
kan die inwerkingtreding niet worden betwist, niettegenstaande de bedoeling waarop de
ordonnantie van 17 oktober 2024 steunt en het feit dat de administratie feitelijk de verkeerde
wetgeving heeft toegepast. De zin van een wetsbepaling kan immers niet worden omgebogen
door verklaringen die aan de aanneming ervan zijn voorafgegaan, te laten voorgaan op de
duidelijke tekst van die bepaling.
B.9.2. Met de bestreden ordonnantie worden bepaalde voertuigen die niet in de lage-
emissiezone mochten rondrijden op 1 januari 2025, opnieuw tot die zone toegelaten, met
terugwerkende kracht tot die datum, tot 31 december 2026. Het gaat met name om Euro 5-
```

### constitutional-court-2025-115 p-b9806dd2968d24968255078b (context by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
dieselvoertuigen (ingeschreven tussen 1 januari 2011 en 31 augustus 2015) en Euro 2-benzine-,
ECLI:BE:GHCC:2025:ARR.115
17
LPG- en CNG-voertuigen (ingeschreven tussen 1 januari 1997 en 31 december 2000). Zoals de
Raad van State heeft opgemerkt, vermindert de Brusselse ordonnantiegever, door een dergelijk
uitstel, het beschermingsniveau van het recht op gezondheid en van het recht op een gezond
leefmilieu.
B.10.1. De bescherming van het leefmilieu en de gezondheid vormt een belangrijke
maatschappelijke bekommernis. In dat opzicht passen de normen met betrekking tot de
luchtkwaliteit in een internationale context. Op Europees niveau is de toepasselijke norm de
richtlijn 2008/50/EG van het Europees Parlement en de Raad van 21 mei 2008 « betreffende de
luchtkwaliteit en schonere lucht voor Europa », gewijzigd en vervolgens herschikt bij de
richtlijn (EU) 2024/2881 van het Europees Parlement en de Raad van 23 oktober 2024
« betreffende de luchtkwaliteit en schonere lucht voor Europa (herschikking) » (hierna : de
richtlijn van 23 oktober 2024). De aanhef van die richtlijn vermeldt dat « de Commissie zich
ertoe [heeft] verbonden om de luchtkwaliteit verder te verbeteren en de luchtkwaliteitsnormen
van de Unie beter op de aanbevelingen van de Wereldgezondheidsorganisatie (WHO) af te
stemmen ». De WHO publiceert immers regelmatig richtsnoeren met betrekking tot de
luchtkwaliteit met als hoofddoel « luchtkwaliteitsniveaus voor te leggen die zijn vastgesteld op
basis van gezondheid en uitgedrukt in korte- of langetermijnconcentraties [...] en die worden
```

### constitutional-court-2025-115 p-ae0af05f60a9316e567e5e1f (context by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
bestaande waarborgniveau dat moet worden afgezet tegenover het waarborgniveau dat het
voorgelegde voorstel biedt, is bepaald in artikel 5, § 1, van het LEZ-besluit dat een ‘ zero-
emissie transitie ’ invoert door het geleidelijk of gefaseerd verstrengen van de toegangscriteria
voor de periode 2025-2035 om te komen tot een volledig verbod van diesel en
benzine/CNG/LPG voor bepaalde categorieën van voertuigen. Door het uitstel van de
inwerkingtreding van de volgende fase van de lage-emissiezone zorgt de ordonnantiegever voor
een achteruitgang in de bescherming van het recht op bescherming van de gezondheid en het
recht van de bescherming van een gezond leefmilieu.
Het strekt tot aanbeveling de toelichting van het voorstel aan te vullen met een beschrijving
van de omvang van de achteruitgang die het voorstel bewerkstelligt, en, voor het geval er sprake
is van een aanzienlijke achteruitgang ten opzichte van de bestaande wetgeving, met een
redelijke verantwoording daarvoor.
6.2. Ook moet rekening gehouden worden met het feit dat het Brusselse Hoofdstedelijke
Gewest in ieder geval gehouden blijft om te voldoen aan de supranationale verplichtingen op
het vlak van de bescherming van de luchtkwaliteit en de strijd tegen klimaatverandering, zoals
die onder meer voortvloeien uit richtlijn 2008/50/EG van het Europees Parlement en de Raad
van 21 mei 2008 ‘ betreffende de luchtkwaliteit en schonere lucht voor Europa ’ en
verordening (EU) 2021/1119 van het Europees Parlement en de Raad van 30 juni 2021 ‘ tot
vaststelling van een kader voor de verwezenlijking van klimaatneutraliteit, en tot wijziging van
Verordening (EG) nr. 401/2009 en Verordening (EU) 2018/1999 (“ Europese klimaatwet ”) ’.
```

### constitutional-court-2025-115 p-848737e7de9143a25a85f6f6 (cited by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
Het strekt dan ook tot aanbeveling niet alleen te verantwoorden waarom de geplande fase
met ingang van 2025 wordt uitgesteld, maar ook toe te lichten op welke manier de daarmee
beoogde vooruitgang in de luchtkwaliteit en reductie van broeikasemissies alsnog bereikt kan
worden met andere maatregelen » (pp. 6-7).
ECLI:BE:GHCC:2025:ARR.115
13
Ten aanzien van de voorwaarden van de schorsing
B.3. Naar luid van artikel 20, 1°, van de bijzondere wet van 6 januari 1989 op het
Grondwettelijk Hof (hierna : de bijzondere wet van 6 januari 1989) dient aan twee voorwaarden
te zijn voldaan opdat tot schorsing kan worden besloten :
- de middelen die worden aangevoerd moeten ernstig zijn;
- de onmiddellijke uitvoering van de bestreden maatregel moet een moeilijk te herstellen
ernstig nadeel kunnen berokkenen.
Daar de twee voorwaarden cumulatief zijn, leidt de vaststelling dat één van die
voorwaarden niet is vervuld tot verwerping van de vordering tot schorsing.
Wat betreft het risico van een moeilijk te herstellen ernstig nadeel
B.4.1. Wat het risico van een moeilijk te herstellen ernstig nadeel betreft, moet een
schorsing van een wetsbepaling door het Hof kunnen voorkomen dat voor de verzoekende partij
door de onmiddellijke toepassing van de bestreden norm een ernstig nadeel zou ontstaan dat bij
een eventuele vernietiging van die norm niet of nog moeilijk zou kunnen worden hersteld.
```

### constitutional-court-2025-115 p-ba5eb31563d4e1dd9f135686 (context by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
B.4.2. Uit artikel 22 van de bijzondere wet van 6 januari 1989 blijkt dat, om te voldoen
aan de tweede voorwaarde van artikel 20, 1°, van die wet, de persoon die een vordering tot
schorsing instelt, in zijn verzoekschrift concrete en precieze feiten moet uiteenzetten waaruit
voldoende blijkt dat de onmiddellijke toepassing van de bepaling waarvan hij de vernietiging
vordert, hem een moeilijk te herstellen ernstig nadeel kan berokkenen.
Die persoon moet met name het bestaan van het risico van een nadeel, de ernst en de
moeilijk te herstellen aard ervan en het verband tussen dat risico en de toepassing van de
bestreden bepaling aantonen.
ECLI:BE:GHCC:2025:ARR.115
14
B.5.1. Een van de verzoekende partijen, T.J., is een minderjarige die lijdt aan chronische
astma en allergieën. Zij voert aan dat het uitstel met twee jaar van de fase 2025 van de lage-
emissiezone haar ernstige gezondheidsproblemen kan verergeren en het aantal
ziekenhuisopnames en zware medicamenteuze behandelingen die zij al ondergaat, kan doen
toenemen, aangezien de pathologieën waaraan zij lijdt sterk verband houden met
luchtverontreiniging.
B.5.2. Uit het bij het verzoekschrift gevoegde medisch verslag blijkt dat de door T.J.
aangevoerde pathologieën zijn aangetoond. Tal van wetenschappelijke studies tonen aan dat
kinderen een kwetsbare groep vormen die vatbaar is voor de effecten van luchtverontreiniging.
(Sciensano, « Determinanten van Gezondheid: Luchtkwaliteit, Health Status Report »,
```

### constitutional-court-2025-115 p-0044d4165e5e12f33d3c25f9 (context by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
2024, p. 78). Er wordt ook niet verduidelijkt hoeveel het werkelijk kost om van een niet-
toegelaten voertuig over te gaan naar een voertuig dat volgens het oorspronkelijke tijdschema
in de lage-emissiezone is toegelaten. Uit niets blijkt dat de aankoop van een
tweedehandsvoertuig dat enkele jaren nieuwer is dan het oudere voertuig, waarin reeds in 2018
en meer nog in 2022 kon worden voorzien, de door de ordonnantiegever aangevoerde
belangrijke hindernis vormt. Die bewering geldt des te meer voor zelfstandigen, die fiscale
stimuli ter zake genieten. Ten slotte, zoals de verzoekende partij opmerkt, liet de geldende
regeling reeds een zekere flexibiliteit toe voor de gebruikers die het meest afhankelijk zijn van
hun voertuig.
B.11.3. Zoals de verzoekende partijen opmerken en zoals uit tal van studies blijkt, met
name uit een studie van het voormelde Observatorium, is de beoogde bevolkingscategorie
overigens eveneens de categorie die het meest kwetsbaar is voor luchtverontreiniging en de
eruit voortvloeiende gezondheidsproblemen. In dat verband is het door de bestreden maatregel
ingevoerde uitstel algemeen en niet doelgericht. Een groot aantal personen kan bijgevolg
verontreinigende stoffen blijven uitstoten die in de eerste plaats de personen zullen treffen die
de maatregel evenwel beoogt te beschermen. In dat opzicht kan de opeenvolging van
gezondheids-, energie- en inflatiecrises op zich die wanverhouding niet verantwoorden. Ook
ECLI:BE:GHCC:2025:ARR.115
21
het draagvlak bij de bevolking kan geen verantwoording bieden voor een maatregel die afbreuk
```

### constitutional-court-2025-115 p-2a0cea71dfd73dce31d2a3d0 (context by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
hebben om naar het werk te rijden, en dan in het bijzonder voor de inwoners van de stadsrand
waar de verbindingen met het openbaar vervoer minder goed zijn.
Daardoor kan de volgende fase van de LEZ leiden tot sociale uitsluiting en mensen
economisch kwetsbaar maken, omdat ze niet langer zelf vrij zullen kunnen kiezen hoe ze zich
verplaatsen, maar ze ertoe genoopt zullen zijn hun keuze te laten afhangen van externe en/of
maatschappelijke factoren (voornamelijk sociaal-economisch profiel, leeftijd, handicap,
zorgbehoevendheid en aanwezigheid van kinderen in het gezin, maar ook het algemene
vervoersaanbod, ruimtelijke ordening, werkplek (bijvoorbeeld in de rand), werkuren, financiële
middelen van het gezin, woonkosten en de mate waarin die samenhangen met de
verplaatsingsafstand, gezondheid enzovoort).
Gezinnen met een laag inkomen beschikken doorgaans het minst vaak over een
motorvoertuig, maar tegelijk worden net zij het meest getroffen door de inwerkingtreding van
de nieuwe fase, aangezien zij meestal een oud voertuig bezitten en de grootste moeite
ondervinden om het te vervangen.
Door de toegang voor die voertuigen te beperken, zullen bijgevolg op de eerste plaats
gezinnen met een laag inkomen en eenoudergezinnen worden benadeeld die zich geen ander
voertuig kunnen veroorloven.
Er dient op gewezen dat tal van Brusselse gezinnen economisch zwaar hebben geleden
onder de opeenvolgende crisissen van de voorbije jaren (corona- en energiecrisis) en dat de
huidige werkelijkheid er dus anders uitziet dan in 2018.
```

### constitutional-court-2025-115 p-fa947e697992a8e8dd648408 (cited by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
2.2. Een inwerkingtreding op 1 januari 2025 zal grote economische en maatschappelijke
gevolgen hebben.
De hoge aankoopprijs van een nieuw voertuig zou wel eens negatief kunnen doorwegen
voor allerlei werkende mensen die een eigen voertuig nodig hebben om hun beroep te kunnen
uitoefenen. Zo maken de geplande veranderingen sommige beroepsbeoefenaars, zoals
thuisverplegers en pakjesbezorgers, en aannemers en ambachtslieden in het algemeen bijzonder
kwetsbaar. Deze mensen moeten zich vaak met grote regelmaat en op wisselende tijdstippen
verplaatsen, wat het voor hen weinig praktisch of zelfs onmogelijk maakt om het openbaar
vervoer te gebruiken. Niet al deze beroepsbeoefenaars hebben echter voldoende financiële
middelen om hun voertuig te vervangen door een exemplaar dat voldoet aan de normen.
Wanneer ze zich geen aangepast voertuig kunnen aanschaffen, dreigen ze terecht te komen in
een situatie waarin ze niet in staat zijn hun beroep verder uit te oefenen, wat niet alleen een
weerslag zou hebben op hun inkomen, maar ook op de kwaliteit van de dienstverlening aan de
bevolking en op het economische weefsel van het gewest in het algemeen.
2.3 Door de inwerkingtreding uit te stellen, moet het mogelijk worden gemaakt samen te
werken met de andere gewesten en te voorkomen dat het gewest economisch wordt
afgezonderd
In de Belgische context is het essentieel om rekening te houden met de beslissingen van de
andere gewesten in verband met lage-emissiezones (LEZ).
Vlaanderen heeft besloten om de volgende fase van de Vlaamse LEZ uit te stellen, terwijl
```

### constitutional-court-2025-115 p-960652c733b00668b10c3222 (context by lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40)

```text
Wallonië zijn plannen voor een LEZ heeft ingetrokken. Door vast te houden aan de
ECLI:BE:GHCC:2025:ARR.115
20
vooropgestelde deadline van 31 december 2024 en zo het tegenovergestelde te doen van de
aanpassingen die Vlaanderen en Wallonië hebben doorgevoerd, dreigt de hoofdstad voortaan
economisch geïsoleerd te raken, met alle nadelige gevolgen vandien voor haar economische
weefsel en algemene aantrekkingskracht. De voorgestelde herziening moet het pad effenen om
intenser overleg te plegen over de volgende fasen en beter samen te werken met de andere
gewesten om de uitvoeringstermijnen zo goed mogelijk op elkaar af te stemmen » (Parl. St.,
Brussels Hoofdstedelijk Parlement, G.Z. 2024, A-10/1, pp. 3-4).
B.11.2. Uit de voormelde parlementaire voorbereiding blijkt dat de ordonnantiegever het
uitstel van fase 2025 van de lage-emissiezone die op 1 januari van hetzelfde jaar in werking is
getreden, wil verantwoorden door te verwijzen naar de situatie van de gezinnen met een laag
inkomen en van bepaalde beroepsbeoefenaars. De ordonnantiegever voert echter geen
elementen aan die de bewering staven volgens welke de te beschermen bevolkingscategorie in
werkelijkheid meestal de oudste voertuigen bezit. In dat verband geeft het door de
tussenkomende partij aangevoerde cijfer van 35 000 mogelijk betrokken wagens geen antwoord
op de vraag wie de eigenaars van die wagens zijn. Een dergelijke bewering lijkt daarentegen in
strijd met de conclusies van een verslag van het Observatorium voor Gezondheid en Welzijn
van Brussel-Hoofdstad (Vivalis Brussel, Gezondheidsindicatoren van het Brussels Gewest,
```

### brussels-lez-decree-2024-03-14 p-80e4e4c9ebcd1f962c981f24 (context by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Art. 3. In artikel 5, § 2 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
a) de bepaling onder 2° wordt vervangen als volgt:
"de voertuigen, waarbij de nummerplaathouder geregistreerd is als huisvesting verlenende ouder in de bevolkingsregisters of het vreemdelingenregister als vermeld in artikel 1, eerste lid, 31° en 32°, van het koninklijk besluit van 16 juli 1992 tot vaststelling van de informatie die opgenomen wordt in de bevolkingsregisters en in het vreemdelingenregister of als ouder vermeld staat op de geboorteakte en waarbij het kind houder is van de speciale kaart bedoeld in artikel 27.4.3. van de Wegcode of van een gelijkgesteld document zoals bedoeld in artikel 27.4.1van de Wegcode. Indien het kind reeds meerderjarig is, is het noodzakelijk dat hij of zij gedomicilieerd is op het adres van de andere ouder. De afwijking kan per ouder slechts voor één enkel voertuig worden gevraagd;";
b) een nieuw 2/1° wordt ingevoegd, luidende:
"de voertuigen waarvan de nummerplaathouder of een persoon die op het adres van de nummerplaathouder gedomicilieerd is, erkend is als mantelzorger met sociale rechten. De afwijking kan per mantelzorger slechts voor één enkel voertuig worden gevraagd;";
c) in de bepaling onder 3° worden de woorden "recht heeft op een verhoogde tegemoetkoming en", opgeheven;
d) in de bepaling onder 6° worden de woorden "artikel 4, § 3" vervangen door de woorden "artikel 4, § 2".
```

### brussels-lez-decree-2024-03-14 p-0299c0c237396fbf7972cccb (cited by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Art. 4. In artikel 6, § 3 van hetzelfde besluit, wordt het tweede lid vervangen als volgt:
"Elke LEZ-dagpas dient te worden aangeschaft voordat het betrokken voertuig in de lage-emissiezone rijdt. Indien de bestuurder in de onmogelijkheid was om vooraf een LEZ-dagpas te kopen, kan deze nog aangeschaft worden, uiterlijk op de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse."
```

### brussels-lez-decree-2024-03-14 p-dada938609ad70edf55137ef (context by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Art. 5. In artikel 8, eerste lid, van hetzelfde besluit wordt het woord "2° /1," ingevoegd tussen de woorden "2°, " en "3° ".
```

### brussels-lez-decree-2024-03-14 p-ae8186a4b17ef6f709f88d4b (context by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Art. 9. De minister bevoegd voor Leefmilieu, de minister bevoegd voor Financiën en de minister bevoegd voor Mobiliteit worden, elk voor wat zijn specifieke bevoegdheden betreft, belast met de uitvoering van dit besluit.
```

### brussels-lez-decree-2024-03-14 p-e51683e78c4cf5b158892870 (context by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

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
Dossiernummer : 2024031405
Naar boven
Naar boven
```

### brussels-lez-decree-2024-03-14 p-e503f007db3deec9a824c91f (cited by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Titel
2024002730
14 MAART 2024. - Besluit van de Brusselse Hoofdstedelijke Regering van 14/03/2024 tot wijziging, met het oog op het instellen van meer flexibiliteit voor mantelzorgers en personen met beperkte mobiliteit, van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 26 maart 2024
Nummer: 2024002730
bladzijde: 37271
Dossiernummer: 2024-03-14/05
Inwerkingtreding : 5 april 2024
Deze tekst wijzigt de volgende tekst:
2018030279
```

### brussels-lez-decree-2024-03-14 p-0236988158e4bc22d4716474 (context by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Inhoudstafel
```

