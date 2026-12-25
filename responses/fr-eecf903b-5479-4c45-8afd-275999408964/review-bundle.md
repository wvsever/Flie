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
  "seconds": 10.4,
  "detail": "run by the remote factory executor at 726c20695c3f1d61bc45541da464e5dbe41ed2e1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.4,
  "detail": "run by the remote factory executor at 726c20695c3f1d61bc45541da464e5dbe41ed2e1"
 }
]
```

## lk-9acb01e6-73d2-48b6-9fa1-fc7ab2e10006

- inputSha256: `612713ba3bbd6c4103ec4fdf354e749a2b7ab618b52ec7d55a56d51738cb56e7`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-97ac278373b7685ed5c1a7d8 (context), eu-driving-times-regulation-561-2006/p-71b967d8dfaff042ea5d87b4 (cited), eu-driving-times-regulation-561-2006/p-3f4f37bb7faea5ce62cab6e5 (context), eu-driving-times-regulation-561-2006/p-1e91e318ee20845929306966 (cited), eu-driving-times-regulation-561-2006/p-5498413ebd51948f8f2f01d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9acb01e6-73d2-48b6-9fa1-fc7ab2e10006","kind":"exception","title":"Urgent temporary driving-time derogation","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-71b967d8dfaff042ea5d87b4","quote":"In dringende gevallen kunnen de lidstaten onder uitzonderlijke omstandigheden voor een periode van ten hoogste 30 dagen een tijdelijke uitzondering toestaan, die naar behoren wordt gemotiveerd en onmiddellijk ter kennis van de Commissie wordt gebracht."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-1e91e318ee20845929306966","quote":"02006R0561 — NL — 31.12.2024 — 005.001"}],"actor":{"text":"Member State","evidenceIds":["e1"]},"action":{"text":"May grant duly justified temporary exception under exceptional urgent circumstances and notify Commission immediately.","evidenceIds":["e1"]},"timing":[{"text":"Maximum 30 days.","evidenceIds":["e1"]}],"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-12-31","evidenceIds":["e2"],"note":"Date of the archived EUR-Lex consolidation of Regulation (EC) No 561/2006, so the wording applies from this day at the latest. Art. 14(2) is marked as text of Regulation (EU) 2020/1054 (▼M3), published on 31 July 2020, whose start clause is not archived. The wording very probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9f21e4c7-a6c2-48f1-9bd3-d1e7a3b20002

- inputSha256: `584c4b66bbd11603105d5f3f2bef16c816060b0feb14392fedffc1dabd8729fe`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (context), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (cited), eu-driving-times-regulation-561-2006/p-2cf6e18a7d42caaa88f745d5 (context), eu-driving-times-regulation-561-2006/p-7addc1c2f58720f7775614e6 (context), eu-driving-times-regulation-561-2006/p-764b4abe0dc0a3a746db2e0b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-9f21e4c7-a6c2-48f1-9bd3-d1e7a3b20002","kind":"definition","title":"Road transport includes unladen journeys","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-5037a783b310e8cc0e78f73a","quote":"„wegvervoer”: iedere verplaatsing die geheel of gedeeltelijk over voor openbaar gebruik toegankelijke wegen plaatsvindt, in lege of beladen toestand, door een voertuig, bestemd voor het vervoer van personen of goederen;"},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-764b4abe0dc0a3a746db2e0b","quote":"Deze verordening treedt in werking op 11 april 2007, met uitzondering van artikel 10, lid 5, artikel 26, leden 3 en 4, en artikel 27, die in werking treden op 1 mei 2006."}],"actor":{"text":"Driver or transport undertaking","evidenceIds":["e1"]},"action":{"text":"Treat movements of a passenger or goods vehicle wholly or partly on publicly accessible roads as road transport, whether laden or unladen.","evidenceIds":["e1"]},"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-04-11","evidenceIds":["e2"],"note":"Art. 29 of Regulation (EC) No 561/2006 brings the Regulation into force on 11 April 2007; the definition in Art. 4(a) is not among the exceptions. The consolidation marks the quoted text as original text of 2006 (▼B). The older Regulation (EEC) No 3820/85 may have held a similar rule before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a2d8c3f1-a6c2-48f1-9bd3-d1e7a3b20003

- inputSha256: `bdde3b5a4a4bd9b046546b1735847a5e34c5fca9fc77cb8f4870789f9a896708`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (context), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (cited), eu-driving-times-regulation-561-2006/p-2cf6e18a7d42caaa88f745d5 (context), eu-driving-times-regulation-561-2006/p-7addc1c2f58720f7775614e6 (context), eu-driving-times-regulation-561-2006/p-764b4abe0dc0a3a746db2e0b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-a2d8c3f1-a6c2-48f1-9bd3-d1e7a3b20003","kind":"definition","title":"Driving break excludes other work","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-5037a783b310e8cc0e78f73a","quote":"„onderbreking”: elke periode waarin de bestuurder niet mag rijden en ook geen andere werkzaamheden mag verrichten en die uitsluitend dient om te rusten;"},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-764b4abe0dc0a3a746db2e0b","quote":"Deze verordening treedt in werking op 11 april 2007, met uitzondering van artikel 10, lid 5, artikel 26, leden 3 en 4, en artikel 27, die in werking treden op 1 mei 2006."}],"actor":{"text":"Driver within scope","evidenceIds":["e1"]},"action":{"text":"A break is a period during which driving and other work are not permitted and which is used exclusively for recuperation.","evidenceIds":["e1"]},"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-04-11","evidenceIds":["e2"],"note":"Art. 29 of Regulation (EC) No 561/2006 brings the Regulation into force on 11 April 2007; the definition in Art. 4(d) is not among the exceptions. The consolidation marks the quoted text as original text of 2006 (▼B). The older Regulation (EEC) No 3820/85 may have held a similar rule before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a83c907e-e25a-4b13-8c40-8df9b31c0007

- inputSha256: `a5d13edd7a705553cdbf1c512df629a55c3eed2c194a4a98495d221912be3380`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-6bbf35cc84010e87882d6657 (context), eu-driving-times-regulation-561-2006/p-049ebe81938ca8b78a3398aa (cited), eu-driving-times-regulation-561-2006/p-4455dd00a60f7c85e5ad38fe (context), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (cited), eu-driving-times-regulation-561-2006/p-2cf6e18a7d42caaa88f745d5 (cited), eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (cited), eu-driving-times-regulation-561-2006/p-d6d594c922620a5b29238f4c (cited), eu-driving-times-regulation-561-2006/p-345226454060e9557c296290 (context), eu-driving-times-regulation-561-2006/p-b4c562f964167e98419e6f45 (context), eu-driving-times-regulation-561-2006/p-8d96c1641e3841350bc57929 (cited), eu-driving-times-regulation-561-2006/p-ce5e81358f8ce5add6295ef0 (context), eu-driving-times-regulation-561-2006/p-a694eb58040964469d49c634 (context), eu-driving-times-regulation-561-2006/p-09a4cf69ec9516bcb5d89211 (cited), eu-driving-times-regulation-561-2006/p-bc58449cd239f4a6ffd73dcd (cited), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-57ee29088d55ec48907a3ce9 (context), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (context), eu-driving-times-regulation-561-2006/p-97ac278373b7685ed5c1a7d8 (context), eu-driving-times-regulation-561-2006/p-71b967d8dfaff042ea5d87b4 (cited), eu-driving-times-regulation-561-2006/p-3f4f37bb7faea5ce62cab6e5 (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-95ff0c1e7397c9c4c9bb49df (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-964aff1263e691484fb53cf3 (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-cdd2c8e75b666f73db082cec (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-8523fa06c755b5e67b95210d (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-fcce1177c6d43776cb12719f (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-ba841f428c0b5094a4612144 (context), eu-driving-times-regulation-561-2006/p-7addc1c2f58720f7775614e6 (context), eu-driving-times-regulation-561-2006/p-764b4abe0dc0a3a746db2e0b (cited), eu-driving-times-regulation-561-2006/p-1e91e318ee20845929306966 (cited), eu-driving-times-regulation-561-2006/p-5498413ebd51948f8f2f01d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a83c907e-e25a-4b13-8c40-8df9b31c0007","kind":"obligation","title":"Regulation (EC) No 561/2006, Article 8(2): a driver must have taken a new daily rest within 24 hours after the end of the previous daily or weekly rest, with separate rules for multi-manning and occasional passenger transport","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-049ebe81938ca8b78a3398aa","quote":"Binnen elke periode van 24 uur na het einde van de voorafgaande dagelijkse of wekelijkse rusttijd moet een bestuurder een nieuwe dagelijkse rusttijd genomen hebben."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-5037a783b310e8cc0e78f73a","quote":"„bestuurder”: iedere persoon die het voertuig bestuurt, zelfs gedurende een korte periode, of die zich in het voertuig bevindt is om het, als onderdeel van zijn verplichtingen, zonodig te kunnen besturen;"},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"Deze verordening is van toepassing op wegvervoer:"},{"id":"e4","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e5","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of"},{"id":"e6","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd."},{"id":"e7","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"Deze verordening is, ongeacht het land waar het voertuig is ingeschreven, van toepassing op wegvervoer dat plaatsvindt:"},{"id":"e8","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"uitsluitend binnen de Gemeenschap; of"},{"id":"e9","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e10","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-2cf6e18a7d42caaa88f745d5","quote":"„rust”: iedere ononderbroken periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken;"},{"id":"e11","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-2cf6e18a7d42caaa88f745d5","quote":"„dagelijkse rusttijd”: de dagelijkse periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken, en die een „normale dagelijkse rusttijd” en een „verkorte dagelijkse rusttijd” omvat;"},{"id":"e12","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-2cf6e18a7d42caaa88f745d5","quote":"„normale dagelijkse rusttijd”: een periode van rust van ten minste elf uur. De normale dagelijkse rusttijd kan ook worden opgesplitst in twee perioden, waarvan de eerste ten minste drie ononderbroken uren bedraagt en de tweede ten minste negen ononderbroken uren bedraagt;"},{"id":"e13","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-2cf6e18a7d42caaa88f745d5","quote":"„verkorte dagelijkse rusttijd”: een periode van rust van ten minste negen uur doch minder dan elf uur;"},{"id":"e14","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-049ebe81938ca8b78a3398aa","quote":"In afwijking van lid 2 geldt dat een bestuurder die deel uitmaakt van een meervoudige bemanning, een nieuwe dagelijkse rusttijd van ten minste 9 uur moet hebben genomen binnen 30 uur na het einde van een dagelijkse of wekelijkse rusttijd."},{"id":"e15","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-d6d594c922620a5b29238f4c","quote":"„meervoudige bemanning”: een situatie waarin er zich tijdens elke rijperiode tussen twee opeenvolgende dagelijkse rusttijden of tussen een dagelijkse rusttijd en een wekelijkse rusttijd ten minste twee bestuurders in het voertuig bevinden om het te besturen. Bij meervoudige bemanning is de aanwezigheid van een andere bestuurder of andere bestuurders gedurende het eerste uur facultatief, maar gedurende de resterende periode verplicht;"},{"id":"e16","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-049ebe81938ca8b78a3398aa","quote":"Mits de verkeersveiligheid en de arbeidsomstandigheden van de bestuurder niet in gevaar worden gebracht, mag een bestuurder die eenmalig ongeregeld personenvervoer met een duur van ten minste zes opeenvolgende perioden van 24 uur verricht, afwijken van lid 2, eerste alinea, door de dagelijkse rusttijd één keer te nemen binnen maximaal 25 uur na het einde van de vorige dagelijkse of wekelijkse rusttijd, op voorwaarde dat de totale bij elkaar opgetelde rijtijd voor die dag niet meer dan 7 uur bedraagt. Onder dezelfde voorwaarden mag die afwijking twee keer worden gebruikt voor eenmalig ongeregeld personenvervoer met een duur van ten minste acht opeenvolgende perioden van 24 uur. Het gebruik van die afwijking laat de maximale arbeidstijd uit hoofde van het toepasselijke recht onverlet."},{"id":"e17","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-d6d594c922620a5b29238f4c","quote":"“ongeregeld personenvervoer”: “ongeregeld vervoer” zoals gedefinieerd in artikel 2, punt 4, van Verordening (EG) nr. 1073/2009, hetzij binnenlands, hetzij internationaal;"},{"id":"e18","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-8d96c1641e3841350bc57929","quote":"In afwijking van artikel 8 mag, wanneer een bestuurder een voertuig begeleidt dat per veerboot of trein wordt vervoerd, en op voorwaarde dat hij een normale dagelijkse rusttijd of een verkorte wekelijkse rusttijd neemt, die rusttijd hooguit tweemaal worden onderbroken door andere activiteiten die samen niet langer dan één uur duren. Tijdens die normale dagelijkse rusttijd of verkorte wekelijkse rusttijd moet de bestuurder kunnen beschikken over een slaapcabine, bed of slaapbank."},{"id":"e19","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-09a4cf69ec9516bcb5d89211","quote":"Mits de verkeersveiligheid niet in gevaar komt en teneinde een geschikte stopplaats te kunnen bereiken, mag de bestuurder afwijken van de artikelen 6 tot en met 9, voorzover zulks nodig is om de veiligheid van personen, van het voertuig of van zijn lading te waarborgen. De bestuurder moet uiterlijk bij aankomst op een geschikte stopplaats aard en reden van een dergelijke afwijking met de hand aantekenen op het registratieblad of op een afdruk van zijn controleapparaat of in het dienstrooster."},{"id":"e20","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-09a4cf69ec9516bcb5d89211","quote":"Mits de verkeersveiligheid niet in gevaar komt, mag de bestuurder in uitzonderlijke omstandigheden ook afwijken van artikel 6, leden 1 en 2, en artikel 8, lid 2, door de dagelijkse en wekelijkse rijtijd met maximaal één uur te overschrijden om de exploitatievestiging van de werkgever of zijn woonplaats te kunnen bereiken voor het nemen van een wekelijkse rusttijd."},{"id":"e21","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-09a4cf69ec9516bcb5d89211","quote":"De bestuurder mag, onder dezelfde omstandigheden, de dagelijkse en wekelijkse rijtijd met maximaal twee uur overschrijden, op voorwaarde dat onmiddellijk vóór het extra rijden een aaneengesloten onderbreking van 30 minuten is genomen, om de exploitatievestiging van de werkgever of de woonplaats van de bestuurder te bereiken met het oog op het nemen van een normale wekelijkse rusttijd."},{"id":"e22","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-09a4cf69ec9516bcb5d89211","quote":"De bestuurder moet uiterlijk bij aankomst op de bestemming of op de geschikte stopplaats de reden van een dergelijke afwijking met de hand aantekenen op het registratieblad of op een afdruk van zijn controleapparaat of in het dienstrooster."},{"id":"e23","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-09a4cf69ec9516bcb5d89211","quote":"Iedere verlenging van de rijtijd wordt gecompenseerd door een equivalente periode van rust, die voor het einde van de derde week na de betrokken week en bloc in combinatie met een rusttijd moet worden genomen."},{"id":"e24","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"Deze verordening is niet van toepassing op wegvervoer door:"},{"id":"e25","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e26","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of"},{"id":"e27","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e28","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e29","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;"},{"id":"e30","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;"},{"id":"e31","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bc58449cd239f4a6ffd73dcd","quote":"Mits geen afbreuk wordt gedaan aan de doelstellingen van artikel 1, mag elke lidstaat voor zijn eigen grondgebied of, met instemming van de betrokken staat, voor het grondgebied van een andere lidstaat uitzonderingen toestaan op de artikelen 5 tot en met 9, en deze uitzonderingen laten afhangen van bijzondere voorwaarden, voor vervoer dat wordt verricht met:"},{"id":"e32","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"Art. 40.De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :"},{"id":"e33","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen, de huis-aan-huisophaling en verwijdering van huishoudelijk afval, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;"},{"id":"e34","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"[2 o) voertuigen gebruikt voor goederenvervoer binnen een straal van 100 km rond de vestiging van de onderneming, met een maximale toegelaten massa van ten hoogste 4.250 kg, met een elektrische motor en die het voorwerp uitmaken van het proefproject voorzien bij het koninklijk besluit van 16 april 2023 betreffende het rijbewijs vereist voor door waterstof of met een elektrische motor aangedreven bestelwagens."},{"id":"e35","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"Deze vrijstelling geldt tot 31 augustus 2026.]2"},{"id":"e36","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-71b967d8dfaff042ea5d87b4","quote":"Mits geen afbreuk wordt gedaan aan de doelstellingen van artikel 1, kunnen lidstaten, na machtiging door de Commissie, uitzonderingen toestaan op de toepassing van de artikelen 6 tot en met 9 van deze verordening op onder uitzonderlijke omstandigheden verrichte vervoersactiviteiten."},{"id":"e37","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-71b967d8dfaff042ea5d87b4","quote":"In dringende gevallen kunnen de lidstaten onder uitzonderlijke omstandigheden voor een periode van ten hoogste 30 dagen een tijdelijke uitzondering toestaan, die naar behoren wordt gemotiveerd en onmiddellijk ter kennis van de Commissie wordt gebracht."},{"id":"e38","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"De AETR is, in plaats van deze verordening, van toepassing op internationale vervoersactiviteiten over de weg die gedeeltelijk buiten de in lid 2 gedefinieerde gebieden plaatsvinden, met:"},{"id":"e39","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-f9c0a2e986dd59ee5e9ad13e","quote":"voertuigen die zijn ingeschreven in de Gemeenschap of in landen die overeenkomstsluitende partij zijn bij de AETR, voor de gehele rit."},{"id":"e40","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-f9c0a2e986dd59ee5e9ad13e","quote":"voertuigen die zijn ingeschreven in een derde land dat geen overeenkomstsluitende partij is bij de AETR, alleen voor het gedeelte van de rit dat plaatsvindt op het grondgebied van de Gemeenschap of van landen die overeenkomstsluitende partij zijn bij de AETR."},{"id":"e41","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-964aff1263e691484fb53cf3","quote":"Bestuurders van voertuigen die ritten als bedoeld in artikel 462 uitvoeren:"},{"id":"e42","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-964aff1263e691484fb53cf3","quote":"houden zich aan de voorschriften inzake rij- en werktijden, rusttijden, pauzes en het gebruik van tachografen overeenkomstig bijlage 31, deel B, afdelingen 2 tot en met 4."},{"id":"e43","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-fcce1177c6d43776cb12719f","quote":"Binnen elke periode van 24 uur na het einde van de voorafgaande dagelijkse of wekelijkse rusttijd moet een bestuurder een nieuwe dagelijkse rusttijd genomen hebben."},{"id":"e44","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-fcce1177c6d43776cb12719f","quote":"In afwijking van lid 2 geldt dat een bestuurder die deel uitmaakt van een meervoudige bemanning, een nieuwe dagelijkse rusttijd van ten minste negen uur moet hebben genomen binnen 30 uur na het einde van een dagelijkse of wekelijkse rusttijd."},{"id":"e45","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-049ebe81938ca8b78a3398aa","quote":"Indien het gedeelte van de dagelijkse rusttijd dat binnen die periode van 24 uur valt ten minste negen doch niet meer dan elf uur bedraagt, wordt deze dagelijkse rusttijd als een verkorte dagelijkse rusttijd aangemerkt."},{"id":"e46","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-764b4abe0dc0a3a746db2e0b","quote":"Deze verordening treedt in werking op 11 april 2007, met uitzondering van artikel 10, lid 5, artikel 26, leden 3 en 4, en artikel 27, die in werking treden op 1 mei 2006."},{"id":"e47","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-049ebe81938ca8b78a3398aa","quote":"Een bestuurder mag tussen twee wekelijkse rusttijden ten hoogste drie keer een verkorte dagelijkse rusttijd hebben."},{"id":"e48","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-049ebe81938ca8b78a3398aa","quote":"Een dagelijkse rusttijd mag worden verlengd tot een normale wekelijkse rusttijd of een verkorte wekelijkse rusttijd."},{"id":"e49","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-1e91e318ee20845929306966","quote":"02006R0561 — NL — 31.12.2024 — 005.001"}],"actor":{"text":"Driver covered by the Regulation: any person who drives the vehicle, even for a short time, or who is in the vehicle in order to be able to drive it if necessary as part of their duties (Article 4(c)).","evidenceIds":["e1","e2"]},"action":{"text":"Must have taken a new daily rest period within each period of 24 hours after the end of the previous daily or weekly rest period.","evidenceIds":["e1"]},"conditions":[{"text":"The transport is within the scope of Article 2(1): carriage of goods by road where the maximum permissible mass of the vehicle, including any trailer or semi-trailer, exceeds 3.5 tonnes; from 1 July 2026 also goods in international transport or cabotage above 2.5 tonnes; or carriage of passengers by vehicles built or permanently equipped to carry more than nine persons including the driver, and intended for that purpose.","evidenceIds":["e3","e4","e5","e6"]},{"text":"The transport takes place exclusively within the EU, or between the EU, Switzerland and the EEA countries, whatever the country of registration of the vehicle (Article 2(2)).","evidenceIds":["e7","e8","e9"]},{"text":"A daily rest is a period in which the driver may freely dispose of their time (Article 4(f) and (g)): a normal daily rest of at least 11 hours, or split into a first period of at least 3 uninterrupted hours and a second of at least 9 uninterrupted hours; or a reduced daily rest of at least 9 but less than 11 hours.","evidenceIds":["e10","e11","e12","e13"]}],"exceptions":[{"text":"Multi-manning (Article 8(5)): by derogation from paragraph 2, a driver who is part of a multi-manned crew must have taken a new daily rest of at least 9 hours within 30 hours after the end of a daily or weekly rest. Multi-manning means that, during each driving period between two consecutive daily rests or between a daily and a weekly rest, at least two drivers are in the vehicle to drive it; the presence of the other driver or drivers is optional during the first hour and compulsory for the rest of the period (Article 4(o)).","evidenceIds":["e14","e15"]},{"text":"Occasional passenger transport (Article 8(2a)): provided that road safety and the driver's working conditions are not jeopardised, a driver carrying out a single occasional passenger service of at least 6 consecutive 24-hour periods may once take the daily rest within at most 25 hours after the end of the previous daily or weekly rest, if the total accumulated driving time for that day does not exceed 7 hours. Under the same conditions the derogation may be used twice for a single service of at least 8 consecutive 24-hour periods. The maximum working time under the applicable law remains unaffected.","evidenceIds":["e16","e17"]},{"text":"Ferry or train (Article 9(1)): when a driver accompanies a vehicle transported by ferry or train and takes a normal daily rest, that rest may be interrupted at most twice by other activities of together no more than one hour. The driver must have access to a sleeper cabin, bunk or couchette during that rest. The text gives this for a normal daily rest, not for a reduced one.","evidenceIds":["e18"]},{"text":"Reaching a suitable stopping place (Article 12, first paragraph): if road safety is not jeopardised, the driver may depart from Articles 6 to 9 as far as necessary to ensure the safety of persons, of the vehicle or of its load. The driver must note the nature and reason by hand on the record sheet, on a printout from the recording equipment or in the duty roster, at the latest on arrival at the suitable stopping place.","evidenceIds":["e19"]},{"text":"Exceptional circumstances (Article 12, second to fifth paragraphs): if road safety is not jeopardised, the driver may also depart from Article 8(2) by exceeding the daily and weekly driving time by at most 1 hour to reach the employer's operational centre or the driver's home to take a weekly rest; or by at most 2 hours, if an uninterrupted break of 30 minutes was taken immediately before the additional driving, to take a normal weekly rest there. The reason must be noted by hand at the latest on arrival at the destination or the suitable stopping place, and each extension is compensated by an equivalent rest taken en bloc with any rest period before the end of the third week following the week in question.","evidenceIds":["e20","e21","e22","e23"]},{"text":"The Regulation does not apply to the transport listed in Article 3. Examples: point (aa), vehicles or combinations of at most 7.5 tonnes used to carry materials, equipment or machinery that the driver needs for their work, or to deliver goods produced on a craft basis, only within a 100 km radius of the undertaking's base, if driving is not the driver's main activity and the transport is not for hire or reward; point (h), non-commercial goods transport up to 7.5 tonnes; point (ha), own-account goods transport above 2.5 and up to 3.5 tonnes if driving is not the main activity. The other points of Article 3 are not repeated here.","evidenceIds":["e24","e25","e26","e27","e28","e29","e30"]},{"text":"Member States may allow exceptions to Articles 5 to 9 for the transport listed in Article 13(1). In Belgium, Articles 5 to 9 do not apply to the transport listed in Article 40 of the Royal Decree of 17 October 2016, points (a) to (o), each with its own limits. Point (f), for example, covers vehicles used in connection with sewerage, flood protection, water, gas or electricity services and the maintenance and inspection of roads. Point (o) (certain electric vehicles in a pilot project) ran only until 31 August 2026.","evidenceIds":["e31","e32","e33","e34","e35"]},{"text":"Exceptions by a Member State in exceptional circumstances (Article 14): with the Commission's authorisation Member States may allow exceptions to Articles 6 to 9 for transport carried out in exceptional circumstances; in urgent cases they may allow a temporary exception of at most 30 days.","evidenceIds":["e36","e37"]},{"text":"For international road transport partly outside the areas of Article 2(2) the AETR applies instead of the Regulation: for the whole journey for vehicles registered in the EU or in an AETR country, and for vehicles registered in another third country only for the part of the journey in the EU or AETR countries (Article 2(3)).","evidenceIds":["e38","e39","e40"]},{"text":"For goods journeys between the EU and the United Kingdom under Article 462 of the EU-UK Trade and Cooperation Agreement, drivers comply with the rest rules of Annex 31, Part B, Sections 2 to 4, of that Agreement (Article 465(1)(b)). Section 2, Article 6(2) and (5), contains the same 24-hour rule and the same 30-hour rule for multi-manning.","evidenceIds":["e41","e42","e43","e44"]}],"timing":[{"text":"The 24 hours run from the end of the previous daily or weekly rest, not from the start of work or driving. The new rest must have been taken within them; if the part of the daily rest that falls within the 24 hours is at least 9 but not more than 11 hours, that rest counts as a reduced daily rest (Article 8(2)).","evidenceIds":["e1","e45"]},{"text":"The Regulation entered into force on 11 April 2007, except for provisions other than Article 8 (Article 29).","evidenceIds":["e46"]}],"quantities":[{"text":"24 hours; 30 hours with at least 9 hours of rest for multi-manning; 25 hours for the occasional passenger service derogation.","evidenceIds":["e1","e14","e16"]},{"text":"At most three reduced daily rests between two weekly rests (Article 8(4)). A daily rest may be extended into a normal or reduced weekly rest (Article 8(3)).","evidenceIds":["e47","e48"]}],"limitations":["The definition of daily rest is also recorded in lk-e71f4a92-a6c2-48f1-9bd3-d1e7a3b20004, the limit on reduced rests in lk-bde4318c-e25a-4b13-8c40-8df9b31c0008, the note of a departure under Article 12 in lk-c39f11a7-e25a-4b13-8c40-8df9b31c0009 and the AETR scope rule in lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003.","Not checked here: whether Belgium has imposed longer minimum rests for transport entirely on its territory (Article 11) or has allowed an exception under Article 14; the text of the AETR; the full text and limits of each point of Article 40 of the Belgian Royal Decree of 17 October 2016 (tachograph-royal-decree-2016).","This record states the duty of the driver. The transport undertaking must organise the work so that drivers can comply, and must instruct them and check compliance (Article 10(2)); that duty is outside this record. The daily and weekly rest of workers under Belgian working time law is a separate matter. Driving time is distinct from working time.","The archived text is not consistent for a rest of exactly 11 hours: Article 4(g) treats at least 11 hours as a normal daily rest, while Article 8(2) speaks of a reduced daily rest for a part of at least 9 but not more than 11 hours. Article 8(2a) carries the marker of amending Regulation (EU) 2024/1258; the date from which it applies is not stated in the consolidated text and was not verified.","Occasional passenger transport is defined by reference to Regulation (EC) No 1073/2009, Article 2, point 4, which was not read.","Source: archived Dutch consolidation of Regulation (EC) No 561/2006 of 31 December 2024, which is for information only, the archived Dutch Justel text of the Royal Decree and the archived Dutch consolidation of the Trade and Cooperation Agreement of 4 January 2025. Later amendments are not archived and stay unknown. The English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions.","LR5 improvement 2026-12-24 (Opus, session claude-20261224-b29-im5): the multi-manning and occasional passenger derogations, Articles 3, 9, 12, 13 and 14, the Belgian Article 40 list, the AETR and EU-UK rules, the scope and the definition of daily rest were added with quotations; the start of the 24 hours was corrected. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e5","e49","e46"],"note":"Latest start among the quoted parts: Art. 2(1)(a bis) of Regulation (EC) No 561/2006 adds goods vehicles above 2.5 tonnes in international transport or cabotage from 1 July 2026. The main rule of Art. 8(2) is original text in force since 11 April 2007 (Art. 29) and applied long before. The parts marked for Regulations (EU) 2020/1054 and 2024/1258 are in the consolidation of 31 December 2024; their own start clauses are not archived. The quoted Art. 40 of the Royal Decree of 17 October 2016 and the EU-UK agreement also have earlier dates."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b5f38d72-a16b-46c8-8d3f-7c9e24b10001

- inputSha256: `d09fe8072b06c3abde03229143a718bde3fc0fe160bd3c44c912b6f847ea91c8`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-e617ee7b741313f1d1130d7b (context), eu-driving-times-regulation-561-2006/p-031606a623d029d7b553eb17 (cited), eu-driving-times-regulation-561-2006/p-89157d453c5f447969795d2a (context), eu-driving-times-regulation-561-2006/p-7addc1c2f58720f7775614e6 (context), eu-driving-times-regulation-561-2006/p-764b4abe0dc0a3a746db2e0b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-b5f38d72-a16b-46c8-8d3f-7c9e24b10001","kind":"obligation","title":"Weekly rest spanning two weeks","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-031606a623d029d7b553eb17","quote":"Een wekelijkse rusttijd die in twee weken valt, mag in één van beide weken geteld worden, maar niet in beide."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-764b4abe0dc0a3a746db2e0b","quote":"Deze verordening treedt in werking op 11 april 2007, met uitzondering van artikel 10, lid 5, artikel 26, leden 3 en 4, en artikel 27, die in werking treden op 1 mei 2006."}],"actor":{"text":"Driver within scope","evidenceIds":["e1"]},"action":{"text":"Count weekly rest spanning two weeks in only one of the two weeks.","evidenceIds":["e1"]},"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-04-11","evidenceIds":["e2"],"note":"Art. 29 of Regulation (EC) No 561/2006 brings the Regulation into force on 11 April 2007; Art. 8(9) is not among the exceptions. The consolidation marks the quoted text as original text of 2006 (▼B). The older Regulation (EEC) No 3820/85 may have held a similar rule before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b6d3c8a1-a6c2-48f1-9bd3-d1e7a3b20005

- inputSha256: `7d2e994147ab64add2a2c62d0e460aed133593f4c60d97cc7cbcca4d5a97139f`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-09a4cf69ec9516bcb5d89211 (context), eu-driving-times-regulation-561-2006/p-bc58449cd239f4a6ffd73dcd (cited), eu-driving-times-regulation-561-2006/p-57ee29088d55ec48907a3ce9 (context), eu-driving-times-regulation-561-2006/p-7addc1c2f58720f7775614e6 (context), eu-driving-times-regulation-561-2006/p-764b4abe0dc0a3a746db2e0b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-b6d3c8a1-a6c2-48f1-9bd3-d1e7a3b20005","kind":"exception","title":"Member State territorial scope of optional transport derogations","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bc58449cd239f4a6ffd73dcd","quote":"Mits geen afbreuk wordt gedaan aan de doelstellingen van artikel 1, mag elke lidstaat voor zijn eigen grondgebied of, met instemming van de betrokken staat, voor het grondgebied van een andere lidstaat uitzonderingen toestaan op de artikelen 5 tot en met 9, en deze uitzonderingen laten afhangen van bijzondere voorwaarden, voor vervoer dat wordt verricht met:"},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-764b4abe0dc0a3a746db2e0b","quote":"Deze verordening treedt in werking op 11 april 2007, met uitzondering van artikel 10, lid 5, artikel 26, leden 3 en 4, en artikel 27, die in werking treden op 1 mei 2006."}],"actor":{"text":"Member State","evidenceIds":["e1"]},"action":{"text":"May grant conditional derogations from Articles 5 to 9 for specified transport categories within its territory or another Member State's territory with that state's consent, provided Article 1 objectives are not undermined.","evidenceIds":["e1"]},"conditions":[{"text":"Not an automatic exemption; verify actual national adoption and territorial conditions.","evidenceIds":["e1"]}],"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-04-11","evidenceIds":["e2"],"note":"Art. 29 of Regulation (EC) No 561/2006 brings the Regulation into force on 11 April 2007; the opening words of Art. 13(1) is not among the exceptions. The consolidation marks the quoted text as original text of 2006 (▼B). The older Regulation (EEC) No 3820/85 may have held a similar rule before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b72a98d1-73d2-48b6-9fa1-fc7ab2e10007

- inputSha256: `9655877755c2485f11dc15629ed81d256e0480ffba9a939ef7d04e086c720e3c`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-c4e0ba37c246db2f8ff62221 (context), eu-driving-times-regulation-561-2006/p-fe02e3bd2085c3b741d9608b (cited), eu-driving-times-regulation-561-2006/p-6dc1967ce4e34520ac468825 (context), eu-driving-times-regulation-561-2006/p-1e91e318ee20845929306966 (cited), eu-driving-times-regulation-561-2006/p-5498413ebd51948f8f2f01d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b72a98d1-73d2-48b6-9fa1-fc7ab2e10007","kind":"prohibition","title":"Driving-time double sanction or proceeding","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-fe02e3bd2085c3b741d9608b","quote":"Geen enkele inbreuk op deze verordening en op Verordening (EU) nr. 165/2014 mag aan meer dan één sanctie of procedure onderworpen worden."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-1e91e318ee20845929306966","quote":"02006R0561 — NL — 31.12.2024 — 005.001"}],"actor":{"text":"Member State","evidenceIds":["e1"]},"action":{"text":"Do not subject same infringement of Regulation 561/2006 or 165/2014 to more than one sanction or proceeding.","evidenceIds":["e1"]},"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-12-31","evidenceIds":["e2"],"note":"Date of the archived EUR-Lex consolidation of Regulation (EC) No 561/2006, so the wording applies from this day at the latest. Art. 19(1) is marked as text of Regulation (EU) 2020/1054 (▼M3), published on 31 July 2020, whose start clause is not archived. The wording very probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b745e90c-a39d-4c72-9b56-8e21d4f9a009

- inputSha256: `8758765400d6732d53d66fbbb6430bbcf278178f3f50df0030dc4ce45cc10fd9`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-692f602701e8a677534ade7b (context), eu-driving-times-regulation-561-2006/p-d4f7fe687f7fd7a1768902ed (cited), eu-driving-times-regulation-561-2006/p-6bbf35cc84010e87882d6657 (context), eu-driving-times-regulation-561-2006/p-7addc1c2f58720f7775614e6 (context), eu-driving-times-regulation-561-2006/p-764b4abe0dc0a3a746db2e0b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-b745e90c-a39d-4c72-9b56-8e21d4f9a009","kind":"threshold","title":"Daily driving time","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-d4f7fe687f7fd7a1768902ed","quote":"De dagelijkse rijtijd mag niet meer bedragen dan negen uur."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-d4f7fe687f7fd7a1768902ed","quote":"De dagelijkse rijtijd mag echter worden verlengd tot ten hoogste tien uur, doch niet meer dan twee keer in een week."},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-764b4abe0dc0a3a746db2e0b","quote":"Deze verordening treedt in werking op 11 april 2007, met uitzondering van artikel 10, lid 5, artikel 26, leden 3 en 4, en artikel 27, die in werking treden op 1 mei 2006."}],"actor":{"text":"Driver subject to the regulation","evidenceIds":["e1","e2"]},"action":{"text":"Limit daily driving time to nine hours, with limited extension.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Up to ten hours at most twice per week.","evidenceIds":["e1","e2"]}],"limitations":["Check Articles 2–3, Belgian Article 13 derogations, AETR and later amendments; driving time is distinct from working time. https://eur-lex.europa.eu/eli/reg/2006/561/2024-12-31","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-04-11","evidenceIds":["e3"],"note":"Art. 29 of Regulation (EC) No 561/2006 brings the Regulation into force on 11 April 2007; Art. 6(1) is not among the exceptions. The consolidation marks the quoted text as original text of 2006 (▼B). The older Regulation (EEC) No 3820/85 may have held a similar rule before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bde4318c-e25a-4b13-8c40-8df9b31c0008

- inputSha256: `04b822ece6d24a83f3becac72e5704852e649e8ae3d791d2b60473cddad04198`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-6bbf35cc84010e87882d6657 (context), eu-driving-times-regulation-561-2006/p-049ebe81938ca8b78a3398aa (cited), eu-driving-times-regulation-561-2006/p-4455dd00a60f7c85e5ad38fe (context), eu-driving-times-regulation-561-2006/p-7addc1c2f58720f7775614e6 (context), eu-driving-times-regulation-561-2006/p-764b4abe0dc0a3a746db2e0b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-bde4318c-e25a-4b13-8c40-8df9b31c0008","kind":"threshold","title":"Limit on reduced daily rests","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-049ebe81938ca8b78a3398aa","quote":"Een bestuurder mag tussen twee wekelijkse rusttijden ten hoogste drie keer een verkorte dagelijkse rusttijd hebben."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-764b4abe0dc0a3a746db2e0b","quote":"Deze verordening treedt in werking op 11 april 2007, met uitzondering van artikel 10, lid 5, artikel 26, leden 3 en 4, en artikel 27, die in werking treden op 1 mei 2006."}],"actor":{"text":"Driver within scope","evidenceIds":["e1"]},"action":{"text":"Take no more than three reduced daily rests between two weekly rests.","evidenceIds":["e1"]},"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-04-11","evidenceIds":["e2"],"note":"Art. 29 of Regulation (EC) No 561/2006 brings the Regulation into force on 11 April 2007; Art. 8(4) is not among the exceptions. The consolidation marks the quoted text as original text of 2006 (▼B). The older Regulation (EEC) No 3820/85 may have held a similar rule before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c39f11a7-e25a-4b13-8c40-8df9b31c0009

- inputSha256: `eba3d617c6134560da6ae631ec2ec2520d5418af2177cfe6fdd54f8e74c0aff4`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-a694eb58040964469d49c634 (context), eu-driving-times-regulation-561-2006/p-09a4cf69ec9516bcb5d89211 (cited), eu-driving-times-regulation-561-2006/p-bc58449cd239f4a6ffd73dcd (context), eu-driving-times-regulation-561-2006/p-7addc1c2f58720f7775614e6 (context), eu-driving-times-regulation-561-2006/p-764b4abe0dc0a3a746db2e0b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c39f11a7-e25a-4b13-8c40-8df9b31c0009","kind":"obligation","title":"Document exceptional deviation for safe stopping","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-09a4cf69ec9516bcb5d89211","quote":"Mits de verkeersveiligheid niet in gevaar komt en teneinde een geschikte stopplaats te kunnen bereiken, mag de bestuurder afwijken van de artikelen 6 tot en met 9, voorzover zulks nodig is om de veiligheid van personen, van het voertuig of van zijn lading te waarborgen."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-09a4cf69ec9516bcb5d89211","quote":"De bestuurder moet uiterlijk bij aankomst op een geschikte stopplaats aard en reden van een dergelijke afwijking met de hand aantekenen op het registratieblad of op een afdruk van zijn controleapparaat of in het dienstrooster."},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-764b4abe0dc0a3a746db2e0b","quote":"Deze verordening treedt in werking op 11 april 2007, met uitzondering van artikel 10, lid 5, artikel 26, leden 3 en 4, en artikel 27, die in werking treden op 1 mei 2006."}],"actor":{"text":"Driver deviating under Article 12 to reach a suitable stopping place","evidenceIds":["e1","e2"]},"action":{"text":"Manually record nature and reason of deviation on record sheet, tachograph printout or duty roster.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Road safety not jeopardized; deviation only as necessary to safeguard persons, vehicle or load.","evidenceIds":["e1","e2"]}],"timing":[{"text":"By arrival at suitable stopping place.","evidenceIds":["e1","e2"]}],"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-04-11","evidenceIds":["e3"],"note":"Art. 29 of Regulation (EC) No 561/2006 brings the Regulation into force on 11 April 2007; Art. 12, first paragraph, is not among the exceptions. The consolidation marks the quoted text as original text of 2006 (▼B). The older Regulation (EEC) No 3820/85 may have held a similar rule before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c81d2fa0-e16a-4db8-9ac3-d0a3b7c10001

- inputSha256: `3923077b737afad9fdc5e9ba66e302ee54062cfb6f901786b2800110aea45ef3`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-f35a479a4a1a4154b9473965 (context), eu-cyber-resilience-act-2024-2847/p-18602c49d135914bb55807d3 (cited), eu-cyber-resilience-act-2024-2847/p-d58d4c99c8b96a7c326aac81 (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c81d2fa0-e16a-4db8-9ac3-d0a3b7c10001","kind":"obligation","title":"CRA technical documentation preparation and updating","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-18602c49d135914bb55807d3","quote":"De technische documentatie wordt opgesteld voordat het product met digitale elementen in de handel wordt gebracht en wordt indien passend voortdurend bijgewerkt, in ieder geval tijdens de ondersteuningsperiode."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."}],"actor":{"text":"Manufacturer","evidenceIds":["e1"]},"action":{"text":"Prepare technical documentation before placing product on market and update where appropriate, in any event during support period.","evidenceIds":["e1"]},"timing":[{"text":"Before placing on market and during support period.","evidenceIds":["e1"]}],"limitations":["Verify product scope, operator role, Article 71 application dates and transitional provisions.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e2","e3"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and Art. 31 on the technical documentation is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c8a9d1f6-a6c2-48f1-9bd3-d1e7a3b20001

- inputSha256: `b388cfbd18bcfc2707bc3ee5e94574ccc5ce2f5a5ffc79a9fc4e7c5e1c6c28fc`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (context), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), eu-driving-times-regulation-561-2006/p-1e91e318ee20845929306966 (cited), eu-driving-times-regulation-561-2006/p-5498413ebd51948f8f2f01d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c8a9d1f6-a6c2-48f1-9bd3-d1e7a3b20001","kind":"exception","title":"Own-account goods transport exemption above 2.5 through 3.5 tonnes","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;"},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-1e91e318ee20845929306966","quote":"02006R0561 — NL — 31.12.2024 — 005.001"}],"actor":{"text":"Driver or undertaking assessing road transport scope","evidenceIds":["e1"]},"action":{"text":"Article 3(h bis) excludes goods vehicles with permissible maximum mass above 2.5 and not exceeding 3.5 tonnes, including trailer or semi-trailer, where transport is on own account of undertaking or driver, not for third parties, and driving is not the driver's main activity.","evidenceIds":["e1"]},"conditions":[{"text":"All conditions must hold; separately assess Article 2 scope.","evidenceIds":["e1"]}],"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-12-31","evidenceIds":["e2"],"note":"Date of the archived EUR-Lex consolidation of Regulation (EC) No 561/2006, so the wording applies from this day at the latest. Art. 3(h bis) is marked as text of Regulation (EU) 2020/1054 (▼M3), published on 31 July 2020, whose start clause is not archived. The wording very probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ca3b61e4-0c9d-4ad2-91b5-ade8b4e10001

- inputSha256: `9adc4eae38210ac90ac1164554b96c0ddd4526769ce713982dd0011836b8f025`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-b6516009617b218514f78b9a (context), eu-cyber-resilience-act-2024-2847/p-5c2c7843493d81204bde08b6 (cited), eu-cyber-resilience-act-2024-2847/p-d5b0479adce21af9418bb085 (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ca3b61e4-0c9d-4ad2-91b5-ade8b4e10001","kind":"definition","title":"CRA making available on the market","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-5c2c7843493d81204bde08b6","quote":"het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een product met digitale elementen met het oog op distributie of gebruik op de markt van de Unie;"},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."}],"actor":{"text":"Product with digital elements","evidenceIds":["e1"]},"action":{"text":"Supply for distribution or use on the EU market in a commercial activity, whether paid or free.","evidenceIds":["e1"]},"limitations":["Verify scope, commercial activity, role, Article 71 application dates and transitional provisions; no conclusion on Flie itself.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e2","e3"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and the definition in Art. 3 is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). For the reporting duties of Art. 14, which apply from 11 September 2026, this provision may already matter before this date. Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d04f27ab-e25a-4b13-8c40-8df9b31c0005

- inputSha256: `9c37849f5831721416d8d98adb42192b77ff9cf9741f7d8b8da5642d8f33e5f0`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-d445853fecedb4d36358a8b3 (context), eu-cyber-resilience-act-2024-2847/p-024cd3fb60c54c8281103724 (cited), eu-cyber-resilience-act-2024-2847/p-a64c4fd7451e46c5aa055a30 (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d04f27ab-e25a-4b13-8c40-8df9b31c0005","kind":"obligation","title":"CRA economic operator traceability","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-024cd3fb60c54c8281103724","quote":"Marktdeelnemers verstrekken de markttoezichtautoriteiten op verzoek de volgende informatie:"},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-024cd3fb60c54c8281103724","quote":"naam en adres van alle marktdeelnemers die hun een product met digitale elementen hebben geleverd;"},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-024cd3fb60c54c8281103724","quote":"indien beschikbaar, naam en adres van alle marktdeelnemers aan wie zij een product met digitale elementen hebben geleverd."},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-024cd3fb60c54c8281103724","quote":"Marktdeelnemers moeten de in lid 1 bedoelde informatie kunnen verstrekken tot tien jaar nadat het product met digitale elementen aan hen is geleverd, en tot tien jaar nadat zij het product met digitale elementen hebben geleverd."},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e6","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."}],"actor":{"text":"Economic operator","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Be able to provide market surveillance authorities on request with upstream and, if available, downstream operator names and addresses.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Downstream information qualified by availability.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"Ten years after receipt and ten years after supply.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Verify scope, commercial activity, role, Article 71 application dates and transitional provisions; no conclusion on Flie itself.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-11","evidenceIds":["e5","e6"],"note":"Future rule: Art. 71(2) of Regulation (EU) 2024/2847 lets the Regulation apply from 11 December 2027, and Art. 23 is not among the provisions that apply earlier (Art. 14 from 11 September 2026, Chapter IV from 11 June 2026). Products placed on the market before that date are covered as Art. 69 sets out. A later postponement was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d1b3a5f8-73d2-48b6-9fa1-fc7ab2e10005

- inputSha256: `d97c88f654341296eeece3ec3332b43742d31a66c958f4f8f67d9813cfdfa208`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-57ee29088d55ec48907a3ce9 (context), eu-driving-times-regulation-561-2006/p-97ac278373b7685ed5c1a7d8 (cited), eu-driving-times-regulation-561-2006/p-71b967d8dfaff042ea5d87b4 (context), eu-driving-times-regulation-561-2006/p-09a4cf69ec9516bcb5d89211 (context), eu-driving-times-regulation-561-2006/p-bc58449cd239f4a6ffd73dcd (cited), eu-driving-times-regulation-561-2006/p-1e91e318ee20845929306966 (cited), eu-driving-times-regulation-561-2006/p-5498413ebd51948f8f2f01d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1b3a5f8-73d2-48b6-9fa1-fc7ab2e10005","kind":"exception","title":"Optional national ready-mixed concrete delivery derogation category","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-97ac278373b7685ed5c1a7d8","quote":"voertuigen die worden gebruikt voor de levering van stortklaar beton."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bc58449cd239f4a6ffd73dcd","quote":"Mits geen afbreuk wordt gedaan aan de doelstellingen van artikel 1, mag elke lidstaat voor zijn eigen grondgebied of, met instemming van de betrokken staat, voor het grondgebied van een andere lidstaat uitzonderingen toestaan op de artikelen 5 tot en met 9, en deze uitzonderingen laten afhangen van bijzondere voorwaarden, voor vervoer dat wordt verricht met:"},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-1e91e318ee20845929306966","quote":"02006R0561 — NL — 31.12.2024 — 005.001"}],"actor":{"text":"Member State","evidenceIds":["e1","e2"]},"action":{"text":"Article 13(1)(r) identifies vehicles delivering ready-mixed concrete as a category for which a Member State may grant derogations from Articles 5 to 9, subject to special conditions.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"This is a permitted national derogation category, not an automatic exemption. Verify Article 13(1) introductory text and actual Belgian adoption.","evidenceIds":["e1","e2"]}],"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-12-31","evidenceIds":["e3"],"note":"Date of the archived EUR-Lex consolidation of Regulation (EC) No 561/2006, so the wording applies from this day at the latest. Art. 13(1)(r) is marked as text of Regulation (EU) 2020/1054 (▼M3), published on 31 July 2020, whose start clause is not archived. The wording very probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003

- inputSha256: `6ad07d97e58f1b83e0ab710297095d8b125a81c618e5864dad8124335402461a`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (cited), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-ee1d6d2d7898596b18cc5e34 (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-8d19caa3ae5911eeec2c972f (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-483fc1b4e70cb7186dd01e09 (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-66b639eaab12fb48807e7b47 (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-3ba029f5fd98afc8ee61667b (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-0db17f2263a90993e3322299 (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-95ff0c1e7397c9c4c9bb49df (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-964aff1263e691484fb53cf3 (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-cdd2c8e75b666f73db082cec (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-d32df367b4c59817aa3c709f (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-91ef9306fc5b68509d78631d (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-44e38440c95a93735c4bd24d (context), eu-driving-times-regulation-561-2006/p-7addc1c2f58720f7775614e6 (context), eu-driving-times-regulation-561-2006/p-764b4abe0dc0a3a746db2e0b (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-ca7511be35c6543ff4599218 (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-1b89adca8cc4e020f8f2bb30 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003","kind":"exception","title":"Regulation (EC) No 561/2006, Article 2(3)(a): the AETR applies instead of the Regulation, for the whole journey, to vehicles registered in the EU or an AETR country on international road transport partly outside the EU, Switzerland and the EEA","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"De AETR is, in plaats van deze verordening, van toepassing op internationale vervoersactiviteiten over de weg die gedeeltelijk buiten de in lid 2 gedefinieerde gebieden plaatsvinden, met:"},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"uitsluitend binnen de Gemeenschap; of"},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e4","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-f9c0a2e986dd59ee5e9ad13e","quote":"voertuigen die zijn ingeschreven in de Gemeenschap of in landen die overeenkomstsluitende partij zijn bij de AETR, voor de gehele rit."},{"id":"e5","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"Deze verordening is, ongeacht het land waar het voertuig is ingeschreven, van toepassing op wegvervoer dat plaatsvindt:"},{"id":"e6","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-f9c0a2e986dd59ee5e9ad13e","quote":"voertuigen die zijn ingeschreven in een derde land dat geen overeenkomstsluitende partij is bij de AETR, alleen voor het gedeelte van de rit dat plaatsvindt op het grondgebied van de Gemeenschap of van landen die overeenkomstsluitende partij zijn bij de AETR."},{"id":"e7","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-8d19caa3ae5911eeec2c972f","quote":"Deze titel is van toepassing op het vervoer van goederen over de weg met een commercieel doel tussen, door en binnen de grondgebieden van de Partijen, en laat de toepassing van de door de Europese Conferentie van Ministers van Verkeer vastgestelde regels onverlet."},{"id":"e8","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-483fc1b4e70cb7186dd01e09","quote":"\"voertuig\": een op het grondgebied van een Partij geregistreerd motorvoertuig, of een samenstel van voertuigen waarvan het trekkende voertuig op het grondgebied van een Partij is geregistreerd, dat uitsluitend voor het vervoer van goederen wordt gebruikt;"},{"id":"e9","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-3ba029f5fd98afc8ee61667b","quote":"ritten met een voertuig met lading van het grondgebied van de Partij van vestiging naar het grondgebied van de andere Partij, en omgekeerd, met of zonder doorvoer via het grondgebied van een derde land;"},{"id":"e10","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-964aff1263e691484fb53cf3","quote":"Bestuurders van voertuigen die ritten als bedoeld in artikel 462 uitvoeren:"},{"id":"e11","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-964aff1263e691484fb53cf3","quote":"houden zich aan de voorschriften inzake rij- en werktijden, rusttijden, pauzes en het gebruik van tachografen overeenkomstig bijlage 31, deel B, afdelingen 2 tot en met 4."},{"id":"e12","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-91ef9306fc5b68509d78631d","quote":"Deze afdeling bevat de in artikel 465, lid 1, punt b), van deze overeenkomst bedoelde voorschriften inzake rijtijden, onderbrekingen en rusttijden voor bestuurders die ritten uitvoeren als bedoeld in artikel 462 van deze overeenkomst."},{"id":"e13","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-91ef9306fc5b68509d78631d","quote":"Wanneer een bestuurder een in artikel 462 van deze overeenkomst bedoelde rit uitvoert, zijn de voorschriften van deze afdeling van toepassing op elk door die bestuurder verricht vervoer over de weg tussen de grondgebieden van de Partijen en tussen de lidstaten."},{"id":"e14","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-964aff1263e691484fb53cf3","quote":"Op internationaal wegvervoer dat gedeeltelijk buiten het grondgebied van de Partijen plaatsvindt is voor de gehele rit, in plaats van lid 1, punt b), de Europese Overeenkomst nopens de arbeidsvoorwaarden voor de bemanningen van motorrijtuigen in het internationale vervoer over de weg (AETR), gedaan te Genève op 1 juli 1970, van toepassing."},{"id":"e15","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-764b4abe0dc0a3a746db2e0b","quote":"Deze verordening treedt in werking op 11 april 2007, met uitzondering van artikel 10, lid 5, artikel 26, leden 3 en 4, en artikel 27, die in werking treden op 1 mei 2006."},{"id":"e16","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-ca7511be35c6543ff4599218","quote":"02021A0430(01) — NL — 04.01.2025 — 004.002"}],"actor":{"text":"The provision names no person: it attaches the regime to the vehicle and the journey. By inference it concerns the driver and the transport undertaking that use a vehicle registered in the EU or in a contracting party to the AETR.","evidenceIds":["e1","e4"]},"action":{"text":"The AETR, instead of Regulation (EC) No 561/2006, applies to the whole journey, so also to the part inside the EU, when international road transport takes place partly outside the areas of Article 2(2) with a vehicle registered in the EU or in a contracting party to the AETR.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The international road transport takes place partly outside the areas of Article 2(2), that is, partly outside the EU, Switzerland and the EEA countries.","evidenceIds":["e1","e2","e3"]},{"text":"Transport exclusively within the EU, or between the EU, Switzerland and the EEA countries, does not meet this condition: the Regulation applies to it whatever the country of registration of the vehicle (Article 2(2)). A journey from Belgium to France is an example.","evidenceIds":["e5","e2","e3"]},{"text":"The vehicle is registered in the EU or in a contracting party to the AETR.","evidenceIds":["e4"]}],"exceptions":[{"text":"Vehicles registered in a third country that is not a contracting party to the AETR (Article 2(3)(b)): the AETR applies only to the part of the journey on the territory of the EU or of AETR contracting parties, not to the whole journey.","evidenceIds":["e6"]},{"text":"EU-UK goods journeys: the EU-UK Trade and Cooperation Agreement has its own rules for the commercial carriage of goods by road between, through and within the territories of the Parties with vehicles registered there (Articles 460 and 461). Drivers on journeys referred to in Article 462, such as a laden journey from the EU to the United Kingdom or back, comply with the rules on driving and working time, rest, breaks and tachographs of Annex 31, Part B, Sections 2 to 4 (Article 465(1)(b)). Section 2 then also covers any road transport by that driver between the territories of the Parties and between Member States (Section 2, Article 1(2)).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13"]},{"text":"The AETR returns under that Agreement: for international road transport partly outside the territory of the Parties, the AETR applies to the whole journey instead of Article 465(1)(b) (Article 465(2)).","evidenceIds":["e14"]}],"timing":[{"text":"The Regulation entered into force on 11 April 2007, except for provisions other than Article 2 (Article 29).","evidenceIds":["e15"]}],"limitations":["This record identifies the governing regime, not the driving and rest rules of the AETR. The text of the AETR, its own scope and exemptions and the current list of its contracting parties are not archived; verify them before assessing a journey. Whether Article 2(1) and the exemptions of Article 3 of the Regulation have a counterpart in the AETR was not checked. Belgium implements the AETR, as amended by amendments 1 to 6, in the Royal Decree of 17 October 2016, Articles 1 and 2 (tachograph-royal-decree-2016).","Neither Article 2(3) of the Regulation nor Article 465 of the Trade and Cooperation Agreement says expressly how the two texts relate for EU-UK goods journeys. That the Agreement governs journeys inside the territories of the Parties is read from Article 465(1)(b) and from Article 465(2), which gives way to the AETR only for transport partly outside those territories. The conditions of Article 462(2), the mass thresholds and exemptions of Annex 31, Part B, Section 2, Article 1(3) and (4), and later decisions under the Agreement are not worked out here.","Passenger transport by coach or bus between the EU and the United Kingdom is governed by another title of the Agreement, which makes Section V (social provisions) of the Interbus Agreement applicable (Article 476(5)). The Interbus Agreement was not read, so the driving and rest rules for that transport stay UNKNOWN here.","Unverified external context, not archived: the UK Drivers' Hours and Tachographs (Amendment and Modification) Regulations 2025, regulation 2, said to be effective 21 April 2025: https://www.legislation.gov.uk/uksi/2025/402/regulation/2/made","The archived text of Regulation (EC) No 561/2006 is the Dutch consolidated version of 31 December 2024 (02006R0561, 005.001) and that of the Trade and Cooperation Agreement the Dutch consolidated version of 4 January 2025. These are consolidation dates, not dates on which the rules start to apply, and consolidated texts are for information only. Later amendments stay unknown. The English wording is a translation.","Proposed research only. No formal independent review or executable compliance rule. Empty arrays do not assert absence of conditions or exceptions.","LR5 improvement 2026-12-24 (Opus, session claude-20261224-b29-im5): title and action now state the territorial limit and the consequence; the Article 2(3)(b) rule and the EU-UK goods rules were moved to exceptions with quotations from the archived texts. Not yet independently reviewed."],"priority":{"level":"P3","rationale":"Conditional international transport scope for construction or field-service companies operating vehicles outside the ordinary EU/EEA/Swiss area; not a routine domestic workforce obligation."},"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-04","evidenceIds":["e16","e15"],"note":"Date of the archived EUR-Lex consolidation of the EU-UK Trade and Cooperation Agreement, whose Arts. 460 to 465 and Annex 31 the exceptions quote, so all quoted parts apply from this day at the latest. The main rule, Art. 2(3)(a) of Regulation (EC) No 561/2006, is original text in force since 11 April 2007 (Art. 29). Art. 783 of the Agreement gives only a conditional provisional application from 1 January 2021. The rule applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived texts show no end date; changes after the consolidations of 31 December 2024 (Regulation) and 4 January 2025 (Agreement) not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-driving-times-regulation-561-2006 p-97ac278373b7685ed5c1a7d8 (cited by lk-9acb01e6-73d2-48b6-9fa1-fc7ab2e10006, lk-a83c907e-e25a-4b13-8c40-8df9b31c0007, lk-d1b3a5f8-73d2-48b6-9fa1-fc7ab2e10005)

```text
o)
voertuigen die uitsluitend gebruikt worden op wegen binnen hubfaciliteiten, zoals havens, intermodale overslagcentra en spoorwegterminals;
p)
voertuigen die voor het vervoer van levende dieren van de boerderijen naar de plaatselijke markten en omgekeerd of van de markten naar de plaatselijke slachthuizen gebruikt worden binnen een straal van ten hoogste ►M2 100 km ◄ ;
▼M3
q)
voertuigen of samenstellen van voertuigen die bouwmachines vervoeren voor een bouwbedrijf binnen een straal van 100 km rond de vestigingsplaats van de onderneming, op voorwaarde dat het besturen van de voertuigen niet de hoofdactiviteit van de bestuurder is;
r)
voertuigen die worden gebruikt voor de levering van stortklaar beton.
▼B
2.
De lidstaten stellen de Commissie in kennis van de uitzonderingen die zij uit hoofde van lid 1 hebben toegestaan en de Commissie brengt deze ter kennis van de andere lidstaten.
3.
Op voorwaarde dat geen afbreuk wordt gedaan aan de doelstellingen van artikel 1 en de bestuurders voldoende worden beschermd, kan een lidstaat na goedkeuring door de Commissie voor voertuigen die worden gebruikt in van tevoren afgebakende gebieden met een bevolkingsdichtheid van minder dan vijf inwoners per vierkante kilometer op zijn grondgebied in de volgende gevallen beperkte uitzonderingen op deze verordening toestaan:
—
voor nationale geregelde diensten van personenvervoer waarvan de dienstregelingen door de autoriteiten zijn bevestigd, uitzonderingen wat betreft de onderbrekingen, en
—
voor binnenlandse goederenvervoersactiviteiten over de weg voor eigen rekening of voor rekening van derden die geen gevolgen hebben voor de interne markt en die nodig zijn om bepaalde sectoren van de industrie op het grondgebied in stand te houden en waarvoor de uitzonderingsbepalingen van deze verordening een straal van maximaal 100 km voorschrijven.
Het wegvervoer waarop deze uitzonderingen van toepassing zijn, kan, uitsluitend om de rit te beginnen of te beëindigen, een rit omvatten naar een gebied met een bevolkingsdichtheid van vijf of meer inwoners per vierkante kilometer. De aard en omvang van dergelijke maatregelen dienen proportioneel te zijn.
```

### eu-driving-times-regulation-561-2006 p-71b967d8dfaff042ea5d87b4 (cited by lk-9acb01e6-73d2-48b6-9fa1-fc7ab2e10006, lk-a83c907e-e25a-4b13-8c40-8df9b31c0007, lk-d1b3a5f8-73d2-48b6-9fa1-fc7ab2e10005)

```text
Artikel 14
1.
Mits geen afbreuk wordt gedaan aan de doelstellingen van artikel 1, kunnen lidstaten, na machtiging door de Commissie, uitzonderingen toestaan op de toepassing van de artikelen 6 tot en met 9 van deze verordening op onder uitzonderlijke omstandigheden verrichte vervoersactiviteiten.
▼M3
2.
In dringende gevallen kunnen de lidstaten onder uitzonderlijke omstandigheden voor een periode van ten hoogste 30 dagen een tijdelijke uitzondering toestaan, die naar behoren wordt gemotiveerd en onmiddellijk ter kennis van de Commissie wordt gebracht. De Commissie maakt deze informatie onmiddellijk bekend op een openbare website.
▼B
3.
De Commissie brengt elke krachtens dit artikel verleende uitzondering ter kennis van de andere lidstaten.
▼M3
```

### eu-driving-times-regulation-561-2006 p-3f4f37bb7faea5ce62cab6e5 (context by lk-9acb01e6-73d2-48b6-9fa1-fc7ab2e10006, lk-a83c907e-e25a-4b13-8c40-8df9b31c0007)

```text
Artikel 15
De lidstaten zorgen ervoor dat bestuurders van de in artikel 3, onder a), omschreven voertuigen onder de toepassing vallen van nationale regels die een adequate bescherming bieden in de vorm van toegestane rijtijden en voorgeschreven onderbrekingen en rusttijden. De lidstaten stellen de Commissie in kennis van de relevante nationale regels die op dergelijke bestuurders van toepassing zijn.
▼B
HOOFDSTUK V
CONTROLEPROCEDURES EN SANCTIES
```

### eu-driving-times-regulation-561-2006 p-1e91e318ee20845929306966 (cited by lk-9acb01e6-73d2-48b6-9fa1-fc7ab2e10006, lk-a83c907e-e25a-4b13-8c40-8df9b31c0007, lk-b72a98d1-73d2-48b6-9fa1-fc7ab2e10007, lk-c8a9d1f6-a6c2-48f1-9bd3-d1e7a3b20001, lk-d1b3a5f8-73d2-48b6-9fa1-fc7ab2e10005)

```text
02006R0561 — NL — 31.12.2024 — 005.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EG) nr. 561/2006 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 15 maart 2006
tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer, tot wijziging van Verordeningen (EEG) nr. 3821/85 en (EG) nr. 2135/98 van de Raad en tot intrekking van Verordening (EEG) nr. 3820/85 van de Raad
(Voor de EER relevante tekst)
(PB L 102 van 11.4.2006, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EG) Nr. 1073/2009 VAN HET EUROPEES PARLEMENT EN DE RAAD van 21 oktober 2009
L 300
88
14.11.2009
►M2
VERORDENING (EU) Nr. 165/2014 VAN HET EUROPEES PARLEMENT EN VAN DE RAAD van 4 februari 2014
```

### eu-driving-times-regulation-561-2006 p-5498413ebd51948f8f2f01d5 (context by lk-9acb01e6-73d2-48b6-9fa1-fc7ab2e10006, lk-a83c907e-e25a-4b13-8c40-8df9b31c0007, lk-b72a98d1-73d2-48b6-9fa1-fc7ab2e10007, lk-c8a9d1f6-a6c2-48f1-9bd3-d1e7a3b20001, lk-d1b3a5f8-73d2-48b6-9fa1-fc7ab2e10005)

```text
L 60
1
28.2.2014
►M3
VERORDENING (EU) 2020/1054 VAN HET EUROPEES PARLEMENT EN DE RAAD van 15 juli 2020
L 249
1
31.7.2020
►M4
VERORDENING (EU) 2024/1258 VAN HET EUROPEES PARLEMENT EN DE RAAD van 24 april 2024
L 1258
1
2.5.2024
Gerectificeerd bij:
►C1
Rectificatie, PB L 079, 25.3.2011, blz. 26 (561/2006)
►C2
Rectificatie, PB L 195, 20.7.2016, blz. 83 (561/2006)
▼B
VERORDENING (EG) nr. 561/2006 VAN HET EUROPEES PARLEMENT EN DE RAAD
```

### eu-driving-times-regulation-561-2006 p-37b581470751bfb978f8e885 (cited by lk-9f21e4c7-a6c2-48f1-9bd3-d1e7a3b20002, lk-a2d8c3f1-a6c2-48f1-9bd3-d1e7a3b20003, lk-a83c907e-e25a-4b13-8c40-8df9b31c0007, lk-c8a9d1f6-a6c2-48f1-9bd3-d1e7a3b20001)

```text
speciaal voor medische doeleinden gebruikte voertuigen;
f)
voertuigen die speciaal zijn uitgerust voor reparaties en wegslepen, binnen een straal van 100 km rond hun standplaats;
g)
voertuigen die op de weg worden beproefd met het oog op de technische ontwikkeling, reparatie of onderhoud, en nieuwe of vernieuwde voertuigen die nog niet in gebruik zijn genomen;
h)
voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;
▼M3
h bis)
voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;
▼B
i)
commerciële voertuigen die krachtens de wetgeving van de lidstaat waar ermee wordt gereden een historisch statuut hebben, en die voor niet-commercieel vervoer van personen of goederen worden gebruikt.
```

### eu-driving-times-regulation-561-2006 p-5037a783b310e8cc0e78f73a (cited by lk-9f21e4c7-a6c2-48f1-9bd3-d1e7a3b20002, lk-a2d8c3f1-a6c2-48f1-9bd3-d1e7a3b20003, lk-a83c907e-e25a-4b13-8c40-8df9b31c0007, lk-c8a9d1f6-a6c2-48f1-9bd3-d1e7a3b20001)

```text
Artikel 4
Voor de toepassing van deze verordening gelden de volgende definities:
a)
„wegvervoer”: iedere verplaatsing die geheel of gedeeltelijk over voor openbaar gebruik toegankelijke wegen plaatsvindt, in lege of beladen toestand, door een voertuig, bestemd voor het vervoer van personen of goederen;
b)
„voertuig”: motorrijtuig, trekker, aanhangwagen of oplegger of een combinatie van deze voertuigen, zoals hierna omschreven:
—
„motorrijtuig”: ieder voertuig, gewoonlijk gebruikt voor het vervoer van personen of goederen, dat zich op eigen kracht over de weg beweegt, niet zijnde een voertuig dat zich permanent langs spoorstaven beweegt;
—
„trekker”: ieder voertuig, in het bijzonder gebouwd voor het trekken, duwen of in beweging brengen van aanhangwagens, opleggers, werktuigen of machines, dat zich op eigen kracht over de weg beweegt, niet zijnde een voertuig dat zich permanent langs spoorstaven beweegt;
—
„aanhangwagen”: ieder voertuig, bestemd om aan een motorrijtuig of aan een trekker te worden gekoppeld;
—
„oplegger”: een aanhangwagen welke geen vooras heeft en op zodanige wijze aan de trekker of het motorrijtuig wordt gekoppeld dat een belangrijk deel van zijn eigen gewicht en van het gewicht van zijn lading door de trekker of het motorrijtuig wordt gedragen;
c)
„bestuurder”: iedere persoon die het voertuig bestuurt, zelfs gedurende een korte periode, of die zich in het voertuig bevindt is om het, als onderdeel van zijn verplichtingen, zonodig te kunnen besturen;
d)
„onderbreking”: elke periode waarin de bestuurder niet mag rijden en ook geen andere werkzaamheden mag verrichten en die uitsluitend dient om te rusten;
e)
„andere werkzaamheden”: alle activiteiten die worden gedefinieerd als arbeidstijd in artikel 3, onder a), van Richtlijn 2002/15/EG, behalve „rijden”, met inbegrip van alle werkzaamheden voor dezelfde of voor een andere werkgever in of buiten de vervoerssector;
```

### eu-driving-times-regulation-561-2006 p-2cf6e18a7d42caaa88f745d5 (cited by lk-9f21e4c7-a6c2-48f1-9bd3-d1e7a3b20002, lk-a2d8c3f1-a6c2-48f1-9bd3-d1e7a3b20003, lk-a83c907e-e25a-4b13-8c40-8df9b31c0007)

```text
f)
„rust”: iedere ononderbroken periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken;
g)
„dagelijkse rusttijd”: de dagelijkse periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken, en die een „normale dagelijkse rusttijd” en een „verkorte dagelijkse rusttijd” omvat;
—
„normale dagelijkse rusttijd”: een periode van rust van ten minste elf uur. De normale dagelijkse rusttijd kan ook worden opgesplitst in twee perioden, waarvan de eerste ten minste drie ononderbroken uren bedraagt en de tweede ten minste negen ononderbroken uren bedraagt;
—
„verkorte dagelijkse rusttijd”: een periode van rust van ten minste negen uur doch minder dan elf uur;
h)
„wekelijkse rusttijd”: een wekelijkse periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken, en die een „normale wekelijkse rusttijd” en een „verkorte wekelijkse rusttijd” omvat:
—
„normale wekelijkse rusttijd”: een periode van rust van ten minste 45 uur;
—
„verkorte wekelijkse rusttijd”: een periode van rust van minder dan 45 uur die, onder de voorwaarden van artikel 8, lid 6, kan worden bekort tot minimaal 24 achtereenvolgende uren;
i)
„week”: de periode tussen 00.00 uur op maandag en 24.00 uur op zondag;
j)
„rijtijd”: de duur van de rijactiviteit zoals geregistreerd:
—
automatisch of semi-automatisch door het controleapparaat zoals bepaald in bijlage I en I B van Verordening (EEG) nr. 3821/85; of
```

### eu-driving-times-regulation-561-2006 p-7addc1c2f58720f7775614e6 (context by lk-9f21e4c7-a6c2-48f1-9bd3-d1e7a3b20002, lk-a2d8c3f1-a6c2-48f1-9bd3-d1e7a3b20003, lk-a83c907e-e25a-4b13-8c40-8df9b31c0007, lk-b5f38d72-a16b-46c8-8d3f-7c9e24b10001, lk-b6d3c8a1-a6c2-48f1-9bd3-d1e7a3b20005, lk-b745e90c-a39d-4c72-9b56-8e21d4f9a009, lk-bde4318c-e25a-4b13-8c40-8df9b31c0008, lk-c39f11a7-e25a-4b13-8c40-8df9b31c0009, lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003)

```text
Artikel 28
Verordening (EEG) nr. 3820/85 wordt ingetrokken en vervangen door deze verordening.
Niettemin blijft artikel 5, leden 1, 2 en 4 van Verordening (EEG) nr. 3820/85 van toepassing tot de in artikel 15, lid 1, van Richtlijn 2003/59/EG vermelde data.
```

### eu-driving-times-regulation-561-2006 p-764b4abe0dc0a3a746db2e0b (cited by lk-9f21e4c7-a6c2-48f1-9bd3-d1e7a3b20002, lk-a2d8c3f1-a6c2-48f1-9bd3-d1e7a3b20003, lk-a83c907e-e25a-4b13-8c40-8df9b31c0007, lk-b5f38d72-a16b-46c8-8d3f-7c9e24b10001, lk-b6d3c8a1-a6c2-48f1-9bd3-d1e7a3b20005, lk-b745e90c-a39d-4c72-9b56-8e21d4f9a009, lk-bde4318c-e25a-4b13-8c40-8df9b31c0008, lk-c39f11a7-e25a-4b13-8c40-8df9b31c0009, lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003)

```text
Artikel 29
Deze verordening treedt in werking op 11 april 2007, met uitzondering van artikel 10, lid 5, artikel 26, leden 3 en 4, en artikel 27, die in werking treden op 1 mei 2006.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
( 1 ) Verordening (EG) nr. 1073/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gemeenschappelijke regels voor toegang tot de internationale markt voor touringcar- en autobusdiensten en tot wijziging van Verordening (EG) nr. 561/2006 (PB L 300 van 14.11.2009, blz. 88).
( 2 ) Verordening (EU) nr. 165/2014 van het Europees Parlement en van de Raad van 4 februari 2014 betreffende tachografen in het wegvervoer, tot intrekking van Verordening (EEG) nr. 3821/85 van de Raad betreffende het controleapparaat in het wegvervoer en tot wijziging van Verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer (PB L 60 van 28.2.2014, blz. 1).
( 3 ) Verordening (EU) nr. 1315/2013 van het Europees Parlement en de Raad van 11 december 2013 betreffende richtsnoeren van de Unie voor de ontwikkeling van het trans-Europees vervoersnetwerk en tot intrekking van Besluit nr. 661/2010/EU (PB L 348 van 20.12.2013, blz. 1).
( 4 ) PB L 15 van 21.1.1998, blz. 14.
( 5 ) Verordening (EU) nr. 1024/2012 van het Europees Parlement en de Raad van 25 oktober 2012 betreffende de administratieve samenwerking via het Informatiesysteem interne markt en tot intrekking van Beschikking 2008/49/EG van de Commissie (“de IMI-verordening”) (PB L 316 van 14.11.2012, blz. 1).
( 6 ) Uitvoeringsverordening (EU) 2016/799 van de Commissie van 18 maart 2016 tot uitvoering van Verordening (EU) nr. 165/2014 van het Europees Parlement en de Raad tot vaststelling van de eisen voor de constructie, het testen, de installatie, de bediening en de reparatie van tachografen en hun onderdelen (PB L 139 van 26.5.2016, blz. 1).
( 7 ) PB L 72 van 25.3.1993, blz. 33.
( 8 ) Richtlijn 2006/22/EG van het Europees Parlement en de Raad van 15 maart 2006 inzake minimumvoorwaarden voor de uitvoering van de Verordeningen (EG) nr. 561/2006 en (EU) nr. 165/2014 en van Richtlijn 2002/15/EG betreffende voorschriften van sociale aard voor het wegvervoer en tot intrekking van Richtlijn 88/599/EEG van de Raad (PB L 102 van 11.4.2006, blz. 35).
( 9 ) PB L 123 van 12.5.2016, blz. 1
( 10 ) Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad van 16 februari 2011 tot vaststelling van de algemene voorschriften en beginselen die van toepassing zijn op de wijze waarop de lidstaten de uitoefening van de uitvoeringsbevoegdheden door de Commissie controleren (PB L 55 van 28.2.2011, blz. 13).
( *1 ) PB L 102 van 11.4.2006, blz. 1.”
( *2 ) PB L 80 van 23.3.2002, blz. 35.”;
( *3 ) PB L 102 van 11.4.2006, blz. 1 ”
```

### eu-driving-times-regulation-561-2006 p-6bbf35cc84010e87882d6657 (context by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007, lk-b745e90c-a39d-4c72-9b56-8e21d4f9a009, lk-bde4318c-e25a-4b13-8c40-8df9b31c0008)

```text
Artikel 7
Na een rijperiode van vier en een half uur neemt de bestuurder een aaneengesloten onderbreking van ten minste vijfenveertig minuten, tenzij hij een rusttijd neemt.
Deze onderbreking kan worden vervangen door een onderbreking van ten minste 15 minuten gevolgd door een onderbreking van ten minste 30 minuten die elk zodanig tijdens de periode worden ingelast, dat aan de bepalingen van de eerste alinea wordt voldaan.
▼M4
Voor een bestuurder in het ongeregeld personenvervoer kan de in de eerste alinea bedoelde onderbreking ook worden vervangen door twee onderbrekingen van ten minste 15 minuten elk, verdeeld over de in de eerste alinea bedoelde rijperiode, op een wijze die voldoet aan de bepalingen van de eerste alinea.
▼M3
Een bestuurder die deel uitmaakt van een meervoudige bemanning kan een onderbreking van 45 minuten nemen in een voertuig dat door een andere bestuurder wordt bestuurd, mits de bestuurder die de onderbreking neemt, de bestuurder die het voertuig bestuurt, niet behulpzaam is.
▼B
```

### eu-driving-times-regulation-561-2006 p-049ebe81938ca8b78a3398aa (cited by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007, lk-bde4318c-e25a-4b13-8c40-8df9b31c0008)

```text
Artikel 8
1.
Een bestuurder moet dagelijkse en wekelijkse rusttijden nemen.
2.
Binnen elke periode van 24 uur na het einde van de voorafgaande dagelijkse of wekelijkse rusttijd moet een bestuurder een nieuwe dagelijkse rusttijd genomen hebben.
Indien het gedeelte van de dagelijkse rusttijd dat binnen die periode van 24 uur valt ten minste negen doch niet meer dan elf uur bedraagt, wordt deze dagelijkse rusttijd als een verkorte dagelijkse rusttijd aangemerkt.
▼M4
2 bis.
Mits de verkeersveiligheid en de arbeidsomstandigheden van de bestuurder niet in gevaar worden gebracht, mag een bestuurder die eenmalig ongeregeld personenvervoer met een duur van ten minste zes opeenvolgende perioden van 24 uur verricht, afwijken van lid 2, eerste alinea, door de dagelijkse rusttijd één keer te nemen binnen maximaal 25 uur na het einde van de vorige dagelijkse of wekelijkse rusttijd, op voorwaarde dat de totale bij elkaar opgetelde rijtijd voor die dag niet meer dan 7 uur bedraagt. Onder dezelfde voorwaarden mag die afwijking twee keer worden gebruikt voor eenmalig ongeregeld personenvervoer met een duur van ten minste acht opeenvolgende perioden van 24 uur. Het gebruik van die afwijking laat de maximale arbeidstijd uit hoofde van het toepasselijke recht onverlet.
▼B
3.
Een dagelijkse rusttijd mag worden verlengd tot een normale wekelijkse rusttijd of een verkorte wekelijkse rusttijd.
4.
Een bestuurder mag tussen twee wekelijkse rusttijden ten hoogste drie keer een verkorte dagelijkse rusttijd hebben.
5.
In afwijking van lid 2 geldt dat een bestuurder die deel uitmaakt van een meervoudige bemanning, een nieuwe dagelijkse rusttijd van ten minste 9 uur moet hebben genomen binnen 30 uur na het einde van een dagelijkse of wekelijkse rusttijd.
▼M3
6.
Per periode van twee opeenvolgende weken neemt een bestuurder ten minste:
a)
```

### eu-driving-times-regulation-561-2006 p-4455dd00a60f7c85e5ad38fe (context by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007, lk-bde4318c-e25a-4b13-8c40-8df9b31c0008)

```text
twee normale wekelijkse rusttijden, of
b)
één normale wekelijkse rusttijd en één verkorte wekelijkse rusttijd van ten minste 24 uur.
Een wekelijkse rusttijd mag niet later beginnen dan aan het einde van zes perioden van 24 uur te rekenen vanaf het einde van de vorige wekelijkse rusttijd.
In afwijking van de eerste alinea mag een bestuurder die internationaal goederenvervoer verricht, buiten de lidstaat van vestiging twee opeenvolgende verkorte wekelijkse rusttijden nemen, op voorwaarde dat de bestuurder in een willekeurige periode van vier opeenvolgende weken ten minste vier wekelijkse rusttijden neemt, waarvan er ten minste twee normale wekelijkse rusttijden zijn.
Voor de toepassing van dit lid wordt een bestuurder geacht internationaal vervoer te verrichten indien de bestuurder de twee opeenvolgende verkorte wekelijkse rusttijden begint buiten de lidstaat van de vestiging van de werkgever en buiten het land van de woonplaats van de bestuurder.
▼M1
6 bis.
►M4 In afwijking van lid 6 mag een bestuurder die eenmalig ongeregeld personenvervoer verricht, de wekelijkse rusttijd voor maximaal twaalf opeenvolgende perioden van 24 uur na een vorige normale wekelijkse rusttijd uitstellen, mits: ◄
▼M4 —————
▼M1
b)
de bestuurder na gebruikmaking van de afwijking:
i)
hetzij twee normale wekelijkse rusttijden neemt,
ii)
hetzij één normale wekelijkse rusttijd en één verkorte wekelijkse rusttijd van ten minste 24 uur. De verkorting moet evenwel worden gecompenseerd door een equivalente ononderbroken periode van rust die voor het einde van de derde week na het einde van de afwijkende periode moet worden genomen;
c)
na 1 januari 2014 het betreffende voertuig is uitgerust met controleapparatuur die voldoet aan de eisen die worden genoemd in bijlage I B bij Verordening (EEG) nr. 3821/85, en
d)
```

### eu-driving-times-regulation-561-2006 p-e60dff5f537b72c9c446f65b (context by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007, lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003)

```text
Artikel 1
Deze verordening geeft voorschriften voor de rijtijden, de onderbrekingen en de rusttijden van bestuurders in het wegvervoer van goederen en personen, met als doel de voorwaarden voor concurrentie tussen verschillende wijzen van vervoer over land te harmoniseren, met name met betrekking tot de wegvervoersector, en ter verbetering van de werkomstandigheden en de verkeersveiligheid. De verordening heeft tevens tot doel betere controle en handhaving door de lidstaten en betere arbeidsomstandigheden in de wegvervoerssector te bevorderen.
```

### eu-driving-times-regulation-561-2006 p-aad2f7fedae942cb597b69da (cited by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007, lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003)

```text
Artikel 2
1.
Deze verordening is van toepassing op wegvervoer:
a)
van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of
▼M3
a bis)
met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of
▼B
b)
van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd.
2.
Deze verordening is, ongeacht het land waar het voertuig is ingeschreven, van toepassing op wegvervoer dat plaatsvindt:
a)
uitsluitend binnen de Gemeenschap; of
b)
tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte.
3.
De AETR is, in plaats van deze verordening, van toepassing op internationale vervoersactiviteiten over de weg die gedeeltelijk buiten de in lid 2 gedefinieerde gebieden plaatsvinden, met:
a)
```

### eu-driving-times-regulation-561-2006 p-f9c0a2e986dd59ee5e9ad13e (cited by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007, lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003)

```text
voertuigen die zijn ingeschreven in de Gemeenschap of in landen die overeenkomstsluitende partij zijn bij de AETR, voor de gehele rit.
b)
voertuigen die zijn ingeschreven in een derde land dat geen overeenkomstsluitende partij is bij de AETR, alleen voor het gedeelte van de rit dat plaatsvindt op het grondgebied van de Gemeenschap of van landen die overeenkomstsluitende partij zijn bij de AETR.
De bepalingen van de AETR dienen in overeenstemming gebracht te worden met de bepalingen van deze verordening, opdat de belangrijkste bepalingen van deze verordening, middels de AETR, van toepassing zouden zijn op zulke voertuigen voor enig deel van de rit dat wordt afgelegd binnen de Gemeenschap.
```

### eu-driving-times-regulation-561-2006 p-d6d594c922620a5b29238f4c (cited by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007)

```text
—
op manuele wijze zoals vereist door artikel 16, lid 2 van Verordening (EEG) nr. 3821/85;
k)
„dagelijkse rijtijd”: de totale bij elkaar opgetelde rijtijd tussen het einde van de ene dagelijkse rusttijd en het begin van de volgende dagelijkse rusttijd of tussen een dagelijkse en een wekelijkse rusttijd;
l)
„wekelijkse rijtijd”: de totale bij elkaar opgetelde rijtijd gedurende een week;
m)
„toegestane maximummassa”: de hoogst toegestane totaalmassa van een voertuig, het laadvermogen daaronder begrepen;
▼M4
n)
“geregeld personenvervoer”: “geregeld vervoer” en “bijzondere vorm van geregeld vervoer” zoals gedefinieerd in artikel 2, respectievelijk punt 2 en punt 3, van Verordening (EG) nr. 1073/2009 van het Europees Parlement en de Raad ( 1 ), hetzij binnenlands, hetzij internationaal;
n bis)
“ongeregeld personenvervoer”: “ongeregeld vervoer” zoals gedefinieerd in artikel 2, punt 4, van Verordening (EG) nr. 1073/2009, hetzij binnenlands, hetzij internationaal;
▼B
o)
„meervoudige bemanning”: een situatie waarin er zich tijdens elke rijperiode tussen twee opeenvolgende dagelijkse rusttijden of tussen een dagelijkse rusttijd en een wekelijkse rusttijd ten minste twee bestuurders in het voertuig bevinden om het te besturen. Bij meervoudige bemanning is de aanwezigheid van een andere bestuurder of andere bestuurders gedurende het eerste uur facultatief, maar gedurende de resterende periode verplicht;
p)
„vervoersonderneming”: een natuurlijke persoon, een rechtspersoon, een vereniging of een groep mensen zonder rechtspersoonlijkheid, met of zonder winstoogmerk, of een officiële instantie, met eigen rechtspersoonlijkheid of afhankelijk van een autoriteit met een rechtspersoonlijkheid, die zich bezighoudt met wegvervoer voor rekening van derden of voor eigen rekening;
q)
„rijperiode”: de bij elkaar opgetelde rijtijd vanaf het ogenblik dat een bestuurder begint te rijden na een rusttijd of een onderbreking, totdat hij een rusttijd neemt of een onderbreking neemt. Een rijperiode kan al dan niet onderbroken worden;
```

### eu-driving-times-regulation-561-2006 p-345226454060e9557c296290 (context by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007)

```text
▼M3
r)
„niet-commercieel vervoer”: elk ander vervoer over de weg dan vervoer voor rekening van derden of voor eigen rekening, waarvoor geen directe of indirecte vergoeding wordt ontvangen en dat geen directe of indirecte inkomsten genereert voor de bestuurder van het voertuig of voor anderen en geen verband houdt met een beroeps- of handelsactiviteit.
▼B
HOOFDSTUK II
BEMANNING, RIJTIJDEN, ONDERBREKINGEN EN RUSTTIJDEN
```

### eu-driving-times-regulation-561-2006 p-b4c562f964167e98419e6f45 (context by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007)

```text
3.
Alle gecertificeerde parkeerterreinen kunnen aangeven dat zij volgens de normen en procedures van de Unie zijn gecertificeerd.
Overeenkomstig artikel 39, lid 2, onder c), van Verordening (EU) nr. 1315/2013 van het Europees Parlement en de Raad ( 3 ) moedigen de lidstaten het aanleggen van parkeergelegenheid voor het commerciële wegverkeer aan.
4.
Uiterlijk 31 december 2024 dient de Commissie bij het Europees Parlement en de Raad een verslag in over de beschikbaarheid van geschikte rustfaciliteiten voor bestuurders en van beveiligde parkeerfaciliteiten, evenals over de aanleg van veilige en beveiligde parkeerterreinen, die gecertificeerd zijn overeenkomstig de in lid 2 bedoelde gedelegeerde handelingen. In dat verslag kunnen maatregelen worden opgesomd om het aantal en de kwaliteit van veilige en beveiligde parkeerterreinen te verhogen.
▼B
```

### eu-driving-times-regulation-561-2006 p-8d96c1641e3841350bc57929 (cited by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007)

```text
Artikel 9
▼M3
1.
In afwijking van artikel 8 mag, wanneer een bestuurder een voertuig begeleidt dat per veerboot of trein wordt vervoerd, en op voorwaarde dat hij een normale dagelijkse rusttijd of een verkorte wekelijkse rusttijd neemt, die rusttijd hooguit tweemaal worden onderbroken door andere activiteiten die samen niet langer dan één uur duren. Tijdens die normale dagelijkse rusttijd of verkorte wekelijkse rusttijd moet de bestuurder kunnen beschikken over een slaapcabine, bed of slaapbank.
Wat de normale wekelijkse rusttijden betreft, geldt die afwijking alleen voor veerboot- of treinreizen indien:
a)
de geplande reis ten minste 8 uur zal duren, en
b)
de bestuurder toegang heeft tot een slaapcabine op de veerboot of de trein.
2.
Tijd besteed om te reizen naar een plaats om controle te nemen over een voertuig dat onder het toepassingsgebied van deze verordening valt, of om terug te keren van deze plaats, wanneer het voertuig zich niet in de woonplaats van de bestuurder of in de exploitatievestiging van de werkgever waaraan de bestuurder normalerwijze verbonden is, bevindt, wordt niet geteld als rust of een onderbreking, tenzij de bestuurder reist met een veerboot of trein en een bed of slaapcabine ter beschikking heeft.
▼B
3.
Tijd besteed door een bestuurder om met een voertuig dat buiten het toepassingsgebied van deze verordening valt, te rijden naar of van een voertuig dat onder het toepassingsgebied van deze verordening valt en zich niet in de woonplaats van de bestuurder of in de exploitatievestiging van de werkgever waaraan de bestuurder normalerwijze verbonden is, bevindt, wordt geteld als „andere werkzaamheden”.
▼M3
```

### eu-driving-times-regulation-561-2006 p-ce5e81358f8ce5add6295ef0 (context by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007)

```text
Artikel 9 bis
Uiterlijk 31 december 2025 stelt de Commissie een verslag op met een beoordeling van het gebruik van autonome rijsystemen in de lidstaten. In dat verslag wordt bijzondere aandacht besteed aan de mogelijke gevolgen van deze systemen voor de rij- en rusttijden, en dient zij dit in bij het Europees Parlement en de Raad. Dat verslag gaat zo nodig vergezeld van een wetgevingsvoorstel ter wijziging van deze verordening.
▼B
HOOFDSTUK III
AANSPRAKELIJHEID VAN DE VERVOERSONDERNEMING
```

### eu-driving-times-regulation-561-2006 p-a694eb58040964469d49c634 (context by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007, lk-c39f11a7-e25a-4b13-8c40-8df9b31c0009)

```text
Artikel 11
Elke lidstaat kan voor wegvervoer dat geheel op zijn grondgebied plaatsvindt langere minimumonderbrekingen en ‐rusttijden of kortere maximumrijtijd opleggen dan die welke zijn vastgelegd in de artikelen 6 tot en met 9. In dergelijk geval houdt de lidstaat rekening met de toepasselijke collectieve of andere overeenkomsten tussen de sociale partners. Deze verordening blijft evenwel van toepassing op bestuurders die deelnemen aan internationale vervoersactiviteiten.
```

### eu-driving-times-regulation-561-2006 p-09a4cf69ec9516bcb5d89211 (cited by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007, lk-b6d3c8a1-a6c2-48f1-9bd3-d1e7a3b20005, lk-c39f11a7-e25a-4b13-8c40-8df9b31c0009, lk-d1b3a5f8-73d2-48b6-9fa1-fc7ab2e10005)

```text
Artikel 12
Mits de verkeersveiligheid niet in gevaar komt en teneinde een geschikte stopplaats te kunnen bereiken, mag de bestuurder afwijken van de artikelen 6 tot en met 9, voorzover zulks nodig is om de veiligheid van personen, van het voertuig of van zijn lading te waarborgen. De bestuurder moet uiterlijk bij aankomst op een geschikte stopplaats aard en reden van een dergelijke afwijking met de hand aantekenen op het registratieblad of op een afdruk van zijn controleapparaat of in het dienstrooster.
▼M3
Mits de verkeersveiligheid niet in gevaar komt, mag de bestuurder in uitzonderlijke omstandigheden ook afwijken van artikel 6, leden 1 en 2, en artikel 8, lid 2, door de dagelijkse en wekelijkse rijtijd met maximaal één uur te overschrijden om de exploitatievestiging van de werkgever of zijn woonplaats te kunnen bereiken voor het nemen van een wekelijkse rusttijd.
De bestuurder mag, onder dezelfde omstandigheden, de dagelijkse en wekelijkse rijtijd met maximaal twee uur overschrijden, op voorwaarde dat onmiddellijk vóór het extra rijden een aaneengesloten onderbreking van 30 minuten is genomen, om de exploitatievestiging van de werkgever of de woonplaats van de bestuurder te bereiken met het oog op het nemen van een normale wekelijkse rusttijd.
De bestuurder moet uiterlijk bij aankomst op de bestemming of op de geschikte stopplaats de reden van een dergelijke afwijking met de hand aantekenen op het registratieblad of op een afdruk van zijn controleapparaat of in het dienstrooster.
Iedere verlenging van de rijtijd wordt gecompenseerd door een equivalente periode van rust, die voor het einde van de derde week na de betrokken week en bloc in combinatie met een rusttijd moet worden genomen.
▼B
```

### eu-driving-times-regulation-561-2006 p-bc58449cd239f4a6ffd73dcd (cited by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007, lk-b6d3c8a1-a6c2-48f1-9bd3-d1e7a3b20005, lk-c39f11a7-e25a-4b13-8c40-8df9b31c0009, lk-d1b3a5f8-73d2-48b6-9fa1-fc7ab2e10005)

```text
Artikel 13
1.
Mits geen afbreuk wordt gedaan aan de doelstellingen van artikel 1, mag elke lidstaat voor zijn eigen grondgebied of, met instemming van de betrokken staat, voor het grondgebied van een andere lidstaat uitzonderingen toestaan op de artikelen 5 tot en met 9, en deze uitzonderingen laten afhangen van bijzondere voorwaarden, voor vervoer dat wordt verricht met:
a)
voertuigen van, of zonder bestuurder gehuurd door, de overheid voor wegvervoer dat de particuliere vervoersondernemingen niet beconcurreert;
b)
voertuigen voor goederenvervoer van, of zonder bestuurder gehuurd door landbouw‐, tuinbouw‐, bosbouw‐, veeteelt of visserijbedrijven die in het kader van hun eigen bedrijvigheid worden gebruikt voor ritten binnen een straal van 100 km rond de vestigingsplaats van het bedrijf;
c)
land‐ en bosbouwtrekkers die worden gebruikt voor land‐ of bosbouwwerkzaamheden, binnen een straal van 100 km rond de vestigingsplaats van het bedrijf dat deze voertuigen bezit, huurt of least;
▼M2
d)
voertuigen of combinaties van voertuigen met een toegestane maximummasse van ten hoogste 7,5 ton, die worden gebruikt door leveranciers van de universele dienst als gedefinieed in artikel 2, lid 13, van Richtlijn 97/67/EG van het Europees Parlement en de Raad van 15 december 1997 betreffende gemeenschappelijke regels voor de ontwikkeling van de interne markt voor postdiensten in de Gemeenschap en de verbetering van de kwaliteit van de dienst ( 4 ) voor het bezorgen van goederen in het kader van de universele dienst.
▼B
Deze voertuigen mogen alleen binnen een straal van ►M2 100 km ◄ rond de vestigingsplaats van het bedrijf worden gebruikt en op voorwaarde dat dit vervoer niet de hoofdactiviteit van de bestuurder is;
▼M3
e)
voertuigen die uitsluitend worden gebruikt op eilanden of regio’s die geïsoleerd zijn van de rest van het nationale grondgebied met een oppervlakte van maximaal 2 300 km2 en die niet met de rest van het nationale grondgebied zijn verbonden door een brug, een wad of een tunnel, geschikt voor het verkeer van motorvoertuigen, en die niet grenzen aan een andere lidstaat;
▼B
f)
voor goederenvervoer gebruikte voertuigen, binnen een straal van ►M2 100 km ◄ rond de vestigingsplaats van het bedrijf, die worden aangedreven met aardgas of LPG of elektriciteit, met een toegestane maximummassa, met inbegrip van de massa van de aanhangwagens of opleggers, van niet meer dan 7,5 ton;
```

### eu-driving-times-regulation-561-2006 p-6569e28506651d81ff2aa429 (cited by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007, lk-c8a9d1f6-a6c2-48f1-9bd3-d1e7a3b20001, lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003)

```text
Artikel 3
Deze verordening is niet van toepassing op wegvervoer door:
a)
voertuigen die gebruikt worden voor geregelde diensten van personenvervoer over een traject van niet meer dan 50 km;
▼M3
a bis)
voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:
i)
het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of
ii)
voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,
en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;
▼B
b)
voertuigen waarvan de toegestane maximumsnelheid niet meer dan 40 km per uur bedraagt;
c)
voertuigen van, of zonder bestuurder gehuurd door, de strijdkrachten, civiele bescherming, brandweer en korpsen voor de handhaving van de openbare orde voorzover het vervoer plaatsvindt in het kader van de taak waarmee deze organen zijn belast en onder hun controle valt;
d)
voertuigen, met inbegrip van voertuigen gebruikt bij niet-commerciële vervoersoperaties met betrekking tot humanitaire hulp, die gebruikt worden in noodsituaties of voor reddingsoperaties;
e)
```

### eu-driving-times-regulation-561-2006 p-57ee29088d55ec48907a3ce9 (context by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007, lk-b6d3c8a1-a6c2-48f1-9bd3-d1e7a3b20005, lk-d1b3a5f8-73d2-48b6-9fa1-fc7ab2e10005)

```text
g)
voertuigen die worden gebruikt voor autorijlessen en ‐examens met het oog op het verkrijgen van een rijbewijs of een getuigschrift van vakbekwaamheid, op voorwaarde dat deze voertuigen niet worden gebruikt voor het commerciële vervoer van goederen of personen;
▼C1
h)
voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, onderhoud van en toezicht op wegen, de deur-aan-deurophaaldienst voor huishoudelijk afval en de verwijdering ervan, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;
▼B
i)
voertuigen met 10 tot 17 zitplaatsen die uitsluitend worden gebruikt voor niet-commercieel personenvervoer;
j)
speciaal voor het vervoer van circus- of kermismateriaal uitgeruste voertuigen;
k)
speciaal uitgeruste voertuigen voor mobiele projecten, die in stilstand voornamelijk als educatieve inrichting bedoeld zijn;
▼C2
l)
voertuigen voor het ophalen van melk op boerderijen en/of voor het terugbrengen van melkbussen of zuivelproducten voor de veevoeding naar boerderijen;
▼B
m)
speciaal voor geld- en/of waardetransporten uitgeruste voertuigen;
n)
voertuigen gebruikt voor het vervoer van niet voor menselijke consumptie bestemde geslachte dieren of slachtafvallen;
```

### tachograph-royal-decree-2016 p-6316fc95ea0abb21d980d630 (context by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007)

```text
Art. 39. Voor nationaal vervoer verricht binnen een straal van 50 kilometer rond de standplaats van het voertuig, met inbegrip van het grondgebied van de gemeenten waarvan het centrum binnen die straal ligt, wordt de minimumleeftijd van de bijrijders teruggebracht tot 16 jaar, op voorwaarde dat zulks geschiedt met het oog op de beroepsopleiding en binnen de grenzen van de nationale arbeidswetgeving.
```

### tachograph-royal-decree-2016 p-75afb259de943532efa038d0 (cited by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007)

```text
Art. 40.De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :
a) voertuigen van, of zonder bestuurder gehuurd door, de overheid voor het verrichten van wegvervoer dat de particuliere vervoersondernemingen niet beconcurreert;
b) voertuigen voor goederenvervoer van, of zonder bestuurder gehuurd door, landbouw-, tuinbouw-, bosbouw-, veeteelt- of visserijbedrijven die in het kader van hun eigen bedrijvigheid worden gebruikt voor ritten binnen een straal van 100 km rond de vestigingsplaats van het bedrijf;
c) land- en bosbouwtrekkers die worden gebruikt voor land- of bosbouwwerkzaamheden, binnen een straal van 100 km rond de vestigingsplaats van het bedrijf dat het voertuig bezit, huurt of least;
d) voertuigen of combinaties van voertuigen met een toegestane maximummassa van ten hoogste 7,5 ton, die worden gebruikt door leveranciers van de universele dienst als gedefinieerd in artikel 2, punt 13, van Richtlijn 97/67/EG van het Europees Parlement en de Raad van 15 december 1997 betreffende gemeenschappelijke regels voor de ontwikkeling van de interne markt voor postdiensten in de Gemeenschap en de verbetering van de kwaliteit van de dienst voor het bezorgen van goederen in het kader van de universele dienst.
Deze voertuigen mogen alleen binnen een straal van 100 km rond de vestigingsplaats van het bedrijf worden gebruikt en op voorwaarde dat dit vervoer niet de hoofdactiviteit van de bestuurder is;
e) voertuigen die worden gebruikt voor autorijlessen en -examens met het oog op het behalen van een rijbewijs of een getuigschrift van vakbekwaamheid, voor zover ze niet worden gebruikt voor het commerciële goederen- of personenvervoer;
f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen, de huis-aan-huisophaling en verwijdering van huishoudelijk afval, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;
g) voertuigen met 10 tot 17 zitplaatsen die uitsluitend worden gebruikt voor niet-commercieel personenvervoer;
h) speciaal voor het vervoer van circus- of kermismateriaal uitgeruste voertuigen;
i) speciaal uitgeruste voertuigen voor mobiele projecten, die in stilstand voornamelijk als educatieve inrichting bedoeld zijn;
j) voertuigen voor het ophalen van melk op de boerderijen en het terugbrengen van melkbussen of zuivelproducten voor de veevoeding naar de boerderijen;
k) speciaal voor geld- en/of waardetransporten uitgeruste voertuigen;
l) voertuigen gebruikt voor het vervoer van niet voor menselijke consumptie bestemde geslachte dieren of slachtafval;
m) voertuigen die uitsluitend gebruikt worden op wegen binnen hubfaciliteiten, zoals havens, intermodale overslaghavens en spoorwegterminals;
n) voertuigen voor het vervoer van levende dieren van de boerderijen naar de plaatselijke markten en omgekeerd, of van de markten naar de plaatselijke slachthuizen binnen een straal van 100 km;
[2 o) voertuigen gebruikt voor goederenvervoer binnen een straal van 100 km rond de vestiging van de onderneming, met een maximale toegelaten massa van ten hoogste 4.250 kg, met een elektrische motor en die het voorwerp uitmaken van het proefproject voorzien bij het koninklijk besluit van 16 april 2023 betreffende het rijbewijs vereist voor door waterstof of met een elektrische motor aangedreven bestelwagens.
Deze vrijstelling geldt tot 31 augustus 2026.]2
----------
(1)<KB 2024-12-08/04, art. 9, 004; Inwerkingtreding : 01-02-2025>
```

### tachograph-royal-decree-2016 p-c229ad25139764327c724ff8 (context by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007)

```text
(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-95ff0c1e7397c9c4c9bb49df (context by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007, lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003)

```text
de voor dat vervoer gebruikte voertuigen worden bestuurd door personeel dat in dienst is van de ondernemer van goederenvervoer over de weg of hem krachtens een contractuele verplichting ter beschikking is gesteld;
iv)
de voertuigen waarmee de goederen worden vervoerd, zijn eigendom van de ondernemer van goederenvervoer over de weg, door hem op afbetaling gekocht of gehuurd, en
v)
het desbetreffende vervoer is slechts een secundaire bedrijvigheid in het kader van de algemene werkzaamheden van de ondernemer van goederenvervoer over de weg;
g)
goederenvervoer met motorvoertuigen met een toegestane maximumsnelheid van ten hoogste 40 km per uur.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-964aff1263e691484fb53cf3 (cited by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007, lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003)

```text
Artikel 465
Voorschriften voor bestuurders
1
Bestuurders van voertuigen die ritten als bedoeld in artikel 462 uitvoeren:
a)
zijn houder van een overeenkomstig bijlage 31, deel B, afdeling 1, afgegeven getuigschrift van vakbekwaamheid, en
b)
houden zich aan de voorschriften inzake rij- en werktijden, rusttijden, pauzes en het gebruik van tachografen overeenkomstig bijlage 31, deel B, afdelingen 2 tot en met 4.
2.
Op internationaal wegvervoer dat gedeeltelijk buiten het grondgebied van de Partijen plaatsvindt is voor de gehele rit, in plaats van lid 1, punt b), de Europese Overeenkomst nopens de arbeidsvoorwaarden voor de bemanningen van motorrijtuigen in het internationale vervoer over de weg (AETR), gedaan te Genève op 1 juli 1970, van toepassing.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-cdd2c8e75b666f73db082cec (context by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007, lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003)

