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
  "seconds": 16.3,
  "detail": "run by the remote factory executor at c16adbd8005fa28cf8ff841ef5b8da1711afac76"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.4,
  "detail": "run by the remote factory executor at c16adbd8005fa28cf8ff841ef5b8da1711afac76"
 }
]
```

## lk-2dffccb9-02ac-4e59-8bfc-46670e4b1c60

- inputSha256: `e43e5ed5941a8d84002b1831910042a60cffd422225e218a0b8deb763e9d5e15`
- dependencyDigests: `{"lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d": "c75bbbeacdd23aebb8594bc3e92cc3c6453b04320380637804310ee9ead42911", "lk-b975175c-0947-4605-a972-0fb8f089dc99": "c40279a3e6497dcfc148f65a4354a64df1547161928f3e1a363ae61bf971bded"}`
- passages: flemish-accessibility-decree-2009/p-90f8705c877880c34acf2e13 (context), flemish-accessibility-decree-2009/p-4c73fd46a998767f32527b15 (cited), flemish-accessibility-decree-2009/p-fd18d83ac8d215753e56ce20 (cited), flemish-accessibility-decree-2009/p-c2044f0c61efd9cf1de57ad8 (context), flemish-accessibility-decree-2009/p-6dc293202e1f5e21f8f553d0 (context), flemish-accessibility-decree-2009/p-3a3f6534a82398851bd1e4ce (cited), flemish-accessibility-decree-2009/p-551ae266cc159814a4e1040d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2dffccb9-02ac-4e59-8bfc-46670e4b1c60","kind":"obligation","title":"Flemish accessibility regulation, art. 10 (version from 31 March 2011): when works are done on the existing access to a publicly accessible construction or its publicly accessible parts, and in the cases where art. 9 applies, the regulation also applies to at least one access path from the public domain to the compliant access and, where the construction has its own parking, to at least one access path from that parking to that path or to the compliant access, excluding paths governed by the Flemish building regulation on pedestrian ways of 29 April 1997; for works on buildings with a total publicly accessible area below 150 m² (other than the buildings of arts. 4 and 5), art. 3, third paragraph (version from 21 September 2011), keeps only art. 10 § 1 for their access, not the parking path of § 2, and not for renovation where the norms could only be met by structurally disproportionate works","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-4c73fd46a998767f32527b15","quote":"§ 1. Bij handelingen aan de bestaande toegang tot een publiek toegankelijke constructie of tot de publiek toegankelijke delen ervan, en in de gevallen, waarin artikel 9 van toepassing is, is dit besluit ook van toepassing op minstens één toegangspad dat leidt tot de toegang die aan de bepalingen van dit besluit voldoet en dat vertrekt vanaf het openbaar domein, met uitsluiting van die paden, die vallen onder de bepalingen van het besluit van de Vlaamse Regering van 29 april 1997 houdende vaststelling van een algemene bouwverordening inzake wegen voor voetgangersverkeer."},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-fd18d83ac8d215753e56ce20","quote":"§ 2. Als de constructie over een eigen parkeervoorziening beschikt, is dit besluit ook van toepassing op minstens één toegangspad dat vertrekt vanaf de parkeervoorziening en leidt naar het toegangspad, vermeld in paragraaf 1 of naar de toegang die aan de bepalingen van dit besluit voldoet, met uitsluiting van die paden, die vallen onder de bepalingen van het besluit van de Vlaamse Regering van 29 april 1997 houdende vaststelling van een algemene bouwverordening inzake wegen voor voetgangersverkeer."},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-3a3f6534a82398851bd1e4ce","quote":"Artikel 3. ( 21/09/2011 - ... )"},{"id":"e7","sourceId":"flemish-accessibility-decree-2009","passageId":"p-3a3f6534a82398851bd1e4ce","quote":"Dit besluit is niet van toepassing op handelingen aan gebouwen, waarbij de totale publiek toegankelijke oppervlakte kleiner is dan 150 m2. Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5, zijn de bepalingen van artikel 10, § 1, artikel 12 tot en met 14, artikelen 16, 18, 19, artikel 22 tot en met 25 en artikel 33 wel van toepassing op de toegang tot die gebouwen. Die verplichting geldt niet bij verbouwingswerken als de normen alleen gehaald kunnen worden door werkzaamheden die constructief niet in verhouding staan tot de gevraagde verbouwing."}],"actor":{"text":"Builders of works on the existing access of publicly accessible constructions, or of works within art. 9, within scope.","evidenceIds":["e4"]},"action":{"text":"Make at least one access path from the public domain to the compliant access, and where there is own parking at least one path from that parking, meet the regulation; for buildings with a total publicly accessible area below 150 m² only the § 1 path is required.","evidenceIds":["e4","e5","e7"]},"conditions":[{"text":"Works on the existing access to a publicly accessible construction or its publicly accessible parts, or a case where art. 9 applies.","evidenceIds":["e4"]},{"text":"The path from parking applies only where the construction has its own parking facility.","evidenceIds":["e5"]}],"exceptions":[{"text":"Paths governed by the Flemish building regulation on pedestrian ways of 29 April 1997 are excluded.","evidenceIds":["e4","e5"]},{"text":"Works on buildings with a total publicly accessible area below 150 m²: the regulation does not apply, but, except for works on the buildings of arts. 4 and 5, art. 10 § 1 (with arts. 12 to 14, 16, 18, 19, 22 to 25 and 33) does apply to the access of those buildings; art. 10 § 2 is not among the provisions kept, so the path from own parking is not required. The kept obligation does not apply to renovation works where the norms could only be met by works that are structurally disproportionate to the renovation requested (art. 3, third paragraph, version from 21 September 2011).","evidenceIds":["e6","e7"]}],"limitations":["Passages p-4c73fd46… and p-fd18d83a… (art. 10 §§ 1-2), the art. 10 header p-90f8705c… and art. 3 p-3a3f6534… (third paragraph, buildings below 150 m²). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The articles' own Codex version dates are quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","The art. 9 duty that is one of the triggers of § 1 is lk-b975175c-0947-4605-a972-0fb8f089dc99; the art. 3 area thresholds, including the paragraph on buildings below 150 m², are lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d. The 1997 pedestrian-ways regulation was not read.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","LR5 improvement 2026-12-25: split from the compound record lk-177535e9-511c-4845-8301-6906772d0081; this record states the art. 10 access-path rule only. Quotations re-checked against the archived Codex text.","LR5 improvement 2026-12-25: added the art. 3, third paragraph, limit: for works on buildings with a total publicly accessible area below 150 m² (other than the buildings of arts. 4 and 5) only art. 10 § 1 is kept for their access, not the § 2 path from own parking, and not for renovation needing structurally disproportionate works.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-177535e9-511c-4845-8301-6906772d0081","evidenceIds":["e4","e5"],"note":"Atomic successor: art. 10 §§ 1-2 (access paths from the public domain and from own parking)."},{"type":"DEPENDS_ON","target":"lk-b975175c-0947-4605-a972-0fb8f089dc99","evidenceIds":["e4"],"note":"Art. 10 § 1 applies 'in de gevallen, waarin artikel 9 van toepassing is'."},{"type":"DEPENDS_ON","target":"lk-8a8d40fb-3a0a-48a4-8680-c70fe01b6a4d","evidenceIds":["e7"],"note":"Art. 3, third paragraph, keeps only art. 10 § 1 for the access of buildings with a total publicly accessible area below 150 m², other than the buildings of arts. 4 and 5."}]}
```

## lk-4bb778cd-b951-495e-ab16-20117c1fab7d

