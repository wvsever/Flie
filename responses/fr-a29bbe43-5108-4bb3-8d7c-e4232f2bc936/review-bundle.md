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
  "seconds": 16.5,
  "detail": "run by the remote factory executor at 672642ae5213b4dbbc75035688e2925921de6d76"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.3,
  "detail": "run by the remote factory executor at 672642ae5213b4dbbc75035688e2925921de6d76"
 }
]
```

## lk-c7305b85-b891-4177-aae5-3b60c9e62d0e

- inputSha256: `fcb7c981984b72898efc4fa3cad43bce2560eb086b9b48a6a251a6b51ab33974`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6c38d5718d72e9ec632f8207 (cited), flemish-vlarem-ii-1995/p-c7305b85b89161777ae53b60 (cited), flemish-vlarem-ii-1995/p-bf639296fe836e07187147e4 (context), flemish-vlarem-ii-1995/p-3eba033de059c8c680614813 (context), flemish-vlarem-ii-1995/p-48dca84373f809b9a8933643 (context), flemish-vlarem-ii-1995/p-df84cddf1c3fa24c484aeb57 (cited), flemish-vlarem-ii-1995/p-df2e975d65e2473406885f0c (context), flemish-vlarem-ii-1995/p-4df79789b06d9df092b7aac7 (context), flemish-vlarem-ii-1995/p-3699cbd865f3197c6e49a45e (cited), flemish-vlarem-ii-1995/p-9342f6cbf9120538a36195bd (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c1dd714caafd0ba0040a022b (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c7305b85-b891-4177-aae5-3b60c9e62d0e","kind":"obligation","title":"VLAREM II annex 5.51.3, part 1, B, 7° (contained use of genetically modified or pathogenic organisms, rubric 51): the final classification of the contained use must be confirmed by a review of the completed risk analysis","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c7305b85b89161777ae53b60","versionStart":"2006-08-01","quote":"7° De definitieve indeling van het ingeperkt gebruik moet worden bevestigd door middel van een toetsing van de afgerond analyse, bedoeld in artikel 5.51.3.1."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6c38d5718d72e9ec632f8207","versionStart":"2006-08-01","quote":"BIJLAGE 5.51.3. (vanaf 2006-08-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df84cddf1c3fa24c484aeb57","quote":"[De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, bedoeld in rubriek 51 van de indelingslijst. (verv. B.V.R. 6 februari 2004, art. 9, I: 1 april 2004) ]"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3699cbd865f3197c6e49a45e","quote":"§ 1. [De gebruiker maakt, vooraf­gaand aan de aanvang van elk eerste of volgend ingeperkt gebruik, een analyse van de risico's voor de mense­lijke gezond­heid en het milieu die eventueel aan het beoogde inge­perkt gebruik verbonden zijn. Hierbij maakt hij min­stens gebruik van de beoorde­lingsele­menten en volgt hij de procedure die be­schreven is in bijlage 5.51.3."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-7fc0aeceae4d5d3fa56e8cda","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-7fc0aeceae4d5d3fa56e8cda","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"51.1. | Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-7fc0aeceae4d5d3fa56e8cda","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"51.2. | andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :"}],"actor":{"text":"The user (gebruiker) who makes the risk analysis for a contained use of genetically modified or pathogenic organisms. Point 7° itself names no one.","evidenceIds":["e1","e4"]},"action":{"text":"Confirm the final classification of the contained use by a review of the completed analysis of art. 5.51.3.1.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.51 applies to installations of rubric 51 (art. 5.51.1.1): activities with genetically modified organisms (51.1), and other installations for activities in which pathogenic organisms are deliberately used (51.2).","evidenceIds":["e3","e5","e7"]},{"text":"The user makes the risk analysis before each first or later contained use, with the elements and procedure of annex 5.51.3 (art. 5.51.3.1, § 1).","evidenceIds":["e4"]}],"exceptions":[{"text":"Rubric 51.1 does not apply to installations: where micro-organisms arise by the techniques of annex 1.5.1.1.B; where the contained use concerns only the types of harmless genetically modified micro-organisms listed in annex 1.5.1.2.B; or where genetically modified organisms are used that were placed on the market under Directive 2001/18/EC or comparable Community legislation, as long as the use meets the conditions of that authorisation.","evidenceIds":["e6"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…). The archived copy with the versions in force on 13 December 2026 shows the same wording. Later amendments and the Belgian Official Gazette text were not checked.","The passage index files this text under \"Art. 5.2.6.10.1\", which is not the provision; it is annex 5.51.3, part 1, B. Point 7° does not say who carries out the review or how.","The content of annexes 1.5.1.1 and 1.5.1.2 was not worked out here. The exemptions are those of rubric 51.1; whether rubric 51.2 still applies to such an installation must be checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e5","e6","e7","e2","e1"],"note":"Later than strictly necessary. Start of the archived version of rubric 51 of the classification list, whose content the record states. Annex 5.51.3 is archived in its version from 1 August 2006, and its amendment note gives 1 April 2004, so the rule applied earlier with an older version of the list."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the rule in the archived text. The quoted version of rubric 51 ends on 25 September 2027; the archived version from 26 September 2027 repeats rubric 51. Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17

- inputSha256: `083cf1f8e5cace7c62c11c7c42d456f94b1b7199ae83ce368705d433e14970ec`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-abe1c419dcdd3e2b1f23129a (context), flemish-vlarem-ii-1995/p-d15624e2ede4cf25c8f74c11 (cited), flemish-vlarem-ii-1995/p-84a2a056303b4e3e08c6dade (context), flemish-vlarem-ii-1995/p-149e0225adb13bd1ac71d973 (context), flemish-vlarem-ii-1995/p-e441ea997c66d07e30e989d8 (cited), flemish-vlarem-ii-1995/p-7bbafd93063866bf37a58586 (context), flemish-vlarem-ii-1995/p-b2c6c787eed1d70c7bacdfda (context), flemish-vlarem-ii-1995/p-78a75d56aafbb7ca60a2131d (cited), flemish-vlarem-ii-1995/p-88ce722e096d2f1c8205818f (context), flemish-vlarem-ii-1995/p-c6c1bbf6014d643693cbe8dc (context), flemish-vlarem-ii-1995/p-c838b76466f43dc529bb350a (cited), flemish-vlarem-ii-1995/p-b9a42b4b6ac6d8f803830a7d (context), flemish-vlarem-ii-1995/p-771c269725015a8a314a71e7 (context), flemish-vlarem-ii-1995/p-cafd1dadd5b56693fbddd637 (cited), flemish-vlarem-ii-1995/p-6526b84d86a4bdf6d2a8afd3 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cf4b1778db45aaf2278b98e1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-34030665bb225dc0df366df5 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3770b179f1c045d1e83b1efb (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-0a2927a31bad7d07e3db97ef (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9fd31ffcfaa296b934e1f92 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-bfee2d0b8d5db9062645182e (context), flemish-vlarem-ii-1995/p-6adb0ac793193ca61bf0e1bc (context), flemish-vlarem-ii-1995/p-020d9f5c70ef0bd72e1d8530 (cited), flemish-vlarem-ii-1995/p-a137a7fed686d9005f4c4b05 (context), flemish-vlarem-ii-1995/p-17360744d20ce0488440cf06 (context), flemish-vlarem-ii-1995/p-740e3ff1afc43848dcb20658 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17","kind":"prohibition","title":"VLAREM II art. 5.9.4.3 (classified pig farms): no operation wholly or partly in a water extraction area, in a protection zone type I, II or III, or outside agricultural areas; exemptions protect existing rights to operate","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d15624e2ede4cf25c8f74c11","versionStart":"2010-03-05","quote":"Het is verboden varkenshouderijen te exploiteren, indien zij gelegen zijn :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d15624e2ede4cf25c8f74c11","versionStart":"2010-03-05","quote":"1° geheel of gedeeltelijk in een waterwingebied en/of een beschermingszone type I, II of III;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d15624e2ede4cf25c8f74c11","versionStart":"2010-03-05","quote":"2° geheel of gedeeltelijk in een gebied ander dan agrarische gebieden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e441ea997c66d07e30e989d8","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8 en 9.9 van de indelingslijst alsmede op de opslagplaatsen van dierlijke mest bedoeld in subrubriek 28.2 van de indelingslijst die zijn gehecht aan voormelde inrichtingen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e441ea997c66d07e30e989d8","versionStart":"2022-11-26","quote":"ART. 5.9.1.1. (vanaf 2022-11-26)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"§ 5. Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een nieuwe inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"De inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, gelden evenmin voor elke nieuwe verandering van de vergunde of gemelde nieuwe inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c838b76466f43dc529bb350a","versionStart":"2012-03-31","quote":"Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een bestaande inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cafd1dadd5b56693fbddd637","versionStart":"2017-02-23","quote":"De inplantingsregels zijn niet van toepassing op de verandering van een bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op 1 januari 1993 was toegelaten."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cafd1dadd5b56693fbddd637","versionStart":"2017-02-23","quote":"In afwijking van het eerste lid gelden de inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, evenmin voor de verandering van de bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-34030665bb225dc0df366df5","versionStart":"2017-02-23","quote":"§ 1. De Vlaamse minister kan bij gemotiveerd besluit individuele afwijkingen toestaan op de milieuvoorwaarden uit dit besluit, mits de aanvrager het bepaalde in het art. 4.1.2.1. naleeft."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-b9fd31ffcfaa296b934e1f92","versionStart":"2017-02-23","quote":"Voor afwijkingsaanvragen als vermeld in artikel 1.2.2.1, § 1, die betrekking hebben op de inplantingsregels"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-020d9f5c70ef0bd72e1d8530","versionStart":"2019-10-01","quote":"§ 3. De verbod- en afstandsregels vermeld in § 1 en § 2 zijn niet van toepassing op proefdierinrichtingen."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-740e3ff1afc43848dcb20658","versionStart":"2019-10-01","quote":"§ 1. Voor gemengde inrichtingen die varkens- en/of pluimveestallen omvatten, zijn de voor-schriften van dit hoofdstuk, met inbegrip van de verbods- en afstandsregels, onverminderd van toepassing op de varkensstallen respectievelijk de pluimveestallen behorende tot de gemengde inrichting."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d15624e2ede4cf25c8f74c11","versionStart":"2010-03-05","quote":"ART. 5.9.4.3. (vanaf 2010-03-05)"}],"actor":{"text":"Operator of a classified pig farm.","evidenceIds":["e1","e4"]},"action":{"text":"Do not operate a pig farm that lies wholly or partly in a water extraction area or a protection zone type I, II or III, or wholly or partly in an area other than agricultural areas.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Chapter 5.9 covers installations of rubrics 9.1 to 9.9 and the manure stores of rubric 28.2 attached to them (art. 5.9.1.1).","evidenceIds":["e4"]},{"text":"In a mixed installation the prohibition applies to the pig houses (art. 5.9.6.1, § 1).","evidenceIds":["e14"]}],"exceptions":[{"text":"Acquired rights: unless the environmental conditions say otherwise, siting rules do not apply to a new or existing installation, or a permitted change to it, if they would prevent the right to operate obtained by a permit or notification, nor at renewal of that permit (art. 3.1.1, § 5 and art. 3.2.1.1).","evidenceIds":["e6","e8"]},{"text":"Changes: siting rules do not apply to a change of an existing installation of at most 100 % of the operation allowed on 1 January 1993 (art. 3.2.2.2). Rules that apply only because the classification list or a spatial plan changed do not apply to a change of at most 100 % of the operation allowed when that change took effect, for new and existing installations.","evidenceIds":["e7","e9","e10"]},{"text":"The prohibition and distance rules mentioned in art. 5.9.6.1, §§ 1 and 2 do not apply to installations for laboratory animals (§ 3).","evidenceIds":["e13"]},{"text":"The Flemish minister may allow an individual deviation by a reasoned decision (art. 1.2.2.1, § 1); art. 1.2.2ter.3 shows that this includes siting rules.","evidenceIds":["e11","e12"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…). The archived copy with the versions in force on 13 December 2026 shows the same wording. Later amendments and the Belgian Official Gazette text were not checked.","VLAREM II does not define 'inplantingsregels' (siting rules) in the archived text. That this prohibition is a siting rule is a reading of its content: it depends only on where the farm lies.","Which areas count as agricultural, and how later spatial implementation plans are treated, was not worked out here. Other rules for water extraction areas and protection zones, such as the Flemish decree of 27 March 1985, were not checked; the exemptions stated here concern VLAREM II only. Whether art. 5.9.6.1, § 3 also covers a farm that keeps only pigs for tests is not settled by the text.","The minimum distances for pig farms in agricultural area are in lk-84a2a056-303b-4e3e-a8c6-dadec9e62d18.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-26","evidenceIds":["e5","e4","e15","e1"],"note":"Latest start among the quoted parts: art. 5.9.1.1 of VLAREM II, the scope of chapter 5.9. Later than strictly necessary: the prohibition of art. 5.9.4.3 is archived in the version from 5 March 2010, the rules on acquired rights and changes in versions from 31 March 2012 and 23 February 2017, and art. 5.9.6.1 from 1 October 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a16ab656-09c3-4354-a179-5600c9e62d05

- inputSha256: `8136a1591d77d9892afdc456042fa9b63c883c43473c3389989f00210e3e5815`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b757187bc15609654ca50251 (cited), flemish-vlarem-ii-1995/p-a16ab65609c3a35481795600 (cited), flemish-vlarem-ii-1995/p-d657040b2ecca8ba919f03ff (context), flemish-vlarem-ii-1995/p-2d933bc60009bab031c911f6 (context), flemish-vlarem-ii-1995/p-839439c352c2f865e907d9ca (cited), flemish-vlarem-ii-1995/p-861cf63ea76c5741742b0917 (context), flemish-vlarem-ii-1995/p-ac07e306df4ffd434a0a0d0e (context), flemish-vlarem-ii-1995/p-ebc1cedfe7ddf4cf4647fb0e (cited), flemish-vlarem-ii-1995/p-71ab20279cc1ddbee380faa6 (context), flemish-vlarem-ii-1995/p-32476da2d24a6789c56f3572 (context), flemish-vlarem-ii-1995/p-201430e6108c892b7088d560 (context), flemish-vlarem-ii-1995/p-d6eb4f121fc17f4de327100e (cited), flemish-vlarem-ii-1995/p-49485fc9ef475d381f7fc595 (context), flemish-vlarem-ii-1995/p-c8eb7cb63a5b359c049016fc (context), flemish-vlarem-ii-1995/p-8502942c46fd4781339d9502 (cited), flemish-vlarem-ii-1995/p-3f8e12cc0872ee0ce846c621 (context), flemish-vlarem-ii-1995/p-8ec21e11a4ba8fa5d05b60e3 (context), flemish-vlarem-ii-1995/p-725efafd3b85f63f3e659451 (cited), flemish-vlarem-ii-1995/p-734d9dc076b33c99e85c211a (context), flemish-vlarem-ii-1995/p-423e269bbe29bc276653c710 (context), flemish-vlarem-ii-1995/p-3b54b1d97a35ba5f336799e0 (cited), flemish-vlarem-ii-1995/p-c5fd880d4397da222221ded9 (context), flemish-vlarem-ii-1995/p-2f93e72319af4fe25d235fa4 (context), flemish-vlarem-ii-1995/p-7ab08eeb4a18321553821fce (cited), flemish-vlarem-ii-1995/p-60e856b825203c2499c1a6ca (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a16ab656-09c3-4354-a179-5600c9e62d05","kind":"obligation","title":"VLAREM II annex 5.17.5 (corrosion protection), point 3.3.4 (supply cables of a cathodic protection installation): the underground cables to the anodes are installed with special care, so that their insulation is not damaged","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a16ab65609c3a35481795600","quote":"De ondergrondse kabels naar de anoden (positieve geleiders) moeten met bijzondere zorg worden geïnstalleerd, teneinde beschadiging van de isolatie te voorkomen, omdat aan deze elektrode snelle corrosie kan (zal) optreden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-839439c352c2f865e907d9ca","quote":"BIJLAGE 5.17.5. (vanaf )"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ebc1cedfe7ddf4cf4647fb0e","quote":"3. KATHODISCHE BESCHERMING"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ebc1cedfe7ddf4cf4647fb0e","quote":"Deze, of gelijkwaardige richtlijnen, zijn aanvaardbaar in het kader van de huidige VLAREM bepalingen als code van goede praktijk voor het ontwerp, installatie en onderhoud van een KB installatie. Een aantal concrete richtlijnen en vereisten worden hieronder samengevat."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b757187bc15609654ca50251","quote":"3.3.4. Voedingskabels"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6eb4f121fc17f4de327100e","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.4. (vanaf 2025-01-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8502942c46fd4781339d9502","versionStart":"2025-01-01","quote":"1° als het resultaat van het onderzoek, vermeld in paragraaf 3, \"corrosief\" of \"sterk corrosief\" is, wordt kathodische bescherming aangebracht;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-725efafd3b85f63f3e659451","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.4. (vanaf 2025-01-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3b54b1d97a35ba5f336799e0","versionStart":"2025-01-01","quote":"1° als het resultaat van het onderzoek, vermeld in paragraaf 3, \"corrosief\" of \"sterk corrosief\" is, wordt kathodische bescherming aangebracht;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7ab08eeb4a18321553821fce","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.7. (vanaf 2015-06-01)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7ab08eeb4a18321553821fce","versionStart":"2015-06-01","quote":"1° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek, \"corrosief\" of \"sterk corrosief\" is, wordt kathodische bescherming aangebracht;"}],"actor":{"text":"Whoever installs the underground anode cables of a cathodic protection installation. The annex names no addressee; the actor is inferred.","evidenceIds":["e1","e5"]},"action":{"text":"Install the underground cables to the anodes (positive conductors) with special care to avoid damage to the insulation, because rapid corrosion can occur there.","evidenceIds":["e1"]},"conditions":[{"text":"The rule is in point 3 of annex 5.17.5, on cathodic protection of an underground structure, under point 3.3.4 (supply cables). It does not concern other underground cables.","evidenceIds":["e2","e3","e5"]},{"text":"Cathodic protection is required by articles of the main text, for example for buried metal tanks of flammable liquids (art. 5.6.1.2.4, § 4, 1°, version from 1 January 2025) or dangerous liquids (art. 5.17.4.2.4, § 4, 1°, version from 1 January 2025) when the soil corrosivity is 'corrosief' or 'sterk corrosief', and for underground gas reservoirs placed after 1 January 2009 (art. 5.17.3.1.7, version from 1 June 2015). These articles refer to annex 5.17.5 for the methods to determine soil corrosivity; they do not expressly refer to point 3 of the annex.","evidenceIds":["e6","e7","e8","e9","e10","e11"]}],"exceptions":[{"text":"Point 3.1 accepts the standards and codes that it lists, or equivalent guidelines, as code of good practice for a cathodic protection installation, and calls the text that follows a summary of guidelines and requirements. Whether an installation built to an equivalent code may depart from point 3.3.4 is not stated (UNKNOWN).","evidenceIds":["e4"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…). The archived copy with the versions in force on 13 December 2026 shows the same wording. Later amendments and the Belgian Official Gazette text were not checked.","The passage index files this text under \"Art. 2.3.7.9.1\", which is not the provision; it is annex 5.17.5, point 3.3.4.","The legal effect of point 3 of the annex is not settled: the articles that require cathodic protection refer to the annex only for the methods to determine soil corrosivity. Whether point 3.3.4 binds on its own is UNKNOWN. The codes named in point 3.1 are not archived. The parallel rule on measuring wires is lk-32476da2-d24a-4789-a56f-3572c9e62d04.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e6","e8","e10","e7","e9"],"note":"Later than strictly necessary. Start of the archived versions of art. 5.6.1.2.4 and 5.17.4.2.4, the youngest of the quoted articles that require cathodic protection. The Codex gives annex 5.17.5 no version start; its heading notes that the Flemish government decree of 19 January 1999 replaced it from 1 May 1999. The date does not settle whether point 3.3.4 binds on its own."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6

- inputSha256: `e100f20a06929f34a4e01658de18eb5c96a1fa7363c26ba892086f649009a509`
- dependencyDigests: `{"lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75": "7b6b623e42b0d0f4f0b5c7647073f6f0ed5c699a33a879f3d29c47c59193bbe1"}`
- passages: flemish-energy-decree-2010/p-d16733db86b5d91cd6bb3562 (context), flemish-energy-decree-2010/p-2df7698c0dd533daccfc6c6a (cited), flemish-energy-decree-2010/p-94a8f039c69a392a7051b3ca (context), flemish-energy-decree-2010/p-c9e3bb5ce5b8e3ce108c20fd (context), flemish-energy-decree-2010/p-817b2f4ff9f0fcb02cfaf197 (cited), flemish-energy-decree-2010/p-fa106950edd35e135b228501 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6","kind":"exception","title":"Energiebesluit art. 12.3.23 (expired transitional rule): until 1 January 2025 at the latest, an existing still-valid EPC for public buildings could be used for public buildings of at most 500 m2 to meet the art. 9.2.10/2 display duty (public buildings of at least 250 m2)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-2df7698c0dd533daccfc6c6a","versionId":"1431035","versionStart":"2023-01-01","quote":"In afwijking van artikel 9.2.10/2 kan tot uiterlijk 1 januari 2025 voor publieke gebouwen met een bruikbare vloeroppervlakte van maximaal 500 m2 een bestaand nog geldig energieprestatiecertificaat voor publieke gebouwen gebruikt worden om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-2df7698c0dd533daccfc6c6a","versionId":"1431035","versionStart":"2023-01-01","quote":"In afwijking van het eerste lid vervalt de geldigheid van het energieprestatiecertificaat voor publieke gebouwen als er een energieprestatiecertificaat voor niet-residentiële gebouwen of een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt wordt."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-2df7698c0dd533daccfc6c6a","versionId":"1431035","versionStart":"2023-01-01","quote":"Als de metingen voor de opmaak van het energieprestatiecertificaat publieke gebouwen opgestart zijn voor 1 januari 2023, mag het EPC publieke gebouwen door de energiedeskundige uiterlijk op 1 februari 2024 ingediend worden en kan de gebruiker het EPC publieke gebouwen gebruiken onder de voorwaarden, vermeld in het eerste en tweede lid, om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2."},{"sourceId":"flemish-energy-decree-2010","id":"e4","passageId":"p-817b2f4ff9f0fcb02cfaf197","versionId":"1483140","versionStart":"2023-09-07","quote":"De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft."}],"actor":{"text":"User of a public building with a useful floor area of at least 250 m2 (the person bound by art. 9.2.10/2) and at most 500 m2; for the late-submission rule, also the energy expert who submits the EPC for public buildings.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Past rule: until 1 January 2025 at the latest the user could use an existing, still valid EPC for public buildings (instead of a non-residential EPC) to meet the art. 9.2.10/2 duty to display the cover page of a valid non-residential EPC visibly to the public. This is no longer possible.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Public building with a useful floor area of at most 500 m2 (500 m2 included); the derogated duty itself applies only from 250 m2, so in practice the window concerned public buildings of 250 to 500 m2.","evidenceIds":["e1","e4"]}],"exceptions":[{"text":"The validity of the EPC for public buildings lapses when an EPC for non-residential buildings or an EPC for small non-residential buildings is drawn up.","evidenceIds":["e2"]}],"timing":[{"text":"Usable until 1 January 2025 at the latest; the window has ended and gives no current exemption.","evidenceIds":["e1"]},{"text":"If the measurements for the EPC for public buildings started before 1 January 2023, the energy expert could submit it until 1 February 2024 at the latest, and the user could use it under the conditions of the first and second paragraphs.","evidenceIds":["e3"]}],"limitations":["Archived article 12.3.23., publisher version 1431035; start metadata 2023-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Expired transitional use; no current exemption inferred.","LR5 improvement 2026-12-16: bound each element to its own paragraph, stated the art. 9.2.10/2 display duty it derogates from (user of a public building of at least 250 m2; linked by EXCEPTION_TO to lk-dedd4148-b177-461e-9a75-4565f64faa8e) and that the window concerned 250 to 500 m2 and ended on 1 January 2025. Art. 12.3.23 version 1431035 and art. 9.2.10/2 version 1483140 are the only archived versions; the article was not repealed but its window has expired.","LR5 improvement 2026-12-25: the EXCEPTION_TO relationship now targets lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75, which states the user's display duty of art. 9.2.10/2, first paragraph; lk-dedd4148-b177-461e-9a75-4565f64faa8e, named in the 2026-12-16 line, is no longer active. Art. 9.2.10/2 is quoted (e4) only in its archived version 1483140 from 7 September 2023; any earlier wording, including for the period from 1 January 2023 (start of art. 12.3.23 version 1431035) to 6 September 2023, is not archived and stays unknown."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75","evidenceIds":["e1","e4"],"note":"Art. 12.3.23 opens 'In afwijking van artikel 9.2.10/2' and lets the existing EPC for public buildings be used 'om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2'; the target states the art. 9.2.10/2 duty of the user of a public building of at least 250 m2 to display the cover page of a valid non-residential EPC. Art. 12.3.23 does not say whether the owner's duty to give the user a copy (art. 9.2.10/2, second paragraph) is also met with the EPC for public buildings; that stays unknown."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-07","evidenceIds":["e4","e1","e2","e3"],"note":"Later than strictly necessary. Latest start among the quoted parts: the display duty in art. 9.2.10/2 is archived in the version from 7 September 2023. The transitional rule itself, art. 12.3.23 of the Energy Decision, starts on 1 January 2023."},"applicationUntil":{"status":"KNOWN","value":"2025-01-02","evidenceIds":["e1"],"note":"First day on which the rule no longer applies: the older certificate could be used until 1 January 2025 at the latest (art. 12.3.23, first paragraph). The Codex still prints the article without an end date."},"verifiedOn":"2026-12-25"}}
```

## lk-b2ac177a-99e0-4aeb-b383-776eb8d51c24

- inputSha256: `26d1c6963dad96f5d175065f71e90244845cb33cf7128cd53f208d220f0ef4f4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-17b38cddffbcef15d0b4da57 (context), flemish-vlarem-ii-1995/p-b2ac177a99e0aaeb7383776e (cited), flemish-vlarem-ii-1995/p-3aa62763a5e874c4980488d7 (context), flemish-vlarem-ii-1995/p-f17cbebc7a2e3c937c48e784 (context), flemish-vlarem-ii-1995/p-e6c0f7a3cc5db9512e8356b5 (cited), flemish-vlarem-ii-1995/p-09d865463330abeaba03910f (cited), flemish-vlarem-ii-1995/p-aebe44e3c9ead1250e784202 (context), flemish-vlarem-ii-1995/p-9469038074c22fa57f8dce4f (context), flemish-vlarem-ii-1995/p-487b00b697adf4e5c7ceeb9e (cited), flemish-vlarem-ii-1995/p-a5e0a52f32bc34548b80b73b (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-a969a7b615e4aa654c03e17e (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-1d36e56dc9d1e611c8d8e99e (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-8c8f4a37d3cee0bcfccd9a14 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b2ac177a-99e0-4aeb-b383-776eb8d51c24","kind":"prohibition","title":"VLAREM II art. 5.35.1.2 § 5 (mourning rooms of rubric 35): rooms where food is prepared or served may not be directly connected to the rooms where bodies are unloaded, cared for, kept or laid out","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b2ac177a99e0aaeb7383776e","versionStart":"2010-03-05","quote":"§ 5. De lokalen waar voedsel voorbereid en uitge­deeld wordt mogen niet in rechtstreekse verbinding staan met de lokalen vermeld in § 1, sub 1°, sub 2°, sub 3° en sub 4°."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6c0f7a3cc5db9512e8356b5","versionStart":"2010-03-05","quote":"ART. 5.35.1.2. (vanaf 2010-03-05)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-09d865463330abeaba03910f","versionStart":"2010-03-05","quote":"1° een plaats bestemd voor het in- en uitladen van de lijken;\n2° een lokaal bestemd voor de lijkverzorging, in voor­komend geval met inbegrip van de balseming;\n3° een bewaarruimte voor de lijken, die ofwel is inge­richt in het lokaal bedoeld in sub 2°, ofwel met dit lokaal in recht­streekse verbinding staat;\n4° een lokaal bestemd voor het opbaren van de lij­ken;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-487b00b697adf4e5c7ceeb9e","quote":"De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrichtin­gen bedoeld in rubriek 35 van de inde­lingslijst"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"35. | Rouwkamers\n35. | waar regelmatig, langer dan 24 uur, overleden personen worden geplaatst in afwachting van begraving of verassing"}],"actor":{"text":"Operator of a classified mourning room (rouwkamer, rubric 35).","evidenceIds":["e1","e4","e5"]},"action":{"text":"Do not directly connect rooms where food is prepared or handed out to: the place for loading and unloading bodies, the room for the care of bodies, the storage room for bodies, or the room where bodies are laid out.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Chapter 5.35 applies to installations of rubric 35: mourning rooms where deceased persons are regularly placed for longer than 24 hours, awaiting burial or cremation (art. 5.35.1.1; annex 1, version from 3 November 2026). Other funeral premises do not fall under it.","evidenceIds":["e4","e5"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…). The archived copy with the versions in force on 13 December 2026 shows the same wording. Later amendments and the Belgian Official Gazette text were not checked.","The waiting room for visitors (§ 1, 5°) is not in the list of § 5. What the permit says must be checked. Food safety rules were not checked. The parallel rule on other activities of the funeral business is lk-17b38cdd-ffbc-4f15-b0b4-da57b8d51c23.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e5","e2","e1"],"note":"Later than strictly necessary. Start of the archived version of rubric 35 of the classification list, whose content the record states. Art. 5.35.1.2 is archived in its version from 5 March 2010, so the ban applied earlier with an older version of the list."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-8880ed40-780a-4e85-a44f-5efc8dbb895c

- inputSha256: `4d77e6276042d40e80d0b685413c31512957329a4d6c76132631e10e4cc620ca`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f690caeffafc9e38df7d4dfd (context), flemish-vlarem-ii-1995/p-1e20de527da9e06bf4572687 (cited), flemish-vlarem-ii-1995/p-fa2203a8e7942053626ee5ad (cited), flemish-vlarem-ii-1995/p-f771d7c29977bd6ad86e3028 (context), flemish-vlarem-ii-1995/p-7cf6a7aff8539eb6f486a972 (context), flemish-vlarem-ii-1995/p-3213d60add37bf625fed6ff5 (cited), flemish-vlarem-ii-1995/p-0b8820aec7f0019b8e77124b (context), flemish-vlarem-ii-1995/p-16f0a978c65455df75aa2af3 (context), flemish-vlarem-ii-1995/p-188d8e25c16e6961d869ba1a (cited), flemish-vlarem-ii-1995/p-7f590c72c314921548115c99 (context), flemish-vlarem-ii-1995/p-bd79acb8b16ec50968d6c9bf (context), flemish-vlarem-ii-1995/p-e8b83401d97fa00c81dfe5af (cited), flemish-vlarem-ii-1995/p-a0649d6b6fa10acd6ef4d3a1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b20980a93014b5f8f4fc5fb2 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-54e94804663eee940dbd52ce (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-85f15a1b9dfec46a8858fadb (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-44df85eeb306fe6a877bf2c2 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-80b387df831c6b424da133d3 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-cd6601a53e231a4e6047da7c (context), flemish-permit-government-decree-2015/p-59740c9f67410e84af050ef4 (context), flemish-permit-government-decree-2015/p-6d10800f956e060dda4fbf82 (cited), flemish-permit-government-decree-2015/p-2ad1f47a5dd1d423a942ac5a (context), flemish-permit-government-decree-2015/p-b9a945997945e87050914a05 (context), flemish-permit-government-decree-2015/p-be8f8f533b4e45a3610d7337 (cited), flemish-permit-government-decree-2015/p-7ebf1380a80dfd92b7d97ffd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8880ed40-780a-4e85-a44f-5efc8dbb895c","kind":"prohibition","title":"VLAREM II annex 5.2.4.1, appendix A, points 1.2.9 and 2.4 (permanent storage of waste in a deep underground space such as a salt mine, under the landfill rules for rubrics 2.3.6 and 2.4.4; annex version from 1 August 2006): to protect workers, waste may only be stored in an underground storage that is completely separated from mining activities","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1e20de527da9e06bf4572687","versionStart":"2006-08-01","quote":"Ter bescherming van werknemers mogen afvalstoffen alleen in een ondergrondse opslagplaats worden opgeborgen die volledig is gescheiden van mijnbouwactiviteiten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa2203a8e7942053626ee5ad","versionStart":"2006-08-01","quote":"2.4. Aanvaardbaarheidsvoorwaarden\nAfvalstoffen mogen alleen worden opgeborgen in een ondergrondse opslagplaats die volledig is gescheiden van mijnbouwactiviteiten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3213d60add37bf625fed6ff5","versionStart":"2006-08-01","quote":"BIJLAGE 5.2.4.1. (vanaf 2006-08-01)\nBijlage A\nVEILIGHEIDSBEOORDELING VOOR HET AANVAARDEN VAN AFVAL IN ONDERGRONDSE OPSLAGPLAATSEN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-188d8e25c16e6961d869ba1a","versionStart":"2014-10-04","quote":"Voor het aanvaarden van afvalstoffen in ondergrondse opslagplaatsen dient een veiligheidsbeoordeling van elke specifieke opslagplaats plaats te vinden, zoals deze is gedefinieerd in bijlage 5.2.4.1 bij dit besluit. Aanvaarding van afvalstoffen is alleen toegestaan als ze in overeenstemming zijn met de specifieke veiligheidsbeoordeling."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8b83401d97fa00c81dfe5af","versionStart":"2013-09-20","quote":"De afdeling is van toepassing op de inrichtingen, vermeld in rubriek 2.3.6 en rubriek 2.4.4 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-54e94804663eee940dbd52ce","quote":"Afdeling 5.2.4. [Stortplaatsen van afvalstoffen in of op de bodem]"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-80b387df831c6b424da133d3","versionStart":"2026-12-12","quote":"\"ondergrondse opslag van afvalstoffen\" : een permanente afvalopslagvoorziening in een diepe onderaardse ruimte zoals een zout- of kaliummijn;"},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-6d10800f956e060dda4fbf82","versionId":"1283782","versionStart":"2017-02-23","quote":"- ondergrondse opslag van afvalstoffen : een permanente afvalopslagvoorziening in een diepe onderaardse ruimte zoals een zout- of kaliummijn;"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-be8f8f533b4e45a3610d7337","versionId":"1284577","versionStart":"2017-02-23","quote":"Dit besluit treedt in werking op 23 februari 2017, met uitzondering van :"}],"actor":{"text":"Operator of a permanent deep underground storage for waste (ondergrondse opslagplaats) that falls under the landfill section 5.2.4; the annex does not name the addressee.","evidenceIds":["e3","e4","e5","e7"]},"action":{"text":"Store waste only in an underground storage that is completely separated from mining activities.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The rule is about underground storage of waste as VLAREM II defines it: a permanent waste storage facility in a deep underground space such as a salt or potash mine (art. 1.1.2). A buried container or tank, or temporary storage of waste on a site, is not such a facility.","evidenceIds":["e7"]},{"text":"Section 5.2.4 (landfills), to which art. 5.2.4.1.11 belongs, applies to the installations of rubrics 2.3.6 and 2.4.4 of the classification list (art. 5.2.4.0.1).","evidenceIds":["e5","e6"]},{"text":"Applies to the acceptance of waste in underground storage, which is allowed only in accordance with the site-specific safety assessment defined in annex 5.2.4.1 (art. 5.2.4.1.11).","evidenceIds":["e4"]}],"timing":[{"text":"Annex version from 1 August 2006.","evidenceIds":["e3"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text (flemish-vlarem-ii-1995, SHA-256 1acee144…). Location: annex 5.2.4.1, appendix A ('Veiligheidsbeoordeling voor het aanvaarden van afval in ondergrondse opslagplaatsen'); the passage label 'Art. 5.2.6.10.1 § 3' in the passage index is an extraction artefact. Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows annex 5.2.4.1 in its version from 1 August 2006 and art. 5.2.4.1.11 in its version from 4 October 2014, with the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Actor: the annex does not name the addressee; art. 5.2.4.1.11 makes acceptance of waste in an underground storage depend on the site-specific safety assessment defined in annex 5.2.4.1, so the rule is read as binding whoever accepts waste in an underground storage (its operator). The 'richtlijn afvalstoffen' referred to in point 2.1 is not archived.","LR5 improvement 2026-12-25: split from lk-1e20de52-7da9-406b-a457-2687c9e62d0c: point 1.2.9 of appendix A holds two rules with different objects, the separation of the storage from mining activities (repeated in point 2.4) and the refusal of waste harmful to human health (see point 2.1 h)); this record states the separation. The acceptance ban is lk-18acbe6f-bf44-40eb-be35-50c557dffd72. Quotations re-checked against the archived Codex text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e20de52-7da9-406b-a457-2687c9e62d0c","evidenceIds":["e1"],"note":"Atomic successor: annex 5.2.4.1, appendix A, point 1.2.9, first sentence, with point 2.4 (separation from mining activities)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e4","e5","e8","e9"],"note":"Later than strictly necessary. The annex is archived in its version from 1 August 2006, art. 5.2.4.0.1 from 20 September 2013 and art. 5.2.4.1.11 from 4 October 2014. The youngest part is the definition of underground storage in art. 1.1.2, which art. 165 of the Flemish government decree of 27 November 2015 added from 23 February 2017; the version of art. 1.1.2 from 12 December 2026 repeats it. The rule itself applied earlier, without that definition."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d0e95208-351f-439d-95fc-994af5bd74d0

- inputSha256: `3595e2c128af05ea466ad284c55067f6f224aba08b6fd66fb7a822c791b710b3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (context), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (cited), flemish-vlarem-ii-1995/p-50a3b23eef18fac2d3379951 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-1995/p-9d87b1d3bdb3d85ebd6f1ecc (context), flemish-vlarem-ii-1995/p-b006366cb1108faae43652c3 (cited), flemish-vlarem-ii-1995/p-f23aefc5662f85a6e11b0703 (context), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (cited), flemish-vlarem-ii-1995/p-650ac53b0a3540498512d5d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d0e95208-351f-439d-95fc-994af5bd74d0","kind":"obligation","title":"VLAREM II annex 5.53.1, chapter 4, point 4, first and second sentences (geotechnical borings for ground-stability investigation, version from 1 October 2019): in principle all borings for the ground investigation are sealed, unless the contract documents state otherwise; in those special cases the contract documents specify which borings must be sealed and which not. The separate sealing duties in arts. 5.55.1.2 and 6.9.1.2 have no exception for contract documents","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"4. In principe worden alle boringen ten behoeve van het grondonderzoek afgedicht, tenzij anders vermeld in de opdrachtdocumenten. In deze bijzondere gevallen wordt gespecificeerd welke boringen moeten worden afgedicht en welke niet."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen.\nHet is verboden verschillende watervoerende lagen met elkaar in verbinding te brengen. Inzonderheid worden er ter hoogte van de scheidende lagen kleistoppen geplaatst of wordt de ruimte ter hoogte van scheidende lagen gecementeerd."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06e50ffb12389ad913b211ba","versionStart":"2010-03-05","quote":"Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen. Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat. Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b006366cb1108faae43652c3","versionStart":"2012-03-31","quote":"Dit hoofdstuk is van toepassing op de inrichtingen, vermeld in rubriek 55 van de indelingslijst."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"ART. 5.55.1.2. (vanaf 2024-10-06)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"ART. 6.9.1.1. (vanaf 2024-10-06)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"(Zie BVR 16 mei 2014, B.S. 24 september 2014, art. 568, I: 4 oktober 2014)"}],"actor":{"text":"Whoever carries out a geotechnical boring for the investigation of ground stability. The point is worded passively and does not name the responsible person; point 1 of chapter 4 requires a drilling company recognised under VLAREL (lk-13ad73d3-237a-4805-87bd-f5a3e969304b).","evidenceIds":["e1","e5"]},"action":{"text":"Seals all borings made for the ground investigation, unless the contract documents state otherwise.","evidenceIds":["e5"]},"conditions":[{"text":"Applies to geotechnical borings for the investigation of ground stability (annex 5.53.1, chapter 4).","evidenceIds":["e1","e2"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e3","e4"]},{"text":"Whatever the contract documents say, the articles of VLAREM II have their own duties: the borehole is sealed at the top, different aquifers may not be connected, and clay plugs are placed or the space is cemented at the separating layers. Art. 5.55.1.2, second and third paragraphs, applies to classified borings of rubric 55; art. 6.9.1.2 to non-classified borings. Neither article has an exception for contract documents.","evidenceIds":["e6","e7","e8","e9"]}],"exceptions":[{"text":"Where the contract documents state otherwise, they specify which borings must be sealed and which not. This exception is part of point 4 of the annex and applies only to the sealing rule of that point.","evidenceIds":["e5"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 4 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","Chapter 4 also requires execution in accordance with ISO 22475-1:2006, ISO/TS 22475-2:2006 and chapter 22 of standard specification SB260; these documents are not archived and were not read.","Other requirements of chapter 4: point 1 in lk-13ad73d3-237a-4805-87bd-f5a3e969304b and lk-17203221-bdae-40c2-9801-5a1115038f3b, point 5 in lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, point 6 in lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573 and lk-98d52685-15c2-439f-ae59-63b42699ae2f; points 2 to 4 in lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-d0e95208-351f-439d-95fc-994af5bd74d0 and lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd.","The text does not define 'afdichten' or say how sealing relates to the backfilling of the third and fourth sentences of point 4 (lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd).","The duties of the articles themselves are in lk-a55c7762-1ac6-4b5e-aa1d-d657f85d502c (sealing at the top, rubric 55), lk-a68ef47a-b686-4444-8550-3d3484e6b414 (sealing at the top, non-classified), lk-b397b9ff-85b6-4a1e-ac1e-5ce9c88a558f (no connection of aquifers, non-classified) and lk-52f0c7f1-9955-4fc7-9b24-14893652ffce (clay plugs or cementing, non-classified).","LR5 improvement 2026-12-25: split from the compound record lk-71ca146c-b2fa-4d7f-8918-9f212466083d, which joined points 2, 3 and 4 of annex 5.53.1, chapter 4; this record states point 4, first and second sentences (sealing of borings unless the contract documents state otherwise). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-71ca146c-b2fa-4d7f-8918-9f212466083d","evidenceIds":["e5"],"note":"Atomic successor: annex 5.53.1, chapter 4, point 4, first and second sentences (sealing of borings unless the contract documents state otherwise)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-06","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"],"note":"Later than strictly necessary. The date is the start of the archived versions of arts. 5.55.1.2 and 6.9.1.1 of VLAREM II, which make annex 5.53.1 binding. Art. 568 of the Flemish government decree of 16 May 2014 added chapter 4 to the annex from 4 October 2014, with the same words on this point; the annex version from 1 October 2019, named in the title, did not change them. The rule therefore applied before 6 October 2024, but the earlier full texts of the two articles were not compared. The quoted version of art. 6.9.1.2 starts on 5 March 2010."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000093

- inputSha256: `f06b0e3375ba90cb5ee915f4a01bd0fc4512e945b7d4dda7db013738b39e7d34`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-cb3965d2587a8cf8956257ce (context), flemish-vlarem-ii-1995/p-8d8861b4192ed970de25f680 (cited), flemish-vlarem-ii-1995/p-18cca76a7c99a674a506c81a (context), flemish-vlarem-ii-1995/p-ec718c9d382f09908aa7bc09 (context), flemish-vlarem-ii-1995/p-04e964ed44b76d1633b1ccc7 (cited), flemish-vlarem-ii-1995/p-929c3aa338d66ace8bd0ab40 (context), flemish-vlarem-ii-1995/p-36df91771ce7a484b7fbf967 (context), flemish-vlarem-ii-1995/p-c22bfef0fdf44b7b2bc28810 (cited), flemish-vlarem-ii-1995/p-a42ae3e5363947e3a22ed46e (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-b69f0973f014722afc544290 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-d5e59bf2a03207531bb665cd (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-bd9af1cbf3fc370db79d4971 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-901b41f6b84edeb491439480 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-812219583f2428af58a8c13f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-0d064603e84b9553288ef3c5 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-9e467cd7d429f6aad763c78b (context), flemish-vlarem-ii-1995/p-1587211e3bc08e95ea1b1d77 (context), flemish-vlarem-ii-1995/p-2a0a5d3e4559a080f3aa57ff (cited), flemish-vlarem-ii-1995/p-39a798b31ca30ffbddd8bd64 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000093","kind":"obligation","title":"VLAREM II art. 5.16.7.2 (section 5.16.7: natural-gas dispensing units not accessible to the public, 'home compressors', up to 20 Nm³/hour, subrubric 16.9, c)): the unit is installed so that it causes no nuisance to the gas supplier or other gas users, no damage to the indoor pipe, no adverse effect on other connected appliances, no noise or vibration in the indoor pipe, and has an inlet-side device that switches off and locks it on low upstream pressure","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d8861b4192ed970de25f680","quote":"De aflevereenheid moet zo zijn geïn­stalleerd dat:\n1° geen hinder wordt veroorzaakt aan het gasleveren­de bedrijf of andere gebruikers van aardgas;\n2° geen schade aan de binnenleiding wordt veroor­zaakt;\n3° de goede werking van andere toestellen, die op de binnenleiding zijn aangesloten, niet nadelig wordt be­nvloed;\n4° geen geluiden of trillingen in de binnenleiding ont­staan.\n5° deze inlaatzijdig is voorzien van een inrichting, die automatisch de eenheid uitschakelt en vergrendelt, zodra de druk in het leidinggedeelte voor de eenheid beneden een aanvaardbaar minimum daalt. (ing. B.V.R. 19 januari 1999, art. 148, I: 1 mei 1999)]"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-04e964ed44b76d1633b1ccc7","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen ingedeeld in sub-rubriek 16.9, c) van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c22bfef0fdf44b7b2bc28810","quote":"[Afdeling 5.16.7. Niet voor publiek toegankelijke aardgasaflevereenheden (\"home compressors\") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet (verv. BVR 16 mei 2014, art. 240, I: 4 oktober 2014)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-1da3ef29fe149a95025b832b","versionId":"1553166","versionStart":"2026-11-03","quote":"niet voor publiek toegankelijke aardgasaflevereenheden (\"homecompressors\") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-bd9af1cbf3fc370db79d4971","versionStart":"2026-12-12","quote":"2° aardgasaflevereenheden (homecompressors) : de traagvullende inrichtingen voor de bevoorrading van motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas, zonder aardgasopslag, bestaande uit één compressor en een of meer afleverslangen;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-0d064603e84b9553288ef3c5","quote":"5.16.7.2. (... - ...)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2a0a5d3e4559a080f3aa57ff","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"2° aardgasaflevereenheden (homecompressors) : de traagvullende inrichtingen voor de bevoorrading van motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas, zonder aardgasopslag, bestaande uit één compressor en een of meer afleverslangen;"}],"actor":{"text":"Operator of a natural-gas dispensing unit (home compressor) that is not accessible to the public, classified in subrubric 16.9, c). The article names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2","e4"]},"action":{"text":"Install the dispensing unit so that: 1° it causes no nuisance to the gas supply company or other users of natural gas; 2° it causes no damage to the indoor pipe (binnenleiding); 3° the proper working of other appliances connected to the indoor pipe is not adversely affected; 4° no noise or vibrations arise in the indoor pipe; 5° it is fitted on the inlet side with a device that automatically switches off and locks the unit as soon as the pressure in the pipe section upstream of the unit falls below an acceptable minimum.","evidenceIds":["e1"]},"conditions":[{"text":"Section 5.16.7 applies to the installations classified in subrubric 16.9, c) (art. 5.16.7.1): natural-gas dispensing units not accessible to the public ('home compressors') with a total capacity of up to and including 20 Nm³/hour intake-side flow (section heading as replaced from 4 October 2014; annex 1, version from 3 November 2026).","evidenceIds":["e2","e3","e4"]},{"text":"A natural-gas dispensing unit (home compressor) is defined as a slow-filling installation for supplying motor vehicles with compressed natural gas or biogas upgraded to natural-gas quality, without gas storage, consisting of one compressor and one or more dispensing hoses (art. 1.1.2, definitions for chapter 5.16).","evidenceIds":["e5"]}],"timing":[{"text":"The archived Codex lists art. 5.16.7.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e6"]},{"text":"Point 5° carries the annotation that it was inserted by the Flemish government decree of 19 January 1999, art. 148, in force from 1 May 1999. The other points carry no date.","evidenceIds":["e1"]}],"quantities":[{"text":"Capacity: up to and including 20 Nm³/hour intake-side flow (subrubric 16.9, c)).","evidenceIds":["e3","e4"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.16.7.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Public natural-gas stations and other installations of subrubrics 16.9, d) and e) are outside section 5.16.7; the archived table of contents places them in section 5.16.8, which was not read for this record.","The 'acceptable minimum' pressure of point 5° is not quantified in the article. The other articles of section 5.16.7 (arts. 5.16.7.3 to 5.16.7.9) are not covered by this record.","LR5 improvement 2026-12-25: actor and condition limited to section 5.16.7 (subrubric 16.9, c), home compressors up to 20 Nm³/hour), the five points listed separately, the definition and the dating of point 5° added.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4","e7"],"note":"Later than strictly necessary. The Codex prints art. 5.16.7.2 without a start date; point 5° applies from 1 May 1999 according to its amendment note. The date is that of the archived version of subrubric 16.9, c), which sets the scope. The definition of home compressors has the same words in the archived version from 3 November 2026 as in the quoted version from 12 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26

- inputSha256: `ae5108c00cc0c063e325d1a16a6fefc962dceaf23add51ffbfef5daff407001e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ba729b31cbce6eb359a17988 (context), flemish-vlarem-ii-1995/p-71a5cd3ca7099c51655d3138 (cited), flemish-vlarem-ii-1995/p-1a672e2bbb41219d98cbca47 (context), flemish-vlarem-ii-1995/p-04e964ed44b76d1633b1ccc7 (context), flemish-vlarem-ii-1995/p-929c3aa338d66ace8bd0ab40 (cited), flemish-vlarem-ii-1995/p-ee3b80a37c4f180be215d694 (context), flemish-vlarem-ii-1995/p-8a87e0241849467e448025d1 (context), flemish-vlarem-ii-1995/p-0e0912bfc8d1741787f1c3f8 (cited), flemish-vlarem-ii-1995/p-578a328530a4fb7c2e73f333 (context), flemish-vlarem-ii-1995/p-45b46d5a85ac988b6f72dd25 (context), flemish-vlarem-ii-1995/p-2c3d182c7d48797db010244a (cited), flemish-vlarem-ii-1995/p-a6e75c48388c77d26a7cede4 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995/p-edef6a60f6b88f6b416fff8a (context), flemish-vlarem-ii-1995/p-96140621710067d00ca0a8dd (cited), flemish-vlarem-ii-1995/p-262808132d8c877f99e19a36 (context), flemish-vlarem-ii-1995/p-b4dbfe22fa7a2198b2b48bf1 (context), flemish-vlarem-ii-1995/p-37bd316972335af936c808b0 (cited), flemish-vlarem-ii-1995/p-ab56b748e24d114362314115 (cited), flemish-vlarem-ii-1995/p-bc87d190ff4073343abfa7d3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26","kind":"prohibition","title":"VLAREM II art. 5.19.2.2.3 (Part 5, chapter 5.19 wood, subsection 5.19.2.2: wood-impregnation installations of classified installations that treat by immersion in liquids at atmospheric pressure, version from 7 September 2009): when carbolineum or creosote is used as wood preservative, soaking or dipping at atmospheric pressure is prohibited; not for wood processing linked to actual construction or demolition works, which rubric 19 leaves unclassified","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71a5cd3ca7099c51655d3138","versionStart":"2009-09-07","quote":"Bij het gebruik van carbolineum of creosoot als houtverduurzamingsproduct is drenken of dompelen bij atmosferische druk verboden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-929c3aa338d66ace8bd0ab40","quote":"De bepalingen van deze subafdeling zijn van toepassing op de houtdrenkingsinstallaties waarbij de behandeling bestaat in het indompelen in vloeistoffen bij atmosferische druk."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e0912bfc8d1741787f1c3f8","quote":"Subafdeling 5.19.2.2. Indompeling in vloeistoffen bij atmosferische druk"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e0912bfc8d1741787f1c3f8","quote":"HOOFDSTUK 5.19. HOUT"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2c3d182c7d48797db010244a","versionStart":"2012-03-31","quote":"§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in rubriek 19."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96140621710067d00ca0a8dd","quote":"DEEL 5 SECTORALE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37bd316972335af936c808b0","versionStart":"2026-11-03","quote":"Uitzondering: Het verwerken van hout, houtschors, riet, vlas, stro of soortgelijke producten, gekoppeld aan de uitvoering van eigenlijke bouw- of sloopwerken, is niet in deze rubriek ingedeeld."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab56b748e24d114362314115","versionStart":"2026-11-03","quote":"19.4. | inrichtingen voor het chemisch behandelen van hout en soortgelijke producten:"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab56b748e24d114362314115","versionStart":"2026-11-03","quote":"2° | andere installaties voor houtverduurzaming | 2"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71a5cd3ca7099c51655d3138","versionStart":"2009-09-07","quote":"ART. 5.19.2.2.3. (vanaf 2009-09-07)"}],"actor":{"text":"Operator of a classified installation with a wood-impregnation installation that treats wood by immersion in liquids at atmospheric pressure (subsection 5.19.2.2, art. 5.19.2.2.1).","evidenceIds":["e1","e2","e6"]},"action":{"text":"Does not soak or dip wood at atmospheric pressure when carbolineum or creosote is used as wood preservative.","evidenceIds":["e1"]},"conditions":[{"text":"Use of carbolineum or creosote as wood preservative.","evidenceIds":["e1"]},{"text":"Subsection 5.19.2.2 applies to wood-impregnation installations whose treatment consists of immersion in liquids at atmospheric pressure (art. 5.19.2.2.1); it is part of chapter 5.19 (wood), whose general section 5.19.1 applies to installations of rubric 19 (art. 5.19.1.1, § 1). Rubric 19.4 classifies installations for the chemical treatment of wood; wood-preservation installations outside its other subrubrics are in class 2, with no lower limit (annex 1, version from 3 November 2026).","evidenceIds":["e2","e3","e4","e5","e9","e10"]},{"text":"Part 5 sets sectoral environmental conditions for classified installations; Parts 3, 4 and 5 apply to classified installations or activities (art. 3.1.1, § 1). Outside a classified installation this article does not apply; other rules that may restrict creosote were not researched.","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"Rubric 19 does not classify the processing of wood that is linked to carrying out actual construction or demolition works (\"eigenlijke bouw- of sloopwerken\"). This article therefore does not cover such work, for example on a construction site. That does not mean that creosote may be used there.","evidenceIds":["e8","e5","e6"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144...); the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the same wording of art. 5.19.2.2.3. The authentic Belgian Official Gazette text was not checked.","Related rule, not stated here: art. 5.19.2.1.2 (subsection 5.19.2.1, common provisions for the chemical treatment of wood, version from 3 September 2022) requires, when creosote oil is used as wood preservative, preventive measures limiting emissions to a level not higher than with WEI type C (creosote class C under EN 13991), substantiated by a report of a recognised MER expert in the air discipline kept available for the supervising authority.","EU and federal product rules on creosote (biocidal products, REACH restrictions) are not archived here and were not researched; whether creosote may be used at all is unknown from this record.","The text does not say when processing is \"linked\" to construction or demolition works. A permanent workshop of a construction company is not clearly covered by the exception.","LR5 improvement 2026-12-25: title, actor and conditions now state the subsection 5.19.2.2 scope (art. 5.19.2.2.1) and the Part 5 classified-installation scope (art. 3.1.1, § 1); art. 5.19.2.1.2 is named as a related rule.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e8","e9","e10","e1","e2","e3","e4","e5","e6","e7","e11"],"note":"Later than strictly necessary. Latest start among the quoted parts: rubric 19 of the classification list, with the exception for construction and demolition works, is archived in the version from 3 November 2026. The ban in art. 5.19.2.2.3 starts on 7 September 2009."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000012

- inputSha256: `94e6b4d7f84d2f4e6a227ef5067936d72abf63f7e0b7e335ea8a20ee2eded2e3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d0f8751ab16284b58f536996 (cited), flemish-vlarem-ii-1995/p-dd4ee618825e515070a40fb4 (cited), flemish-vlarem-ii-1995/p-f53d399332bc46ddc64a3cc9 (context), flemish-vlarem-ii-1995/p-1f3aa5cf59605956421f68a5 (context), flemish-vlarem-ii-1995/p-4889078d61a81e4103043f63 (cited), flemish-vlarem-ii-1995/p-bd79acb8b16ec50968d6c9bf (context), flemish-vlarem-ii-1995/p-e8b83401d97fa00c81dfe5af (cited), flemish-vlarem-ii-1995/p-a0649d6b6fa10acd6ef4d3a1 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-ad806de9b3d556aa9cc9dd4a (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-4bc47cd66237cba60e49a3bd (context), flemish-vlarem-ii-1995/p-dd80d0b977ea1a66a5b73c85 (context), flemish-vlarem-ii-1995/p-e4b39dd5f777c1d214d91bc8 (cited), flemish-vlarem-ii-1995/p-6518232bcec7a36ed158dfcb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000012","kind":"obligation","title":"VLAREM II art. 5.2.4.3.4 §§ 2-3 (category 3 landfills): in accordance with the approved design plan, the preparatory groundworks are carried out as the first of the preparatory infrastructure works, comprising clearing, levelling, profiling and compacting the site in accordance with the approved work plan, under the supervision of an expert accepted by the supervising authority who attests their conformity in a report","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dd4ee618825e515070a40fb4","quote":"§ 3. De voorbereidende grondwerken omvatten het opkuisen, het nivelleren, profileren en het verdichten van het terrein overeenkomstig het goedgekeurde werkplan. (verv. B.V.R. 13 juli 2001, art. 13, I: 16 juli 2001) ]"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4889078d61a81e4103043f63","quote":"[§ 1. Overeenkomstig de resultaten van de hydrogeologische studie en de stabiliteitsstudie wordt voor categorie 3 stortplaatsen, voor de aanvang van de inrichting van de stortplaats een inrichtingsplan opgesteld door een een door de toezichthoudende overheid aanvaarde deskundige en ter goedkeuring voorgelegd aan de toezichthoudende overheid."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0f8751ab16284b58f536996","quote":"§ 2. Overeenkomstig het goedgekeurde inrichtingsplan worden achtereenvolgens de volgende voorbereidende infrastructuurwerken uitgevoerd:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0f8751ab16284b58f536996","quote":"1. voorbereidende grondwerken;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0f8751ab16284b58f536996","quote":"De uitvoering van de verschillende werken gebeurt onder toezicht van een een door de toezichthoudende overheid aanvaarde deskundige. Deze deskundige stelt na afloop een rapport op waarin hij de conformiteit van de uitgevoerde werken aan het goedgekeurde inrichtingsplan attesteert. Dit rapport wordt bezorgd aan de toezichthoudende overheid."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8b83401d97fa00c81dfe5af","versionStart":"2013-09-20","quote":"De afdeling is van toepassing op de inrichtingen, vermeld in rubriek 2.3.6 en rubriek 2.4.4 van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-ad806de9b3d556aa9cc9dd4a","versionId":"1553162","versionStart":"2026-11-03","quote":"categorie 3: stortplaats voor inerte afvalstoffen"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-ad806de9b3d556aa9cc9dd4a","versionId":"1553162","versionStart":"2026-11-03","quote":"Het rechtstreeks terugstorten op de plaats van ontginning, van materialen of stoffen in hun natuurlijke staat, voor zover ze afkomstig zijn van geologische afzettingen die tot het tertiare of het kwartaire tijdperk behoren (zand-, klei-, leem-, mergel- en grindafzettingen) is geen stortactiviteit."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4b39dd5f777c1d214d91bc8","versionStart":"2017-02-23","quote":"Voor de stortplaatsen, vergund vóór 16 juli 2001 gelden de volgende overgangsbepalingen:\n1. De voorwaarden inzake inrichting en infrastructuur zijn van kracht voor die stortplaatsen of die gedeelten van de stortplaatsen die worden ingericht na 16 juli 2001."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4b39dd5f777c1d214d91bc8","versionStart":"2017-02-23","quote":"ART. 5.2.4.0.3. (vanaf 2017-02-23)"}],"actor":{"text":"Operator of a category 3 landfill (landfill for inert waste) of section 5.2.4 (art. 5.2.4.0.1). §§ 2 and 3 are worded passively and name no party; that the works fall on the operator is a reading, not a statement of the text.","evidenceIds":["e2","e3","e6"]},"action":{"text":"As the first of the preparatory infrastructure works carried out in order under the approved design plan (inrichtingsplan), carries out the preparatory groundworks, which comprise clearing, levelling, profiling and compacting the site in accordance with the approved work plan (werkplan), under the supervision of an expert accepted by the supervising authority; that expert afterwards draws up a report attesting the conformity of the works with the approved design plan, which is sent to the supervising authority.","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"Category 3 landfill: art. 5.2.4.3.4 § 1 concerns category 3 landfills, for which a design plan drawn up by an accepted expert is submitted for approval to the supervising authority before the landfill is laid out.","evidenceIds":["e2"]},{"text":"Section 5.2.4 applies to installations of rubrics 2.3.6 and 2.4.4 of the classification list (art. 5.2.4.0.1, version from 20 September 2013); in rubric 2.3.6 (annex 1, version from 3 November 2026), category 3 is the landfill for inert waste.","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"Direct return, at the place of extraction, of materials or substances in their natural state is not landfilling, as far as they come from geological deposits of the Tertiary or Quaternary period (sand, clay, loam, marl and gravel deposits) (annex 1, rubric 2.3.6, version from 3 November 2026).","evidenceIds":["e8"]},{"text":"Landfills permitted before 16 July 2001: the conditions on layout and infrastructure apply only to the landfills, or the parts of them, that are laid out after 16 July 2001 (art. 5.2.4.0.3, point 2, version from 23 February 2017).","evidenceIds":["e9","e10"]}],"limitations":["Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), where art. 5.2.4.3.4 carries no version date and its text was replaced by the decree of 13 July 2001; the archived Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, p-b47a1b9ec16843eac83b8d44) has the same text, listed without dates ('... - ...'). The Belgian Official Gazette text was not compared.","Category 1 and 2 landfills have their own groundwork rule in art. 5.2.4.3.3 § 3 (version from 23 February 2017, p-0ce1e44d660912ead0f3a75b), without the reference to the approved work plan; it is not part of this record. The other works of § 2 (closing layer, landfill dykes) and the definitive approval in the report of art. 5.2.4.3.1 § 2 are not restated here.","§ 3 refers to the approved 'werkplan' while § 2 refers to the approved 'inrichtingsplan'; the text does not explain the difference.","Research proposition only; empty arrays do not establish the absence of conditions or exceptions. Permit conditions may add to or deviate from these rules and were not read. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e7","e8","e6","e1","e10"],"note":"Latest start among the quoted parts: rubric 2.3.6 of the classification list (annex 1 of VLAREM II) is archived in its version from 3 November 2026. Later than strictly necessary: the text of art. 5.2.4.3.4 was replaced by the decree of 13 July 2001, with 16 July 2001 as the start printed in the Codex marker; the scope article 5.2.4.0.1 stands in its version from 20 September 2013 and the transitional article 5.2.4.0.3 in that from 23 February 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f

- inputSha256: `9ba88fc26aeeaa83c7cbf7317a540ac539a4e68856049bea157e44d6ff67c72a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e2bda0b5ecc44a133874b14b (context), flemish-vlarem-ii-1995/p-6c5e2a5a45a94fd15d9c439f (cited), flemish-vlarem-ii-1995/p-947e30ebf4b0082cb93a782a (context), flemish-vlarem-ii-1995/p-67fbec7900d5186c672d2cd9 (context), flemish-vlarem-ii-1995/p-16a809f212b3d35a4fe16c72 (cited), flemish-vlarem-ii-1995/p-955c4ae9f76315cbd948e178 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-4bc47cd66237cba60e49a3bd (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-f37a045ffd60f80f30ffa8c5 (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-1ecd083a4a2928bc193ca3b2 (context), flemish-vlarem-ii-1995/p-73e99e509109228d03df1c06 (context), flemish-vlarem-ii-1995/p-3fd39da858d4c052495ee8b5 (cited), flemish-vlarem-ii-1995/p-fb07b75d63add8055124b2e7 (cited), flemish-vlarem-ii-1995/p-7cf6a7aff8539eb6f486a972 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f","kind":"obligation","title":"VLAREM II art. 5.2.6.1.1 (section 5.2.6, installations of rubric 2.3.11 collecting or depositing extractive waste): the necessary measures are taken so that extractive waste is managed without danger to human health and without processes or methods that could harm the environment, and to prohibit the abandonment and the uncontrolled discharge or disposal of extractive waste","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6c5e2a5a45a94fd15d9c439f","versionStart":"2008-08-25","quote":"De nodige maatregelen moeten worden getroffen opdat winningsafval wordt beheerd zonder gevaar voor de menselijke gezondheid en zonder dat procédés of methoden worden aangewend die het milieu kunnen schaden, en met name zonder risico voor water, lucht, bodem, fauna en flora, zonder geluids- of stankhinder te veroorzaken, en zonder schade te berokkenen aan het landschap of aan waardevolle gebieden. De nodige maatregelen moeten ook worden genomen om het onbeheerd achterlaten of het ongecontroleerd lozen of verwijderen van winningsafval te verbieden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16a809f212b3d35a4fe16c72","versionStart":"2008-08-25","quote":"§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in rubriek 2.3.11 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"Het verzamelen of storten van winningsafval op een terrein, ongeacht of dat afval zich in vaste vorm, in een oplossing, in een suspensie, of in vloeibare toestand bevindt, gedurende de volgende termijnen:"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | a) | | geen termijn voor afvalvoorzieningen van categorie A en voorzieningen voor in het afvalbeheersplan als gevaarlijk gekarakteriseerd afval | | | | | 1 | G,M,N,O | B | M2 | A"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | b) | | een termijn van meer dan zes maanden voor voorzieningen voor gevaarlijk afval dat onverwacht wordt gegenereerd | | | | | 1 | G,M,N,O | B | M2 | A"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | c) | | een termijn van meer dan één jaar voor voorzieningen voor niet-gevaarlijk niet-inert afval | | | | | 2 | G,M,N,O"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | d) | | een termijn van meer dan drie jaar voor voorzieningen voor niet-gevaarlijk afval uit prospectie, afval uit de winning, de behandeling en de opslag van turf en inert afval | | | | | 2 | G,M,N,O"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | uitzondering: Het volgende valt niet onder subrubriek 2.3.11:"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 1° | | afval dat wordt gegenereerd door de prospectie, winning en behandeling van mineralen en de exploitatie van groeven, maar dat niet rechtstreeks afkomstig is van die activiteiten"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 2° | | afval dat afkomstig is van de offshoreprospectie, -winning en behandeling van mineralen"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 3° | | de volgende handelingen voor zover ze niet verboden zijn en als ze vergund zijn, overeenkomstig dit besluit:"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 3° | | a) | | | injectie van water dat stoffen bevat ingevolge exploratie- en winningsactiviteiten van koolwaterstoffen of mijnbouw, en injectie van water om technische redenen, in geologische formaties waaruit koolwaterstoffen of andere stoffen zijn gewonnen, of in geologische formaties die van nature blijvend ongeschikt zijn voor andere doeleinden. Dergelijke injecties mogen geen andere stoffen bevatten dan die welke het gevolg zijn van de hierboven vermelde activiteiten"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 3° | | b) | | | herinjectie van uit mijnen en steengroeven gepompt grondwater of met civieltechnische bouw- of onderhoudswerkzaamheden geassocieerd grondwater"},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 4° | | niet-verontreinigde bodem en niet-commercialiseerbare fracties oppervlaktedelfstoffen"},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"maar met uitzondering van uitgravingen waarin afval wordt teruggeplaatst na extractie van het mineraal met het oog op rehabilitatie- en bouwdoeleinden."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fd39da858d4c052495ee8b5","versionStart":"2008-08-25","quote":"§ 1. Een afvalvoorziening waaraan een vergunning is verleend of die al in bedrijf is op 1 mei 2008, moet uiterlijk op 1 mei 2012 aan de bepalingen van deze afdeling voldoen, behalve de afvalvoorzieningen, vermeld in artikel 5.2.6.8.1, § 1, die uiterlijk op 1 mei 2014 aan de bepalingen van deze afdeling moeten voldoen, en de voorzieningen, vermeld in artikel 5.2.6.7.1, § 4, die binnen de daar aangegeven termijnen aan de bepalingen van deze afdeling moeten voldoen."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb07b75d63add8055124b2e7","versionStart":"2008-08-25","quote":"§ 2. § 1 is niet van toepassing op afvalvoorzieningen die op 1 mei 2008 gesloten zijn."}],"actor":{"text":"Operator of an installation of rubric 2.3.11 of the classification list, to which section 5.2.6 applies (art. 5.2.6.0.1 § 1). The article is worded passively ('De nodige maatregelen moeten worden getroffen') and names no party.","evidenceIds":["e1","e2"]},"action":{"text":"Takes the necessary measures so that extractive waste is managed without danger to human health and without using processes or methods that could harm the environment, in particular without risk to water, air, soil, fauna and flora, without causing noise or odour nuisance and without damaging the landscape or valuable areas; also takes the necessary measures to prohibit the abandonment and the uncontrolled discharge or disposal of extractive waste.","evidenceIds":["e1"]},"conditions":[{"text":"The installation falls under rubric 2.3.11 of the classification list (art. 5.2.6.0.1 § 1): collecting or depositing extractive waste on a site for the periods of the rubric (annex 1, version from 3 November 2026). There is no minimum period for category A facilities and for facilities for waste that the waste management plan characterises as hazardous. The period is more than six months for hazardous waste that is generated unexpectedly, more than one year for non-hazardous non-inert waste, and more than three years for non-hazardous prospecting waste, waste from the extraction, treatment and storage of peat, and inert waste.","evidenceIds":["e2","e3","e4","e5","e6","e7"]}],"exceptions":[{"text":"Not under rubric 2.3.11: 1° waste generated by prospecting, extracting and treating minerals and working quarries that does not come directly from those activities; 2° waste from offshore prospecting, extraction and treatment; 3° as far as not prohibited and if permitted, certain injections of water into geological formations, and re-injection of groundwater pumped from mines and quarries or associated with civil engineering construction or maintenance works; 4° unpolluted soil and non-marketable fractions of surface minerals. Excavation voids in which waste is put back after extraction for rehabilitation and construction purposes are not among the facilities either (annex 1, version from 3 November 2026).","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15"]},{"text":"Transition (art. 5.2.6.10.1 §§ 1 and 2): a facility that was permitted or already operating on 1 May 2008 had to comply with the section by 1 May 2012, a facility of art. 5.2.6.8.1 § 1 by 1 May 2014 and a facility of art. 5.2.6.7.1 § 4 within the periods set there. The dates of 2012 and 2014 have passed. § 1 does not apply to facilities that were closed on 1 May 2008; the text does not say whether the section otherwise applies to them.","evidenceIds":["e16","e17"]}],"limitations":["Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), version from 25 August 2008. The archived Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, p-a8a22a22b85641ae2b2e1a99) shows the same text and lists that version as current ('25/08/2008 - ...'). The Belgian Official Gazette text was not compared.","Art. 5.2.6.0.1 § 2 and the transitional art. 5.2.6.10.1 § 3 do not list art. 5.2.6.1.1 among the provisions they disapply, so this general duty is not set aside by them for inert waste, peat waste or facilities closed by 31 December 2010.","Actor may be implicit: the article names no party.","Research proposition only; empty arrays do not establish the absence of conditions or exceptions. Permit conditions may add to or deviate from these rules and were not read. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3","e1","e2"],"note":"Latest start among the quoted parts: rubric 2.3.11 of the classification list (annex 1 of VLAREM II) is archived in its version from 3 November 2026. Later than strictly necessary: arts. 5.2.6.1.1, 5.2.6.0.1 and 5.2.6.10.1 stand in their versions from 25 August 2008."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11

- inputSha256: `da4adeae08ed939530c64b4c1cb1921644a46735211db2ec6e5a64554eaef4f3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-88d50218094b45b687def22d (context), flemish-vlarem-ii-1995/p-6d7defa094e03fc58186a852 (cited), flemish-vlarem-ii-1995/p-39a18eb7bd0d77dfff9e370c (context), flemish-vlarem-ii-1995/p-67fbec7900d5186c672d2cd9 (context), flemish-vlarem-ii-1995/p-16a809f212b3d35a4fe16c72 (cited), flemish-vlarem-ii-1995/p-955c4ae9f76315cbd948e178 (cited), flemish-vlarem-ii-1995/p-1991621b8bbbadb164d30096 (context), flemish-vlarem-ii-1995/p-06bc6914fb616f546c4d46ce (cited), flemish-vlarem-ii-1995/p-977d0bb92564b6a656f2c82c (context), flemish-vlarem-ii-1995/p-e2bda0b5ecc44a133874b14b (cited), flemish-vlarem-ii-1995/p-fb07b75d63add8055124b2e7 (cited), flemish-vlarem-ii-1995/p-7cf6a7aff8539eb6f486a972 (cited), flemish-vlarem-ii-1995/p-3213d60add37bf625fed6ff5 (context), flemish-vlarem-ii-1995/p-6c5e2a5a45a94fd15d9c439f (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-4bc47cd66237cba60e49a3bd (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-f37a045ffd60f80f30ffa8c5 (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-1ecd083a4a2928bc193ca3b2 (context), flemish-vlarem-ii-1995/p-73e99e509109228d03df1c06 (context), flemish-vlarem-ii-1995/p-3fd39da858d4c052495ee8b5 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11","kind":"obligation","title":"VLAREM II art. 5.2.6.8.1 § 4 (section 5.2.6, extractive waste facilities of rubric 2.3.11): the amount of the financial security provided in favour of OVAM is adjusted periodically according to each rehabilitation work to be carried out on the land affected by the waste facility, as described in the waste management plan drawn up under subsection 5.2.6.2 and required by the permit; not for inert waste, peat waste or non-hazardous non-inert waste unless deposited in a category A facility, nor for facilities closed under the transitional rule of art. 5.2.6.10.1 § 3","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d7defa094e03fc58186a852","versionStart":"2008-08-25","quote":"§ 4. De omvang van de garantie wordt periodiek aangepast, afhankelijk van elke rehabilitatiewerkzaamheid die op het door de afvalvoorziening aangetaste terrein moet worden uitgevoerd, zoals beschreven in het afvalbeheersplan, opgesteld conform subafdeling 5.2.6.2 en vereist door de vergunning."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16a809f212b3d35a4fe16c72","versionStart":"2008-08-25","quote":"§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in rubriek 2.3.11 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06bc6914fb616f546c4d46ce","versionStart":"2008-08-25","quote":"§ 1. Voor wordt begonnen met werkzaamheden waarbij afval in een afvalvoorziening wordt opgestapeld of gestort, wordt verlangd dat ten voordele van de Openbare Vlaamse Afvalstoffenmaatschappij een financiële zekerheid wordt gesteld zoals als vermeld in artikel 5.2.4.7.1, zodat :"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-955c4ae9f76315cbd948e178","versionStart":"2008-08-25","quote":"§ 2. Artikel 5.2.1.6, artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, artikel 5.2.6.7.1, § 4, en artikel 5.2.6.8.1 zijn niet van toepassing op inert afval en afval uit de winning, de behandeling en de opslag van turf, tenzij deze worden gestort in een afvalvoorziening van categorie A."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7cf6a7aff8539eb6f486a972","versionStart":"2008-08-25","quote":"§ 3. Artikel 5.2.6.2.1, artikel 5.2.6.3.2, § 2, § 3 en § 4, artikel 5.2.6.6.1, § 1, en artikel 5.2.6.8, § 1, § 3 en § 4, zijn niet van toepassing op afvalvoorzieningen die voor 1 mei 2006 zijn gestopt met het aanvaarden van afval of die de sluitingsprocedures afronden in overeenstemming met de toepasselijke communautaire of nationale wetgeving of met door de Openbare Vlaamse Afvalstoffenmaatschappij goedgekeurde programma's, en die uiterlijk op 31 december 2010 daadwerkelijk gesloten zijn."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2bda0b5ecc44a133874b14b","versionStart":"2008-08-25","quote":"Artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, § 3 en § 4, artikel 5.2.6.7.1, § 4 en artikel 5.2.6.8.1 zijn niet van toepassing op niet-gevaarlijk niet-inert afval, tenzij deze worden gestort in een afvalvoorziening van catergorie A."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | Het verzamelen of storten van winningsafval op een terrein, ongeacht of dat afval zich in vaste vorm, in een oplossing, in een suspensie, of in vloeibare toestand bevindt, gedurende de volgende termijnen:"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | a) | | geen termijn voor afvalvoorzieningen van categorie A en voorzieningen voor in het afvalbeheersplan als gevaarlijk gekarakteriseerd afval | | | | | 1 | G,M,N,O | B | M2 | A"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | b) | | een termijn van meer dan zes maanden voor voorzieningen voor gevaarlijk afval dat onverwacht wordt gegenereerd | | | | | 1 | G,M,N,O | B | M2 | A"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | c) | | een termijn van meer dan één jaar voor voorzieningen voor niet-gevaarlijk niet-inert afval | | | | | 2 | G,M,N,O"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | d) | | een termijn van meer dan drie jaar voor voorzieningen voor niet-gevaarlijk afval uit prospectie, afval uit de winning, de behandeling en de opslag van turf en inert afval | | | | | 2 | G,M,N,O"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | uitzondering: Het volgende valt niet onder subrubriek 2.3.11:"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 1° | | afval dat wordt gegenereerd door de prospectie, winning en behandeling van mineralen en de exploitatie van groeven, maar dat niet rechtstreeks afkomstig is van die activiteiten"},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 2° | | afval dat afkomstig is van de offshoreprospectie, -winning en behandeling van mineralen"},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 3° | | de volgende handelingen voor zover ze niet verboden zijn en als ze vergund zijn, overeenkomstig dit besluit:"},{"id":"e16","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 3° | | a) | | | injectie van water dat stoffen bevat ingevolge exploratie- en winningsactiviteiten van koolwaterstoffen of mijnbouw, en injectie van water om technische redenen, in geologische formaties waaruit koolwaterstoffen of andere stoffen zijn gewonnen, of in geologische formaties die van nature blijvend ongeschikt zijn voor andere doeleinden. Dergelijke injecties mogen geen andere stoffen bevatten dan die welke het gevolg zijn van de hierboven vermelde activiteiten"},{"id":"e17","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 3° | | b) | | | herinjectie van uit mijnen en steengroeven gepompt grondwater of met civieltechnische bouw- of onderhoudswerkzaamheden geassocieerd grondwater"},{"id":"e18","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 4° | | niet-verontreinigde bodem en niet-commercialiseerbare fracties oppervlaktedelfstoffen"},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"maar met uitzondering van uitgravingen waarin afval wordt teruggeplaatst na extractie van het mineraal met het oog op rehabilitatie- en bouwdoeleinden."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fd39da858d4c052495ee8b5","versionStart":"2008-08-25","quote":"§ 1. Een afvalvoorziening waaraan een vergunning is verleend of die al in bedrijf is op 1 mei 2008, moet uiterlijk op 1 mei 2012 aan de bepalingen van deze afdeling voldoen, behalve de afvalvoorzieningen, vermeld in artikel 5.2.6.8.1, § 1, die uiterlijk op 1 mei 2014 aan de bepalingen van deze afdeling moeten voldoen, en de voorzieningen, vermeld in artikel 5.2.6.7.1, § 4, die binnen de daar aangegeven termijnen aan de bepalingen van deze afdeling moeten voldoen."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb07b75d63add8055124b2e7","versionStart":"2008-08-25","quote":"§ 2. § 1 is niet van toepassing op afvalvoorzieningen die op 1 mei 2008 gesloten zijn."}],"actor":{"text":"Not named by the text: § 4 is passive ('wordt periodiek aangepast') and § 1 only requires that a financial security be provided in favour of OVAM. Section 5.2.6 governs installations of rubric 2.3.11 (art. 5.2.6.0.1 § 1); that the adjustment falls on their operator is a reading, not a statement of the text.","evidenceIds":["e1","e2","e3"]},"action":{"text":"The amount of the guarantee is adjusted periodically according to each rehabilitation work to be carried out on the land affected by the waste facility, as described in the waste management plan drawn up under subsection 5.2.6.2 and required by the permit.","evidenceIds":["e1"]},"conditions":[{"text":"The installation falls under rubric 2.3.11 of the classification list (art. 5.2.6.0.1 § 1): collecting or depositing extractive waste on a site for the periods of the rubric (annex 1, version from 3 November 2026). There is no minimum period for category A facilities and for facilities for waste that the waste management plan characterises as hazardous. The period is more than six months for hazardous waste that is generated unexpectedly, more than one year for non-hazardous non-inert waste, and more than three years for non-hazardous prospecting waste, waste from the extraction, treatment and storage of peat, and inert waste.","evidenceIds":["e2","e7","e8","e9","e10","e11"]},{"text":"The guarantee is the financial security that § 1 requires in favour of OVAM, as referred to in art. 5.2.4.7.1, before work starts in which waste is stacked or deposited in a waste facility.","evidenceIds":["e3"]}],"exceptions":[{"text":"Not under rubric 2.3.11: 1° waste generated by prospecting, extracting and treating minerals and working quarries that does not come directly from those activities; 2° waste from offshore prospecting, extraction and treatment; 3° as far as not prohibited and if permitted, certain injections of water into geological formations, and re-injection of groundwater pumped from mines and quarries or associated with civil engineering construction or maintenance works; 4° unpolluted soil and non-marketable fractions of surface minerals. Excavation voids in which waste is put back after extraction for rehabilitation and construction purposes are not among the facilities either (annex 1, version from 3 November 2026).","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19"]},{"text":"Art. 5.2.6.8.1 does not apply to inert waste and to waste from the extraction, treatment and storage of peat (art. 5.2.6.0.1 § 2, first paragraph), nor to non-hazardous non-inert waste (second paragraph), unless the waste is deposited in a category A waste facility.","evidenceIds":["e4","e6"]},{"text":"Transitional rule (art. 5.2.6.10.1 § 3): 'artikel 5.2.6.8, § 1, § 3 en § 4' does not apply to waste facilities that stopped accepting waste before 1 May 2006, or that are completing closure procedures in accordance with the applicable Community or national legislation or with programmes approved by OVAM, and that were effectively closed by 31 December 2010.","evidenceIds":["e5"]},{"text":"Transition (art. 5.2.6.10.1 §§ 1 and 2): a facility that was permitted or already operating on 1 May 2008 had to comply with the section by 1 May 2012, a facility of art. 5.2.6.8.1 § 1 by 1 May 2014 and a facility of art. 5.2.6.7.1 § 4 within the periods set there. The dates of 2012 and 2014 have passed. § 1 does not apply to facilities that were closed on 1 May 2008; the text does not say whether the section otherwise applies to them.","evidenceIds":["e20","e21"]}],"timing":[{"text":"Periodically.","evidenceIds":["e1"]}],"limitations":["Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), version from 25 August 2008. The archived Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, p-8e251c5ab9734f1e54b103ff) shows the same text of § 4 and lists art. 5.2.6.8.1 in that version as current ('25/08/2008 - ...'); arts. 5.2.6.0.1 and 5.2.6.10.1 are likewise listed from 25 August 2008. The Belgian Official Gazette text was not compared.","Art. 5.2.6.10.1 § 3 refers to 'artikel 5.2.6.8, § 1, § 3 en § 4'. Subsection 5.2.6.8 (financial security) contains only art. 5.2.6.8.1 in the archived copies, so the reference is read as art. 5.2.6.8.1; the text does not say so. Whether the 31 December 2010 closure date also qualifies the first alternative (stopped accepting waste before 1 May 2006) is not settled by the wording.","The exclusions are also stated in the exception records lk-955c4ae9-f763-45cb-b948-e178b8d51c15 (art. 5.2.6.0.1 § 2, first paragraph), lk-e2bda0b5-ecc4-4a13-b874-b14bb8d51c16 (second paragraph) and lk-7cf6a7af-f853-4eb6-a486-a972c9e62d0a (art. 5.2.6.10.1 § 3). The amount of the security (art. 5.2.4.7.1) and how often 'periodiek' means were not worked out here. The passage index labels the second paragraph of art. 5.2.6.0.1 § 2 (p-e2bda0b5ecc44a133874b14b) as art. 5.2.6.5.1; in the archived text it follows the first paragraph of § 2 directly, before art. 5.2.6.1.1.","Research proposition only; empty arrays do not establish the absence of conditions or exceptions. Permit conditions may add to or deviate from these rules and were not read. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e7","e1","e2","e4","e5"],"note":"Latest start among the quoted parts: rubric 2.3.11 of the classification list (annex 1 of VLAREM II) is archived in its version from 3 November 2026. Later than strictly necessary: arts. 5.2.6.0.1, 5.2.6.8.1 and 5.2.6.10.1 stand in their versions from 25 August 2008."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17

- inputSha256: `43ffeb4035f6208c268200ac4dc4029759b7fb9706b0f413fe69ba1282743e6b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6d7defa094e03fc58186a852 (context), flemish-vlarem-ii-1995/p-39a18eb7bd0d77dfff9e370c (cited), flemish-vlarem-ii-1995/p-9de2a19ac784b853f319af85 (context), flemish-vlarem-ii-1995/p-ddf2acf31cd476ccdc04d058 (context), flemish-vlarem-ii-1995/p-1991621b8bbbadb164d30096 (cited), flemish-vlarem-ii-1995/p-06bc6914fb616f546c4d46ce (context), flemish-vlarem-ii-1995/p-67fbec7900d5186c672d2cd9 (context), flemish-vlarem-ii-1995/p-16a809f212b3d35a4fe16c72 (cited), flemish-vlarem-ii-1995/p-955c4ae9f76315cbd948e178 (cited), flemish-vlarem-ii-1995/p-e2bda0b5ecc44a133874b14b (cited), flemish-vlarem-ii-1995/p-6c5e2a5a45a94fd15d9c439f (context), flemish-vlarem-ii-1995/p-0ea7cff5a3afff391dca60bd (context), flemish-vlarem-ii-1995/p-e3b259889d8b41eb4b62671d (cited), flemish-vlarem-ii-1995/p-7d34be821ce8d29350b201c6 (cited), flemish-vlarem-ii-1995/p-852f8f42f3baea0ce0d8755e (context), flemish-vlarem-ii-1995/p-fcebffe9350b082143817be9 (cited), flemish-vlarem-ii-1995/p-8e17f33505cf159ab6990cfa (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-4bc47cd66237cba60e49a3bd (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-f37a045ffd60f80f30ffa8c5 (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-1ecd083a4a2928bc193ca3b2 (context), flemish-vlarem-ii-1995/p-73e99e509109228d03df1c06 (context), flemish-vlarem-ii-1995/p-3fd39da858d4c052495ee8b5 (cited), flemish-vlarem-ii-1995/p-fb07b75d63add8055124b2e7 (cited), flemish-vlarem-ii-1995/p-7cf6a7aff8539eb6f486a972 (cited), flemish-vlarem-ii-1995/p-3213d60add37bf625fed6ff5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17","kind":"exception","title":"VLAREM II art. 5.2.6.8.1, § 5 (section 5.2.6, extractive-waste facilities of rubric 2.3.11, version from 25 August 2008): when the divisions for environmental enforcement and for natural resources consent to the closure, they give OVAM a written declaration that must allow OVAM to release the operator from the financial guarantee of § 1, except the obligations for the after-closure phase (art. 5.2.6.6.1, § 3); art. 5.2.6.8.1 does not apply to inert waste, peat waste or non-hazardous non-inert waste unless deposited in a category A facility","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-39a18eb7bd0d77dfff9e370c","versionStart":"2008-08-25","quote":"§ 5. Als de in artikel 5.2.6.6.1, § 2, vermelde instanties instemmen met de sluiting, dan verstrekken ze aan de Openbare Vlaamse Afvalstoffenmaatschappij een schriftelijke verklaring die de Openbare Vlaamse Afvalstoffenmaatschappij moet toelaten de exploitant te ontslaan van de verplichting tot financiële zekerheid, vermeld in § 1, met uitzondering van de verplichtingen die betrekking hebben op de fase na de sluiting van de afvalvoorziening, overeenkomstig artikel 5.2.6.6.1, § 3."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1991621b8bbbadb164d30096","versionStart":"2008-08-25","quote":"ART. 5.2.6.8.1. (vanaf 2008-08-25)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16a809f212b3d35a4fe16c72","versionStart":"2008-08-25","quote":"§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in rubriek 2.3.11 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-955c4ae9f76315cbd948e178","versionStart":"2008-08-25","quote":"§ 2. Artikel 5.2.1.6, artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, artikel 5.2.6.7.1, § 4, en artikel 5.2.6.8.1 zijn niet van toepassing op inert afval en afval uit de winning, de behandeling en de opslag van turf, tenzij deze worden gestort in een afvalvoorziening van categorie A."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2bda0b5ecc44a133874b14b","versionStart":"2008-08-25","quote":"Artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, § 3 en § 4, artikel 5.2.6.7.1, § 4 en artikel 5.2.6.8.1 zijn niet van toepassing op niet-gevaarlijk niet-inert afval, tenzij deze worden gestort in een afvalvoorziening van catergorie A."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3b259889d8b41eb4b62671d","versionStart":"2019-01-01","quote":"§ 2. Een afvalvoorziening mag pas als definitief gesloten worden beschouwd nadat zowel de afdeling, bevoegd voor milieuhandhaving, als de afdeling bevoegd, voor natuurlijke rijkdommen, zonder onnodig uitstel een eindinspectie heeft uitgevoerd op het terrein dat door de afvalvoorziening wordt aangetast, alle rapporten heeft beoordeeld die door de exploitant zijn ingediend, officieel heeft verklaard dat het terrein is gerehabiliteerd en aan de exploitant heeft medegedeeld dat ze de sluiting goedkeurt."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fcebffe9350b082143817be9","versionStart":"2019-01-01","quote":"ART. 5.2.6.6.1. (vanaf 2019-01-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7d34be821ce8d29350b201c6","versionStart":"2019-01-01","quote":"§ 3. De exploitant is verantwoordelijk voor het onderhoud, de monitoring, de controle en corrigerende maatregelen van de afvalvoorziening in de fase na de sluiting. Die periode bedraagt ten minste dertig jaar."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | Het verzamelen of storten van winningsafval op een terrein, ongeacht of dat afval zich in vaste vorm, in een oplossing, in een suspensie, of in vloeibare toestand bevindt, gedurende de volgende termijnen:"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | a) | | geen termijn voor afvalvoorzieningen van categorie A en voorzieningen voor in het afvalbeheersplan als gevaarlijk gekarakteriseerd afval | | | | | 1 | G,M,N,O | B | M2 | A"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | b) | | een termijn van meer dan zes maanden voor voorzieningen voor gevaarlijk afval dat onverwacht wordt gegenereerd | | | | | 1 | G,M,N,O | B | M2 | A"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | c) | | een termijn van meer dan één jaar voor voorzieningen voor niet-gevaarlijk niet-inert afval | | | | | 2 | G,M,N,O"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | d) | | een termijn van meer dan drie jaar voor voorzieningen voor niet-gevaarlijk afval uit prospectie, afval uit de winning, de behandeling en de opslag van turf en inert afval | | | | | 2 | G,M,N,O"},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | uitzondering: Het volgende valt niet onder subrubriek 2.3.11:"},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 1° | | afval dat wordt gegenereerd door de prospectie, winning en behandeling van mineralen en de exploitatie van groeven, maar dat niet rechtstreeks afkomstig is van die activiteiten"},{"id":"e16","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 2° | | afval dat afkomstig is van de offshoreprospectie, -winning en behandeling van mineralen"},{"id":"e17","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 3° | | de volgende handelingen voor zover ze niet verboden zijn en als ze vergund zijn, overeenkomstig dit besluit:"},{"id":"e18","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 3° | | a) | | | injectie van water dat stoffen bevat ingevolge exploratie- en winningsactiviteiten van koolwaterstoffen of mijnbouw, en injectie van water om technische redenen, in geologische formaties waaruit koolwaterstoffen of andere stoffen zijn gewonnen, of in geologische formaties die van nature blijvend ongeschikt zijn voor andere doeleinden. Dergelijke injecties mogen geen andere stoffen bevatten dan die welke het gevolg zijn van de hierboven vermelde activiteiten"},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 3° | | b) | | | herinjectie van uit mijnen en steengroeven gepompt grondwater of met civieltechnische bouw- of onderhoudswerkzaamheden geassocieerd grondwater"},{"id":"e20","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 4° | | niet-verontreinigde bodem en niet-commercialiseerbare fracties oppervlaktedelfstoffen"},{"id":"e21","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"maar met uitzondering van uitgravingen waarin afval wordt teruggeplaatst na extractie van het mineraal met het oog op rehabilitatie- en bouwdoeleinden."},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fd39da858d4c052495ee8b5","versionStart":"2008-08-25","quote":"§ 1. Een afvalvoorziening waaraan een vergunning is verleend of die al in bedrijf is op 1 mei 2008, moet uiterlijk op 1 mei 2012 aan de bepalingen van deze afdeling voldoen, behalve de afvalvoorzieningen, vermeld in artikel 5.2.6.8.1, § 1, die uiterlijk op 1 mei 2014 aan de bepalingen van deze afdeling moeten voldoen, en de voorzieningen, vermeld in artikel 5.2.6.7.1, § 4, die binnen de daar aangegeven termijnen aan de bepalingen van deze afdeling moeten voldoen."},{"id":"e23","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb07b75d63add8055124b2e7","versionStart":"2008-08-25","quote":"§ 2. § 1 is niet van toepassing op afvalvoorzieningen die op 1 mei 2008 gesloten zijn."},{"id":"e24","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7cf6a7aff8539eb6f486a972","versionStart":"2008-08-25","quote":"§ 3. Artikel 5.2.6.2.1, artikel 5.2.6.3.2, § 2, § 3 en § 4, artikel 5.2.6.6.1, § 1, en artikel 5.2.6.8, § 1, § 3 en § 4, zijn niet van toepassing op afvalvoorzieningen die voor 1 mei 2006 zijn gestopt met het aanvaarden van afval of die de sluitingsprocedures afronden in overeenstemming met de toepasselijke communautaire of nationale wetgeving of met door de Openbare Vlaamse Afvalstoffenmaatschappij goedgekeurde programma's, en die uiterlijk op 31 december 2010 daadwerkelijk gesloten zijn."}],"actor":{"text":"The division competent for environmental enforcement and the division competent for natural resources (the bodies named in art. 5.2.6.6.1, § 2), towards OVAM (Openbare Vlaamse Afvalstoffenmaatschappij); the operator of the extractive-waste facility is the party released.","evidenceIds":["e1","e6"]},"action":{"text":"When they consent to the closure, give OVAM a written declaration that must allow OVAM to release the operator from the financial-guarantee obligation of art. 5.2.6.8.1, § 1.","evidenceIds":["e1"]},"conditions":[{"text":"The installation falls under rubric 2.3.11 of the classification list (art. 5.2.6.0.1 § 1): collecting or depositing extractive waste on a site for the periods of the rubric (annex 1, version from 3 November 2026). There is no minimum period for category A facilities and for facilities for waste that the waste management plan characterises as hazardous. The period is more than six months for hazardous waste that is generated unexpectedly, more than one year for non-hazardous non-inert waste, and more than three years for non-hazardous prospecting waste, waste from the extraction, treatment and storage of peat, and inert waste.","evidenceIds":["e3","e9","e10","e11","e12","e13"]},{"text":"The two divisions consent to the closure; under art. 5.2.6.6.1, § 2 (version from 1 January 2019) a facility is only considered definitively closed after both divisions have carried out a final inspection, assessed the operator's reports, officially declared the site rehabilitated and told the operator that they approve the closure.","evidenceIds":["e1","e6","e7"]}],"exceptions":[{"text":"Not under rubric 2.3.11: 1° waste generated by prospecting, extracting and treating minerals and working quarries that does not come directly from those activities; 2° waste from offshore prospecting, extraction and treatment; 3° as far as not prohibited and if permitted, certain injections of water into geological formations, and re-injection of groundwater pumped from mines and quarries or associated with civil engineering construction or maintenance works; 4° unpolluted soil and non-marketable fractions of surface minerals. Excavation voids in which waste is put back after extraction for rehabilitation and construction purposes are not among the facilities either (annex 1, version from 3 November 2026).","evidenceIds":["e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"The release does not cover the obligations relating to the after-closure phase of art. 5.2.6.6.1, § 3 (maintenance, monitoring, control and corrective measures by the operator for at least thirty years).","evidenceIds":["e1","e8"]},{"text":"Art. 5.2.6.8.1 as a whole, and so this paragraph, does not apply to inert waste and waste from the extraction, treatment and storage of peat, nor to non-hazardous non-inert waste, unless that waste is deposited in a category A facility (art. 5.2.6.0.1, § 2, first and second subparagraphs).","evidenceIds":["e4","e5"]},{"text":"No financial security under § 1, and so nothing to be released from, for facilities that stopped accepting waste before 1 May 2006 or that complete closure under the applicable Community or national legislation or programmes approved by OVAM, and that were effectively closed by 31 December 2010: art. 5.2.6.10.1 § 3 sets aside 'artikel 5.2.6.8, § 1, § 3 en § 4' for them. It does not name § 5.","evidenceIds":["e24"]},{"text":"Transition (art. 5.2.6.10.1 §§ 1 and 2): a facility that was permitted or already operating on 1 May 2008 had to comply with the section by 1 May 2012, a facility of art. 5.2.6.8.1 § 1 by 1 May 2014 and a facility of art. 5.2.6.7.1 § 4 within the periods set there. The dates of 2012 and 2014 have passed. § 1 does not apply to facilities that were closed on 1 May 2008; the text does not say whether the section otherwise applies to them.","evidenceIds":["e22","e23"]}],"timing":[{"text":"Art. 5.2.6.8.1 in its version from 25 August 2008; art. 5.2.6.6.1 in its version from 1 January 2019.","evidenceIds":["e2","e7"]}],"limitations":["Art. 5.2.6.10.1 § 3 prints 'artikel 5.2.6.8'. Subsection 5.2.6.8 holds only art. 5.2.6.8.1, so the reference is read as that article; the text does not say so.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…): arts. 5.2.6.0.1 and 5.2.6.8.1 in their versions from 25 August 2008 and art. 5.2.6.6.1 in its version from 1 January 2019; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists the same versions as current with the same wording. The Belgian Official Gazette text was not read.","The exclusions of art. 5.2.6.0.1, § 2 are also recorded in lk-955c4ae9-f763-45cb-b948-e178b8d51c15 and lk-e2bda0b5-ecc4-4a13-b874-b14bb8d51c16.","Research proposition only; empty arrays do not establish the absence of conditions or exceptions. Permit conditions were not read. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e9","e2","e3","e7"],"note":"Latest start among the quoted parts: rubric 2.3.11 of the classification list (annex 1 of VLAREM II) is archived in its version from 3 November 2026. Later than strictly necessary: arts. 5.2.6.0.1, 5.2.6.8.1 and 5.2.6.10.1 stand in their versions from 25 August 2008, and art. 5.2.6.6.1 in that from 1 January 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000075

- inputSha256: `0abfaacb89b323e30cd3e7560337bb913519f8fe8c39da7ee80e5f76f7fa0bd6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2fb1eacb6bff603c5985f7e0 (context), flemish-vlarem-ii-1995/p-0ab495ceaf5ab55574f0a13b (cited), flemish-vlarem-ii-1995/p-bc6dae8361fd61befba03b54 (cited), flemish-vlarem-ii-1995/p-489432249a5562b9000b9e07 (context), flemish-vlarem-ii-1995/p-e9fa84675be197fc5334ccb5 (cited), flemish-vlarem-ii-1995/p-f6942fb1a66f21d939c13b5e (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-60c08c22d6f7ea1d47f31e3d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-9cc7bd580decffd86f33ddef (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-7c8c3e4088f66bbb9c889cb8 (context), flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03/p-85ed4066c947e53e8adb5d7c (context), flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03/p-88669e4c6c96039907cee8b6 (cited), flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03/p-b963a884e940e8a68df37c88 (cited), flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03/p-e124f6fbafc4cc1bfc6c1c48 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b795208b3df5d4c73e2e99c4 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-213af1c792fb42dbff335d6d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-4ca6e91538f6df65f8d0892a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b0b6ffa160c0c2ee06a933d6 (context), flemish-vlarem-ii-1995/p-b2c6c787eed1d70c7bacdfda (context), flemish-vlarem-ii-1995/p-78a75d56aafbb7ca60a2131d (cited), flemish-vlarem-ii-1995/p-88ce722e096d2f1c8205818f (context), flemish-vlarem-ii-1995/p-c6c1bbf6014d643693cbe8dc (context), flemish-vlarem-ii-1995/p-c838b76466f43dc529bb350a (cited), flemish-vlarem-ii-1995/p-b9a42b4b6ac6d8f803830a7d (cited), flemish-vlarem-ii-1995/p-771c269725015a8a314a71e7 (context), flemish-vlarem-ii-1995/p-cafd1dadd5b56693fbddd637 (cited), flemish-vlarem-ii-1995/p-6526b84d86a4bdf6d2a8afd3 (context), flemish-vlarem-ii-1995/p-1313a067a5d2c7e6b91dfc78 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000075","kind":"prohibition","title":"VLAREM II art. 5.28.1.2 § 1 (mineral fertiliser installations of subrubric 28.1): an installation may not be operated if it lies wholly or partly in a water catchment area, protection zone I, II or III or residential area, or if its business buildings or stores lie less than 100 m from a residential area; existing installations and, outside water catchment areas and protection zones I and II, fertiliser stores of subrubric 28.1.f are excepted (§ 2)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ab495ceaf5ab55574f0a13b","quote":"§ 1. Het is verboden een inrichting als bedoeld in artikel 5.28.1.1. te exploiteren:\n1° die geheel of gedeeltelijk gelegen is in een waterwingebied en/of een beschermingszone I, II of III of in een woongebied;\n2° waarvan de bedrijfsgebouwen en/of opslagruimten gelegen zijn op minder dan 100 m afstand van een woongebied."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e9fa84675be197fc5334ccb5","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in subrubriek 28.1 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bc6dae8361fd61befba03b54","quote":"§ 2. De verbodsbepalingen van § 1 gelden niet voor de bestaande inrichtingen of gedeelten ervan, zoals bedoeld in artikel 1.1.2."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bc6dae8361fd61befba03b54","quote":"Behalve voor wat betreft de waterwingebieden en de beschermingszones type I en II, gelden de verbodsbepalingen van § 1 evenmin voor opslagplaatsen van minerale meststoffen, bedoeld in subrubriek 28.1.f van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9cc7bd580decffd86f33ddef","versionStart":"2026-12-12","quote":"- \"bestaande ingedeelde inrichting\": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:\n- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03","passageId":"p-88669e4c6c96039907cee8b6","versionId":"1553168","versionStart":"2026-11-03","quote":"28.1. | kunstmest"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03","passageId":"p-b963a884e940e8a68df37c88","versionId":"1553168","versionStart":"2026-11-03","quote":"28.1. | f) | andere opslagplaatsen van kunstmest dan de opslagplaatsen, vermeld in rubriek 17 en 48, met een opslagcapaciteit van:"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-213af1c792fb42dbff335d6d","quote":"5.28.1.2. (... - ...)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9cc7bd580decffd86f33ddef","versionStart":"2026-12-12","quote":"- \"bestaande ingedeelde inrichting\": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:\n- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;\n- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;\n- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;\n- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-60c08c22d6f7ea1d47f31e3d","versionStart":"2026-12-12","quote":"- \"waterwingebied\" en \"beschermingszone type I, II en III\": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"§ 5. Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een nieuwe inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"De inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, gelden evenmin voor elke nieuwe verandering van de vergunde of gemelde nieuwe inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c838b76466f43dc529bb350a","versionStart":"2012-03-31","quote":"Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een bestaande inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cafd1dadd5b56693fbddd637","versionStart":"2017-02-23","quote":"De inplantingsregels zijn niet van toepassing op de verandering van een bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op 1 januari 1993 was toegelaten."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cafd1dadd5b56693fbddd637","versionStart":"2017-02-23","quote":"In afwijking van het eerste lid gelden de inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, evenmin voor de verandering van de bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9a42b4b6ac6d8f803830a7d","versionStart":"2012-03-31","quote":"Met behoud van de afwijkende regeling inzake toepassing van de inplantingsregels, vermeld in artikel 3.2.1.1 en 3.2.2.2, gelden de overgangsbepalingen voor bestaande inrichtingen, vermeld in afdeling 3.2.1, niet voor onderdelen van een inrichting die na 1 januari 1993 bij een bestaande inrichting werden of worden gevoegd, ongeacht de grootte ervan."},{"id":"e17","sourceId":"flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03","passageId":"p-88669e4c6c96039907cee8b6","versionId":"1553168","versionStart":"2026-11-03","quote":"28.1. | a) | productie van fosfaatmeststoffen, superfosfaten, fosforzuren en technische fosfaten met een geïnstalleerde totale drijfkracht van:"},{"id":"e18","sourceId":"flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03","passageId":"p-88669e4c6c96039907cee8b6","versionId":"1553168","versionStart":"2026-11-03","quote":"28.1. | a) | 1° | | | 5 kW tot en met 200 kW | | | | | 2 | | | | A"},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03","passageId":"p-88669e4c6c96039907cee8b6","versionId":"1553168","versionStart":"2026-11-03","quote":"28.1. | b) | productie van stikstofmeststoffen met een geïnstalleerde totale drijfkracht van:"},{"id":"e20","sourceId":"flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03","passageId":"p-88669e4c6c96039907cee8b6","versionId":"1553168","versionStart":"2026-11-03","quote":"28.1. | b) | 1° | | | 5 kW tot en met 200 kW | | | | | 2 | | | | A"},{"id":"e21","sourceId":"flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03","passageId":"p-88669e4c6c96039907cee8b6","versionId":"1553168","versionStart":"2026-11-03","quote":"28.1. | c) | productie van samengestelde meststoffen met een geïnstalleerde totale drijfkracht van:"},{"id":"e22","sourceId":"flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03","passageId":"p-88669e4c6c96039907cee8b6","versionId":"1553168","versionStart":"2026-11-03","quote":"28.1. | c) | 1° | | | 5 kW tot en met 200 kW | | | | | 2 | | | | A"},{"id":"e23","sourceId":"flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03","passageId":"p-b963a884e940e8a68df37c88","versionId":"1553168","versionStart":"2026-11-03","quote":"28.1. | d) | productie, verbonden aan of verwant met de productie, vermeld in subrubriek a), b) of c), die wegens haar speciale of afwijkende karakter er niet mee gelijkgesteld kan worden, met een geïnstalleerde totale drijfkracht van:"},{"id":"e24","sourceId":"flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03","passageId":"p-b963a884e940e8a68df37c88","versionId":"1553168","versionStart":"2026-11-03","quote":"28.1. | d) | 1° | | | 5 kW tot en met 200 kW | | | | | 2 | | | | A"},{"id":"e25","sourceId":"flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03","passageId":"p-b963a884e940e8a68df37c88","versionId":"1553168","versionStart":"2026-11-03","quote":"28.1. | e) | inrichtingen voor het behandelen en verpakken van kunstmest met een geïnstalleerde drijfkracht van meer dan 5 kW | | | | | | | | 2"},{"id":"e26","sourceId":"flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03","passageId":"p-b963a884e940e8a68df37c88","versionId":"1553168","versionStart":"2026-11-03","quote":"28.1. | f) | 1° | | | meer dan 20 ton tot en met 100 ton | | | | | 3"}],"actor":{"text":"Operator of an installation of subrubric 28.1 of the classification list (kunstmest, mineral fertilisers), as referred to in art. 5.28.1.1.","evidenceIds":["e1","e2","e6"]},"action":{"text":"Do not operate such an installation 1° if it lies wholly or partly in a water catchment area (waterwingebied) and/or a protection zone I, II or III, or in a residential area (woongebied); or 2° if its business buildings and/or storage spaces lie less than 100 m from a residential area.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.28 applies to the installations of subrubric 28.1 of the classification list (art. 5.28.1.1); in annex 1 (version from 3 November 2026) subrubric 28.1 is kunstmest, with production, treatment and packaging in points a) to e) and other stores of kunstmest in point f).","evidenceIds":["e2","e6","e7"]},{"text":"Only classified installations are covered. Subrubric 28.1 starts at an installed driving power of 5 kW for the production of points a) to d), at more than 5 kW for treating and packing (point e), and at a storage capacity of more than 20 tonnes for other stores (point f), which exclude the stores of rubrics 17 and 48 (annex 1, version from 3 November 2026).","evidenceIds":["e7","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26"]},{"text":"'Waterwingebied' and 'beschermingszone type I, II en III' are the areas and zones delimited under the groundwater decree of 24 January 1984 (art. 1.1.2).","evidenceIds":["e10"]}],"exceptions":[{"text":"The prohibitions of § 1 do not apply to existing installations or parts of them as referred to in art. 1.1.2 (§ 2). Art. 1.1.2 (version from 12 December 2026) counts as existing, unless the decree provides otherwise: an installation permitted on 1 January 1993 or with a permit application filed before 1 September 1991; one operating on 1 January 1993 that needed no permit before 1 September 1991 and for which an application was filed before 1 March 1993; a class 3 installation operating on 1 January 1993 and notified before 1 March 1993; and one that was not classified on 1 January 1993, became classified later through a change of the list and was already operating at that moment.","evidenceIds":["e3","e5","e9"]},{"text":"Except as regards water catchment areas and protection zones type I and II, the prohibitions of § 1 do not apply to stores of mineral fertilisers of subrubric 28.1.f either. Such stores remain barred from water catchment areas and protection zones I and II, but not from protection zone III, residential areas or the 100 m distance.","evidenceIds":["e4","e7"]},{"text":"New installations with an acquired right to operate (art. 3.1.1 § 5, version from 23 February 2017): unless the environmental conditions say otherwise, siting rules (inplantingsregels) do not apply to a new installation, or a permitted change to it, if they would prevent the right to operate obtained by a permit or notification, nor at renewal of that permit. Siting rules that apply only because the classification list or a spatial plan changed also do not apply to a new change of at most 100 % of the operation allowed on the date that change took effect.","evidenceIds":["e11","e12"]},{"text":"Existing installations and their changes: art. 3.2.1.1 (version from 31 March 2012) gives them the same exemption for an acquired right to operate. Under art. 3.2.2.2 (version from 23 February 2017) siting rules do not apply to a change of at most 100 % of the operation allowed on 1 January 1993 or, for rules that apply only because the classification list or a spatial plan changed, on the date that change took effect. Apart from these siting exemptions, parts added to an existing installation after 1 January 1993 do not share the transitional rules of section 3.2.1 (art. 3.2.2.1).","evidenceIds":["e13","e14","e15","e16"]}],"timing":[{"text":"The archived Codex lists art. 5.28.1.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. So the start of the article itself is not recorded; legalValidity gives the day from which all quoted parts are proven to apply together.","evidenceIds":["e1","e8"]}],"quantities":[{"text":"Distance: business buildings or storage spaces less than 100 m from a residential area are caught; the text says 'less than' (minder dan) 100 m.","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.28.1.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Where the water catchment areas, protection zones and residential areas lie is set by other rules and plans, which were not read. The archived VLAREM II does not define 'inplantingsregels' (siting rules); that § 1 is one is a reading of its content, not a statement of the text. The Flemish minister can allow individual deviations (art. 1.2.2.1); that procedure is not worked out here.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e9","e10","e6","e7","e1","e8"],"note":"Latest start among the quoted parts: the definitions of art. 1.1.2 are archived in their version from 12 December 2026. Subrubric 28.1 is quoted in the version from 3 November 2026 and the siting exceptions in versions from 31 March 2012 and 23 February 2017. The archived text gives arts. 5.28.1.1 and 5.28.1.2 no start date. There, articles amended after 2005 carry a dated version, so this wording appears to be older. That is an inference, not a recorded date. For the main rule the date is therefore later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000013

- inputSha256: `6400b1d2501b415bd7dd763c16e0445a28a4afc96f38f5c5fb71d67c3adef239`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-97120ba53f3d710efb9274d1 (context), flemish-vlarem-ii-1995/p-01beb889e46389217186c73a (cited), flemish-vlarem-ii-1995/p-dbb91123f49de3b3af9b78c6 (context), flemish-vlarem-ii-1995/p-337827fe9dae6d188f07784f (context), flemish-vlarem-ii-1995/p-01029e15d16140f16eb77eac (cited), flemish-vlarem-ii-1995/p-be04d3b20dba75e729fa86ff (context), flemish-vlarem-ii-1995/p-45d850d575a5309bdf13ea51 (context), flemish-vlarem-ii-1995/p-fcd145bacb30f3341b9b5ba3 (cited), flemish-vlarem-ii-1995/p-690ddb1a389381c4c106eca6 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-feb5ff32856e85da5a15671c (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-7cc766fe0a4334822966952c (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-038ce67f10dff6c94c3455a6 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-1ecd083a4a2928bc193ca3b2 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-5a21df2a304171c44103cddb (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000013","kind":"obligation","title":"VLAREM II art. 5.3.1.2 (chapter 5.3, section 5.3.1 urban wastewater): a wastewater treatment installation of subrubric 3.6 is designed, adapted, built, operated and maintained so that it keeps working satisfactorily under all normal local weather conditions, taking seasonal fluctuations in load into account in the design, and so that representative samples can be taken of the incoming wastewater and of the treated effluent before discharge into the receiving surface water","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-01beb889e46389217186c73a","quote":"Een afvalwaterbehandelingsinstallatie als bedoeld in subru­brieknummer 3.6. van de inde­lings­lijst moet zodanig worden ontworpen, aangepast, gebouwd, geëxploiteerd en onder­houden:\n1° dat zij onder alle normale plaatselijke weersom­stan­dighe­den op bevredi­gende wijze kan blijven func­tio­neren; bij het ont­werpen van de instal­laties dient met seizoenschom­melingen in de belasting rekening te worden gehouden;\n2° dat representatieve monsters kunnen worden ver­kregen van het inkomende afvalwater en van het ef­fluent van het behandel­de afvalwater voordat dit in het ontvan­gende oppervlak­te­water wordt geloosd."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-01029e15d16140f16eb77eac","quote":"De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrichtingen bedoeld in rubriek 3 van de inde­lings­lijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fcd145bacb30f3341b9b5ba3","quote":"Afdeling 5.3.1. Stedelijk afvalwater"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-7cc766fe0a4334822966952c","versionId":"1553162","versionStart":"2026-11-03","quote":"afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijbehorende slibproductie:"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | 2. | De hierna vermelde inrichtingen zijn niet ingedeeld:"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | 2. | a) | | het lozen van huishoudelijk afvalwater, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover dat afvalwater afkomstig is van woongelegenheden"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | 2. | b) | | het lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover die niet meer bedraagt dan 600 m³/jaar"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | 2. | d) | | het afscheiden van grove bestanddelen uit het waterige medium door middel van een zeef of een rooster"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | 2. | e) | | het scheiden van bestanddelen die aanwezig zijn in het waterige medium, op basis van het verschil in dichtheid tussen de aanwezige vervuilde bestanddelen en het waterige medium (bijvoorbeeld KWS-afscheider, vetvanger), uitgezonderd centrifuges"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | 2. | f) | | een septische put die hoort bij de lozing van huishoudelijk afvalwater"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-7cc766fe0a4334822966952c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.6. | 1. | voor de behandeling van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar | | | | | | 3"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-7cc766fe0a4334822966952c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.6. | 3. | voor de behandeling van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in hogere concentraties dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met uitzondering van de inrichtingen die in rubriek 3.6.5 ingedeeld zijn, met een effluent: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 bij dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd."},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-7cc766fe0a4334822966952c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.6. | 4. | voor de behandeling van afvalwater, aangevoerd via openbare riolen of collectoren met een zuiveringscapaciteit:"},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-7cc766fe0a4334822966952c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.6. | 4. | 2° | | van meer dan 20 tot 500 inwonerequivalenten | | | | 2 | M,T"},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-7cc766fe0a4334822966952c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.6. | 5. | voor de behandeling van kwikhoudend afvalwater, afkomstig van tandartspraktijken (amalgaamafscheiders) | | | | | | 3"}],"actor":{"text":"Operator of a wastewater treatment installation of subrubric 3.6 of the classification list (chapter 5.3 applies to rubric 3 installations, art. 5.3.0.1). The article is worded passively and names no party.","evidenceIds":["e1","e2"]},"action":{"text":"Designs, adapts, builds, operates and maintains the installation (1) so that it can keep functioning satisfactorily under all normal local weather conditions, taking seasonal fluctuations in the load into account when designing it, and (2) so that representative samples can be obtained of the incoming wastewater and of the effluent of the treated wastewater before it is discharged into the receiving surface water.","evidenceIds":["e1"]},"conditions":[{"text":"Installation of subrubric 3.6 (wastewater treatment installations, including discharge of the effluent and dewatering of the related sludge; annex 1, version from 3 November 2026), within chapter 5.3, which applies to rubric 3 installations (art. 5.3.0.1); the article stands in section 5.3.1 'Stedelijk afvalwater'.","evidenceIds":["e1","e2","e3","e4"]},{"text":"Subrubric 3.6 covers treatment installations for domestic wastewater not from dwellings above 600 m³ a year (point 1), for industrial wastewater (point 3), for wastewater supplied through public sewers or collectors above 20 population equivalents (point 4) and for mercury-containing wastewater from dental practices (point 5) (annex 1, version from 3 November 2026).","evidenceIds":["e11","e12","e13","e14","e15"]}],"exceptions":[{"text":"Not classified under rubric 3, so outside chapter 5.3: a treatment installation that belongs to the discharge of domestic wastewater from dwellings, or of other domestic wastewater of at most 600 m³ a year; the removal of coarse matter by a sieve or screen; separation by difference in density, such as an oil or grease separator, except centrifuges; and a septic tank that belongs to a discharge of domestic wastewater (annex 1, rubric 3, remark 2, a), b), d), e) and f), version from 3 November 2026).","evidenceIds":["e5","e6","e7","e8","e9","e10"]}],"limitations":["Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), where art. 5.3.1.2 carries no version date; the archived Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, p-fc5ae246d845335aba395ea3) has the same text, listed without dates ('... - ...'). The Belgian Official Gazette text was not compared.","Art. 5.3.1.2 stands in section 5.3.1 'Stedelijk afvalwater' (urban wastewater) but names subrubric 3.6 as a whole; whether it also binds treatment installations for industrial wastewater classified under subrubric 3.6 is not settled by the text.","The article sets design and operating requirements, including that representative sampling is possible; it sets no sampling or monitoring frequency.","Research proposition only; empty arrays do not establish the absence of conditions or exceptions. Permit conditions may add to or deviate from these rules and were not read. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e4","e5","e1","e2"],"note":"Latest start among the quoted parts: rubric 3 of the classification list (annex 1 of VLAREM II) is archived in its version from 3 November 2026. The archived text gives arts. 5.3.0.1 and 5.3.1.2 no start date. There, articles amended after 2005 carry a dated version, so this wording appears to be older. That is an inference, not a recorded date. For the main rule the date is therefore later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-6c38d5718d72e9ec632f8207 (cited by lk-c7305b85-b891-4177-aae5-3b60c9e62d0e)

```text
12 | monitoring van biologische vloeistoffen, uitscheidingen, afscheidingen | optioneel | optioneel | optioneel
BIJLAGE 5.51.3. (vanaf 2006-08-01)
Deel 1
A elementen van de evaluatie
1° Als mogelijke affecten moeten worden beschouwd:
a) ziekten bij de mens, met inbegrip van allergene of toxische effecten;
b) ziekten bij dier of plant;
c) schadelijke effecten als gevolg van de onmogelijkheid om een ziekte te behandelen of over een doeltreffende profylaxe te beschikken
d) schadelijke effecten als gevolg van vestiging of verspreiding in het milieu;
e) schadelijke effecten als gevolg van de natuurlijke overdracht van geïnsereerd genetisch materiaal naar andere organismen.
2° De in artikel 5.51.3.1 bedoelde analyse moet worden gebaseerd op:
a) de vaststelling van alle potentieel schadelijke effecten, met name die welke veroorzaakt worden door:
1° het recipiënte organisme;
2° het geïnsereerde genetisch materiaal (afkomstig van het donororganisme);
3°de vector;
4° het als donor fungerende organisme (zolang het als donor fungerende organisme bij de activiteit zelf wordt gebruikt);
5° het resulterende GGO;
b)° de aard van de activiteit;
c)° de ernst van de potentieel schadelijke effecten;
d)° de kans dat de mogelijke effecten zich werkelijk voordoen.
```

### flemish-vlarem-ii-1995 p-c7305b85b89161777ae53b60 (cited by lk-c7305b85-b891-4177-aae5-3b60c9e62d0e)

```text
B Procedure
1° Bij wijze van eerste stap in het analyseproces moeten de schadelijke eigenschappen van het recipiënte organisme en, indien nodig, van het als donor fungerende organisme, de schadelijke effecten die verband houden met de vector of het geïnsereerde materiaal, met inbegrip van elke wijziging van de actuele eigenschappen van het recipiënte organisme, worden vastgesteld.
2° In het algemeen zullen enkel de GGO’s die voldoen aan de criteria van classificatie opgenomen in bijlage 5.51.3 deel 2, tot risicoklasse 1 gerekend worden.
3° Alvorens kennis te nemen van de voor de aanwending van deze procedure nodige informatie, kan de gebruiker bijlage 5.51.3, deel 3 en bijlage 5.51.3, deel 4 van dit besluit, in aanmerking nemen. Deze laatste bijlage neemt de relevante communautaire wetgeving in aanmerking, in het bijzonder richtlijn 2000/54/EG van het Europees Parlement en de Raad van 18 september 2000 (1), evenals internationale of nationale classificatiesystemen (bv. Die van de WHO, het NIH enz.) zoals gewijzigd in het licht van nieuwe wetenschappelijke gegevens en de vooruitgang van de techniek. In de bijlagen worden organismen ingedeeld in vier risicoklassen die als leidraad kunnen worden gebruikt bij de indeling van de activiteiten met ingeperkt gebruik in vier risiconiveaus als bedoeld in artikel 5.51.3.1. De bedoelde classificatiesystemen geven slechts een voorlopige indicatie van het risiconiveau van de activiteit en de ter zake te nemen inperkings- en controlemaatregelen.
4° Het omschrijven van de gevaren, uitgevoerd overeenkomstig punt 1 tot en met 3, moet leiden tot identificatie van het aan de GGO’s en/of pathogenen verbonden risiconiveau.
5° Vervolgens moeten op basis van de aan de GGO’s en/of pathogenen verbonden risiconiveaus inperkings- en andere beschermingsmaatregelen worden gekozen, waarbij de volgende zaken in acht moeten worden genomen:
a) de kenmerken van het milieu dat aan de GGO’s en/of pathogenen kan worden blootgesteld (bijvoorbeeld of in het milieu dat aan de GGO’s en/of pathogenen kan worden blootgesteld, levende wezens voorkomen waarvan bekend is dat zij schade kunnen ondervinden van de micro-organismen die bij het ingeperkt gebruik worden ingezet);
b) de kenmerken van de activiteiten (bijvoorbeeld de aard en de omvang daarvan);
c) alle niet-standaardactiviteiten (bijvoorbeeld het inenten van dieren met GGO’s en/of pathogenen, apparaten die aërosols kunnen produceren).
De inachtneming van de punten a) tot en met c) voor de specifieke activiteit kan de aan de GGO’s en/of pathogenen verbonden risiconiveaus als omschreven in punt 4 verhogen, verlagen of ongewijzigd laten.
6° De volgens voorgaande beschrijving uitgevoerde analyse leidt uiteindelijk tot het onderbrengen van de activiteit onder een van de in artikel 5.51.3.1, § 2, omschreven risiconiveaus.
7° De definitieve indeling van het ingeperkt gebruik moet worden bevestigd door middel van een toetsing van de afgerond analyse, bedoeld in artikel 5.51.3.1.
Nota: (1) PB L 262 van 17.10.2000, blz. 21 A Micro-organismen.
(verv. B.V.R. 6 februari 2004, art. 10, I: 1 april 2004)]
```

### flemish-vlarem-ii-1995 p-bf639296fe836e07187147e4 (context by lk-c7305b85-b891-4177-aae5-3b60c9e62d0e)

```text
ART. 4.1.6.4. (vanaf 2009-03-01)
...
```

### flemish-vlarem-ii-1995 p-3eba033de059c8c680614813 (context by lk-c7305b85-b891-4177-aae5-3b60c9e62d0e)

```text
BIJLAGE 5.51.4 (tab 4.4) (vanaf )
Tabel 4.4 : Technische karakteristieken, veiligheidsuitrusting en werkpraktijken in ziekenkamers in geval van vaccinatie of therapie waarbij GGO's aangewend worden
De ziekenkamers worden onderverdeeld in inperkingsniveaus HR1, HR2, HR3. Een inperkingsniveau HR4 wordt a priori niet opgenomen.
4.4.1 Inrichting en technische karakteristieken
Maatregelen | Inperkingsniveau
HR1 | HR2 | HR3
1 | lokaal | conventionele ziekenkamer | beschermde sector | beschermde sector
2 | toegang via een sas | niet vereist | niet vereist | vereist
3 | zelfsluitende toegangsdeur(en) | niet vereist | optioneel | vereist
4 | materialen gemakkelijk te ontsmetten | vereist | vereist | vereist
5 | onderdruk in de inperkingszone ten opzichte van de druk in de omliggende zones | niet vereist | niet vereist | vereist
6 | HEPA-filtratie van de lucht | niet vereist | niet vereist | vereist
4.4.2 Bioveiligheidsuitrusting, werkpraktijken en afvalbeheer
Maatregelen | Inperkingsniveau
HR1 | HR2 | HR3
7 | autoclaaf | op de site | in het gebouw | kamer of aangrenzend lokaal
8 | biorisicoteken bij de ingang | niet vereist | vereist | vereist
9 | beperkte toegang | niet vereist | vereist | vereist
10 | individuele geschikte veiligheidsuitrusting | vereist | vereist (en specifiek voor de inperkingszone) | vereist (en specifiek voor de inperkingszone)
11 | inactivering van afval | vereist | vereist | vereist
```

### flemish-vlarem-ii-1995 p-48dca84373f809b9a8933643 (context by lk-c7305b85-b891-4177-aae5-3b60c9e62d0e)

```text
ART. 5.49.0.3. (vanaf )
Wasserij
Onverminderd de andere reglementaire voorschriften van toepassing op de wasserij, moet het aangewende wasprocédé een volledige ontsmetting van het linnen en van het wasgoed waarborgen.
```

### flemish-vlarem-ii-1995 p-df84cddf1c3fa24c484aeb57 (cited by lk-c7305b85-b891-4177-aae5-3b60c9e62d0e)

```text
ART. 5.51.1.1. (vanaf )
[De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, bedoeld in rubriek 51 van de indelingslijst. (verv. B.V.R. 6 februari 2004, art. 9, I: 1 april 2004) ]
```

### flemish-vlarem-ii-1995 p-df2e975d65e2473406885f0c (context by lk-c7305b85-b891-4177-aae5-3b60c9e62d0e)

```text
ART. 5.51.2.1. (vanaf )
[De gebruiker neemt steeds alle passende maatregelen ter voorkoming van eventuele schadelijke gevolgen van het ingeperkt gebruik van GGO's en pathogene organismen voor de menselijke gezondheid en het leefmilieu. (verv. B.V.R. 6 februari 2004, art. 9, I: 1 april 2004) ]
```

### flemish-vlarem-ii-1995 p-4df79789b06d9df092b7aac7 (context by lk-c7305b85-b891-4177-aae5-3b60c9e62d0e)

```text
ART. 5.51.3.1. (vanaf )
```

### flemish-vlarem-ii-1995 p-3699cbd865f3197c6e49a45e (cited by lk-c7305b85-b891-4177-aae5-3b60c9e62d0e)

```text
§ 1. [De gebruiker maakt, vooraf­gaand aan de aanvang van elk eerste of volgend ingeperkt gebruik, een analyse van de risico's voor de mense­lijke gezond­heid en het milieu die eventueel aan het beoogde inge­perkt gebruik verbonden zijn. Hierbij maakt hij min­stens gebruik van de beoorde­lingsele­menten en volgt hij de procedure die be­schreven is in bijlage 5.51.3.
```

### flemish-vlarem-ii-1995 p-9342f6cbf9120538a36195bd (context by lk-c7305b85-b891-4177-aae5-3b60c9e62d0e)

```text
§ 2. De analyse, bedoeld in § 1, moet leiden tot een indeling in risiconiveaus.
De risiconiveaus zijn als volgt bepaald:
1° risiconiveau 1: activiteiten die geen of een ver­waar­loosbaar risico inhouden, dat wil zeggen waarbij inper­kingsniveau 1 een passende bescherming biedt voor de menselijke gezondheid en het milieu;
2° risiconiveau 2: activiteiten die weinig risico inhou­den, dat wil zeggen waarbij inperkingsniveau 2 een passende bescherming biedt voor de menselijke ge­zond­heid en het milieu;
3° risiconiveau 3: activiteiten die enig risico inhou­den, dat wil zeggen waarbij inperkingsniveau 3 een passende bescherming biedt voor de menselijke ge­zondheid en het milieu;
4° risiconiveau 4: activiteiten die een groot risico in­houden, dat wil zeggen waarbij inperkingsniveau 4 een passende be­scherming biedt voor de menselijke gezond­heid en het milieu.
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c1dd714caafd0ba0040a022b (context by lk-c7305b85-b891-4177-aae5-3b60c9e62d0e)

```text
46. | Wasserijen Met een geïnstalleerde totale drijfkracht van:
46. | 1° | a) | | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 3
46. | 1° | b) | | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
46. | 2° | a) | | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | | | | O
46. | 2° | b) | | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | | | | O
46. | 3° | a) | | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 1 | | B | M2 | O
46. | 3° | b) | | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 1 | | B | M2 | O
47. | ...
47. | ...
48. | Zeehavengebieden en havens
48.1. | Doorvoeropslagplaatsen in zeehavengebieden, met uitsluiting van de doorvoeropslagplaatsen op de voorkaaien die uitsluitend worden benut voor kortstondige opslag in afwachting van de verscheping of van de uiteindelijke bestemming na lossing:
48.1.1. | IMDG (International Maritime Dangerous Goods Code)-goederen
48.1.1. | 1° | opslagplaatsen voor IMDG-goederen, waarbij gevaarlijke producten:
48.1.1. | 1° | a) | | | | in hoeveelheden gelijk aan of groter dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | | 2 | | | | A
48.1.1. | 1° | b) | | | | in hoeveelheden gelijk aan of groter dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | | 1 | | A | M2 | A
48.1.1. | 2° | overige opslagplaatsen voor IMDG-goederen | | | | | | 2 | | | | A
48.1.2. | opslagplaatsen voor andere goederen dan IMDG-goederen | | | | | | | 3
48.2. | ...
48.3. | ...
49. | Verzorgingsinstellingen
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (cited by lk-c7305b85-b891-4177-aae5-3b60c9e62d0e)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (context by lk-c7305b85-b891-4177-aae5-3b60c9e62d0e)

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

### flemish-vlarem-ii-1995 p-abe1c419dcdd3e2b1f23129a (context by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17)

```text
ART. 4.2.8.4.1. (vanaf 2010-03-05)
...
```

### flemish-vlarem-ii-1995 p-d15624e2ede4cf25c8f74c11 (cited by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17)

```text
ART. 5.9.4.3. (vanaf 2010-03-05)
Het is verboden varkenshouderijen te exploiteren, indien zij gelegen zijn :
1° geheel of gedeeltelijk in een waterwingebied en/of een beschermingszone type I, II of III;
2° geheel of gedeeltelijk in een gebied ander dan agrarische gebieden.
```

### flemish-vlarem-ii-1995 p-84a2a056303b4e3e08c6dade (context by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17)

```text
ART. 5.9.4.4. (vanaf 2010-03-05)
Tussen elke stal en/of opslag van vaste dierlijke mest of mengmest van de inrichting gelegen in agrarisch gebied enerzijds en elk op het gewestplan aangegeven woonuitbreidingsgebied, natuurgebied met wetenschappelijke waarde of natuurreservaat, gebied voor verblijfsrecreatie en woongebied ander dan een woongebied met een landelijk karakter en ten opzichte van elk in het bosdecreet van 13 juni 1990 aangegeven bosreservaat anderzijds, moet in functie van het aantal varkens dat in de inrichting wordt gehouden, uitgedrukt in varkenseenheden, en van het overeenkomstig artikel 5.9.4.2 voor de inrichting berekend aantal waarderingspunten, ten minste de volgende afstand bestaan :
Waarderingspunten, toegekend aan de inrichting | Minimale afstand in meter bij volgend aantal varkenseenheden
van 100 tot 500 | van 501 tot 1050 | van 1051 tot 1575 | van 1576 tot 2100 | van 2101 tot 2625 | meer dan 2625
< 50 | 250 | 300 | 350 | verbod | verbod | verbod
50 -100 | 200 | 225 | 250 | 300 | 350 | 400
101 - 150 | 100 | 150 | 200 | 250 | 300 | 350
151 - 200 | 50 | 100 | 150 | 200 | 250 | 300
> 200 | 50 | 50 | 100 | 150 | 200 | 300
voor de toepassing van voormelde bepalingen wordt :
- één zeug inclusief biggen gelijkgesteld aan 2,5 varkenseenheden;
- een ander varken > 10 weken gelijkgesteld aan 1 varkenseenheid.
```

### flemish-vlarem-ii-1995 p-149e0225adb13bd1ac71d973 (context by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17)

```text
§ 8. In de gevallen waarin de overwogen maatregelen op techni­sche gronden niet overeenstemmen met de beste beschikbare technieken dient voorafgaan­delijk een toelating tot afwij­king van de bepa­lingen van § 7 over­eenkomstig het bepaal­de in hoofdstuk 1.2. van dit besluit bekomen. Onge­acht de gekozen metho­de en voordat de toelating tot afwijking respec­tievelijk de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit ­wordt ver­leend, wordt de recht­vaar­diging van deze gron­den, via de geëigende kana­len aan de EU-Commis­sie medege­deeld.
```

### flemish-vlarem-ii-1995 p-e441ea997c66d07e30e989d8 (cited by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17)

```text
ART. 5.9.1.1. (vanaf 2022-11-26)
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8 en 9.9 van de indelingslijst alsmede op de opslagplaatsen van dierlijke mest bedoeld in subrubriek 28.2 van de indelingslijst die zijn gehecht aan voormelde inrichtingen.
```

### flemish-vlarem-ii-1995 p-7bbafd93063866bf37a58586 (context by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17)

```text
ART 5.9.11.3. (vanaf 2022-11-26)
Het gebruik van bedrijfseigen kippenmest als brandstof is toegestaan als aan de bepalingen uit de EU-Verordening nr. 592/2014 is voldaan en de vrijkomende energie steeds nuttig kan worden toegepast. In afwijking van artikel 5.9.11.2 dient niet voldaan te worden aan de bepalingen vermeld in artikel 5.28.3.5.1.
```

### flemish-vlarem-ii-1995 p-b2c6c787eed1d70c7bacdfda (context by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17, lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
§ 4. Voor nieuwe inrichtingen die op datum van inwerkingtreden van dit besluit regelmatig vergund dan wel gemeld zijn, gelden ze eveneens overeenkomstig de in § 3 bedoelde overgangsbepalingen, maar enkel voor wat die voorwaarden betreft die strenger zijn dan de voorwaarden die op datum van inwerkingtreden van dit besluit reeds van toepassing waren op hun uitbating.
```

### flemish-vlarem-ii-1995 p-78a75d56aafbb7ca60a2131d (cited by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17, lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
§ 5. Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een nieuwe inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning.
De inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, gelden evenmin voor elke nieuwe verandering van de vergunde of gemelde nieuwe inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten.
De inplantingsregels die voor gevaarlijke producten of brandbare vloeistoffen van toepassing of strenger worden louter door de inwerkingtreding van dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, zijn niet van toepassing op bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, als vermeld in artikel 3.2.3.1. Deze inplantingsregels zijn ook niet van toepassing bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-88ce722e096d2f1c8205818f (context by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17, lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
ART. 3.2.1.2. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-c6c1bbf6014d643693cbe8dc (context by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17, lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
ART. 6.10.2.7. (vanaf 2011-01-23)
De Vlaamse minister kan verdere voorwaarden voor de aanvraag van een conformiteitsattest bepalen, meer bepaald voor de elektronische aanvraagprocedure en de samenstelling van het aanvraagdossier.
```

### flemish-vlarem-ii-1995 p-c838b76466f43dc529bb350a (cited by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17, lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
ART. 3.2.1.1. (vanaf 2012-03-31)
Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een bestaande inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning.
```

### flemish-vlarem-ii-1995 p-b9a42b4b6ac6d8f803830a7d (cited by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17, lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
ART. 3.2.2.1. (vanaf 2012-03-31)
Met behoud van de afwijkende regeling inzake toepassing van de inplantingsregels, vermeld in artikel 3.2.1.1 en 3.2.2.2, gelden de overgangsbepalingen voor bestaande inrichtingen, vermeld in afdeling 3.2.1, niet voor onderdelen van een inrichting die na 1 januari 1993 bij een bestaande inrichting werden of worden gevoegd, ongeacht de grootte ervan.
```

### flemish-vlarem-ii-1995 p-771c269725015a8a314a71e7 (context by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17, lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
§ 5. De bepalingen van de paragrafen 1 tot en met 4 zijn van overeenkomstige toepassing op de meldingsplichtige inrichtingen.
```

### flemish-vlarem-ii-1995 p-cafd1dadd5b56693fbddd637 (cited by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17, lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
ART. 3.2.2.2. (vanaf 2017-02-23)
De inplantingsregels zijn niet van toepassing op de verandering van een bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op 1 januari 1993 was toegelaten.
In afwijking van het eerste lid gelden de inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, evenmin voor de verandering van de bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten.
```

### flemish-vlarem-ii-1995 p-6526b84d86a4bdf6d2a8afd3 (context by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17, lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
ART. 3.3.0.1. (vanaf 2017-02-23)
De bijzondere milieuvoorwaarden bestaan uit een coherent geheel van voorschriften, maatregelen en verplichtingen om de hinder en de risico's afkomstig van de exploitatie van de ingedeelde inrichting of activiteit, voor de mens en het milieu tot een aanvaardbaar niveau te beperken.
Als dat noodzakelijk is, of, in voorkomend geval, ter uitvoering van Europese verplichtingen worden in de meldingsakte en in de omgevingsvergunning, vermeld in artikel 2, eerste lid, 6° respectievelijk 7°, van het decreet van 25 april 2014, bijzondere milieuvoorwaarden bepaald ter voorkoming en bestrijding van :
1° hinder en risico's als gevolg van de directe of indirecte inbreng van stoffen, trillingen, warmte, licht of geluid in lucht, water of bodem die de gezondheid van de mens of de milieukwaliteit kunnen aantasten;
2° risico's op ongevallen als gevolg van de exploitatie en de gevolgen daarvan voor de gezondheid van de mens en het milieu;
3° hinder en risico's door uitputting van hernieuwbare en niet-hernieuwbare hulpbronnen, de verspilling van materialen en energie in het algemeen alsook de schadelijke gevolgen voor mens en milieu, verbonden aan materiaalgebruik en -verbruik;
4° mobiliteitshinder.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cf4b1778db45aaf2278b98e1 (context by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17)

```text
ART. 1.2.2.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-34030665bb225dc0df366df5 (cited by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17)

```text
§ 1. De Vlaamse minister kan bij gemotiveerd besluit individuele afwijkingen toestaan op de milieuvoorwaarden uit dit besluit, mits de aanvrager het bepaalde in het art. 4.1.2.1. naleeft.
In zoverre de bepalingen waarop de afwijking betrekking heeft tevens zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, geldt ze ook voor deze vergunningsvoorwaarden.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3770b179f1c045d1e83b1efb (context by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17)

```text
§ 2. De afwijking, vermeld in het eerste lid, is geldig tot een van de volgende gevallen zich voordoet :
1° de geldigheidsduur van de omgevingsvergunning waarop ze betrekking heeft verstrijkt;
2° als de afwijking voor een beperkte termijn is verleend : bij het verstrijken van die termijn;
3° als de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014, als gevolg van :
a) een evaluatie als vermeld in artikel 1.4.1.1 of 1.4.2.1, de bijzondere milieuvoorwaarden bijstelt en die strenger zijn dan de voorwaarden die gelden als gevolg van de verleende afwijking;
b) een verzoek of ambtshalve initiatief tot bijstelling van het voorwerp of de duur van de omgevingsvergunning, vermeld in artikel 83 van het decreet van 25 april 2014, de bijzondere milieuvoorwaarden bijstelt en die strenger zijn dan de voorwaarden die gelden als gevolg van de verleende afwijking;
4° de voorwaarden waarvan afwijking is verleend, worden opgeheven of vervangen door andere voorwaarden.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-0a2927a31bad7d07e3db97ef (context by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17)

```text
ART. 1.2.2ter.2. (vanaf 2017-02-23)
De afdeling Milieu, bevoegd voor de omgevingsvergunning, onderzoekt de ontvankelijkheid en volledigheid van de afwijkingsaanvraag.
Bij het onderzoek naar de ontvankelijkheid en volledigheid wordt nagegaan of de afwijkingsaanvraag de gegevens, vermeld in artikel. 1.2.2ter.1, § 2, bevat.
Als de afwijkingsaanvraag onvolledig is, vraagt de afdeling Milieu, bevoegd voor de omgevingsvergunning, de aanvrager met een beveiligde zending de ontbrekende gegevens of documenten binnen een termijn van dertig dagen, die ingaat op de dag na de datum van de verzending van het volledigheidsverzoek, bij de aanvraag te voegen.
Het resultaat van het onderzoek naar de ontvankelijkheid en volledigheid van de afwijkingsaanvraag wordt met een beveiligde zending meegedeeld aan de aanvrager binnen een termijn van dertig dagen, die ingaat vanaf de dag na de datum waarop de aanvraag is ingediend of vanaf de dag na de datum waarop de ontbrekende gegevens en documenten zijn ontvangen.
Als de aanvrager nalaat de ontbrekende gegevens of documenten, vermeld in het derde lid, binnen de termijn van dertig dagen bij de afwijkingsaanvraag te voegen, wordt de afwijkingsaanvraag van rechtswege als onvolledig beschouwd.
Als de afwijkingsaanvraag onontvankelijk of onvolledig is, wordt de procedure definitief stopgezet.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b9fd31ffcfaa296b934e1f92 (cited by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17)

```text
ART. 1.2.2ter.3. (vanaf 2017-02-23)
Voor afwijkingsaanvragen als vermeld in artikel 1.2.2.1, § 1, die betrekking hebben op de inplantingsregels en voor afwijkingsaanvragen als vermeld in artikel 1.4 van titel III van het VLAREM, zal de afdeling Milieu, bevoegd voor de omgevingsvergunning, op dezelfde dag dat met toepassing van artikel 1.2.2ter.2, vierde lid, aan de aanvrager wordt meegedeeld dat de aanvraag ontvankelijk en volledig is, de aanvraag ter beschikking stellen van de betrokken gemeente, met de opdracht om een openbaar onderzoek in te stellen.
Voor de organisatie van het openbaar onderzoek zijn de bepalingen van titel 3, hoofdstuk 5, van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning van overeenkomstige toepassing, waarbij :
1° de vergunningsaanvraag of de aanvraag tot omgevingsvergunning moet worden gelezen als de afwijkingsaanvraag;
2° de vergunningsaanvrager moet worden gelezen als de aanvrager van de afwijkingsaanvraag.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-bfee2d0b8d5db9062645182e (context by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17)

```text
ART. 1.2.2ter.4. (vanaf 2017-02-23)
Op dezelfde dag dat met toepassing van artikel 1.2.2ter.2, vierde lid, aan de aanvrager wordt meegedeeld dat de afwijkingsaanvraag ontvankelijk en volledig is, stelt de afdeling Milieu, bevoegd voor de omgevingsvergunning, de afwijkingsaanvraag ter beschikking van de GOVC, vermeld in artikel 40 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
De afdeling Milieu, bevoegd voor de omgevingsvergunning, brengt aan de GOVC advies uit binnen een termijn van zestig dagen vanaf de dag dat met toepassing van artikel 1.2.2ter.2, vierde lid, aan de aanvrager wordt meegedeeld dat de afwijkingsaanvraag ontvankelijk en volledig is. De afdeling Milieu, bevoegd voor de omgevingsvergunning, kan als ze dat noodzakelijk acht, het advies inwinnen van de adviesinstanties, vermeld in artikel 37 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
Als de aanvrager bij het indienen van de afwijkingsaanvraag vraagt om gehoord te worden, wordt hij gehoord door de GOVC.
De GOVC brengt op basis van het aanvraagdossier, het advies van de afdeling Milieu, bevoegd voor de omgevingsvergunning, en, in voorkomend geval, de adviezen die deze afdeling heeft ingewonnen, een advies uit binnen een termijn van negentig dagen vanaf de dag na de datum waarop de afwijkingsaanvraag aan haar ter beschikking is gesteld.
Voor de toepassing van dit artikel zetelen in de GOVC naast de personen, vermeld in artikel 40, § 1, 1° tot en met 4°, van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, de adviesinstanties die over de afwijkingsaanvraag een advies hebben uitgebracht.
```

### flemish-vlarem-ii-1995 p-6adb0ac793193ca61bf0e1bc (context by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17)

```text
§ 2. Onverminderd de bijzondere milieuvoorwaarden die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen worden opgelegd, gelden voor de stallen andere dan varkens- en pluimveestallen de volgende verbodsregels:
1° het is verboden inrichtingen omvattende één of meer stallen, andere dan varkens- en pluimveestallen, ongeacht het aantal dieren dat in de inrichting wordt gehouden, te exploiteren die geheel of gedeeltelijk gelegen zijn in een waterwin-gebied en/of een beschermingszone type I, II of III;
2° het is verboden inrichtingen omvattende één of meer stallen, andere dan varkens- en pluimveestallen met gezamenlijk meer dan 200 gespeende grote zoogdieren (rubrieken 9.4.2., 9.4.3. en 9.5. van de indelingslijst), meer dan 2.000 gespeende kleine herkauwers (rubriek 9.6 van de indelingslijst) of meer dan 10.000 gespeende konijnen, knaagdieren, e.d.(rubriek 9.7 van de indelingslijst) te exploiteren die geheel gelegen zijn in een gebied ander dan woongebieden met een landelijk karakter of agrarische gebieden.
Deze aantallen gelden ook bij cumulatie van deze categorieën op grond van volgende omrekeningsfactor:
1 gespeend groot zoogdier = 10 gespeende inheemse kleine herkauwers = 50 gespeende konijnen, knaagdieren, e.d..
3° Het is verboden inrichtingen omvattende één of meer stallen, andere dan varkens- en pluimveestallen met gezamenlijk meer dan 500 gespeende grote zoogdieren (rubrieken 9.4.2., 9.4.3. en 9.5. van de indelingslijst), meer dan 5.000 gespeende kleine herkauwers (rubriek 9.6 van de indelingslijst) of meer dan 25.000 gespeende konij-nen, knaagdieren, e.d.(rubriek 9.7 van de indelingslijst) te exploiteren die geheel gelegen zijn in een gebied ander dan agrarische gebieden.
Deze aantallen gelden ook bij cumulatie van deze categorieën op grond van volgende omrekeningsfactor: 1 gespeend groot zoogdier = 10 gespeende kleine herkauwers = 50 gespeende konijnen, knaagdieren, e.d..
```

### flemish-vlarem-ii-1995 p-020d9f5c70ef0bd72e1d8530 (cited by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17)

```text
§ 3. De verbod- en afstandsregels vermeld in § 1 en § 2 zijn niet van toepassing op proefdierinrichtingen. Voor de toepassing van deze bepalingen wordt onder proefdierinrichtingen verstaan : inrichtingen waar levende gewervelde dieren, met inbegrip van vrij levende en/of tot voortplanting in staat zijnde larvale vormen, met uitsluiting van andere foetale of embryonale vormen, worden gehouden die worden gebruikt in proeven, of voor proefdoeleinden zijn bestemd, met uitzondering van inrichtingen waar vee voor praktijkonderzoek wordt ingezet.
```

### flemish-vlarem-ii-1995 p-a137a7fed686d9005f4c4b05 (context by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17)

```text
ART. 5.9.8.4. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-17360744d20ce0488440cf06 (context by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17)

```text
ART. 5.9.6.1. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-740e3ff1afc43848dcb20658 (cited by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17)

```text
§ 1. Voor gemengde inrichtingen die varkens- en/of pluimveestallen omvatten, zijn de voor-schriften van dit hoofdstuk, met inbegrip van de verbods- en afstandsregels, onverminderd van toepassing op de varkensstallen respectievelijk de pluimveestallen behorende tot de gemengde inrichting.
```

### flemish-vlarem-ii-1995 p-b757187bc15609654ca50251 (cited by lk-a16ab656-09c3-4354-a179-5600c9e62d05; excerpt; retrieve the complete passage with source.passages)

```text
[... 4357 characters before]
verticaal of horizontaal worden geplaatst. Steeds moet de grond zodanig worden aangevuld, dat geen lucht bij de anoden wordt ingesloten. Waar ten gevolge van een anodische reactie gasontwikkeling kan worden verwacht (bv. zuurstofontwikkeling, of vorming van chloor bij hoge chloride-concentraties), moeten passende maatregelen worden genomen om dit gas te laten ontwijken. Er moet worden op gelet dat de grond omheen de anoden vochtig is en blijft. In droge gronden kiest men zo nodig meer dan één anode, of een horizontale. anode die een lagere anodestroomdichtheid geeft.
De gelijkrichterinstallaties moeten aan alle toepasselijke elektrische voorschriften voldoen. De uitgangsspanning van de gelijkrichter moet regelbaar zijn. De uitgaande stroom en spanning moeten gemakkelijk afleesbaar zijn met een meetfout van maximaal 2,5%. Het is aan te bevelen dat de wisselspanningscomponent (rimpel) van de secundaire spanning bij de ongunstigste belasting niet meer zou bedragen dan 10% van de afgegeven gelijkspanning dit met het oog op elektromagnetische storingen en beperking van de behoefte aan beschermstroom. Treden desondanks nog storingen op, bv. in communicatiesystemen, dan moeten deze worden geëlimineerd.
Voordat de stroom wordt ingeschakeld moet worden nagegaan of inderdaad de geleider naar de te beschermen ondergrondse opslagtank met de minpool (-) en de geleider naar het anodebed met de pluspool (+) is verbonden. Klemmen en draden moeten dienovereenkomstig duidelijk worden gemerkt.
3.3.4. Voedingskabels
Verbindingen in de voedingskabels moeten mechanisch voldoende sterk zijn, een goede elektrische geleiding waarborgen en bij voorkeur bovengronds worden aangebracht. Als zij toch moeten worden ingegraven, moeten zij zo worden afgedicht, dat onmogelijk vocht kan binnendringen en de elektrische isolatie intact blijft.
```

### flemish-vlarem-ii-1995 p-a16ab65609c3a35481795600 (cited by lk-a16ab656-09c3-4354-a179-5600c9e62d05)

```text
De ondergrondse kabels naar de anoden (positieve geleiders) moeten met bijzondere zorg worden geïnstalleerd, teneinde beschadiging van de isolatie te voorkomen, omdat aan deze elektrode snelle corrosie kan (zal) optreden.
Voor het aansluiten van voedingskabels op de kathodisch te beschermen tank, geldt verder hetzelfde als voor het aansluiten van meetdraden (cfr. 3.2.3.).
3.4. FUNCTIONELE CONTROLE EN ONDERHOUD
3.4.1. Criteria
Nadat de installatie is ingeschakeld moet worden nagegaan of deze doelmatig functioneert. Hiertoe
kunnen worden bepaald:
- potentiaal van de ondergrondse tank,
- beschermstroom,
- goede werking van de isolatie stukken,
- afwezig zijn van nadelige interferenties op andere ondergrondse constructies.
De bereikte potentiaal van de metalen opslagtank is het doorslaggevende criterium dat zal gehanteerd worden voor het bepalen van de goede werking en het effect van de kathodische bescherming.
In TABEL 3 zijn de grenswaarden van de potentiaal van verschillende metalen tén opzichte van de koper/kopersulfaat en de standaard waterstof (SHE) referentie-elektroden opgenomen. Een volledige bescherming wordt pas bereikt als op alle delen van de tank of de ondergrondse structuur de potentiaal gelijk is aan of negatiever is dan de waarden voor de bovengrens; voor aluminium geldt bovendien dat de potentiaal niet negatiever mag zijn dan de in Tabel 3 vermelde ondergrens.
Een te negatieve potentiaal moet hoe dan ook vermeden worden, omdat anders de uitwendige bekleding kan loskomen. Hierdoor kan de goede werking van de kathodische bescherming verloren gaan.
Tabel 3 Grenswaarden van de KB beschermingspotentiaal (in Volt)
Metaal of Legering | Koper/kopersulfaat (verzadigd) | Standaard waterstof-elektrode (SHE)
Staal/ijzer
bovengrens in:
* aërobe bodem | 0,85 | 0,53
* anaërobe bodem | 0,95 | 0,63
Koper/koperlegeringen
```

### flemish-vlarem-ii-1995 p-d657040b2ecca8ba919f03ff (context by lk-a16ab656-09c3-4354-a179-5600c9e62d05)

```text
bovengrens | -0,25 | + 0,07
Aluminium
bovengrens | 0,95 | 0,62
ondergrens | 1,20 | 0,88
Indien na een controle blijkt dat de bescherming niet aan de gestelde eisen voldoet, moet het kathodisch beschermingssysteem onmiddellijk worden hersteld, vervangen of bij geregeld.
3.4.2. Potentiaalmeting
De potentiaal van de ondergrondse metalen opslagtank wordt gemeten m.b.v. een gecalibreerde referentie -elektrode en een hoog-ohmige millivoltmeter.
Teneinde een voldoend nauwkeurige meting te kunnen uitvoeren moet de millivoltmeter normaliter een ingangsimpedantie bezitten van minstens 1 megaohm en geschikt zijn voor metingen in het veld.
De onnauwkeurigheid van de potentiaalaflezing Doet alleszins kleiner zijn dan 2% en de meter moet regelmatig op zijn nauwkeurigheid worden onderzocht.
De keuze van de referentie-elektrode voor de potentiaalmeting is in principe vrij. Veelal wordt voor metingen in de grond echter de (verzadigde) koper/kopersulfaat elektrode gebruikt, alhoewel de calomel elektrode (kwik/kwikchloride) of de zilver/zilver-chloride elektrode meer precies zijn (doch vaak ook minder robuust). De bevoegde corrosiedeskundige of het bevoegde corrosiebureau zal zorg dragen voor een regelmatige ijking van de referentie-elektrode (i.e. ten opzichte van de standaard waterstofelektrode) en voor de controle van de goede werking (minstens maandelijks). Een logboek van deze controles zal worden bijgehouden. Referentie-elektroden die een afwijking van meer dan 20 mV (koper/kopersulfaat) of 10 mV (calomel of zilver/zilver-chloride) t.o.v. de theoretische waarde vertonen zullen niet meer worden gebruikt. Theoretische waarden voor de verschillende referentieelektroden t.o.v. de standaard waterstof elektrode bij 25°C(SHE) worden gegeven in TABEL 4.
Tabel 4: Referentie-elektrode potentialen t.o.v. SHE (25°C)
Electrode | Potentiaal (in Volt vs.SHE)
Calomel (0,1 molair KCI) | + 0,334
Calomel (1 molair KCI) | + 0,280
Calomel (verzadigd KCI) | + 0,242
Zilver/Zilverchloride (0,1 molair KCI) | + 0,288
Zilver/Zilverchloride (1 molair KCI) | + 0,235
Zilver/Zilverchloride (3,6 molair KCI) | +0,211
Koper/Kopersulfaat (verzadigd CuS04) | + 0,32
Bij de meting van de potentiaal van een ondergrondse opslagtank dient de referentie-elektrode zo dicht mogelijk bij de tank te worden geplaatst. Tevens moet met het spanningsverlies in de bodem worden gerekend. In het algemeen blijkt het voldoende de referentie-elektrode recht boven de tank aan het grondoppervlak te plaatsen (Figuur 4). Een bruikbare methode voor het bepalen van het spanningsverlies is het voor korte tijd uitschakelen van de KB installatie. De toelaatbare onderbrekingsduur is afhankelijk van de zgn. depolarisatie, die o.m. door milieuomstandigheden wordt bepaald. Onder extreme omstandigheden (bv. zandgrond met hoge weerstand) moet die beperkt blijven tot max. 1 seconde per minuut.
```

### flemish-vlarem-ii-1995 p-2d933bc60009bab031c911f6 (context by lk-a16ab656-09c3-4354-a179-5600c9e62d05)

```text
Aard van het geluid | Richtwaarden uitgedrukt als LAeq,1s in dB(A)
overdag | ‘s avonds | ‘s nachts
- fluctuerend | toepasselijke waarde | toepasselijke waarde | toepasselijke waarde
- incidenteel | +15 | +10 | +10
- impulsachtig | toepasselijke waarde | toepasselijke waarde | toepasselijke waarde
- intermitterend | +20 | +15 | +15
Toepasselijke waarde:
voor nieuwe inrichtingen: richtwaarde in bijlage 4.5.4 verminderd met 5;
voor bestaande inrichtingen: richtwaarde in bijlage 4.5.4.
Deze richtwaarden zijn niet van toepassing op het in- en uitgaande weg- en luchtverkeer.
(verv. B.V.R. 19 januari 1999, art. 289, I: 1 mei 1999)]
BIJLAGE 5.17.4. (vanaf )
[1. Toepassingsgebied
Deze regels van goed vakmanschap regelen de uitvoering van de bepaling van de aanwezigheid van water en slib in de houder en van verontreinging buiten de houder in het kader van de periodieke onderzoeken die op de vergunningsplichtige en meldingsplichtige houders dienen uitgevoerd te worden.
2. Doel
De bepaling van de aanwezigheid van water en slib heeft tot doel de aanwezigheid van een agressief milieu in de houder te controleren. De aanwezigheid van het slib wijst per definitie op een agressief milieu. De aanwezigheid van water wijst op een agressief milieu indien de pH lager is dan 6 of indien de elektrische geleidbaarheid hoger is dan 300 µS/cm.
De bepaling van de verontreiniging buiten de houder heeft tot doel vast te stellen of vuloperaties geen aanleiding hebben gegeven tot morsingen die bodempollutie teweeg hebben gebracht.
3. Omstandigheden van uitvoering
Het eventueel aanwezig water en/of slib bevindt zich in principe op de bodem van de houder. Om een goede bemonstering te kunnen uitvoeren is het noodzakelijk dat de houder goed op afschot ligt, zodanig dat het eventueel aanwezige water en/of slib kan worden bemonsterd. De bemonstering en/of verwijdering van het slib wordt vergemakkelijkt door de aanwezigheid van een mangat.
De bepaling van de verontreiniging buiten de houder gebeurt in de nabijheid van het mangat.
```

### flemish-vlarem-ii-1995 p-839439c352c2f865e907d9ca (cited by lk-a16ab656-09c3-4354-a179-5600c9e62d05)

```text
De vaststelling van de bodemverontreiniging buiten de houder gebeurt door de deskundige op organoleptische basis.
De gebruikte toestellen en/of apparaten zin deskundig gereinigd en gespoeld zodanig dat kruiscontaminatie uitgesloten is.
4. Wijze van uitvoering
4.1. Water- en slibbemonstering en analyse
Water- en slibbemonstering gebeurt door middel van een in messing uitgevoerde sonde. Via de onderopening van de sonde kan het eventueel aanwezige water en/of slib worden bemonsterd. De onderopening sluit automatisch bij het aar boven halen van de sonde; hierdoor wordt het aanwezige slib/water gevangen in de sonde. Bij het bovenhalen laat men de sonde leeglopen boven een filter, die boven een scheitrechter in aangebracht. Het eventueel aanwezige slib wordt in de filter opgevangen. De vloeistof loopt doorheen de filter in de scheitrechter, waar de waterige fase zich ontmengt van de olieachtige fase. De waterfase wordt afgelaten uit de scheitrechter in een beker. Met behulp van een geijkte geleidbaarheidsmeter en een geijkte pHmeter worden respectievelijk de elektrische geleidbaarheid en de pH gemeten. De beoordeling gebeurt op volgende basis:
a) indien geen water en geen bezinksel in de houder wordt aangetroffen is verdere inwendige inspectie niet noodzakelijk;
b) indien bezinksel in de houder wordt aangetroffen is inwendige inspectie noodzakelijk;
c) indien alleen water in de houder wordt aangetroffen is inwendige inspectie noodzakelijk indien:
- de specifieke elektrische geleidbaarheid meer is dan 300 [mS/cm (verv. B.V.R. 28 november 2003, art. 55, I: 1 apri 2004)]
- de zuurtegraad lager is dan pH 6.
4.2. Vaststelling van bodemverontreiniging buiten de houder
De vaststelling van de bodemverontreiniging buiten de houder gebeurt door de deskundige op organoleptische basis. Hierbij wordt in de vulput (mangat) nagekeken of er zich geen morsingen hebben voorgedaa. Verder kunnen met behulp van een handboor op verschillende visuele plaatsen rond het vulpunt oppervlakkige monsters worden genomen. Op basis van geurwaarnemingen kan vastgesteld worden of er zich bodemverontreiniging heeft voorgedaan.
Indien uit de organoleptische waarnemingen bodemverontreinging blijkt, is nader bodemonderzoek noodzakelijk door een erkend deskundige (laboratorium). (verv. B.V.R. 19 januari 1999, art. 299, I: 1 mei 1999)]
BIJLAGE 5.17.5. (vanaf )
[1. CORROSIE VAN ONDERGRONDSE STRUCTUREN
1.1. INLEIDING
Van ondergrondse opslagtanks verwacht men een lange levensduur. Vele halen dit echter niet en falen door corrosie. Het gevolg is o.m. het verlies van de inhoud van de tank en een vervuiling van het milieu, met als resultaten een vernietiging van de lokale plantengroei, vervuiling van het grondwater en mogelijk zelfs veiligheids- of gezondheidsrisico's.
Het tijdig detecteren van corrosie bij ingegraven opslagtanks is niet eenvoudig en de kosten voor het herstellen van de corrosieschade liggen zeer hoog. Daarom moet men vooraf de risico's op corrosie onderzoeken en, op basis hiervan, een efficiënte bescherming tegen corrosie voorzien.
In deze tekst zullen de verschillende specifieke factoren, die het ondergronds corrosieproces beïnvloeden, behandeld worden en zal worden aangegeven hoe de corrosiviteit van een bepaalde bodem kan worden geschat. Tevens wordt beschreven hoe kan worden voorzien in een adequate corrosiebescherming, bijvoorbeeld d.m.v. een zgn. kathodische bescherming (KB).
1.2. CORROSIE: OMSCHRIJVING
```

### flemish-vlarem-ii-1995 p-861cf63ea76c5741742b0917 (context by lk-a16ab656-09c3-4354-a179-5600c9e62d05)

```text
Corrosie. is de fysische en chemische verandering van een metaal onder de invloed van een vochtig agressief milieu, waarbij zijn functionele eigenschappen degenereren. Metalen constructies in water of in een vochtige bodem kunnen ernstig worden aangetast. Vooral staal is erg gevoelig voor corrosie, maar ook zink (incl. gegalvaniseerd ijzer of staal), aluminium, lood en koper kunnen onder bepaalde omstandigheden corroderen.
Allerlei factoren spelen een rol in het corrosieproces van een metaal: de aard van het metaal, de aard van de bodem of het milieu (incl. de aanwezigheid en de samenstelling van het grondwater, de temperatuur, enz...), evenals uitwendige elektrische invloeden waaraan het materiaal mogelijk is blootgesteld (bv. zwerfstromen), of de doeltreffendheid van eventueel aanwezige beschermingen.
1.3. INVLOEDSFACTOREN EN BIJZONDERE CORROSIEPROBLEMEN BIJ ONDERGRONDSE STRUCTUREN
1.3.1. Het zuurstofgehalte
Corrosie betekent in vele gevallen het vormen van metaaloxides. Hiervoor is de aanwezigheid van zuurstof in de grond noodzakelijk (tenzij bij aantasting door sommige zuren en bij bacteriologische corrosie). Het totaal zuurstofgehalte is afhankelijk van de grond, en in het bijzonder van de porositeit. Het zuurstofgehalte varieert eveneens als functie van de temperatuur en de druk van de externe atmosfeer. Zo zal - in principe - in goed verluchte gronden de corrosiereactie vlugger kunnen verlopen dan in gronden waar de zuurstoftoevoer belemmerd wordt. Dit is in praktijk echter vaak net niet het geval, door een veelheid van andere secundaire factoren, waaronder het optreden van differentiële beluchting, of door bacteriologische activiteit in anaërobe gronden.
De samenstelling van de lucht in de grond is gelijkaardig aan die boven de grond, maar de C02-concentratie ligt iets hoger tengevolge van de biologische processen in de grond.
Tenslotte is de zuurstoftoevoer boven het grondwaterniveau groter dan eronder.
1.3.2. Differentiële beluchting
Wanneer de zuurstoftoevoer verschilt tussen twee zones van een opslagtank, kan dit tot significante corrosieproblemen leiden. Immers, het gevolg hiervan is het ontstaan van een galvanische zuurstofcel. Zo' n situatie kan bv. ontstaan wanneer een gedeelte van de tank onder het grondwaterniveau ligt, of wanneer verschillende zijden van de tank zij n blootgesteld aan sterk ongelijksoortige bodemsoorten. Dit laatste kan bijvoorbeeld gebeuren wanneer een nieuwe tank op de ongeroerde bodem van een kuil wordt geplaatst en (slechts gedeeltelijk) met een verschillende grondsoort wordt omstort.
1.3.3. Het watergehalte
De aanwezigheid van water is een noodzaak voor de goede werking van de corrosiecellen. Grote verschillen in watergehalte zijn te vinden boven het grondwaterniveau {eronder is de grond immers verzadigd aan water). Het water is hier gevangen in de poriën tussen de grondkorrels, terwijl er eveneens waterdoorsijpeling aanwezig is tengevolge van regen, het smelten van sneeuw, enz...
Het is dus dit water, afhankelijk van de lokale klimaatsomstandigheden, dat samen met de elektrische geleidbaarheid (zie verder), het zuurstof- en het C02-gehalte de belangrijkste parameters voor de ondergrondse corrosie vormt. Water dat C02 bevat zal bij voorkeur basische carbonaten oplossen, waardoor de buffercapaciteit verminderd wordt en mogelijk de pH van de bodem gaat dalen.
Ook organische stoffen in het grondwater zijn in dit opzicht belangrijk. Deze organische stoffen zijn voornamelijk afkomstig van rottende planten en van de bacteriologische activiteit. Ze worden door het water in de bovenste humusrijke . grondzones geabsorbeerd en degraderen voor het grootste deel tijdens de doorsijpeling. De zuren vormen de belangrijkste fractie. Zo kan het grondwater in veengronden pH-waarden tot 3 bereiken; Over het algemeen moet het grondwater onder humusrijke grond als corrosief beschouwd worden.
De organische zuren die in sommige gronden door microbiologische processen gevormd worden (bv. melk-, wijnsteen-, citroen-, boter- en salicylzuur) zijn niet stabiel in de grond. Maar, zoals de anorganische zuren (bv. koolzuur) zorgen ze wel voor een versnelde 'oplossing van de minerale bestanddelen in het grondwater.
1.3.4. Chemische eigenschappen van de grond
De pH-waarde - De pH-waarde van een bodem wordt bepaald door het koolzuurgehalte, 'de mineralen, de organische en anorganische zuren geproduceerd door de micro-organismen en, meer recentelijk, door de vervuilingen tengevolge van de menselijke activiteiten (bv. zure regen, bemesting, strooizouten, ...).
Meestal zal men een pH tussen 5 en 8 vinden. Bij deze pH-condities zal de corrosiviteit door andere factoren dan de pH bepaald worden. In ontkalkte gronden, turfgronden, vervuilde gronden en gronden gelegen onder zuur plantaardig materiaal (bv. onder naaldbomen) kan de pH tot 4,5 - 3,5 dalen. Onder deze omstandigheden kan er bv. op staal geen sprake meer zijn van een passiverende roestlaag.
Oplosbare zouten - Deze ontstaan door de actie van het grondwater op de grondmineralen. De zoutconcentratie is relatief laag (tussen 8O.en 1500 ppm) in gebieden met weinig regenval. In regio's met hevige neerslag stijgt de zoutconcentratie in de diepere ondergronden, en dit tengevolge van de beduidende uitloging.
In droge gebieden ligt het zoutgehalte meestal hoog. Deze zouten blijven immers bij het verdampen van het water achter in de bovenste grondlagen. Zo vindt men ook hoge zoutconcentraties in gebieden waar vroeger zeebeddingen waren. Verdamping beïnvloedt vooral de natriumsulfaat- en de natriumchlorideconcentraties.
Het natuurlijk zoutgehalte kan plaatselijk verstoord worden door bemesting, industrieel afval of strooizouten.
```

### flemish-vlarem-ii-1995 p-ac07e306df4ffd434a0a0d0e (context by lk-a16ab656-09c3-4354-a179-5600c9e62d05)

```text
- H. Steinrath, "Untersuchungsmethoden zur Beurteilung der Aggressivität von Böden" (Methoden voor de beoordeling van bodemagressiviteit) , 1966, DVGW, Eschborn;
- A.W. Peabody, "Control of pipeline corrosion", NACE, Houston;
- J.H. Morgan, "Cathodie Protection", NACE, Houston.
Bij twijfel of betwisting, zal de textuur van de bodem (zie corrosiviteitsfactor 2.1.) vastgesteld worden aan de hand van de 'elutreerbare fractie'. Geëigende bepalingstechnieken zijn beschreven in de hierboven geciteerde bronnen (DIN 50 929 en H. Steinrath, "Untersuchungsmethoden zur Beurteilung der Aggressivität von Böden"), alsmede in ASTM 0422.
M.b.t. het gebruik van apparatuur, zal het bevoegde corrosiebureau of de bevoegde corrosiedeskundige zorg dragen voor een regelmatige ijking of controle van de goede werking (in principe minstens maandelijks). Een logboek van deze controles zal worden bijgehouden.
2.2.1 Bepaling van de specifieke weerstand van de bodem (bodemresistiviteit)
Voor- de bepaling van de resistiviteit van de bodem mag een van de drie volgende technieken worden aangewend:
1° In-situ 4 punts Wenner methode;
2° In-situ Sensor Tube methode;
3° On-site bepaling van de resistiviteit van een grondmonster ('soil box' methode): Hierbij worden de grondmonsters veelal genomen door middel van een grondboring (typische diameter = 70 mm). Van de genomen monsters wordt direct de specifieke elektrische bodemweerstand bepaald.
Voor geëigende bepalingstechnieken wordt verwezen naar de normen ASTM G57, NP A 05-250/251 (Annexe A), of BS CP 1013.
2.2.2. Bepaling van de pH waarde en waterinhoud (vochtgehalte)
De pH-waarde van de bodem wordt in-situ bepaald, door het rechtstreeks plaatsen van de pHelektrode in de grond. Indien de bodem te droog is om een stabiele en betrouwbare aflezing te krijgen, of op het ogenblik van de meting te droog is in vergelijking met normale seizoensomstandigheden, wordt hij bevochtigd met gedestilleerd water tot een representatief vochtgehalte. Vóór elke test, of minstens tijdens de dag van de meting, zal de pH meter en -elektrode zijn gecalibreerd geworden met geschikte ijkvloeistoffen. Na de test wordt de pH-elektrode grondig met water gespoeld, teneinde eventuele grondresten te verwijderen en beschadiging van het elektrode-membraan te voorkomen.
Geëigende pH-bepalingstechnieken zijn verder beschreven in de normen ASTM G5l en BS-1377. Waterinhoud (vochtgehalte) kan worden bepaald als beschreven in BS 1377.
2.2.3. Potentiaalmeting van de ondergrondse structuur en bepaling van de redoxpotentiaal van de bodem
De meting van de elektrochemische potentiaal van de ondergrondse structuur (opslagtank, met eventueel verbindingsleidingen) gebeurt met behulp van een regelmatig gecalibreerde referentieelektrode en meetapparatuur zoals beschreven onder 3.4.2. (cfr.infra). Bij moeilijke stabilisatie (mogelijk het gevolg van zwerfstromen) wordt met de meest ongunstige waarde (d.w.z. de minst negatieve) rekening gehouden. Ter detectie van zwerfstromen kan eventueel een continue potentiaalmeting en -registratie gedurende een aantal uren (of dagen) worden uitgevoerd. Hiertoe bestaan in de handel speciale dataloggers of recorders.
De bepaling van de redoxpotentiaal van de bodem gebeurt aan de hand van een meting van de evenwichtspotentiaal van een geplatineerde. platinumelektrode, die (tijdelijk) in de bodem wordt geplaatst in de buurt van de opslagtank. De potentiaalmeting gebeurt analoog aan de hierboven beschreven potentiaalmeting van de ondergrondse structuur en wordt slechts uitgevoerd nadat de potentiaal van de platinumelektrode voldoende gestabiliseerd is. Bij moeilijke stabilisatie wordt de - meest ongunstige waarde (d.w.z. de laagste waarde: minst positieve of meest negatieve) genomen.
Overige details van een geëigende bepalingstechniek zijn beschreven in de norm BS CP 1021.
2.3. ALGEMENE BEMERKINGEN
Bij de tijdelijke aanwezigheid van een bronbemalings- of draineringsinstallatie op het ogenblik van het bodemonderzoek, zal het grondmonster op representatieve wijze worden bevochtigd met het opgepompte grondwater.
```

### flemish-vlarem-ii-1995 p-ebc1cedfe7ddf4cf4647fb0e (cited by lk-a16ab656-09c3-4354-a179-5600c9e62d05)

```text
De instrumenten en bij horende uitrusting moeten in een goede conditie worden gehouden en regelmatig op hun nauwkeurigheid worden onderzocht. Hierbij zal door de bevoegde corrosiedeskundige of het bevoegde corrosiebureau een logboek van de verrichte verificaties worden bijgehouden.
[2.4. CODES VAN GOEDE PRAKTIJK
De bepaling van de corrosiviteit van de bodem dient te gebeuren overeenkomstig deze bijlage of volgens enige andere gelijkwaardige code van goede praktijk aanvaard door een milieudeskundige erkend in de discipline bodemcorrosie. (ing. BVR 19 januari 1999, art. 299, I: 1 mei 1999)]
3. KATHODISCHE BESCHERMING
3.1. ALGEMEEN
Diverse internationale standaarden of codes van goede praktijk kunnen als leiddraad dienen voor een
correcte uitvoering van een kathodische bescherming (KB) van een ondergrondse structuur.
Voorbeelden zijn:
- Ontwerptekst voor Belgische Norm (‘Protection Cathodique’) - NBN Document 207 CR/23, dd. 1989-12-07;
- Nederlandse Praktijkrichtlijn NPR 6912: "Kathodische Bescherming";
- British Standard: Code of Practice C.P. 1021: "Cathodic protection";
- NACE International: Recommended Practice RP0285: "Control of external corrosion on metallic buried, partially buried, or submerged liquid storage systems;
- NACE International: Recommended practice RP0169: "Control of external corrosion on underground or submerged metallic piping systems".
Deze, of gelijkwaardige richtlijnen, zijn aanvaardbaar in het kader van de huidige VLAREM bepalingen als code van goede praktijk voor het ontwerp, installatie en onderhoud van een KB installatie. Een aantal concrete richtlijnen en vereisten worden hieronder samengevat.
De verplichte controles en hun periodiciteit zijn vermeld in de VLAREM hoofdtekst.
Diverse internationale standaarden (o.m. NACE Recommended practices) bevatten tevens interessante technische aanwijzingen voor de correcte uitvoering van elektrische isolaties of het aanbrengen of de controle van bekledingen (zie verder).
3.2. ONTWERP VAN DE TE BESCHERMEN CONSTRUCTIE (OPSLAGHOUDER EN LEIDINGEN)
3.2.1. Bekleding van de ondergrondse opslaghouder (en leidingen in contact met de grond)
Toepassing van kathodische bescherming vereist een hiertoe geschikte uitwendige bekleding van de metalen tankwand . Deze bekleding moet inert zijn, voldoende elektrisch isoleren en bovendien goed op het metaal hechten teneinde indringen van water tussen bekleding en tankwand te voorkomen. Bij het aanvullen van de tanksleuf moeten stenen en andere materialen die de tankbekleding kunnen beschadigen, worden verwijderd.
Een aantal veel gebruikte bekledingsmaterialen zijn beschreven onder 1.4.2 hierboven. Bekledingen met verzeepbare verven mogen niet onder de grond in combinatie met kathodische bescherming worden toegepast, aangezien deze vlug zullen beschadigd worden.
```

### flemish-vlarem-ii-1995 p-71ab20279cc1ddbee380faa6 (context by lk-a16ab656-09c3-4354-a179-5600c9e62d05)

```text
3.2.2. Elektrische isolatie
Het te beschermen object moet normaliter elektrisch worden gescheiden van niet in de bescherming op te nemen elektrisch geleidende constructies, zoals aansluitende leidingen, mantelbuizen, pijpondersteuningen, constructies van gewapend beton en bovengrondse constructies.
(NOTA: aansluitende ondergrondse leidingen zijn vaak de eerste bron van lekken tengevolge van corrosie; het verdient dan ook aanbeveling deze leidingen -waar mogelijk- in de KB installatie op te nemen.)
De elektrische scheiding kan worden verkregen door het inbouwen van isolatiestukken zoals koppelingen, afstandhouders, enz.
Deze isolatiestukken kunnen onder andere worden toegepast :
- bij aansluitingen op transportleidingen zowel in toevoer- als in distributieleidingen, evenals op de overgang naar bovengrondse apparatuur;
- bij de verbinding van twee verschillende metalen, waarbij galvanische corrosie zou kunnen ontstaan;
- op daartoe noodzakelijke plaatsen in zwerfstroomgebieden;
- bij metalen mantelbuisconstructies, doorvoeringen in gewapend beton of in andere geleidende constructies (afstandhouders).
Anderzijds moet men er zich van verzekeren dat er een elektrische continuïteit bestaat van de verschillende delen van de te beschermen ondergrondse constructie.
Op plaatsen waar een ontvlambaar gasmengsel kan voorkomen, moeten tevens maatregelen worden genomen die vonkvorming uitsluiten. Het volledige KB systeem dient bovendien te voldoen aan alle wettelijke bepalingen terzake m.b.t. elektrische installaties (AREI).
Het verdient verder aanbeveling de te beschermen tank op voldoen de afstand van andere geleidende objecten te plaatsen. De aanbevolen minimumafstanden zijn:
- tussen twee ondergrondse houders: 0,5 m
- tot ondergrondse hoogspanningsleidingen of mastfunderingen van bovengrondse hoogspanningsleidingen: 5 m
- tot bovengrondse hoogspanningsleidingen, gerekend vanaf de verticale projectie tot leidingen:
25 m.
3.2.3. Meetpunten en aansluiting meetdraden
Meetpunten voor potentiaal-, spannings-, stroom- en/of isolatiemetingen moeten op een voldoend aantal plaatsen zijn aangebracht teneinde de werking van de kathodische bescherming te kunnen beoordelen.
Alle (elektrische) aansluitingen moeten zorgvuldig en vakkundig worden uitgevoerd, zodat een goede hechting en een goede elektrische geleiding ook in de toekomst zijn verzekerd. Voor een blijvend goede verbinding kunnen meetdraden bij voorkeur worden aangesloten m.b.v. thermietlassen. Mechanische verbindingen mogen eveneens worden toegepast mits een blijvend elektrisch contact is verzekerd.
Het einde van de meetdraad moet zodanig (in een aansluitkast) zijn gemonteerd dat potentiaalmetingen makkelijk uitvoerbaar zijn. Meetaansluitingen moeten bij voorkeur tot boven het maaiveld reiken en eindigen in een beschermde ruimte, meestal een aansluitpot of een holle paal. De meetdraden moeten bovendien lang en sterk genoeg zijn om breuk te vermijden. Een doorsnede van 10 mm2 is gebruikelijk.
```

### flemish-vlarem-ii-1995 p-32476da2d24a6789c56f3572 (context by lk-a16ab656-09c3-4354-a179-5600c9e62d05)

```text
Alle verbindingen met geïsoleerde meetdraden en alle blanke delen van de meetdraden moeten worden bekleed met elektrisch isolerend materiaal. Bij beklede constructies moet bij na-isolatie het gebruikte elektrisch isolatiemateriaal zowel hechten op de isolatie van de constructie als op de draadisolatie.
3 .3. ONTWERP EN UITVOERING VAN HET KATHODISCH BESCHERMINGSSYSTEEM
3.3.1. Algemeen
Algemeen kunnen twee courante soorten kathodische beschermingssystemen worden onderscheiden:
- kathodische bescherming door galvanische anoden (zie 3.3.2);
- kathodische bescherming met een uitwendige stroombron (zie 3.3.3).
De keuze tussen beide typen wordt onder andere bepaald door ecomische overwegingen, onderhoud, aanwezigheid van zwerfstromen, benodigde beschermstroom, aanwezigheid van meer dan één te beschermen ondergrondse constructie, geometrie van de situatie, etc. Algemeen is kathodische bescherming met behulp van galvanische anoden normaliter slechts aangewezen: bij gronden met een resistiviteit lager dan 3.000 ohm.cm (soms 5.000 ohm.cm) ; indien slechts relatief kleine beschermingsstromen moeten geleverd worden; en bij afwezigheid van zwerf stromen. In andere gevallen is een kathodische bescherming met opgedrukte stroom (uitwendige stroombron) veelal aangewezen.
Naast bovenstaande KB technieken is het in bijzondere gevallen soms mogelijk een afdoende kathodische bescherming te bekomen door een derde techniek, nl. het zgn. draineren van zwerfstromen.
Het ontwerp en de dimensionering van gelijk welk kost-effectief en degelijk functionerend KB systeem is een vrij specialistische aangelegenheid die de gepaste ervaring en opleiding vereist. Het ontwerp van het KB systeem zal o.m. gebaseerd zijn op volgende gegevens:
- bodemcorrosiviteit (o.m. resistiviteit, pH, anaëroob milieu);
- aard en toestand van de uitwendige tankbekleding;
- eventuele zwerfstroominvloed;
- beschermstrocm nodig voor het bereiken van de gestelde potentiaalwaarden.
De benodigde beschermingsstroom variëert eveneens als functie van diverse van de hierboven genoemde parameters, o.m. de aard en toestand van de uitwendige tankbekleding. Enkele bruikbare richtwaarden voor typische beschermingsstroom-dichtheden bij diverse types bekleding zijn:
- Asfaltbitumen (nieuw) : 10 à 100 microampere/m2 (< 1 mA/m2)
- Polyethyleen: 1 à 10 microampere/ m2 (< 0,1 mA/m2)
- Butylrubber: 50 à 100 microampere /m2
- Epoxyharsen: variabel, doch meestal hoger dan de bovenstaande waarden.
Voornoemde waarden zijn benaderend en sterk afhankelijk van allerlei andere factoren, met name o.m. van de eventuele aanwezigheid van beschadigingen ontstaan bij het leggen, de bodemsoort, enz. Voor een beschadigde bekleding bedraagt de dichtheid van de nodige beschermingsstroom vaak meer dan 10 mA/m2 (voor onbeklede metalen is dit vaak in de buurt van 30 à 50 mA/m2).
3.3.2. Galvanische anoden
```

### flemish-vlarem-ii-1995 p-201430e6108c892b7088d560 (context by lk-a16ab656-09c3-4354-a179-5600c9e62d05)

```text
§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen duidelijk en leesbaar aangebracht:
1° het nummer van de houder;
2° de naam of de codenummers of -letters van de opgeslagen brandbare vloeistof;
3° het waterinhoudsvermogen van de houder.
Deze paragraaf is niet van toepassing op opslagplaatsen voor brandbare vloeistoffen die uitsluitend bestemd zijn voor de verwarming van gebouwen.
```

### flemish-vlarem-ii-1995 p-d6eb4f121fc17f4de327100e (cited by lk-a16ab656-09c3-4354-a179-5600c9e62d05)

```text
ART. 5.6.1.2.4. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-49485fc9ef475d381f7fc595 (context by lk-a16ab656-09c3-4354-a179-5600c9e62d05)

```text
§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-c8eb7cb63a5b359c049016fc (context by lk-a16ab656-09c3-4354-a179-5600c9e62d05)

```text
§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 10.000 l, en de leidingen die erbij horen:
1° binnen een waterwingebied of een beschermingszone type I of II, of
2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5.
Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief".
De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van deze paragraaf mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-8502942c46fd4781339d9502 (cited by lk-a16ab656-09c3-4354-a179-5600c9e62d05)

```text
§4. Kathodische bescherming:
1° als het resultaat van het onderzoek, vermeld in paragraaf 3, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het onderzoek, vermeld in paragraaf 3, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval dient een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd te worden; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het onderzoek, vermeld in paragraaf 3, "weinig corrosief" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk.
De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV.
```

### flemish-vlarem-ii-1995 p-3f8e12cc0872ee0ce846c621 (context by lk-a16ab656-09c3-4354-a179-5600c9e62d05)

```text
§5. De houders worden met een laag aarde, zand of een ander aangepast inert materiaal van ten minste 50 cm dik, bedekt.
Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-8ec21e11a4ba8fa5d05b60e3 (context by lk-a16ab656-09c3-4354-a179-5600c9e62d05)

```text
§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen aangebracht :
1° het nummer van de houder;
2° de naam of de codenummers of -letters van de opgeslagen vloeistof;
3° de gevarenpictogrammen;
4° het waterinhoudsvermogen van de houder.
De aanduidingen moeten duidelijk leesbaar zijn.
Deze paragraaf is niet van toepassing op opslagplaatsen voor gevaarlijke vloeistoffen van groep 2 die uitsluitend bestemd zijn voor de verwarming van gebouwen.
```

### flemish-vlarem-ii-1995 p-725efafd3b85f63f3e659451 (cited by lk-a16ab656-09c3-4354-a179-5600c9e62d05)

```text
ART. 5.17.4.2.4. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-734d9dc076b33c99e85c211a (context by lk-a16ab656-09c3-4354-a179-5600c9e62d05)

```text
§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-423e269bbe29bc276653c710 (context by lk-a16ab656-09c3-4354-a179-5600c9e62d05)

```text
§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 5000 l, of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l, en de leidingen die erbij horen:
1° binnen een waterwingebied of een beschermingszone type I of II, of
2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5.
Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief".
De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van deze paragraaf mag afgezien worden wanneer de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-3b54b1d97a35ba5f336799e0 (cited by lk-a16ab656-09c3-4354-a179-5600c9e62d05)

```text
§4. Kathodische bescherming:
1° als het resultaat van het onderzoek, vermeld in paragraaf 3, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het onderzoek, vermeld in paragraaf 3, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval wordt een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het onderzoek, vermeld in paragraaf 3, "weinig corrosief" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk.
De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV.
```

### flemish-vlarem-ii-1995 p-c5fd880d4397da222221ded9 (context by lk-a16ab656-09c3-4354-a179-5600c9e62d05)

```text
§5. De houders worden met een ten minste 50 cm dikke laag aarde, zand of een ander aangepast inert materiaal bedekt.
Er worden maatregelen getroffen om de doorgang van motorvoertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-2f93e72319af4fe25d235fa4 (context by lk-a16ab656-09c3-4354-a179-5600c9e62d05)

```text
§4. Paragraaf 1 tot en met 3 gelden voor installaties geplaatst na 1 januari 2009.
```

### flemish-vlarem-ii-1995 p-7ab08eeb4a18321553821fce (cited by lk-a16ab656-09c3-4354-a179-5600c9e62d05)

```text
ART. 5.17.3.1.7. (vanaf 2015-06-01)
Voor ondergrondse gasreservoirs en gasleidingen gekoppeld aan deze reservoirs, geplaatst na 1 januari 2009, gelden bijkomend de volgende voorschriften:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de installatie, de bekleding en de uitrusting worden uitgevoerd volgens een code van goede praktijk;
2° bij gevaar voor overstroming of hoge waterstand worden de nodige voorzieningen aangebracht om te beletten dat een reservoir zou worden opgelicht;
3° de vereiste maatregelen worden getroffen om de ondergrondse reservoirs en leidingen maximaal te beschermen tegen mechanische beschadiging;
4° de ondergrondse houders worden met een ten minste 50 cm dikke laag grond of een ander aangepast inert materiaal bedekt. Voor LPG-houders met een maximaal inhoudsvermogen van 5.000 l volstaat een bedekking van 30 cm in plaats van 50 cm, mits de bovenzijde van de houder over de gehele lengte en over voldoende breedte tegen graafwerken wordt beschermd door een oordeelkundig geplaatst kunststofnet.
De ondergrondse metalen reservoirs en leidingen worden voorzien van een bekleding met een totale diëlektrische weerstand van ten minste 10 kV.
Vóór de plaatsing van een metalen houder en de erbij horende leidingen:
a) binnen een waterwingebied of een beschermingszone type I of II,
of
b) in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn,
wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5. Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief". De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van bovenvernoemde bepaling van corrosiviteit mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
Kathodische bescherming:
1° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval wordt een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek "weinig corrosief" is, is kathodische bescherming niet noodzakelijk.
Bij kathodische bescherming wordt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal gebracht van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt dit potentiaal ten minste -950 mV.
Bij kathodische bescherming zijn de bovengrondse leidingen geïsoleerd van de ondergrondse leidingen.
5° nadat het reservoir in de uitgraving is geplaatst en alvorens hij wordt bedekt, gaat de milieudeskundige in de discipline bodemcorrosie na of de bekleding van het reservoir nog in goede staat verkeert en of de diëlektrische weerstand ervan voldoende is; indien dit niet het geval is, wordt de oorzaak opgespoord en verholpen, waarna de diëlektrische weerstand opnieuw wordt gemeten; teneinde de bekleding niet te beschadigen, mag bij een controlemeting niet getest worden op een hogere diëlektrische weerstand dan de door de constructeur gewaarborgde diëlektrische weerstand;
```

### flemish-vlarem-ii-1995 p-60e856b825203c2499c1a6ca (context by lk-a16ab656-09c3-4354-a179-5600c9e62d05)

```text
6° de aanvulling van de uitgraving alsook de eventuele ophoging gebeurt met niet-corrosieve grond met korrelgrootte kleiner dan 2 mm en voor zover noodzakelijk mag een verharding ter bescherming tegen mechanische beschadiging door motorvoertuigen aangebracht worden;
7° de exploitant beschikt over een attest van een milieudeskundige in de discipline bodemcorrosie; het attest vermeldt ten minste:
a) de goedkeuring van de bekleding van het reservoir en van de ondergrondse leidingen, rekening houdend met de bodemgesteldheid;
b) de goedkeuring van de keuze van de kathodische bescherming als deze is vereist;
c) het resultaat van de meting van de diëlektrische weerstand van de bekleding, vermeld in punt 4°;
d) de polarisatiepotentiaal van het te beschermen oppervlak gemeten ten opzichte van de Cu/CuSO4 referentie-elektrode.
De exploitant houdt het attest ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder.
```

### flemish-energy-decree-2010 p-d16733db86b5d91cd6bb3562 (context by lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6)

```text
De verplichtingen zoals vermeld in artikel 9.3.1 worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter. Wanneer er meerdere eigenaars, opstalhouders of erfpachters zijn, rust deze verplichting op elk van hen.
```

### flemish-energy-decree-2010 p-2df7698c0dd533daccfc6c6a (cited by lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6)

```text
In afwijking van artikel 9.2.10/2 kan tot uiterlijk 1 januari 2025 voor publieke gebouwen met een bruikbare vloeroppervlakte van maximaal 500 m2 een bestaand nog geldig energieprestatiecertificaat voor publieke gebouwen gebruikt worden om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2.
In afwijking van het eerste lid vervalt de geldigheid van het energieprestatiecertificaat voor publieke gebouwen als er een energieprestatiecertificaat voor niet-residentiële gebouwen of een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt wordt.
Als de metingen voor de opmaak van het energieprestatiecertificaat publieke gebouwen opgestart zijn voor 1 januari 2023, mag het EPC publieke gebouwen door de energiedeskundige uiterlijk op 1 februari 2024 ingediend worden en kan de gebruiker het EPC publieke gebouwen gebruiken onder de voorwaarden, vermeld in het eerste en tweede lid, om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2.
```

### flemish-energy-decree-2010 p-94a8f039c69a392a7051b3ca (context by lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6)

```text
§ 1. Onder de voorwaarden, vermeld in dit artikel, kunnen schulden kwijtgescholden worden die het OCMW heeft ten aanzien van het Vlaamse Gewest in het kader van de toekenning van steun voor energetische renovatieprojecten van noodkoopwoningen, nadat een noodkoper in gebreke is gebleven bij de terugbetaling van een noodkooplening.
De kwijtschelding wordt beperkt tot het bedrag van de onbetaalde hoofdsom van de noodkooplening waarvoor de noodkoper in gebreke blijft, verminderd met een franchise van 750 euro per individuele lening die ten laste blijft van het OCMW.
De kwijtschelding kan alleen worden ingeroepen nadat het OCMW de lening aan de noodkoper heeft opgezegd overeenkomstig de bepalingen die zijn opgenomen in de leningsovereenkomst die is afgesloten tussen het OCMW en de noodkoper, en nadat het OCMW aanspraak heeft gemaakt op de realisatie van de gestelde zakelijke en persoonlijke zekerheden.
Als een kwijtschelding is verleend, worden alle bedragen die het OCMW ontvangt van de noodkoper die in gebreke blijft, onmiddellijk overgemaakt aan het Vlaamse Gewest. Daarbij kunnen eventuele gerechtskosten die met de verdere invordering gepaard gaan, in mindering worden gebracht.
Als de kwijtschelding volledig of gedeeltelijk wordt geweigerd door een fout of nalatigheid van het OCMW, ongeacht enig opzet daartoe, wordt de uitstaande schuld ten aanzien van het Vlaamse Gewest en voor het bedrag dat niet kwijtgescholden wordt, door het OCMW afgelost. Het VEKA kan daarvoor de modaliteiten bepalen.
```

### flemish-energy-decree-2010 p-c9e3bb5ce5b8e3ce108c20fd (context by lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6)

```text
De verplichting, vermeld in artikel 9.2.8, §1, eerste lid en artikel 9.2.8/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in artikel 9.2.8, § 1, eerste lid en artikel 9.2.8/1, §1, eerste lid.
```

### flemish-energy-decree-2010 p-817b2f4ff9f0fcb02cfaf197 (cited by lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6)

```text
De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft.
Als de gebruiker van het publieke gebouw, vermeld in het eerste lid, niet tegelijkertijd ook de eigenaar, of de houder van een zakelijk recht de erfpachter of de opstalhouder ervan is, dan wordt door de eigenaar, of de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het publieke gebouw bestaat door respectievelijk de erfpachter of de opstalhouder, een kopie van het geldig energieprestatiecertificaat niet-residentiële gebouwen aan de gebruiker bezorgd.
In afwijking van het eerste en tweede lid, kan de gebruiker, eigenaar of de houder van een zakelijk recht die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichting, vermeld in het eerste en tweede lid.
```

### flemish-energy-decree-2010 p-fa106950edd35e135b228501 (context by lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6)

```text
In afwijking van artikel 9.2.1, § 5 en onverminderd artikel 9.2.5 komen vanaf 1 januari 2022 enkel nog energieprestatiecertificaten residentiële gebouwen die zijn opgemaakt vanaf 1 januari 2019 in aanmerking voor de verplichting, vermeld in artikel 9.2.3 en artikel 9.2.3/1.
```

### flemish-vlarem-ii-1995 p-17b38cddffbcef15d0b4da57 (context by lk-b2ac177a-99e0-4aeb-b383-776eb8d51c24)

```text
§ 4. De inrichting wordt uitsluitend gebruikt voor het bewaren en opbaren van lijken. Elke andere activi­teit die verband houdt met de begrafenison­derneming dient in lokalen te gebeu­ren die niet in recht­streekse verbin­ding staan met de lokalen vermeld in § 1, sub 2° en sub 3°.
```

### flemish-vlarem-ii-1995 p-b2ac177a99e0aaeb7383776e (cited by lk-b2ac177a-99e0-4aeb-b383-776eb8d51c24)

```text
§ 5. De lokalen waar voedsel voorbereid en uitge­deeld wordt mogen niet in rechtstreekse verbinding staan met de lokalen vermeld in § 1, sub 1°, sub 2°, sub 3° en sub 4°.
```

### flemish-vlarem-ii-1995 p-3aa62763a5e874c4980488d7 (context by lk-b2ac177a-99e0-4aeb-b383-776eb8d51c24)

```text
§ 6. De lokalen en ruimten worden doeltreffend ge­ventileerd. Deze ventilatie is geen bron van geur- of geluidshin­der voor de omwonen­den.
```

### flemish-vlarem-ii-1995 p-f17cbebc7a2e3c937c48e784 (context by lk-b2ac177a-99e0-4aeb-b383-776eb8d51c24)

```text
ART. 5.9.4.6. (vanaf 2010-03-05)
...
```

### flemish-vlarem-ii-1995 p-e6c0f7a3cc5db9512e8356b5 (cited by lk-b2ac177a-99e0-4aeb-b383-776eb8d51c24)

```text
ART. 5.35.1.2. (vanaf 2010-03-05)
Bouw
```

### flemish-vlarem-ii-1995 p-09d865463330abeaba03910f (cited by lk-b2ac177a-99e0-4aeb-b383-776eb8d51c24)

```text
§ 1. De inrichting bestaat uit tenminste de volgende ruimten:
1° een plaats bestemd voor het in- en uitladen van de lijken;
2° een lokaal bestemd voor de lijkverzorging, in voor­komend geval met inbegrip van de balseming;
3° een bewaarruimte voor de lijken, die ofwel is inge­richt in het lokaal bedoeld in sub 2°, ofwel met dit lokaal in recht­streekse verbinding staat;
4° een lokaal bestemd voor het opbaren van de lij­ken;
5° een wachtkamer voorzien van een vestiaire en een toilet ten behoeve van de bezoekers.
```

### flemish-vlarem-ii-1995 p-aebe44e3c9ead1250e784202 (context by lk-b2ac177a-99e0-4aeb-b383-776eb8d51c24)

```text
§ 2. De schikking van de plaats bedoeld in § 1, sub 1° is zodanig dat het laden en lossen van de lijken aan het zicht van derden is onttrok­ken.
```

### flemish-vlarem-ii-1995 p-9469038074c22fa57f8dce4f (context by lk-b2ac177a-99e0-4aeb-b383-776eb8d51c24)

```text
ART. 5.34.0.1. (vanaf )
Voor inrichtingen, bedoeld onder ru­briek 34 van de indelings­lijst, worden geen secto­rale voor­schriften bepaald. De alge­mene bepalingen en eventuele bij­zondere voorwaarden zijn onvermin­derd van toepas­sing.
```

### flemish-vlarem-ii-1995 p-487b00b697adf4e5c7ceeb9e (cited by lk-b2ac177a-99e0-4aeb-b383-776eb8d51c24)

```text
ART. 5.35.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrichtin­gen bedoeld in rubriek 35 van de inde­lingslijst
```

### flemish-vlarem-ii-1995 p-a5e0a52f32bc34548b80b73b (context by lk-b2ac177a-99e0-4aeb-b383-776eb8d51c24)

```text
ART. 5.35.1.4. (vanaf )
Lokaal bestemd voor het opbaren van lijken
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-a969a7b615e4aa654c03e17e (context by lk-b2ac177a-99e0-4aeb-b383-776eb8d51c24)

```text
33.4. | opslag van papierdeeg, papier, karton en van waren uit papier en karton, met uitzondering van de opslag, vermeld in rubriek 48, met een capaciteit van : Uitzondering : bibliotheken en klassementen zijn niet in deze rubriek ingedeeld.
33.4. | 1° | | | | als de inrichting volledig is een industriegebied ligt
33.4. | 1° | | | | a) | | | meer dan 20 ton tot en met 200 ton in een lokaal | | | | 3
33.4. | 1° | | | | b) | | | meer dan 200 ton tot en met 800 ton in openlucht | | | | 3
33.4. | 1° | | | | c) | | | meer dan 200 ton in een lokaal | | | | 2 | T
33.4. | 1° | | | | d) | | | meer dan 800 ton in openlucht | | | | 2 | T
33.4. | 2° | | | | als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt
33.4. | 2° | | | | a) | | | meer dan 10 ton tot en met 20 ton in een lokaal | | | | 3
33.4. | 2° | | | | b) | | | meer dan 100 ton tot en met 200 ton in openlucht | | | | 3
| | | | | c) | | | meer dan 20 ton in een lokaal | | | | 2 | T
| | | | | d) | | | meer dan 200 ton in openlucht | | | | 2 | T
34. | Reinigingsmiddelen (zepen, detergenten of soortgelijke producten) en poetsmiddelen
34.1. | zeepziederijen en inrichtingen die grondstoffen vervaardigen voor de producten van oppervlakteactieve stoffen of verwerken voor technische doeleinden met een geïnstalleerde totale drijfkracht van:
34.1. | 1° | | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 3
34.1. | 1° | | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 3
34.1. | 2° | | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 2 | M
34.1. | 2° | | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 2 | M
34.1. | 3° | | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 1 | M | A | M2
34.1. | 3° | | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 1 | M | A | M2
34.2. | inrichtingen voor het bereiden en verpakken van reinigingsmiddelen en poetsmiddelen met een geïnstalleerde totale drijfkracht van:
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-1d36e56dc9d1e611c8d8e99e (cited by lk-b2ac177a-99e0-4aeb-b383-776eb8d51c24)

```text
34.2. | 1° | | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 3 | | | | O
34.2. | 1° | | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 3 | | | | O
34.2. | 2° | | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 2 | M | | | A
34.2. | 2° | | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 2 | M | | | A
34.2. | 3° | | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 1 | M | A | M2 | B
34.2. | 3° | | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 1 | M | A | M2 | B
34.3. | opslagplaatsen voor reinigingsmiddelen en poetsmiddelen met een capaciteit van meer dan 10 ton, met uitzondering van de opslagplaatsen, vermeld in 17 en 48 | | | | | | | | | | | 2 | | | | O
35. | Rouwkamers
35. | waar regelmatig, langer dan 24 uur, overleden personen worden geplaatst in afwachting van begraving of verassing | | | | | | | | | | | 2
36. | Rubber (rubber en andere elastomeren)
36.1. | inrichtingen voor het vervaardigen van synthetische rubber | | | | | | | | | | | 1 | M | A | M2 | B
36.2. | Bandenfabrieken | | | | | | | | | | | 1 | M | A | M2 | A
36.3. | inrichtingen voor het vervaardigen en behandelen van producten op basis van elastomeren:
36.3. | 1° | | met een geïnstalleerde totale drijfkracht:
36.3. | 1° | | a) | | | 1) | | | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
36.3. | 1° | | a) | | | 2) | | | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
36.3. | 1° | | b) | | | 1) | | | | | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | A
36.3. | 1° | | b) | | | 2) | | | | | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | A
36.3. | 2° | | [...]
36.4. | opslagplaatsen voor rubber en voor rubberen voorwerpen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van:
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-8c8f4a37d3cee0bcfccd9a14 (context by lk-b2ac177a-99e0-4aeb-b383-776eb8d51c24)

```text
36.4. | 1° meer dan 10 ton in een lokaal | | | | | | | | | | | 2 | T
36.4. | 2° meer dan 100 ton in openlucht | | | | | | | | | | | 2 | T
```

### flemish-vlarem-ii-1995 p-f690caeffafc9e38df7d4dfd (context by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
Er is een diepgaand onderzoek naar de hydraulische eigenschappen nodig om het stroompatroon van het grondwater in de omringende lagen te beoordelen op basis van informatie over de hydraulische geleidbaarheid van de gesteentemassa, scheuren en de hydraulische gradiënten.
1.2.4. Geochemische beoordeling
Er is diepgaand onderzoek naar de samenstelling van het gesteente en het grondwater nodig voor een beoordeling van de huidige samenstelling van het grondwater en de mogelijke ontwikkeling daarvan in de tijd, de aard en hoeveelheid van scheuren opvullende mineralen, alsmede een kwantitatieve
mineralogische beschrijving van het opberggesteente. Het effect van variabiliteit op het geochemische systeem dient te worden beoordeeld.
1.2.5. Beoordeling van het effect op de biosfeer
Er is onderzoek nodig naar de biosfeer waarop de ondergrondse opslagplaats effect zou kunnen hebben. Er zijn referentiestudies nodig om plaatselijke natuurlijke achtergrondniveaus van relevante stoffen te definiëren.
1.2.6. Beoordeling van de operationele fase
Voor de operationele fase dient de analyse het volgende aan te tonen :
1. de stabiliteit van de onderaardse ruimten overeenkomstig punt 1.2.2;
2. er is geen onaanvaardbaar risico dat er een route ontstaat van de afvalstoffen naar de biosfeer;
3. er zijn geen onaanvaardbare risico's die van invloed zijn op de exploitatie van de opslagplaats.
Tegelijk met het aantonen van de operationele veiligheid moet een systematische analyse van de exploitatie van de opslagplaats worden gemaakt op basis van specifieke gegevens over de afvalboekhouding, het beheer van de voorziening en het exploitatieplan. Aangetoond dient te worden
dat de afvalstoffen niet op een zodanige chemische of fysische wijze met het gesteente zullen reageren dat de sterkte en dichtheid van het gesteente kunnen worden aangetast en de opslagplaats zelf in gevaar kan worden gebracht. Om deze redenen mogen, naast de krachtens artikel 5, lid 3, van de richtlijn afvalstoffen uitgesloten afvalstoffen, afvalstoffen die onder de opslagomstandigheden(temperatuur, vochtigheid) spontaan kunnen ontbranden, gasvormige producten, vluchtige afvalstoffen en afvalstoffen die afkomstig zijn van inzameling in de vorm van ongeïdentificeerde mengsels niet worden aanvaard.
Nagegaan dient te worden welke specifieke incidenten in de operationele fase kunnen leiden tot het ontstaan van een route tussen de afvalstoffen en de biosfeer. De verschillende typen potentiële operationele risico's dienen in specifieke categorieën te worden ondergebracht. De mogelijke effecten ervan dienen te worden beoordeeld. Aangetoond dient te worden dat er geen onaanvaardbaar risico bestaat dat de opslagplaats zodanig deformeert dat er een verbinding met de biosfeer kan ontstaan.
Er dient te worden gezorgd voor maatregelen voor noodsituaties.
1.2.7. Langetermijnbeoordeling
Teneinde aan de doelstellingen van duurzaam storten te voldoen, moet de risicobeoordeling ook betrekking hebben op de lange termijn. Er dient met zekerheid te worden vastgesteld dat er na beëindiging van de actieve exploitatie van de ondergrondse opslagplaats ook op lange termijn geen routes naar de biosfeer ontstaan.
Ten aanzien van de barrières van de ondergrondse opslaglocatie (bijvoorbeeld de kwaliteit van de afvalstoffen, aangelegde structuren, aanaarding en afdichting van schachten en boorgaten), het gedrag van het opberggesteente, de omringende lagen en de deklaag is een kwantitatieve langetermijnbeoordeling nodig op basis van voor de opslagplaats specifieke gegevens of voldoende voorzichtige veronderstellingen. Daarbij dient rekening te worden gehouden met de geochemische en geohydrologische omstandigheden zoals de grondwaterstroom (zie de punten 1.2.3 en 1.2.4), de doeltreffendheid van de barrière, de natuurlijke binding aan de grond alsmede de uitloging van de gestorte afvalstoffen.
De veiligheid op lange termijn van een ondergrondse opslagplaats dient te worden aangetoond door middel van een veiligheidsbeoordeling. Deze dient een beschrijving te omvatten van de begintoestand op een nauwkeurig omschreven tijdstip (bijvoorbeeld het tijdstip van sluiting) gevolgd door een scenario van belangrijke veranderingen die in de loop van de geologische tijd zijn te verwachten. Ten slotte moeten de gevolgen van het vrijkomen van relevante stoffen uit de ondergrondse opslagplaats worden beoordeeld voor verschillende scenario's waarin rekening wordt gehouden met de mogelijke langetermijnontwikkeling van de biosfeer, de geosfeer en de ondergrondse opslagplaats.
Bij de beoordeling van de langetermijnrisico's van afvalstortplaatsen dient geen rekening te worden gehouden met stutten en de bekleding van de onderaardse ruimten vanwege de beperkte levensduur ervan.
```

### flemish-vlarem-ii-1995 p-1e20de527da9e06bf4572687 (cited by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
1.2.8. Milieueffectbeoordeling van de oppervlakte-ontvangstfaciliteiten
Hoewel de op de opslaglocatie aanvaarde afvalstoffen wellicht bestemd zijn voor ondergrondse verwijdering, dienen ze alvorens hun eindbestemming te bereiken aan het oppervlak te worden gelost, getest en mogelijk opgeslagen. De ontvangstfaciliteiten dienen zodanig te worden ontworpen en geëxploiteerd dat schade aan de gezondheid van de mens en het plaatselijke milieu wordt voorkomen. Ze moeten aan dezelfde eisen voldoen als alle andere ontvangstfaciliteiten voor afvalstoffen.
1.2.9. Beoordeling van overige risico's
Ter bescherming van werknemers mogen afvalstoffen alleen in een ondergrondse opslagplaats worden opgeborgen die volledig is gescheiden van mijnbouwactiviteiten. Aanvaarding van afvalstoffen is niet toegestaan als deze gevaarlijke stoffen bevatten of kunnen doen ontstaan die de gezondheid van de mens kunnen schaden, zoals ziektekiemen van besmettelijke ziekten.
2. AANVAARDINGSCRITERIA VOOR ONDERGRONDSE OPSLAGPLAATSEN : ALLE TYPEN
2.1. Uitgesloten afvalstoffen
In het licht van de punten 1.2.1-1.2.8 is het niet toegestaan afvalstoffen die na storting ongewenste fysische, chemische of biologische veranderingen kunnen ondergaan, in ondergrondse opslagplaatsen te aanvaarden. Hierbij gaat het om de volgende afvalstoffen :
a) afvalstoffen, genoemd in artikel 5, lid 3, van de richtlijn afvalstoffen;
b) afvalstoffen en houders die onder de opslagomstandigheden met water of met het opberggesteente kunnen reageren, wat kan leiden tot :
- een verandering in het volume;
- het ontstaan van ontvlambare of toxische of explosieve stoffen of gassen; of
- andere reacties die de operationele veiligheid en/of de integriteit van de geologische barrière kunnen aantasten.
Afvalstoffen die met elkaar kunnen reageren, moeten worden gedefinieerd en in verenigbaarheidsgroepen worden ingedeeld; de verschillende groepen moeten in de opslagplaats fysiek gescheiden blijven.
c) afvalstoffen die biologisch afbreekbaar zijn;
d) afvalstoffen die een penetrante geur hebben;
e) afvalstoffen die een gas-luchtmengsel kunnen voortbrengen dat toxisch of explosief is; dit geldt in het bijzonder voor afvalstoffen die :
- toxische gasconcentraties teweegbrengen vanwege de partiële druk van hun bestanddelen;
- bij verzadiging binnen een houder concentraties vormen die hoger zijn dan 10 % van de concentratie die met de onderste explosiegrens overeenkomt;
f) afvalstoffen met onvoldoende stabiliteit om aan de geomechanische omstandigheden te beantwoorden;
g) afvalstoffen die onder de opslagomstandigheden ontvlambaar zijn of ontvankelijk zijn voor zelfontbranding, gasvormige producten, vluchtige afvalstoffen en afvalstoffen die afkomstig zijn van inzameling in de vorm van ongeïdentificeerde mengsels;
```

### flemish-vlarem-ii-1995 p-fa2203a8e7942053626ee5ad (cited by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
h) afvalstoffen die ziektekiemen van besmettelijke ziekten bevatten of kunnen doen ontstaan (reeds bepaald in artikel 5, lid 3, onder c), van de richtlijn afvalstoffen).
2.2. Lijsten van afvalstoffen die geschikt zijn voor ondergrondse opslagplaatsen
Inerte afvalstoffen, gevaarlijke en niet gevaarlijke afvalstoffen, die niet krachtens 2.1 en 2.2 zijn uitgesloten, kunnen geschikt zijn voor ondergrondse opslagplaatsen.
De lidstaten kunnen lijsten opstellen van afvalstoffen die aanvaardbaar zijn in ondergrondse opslaginstallaties in overeenstemming met de klassen, vermeld in artikel 4 van de richtlijn afvalstoffen.
2.3. Risicobeoordeling van specifieke opslagplaatsen
Aanvaarding van afval op een bepaalde opslagplaats moet worden onderworpen aan een voor die opslagplaats specifieke risicobeoordeling.
De in punt 1.2 beschreven beoordelingen voor de op een ondergrondse opslagplaats te aanvaarden afvalstoffen dienen aan te tonen dat de mate van isolering van de biosfeer aanvaardbaar is. Aan de criteria dient onder opslagomstandigheden te worden voldaan.
2.4. Aanvaardbaarheidsvoorwaarden
Afvalstoffen mogen alleen worden opgeborgen in een ondergrondse opslagplaats die volledig is gescheiden van mijnbouwactiviteiten.
Afvalstoffen die met elkaar kunnen reageren, moeten worden gedefinieerd en in categorieën worden ingedeeld; de verschillende categorieën moeten in de opslagplaats fysiek gescheiden blijven.
3. AANVULLENDE OVERWEGINGEN : ZOUTMIJNEN
3.1. Belang van de geologische barrière
In de veiligheidsfilosofie voor zoutmijnen vervult het gesteente dat de afvalstoffen omgeeft, een dubbele rol :
- het fungeert als opberggesteente waarin de afvalstoffen worden ingekapseld.
- samen met de boven- en onderliggende ondoordringbare gesteentelagen (bijvoorbeeld anhydriet) werkt het gesteente als een geologische barrière, die is bedoeld om te voorkomen dat grondwater in de stortplaats binnendringt en om waar nodig te voorkomen dat vloeistoffen of gassen uit het opslaggebied ontsnappen. Schachten of boorgaten die door de geologische barrière heen gaan, moeten tijdens de exploitatie zijn afgedicht om binnendringing van water te voorkomen en moeten na beëindiging van de exploitatie van de stortplaats hermetisch worden afgesloten. Als de winning van mineralen langer doorgaat dan de exploitatie van de stortplaats, moet het stortgebied na beëindiging van de exploitatie worden afgedicht met een hydraulisch ondoordringbare dam die dient te worden gebouwd aan de hand van de berekende hydraulische bedrijfsdruk die met de diepte overeenkomt, zodat water dat in de nog geëxploiteerde mijn sijpelt, niet in het stortgebied kan doordringen.
- bij opslag in zoutmijnen wordt ervan uitgegaan dat het zout volledige insluiting biedt. De afvalstoffen zullen alleen met de biosfeer in contact komen bij een calamiteit of een gebeurtenis in de geologische tijd, zoals een aardverschuiving of erosie (bijvoorbeeld ten gevolge van het stijgen van de zeespiegel).
De kans dat de afvalstoffen tijdens de opslag veranderen, moet gering zijn. De gevolgen van dergelijke rampscenario's moeten in aanmerking worden genomen.
3.2. Langetermijnbeoordeling
Het aantonen van de veiligheid op lange termijn van de ondergrondse opslag in zoutgesteente dient voornamelijk te geschieden door het aanwijzen van zoutgesteente als de barrière. Zoutgesteente voldoet aan de eis dat het ondoordringbaar is voor gassen en vloeistoffen, dat het in staat is de afvalstoffen vanwege zijn convergente gedrag te omsluiten en dat het de afvalstoffen aan het einde van het transformatieproces geheel afsluit.
Het convergente gedrag van het zoutgesteente is derhalve niet in tegenspraak met de eis dat de onderaardse ruimten tijdens de exploitatiefase stabiel moeten zijn. De stabiliteit is van belang om de operationele veiligheid te waarborgen en de integriteit van de geologische barrière voor onbepaalde tijd te handhaven, zodat de biosfeer blijvend wordt beschermd. De afvalstoffen moeten permanent van de biosfeer worden geïsoleerd. Gecontroleerde verzakking van de deklaag of andere defecten die na verloop van lange tijd optreden, zijn alleen aanvaardbaar als kan worden aangetoond dat zich uitsluitend breukvrije transformaties zullen voordoen, dat de integriteit van de geologische barrière gehandhaafd blijft en dat er geen routes ontstaan waarlangs water in contact kan komen met de afvalstoffen of waarlangs afvalstoffen of bestanddelen ervan naar de biosfeer kunnen migreren.
```

### flemish-vlarem-ii-1995 p-f771d7c29977bd6ad86e3028 (context by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c; excerpt; retrieve the complete passage with source.passages)

```text
4. AANVULLENDE OVERWEGINGEN : HARD GESTEENTE
Diepe opslag in hard gesteente wordt hier gedefinieerd als ondergrondse opslag op een diepte van enkele honderden meters, waarbij hard gesteente verschillende soorten stollingsgesteenten omvat zoals graniet of gneis, en ook sedimentgesteente zoals kalksteen en zandsteen kan omvatten.
4.1. Veiligheidsfilosofie
Diepe opslag in hard gesteente is een geschikte manier om te voorkomen dat toekomstige generaties met de verantwoordelijkheid voor de afvalstoffen worden belast, aangezien de opslagplaats een zodanige constructie dient te hebben dat deze passief is en geen onderhoud behoeft. Bovendien mag de constructie terugwinning van de afvalstoffen of de mogelijkheid tot het nemen van corrigerende maatregelen in de toekomst niet in de weg staan. Voorts dient de opslagplaats zo te zijn ontworpen, dat negatieve milieueffecten of mogelijke problemen die het resultaat zijn van de activiteiten van de huidige generatie, niet op toekomstige generaties worden afgewenteld.
Het hoofduitgangspunt van de veiligheidsfilosofie ten aanzien van de ondergrondse opslag van afvalstoffen is isolatie van de afvalstoffen van de biosfeer, alsmede natuurlijke binding aan de grond van verontreinigende stoffen die uit het afval weglekken. Voor sommige typen gevaarlijke stoffen en afvalstoffen is de noodzaak gebleken om de samenleving en het milieu te beschermen tegen voortdurende blootstelling gedurende lange perioden. Een lange periode betekent enkele duizenden jaren. Diepe opslag van afvalstoffen in hard gesteente kan inderdaad zulk een beschermingsniveau bieden. Deze opslag kan plaatsvinden in een voormalige mijn, waar de mijnbouwactiviteiten zijn beëindigd, of in een nieuwe opslaginstallatie.
In geval van opslag in hard gesteente is totale insluiting niet mogelijk. In dat geval moet een ondergrondse opslagplaats zodanig worden geconstrueerd, dat natuurlijke binding aan de grond in de omringende lagen de effecten van verontreinigende stoffen dermate opvangt, dat deze geenonomkeerbare negatieve effecten hebben op het milieu. Dit betekent dat het vermogen van de directe omgeving om verontreinigende stoffen af te zwakken en af te breken de aanvaardbaarheid van het vrijkomen van stoffen uit een dergelijke installatie zal bepalen.
Aan de eisen van de waterkaderrichtlijn van de EU (2000/60/EG) kan alleen worden voldaan door aan te tonen dat de installatie op lange termijn veilig is (zie punt 1.2.7). De beoordeling van een systeem voor diepe opslag dient op holistische wijze te geschieden, rekening houdend met de coherente functie van verschillende onderdelen van het systeem. Bij diepe opslag in hard gesteente zullen de afvalstoffen onder de grondwaterspiegel liggen. Artikel 11, lid 3, onder j), van de richtlijn verbiedt in het algemeen de rechtstreekse lozing van verontreinigende stoffen in het grondwater.
Krachtens artikel 4, lid 1, onder b), punt i), van diezelfde richtlijn dienen de lidstaten maatregelen te nemen ter voorkoming van de achteruitgang van de toestand van alle grondwaterlichamen. Voor diepe opslag in hard gesteente wordt aan deze eis voldaan door te voorkomen dat lozingen van gevaarlijke stoffen uit de opslagplaats de biosfeer en de voor de biosfeer toegankelijke bovenste delen van het grondwatersysteem bereiken in hoeveelheden of concentraties die schadelijke effecten zullen hebben. Daarom is een beoordeling van de waterstroombanen naar en in de biosfeer nodig.
Het effect van variabiliteit op het geohydraulische systeem dient te worden beoordeeld.
Bij diepe opslag in hard gesteente kan gasvorming optreden ten gevolge van aantasting van afvalstoffen, verpakking en aangelegde structuren op lange termijn. Hiermee dient rekening te worden gehouden bij het ontwerpen van locaties voor diepe opslag in hard gesteente.
Bijlage B
OVERZICHT VAN DE OPTIESVOOR STORTPLAATSEN WAARIN DE RICHTLIJN STORTEN VAN AFVALSTOFFEN VOORZIET
(Subafdeling 5.2.4.1)
Inleiding
Figuur 1 geeft een overzicht van de opties voor stortplaatsen voor afvalstoffen zoals die in de richtlijn betreffende het storten van afvalstoffen zijn opgenomen, samen met enkele voorbeelden van subcategorieën van de voornaamste stortplaatsklassen. Het uitgangspunt (linkerbovenhoek) is een afvalstof die moet worden gestort. Overeenkomstig artikel 6, onder a), van de richtlijn afvalstoffen is vóór het storten van de meeste afvalstoffen enige vorm van behandeling vereist. De algemene definitie van « behandeling « is vrij ruim en de invulling ervan wordt grotendeels aan de bevoegde instanties in de lidstaten overgelaten. Er wordt van uitgegaan dat de afvalstoffen niet tot een van de in artikel 5, lid 3, van de richtlijn afvalstoffen genoemde categorieën behoren.
Stortplaats voor inerte afvalstoffen
De eerste vraag die een antwoord behoeft, zou kunnen zijn of de afvalstoffen al dan niet als gevaarlijk zijn ingedeeld. Als de afvalstoffen niet gevaarlijk zijn (overeenkomstig de richtlijn betreffende gevaarlijke afvalstoffen (91/689/EG) en de huidige lijst van afvalstoffen), zou de volgende vraag kunnen zijn of de afvalstoffen al dan niet inert zijn. Als de afvalstoffen aan de criteria voor op een inerte stortplaats te storten afvalstoffen voldoen (klasse A, zie figuur 1 en tabel 1), is het toegestaan ze op een stortplaats voor inerte afvalstoffen te storten.
Inerte afvalstoffen kunnen ook op stortplaatsen voor niet gevaarlijke afvalstoffen worden gestort, mits ze voldoen aan de daarvoor geldende criteria (wat in het algemeen het geval zal zijn).
Stortplaats voor niet gevaarlijke afvalstoffen, met inbegrip van subcategorieën
Als de afvalstoffen noch gevaarlijk noch inert zijn, zijn ze niet gevaarlijk en moeten ze op een stortplaats voor niet gevaarlijke afvalstoffen worden gestort. De lidstaten kunnen in overeenstemming met hun nationale afvalbeheersstrategieën subcategorieën van stortplaatsen voor niet gevaarlijke afvalstoffen definiëren, zolang aan de eisen van de richtlijn afvalstoffen wordt voldaan. In figuur 1 worden de dr
[... 1670 more characters]
```

### flemish-vlarem-ii-1995 p-7cf6a7aff8539eb6f486a972 (cited by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c, lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11, lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
§ 3. Artikel 5.2.6.2.1, artikel 5.2.6.3.2, § 2, § 3 en § 4, artikel 5.2.6.6.1, § 1, en artikel 5.2.6.8, § 1, § 3 en § 4, zijn niet van toepassing op afvalvoorzieningen die voor 1 mei 2006 zijn gestopt met het aanvaarden van afval of die de sluitingsprocedures afronden in overeenstemming met de toepasselijke communautaire of nationale wetgeving of met door de Openbare Vlaamse Afvalstoffenmaatschappij goedgekeurde programma's, en die uiterlijk op 31 december 2010 daadwerkelijk gesloten zijn.
BIJLAGE 5.2.6.2. (vanaf 2008-08-25)
1. Beleid ter voorkoming van zware ongevallen
Het beleid ter voorkoming van zware ongevallen en het veiligheidsbeheersysteem van de exploitant moeten in verhouding staan tot de gevaren voor zware ongevallen die de afvalvoorziening oplevert. Bij de uitvoering daarvan zal met de volgende elementen rekening worden gehouden :
1° het preventiebeleid voor zware ongevallen moet de algemene doelen en handelingsbeginselen van de exploitant bevatten met betrekking tot de beheersing van de gevaren voor zware ongevallen;
2° het veiligheidsbeheersysteem moet het deel van het algemene beheersysteem omvatten dat betrekking heeft op de organisatiestructuur, de verantwoordelijkheden, de praktijken, de procedures, de processen en de middelen voor de vaststelling en de uitvoering van het beleid ter voorkoming van zware ongevallen;
3° het veiligheidsbeheersysteem moet ingaan op de volgende zaken :
a) organisatie en personeel - de taken en verantwoordelijkheden van het personeel dat betrokken is bij het beheer van grote gevaren, op alle niveaus van de organisatie; de opleidingsbehoeften van het personeel bepalen en het aanbieden van de noodzakelijke opleidingen, en zorgen voor betrokkenheid van werknemers en, als dat van toepassing is, toeleveringsbedrijven;
b) in kaart brengen en evalueren van grote gevaren - de goedkeuring en uitvoering van procedures voor het systematisch in kaart brengen van grote gevaren die voortkomen uit normale of bijzondere werkzaamheden, en beoordeling van de waarschijnlijkheid en ernst ervan;
c) operationele controle - de goedkeuring en uitvoering van procedures en instructies voor een veilige exploitatie, met inbegrip van het onderhoud, van de inrichting, processen, apparatuur en tijdelijke stilleggingen;
d) management van verandering - de goedkeuring en toepassing van procedures voor de planning van aanpassingen aan of het ontwerp van nieuwe afvalvoorzieningen;
e) planning voor noodsituaties - de goedkeuring en toepassing van procedures voor het in kaart brengen van voorzienbare noodsituaties door middel van systematische analyse, en voor het opstellen, testen en beoordelen van noodplannen om op dergelijke noodsituaties te reageren;
f) monitoring van de prestaties - de goedkeuring en toepassing van procedures voor de doorlopende beoordeling van de overeenstemming met de doelstellingen van het preventiebeleid voor zware ongevallen en het veiligheidsbeheersysteem van de exploitant, en de mechanismen voor het onderzoeken en het treffen van corrigerende maatregelen in gevallen van niet-naleving. De procedures moeten het systeem van de exploitant voor de rapportage van zware ongevallen of bijna-ongevallen bestrijken, in het bijzonder de voorvallen die te maken hebben met het falen van beschermende maatregelen, alsook het onderzoek daarnaar en de follow-up op basis van de verworven kennis;
g) audit en toetsing - de goedkeuring en toepassing van procedures voor de periodieke systematische toetsing van het preventiebeleid voor zware ongevallen en de effectiviteit en geschiktheid van het veiligheidsbeheersysteem; de gedocumenteerde toetsing van de prestaties van het beleid en het veiligheidsbeheersysteem en de bijstelling daarvan door het hoger kader. »
2. Informatie die aan de door de federale overheid aangewezen instantie bevoegd voor civiele veiligheid moet worden bezorgd met oog op de kosteloze en automatische verstrekking van deze informatie aan het betrokken publiek.
1. De naam van de exploitant en het adres van de afvalvoorziening;
2. De identiteit, met vermelding van de beklede functie, van de persoon die de informatie verstrekt;
3. Een bevestiging dat de afvalvoorziening is onderworpen aan de afdeling 5.2.6 en bijlagen 5.2.6.1 tot 5.2.6.3 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne en, indien van toepassing, dat de informatie met betrekking tot de in artikel 5.2.6.3.2. bedoelde elementen bij de bevoegde autoriteit is ingediend;
4. Een uitleg in duidelijke en begrijpelijke woorden van de werkzaamheid of werkzaamheden die op het terrein worden verricht;
5. De gangbare namen of de generieke namen of de algemene gevarenclassificatie van de stoffen en preparaten die bij de afvalvoorziening zijn betrokken, alsook van het afval dat tot een zwaar ongeval zou kunnen leiden, met een indicatie van hun belangrijkste gevaarskenmerken;
```

### flemish-vlarem-ii-1995 p-3213d60add37bf625fed6ff5 (cited by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11, lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
6. Algemene informatie over de aard van de gevaren voor zware ongevallen, met inbegrip van de potentiële effecten daarvan op de omwonende bevolking en het omliggende milieu;
7. In zoverre beschikbaar, adequate informatie over de maatregelen die de betrokken bevolking moet nemen en over de manier waarop ze zich moeten gedragen in het geval van een zwaar ongeval;
8. Een bevestiging dat de exploitant, in samenwerking met de nooddiensten, verplicht is adequate regelingen te treffen op het terrein om zware ongevallen aan te pakken en de effecten ervan tot een minimum te beperken;
9. Gegevens van de plaats waar verdere relevante informatie kan worden verkregen, behoudens de geheimhoudingsverplichtingen die overeenkomstig de wettelijke openbaarheidregels kunnen ingeroepen worden.
BIJLAGE 5.2.4.1. (vanaf 2006-08-01)
Bijlage A
VEILIGHEIDSBEOORDELING VOOR HET AANVAARDEN VAN AFVAL IN ONDERGRONDSE OPSLAGPLAATSEN
1. VEILIGHEIDSFILOSOFIE VOOR ONDERGRONDSE OPSLAGPLAATSEN : ALLE TYPEN
1.1. Het belang van de geologische barrière
Isolering van afvalstoffen van de biosfeer is het einddoel voor de definitieve verwijdering van afvalstoffen in ondergrondse opslagplaatsen. De afvalstoffen, de geologische barrière en de onderaardse ruimten, met inbegrip van aangelegde structuren, vormen een systeem dat samen met alle andere technische aspecten aan de desbetreffende eisen moet voldoen.
Aan de eisen van de waterkaderrichtlijn (2000/60/EG) kan alleen worden voldaan door aan te tonen dat de installatie op lange termijn veilig is (zie punt 1.2.7). Artikel 11, lid 3, onder j), van die richtlijn verbiedt in het algemeen de rechtstreekse lozing van verontreinigende stoffen in het grondwater.
Krachtens artikel 4, lid 1, onder b), punt i), van diezelfde richtlijn dienen de lidstaten maatregelen te nemen ter voorkoming van de achteruitgang van de toestand van alle grondwaterlichamen.
1.2. Risicobeoordeling voor elke specifieke opslagplaats
De risicobeoordeling vereist de vaststelling van :
- het gevaar (in dit geval de gestorte afvalstoffen),
- de receptoren (in dit geval de biosfeer en mogelijk het grondwater),
- de wegen waarlangs uit het afval afkomstige stoffen de biosfeer kunnen bereiken, en
- de beoordeling van het effect van stoffen die de biosfeer kunnen bereiken.
Aanvaardingscriteria voor ondergrondse opslagplaatsen dienen te worden afgeleid van onder meer een analyse van het opberggesteente, dus er dient te worden aangetoond dat geen van de in bijlage I van de richtlijn afvalstoffen genoemde voorwaarden (met uitzondering van de punten 2, 3, 4 en 5 van die bijlage I) van toepassing zijn.
De aanvaardingscriteria voor ondergrondse opslagplaatsen kunnen alleen met inachtneming van de plaatselijke omstandigheden worden bepaald. Daartoe is het nodig de geschiktheid van de lagen voor de aanleg van een opslagplaats aan te tonen, d.w.z. te beoordelen wat de risico's voor insluiting zijn,
```

### flemish-vlarem-ii-1995 p-0b8820aec7f0019b8e77124b (context by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
rekening houdend met het totaalsysteem van de afvalstoffen, de aangelegde structuren en onderaardse ruimten en het opberggesteente.
Uitvoering van de risicobeoordeling van de installatie dient te geschieden voor zowel de operationele als de postoperationele fase. Op grond van deze beoordelingen is het mogelijk de vereiste beheersings- en veiligheidsmaatregelen vast te stellen en de aanvaardingscriteria te formuleren.
Er wordt een geïntegreerde prestatiebeoordelingsanalyse gemaakt, bestaande uit de volgende onderdelen :
1. geologische beoordeling,
2. geomechanische beoordeling,
3. hydrogeologische beoordeling,
4. geochemische beoordeling,
5. beoordeling van het effect op de biosfeer,
6. beoordeling van de operationele fase,
7. langetermijnbeoordeling,
8. beoordeling van het effect van alle oppervlaktevoorzieningen ter plaatse.
1.2.1. Geologische beoordeling
Een diepgaand onderzoek naar of grondige kennis van de geologische gesteldheid van een stortplaats is vereist. Dit houdt in onderzoek naar en analyse van de soorten gesteenten, de bodem en de topografie. De geologische beoordeling dient aan te tonen of de stortplaats geschikt is voor ondergrondse opslag. De beoordeling dient ook de locatie, frequentie en structuur van breuken of scheuren in omringende geologische lagen en het mogelijke effect van seismische activiteit op deze structuren te betreffen. Ook dient onderzoek te worden gedaan naar alternatieve locaties voor ondergrondse opslag.
1.2.2. Geomechanische beoordeling
De stabiliteit van de onderaardse ruimten moet worden aangetoond door middel van passende onderzoeken en prognoses. Het gestorte afval dient deel uit te maken van deze beoordeling. De processen dienen op systematische wijze te worden geanalyseerd en gedocumenteerd.
Aangetoond dient te worden :
1. dat tijdens en na de vorming van de onderaardse ruimten geen vervorming in de ruimte zelf of aan het aardoppervlak is te verwachten die afbreuk kan doen aan de exploitatie van de ondergrondse opslagplaats of een weg naar de biosfeer kan verschaffen;
2. dat het draagvermogen van de onderaardse ruimte voldoende is om instorting ervan tijdens de exploitatie te voorkomen;
3. dat het gestorte materiaal de noodzakelijke stabiliteit moet hebben die verenigbaar is met de geomechanische eigenschappen van het opberggesteente.
1.2.3. Hydrogeologische beoordeling
```

### flemish-vlarem-ii-1995 p-16f0a978c65455df75aa2af3 (context by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
§ 2. In bepaalde gevallen zijn maximaal driemaal zo hoge grenswaarden voor in dit punt vermelde specifieke parameters
(behalve opgeloste organische koolstof ( « Dissolved Organic Carbon « of « DOC « ) in artikel 5.2.4.1.7, § 4, 1°, artikel 5.2.4.1.8, § 5, artikel 5.2.4.1.9, § 3 en artikel 5.2.4.1.10, § 4, BTEX, PCB's en minerale olie in artikel 5.2.4.1.7, § 4, 2°, totaal organische koolstof ( « Total Organic Carbon « of « TOC « ) en pH in artikel 5.2.4.1.9, § 4 en gewichtsverlies bij gloeien ( « Loss on Ignition « « LOI « ) en/of TOC in artikel 5.2.4.1.10, § 5, en met beperking van de mogelijke verhoging van de grenswaarde voor TOC in artikel 5.2.4.1.7, § 4, 2° tot twee maal de grenswaarde) aanvaardbaar, indien :
1° dit is bepaald in de afvalspecifieke vergunning voor de ontvangende stortplaats, waarbij rekening wordt gehouden met de kenmerken van de stortplaats en haar omgeving, en
2° de emissies (inclusief percolaat) van de stortplaats, rekening houdend met de in dit punt voor die specifieke parameters genoemde grenswaarden, op basis van een risicoanalyse geen extra risico voor het milieu zullen opleveren.
```

### flemish-vlarem-ii-1995 p-188d8e25c16e6961d869ba1a (cited by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
ART. 5.2.4.1.11. (vanaf 2014-10-04)
Criteria voor ondergrondse opslagplaatsen
Voor het aanvaarden van afvalstoffen in ondergrondse opslagplaatsen dient een veiligheidsbeoordeling van elke specifieke opslagplaats plaats te vinden, zoals deze is gedefinieerd in bijlage 5.2.4.1 bij dit besluit. Aanvaarding van afvalstoffen is alleen toegestaan als ze in overeenstemming zijn met de specifieke veiligheidsbeoordeling.
Op ondergrondse opslagplaatsen voor inerte afvalstoffen is alleen aanvaarding toegestaan van afvalstoffen die aan de onder artikel 5.2.4.1.7 vermelde criteria voldoen.
Op ondergrondse opslagplaatsen voor niet gevaarlijke afvalstoffen is alleen aanvaarding toegestaan van afvalstoffen die aan de onder artikel 5.2.4.1.8 en artikel 5.2.4.1.9 vermelde criteria voldoen.
Op ondergrondse opslagplaatsen voor gevaarlijke afvalstoffen is aanvaarding van afvalstoffen alleen toegestaan als ze in overeenstemming zijn met de veiligheidsbeoordeling voor deze specifieke opslagplaatsen. In dit geval zijn de onder artikel 5.2.4.1.10 vermelde criteria niet van toepassing. Wel dienen de afvalstoffen te worden onderworpen aan de in punt A beschreven aanvaardingsprocedure.
```

### flemish-vlarem-ii-1995 p-7f590c72c314921548115c99 (context by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
ART. 5.2.4.6.2. (vanaf 2014-10-04)
Water-, percolaat- en gascontrole
Monsters van percolaat en eventueel aanwezig opper­vlaktewater worden op representatieve plaatsen ver­gaard. Het bemonsteren en meten (volume en samen­stelling) van het percolaat gebeurt afzonderlijk op elk punt waar percolaat uit de stortplaats vrijkomt. De controle van het eventueel aanwezige oppervlakte­water wordt uitgevoerd op ten minste twee punten, één stroomopwaarts en één stroom­af­waarts van de stort­plaats.
De gascontrole moet representatief zijn voor elk gedeel­te van de stortplaats.
Voor percolaat en water wordt voor controle een mon­ster genomen dat representatief is voor de ge­middelde samenstelling.
Voor categorie 1 en 2 stortplaatsen wordt het perco­laatwater volgens de frequentie aangegeven in onder­staande tabel bemonsterd en geanalyseerd door een erkend laboratorium in de discipline water, deeldomein afvalwater als vermeld in artikel 6, 5°, a), van het VLAREL. Het gezuiverde percolaat dat wordt geloosd wordt minstens maandelijks bemon­sterd en geanalyseerd. Deze controle (bemonstering en ana­lyse) worden voortgezet gedurende de periode van nazorg tot zolang percolaatwater wordt gevormd. De te analyseren stoffen omvatten ten minste de algemene kwaliteitsparameters (temperatuur, pH, geleidbaarheid, normale kationen en anionen) aange­vuld met de rele­vante verontreinigingsparameters (zware metalen, orga­nische stoffen) die worden vast­gelegd op basis van de samenstelling van de gestorte afvalstoffen. De lijst van parameters die bij de ana­lyses bepaald worden, draagt de goedkeuring van de Openbare Vlaamse Afvalstoffenmaat­schappij .
Op stortplaatsen met een actieve ontgassing wordt de samenstelling van het stortgas bepaald volgens de fre­quentie aangegeven in onderstaande tabel:
| Exploitatiefase | Nazorgfase
1.1 Hoeveelheid percolaat | Maandelijks 1,3 | Halfjaarlijks 3
1.2 Samenstelling percolaat 2 | Driemaandelijks 3 | Halfjaarlijks
1.3 Hoeveelheid en samenstelling van het oppervlaktewater 7 | Driemaandelijks 3 | Halfjaarlijks
2.4 Potentiële gasuitstoot en atmosferische druk 4 (CH4, CO2, O2, H2S, H2 enz...) | Maandelijks 1, 5 | Halfjaarlijks 6
Nota's: (1) De frequentie kan worden aangepast aan de hand van de mofologie van het gestorte afval in tumulusvorm, bedolven, enz. Dit moet in de vergunning worden vermeld. (2) De te meten parameters en te analyseren stoffen variëren naargelang van de samenstelling van het gestorte afval. Ze worden vermeld in de vergunning en weerspiegelen de uitloogkenmerken van de afvalstoffen. (3) Als de evaluatie van de gegevens aangeeft dat langere tussenpozen even effectief zijn, kunnen deze tussenpozen worden aangepast. Voor percolaten wordt de geleidbaarheid minstens eenmaal per jaar bepaald. (4) Deze metingen hebben hoofdzakelijk betrekking op het gehalte organisch materiaal in de afvalstoffen. (5) Ch4, CO2, O2 regelmatig, andere gassen naar behoefte, afhankelijk van de samenstelling van de gestorte afvalstoffen, waarbij ernaar gestreefd wordt de uitloogeigenschappen te weerspiegelen. (6) De doelmatigheid van het gasopvangsysteem wordt regelmatig gecontroleerd. (7) Op grond van de kenmerken van het stortterrein mag de bevoegde instantie bepalen dat deze metingen niet vereist zijn.
| Exploitatiefase | Nazorgfase
1.1 Neerslaghoeveelheid | Dagelijks | Dagelijkse waarden, opgeteld tot maandwaarden
1.2 Temperatuur min. max., 14.00 h MET) | Dagelijks | Maandgemiddelde
1.3 Heersende windrichting en -kracht | Dagelijks | Niet vereist
1.4 Verdamping lysimeter (1) | Dagelijks | Dagelijkse waarden, opgeteld tot maandwaarden
1.5 Luchtvochtigheid 14.00 h MET | Dagelijks | Maandgemiddelde
(1) of met een ander geschikte methode
```

### flemish-vlarem-ii-1995 p-bd79acb8b16ec50968d6c9bf (context by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c, lk-7016b71a-2f4a-42a2-af92-000000000012)

```text
ART. 5.2.3bis.4.22. (vanaf 2013-09-20)
...
```

### flemish-vlarem-ii-1995 p-e8b83401d97fa00c81dfe5af (cited by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c, lk-7016b71a-2f4a-42a2-af92-000000000012)

```text
ART. 5.2.4.0.1. (vanaf 2013-09-20)
De afdeling is van toepassing op de inrichtingen, vermeld in rubriek 2.3.6 en rubriek 2.4.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-a0649d6b6fa10acd6ef4d3a1 (context by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c, lk-7016b71a-2f4a-42a2-af92-000000000012)

```text
ART. 5.2.4.1.11/1. (vanaf 2013-09-20)
Criteria voor de tijdelijke opslag van metallisch kwik gedurende meer dan een jaar
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b20980a93014b5f8f4fc5fb2 (context by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
5.2.3bis.4.13. (20/09/2013 - ...)
5.2.3bis.4.14.
5.2.3bis.4.14. (20/09/2013 - ...)
5.2.3bis.4.15.
5.2.3bis.4.15. (20/09/2013 - ...)
5.2.3bis.4.16.
5.2.3bis.4.16. (20/09/2013 - ...)
5.2.3bis.4.17.
5.2.3bis.4.17. (20/09/2013 - ...)
5.2.3bis.4.18.
5.2.3bis.4.18. (20/09/2013 - ...)
5.2.3bis.4.18bis.
5.2.3bis.4.18bis. (20/09/2013 - ...)
5.2.3bis.4.19.
5.2.3bis.4.19. (20/09/2013 - ...)
5.2.3bis.4.19bis.
5.2.3bis.4.19bis. (20/09/2013 - ...)
5.2.3bis.4.20.
5.2.3bis.4.20. (20/09/2013 - ...)
5.2.3bis.4.20bis.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-54e94804663eee940dbd52ce (cited by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
5.2.3bis.4.20bis. (20/09/2013 - ...)
5.2.3bis.4.21.
5.2.3bis.4.21. (20/09/2013 - ...)
5.2.3bis.4.22.
5.2.3bis.4.22. (20/09/2013 - ...)
Afdeling 5.2.4. [Stortplaatsen van afvalstoffen in of op de bodem]
5.2.4.0.1.
5.2.4.0.1. (20/09/2013 - ...)
5.2.4.0.2.
5.2.4.0.2. (... - ...)
5.2.4.0.3.
5.2.4.0.3. (23/02/2017 - ...)
Subafdeling 5.2.4.1. [De aanvaarding van afvalstoffen op de stortplaats]
5.2.4.1.1.
5.2.4.1.1. (01/08/2006 - ...)
5.2.4.1.2.
5.2.4.1.2. (23/02/2017 - ...)
A. Procedure voor het aanvaarden van afvalstoffen op stortplaatsen
5.2.4.1.3.
5.2.4.1.3. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-85f15a1b9dfec46a8858fadb (context by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
5.2.4.1.4.
5.2.4.1.4. (04/10/2014 - ...)
5.2.4.1.5.
5.2.4.1.5. (04/10/2014 - ...)
B. Criteria voor de aanvaarding van afvalstoffen
5.2.4.1.6.
5.2.4.1.6. (04/10/2014 - ...)
5.2.4.1.7.
5.2.4.1.7. (08/04/2024 - ...)
5.2.4.1.8.
5.2.4.1.8. (08/04/2024 - ...)
5.2.4.1.9.
5.2.4.1.9. (01/10/2019 - ...)
5.2.4.1.10.
5.2.4.1.10. (01/10/2019 - ...)
5.2.4.1.11.
5.2.4.1.11. (04/10/2014 - ...)
5.2.4.1.11/1.
5.2.4.1.11/1. (20/09/2013 - ...)
C. Bemonsterings- en testmethoden
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-44df85eeb306fe6a877bf2c2 (context by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
b) beschikbare : op zodanige schaal ontwikkeld dat de betrokken technieken, kosten en baten die in aanmerking worden genomen, economisch en technisch haalbaar in de industriële context kunnen worden toegepast, mits ze voor de exploitant onder redelijke voorwaarden toegankelijk zijn;
c) beste : het meest doeltreffend om een hoog algemeen niveau van bescherming van het milieu in zijn geheel te bereiken, waaronder de menselijke gezondheid en klimaatbescherming;
4° met BBT geassocieerde emissieniveaus, afgekort BBT-GEN : de bandbreedte van emissieniveaus, verkregen in normale bedrijfsomstandigheden met gebruikmaking van een beste beschikbare techniek of een combinatie van BBT als omschreven in de BBT-conclusies, uitgedrukt als een gemiddelde over een bepaalde periode, in specifieke referentieomstandigheden;
5° techniek in opkomst : een nieuwe techniek voor een industriële activiteit die, als ze commercieel wordt ontwikkeld, hetzij een hoger algemeen beschermingsniveau voor de menselijke gezondheid en het milieu, hetzij ten minste hetzelfde beschermingsniveau voor de menselijke gezondheid en het milieu en grotere kostenbesparingen kan opleveren dan de bestaande BBT;
6° milieuprestaties: de prestaties met betrekking tot verbruiksniveaus, hulpbronnenefficiëntie ten aanzien van materialen, water en energiebronnen, het hergebruik van materialen en water, en tot afvalproductie;
7° met BBT geassocieerde milieuprestatieniveaus, afgekort BBT-GMPN: de bandbreedte van milieuprestatieniveaus die onder normale bedrijfsomstandigheden worden verkregen door gebruik te maken van een BBT of een combinatie van BBT’s, zoals beschreven in de BBT-conclusies;
8° benchmark: de indicatieve bandbreedte van de BBT-GMPN, die als referentie wordt gebruikt in het milieubeheersysteem;
9° emissieniveaus die met technieken in opkomst geassocieerd worden: het bereik van emissieniveaus die verkregen worden onder normale bedrijfsomstandigheden door gebruik te maken van een techniek in opkomst of een combinatie van dergelijke technieken, zoals beschreven in de BBT-conclusies, uitgedrukt als een gemiddelde over een bepaalde periode, onder specifieke referentieomstandigheden;
10° met technieken in opkomst geassocieerde milieuprestatieniveaus: de bandbreedte van milieuprestatieniveaus die onder normale bedrijfsomstandigheden worden verkregen door gebruik te maken van een techniek in opkomst of een combinatie van dergelijke technieken, zoals beschreven in de BBT-conclusies;
11° milieuprestatiegrenswaarde: een prestatiewaarde die in een vergunning opgenomen is, uitgedrukt voor specifieke voorwaarden die gerelateerd zijn aan bepaalde specifieke parameters;
12° ingrijpende industriële transformatie: de toepassing door industriële exploitanten van technieken in opkomst of de BBT die een ingrijpende wijziging in het ontwerp of de technologie van een installatie of een deel daarvan met zich meebrengt of de vervanging van een bestaande installatie door een nieuwe installatie, die een substantiële vermindering van broeikasgasemissies mogelijk maakt die strookt met de doelstelling van klimaatneutraliteit en bijkomende voordelen voor het milieu optimaliseert, ten minste tot het niveau dat kan worden bereikt met de technieken die in de toepasselijke BBT-conclusies vastgesteld zijn, rekening houdend met de effecten op andere milieucompartimenten.
DEFINITIES RISICOBEHEERSING (afdeling 4.1.12)
- « voorval » : gebeurtenis zoals brand, explosie of accidentele emissie, die wordt veroorzaakt door ongecontroleerde ontwikkelingen tijdens de exploitatie van een inrichting, die hetzij onmiddellijk, hetzij na verloop van tijd gevolgen kan hebben voor de mens of voor het leefmilieu;
- « gevolg » : verontreiniging of aantasting van de gezondheid van de mens.
DEFINITIES AFVALSTOFFENVERWERKING (Hoofdstuk 5.2.)
ALGEMEEN
- "werkplan": het geheel van plannen, maatregelen en richtlijnen noodzakelijk voor de organisatie van de uitbating;
- "register": boek met genummerde bladzijden of de dagelijkse uitprint van een genformatiseerd systeem met de gegevens die de exploitant moet noteren overeenkomstig de bepalingen van dit reglement;
- "zwerfvuil": vaste afvalstoffen die ingevolge het verwaaien of een andere ongewilde verspreiding worden aangetroffen op een niet daarvoor bestemde, willekeurige plaats;
- "inerte afvalstoffen": afvalstoffen die geen significante fysische, chemische of biologische veranderingen ondergaan. Inerte afvalstoffen lossen niet op, verbranden niet en vertonen ook geen andere fysische of chemische reacties, worden niet biologisch afgebroken en hebben geen zodanige negatieve effecten op andere stoffen waarmee zij in contact komen dat milieuverontreiniging of schade aan de volksgezondheid dreigt te ontstaan. De totale uitloogbaarheid en het gehalte aan verontreinigende componenten van de afvalstoffen, en de ecotoxiciteit van het percolaat mogen niet significant zijn en met name de kwaliteit van het oppervlaktewater en/of grondwater niet in gevaar brengen;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-80b387df831c6b424da133d3 (cited by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
- "stortplaatsgas": alle gassen die door de gestorte afvalstoffen worden gevormd;
- "eluaat": de oplossing die wordt verkregen door een doorsijpelingstest in het laboratorium;
- "afvalstoffen" : de afvalstoffen, vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, en de uitvoeringsbesluiten ervan. De definities, vermeld in het voormelde decreet en de uitvoeringsbesluiten ervan, gelden ook voor de toepassing van dit besluit;
- "collectief begraven van krengen van gezelschapsdieren" : alle andere begravingen van krengen van gezelschapsdieren dan de individuele begraving in de eigen tuin door de eigenaar van het kreng;
- "dierenbegraafplaats" : een plaats waar collectief krengen van gezelschapsdieren worden begraven;
- "ondergrondse opslag van afvalstoffen" : een permanente afvalopslagvoorziening in een diepe onderaardse ruimte zoals een zout- of kaliummijn;
- voertuigwrak: elk motorvoertuig dat een afvalstof is als vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
- geaccidenteerd motorvoertuig: elk motorvoertuig dat ten gevolge van een ongeval ernstige schade vertoont waardoor er een risico bestaat dat vloeistoffen lekken;
- afgedankt voertuig: elk voertuig als vermeld in artikel 1.2.1, § 3, 7°, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA), dat een afvalstof is als vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, en elk voertuig als vermeld in artikel 5.2.4.2 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA);
- recyclagepark: historisch gekend als containerpark. Een inrichting waar particulieren en eventueel ook bedrijven onder toezicht op vastgestelde dagen en uren bepaalde huishoudelijke afvalstoffen en eventueel met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen kunnen deponeren;
- minirecyclagepark: een vast recyclagepark waar kleine hoeveelheden huishoudelijke afvalstoffen of met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen aangebracht, ingezameld en opgeslagen worden;
VERBRANDINGSINRICHTINGEN VOOR AFVALSTOFFEN
- "as": de as van de verbranding van afvalstoffen, o.m. opgevangen als bodemas, roosteras, met uitzondering van vliegas;
- "vliegas": de fijne as van de verbranding van de afvalstoffen die wordt opgevangen bij de ontstoffing of een andere be-handeling van de afgassen.
VERBRANDINGS- EN MEEVERBRANDINGSINSTALLATIES VOOR AFVALSTOFFEN
- verbrandingsinstallatie: een vaste of mobiele technische eenheid of inrichting die specifiek bestemd is voor de thermische behandeling van afval, al dan niet met terugwinning van de geproduceerde verbrandingswarmte. Dit bevat onder meer de verbranding door oxidatie van afval alsmede andere thermische behandelingsprocessen zoals pyrolyse, vergassing en plasmaproces, voorzover de producten van de behandeling vervolgens worden verbrand.
- meeverbrandingsinstallatie: een vaste of mobiele installatie die in hoofdzaak bestemd is voor de opwekking van energie of de fabricage van materiële producten waarin afval als normale of aanvullende brandstof wordt gebruikt, of waarin afval thermisch wordt behandeld voor verwijdering door de verbranding door oxidatie van afval alsmede andere thermische behandelingsprocessen zoals pyrolyse, vergassing en plasmaproces voor zover de producten van de behandeling vervolgens worden verbrand .
- experimentele verbrandings- of meeverbrandingsinstallatie: een installatie die voor onderzoek, ontwikkeling en beproeving ter verbetering van het verbrandings- of meeverbrandingsproces van afvalstoffen wordt gebruikt. Het kan zowel een installatie betreffen die uitsluitend geëxploiteerd wordt voor experimenten, als een bestaande verbrandings- of meeverbrandingsinstallatie die gebruikt wordt voor één of meer experimenten;
- bestaande verbrandings-of meeverbrandingsinstallatie: een verbrandings- of meeverbrandingsinstallatie die vóór 28 december 2002 over een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit beschikt en vóór 28 december 2002 in werking werd gesteld voor de verbranding of meeverbranding van afvalstoffen;
- nieuwe verbrandings- of meeverbrandingsinstallatie: een verbrandings- of meeverbrandingsinstallatie die op of na 28 december 2002 in werking wordt gesteld en over een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit beschikt voor de verbranding of meeverbranding van afvalstoffen;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cd6601a53e231a4e6047da7c (context by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
- nominale capaciteit: de gezamenlijke verbrandingscapaciteit van de ovens waaruit de installatie bestaat, zoals berekend door de fabrikant en bevestigd door de exploitant, met inachtneming van in het bijzonder de calorische waarde van de afvalstoffen, uitgedrukt als de hoeveelheid afvalstoffen die per uur kan worden verbrand of meeverbrand;
- totale capaciteit: de nominale capaciteit per jaar berekend, rekening houdend met de calorische waarde van de afvalstoffen en de gemiddelde beschikbaarheid van de installatie. Deze totale capaciteit wordt bij voorkeur afgeleid uit het stookdiagram;
- residu: een vloeibaar of vast materiaal (met inbegrip van bodemas, slakken, vliegas en ketelas, vaste reactieproducten die ontstaan bij de gasreiniging, zuiveringsslib van de zuivering van afvalwater, afgewerkte katalysatoren en afgewerkte actieve kool) dat valt onder de omschrijving van afvalstoffen, zoals gedefinieerd in artikel 2 van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en dat wordt geproduceerd bij het verbrandings- of meeverbrandingsproces, de zuivering van afgassen of afvalwater of andere processen in de verbrandings- of meeverbrandingsinstallatie.
VERBRANDINGS- EN MEEVERBRANDINGSINSTALLATIES VOOR BIOMASSA-AFVAL
- bestaande verbrandings-of meeverbrandingsinstallatie voor biomassa-afval: een verbrandings- of meeverbrandings-installatie die vóór 28 december 2002 over een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit beschikt en in werking werd gesteld voor de verbranding of meeverbranding van biomassa-afval;
- nieuwe verbrandings- of meeverbrandingsinstallatie voor biomassa-afval: een verbrandings- of meever-brandingsinstallatie die op of na 28 december 2002 in werking wordt gesteld en over een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit beschikt voor de verbranding of meeverbranding van biomassa-afval;
- nominaal thermisch vermogen: de warmte-inhoud van de nominale hoeveelheid brandstof die per tijdseenheid kan worden toegevoerd aan een verbrandingsinstallatie of meeverbrandingsinstallatie, uitgedrukt in MW, en die is vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit voor de installatie in kwestie;
- « biomassa » : producten die bestaan uit plantaardig landbouw- of bosbouwmateriaal dat gebruikt kan worden als brandstof om de energetische inhoud ervan te benutten alsook biomassa-afval;
- « biomassa-afval » : de volgende afvalstoffen :
a) plantaardig afval van land- en bosbouw;
b) plantaardig afval van de levensmiddelenindustrie, als de opgewekte warmte wordt teruggewonnen;
c) vezelachtig plantaardig afval afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, als het op de plaats van productie wordt meeverbrand en de opgewekte warmte wordt teruggewonnen;
d) kurkafval;
e) onbehandeld of louter mechanisch behandeld houtafval;
f) niet-verontreinigd behandeld houtafval, dus uitgezonderd houtmateriaal dat ten gevolge van een behandeling met houtbeschermingsmiddelen of door het aanbrengen van een beschermingslaag, gehalogeneerde organische verbindingen of zware metalen kan bevatten. Dat is in het bijzonder het geval voor houtafval, afkomstig van bouw- en sloopafval;
-“verontreinigd behandeld houtafval”: houtafval dat ten gevolge van een behandeling met houtbeschermingsmiddelen of door het aanbrengen van een beschermingslaag, gehalogeneerde organische verbindingen of zware metalen kan bevatten. Dat is in het bijzonder het geval voor houtafval, afkomstig van bouw- en sloopafval;
DIERLIJK AFVAL
- "meelproduktie": hierbij wordt meestal het gescheiden materiaal geperst tot een perskoek, tenzij dit reeds vooraf is gebeurd; vervolgens wordt de perskoek/het meel gemalen en wordt voor distributie geschikt meel verkregen.
STORTPLAATSEN
- "stortplaats": een afvalverwijderingsterrein voor het storten van afvalstoffen op of in de bodem, met inbegrip van:
```

### flemish-permit-government-decree-2015 p-59740c9f67410e84af050ef4 (context by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
- toezichthouder : de persoon die krachtens titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid als toezichthouder is aangesteld;
- voertuig : een gemotoriseerd transportmiddel, met uitzondering van vaartuigen.";
3° tussen "DEFINITIES ALGEMEEN" en "DEFINITIES BEDRIJFSINTERNE MILIEUZORG" worden de volgende definities ingevoegd :
"DEFINITIES AQUACULTUUR (Hoofdstuk 5.62)
1° aquacultuur : de kweek of teelt van aquatische organismen, waarbij technieken worden gebruikt om de aangroei van de betrokken organismen te verhogen tot boven de natuurlijke capaciteiten van het milieu. De organismen blijven in de hele fase van de kweek of de teelt, tot en met de oogst, eigendom van een natuurlijke persoon of rechtspersoon;
2° gesloten aquacultuurvoorziening : een op het land gelegen voorziening waar :
a) aquacultuur wordt bedreven in een aquatisch systeem met waterrecirculatie;
b) de lozingen pas na zeving en filtering of percolatie en behandeling in contact komen met open water om te voorkomen dat vaste afvalstoffen in de aquatische omgeving terechtkomen en dat gekweekte soorten en niet-doelsoorten die kans maken op overleving en reproductie, uit de voorziening ontsnappen;
c) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van factoren zoals roofdieren en overstroming worden voorkomen; zo moet de voorziening zich overeenkomstig een adequate beoordeling door de bevoegde autoriteiten op een veilige afstand van open water bevinden;
d) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van diefstal en vandalisme binnen de grenzen van de redelijkheid worden voorkomen;
e) de adequate verwijdering van dode organismen wordt gegarandeerd;
3° open aquacultuurvoorziening : een voorziening waar aquacultuur wordt bedreven in een aquatisch systeem dat niet van het natuurlijke watermilieu is gescheiden door barrières die de ontsnapping voorkomen van gekweekte exemplaren die kans maken op overleving en reproductie of van biologisch materiaal dat kans maakt op overleving en reproductie;
4° verordening aquacultuur : verordening nr. 708/2007 van de Raad van 11 juni 2007 inzake het gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur.";
4° tussen "DEFINITIES BEDRIJFSINTERNE MILIEUZORG" en "DEFINITIES RISICOBEHEERSING" worden de volgende definities ingevoegd :
"DEFINITIES BESTE BESCHIKBARE TECHNIEKEN
1° BBT-conclusies : een document dat bestaat uit de delen van een BREF met de conclusies over BBT, de beschrijving ervan, gegevens ter beoordeling van de toepasselijkheid ervan, de met de beste beschikbare technieken geassocieerde emissieniveaus, de daarmee verbonden monitoring, de daarmee verbonden consumptieniveaus en, in voorkomend geval, de toepasselijke terreinsaneringsmaatregelen;
2° BBT-referentiedocument, afgekort BREF : een document dat het resultaat is van de overeenkomstig artikel 13 van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) georganiseerde uitwisseling van informatie, dat opgesteld is voor welomschreven activiteiten en dat met name een beschrijving geeft van toegepaste technieken, huidige emissies en consumptieniveaus, technieken die in overweging worden genomen voor de bepaling van BBT, alsook BBT-conclusies en eventuele technieken in opkomst, met bijzondere aandacht voor de criteria, vermeld in bijlage 3.3 bij dit besluit;
3° beste beschikbare technieken, afgekort BBT : het meest doeltreffende en geavanceerde ontwikkelingsstadium van de activiteiten en exploitatiemethoden, waarbij de praktische bruikbaarheid van speciale technieken om in beginsel het uitgangspunt voor de emissiegrenswaarden en andere vergunningsvoorwaarden te vormen, is aangetoond, met het doel emissies en effecten op het milieu in zijn geheel te voorkomen, of als dat niet mogelijk blijkt, algemeen te beperken;
a) technieken : zowel de toegepaste technieken als de wijze waarop de installatie wordt ontworpen, gebouwd, onderhouden, geëxploiteerd en ontmanteld;
b) beschikbare : op zodanige schaal ontwikkeld dat de betrokken technieken, kosten en baten die in aanmerking worden genomen, economisch en technisch haalbaar in de industriële context kunnen worden toegepast, onafhankelijk van de vraag of die technieken al dan niet op het grondgebied van het Vlaamse Gewest worden toegepast of geproduceerd, mits ze voor de exploitant onder redelijke voorwaarden toegankelijk zijn;
```

### flemish-permit-government-decree-2015 p-6d10800f956e060dda4fbf82 (cited by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
c) beste : het meest doeltreffend om een hoog algemeen niveau van bescherming van het milieu in zijn geheel te bereiken;
4° met BBT geassocieerde emissieniveaus, afgekort BBT-GEN : de bandbreedte van emissieniveaus, verkregen in normale bedrijfsomstandigheden met gebruikmaking van een beste beschikbare techniek of een combinatie van BBT als omschreven in de BBT-conclusies, uitgedrukt als een gemiddelde over een bepaalde periode, in specifieke referentieomstandigheden;
5° techniek in opkomst : een nieuwe techniek voor een industriële activiteit die, als ze commercieel wordt ontwikkeld, hetzij een hoger algemeen beschermingsniveau voor het milieu, hetzij ten minste hetzelfde beschermingsniveau voor het milieu en grotere kostenbesparingen kan opleveren dan de bestaande BBT.";
5° in "DEFINITIES AFVALSTOFFENVERWERKING (Hoofdstuk 5.2.)" wordt het woord "milieuvergunning" telkens vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit";
6° aan "DEFINITIES AFVALSTOFFENVERWERKING (Hoofdstuk 5.2.) ALGEMEEN" worden de volgende definities toegevoegd :
"- afvalstoffen : de afvalstoffen, vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, en de uitvoeringsbesluiten ervan. De definities, vermeld in het voormelde decreet en de uitvoeringsbesluiten ervan, gelden ook voor de toepassing van dit besluit;
- collectief begraven van krengen van gezelschapsdieren : alle andere begravingen van krengen van gezelschapsdieren dan de individuele begraving in de eigen tuin door de eigenaar van het kreng;
- dierenbegraafplaats : een plaats waar collectief krengen van gezelschapsdieren worden begraven;
- ondergrondse opslag van afvalstoffen : een permanente afvalopslagvoorziening in een diepe onderaardse ruimte zoals een zout- of kaliummijn;
- voertuigwrak : een voertuig dat een afvalstof is.";
7° in "DEFINITIES AFVALSTOFFENVERWERKING (hoofdstuk 5.2)" wordt aan subtitel "Decontaminatie van infectieus afval (subafdeling 5.2.2.13)" een punt 10° toegevoegd, dat luidt als volgt :
"10° infectieus : de stoffen en preparaten die levensvatbare micro-organismen of hun toxinen bevatten, waarvan bekend is of waarvan sterk wordt vermoed dat ze ziekten bij de mens of bij andere levende organismen veroorzaken.";
8° tussen "DEFINITIES BEDEKKINGSMIDDELEN" en "DEFINITIES PESTICIDEN" worden de volgende definities ingevoegd :
"DEFINITIES BODEM
1° bodem : de bovenste laag van de aardkorst die begrensd is door het vaste gesteente en het aardoppervlak. De bodem bestaat uit minerale deeltjes, organisch materiaal, water, lucht en levende organismen;
2° ondergrond : het gedeelte van de aardkorst dat onder de bodem ligt.";
9° in "DEFINITIES DIEREN/OPSLAG MEST (hoofdstukken 5.9. en 5.28)" worden de volgende wijzigingen aangebracht :
a) tussen de definitie "zeug" en de definitie "inheemse grote zoogdieren" wordt de volgende definitie ingevoegd :
"- gedekte jonge zeug : een gedekt vrouwelijk varken, ongeacht de leeftijd, tot het moment van de eerste worp;";
b) de volgende definitie wordt toegevoegd :
```

### flemish-permit-government-decree-2015 p-2ad1f47a5dd1d423a942ac5a (context by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
"- gezelschapsdieren : alle dieren van soorten die gewoonlijk door de mens worden gevoed en gehouden, maar die niet gegeten worden, en die niet voor veeteelt gehouden worden.";
10° tussen "DEFINITIES DIEREN/OPSLAG MEST (hoofdstukken 5.9 en 5.28)" en "DEFINITIES EMISSIEJAARVERSLAG (hoofdstuk 4.1 en bijlage 4.1.8)" worden de volgende definities ingevoegd :
"DEFINITIES DIERLIJKE BIJPRODUCTEN (Hoofdstuk 5.2, Afdeling 5.2.1)
1° dierlijke bijproducten : de niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten, vermeld in de verordening Dierlijke Bijproducten (EG) nr. 1069/2009 en haar uitvoerende verordening (EU) nr. 142/2011;
2° verordening Dierlijke Bijproducten (EG) nr. 1069/2009 : verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002;
3° verordening (EG) nr. 142/2011 : verordening (EG) nr. 142/2011 van de Commissie van 25 februari 2011 tot uitvoering van Verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot uitvoering van Richtlijn 97/78/EG van de Raad wat betreft bepaalde monsters en producten die vrijgesteld zijn van veterinaire controles aan de grens krachtens die richtlijn.";
11° aan "DEFINITIES BEHANDELEN VAN GASSEN (Hoofdstuk 5.16)" worden de volgende definities toegevoegd :
"AARDGASAFLEVERINSTALLATIES (Hoofdstuk 5.16)
1° aardgasopslag : de vaste drukhouders die dienst doen als buffer voor de opslag van aardgas of tot aardgaskwaliteit opgewaardeerd biogas, alsook de vaste drukhouders die dienst doen als aflaatreservoirs voor het aardgas of tot aardgaskwaliteit opgewaardeerd biogas bij aardgasafleverinstallaties;
2° aardgasaflevereenheden (homecompressors) : de traagvullende inrichtingen voor de bevoorrading van motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas, zonder aardgasopslag, bestaande uit één compressor en een of meer afleverslangen;
3° aardgasafleverinstallaties : de inrichtingen voor de bevoorrading van andere motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas dan aardgasaflevereenheden, bestaande uit een of meer compressoren, een eventuele aardgasopslag, en eenn of meer aflevertoestellen.";
12° tussen "DEFINITIES BEHANDELEN VAN GASSEN (Hoofdstuk 5.16)" en "DEFINITIES GELUID (Hoofdstukken 2.2., 4.5., 5.32 en 6.7)" worden de volgende definities ingevoegd :
"DEFINITIES GENTEGREERDE PREVENTIE EN BESTRIJDING VAN VERONTREINIGING
1° belangrijke wijziging van een GPBV-installatie : een wijziging van de aard of de werking, of een uitbreiding van de installatie die gevolgen voor het milieu kan hebben en die volgens de vergunningverlenende overheid significante negatieve effecten kan hebben op mens of milieu. In de zin van deze definitie wordt elke wijziging of uitbreiding van een exploitatie geacht belangrijk te zijn, als de wijziging of uitbreiding op zich voldoet aan de drempelwaarden, voor zover deze bestaan, van een rubriek of subrubriek uit de indelingslijst die in de indelingslijst is aangeduid met het symbool X, voor zover deze indelingscriteria bestaan;
2° gevaarlijke stoffen : gevaarlijke stoffen : stoffen of mengsels als vermeld in artikel 3 van verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 inzake de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006, met toepassing van artikel 3.3.0.2, 12°, van dit besluit, en ter uitvoering van de voormelde verordening (EG) nr. 1272/2008;
3° GPBV-installatie : een vaste technische eenheid waarin een of meer van de activiteiten en processen, vermeld in de indelingslijst, en aangeduid met de letter X in de vierde kolom van de indelingslijst, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende activiteiten plaatsvinden die technisch in verband staan met de voormelde activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging.";
13° in Beleidstaken betreffende de evaluatie en de beheersing van omgevingslawaai (afdeling 2.2.4), "omgevingslawaai", wordt de zinsnede "zoals omschreven in artikel 1,16° van titel I van het VLAREM" opgeheven;
14° aan "DEFINITIES GENETISCH GEMODIFICEERDE EN/OF PATHOGENE ORGANISMEN" worden de volgende definities toegevoegd :
"- gebruiker : elke natuurlijke of rechtspersoon die verantwoordelijk is voor het ingeperkte gebruik van GGO's of pathogene organismen;
- genetisch gemodificeerd micro-organisme (GGM) of organisme (GGO) : een micro-organisme of een organisme waarvan het genetische materiaal gewijzigd is op een wijze die van nature of door voortplanting of natuurlijke recombinatie niet mogelijk is. Volgens deze definitie vindt genetische modificatie plaats als een van de technieken, vermeld in bijlage 1.5.1.1. A, deel 1, wordt toegepast, met uitzondering van de technieken, opgesomd in bijlage 1.5.1.1. A, deel 2;
```

### flemish-permit-government-decree-2015 p-b9a945997945e87050914a05 (context by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
...
```

### flemish-permit-government-decree-2015 p-be8f8f533b4e45a3610d7337 (cited by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
Dit besluit treedt in werking op 23 februari 2017, met uitzondering van :
1° artikel 3, 4, 5, 39, 40, 141 tot en met 146, die uitwerking hebben vanaf 28 november 2016;
2° artikel 24, § 4, dat in werking treedt op 15 mei 2017;
3° artikel 173, dat in werking treedt op 1 januari 2018.
```

### flemish-permit-government-decree-2015 p-7ebf1380a80dfd92b7d97ffd (context by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het leefmilieu, zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-1995 p-ca45f1679cce85ee627f1080 (context by lk-d0e95208-351f-439d-95fc-994af5bd74d0)

```text
- In hoofdstuk 1, deel III, fase 3, punt 11.2, eerste lid, worden de woorden « onder punt 12.1. » vervangen door de woorden « onder punt 11.1. »
- In hoofdstuk 1, deel III, fase 3, punt 12, eerste lid wordt het woord « erkent » vervangen door het woord « erkend ».
- In hoofdstuk 2, punt 2, eerste lid worden tussen de woorden « aan de buitendienst van de afdeling » en de woorden « bevoegd voor grondwater » de woorden « van de Vlaamse Milieumaatschappij » ingevoegd.
(Zie BVR 24 april 2009, B.S. 15 juli 2009, artikelen 34 tot 48).
* Met ingang van 4 oktober 2014 worden de volgende wijzigingen aangebracht:
- in hoofdstuk 1, deel II, 13, en in hoofdstuk 1, deel III, fase 3, 12, worden de woorden “laboratorium erkend voor grondwateranalyses conform het besluit van de Vlaamse Regering van 29 juni 1994” telkens vervangen door de woorden “erkend laboratorium in de discipline water, deeldomein grondwater als vermeld in artikel 6, 5°, a), van het VLAREL”;
- in hoofdstuk 1, deel II, wordt voor punt 1 het volgende lid ingevoegd:
“Voordat de werkzaamheden worden opgestart, worden alle bestaande kabels en leidingen, conform KLIP (Kabel en Leiding Informatie Portaal ) en KLIM (Federaal kabel en Leiding Informatie Meldpunt) getraceerd. Daarmee rekening houdend wordt de bovenste twee meter onder het maaiveld uitgegraven.”.
- in hoofdstuk 1, deel III, fase 1, wordt voor punt 1 het volgende lid ingevoegd:
“Voordat de werkzaamheden worden opgestart, worden alle bestaande kabels en leidingen, conform KLIP (Kabel en Leiding Informatie Portaal ) en KLIM (Federaal kabel en Leiding Informatie Meldpunt) getraceerd. Daarmee rekening houdend wordt de bovenste twee meter onder het maaiveld uitgegraven.”.
- er worden een hoofdstuk 3 tot en met 5 toegevoegd, die luiden als volgt:
Hoofdstuk 3. Boringen in het kader van thermische energieopslag in boorgaten
Hieronder worden verticale boringen verstaan voor het plaatsen van zogenaamde bodemlussen. Dergelijke boringen zijn ook bekend onder de namen verticale bodemlussystemen, boorgat energieopslag (BEO) -en thermische energieopslag in boorgaten (BTES).
Naast de bepalingen die opgenomen zijn in de hoofdstukken 5.55 en 6.9 van dit besluit en de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:
1. De leidingen die worden ingebouwd, bestaan uit materialen die niet reageren met de ondergrond en het grondwater waarin ze worden ingebracht en die in het geïnstalleerde milieu een voldoende levensduur hebben.
2. De leidingen worden neergelaten in het boorgat met behulp van een haspel of een geleidingswiel.
3. In toepassing van het derde lid van artikel 5.55.1.2 of artikel 6.9.1.2 worden boringen opgevuld van onder naar boven met een vulleiding en onder continue overdruk, waarbij de mond van de vulleiding zich steeds onder of op het niveau van de plaats van de opvulling bevindt om insluiting van lucht en dergelijke te voorkomen. De opvulling wordt uitgevoerd met een vorstbestendig vulmiddel met een geattesteerde doorlatendheid na uitharden van minder dan 10-8 m/s.
4. Een attest van het vulmiddel en de aangetoonde doorlatendheid na uitharden en de vorstbestendigheid ervan, wordt bijgevoegd bij het boorverslag dat wordt opgemaakt. Het boorverslag wordt ter inzage van de toezichthouder gehouden.De opvulling is voldoende uitgehard voordat de inrichting in gebruik genomen wordt.
5. Er worden tijdens de aanleg minimaal drie druktesten uitgevoerd: een voor het inbrengen van de leidingen in het boorgat, een na het opvullen van het boorgat en een na de volledige koppeling van de leidingen aan het gebouwsysteem. De druktesten worden uitgevoerd met water dat voldoet aan de milieukwaliteitsnormen voor grondwater.
6. Als een of meer leidingen van de inrichting buiten gebruik worden gesteld, wordt de vloeistof die erin aanwezig is afgepompt en vervangen door water dat voldoet aan de milieukwaliteitsnormen voor grondwater. Vervolgens wordt de leiding definitief afgesloten.
```

### flemish-vlarem-ii-1995 p-af4328cab758ed4881892285 (cited by lk-d0e95208-351f-439d-95fc-994af5bd74d0)

```text
Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond
Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond. Het beschrijft de technische bepalingen bij geotechnische monsterontnames met als doel het onderkennen van de ondergrond, en eventueel monsternamen voor verdere beproeving in een geotechnisch laboratorium en licht de uitvoering van boringen voor de plaatsing van geotechnische monitoringapparatuur toe.
Samenvattend gaat het om de uitvoering van geotechnische boringen:
• met continue en discontinue monstername;
• voor de plaatsing van peilfilters;
• voor de plaatsing van waterspanningsmeters;
• voor de plaatsing van gronddrukmeters;
• voor de plaatsing van inclinometers;
• voor de plaatsing van extensometers;
Die boringen worden verricht volgens een eigen kwaliteitssysteem, of volgens een kwaliteitssysteem conform ISO 17025. De uitvoering is in elk geval conform :
• ISO 22475-1:2006 – Deel 1
• ISO/TS 22475-2:2006 – Deel 2
• Hoofdstuk 22 van het Standaardbestek voor Kunstwerken en Waterbouw SB260 (Belgisch Staatsblad: 29 juni 2012).
1. De boringen worden vanaf 1 januari 2015 verricht door boorbedrijven, erkend volgens het VLAREL, voor de discipline vermeld in artikel 6, 7°, c).
Het bedrijf dat de boringen verricht, heeft voldoende opgeleid en gekwalificeerd personeel in dienst om de kwaliteit van de boring, de monsterbehandeling en de beschrijving van de boring en monsters te garanderen. Verder moet de opdrachtnemer minstens een deskundige met specialisatie in de geotechniek in dienst hebben, die met de supervisie van het terreinwerk belast is (zie ISO/TS 22475-2:2006).
2. Tijdens de boring worden de voerbuizen continu mee geboord waarbij de regel geldt dat het boorgereedschap zich nooit dieper dan 0,5 m onder de verbuizing mag bevinden.
3. Bij het boren in zand onder de grondwaterstand, wordt het waterpeil in het boorgat ongeveer gelijk gehouden met de grondwaterstand, ter voorkoming van grondopstijging in de voerbuizen. Bij het voorkomen van artesisch grondwater is het nodig het waterpeil in het boorgat voldoende hoger dan het grondwaterpeil in te stellen.
4. In principe worden alle boringen ten behoeve van het grondonderzoek afgedicht, tenzij anders vermeld in de opdrachtdocumenten. In deze bijzondere gevallen wordt gespecificeerd welke boringen moeten worden afgedicht en welke niet. Een boring moet onmiddellijk na het uitvoeren van de proef opgevuld worden, met name tijdens het terugtrekken van de voerbuizen, van onder naar boven. De uitvoeringstechniek moet een volledige vulling van de boring garanderen. Uit de rapportering van het terreinonderzoek moeten de aantallen en de lengtes van de boringen kunnen worden afgeleid.
5. Van al de boringen wordt onmiddellijk na uitvoering van de proeven een duidelijke schets met bruikbare referenties opgemaakt en een digitale foto genomen. De belangrijkste gegevens van de proef (en de bijbehorende onderzoekslocatie) worden samengevat in een technische fiche waarop de volgende informatie is terug te vinden:
- het label van het onderzoekspunt;
```

### flemish-vlarem-ii-1995 p-6f10454682d6b368ee3757b8 (context by lk-d0e95208-351f-439d-95fc-994af5bd74d0)

```text
- specificaties van de uitgevoerde in-situ-proeven, metingen of monsterontname (datum uitvoering, diepte, vaststelling);
- een duidelijke foto van de onderzoekslocatie met enkele duidelijke en blijvende referentiepunten op de achtergrond.
6. Tijdens het uitvoeren van de boring wordt een terreinboorstaat opgemaakt die moet worden voorgelegd bij het plaatsbezoek van de opdrachtgever en toezichthouder of binnen de week na het beëindigen van elke boring moet worden overgemaakt aan de opdrachtgever. Na elke boorcampagne levert de opdrachtnemer binnen de vijftien werkdagen in tweevoud een papieren en een digitaal rapport af bij de opdrachtgever. Dat rapport bevat minstens de volgende elementen en de eventueel in de opdrachtdocumenten gevraagde gegevens:
- het referentienummer van het rapport;
- de datum waarop het rapport opgesteld werd;
- de eventueel gewijzigde inplanting van de uitvoeringslocaties;
- de coördinaten van de uitvoeringslocaties (LAMBERT 72 + TAW-peil);
- een beschrijving van de uitvoeringsmodaliteiten (bemonsteringsmethode, opstelling);
- de bij de uitvoering aangemaakte terreinboorstaten;
- alle andere relevante vaststellingen, voorvallen, opmerkingen, enzovoort, die van belang zouden kunnen zijn bij de interpretatie van de boringen;
- de opgemeten waterpeilen;
- de belangrijkste gegevens per onderzoekslocaties en bijbehorende boring(en) worden samengevat in een technische fiche waarop de volgende informatie is terug te vinden:
- het referentienummer van het onderzoekspunt;
- de specificaties van de uitgevoerde boring(en) (datum uitvoering, diepte, vaststelling, type boring, diameter van het boorgat, wijze van heropvulling van het boorgat);
- per onderzoekslocatie een duidelijke foto met enkele referentiepunten op de achtergrond.
Boordata worden ook digitaal in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, worden bezorgd. De XML-bestanden voldoen aan de richtlijnen die de DOV heeft vastgelegd op de website http://dov.vlaanderen.be. Alleen voor data die conform de richtlijnen werden gevalideerd, is er voldaan aan voorgaande verplichting.
Hoofdstuk 5. Boringen in het kader van kathodische bescherming van gasleidingen
Dit hoofdstuk handelt over boringen in het kader van kathodische bescherming van gasleidingen.
Naast de bepalingen die opgenomen zijn in de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:
1. Ter verificatie van de vermoedelijke gelaagdheid van de ondergrond, vastgesteld tijdens het vooronderzoek, wordt tijdens de uitvoering elke vier meter een grondstaal genomen en bij iedere verandering van de aangeboorde formaties. Die informatie, samen met de waarden van de drukweerstand van de conus tijdens het boren, bepaalt de aanwezigheid en exacte diepte van kwetsbare watervoerende lagen. Die informatie is noodzakelijk om de nodige kleistoppen op de juiste positie te kunnen plaatsen om zo watervoerende grondlagen niet met elkaar in contact te brengen.
```

### flemish-vlarem-ii-1995 p-6c0d337e1fc8ae4c4aa04e1c (context by lk-d0e95208-351f-439d-95fc-994af5bd74d0)

```text
ART. 5.54.5. (vanaf 2024-10-06)
Na de start van het kunstmatig aanvullen worden bemonsteringen en analyses uitgevoerd van het water dat in de ondergrond wordt ingebracht. Voor die bemonsteringen en analyses gelden de volgende voorwaarden:
1° ze worden uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010;
2° tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of de activiteit, worden de bemonstering en analyses:
a) minstens jaarlijks uitgevoerd voor elk van de parameters, vermeld in artikel 5.54.4, §2, 3°, van dit besluit;
b) minstens driemaandelijks uitgevoerd voor:
i. pH, geleidbaarheid en temperatuur;
ii. de parameters, vermeld in artikel 5.54.4, §2, 3°, waarvoor in de voorafgaande jaarlijkse analyse, vermeld in punt a), meer dan 50% van de toetsingswaarde, vermeld in artikel 5.54.4, §1, van dit besluit, is aangetroffen. De parameters, vermeld in artikel 5.54.4, §2, 3°, b) en c), worden daarbij uitgezonderd;
c) de analyses kunnen aangevuld worden met de analyse van andere parameters dan de parameters, vermeld in artikel 5.54.4, §2, 3°, van dit besluit, die als relevant worden beoordeeld op basis van het vooronderzoek.
```

### flemish-vlarem-ii-1995 p-0293e28ca101d7915fcc3061 (cited by lk-d0e95208-351f-439d-95fc-994af5bd74d0)

```text
ART. 5.55.1.2. (vanaf 2024-10-06)
De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit. Elke verontreiniging van het grondwater wordt vermeden, zowel tijdens de aanleg als tijdens de exploitatie. Het uitvoeren van een boring, aanleggen of wijzigen van de constructie in een boorgat en buiten dienst stellen van een boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen.
Het is verboden verschillende watervoerende lagen met elkaar in verbinding te brengen. Inzonderheid worden er ter hoogte van de scheidende lagen kleistoppen geplaatst of wordt de ruimte ter hoogte van scheidende lagen gecementeerd.
```

### flemish-vlarem-ii-1995 p-15b510e355fbecf7c011b01b (context by lk-d0e95208-351f-439d-95fc-994af5bd74d0)

```text
ART. 5.55.2.7. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-070110455d009df6ac93da7e (context by lk-d0e95208-351f-439d-95fc-994af5bd74d0)

```text
§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
```

### flemish-vlarem-ii-1995 p-a4f719620cb1b8ebb3676a11 (cited by lk-d0e95208-351f-439d-95fc-994af5bd74d0)

```text
ART. 6.9.1.1. (vanaf 2024-10-06)
Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd. Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd.
De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.
```

### flemish-vlarem-ii-1995 p-b98214dd7a96cf00315ddee4 (context by lk-d0e95208-351f-439d-95fc-994af5bd74d0)

```text
ART 6.9.1.1quater. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-3891b22d79b716bd4e93370d (cited by lk-d0e95208-351f-439d-95fc-994af5bd74d0)

```text
ART. 6.9.0.1. (vanaf 2010-03-05)
Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen.
```

### flemish-vlarem-ii-1995 p-06e50ffb12389ad913b211ba (cited by lk-d0e95208-351f-439d-95fc-994af5bd74d0)

```text
ART. 6.9.1.2. (vanaf 2010-03-05)
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen. Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat. Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht.
BIJLAGE 4.2.5.2.(deel 2) (vanaf 2010-03-05)
Pesticiden
Organochloorpesticiden (OCP)
α-hexachloorcyclohexaan (alpha-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-hexachloorcyclohexaan (ss-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
γ-hexachloorcyclohexaan (gamma-HCH, lindaan) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
δ-hexachloorcyclohexaan (delta-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
aldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
isodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
dieldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endrin | 1000 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
telodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
hexachloorbenzeen (HCB) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloor | 500 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloorepoxide | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
α-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endosulfansulfaat | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
```

### flemish-vlarem-ii-1995 p-50a3b23eef18fac2d3379951 (context by lk-d0e95208-351f-439d-95fc-994af5bd74d0)

```text
trans-chloordaan | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
cis-chloordaan | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
o,p'-DDD | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
o,p'-DDT | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
o,p'-DDE | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
p,p'-DDD | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
p,p'-DDT | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
p,p'-DDE | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
2,3,5,6-tetrachloornitrobenzeen (tecnazene) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
pentachloornitrobenzeen (quintozene) | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
methoxychlor | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
Organofosforpesticiden (OPP)
azinfos-ethyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
azinfos-methyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
bromophos | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
bromophos-ethyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
chlorfenvinphos | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
chlorpyrifos | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
chlorpyrifos-methyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
diazinon | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
```

### flemish-vlarem-ii-1995 p-e3b915f8b49a954309af79ea (context by lk-d0e95208-351f-439d-95fc-994af5bd74d0)

```text
§ 7. Ventilatie- en andere openingen zijn voorzien van roos­ters en/of vliegengaas.
```

### flemish-vlarem-ii-1995 p-9d87b1d3bdb3d85ebd6f1ecc (context by lk-d0e95208-351f-439d-95fc-994af5bd74d0)

```text
ART. 5.55.2.9. (vanaf 2012-03-31)
Als een of meer leidingen van de inrichting buiten dienst worden gesteld, wordt de vloeistof die erin aanwezig is, met antivriesmiddel afgepompt en vervangen door water dat voldoet aan de milieukwaliteitsnormen voor grondwater. Vervolgens wordt de leiding definitief afgesloten en wordt de put buitengebruik gesteld conform de voorwaarden, vermeld in artikel 5.55.1.3.
```

### flemish-vlarem-ii-1995 p-b006366cb1108faae43652c3 (cited by lk-d0e95208-351f-439d-95fc-994af5bd74d0)

```text
ART. 5.55.1.1. (vanaf 2012-03-31)
Dit hoofdstuk is van toepassing op de inrichtingen, vermeld in rubriek 55 van de indelingslijst.
Het is verboden die inrichtingen aan te leggen of te exploiteren als ze zich dieper dan 2,5 m onder het maaiveld bevinden en geheel of gedeeltelijk liggen in een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend ter uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones.
```

### flemish-vlarem-ii-1995 p-f23aefc5662f85a6e11b0703 (context by lk-d0e95208-351f-439d-95fc-994af5bd74d0)

```text
ART. 6.2.1.1. (vanaf 2012-03-31)
...
```

### flemish-vlarem-ii-1995 p-8d5af81093c30c63f5356ff6 (cited by lk-d0e95208-351f-439d-95fc-994af5bd74d0)

```text
2. Bij het bereiken van de gewenste diepte wordt een anodestaaf in de boorput geplaatst. Die loopt tot aan de onderzijde van de boring. Met behulp van stortbuisjes wordt de ruimte rondom de anodestaaf opgevuld met cokes, die vooraf met zuiver water werden gemengd. Die cokes zijn noodzakelijk voor de optimale werking van de kathodische bescherming. Op de plaats waar tussen twee watervoerende grondlagen de slecht waterdoorlatende grondlaag werd
doorboord, wordt in een opvulling met zwelklei voorzien om een afsluiting te verkrijgen tussen de bovenliggende en de onderliggende watervoerende laag. Die kleistoppen onderbreken desgewenst de cokeskolom waarmee het boorgat wordt opgevuld. Om in een snelle afsluiting van de slecht waterdoorlatende grondlaag te voorzien, wordt daar een fijne zwelklei toegepast.
3. Tegelijkertijd met de anodestaaf wordt ook een ontluchtingsbuis geplaatst, in de vorm van een (geperforeerde) polyethyleenbuis. Die dient om eventuele ontstane gassen, tengevolge van de chemische reactie die plaatsvindt bij kathodische bescherming, via een geleid systeem tot aan de oppervlakte te brengen. Om eventuele vermenging van watervoerende lagen te voorkomen, wordt de polyethyleenbuis vanaf de onderzijde van elke kleistop tot aan het maaiveld niet geperforeerd. Elke bijkomende cokeskolom die zich boven een kleistop bevindt, bevat dus een nieuwe polyethyleenbuis. Die buis wordt geperforeerd over de volledige lengte van de cokeskolom, te beginnen vanaf de onderzijde van de cokeskolom tot de onderzijde van de volgende kleistop. Vanaf daar tot aan het maaiveld is de polyethyleenbuis opnieuw niet meer geperforeerd. In het uitzonderlijke geval dat de ontluchtingsbuis in een artesische watervoerende laag wordt geplaatst, wordt de ontluchtingsbuis afgesloten met een kraan en bijvoorbeeld eenmaal per jaar ontlucht.
4. Het boorgat wordt met cokes opgevuld tot aan de bovenzijde van de anodestaaf. Het boorgat wordt vanaf dit punt vervolgens opgevuld met zwelklei, tot ongeveer een meter onder het maaiveld.
5. Nadat de zwelklei aangebracht is, wordt de boorput voor de laatste meter afgewerkt met de eerder verwijderde teelaarde. De plaats van de boring wordt zo goed mogelijk in zijn oorspronkelijke staat hersteld. Het boorslib dat afkomstig is van de uitvoering van de spoelboring, wordt conform de wetgeving voor verwerking afgevoerd naar een erkende opslagplaats voor gronden. De ontluchtingsbuis wordt boven het maaiveld ondergebracht in een paaltje.
6.De exploitant zal een boorverslag, opgemaakt door dienst uitvoerder, bewaren. Het boorverslag geeft een beschrijving van de administratieve gegevens van de boring (opdrachtgever, ligging, datum, enzovoort), het boorprofiel en de beschrijving van de doorboorde grondlagen, gebruikte materialen en technieken, enzovoort.
Het boorverslag wordt digitaal in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, worden bezorgd. De XML-bestanden voldoen aan de richtlijnen die de DOV heeft vastgelegd op de website http://dov.vlaanderen.be. Alleen voor data die conform de richtlijnen werden gevalideerd, is er voldaan aan voorgaande verplichting.
(Zie BVR 16 mei 2014, B.S. 24 september 2014, art. 568, I: 4 oktober 2014)
* Met ingang van 23 februari 2017 worden de volgende wijzigingen aangebracht:
In hoofdstuk 1, deel II, punt 11 wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit"
(Zie BVR 10 februari 2017, B.S. 23 februari 2017, art. 64, I: 23 februari 2017)
* Met ingang van 1 oktober 2019 worden de volgende wijzigingen aangebracht:
1° in hoofdstuk 1, deel II, 7, wordt in het tweede lid tussen de woorden "inert aanvulzand" en de woorden "dat wordt aangevoerd" de zinsnede "of fijn aanvulgrind (2-10 mm)" ingevoegd;
2° in hoofdstuk 1, deel IV, wordt in het tweede lid de zin "Het boorverslag met boorstaat en putschema dient door de exploitant te worden aangeleverd bij de aanvraag of melding van een grondwaterwinning of boring ingedeeld in VLAREM." opgeheven;
3° in hoofdstuk 2, 2.3, worden de zinnen "De wet voorziet hierin geen bepalingen. Het wordt aangeraden de opvulling te laten uitvoeren door een deskundige firma met referenties ter zake." vervangen door de zin "Verlaten grondwaterwinningen mogen vanaf 1 januari 2015 alleen worden opgevuld door een boorbedrijf, erkend volgens het VLAREL voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het VLAREL." (Zie BVR 3 mei 2019, art. 209, I: 1 oktober 2019).
```

### flemish-vlarem-ii-1995 p-650ac53b0a3540498512d5d5 (context by lk-d0e95208-351f-439d-95fc-994af5bd74d0)

```text
ART 5.32.7bis.3.1. (vanaf 2019-10-01)
Het schietterrein en de inrichting van de schietstand.
Het schietterrein is volledig in eigendom van of in zijn geheel gehuurd door de exploitant van de schietstand. Het bewijs van de eventuele huurovereenkomst wordt ter inzage gehouden voor de toezichthouder.
De schietstand is uitgerust met een of meer schietbomen, elk voorzien van een kogelvanger, en een of meer aanlegpalen. Die worden oordeelkundig geschikt om de geluidsoverdracht naar de omliggende woningen te beperken en de veiligheid van de omwonenden te garanderen.
De horizontale afstand van de aanlegpaal tot de as van de overeenkomstige schietboom mag niet minder dan 8 meter en niet meer dan 10 meter bedragen.
Het hoogteverschil tussen de onderkant van de hark en het bodemoppervlak bedraagt minstens 14 meter.
De hark is uit hout vervaardigd. De hoogte en de breedte van de hark bedragen niet meer dan respectievelijk 2,5 meter en 1,5 meter.
Het hoogteverschil tussen de bovenkant van de aanlegpaal en het bodemoppervlak bedraagt minstens 2 meter.
De toeschouwers en de schutters die niet aan de beurt zijn, bevinden zich achter een materiële hindernis, die minstens 5 meter achter de schietplaats ligt.
De onveilige zone, vermeld in hoofdstuk C1. Veiligheid - reguliere activiteiten (binnen de inrichting) van de HLTS, wordt afgebakend met een materiële hindernis.
```

### flemish-vlarem-ii-1995 p-cb3965d2587a8cf8956257ce (context by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
§ 8. Na het vullen moet iedere fles gecontroleerd wor­den op lekdicht­heid van zowel de kraanuit­laat als de verbin­ding kraan-flessenhals om iedere fles te ver­wij­deren die een lek zou vertonen.
```

### flemish-vlarem-ii-1995 p-8d8861b4192ed970de25f680 (cited by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
ART. 5.16.7.2. (vanaf )
De aflevereenheid moet zo zijn geïn­stalleerd dat:
1° geen hinder wordt veroorzaakt aan het gasleveren­de bedrijf of andere gebruikers van aardgas;
2° geen schade aan de binnenleiding wordt veroor­zaakt;
3° de goede werking van andere toestellen, die op de binnenleiding zijn aangesloten, niet nadelig wordt be­nvloed;
4° geen geluiden of trillingen in de binnenleiding ont­staan.
5° deze inlaatzijdig is voorzien van een inrichting, die automatisch de eenheid uitschakelt en vergrendelt, zodra de druk in het leidinggedeelte voor de eenheid beneden een aanvaardbaar minimum daalt. (ing. B.V.R. 19 januari 1999, art. 148, I: 1 mei 1999)]
```

### flemish-vlarem-ii-1995 p-18cca76a7c99a674a506c81a (context by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
ART. 5.19.2.3.2. (vanaf )
```

### flemish-vlarem-ii-1995 p-ec718c9d382f09908aa7bc09 (context by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
§ 5. In de in § 1 bedoelde omheinde zone mogen slechts de voertuigen nodig voor de bevoorrading, voor het laden en het lossen van de verplaatsbare recipiënten of voor de onontbeerlijke werken, binnendringen.
```

### flemish-vlarem-ii-1995 p-04e964ed44b76d1633b1ccc7 (cited by lk-7016b71a-2f4a-42a2-af92-000000000093, lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
ART. 5.16.7.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen ingedeeld in sub-rubriek 16.9, c) van de indelingslijst. (ing. B.V.R. 19 januari 1999, art. 148, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-929c3aa338d66ace8bd0ab40 (cited by lk-7016b71a-2f4a-42a2-af92-000000000093, lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
ART. 5.19.2.2.1. (vanaf )
De bepalingen van deze subafdeling zijn van toepassing op de houtdrenkingsinstallaties waarbij de behandeling bestaat in het indompelen in vloeistoffen bij atmosferische druk.
```

### flemish-vlarem-ii-1995 p-36df91771ce7a484b7fbf967 (context by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
5.16.6.8.
5.16.6.8. (01/06/2015 - ...)
5.16.6.9.
5.16.6.9. (01/06/2015 - ...)
5.16.6.10.
5.16.6.10. (01/06/2015 - ...)
5.16.6.11.
5.16.6.11. (01/06/2015 - ...)
5.16.6.12.
5.16.6.12. (01/06/2015 - ...)
5.16.6.13.
5.16.6.13. (01/06/2015 - ...)
5.16.6.14.
5.16.6.14. (01/06/2015 - ...)
5.16.6.15.
5.16.6.15. (01/06/2015 - ...)
5.16.6.16.
5.16.6.16. (01/06/2015 - ...)
5.16.6.17.
5.16.6.17. (01/06/2015 - ...)
```

### flemish-vlarem-ii-1995 p-c22bfef0fdf44b7b2bc28810 (cited by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
[Afdeling 5.16.7. Niet voor publiek toegankelijke aardgasaflevereenheden ("home compressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet (verv. BVR 16 mei 2014, art. 240, I: 4 oktober 2014)]
5.16.7.1.
5.16.7.1. (... - ...)
5.16.7.2.
5.16.7.2. (... - ...)
5.16.7.3.
5.16.7.3. (04/10/2014 - ...)
5.16.7.4.
5.16.7.4. (01/10/2019 - ...)
5.16.7.5.
5.16.7.5. (01/10/2019 - ...)
5.16.7.6.
5.16.7.6. (01/10/2019 - ...)
5.16.7.7.
5.16.7.7. (01/10/2019 - ...)
5.16.7.8.
5.16.7.8. (04/10/2014 - ...)
5.16.7.9.
5.16.7.9. (04/10/2014 - ...)
[Afdeling 5.16.8. Inrichtingen voor de bevoorrading van motorvoertuigen met [samengeperst (ing. BVR 16 mei 2014, art. 248, I: 4 oktober 2014)] aardgas of tot aardgaskwaliteit opgewaardeerd [samengeperst (ing. BVR 16 mei 2014, art. 248, I: 4 oktober 2014)] biogas, andere dan deze vermeld in afdeling 5.16.7 (ing. BVR 23 december 2012, art. 87, I: 31 maart 2012)]
```

### flemish-vlarem-ii-1995 p-a42ae3e5363947e3a22ed46e (context by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
5.16.8.1.
5.16.8.1. (23/02/2017 - ...)
5.16.8.2.
5.16.8.2. (01/01/2025 - ...)
5.16.8.3.
5.16.8.3. (01/10/2019 - ...)
5.16.8.4.
5.16.8.4. (01/10/2019 - ...)
5.16.8.5.
5.16.8.5. (23/02/2017 - ...)
5.16.8.6.
5.16.8.6. (23/02/2017 - ...)
5.16.8.7.
5.16.8.7. (01/10/2019 - ...)
5.16.8.8.
5.16.8.8. (04/10/2014 - ...)
5.16.8.9.
5.16.8.9. (31/03/2012 - ...)
[Afdeling 5.16.9. Inrichtingen voor de bevoorrading van motorvoertuigen met waterstof (ing. BVR 3 mei 2019, art. 133, I: 1 oktober 2019)]
5.16.9.1
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-b69f0973f014722afc544290 (context by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
16. | Behandelen van gassen
16.1 | de productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
16.1 | 1° gasraffinaderijen | | | | | | 1 | M,X | A | M1 | O,S
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 3
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 2
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 1 | | B | M2
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 1 | M,X | A | M1 | O,S
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 3
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 2
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 1 | | A | M2 | B
16.2. | Inrichtingen voor het niet-huishoudelijk scheiden, langs fysische weg, cokesgas uitgezonderd, van: | | | | | | 1 | | A | P
16.2. | Uitzondering: membraanstikstofgeneratoren en membraanfilters voor het vullen van banden en voor laboratoriumtoepassingen Opmerking: Onder "gekenmerkt door het gevarenpictogram" wordt verstaan: het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement op het etiket, of het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatiebeleid
16.2. | 1° gassen op basis van de etikettering niet gekenmerkt door een gevarenpictogram GH504 | | | | | | 3
16.2. | 2° andere gassen dan vermeld in punt 1° en punt 3° | | | | | | 2
16.2. | 3° Gassen op basis van de etikettering gekenmerkt door het gevarenpictogram GH502 of GH506 | | | | | | 1 | | A | M2
16.3. | Inrichtingen voor het fysisch behandelen van gassen (samenpersen - ontspannen): Uitzondering: luchtcompressoren tijdelijk ingezet bij wegenis-, bouw- en sloopactiviteiten zijn niet ingedeeld;
16.3. | 1° Koelinstallaties, warmtepompen en airconditioninginstallaties, met een gezamenlijke hoeveelheid van meer dan 2000 ton CO2-equivalent | | | | | | 1
16.3. | 2° Koelinstallaties, luchtcompressoren, warmtepompen, airconditioninginstallaties, en andere installaties voor het fysisch behandelen van gassen, met uitzondering van inrichtingen die ingedeeld zijn in rubriek 16.9, c), met een geïnstalleerde totale drijfkracht van:
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (cited by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
16.3. | | | | a) 5 kW tot en met 200 kW | | | 3
16.3. | | | | b) meer dan 200 kW | | | 2 | T
16.3. | 3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | | | | | | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
16.4. | 1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | | | | | 1 | | B | M2
16.4. | 2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | | | | | 2
16.4. | Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | | | | | | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
16.6. | 1° | 25 tot en met 500 l | | | | | 2 | | N
16.6. | 2° | meer dan 500 l | | | | | 1 | | N
16.7. | […]
16.8. | […]
16.9. | aardgas:
16.9. | a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
16.9. | a) | 1° | | tot en met 1000 m³ | | | 3
16.9. | a) | 2° | | van meer dan 1000 m³ tot en met 10.000 m³ | | | 2
16.9. | a) | 3° | | van meer dan 10.000 m³ | | | 1 | | A | M2
16.9. | b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | | | | | 1 | E,N | A | M2
16.9. | c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (context by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
16.9. | d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | | | | | 2
16.9. | e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | | | | | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | | | | | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
16.10. | 1° | tot en met 1000 m3 | | | | | 3
16.10. | 2° | van meer dan 1000 m3 tot en met 10.000 m3 | | | | | 2
16.10. | 3° | van meer dan 10.000 m3 | | | | | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
16.12. | 1° koolstofdioxidestromen afvangen | | | | | | 1 | N | A | M2
16.12. | 2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | M,N,X | A | M1
16.12. | 3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | N,Yk | A | M1
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | | | | | 3
| 2° | meer dan 3000 liter tot en met 30.000 liter | | | | | 2 | T
| 3° | meer dan 30.000 liter | | | | | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-d5e59bf2a03207531bb665cd (context by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
DEFINITIES EMISSIEJAARVERSLAG (HOOFDSTUK 4.1)
- uitstoot: iedere handeling waarbij een verontreinigende stof in het milieu wordt gebracht als gevolg van een menselijke activiteit, ongeacht de vraag of dat opzettelijk of accidenteel, routinematig of anderszins gebeurt, met inbegrip van morsen, emitteren, lozen, injecteren, verwijderen of storten, dan wel via rioleringen zonder voorziening voor de eindbehandeling van afvalwater.
DEFINITIES BEHANDELEN VAN GASSEN (Hoofdstuk 5.16)
- « LPG-station » :
publiek toegankelijke verdeelinstallatie voor de bevoorrading van motorvoertuigen met vloeibaar gemaakte petroleumgassen (LPG);
- "kwetsbare locatie":
een gebied met kwetsbare locatie is een terrein waarop zich een school, een ziekenhuis of een rust- of verzorgingsinstelling bevindt. Met scholen worden de basisscholen (kleuter- en lager onderwijs) en de secundaire scholen bedoeld.;
- « potentiële woning » :
een woning die volgens de regelgeving inzake ruimtelijke ordening op een onbebouwd bouwperceel kan worden gebouwd.
-“lpg-reservoir”:
vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie
OZONLAAGAFBREKENDE STOFFEN EN GEFLUOREERDE BROEIKASGASSEN
- "ozonlaagafbrekende stoffen": de stoffen opgesomd in de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan, afzonderlijk of in een mengsel, ongeacht of het nieuw geproduceerde, teruggewonnen, gerecycleerde of gegenereerde stoffen betreft;
- "chloorfluorkoolstoffen (CFK's)": de stoffen die zijn opgenomen in groep I van de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan;
- "halonen": de stoffen die zijn opgenomen in groep III van de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan;
- "gefluoreerde broeikasgassen" : fluorkoolwaterstoffen (HFK's), perfluorkoolstoffen (PFK's), zwavelhexafluoride en andere broeikasgassen die fluor bevatten, vermeld in bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006, afzonderlijk of in een mengsel;
- "fluorkoolwaterstoffen (HFK's)" : de fluorkoolwaterstoffen (HFK's), vermeld in deel 1 van bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006;
- "perfluorkoolstoffen (PFK's)" : de perfluorkoolstoffen (PFK's), vermeld in deel 2 van bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006.
DEFINITIES KOELINSTALLATIES EN WARMTEPOMPEN
- "koelinstallaties": het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem; het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-bd9af1cbf3fc370db79d4971 (cited by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
- "koelmiddel": fluïdum dat in een koelinstallatie of een warmtepomp wordt gebruikt voor warmtetransport, dat warmte absorbeert bij een lage temperatuur en druk en die warmte afstaat bij een hogere temperatuur en druk waarbij de aggregatietoestand van het fluïdum doorgaans verandert;
- "koelsysteem": geheel van delen die koelmiddel bevatten en die met elkaar verbonden zijn in een gesloten systeem waarin het koelmiddel circuleert met als oogmerk het onttrekken of verwijderen van warmte;
- "nominale koelmiddelinhoud" : de hoeveelheid koelmiddel waarmee een koelsysteem is gevuld om te functioneren onder de voorwaarden waarvoor het is ontworpen en waarbij de hoeveelheid koelmiddel in een buffer- of reservevat dat met de koelinstallatie of een warmtepomp is verbonden, wordt meegerekend; dat is normaliter de hoeveelheid die is ingebracht bij de eerste indienststelling;
- “relatief lekverlies”: de fractie van de nominale koelmiddelinhoud die ten gevolge van emissies over een kalenderjaar in de volledige installatie verloren werd, in verhouding tot de nominale koelmiddelinhoud. Het relatief lekverlies wordt berekend aan de hand van de hoeveelheden koelmiddel die aan een systeem worden toegevoegd. Het relatief lekverlies wordt bepaald via de volgende formule:
L = (B/N) x 100%, waarbij:
1° L: relatief lekverlies;
2° B: som van alle bijvullingen gedurende een kalenderjaar (kg);
3° N: nominale koelmiddelinhoud van de koelinstallatie of een warmtepomp (kg);
- "bevoegde koeltechnicus" : een technicus die is aangewezen om werkzaamheden aan koelinstallaties en warmtepompen op een verantwoorde manier uit te voeren, ofwel rechtstreeks door de exploitant, ofwel door het koeltechnisch bedrijf dat werkzaamheden aan de koelinstallatie of de warmtepomp uitvoert. Bij het uitvoeren van de werkzaamheden aan koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen als vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, en artikel 6.8.1.1, beschikt de bevoegde koeltechnicus bovendien over een erkenning als koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL voor de desbetreffende categorie I, II, III of IV;
- « airconditioningsysteem » : een combinatie van de bestanddelen die nodig zijn voor een vorm van inpandige luchtbehandeling waardoor de temperatuur wordt geregeld of kan worden verlaagd. Een reversibele warmtepomp wordt beschouwd als een airconditioningsysteem;
- nominaal vermogen: het totale opgestelde koelvermogen, uitgedrukt in kW, dat door de fabrikant voor continu gebruik is aangegeven en gegarandeerd, waarbij het door hem aangegeven nuttig rendement wordt gehaald. Als het airconditioningsysteem of het gecombineerde airconditioning- en ventilatiesysteem op gebouwniveau bestaat uit een aantal individuele installaties, worden de vermogens van de verschillende individuele installaties opgeteld;
- « gebouw » : een overdekte constructie met muren waarvoor energie gebruikt wordt om het binnenklimaat te regelen;
- "ton CO2-equivalent" : een hoeveelheid broeikasgassen, uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;
-"aardopwarmingsvermogen" : het klimaatopwarmingsvermogen van een broeikasgas in verhouding tot dat van CO2, berekend in termen van het opwarmingsvermogen in een periode van honderd jaar van één kilogram van een broeikasgas in verhouding tot één kilogram CO2, als opgenomen in bijlage I, II en IV van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006 of, voor mengsels, berekend volgens de methode, vermeld in bijlage IV van diezelfde verordening.
AARDGASAFLEVERINSTALLATIES (Hoofdstuk 5.16)
1° aardgasopslag : de vaste drukhouders die dienst doen als buffer voor de opslag van aardgas of tot aardgaskwaliteit opgewaardeerd biogas, alsook de vaste drukhouders die dienst doen als aflaatreservoirs voor het aardgas of tot aardgaskwaliteit opgewaardeerd biogas bij aardgasafleverinstallaties;
2° aardgasaflevereenheden (homecompressors) : de traagvullende inrichtingen voor de bevoorrading van motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas, zonder aardgasopslag, bestaande uit één compressor en een of meer afleverslangen;
3° aardgasafleverinstallaties : de inrichtingen voor de bevoorrading van andere motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas dan aardgasaflevereenheden, bestaande uit een of meer compressoren, een eventuele aardgasopslag, en eenn of meer aflevertoestellen.
DEFINITIES GEÏNTEGREERDE PREVENTIE EN BESTRIJDING VAN VERONTREINIGING
1° belangrijke wijziging van een GPBV-installatie : een wijziging van de aard of de werking, of een uitbreiding van de installatie die gevolgen voor het milieu kan hebben en die volgens de vergunningverlenende overheid significante negatieve effecten kan hebben op mens of milieu. In de zin van deze definitie wordt elke wijziging of uitbreiding van een exploitatie geacht belangrijk te zijn, als de wijziging of uitbreiding op zich voldoet aan de drempelwaarden, voor zover deze bestaan, van een rubriek of subrubriek uit de indelingslijst die in de indelingslijst is aangeduid met het symbool X, voor zover deze indelingscriteria bestaan;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-901b41f6b84edeb491439480 (context by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
2° gevaarlijke stoffen : gevaarlijke stoffen : stoffen of mengsels als vermeld in artikel 3 van verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 inzake de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006, met toepassing van artikel 3.3.0.2, 12°, van dit besluit, en ter uitvoering van de voormelde verordening (EG) nr. 1272/2008;
3° GPBV-installatie : een vaste technische eenheid waarin een of meer van de activiteiten en processen, vermeld in de indelingslijst, en aangeduid met de letter X in de vierde kolom van de indelingslijst, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende activiteiten plaatsvinden die technisch in verband staan met de voormelde activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging.
DEFINITIES GELUID (Hoofdstukken 2.2., 4.5., 5.32 en 6.7)
Algemeen
- "A-weging": weging volgens de A-curve,gedefinieerd in de norm IEC 61672-1";
- "A-gewogen geluidsdrukniveau LpA": het A-gewogen momentane niveau van de geluidsdruk;
- "A-gewogen equivalent continu geluidsdrukniveau LAeq.T": het constante A-gewogen geluidsdrukniveau dat gedurende het tijdsinterval T dezelfde geluidsenergie zou veroorzaken als het werkelijk gemeten A-gewogen geluidsdrukniveau gedurende hetzelfde tijdsinterval T;
- "A-gewogen procentueel niveau LANT": het A-gewogen geluidsdrukniveau dat gedurende N % van het tijdsinterval T wordt overschreden;
- "stabiel geluid": geluid waarvan de niveauschommelingen, gemeten als LAeq,1s niet meer bedragen dan 5 dB(A);
- "intermitterend geluid": geluid waarvan het niveau meerdere keren terugvalt tot dat van het residuele geluid en waarbij het geluidsniveau tijdens de verhoging aanhoudt gedurende een periode in de orde van grootte van 2 seconden; de niveauverhogingen worden gemeten als LAeq,1s en duren in het totaal niet langer dan 10 % van de duur van de desbe-treffende beoordelingsperiode(n);
- "fluctuerend geluid": geluid waarvan het niveau voortdurend en in belangrijke mate varieert; de variaties kunnen zowel periodisch als niet-periodisch zijn; de niveauverhogingen worden gemeten als LAeq,1s en duren in het totaal niet langer dan 10 % van de desbetreffende beoordelingsperiode(n);
- "impulsachtig geluid": geluid veroorzaakt door zeer kortstondige gebeurtenissen, korter dan 2 seconden, en waarvan het niveau meerdere keren abrupt terugvalt tot dat van het residuele geluid of het oorspronkelijke omgevingsgeluid; de niveauverhogingen worden gemeten als LAeq,1s en duren in het totaal niet langer dan 10 % van de desbetreffende beoordelingsperiode(n);
- "incidenteel geluid": geluid waarvan het niveau weinig frequent verhoogt ingevolge gebeurtenissen die langer dan 2 seconden duren; de niveauverhogingen worden gemeten als LAeq,1s en duren in het totaal niet langer dan 10 % van de duur van de desbetreffende beoordelingsperiode(n);
- "tonaal geluid": geluid waarvan het tonale karakter in het frequentiegebied van 50 Hz tot 10.000 Hz wordt aangetoond door:
- ofwel een lineaire tertsbandanalyse (waarde van minstens één tertsband ten minste 5 dB hoger dan waarde van beide aanliggende tertsbanden);
- ofwel hoorbaarheid en een smalbandanalyse in 1/24-octaafbanden;
- "omgevingsgeluid": het geluid op een gegeven plaats en op een gegeven ogenblik; die geldt zowel in open lucht als in een gesloten ruimte;
- "relevante waarde": de getalwaarde van de akoestische grootheid die het geluid van een inrichting, of een deel ervan karakteriseert;
- "specifiek geluid": de relevante waarde die eventueel aangepast wordt met een beoordelingsgetal; tot het specifieke geluid van een inrichting wordt eveneens geluid (lawaai) gerekend, voortgebracht door transport, laad- en losverrichtin-gen, verkeer, het opwarmen en laten draaien van motoren op het terrein van de inrichting, evenals door het in- en uit-gaande verkeer;
- "residueel geluid": geluid dat bestaat na stopzetting of opheffing van één of meer welbepaalde geluidsbronnen van een inrichting die op significante wijze bijdragen tot het omgevingsgeluid;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-812219583f2428af58a8c13f (context by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
5.16.6.7.
5.16.6.7. (01/06/2015 - ...)
5.16.6.8.
5.16.6.8. (01/06/2015 - ...)
5.16.6.9.
5.16.6.9. (01/06/2015 - ...)
5.16.6.10.
5.16.6.10. (01/06/2015 - ...)
5.16.6.11.
5.16.6.11. (01/06/2015 - ...)
5.16.6.12.
5.16.6.12. (01/06/2015 - ...)
5.16.6.13.
5.16.6.13. (01/06/2015 - ...)
5.16.6.14.
5.16.6.14. (01/06/2015 - ...)
5.16.6.15.
5.16.6.15. (01/06/2015 - ...)
5.16.6.16.
5.16.6.16. (01/06/2015 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-0d064603e84b9553288ef3c5 (cited by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
5.16.6.17.
5.16.6.17. (01/06/2015 - ...)
[Afdeling 5.16.7. Niet voor publiek toegankelijke aardgasaflevereenheden ("home compressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet (verv. BVR 16 mei 2014, art. 240, I: 4 oktober 2014)]
5.16.7.1.
5.16.7.1. (... - ...)
5.16.7.2.
5.16.7.2. (... - ...)
5.16.7.3.
5.16.7.3. (04/10/2014 - ...)
5.16.7.4.
5.16.7.4. (01/10/2019 - ...)
5.16.7.5.
5.16.7.5. (01/10/2019 - ...)
5.16.7.6.
5.16.7.6. (01/10/2019 - ...)
5.16.7.7.
5.16.7.7. (01/10/2019 - ...)
5.16.7.8.
5.16.7.8. (04/10/2014 - ...)
5.16.7.9.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9e467cd7d429f6aad763c78b (context by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
5.16.7.9. (04/10/2014 - ...)
[Afdeling 5.16.8. Inrichtingen voor de bevoorrading van motorvoertuigen met [samengeperst (ing. BVR 16 mei 2014, art. 248, I: 4 oktober 2014)] aardgas of tot aardgaskwaliteit opgewaardeerd [samengeperst (ing. BVR 16 mei 2014, art. 248, I: 4 oktober 2014)] biogas, andere dan deze vermeld in afdeling 5.16.7 (ing. BVR 23 december 2012, art. 87, I: 31 maart 2012)]
5.16.8.1.
5.16.8.1. (23/02/2017 - ...)
5.16.8.2.
5.16.8.2. (01/01/2025 - ...)
5.16.8.3.
5.16.8.3. (01/10/2019 - ...)
5.16.8.4.
5.16.8.4. (01/10/2019 - ...)
5.16.8.5.
5.16.8.5. (23/02/2017 - ...)
5.16.8.6.
5.16.8.6. (23/02/2017 - ...)
5.16.8.7.
5.16.8.7. (01/10/2019 - ...)
5.16.8.8.
5.16.8.8. (04/10/2014 - ...)
5.16.8.9.
5.16.8.9. (31/03/2012 - ...)
```

### flemish-vlarem-ii-1995 p-1587211e3bc08e95ea1b1d77 (context by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
DEFINITIES EMISSIEJAARVERSLAG (HOOFDSTUK 4.1)
- uitstoot: iedere handeling waarbij een verontreinigende stof in het milieu wordt gebracht als gevolg van een menselijke activiteit, ongeacht de vraag of dat opzettelijk of accidenteel, routinematig of anderszins gebeurt, met inbegrip van morsen, emitteren, lozen, injecteren, verwijderen of storten, dan wel via rioleringen zonder voorziening voor de eindbehandeling van afvalwater.
DEFINITIES BEHANDELEN VAN GASSEN (Hoofdstuk 5.16)
- « LPG-station » :
publiek toegankelijke verdeelinstallatie voor de bevoorrading van motorvoertuigen met vloeibaar gemaakte petroleumgassen (LPG);
- "kwetsbare locatie":
een gebied met kwetsbare locatie is een terrein waarop zich een school, een ziekenhuis of een rust- of verzorgingsinstelling bevindt. Met scholen worden de basisscholen (kleuter- en lager onderwijs) en de secundaire scholen bedoeld.;
- « potentiële woning » :
een woning die volgens de regelgeving inzake ruimtelijke ordening op een onbebouwd bouwperceel kan worden gebouwd.
-“lpg-reservoir”:
vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie
OZONLAAGAFBREKENDE STOFFEN EN GEFLUOREERDE BROEIKASGASSEN
- "ozonlaagafbrekende stoffen": de stoffen opgesomd in de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan, afzonderlijk of in een mengsel, ongeacht of het nieuw geproduceerde, teruggewonnen, gerecycleerde of gegenereerde stoffen betreft;
- "chloorfluorkoolstoffen (CFK's)": de stoffen die zijn opgenomen in groep I van de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan;
- "halonen": de stoffen die zijn opgenomen in groep III van de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan;
- "gefluoreerde broeikasgassen" : fluorkoolwaterstoffen (HFK's), perfluorkoolstoffen (PFK's), zwavelhexafluoride en andere broeikasgassen die fluor bevatten, vermeld in bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006, afzonderlijk of in een mengsel;
- "fluorkoolwaterstoffen (HFK's)" : de fluorkoolwaterstoffen (HFK's), vermeld in deel 1 van bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006;
- "perfluorkoolstoffen (PFK's)" : de perfluorkoolstoffen (PFK's), vermeld in deel 2 van bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006.
DEFINITIES KOELINSTALLATIES EN WARMTEPOMPEN
- "koelinstallaties": het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem; het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
```

### flemish-vlarem-ii-1995 p-2a0a5d3e4559a080f3aa57ff (cited by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
- "koelmiddel": fluïdum dat in een koelinstallatie of een warmtepomp wordt gebruikt voor warmtetransport, dat warmte absorbeert bij een lage temperatuur en druk en die warmte afstaat bij een hogere temperatuur en druk waarbij de aggregatietoestand van het fluïdum doorgaans verandert;
- "koelsysteem": geheel van delen die koelmiddel bevatten en die met elkaar verbonden zijn in een gesloten systeem waarin het koelmiddel circuleert met als oogmerk het onttrekken of verwijderen van warmte;
- "nominale koelmiddelinhoud" : de hoeveelheid koelmiddel waarmee een koelsysteem is gevuld om te functioneren onder de voorwaarden waarvoor het is ontworpen en waarbij de hoeveelheid koelmiddel in een buffer- of reservevat dat met de koelinstallatie of een warmtepomp is verbonden, wordt meegerekend; dat is normaliter de hoeveelheid die is ingebracht bij de eerste indienststelling;
- “relatief lekverlies”: de fractie van de nominale koelmiddelinhoud die ten gevolge van emissies over een kalenderjaar in de volledige installatie verloren werd, in verhouding tot de nominale koelmiddelinhoud. Het relatief lekverlies wordt berekend aan de hand van de hoeveelheden koelmiddel die aan een systeem worden toegevoegd. Het relatief lekverlies wordt bepaald via de volgende formule:
L = (B/N) x 100%, waarbij:
1° L: relatief lekverlies;
2° B: som van alle bijvullingen gedurende een kalenderjaar (kg);
3° N: nominale koelmiddelinhoud van de koelinstallatie of een warmtepomp (kg);
- "bevoegde koeltechnicus" : een technicus die is aangewezen om werkzaamheden aan koelinstallaties en warmtepompen op een verantwoorde manier uit te voeren, ofwel rechtstreeks door de exploitant, ofwel door het koeltechnisch bedrijf dat werkzaamheden aan de koelinstallatie of de warmtepomp uitvoert. Bij het uitvoeren van de werkzaamheden aan koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen als vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, en artikel 6.8.1.1, beschikt de bevoegde koeltechnicus bovendien over een erkenning als koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL voor de desbetreffende categorie I, II, III of IV;
- « airconditioningsysteem » : een combinatie van de bestanddelen die nodig zijn voor een vorm van inpandige luchtbehandeling waardoor de temperatuur wordt geregeld of kan worden verlaagd. Een reversibele warmtepomp wordt beschouwd als een airconditioningsysteem;
- nominaal vermogen: het totale opgestelde koelvermogen, uitgedrukt in kW, dat door de fabrikant voor continu gebruik is aangegeven en gegarandeerd, waarbij het door hem aangegeven nuttig rendement wordt gehaald. Als het airconditioningsysteem of het gecombineerde airconditioning- en ventilatiesysteem op gebouwniveau bestaat uit een aantal individuele installaties, worden de vermogens van de verschillende individuele installaties opgeteld;
- « gebouw » : een overdekte constructie met muren waarvoor energie gebruikt wordt om het binnenklimaat te regelen;
- "ton CO2-equivalent" : een hoeveelheid broeikasgassen, uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;
-"aardopwarmingsvermogen" : het klimaatopwarmingsvermogen van een broeikasgas in verhouding tot dat van CO2, berekend in termen van het opwarmingsvermogen in een periode van honderd jaar van één kilogram van een broeikasgas in verhouding tot één kilogram CO2, als opgenomen in bijlage I, II en IV van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006 of, voor mengsels, berekend volgens de methode, vermeld in bijlage IV van diezelfde verordening.
AARDGASAFLEVERINSTALLATIES (Hoofdstuk 5.16)
1° aardgasopslag : de vaste drukhouders die dienst doen als buffer voor de opslag van aardgas of tot aardgaskwaliteit opgewaardeerd biogas, alsook de vaste drukhouders die dienst doen als aflaatreservoirs voor het aardgas of tot aardgaskwaliteit opgewaardeerd biogas bij aardgasafleverinstallaties;
2° aardgasaflevereenheden (homecompressors) : de traagvullende inrichtingen voor de bevoorrading van motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas, zonder aardgasopslag, bestaande uit één compressor en een of meer afleverslangen;
3° aardgasafleverinstallaties : de inrichtingen voor de bevoorrading van andere motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas dan aardgasaflevereenheden, bestaande uit een of meer compressoren, een eventuele aardgasopslag, en eenn of meer aflevertoestellen.
DEFINITIES GEÏNTEGREERDE PREVENTIE EN BESTRIJDING VAN VERONTREINIGING
1° belangrijke wijziging van een GPBV-installatie : een wijziging van de aard of de werking, of een uitbreiding van de installatie die gevolgen voor het milieu kan hebben en die volgens de vergunningverlenende overheid significante negatieve effecten kan hebben op mens of milieu. In de zin van deze definitie wordt elke wijziging of uitbreiding van een exploitatie geacht belangrijk te zijn, als de wijziging of uitbreiding op zich voldoet aan de drempelwaarden, voor zover deze bestaan, van een rubriek of subrubriek uit de indelingslijst die in de indelingslijst is aangeduid met het symbool X, voor zover deze indelingscriteria bestaan;
```

### flemish-vlarem-ii-1995 p-39a798b31ca30ffbddd8bd64 (context by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
2° gevaarlijke stoffen : gevaarlijke stoffen : stoffen of mengsels als vermeld in artikel 3 van verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 inzake de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006, met toepassing van artikel 3.3.0.2, 12°, van dit besluit, en ter uitvoering van de voormelde verordening (EG) nr. 1272/2008;
3° GPBV-installatie : een vaste technische eenheid waarin een of meer van de activiteiten en processen, vermeld in de indelingslijst, en aangeduid met de letter X in de vierde kolom van de indelingslijst, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende activiteiten plaatsvinden die technisch in verband staan met de voormelde activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging.
DEFINITIES GELUID (Hoofdstukken 2.2., 4.5., 5.32 en 6.7)
Algemeen
- "A-weging": weging volgens de A-curve,gedefinieerd in de norm IEC 61672-1";
- "A-gewogen geluidsdrukniveau LpA": het A-gewogen momentane niveau van de geluidsdruk;
- "A-gewogen equivalent continu geluidsdrukniveau LAeq.T": het constante A-gewogen geluidsdrukniveau dat gedurende het tijdsinterval T dezelfde geluidsenergie zou veroorzaken als het werkelijk gemeten A-gewogen geluidsdrukniveau gedurende hetzelfde tijdsinterval T;
- "A-gewogen procentueel niveau LANT": het A-gewogen geluidsdrukniveau dat gedurende N % van het tijdsinterval T wordt overschreden;
- "stabiel geluid": geluid waarvan de niveauschommelingen, gemeten als LAeq,1s niet meer bedragen dan 5 dB(A);
- "intermitterend geluid": geluid waarvan het niveau meerdere keren terugvalt tot dat van het residuele geluid en waarbij het geluidsniveau tijdens de verhoging aanhoudt gedurende een periode in de orde van grootte van 2 seconden; de niveauverhogingen worden gemeten als LAeq,1s en duren in het totaal niet langer dan 10 % van de duur van de desbe-treffende beoordelingsperiode(n);
- "fluctuerend geluid": geluid waarvan het niveau voortdurend en in belangrijke mate varieert; de variaties kunnen zowel periodisch als niet-periodisch zijn; de niveauverhogingen worden gemeten als LAeq,1s en duren in het totaal niet langer dan 10 % van de desbetreffende beoordelingsperiode(n);
- "impulsachtig geluid": geluid veroorzaakt door zeer kortstondige gebeurtenissen, korter dan 2 seconden, en waarvan het niveau meerdere keren abrupt terugvalt tot dat van het residuele geluid of het oorspronkelijke omgevingsgeluid; de niveauverhogingen worden gemeten als LAeq,1s en duren in het totaal niet langer dan 10 % van de desbetreffende beoordelingsperiode(n);
- "incidenteel geluid": geluid waarvan het niveau weinig frequent verhoogt ingevolge gebeurtenissen die langer dan 2 seconden duren; de niveauverhogingen worden gemeten als LAeq,1s en duren in het totaal niet langer dan 10 % van de duur van de desbetreffende beoordelingsperiode(n);
- "tonaal geluid": geluid waarvan het tonale karakter in het frequentiegebied van 50 Hz tot 10.000 Hz wordt aangetoond door:
- ofwel een lineaire tertsbandanalyse (waarde van minstens één tertsband ten minste 5 dB hoger dan waarde van beide aanliggende tertsbanden);
- ofwel hoorbaarheid en een smalbandanalyse in 1/24-octaafbanden;
- "omgevingsgeluid": het geluid op een gegeven plaats en op een gegeven ogenblik; die geldt zowel in open lucht als in een gesloten ruimte;
- "relevante waarde": de getalwaarde van de akoestische grootheid die het geluid van een inrichting, of een deel ervan karakteriseert;
- "specifiek geluid": de relevante waarde die eventueel aangepast wordt met een beoordelingsgetal; tot het specifieke geluid van een inrichting wordt eveneens geluid (lawaai) gerekend, voortgebracht door transport, laad- en losverrichtin-gen, verkeer, het opwarmen en laten draaien van motoren op het terrein van de inrichting, evenals door het in- en uit-gaande verkeer;
- "residueel geluid": geluid dat bestaat na stopzetting of opheffing van één of meer welbepaalde geluidsbronnen van een inrichting die op significante wijze bijdragen tot het omgevingsgeluid;
```

### flemish-vlarem-ii-1995 p-ba729b31cbce6eb359a17988 (context by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
§ 4. Maatregelen zijn getroffen om het vallen van ongewenste voorwerpen of stoffen in de kuipen te voorkomen. Een dichte afdekking of gelijkwaardig alternatief voorkomt de verspreiding uit de drenkinstallatie van gevaarlijke, giftige en onwelriekende dampen.
```

### flemish-vlarem-ii-1995 p-71a5cd3ca7099c51655d3138 (cited by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
ART. 5.19.2.2.3. (vanaf 2009-09-07)
Bij het gebruik van carbolineum of creosoot als houtverduurzamingsproduct is drenken of dompelen bij atmosferische druk verboden.
```

### flemish-vlarem-ii-1995 p-1a672e2bbb41219d98cbca47 (context by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
ART. 5.19.2.3.5 (vanaf 2009-09-07)
Na de eigenlijke verduurzaming van het hout moet altijd een navacuüm volgen.
BIJLAGE 5.17.12. (vanaf 2009-09-07)
De emissies van vluchtige organische stoffen van op- en overslagactiviteiten worden met een van de volgende methoden berekend :
1° diffuse emissies en emissies bij op- en overslag, Handboek emissiefactoren. Rapportagereeks Milieumonitor, nummer 14 (van der Auweraert, Schuttinga, maart 2004);
2° de publicaties van het American Petroleum Institute of van de Environmental Protection Agency van de Verenigde Staten, waarnaar verwezen wordt in de publicatie, vermeld in 1°;
3° een gelijkwaardige methode, na schriftelijke goedkeuring ervan door de toezichthoudende overheid.
Als een recentere versie van de publicaties vermeld in 1° en 2°, beschikbaar is, wordt die versie gehanteerd vanaf het jaar dat volgt op het jaar van de publicatie.
```

### flemish-vlarem-ii-1995 p-ee3b80a37c4f180be215d694 (context by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
ART. 5.19.2.3.1. (vanaf )
De bepalingen van deze subafdeling zijn van toepassing op de houtdrenkingsinstallaties waarbij de behandeling gebeurt in druktoestellen.
```

### flemish-vlarem-ii-1995 p-8a87e0241849467e448025d1 (context by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
[Subafdeling 5.18.2.11. Herstellingen van beschermingsstroken en hellingen (ing. BVR 7 juni 2013, art. 145, I: 20 september 2013)]
5.18.2.11.1.
5.18.2.11.1. (20/09/2013 - ...)
[Subafdeling 5.18.2.12. Ontginningen nabij eerder uitgevoerde wederaanvullingen (ing. BVR 7 juni 2013, art. 145, I: 20 september 2013)]
5.18.2.12.1.
5.18.2.12.1. (20/09/2013 - ...)
5.18.2.12.2.
5.18.2.12.2. (20/09/2013 - ...)
[Subafdeling 5.18.2.13. Afgraving van steenkoolterrils (ing. BVR 7 juni 2013, art. 145, I: 20 september 2013)]
5.18.2.13.1.
5.18.2.13.1. (23/02/2017 - ...)
5.18.2.13.2.
5.18.2.13.2. (20/09/2013 - ...)
5.18.2.13.3.
5.18.2.13.3. (20/09/2013 - ...)
[Subafdeling 5.18.2.14. Het gebruik van springstoffen (ing. BVR 7 juni 2013, art. 145, I: 20 september 2013)]
5.18.2.14.1.
5.18.2.14.1. (23/02/2017 - ...)
Afdeling 5.18.3. [... (opgeh. BVR 19 september 2008)]
5.18.3.1.
```

### flemish-vlarem-ii-1995 p-0e0912bfc8d1741787f1c3f8 (cited by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
5.18.3.1. (01/03/2009 - ...)
HOOFDSTUK 5.19. HOUT
Afdeling 5.19.1. Algemene bepalingen
5.19.1.1.
5.19.1.1. (31/03/2012 - ...)
5.19.1.2.
5.19.1.2. (23/02/2017 - ...)
5.19.1.3.
5.19.1.3. (23/02/2017 - ...)
5.19.1.4.
5.19.1.4. (24/11/2019 - ...)
Afdeling 5.19.2. Chemisch behandelen van hout en soortgelijke produkten
Subafdeling 5.19.2.1. Gemeenschappelijke bepalingen
5.19.2.1.1.
5.19.2.1.1. (23/02/2017 - ...)
5.19.2.1.2.
5.19.2.1.2. (03/09/2022 - ...)
Subafdeling 5.19.2.2. Indompeling in vloeistoffen bij atmosferische druk
5.19.2.2.1.
5.19.2.2.1. (... - ...)
```

### flemish-vlarem-ii-1995 p-578a328530a4fb7c2e73f333 (context by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
5.19.2.2.2.
5.19.2.2.2. (07/09/2009 - ...)
5.19.2.2.3.
5.19.2.2.3. (07/09/2009 - ...)
Subafdeling 5.19.2.3. Behandeling in druktoestellen
5.19.2.3.1.
5.19.2.3.1. (... - ...)
5.19.2.3.2.
5.19.2.3.2. (... - ...)
5.19.2.3.3.
5.19.2.3.3. (23/02/2017 - ...)
5.19.2.3.4.
5.19.2.3.4. (20/09/2013 - ...)
5.19.2.3.5.
5.19.2.3.5 (07/09/2009 - ...)
HOOFDSTUK 5.20. INDUSTRIELE INRICHTINGEN DIE LUCHTVERONTREINIGING KUNNEN VEROORZAKEN
Afdeling 5.20.1. Algemene bepalingen
5.20.1.1.
5.20.1.1. (03/11/2026 - ...)
[Afdeling 5.20.2. Petroleumraffinaderijen]
```

### flemish-vlarem-ii-1995 p-45b46d5a85ac988b6f72dd25 (context by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
ART. 5.19.1.1. (vanaf 2012-03-31)
```

### flemish-vlarem-ii-1995 p-2c3d182c7d48797db010244a (cited by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in rubriek 19.
```

### flemish-vlarem-ii-1995 p-a6e75c48388c77d26a7cede4 (context by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (context by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (context by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-1995 p-edef6a60f6b88f6b416fff8a (context by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
4.10.1.1.
4.10.1.1. (01/01/2021 - ...)
4.10.1.2.
4.10.1.2. (08/01/2026 - ...)
4.10.1.3.
4.10.1.3. (01/01/2024 - ...)
4.10.1.4.
4.10.1.4. (01/01/2024 - ...)
4.10.1.5.
4.10.1.5. (20/07/2026 - ...)
4.10.1.6.
4.10.1.6. (01/01/2024 - ...)
4.10.1.7.
4.10.1.7. (01/07/2024 - ...)
HOOFDSTUK 4.11. BEHEERSING VAN VERONTREINIGING DOOR KUNSTSTOF GRANULAAT
4.11.1.
4.11.1. (01/01/2025 - ...)
4.11.2.
4.11.2. (01/01/2025 - ...)
4.11.3.
```

### flemish-vlarem-ii-1995 p-96140621710067d00ca0a8dd (cited by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
4.11.3. (01/01/2025 - ...)
4.11.4.
4.11.4. (01/01/2025 - ...)
DEEL 5 SECTORALE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN
HOOFDSTUK 5.1. AARDOLIE OF AARDOLIEPRODUKTEN
5.1.0.1.
5.1.0.1. (03/11/2026 - ...)
HOOFDSTUK 5.2. INRICHTINGEN VOOR DE VERWERKING VAN AFVALSTOFFEN
Afdeling 5.2.1. Algemene bepalingen
Toepassingsgebied
5.2.1.1.
5.2.1.1. (04/10/2014 - ...)
De aanvaarding en registratie van afvalstoffen
5.2.1.2.
5.2.1.2. (01/06/2020 - ...)
Het werkplan
5.2.1.3.
5.2.1.3. (20/09/2013 - ...)
Inrichting en infrastructuur
5.2.1.4.
```

### flemish-vlarem-ii-1995 p-262808132d8c877f99e19a36 (context by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
5.2.1.4. (01/01/2019 - ...)
5.2.1.5.
5.2.1.5. (01/10/2019 - ...)
De uitbating
5.2.1.6.
5.2.1.6. (01/10/2019 - ...)
5.2.1.7.
5.2.1.7. (26/11/2022 - ...)
5.2.1.8.
5.2.1.8. (23/02/2017 - ...)
Brandvoorkoming en brandbestrijding
5.2.1.9.
5.2.1.9. (23/02/2017 - ...)
Afdeling 5.2.2. Inrichtingen voor het opslaan en behandelen van afvalstoffen
Subafdeling 5.2.2.1. [Recyclageparken (verv. BVR 3 mei 2019, art. 41, I: 1 oktober 2019)]
5.2.2.1.0.
5.2.2.1.0. (01/10/2019 - ...)
De aanvaarding van afvalstoffen
5.2.2.1.1.
5.2.2.1.1. (26/11/2022 - ...)
```

### flemish-vlarem-ii-1995 p-b4dbfe22fa7a2198b2b48bf1 (context by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
2° | meer dan 2 ton tot en met 200 ton | 2 | | | | A
3° | meer dan 200 ton | 1 | | B | M2 | B
17.4. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, en producten, gekenmerkt door gevarenpictogram GHS01, in verpakkingen met een inhoudsvermogen van maximaal 30 liter of 30 kilogram, voor zover de maximale opslag begrepen is tussen 50 kg of 50 l en 5000 kg of 5000 l | 3
18. | Ontginningen
18.1. | groeven en graverijen, uitgravingen van de industriële winning van steen, zand, grind, klei en dergelijke met een totale, voor winning bestemde oppervlakte:
1° | kleiner dan 1 ha | 2 | N,O,W
2° | van 1 ha en meer | 1 | N,M,O,W | B | M2
18.2. | turfwinning met een terreinoppervlakte van:
1° | kleiner dan 1 ha | 2 | N,O,W
2° | van 1 ha en meer | 1 | N,M,O,W | B | M2
18.3. | winning van mineralen door afbaggering van de zee- of rivierbodem:
| 1° | met een volume van 100.000 m³ per jaar of meer | 1 | N,M,O,W | N
2° | die een aanzienlijke invloed kan hebben op een bijzonder beschermd gebied | 1 | N,M,O,W | N
18.4. | oppervlakte-installaties van bedrijven voor de winning van ertsen, van bitumineuze schisten en van koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | N,M,O,W | B | M2
| (Er kan overlapping zijn met rubriek 1.3, 1.5, 16.9, e), en 16.9, f).)
18.5. | dagbouw in de minerale industrie en steenwinning bij een effectief productieareaal van 25 ha of meer | 1 | N,M,O,W | A | M1
18.6. | ondergrondse winning van vaste koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond, ondergrondse mijnbouw en aanverwante activiteiten | 1 | N,M,O,W | A | M1
18.7. | afgraving van steenkoolterrils | 2 | N,O,W
18.8 | Winning, waaronder behandeling ter plaatse, zoals vergruizen, zeven, verrijking en veredeling, van de volgende ertsen op industriële schaal:
1° bauxiet, chroom, kobalt, koper, goud, ijzer, lood, lithium, mangaan, nikkel, palladium, platina, tin, wolfraam en zink | 1 | N,M,X | A | M1 | O,S
```

### flemish-vlarem-ii-1995 p-37bd316972335af936c808b0 (cited by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
2° overige ertsen | 1 | N | A | M2 | O
Art. Rubriek 19 tot 20.5. (vanaf 2026-11-03)
19. | hout (hout, houtschors, riet, vlas (houtachtig gedeelte), stro of soortgelijke producten): Uitzondering: Het verwerken van hout, houtschors, riet, vlas, stro of soortgelijke producten, gekoppeld aan de uitvoering van eigenlijke bouw- of sloopwerken, is niet in deze rubriek ingedeeld.
19.1. | andere fineer-, triplex-, houtvezel- en spaanderplaatfabrieken, van hout en dergelijke, dan de fabrieken, vermeld in rubriek 19.2, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | O
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | O
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | O
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | O
19.2. | vervaardiging van houtvezelplaten en andere platen, hoofdzakelijk samengesteld uit hout en dergelijke, gefabriceerd volgens een nat procedé met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | O
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | O
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | O
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | O
19.3. | inrichtingen voor het mechanisch behandelen en het vervaardigen van artikelen van hout en dergelijke, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
```

### flemish-vlarem-ii-1995 p-ab56b748e24d114362314115 (cited by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N
19.4. | inrichtingen voor het chemisch behandelen van hout en soortgelijke producten:
1° | installaties voor houtverduurzaming met een jaarlijks oplosmiddelenverbruik van maximaal 25 ton met: producten met minder dan 150 g VOS/l op emulsie- of dispersiebasis door instrijken/indompeling of drenking in een bad, toegepast in een houtverduurzamingsstation waaraan de technische goedkeuring ATG van de Belgische Unie voor de technische goedkeuring in de bouw (BUtgb) is toegekend | 3 | | | | O
2° | andere installaties voor houtverduurzaming | 2 | | | | A
3° | [...]
4° | de conservering van hout en houtproducten met behulp van chemische stoffen met een productiecapaciteit van meer dan 75 m³ per dag, met uitzondering van de behandeling die uitsluitend gericht is op het voorkomen van sapvlekken (Er kan overlapping zijn met een of meer rubrieken van rubriek 19.) | 1 | M,X | A | M1 | B,S
19.5. | droogovens voor hout en dergelijke, met een elektrisch vermogen van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 75 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | meer dan 75 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2
3° | meer dan 200 kW | 1 | | B | M2
19.6. | opslagplaatsen van hout (hout, houtschors, riet, vlas (houtachtig gedeelte), stro of soortgelijke producten), met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van:
1° | als de inrichting volledig is gelegen in een industriegebied:
a) | meer dan 40 m3 tot en met 400 m3 in een lokaal | 3
b) | meer dan 200 m³ tot en met 1600 m3 in openlucht | 3
c) | meer dan 400 m3 in een lokaal | 2 | T
d) | meer dan 1600 m3 in openlucht | 2 | T
2° | als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied:
a) | meer dan 40 m3 tot en met 200 m3 in een lokaal | 3
```

### flemish-vlarem-ii-1995 p-bc87d190ff4073343abfa7d3 (context by lk-71a5cd3c-a709-4c51-a55d-3138a7c49b26)

```text
b) | meer dan 200 m³ tot en met 800 m3 in openlucht | 3
c) | meer dan 200 m3 in een lokaal | 2 | T
d) | meer dan 800 m3 in openlucht | 2 | T
19.7. | [...]
19.8. | ...
19.9. | De industriële fabricage van een of meer van de volgende platen en panelen van hout: oriented strand board (OSB), spaanplaat, vezelplaat met een productiecapaciteit van meer dan 600 m³ per dag (Er kan overlapping zijn met een of meer subrubrieken van rubriek 19.) | 1 | M,X,E | A | M1
20. | Industriële inrichtingen die behoren tot bijzondere categorieën
20.1. | energie-industrie (zie ook rubriek 6)
20.1.1. | de productie van cokes | 1 | E,G,M,X,Yk | A | M1 | B,S
20.1.2. | Het raffineren van olie
a) het raffineren van aardolie | 1 | E,M,X | A | M1 | B,S
b) het raffineren van olie waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt | 1 | Yk | A | M1
20.1.3. | het vergassen, vloeibaar maken of de pyrolyse van:
a) | steenkool | 1 | E,M,X | A | M1 | B,S
b) | andere brandstoffen in installaties met een totaal nominaal thermisch ingangsvermogen van 20 MW of meer | 1 | E,M,X | A | M1 | B,S
20.1.4. | Inrichtingen voor het produceren van vaste brandstoffen:
20.1.4.1. | industrieel briketteren van steenkool en bruinkool met een jaarcapaciteit van:
1° | 1000 ton tot en met 10.000 ton | 2 | | | | A
2° | meer dan 10.000 ton | 1 | | B | M2 | B
20.1.4.2. | steenkoolwalserijen met een capaciteit van 1 ton per uur of meer | 1 | | A | M2 | B
```

### flemish-vlarem-ii-1995 p-d0f8751ab16284b58f536996 (cited by lk-7016b71a-2f4a-42a2-af92-000000000012)

```text
§ 2. Overeenkomstig het goedgekeurde inrichtingsplan worden achtereenvolgens de volgende voorbereidende infrastructuurwerken uitgevoerd:
1. voorbereidende grondwerken;
2. indien niet van nature aanwezig: het aanbrengen van de afsluitlaag;
3. voor stortplaatsen in ophoging: het aanbrengen van de stortdijken.
De uitvoering van de verschillende werken gebeurt onder toezicht van een een door de toezichthoudende overheid aanvaarde deskundige. Deze deskundige stelt na afloop een rapport op waarin hij de conformiteit van de uitgevoerde werken aan het goedgekeurde inrichtingsplan attesteert. Dit rapport wordt bezorgd aan de toezichthoudende overheid. De definitieve goedkeuring van de inrichting van de stortplaats wordt opgenomen in het proces-verbaal, zoals bedoeld in artikel 5.2.4.3.1 § 2.
```

### flemish-vlarem-ii-1995 p-dd4ee618825e515070a40fb4 (cited by lk-7016b71a-2f4a-42a2-af92-000000000012)

```text
§ 3. De voorbereidende grondwerken omvatten het opkuisen, het nivelleren, profileren en het verdichten van het terrein overeenkomstig het goedgekeurde werkplan. (verv. B.V.R. 13 juli 2001, art. 13, I: 16 juli 2001) ]
[§ 4. De afsluitlaag
De afsluitlaag omvat een geologische barrière. De bodem en zijkanten van de stortplaats moeten bestaan uit een minerale laag die voldoet aan voorschriften inzake doorlatendheid en dikte, die te zamen een niveau van bescher­ming (K) van bodem, grondwater en op­pervlaktewater moeten garanderen dat tenminste gelijk­waardig is aan het niveau dat bereikt wordt met een slecht doorlatende laag van 1 meter dikte en een K-waarde die kleiner dan of gelijk dan 1,0 x 10-7 m/s;
De homogene slecht doorlatende laag bedoeld hierboven kan van nature aanwezig zijn indien de geologische toestand van het terrein voldoende waarborgen biedt inzake ondoorlatendheid. Het bewijs van ondoorlatendheid wordt door de aanvrager voldoende bewezen en moet door de toezichthoudende overheid aanvaard worden. De natuurlijke omstandigheden dienen in ieder geval voldoende garanties te bieden om elke bodem- of grondwaterverontreiniging ingevolge het weglekken van percolaat te voorkomen;
Indien de geologische barrière niet op natuurlijke wijze aan bovengenoemde voorwaarden voldoet, kan zij kunstmatig worden aangevuld en versterkt met andere middelen die een gelijkwaardig beschermingsniveau garanderen. Een kunstmatige geologische barrière mag niet dunner zijn dan 0,5 meter.
```

### flemish-vlarem-ii-1995 p-f53d399332bc46ddc64a3cc9 (context by lk-7016b71a-2f4a-42a2-af92-000000000012)

```text
§ 5. Bij het storten in ophoging wordt het volledige stortterrein met stortdijken omgeven. De stortdijken zijn voldoende breed en hoog opgevat. Het dijklichaam wordt opgebouwd uit homogeen bodemmateriaal dat voldoende verdicht wordt. De stortdijken worden aangebracht overeenkomstig de vordering der stortactiviteiten zoals aangegeven in het goedgekeurde werkplan. Het buitenbeloop van de dijk wordt met gras ingezaaid. (ing. B.V.R. 13 juli 2001, art. 13, I: 16 juli 2001) ]
```

### flemish-vlarem-ii-1995 p-1f3aa5cf59605956421f68a5 (context by lk-7016b71a-2f4a-42a2-af92-000000000012)

```text
§ 2. Het storten van afvalstoffen mag slechts worden begonnen nadat de toezichthoudende overheid het terrein heeft geïnspecteerd en zich ervan heeft vergewist dat het voldoet aan de desbetreffende voorwaarden van de vergunning. De voormelde vaststellingen worden schriftelijk vastgelegd in het proces-verbaal houdende oplevering van de stortplaats en uitdrukkelijke toelating tot het beginnen van de stortactiviteiten. Een en ander doet op geen enkele wijze af aan de verantwoordelijkheid van de exploitant uit hoofde van de vergunningsvoorwaarden. (verv. B.V.R. 13 juli 2001, art. 13, I: 16 juli 2001) ]
```

### flemish-vlarem-ii-1995 p-4889078d61a81e4103043f63 (cited by lk-7016b71a-2f4a-42a2-af92-000000000012)

```text
ART. 5.2.4.3.4. (vanaf )
[§ 1. Overeenkomstig de resultaten van de hydrogeologische studie en de stabiliteitsstudie wordt voor categorie 3 stortplaatsen, voor de aanvang van de inrichting van de stortplaats een inrichtingsplan opgesteld door een een door de toezichthoudende overheid aanvaarde deskundige en ter goedkeuring voorgelegd aan de toezichthoudende overheid. Het inrichtingsplan van de stortplaats omvat:
- aanvullings-, nivellerings- en profileringsplan;
- voor stortplaatsen in ophoging: constructie van de stortdijken (afmetingen en gebruikte materialen);
- constructie en uitvoering van de afsluitlaag met beschermingslagen (gebruikte materialen).
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-ad806de9b3d556aa9cc9dd4a (cited by lk-7016b71a-2f4a-42a2-af92-000000000012)

```text
2.3.4.2. | opslag en meeverbranding van:
2.3.4.2. | a) | biomassa-afval :
2.3.4.2. | a) | 1° | | - plantaardig afval van land- en bosbouw - plantaardig afval van de levensmiddelenindustrie - vezelachtig plantaardig afval, afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, dat op de plaats van productie wordt meeverbrand en waarvan de vrijgekomen energie wordt teruggewonnen - kurkafval onbehandeld houtafval, met een nominaal thermisch vermogen van:
2.3.4.2. | a) | 1° | | 1° tot en met 5 MW | | | | 2 | O,T
2.3.4.2. | a) | 1° | | 2° meer dan 5 MW | | | | 1 | M,O,T | B | M2
2.3.4.2. | a) | 2° | | niet-verontreinigd behandeld houtafval, met een nominaal thermisch vermogen van:
2.3.4.2. | a) | 2° | | 1° tot en met 5 MW | | | | 2 | M,O,T
2.3.4.2. | a) | 2° | | 2° meer dan 5 MW | | | | 1 | M,O,T | B | M2
2.3.4.2. | b) | verontreinigd behandeld houtafval | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.2. | c) | afgewerkte olie | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.2. | d) | andere niet-gevaarlijke afvalstoffen | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.2. | e) | andere gevaarlijke afvalstoffen | | | | | | 1 | M,O,T | A | M2 | A
2.3.4.2. | f) | dierlijk afval, met uitzondering van krengen in dierencrematoria | | | | | | 1 | G,M,O,T | | | A
2.3.4.2. | g) | Waterzuiveringsslib | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.3. | experimentele verbranding of meeverbranding waar minder dan 50 ton afval per jaar wordt verbrand of meeverbrand. Als minder dan 50 ton afval per jaar wordt verbrand of meeverbrand, zijn de rubrieken 2.3.4.1 of 2.3.4.2 niet van toepassing. Als meer dan 50 ton afval per jaar wordt verbrand of meeverbrand, wordt de inrichting ingedeeld onder 2.3.4.1 of 2.3.4.2. | | | | | | | 1 | M,O,T | B | M2
2.3.4.4. | installaties voor het verbranden van stedelijk afval, met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW | | | | | | | 1 | Yk | | M1
2.3.5. | opslag en reiniging van metalen recipiënten door uitbranden | | | | | | | 1 | M,O,T | B | M2 | B
2.3.6. | andere stortplaatsen dan de stortplaatsen, vermeld in rubriek 2.3.7, van: Het rechtstreeks terugstorten op de plaats van ontginning, van materialen of stoffen in hun natuurlijke staat, voor zover ze afkomstig zijn van geologische afzettingen die tot het tertiare of het kwartaire tijdperk behoren (zand-, klei-, leem-, mergel- en grindafzettingen) is geen stortactiviteit.
2.3.6. | a) | categorie 3: stortplaats voor inerte afvalstoffen
2.3.6. | a) | 1° | | stortplaats voor inerte afvalstoffen | | | | 1 | O,W | B | M2 | A
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-4bc47cd66237cba60e49a3bd (context by lk-7016b71a-2f4a-42a2-af92-000000000012, lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11, lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
2.3.6. | a) | 2° | | monostortplaats voor inerte afvalstoffen | | | | 1 | O,W | B | M2 | A
2.3.6. | b) | categorie 2: stortplaats voor niet-gevaarlijke afvalstoffen
2.3.6. | b) | 1° | | stortplaats voor gemengde niet-gevaarlijke huishoudelijke vaste afvalstoffen met hoog gehalte aan organisch/bioafbreekbaar en anorganisch afval | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 2° | | stortplaats voor voornamelijk organisch niet-gevaarlijke afvalstoffen | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 3° | | stortplaats voor anorganische niet-gevaarlijke afvalstoffen met laag organisch/bioafbreekbaar gehalte | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 4° | | monostortplaats voor andere niet-gevaarlijke afvalstoffen dan inerte afvalstoffen | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 5° | | stortplaats voor niet-gevaarlijke afvalstoffen van iedere andere oorsprong die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor niet-gevaarlijk afval (criteria: zie afdeling 5.2.4 van dit besluit) | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 6° | | stortplaats voor stabiele, niet-reactieve gevaarlijke afvalstoffen (bijvoorbeeld verharde of verglaasde afvalstoffen) met een uitlooggedrag dat gelijkwaardig is aan dat van de niet-gevaarlijke afvalstoffen, vermeld in 5°, die voldoen aan de relevante aanvaardingscriteria (criteria: zie afdeling 5.2.4 van dit besluit) Die gevaarlijke afvalstoffen worden niet gestort in cellen die voor biologisch afbreekbare niet-gevaarlijke afvalstoffen bestemd zijn. | | | | 1 | G,O,W | A | M2 | B
2.3.6. | c) | categorie 1: stortplaats voor gevaarlijke afvalstoffen
2.3.6. | c) | 1° | | stortplaats voor gevaarlijke afvalstoffen die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor gevaarlijke afvalstoffen (criteria: zie afdeling 5.2.4 van dit besluit) | | | | 1 | G,O,W | A | M2 | B
2.3.6. | c) | 2° | | monostortplaats voor gevaarlijke afvalstoffen | | | | 1 | G,O,W | A | M2 | B
2.3.6. | c) | 3° | | monostortplaatsen voor gevaarlijke afvalstoffen die bestaan uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | 1 | G,O,W | B | M2 | B
2.3.6. | c) | 4° | | ondergrondse opslagplaats voor gevaarlijke afvalstoffen | | | | 1 | N,G,O,W | B | M2 | B
2.3.7. | opslag en behandeling van bagger- of ruimingsspecie die niet voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Uitzondering : De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie of bij noodruiming die wordt uitgevoerd overeenkomstig de procedure voor tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie, respectievelijk de procedure voor tijdelijke oeverdeponie bij noodruiming van bagger- of ruimingsspecie, vermeld in het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek.
2.3.7. | a) | monostortplaatsen voor bagger- of ruimingsspecie | | | | | | 1 | N,O,W | B | M2 | A
2.3.7. | b) | terugstorten van bagger- of ruimingsspecie in de waterloop waaruit ze afkomstig is | | | | | | 2 | O,T
2.3.7. | c) | opslag van bagger- of ruimingsspecie in afwachting van behandeling | | | | | | 2 | O,T | | | A
2.3.7. | d) | mechanische, fysisch-chemische of biologische behandeling van bagger- of ruimingsspecie | | | | | | 2 | O,T | | | A
2.3.8. | […]
2.3.9. | ...
```

### flemish-vlarem-ii-1995 p-dd80d0b977ea1a66a5b73c85 (context by lk-7016b71a-2f4a-42a2-af92-000000000012)

```text
ART 2.8.2.3. (vanaf 2017-02-23)
Er wordt een stuurgroep opgericht. Die stuurgroep wordt voorgezeten door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bestaat uit vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, en de afdeling Milieu-Inspectie. De stuurgroep bepaalt de richtlijnen en de werkwijze van de informatie-uitwisseling. De stuurgroep maakt een voorstel op van het werkprogramma van de door de Vlaamse Regering aangewezen onderzoeksinstelling om Vlaamse BBT-studies op te stellen of te herzien.
De stuurgroep consulteert jaarlijks de leden van de Milieu- en Natuurraad van Vlaanderen over het voorstel van het werkprogramma voor het komende jaar.
De stuurgroep legt het voorstel van het werkprogramma voor het komende jaar ter goedkeuring voor aan de Vlaamse minister.
```

### flemish-vlarem-ii-1995 p-e4b39dd5f777c1d214d91bc8 (cited by lk-7016b71a-2f4a-42a2-af92-000000000012)

```text
ART. 5.2.4.0.3. (vanaf 2017-02-23)
Overgangsbepalingen
1. Overgangsbepalingen d.d. 1 juni 1995 (samen te lezen met de tekst van het besluit van de Vlaamse regering van 1 juni 1995 B.S., 31 juli 1995).
In afwijking van het bepaalde in artikel 3.2.1.2. gelden voor bestaande stortplaatsen de volgende overgangsbepalingen:
1. de verbodsbepalingen van art. 5.2.4.1.2. en de aanvaardingscriteria van art. 5.2.4.1.3.§ 3 en van art. 5.2.4.1.4. § 2 voor afvalstoffen op stortplaatsen gelden voor alle bestaande stortplaatsen vanaf 1 januari 1997;
2. de bepalingen inzake de periode van nazorg en de nazorgactiviteiten op stortplaatsen (art. 5.2.4.4.6.) gelden vanaf 1 januari 1996 voor de stortplaatsen die niet definitief zijn afgewerkt op 31 december 1995;
3. het jaarlijks rapport waarin verslag wordt uitgebracht van de stortexploitatie of de nazorgactiviteit (art. 5.2.4.4.8.) wordt voor alle bestaande stortplaatsen een eerste maal ingediend 18 maanden na de datum van in werking treden van dit besluit.
2. Overgangsbepalingen in het kader van de implementatie van de Europese richtlijn 1999/31/EG van 26 april 1999 betreffende het storten van afvalstoffen.
Voor de stortplaatsen, vergund vóór 16 juli 2001 gelden de volgende overgangsbepalingen:
1. De voorwaarden inzake inrichting en infrastructuur zijn van kracht voor die stortplaatsen of die gedeelten van de stortplaatsen die worden ingericht na 16 juli 2001.
De voorwaarden inzake de uitbating van de stortplaats en de aanvaarding van afvalstoffen op de stortplaats met inbegrip van de algemene bepalingen van afdeling 5.2.1 worden voor alle bestaande stortplaatsen van kracht de eerste van de vierde maand volgend op datum van publicatie van dit besluit in het Belgisch Staatsblad.
De voorwaarden inzake afwerking en nazorg worden van kracht voor die gedeelten van de stortplaats die:
- worden ingericht na 16 juli 2001, of
- worden in gebruik genomen na publicatie van dit besluit in het Belgisch Staatsblad, of
- niet definitief zijn afgewerkt op 31 december 2005.
2. De exploitant stelt een aanpassingsplan op.
Dit aanpassingsplan dient volgende gegevens te bevatten:
° een toetsing van de bestaande exploitatievoorwaarden aan de bepalingen van afdeling 5.2.1 (met uitzondering van artikel 5.2.1.4) en afdeling 5.2.4;
° de nodige corrigerende maatregelen om de bestaande exploitatie in overeenstemming te brengen met de nieuwe bepalingen van afdeling 5.2.1 (met uitzondering van artikel 5.2.1.4) en van afdeling 5.2.4;
° een plan met de aanduiding van het gedeelte van de stortplaats dat zal worden afgewerkt volgens de oude voorwaarden en van het gedeelte dat volgens de nieuwe voorwaarden zal worden afgewerkt;
```

### flemish-vlarem-ii-1995 p-6518232bcec7a36ed158dfcb (context by lk-7016b71a-2f4a-42a2-af92-000000000012)

```text
° een voorstel tot financiële zekerheid overeenkomstig de bepalingen van deze afdeling.
Uiterlijk 16 juli 2002 wordt dit aanpassingsplan in 4 exemplaren ingediend bij de Bestendige Deputatie van de provincie tot wiens ambtsgebied de percelen van de stortplaats behoren.
De vergunningverlenende overheid maakt één exemplaar van het aanpassingsplan over aan de Openbare Vlaamse Afvalstoffenmaatschappij en de afdeling Milieu, bevoegd voor de omgevingsvergunning met de vraag om advies en aan de afdeling, bevoegd voor milieuhandhaving met de vraag om een verslag. De adviezen en het verslag worden binnen de 2 maanden uitgebracht.
Op basis van het aanpassingsplan beslist de vergunningverlenende overheid of de exloitatie al dan niet mag worden voortgezet. Op basis van het goedgekeurde aanpassingsplan voor de stortplaats geeft de vergunningverlenende overheid toestemming voor de noodzakelijke werkzaamheden en bepaalt zij een overgangsperiode voor de uitvoering van het plan. Deze overgangsperiode kan uiterlijk tot 16 juli 2009 lopen. Het door de vergunningverlenende overheid goedgekeurde aanpassingsplan geldt als aanpassing van de lopende vergunning met behoud van de looptijd van de vergunning.
De stortplaatsen waarvoor geen vergunning tot voortzetting van de exploitatie wordt verleend moeten zo spoedig mogelijk en uiterlijk tegen 31 december 2005 worden gesloten overeenkomstig de bepalingen van de eerdere vergunning inzake sluiting en nazorgprocedure.
Indien de exploitant niet tijdig een aanpassingsplan indient, moet de stortplaats zo spoedig mogelijk en uiterlijk tegen 31 december 2005 worden gesloten. De stortplaats moet in dat geval worden afgewerkt overeenkomstig de in de vergunning opgelegde voorwaarden.
3. Overgangsbepalingen met betrekking tot subafdeling 5.2.4.1 in het kader van de implementatie van de Europese beschikking 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II van Richtlijn 1999/31/EG betreffende het storten van afvalstoffen.
a) Overeenkomstig artikel 7 van de Europese beschikking 2003/33/EG heeft de subafdeling 5.2.4.1 en de bijlage 5.2.4.1 uitwerking met ingang van 16 juli 2004, met uitzondering van de criteria van punt B die van kracht worden op 16 juli 2005.
b) Voor de op 16 juli 2005 bestaande en vergunde stortplaatsen waarvoor een toelating tot verdere uitbating is verleend met toepassing van de overgangsbepalingen van punt 2 van onderhavig artikel, gelden de volgende overgangsbepalingen :
1) de stortplaatsen die onder de vroegere subrubriek 2.3.6, a) als categorie 3-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning als dusdanig vergund onder de nieuwe subrubriek 2.3.6, a) ; de bepalingen van subafdeling 5.2.4.1 voor stortplaatsen categorie 3 zijn hierop van toepassing;
2) de bestaande en vergunde stortplaatsen voor asbestcementafval die als categorie 3-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning vergund, opgesplitst in enerzijds onder de nieuwe subrubriek 2.3.6.c).3) als monostortplaats voor asbesthoudend bouwmateriaal waarin asbest in gebonden vorm aanwezig is en anderzijds onder de nieuwe subrubriek 2.3.6.a).1) als stortplaats voor inerte afvalstoffen;
3) de stortplaatsen die onder de vroegere subrubriek 2.3.6, b) als categorie 2-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning als dusdanig vergund onder de nieuwe subrubriek 2.3.6, b) ; de bepalingen van subafdeling 5.2.4.1 voor stortplaatsen categorie 2 zijn hierop van toepassing;
4) de stortplaatsen die onder de vroegere subrubriek 2.3.6, c) als categorie 1-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning vergund als opgesplitst in enerzijds een categorie 1-stortplaats en anderzijds een categorie 2-stortplaats onder de nieuwe subrubriek 2.3.6, b) ; de bepalingen van subafdeling 5.2.4.1 voor stortplaatsen categorie 1 respectievelijk stortplaatsen categorie 2 zijn hierop van toepassing;
5) voor alle bestaande vergunde stortplaatsen geldt dat enkel die afvalstoffen of groepen van afvalstoffen mogen worden aanvaard waarvoor in de milieuvergunning expliciet vergunning is verleend;
6) de exploitant van een stortplaats als bedoeld in punt 3) of 4) is er toe gehouden uiterlijk voor 1 december 2006 bij wijze van mededeling kleine verandering aan de vergunning verlenende overheid kenbaar te maken onder welke subcategorieën van categorie 2 en/of van categorie 1 de bestaande stortplaats valt.
```

### flemish-vlarem-ii-1995 p-e2bda0b5ecc44a133874b14b (cited by lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11, lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
Artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, § 3 en § 4, artikel 5.2.6.7.1, § 4 en artikel 5.2.6.8.1 zijn niet van toepassing op niet-gevaarlijk niet-inert afval, tenzij deze worden gestort in een afvalvoorziening van catergorie A.
```

### flemish-vlarem-ii-1995 p-6c5e2a5a45a94fd15d9c439f (cited by lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11, lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
ART. 5.2.6.1.1. (vanaf 2008-08-25)
De nodige maatregelen moeten worden getroffen opdat winningsafval wordt beheerd zonder gevaar voor de menselijke gezondheid en zonder dat procédés of methoden worden aangewend die het milieu kunnen schaden, en met name zonder risico voor water, lucht, bodem, fauna en flora, zonder geluids- of stankhinder te veroorzaken, en zonder schade te berokkenen aan het landschap of aan waardevolle gebieden. De nodige maatregelen moeten ook worden genomen om het onbeheerd achterlaten of het ongecontroleerd lozen of verwijderen van winningsafval te verbieden.
```

### flemish-vlarem-ii-1995 p-947e30ebf4b0082cb93a782a (context by lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f)

```text
ART. 5.2.6.3.1. (vanaf 2008-08-25)
De bepalingen van deze subafdeling zijn enkel van toepassing op afvalvoorzieningen van categorie A, met uitzondering van de inrichtingen die vallen onder het toepassingsgebied van het samenwerkingsakkoord van 21 juni 1999, gewijzigd bij het samenwerkingsakkoord van 1 juni 2006, tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijk Gewest betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken.
```

### flemish-vlarem-ii-1995 p-67fbec7900d5186c672d2cd9 (context by lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11, lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
ART. 5.2.6.0.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-16a809f212b3d35a4fe16c72 (cited by lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11, lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in rubriek 2.3.11 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-955c4ae9f76315cbd948e178 (cited by lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11, lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
§ 2. Artikel 5.2.1.6, artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, artikel 5.2.6.7.1, § 4, en artikel 5.2.6.8.1 zijn niet van toepassing op inert afval en afval uit de winning, de behandeling en de opslag van turf, tenzij deze worden gestort in een afvalvoorziening van categorie A.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-f37a045ffd60f80f30ffa8c5 (cited by lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11, lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
2.3.10. | […]
2.3.11. | Het verzamelen of storten van winningsafval op een terrein, ongeacht of dat afval zich in vaste vorm, in een oplossing, in een suspensie, of in vloeibare toestand bevindt, gedurende de volgende termijnen:
2.3.11. | uitzondering: Het volgende valt niet onder subrubriek 2.3.11:
2.3.11. | 1° | | afval dat wordt gegenereerd door de prospectie, winning en behandeling van mineralen en de exploitatie van groeven, maar dat niet rechtstreeks afkomstig is van die activiteiten
2.3.11. | 2° | | afval dat afkomstig is van de offshoreprospectie, -winning en behandeling van mineralen
2.3.11. | 3° | | de volgende handelingen voor zover ze niet verboden zijn en als ze vergund zijn, overeenkomstig dit besluit:
2.3.11. | 3° | | a) | | | injectie van water dat stoffen bevat ingevolge exploratie- en winningsactiviteiten van koolwaterstoffen of mijnbouw, en injectie van water om technische redenen, in geologische formaties waaruit koolwaterstoffen of andere stoffen zijn gewonnen, of in geologische formaties die van nature blijvend ongeschikt zijn voor andere doeleinden. Dergelijke injecties mogen geen andere stoffen bevatten dan die welke het gevolg zijn van de hierboven vermelde activiteiten
2.3.11. | 3° | | b) | | | herinjectie van uit mijnen en steengroeven gepompt grondwater of met civieltechnische bouw- of onderhoudswerkzaamheden geassocieerd grondwater
2.3.11. | 4° | | niet-verontreinigde bodem en niet-commercialiseerbare fracties oppervlaktedelfstoffen
2.3.11. | opmerking: De definities, vermeld in dit besluit onder “Afval van winningsindustrieën”, zijn ook van toepassing. Tot de hieronder vermelde voorzieningen worden dammen of andere structuren gerekend voor het bevatten, vasthouden, beperken of anderszins ondersteunen van een dergelijke voorziening, alsook, maar niet uitsluitend, afvalbergen en bekkens, maar met uitzondering van uitgravingen waarin afval wordt teruggeplaatst na extractie van het mineraal met het oog op rehabilitatie- en bouwdoeleinden.
2.3.11. | a) | | geen termijn voor afvalvoorzieningen van categorie A en voorzieningen voor in het afvalbeheersplan als gevaarlijk gekarakteriseerd afval | | | | | 1 | G,M,N,O | B | M2 | A
2.3.11. | b) | | een termijn van meer dan zes maanden voor voorzieningen voor gevaarlijk afval dat onverwacht wordt gegenereerd | | | | | 1 | G,M,N,O | B | M2 | A
2.3.11. | c) | | een termijn van meer dan één jaar voor voorzieningen voor niet-gevaarlijk niet-inert afval | | | | | 2 | G,M,N,O
2.3.11. | d) | | een termijn van meer dan drie jaar voor voorzieningen voor niet-gevaarlijk afval uit prospectie, afval uit de winning, de behandeling en de opslag van turf en inert afval | | | | | 2 | G,M,N,O
2.3.12. | dierenbegraafplaatsen | | | | | | | 2 | O,W | N
2.3.13. | opslag en behandeling met vochtige hitte en mechanische verkleining van infectieuze afvalstoffen met uitzondering van dierlijke bijproducten | | | | | | | 1 | G,O,M,T | A | M2 | O
2.3.14. | Andere dan onder rubriek 2.2.9, 2.3.6, 2.3.7 en 2.3.11 vallende ingrepen in een stortplaats | | | | | | | 1 | G,O,M | A | M2
2.4. | afvalbeheer in het kader van industriële emissies Voor rubriek 2.4.1 en 2.4.3, a) en b), wordt de capaciteit bepaald op dit rubrieksniveau en niet op het niveau van de onderliggende opsplitsing van die rubrieken. (Er kan een overlapping zijn met andere subrubrieken van rubriek 2.)
2.4.1. | de verwijdering of nuttige toepassing van gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag door middel van een of meer van de volgende activiteiten:
| a) | biologische behandeling | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-1ecd083a4a2928bc193ca3b2 (context by lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11, lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17, lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
| b) | fysisch-chemische behandeling | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| c) | mengen of vermengen voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2
| d) | herverpakking, voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2 | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| e) | terugwinning/regeneratie van oplosmiddelen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| f) | recycling/terugwinning van andere anorganische materialen dan metalen of metaalverbindingen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| g) | regeneratie van zuren of basen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| h) | terugwinning van bestanddelen die worden gebruikt om vervuiling tegen te gaan | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| i) | terugwinning van bestanddelen uit katalysatoren | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| j) | herraffinage van olie en ander hergebruik van olie | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| k) | opslag in waterbekkens | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
2.4.2. | de verwijdering of nuttige toepassing van afvalstoffen in afvalverbrandings- of afvalmeeverbrandingsinstallaties voor:
| a) | niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 3 ton per uur | | | | | | 1 | E,G,O,M,T,X | A | M1 | A,S
| b) | gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag | | | | | | 1 | E,G,O,M,T,X | A | M1 | B,S
2.4.3. | a) | de verwijdering van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 50 ton per dag door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
| | 1° | | | biologische behandeling, , zoals anaerobe vergisting of covergisting | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 2° | | | fysisch-chemische behandeling | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 3° | | | voorbehandeling van afval voor verbranding of meeverbranding | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 4° | | | behandeling van slakken en as | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 5° | | | behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en voertuigwrakken en de onderdelen daarvan | | | 1 | G,M,O,T,X | A | M1 | A,S
| b) | nuttige toepassing, of een combinatie van nuttige toepassing en verwijdering, van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 75 ton per dag, door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4: (Als de behandeling van het afval beperkt blijft tot anaerobe vergisting, bedraagt de capaciteitsdrempelwaarde voor die activiteit 100 ton per dag.)
```

### flemish-vlarem-ii-1995 p-73e99e509109228d03df1c06 (context by lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11, lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
ART. 5.2.6.10.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-3fd39da858d4c052495ee8b5 (cited by lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11, lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
§ 1. Een afvalvoorziening waaraan een vergunning is verleend of die al in bedrijf is op 1 mei 2008, moet uiterlijk op 1 mei 2012 aan de bepalingen van deze afdeling voldoen, behalve de afvalvoorzieningen, vermeld in artikel 5.2.6.8.1, § 1, die uiterlijk op 1 mei 2014 aan de bepalingen van deze afdeling moeten voldoen, en de voorzieningen, vermeld in artikel 5.2.6.7.1, § 4, die binnen de daar aangegeven termijnen aan de bepalingen van deze afdeling moeten voldoen.
```

### flemish-vlarem-ii-1995 p-fb07b75d63add8055124b2e7 (cited by lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11, lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
§ 2. § 1 is niet van toepassing op afvalvoorzieningen die op 1 mei 2008 gesloten zijn.
```

### flemish-vlarem-ii-1995 p-88d50218094b45b687def22d (context by lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
§ 3. De berekening van de financiële zekerheid, vermeld in § 1, wordt gemaakt op basis van :
1° de waarschijnlijke invloed van de afvalvoorziening op het milieu. Daarbij wordt in het bijzonder rekening gehouden met de categorie van de voorziening, de kenmerken van het afval en het toekomstige gebruik van het gerehabiliteerde terrein;
2° de veronderstelling dat onafhankelijke en deugdelijk gekwalificeerde derde partijen de noodzakelijke rehabilitatiewerkzaamheden zullen beoordelen en uitvoeren.
```

### flemish-vlarem-ii-1995 p-6d7defa094e03fc58186a852 (cited by lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11, lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
§ 4. De omvang van de garantie wordt periodiek aangepast, afhankelijk van elke rehabilitatiewerkzaamheid die op het door de afvalvoorziening aangetaste terrein moet worden uitgevoerd, zoals beschreven in het afvalbeheersplan, opgesteld conform subafdeling 5.2.6.2 en vereist door de vergunning.
```

### flemish-vlarem-ii-1995 p-39a18eb7bd0d77dfff9e370c (cited by lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11, lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
§ 5. Als de in artikel 5.2.6.6.1, § 2, vermelde instanties instemmen met de sluiting, dan verstrekken ze aan de Openbare Vlaamse Afvalstoffenmaatschappij een schriftelijke verklaring die de Openbare Vlaamse Afvalstoffenmaatschappij moet toelaten de exploitant te ontslaan van de verplichting tot financiële zekerheid, vermeld in § 1, met uitzondering van de verplichtingen die betrekking hebben op de fase na de sluiting van de afvalvoorziening, overeenkomstig artikel 5.2.6.6.1, § 3.
```

### flemish-vlarem-ii-1995 p-1991621b8bbbadb164d30096 (cited by lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11, lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
ART. 5.2.6.8.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-06bc6914fb616f546c4d46ce (cited by lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11, lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
§ 1. Voor wordt begonnen met werkzaamheden waarbij afval in een afvalvoorziening wordt opgestapeld of gestort, wordt verlangd dat ten voordele van de Openbare Vlaamse Afvalstoffenmaatschappij een financiële zekerheid wordt gesteld zoals als vermeld in artikel 5.2.4.7.1, zodat :
1° alle verplichtingen die voortvloeien uit de vergunning, inclusief bepalingen voor na de sluiting, worden nagekomen;
2° op elk moment middelen beschikbaar zijn voor de rehabilitatie van het terrein dat door de afvalvoorziening is aangetast, zoals beschreven in het afvalbeheersplan, opgesteld conform subafdeling 5.2.6.2 en vereist volgens de vergunning.
```

### flemish-vlarem-ii-1995 p-977d0bb92564b6a656f2c82c (context by lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
§ 2. De Openbare Vlaamse Afvalstoffenmaatschappij kan overeenkomstig artikel 5.2.4.7.2 aanspraak maken op de financiële zekerheid, vermeld in § 1.
```

### flemish-vlarem-ii-1995 p-9de2a19ac784b853f319af85 (context by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
ART. 5.2.6.9.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-ddf2acf31cd476ccdc04d058 (context by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
ART. 5.2.6.4.1. (vanaf 2008-08-25)
Als met het oog op rehabilitatie- en bouwdoeleinden winningsafval wordt teruggeplaatst in de door bovengrondse of ondergrondse winning ontstane uitgegraven ruimten, moeten passende maatregelen genomen te worden om :
1° de stabiliteit van het winningsafval veilig te stellen overeenkomstig, mutatis mutandis, artikel 5.2.6.5.1, § 1 en § 2;
2° de verontreiniging van bodem, oppervlaktewater en grondwater te voorkomen overeenkomstig, mutatis mutandis, artikel 5.2.6.7.1, § 1 en § 3;
3° te zorgen voor de monitoring van het winningsafval en de uitgegraven ruimte overeenkomstig, mutatis mutandis, artikel 5.2.6.6.1, § 3.
```

### flemish-vlarem-ii-1995 p-0ea7cff5a3afff391dca60bd (context by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
§ 1. De sluitingsprocedure mag pas aanvangen als voldaan is aan één van de volgende voorwaarden :
1° de toepasselijke voorwaarden, vermeld in de vergunning, zijn vervuld;
2° zowel de afdeling, bevoegd voor milieuhandhaving, als de afdeling, bevoegd voor natuurlijke rijkdommen, heeft op verzoek van de exploitant toestemming verleend;
3° zowel de afdeling, bevoegd voor milieuhandhaving, als de afdeling, bevoegd voor natuurlijke rijkdommen, heeft daartoe een gemotiveerd besluit genomen.
```

### flemish-vlarem-ii-1995 p-e3b259889d8b41eb4b62671d (cited by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
§ 2. Een afvalvoorziening mag pas als definitief gesloten worden beschouwd nadat zowel de afdeling, bevoegd voor milieuhandhaving, als de afdeling bevoegd, voor natuurlijke rijkdommen, zonder onnodig uitstel een eindinspectie heeft uitgevoerd op het terrein dat door de afvalvoorziening wordt aangetast, alle rapporten heeft beoordeeld die door de exploitant zijn ingediend, officieel heeft verklaard dat het terrein is gerehabiliteerd en aan de exploitant heeft medegedeeld dat ze de sluiting goedkeurt.
Die goedkeuring doet niets af aan de verplichtingen van de exploitant die volgen uit de vergunningsvoorwaarden of andere wettelijke bepalingen.
```

### flemish-vlarem-ii-1995 p-7d34be821ce8d29350b201c6 (cited by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
§ 3. De exploitant is verantwoordelijk voor het onderhoud, de monitoring, de controle en corrigerende maatregelen van de afvalvoorziening in de fase na de sluiting. Die periode bedraagt ten minste dertig jaar.
Om te voldoen aan de relevante milieuvoorwaarden, vermeld in dit besluit en het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en de uitvoeringsbesluiten ervan, zal de exploitant onder meer de fysische en chemische stabiliteit van de voorziening onder controle houden en eventuele negatieve milieueffecten tot een minimum beperken, in het bijzonder met betrekking tot het oppervlaktewater en grondwater, door te verzekeren dat :
1° alle structuren die deel uitmaken van de voorziening, worden gemonitord en in stand gehouden, met controle en meetapparatuur die altijd gebruiksklaar is;
2° als dat van toepassing is, overloopkanalen en afvoerkanalen schoon en vrij worden gehouden.
```

### flemish-vlarem-ii-1995 p-852f8f42f3baea0ce0d8755e (context by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
§ 3. De exploitant brengt de afdeling, bevoegd voor milieuhandhaving, en de afdeling, bevoegd voor natuurlijke rijkdommen, zonder onnodig uitstel en in elk geval binnen 48 uur op de hoogte van alle gebeurtenissen die van invloed kunnen zijn op de stabiliteit van de voorziening, alsook van alle belangrijke nadelige milieueffecten die bij de controle- en monitoringsprocedures van de afvalvoorziening aan het licht komen. De exploitant voert het interne noodplan, indien van toepassing, uit en volgt alle overige instructies van de toezichthoudende overheid voor de te treffen correctieve maatregelen.
De exploitant betaalt de kosten van de te treffen maatregelen.
De exploitant brengt jaarlijks op basis van verzamelde gegevens aan de afdeling, bevoegd voor milieuhandhaving, en ook aan de afdeling, bevoegd voor natuurlijke rijkdommen, verslag uit van alle monitoringsresultaten om aan te tonen dat wordt voldaan aan de voorschriften van de vergunning, en om de kennis van het gedrag van afval en afvalvoorziening te vergroten. Op basis van dat rapport kan de bevoegde autoriteit besluiten dat validering door een onafhankelijke deskundige noodzakelijk is.
```

### flemish-vlarem-ii-1995 p-fcebffe9350b082143817be9 (cited by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
ART. 5.2.6.6.1. (vanaf 2019-01-01)
```

### flemish-vlarem-ii-1995 p-8e17f33505cf159ab6990cfa (context by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
§ 4. Na de sluiting van de afvalvoorziening brengt de exploitant zowel de afdeling, bevoegd voor milieuhandhaving, als de afdeling, bevoegd voor natuurlijke rijkdommen, onmiddellijk op de hoogte van alle gebeurtenissen of ontwikkelingen die van invloed kunnen zijn op de stabiliteit van een voorziening, alsook van alle belangrijke nadelige milieueffecten die bij de relevante controle- en monitoringsprocedures aan het licht komen. De exploitant voert het interne noodplan, indien van toepassing, uit en volgt alle overige instructies van de toezichthoudende overheid voor de te treffen correctieve maatregelen.
De exploitant betaalt de kosten van de te treffen maatregelen.
Alle monitoringsresultaten die zijn opgesteld op basis van verzamelde gegevens, moeten met een frequentie die is opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, gerapporteerd worden aan de afdeling, bevoegd voor milieuhandhaving, en de afdeling, bevoegd voor natuurlijke rijkdommen, dit om aan te tonen dat wordt voldaan aan de voorschriften van de vergunning en om de kennis van het gedrag van afval en afvalvoorzieningen te vergroten.
```

### flemish-vlarem-ii-1995 p-2fb1eacb6bff603c5985f7e0 (context by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
ART. 5.28.1.2. (vanaf )
```

### flemish-vlarem-ii-1995 p-0ab495ceaf5ab55574f0a13b (cited by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
§ 1. Het is verboden een inrichting als bedoeld in artikel 5.28.1.1. te exploiteren:
1° die geheel of gedeeltelijk gelegen is in een waterwingebied en/of een beschermingszone I, II of III of in een woongebied;
2° waarvan de bedrijfsgebouwen en/of opslagruimten gelegen zijn op minder dan 100 m afstand van een woongebied.
```

### flemish-vlarem-ii-1995 p-bc6dae8361fd61befba03b54 (cited by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
§ 2. De verbodsbepalingen van § 1 gelden niet voor de bestaande inrichtingen of gedeelten ervan, zoals bedoeld in artikel 1.1.2.
Behalve voor wat betreft de waterwingebieden en de beschermingszones type I en II, gelden de verbodsbepalingen van § 1 evenmin voor opslagplaatsen van minerale meststoffen, bedoeld in subrubriek 28.1.f van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-489432249a5562b9000b9e07 (context by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
ART. 5.27.0.1. (vanaf )
Voor inrichtingen, bedoeld onder rubriek 27 van de indelingslijst, worden geen sectorale voorschriften bepaald. De algemene bepalingen en eventuele andere toepasselijke sectorale en bijzondere voorwaarden zijn onverminderd van toepassing.
```

### flemish-vlarem-ii-1995 p-e9fa84675be197fc5334ccb5 (cited by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
ART. 5.28.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in subrubriek 28.1 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f6942fb1a66f21d939c13b5e (context by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
ART. 5.30.0.2. (vanaf )
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-60c08c22d6f7ea1d47f31e3d (cited by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
ART. 1.1.2. (vanaf 2026-12-12)
Tenzij het in dit besluit andersluidend is bepaald, zijn de definities, vermeld in artikel 2 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, ook van toepassing in dit besluit.
Voor de toepassing van dit besluit gelden bijkomend de hierna opgenomen definities. Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen.
DEFINITIES ALGEMEEN
- decreet van 25 april 2014 : het decreet van 25 april 2014 betreffende de omgevingsvergunning.
- "verontreinigingsfactoren": vaste stoffen, vloeistoffen, gassen, micro-organismen, energievormen zoals warmte, stralingen, licht, geluid en andere trillingen;
- "immissie": de wijziging van de aanwezigheid van verontreinigingsfactoren in atmosfeer, bodem of water rond één of meer bronnen van verontreiniging ten gevolge van emissie uit deze bron of bronnen;
- "waterwingebied" en "beschermingszone type I, II en III": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;
- "bijlage 2B": lijst 2B van bijlage 2 bij Titel I van het VLAREM
- "bijlage 2C": lijst 2C van bijlage 2 bij Titel I van het VLAREM
- "code van goede praktijk": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap.
Worden in elk geval beschouwd als code van goede praktijk:
a. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,
b. de Belgische normen,
c. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),
d. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),
e. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),
f. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,
g. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;
in geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9cc7bd580decffd86f33ddef (cited by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
- "Milieutechnische eenheid": verschillende ingedeelde inrichtingen, met inbegrip van hun exploitatieterrein en de overige onroerende goederen waarmee zij verbonden zijn, die als een geheel moeten worden beschouwd met het oog op het beoordelen van het nadeel dat zij kunnen berokkenen aan mens of milieu.
Een gegeven dat kan wijzen op de aanwezigheid van een milieutechnische eenheid is de onderlinge geografische, materiële of operationele samenhang van inrichtingen, die gepaard gaat met een relatieve afscheiding van het geheel van deze inrichtingen ten opzichte van andere inrichtingen.
Het feit dat verschillende inrichtingen een verschillend eigendomsstatuut hebben, belet niet dat zij een milieutechnische eenheid kunnen vormen.
- "bestaande ingedeelde inrichting": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:
- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;
- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;
- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;
- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn.
- "nieuwe ingedeelde inrichting":
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-7c8c3e4088f66bbb9c889cb8 (context by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
§ 1 ingedeelde inrichtingen die niet beantwoorden aan de criteria terzake "bestaande inrichtingen",
```

### flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 p-85ed4066c947e53e8adb5d7c (context by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
25.2. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 2 | | | | B
25.2. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 2 | | | | B
25.2. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 1 | | B | M2 | B
25.2. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 1 | | B | M2 | B
25.3. | opslagplaatsen voor niet-gelooide huiden, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van meer dan 10 ton | | | | | | | | | 2 | T
25.4. | opslagplaatsen van niet-behandelde haren, veren of dons, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van meer dan 1 ton | | | | | | | | | 2 | T
25.5. | inrichtingen voor het mechanisch vervaardigen van artikelen uit leder met een geïnstalleerde totale drijfkracht van:
25.5. | 1° | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 3
25.5. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 3
25.5. | 2° | a) | | | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 2 | | N
25.5. | 2° | b) | | | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 2
26. | Lijmen en niet voor consumptie bestemde gelatine
26.1. | inrichtingen voor het bereiden van lijmen met een geïnstalleerde totale drijfkracht van:
26.1. | 1° | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 3 | | | | A
26.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 3 | | | | A
26.1. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 2 | | | | B
26.1. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 2 | | | | B
26.1. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 1 | | A | M2 | B
26.1. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 1 | | A | M2 | B
26.2. | opslagplaatsen voor lijmen en niet voor consumptie bestemde gelatine, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 10 ton | | | | | | | | | 2 | T | | | A
```

### flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 p-88669e4c6c96039907cee8b6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
26.3. | inrichtingen voor de productie van gelatine en osseïne met een geïnstalleerde totale drijfkracht van:
26.3. | 1° | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 3 | | | | A
26.3. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 3 | | | | A
26.3. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 2 | | | | B
26.3. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 2 | | | | B
26.3. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 1 | M | A | M2 | B
26.3. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 1 | M | A | M2 | B
27. | Lucifers, toortsen en analoge producten
27.1. | inrichtingen voor het vervaardigen van lucifers, toortsen en analoge producten | | | | | | | | | 2 | T | B | | O
27.2. | opslagplaatsen voor lucifers, toortsen en analoge producten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, vanaf 1 ton | | | | | | | | | 2
28. | Mest of meststoffen
28.1. | kunstmest
28.1. | a) | productie van fosfaatmeststoffen, superfosfaten, fosforzuren en technische fosfaten met een geïnstalleerde totale drijfkracht van:
28.1. | a) | 1° | | | 5 kW tot en met 200 kW | | | | | 2 | | | | A
28.1. | a) | 2° | | | meer dan 200 kW | | | | | 1 | M | A | M2 | B
28.1. | b) | productie van stikstofmeststoffen met een geïnstalleerde totale drijfkracht van:
28.1. | b) | 1° | | | 5 kW tot en met 200 kW | | | | | 2 | | | | A
28.1. | b) | 2° | | | meer dan 200 kW | | | | | 1 | M | A | M2 | B
28.1. | c) | productie van samengestelde meststoffen met een geïnstalleerde totale drijfkracht van:
28.1. | c) | 1° | | | 5 kW tot en met 200 kW | | | | | 2 | | | | A
```

### flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 p-b963a884e940e8a68df37c88 (cited by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
28.1. | c) | 2° | | | meer dan 200 kW | | | | | 1 | M | A | M2 | B
28.1. | d) | productie, verbonden aan of verwant met de productie, vermeld in subrubriek a), b) of c), die wegens haar speciale of afwijkende karakter er niet mee gelijkgesteld kan worden, met een geïnstalleerde totale drijfkracht van:
28.1. | d) | 1° | | | 5 kW tot en met 200 kW | | | | | 2 | | | | A
28.1. | d) | 2° | | | meer dan 200 kW | | | | | 1 | M | A | M2 | B
28.1. | e) | inrichtingen voor het behandelen en verpakken van kunstmest met een geïnstalleerde drijfkracht van meer dan 5 kW | | | | | | | | 2
28.1. | f) | andere opslagplaatsen van kunstmest dan de opslagplaatsen, vermeld in rubriek 17 en 48, met een opslagcapaciteit van:
28.1. | f) | 1° | | | meer dan 20 ton tot en met 100 ton | | | | | 3
28.1. | f) | 2° | | | meer dan 100 ton | | | | | 2
28.2. | opslagplaats van dierlijke mest Uitzondering: De opslag van vaste dierlijke mest of andere meststoffen op landbouwgrond in agrarisch gebied is niet ingedeeld, als voldaan is aan de volgende voorwaarden: • de meststof is opgeslagen om te worden uitgespreid op het perceel waarop de mest opgeslagen is; • de afstand tot de perceelsgrens en oppervlaktewater bedraagt ten minste 10 meter; • de afstand tot woningen van derden bedraagt ten minste 100 meter. De opslag van vaste dierlijke mest: 1) is verboden in de periode van 16 november tot en met 15 januari; 2) gebeurt maximaal gedurende twee maanden vóór het spreiden.
28.2. | a) | in een ander gebied dan woongebieden met landelijk karakter en agrarische gebieden:
28.2. | a) | 1° | | | van 2 m3 tot en met 10 m3 | | | | | 3
28.2. | a) | 2° | | | van meer dan 10 m3 tot en met 100 m3 | | | | | 2 | T | N
28.2. | a) | 3° | | | van meer dan 100 m3 tot en met 500 m3 | | | | | 2 | | N
28.2. | | 4° | | | van meer dan 500 m3 | | | | | 1 | | N
28.2. | b) | in een woongebied met een landelijk karakter:
28.2. | b) | 1° | | | van 5 m3 tot en met 100 m3 | | | | | 3
28.2. | b) | 2° | | | van meer dan 100 m3 tot en met 1000 m3 | | | | | 2 | T | N
28.2. | b) | 3° | | | van meer dan 1000 m3 | | | | | 1 | | N
28.2. | c) | in een agrarisch gebied:
28.2. | c) | 1° | | | van 10 m3 tot en met 5000 m3 | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 p-e124f6fbafc4cc1bfc6c1c48 (context by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
28.2. | c) | 2° | | | van meer dan 5000 m3 | | | | | 2 | | N
28.3. | inrichtingen waar dierlijke mest bewerkt of verwerkt wordt, met uitzondering van de inrichtingen voor de bewerking of verwerking van dierlijke mest als vermeld in rubriek 9.3 tot en met 9.8, met een bewerkings- of verwerkingscapaciteit op jaarbasis van:
28.3. | a) | 2 ton tot en met 1000 ton mest | | | | | | | | 2
28.3. | b) | 1000 ton tot en met 25.000 ton mest | | | | | | | | 1 | | | | B
28.3. | c) | meer dan 25.000 ton mest | | | | | | | | 1 | | B | M2 | B
28.4 | Opslagplaats van andere meststoffen
28.4 | a) | in een gebied ander dan vermeld in b) en c):
28.4 | | 1° van 2 m3 tot en met 10 m3 | | | | | | | | 3
28.4 | | 2° van meer dan 10 m3 tot en met 100 m3 | | | | | | | | 2 | T | N
28.4 | | 3° van meer dan 100 m3 | | | | | | | | 1 | | N
28.4 | b) | In een woongebied met een landelijk karakter
28.4 | | 1° van 5 m3 tot en met 100 m3 | | | | | | | | 3
28.4 | | 2° van meer dan 100 m3 tot en met 1.000 m3 | | | | | | | | 2 | T | N
28.4 | | 3° van meer dan 1.000 m3 | | | | | | | | 1 | | N
28.4 | c) | In een agrarisch gebied of een industriegebied
28.4 | | 1° van 10 m3 tot en met 5.000 m3 | | | | | | | | 3
28.4 | | 2° van meer dan 5.000 m3 | | | | | | | | 2 | | N
28.5 | De biologische verwerking van mest met een verwerkingscapaciteit van meer dan 75 ton per dag | | | | | | | | | 1 | X | B | M1
29. | Metalen (zie ook rubriek 20.2) uitzondering: Het mechanisch, thermisch of fysisch bewerken van metaal, alsook het stralen met zand of andere producten, gekoppeld aan de uitvoering van eigenlijke bouw- of sloopwerken, is niet in deze rubriek ingedeeld.
29.1. | ertsen:
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b795208b3df5d4c73e2e99c4 (context by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
5.23.0.1. (... - ...)
5.23.1.1.
5.23.1.1. (01/10/2019 - ...)
5.23.1.2.
5.23.1.2. (05/09/2016 - ...)
HOOFDSTUK 5.24. LABORATORIA
5.24.0.1.
5.24.0.1. (04/10/2014 - ...)
5.24.0.2.
5.24.0.2. (04/10/2014 - ...)
HOOFDSTUK 5.25. LEDER
5.25.0.1.
5.25.0.1. (04/10/2014 - ...)
5.25.0.2.
5.25.0.2. (04/10/2014 - ...)
5.25.0.3.
5.25.0.3. (05/09/2016 - ...)
HOOFDSTUK 5.26. LIJMEN EN NIET VOOR CONSUMPTIE BESTEMDE GELATINE
5.26.0.1.
5.26.0.1. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-213af1c792fb42dbff335d6d (cited by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
5.26.0.2.
5.26.0.2. (... - ...)
5.26.0.3.
5.26.0.3. (04/10/2014 - ...)
HOOFDSTUK 5.27. LUCIFERS, TOORTSEN EN ANALOGE PRODUKTEN
5.27.0.1.
5.27.0.1. (... - ...)
HOOFDSTUK 5.28. MINERALE MESTSTOFFEN EN DIERLIJKE MEST
Afdeling 5.28.1. Minerale meststoffen
5.28.1.1.
5.28.1.1. (... - ...)
5.28.1.2.
5.28.1.2. (... - ...)
5.28.1.3.
5.28.1.3. (19/04/2013 - ...)
5.28.1.4.
5.28.1.4. (19/04/2013 - ...)
5.28.1.5.
5.28.1.5. (19/04/2013 - ...)
5.28.1.6.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-4ca6e91538f6df65f8d0892a (context by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
5.28.1.6. (04/10/2014 - ...)
5.28.1.7.
5.28.1.7. (04/10/2014 - ...)
Afdeling 5.28.2. Dierlijke mest
Toepassingsgebied
5.28.2.1.
5.28.2.1. (04/10/2014 - ...)
Verbods- en afstandsregels
5.28.2.2.
5.28.2.2. (04/10/2014 - ...)
Uitvoering opslagplaatsen
5.28.2.3.
5.28.2.3. (01/10/2019 - ...)
[Afdeling 5.28.3. Bewerking en verwerking van dierlijke mest (verv. B.V.R. 19 september 2000, art. 20)]
[Onderafdeling 5.28.3.1. Toepassingsgebied (ing. B.V.R. 19 januari 1999, art. 167)]
5.28.3.1.1.
5.28.3.1.1. (04/10/2014 - ...)
[Onderafdeling 5.28.3.2. De aanvaarding van dierlijke mest en nutriëntenstroom (ing. B.V.R. 19 januari 1999, art. 167)]
5.28.3.2.1.
5.28.3.2.1. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b0b6ffa160c0c2ee06a933d6 (context by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
§3. In de inrichting is voldoende absorptiema­te­riaal aanwe­zig. Ver­ont­reinigd absorp­tiema­teriaal wordt afge­voerd naar een daartoe ge­schikte inrich­ting.
```

### flemish-vlarem-ii-1995 p-1313a067a5d2c7e6b91dfc78 (context by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
ART. 4.2.2.1.1. (vanaf 2012-03-31)
De algemene voorwaarden voor het lozen in de gewone oppervlaktewateren en/of voor lozingen gelegen in het individueel te optimaliseren buitengebied van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, luiden als volgt :
1° het te lozen bedrijfsafvalwater dat in zoda­nige hoe­veelheid pathogene kiemen bevat dat het ontvan­gende water er gevaar­lijk door kan worden besmet, moet ont­smet worden;
2° de pH van het geloosde bedrijfsafvalwa­ter mag niet meer dan 9 of niet minder dan 6,5 bedragen; indien het geloosde bedijf­safvalwater afkomstig is van het gebruik van een gewoon opper­vlaktewater en/of van grondwa­ter, kan voor de bepa­ling van de grens­waarden van de pH de natuur­lijke pH van het bedoel­de opper­vlak­tewa­ter en/of grondwa­ter aange­nomen worden indien die pH meer dan 9 of minder dan 6,5 bedraagt;
3° het biochemische zuurstofverbruik in vijf dagen bij 20°C in het geloosde bedijfsafval­wa­ter mag niet meer bedragen dan 25 mil­ligram zuurstofverbruik per liter;
4° de temperatuur van het geloosde bedrijfs­af­valwa­ter mag 30°C niet over­schrij­den; mits uitdrukkelijk in de vergunning opge­nomen, is bij een buitentempe­ratuur van 25°C of meer of bij een koelwaterinname met een temperatuur van 20°C of meer evenwel een over­schrijding tot 35°C toege­staan, in zoverre hier­door de temperatuur, vermeld in de milieukwaliteits­normen voor het ontvangende oppervlaktewa­ter niet wordt over­schreden;
5° in het geloosde bedijfsafvalwater mogen de vol­gende gehal­ten niet over­schre­den worden:
a) 0,5 milliliter per liter voor de bezink­bare stof­fen (tij­dens een stati­sche bezin­king van twee uur);
b) 60 milligram per liter voor de zweven­de stof­fen;
c) 5 milligram per liter voor de perchloorethyleenextraheerbare apolaire stoffen
d) 3 milligram per liter voor de som van anionische, niet-ionogene en kationische oppervlakteactieve stoffen
6° indien het geloosde bedrijfsafvalwater af­komstig is van het gebruik van een gewoon opper­vlaktewater en/of van grondwater kun­nen de waarden vastgelegd in sub 3° en sub 5° van dit ar­tikel vermeer­derd wor­den met het gehalte in het opgeno­men water;
7° een representatief monster van het ge­loosde be­drijfs­afval­water mag geen oliën, vetten of andere drijvende stoffen be­vatten in zulke hoeveelheden dat een drijven­de laag op ondub­bel­zinnige wijze kan vastgesteld wor­den; in geval van twij­fel, kan dit vast­ge­steld worden door het monster over te gieten in een scheit­rechter en door vervolgens na te gaan of twee fasen gescheiden kunnen wor­den.
```

### flemish-vlarem-ii-1995 p-97120ba53f3d710efb9274d1 (context by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
ART. 5.2.4.6.4. (vanaf )
Topografie van de stortplaats: ge­ge­vens over de gestorte massa
Jaarlijks worden volgende gegevens verzameld:
| Exploitatiefase | Nazorgfase
1.1 Structuur en samenstelling van de gestorte massa 1 | Jaarlijks
1.2 Inklinkingsgedrag van de gestorte massa | Jaarlijks | Jaarlijks
Nota's (1) Gegevens voor de status van de desbetreffende stortplaats: het met afval bedekte oppervlak, volume en samenstelling van het afval, stortmethode, tijdstip en duur van stortwerkzaamheden, berekening van de resterende stortcapaciteit op de stortplaats.
(ing. B.V.R. 13 juli 2001, art. 13, I: 16 juli 2001)
```

### flemish-vlarem-ii-1995 p-01beb889e46389217186c73a (cited by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
ART. 5.3.1.2. (vanaf )
Een afvalwaterbehandelingsinstallatie als bedoeld in subru­brieknummer 3.6. van de inde­lings­lijst moet zodanig worden ontworpen, aangepast, gebouwd, geëxploiteerd en onder­houden:
1° dat zij onder alle normale plaatselijke weersom­stan­dighe­den op bevredi­gende wijze kan blijven func­tio­neren; bij het ont­werpen van de instal­laties dient met seizoenschom­melingen in de belasting rekening te worden gehouden;
2° dat representatieve monsters kunnen worden ver­kregen van het inkomende afvalwater en van het ef­fluent van het behandel­de afvalwater voordat dit in het ontvan­gende oppervlak­te­water wordt geloosd.
```

### flemish-vlarem-ii-1995 p-dbb91123f49de3b3af9b78c6 (context by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
ART. 5.3.2.2. (vanaf )
Voor de lozingen van bedrijfsafval­wa­ters in openbare riolering dienen ze vóór de lozing in een opvang­sys­teem of in een afval­wa­ter­behan­delings­in­stal­latie voor stede­lijk afval­water tenmin­ste een zo­danige voorbe­hande­ling te hebben onder­gaan als nodig is om, on­verminderd de emissie­grens­waarden die door dit regle­ment zijn opgelegd:
1° de gezondheid te beschermen van het personeel dat werkzaam is bij de opvangsystemen en de afval­water­behandelingsinstalla­ties;
2° ervoor te zorgen dat het opvangsysteem, de afval­waterbehan­de­lingsinstalla­tie en de bijhorende appara­tuur niet worden beschadigd;
3° ervoor te zorgen dat de werking van de afvalwa­ter­behande­lingsinstallatie en de zuivering van het slib niet worden gehinderd;
4° ervoor te zorgen dat lozingen uit de afvalwater­zui­verings­installaties geen nadelige invloed op het milieu hebben of verhinderen dat de ontvangende wateren aan de door dit regle­ment voorgeschreven milieu­kwaliteits­doelstellin­gen voldoen;
5° ervoor te zorgen dat slib op een uit milieu-oog­punt verant­woorde wijze veilig kan worden afge­voerd.
```

### flemish-vlarem-ii-1995 p-337827fe9dae6d188f07784f (context by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
ART. 5.2.5.4.6. (vanaf )
[... (opgeh. B.V.R. 5 december 2003, art. 10.2.1, I: 1 juni 2004)]
```

### flemish-vlarem-ii-1995 p-01029e15d16140f16eb77eac (cited by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
ART. 5.3.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrichtingen bedoeld in rubriek 3 van de inde­lings­lijst.
```

### flemish-vlarem-ii-1995 p-be04d3b20dba75e729fa86ff (context by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
ART. 5.3.1.1. (vanaf )
Onverminderd de algemene lozings­voor­waarden voor lozing van afvalwater in de open­bare riolering en kunstmatige afvoerwe­gen voor hemelwa­ter, bepaald in de hoofdstukken 4.2. en 7.2., zijn voor de lozin­gen van stedelijk afvalwater via een opvang­sys­teem dat niet is aangesloten op een afval­waterbe­hande­lingsin­stallatie, geen specifieke emis­siegrens­waarden van toe­passing.
```

### flemish-vlarem-ii-1995 p-45d850d575a5309bdf13ea51 (context by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
5.2.6.3.2.
5.2.6.3.2. (03/11/2026 - ...)
[Subafdeling 5.2.6.4. Uitgegraven ruimten]
5.2.6.4.1.
5.2.6.4.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.5. Bouw en beheer van afvalvoorzieningen]
5.2.6.5.1.
5.2.6.5.1. (01/01/2019 - ...)
[Subafdeling 5.2.6.6. Procedures voor de sluiting van de afvalvoorzieningen en de fase na de sluiting]
5.2.6.6.1.
5.2.6.6.1. (01/01/2019 - ...)
[Subafdeling 5.2.6.7. Preventie van de verslechtering van de toestand van het water, van lucht- en bodemverontreiniging]
5.2.6.7.1.
5.2.6.7.1. (01/01/2019 - ...)
[Subafdeling 5.2.6.8. Financiële zekerheid]
5.2.6.8.1.
5.2.6.8.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.9. Inspecties door de bevoegde autoriteit]
5.2.6.9.1.
5.2.6.9.1. (25/08/2008 - ...)
```

### flemish-vlarem-ii-1995 p-fcd145bacb30f3341b9b5ba3 (cited by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
[Subafdeling 5.2.6.10. Overgangsbepalingen]
5.2.6.10.1.
5.2.6.10.1. (25/08/2008 - ...)
[Afdeling 5.2.7. Dierenbegraafplaatsen (ing. BVR 23 december 2011, art. 64, I: 31 maart 2012)]
5.2.7.1.
5.2.7.1. (20/09/2013 - ...)
5.2.7.2.
5.2.7.2. (31/03/2012 - ...)
5.2.7.3.
5.2.7.3. (31/03/2012 - ...)
HOOFDSTUK 5.3. HET LOZEN VAN AFVALWATER EN KOELWATER
5.3.0.1.
5.3.0.1. (... - ...)
Afdeling 5.3.1. Stedelijk afvalwater
5.3.1.1.
5.3.1.1. (... - ...)
5.3.1.2.
5.3.1.2. (... - ...)
5.3.1.3.
5.3.1.3. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-690ddb1a389381c4c106eca6 (context by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
5.3.1.4.
5.3.1.4. (01/06/2012 - ...)
Afdeling 5.3.2. Bedrijfsafvalwaters
5.3.2.1.
5.3.2.2.
5.3.2.2. (... - ...)
5.3.2.3.
5.3.2.3. (01/06/2012 - ...)
5.3.2.4.
5.3.2.4. (26/11/2022 - ...)
HOOFDSTUK 5.4. BEDEKKINGSMIDDELEN (VERVEN, VERNISSEN, INKTEN, EMAILS, METAALPOEDERS EN ANALOGE PRODUKTEN, AFBIJT- EN BEITSMIDDELEN), KLEURSTOFFEN EN PIGMENTEN
Afdeling 5.4.1. Algemene bepalingen
5.4.1.1.
5.4.1.1. (... - ...)
5.4.1.2.
5.4.1.2. (05/09/2016 - ...)
5.4.1.3.
5.4.1.3. (23/02/2017 - ...)
5.4.1.4.
5.4.1.4. (20/09/2013 - ...)
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-feb5ff32856e85da5a15671c (context by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
3. | | h) | | de lozing van bemalingswater dat uitgezonderd is in rubriek 53;
3. | | i) | | het lozen van de spui van het mechanisch regenereren van de grondwaterwinningen voor thermische energieopslag;
3. | | j) | | het lozen van waswater, afkomstig van de reiniging van wanden van tunnels, op voorwaarde dat de gebruikte detergenten volledig biologisch afbreekbaar zijn conform verordening 648/2004 van het Europees Parlement en de Raad van 31 maart 2004 betreffende de detergentia.
3. | 3. | Voor de toepassing van deze rubriek wordt:
3. | 3. | a) | | onder “het gemeentelijk zoneringsplan” verstaan, het zoneringsplan, vermeld in artikel 1, 6°, van het besluit van de Vlaamse Regering van 10 maart 2006 houdende de vaststelling van de regels voor de scheiding tussen de gemeentelijke en bovengemeentelijke saneringsverplichting en de vaststelling van de zoneringsplannen
3. | 3. | b) | | voor de definitie van het begrip “inwonersequivalent” verwezen naar artikel 1.1.2 van dit besluit onder de subtitel “Stedelijk afvalwater”.
3.1. | […]
3.2. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar:
3.2. | 1° | […]
3.2. | 2° | als het lozingspunt is gelegen in een gemeente waarvoor het gemeentelijke zoneringsplan definitief is vastgesteld:
3.2. | 2° | a) | | het lozingspunt ligt in een centraal gebied of een collectief geoptimaliseerd en individueel te optimaliseren buitengebied of buiten het zoneringsplan | | | | 3
3.2. | 2° | b) | | het lozingspunt ligt in een collectief te optimaliseren buitengebied | | | | 2 | T
3.3. | […]
3.4. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in concentraties die hoger zijn dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met een debiet: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
3.4. | 1° | tot en met 2 m3/h:
3.4. | | a) | | als het bedrijfsafvalwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | | | | 3
3.4. | | b) | | als het bedrijfsafvalwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | | | | 2 | M,T
3.4. | 2° | van meer dan 2 m³/h tot en met 100 m3/h | | | | | | 2 | M,T
3.4. | 3° | van meer dan 100 m3/h | | | | | | 1 | M | A | M2
3.5. | het lozen van koelwater, met een debiet: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-7cc766fe0a4334822966952c (cited by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
3.5. | 1° | tot en met 2 m3/h | | | | | | 3
3.5. | 2° | van meer dan 2 m3/h tot en met 100 m3/h | | | | | | 2 | M,T
3.5. | 3° | van meer dan 100 m3/h | | | | | | 1 | M,T | B | M2
3.6. | afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijbehorende slibproductie:
3.6. | 1. | voor de behandeling van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar | | | | | | 3
3.6. | 2. | […]
3.6. | 3. | voor de behandeling van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in hogere concentraties dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met uitzondering van de inrichtingen die in rubriek 3.6.5 ingedeeld zijn, met een effluent: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 bij dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
3.6. | 3. | 1° | | tot en met 5 m3/h:
3.6. | 3. | a) | | als het effluentwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | | | | 3
3.6. | 3. | b) | | als het effluentwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | | | | 2 | M,T
3.6. | 3. | 2° | | van meer dan 5 m3/h tot en met 50 m3/h | | | | 2 | M,T | | | A
3.6. | 3. | 3° | | van meer dan 50 m3/h | | | | 1 | M | A | M2 | B
3.6. | 4. | voor de behandeling van afvalwater, aangevoerd via openbare riolen of collectoren met een zuiveringscapaciteit:
3.6. | 4. | 1° | | […]
3.6. | 4. | 2° | | van meer dan 20 tot 500 inwonerequivalenten | | | | 2 | M,T
3.6. | 4. | 3° | | met een capaciteit van 500 tot 100.000 inwonerequivalenten | | | | 1 | M | A | M2 | O
3.6. | 4. | 4° | | met een capaciteit van 100.000 inwonerequivalenten of meer | | | | 1 | M | A | M1 | A
3.6. | 5. | voor de behandeling van kwikhoudend afvalwater, afkomstig van tandartspraktijken (amalgaamafscheiders) | | | | | | 3
3.6. | 6. | [...]
| 7. | een zelfstandige geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer activiteiten, aangeduid met een “X” in de vierde kolom van deze lijst | | | | | | 1 | M,X | A | M1 | A,S
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-038ce67f10dff6c94c3455a6 (context by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
3.7. | Het lozen van bedrijfsafvalwater afkomstig van het gebruik van oppervlaktewater uitsluitend voor thermische energieopslag en teruglozing in hetzelfde oppervlaktewater met een debiet:
3.7. | 1° | tot en met 2 m3/h | | | | | | 3
3.7. | 2° | van meer dan 2 m3/h tot 100 m3/h | | | | | | 2 | M
3.7. | 3° | van meer dan 100 m3/h | | | | | | 1 | M
3.8 | | Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5. Opmerkingen: Het toepassen van een afvalwaterzuiveringsinstallatie is inbegrepen in deze rubriek. De volgende inrichtingen zijn niet ingedeeld in deze rubriek: a) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit; b) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit, met een maximaal debiet van 1000 m³ per dag bij een bemaling met een duur van maximaal zes maanden; c) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling van maximaal zes maanden; d) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling voor de aanleg van lijninfrastructuur met openbaar karakter voor de duur van de werken.
| 1° | met een geloosd debiet van maximaal 2500 m³ per dag
| | a) afkomstig van een bemaling met een duur van maximaal twaalf maanden, en de concentraties aan gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, zijn lager of gelijk aan 1) voor de prioritair gevaarlijke stoffen: de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit , en 2) voor de overige gevaarlijke stoffen tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit | | | | | | 3
| | b) afkomstig van een andere bemaling dan de bemaling, vermeld in 1°, a) | | | | | | 2 | M, T
| 2° | met een geloosd debiet van meer dan 2500 m³ per dag | | | | | | 1 | M, T
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-5a21df2a304171c44103cddb (cited by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
| | 1° | | | | | biologische behandeling, , zoals anaerobe vergisting of covergisting | 1 | G,M,O,T,X | A | M1 | A,S
| | 2° | | | | | voorbehandeling van afval voor verbranding of meeverbranding | 1 | G,M,O,T,X | A | M1 | A,S
| | 3° | | | | | behandeling van slakken en as | 1 | G,M,O,T,X | A | M1 | B,S
| | 4° | | | | | behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en voertuigwrakken en de onderdelen daarvan | 1 | G,M,O,T,X | A | M1 | B,S
2.4.4. | a) stortplaatsen die meer dan 10 ton per dag ontvangen met uitzondering van stortplaatsen voor inerte afvalstoffen | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.4. | b) stortplaatsen die een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.5. | tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4 vallen, in afwachting van de behandelingen, vermeld in rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6, met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van de productie die aan de inzameling voorafgaat | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.6. | ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton | | | | | | | 1 | N,O,W,T,X | A | M1 | B,S
2.4.7. | de destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag | | | | | | | 1 | G,O,W,T,X | A | M1 | A,S
3. | Lozen van afvalwater en koelwater, op een andere wijze dan de wijze, vermeld in rubriek 52 en 54
3. | Opmerkingen:
3. | 1. | Als de lozing niet kan worden ingedeeld volgens de debietsafhankelijke criteria, kunnen de volgende omrekeningseenheden worden toegepast om de klasse te bepalen : - indelingscriterium x 10 = m3/dag - indelingscriterium x 200 = m3/maand - indelingscriterium x 2000 = m3/jaar
3. | 2. | De hierna vermelde inrichtingen zijn niet ingedeeld:
3. | 2. | a) | | het lozen van huishoudelijk afvalwater, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover dat afvalwater afkomstig is van woongelegenheden
3. | 2. | b) | | het lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover die niet meer bedraagt dan 600 m³/jaar
3. | 2. | c) | | het beheren van inrichtingsmaatregelen in een onbevaarbare waterloop of een kunstmatige afvoerweg voor hemelwater die tot doel hebben het zelfzuiverende vermogen van de waterloop te verbeteren
3. | 2. | d) | | het afscheiden van grove bestanddelen uit het waterige medium door middel van een zeef of een rooster
3. | 2. | e) | | het scheiden van bestanddelen die aanwezig zijn in het waterige medium, op basis van het verschil in dichtheid tussen de aanwezige vervuilde bestanddelen en het waterige medium (bijvoorbeeld KWS-afscheider, vetvanger), uitgezonderd centrifuges
3. | 2. | f) | | een septische put die hoort bij de lozing van huishoudelijk afvalwater
3. | 2. | g) | | het lozen van poriënwater in de waterloop vanwaaruit de te ontwateren specie afkomstig is, bij de tijdelijke oeverdeponie van bagger- of ruimingsspecie die wordt uitgevoerd conform de bepalingen van titel III, hoofdstuk XIII, van het VLAREBO-besluit van 14 december 2007, op voorwaarde dat dat poriënwater niet aangerijkt is met polluenten.
```