```text
Artikel 466
Voorschriften voor voertuigen
1.
Een Partij mag het gebruik op haar grondgebied van een voertuig dat een rit als bedoeld in artikel 462 uitvoert, niet weigeren of verbieden indien het voertuig voldoet aan de voorschriften van bijlage 31, deel C, afdeling 1.
2.
Voertuigen die de in artikel 462 bedoelde ritten uitvoeren, zijn uitgerust met een tachograaf die is gebouwd, geïnstalleerd, gebruikt, getest en gecontroleerd overeenkomstig bijlage 31, deel C, afdeling 2.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-8523fa06c755b5e67b95210d (context by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007)

```text
Artikel 5
Onderbrekingen
Na een rijperiode van vier en een half uur neemt de bestuurder een aaneengesloten onderbreking van ten minste 45 minuten, tenzij hij een rusttijd neemt.
Die onderbreking kan worden vervangen door een onderbreking van ten minste 15 minuten gevolgd door een onderbreking van ten minste 30 minuten die elk zodanig tijdens de periode worden ingelast, dat aan de bepalingen van de eerste alinea wordt voldaan.
Een bestuurder die deel uitmaakt van een meervoudige bemanning kan een onderbreking van 45 minuten nemen in een voertuig dat door een andere bestuurder wordt bestuurd, mits de bestuurder die de onderbreking neemt, de bestuurder die het voertuig bestuurt, niet bijstaat.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-fcce1177c6d43776cb12719f (cited by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007)