- inputSha256: `a9d031bc6b3517615353217dd9bbae89512ec032740b363a7d99fcd8d89dcfba`
- dependencyDigests: `{}`
- passages: flemish-supplementary-traffic-regulations-decree-2008-05-16/p-028d9b04174da38322faa5a4 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-44f7e9e233a6a0c33e63aefc (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-0c3ae8d803aed96d20c5818e (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-7e9fd63c04d80dd7c2e7af45 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-3e6ec4fb0300b26c5ccc4b00 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-012c9649bf4573273f082f6c (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-5566286e9ed06aec86bcb6e1 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-7e457991cce9dea11f8d2e0c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4bb778cd-b951-495e-ab16-20117c1fab7d","kind":"financial","title":"Flemish decree of 16 May 2008 on supplementary traffic regulations and the placing and cost of traffic signs, art. 10, first sentence (Codex Vlaanderen, article version from 5 April 2009): the cost of placing, maintaining and renewing traffic signs is borne by the authority that placed them, except the cost of marking an obstruction that the road authority did because whoever caused it failed to, which that person bears (art. 10, second sentence)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-44f7e9e233a6a0c33e63aefc","versionId":"1108484","versionStart":"2009-04-05","quote":"De kosten, verbonden aan het plaatsen, onderhouden en vernieuwen van de verkeerstekens, worden gedragen door de overheid die ze heeft geplaatst."},{"id":"e2","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-44f7e9e233a6a0c33e63aefc","versionId":"1108484","versionStart":"2009-04-05","quote":"De kosten van de aanduiding van de verkeersbelemmering die de overheid die het beheer over de weg heeft, heeft gedaan ingeval degene die de hindernis heeft doen ontstaan dit nalaat, worden evenwel door die laatste gedragen."},{"id":"e3","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-7e9fd63c04d80dd7c2e7af45","versionId":"1108475","versionStart":"2009-04-05","quote":"Dit decreet regelt een gewestaangelegenheid."},{"id":"e4","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-5566286e9ed06aec86bcb6e1","versionId":"1108489","versionStart":"2009-04-05","quote":"De Vlaamse Regering bepaalt de datum waarop dit decreet in werking treedt."}],"actor":{"text":"The authority that placed the traffic signs on a public road in the Flemish Region.","evidenceIds":["e1","e3"]},"action":{"text":"Bears the cost of placing, maintaining and renewing the traffic signs it placed.","evidenceIds":["e1"]},"exceptions":[{"text":"The cost of marking an obstruction to traffic that the authority managing the road did because whoever caused the obstruction failed to do so is borne by whoever caused it (art. 10, second sentence).","evidenceIds":["e2"]}],"timing":[{"text":"The decree entered into force on a date set by the Flemish Government (art. 15); the Codex document note gives 5 April 2009, and the quoted Codex article version starts on 5 April 2009.","evidenceIds":["e4"]}],"limitations":["Quoted from the Codex Vlaanderen copy of the Flemish decree of 16 May 2008 on supplementary traffic regulations and the placing and cost of traffic signs (source flemish-supplementary-traffic-regulations-decree-2008-05-16); the version dates are Codex's article-version dates and the quoted versions carry no end date in the copy. The Codex document note says the decree entered into force on 5 April 2009 (decree of the Flemish Government of 23 January 2009, art. 7); that implementing decree and the Belgian Official Gazette were not read. Whether the quoted versions are still in force on 25 December 2026, and any amendment after the copy was made, was not verified.","Who places traffic signs (art. 7, with art. 9) is in lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17. The duty to mark obstructions with the road-authority fallback, to which art. 10, second sentence, belongs, is in lk-b953ad9e-298a-4af9-aa90-5ae2df761bb6; that sentence is repeated here only as the exception to the cost rule. For LEZ signs, art. 3 § 3 of the Flemish LEZ decree of 27 November 2015 refers to this decree (lk-f686d01b-8ead-433e-810c-5acfaa67ef99).","LR5 improvement 2026-12-25: split from lk-824b16a0-dd6f-40d7-86a0-9ea56788966c; this record states only who bears the cost of traffic signs under art. 10, first sentence, of the decree of 16 May 2008, with its second sentence as the exception. Quotations re-read against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-824b16a0-dd6f-40d7-86a0-9ea56788966c","evidenceIds":["e1"],"note":"Atomic successor of the compound original: who bears the cost of traffic signs (art. 10, first sentence, of the decree of 16 May 2008), from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-04-05","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 10, Art. 1 and Art. 15, the latest version start among the quoted passages; the decree's entry into force is set by the Flemish Government (art. 15) and the Codex document note gives 5 April 2009. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-824b16a0-dd6f-40d7-86a0-9ea56788966c

- inputSha256: `de12a2394bbf5973699764fa722bec41d8d37191c57204170336d401c40c54c8`
- dependencyDigests: `{}`
- passages: flemish-lez-decree-2015/p-223bde785245491726227446 (context), flemish-lez-decree-2015/p-b393dce7e28eb2b98af31678 (cited), flemish-lez-decree-2015/p-d3541c15746e7eaee55773c6 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-0c226cbc231005e4f753bca8 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-5736b664188779a284f8df12 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-3125e58fabc409bc9d5139c9 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-39c0b730522ee33b08f67242 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-c4b5c293552bad510c250e43 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-acdcc323c1d8e63d83885564 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-028d9b04174da38322faa5a4 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-44f7e9e233a6a0c33e63aefc (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-0c3ae8d803aed96d20c5818e (context), flemish-lez-government-decree-2016/p-7ec2adc337ffd1ad0a236fe7 (context), flemish-lez-government-decree-2016/p-73690381e41ae8e949c5f69c (cited), flemish-lez-government-decree-2016/p-f8a1c6741efd42183cf353ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-824b16a0-dd6f-40d7-86a0-9ea56788966c","kind":"obligation","title":"Flemish LEZ decree of 27 November 2015, art. 3 § 3 (version from 1 March 2016), with arts. 4, 7 and 10 of the decree of 16 May 2008 (versions from 5 April 2009): the LEZ traffic signs F 117 and F 118 are placed under the decree of 16 May 2008; where the signs of a municipal LEZ must be placed on a regional road, art. 4 of that decree always applies, so the municipality's supplementary regulation is submitted to the Flemish Government, which may approve, refuse, modify or replace it, and it enters into force only after approval, modification or replacement or after 60 days without decision; signs are placed by the road authority (the Government may allow the municipality to place them on regional roads) and their cost is borne by the authority that placed them","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-decree-2015","passageId":"p-b393dce7e28eb2b98af31678","versionId":"1278502","versionStart":"2016-03-01","quote":"Het plaatsen van de verkeersborden betreffende de LEZ, meer bepaald de verkeersborden F 117 en F 118, vermeld in artikel 71.2 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, gebeurt conform de bepalingen van het decreet van 16 mei 2008 betreffende de aanvullende reglementen op het wegverkeer en de plaatsing en bekostiging van de verkeerstekens."},{"id":"e2","sourceId":"flemish-lez-decree-2015","passageId":"p-b393dce7e28eb2b98af31678","versionId":"1278502","versionStart":"2016-03-01","quote":"Als de verkeersborden betreffende de LEZ die ingevoerd werd door de gemeente overeenkomstig paragraaf 2 geplaatst moeten worden op een gewestweg, is artikel 4 van het voormelde decreet altijd van toepassing."},{"id":"e3","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-5736b664188779a284f8df12","versionId":"1108478","versionStart":"2009-04-05","quote":"§ 1. Onverminderd artikel 3 en onder voorbehoud van artikel 6, kan de gemeente aanvullende reglementen vaststellen op de gewest- en provinciewegen die zich op haar grondgebied bevinden, met uitzondering van de autosnelwegen."},{"id":"e4","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-3125e58fabc409bc9d5139c9","versionId":"1108478","versionStart":"2009-04-05","quote":"§ 2. Het aanvullend reglement, vermeld in § 1, wordt ter goedkeuring voorgelegd aan de Vlaamse Regering."},{"id":"e5","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-3125e58fabc409bc9d5139c9","versionId":"1108478","versionStart":"2009-04-05","quote":"De gemeente vermeldt bij haar goedkeuringsaanvraag de locaties waar ze de verkeersborden ter uitvoering van het aanvullend reglement plaatst."},{"id":"e6","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-3125e58fabc409bc9d5139c9","versionId":"1108478","versionStart":"2009-04-05","quote":"Het aanvullend reglement kan pas in werking treden nadat de Vlaamse Regering een beslissing genomen heeft als vermeld in het derde lid, 1°, 3° of 4°."},{"id":"e7","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-3125e58fabc409bc9d5139c9","versionId":"1108478","versionStart":"2009-04-05","quote":"Als de Vlaamse Regering binnen een termijn van 60 dagen vanaf de kennisgeving van het aanvullend reglement niet heeft beslist, wordt het aanvullend reglement geacht te zijn goedgekeurd."},{"id":"e8","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-c4b5c293552bad510c250e43","versionId":"1108481","versionStart":"2009-04-05","quote":"De verkeerstekens worden geplaatst door de overheid die het beheer over de weg heeft."},{"id":"e10","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-c4b5c293552bad510c250e43","versionId":"1108481","versionStart":"2009-04-05","quote":"In afwijking van de vorige leden, kan de Vlaamse Regering onder de door haar gestelde voorwaarden de gemeente eveneens toelaten verkeerstekens te plaatsen op provincie- of gewestwegen"},{"id":"e11","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-44f7e9e233a6a0c33e63aefc","versionId":"1108484","versionStart":"2009-04-05","quote":"De kosten, verbonden aan het plaatsen, onderhouden en vernieuwen van de verkeerstekens, worden gedragen door de overheid die ze heeft geplaatst."},{"id":"e12","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-3125e58fabc409bc9d5139c9","versionId":"1108478","versionStart":"2009-04-05","quote":"De Vlaamse Regering kan het aanvullend reglement :"},{"id":"e9","sourceId":"flemish-lez-government-decree-2016","passageId":"p-73690381e41ae8e949c5f69c","versionId":"1286759","versionStart":"2016-03-01","quote":"De volgende regelgevende teksten treden in werking op 1 maart 2016:\n1° het decreet van 27 november 2015;"}],"actor":{"text":"The municipality that introduces a LEZ (for its supplementary regulation on a regional road), the Flemish Government (approval) and the road authority that places the signs.","evidenceIds":["e2","e4","e8"]},"action":{"text":"The LEZ traffic signs F 117 and F 118 are placed under the decree of 16 May 2008; for a municipal LEZ whose signs must be placed on a regional road, the municipality's supplementary regulation goes through the approval procedure of art. 4 of that decree.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Where the signs of a LEZ introduced by the municipality under art. 3 § 2 must be placed on a regional road, art. 4 of the decree of 16 May 2008 always applies.","evidenceIds":["e2"]},{"text":"Under art. 4 of the decree of 16 May 2008, the municipal supplementary regulation on a regional road is submitted to the Flemish Government for approval, with the locations of the signs; the Government may approve, refuse, modify or replace it; it can enter into force only after approval, modification or replacement, and it is deemed approved if the Government has not decided within 60 days of notification.","evidenceIds":["e3","e4","e5","e12","e6","e7"]},{"text":"Under art. 7 of the decree of 16 May 2008, traffic signs are placed by the authority managing the road; by derogation the Flemish Government may, on its conditions, allow the municipality to place signs on provincial or regional roads.","evidenceIds":["e8","e10"]},{"text":"Under art. 10, first sentence, of the decree of 16 May 2008, the authority that placed the signs bears the cost of placing, maintaining and renewing them.","evidenceIds":["e11"]}],"timing":[{"text":"Government decision within 60 days of notification of the supplementary regulation, otherwise deemed approved.","evidenceIds":["e7"]},{"text":"Art. 3 of the LEZ decree in its version from 1 March 2016; arts. 4, 7 and 10 of the decree of 16 May 2008 in their versions from 5 April 2009 (Codex version dates).","evidenceIds":["e1","e2","e3","e8","e11","e9"]}],"quantities":[{"text":"60 days for the Government's decision.","evidenceIds":["e7"]}],"limitations":["Successors of lk-2fb046b9-1a83-4e02-8d54-e3c86deda756: lk-cda69a76-110c-42b2-aea0-e9dda4edbbfa (definition of a LEZ, art. 3 § 1), lk-810739b7-e49f-420a-9bc5-a24cfed73d81 (municipal power to introduce a LEZ, art. 3 § 2), lk-489bc03b-d974-4afb-b34e-cc17de8b0584 (Flemish Government sets the vehicles admitted without more and the cases of mandatory registration, art. 4 § 1), lk-83e530f3-243f-48c3-9289-1e1422f3aa2f (municipal ban or discouraging conditions for other vehicles, art. 4 § 2) and lk-824b16a0-dd6f-40d7-86a0-9ea56788966c (placing of the LEZ traffic signs, art. 3 § 3, with arts. 4, 7 and 10 of the decree of 16 May 2008).","Archived Codex Vlaanderen consolidation of the Flemish decree of 27 November 2015 on low-emission zones (source flemish-lez-decree-2015, SHA-256 fe615328…); the article versions quoted carry no end date in the copy. Whether they are still the versions in force on 25 December 2026, and any amendment after the copy was made, was not verified.","The decree of 16 May 2008 was read in its Codex copy (article versions from 5 April 2009) only for arts. 4, 7 and 10; art. 4 § 1 is subject to arts. 3 and 6 of that decree, which are not stated here. Its art. 8, on marking works and obstructions on the public road, is in the successors of lk-141dd9e1-aef5-4ddb-ae25-59cef321576c. The Highway Code (art. 71.2) was not read; the meaning of signs F 117 and F 118 (start and end of the zone) is an assumption from the general context, not from these quotations.","LR5 improvement 2026-12-25: split from the compound record lk-2fb046b9-1a83-4e02-8d54-e3c86deda756; this record states only the placing of the LEZ traffic signs (art. 3 § 3, both paragraphs) with arts. 4, 7 and 10, first sentence, of the decree of 16 May 2008, adding the approval procedure of art. 4 that art. 3 § 3, second paragraph, makes applicable on regional roads. Quotations re-read against the archived text.","LR5 improvement 2026-12-25: split into lk-f686d01b-8ead-433e-810c-5acfaa67ef99, lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17 and lk-4bb778cd-b951-495e-ab16-20117c1fab7d: the placing of the LEZ traffic signs under art. 3 § 3 of the LEZ decree with the approval procedure of art. 4 of the decree of 16 May 2008; who places traffic signs (art. 7 of that decree, all four paragraphs, with art. 9); and who bears their cost (art. 10, first sentence, with its second sentence as exception). The original text, which stated art. 7 without its second and third paragraphs, is kept for history and must not be used.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2fb046b9-1a83-4e02-8d54-e3c86deda756","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original: the placing of the LEZ traffic signs, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-01","evidenceIds":["e9","e1","e2"],"note":"Art. 9 of the Flemish Government decree of 26 February 2016 puts the LEZ decree of 27 November 2015 in force on 1 March 2016; the quoted article version dates from that day, with no later version in the archived copy. A given zone starts only with the regulation of its municipality. The quoted arts. 4, 7 and 10 of the decree of 16 May 2008 are older (5 April 2009)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"},"lifecycle":{"state":"SPLIT","reason":"Compound record joining the LEZ sign rule of art. 3 § 3 of the LEZ decree with the approval procedure of art. 4 of the decree of 16 May 2008, and two general traffic-sign rules of that decree with their own actors: who places traffic signs (art. 7) and who bears their cost (art. 10, first sentence). Original meaning and history are kept.","successorIds":["lk-f686d01b-8ead-433e-810c-5acfaa67ef99","lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17","lk-4bb778cd-b951-495e-ab16-20117c1fab7d"]}}
```

## lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005

- inputSha256: `856f1861dd912532e8edefea7dc3dac96bbaaffea8dca350d7d1ea30aa42e5af`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c7c14940e11209a1d52d2c93 (context), flemish-vlarem-ii-1995/p-156ccb088070e1dec37d9399 (cited), flemish-vlarem-ii-1995/p-74a4d3aa84c8c915f402644f (cited), flemish-environment-technical-update-decree-2011-12-23/p-7dbbf3ce0b9ecd5981b701fa (context), flemish-environment-technical-update-decree-2011-12-23/p-d26e332471a13b3e609ea527 (cited), flemish-environment-technical-update-decree-2011-12-23/p-b9850c6b2f1505754dca29ac (context), flemish-vlarem-ii-1995/p-9712dddff44da31f9cc06d2d (context), flemish-vlarem-ii-1995/p-52e8f9b1f51905cb82839580 (context), flemish-vlarem-ii-1995/p-223f92eec0889199f51e2058 (cited), flemish-vlarem-ii-1995/p-105ccf5a9f4bcbc61cf2fc22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005","kind":"obligation","title":"VLAREM II art. 5.53.6.2.8: stop groundwater extraction for aquifer thermal energy storage if reinjection is impossible","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-156ccb088070e1dec37d9399","versionStart":"2012-03-31","quote":"Als de herinjectie van het opgepompte grondwater, al dan niet tijdelijk, niet mogelijk is, wordt het oppompen van het grondwater stopgezet."},{"id":"e2","sourceId":"flemish-environment-technical-update-decree-2011-12-23","passageId":"p-d26e332471a13b3e609ea527","versionStart":"2012-03-31","quote":"Grondwaterwinningen voor thermische energieopslag in watervoerende lagen met inbegrip van terugpompingen"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-74a4d3aa84c8c915f402644f","versionStart":"2012-03-31","quote":"Voor inrichtingen die voor 1 januari 2012 vergund zijn, gelden de verplichtingen, vermeld in deze onderafdeling, vanaf 1 januari 2015."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-223f92eec0889199f51e2058","quote":"[Onderafdeling 5.53.6.2. (ing. BVR 19 januari 1999] [Grondwaterwinningen voor thermische energieopslag in watervoerende lagen met inbegrip van terugpompingen (verv. BVR 23 december 2011, art. 137, I: 31 maart 2012)]"}],"actor":{"text":"Operator of groundwater extraction for thermal energy storage in aquifers, including reinjection, within subsection 5.53.6.2.","evidenceIds":["e1","e2","e5"]},"action":{"text":"Stop pumping groundwater.","evidenceIds":["e1"]},"conditions":[{"text":"Extraction is within subsection 5.53.6.2 for thermal energy storage in aquifers, including reinjection.","evidenceIds":["e2","e5"]},{"text":"Reinjection of the extracted groundwater is impossible, even temporarily.","evidenceIds":["e1"]}],"timing":[{"text":"For installations permitted before 1 January 2012, the subsection's obligations applied from 1 January 2015.","evidenceIds":["e3"]}],"limitations":["Article 137 of the decree of 23 December 2011 explicitly gives subsection 5.53.6.2 the thermal-energy-storage scope. Article 5.53.6.2.8 and transitional article 5.53.6.2.10 are present in the dated 10 December 2026 consolidation. The decree of 21 June 2024 amends neighbouring articles 5.53.6.2.1–.3, .5–.7 and .9, not .8 or .10; its relevant changes apply from 8 April 2025.","Negative scenario: ordinary construction dewatering under subrubric 53.2 is not this aquifer thermal energy storage duty. No assertion about its separate reinjection or discharge obligations. Specific permit terms must be checked; no executable rule.","LR5 improvement 2026-12-25: the scope quotation of art. 5.53.6.1.1 (subrubric 53.2, ordinary dewatering for works) was removed as evidence because it concerns another subsection; the scope now rests on the heading of subsection 5.53.6.2 in the archived VLAREM II ('Grondwaterwinningen voor thermische energieopslag in watervoerende lagen met inbegrip van terugpompingen', replaced by art. 137 of the decree of 23 December 2011 from 31 March 2012) and on that art. 137."],"authorityType":"LEGISLATION","applicability":{"status":"VERIFIED","jurisdiction":"BE-VLG","actors":["Operator of aquifer thermal energy storage groundwater extraction"],"activities":["Thermal energy storage in aquifers, including reinjection"],"evidenceIds":["e1","e2","e5"],"limits":"Ordinary construction dewatering is regulated in separate subsection 5.53.6.1 under subrubric 53.2. Installation classification and individual permits still require verification."},"coverage":{"context":{"status":"PARTIAL","justification":"Amending act scope, separate dewatering subsection, transitional article and dated consolidated text read; full annex classification and permit conditions not assessed.","passageIds":["p-d26e332471a13b3e609ea527","p-156ccb088070e1dec37d9399","p-74a4d3aa84c8c915f402644f","p-284b0a5087c1acc8ee9a0d63","p-254961fb413c4461ed2d8e4b","p-63b61baedf5dbccb89b483dc"]}}}
```

## lk-c13acc08-3737-4e12-88ab-5babd6f4b188

- inputSha256: `4c5fdc3d8131a06e57af93133aacf048d273b5b3dcec0eb3000a55c8de593ce8`
- dependencyDigests: `{"lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b": "54d1bdf10703a9626803fcbdda66a12286f371e31bb80510330a3b2938b7b230"}`
- passages: flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (context), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarel-2010/p-adf5222c998169ea3903e6c8 (cited), flemish-vlarel-2010/p-0783415fc995ea87fa41d188 (context), flemish-vlarel-2010/p-8cf2fac7aba6445c6e654217 (context), flemish-vlarel-2010/p-ae87c213ab2f86a7df251f40 (cited), flemish-vlarel-2010/p-62eea6bc0b13542b0a4da616 (context), flemish-vlarel-2010/p-418a79f396dce43d026840f9 (context), flemish-vlarel-2010/p-14aee1e494f1d917ca142080 (cited), flemish-vlarel-2010/p-e9fe6adf8511efc897f52738 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-0927fee846853838b956c29c (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-c53f779b0b9e2a8d918c1732 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-32b420f7b5b707b8080665b4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c13acc08-3737-4e12-88ab-5babd6f4b188","kind":"obligation","title":"VLAREM II art. 6.9.1.1, first paragraph, second sentence (chapter 6.9, non-classified groundwater extractions and borings, version from 6 October 2024): from 1 January 2015 carrying out a boring, constructing or changing the well construction of a groundwater extraction or the construction in a borehole, and taking a groundwater extraction or boring out of service may only be done by a drilling company recognised under VLAREL for the discipline of its art. 6, 7°, a), unless the activity is excluded from that discipline's scope (VLAREL excludes borings under the Soil Decree and its implementing decrees, foundation borings, drainages, hand borings and horizontal borings in so far as these are not subject to a permit)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"ART. 6.9.1.1. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-adf5222c998169ea3903e6c8","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-ae87c213ab2f86a7df251f40","versionStart":"2027-01-01","quote":"a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :"},{"id":"e7","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-c53f779b0b9e2a8d918c1732","versionStart":"2024-10-06","quote":"1° de zinsnede “, met uitzondering van grondwaterwinningen voor handpompen,” wordt telkens opgeheven;"},{"id":"e8","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-c53f779b0b9e2a8d918c1732","versionStart":"2024-10-06","quote":"2° de zinsnede “Het aanleggen, wijzigen, verbouwen en buiten dienst stellen van een grondwaterwinning en het uitvoeren en buiten dienst stellen van een boring” wordt vervangen door de zinsnede “Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring”;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen."}],"actor":{"text":"Whoever has a boring carried out, a well or borehole construction built or changed, or a groundwater extraction or boring taken out of service, for a non-classified groundwater extraction or boring (chapter 6.9); the work itself may only be done by a drilling company recognised under VLAREL. The sentence does not name who must ensure this.","evidenceIds":["e2","e3"]},"action":{"text":"Has these works carried out only by a drilling company recognised under VLAREL for the relevant discipline of VLAREL art. 6, 7°, a).","evidenceIds":["e2"]},"conditions":[{"text":"Applies within chapter 6.9 of VLAREM II, which covers non-classified discharges into groundwater, groundwater extraction and borings (art. 6.9.0.1).","evidenceIds":["e3"]}],"exceptions":[{"text":"Does not apply to an activity excluded from the scope of a drilling company under VLAREL art. 6, 7°, a). In the archived VLAREL (art. 6, first paragraph, 7°, a), version from 11 December 2026 to 31 December 2026; the versions from 1 January 2026 to 10 December 2026 and from 1 January 2027 have the same wording) these are borings carried out under the Soil Decree (Bodemdecreet) and its implementing decrees, foundation borings, drainages, hand borings and horizontal borings in so far as these are not subject to a permit ('voor zover die niet vergunningsplichtig zijn').","evidenceIds":["e2","e4","e5","e6"]}],"timing":[{"text":"From 1 January 2015; article version from 6 October 2024.","evidenceIds":["e1","e2"]},{"text":"Before 6 October 2024 the sentence excluded groundwater extractions for hand pumps ('met uitzondering van grondwaterwinningen voor handpompen') and described the works as constructing, changing, rebuilding and taking out of service a groundwater extraction and carrying out and taking out of service a boring; art. 48, 1° and 2°, of the decree of the Flemish Government of 21 June 2024 removed that exclusion and replaced that wording from 6 October 2024. For groundwater extractions for hand pumps the requirement therefore applies only from 6 October 2024. The third paragraph of art. 6.9.1.1 (application from 1 July 2025 for hand pumps) concerns the second paragraph (prior notice to the supervisor), not this sentence.","evidenceIds":["e7","e8","e9"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 6.9.1.1 in its version from 6 October 2024 and art. 6.9.0.1 in its version from 5 March 2010, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists the same open-ended versions with the same wording of art. 6.9.1.1. The authentic Belgian Official Gazette text was not checked.","VLAREL art. 6, 7°, a) was read in the archived Codex Vlaanderen consolidation (flemish-vlarel-2010, SHA-256 a93b4ad3…) in its versions from 1 January 2026 to 10 December 2026, from 11 December 2026 to 31 December 2026 and from 1 January 2027; earlier VLAREL versions are not archived, so which activities were excluded before 1 January 2026 stays unknown. Whether 'voor zover die niet vergunningsplichtig zijn' qualifies only horizontal borings or every listed category is not stated, and the archived VLAREL text uses the terms foundation boring, drainage and hand boring only in this provision, without defining them. The disciplines themselves are recorded in lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b. The code of good practice of the same paragraph is in lk-1eae5233-c357-4937-8091-eec7f4db8996 and the prior notice of the supervisor in lk-58cb5d44-4bb7-4ade-bb1b-2645a3ea62a8.","LR5 improvement 2026-12-25: split from the compound record lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f; this record states the second sentence of art. 6.9.1.1, first paragraph (recognised drilling company from 1 January 2015, with its exclusion). Quotations re-checked against the archived text.","LR5 improvement 2026-12-25: stated the VLAREL art. 6, 7°, a) exclusions in the exception (with DEPENDS_ON lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b) and added the wording before 6 October 2024 (hand-pump exclusion removed by art. 48 of the decree of 21 June 2024) to the timing. Quotations re-checked against the archived texts.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f","evidenceIds":["e2"],"note":"Atomic successor: art. 6.9.1.1, first paragraph, second sentence (recognised drilling company)."},{"type":"DEPENDS_ON","target":"lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b","evidenceIds":["e2","e4"],"note":"The exception refers to the scope of the drilling-company disciplines of VLAREL art. 6, 7°, a), recorded in that record."}]}
```

## lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17

- inputSha256: `ef8ce26e218db7f8d35bcf62e71cc8d685207b1b1a9a5c53f56e735354fcd401`
- dependencyDigests: `{}`
- passages: flemish-supplementary-traffic-regulations-decree-2008-05-16/p-39c0b730522ee33b08f67242 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-c4b5c293552bad510c250e43 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-acdcc323c1d8e63d83885564 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-3125e58fabc409bc9d5139c9 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-028d9b04174da38322faa5a4 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-44f7e9e233a6a0c33e63aefc (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-7e9fd63c04d80dd7c2e7af45 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-3e6ec4fb0300b26c5ccc4b00 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-0c226cbc231005e4f753bca8 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-012c9649bf4573273f082f6c (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-5566286e9ed06aec86bcb6e1 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-7e457991cce9dea11f8d2e0c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17","kind":"obligation","title":"Flemish decree of 16 May 2008 on supplementary traffic regulations and the placing and cost of traffic signs, art. 7, with art. 9 (Codex Vlaanderen, article versions from 5 April 2009): traffic signs are placed by the authority managing the road; at a junction of roads of different road authorities by the highest authority managing one or more of those roads; on the forest and nature roads of art. 6 by the Flemish Region; by derogation the Flemish Government may, on its conditions, allow the municipality to place signs on provincial or regional roads or the roads of art. 6, first paragraph; signs on level crossings with railways are placed at the crossing by the railway operator","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-c4b5c293552bad510c250e43","versionId":"1108481","versionStart":"2009-04-05","quote":"De verkeerstekens worden geplaatst door de overheid die het beheer over de weg heeft."},{"id":"e2","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-c4b5c293552bad510c250e43","versionId":"1108481","versionStart":"2009-04-05","quote":"Verkeerstekens op een kruispunt waar wegen van verschillende wegbeheerders samenkomen, worden evenwel geplaatst door de hoogste overheid die één of meer van de samenkomende wegen beheert."},{"id":"e3","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-c4b5c293552bad510c250e43","versionId":"1108481","versionStart":"2009-04-05","quote":"Verkeerstekens die betrekking hebben op de in artikel 6 van dit decreet bedoelde wegen worden door het Vlaamse Gewest geplaatst."},{"id":"e4","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-c4b5c293552bad510c250e43","versionId":"1108481","versionStart":"2009-04-05","quote":"In afwijking van de vorige leden, kan de Vlaamse Regering onder de door haar gestelde voorwaarden de gemeente eveneens toelaten verkeerstekens te plaatsen op provincie- of gewestwegen of de in artikel 6, eerste lid, van dit decreet bedoelde wegen."},{"id":"e5","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-39c0b730522ee33b08f67242","versionId":"1108480","versionStart":"2009-04-05","quote":"De Vlaamse Regering stelt de aanvullende reglementen vast die betrekking hebben op voor het openbaar verkeer openstaande wegen in de domeinbossen en de bosreservaten zoals bedoeld in het bosdecreet van 13 juni 1990, en in de natuurreservaten, het VEN of onderdelen ervan en de speciale beschermingszones of onderdelen ervan zoals bedoeld in het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu."},{"id":"e6","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-028d9b04174da38322faa5a4","versionId":"1108483","versionStart":"2009-04-05","quote":"Overeenkomstig artikel 15 van de gecoördineerde wetten van 16 maart 1968 betreffende de politie over het wegverkeer worden de verkeerstekens met betrekking tot overwegen en kruisingen met spoorwegen ter hoogte van deze overwegen en kruisingen geplaatst door de exploitant van de spoorweg."},{"id":"e7","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-028d9b04174da38322faa5a4","versionId":"1108483","versionStart":"2009-04-05","quote":"Op een afstand van deze overwegen en kruisingen, worden deze verkeerstekens geplaatst door de overheid die het beheer over de weg heeft."},{"id":"e8","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-3e6ec4fb0300b26c5ccc4b00","versionId":"1108476","versionStart":"2009-04-05","quote":"5° plaatsing : het plaatsen of wegnemen van verkeerstekens."},{"id":"e9","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-7e9fd63c04d80dd7c2e7af45","versionId":"1108475","versionStart":"2009-04-05","quote":"Dit decreet regelt een gewestaangelegenheid."},{"id":"e10","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-5566286e9ed06aec86bcb6e1","versionId":"1108489","versionStart":"2009-04-05","quote":"De Vlaamse Regering bepaalt de datum waarop dit decreet in werking treedt."}],"actor":{"text":"The authority managing the road in the Flemish Region (at a junction of roads of different road authorities, the highest of the authorities managing them; for the roads of art. 6, the Flemish Region).","evidenceIds":["e1","e2","e3","e9"]},"action":{"text":"Places the traffic signs on the road it manages.","evidenceIds":["e1"]},"conditions":[{"text":"At a junction where roads of different road authorities meet, the signs are placed by the highest authority managing one or more of the meeting roads.","evidenceIds":["e2"]},{"text":"Signs relating to the roads of art. 6 (roads open to public traffic in state forests and forest reserves under the forest decree of 13 June 1990, and in nature reserves, the VEN or parts of it and special protection zones or parts of them under the decree of 21 October 1997) are placed by the Flemish Region.","evidenceIds":["e3","e5"]}],"exceptions":[{"text":"By derogation from the previous paragraphs of art. 7, the Flemish Government may, under conditions it sets, also allow the municipality to place traffic signs on provincial or regional roads or on the roads of art. 6, first paragraph.","evidenceIds":["e4"]},{"text":"Under art. 9, in accordance with art. 15 of the coordinated laws of 16 March 1968 on road traffic police, traffic signs relating to level crossings and crossings with railways are placed at those crossings by the railway operator; at a distance from them they are placed by the authority managing the road.","evidenceIds":["e6","e7"]}],"timing":[{"text":"The decree entered into force on a date set by the Flemish Government (art. 15); the Codex document note gives 5 April 2009, and the quoted Codex article versions start on 5 April 2009.","evidenceIds":["e10"]}],"limitations":["Quoted from the Codex Vlaanderen copy of the Flemish decree of 16 May 2008 on supplementary traffic regulations and the placing and cost of traffic signs (source flemish-supplementary-traffic-regulations-decree-2008-05-16); the version dates are Codex's article-version dates and the quoted versions carry no end date in the copy. The Codex document note says the decree entered into force on 5 April 2009 (decree of the Flemish Government of 23 January 2009, art. 7); that implementing decree and the Belgian Official Gazette were not read. Whether the quoted versions are still in force on 25 December 2026, and any amendment after the copy was made, was not verified.","Art. 2, 5°, defines 'plaatsing' as placing or removing traffic signs; art. 7 uses the verb 'plaatsen', and whether the definition also makes the same authority responsible for removing signs is not settled by the quoted text. The conditions the Flemish Government sets for a municipality under the derogation are not in this decree and were not read. Art. 15 of the coordinated laws of 16 March 1968, to which art. 9 refers, was not read.","Who bears the cost of placing, maintaining and renewing traffic signs (art. 10, first sentence) is in lk-4bb778cd-b951-495e-ab16-20117c1fab7d; the marking of obstructions and works on the public road (art. 8) is in lk-b953ad9e-298a-4af9-aa90-5ae2df761bb6 and lk-82141ab7-c789-40fe-95bd-a9bcd96db281. For LEZ signs, art. 3 § 3 of the Flemish LEZ decree of 27 November 2015 refers to this decree (lk-f686d01b-8ead-433e-810c-5acfaa67ef99).","LR5 improvement 2026-12-25: split from lk-824b16a0-dd6f-40d7-86a0-9ea56788966c; this record states only who places traffic signs under art. 7 (all four paragraphs) of the decree of 16 May 2008, with the level-crossing rule of art. 9 as an exception. Quotations re-read against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-824b16a0-dd6f-40d7-86a0-9ea56788966c","evidenceIds":["e1","e4"],"note":"Atomic successor of the compound original: who places traffic signs (art. 7 of the decree of 16 May 2008), from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-04-05","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"],"note":"Start of the archived Codex Vlaanderen version of Art. 7, Art. 6, Art. 9, Art. 2, Art. 1 and Art. 15, the latest version start among the quoted passages; the decree's entry into force is set by the Flemish Government (art. 15) and the Codex document note gives 5 April 2009. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-df5211b6-97bf-4147-a795-cc1bc9e62d13

- inputSha256: `a10d61e21ddc10196e772345f5f067f08f272f46f2e132bc8d13a8515321fea5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-48bcf63153999706b79182ab (context), flemish-vlarem-ii-1995/p-df5211b697bf0147f795cc1b (cited), flemish-vlarem-ii-1995/p-d0738024aea3cd3244d4e5b0 (context), flemish-vlarem-ii-1995/p-e0aef514b6026299a0c0026b (context), flemish-vlarem-ii-1995/p-5af6cfb3d03e79ae17c7e034 (cited), flemish-vlarem-ii-1995/p-303e22ebaae68b0d9f36b0b8 (context), flemish-vlarem-ii-1995/p-e4626697a2ee015858ba56d8 (context), flemish-vlarem-ii-1995/p-5bacef40823507a6c9b93887 (cited), flemish-vlarem-ii-1995/p-ed1410d7f6ed6f3704c159e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df5211b6-97bf-4147-a795-cc1bc9e62d13","kind":"obligation","title":"VLAREM II art. 5.41.1.5 § 2 (chapter 5.41 Textile, installations of rubric 41, version from 1 March 2009): substances to be replaced as far as possible: alkylphenol ethoxylates, mineral oils containing PAHs, sodium hypochlorite for bleaching (except for high whiteness requirements and sensitive fabrics (acrylic)), cadmium-containing pigments and chlorinated carriers","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df5211b697bf0147f795cc1b","versionStart":"2009-03-01","quote":"§ 2. Onderstaande stoffen/stofgroepen dienen maximaal te worden vervangen :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df5211b697bf0147f795cc1b","versionStart":"2009-03-01","quote":"1° alkylfenolethoxilaten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df5211b697bf0147f795cc1b","versionStart":"2009-03-01","quote":"2° PAK houdende minerale oliën."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df5211b697bf0147f795cc1b","versionStart":"2009-03-01","quote":"3° natriumhypochloriet voor bleektoepassingen, met uitzondering voor hoge witheidseisen en gevoelige weefsels (acryl)."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df5211b697bf0147f795cc1b","versionStart":"2009-03-01","quote":"4° cadmium houdende pigmenten."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df5211b697bf0147f795cc1b","versionStart":"2009-03-01","quote":"5° chloorhoudende carriers : vb. 1,2 dichloorbenzeen; 1,2,4 trichloorbenzeen; dichloortolueen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5af6cfb3d03e79ae17c7e034","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 41 van de indelingslijst."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5bacef40823507a6c9b93887","quote":"HOOFDSTUK 5.41. TEXTIEL"}],"actor":{"text":"Textile installation of rubric 41 of the classification list (chapter 5.41, art. 5.41.1.1). The paragraph is worded passively and does not name the responsible person.","evidenceIds":["e1","e7","e8"]},"action":{"text":"Substitute the enumerated substance groups to the maximum extent.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Applies only to installations of rubric 41 of the classification list (chapter 5.41 Textile, art. 5.41.1.1).","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"Sodium hypochlorite bleaching exception for high whiteness requirements and sensitive acrylic fabrics.","evidenceIds":["e4"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 5.41.1.5 in its version from 1 March 2009, without end date; the archived copy gives no version date for art. 5.41.1.1 ('vanaf' left blank). The authentic Belgian Official Gazette text, rubric 41 of the classification list and permit conditions were not checked. 'Maximaal te worden vervangen' sets no measurable target or deadline in the text. Paragraphs 1, 3 and 4 of art. 5.41.1.5 are not stated here.","LR5 improvement 2026-12-25: the textile scope of chapter 5.41 (art. 5.41.1.1, rubric 41) was added to the title, actor and a condition with quotations (e7, e8); the sodium hypochlorite exception now cites only the quotation that states it (e4).","Draft research reading, not legal advice and no executable rule. Empty arrays do not establish absence."]}
```

## lk-df66a17f-420f-443e-bc04-79dfb8d51c13

- inputSha256: `dc2c67db5943d4600621f277a5f824fb1b8c0fac829fecb0e7051d12aa41c483`
- dependencyDigests: `{"lk-9c6ff593-9532-43fa-ae55-42384157b4a2": "ce69c14a0f1e210fe80ee43c8e7ea4f41578e6a1b65cc0e159beffd873dafe5f"}`
- passages: flemish-vlarem-ii-1995/p-4ade900fb6d850442a939c75 (context), flemish-vlarem-ii-1995/p-df66a17f420f743e8c0479df (cited), flemish-vlarem-ii-1995/p-c939918421ef9bebe9b391cb (context), flemish-vlarem-ii-1995/p-2c111cac6e1e3029a928caa6 (context), flemish-vlarem-ii-1995/p-846c3900c21a9f6d733b184f (cited), flemish-vlarem-ii-1995/p-1d8bb8aff95040868def4c6d (context), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (context), flemish-vlarem-ii-1995/p-1bcdcfa8f9540ed1c51d8c0a (context), flemish-vlarem-ii-1995/p-ffb9c4dff1b9b58a38210178 (cited), flemish-vlarem-ii-1995/p-19f2b75eebb667781f6db77d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df66a17f-420f-443e-bc04-79dfb8d51c13","kind":"exception","title":"VLAREM II art. 4.2.8.1.2 (chapter 4.2, section 4.2.8, subsection 4.2.8.1, version from 1 August 2008): in a municipality whose municipal zoning plan is definitively adopted, a discharge of household wastewater of rubric 3.2 in the outlying area to be optimised individually or collectively may, in application of art. 4.2.1.3, go into an artificial rainwater drain where the public road has no public sewer and lawful discharge into a nearby watercourse is not possible, under the same conditions as art. 4.2.8.1.1","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df66a17f420f743e8c0479df","versionStart":"2008-08-01","quote":"Wanneer de openbare weg niet van openbare riolering is voorzien en het bovendien niet mogelijk blijkt het afvalwater overeenkomstig de wetten en reglementen, in een naburige waterloop te lozen, is de lozing van huishoudelijk afvalwater in een kunstmatige afvoerweg voor hemelwater in toepassing van artikel 4.2.1.3 toegelaten onder dezelfde voorwaarden als deze van artikel 4.2.8.1.1."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-846c3900c21a9f6d733b184f","quote":"Afdeling 4.2.8. Lozing van huishoudelijk afvalwater in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-846c3900c21a9f6d733b184f","quote":"Subafdeling 4.2.8.1. [Lozing van huishoudelijk afvalwater in het individueel te optimaliseren buitengebied of het collectief te optimaliseren buitengebied (verv. BVR 20 november 2009, art. 9)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffb9c4dff1b9b58a38210178","versionStart":"2019-10-01","quote":"§ 1. In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, luiden de algemene voorwaarden voor de lozing van huishoudelijk afvalwater gelegen in het individueel te optimaliseren buitengebied of het collectief te optimaliseren buitengebied als volgt :"}],"actor":{"text":"Whoever discharges household wastewater of rubric 3.2 within chapter 4.2 (art. 4.2.1.1); the article is worded impersonally and names no addressee. Household wastewater from dwellings and other household wastewater of at most 600 m3 per year are governed by part 6, not by this article.","evidenceIds":["e1","e4","e5","e6"]},"action":{"text":"May discharge the household wastewater into an artificial rainwater drain, in application of art. 4.2.1.3, under the same conditions as those of art. 4.2.8.1.1.","evidenceIds":["e1"]},"conditions":[{"text":"The public road has no public sewer and discharging the wastewater into a nearby watercourse in accordance with the laws and regulations proves not possible.","evidenceIds":["e1"]},{"text":"The municipality's municipal zoning plan is definitively adopted (section 4.2.8).","evidenceIds":["e2"]},{"text":"The discharge lies in the outlying area to be optimised individually or collectively (subsection 4.2.8.1).","evidenceIds":["e3"]},{"text":"The discharge meets the conditions of art. 4.2.8.1.1 (general discharge conditions for household wastewater in those outlying areas, § 1).","evidenceIds":["e1","e7"]},{"text":"Chapter 4.2 covers household wastewater as referred to in rubric 3.2; the conditions for household wastewater from dwellings, and for other household wastewater with a flow of at most 600 m3 per year, each with any associated treatment installation, are in part 6 (art. 4.2.1.1).","evidenceIds":["e4","e5","e6"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 4.2.8.1.2 in its version from 1 August 2008, art. 4.2.8.1.1 from 1 October 2019 and art. 4.2.1.1 from 8 April 2025, all without end date; the section headings carry no version date. The authentic Belgian Official Gazette text was not checked.","The prohibition of art. 4.2.1.3 § 3 that applies where the public road does have a public sewer is stated in lk-5810ea80-dd8b-4706-9f5c-aefabad0bcca. The part 6 rules for household wastewater from dwellings and small discharges, the municipal zoning plans and the boundaries of the outlying areas were not read; whether a site lies in such an area is not concluded here. Whether 'dezelfde voorwaarden als deze van artikel 4.2.8.1.1' also includes the deemed-compliance rules of art. 4.2.8.1.1 §§ 2-4 is not stated in the text and stays open.","LR5 improvement 2026-12-25: the scope of section 4.2.8 (definitive zoning plan) and subsection 4.2.8.1 (outlying area to be optimised individually or collectively) and the chapter 4.2 scope of art. 4.2.1.1 (rubric 3.2, with dwellings and discharges up to 600 m3 per year left to part 6) were added to the title, actor and conditions with quotations; a DEPENDS_ON link to the record stating art. 4.2.8.1.1 was added.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of exceptions or deadlines."],"relationships":[{"type":"DEPENDS_ON","target":"lk-9c6ff593-9532-43fa-ae55-42384157b4a2","evidenceIds":["e1","e7"],"note":"Art. 4.2.8.1.2 permits the discharge under the same conditions as art. 4.2.8.1.1, whose general conditions (§ 1) are stated in the target."}]}
```

## lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21

- inputSha256: `86bdd81dd959e37dcbc11dfd38042cbeb4a38deef78d9f08ccd2bd05d9ab9c86`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8de5ce5db15598241ea54e7e (context), flemish-vlarem-ii-1995/p-e8d1f4c179641346b27c22a1 (cited), flemish-vlarem-ii-1995/p-d72ab8a6af570589a25fd358 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-1995/p-64355c1237098c156a1d4786 (context), flemish-vlarem-ii-1995/p-193d6f52d441ab3732c3f8d4 (cited), flemish-vlarem-ii-1995/p-a9d07c8c51cab214f2b9eaf6 (context), flemish-vlarem-ii-1995/p-bf6830a23512227aff866b4e (context), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (cited), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21","kind":"threshold","title":"VLAREM II art. 6.5.3.2 (chapter 6.5, private heating-oil storage installations with a tank under 5,000 kg serving a building used mainly as a dwelling; section 6.5.3, underground tanks; version from 1 March 2009): the backfill around the tank is inert material that does not risk damaging or attacking the tank, its coating or the pit, with particular attention to possible corrosion of metal tanks, and is sufficiently permeable to the fuel: at most 15 % of the dry mass of the sieve sample passes a 1.25 mm mesh sieve","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8d1f4c179641346b27c22a1","versionStart":"2009-03-01","quote":"De aanvulling rond de houder dient te gebeuren met inert materiaal dat geen gevaar oplevert voor beschadiging of aantasting van de houder, zijn bekleding en de groeve. Bij metalen houders dient bijzondere aandacht besteed aan de mogelijke corrosie. Het aanvullingsmateriaal moet voldoende doorlatend zijn t.o.v. de brandstof, hiervoor mag de doorval van het zeefmonster door een zeef met maaswijdte 1,25 mm niet meer bedragen dan 15 % van zijn droge massa."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-193d6f52d441ab3732c3f8d4","quote":"Afdeling 6.5.3. Bepalingen voor opslaginstallaties met ondergrondse houders"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels."}],"actor":{"text":"Whoever backfills around an underground tank of a private heating-oil storage installation within chapter 6.5 (section 6.5.3); the article is worded impersonally and names no addressee.","evidenceIds":["e1","e2","e4"]},"action":{"text":"Use inert, non-damaging, fuel-permeable backfill and pay particular attention to corrosion for metal tanks.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 6.5 applies to private storage installations whose heating-oil tank holds less than 5,000 kg, serving the heating of a building used mainly as a dwelling (art. 6.5.1.1).","evidenceIds":["e2","e3"]},{"text":"Art. 6.5.3.2 is in section 6.5.3, provisions for storage installations with underground tanks.","evidenceIds":["e4"]}],"exceptions":[{"text":"Existing tanks, i.e. tanks first filled before 1 August 1995: without prejudice to the chapter's other provisions, its prohibition and/or distance rules and its construction and installation methods do not apply to them; a tank that replaces an existing tank must meet the chapter's rules except the prohibition and/or distance rules (art. 6.5.7.1, stated in lk-48513488-4ec0-419b-862a-f3289e0ec0b7).","evidenceIds":["e5","e6","e7"]}],"quantities":[{"text":"No more than 15% of dry sample mass passes a sieve with 1.25 mm mesh.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 6.5.3.2 in its version from 1 March 2009, and arts. 6.5.1.1 and 6.5.7.1 in their versions from 1 January 2025, all without end date; the section heading carries no version date. The authentic Belgian Official Gazette text, the codes of good practice and annex 5.17.2 referred to in art. 6.5.1.1 were not checked. The text does not say expressly whether the backfill rule counts as an 'installatiewijze' within the art. 6.5.7.1 exemption; that classification is left open.","LR5 improvement 2026-12-25: the chapter 6.5 scope (art. 6.5.1.1: private installations, tank under 5,000 kg, building used mainly as a dwelling) and the section 6.5.3 limitation to underground tanks were added to the title, actor and conditions, and the existing-tank exemption of art. 6.5.7.1 was added as an exception, with quotations.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of other conditions or deadlines."]}
```

## lk-f686d01b-8ead-433e-810c-5acfaa67ef99

- inputSha256: `97c1c4bcf0dfb01b27626331f5375c50294881fbc557e4f6955762faf8a3784e`
- dependencyDigests: `{}`
- passages: flemish-lez-decree-2015/p-223bde785245491726227446 (context), flemish-lez-decree-2015/p-b393dce7e28eb2b98af31678 (cited), flemish-lez-decree-2015/p-d3541c15746e7eaee55773c6 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-0c226cbc231005e4f753bca8 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-5736b664188779a284f8df12 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-3125e58fabc409bc9d5139c9 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-39c0b730522ee33b08f67242 (context), flemish-lez-government-decree-2016/p-7ec2adc337ffd1ad0a236fe7 (context), flemish-lez-government-decree-2016/p-73690381e41ae8e949c5f69c (cited), flemish-lez-government-decree-2016/p-f8a1c6741efd42183cf353ef (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-0c3ae8d803aed96d20c5818e (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-cecddfd43c81650a198d7d23 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-260a894d4980a7ce4f3d8579 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f686d01b-8ead-433e-810c-5acfaa67ef99","kind":"obligation","title":"Flemish LEZ decree of 27 November 2015, art. 3 § 3 (version from 1 March 2016), with art. 4 of the decree of 16 May 2008 (version from 5 April 2009): the LEZ traffic signs F 117 and F 118 are placed under the decree of 16 May 2008; where the signs of a municipal LEZ must be placed on a regional road, art. 4 of that decree always applies, so the municipality's supplementary regulation is submitted to the Flemish Government with the sign locations, the Government may approve, refuse, modify or replace it, and it enters into force only after approval, modification or replacement or after 60 days from notification without decision","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-decree-2015","passageId":"p-b393dce7e28eb2b98af31678","versionId":"1278502","versionStart":"2016-03-01","quote":"Het plaatsen van de verkeersborden betreffende de LEZ, meer bepaald de verkeersborden F 117 en F 118, vermeld in artikel 71.2 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, gebeurt conform de bepalingen van het decreet van 16 mei 2008 betreffende de aanvullende reglementen op het wegverkeer en de plaatsing en bekostiging van de verkeerstekens."},{"id":"e2","sourceId":"flemish-lez-decree-2015","passageId":"p-b393dce7e28eb2b98af31678","versionId":"1278502","versionStart":"2016-03-01","quote":"Als de verkeersborden betreffende de LEZ die ingevoerd werd door de gemeente overeenkomstig paragraaf 2 geplaatst moeten worden op een gewestweg, is artikel 4 van het voormelde decreet altijd van toepassing."},{"id":"e3","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-5736b664188779a284f8df12","versionId":"1108478","versionStart":"2009-04-05","quote":"§ 1. Onverminderd artikel 3 en onder voorbehoud van artikel 6, kan de gemeente aanvullende reglementen vaststellen op de gewest- en provinciewegen die zich op haar grondgebied bevinden, met uitzondering van de autosnelwegen."},{"id":"e4","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-3125e58fabc409bc9d5139c9","versionId":"1108478","versionStart":"2009-04-05","quote":"§ 2. Het aanvullend reglement, vermeld in § 1, wordt ter goedkeuring voorgelegd aan de Vlaamse Regering."},{"id":"e5","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-3125e58fabc409bc9d5139c9","versionId":"1108478","versionStart":"2009-04-05","quote":"De gemeente vermeldt bij haar goedkeuringsaanvraag de locaties waar ze de verkeersborden ter uitvoering van het aanvullend reglement plaatst."},{"id":"e12","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-3125e58fabc409bc9d5139c9","versionId":"1108478","versionStart":"2009-04-05","quote":"De Vlaamse Regering kan het aanvullend reglement :"},{"id":"e6","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-3125e58fabc409bc9d5139c9","versionId":"1108478","versionStart":"2009-04-05","quote":"Het aanvullend reglement kan pas in werking treden nadat de Vlaamse Regering een beslissing genomen heeft als vermeld in het derde lid, 1°, 3° of 4°."},{"id":"e7","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-3125e58fabc409bc9d5139c9","versionId":"1108478","versionStart":"2009-04-05","quote":"Als de Vlaamse Regering binnen een termijn van 60 dagen vanaf de kennisgeving van het aanvullend reglement niet heeft beslist, wordt het aanvullend reglement geacht te zijn goedgekeurd."},{"id":"e9","sourceId":"flemish-lez-government-decree-2016","passageId":"p-73690381e41ae8e949c5f69c","versionId":"1286759","versionStart":"2016-03-01","quote":"De volgende regelgevende teksten treden in werking op 1 maart 2016:\n1° het decreet van 27 november 2015;"},{"id":"e13","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-cecddfd43c81650a198d7d23","versionId":"1108486","versionStart":"2009-04-05","quote":"Ten aanzien van de geadresseerde worden de termijnen die beginnen te lopen vanaf de kennisgeving met een aangetekende of gewone brief, berekend vanaf de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst."}],"actor":{"text":"The municipality that introduces a LEZ and whose LEZ traffic signs must be placed on a regional road (submits its supplementary regulation), and the Flemish Government (decides on it).","evidenceIds":["e2","e4","e12"]},"action":{"text":"The LEZ traffic signs F 117 and F 118 are placed under the decree of 16 May 2008; for a municipal LEZ whose signs must be placed on a regional road, the municipality's supplementary regulation goes through the approval procedure of art. 4 of that decree.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Where the signs of a LEZ introduced by the municipality under art. 3 § 2 must be placed on a regional road, art. 4 of the decree of 16 May 2008 always applies.","evidenceIds":["e2"]},{"text":"Under art. 4 of the decree of 16 May 2008, the municipal supplementary regulation on a regional road is submitted to the Flemish Government for approval, with the locations where the municipality places the signs; the Government may approve, refuse, modify or replace it; it can enter into force only after approval, modification or replacement, and it is deemed approved if the Government has not decided within 60 days of notification.","evidenceIds":["e3","e4","e5","e12","e6","e7"]}],"timing":[{"text":"Government decision within 60 days of notification of the supplementary regulation, otherwise deemed approved. Where notification is by registered or ordinary letter, art. 12 of the decree of 16 May 2008 counts terms that run from notification, for the addressee, from the third working day after the day the letter was handed to the postal services, unless the addressee proves otherwise.","evidenceIds":["e7","e13"]},{"text":"Art. 3 of the LEZ decree in its version from 1 March 2016; arts. 4 and 12 of the decree of 16 May 2008 in their versions from 5 April 2009 (Codex version dates).","evidenceIds":["e1","e2","e3","e13","e9"]}],"quantities":[{"text":"60 days for the Government's decision.","evidenceIds":["e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish decree of 27 November 2015 on low-emission zones (source flemish-lez-decree-2015, SHA-256 fe615328…); the article versions quoted carry no end date in the copy. Whether they are still the versions in force on 25 December 2026, and any amendment after the copy was made, was not verified.","The decree of 16 May 2008 was read in its Codex copy (article versions from 5 April 2009, no end date in the copy); art. 4 § 1 is subject to arts. 3 and 6 of that decree, which are not stated here. Who places the traffic signs (art. 7) is in lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17 and who bears their cost (art. 10, first sentence) in lk-4bb778cd-b951-495e-ab16-20117c1fab7d. The Highway Code (art. 71.2), which lays down signs F 117 and F 118, was not read; art. 3 of the archived Ghent LEZ regulation (source ghent-lez-regulation-2026) describes F117 and F118 as the signs that mark the start and end of the low-emission zone, which is a municipal text, not the Highway Code.","LR5 improvement 2026-12-25: split from lk-824b16a0-dd6f-40d7-86a0-9ea56788966c; this record states only the placing of the LEZ traffic signs (art. 3 § 3, both paragraphs) with the approval procedure of art. 4 of the decree of 16 May 2008 that art. 3 § 3, second paragraph, makes applicable on regional roads, and adds art. 12 of that decree on how a term from notification by letter is counted. Arts. 7 and 10, first sentence, of that decree are general rules on all traffic signs with their own actors and are stated in separate records. Quotations re-read against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-824b16a0-dd6f-40d7-86a0-9ea56788966c","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original: the placing of the LEZ traffic signs under art. 3 § 3 with the art. 4 approval procedure, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-01","evidenceIds":["e9","e1","e2"],"note":"Art. 9 of the Flemish Government decree of 26 February 2016 puts the LEZ decree of 27 November 2015 in force on 1 March 2016; the quoted article version dates from that day, with no later version in the archived copy. A given zone starts only with the regulation of its municipality. The quoted arts. 4 and 12 of the decree of 16 May 2008 are older (5 April 2009)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-accessibility-decree-2009 p-90f8705c877880c34acf2e13 (context by lk-2dffccb9-02ac-4e59-8bfc-46670e4b1c60)

```text
Artikel 10. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 9.
Inhoud
```

### flemish-accessibility-decree-2009 p-4c73fd46a998767f32527b15 (cited by lk-2dffccb9-02ac-4e59-8bfc-46670e4b1c60)

```text
§ 1. Bij handelingen aan de bestaande toegang tot een publiek toegankelijke constructie of tot de publiek toegankelijke delen ervan, en in de gevallen, waarin artikel 9 van toepassing is, is dit besluit ook van toepassing op minstens één toegangspad dat leidt tot de toegang die aan de bepalingen van dit besluit voldoet en dat vertrekt vanaf het openbaar domein, met uitsluiting van die paden, die vallen onder de bepalingen van het besluit van de Vlaamse Regering van 29 april 1997 houdende vaststelling van een algemene bouwverordening inzake wegen voor voetgangersverkeer.
```

### flemish-accessibility-decree-2009 p-fd18d83ac8d215753e56ce20 (cited by lk-2dffccb9-02ac-4e59-8bfc-46670e4b1c60)

```text
§ 2. Als de constructie over een eigen parkeervoorziening beschikt, is dit besluit ook van toepassing op minstens één toegangspad dat vertrekt vanaf de parkeervoorziening en leidt naar het toegangspad, vermeld in paragraaf 1 of naar de toegang die aan de bepalingen van dit besluit voldoet, met uitsluiting van die paden, die vallen onder de bepalingen van het besluit van de Vlaamse Regering van 29 april 1997 houdende vaststelling van een algemene bouwverordening inzake wegen voor voetgangersverkeer.
```

### flemish-accessibility-decree-2009 p-c2044f0c61efd9cf1de57ad8 (context by lk-2dffccb9-02ac-4e59-8bfc-46670e4b1c60)

```text
HOOFDSTUK III. Normbepalingen (... - ...)
```

### flemish-accessibility-decree-2009 p-6dc293202e1f5e21f8f553d0 (context by lk-2dffccb9-02ac-4e59-8bfc-46670e4b1c60)

```text
§ 2. Dit besluit is niet van toepassing op :
1. technische handelingen zoals opgesomd in artikel 3, 2° tot 14° van het Besluit van de Vlaamse Regering van 23 mei 2003 tot bepaling van de werking en handelingen die vrijgesteld zijn van de medewerking van de architect;
2. vergunningsplichtige handelingen die beperkt blijven tot onderdelen van een constructie waarvoor in dit besluit geen normen worden opgelegd;
3. onverminderd de toepassing van artikel 35, vergunningsplichtige handelingen die worden geadviseerd door de gewestelijke erfgoedambtenaar van het agentschap van het beleidsdomein Omgeving dat belast is met het uitvoeren van het beleid inzake onroerend erfgoed op grond van een decretale of reglementaire adviesverplichting voor aanvragen met betrekking tot voorlopig of definitief beschermde monumenten of archeologische sites of voor aanvragen met betrekking tot percelen die gelegen zijn in voorlopig of definitief beschermde stads- en dorpsgezichten,cultuurhistorisch landschappen of voor aanvragen met betrekking tot het varend erfgoed.
```

### flemish-accessibility-decree-2009 p-3a3f6534a82398851bd1e4ce (cited by lk-2dffccb9-02ac-4e59-8bfc-46670e4b1c60)

```text
Artikel 3. ( 21/09/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 3.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 3.
Inhoud
Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5 is dit besluit van toepassing bij handelingen waarbij de totale publiek toegankelijke oppervlakte groter is dan 400m2, op alle nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden publiek toegankelijke delen van één of meerdere constructies.
Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5 is dit besluit van toepassing bij handelingen waarbij de totale voor het publiek toegankelijke oppervlakte kleiner is dan of gelijk is aan 400m2, op :
1° de gelijkvloerse nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden publiek toegankelijke delen van één of meerdere constructies;
2° de niet-gelijkvloerse nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden publiek toegankelijke delen van één of meerdere constructies, tenzij een vertrek op een andere verdieping of buiteninfrastructuur eenzelfde functie vervult en voldoet aan de bepalingen van dit besluit.
Dit besluit is niet van toepassing op handelingen aan gebouwen, waarbij de totale publiek toegankelijke oppervlakte kleiner is dan 150 m2. Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5, zijn de bepalingen van artikel 10, § 1, artikel 12 tot en met 14, artikelen 16, 18, 19, artikel 22 tot en met 25 en artikel 33 wel van toepassing op de toegang tot die gebouwen. Die verplichting geldt niet bij verbouwingswerken als de normen alleen gehaald kunnen worden door werkzaamheden die constructief niet in verhouding staan tot de gevraagde verbouwing.
```

### flemish-accessibility-decree-2009 p-551ae266cc159814a4e1040d (context by lk-2dffccb9-02ac-4e59-8bfc-46670e4b1c60)

```text
Artikel 4. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 4.
Inhoud
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-028d9b04174da38322faa5a4 (cited by lk-4bb778cd-b951-495e-ab16-20117c1fab7d, lk-824b16a0-dd6f-40d7-86a0-9ea56788966c, lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17)

```text
Overeenkomstig artikel 15 van de gecoördineerde wetten van 16 maart 1968 betreffende de politie over het wegverkeer worden de verkeerstekens met betrekking tot overwegen en kruisingen met spoorwegen ter hoogte van deze overwegen en kruisingen geplaatst door de exploitant van de spoorweg. Op een afstand van deze overwegen en kruisingen, worden deze verkeerstekens geplaatst door de overheid die het beheer over de weg heeft.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-44f7e9e233a6a0c33e63aefc (cited by lk-4bb778cd-b951-495e-ab16-20117c1fab7d, lk-824b16a0-dd6f-40d7-86a0-9ea56788966c, lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17)

```text
De kosten, verbonden aan het plaatsen, onderhouden en vernieuwen van de verkeerstekens, worden gedragen door de overheid die ze heeft geplaatst.
De kosten van de aanduiding van de verkeersbelemmering die de overheid die het beheer over de weg heeft, heeft gedaan ingeval degene die de hindernis heeft doen ontstaan dit nalaat, worden evenwel door die laatste gedragen.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-0c3ae8d803aed96d20c5818e (context by lk-4bb778cd-b951-495e-ab16-20117c1fab7d, lk-824b16a0-dd6f-40d7-86a0-9ea56788966c, lk-f686d01b-8ead-433e-810c-5acfaa67ef99)

```text
De aanvullende reglementen en de locaties van de verkeersborden worden opgenomen in een gegevensbank die beheerd wordt door de overheidsdienst die de Vlaamse Regering heeft aangewezen.
De Vlaamse Regering bepaalt de nadere regels met betrekking tot het beheer, de werking, en de toegang tot de gegevensbank.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-7e9fd63c04d80dd7c2e7af45 (cited by lk-4bb778cd-b951-495e-ab16-20117c1fab7d, lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17)

```text
Dit decreet regelt een gewestaangelegenheid.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-3e6ec4fb0300b26c5ccc4b00 (cited by lk-4bb778cd-b951-495e-ab16-20117c1fab7d, lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17)

```text
In dit decreet wordt verstaan onder :
1°gewestweg : openbare weg die wordt beheerd door het Vlaamse Gewest;
2° autosnelweg : gewestweg die bij de categorie van de autosnelwegen is ingedeeld overeenkomstig artikel 1 van de wet van 12 juli 1956 tot vaststelling van het statuut der autosnelwegen;
3° provincieweg : openbare weg die wordt beheerd door de provincie;
4° gemeenteweg : openbare weg die wordt beheerd door de gemeente;
5° plaatsing : het plaatsen of wegnemen van verkeerstekens.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-012c9649bf4573273f082f6c (context by lk-4bb778cd-b951-495e-ab16-20117c1fab7d, lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17)

```text
In artikel 12 van de gecoördineerde wetten van 16 maart 1968 betreffende de politie over het wegverkeer worden na de woorden "krachtens de artikelen 2 en 3 van de wet van 12 juli 1956 tot vaststelling van het statuut der autosnelwegen" de volgende woorden ingevoegd : ", of krachtens het decreet van 16 mei 2008 betreffende de aanvullende reglementen op het wegverkeer en de plaatsing en bekostiging van de verkeerstekens".
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-5566286e9ed06aec86bcb6e1 (cited by lk-4bb778cd-b951-495e-ab16-20117c1fab7d, lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17)

```text
De Vlaamse Regering bepaalt de datum waarop dit decreet in werking treedt.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-7e457991cce9dea11f8d2e0c (context by lk-4bb778cd-b951-495e-ab16-20117c1fab7d, lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17)

```text
§ 1. Onder voorbehoud van artikel 6, stelt de gemeente de aanvullende reglementen vast op de gemeentewegen die zich op haar grondgebied bevinden.
In afwijking van artikel 43, § 2, 2°, van het Gemeentedecreet van 15 juli 2005 kan de gemeenteraad die bevoegdheid toevertrouwen aan het college van burgemeester en schepenen.
De gemeente deelt de tekst van de aanvullende reglementen op de gemeentewegen mee aan de Vlaamse Regering.
De gemeente vermeldt in die mededeling de locaties waar ze de verkeersborden ter uitvoering van het aanvullend reglement plaatst.
```

### flemish-lez-decree-2015 p-223bde785245491726227446 (context by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c, lk-f686d01b-8ead-433e-810c-5acfaa67ef99)

```text
§ 2. Een gemeente kan met een gemeentelijk reglement een LEZ invoeren op de gemeente- en de gewestwegen die zich op haar grondgebied bevinden, met uitzondering van de autosnelwegen.
```

### flemish-lez-decree-2015 p-b393dce7e28eb2b98af31678 (cited by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c, lk-f686d01b-8ead-433e-810c-5acfaa67ef99)

```text
§ 3. Het plaatsen van de verkeersborden betreffende de LEZ, meer bepaald de verkeersborden F 117 en F 118, vermeld in artikel 71.2 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, gebeurt conform de bepalingen van het decreet van 16 mei 2008 betreffende de aanvullende reglementen op het wegverkeer en de plaatsing en bekostiging van de verkeerstekens.
Als de verkeersborden betreffende de LEZ die ingevoerd werd door de gemeente overeenkomstig paragraaf 2 geplaatst moeten worden op een gewestweg, is artikel 4 van het voormelde decreet altijd van toepassing.
```

### flemish-lez-decree-2015 p-d3541c15746e7eaee55773c6 (context by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c, lk-f686d01b-8ead-433e-810c-5acfaa67ef99)

```text
§ 1. De Vlaamse Regering bepaalt de motorvoertuigen waarvoor de toegang tot een LEZ zonder meer toegelaten is, met in voorkomend geval een registratie bij een gemeente die een LEZ op haar grondgebied invoert.
De Vlaamse Regering bepaalt de gevallen waarin de registratie, vermeld in het eerste lid, verplicht is.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-0c226cbc231005e4f753bca8 (context by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c, lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17, lk-f686d01b-8ead-433e-810c-5acfaa67ef99)

```text
De Vlaamse Regering stelt de aanvullende reglementen op de gewest- en provinciewegen vast.
De Vlaamse Regering stelt de aanvullende reglementen vast die betrekking hebben op de aanwijzing van de bebouwde kommen, wanneer die zich over meer dan één gemeente uitstrekken.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-5736b664188779a284f8df12 (cited by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c, lk-f686d01b-8ead-433e-810c-5acfaa67ef99)

```text
§ 1. Onverminderd artikel 3 en onder voorbehoud van artikel 6, kan de gemeente aanvullende reglementen vaststellen op de gewest- en provinciewegen die zich op haar grondgebied bevinden, met uitzondering van de autosnelwegen.
In afwijking van artikel 43, § 2, 2°, van het Gemeentedecreet van 15 juli 2005 kan de gemeenteraad die bevoegdheid toevertrouwen aan het college van burgemeester en schepenen.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-3125e58fabc409bc9d5139c9 (cited by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c, lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17, lk-f686d01b-8ead-433e-810c-5acfaa67ef99)

```text
§ 2. Het aanvullend reglement, vermeld in § 1, wordt ter goedkeuring voorgelegd aan de Vlaamse Regering.
De gemeente vermeldt bij haar goedkeuringsaanvraag de locaties waar ze de verkeersborden ter uitvoering van het aanvullend reglement plaatst.
De Vlaamse Regering kan het aanvullend reglement :
1° goedkeuren;
2° afkeuren;
3° wijzigen;
4° door haar eigen beslissing vervangen.
Het aanvullend reglement kan pas in werking treden nadat de Vlaamse Regering een beslissing genomen heeft als vermeld in het derde lid, 1°, 3° of 4°.
Als de Vlaamse Regering binnen een termijn van 60 dagen vanaf de kennisgeving van het aanvullend reglement niet heeft beslist, wordt het aanvullend reglement geacht te zijn goedgekeurd.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-39c0b730522ee33b08f67242 (cited by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c, lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17, lk-f686d01b-8ead-433e-810c-5acfaa67ef99)

```text
De Vlaamse Regering stelt de aanvullende reglementen vast die betrekking hebben op voor het openbaar verkeer openstaande wegen in de domeinbossen en de bosreservaten zoals bedoeld in het bosdecreet van 13 juni 1990, en in de natuurreservaten, het VEN of onderdelen ervan en de speciale beschermingszones of onderdelen ervan zoals bedoeld in het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu.
In afwijking van het eerste lid kan de Vlaamse Regering onder de door haar gestelde voorwaarden de gemeenten eveneens toelaten aanvullende reglementen vast te stellen op de in het eerste lid bedoelde wegen.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-c4b5c293552bad510c250e43 (cited by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c, lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17)

```text
De verkeerstekens worden geplaatst door de overheid die het beheer over de weg heeft.
Verkeerstekens op een kruispunt waar wegen van verschillende wegbeheerders samenkomen, worden evenwel geplaatst door de hoogste overheid die één of meer van de samenkomende wegen beheert.
Verkeerstekens die betrekking hebben op de in artikel 6 van dit decreet bedoelde wegen worden door het Vlaamse Gewest geplaatst.
In afwijking van de vorige leden, kan de Vlaamse Regering onder de door haar gestelde voorwaarden de gemeente eveneens toelaten verkeerstekens te plaatsen op provincie- of gewestwegen of de in artikel 6, eerste lid, van dit decreet bedoelde wegen.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-acdcc323c1d8e63d83885564 (context by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c, lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17)

```text
Verkeersbelemmeringen worden aangeduid door degene die ze heeft doen ontstaan. Ingeval hij hierin tekortschiet neemt de overheid die het beheer over de weg heeft die verplichting op zich.
Werken in uitvoering op de openbare weg worden aangeduid door degene die de werken uitvoert.
```

### flemish-lez-government-decree-2016 p-7ec2adc337ffd1ad0a236fe7 (context by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c, lk-f686d01b-8ead-433e-810c-5acfaa67ef99)

```text
Aan artikel 2.63 van de Wegcode, ingevoegd bij het koninklijk besluit van 21 juli 2014, wordt de volgende zin toegevoegd:
"Voor het Vlaamse Gewest wordt het selectieve toelatingsbeleid geregeld door het decreet van 27 november 2015 betreffende lage-emissiezones.".
```

### flemish-lez-government-decree-2016 p-73690381e41ae8e949c5f69c (cited by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c, lk-f686d01b-8ead-433e-810c-5acfaa67ef99)

```text
De volgende regelgevende teksten treden in werking op 1 maart 2016:
1° het decreet van 27 november 2015;
2° dit besluit.
```

### flemish-lez-government-decree-2016 p-f8a1c6741efd42183cf353ef (context by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c, lk-f686d01b-8ead-433e-810c-5acfaa67ef99)

```text
De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-1995 p-c7c14940e11209a1d52d2c93 (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
ART. 5.53.1.4. (vanaf 2012-03-31)
Het is verboden de inrichtingen, vermeld in rubriek 53 van de indelingslijst, aan te leggen of te exploiteren als ze zich dieper dan 2,5 m onder het maaiveld bevinden en geheel of gedeeltelijk liggen in een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend in uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones, tenzij ze noodzakelijk zijn voor de productie van drinkwater.
```

### flemish-vlarem-ii-1995 p-156ccb088070e1dec37d9399 (cited by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
ART. 5.53.6.2.8. (vanaf 2012-03-31)
Als de herinjectie van het opgepompte grondwater, al dan niet tijdelijk, niet mogelijk is, wordt het oppompen van het grondwater stopgezet.
```

### flemish-vlarem-ii-1995 p-74a4d3aa84c8c915f402644f (cited by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
ART. 5.53.6.2.10. (vanaf 2012-03-31)
Voor inrichtingen die voor 1 januari 2012 vergund zijn, gelden de verplichtingen, vermeld in deze onderafdeling, vanaf 1 januari 2015.
```

### flemish-environment-technical-update-decree-2011-12-23 p-7dbbf3ce0b9ecd5981b701fa (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
ART. 136. (vanaf 2012-03-31)
In artikel 5.53.6.1.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999, wordt paragraaf 1 opgeheven.
```

### flemish-environment-technical-update-decree-2011-12-23 p-d26e332471a13b3e609ea527 (cited by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
ART. 137. (vanaf 2012-03-31)
In hetzelfde besluit wordt onderafdeling 5.53.6.2, die bestaat uit artikel 5.53.6.2.1, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999, vervangen door wat volgt :
« Onderafdeling 5.53.6.2.
Grondwaterwinningen voor thermische energieopslag in watervoerende lagen met inbegrip van terugpompingen
```

### flemish-environment-technical-update-decree-2011-12-23 p-b9850c6b2f1505754dca29ac (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
Art. 5.53.6.2.1. Elke grondwaterwinning wordt gedimensioneerd, ontworpen en onderhouden volgens een code van goede praktijk.
De inrichtingen, vermeld in rubriek 53.6, 1°, van de indelingslijst en gelegen buiten een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend in uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones worden minimaal vijfjaarlijks nagekeken en onderhouden door een deskundige ter zake. De overige inrichtingen, vermeld in rubriek 53.6 van de indelingslijst, worden minimaal tweejaarlijks nagekeken en onderhouden door een deskundige ter zake. Hierbij worden het systeem, de putten en de beveiliging op hun correcte werking nagekeken, alsook de registers van de debieten en indien van toepassing ook de peilen en grondwateranalyses. Eveneens worden alle uitgevoerde of nog uit te voeren werkzaamheden beschreven.
De exploitant houdt hiervan een verslag ter inzage van de toezichthouders.
```

### flemish-vlarem-ii-1995 p-9712dddff44da31f9cc06d2d (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
ART. 5.55.1. (vanaf 2012-03-31)
...
```

### flemish-vlarem-ii-1995 p-52e8f9b1f51905cb82839580 (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
[Afdeling 5.53.5. Aanleg, wijziging of verbouwing van een grondwaterwinning buitendienststellingen (ing. B.V.R. 19 januari 1999, art. 240)]
5.53.5.1.
5.53.5.1. (06/10/2024 - ...)
5.53.5.2.
5.53.5.2. (26/11/2022 - ...)
[Afdeling 5.53.6. Specifieke voorschriften (ing. B.V.R. 19 januari 1999, art. 240)]
Onderafdeling 5.53.6.1. Bemalingen die technisch noodzakelijk zijn voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen
5.53.6.1.1.
5.53.6.1.1. (08/04/2025 - ...)
5.53.6.1.2.
5.53.6.1.2. (08/04/2025 - ...)
5.53.6.1.3.
5.53.6.1.3. (08/04/2025 - ...)
5.53.6.1.4.
5.53.6.1.4. (08/04/2025 - ...)
5.53.6.1.5.
5.53.6.1.5. (08/04/2025 - ...)
5.53.6.1.6.
5.53.6.1.6. (08/04/2025 - ...)
Onderafdeling 5.53.6.1/1. Bemalingen die noodzakelijk zijn om het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden of om onderhoudswerken uit te voeren
```

### flemish-vlarem-ii-1995 p-223f92eec0889199f51e2058 (cited by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
5.53.6.1/1.1.
5.53.6.1/1.1. (08/04/2025 - ...)
5.53.6.1/1.2.
5.53.6.1/1.2. (08/04/2025 - ...)
5.53.6.1/1.3.
5.53.6.1/1.3. (08/04/2025 - ...)
5.53.6.1/1.4.
5.53.6.1/1.4. (08/04/2025 - ...)
Onderafdeling 5.53.6.1/2. Draineringen
5.53.6.1/2.1.
5.53.6.1/2.1. (06/10/2024 - ...)
5.53.6.1/2.2.
5.53.6.1/2.2. (06/10/2024 - ...)
5.53.6.1/2.3.
5.53.6.1/2.3. (06/10/2024 - ...)
[Onderafdeling 5.53.6.2. (ing. BVR 19 januari 1999] [Grondwaterwinningen voor thermische energieopslag in watervoerende lagen met inbegrip van terugpompingen (verv. BVR 23 december 2011, art. 137, I: 31 maart 2012)]
5.53.6.2.1.
5.53.6.2.1. (08/04/2025 - ...)
5.53.6.2.2.
5.53.6.2.2. (08/04/2025 - ...)
```

### flemish-vlarem-ii-1995 p-105ccf5a9f4bcbc61cf2fc22 (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
5.53.6.2.3.
5.53.6.2.3. (08/04/2025 - ...)
5.53.6.2.4.
5.53.6.2.4. (04/10/2014 - ...)
5.53.6.2.5.
5.53.6.2.5. (08/04/2025 - ...)
5.53.6.2.6.
5.53.6.2.6. (08/04/2025 - ...)
5.53.6.2.7.
5.53.6.2.7. (08/04/2025 - ...)
5.53.6.2.8.
5.53.6.2.8. (31/03/2012 - ...)
5.53.6.2.9.
5.53.6.2.9. (08/04/2025 - ...)
5.53.6.2.10.
5.53.6.2.10. (31/03/2012 - ...)
[Onderafdeling 5.53.6.3. Grondwaterwinningen voor de openbare watervoorziening]
5.53.6.3.1.
5.53.6.3.1. (23/02/2017 - ...)
5.53.6.3.2.
```

### flemish-vlarem-ii-1995 p-070110455d009df6ac93da7e (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
```

### flemish-vlarem-ii-1995 p-a4f719620cb1b8ebb3676a11 (cited by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
ART. 6.9.1.1. (vanaf 2024-10-06)
Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd. Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd.
De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.
```

### flemish-vlarem-ii-1995 p-b98214dd7a96cf00315ddee4 (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
ART 6.9.1.1quater. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-e3b915f8b49a954309af79ea (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
§ 7. Ventilatie- en andere openingen zijn voorzien van roos­ters en/of vliegengaas.
```

### flemish-vlarem-ii-1995 p-3891b22d79b716bd4e93370d (cited by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
ART. 6.9.0.1. (vanaf 2010-03-05)
Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen.
```

### flemish-vlarem-ii-1995 p-06e50ffb12389ad913b211ba (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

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

### flemish-vlarel-2010 p-6c68374504d9888f251e54f2 (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-adf5222c998169ea3903e6c8 (cited by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
```

### flemish-vlarel-2010 p-0783415fc995ea87fa41d188 (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarel-2010 p-8cf2fac7aba6445c6e654217 (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-ae87c213ab2f86a7df251f40 (cited by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
```

### flemish-vlarel-2010 p-62eea6bc0b13542b0a4da616 (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarel-2010 p-418a79f396dce43d026840f9 (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-14aee1e494f1d917ca142080 (cited by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
```

### flemish-vlarel-2010 p-e9fe6adf8511efc897f52738 (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-0927fee846853838b956c29c (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
ART 47. (vanaf 2025-09-26)
In artikel 6.2.2.1.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 mei 2014, 27 november 2015 en 3 mei 2019, wordt paragraaf 5 vervangen door wat volgt:
“§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.”.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-c53f779b0b9e2a8d918c1732 (cited by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
ART 48. (vanaf 2024-10-06)
In artikel 6.9.1.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 20 november 2009 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 24 juni 2022, worden de volgende wijzigingen aangebracht:
1° de zinsnede “, met uitzondering van grondwaterwinningen voor handpompen,” wordt telkens opgeheven;
2° de zinsnede “Het aanleggen, wijzigen, verbouwen en buiten dienst stellen van een grondwaterwinning en het uitvoeren en buiten dienst stellen van een boring” wordt vervangen door de zinsnede “Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring”;
3° er wordt een derde lid toegevoegd, dat luidt als volgt:
“De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.”.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-32b420f7b5b707b8080665b4 (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
ART 49. (vanaf 2024-10-06)
In afdeling 6.9.1 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 24 juni 2022, wordt een artikel 6.9.1.1quater ingevoegd, dat luidt als volgt:
“Art. 6.9.1.1quater §1. De grondwaterwinning wordt uitgerust met een meetinrichting, die geplaatst wordt voor het eerste aftappunt van het gewonnen grondwater.
De meetinrichting wordt zo geïnstalleerd dat het opgepompte volume grondwater per watervoerende laag getotaliseerd kan worden.
Als zich tussen de meetinrichting en de kop van de put een verwijderbaar stuk bevindt, kan dat verzegeld worden door de ambtenaren die met het toezicht belast zijn.
Deze paragraaf geldt niet voor winningen waaruit het water uitsluitend met een hand-, voet- of neuspomp wordt opgepompt, en voor draineringen.
```

### flemish-vlarem-ii-1995 p-48bcf63153999706b79182ab (context by lk-df5211b6-97bf-4147-a795-cc1bc9e62d13)

```text
§ 1. Het gebruik van milieugevaarlijke stoffen moet beperkt en zo mogelijk vermeden worden. Bij voorkeur worden totaal biodegradeerbare en/of bioëlimineerbare stoffen gebruikt, met lage humane en ecologische toxiciteit en laag emissie- en geurniveau.
Indien vervanging niet mogelijk is moeten de nodige maatregelen worden getroffen om het risico voor mens en milieu zo laag mogelijk te houden.
Stoffen worden beschouwd als totaal biodegradeerbaar indien zij voldoen aan volgende voorwaarden :
1° => 70 % opgeloste organische koolstof (DOC) verwijdering in 28 dagen op basis van testen die de afbraak meten via reductie in opgeloste C (bv. OECD testen 301A, 301E);
2° => 60 % degradatie in 28 dagen op basis van testen die de afbraak meten via O2 consumptie of CO2 productie (bv. OECD test 301B).
Stoffen worden beschouwd als bioëlimineerbaar indien zij voldoen aan volgende voorwaarden :
1° => 70 % opgeloste organische koolstof (DOC) verwijdering in 28 dagen volgens OECD 302B
2° => 80 % opgeloste organische koolstof (DOC) verwijdering in 7 dagen volgens OECD 302B met een geadapteerd inoculum.
```

### flemish-vlarem-ii-1995 p-df5211b697bf0147f795cc1b (cited by lk-df5211b6-97bf-4147-a795-cc1bc9e62d13)

```text
§ 2. Onderstaande stoffen/stofgroepen dienen maximaal te worden vervangen :
1° alkylfenolethoxilaten.
2° PAK houdende minerale oliën.
3° natriumhypochloriet voor bleektoepassingen, met uitzondering voor hoge witheidseisen en gevoelige weefsels (acryl).
4° cadmium houdende pigmenten.
5° chloorhoudende carriers : vb. 1,2 dichloorbenzeen; 1,2,4 trichloorbenzeen; dichloortolueen.
```

### flemish-vlarem-ii-1995 p-d0738024aea3cd3244d4e5b0 (context by lk-df5211b6-97bf-4147-a795-cc1bc9e62d13)

```text
§ 3. Onderstaande stoffen mogen niet gebruikt worden :
1° kankerverwekkende azo-kleurstoffen en azo-kleurstoffen die onder reductieve omstandigheden kankerverwekkende aromatische amines afsplitsen.
2° pentachloorfenol (PCP) houdende kleurstoffen
3° Cr VI voor oxidatie van zwavel en kuipkleurstoffen.
4° arseen, pentachloorfenol en organotinverbindingen voor rotwerende, motwerende en antimijtbehandelingen.
5° ethyleendiaminetetraazijnzuur (EDTA) en diethyleentriaminepentaazijnzuur (DTPA) voor het ontharden van proceswater.
6° distearyldimethylammoniumchloride (DSDMAC), di(geharde talk)dimethylammoniumchloride (DHTDMAC) en bis (gehydrogeneerde talkalkyl) dimethylammoniumchloride (DTDMAC).
```

### flemish-vlarem-ii-1995 p-e0aef514b6026299a0c0026b (context by lk-df5211b6-97bf-4147-a795-cc1bc9e62d13)

```text
ART. 5.39.0.2. (vanaf )
Onverminderd de voorschriften van het Koninklijk Besluit van 18 oktober 1991 betreffende de stoomtoestellen met betrekking tot de arbeidsveiligheid dienen de stoomtoestellen te beantwoorden aan de volgende voorschriften:
1° de toestellen en hun toebehoren zijn gebouwd volgens een code van goede praktijk, en weerstaan aan de mechani-sche, thermische of chemische invloeden die zij bij het gebruik kunnen ondergaan; dit wordt bevestigd door een attest afgeleverd door een milieudeskundige erkend in de discipline toestellen en installaties onder druk, een bevoegd persoon of door de constructeur; in deze attesten wordt ondubbelzinnig verklaard dat de toestellen veilig kunnen gebruikt worden binnen de door de exploitant vooropgestelde bedrijfsomstandigheden;
2° de stoomtoestellen dienen derwijze opgesteld dat het gevaar voor de buurt tot een minimum wordt beperkt;
3° het gebruik van de toestellen en hun toebehoren gebeurt op een wijze dat geen gevaar of overdreven hinder door uitwasemingen, stof, reuk, geluid of trillingen ontstaat.
```

### flemish-vlarem-ii-1995 p-5af6cfb3d03e79ae17c7e034 (cited by lk-df5211b6-97bf-4147-a795-cc1bc9e62d13)

```text
ART. 5.41.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 41 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-303e22ebaae68b0d9f36b0b8 (context by lk-df5211b6-97bf-4147-a795-cc1bc9e62d13)

```text
ART. 5.41.2.3. (vanaf )
[§ 1. Minstens om het jaar moet elke rei­nigingsmachine een grondige onderhouds- en con­tro­lebeurt ondergaan zodat de goede werking van de machines steeds is gegarandeerd.
```

### flemish-vlarem-ii-1995 p-e4626697a2ee015858ba56d8 (context by lk-df5211b6-97bf-4147-a795-cc1bc9e62d13)

```text
Afdeling 5.35.3. Rouwkamers waar balseming wordt toegepast
5.35.3.1.
5.35.3.1. (... - ...)
5.35.3.2.
5.35.3.2. (04/10/2014 - ...)
HOOFDSTUK 5.36. RUBBER
5.36.0.1.
5.36.0.1. (... - ...)
5.36.0.2.
5.36.0.2. (... - ...)
5.36.0.3.
5.36.0.3. (01/06/2015 - ...)
5.36.0.4.
5.36.0.4. (04/10/2014 - ...)
HOOFDSTUK 5.37. SLOPERIJEN
5.37.0.1.
5.37.0.1. (... - ...)
HOOFDSTUK 5.38. SPRINGSTOFFEN
5.38.0.1.
5.38.0.1. (... - ...)
```

### flemish-vlarem-ii-1995 p-5bacef40823507a6c9b93887 (cited by lk-df5211b6-97bf-4147-a795-cc1bc9e62d13)

```text
5.38.0.2.
5.38.0.2. (26/11/2022 - ...)
5.38.0.3.
5.38.0.3. (01/10/2019 - ...)
HOOFDSTUK 5.39. STOOMTOESTELLEN
5.39.0.1.
5.39.0.1. (04/10/2014 - ...)
5.39.0.2.
5.39.0.2. (... - ...)
HOOFDSTUK 5.40. TABAK
5.40.0.1.
5.40.0.1. (... - ...)
HOOFDSTUK 5.41. TEXTIEL
[Afdeling 5.41.1. Algemene bepalingen]
5.41.1.1.
5.41.1.1. (... - ...)
5.41.1.2.
5.41.1.2. (04/10/2014 - ...)
5.41.1.3.
5.41.1.3. (01/06/2015 - ...)
```

### flemish-vlarem-ii-1995 p-ed1410d7f6ed6f3704c159e0 (context by lk-df5211b6-97bf-4147-a795-cc1bc9e62d13)

```text
5.41.1.4.
5.41.1.4. (23/02/2017 - ...)
5.41.1.5.
5.41.1.5. (01/03/2009 - ...)
[Afdeling 5.41.2. Inrichtingen voor het chemisch reinigen van textiel]
5.41.2.1.
5.41.2.1. (04/10/2014 - ...)
5.41.2.2.
5.41.2.2. (23/02/2017 - ...)
5.41.2.3.
5.41.2.3. (... - ...)
5.41.2.4.
5.41.2.4. (... - ...)
5.41.2.5.
5.41.2.5. (01/06/2015 - ...)
5.41.2.6.
5.41.2.6. (... - ...)
HOOFDSTUK 5.42. TRANSPORTMIDDELENFABRIEKEN
5.42.0.1.
5.42.0.1. (... - ...)
```

### flemish-vlarem-ii-1995 p-4ade900fb6d850442a939c75 (context by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
ART. 4.2.2.3.3. (vanaf 2008-08-01)
Voor de bestaande vergunde of gemelde lozingen gaan de voorwaarden van deze subafdeling die in strengere zin afwijken van de situatie zoals die bestond voor de definitieve vaststelling van het gemeentelijk zoneringsplan, in voege de eerste van de 29e maand na de definitieve vaststelling van het gemeentelijk zoneringsplan.
```

### flemish-vlarem-ii-1995 p-df66a17f420f743e8c0479df (cited by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
ART. 4.2.8.1.2. (vanaf 2008-08-01)
Wanneer de openbare weg niet van openbare riolering is voorzien en het bovendien niet mogelijk blijkt het afvalwater overeenkomstig de wetten en reglementen, in een naburige waterloop te lozen, is de lozing van huishoudelijk afvalwater in een kunstmatige afvoerweg voor hemelwater in toepassing van artikel 4.2.1.3 toegelaten onder dezelfde voorwaarden als deze van artikel 4.2.8.1.1.
```

### flemish-vlarem-ii-1995 p-c939918421ef9bebe9b391cb (context by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
ART. 2.12.0.2. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-2c111cac6e1e3029a928caa6 (context by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
Subafdeling 4.2.5.1. Controle-inrichting en bemonsteringsapparatuur
4.2.5.1.1.
4.2.5.1.1. (23/02/2017 - ...)
4.2.5.1.2.
4.2.5.1.2. (23/02/2017 - ...)
Subafdeling 4.2.5.2. Zelfcontroleprogramma bij de lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat
4.2.5.2.1.
4.2.5.2.1. (01/10/2019 - ...)
Subafdeling 4.2.5.3. Zelfcontroleprogramma bij de lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen bevat
4.2.5.3.1.
4.2.5.3.1. (05/12/2025 - ...)
Subafdeling 4.2.5.4. Controleprogramma bij de lozing van afvalwaterzuiveringsinstalla-ties waarin "stedelijk" afvalwater wordt behandeld
4.2.5.4.1.
4.2.5.4.1. (23/02/2017 - ...)
4.2.5.4.2.
4.2.5.4.2. (20/09/2013 - ...)
Afdeling 4.2.6. Beoordeling van de meetresultaten bij controle door de toezichthoudende overheid
4.2.6.1.
4.2.6.1. (08/04/2025 - ...)
TUSSENTITEL LOZING VAN HUISHOUDELIJK AFVALWATER
```

### flemish-vlarem-ii-1995 p-846c3900c21a9f6d733b184f (cited by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
Afdeling 4.2.7. [... (opgeh. BVR 23 december 2011, art. 48, I: 31 maart 2012)]
Subafdeling 4.2.7.1. Lozing van huishoudelijk afvalwater in de gewone oppervlaktewaters of in de kunstmatige afvoerwegen voor hemelwater
4.2.7.1.1.
4.2.7.1.1. (31/03/2012 - ...)
4.2.7.1.2.
4.2.7.1.2. (31/03/2012 - ...)
Subafdeling 4.2.7.2. Lozing van huishoudelijk afvalwater in de openbare riolering
4.2.7.2.1.
4.2.7.2.1. (31/03/2012 - ...)
Subafdeling 4.2.7.3. Werking en onderhoud van individuele voorbehandelingsinstallaties, zoals septische putten
4.2.7.3.1.
4.2.7.3.1. (31/03/2012 - ...)
Afdeling 4.2.8. Lozing van huishoudelijk afvalwater in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld
Subafdeling 4.2.8.1. [Lozing van huishoudelijk afvalwater in het individueel te optimaliseren buitengebied of het collectief te optimaliseren buitengebied (verv. BVR 20 november 2009, art. 9)]
4.2.8.1.1.
4.2.8.1.1. (01/10/2019 - ...)
4.2.8.1.2.
4.2.8.1.2. (01/08/2008 - ...)
Subafdeling 4.2.8.2. [Lozing van huishoudelijk afvalwater in het centrale gebied of het collectief geoptimaliseerde buitengebied (verv. BVR 20 november 2009, art. 11)]
4.2.8.2.2.
```

### flemish-vlarem-ii-1995 p-1d8bb8aff95040868def4c6d (context by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
4.2.8.2.2. (05/09/2016 - ...)
4.2.8.2.1.
4.2.8.2.1. (05/03/2010 - ...)
Subafdeling 4.2.8.3. Werking en onderhoud van individuele voorbehandelingsinstallaties
4.2.8.3.1.
4.2.8.3.1. (04/10/2014 - ...)
Subafdeling 4.2.8.4. Overgangsregels
4.2.8.4.1.
4.2.8.4.1. (05/03/2010 - ...)
Afdeling 4.2.9. Lozing van bemalingswater
4.2.9.1.
4.2.9.1. (08/04/2025 - ...)
HOOFDSTUK 4.3. BEHEERSING VAN BODEM- EN GRONDWATERVERONTREINIGING
Afdeling 4.3.1. Algemene bepalingen
4.3.1.1.
4.3.1.1. (08/04/2025 - ...)
4.3.1.2.
4.3.1.2. (08/04/2025 - ...)
4.3.1.3.
4.3.1.3. (08/04/2025 - ...)
```

### flemish-vlarem-ii-1995 p-1e592a5d08a38b4a0855c069 (context by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
ART. 2.4.3.5. (vanaf 2024-10-06)
...
```

### flemish-vlarem-ii-1995 p-c26d8e280186c83daef79937 (cited by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
ART. 4.2.1.1. (vanaf 2025-04-08)
De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:
- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;
- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,
- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2.
Zijn opgenomen in deel 6 :
- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;
- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie.
```

### flemish-vlarem-ii-1995 p-345a438ed7400b87dc66780e (context by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
ART. 4.2.1.2. (vanaf 2025-04-08)
Het mengsel van bedrijfsaf­valwater met huis­houdelijk afvalwa­ter en/of koelwater en/of hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, af­komstig van de­zelfde mi­lieutechni­sche eenheid, dat via een niet-gescheiden rio­leringsnet samen wordt geloosd en zonder dat de ver­schillende deel­stromen apart kun­nen worden ge­con­tro­leerd, wordt integraal beschouwd als be­drijfsaf­val­water. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissie­grenswaarden bepaald worden in functie van de verhouding tussen de ver­schillende deelstromen.
Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen. Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen.
```

### flemish-vlarem-ii-1995 p-1bcdcfa8f9540ed1c51d8c0a (context by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
ART. 4.2.8.1.1. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-ffb9c4dff1b9b58a38210178 (cited by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
§ 1. In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, luiden de algemene voorwaarden voor de lozing van huishoudelijk afvalwater gelegen in het individueel te optimaliseren buitengebied of het collectief te optimaliseren buitengebied als volgt :
1° het te lozen afvalwater dat in zodanige hoeveelheden pathogene kiemen bevat dat het ontvangende water er gevaarlijk door kan worden besmet, moet ontsmet worden;
2° de pH van het geloosde water mag niet meer dan 9 of niet minder dan 6,5 bedragen;
3° het biochemisch zuurstofverbruik in vijf dagen bij 20 °C van het geloosde water mag volgende waarde niet overschrijden :
25 milligram zuurstofverbruik per liter
4° in het geloosde afvalwater mag het volgende gehalte niet overschreden worden :
60 milligram per liter voor de zwevende stoffen;
5° bovendien mag het geloosde afvalwater geen stoffen bevatten van bijlage 2C in concentraties die hoger zijn dan tien keer de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1 van dit besluit, noch alle andere stoffen, met een gehalte dat rechtstreeks of onrechtstreeks schadelijk zou kunnen zijn voor de gezondheid van de mens, voor de flora of fauna;
6° een representatief monster van het geloosde afvalwater mag geen oliën, vetten of andere drijvende stoffen bevatten in zulke hoeveelheden dat een drijvende laag op ondubbelzinnige wijze kan vastgesteld worden; in geval van twijfel, kan dit vastgesteld worden door het monster over te gieten in een schei-trechter en door vervolgens na te gaan of twee fasen gescheiden kunnen worden
7° de installatie moet lekvrij zijn, structureel stabiel, duurzaam en corrosiebestendig.
```

### flemish-vlarem-ii-1995 p-19f2b75eebb667781f6db77d (context by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
§ 2. Voor lozingen gelegen in een individueel te optimaliseren buitengebied wordt geacht aan de voorwaarden vermeld in paragraaf 1 te zijn voldaan indien het water minstens wordt gezuiverd door middel van een individuele behandelingsinstallatie voor afvalwater, waarvan de capaciteit is afgestemd op het aangesloten IE. Het verwijderingspercentage van deze individuele behandelingsinstallatie bedraagt minimaal 90 % voor biochemisch zuurstofverbruik en minimaal 70 % voor zwevende stoffen.
```

### flemish-vlarem-ii-1995 p-8de5ce5db15598241ea54e7e (context by lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21)

```text
ART. 6.5.1.4. (vanaf 2009-03-01)
Alle openingen en aansluitingen aan de houder dienen geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders dienend voor verwarmingsinstallaties zonder aanzuiging, zoals kachels.
```

### flemish-vlarem-ii-1995 p-e8d1f4c179641346b27c22a1 (cited by lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21)

```text
ART. 6.5.3.2. (vanaf 2009-03-01)
De aanvulling rond de houder dient te gebeuren met inert materiaal dat geen gevaar oplevert voor beschadiging of aantasting van de houder, zijn bekleding en de groeve. Bij metalen houders dient bijzondere aandacht besteed aan de mogelijke corrosie. Het aanvullingsmateriaal moet voldoende doorlatend zijn t.o.v. de brandstof, hiervoor mag de doorval van het zeefmonster door een zeef met maaswijdte 1,25 mm niet meer bedragen dan 15 % van zijn droge massa.
```

### flemish-vlarem-ii-1995 p-d72ab8a6af570589a25fd358 (context by lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21)

```text
ART. 6.5.3.3. (vanaf 2009-03-01)
De houder dient zich te bevinden op ten minste 1 m van de grenzen van de percelen van derden en op meer dan 0,75 m van ondergrondse constructies die niet tot de opslaginstallatie behoren. De onderlinge afstand tussen de houders dient minstens 0,50 m te bedragen.
De groeve mag alleen de houder en zijn toebehoren omvatten. Enkel de leidingen vereist voor de exploitatie van de houders mogen door de wanden van de groeve gevoerd worden en wel boven het peil dat bereikt zou zijn wanneer de groeve gevuld zou zijn met de totale nominale inhoud van de erin geplaatste houders, rekening houdend met het eventuele aanvullingsmateriaal. Wanneer de houder een inhoud heeft van meer dan 2.000 liter, moet tussen de wanden van de houder en de wanden van de groeve een vrije ruimte bestaan van minstens 0,50 m breedte om het onderzoek van de houder mogelijk te maken; indien de groeve wordt opgevuld dient deze ruimte minstens 0,30 m te bedragen.
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (context by lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-1995 p-64355c1237098c156a1d4786 (context by lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21)

```text
6.3.0.5. (01/10/2019 - ...)
HOOFDSTUK 6.4. BEHEERSING VAN ASBEST
6.4.0.1.
6.4.0.1. (05/09/2016 - ...)
HOOFDSTUK 6.5. PARTICULIERE STOOKOLIETANKS MET EEN [INHOUD (verv. BVR 18 maart 2016, art. 158, I: 5 september 2016)] VAN MINDER DAN 5000 [KG (verv. BVR 16 mei 2014, art. 515, I: 1 juni 2015)]
Afdeling 6.5.1. Gemeenschappelijke bepalingen
6.5.1.1.
6.5.1.1. (01/01/2025 - ...)
6.5.1.2.
6.5.1.2. (01/03/2009 - ...)
6.5.1.3.
6.5.1.3. (01/01/2025 - ...)
6.5.1.4.
6.5.1.4. (01/03/2009 - ...)
6.5.1.5.
6.5.1.5. (01/01/2025 - ...)
Afdeling 6.5.2. Bepalingen voor opslaginstallaties met bovengrondse houders
6.5.2.1.
6.5.2.1. (20/09/2013 - ...)
6.5.2.2.
```

### flemish-vlarem-ii-1995 p-193d6f52d441ab3732c3f8d4 (cited by lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21)

```text
6.5.2.2. (01/01/2025 - ...)
Afdeling 6.5.3. Bepalingen voor opslaginstallaties met ondergrondse houders
6.5.3.1.
6.5.3.1. (01/01/2025 - ...)
6.5.3.2.
6.5.3.2. (01/03/2009 - ...)
6.5.3.3.
6.5.3.3. (01/03/2009 - ...)
6.5.3.4.
6.5.3.4. (01/03/2009 - ...)
6.5.3.5.
6.5.3.5. (01/03/2009 - ...)
Afdeling 6.5.4. De controle op de bouw van de houders en de plaatsing van een opslaginstallatie
6.5.4.1.
6.5.4.1. (01/01/2025 - ...)
6.5.4.1/1.
6.5.4.1/1. (01/01/2025 - ...)
6.5.4.2.
6.5.4.2. (01/01/2025 - ...)
6.5.4.3.
```

### flemish-vlarem-ii-1995 p-a9d07c8c51cab214f2b9eaf6 (context by lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21)

```text
6.5.4.3. (05/09/2016 - ...)
6.5.4.4.
6.5.4.4. (01/01/2025 - ...)
Afdeling 6.5.5. Periodieke controles, onderhoud en buitengebruikstelling
6.5.5.1.
6.5.5.1. (01/01/2025 - ...)
6.5.5.2.
6.5.5.2. (01/01/2025 - ...)
6.5.5.3.
6.5.5.3. (01/01/2025 - ...)
6.5.5.4.
6.5.5.4. (01/01/2025 - ...)
6.5.5.5.
6.5.5.5. (01/01/2025 - ...)
Afdeling 6.5.6. Erkende technici [... (geschr. BVR 1 maart 2013, art. 20)]
6.5.6.1.
6.5.6.1. (01/01/2025 - ...)
6.5.6.2.
6.5.6.2. (01/01/2011 - ...)
6.5.6.3.
```

### flemish-vlarem-ii-1995 p-bf6830a23512227aff866b4e (context by lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21)

```text
ART. 6.5.6.1. (vanaf 2025-01-01)
Onder gecertificeerde onderdelen van een installatie wordt verstaan de onderdelen waarvoor in uitvoering van ofwel de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling, ofwel een andere door de Vlaamse Regering goedgekeurde certificeringprocedure een attest van overeenkomst met de code van goede praktijk of technische specificatie werd afgeleverd.
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (cited by lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (context by lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21)

```text
ART. 6.5.7.2. (vanaf 2025-01-01)
Opslaginstallaties met ondergrondse houders die in gebruik zijn genomen vóór 1 januari 2025, blijven, in afwijking van artikel 6.5.5.1, de datum van de eerstvolgende controle behouden.
Na de controle, vermeld in het eerste lid, worden de periodieke controles uitgevoerd conform de periodiciteit, vermeld in artikel 6.5.5.1.
BIJLAGE 5.17.2. (vanaf 2025-01-01)
Bijlage 5.17.2. Bouw en controle van vaste houders
1. Algemeen
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen die erkend is in de toepasselijke (deel)domeinen.
De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Afzonderlijk gebouwde houders worden individueel gecontroleerd op de bouw. Dit betreft een ‘stukkeuring’.
De bouw en de controle op de bouw of prototypekeuring van alle vaste houders voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
De volgende bepalingen worden in elk geval beschouwd als code van goede praktijk in deze bijlage:
1° de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten;
2° de geharmoniseerde Europese normen, uitgegeven door het CEN op verzoek van de Europese Commissie, die in België in NBN-normen omgezet zijn;
3° de Europese normen, uitgegeven door het CEN, die in België in NBN-normen omgezet zijn;
4° de door de ISO uitgegeven standaarden;
5° de Belgische normen, uitgegeven door het NBN;
6° de (technische) richtlijnen, uitgegeven door de Vlaamse Instelling voor Technologische Onderzoek (VITO);
7° de internationale codes van goede praktijk van Europese lidstaten (onder meer DIN en NF);
8° de internationale codes van goede praktijk van niet-Europese lidstaten (API, ASME);
9° de technische voorschriften, uitgegeven in het kader van productcertificatie (onder meer Benor, KIWA, DIBt);
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-cecddfd43c81650a198d7d23 (cited by lk-f686d01b-8ead-433e-810c-5acfaa67ef99)

```text
Ten aanzien van de geadresseerde worden de termijnen die beginnen te lopen vanaf de kennisgeving met een aangetekende of gewone brief, berekend vanaf de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-260a894d4980a7ce4f3d8579 (context by lk-f686d01b-8ead-433e-810c-5acfaa67ef99)

```text
In de gecoördineerde wetten van 16 maart 1968 betreffende de politie over het wegverkeer worden voor wat betreft het Vlaamse Gewest de volgende artikelen opgeheven :
- artikel 2;
- artikel 2bis ;
- artikel 3;
- artikel 7;
- artikel 13;
- artikel 14;
- artikel 17.
```