```text
Artikel 6
Rust
1.
Een bestuurder neemt dagelijkse en wekelijkse rusttijden.
2.
Binnen elke periode van 24 uur na het einde van de voorafgaande dagelijkse of wekelijkse rusttijd moet een bestuurder een nieuwe dagelijkse rusttijd genomen hebben.
Indien het gedeelte van de dagelijkse rusttijd dat binnen die periode van 24 uur valt ten minste negen maar niet meer dan elf uur bedraagt, wordt die dagelijkse rusttijd als een verkorte dagelijkse rusttijd aangemerkt.
3.
Een dagelijkse rusttijd mag worden verlengd tot een normale wekelijkse rusttijd of een verkorte wekelijkse rusttijd.
4.
Een bestuurder mag tussen twee wekelijkse rusttijden ten hoogste drie keer een verkorte dagelijkse rusttijd hebben.
5.
In afwijking van lid 2 geldt dat een bestuurder die deel uitmaakt van een meervoudige bemanning, een nieuwe dagelijkse rusttijd van ten minste negen uur moet hebben genomen binnen 30 uur na het einde van een dagelijkse of wekelijkse rusttijd.
6.
Per periode van twee opeenvolgende weken neemt een bestuurder ten minste:
a)
twee normale wekelijkse rusttijden; of
b)
één normale wekelijkse rusttijd en één verkorte wekelijkse rusttijd van ten minste 24 uur.
Een wekelijkse rusttijd mag niet later beginnen dan aan het einde van zes perioden van 24 uur te rekenen vanaf het einde van de vorige wekelijkse rusttijd.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-ba841f428c0b5094a4612144 (context by lk-a83c907e-e25a-4b13-8c40-8df9b31c0007)

```text
7.
In afwijking van lid 6 mag een bestuurder die internationaal goederenvervoer verricht, buiten het grondgebied van de Partij van de ondernemer van goederenvervoer over de weg of, voor bestuurders van ondernemers van goederenvervoer over de weg van de Unie, buiten het grondgebied van de lidstaat van de ondernemer van goederenvervoer over de weg twee opeenvolgende verkorte wekelijkse rusttijden nemen, op voorwaarde dat de bestuurder in een willekeurige periode van vier opeenvolgende weken ten minste vier wekelijkse rusttijden neemt, waarvan er ten minste twee normale wekelijkse rusttijden zijn.
Voor de toepassing van dit lid wordt een bestuurder geacht internationaal vervoer te verrichten op voorwaarde dat de bestuurder de twee opeenvolgende verkorte wekelijkse rusttijden begint buiten het grondgebied van de Partij van de ondernemer van goederenvervoer over de weg en de woonplaats van de bestuurder of, voor de Unie, buiten het grondgebied van de lidstaat van de ondernemer van goederenvervoer over de weg en het land van de woonplaats van de bestuurder.
Iedere reductie van wekelijkse rusttijden wordt gecompenseerd door een equivalente periode van rust die voor het einde van de derde week na de betrokken week en bloc moet worden genomen.
Indien twee verkorte wekelijkse rusttijden overeenkomstig de derde alinea opeenvolgend worden genomen, wordt de volgende wekelijkse rusttijd voorafgegaan door een rusttijd ter compensatie van die twee verkorte wekelijkse rusttijden.
8.
Rust die wordt genomen ter compensatie van een verkorte wekelijkse rusttijd moet aansluitend op een andere rusttijd van ten minste negen uur worden genomen.
9.
De normale wekelijkse rusttijden en wekelijkse rusttijden van meer dan 45 uur ter compensatie van eerdere verkorte wekelijkse rusttijden, mogen niet in een voertuig worden genomen. Zij worden genomen in een passend gendervriendelijk verblijf met geschikte slaapfaciliteiten en sanitaire voorzieningen.
Eventuele kosten voor het verblijf buiten het voertuig worden door de werkgever gedekt.
10.
Vervoersondernemingen plannen het werk van de bestuurders zodanig dat zij binnen elke periode van vier opeenvolgende weken kunnen terugkeren naar de exploitatievestiging van de werkgever waar de bestuurder normaal gesproken gestationeerd is en waar zijn normale wekelijkse rusttijd begint in het Verenigd Koninkrijk en, in het geval van de Unie, in de lidstaat van vestiging van de werkgever, of naar zijn woonplaats, zodat hij ten minste één normale wekelijkse rusttijd of een wekelijkse rusttijd van meer dan 45 uur ter compensatie van een verkorte wekelijkse rusttijd kan nemen.
Indien de bestuurder echter twee opeenvolgende verkorte wekelijkse rusttijden heeft genomen overeenkomstig lid 7, plant de vervoersonderneming het werk van de bestuurder zodanig dat de bestuurder vóór het begin van de normale wekelijkse rusttijd van meer dan 45 uur die ter compensatie wordt genomen, kan terugkeren.
De onderneming documenteert hoe zij die verplichting vervult en houdt de documentatie bij op haar zetel om die op verzoek ter beschikking te kunnen stellen van de controleautoriteiten.
11.
Een wekelijkse rusttijd die in twee weken valt, mag in één van beide weken geteld worden, maar niet in beide.
12.
Bij wijze van afwijking kan een bestuurder die een voertuig begeleidt dat per veerboot of trein wordt vervoerd, die rusttijd hooguit tweemaal onderbreken voor andere activiteiten die samen niet langer dan één uur duren, op voorwaarde dat de bestuurder een normale dagelijkse rusttijd of een verkorte wekelijkse rusttijd neemt. Tijdens die normale dagelijkse rusttijd of verkorte wekelijkse rusttijd moet de bestuurder kunnen beschikken over een slaapcabine, bed of slaapbank.
Wat de normale wekelijkse rusttijden betreft, geldt die afwijking alleen voor veerboot- of treinreizen indien:
a)
```

### eu-driving-times-regulation-561-2006 p-e617ee7b741313f1d1130d7b (context by lk-b5f38d72-a16b-46c8-8d3f-7c9e24b10001)

```text
na 1 januari 2014 het betreffende voertuig, indien de rit wordt afgelegd tussen 22.00 en 6.00 uur, dubbel bemand is, of de in artikel 7 bedoelde rijperiode beperkt is tot drie uur.
De Commissie volgt nauwlettend welk gebruik van deze afwijking wordt gemaakt om ervoor te zorgen dat de zeer strikte voorwaarden inzake verkeersveiligheid in acht worden genomen, in het bijzonder door te controleren dat de totale bij elkaar opgetelde rijtijd gedurende de periode die onder de afwijking valt, niet buitensporig is. Uiterlijk op 4 december 2012 stelt de Commissie een verslag op waarin de gevolgen van de afwijking voor de verkeersveiligheid alsmede de sociale aspecten ervan worden geëvalueerd. Als de Commissie dit aangewezen acht, doet zij een voorstel tot desbetreffende wijziging van deze verordening.
▼M4
De Commissie onderzoekt de opties voor digitalisering van het in artikel 16, lid 4, bedoelde reisblad in de context van bredere digitaliseringsinspanningen in de wegvervoerssector.
▼M3
6 ter.
Iedere reductie van wekelijkse rusttijden wordt gecompenseerd door een equivalente periode van rust die voor het einde van de derde week na de betrokken week en bloc moet worden genomen.
Indien twee verkorte wekelijkse rusttijden overeenkomstig de derde alinea van lid 6 opeenvolgend worden genomen, wordt de volgende wekelijkse rusttijd voorafgegaan door een rusttijd ter compensatie van die twee verkorte wekelijkse rusttijden.
▼B
7.
Rust die wordt genomen ter compensatie van een verkorte wekelijkse rusttijd moet aansluitend op een andere rusttijd van ten minste negen uur worden genomen.
▼M3
8.
De normale wekelijkse rusttijden en wekelijkse rusttijden van meer dan 45 uur ter compensatie van eerdere verkorte wekelijkse rusttijden, mogen niet in een voertuig worden genomen. Zij worden genomen in een passend gendervriendelijk verblijf met geschikte slaapfaciliteiten en sanitaire voorzieningen.
Eventuele kosten voor het verblijf buiten het voertuig worden door de werkgever gedekt.
▼M3
8 bis.
Vervoersondernemingen plannen het werk van de bestuurders zodanig dat zij binnen elke periode van vier opeenvolgende weken kunnen terugkeren naar de exploitatievestiging van de werkgever waar de bestuurder normaal gesproken gestationeerd is en waar zijn normale wekelijkse rusttijd begint in de lidstaat van vestiging van de werkgever, of naar zijn woonplaats, zodat hij ten minste één normale wekelijkse rusttijd of een wekelijkse rusttijd van meer dan 45 uur ter compensatie van een verkorte wekelijkse rusttijd kan nemen.
Indien de bestuurder echter twee opeenvolgende verkorte wekelijkse rusttijden heeft genomen overeenkomstig lid 6, plant de vervoersonderneming het werk van de bestuurder zodanig dat de bestuurder vóór het begin van de normale wekelijkse rusttijd van meer dan 45 uur die ter compensatie wordt genomen, kan terugkeren.
De onderneming licht toe hoe zij die verplichting vervult en houdt de documentatie bij op haar zetel om deze op verzoek ter beschikking te kunnen stellen van de controleautoriteiten.
```

### eu-driving-times-regulation-561-2006 p-031606a623d029d7b553eb17 (cited by lk-b5f38d72-a16b-46c8-8d3f-7c9e24b10001)

```text
▼B
9.
Een wekelijkse rusttijd die in twee weken valt, mag in één van beide weken geteld worden, maar niet in beide.
▼M3
10.
Uiterlijk 21 augustus 2022 beoordeelt de Commissie of meer passende regels kunnen worden vastgesteld ten aanzien van bestuurders die ongeregeld personenvervoer verrichten, zoals gedefinieerd in artikel 2, punt 4, van Verordening (EG) nr. 1073/2009, en brengt daarvan verslag uit aan het Parlement en aan de Raad.
```

### eu-driving-times-regulation-561-2006 p-89157d453c5f447969795d2a (context by lk-b5f38d72-a16b-46c8-8d3f-7c9e24b10001)

```text
Artikel 8 bis
1.
De Commissie zorgt ervoor dat informatie over veilige en beveiligde parkeerterreinen gemakkelijk toegankelijk is voor bestuurders die goederen- en personenvervoer over de weg verrichten. De Commissie publiceert e een lijst van alle parkeerterreinen die zijn gecertificeerd, teneinde de bestuurders op adequate wijze het volgende te kunnen bieden:
—
detectie en voorkoming van binnendringing;
—
verlichting en zichtbaarheid;
—
aanspreekpunten en procedures bij noodgevallen;
—
gendervriendelijke sanitaire voorzieningen;
—
opties voor het aankopen van voedsel en drank;
—
aansluitpunten voor communicatie;
—
stroomvoorziening.
De lijst van dergelijke parkeerterreinen wordt beschikbaar gesteld op één officiële website die geregeld wordt bijgewerkt.
2.
De Commissie stelt overeenkomstig artikel 23 bis gedelegeerde handelingen vast om meer gedetailleerde normen op te stellen met betrekking tot het dienstverleningsniveau en de beveiliging met betrekking tot de in lid 1 vermelde terreinen en betreffende de procedures voor de certificering van parkeerterreinen.
```

### eu-driving-times-regulation-561-2006 p-c4e0ba37c246db2f8ff62221 (context by lk-b72a98d1-73d2-48b6-9fa1-fc7ab2e10007)

```text
Artikel 18
De lidstaten stellen de nodige maatregelen voor de uitvoering van deze verordening vast.
```

### eu-driving-times-regulation-561-2006 p-fe02e3bd2085c3b741d9608b (cited by lk-b72a98d1-73d2-48b6-9fa1-fc7ab2e10007)

```text
Artikel 19
▼M3
1.
De lidstaten stellen regelgeving vast inzake sancties voor inbreuken op deze verordening en op Verordening (EU) nr. 165/2014 en nemen alle maatregelen die noodzakelijk zijn voor de uitvoering ervan. Die sancties dienen doeltreffend en in verhouding met de ernst van de inbreuken te zijn, zoals vermeld in bijlage III bij Richtlijn 2006/22/EG van het Europees Parlement en de Raad ( 8 ), evenals een afschrikkende werking te hebben en niet-discriminerend te zijn. Geen enkele inbreuk op deze verordening en op Verordening (EU) nr. 165/2014 mag aan meer dan één sanctie of procedure onderworpen worden. De lidstaten stellen de Commissie in kennis van deze regels en maatregelen, samen met de op nationaal niveau gekozen methode en criteria voor de beoordeling van de evenredigheid. De lidstaten delen eventuele latere wijzigingen die van invloed zijn op de bepalingen onmiddellijk mee. De Commissie stelt de lidstaten in kennis van deze regels en maatregelen en van eventuele wijzigingen daarvan. De Commissie zorgt ervoor dat deze informatie in alle officiële talen van de Unie wordt bekendgemaakt op een speciale openbare website met gedetailleerde informatie over dergelijke sancties die van toepassing zijn in de lidstaten van de Unie.
▼M4
2.
De lidstaten zorgen ervoor dat de bevoegde autoriteiten een sanctie kunnen opleggen aan een onderneming en/of bestuurder voor een inbreuk op deze verordening of op Verordening (EU) nr. 165/2014 die zij op hun grondgebied vaststellen en waarvoor nog geen sanctie is opgelegd, ook wanneer die inbreuk is begaan op het grondgebied van een andere lidstaat of van een derde land.
▼B
Wanneer een inbreuk wordt vastgesteld:
—
die niet is begaan op het grondgebied van de betrokken lidstaat, en
—
die is begaan door een onderneming die in een andere lidstaat of een derde land is gevestigd, of door een bestuurder wiens plaats van tewerkstelling zich aldaar bevindt,
kan een lidstaat, bij wijze van uitzondering, tot 1 januari 2009, in plaats van een sanctie op te leggen, de feiten aangaande de inbreuk ter kennis brengen van de bevoegde instantie van de lidstaat of het derde land waar de onderneming gevestigd is of waar zich de plaats van tewerkstelling van de bestuurder bevindt.
3.
Wanneer een lidstaat voor een bepaalde inbreuk een procedure instelt of een sanctie oplegt, verstrekt hij de bestuurder een schriftelijk bewijs daarvan.
4.
De lidstaten zien erop toe dat er een systeem van evenredige sancties, waaronder eventueel financiële sancties, van kracht is voor inbreuken op deze verordening of Verordening (EEG) nr. 3821/85 door ondernemingen, of door de daarbij betrokken afzenders expediteurs, bevrachters, touroperators, hoofd‐ en onderaannemers en uitzendbureaus voor chauffeurs.
```

### eu-driving-times-regulation-561-2006 p-6dc1967ce4e34520ac468825 (context by lk-b72a98d1-73d2-48b6-9fa1-fc7ab2e10007)

```text
Artikel 20
1.
De bestuurder moet alle bewijzen die een lidstaat met betrekking tot sancties of het instellen van een procedure heeft verstrekt, bewaren totdat dezelfde inbreuk op deze verordening niet langer tot een tweede procedure of sanctie uit hoofde van de verordening kan leiden.
2.
De bestuurder legt de in lid 1 bedoelde bewijzen op verzoek over.
3.
Een bestuurder die in dienst is bij of ter beschikking gesteld wordt van meer dan één vervoersonderneming, moet elke onderneming de informatie verschaffen die deze nodig heeft om te voldoen aan hoofdstuk II.
```

### eu-driving-times-regulation-561-2006 p-692f602701e8a677534ade7b (context by lk-b745e90c-a39d-4c72-9b56-8e21d4f9a009)

```text
Artikel 5
1.
De minimumleeftijd van conducteurs wordt vastgesteld op 18 jaar.
2.
De minimumleeftijd van bijrijders wordt vastgesteld op 18 jaar. Lidstaten mogen echter de minimumleeftijd voor bijrijders verlagen tot 16 jaar, op voorwaarde dat:
a)
het wegvervoer plaatsvindt binnen een lidstaat en binnen een straal van 50 km rondom de standplaats van het voertuig, met inbegrip van het grondgebied van de gemeenten waarvan het centrum binnen deze straal ligt;
b)
de verlaging geschiedt met het oog op de beroepsopleiding; en
c)
dit plaatsvindt conform de nationale arbeidswetgeving van de betreffende lidstaat.
```

### eu-driving-times-regulation-561-2006 p-d4f7fe687f7fd7a1768902ed (cited by lk-b745e90c-a39d-4c72-9b56-8e21d4f9a009)

```text
Artikel 6
1.
De dagelijkse rijtijd mag niet meer bedragen dan negen uur.
De dagelijkse rijtijd mag echter worden verlengd tot ten hoogste tien uur, doch niet meer dan twee keer in een week.
2.
De wekelijkse rijtijd mag niet meer bedragen dan 56 uur, waarbij de maximale wekelijkse arbeidstijd als gedefinieerd in Richtlijn 2002/15/EG niet mag worden overschreden.
3.
De totale bij elkaar opgetelde rijtijd gedurende twee opeenvolgende weken mag niet meer bedragen dan 90 uur.
4.
De dagelijkse en wekelijkse rijtijd omvat alle rijtijd binnen het grondgebied van de Gemeenschap of van een derde land.
▼M3
5.
De bestuurder registreert als „andere werkzaamheden” alle tijd besteed volgens de omschrijving in artikel 4, onder e), en alle tijd die hij heeft besteed aan het besturen van een voertuig voor commerciële activiteiten die buiten de werkingssfeer van deze verordening vallen, en registreert alle perioden van „beschikbaarheid” volgens de definitie van artikel 3, onder b), van Richtlijn 2002/15/EG overeenkomstig artikel 34, lid 5, onder b), punt iii), van Verordening (EU) nr. 165/2014 van het Europees Parlement en van de Raad ( 2 ). Deze registratie gebeurt manueel op een registratieblad of een afdruk of door gebruik van handmatige invoerfaciliteiten op het controleapparaat.
▼B
```

### eu-cyber-resilience-act-2024-2847 p-f35a479a4a1a4154b9473965 (context by lk-c81d2fa0-e16a-4db8-9ac3-d0a3b7c10001)

```text
Artikel 30
Regels en voorwaarden voor het aanbrengen van de CE-markering
1.
De CE-markering wordt zichtbaar, leesbaar en onuitwisbaar op het product met digitale elementen aangebracht. Wanneer dat gezien de aard van het product met digitale elementen niet mogelijk of gerechtvaardigd is, wordt de markering aangebracht op de verpakking en op de in artikel 28 bedoelde EU-conformiteitsverklaring die het product met digitale elementen vergezelt. Voor producten met digitale elementen in de vorm van software wordt de CE-markering aangebracht hetzij op de in artikel 28 bedoelde EU-conformiteitsverklaring, hetzij op de website die bij het softwareproduct hoort. In het laatste geval is het relevante gedeelte van de website eenvoudig en rechtstreeks toegankelijk voor consumenten.
2.
Gezien de aard van het product met digitale elementen mag de hoogte van de CE-markering die op het product met digitale elementen wordt aangebracht, minder dan 5 mm bedragen, mits de markering zichtbaar en leesbaar blijft.
3.
De CE-markering wordt aangebracht voordat het product met digitale elementen in de handel wordt gebracht. Zij kan worden gevolgd door een pictogram of een ander merkteken dat wijst op een bijzonder cyberbeveiligingsrisico of gebruik, zoals bepaald in de in lid 6 bedoelde uitvoeringshandelingen.
4.
De CE-markering wordt gevolgd door het identificatienummer van de aangemelde instantie, indien die instantie betrokken is bij de in artikel 32 bedoelde conformiteitsbeoordelingsprocedure op basis van volledige kwaliteitsborging (op basis van module H).
Het identificatienummer van de aangemelde instantie wordt aangebracht door die instantie zelf dan wel overeenkomstig haar instructies door de fabrikant of de gemachtigde vertegenwoordiger van de fabrikant.
5.
De lidstaten bouwen voort op bestaande mechanismen om de correcte toepassing van de regeling inzake de CE-markering te waarborgen en nemen passende maatregelen in geval van oneigenlijk gebruik van die markering. Indien het product met digitale elementen onderworpen is aan andere harmonisatiewetgeving van de Unie dan deze verordening, die ook voorziet in het aanbrengen van de CE-markering, geeft de CE-markering aan dat het product ook aan de vereisten van dergelijke andere harmonisatiewetgeving van de Unie voldoet.
6.
De Commissie kan door middel van uitvoeringshandelingen technische specificaties vaststellen voor etiketten, pictogrammen of andere merktekens die verband houden met de beveiliging van producten met digitale elementen, de ondersteuningsperioden ervan alsook mechanismen om het gebruik ervan te bevorderen en het publieke bewustzijn omtrent de veiligheid van producten met digitale elementen te vergroten. Bij het opstellen van de ontwerpuitvoeringshandelingen raadpleegt de Commissie de relevante belanghebbenden en, indien die reeds is opgericht op grond van artikel 52, lid 15, de ADCO. Die uitvoeringshandelingen worden volgens de in artikel 62, lid 2, bedoelde onderzoeksprocedure vastgesteld.
```

### eu-cyber-resilience-act-2024-2847 p-18602c49d135914bb55807d3 (cited by lk-c81d2fa0-e16a-4db8-9ac3-d0a3b7c10001)

```text
Artikel 31
Technische documentatie
1.
De technische documentatie bevat alle relevante gegevens of bijzonderheden over de middelen die de fabrikant gebruikt om ervoor te zorgen dat het product met digitale elementen en de door de fabrikant ingestelde processen aan de essentiële cyberbeveiligingsvereisten van bijlage I voldoen. De technische documentatie bevat ten minste de in bijlage VII vermelde elementen.
2.
De technische documentatie wordt opgesteld voordat het product met digitale elementen in de handel wordt gebracht en wordt indien passend voortdurend bijgewerkt, in ieder geval tijdens de ondersteuningsperiode.
3.
Voor producten met digitale elementen als bedoeld in artikel 12, die ook onder andere rechtshandelingen van de Unie vallen die in technische documentatie voorzien, wordt één set van technische documentatie opgesteld die de in bijlage VII bedoelde informatie en de bij die rechtshandelingen van de Unie vereiste informatie bevat.
4.
De technische documentatie en de correspondentie met betrekking tot een conformiteitsbeoordelingsprocedure worden gesteld in een officiële taal van de lidstaat waar de aangemelde instantie is gevestigd of in een voor die instantie aanvaardbare taal.
5.
De Commissie is bevoegd om overeenkomstig artikel 61 gedelegeerde handelingen vast te stellen teneinde deze verordening aan te vullen door elementen toe te voegen die moeten worden opgenomen in de in bijlage VII vermelde technische documentatie, teneinde rekening te houden met technologische ontwikkelingen en ontwikkelingen die zich tijdens het uitvoeringsproces van deze verordening voordoen. Daartoe streeft de Commissie ernaar ervoor te zorgen dat de administratieve lasten voor micro-ondernemingen en kleine en middelgrote ondernemingen evenredig zijn.
```

### eu-cyber-resilience-act-2024-2847 p-d58d4c99c8b96a7c326aac81 (context by lk-c81d2fa0-e16a-4db8-9ac3-d0a3b7c10001)

```text
Artikel 32
Conformiteitsbeoordelingsprocedures voor producten met digitale elementen
1.
De fabrikant voert een conformiteitsbeoordeling uit van het product met digitale elementen en van de processen die de fabrikant heeft ingesteld, om te bepalen of aan de essentiële cyberbeveiligingsvereisten van bijlage I is voldaan. De fabrikant toont de conformiteit met de essentiële cyberbeveiligingsvereisten aan de hand van een van de volgende procedures aan:
a)
de procedure voor interne controle (op basis van module A) zoals beschreven in bijlage VIII;
b)
de procedure voor EU-typeonderzoek (op basis van module B) zoals beschreven in bijlage VIII, gevolgd door conformiteit met het EU-type op basis van interne productiecontrole (op basis van module C) zoals beschreven in bijlage VIII;
c)
een conformiteitsbeoordeling op basis van volledige kwaliteitsborging (op basis van module H) zoals beschreven in bijlage VIII, of
d)
indien beschikbaar en van toepassing, een Europese cyberbeveiligingscertificeringsregeling op grond van artikel 27, lid 9.
2.
Wanneer de fabrikant bij de beoordeling van de conformiteit van een belangrijk product met digitale elementen dat valt onder klasse I zoals vastgesteld in bijlage III en van de door de fabrikant ingestelde processen met de essentiële cyberbeveiligingsvereisten van bijlage I, geen geharmoniseerde normen, gemeenschappelijke specificaties of Europese cyberbeveiligingscertificeringsregelingen op ten minste zekerheidsniveau “substantieel” als bedoeld in artikel 27 heeft toegepast of slechts gedeeltelijk heeft toegepast, of indien dergelijke geharmoniseerde normen, gemeenschappelijke specificaties of Europese cyberbeveiligingscertificeringsregelingen niet bestaan, worden het betrokken product met digitale elementen en de door de fabrikant ingestelde processen met betrekking tot die essentiële cyberbeveiligingsvereisten aan een van de volgende procedures onderworpen:
a)
de procedure voor EU-typeonderzoek (op basis van module B) zoals beschreven in bijlage VIII, gevolgd door conformiteit met het EU-type op basis van interne productiecontrole (op basis van module C) zoals beschreven in bijlage VIII, of
b)
een conformiteitsbeoordeling op basis van volledige kwaliteitsborging (op basis van module H) zoals beschreven in bijlage VIII.
3.
Indien het product een belangrijk product met digitale elementen is dat valt onder klasse II zoals beschreven in bijlage III, toont de fabrikant de conformiteit met de essentiële cyberbeveiligingsvereisten van bijlage I aan door middel van een van de volgende procedures:
```

### eu-cyber-resilience-act-2024-2847 p-3b488b4dd223d28584ceeb1e (context by lk-c81d2fa0-e16a-4db8-9ac3-d0a3b7c10001, lk-ca3b61e4-0c9d-4ad2-91b5-ade8b4e10001, lk-d04f27ab-e25a-4b13-8c40-8df9b31c0005)

```text
Artikel 70
Evaluatie en toetsing
1.
Uiterlijk op 11 december 2030 en vervolgens om de vier jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en de toetsing van deze verordening. Die verslagen worden openbaar gemaakt.
2.
Uiterlijk op 11 september 2028 dient de Commissie, na raadpleging van Enisa en het CSIRT-netwerk, bij het Europees Parlement en de Raad een verslag in met een beoordeling van de doeltreffendheid van het in artikel 16 bedoelde centrale meldingsplatform en van het effect van de toepassing van de in artikel 16, lid 2, bedoelde cyberbeveiligingsgerelateerde redenen door de als coördinatoren aangewezen CSIRT’s op de doeltreffendheid van het centrale meldingsplatform wat de tijdige verspreiding van ontvangen meldingen naar andere relevante CSIRT’s betreft.
```

### eu-cyber-resilience-act-2024-2847 p-3ea3848bfd46c583fe14ae28 (cited by lk-c81d2fa0-e16a-4db8-9ac3-d0a3b7c10001, lk-ca3b61e4-0c9d-4ad2-91b5-ade8b4e10001, lk-d04f27ab-e25a-4b13-8c40-8df9b31c0005)

```text
Artikel 71
Inwerkingtreding en toepassing
1.
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
2.
Deze verordening is van toepassing met ingang van 11 december 2027.
```

### eu-cyber-resilience-act-2024-2847 p-90b34054b794b3e4673b4c87 (cited by lk-c81d2fa0-e16a-4db8-9ac3-d0a3b7c10001, lk-ca3b61e4-0c9d-4ad2-91b5-ade8b4e10001, lk-d04f27ab-e25a-4b13-8c40-8df9b31c0005)

```text
Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
ESSENTIËLE CYBERBEVEILIGINGSVEREISTEN
Deel I Cyberbeveiligingsvereisten met betrekking tot de eigenschappen van producten met digitale elementen
1) Producten met digitale elementen worden zodanig ontworpen, ontwikkeld en geproduceerd dat zij een passend cyberbeveiligingsniveau op basis van de risico’s waarborgen.
2) Op basis van de in artikel 13, lid 2, bedoelde beoordeling van cyberbeveiligingsrisico’s en indien van toepassing, moeten producten met digitale elementen:
a)
op de markt worden aangeboden zonder bekende uitbuitbare kwetsbaarheden;
b)
op de markt worden aangeboden met een standaard beveiligde configuratie, tenzij anders overeengekomen tussen de fabrikant en de zakelijke gebruiker met betrekking tot een product met digitale elementen op maat, met inbegrip van de mogelijkheid om het product in zijn oorspronkelijke toestand te herstellen;
c)
garanderen dat kwetsbaarheden kunnen worden aangepakt door middel van beveiligingsupdates, waaronder, indien van toepassing, door automatische beveiligingsupdates die worden geïnstalleerd binnen een passende termijn en die als standaardinstelling zijn ingeschakeld, met een duidelijk en gebruiksvriendelijk opt-outmechanisme, door de melding van beschikbare updates aan gebruikers, en door de mogelijkheid om die tijdelijk uit te stellen;
d)
zorgen voor bescherming tegen ongeoorloofde toegang door middel van passende controlemechanismen, met inbegrip van maar niet beperkt tot authenticatie-, identiteits- of toegangsbeheersystemen, en melding maken van eventuele ongeoorloofde toegang;
e)
de vertrouwelijkheid van opgeslagen, verzonden of anderszins verwerkte persoonsgegevens of andere gegevens beschermen, bijvoorbeeld door relevante inactieve gegevens of gegevens in overdracht met behulp van geavanceerde mechanismen te versleutelen, en door andere technische middelen te gebruiken;
f)
de integriteit van opgeslagen, verzonden of anderszins verwerkte gegevens, persoonsgegevens of andere gegevens, commando’s, programma’s en configuraties beschermen tegen manipulatie of wijziging die niet door de gebruiker is toegestaan, en melding maken van beschadiging;
g)
```

### eu-cyber-resilience-act-2024-2847 p-ce4a6f566c1dcc4e210af04e (context by lk-c81d2fa0-e16a-4db8-9ac3-d0a3b7c10001, lk-ca3b61e4-0c9d-4ad2-91b5-ade8b4e10001, lk-d04f27ab-e25a-4b13-8c40-8df9b31c0005)

```text
uitsluitend persoons- of andere gegevens verwerken die toereikend en ter zake dienend zijn en beperkt zijn tot wat noodzakelijk is met betrekking tot het beoogde doel van het product met digitale elementen (minimale gegevensverwerking);
h)
de beschikbaarheid van essentiële en basisfuncties beschermen, ook na een incident, onder meer door middel van weerbaarheids- en beperkingsmaatregelen tegen denial of serviceaanvallen;
i)
de negatieve impact van de producten zelf of van verbonden apparaten op de beschikbaarheid van diensten die door andere apparaten of netwerken worden geleverd, tot een minimum beperken;
j)
worden ontworpen, ontwikkeld en geproduceerd om kwetsbaarheden voor aanvallen, met inbegrip van externe interfaces, te beperken;
k)
worden ontworpen, ontwikkeld en geproduceerd om de gevolgen van een incident te beperken met behulp van passende mechanismen en technieken om uitbuiting te beperken;
l)
beveiligingsgerelateerde informatie verstrekken door relevante interne activiteiten te registreren en te monitoren, met inbegrip van de toegang tot of wijziging van gegevens, diensten of functies, met een opt-outmechanisme voor de gebruiker;
m)
gebruikers de mogelijkheid bieden om alle gegevens en instellingen veilig en gemakkelijk permanent te verwijderen en, indien die gegevens naar andere producten of systemen kunnen worden overgedragen, ervoor zorgen dat dat op een veilige manier gebeurt.
Deel II Vereisten inzake de respons op kwetsbaarheden
Fabrikanten van producten met digitale elementen moeten:
1)
kwetsbaarheden en componenten in producten met digitale elementen vaststellen en documenteren, onder meer door een softwarestuklijst op te stellen in een algemeen gebruikt en machineleesbaar formaat waarin ten minste de afhankelijkheden van de producten op het hoogste niveau worden aangegeven;
2)
in verband met de risico’s die verbonden zijn aan producten met digitale elementen, kwetsbaarheden onverwijld aanpakken en verhelpen, onder meer door beveiligingsupdates te verstrekken; indien technisch haalbaar moeten nieuwe beveiligingsupdates afzonderlijk van de functionaliteitsupdates worden verstrekt;
3)
```

### eu-cyber-resilience-act-2024-2847 p-b6516009617b218514f78b9a (context by lk-ca3b61e4-0c9d-4ad2-91b5-ade8b4e10001)

```text
“fysieke verbinding”: een verbinding tussen elektronische informatiesystemen of componenten die met behulp van fysieke middelen tot stand wordt gebracht, onder meer via elektrische, optische of mechanische interfaces, draden of radiogolven;
10)
“indirecte verbinding”: een verbinding met een apparaat of netwerk die niet direct plaatsvindt, maar eerder als onderdeel van een groter systeem dat een directe verbinding kan maken met dat apparaat of netwerk;
11)
“endpoint”: een apparaat dat op een netwerk is aangesloten en als toegangspunt tot dat netwerk fungeert;
12)
“marktdeelnemer”: de fabrikant, de gemachtigde vertegenwoordiger, de importeur, de distributeur of een andere natuurlijke of rechtspersoon op wie overeenkomstig deze verordening verplichtingen van toepassing zijn ten aanzien van de vervaardiging van producten met digitale elementen of het op de markt aanbieden van producten met digitale elementen;
13)
“fabrikant”: een natuurlijke of rechtspersoon die producten met digitale elementen ontwikkelt of vervaardigt of die producten met digitale elementen laat ontwerpen, ontwikkelen of vervaardigen, en die onder zijn naam of merk tegen betaling, met een verdienmodel of gratis in de handel brengt;
14)
“opensourcesoftwaresteward”: een rechtspersoon die geen fabrikant is en die als oogmerk of doelstelling heeft om systematisch en duurzaam ondersteuning te verlenen voor de ontwikkeling van specifieke producten met digitale elementen die als vrije en opensourcesoftware kunnen worden aangemerkt en voor handelsactiviteiten bestemd zijn, en die de levensvatbaarheid van die producten waarborgt;
15)
“gemachtigde vertegenwoordiger”: een in de Unie gevestigde natuurlijke of rechtspersoon die schriftelijk door een fabrikant is gemachtigd om namens hem specifieke taken te vervullen;
16)
“importeur”: een in de Unie gevestigde natuurlijke of rechtspersoon die een product met digitale elementen in de handel brengt dat de naam of het merk van een buiten de Unie gevestigde natuurlijke of rechtspersoon draagt;
17)
“distributeur”: een andere natuurlijke of rechtspersoon in de toeleveringsketen dan de fabrikant of de importeur, die een product met digitale elementen in de Unie op de markt aanbiedt zonder de eigenschappen daarvan te beïnvloeden;
18)
“consument”: een natuurlijke persoon die handelt met doeleinden die geen verband houden met de handels-, bedrijfs-, ambachts- of beroepsactiviteit van die persoon;
19)
```

### eu-cyber-resilience-act-2024-2847 p-5c2c7843493d81204bde08b6 (cited by lk-ca3b61e4-0c9d-4ad2-91b5-ade8b4e10001)

```text
“micro-ondernemingen”, “kleine ondernemingen” en “middelgrote ondernemingen”: respectievelijk micro-ondernemingen, kleine ondernemingen en middelgrote ondernemingen zoals gedefinieerd in de bijlage bij Aanbeveling 2003/361/EG;
20)
“ondersteuningsperiode”: de periode gedurende welke een fabrikant ervoor moet zorgen dat kwetsbaarheden van een product met digitale elementen doeltreffend en in overeenstemming met de essentiële cyberbeveiligingsvereisten van deel II van bijlage I worden aangepakt;
21)
“in de handel brengen”: een product met digitale elementen voor het eerst in de Unie op de markt aanbieden;
22)
“op de markt aanbieden”: het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een product met digitale elementen met het oog op distributie of gebruik op de markt van de Unie;
23)
“beoogde doel”: het gebruik waarvoor een product met digitale elementen door de fabrikant is bedoeld, met inbegrip van de specifieke context en voorwaarden van het gebruik, zoals gespecificeerd in de informatie die door de fabrikant in de gebruiksinstructies, reclame- of verkoopmaterialen en verklaringen, alsook in de technische documentatie is verstrekt;
24)
“redelijkerwijs voorzienbaar gebruik”: gebruik dat niet noodzakelijk het beoogde doel is dat door de fabrikant in de gebruiksinstructies, reclame- of verkoopmaterialen en verklaringen, alsook in de technische documentatie is verstrekt, maar dat waarschijnlijk voortvloeit uit redelijkerwijs voorzienbaar menselijk gedrag of redelijkerwijs voorzienbare technische handelingen of interacties;
25)
“redelijkerwijs voorzienbaar verkeerd gebruik”: het gebruik van een product met digitale elementen op een wijze die niet in overeenstemming is met het beoogde doel, maar die kan voortvloeien uit redelijkerwijs te voorzien menselijk gedrag of de redelijkerwijs voorzienbare interactie met andere systemen;
26)
“aanmeldende autoriteit”: de nationale autoriteit die verantwoordelijk is voor het opzetten en uitvoeren van de noodzakelijke procedures voor de beoordeling, aanwijzing en aanmelding van de conformiteitsbeoordelingsinstanties en de monitoring daarvan;
27)
“conformiteitsbeoordeling”: het proces waarbij wordt nagegaan of aan de essentiële cyberbeveiligingsvereisten van bijlage I is voldaan;
28)
“conformiteitsbeoordelingsinstantie”: een conformiteitsbeoordelingsinstantie zoals gedefinieerd in artikel 2, punt 13, van Verordening (EG) nr. 765/2008;
29)
```

### eu-cyber-resilience-act-2024-2847 p-d5b0479adce21af9418bb085 (context by lk-ca3b61e4-0c9d-4ad2-91b5-ade8b4e10001)

```text
“aangemelde instantie”: een conformiteitsbeoordelingsinstantie die overeenkomstig artikel 43 en andere relevante harmonisatiewetgeving van de Unie is aangewezen;
30)
“ingrijpende wijziging”: een wijziging van het product met digitale elementen nadat het in de handel is gebracht, die gevolgen heeft voor de conformiteit van het product met digitale elementen met de essentiële cyberbeveiligingsvereisten van deel I van bijlage I of leidt tot een wijziging van het beoogde doel waarvoor het product met digitale elementen is beoordeeld;
31)
“CE-markering”: een markering waarmee een fabrikant aangeeft dat een product met digitale elementen en de door de fabrikant ingestelde processen in overeenstemming zijn met de essentiële cyberbeveiligingsvereisten van bijlage I en andere toepasselijke harmonisatiewetgeving van de Unie die in het aanbrengen ervan voorziet;
32)
“harmonisatiewetgeving van de Unie”: harmonisatiewetgeving van de Unie die is opgenomen in bijlage I bij Verordening (EU) 2019/1020 en alle andere Uniewetgeving tot harmonisering van de voorwaarden voor het verhandelen van producten waarop die verordening van toepassing is;
33)
“markttoezichtautoriteit”: een markttoezichtautoriteit zoals gedefinieerd in artikel 3, punt 4, van Verordening (EU) 2019/1020;
34)
“internationale norm”: een internationale norm zoals gedefinieerd in artikel 2, punt 1, a), van Verordening (EU) nr. 1025/2012;
35)
“Europese norm”: een Europese norm zoals gedefinieerd in artikel 2, punt 1, b), van Verordening (EU) nr. 1025/2012;
36)
“geharmoniseerde norm”: een geharmoniseerde norm zoals gedefinieerd in artikel 2, punt 1, c), van Verordening (EU) nr. 1025/2012;
37)
“cyberbeveiligingsrisico”: de mogelijkheid van verlies of verstoring als gevolg van een incident; dat wordt uitgedrukt als een combinatie van de omvang van een dergelijk verlies of een dergelijke verstoring en de waarschijnlijkheid dat het incident zich voordoet;
38)
“significant cyberbeveiligingsrisico”: een cyberbeveiligingsrisico waarvan op basis van de technische kenmerken kan worden aangenomen dat het zeer waarschijnlijk is dat zich een incident voordoet met ernstige negatieve gevolgen, onder meer door aanzienlijke materiële of immateriële verliezen of verstoringen te veroorzaken;
39)
```

### eu-cyber-resilience-act-2024-2847 p-d445853fecedb4d36358a8b3 (context by lk-d04f27ab-e25a-4b13-8c40-8df9b31c0005)

```text
Artikel 22
Andere gevallen waarin de verplichtingen van fabrikanten van toepassing zijn
1.
Een andere natuurlijke of rechtspersoon dan de fabrikant, de importeur of de distributeur die een ingrijpende wijziging uitvoert aan een product met digitale elementen en het op de markt aanbiedt, wordt voor de toepassing van deze verordening als fabrikant beschouwd.
2.
De in lid 1 van dit artikel bedoelde persoon moet aan de in de artikelen 13 en 14, vermelde verplichtingen voldoen voor het deel van het product met digitale elementen waarop de ingrijpende wijziging betrekking heeft of, indien de ingrijpende wijziging gevolgen heeft voor de cyberbeveiliging van het product met digitale elementen als geheel, voor het gehele product.
```

### eu-cyber-resilience-act-2024-2847 p-024cd3fb60c54c8281103724 (cited by lk-d04f27ab-e25a-4b13-8c40-8df9b31c0005)

```text
Artikel 23
Identificatie van marktdeelnemers
1.
Marktdeelnemers verstrekken de markttoezichtautoriteiten op verzoek de volgende informatie:
a)
naam en adres van alle marktdeelnemers die hun een product met digitale elementen hebben geleverd;
b)
indien beschikbaar, naam en adres van alle marktdeelnemers aan wie zij een product met digitale elementen hebben geleverd.
2.
Marktdeelnemers moeten de in lid 1 bedoelde informatie kunnen verstrekken tot tien jaar nadat het product met digitale elementen aan hen is geleverd, en tot tien jaar nadat zij het product met digitale elementen hebben geleverd.
```

### eu-cyber-resilience-act-2024-2847 p-a64c4fd7451e46c5aa055a30 (context by lk-d04f27ab-e25a-4b13-8c40-8df9b31c0005)

```text
Artikel 24
Verplichtingen van opensourcesoftwarestewards
1.
Opensourcesoftwarestewards voeren een cyberbeveiligingsbeleid in en documenteren dat op een verifieerbare manier om de ontwikkeling van een veilig product met digitale elementen en een effectieve aanpak van kwetsbaarheden door de ontwikkelaars van dat product te bevorderen. Dat beleid bevordert ook de vrijwillige melding van kwetsbaarheden zoals bepaald in artikel 15 door de ontwikkelaars van dat product en houdt rekening met de specifieke aard van de opensourcesoftwaresteward en de juridische en organisatorische regelingen waaraan die is onderworpen. Dat beleid omvat met name aspecten die verband houden met het documenteren, aanpakken en verhelpen van kwetsbaarheden en bevordert de uitwisseling van informatie over ontdekte kwetsbaarheden binnen de opensourcegemeenschap.
2.
Opensourcesoftwarestewards werken op verzoek van markttoezichtautoriteiten met hen samen om de cyberbeveiligingsrisico’s van producten met digitale elementen die als vrije en opensourcesoftware worden aangemerkt, te beperken.
Op een met redenen omkleed verzoek van een markttoezichtautoriteit verstrekken opensourcesoftwarestewards die autoriteit, in een taal die die autoriteit gemakkelijk kan begrijpen, de in lid 1 bedoelde documentatie op papier of in elektronische vorm.
3.
De verplichtingen van artikel 14, lid 1, zijn van toepassing op opensourcesoftwarestewards voor zover zij betrokken zijn bij de ontwikkeling van de producten met digitale elementen. De verplichtingen van artikel 14, leden 3 en 8, zijn van toepassing op opensourcesoftwarestewards voor zover ernstige incidenten die gevolgen hebben voor de beveiliging van producten met digitale elementen van invloed zijn op de netwerk- en informatiesystemen die door de opensourcesoftwarestewards voor de ontwikkeling van dergelijke producten worden geleverd.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-ee1d6d2d7898596b18cc5e34 (context by lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003)

```text
Artikel 459
Doel
1.
Deze titel heeft tot doel om, wat het goederenvervoer over de weg betreft, de blijvende connectiviteit tussen, door en binnen de grondgebieden van de Partijen te waarborgen en de regels vast te stellen die op dat vervoer van toepassing zijn.
2.
De Partijen komen overeen bij de toepassing van deze titel geen discriminerende maatregelen te nemen.
3.
Niets in deze titel heeft gevolgen voor het vervoer van goederen op het grondgebied van een van de Partijen door een op dat grondgebied gevestigde ondernemer van goederenvervoer over de weg.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-8d19caa3ae5911eeec2c972f (cited by lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003)

```text
Artikel 460
Toepassingsgebied
1.
Deze titel is van toepassing op het vervoer van goederen over de weg met een commercieel doel tussen, door en binnen de grondgebieden van de Partijen, en laat de toepassing van de door de Europese Conferentie van Ministers van Verkeer vastgestelde regels onverlet.
2.
Goederenvervoer over de weg waarvoor geen directe of indirecte vergoeding wordt ontvangen en dat niet direct of indirect inkomsten genereert voor de bestuurder van het voertuig of voor anderen, en dat geen verband houdt met een beroepsactiviteit, wordt beschouwd als goederenvervoer voor niet-commerciële doeleinden.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-483fc1b4e70cb7186dd01e09 (cited by lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003)

```text
Artikel 461
Definities
Voor de toepassing van deze titel en in aanvulling op de definities van artikel 124 wordt verstaan onder:
a)
"voertuig": een op het grondgebied van een Partij geregistreerd motorvoertuig, of een samenstel van voertuigen waarvan het trekkende voertuig op het grondgebied van een Partij is geregistreerd, dat uitsluitend voor het vervoer van goederen wordt gebruikt;
b)
"ondernemer van goederenvervoer over de weg": elke natuurlijke of rechtspersoon die met een voertuig voor commerciële doeleinden goederen vervoert;
c)
"ondernemer van goederenvervoer over de weg van een Partij": een ondernemer van goederenvervoer over de weg die een op het grondgebied van een Partij gevestigde rechtspersoon of een natuurlijke persoon van een Partij is;
d)
"Partij van vestiging": de Partij waar een ondernemer van goederenvervoer over de weg gevestigd is;
e)
"bestuurder": iedere persoon die een voertuig bestuurt, zelfs voor een korte periode, of die in het kader van zijn werkzaamheden in een voertuig wordt vervoerd teneinde zo nodig beschikbaar te zijn om een voertuig te besturen;
f)
"doorvoer": de verplaatsing van voertuigen over het grondgebied van een Partij zonder dat goederen worden geladen of gelost;
g)
"regelgevingsmaatregelen":
i)
voor de Unie:
A)
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-66b639eaab12fb48807e7b47 (context by lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003)

```text
verordeningen en richtlijnen als bedoeld in artikel 288 VWEU, en
B)
gedelegeerde handelingen en uitvoeringshandelingen als bedoeld in artikel 290 respectievelijk artikel 291 VWEU, en
ii)
voor het Verenigd Koninkrijk:
A)
primaire wetgeving, en
B)
secundaire wetgeving.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-3ba029f5fd98afc8ee61667b (cited by lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003)

```text
Artikel 462
Vervoer van goederen tussen, door en binnen de grondgebieden van de Partijen
1.
Op voorwaarde dat aan de voorwaarden van lid 2 is voldaan, mogen ondernemers van goederenvervoer over de weg van een Partij de volgende ritten uitvoeren:
a)
ritten met een voertuig met lading van het grondgebied van de Partij van vestiging naar het grondgebied van de andere Partij, en omgekeerd, met of zonder doorvoer via het grondgebied van een derde land;
b)
ritten met een voertuig met lading van het grondgebied van de Partij van vestiging naar het grondgebied van de andere Partij, met doorvoer via het grondgebied van de andere Partij;
c)
ritten met een voertuig met lading van of naar het grondgebied van de Partij van vestiging met doorvoer via het grondgebied van de andere Partij;
d)
ritten met een voertuig zonder lading in combinatie met de in de punten a) tot en met c) bedoelde ritten.
2.
Ondernemers van goederenvervoer over de weg van een Partij mogen een in lid 1 bedoelde rit alleen uitvoeren als:
a)
zij houder zijn van een geldige vergunning die is afgegeven overeenkomstig artikel 463, behalve in de gevallen als bedoeld in artikel 464, en
b)
de rit wordt uitgevoerd door bestuurders die houder zijn van een getuigschrift van vakbekwaamheid overeenkomstig artikel 465, lid 1.
3.
Met inachtneming van lid 6 en mits aan de voorwaarden van lid 2 is voldaan, mogen ondernemers van goederenvervoer over de weg van het Verenigd Koninkrijk maximaal twee ritten met lading vanaf een lidstaat naar een andere lidstaat uitvoeren zonder terug te keren naar het grondgebied van het Verenigd Koninkrijk, mits die ritten volgen op een rit vanaf het grondgebied van het Verenigd Koninkrijk die uit hoofde van lid 1, punt a) is toegestaan.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-0db17f2263a90993e3322299 (context by lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003)

```text
4.
Onverminderd lid 5, met inachtneming van lid 6 en mits aan de voorwaarden van lid 2 is voldaan, mogen ondernemers van goederenvervoer over de weg van het Verenigd Koninkrijk één rit met lading binnen het grondgebied van een lidstaat uitvoeren op voorwaarde dat die rit:
a)
volgt op een rit vanaf het grondgebied van het Verenigd Koninkrijk die uit hoofde van lid 1, punt a), is toegestaan, en
b)
wordt uitgevoerd binnen zeven dagen na het lossen op het grondgebied van die lidstaat van goederen die tijdens de bij punt a) bedoelde rit werden vervoerd.
5.
Met inachtneming van lid 6 en mits aan de voorwaarden van lid 2 is voldaan, mogen in Noord-Ierland gevestigde ondernemers van goederenvervoer over de weg van het Verenigd Koninkrijk maximaal twee ritten met lading binnen het grondgebied van Ierland afleggen, op voorwaarde dat die ritten:
a)
volgen op een rit vanaf het grondgebied van Noord-Ierland die uit hoofde van lid 1, punt a), is toegestaan, en
b)
worden uitgevoerd binnen zeven dagen na het lossen op het grondgebied van Ierland van goederen die tijdens de bij punt a) bedoelde rit werden vervoerd.
6.
Ondernemers van goederenvervoer over de weg van het Verenigd Koninkrijk zijn beperkt tot maximaal twee ritten binnen het grondgebied van de Unie uit hoofde van de leden 3, 4 en 5 voordat zij naar het grondgebied van het Verenigd Koninkrijk terugkeren.
7.
Mits aan de voorwaarden van lid 2 is voldaan, mogen in ondernemers van goederenvervoer over de weg van de Unie maximaal twee ritten met lading binnen het grondgebied van het Verenigd Koninkrijk afleggen, op voorwaarde dat die ritten:
a)
volgen op een rit vanaf het grondgebied van de Unie die uit hoofde van lid 1, punt a), is toegestaan, en
b)
worden uitgevoerd binnen zeven dagen na het lossen op het grondgebied van het Verenigd Koninkrijk van goederen die tijdens de bij punt a) bedoelde rit werden vervoerd.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-d32df367b4c59817aa3c709f (context by lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003)

```text
5.2.2.
het moet voor de bevoegde instanties mogelĳk zĳn om bevoegde personen de opleidingscursussen van de erkende centra te laten bĳwonen, en zĳ moeten het recht hebben om er controle uit te oefenen op de ingezette middelen en het goede verloop van de opleidingen en de examens;
5.2.3.
de goedkeuring kan worden ingetrokken of geschorst, indien niet aan de voorwaarden ter zake wordt voldaan.
Het erkende centrum moet garanderen dat de instructeurs goed bekend zĳn met de meest recente ontwikkelingen in de beroepsopleidingsvoorschriften en -eisen. De instructeurs moeten in het kader van een specifieke selectieprocedure aantonen dat zĳ didactisch en pedagogisch onderlegd zĳn. Wat het praktĳkgedeelte van de opleiding betreft, moeten de instructeurs aantonen dat zĳ ervaring als beroepsbestuurders of een analoge ervaring als bestuurder hebben, zoals die van instructeurs die les geven in het besturen van zware vrachtwagens.
Het lesprogramma moet worden opgesteld overeenkomstig de goedkeuring, op basis van de op de lĳst in afdeling 1 genoemde onderwerpen.
Aanhangsel 31-B-1-2
IN DEEL B, AFDELING 1, ARTIKEL 9, VAN DEZE BIJLAGE BEDOELD MODEL VAN DE KWALIFICATIEKAART BESTUURDER
AFDELING 2
RIJTIJDEN, ONDERBREKINGEN EN RUSTTIJDEN
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-91ef9306fc5b68509d78631d (cited by lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003)

```text
Artikel 1
Werkingssfeer
1.
Deze afdeling bevat de in artikel 465, lid 1, punt b), van deze overeenkomst bedoelde voorschriften inzake rijtijden, onderbrekingen en rusttijden voor bestuurders die ritten uitvoeren als bedoeld in artikel 462 van deze overeenkomst.
2.
Wanneer een bestuurder een in artikel 462 van deze overeenkomst bedoelde rit uitvoert, zijn de voorschriften van deze afdeling van toepassing op elk door die bestuurder verricht vervoer over de weg tussen de grondgebieden van de Partijen en tussen de lidstaten.
3.
Deze afdeling is van toepassing:
a)
wanneer de maximaal toegestane massa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of
b)
met ingang van 1 juli 2026, waarbij de maximaal toegestane massa van de voertuigen, aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt.
4.
Deze afdeling is niet van toepassing op vervoer door:
a)
voertuigen of een samenstel van voertuigen met een maximaal toegestane massa van niet meer dan 7,5 ton die gebruikt worden voor:
i)
het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of
ii)
het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-44e38440c95a93735c4bd24d (context by lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003)

```text
en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;
b)
voertuigen met een toegelaten maximumsnelheid van ten hoogste 40 km/u;
c)
voertuigen van, of zonder bestuurder gehuurd door, de strijdkrachten, civiele bescherming, brandweer en korpsen voor de handhaving van de openbare orde voor zover het vervoer plaatsvindt in het kader van de taak waarmee die organen zijn belast en onder hun controle valt;
d)
voertuigen die gebruikt worden in noodsituaties of voor reddingsoperaties;
e)
speciaal voor medische doeleinden gebruikte voertuigen;
f)
voertuigen die speciaal zijn uitgerust voor reparaties en wegslepen, binnen een straal van 100 km rond hun standplaats;
g)
voertuigen die op de weg worden getest in verband met technische verbeteringen, reparatie of onderhoud, en nieuwe of omgebouwde voertuigen die nog niet in het verkeer zijn gebracht;
h)
voertuigen met een maximaal toegestane massa, die van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuurt;
i)
commerciële voertuigen die volgens de wetgeving van de lidstaat waar ermee wordt gereden een historisch statuut hebben, en die voor niet-commercieel goederenvervoer worden gebruikt.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-ca7511be35c6543ff4599218 (cited by lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003)

```text
02021A0430(01) — NL — 04.01.2025 — 004.002
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
HANDELS- EN SAMENWERKINGSOVEREENKOMST
tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds
(PB L 149 van 30.4.2021, blz. 10)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
BESLUIT nr. 1/2021 VAN HET GESPECIALISEERD COMITÉ DAT IS OPGERICHT BIJ ARTIKEL 8, LID 1, PUNT P), VAN DE HANDELS- EN SAMENWERKINGSOVEREENKOMST TUSSEN DE EUROPESE UNIE EN DE EUROPESE GEMEENSCHAP VOOR ATOOMENERGIE, ENERZIJDS, EN HET VERENIGD KONINKRIJK VAN GROOT-BRITTANNIË EN NOORD-IERLAND, ANDERZIJDS, van 29 oktober 2021
L 429
155
1.12.2021
►M2
BESLUIT nr. 1/2023 VAN HET GESPECIALISEERD COMITÉ DAT IS OPGERICHT BIJ ARTIKEL 8, LID 1, PUNT R), VAN DE HANDELS- EN SAMENWERKINGSOVEREENKOMST TUSSEN DE EUROPESE UNIE EN DE EUROPESE GEMEENSCHAP VOOR ATOOMENERGIE, ENERZIJDS, EN HET VERENIGD KONINKRIJK VAN GROOT-BRITTANNIË EN NOORD-IERLAND, ANDERZIJDS, van 19 juni 2023
L 199
103
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-1b89adca8cc4e020f8f2bb30 (context by lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003)

```text
9.8.2023
►M3
BESLUIT nr. 1/2023 VAN HET GESPECIALISEERD COMITÉ VOOR DE DEELNAME AAN PROGRAMMA’S VAN DE UNIE, INGESTELD BIJ ARTIKEL 8, LID 1, PUNT S), VAN DE HANDELS- EN SAMENWERKINGSOVEREENKOMST TUSSEN DE EUROPESE UNIE EN DE EUROPESE GEMEENSCHAP VOOR ATOOMENERGIE, ENERZIJDS, EN HET VERENIGD KONINKRIJK VAN GROOT-BRITTANNIË EN NOORD-IERLAND, ANDERZIJDS, van 4 december 2023
L 2731
1
5.12.2023
►M4
BESLUIT Nr. 1/2023 VAN DE PARTNERSCHAPSRAAD VASTGESTELD BIJ DE HANDELS- EN SAMENWERKINGSOVEREENKOMST TUSSEN DE EUROPESE UNIE EN DE EUROPESE GEMEENSCHAP VOOR ATOOMENERGIE, ENERZIJDS, EN HET VERENIGD KONINKRIJK VAN GROOT-BRITTANNIË EN NOORD-IERLAND, ANDERZIJDS, van 21 december 2023
L 2891
1
28.12.2023
►M5
BESLUIT nr. 1/2024 VAN DE PARTNERSCHAPSRAAD DIE IS OPGERICHT BIJ DE HANDELS- EN SAMENWERKINGSOVEREENKOMST TUSSEN DE EUROPESE UNIE EN DE EUROPESE GEMEENSCHAP VOOR ATOOMENERGIE, ENERZIJDS, EN HET VERENIGD KONINKRIJK VAN GROOT-BRITTANNIË EN NOORD-IERLAND, ANDERZIJDS van 5 november 2024
L 2837
1
6.11.2024
►M6
BESLUIT NR. 1/2024 VAN HET GESPECIALISEERD COMITÉ VOOR COÖRDINATIE VAN DE SOCIALE ZEKERHEID, OPGERICHT BIJ ARTIKEL 8, LID 1, PUNT p), VAN DE HANDELS- EN SAMENWERKINGSOVEREENKOMST TUSSEN DE EUROPESE UNIE EN DE EUROPESE GEMEENSCHAP VOOR ATOOMENERGIE, ENERZIJDS, EN HET VERENIGD KONINKRIJK VAN GROOT-BRITTANNIË EN NOORD-IERLAND, ANDERZIJDS, van 8 november 2024
L 3002
1
```

