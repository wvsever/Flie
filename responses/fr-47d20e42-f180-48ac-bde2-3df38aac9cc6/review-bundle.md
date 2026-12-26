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
  "seconds": 13.3,
  "detail": "run by the remote factory executor at bd9c6cbda859ee4ecb764148af068e4b39305cd0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.6,
  "detail": "run by the remote factory executor at bd9c6cbda859ee4ecb764148af068e4b39305cd0"
 }
]
```

## lk-140f79dd-cb87-4f6c-89d9-2e8e77892da7

- inputSha256: `06f7730565b93997ab1c231355cd0bb2b4e75a1d5c04ee6f49e1456f512f9dd0`
- dependencyDigests: `{}`
- passages: brussels-public-road-code-2024/p-e0ca02d71bce4ed61f081b84 (context), brussels-public-road-code-2024/p-0aee095ebe4a522e8c562983 (cited), brussels-public-road-code-2024/p-13e7549d444d60ec1ff7f202 (context), brussels-public-road-code-2024/p-f368821688ec54215b77d170 (context), brussels-public-road-code-2024/p-c6188d3a919beb78120e861f (cited), brussels-public-road-code-2024/p-7f28c5d71766005926f25b9c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-140f79dd-cb87-4f6c-89d9-2e8e77892da7","kind":"obligation","title":"Brussels Code of the public road art. 19 (from 1 June 2027): the exceptional transport authorisation states the measures to prevent damage to the public road, its appurtenances and structures and adjoining property; a deposit may be required before it is issued, and by using it the user undertakes to pay the damage and costs the transport may cause","jurisdiction":"BE-BRU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-code-2024","passageId":"p-0aee095ebe4a522e8c562983","quote":"De vergunning vermeldt de maatregelen die moeten genomen worden en om alle beschadiging van de openbare weg, van de aanhorigheden en kunstwerken ervan en van de aanpalende eigendommen te voorkomen."},{"id":"e2","sourceId":"brussels-public-road-code-2024","passageId":"p-0aee095ebe4a522e8c562983","quote":"De minister van Openbare Werken of zijn gemachtigde kan, vooraleer een vergunning af te leveren, het storten van een borgsom vereisen. Door van een vergunning gebruik te maken verbindt de gebruiker zich ertoe de schade en de kosten te betalen die uit het vervoer kunnen voortvloeien."},{"id":"e3","sourceId":"brussels-public-road-code-2024","passageId":"p-c6188d3a919beb78120e861f","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad."}],"actor":{"text":"User of an exceptional transport authorisation in Brussels (for example transport of oversize construction machinery or elements).","evidenceIds":["e2"]},"action":{"text":"Take the measures stated in the authorisation to prevent damage, and pay any damage and costs resulting from the transport.","evidenceIds":["e1","e2"]},"conditions":[{"text":"A deposit may be required by the minister of public works or delegate before issuing the authorisation.","evidenceIds":["e2"]}],"timing":[{"text":"Applies from 1 June 2027 (art. 26).","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brussels government decree of 29 August 2024 on the Brussels Code of the public road, text updated to 29 June 2026 (SHA-256 064b1486…, source status FUTURE_EFFECTIVE). The Justel copy replaces accented characters with a placeholder character, which the quotations keep. Amendments after 29 June 2026 were not verified.","Under its art. 26 the decree enters into force on 1 June 2027 (art. 24 earlier); until then the corresponding rules of the royal decree of 1 December 1975 apply in Brussels (not verified here). It applies together with the federal Code of the public road (royal decree of 3 June 2024), whose definitions it adopts (art. 1).","The conditions under which exceptional transport needs an authorisation, and the procedure, are in other texts not read here. Art. 4 § 5 requires exemptions and authorisations to be handed over on request of a competent person (passage p-45d0567dfd7e6e1b8bf8fed3).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d

- inputSha256: `3713b8e6704a9e357f8fe29a17cb156a14440219401fd47807cde9474a5cc138`
- dependencyDigests: `{}`
- passages: brussels-public-road-code-2024/p-fcdb5c755f3298d55eb53cbc (context), brussels-public-road-code-2024/p-498e0d7e8a7350900093648d (cited), brussels-public-road-code-2024/p-4a94efe2bb17a0b30d529401 (context), brussels-public-road-code-2024/p-13e7549d444d60ec1ff7f202 (context), brussels-public-road-code-2024/p-3c9f3730c4123846a82daf57 (cited), brussels-public-road-code-2024/p-13809dd6c3e77781282c85be (context), brussels-public-road-code-2024/p-f368821688ec54215b77d170 (context), brussels-public-road-code-2024/p-c6188d3a919beb78120e861f (cited), brussels-public-road-code-2024/p-7f28c5d71766005926f25b9c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d","kind":"prohibition","title":"Brussels Code of the public road arts. 6 and 21 (from 1 June 2027): road users must take all measures to avoid damaging the road, if necessary by reducing speed or load or following another route, and vehicles with metal tracks may not drive on the public road","jurisdiction":"BE-BRU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-code-2024","passageId":"p-498e0d7e8a7350900093648d","quote":"De weggebruiker moet alle maatregelen treffen waardoor beschadiging van de weg vermeden kan worden. Hiertoe moeten de bestuurders, hetzij hun snelheid matigen of de lading van hun voertuig verminderen, hetzij een andere weg volgen."},{"id":"e2","sourceId":"brussels-public-road-code-2024","passageId":"p-3c9f3730c4123846a82daf57","quote":"Voertuigen met metalen rupsbanden mogen niet op de openbare weg rijden. Deze bepalingen gelden niet voor de voertuigen van de krijgsmacht."},{"id":"e3","sourceId":"brussels-public-road-code-2024","passageId":"p-c6188d3a919beb78120e861f","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad."}],"actor":{"text":"Road users and drivers on the Brussels public road, including drivers of tracked construction machinery.","evidenceIds":["e1","e2"]},"action":{"text":"Must avoid damaging the road (reduce speed or load, or take another route) and must not drive vehicles with metal tracks on the public road.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Military vehicles are excepted from the metal-track ban.","evidenceIds":["e2"]}],"timing":[{"text":"Applies from 1 June 2027 (art. 26).","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brussels government decree of 29 August 2024 on the Brussels Code of the public road, text updated to 29 June 2026 (SHA-256 064b1486…, source status FUTURE_EFFECTIVE). The Justel copy replaces accented characters with a placeholder character, which the quotations keep. Amendments after 29 June 2026 were not verified.","Under its art. 26 the decree enters into force on 1 June 2027 (art. 24 earlier); until then the corresponding rules of the royal decree of 1 December 1975 apply in Brussels (not verified here). It applies together with the federal Code of the public road (royal decree of 3 June 2024), whose definitions it adopts (art. 1).","Whether a tracked machine working within a fenced works zone on the public road under a works permit is 'driving on the public road' is not settled by this text; check the works permit and the road manager's conditions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-2f18af0a-44d7-4977-865d-ba027353db15

- inputSha256: `1dfefdbad94f91e3be97dc946ca46e331ce8f96d6c3c9fb928ed1ff81481c775`
- dependencyDigests: `{}`
- passages: brussels-roadworks-decree-2019-gazette-annexes/p-d7a9a217b863b5b2b88f144a (context), brussels-roadworks-decree-2019-gazette-annexes/p-6502319cd93582448a131ea0 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-256c77729f703ca6d6006206 (context), brussels-roadworks-decree-2019-gazette-annexes/p-c920804ef7d90df28f959e75 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-9297b5177940e5f3783b213e (cited), brussels-roadworks-decree-2019-gazette-annexes/p-e1742cfccd64c49a87554110 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2f18af0a-44d7-4977-865d-ba027353db15","kind":"obligation","title":"Brussels government decree of 28 March 2019 (alternative-fuels infrastructure, partial transposition of Directive 2014/94/EU), arts. 2-3: normal-power charging points (up to 22 kW, excluding devices of 3.7 kW or less in private homes or not mainly for charging and not public) and high-power points (above 22 kW), other than wireless or inductive ones, installed or replaced after 18 November 2017, are equipped for interoperability with at least type 2 sockets or connectors (EN 62196-2) for AC, and high-power DC points with at least 'Combo 2' connectors (EN 62196-3)","jurisdiction":"BE-BRU","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-6502319cd93582448a131ea0","quote":"1° point de recharge électrique normal : un point de recharge"},{"id":"e2","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-6502319cd93582448a131ea0","quote":"permettant le transfert d’électricité vers un véhicule électrique à une"},{"id":"e3","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-6502319cd93582448a131ea0","quote":"puissance égale ou inférieure à 22 kW, à l’exclusion des dispositifs"},{"id":"e4","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-6502319cd93582448a131ea0","quote":"d’une puissance inférieure ou égale à 3,7 kW, qui sont installés dans des"},{"id":"e5","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-6502319cd93582448a131ea0","quote":"habitations privées ou dont la fonction principale n’est pas de recharger"},{"id":"e6","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-6502319cd93582448a131ea0","quote":"des véhicules électriques, et qui ne sont pas accessibles au public;"},{"id":"e7","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-6502319cd93582448a131ea0","quote":"2° point de recharge électrique à haute puissance : un point de"},{"id":"e8","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-6502319cd93582448a131ea0","quote":"à une puissance supérieure à 22 kW;"},{"id":"e9","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-c920804ef7d90df28f959e75","quote":"§ 2. Tout point de recharge électrique normal en courant alternatif"},{"id":"e10","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-c920804ef7d90df28f959e75","quote":"(CA), à l’exclusion des postes sans fil ou à induction, qui ont été mis en"},{"id":"e11","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-c920804ef7d90df28f959e75","quote":"place ou remplacés après le 18 novembre 2017, est équipé, à des fins"},{"id":"e12","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-c920804ef7d90df28f959e75","quote":"d’interopérabilité, au minimum de socles de prises de courant ou de"},{"id":"e13","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-c920804ef7d90df28f959e75","quote":"connecteurs pour véhicules de type 2, tels que décrits dans la norme"},{"id":"e14","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-c920804ef7d90df28f959e75","quote":"EN62196-2. Dès lors que la compatibilité de type 2 est préservée, ces"},{"id":"e15","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-9297b5177940e5f3783b213e","quote":"§ 3. Tout point de recharge électrique à haute puissance, à l’exclusion"},{"id":"e16","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-9297b5177940e5f3783b213e","quote":"des postes sans fil ou à induction, qui ont été mis en place ou remplacés"},{"id":"e17","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-9297b5177940e5f3783b213e","quote":"après le 18 novembre 2017, répond aux spécifications techniques"},{"id":"e18","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-9297b5177940e5f3783b213e","quote":"1° les points de recharge à haute puissance en courant alternatif (CA)"},{"id":"e19","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-9297b5177940e5f3783b213e","quote":"minimum de connecteurs de type 2, tels que décrits dans la norme"},{"id":"e20","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-9297b5177940e5f3783b213e","quote":"2° les points de recharge à haute puissance en courant continu (CC)"},{"id":"e21","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-9297b5177940e5f3783b213e","quote":"« Combo 2 », tels que décrits dans la norme EN62196-3."}],"actor":{"text":"Whoever installs or replaces an electric-vehicle charging point covered by the decree in the Brussels-Capital Region (the passage does not name an actor).","evidenceIds":["e9","e11"]},"action":{"text":"Equip normal-power AC points with at least type 2 sockets or connectors and high-power points with type 2 (AC) or Combo 2 (DC) connectors.","evidenceIds":["e9","e12","e13","e15","e17","e18","e19","e20","e21"]},"conditions":[{"text":"Normal-power point: up to 22 kW; devices of 3.7 kW or less installed in private homes or not mainly for charging, and not public, are not normal-power points under the definition.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},{"text":"High-power point: above 22 kW.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"Wireless and inductive charging stations are excluded.","evidenceIds":["e10","e16"]},{"text":"Type 2 sockets may carry devices such as mechanical shutters if type 2 compatibility is kept.","evidenceIds":["e14"]}],"timing":[{"text":"Applies to points installed or replaced after 18 November 2017.","evidenceIds":["e11","e17"]}],"quantities":[{"text":"22 kW and 3.7 kW thresholds.","evidenceIds":["e3","e4","e8"]}],"limitations":["Research package rq-a4b295691c8d6d286db00a0294be2349. Source brussels-roadworks-decree-2019-gazette-annexes: Belgian Official Gazette of 29 April 2019, since 10 December 2026 an excerpt of that issue (PDF pages 220 to 266: the charging-points decree of 28 March 2019, the road-works decree and its annexes 1 to 6), extracted from PDF in two columns (French left, Dutch right, joined on one extracted line). The evidence was first read in the whole issue (SHA-256 b7257ce8…) and was rebound to the excerpt on 10 December 2026: new hash and passage IDs, same wording, every quote checked again as an exact substring. The Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road is printed on Gazette pages 41246-41263. Quotes are fragments of the French column; the Dutch column on the same lines is the equally authentic Dutch text. The extraction renders m² as 'm_'.","This is a separate act printed in the same Gazette issue, not part of the road-works decree: the decree of the Brussels government of 28 March 2019 'portant des mesures d'exécution sur le déploiement d'une infrastructure pour carburants alternatifs' (C-2019/40922). Its title is in passage p-bff5b6615bb790315ebaed98 and its preamble in p-4f3057cbbca16c5974701d6d; it is printed on Gazette pages 41244-41246. Art. 1 says it partially transposes Directive 2014/94/EU. The decree has no article on its entry into force.","Whether art. 3 applies only to points open to the public is not settled by pars. 2-3 alone (par. 1 speaks of points open to the public); the definitions exclude small private non-public devices. Read the whole decree, the Directive and later Brussels rules (e.g. on charging infrastructure in buildings) before use; AREI/RGIE installation rules are separate.","Art. 3, par. 4 (operator's freedom to buy electricity and offer contract-based services) and art. 4 (hydrogen refuelling points) were read as context only.","Language discrepancy: the French column applies art. 3, pars. 2 and 3 to points 'mis en place ou remplacés après le 18 novembre 2017' (after that date), the Dutch column to points 'die met ingang van 18 november 2017 in gebruik worden genomen of worden vernieuwd' (from that date, taken into use or renewed). The proposition follows the French wording. Whether the decree and the Directive it transposes are still in force (later EU and Brussels rules on charging infrastructure are not archived here) was not checked.","No executable rule. Empty collections do not imply that no conditions, exceptions, timing or quantities exist. Unreviewed research (PROPOSED); verify the original Gazette text in both languages, later amendments and the provisions of the ordinance it executes before any use."]}
```

## lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9

- inputSha256: `25e2fd02492c042e5a0a687f23ecead18a4451133bd35a503b8abdbe4a316079`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-08-13/p-5a910d2167b313c5fa98e82c (context), arei-amendment-royal-decree-2026-08-13/p-3501155fd83e314914ec267d (cited), arei-amendment-royal-decree-2026-08-13/p-956619f0d723404d1dfd1ed6 (cited), arei-amendment-royal-decree-2026-08-13/p-8dee6a3e4ce57861467d5333 (context), arei-amendment-royal-decree-2026-08-13/p-6ab3e8689f5f84e8589f956d (context), arei-amendment-royal-decree-2026-08-13/p-ec8cfdaad3e8b248e36aab7f (cited), arei-amendment-royal-decree-2026-08-13/p-7447f0caf412680f47e28602 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9","kind":"obligation","title":"AREI conforming periodic control report records renewed endorsement of plans","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-3501155fd83e314914ec267d","quote":"Indien de installatie conform is, vermeldt het verslag van het controlebezoek bovendien dat het (de) eendraadsschema('s) en het (de) situatieplan(en) opnieuw geviseerd werden door het erkend organisme."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-956619f0d723404d1dfd1ed6","quote":"Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-ec8cfdaad3e8b248e36aab7f","quote":"Publicatie: 15 september 2026"}],"actor":{"text":"Recognised inspection body and control visit report issuer.","evidenceIds":["e1"]},"action":{"text":"State in the control visit report that the single-line diagram(s) and location plan(s) were endorsed again by the recognised body.","evidenceIds":["e1"]},"conditions":[{"text":"Installation is conforming under the amended subsection 6.5.7.2(b.6).","evidenceIds":["e1"]}],"timing":[{"text":"Applies to the control visit report; amendment effective first day of second month after publication, implying 1 November 2026.","evidenceIds":["e1","e2","e3"]}],"limitations":["Research package rq-1238360db2061f1fd71666f843056d6e; archived Royal Decree of 13 August 2026, NUMAC 2026006432. Article 4 and archived publication metadata indicate 1 November 2026; verify authentic publication, later changes, transition and current consolidated Book 1 before operational use.","The Report to the King is interpretive context, not independently binding wording. No executable rule. Empty collections do not imply absence.","Verify scope and the other reporting requirements of subsection 6.5.7.2. Does not itself prescribe the inspection interval."]}
```

## lk-8c76d543-5b0c-4327-a3a4-d5b8ab065ce1

- inputSha256: `096f05d800084eb410728fc442fcd733211db26081973affb9719d9aee9d29b5`
- dependencyDigests: `{"lk-0f388d63-fdbc-405d-ac6e-1d02c8b8d297": "d0e3a704fd46f40e001c622cd310459bb090f47f360f69d531bd6e5d6be1f686", "lk-776769e8-ddec-4564-8eed-fd960f1ef36c": "f1acf8f1e124477b7c32d3d1541b78c528bb7795d7d32b2265810dc3be336705"}`
- passages: eu-driving-times-regulation-561-2006/p-ce5e81358f8ce5add6295ef0 (context), eu-driving-times-regulation-561-2006/p-bf7ee8031c289f85a3aba260 (cited), eu-driving-times-regulation-561-2006/p-148f87920c29d12a6b24b739 (context), eu-driving-times-regulation-561-2006/p-2cf6e18a7d42caaa88f745d5 (context), eu-driving-times-regulation-561-2006/p-d6d594c922620a5b29238f4c (cited), eu-driving-times-regulation-561-2006/p-345226454060e9557c296290 (context), eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-95ff0c1e7397c9c4c9bb49df (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-964aff1263e691484fb53cf3 (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-cdd2c8e75b666f73db082cec (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-f3699c950026c88ef09ff85b (context), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-f9a55a67f247228df73605c7 (cited), eu-uk-trade-cooperation-agreement-consolidated-2025-01-04/p-c26844da2320b0db863168bd (context), eu-driving-times-regulation-561-2006/p-7addc1c2f58720f7775614e6 (context), eu-driving-times-regulation-561-2006/p-764b4abe0dc0a3a746db2e0b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-8c76d543-5b0c-4327-a3a4-d5b8ab065ce1","kind":"obligation","title":"Regulation (EC) No 561/2006, Article 10(3): a transport undertaking is liable for infringements committed by its drivers, also in another Member State or a third country; a Member State may make that liability depend on the undertaking's own infringement of Article 10(1) and (2)","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bf7ee8031c289f85a3aba260","quote":"De vervoersonderneming is aansprakelijk voor inbreuken van de bestuurders van de onderneming, ook wanneer die inbreuken zijn begaan op het grondgebied van een andere lidstaat of van een derde land."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-d6d594c922620a5b29238f4c","quote":"„vervoersonderneming”: een natuurlijke persoon, een rechtspersoon, een vereniging of een groep mensen zonder rechtspersoonlijkheid, met of zonder winstoogmerk, of een officiële instantie, met eigen rechtspersoonlijkheid of afhankelijk van een autoriteit met een rechtspersoonlijkheid, die zich bezighoudt met wegvervoer voor rekening van derden of voor eigen rekening;"},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e4","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of"},{"id":"e5","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd."},{"id":"e6","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"uitsluitend binnen de Gemeenschap; of"},{"id":"e7","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e8","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bf7ee8031c289f85a3aba260","quote":"Onverminderd het recht van de lidstaten om de vervoersondernemingen volledig aansprakelijk te stellen, kunnen de lidstaten die aansprakelijkheid laten afhangen van de vraag of de onderneming een inbreuk tegen de leden 1 en 2 heeft begaan."},{"id":"e9","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bf7ee8031c289f85a3aba260","quote":"De lidstaten mogen alle bewijsstukken in overweging nemen die kunnen staven dat de vervoersonderneming redelijkerwijs niet aansprakelijk kan worden gesteld voor de begane inbreuk."},{"id":"e10","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"Deze verordening is niet van toepassing op wegvervoer door:"},{"id":"e11","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e12","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of"},{"id":"e13","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e14","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e15","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;"},{"id":"e16","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;"},{"id":"e17","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-964aff1263e691484fb53cf3","quote":"Bestuurders van voertuigen die ritten als bedoeld in artikel 462 uitvoeren:"},{"id":"e18","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-964aff1263e691484fb53cf3","quote":"houden zich aan de voorschriften inzake rij- en werktijden, rusttijden, pauzes en het gebruik van tachografen overeenkomstig bijlage 31, deel B, afdelingen 2 tot en met 4."},{"id":"e19","sourceId":"eu-uk-trade-cooperation-agreement-consolidated-2025-01-04","passageId":"p-f9a55a67f247228df73605c7","quote":"Ondernemers van goederenvervoer over de weg uit een Partij zijn aansprakelijk voor inbreuken van hun bestuurders, ook wanneer die inbreuken zijn begaan op het grondgebied van de andere Partij."},{"id":"e20","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-764b4abe0dc0a3a746db2e0b","quote":"Deze verordening treedt in werking op 11 april 2007, met uitzondering van artikel 10, lid 5, artikel 26, leden 3 en 4, en artikel 27, die in werking treden op 1 mei 2006."}],"actor":{"text":"The transport undertaking (Article 4(p)): a natural or legal person, an association or group without legal personality, whether profit-making or not, or an official body, that engages in road transport for third parties or on its own account. A company that carries its own goods is therefore included.","evidenceIds":["e1","e2"]},"action":{"text":"Is liable for infringements committed by drivers of the undertaking, even if the infringement was committed on the territory of another Member State or of a third country.","evidenceIds":["e1"]},"conditions":[{"text":"A driver of the undertaking has committed an infringement.","evidenceIds":["e1"]},{"text":"The transport falls within the Regulation (Article 2): carriage of goods with a maximum permissible mass of the vehicles, including any trailer or semi-trailer, of more than 3.5 tonnes; from 1 July 2026 also carriage of goods in international transport or cabotage with a maximum permissible mass, including any trailer or semi-trailer, of more than 2.5 tonnes; or carriage of passengers by vehicles constructed or permanently adapted, and intended, to carry more than nine persons including the driver. The transport takes place exclusively within the EU, or between the EU, Switzerland and the EEA countries.","evidenceIds":["e3","e4","e5","e6","e7"]}],"exceptions":[{"text":"Without prejudice to their right to hold transport undertakings fully liable, Member States may make this liability depend on whether the undertaking has infringed Article 10(1) and (2).","evidenceIds":["e8"]},{"text":"Member States may consider any evidence showing that the transport undertaking cannot reasonably be held liable for the infringement committed.","evidenceIds":["e9"]},{"text":"The Regulation does not apply to the transport listed in Article 3. Examples: point (aa), vehicles or combinations of not more than 7.5 tonnes used to carry materials, equipment or machinery that the driver needs for their work, or to deliver goods produced on a craft basis, only within a radius of 100 km from the base of the undertaking, if driving is not the driver's main activity and the transport is not for third parties; point (h), non-commercial goods transport with vehicles or combinations of not more than 7.5 tonnes; point (ha), own-account goods transport above 2.5 but not above 3.5 tonnes, trailers included, if driving is not the main activity of the person who drives. The other points are not restated.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16"]},{"text":"For goods journeys between the EU and the United Kingdom under Article 462 of the EU-UK Trade and Cooperation Agreement, drivers comply with Annex 31, Part B, Sections 2 to 4 of that Agreement (Article 465(1)(b)). Section 2, Article 7(3), contains the corresponding liability of road haulage operators of a Party, also for infringements on the territory of the other Party.","evidenceIds":["e17","e18","e19"]}],"timing":[{"text":"In force since 11 April 2007 (Article 29).","evidenceIds":["e20"]}],"limitations":["UNKNOWN: whether Belgium holds undertakings fully liable or uses the option to make liability depend on an infringement of Article 10(1) and (2), and how it treats exculpatory evidence. The archived Royal Decree of 17 October 2016 (tachograph-royal-decree-2016) does not state a choice. Its Article 46 makes infringements found in Belgium punishable also if committed in another Member State or a third country, but does not say who is liable.","Article 10(3) does not name the rules infringed; it is read here as infringements of this Regulation. For infringements of the tachograph rules, Article 33(3) of Regulation (EU) No 165/2014 has its own liability rule, with a similar option for Member States; it is not recorded here.","Article 10(3) speaks of \"the drivers of the undertaking\", whereas Article 10(1) and Article 33(3) of Regulation (EU) No 165/2014 expressly include drivers put at its disposal. Whether Article 10(3) covers hired-in drivers is not decided here. The text does not say whether the liability is criminal, administrative or civil, nor that the driver is freed from liability.","Article 10 is not among the articles named in Article 13(1) (exceptions to Articles 5 to 9) and Article 14(1) (exceptions to Articles 6 to 9). Article 14(2), on urgent temporary exceptions of at most 30 days, names no articles, and Article 13(3) allows, with Commission approval, limited exceptions to the Regulation for defined areas with fewer than five inhabitants per square kilometre. Whether Belgium has made an exception under either is not in the archived texts: UNKNOWN.","For international transport partly outside the areas of Article 2(2) the AETR applies instead of the Regulation (Article 2(3), see lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003). The text of the AETR is not archived, so whether it has the same rule is UNKNOWN.","Belgian penalties: Article 46 of the Royal Decree of 17 October 2016 (tachograph-royal-decree-2016, p-e006d586def825064bcfef69) refers for infringements of the Regulation to Articles 2 and 2bis of the Act of 18 February 1969 or Articles 4 and 4bis of the Act of 21 June 1985. Neither Act is archived, so the penalties are UNKNOWN.","Read in the archived Dutch consolidation of Regulation (EC) No 561/2006 of 31 December 2024, which is not the authentic text. That is a consolidation date, not a date of application; later amendments are not archived and stay unknown. The English wording is a translation. Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2007-04-11","note":"Entry into force of the Regulation (Article 29).","evidenceIds":["e20"]},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-0f388d63-fdbc-405d-ac6e-1d02c8b8d297","evidenceIds":["e8"],"note":"The option for Member States refers to an infringement of Article 10(1), stated in that record."},{"type":"DEPENDS_ON","target":"lk-776769e8-ddec-4564-8eed-fd960f1ef36c","evidenceIds":["e8"],"note":"The option for Member States refers to an infringement of Article 10(2), stated in that record."}]}
```

## lk-9bed14c9-598c-49b5-8af1-fb73b030dc49

- inputSha256: `20213cd18c208d82728cece24283899b81464bc9ac65af0e1c437477c8e336a8`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-470e57b5780cfbd7ba7b882c (context), arei-amendment-royal-decree-2026-07-20/p-4dca679c7803382e7a285ffb (cited), arei-amendment-royal-decree-2026-07-20/p-bb300560ccaee39c4be39b42 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9bed14c9-598c-49b5-8af1-fb73b030dc49","kind":"exception","title":"AREI Book 3 temporary high-voltage overhead line supports exempt from foundation wording","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-4dca679c7803382e7a285ffb","quote":"Steunen van hoogspanningsluchtlijnen worden bevestigd op of in funderingen met uitzondering van steunen van tijdelijke hoogspanningsluchtlijnen."}],"actor":{"text":"Supports of high-voltage overhead lines.","evidenceIds":["e1"]},"action":{"text":"The amended subsection 7.1.6.3(b.2) requires fixing supports on or in foundations, except temporary high-voltage overhead line supports.","evidenceIds":["e1"]},"exceptions":[{"text":"Temporary high-voltage overhead line supports are excluded from this specific foundation requirement.","evidenceIds":["e1"]}],"limitations":["Research package rq-edaf4f19e610056a7f5a14b304891048; Royal Decree of 20 July 2026, NUMAC 2026005788. Book 3 chapter 7.1 concerns electricity transmission and distribution installations; not general building wiring. Independent verification required.","The exception does not remove other stability or safety duties; read the consolidated subsection and article 4.","No executable rule. Empty collections do not imply absence. Commencement must be verified against article 36 and authentic publication."]}
```

## lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85

- inputSha256: `87182b669dca1d579c04eaf8b9c733a89be371b7b1dbd6a95f5fe3b2b1fb121a`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-08-13/p-d2b30ff0e4fbbcd29a229386 (context), arei-amendment-royal-decree-2026-08-13/p-5a910d2167b313c5fa98e82c (cited), arei-amendment-royal-decree-2026-08-13/p-3501155fd83e314914ec267d (context), arei-amendment-royal-decree-2026-08-13/p-956619f0d723404d1dfd1ed6 (cited), arei-amendment-royal-decree-2026-08-13/p-8dee6a3e4ce57861467d5333 (context), arei-amendment-royal-decree-2026-08-13/p-6ab3e8689f5f84e8589f956d (context), arei-amendment-royal-decree-2026-08-13/p-ec8cfdaad3e8b248e36aab7f (cited), arei-amendment-royal-decree-2026-08-13/p-7447f0caf412680f47e28602 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85","kind":"obligation","title":"AREI conforming installation conformity report records endorsed plans and next visit deadline","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-5a910d2167b313c5fa98e82c","quote":"Indien de installatie conform is, bevestigt het verslag van de gelijkvormigheidscontrole dat de agent-bezoeker het (de) eendraadsschema('s) en het (de) situatieplan(en) voor gezien heeft getekend."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-5a910d2167b313c5fa98e82c","quote":"Bovendien vermeldt hij de datum waarop het in hoofdstuk 6.5. van het Boek 1 voorziene controlebezoek uiterlijk moet plaatshebben."},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-956619f0d723404d1dfd1ed6","quote":"Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e4","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-ec8cfdaad3e8b248e36aab7f","quote":"Publicatie: 15 september 2026"}],"actor":{"text":"Inspection agent preparing the conformity inspection report.","evidenceIds":["e1","e2"]},"action":{"text":"Record that the single-line diagram(s) and location plan(s) have been signed as seen; state the latest date of the control visit under Book 1 chapter 6.5.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Installation declared conforming under the amended subsection 6.4.6.4(b.6).","evidenceIds":["e1"]}],"timing":[{"text":"Report includes the latest control-visit date; amendment effective first day of second month after publication, implying 1 November 2026.","evidenceIds":["e2","e3","e4"]}],"limitations":["Research package rq-1238360db2061f1fd71666f843056d6e; archived Royal Decree of 13 August 2026, NUMAC 2026006432. Article 4 and archived publication metadata indicate 1 November 2026; verify authentic publication, later changes, transition and current consolidated Book 1 before operational use.","The Report to the King is interpretive context, not independently binding wording. No executable rule. Empty collections do not imply absence.","Verify the surrounding subsection and installation category. Do not infer the inspection interval from this wording; chapter 6.5 determines it."]}
```

## lk-bdfb1dde-98cc-4345-8cea-a84ef6ab5ed7

- inputSha256: `a99e97d5d348b21703080117291cd4183c0336971d054de1eb87b472aebd6192`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-c6150b9715ee7f61d4ea7bac (context), arei-amendment-royal-decree-2026-07-20/p-023941382c71827971e97f83 (cited), arei-amendment-royal-decree-2026-07-20/p-43a419b99cb925f7dee013ed (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bdfb1dde-98cc-4345-8cea-a84ef6ab5ed7","kind":"amendment","title":"AREI Book 3 mechanical stability rules distinguish overhead line categories","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-023941382c71827971e97f83","quote":"De voorschriften hieronder vermeldt in de punten d.1. tot en met d.10. zijn van toepassing op steunen van luchtlijnen op laagspanning en van hoogspanningsluchtlijnen van de 1e categorie."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-023941382c71827971e97f83","quote":"De nieuwe steunen en aanpassingen van bestaande steunen van hoogspanningsluchtlijnen van de 2e categorie worden uitgevoerd volgens de regels van goed vakmanschap wat betreft hun mechanische stabiliteit."},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-023941382c71827971e97f83","quote":"In afwijking van het voorgaande alinea is het toegestaan om voor de bestaande steunen van hoogspanningsluchtlijnen van de 2e categorie te voldoen aan de regels van goed vakmanschap van toepassing op het ogenblik van hun installatie wat betreft hun mechanische stabiliteit."}],"actor":{"text":"Supports of low-voltage and high-voltage overhead lines.","evidenceIds":["e1"]},"action":{"text":"Article 17 limits points d.1–d.10 to low-voltage lines and first-category high-voltage lines; new and modified second-category supports follow good workmanship rules for mechanical stability.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"For existing second-category supports, the text permits the good-workmanship rules applicable at installation for mechanical stability.","evidenceIds":["e3"]}],"limitations":["Research package rq-edaf4f19e610056a7f5a14b304891048; Royal Decree of 20 July 2026, NUMAC 2026005788. Book 3 chapter 7.1 concerns electricity transmission and distribution installations; not general building wiring. Independent verification required.","Determine line category, installation date and whether a support is new, modified or existing before interpreting applicability; do not treat this as engineering design approval.","No executable rule. Empty collections do not imply absence. Commencement must be verified against article 36 and authentic publication."]}
```

## lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a

- inputSha256: `e0521a53a755d4c18d987876d514d4ed79a971f6bf5526933e703721f4cf11d9`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-08-13/p-b4fc47ef91d8b5e0c570b88d (context), arei-amendment-royal-decree-2026-08-13/p-d2b30ff0e4fbbcd29a229386 (cited), arei-amendment-royal-decree-2026-08-13/p-5a910d2167b313c5fa98e82c (context), arei-amendment-royal-decree-2026-08-13/p-c49fcad3a97b0a874d6ae8d0 (context), arei-amendment-royal-decree-2026-08-13/p-e315ac85b017b0c494d68963 (cited), arei-amendment-royal-decree-2026-08-13/p-28bab5adf41643ae1f7f5ab2 (context), arei-amendment-royal-decree-2026-08-13/p-3501155fd83e314914ec267d (context), arei-amendment-royal-decree-2026-08-13/p-956619f0d723404d1dfd1ed6 (cited), arei-amendment-royal-decree-2026-08-13/p-8dee6a3e4ce57861467d5333 (context), arei-amendment-royal-decree-2026-08-13/p-6ab3e8689f5f84e8589f956d (context), arei-amendment-royal-decree-2026-08-13/p-ec8cfdaad3e8b248e36aab7f (cited), arei-amendment-royal-decree-2026-08-13/p-7447f0caf412680f47e28602 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a","kind":"amendment","title":"AREI amendment removes specified domestic residual-current device sealing provisions","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-d2b30ff0e4fbbcd29a229386","quote":"wordt de derde alinea opgeheven."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-e315ac85b017b0c494d68963","quote":"De artikelen 1 tot en met 3 heffen de voorschriften op inzake het verplicht verzegelen van differentieelstroombeschermingsinrichtingen die aan het begin van een huishoudelijke elektrische installatie zijn geplaatst."},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-956619f0d723404d1dfd1ed6","quote":"Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e4","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-ec8cfdaad3e8b248e36aab7f","quote":"Publicatie: 15 september 2026"}],"actor":{"text":"Regulatory amendment of Book 1, concerning domestic electrical installations.","evidenceIds":["e1","e2"]},"action":{"text":"Repeals the third paragraph of subsection 4.2.4.3(b); the report explains that articles 1–3 remove specified mandatory sealing requirements for residual-current protective devices at the start of domestic electrical installations.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Domestic installations and the specific sealing provisions amended by this decree.","evidenceIds":["e2"]}],"timing":[{"text":"First day of the second month after publication; archived publication date 15 September 2026 implies 1 November 2026.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-1238360db2061f1fd71666f843056d6e; archived Royal Decree of 13 August 2026, NUMAC 2026006432. Article 4 and archived publication metadata indicate 1 November 2026; verify authentic publication, later changes, transition and current consolidated Book 1 before operational use.","The Report to the King is interpretive context, not independently binding wording. No executable rule. Empty collections do not imply absence.","Read the complete prior and amended subsections 4.2.4.3, 6.4.6.4 and 6.5.7.2. Removal of sealing requirements does not remove other electrical protections or authorize unsafe work."]}
```

## lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a

- inputSha256: `9a9d8fd244b65156dffa270041e71939bdeae3cd964c0dff1eec734cca6ce5bd`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-3bcf1609e0e3e078d498675c (context), arei-amendment-royal-decree-2026-07-20/p-22a5f98a03a3ce1da345486c (cited), arei-amendment-royal-decree-2026-07-20/p-41f5adf44e85955ebb5413f0 (context), arei-amendment-royal-decree-2026-07-20/p-bfaeccb55f4277291b4fa4c8 (context), arei-amendment-royal-decree-2026-07-20/p-b0944917b2c6e77705a46f36 (cited), arei-amendment-royal-decree-2026-07-20/p-b7b96ab846f77480066c904d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a","kind":"deadline","title":"AREI July 2026 amendment commencement clause conflicts with archive metadata","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-22a5f98a03a3ce1da345486c","quote":"Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-b0944917b2c6e77705a46f36","quote":"Publicatie: 10 augustus 2026"},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-b0944917b2c6e77705a46f36","quote":"Inwerkingtreding : 10 augustus 2026"}],"actor":{"text":"Royal Decree of 20 July 2026 amending Book 3 chapter 7.1.","evidenceIds":["e1"]},"action":{"text":"Article 36 states that the decree enters into force on the first day of the second month after the month of publication.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Article 36 implies 1 October 2026 from the recorded publication date, but metadata says 10 August 2026; authoritative verification pending.","evidenceIds":["e1","e2","e3"]}],"limitations":["Research package rq-edaf4f19e610056a7f5a14b304891048; Royal Decree of 20 July 2026, NUMAC 2026005788. Book 3 chapter 7.1 concerns electricity transmission and distribution installations; not general building wiring. Independent verification required.","Article 36 and publication metadata imply 1 October 2026, but the archive's commencement metadata states 10 August 2026. Verify authentic publication, corrigenda and current consolidated version; no effective date is treated as independently established.","No executable rule. Empty collections do not imply absence. Commencement must be verified against article 36 and authentic publication."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-public-road-code-2024 p-e0ca02d71bce4ed61f081b84 (context by lk-140f79dd-cb87-4f6c-89d9-2e8e77892da7)

```text
Art. 18. § 1. Als de voertuigen niet verlicht moeten zijn worden de ladingen die meer dan één meter buiten het achtereinde van het voertuig uitsteken, gesignaleerd door een vierkantig bord dat zo aan het grootste uitstekende gedeelte van de lading bevestigd wordt dat het zich bestendig in een verticaal vlak loodrecht op het langsvlak door het midden van het voertuig bevindt. Dit bord heeft een zijde van 0,50 meter en is in afwisselende rode en witte strepen van ongeveer 75 mm breed geschilderd. Een diagonaallijn van het vierkant is rood. De rode strepen moeten voorzien zijn van retro-reflecterende producten.
§ 2. Als de voertuigen verlicht moeten zijn worden de ladingen die meer dan één meter buiten het achtereinde van het voertuig uitsteken, gesignaleerd door het hierboven beschreven bord, aangevuld met een naar achteren gericht rood licht, en een oranje reflector aan elke zijkant.
Het hoogste punt van het lichtdoorlatende of weerkaatsend gedeelte van de voor het signaleren van het achtereinde van een lading gebezigde middelen mag zich op niet meer dan 1,60 meter boven de grond bevinden.
Het laagste punt ervan mag zich op niet minder dan 0,40 meter boven de grond bevinden.
Bovendien :
1° bij een voertuig dat krachtens het technisch reglement van de auto's zijreflectoren moet voeren, moeten één of meerdere supplementaire oranje zijreflectoren op de lading aangebracht worden wanneer de afstand tussen de buitenrand van de reflector die het grootste uitstekende gedeelte van de lading signaleert, en de buitenrand van de achterste reflector van het voertuig, groter is dan 3 meter en in geen geval mag de afstand tussen de buitenranden van twee opeenvolgende reflectoren groter zijn dan 3 meter.
2° bij een voertuig dat krachtens het technisch reglement van de auto's geen zijreflectoren moet voeren, mogen één of meer oranje zijreflectoren op de lading aangebracht worden ;
3° wanneer het voertuig verlicht moet zijn, moeten de ladingen die zodanig buiten de zijkant van het voertuig komen dat hun uiterste zijkant zich op meer dan 0,40 meter van de buitenrand van het lichtdoorlatende gedeelte van het standlicht bevindt, door omtreklichten en reflectoren gesignaleerd worden.
De lichten en reflectoren die aan de voorzijde zichtbaar zijn moeten wit zijn, deze die aan de achterzijde zichtbaar zijn, moeten rood zijn.
Het lichtdoorlatende of het lichtweerkaatsende gedeelte van deze lichten of reflectoren bevindt zich op minder dan 0,40 meter van het uitstekende gedeelte.
Afdeling 2. - Uitzonderlijk vervoer
```

### brussels-public-road-code-2024 p-0aee095ebe4a522e8c562983 (cited by lk-140f79dd-cb87-4f6c-89d9-2e8e77892da7)

```text
Art. 19. § 1. De vergunning vermeldt de maatregelen die moeten genomen worden en om alle beschadiging van de openbare weg, van de aanhorigheden en kunstwerken ervan en van de aanpalende eigendommen te voorkomen.
§ 2. De minister van Openbare Werken of zijn gemachtigde kan, vooraleer een vergunning af te leveren, het storten van een borgsom vereisen. Door van een vergunning gebruik te maken verbindt de gebruiker zich ertoe de schade en de kosten te betalen die uit het vervoer kunnen voortvloeien.
Afdeling 3. - Allerhande bepalingen
```

### brussels-public-road-code-2024 p-13e7549d444d60ec1ff7f202 (context by lk-140f79dd-cb87-4f6c-89d9-2e8e77892da7, lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d)

```text
Art. 20.§ 1 Bij overtreding van de bepalingen van de artikelen 16,17 en 18 van dit besluit, moet de bestuurder zijn voertuig afladen, uitspannen of bergen in de dichtstbijgelegen plaats, zo niet zal het voertuig opgehouden worden.
Dit is ook het geval bij overtreding van de bepalingen van het technisch reglement van de auto's betreffende [1 de maximale toegelaten massa of de massa"]1 in beladen toestand van de voertuigen.
§ 2 De artikelen 7, 11, [1 12 en 17]1van dit besluit gelden niet voor de voertuigen van de administratie die dienen voor het toezicht, de controle en het onderhoud van het wegennet, als zij onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig.
[1 § 3. Met uitzondering van artikel 4 en 5 is dit besluit niet van toepassing op prioritaire voertuigen die een prioritaire opdracht uitvoeren.
Artikelen 16 tot en met 18 zijn niet van toepassing op de voertuigen van de federale politie en lokale politie en van de krijgsmacht als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig.
Artikelen 7 en 8 zijn niet van toepassing op de de bevoegde personen bedoeld in artikel 3, § 1, 2°, bij de uitoefening van hun opdracht, wanneer de aard van die opdracht dit rechtvaardigt en zij zich verplaatsen met een prioritair voertuig dat gebruikmaakt van blauwe lichten.]1
----------
(1)<BESL 2026-06-18/06, art. 8, 002; Inwerkingtreding : 09-07-2026>
```

### brussels-public-road-code-2024 p-f368821688ec54215b77d170 (context by lk-140f79dd-cb87-4f6c-89d9-2e8e77892da7, lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d)

```text
Art. 25. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en het gebruik van de openbare weg, wordt opgeheven.
```

### brussels-public-road-code-2024 p-c6188d3a919beb78120e861f (cited by lk-140f79dd-cb87-4f6c-89d9-2e8e77892da7, lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d)

```text
Art. 26.Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad.
----------
(1)<BESL 2026-06-18/06, art. 11, 002; Inwerkingtreding : 09-07-2026>
```

### brussels-public-road-code-2024 p-7f28c5d71766005926f25b9c (context by lk-140f79dd-cb87-4f6c-89d9-2e8e77892da7, lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d)

```text
Art. 27. De minister bevoegd voor Verkeersveiligheid en Vervoer over de Weg wordt belast met de uitvoering van dit besluit.
```

### brussels-public-road-code-2024 p-fcdb5c755f3298d55eb53cbc (context by lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d)

```text
Art. 5. § 1. De weggebruikers moeten onmiddellijk gevolg geven aan de aanwijzingen van de signaalgevers.
§ 2. De signaalgevers mogen aanwijzingen geven aan de weggebruikers om de veiligheid te verzekeren:
1° van het personeel van de werken op de openbare weg door de werfopzichters;
2° van uitzonderlijke voertuigen, door de begeleiders en de verkeerscoördinators.
§ 3. Met het oog op het verzekeren van een vlotte doorstroming en veilig verkeer mogen de signaalgevers de volgende aanwijzingen geven:
1° het verkeer stilleggen;
2° het verkeer omleiden via een andere reisweg.
§ 4. De signaalgevers moeten:
1° een retro-reflecterende veiligheidsvest dragen met de vermelding "signaalgever" of "signaleur" op de voorkant en de achterkant en uitgerust zijn met een schijf waarop het verkeersbord C3 afgebeeld is of met het in artikel 4, § 2, 3° van de Federale Code van de openbare weg bedoelde rood licht;
2° voor de werfopzichter, minstens 18 jaar oud zijn.
§ 5. Zij mogen op plaatsen waar het verkeer geregeld wordt door verkeerslichten, op autowegen en op autosnelwegen en op de opritten en afritten ervan geen aanwijzingen geven.
HOOFDSTUK 2. - Algemene regels voor het gebruik van de openbare weg
Afdeling 1. - Algemene gedragsregels voor de weggebruikers
```

### brussels-public-road-code-2024 p-498e0d7e8a7350900093648d (cited by lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d)

```text
Art. 6. De weggebruiker moet alle maatregelen treffen waardoor beschadiging van de weg vermeden kan worden. Hiertoe moeten de bestuurders, hetzij hun snelheid matigen of de lading van hun voertuig verminderen, hetzij een andere weg volgen.
Afdeling 2. - Snelheidsbeperkingen
```

### brussels-public-road-code-2024 p-4a94efe2bb17a0b30d529401 (context by lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d)

```text
Art. 7.De snelheid is beperkt volgens het type openbare weg:
1° buiten de bebouwde kommen:
a) tot 120 km per uur op de openbare wegen verdeeld in vier of meer rijstroken waarvan er ten minste twee bestemd zijn voor iedere rijrichting, voor zover de rijrichtingen anders dan door wegmarkeringen gescheiden zijn; de snelheid van voertuigen en slepen met een maximale toegelaten massa van meer dan 3,5 ton, van autobussen en autocars, is hier evenwel beperkt tot 90 km per uur; de lagere snelheidsbeperkingen opgelegd door het verkeersbord C43 of voortvloeiend uit artikel 8 blijven van toepassing;
b) tot 70 km per uur op de andere openbare wegen; de lagere of hogere snelheidsbeperkingen opgelegd of toegelaten door verkeersborden, of de beperkingen voortvloeiend uit artikel 8 wanneer deze lager zijn dan de andere snelheidsbeperkingen, blijven van toepassing;
2° binnen de bebouwde kommen tot 30 km per uur; op sommige openbare wegen kan evenwel een lagere of hogere snelheidsbeperking opgelegd of toegelaten worden door verkeersborden; de lagere snelheidsbeperkingen voortvloeiend uit artikel 8 blijven van toepassing;
3° op wegen voorbehouden voor voetgangers, fietsers, ruiters en bestuurders van speedpedelecs afgebakend door de borden R9 en R11 tot 30 km per uur;
4° In [1 fietszones]1 aangeduid door de borden R17 en R19 tot 30 kilometer per uur;
5°[1 binnen de erven afgebakend door de borden R5 en R7 tot 20 km per uur]1;
6° [1 in de voetgangerszones afgebakend door de borden R14 en R15, de speelstraten afgebakend door het verkeersbord C1 met onderbord M63 en de schoolstraten afgebakend door het verkeersbord C1 met onderbord M65]1tot het stapvoets rijden.
[1 7° voor motorfietsen die tussen twee rijstroken of files rijden overeenkomstig artikel 17, § 2, 6°, van de federale Code van de openbare weg, tot 50 km per uur, waarbij het snelheidsverschil tussen de motorrijder en de voertuigen op deze rijstroken of files niet meer dan 20 km per uur mag bedragen.]1
----------
(1)<BESL 2026-06-18/06, art. 4, 002; Inwerkingtreding : 09-07-2026>
```

### brussels-public-road-code-2024 p-3c9f3730c4123846a82daf57 (cited by lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d)

```text
Art. 21. Voertuigen met metalen rupsbanden mogen niet op de openbare weg rijden. Deze bepalingen gelden niet voor de voertuigen van de krijgsmacht.
HOOFDSTUK 5. - Technische voorschriften betreffende motorvoertuigen en de aanhangwagens ervan
Afdeling 1. - Drijfwerk, lawaai, rook
```

### brussels-public-road-code-2024 p-13809dd6c3e77781282c85be (context by lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d)

```text
Art. 22. De motorvoertuigen moeten zodanig afgewerkt en onderhouden zijn en bestuurd worden dat zij de veiligheid van het verkeer niet hinderen of de andere weggebruikers geen ongemak aandoen. Daartoe is het verboden:
1° op abnormale wijze olie of brandstoffen op de openbare weg te laten vallen;
2° door lawaai het publiek ongemak aan te doen of dieren te doen schrikken; in geen geval mag het geluidsniveau de grenswaarden overschrijden die vastgesteld zijn door de technische reglementen van de auto's of van de bromfietsen en motorfietsen;
3° behoudens de voorbijgaande uitlatingen van rook veroorzaakt door het aanzetten van de motor of het gebruik van de gangwissel van de voertuigen, rook te ontwikkelen die de grenswaarden overschrijdt die vastgesteld zijn door het technisch reglement van de auto's;
4° luchtbezoedelende gassen te verspreiden die de grenswaarden overschrijden die vastgesteld zijn door het technische reglement van de auto's.
Afdeling 2. - Banden
```

### brussels-roadworks-decree-2019-gazette-annexes p-d7a9a217b863b5b2b88f144a (context by lk-2f18af0a-44d7-4977-865d-ba027353db15)

```text
Article 1 . Le présent arrêté transpose partiellement la Direc- Artikel 1. Het huidige besluit voorziet in de gedeeltelijke omzetting
tive 2014/94/UE du Parlement européen et du Conseil du van de richtlijn 2014/94/EU van het Europees Parlement en de Raad
22 octobre 2014 sur le déploiement d’une infrastructure pour carburants van 22 oktober 2014 betreffende de uitrol van infrastructuur voor
alternatifs. alternatieve brandstoffen.
```

### brussels-roadworks-decree-2019-gazette-annexes p-6502319cd93582448a131ea0 (cited by lk-2f18af0a-44d7-4977-865d-ba027353db15)

```text
Art. 2. Pour l’application du présent arrêté, on entend par : Art. 2. Voor de toepassing van het huidige besluit wordt verstaan
onder:
1° point de recharge électrique normal : un point de recharge 1° oplaadpunt voor normaal vermogen: een oplaadpunt met een
permettant le transfert d’électricité vers un véhicule électrique à une vermogen van hoogstens 22 kW waarmee elektriciteit kan worden
puissance égale ou inférieure à 22 kW, à l’exclusion des dispositifs overgebracht op een elektrisch voertuig, met uitzondering van voor-
d’une puissance inférieure ou égale à 3,7 kW, qui sont installés dans des zieningen met een vermogen van hoogstens 3,7 kW, die in particuliere
habitations privées ou dont la fonction principale n’est pas de recharger huishoudens zijn geïnstalleerd of waarvan de voornaamste doelstelling
des véhicules électriques, et qui ne sont pas accessibles au public; er niet in bestaat elektrische voertuigen op te laden, en die niet publiek
toegankelijk zijn;
2° point de recharge électrique à haute puissance : un point de 2° oplaadpunt voor hoog vermogen: een oplaadpunt met een
recharge permettant le transfert d’électricité vers un véhicule électrique vermogen van meer dan 22 kW waarmee elektriciteit kan worden
à une puissance supérieure à 22 kW; overgebracht op een elektrisch voertuig;
3° exploitant : toute personne morale de droit public ou privé ou 3° exploitant: alle publieke en private rechtspersonen of alle natuur-
toute personne physique, qui offre un service de recharge électrique sur lijke personen, die een elektrische oplaaddienst aanbieden op een
un point de recharge ouvert au public; publiek toegankelijk oplaadpunt;
4° liste des installations classées : l’annexe de l’arrêté du Gouverne- 4° inrichtingsklassen: de bijlage van het besluit van de Brusselse
ment de la Région de Bruxelles-Capitale du 4 mars 1999 fixant la liste Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de
des installations de classe IB, II, IC, ID et III en exécution de l’article 4 ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing
de l’ordonnance du 5 juin 1997 relative aux permis d’environnement. van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de
milieuvergunningen.
```

### brussels-roadworks-decree-2019-gazette-annexes p-256c77729f703ca6d6006206 (context by lk-2f18af0a-44d7-4977-865d-ba027353db15)

```text
Art. 3. § 1. Un point de recharge électrique ouvert au public peut Art. 3. § 1. Een publiek toegankelijk oplaadpunt kan een oplaadpunt
être un point de recharge électrique normal ou un point de recharge voor normaal vermogen zijn of een oplaadpunt voor hoog vermogen.
électrique à haute puissance.
```

### brussels-roadworks-decree-2019-gazette-annexes p-c920804ef7d90df28f959e75 (cited by lk-2f18af0a-44d7-4977-865d-ba027353db15)

```text
§ 2. Tout point de recharge électrique normal en courant alternatif § 2. Alle oplaadpunten voor normaal vermogen met wisselstroom
(CA), à l’exclusion des postes sans fil ou à induction, qui ont été mis en (AC), met uitzondering van draadloze of inductieve apparaten, die met
place ou remplacés après le 18 novembre 2017, est équipé, à des fins ingang van 18 november 2017 in gebruik worden genomen of worden
d’interopérabilité, au minimum de socles de prises de courant ou de vernieuwd, zijn vanwege de interoperabiliteit ten minste uitgerust met
connecteurs pour véhicules de type 2, tels que décrits dans la norme contactdozen of voertuigconnectoren van het type 2, zoals nader
EN62196-2. Dès lors que la compatibilité de type 2 est préservée, ces omschreven in norm EN62196-2. Deze contactdozen kunnen uitgerust
socles de prises de courant peuvent être munis de dispositifs tels que zijn met onderdelen zoals mechanische kleppen, waarbij de type 2
des obturateurs mécaniques. compatibiliteit gewaarborgd blijft.
```

### brussels-roadworks-decree-2019-gazette-annexes p-9297b5177940e5f3783b213e (cited by lk-2f18af0a-44d7-4977-865d-ba027353db15)

```text
§ 3. Tout point de recharge électrique à haute puissance, à l’exclusion § 3. Alle oplaadpunten voor hoog vermogen met uitzondering van
des postes sans fil ou à induction, qui ont été mis en place ou remplacés draadloze of inductieve apparaten, die met ingang van 18 novem-
après le 18 novembre 2017, répond aux spécifications techniques ber 2017 in gebruik worden genomen of worden vernieuwd, voldoen
suivantes : ten minste aan de volgende technische specificaties:
1° les points de recharge à haute puissance en courant alternatif (CA) 1° oplaadpunten voor hoog vermogen met wisselstroom (AC) voor
pour véhicules électriques sont équipés, à des fins d’interopérabilité, au elektrische voertuigen zijn vanwege de interoperabiliteit ten minste
minimum de connecteurs de type 2, tels que décrits dans la norme uitgerust met connectoren van het type 2, zoals nader omschreven in
EN62196-2; norm EN62196-2;
2° les points de recharge à haute puissance en courant continu (CC) 2° oplaadpunten voor hoog vermogen met gelijkstroom (DC) voor
pour véhicules électriques sont équipés, à des fins d’interopérabilité, au elektrische voertuigen zijn vanwege de interoperabiliteit ten minste
minimum de connecteurs du système de chargement combiné de type uitgerust met connectoren van het gecombineerde AC/DC laadsysteem
« Combo 2 », tels que décrits dans la norme EN62196-3. van het type « Combo 2 », zoals nader omschreven in norm EN62196-3.
```

### brussels-roadworks-decree-2019-gazette-annexes p-e1742cfccd64c49a87554110 (context by lk-2f18af0a-44d7-4977-865d-ba027353db15)

```text
§ 4. A des fins d’interopérabilité, un point de recharge ouvert au § 4. Vanwege de interoperabiliteit is een publiek toegankelijk
public est géré par un exploitant qui dispose des facultés suivantes : oplaadpunt beheerd door een exploitant die over de volgende moge-
lijkheden beschikt:
1° l’exploitant peut acquérir librement de l’électricité auprès de tout 1° de exploitant kan vrijelijk elektriciteit aankopen bij elke leveran-
fournisseur, sous réserve de l’accord de celui-ci; cier, onder voorbehoud van diens akkoord;
41246 MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD
2° l’exploitant peut fournir aux clients des services de recharge de 2° de exploitant kan aan de cliënten oplaaddiensten van elektrische
véhicules électriques sur une base contractuelle, y compris au nom et voertuigen aanbieden op contractuele basis, met inbegrip van diensten
pour le compte de fournisseurs d’autres services. in naam en voor rekening van aanbieders van andere diensten.
```

### arei-amendment-royal-decree-2026-08-13 p-5a910d2167b313c5fa98e82c (cited by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9, lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85, lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

```text
Art. 2. In bijlage 1, boek 1, deel 6, hoofdstuk 6.4., afdeling 6.4.6., onderafdeling 6.4.6.4., van hetzelfde besluit, gewijzigd bij het koninklijk besluit van 10 juli 2022, wordt punt b.6. vervangen als volgt:
"b.6. Besluiten
Indien de installatie conform is, bevestigt het verslag van de gelijkvormigheidscontrole dat de agent-bezoeker het (de) eendraadsschema('s) en het (de) situatieplan(en) voor gezien heeft getekend. Bovendien vermeldt hij de datum waarop het in hoofdstuk 6.5. van het Boek 1 voorziene controlebezoek uiterlijk moet plaatshebben.".
```

### arei-amendment-royal-decree-2026-08-13 p-3501155fd83e314914ec267d (cited by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9, lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85, lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

```text
Art. 3. In bijlage 1, boek 1, deel 6, hoofdstuk 6.5., afdeling 6.5.7., onderafdeling 6.5.7.2., b.6., van hetzelfde besluit, gewijzigd bij de koninklijke besluiten van 10 juli 2022 en 6 oktober 2025, wordt de tweede alinea vervangen als volgt:
"Indien de installatie conform is, vermeldt het verslag van het controlebezoek bovendien dat het (de) eendraadsschema('s) en het (de) situatieplan(en) opnieuw geviseerd werden door het erkend organisme.".
```

### arei-amendment-royal-decree-2026-08-13 p-956619f0d723404d1dfd1ed6 (cited by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9, lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85, lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

```text
Art. 4. Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad.
```

### arei-amendment-royal-decree-2026-08-13 p-8dee6a3e4ce57861467d5333 (context by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9, lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85, lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

```text
Art. 5. De minister bevoegd voor Energie is belast met de uitvoering van dit besluit.
```

### arei-amendment-royal-decree-2026-08-13 p-6ab3e8689f5f84e8589f956d (context by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9, lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85, lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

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
Dossiernummer : 2026081302
Naar boven
Naar boven
```

### arei-amendment-royal-decree-2026-08-13 p-ec8cfdaad3e8b248e36aab7f (cited by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9, lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85, lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

```text
Titel
2026006432
13 AUGUSTUS 2026. - Koninklijk besluit tot wijziging van sommige bepalingen van de delen 4 en 6 van Boek 1 ingevoerd door het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie
Bron: Economie, KMO, Middenstand en Energie
Publicatie: 15 september 2026
Nummer: 2026006432
bladzijde: 50021
Dossiernummer: 2026-08-13/02
Inwerkingtreding : 1 november 2026
Deze tekst wijzigt de volgende tekst:
2019014633
```

### arei-amendment-royal-decree-2026-08-13 p-7447f0caf412680f47e28602 (context by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9, lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85, lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

```text
Inhoudstafel
```

### eu-driving-times-regulation-561-2006 p-ce5e81358f8ce5add6295ef0 (context by lk-8c76d543-5b0c-4327-a3a4-d5b8ab065ce1)

```text
Artikel 9 bis
Uiterlijk 31 december 2025 stelt de Commissie een verslag op met een beoordeling van het gebruik van autonome rijsystemen in de lidstaten. In dat verslag wordt bijzondere aandacht besteed aan de mogelijke gevolgen van deze systemen voor de rij- en rusttijden, en dient zij dit in bij het Europees Parlement en de Raad. Dat verslag gaat zo nodig vergezeld van een wetgevingsvoorstel ter wijziging van deze verordening.
▼B
HOOFDSTUK III
AANSPRAKELIJHEID VAN DE VERVOERSONDERNEMING
```

### eu-driving-times-regulation-561-2006 p-bf7ee8031c289f85a3aba260 (cited by lk-8c76d543-5b0c-4327-a3a4-d5b8ab065ce1)

```text
Artikel 10
▼M3
1.
Een vervoersonderneming mag bestuurders die zij in dienst heeft of die haar ter beschikking zijn gesteld, niet betalen, zelfs niet in de vorm van premies of loontoeslagen, naargelang de afgelegde afstand, de leveringssnelheid en/of de hoeveelheid vervoerde goederen indien dergelijke betalingen van die aard zijn de verkeersveiligheid in gevaar te brengen en/of inbreuken op deze verordening aan te moedigen.
▼B
2.
De vervoersonderneming organiseert het werk van de bestuurders zoals bedoeld in lid 1 zodanig dat deze Verordening (EEG) nr. 3821/85 en hoofdstuk II van deze verordening kunnen naleven. De vervoersonderneming instrueert de bestuurder naar behoren, en zij controleert daartoe regelmatig of het bepaalde in Verordening (EEG) nr. 3821/85 en in hoofdstuk II van de onderhavige verordening wordt nageleefd.
3.
De vervoersonderneming is aansprakelijk voor inbreuken van de bestuurders van de onderneming, ook wanneer die inbreuken zijn begaan op het grondgebied van een andere lidstaat of van een derde land.
Onverminderd het recht van de lidstaten om de vervoersondernemingen volledig aansprakelijk te stellen, kunnen de lidstaten die aansprakelijkheid laten afhangen van de vraag of de onderneming een inbreuk tegen de leden 1 en 2 heeft begaan. De lidstaten mogen alle bewijsstukken in overweging nemen die kunnen staven dat de vervoersonderneming redelijkerwijs niet aansprakelijk kan worden gesteld voor de begane inbreuk.
4.
Ondernemingen, expediteurs, bevrachters, touroperators, hoofd‐ en onderaannemers en uitleenbedrijven voor bestuurders zorgen ervoor dat contractueel overeengekomen tijdschema's voor het vervoer aan deze verordening voldoen.
5.
a)
Een vervoersonderneming die gebruikmaakt van voertuigen die zijn uitgerust met een controleapparaat dat in overeenstemming is met bijlage I B van Verordening (EEG) nr. 3821/85 en die onder het toepassingsgebied en de bepalingen van deze verordening vallen:
i)
zorgt ervoor dat alle relevante gegevens zo vaak als is voorgeschreven door de lidstaat, van de voertuigunit en de bestuurderskaart worden overgebracht. Tevens brengt de vervoersonderneming de relevante gegevens frequenter over om ervoor te zorgen dat alle door of voor die onderneming verrichte activiteiten worden overgebracht;
ii)
zorgt ervoor dat alle gegevens die van de voertuigunit en de bestuurderskaart worden overgebracht gedurende ten minste twaalf maanden vanaf de registratie ervan worden bewaard en op verzoek van de met controle belaste ambtenaar in de vestigingen van de onderneming rechtstreeks of op afstand toegankelijk zijn;
b)
```

### eu-driving-times-regulation-561-2006 p-148f87920c29d12a6b24b739 (context by lk-8c76d543-5b0c-4327-a3a4-d5b8ab065ce1)

```text
in dit lid heeft „overbrengen” de betekenis die daaraan wordt toegekend in Verordening (EEG) nr. 3821/85, bijlage I B, hoofdstuk I, onder s);
c)
de uiterste termijn waarbinnen de relevante gegevens ingevolge alinea a), onder i), moeten worden overgebracht, kan door de Commissie worden vastgesteld volgens de raadplegingsprocedure van artikel 24, lid 2.
HOOFDSTUK IV
UITZONDERINGEN
```

### eu-driving-times-regulation-561-2006 p-2cf6e18a7d42caaa88f745d5 (context by lk-8c76d543-5b0c-4327-a3a4-d5b8ab065ce1)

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

### eu-driving-times-regulation-561-2006 p-d6d594c922620a5b29238f4c (cited by lk-8c76d543-5b0c-4327-a3a4-d5b8ab065ce1)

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

### eu-driving-times-regulation-561-2006 p-345226454060e9557c296290 (context by lk-8c76d543-5b0c-4327-a3a4-d5b8ab065ce1)

```text
▼M3
r)
„niet-commercieel vervoer”: elk ander vervoer over de weg dan vervoer voor rekening van derden of voor eigen rekening, waarvoor geen directe of indirecte vergoeding wordt ontvangen en dat geen directe of indirecte inkomsten genereert voor de bestuurder van het voertuig of voor anderen en geen verband houdt met een beroeps- of handelsactiviteit.
▼B
HOOFDSTUK II
BEMANNING, RIJTIJDEN, ONDERBREKINGEN EN RUSTTIJDEN
```

### eu-driving-times-regulation-561-2006 p-e60dff5f537b72c9c446f65b (context by lk-8c76d543-5b0c-4327-a3a4-d5b8ab065ce1)

```text
Artikel 1
Deze verordening geeft voorschriften voor de rijtijden, de onderbrekingen en de rusttijden van bestuurders in het wegvervoer van goederen en personen, met als doel de voorwaarden voor concurrentie tussen verschillende wijzen van vervoer over land te harmoniseren, met name met betrekking tot de wegvervoersector, en ter verbetering van de werkomstandigheden en de verkeersveiligheid. De verordening heeft tevens tot doel betere controle en handhaving door de lidstaten en betere arbeidsomstandigheden in de wegvervoerssector te bevorderen.
```

### eu-driving-times-regulation-561-2006 p-aad2f7fedae942cb597b69da (cited by lk-8c76d543-5b0c-4327-a3a4-d5b8ab065ce1)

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

### eu-driving-times-regulation-561-2006 p-f9c0a2e986dd59ee5e9ad13e (context by lk-8c76d543-5b0c-4327-a3a4-d5b8ab065ce1)

```text
voertuigen die zijn ingeschreven in de Gemeenschap of in landen die overeenkomstsluitende partij zijn bij de AETR, voor de gehele rit.
b)
voertuigen die zijn ingeschreven in een derde land dat geen overeenkomstsluitende partij is bij de AETR, alleen voor het gedeelte van de rit dat plaatsvindt op het grondgebied van de Gemeenschap of van landen die overeenkomstsluitende partij zijn bij de AETR.
De bepalingen van de AETR dienen in overeenstemming gebracht te worden met de bepalingen van deze verordening, opdat de belangrijkste bepalingen van deze verordening, middels de AETR, van toepassing zouden zijn op zulke voertuigen voor enig deel van de rit dat wordt afgelegd binnen de Gemeenschap.
```

### eu-driving-times-regulation-561-2006 p-6569e28506651d81ff2aa429 (cited by lk-8c76d543-5b0c-4327-a3a4-d5b8ab065ce1)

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

### eu-driving-times-regulation-561-2006 p-37b581470751bfb978f8e885 (cited by lk-8c76d543-5b0c-4327-a3a4-d5b8ab065ce1)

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

### eu-driving-times-regulation-561-2006 p-5037a783b310e8cc0e78f73a (context by lk-8c76d543-5b0c-4327-a3a4-d5b8ab065ce1)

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

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-95ff0c1e7397c9c4c9bb49df (context by lk-8c76d543-5b0c-4327-a3a4-d5b8ab065ce1)

```text
de voor dat vervoer gebruikte voertuigen worden bestuurd door personeel dat in dienst is van de ondernemer van goederenvervoer over de weg of hem krachtens een contractuele verplichting ter beschikking is gesteld;
iv)
de voertuigen waarmee de goederen worden vervoerd, zijn eigendom van de ondernemer van goederenvervoer over de weg, door hem op afbetaling gekocht of gehuurd, en
v)
het desbetreffende vervoer is slechts een secundaire bedrijvigheid in het kader van de algemene werkzaamheden van de ondernemer van goederenvervoer over de weg;
g)
goederenvervoer met motorvoertuigen met een toegestane maximumsnelheid van ten hoogste 40 km per uur.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-964aff1263e691484fb53cf3 (cited by lk-8c76d543-5b0c-4327-a3a4-d5b8ab065ce1)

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

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-cdd2c8e75b666f73db082cec (context by lk-8c76d543-5b0c-4327-a3a4-d5b8ab065ce1)

```text
Artikel 466
Voorschriften voor voertuigen
1.
Een Partij mag het gebruik op haar grondgebied van een voertuig dat een rit als bedoeld in artikel 462 uitvoert, niet weigeren of verbieden indien het voertuig voldoet aan de voorschriften van bijlage 31, deel C, afdeling 1.
2.
Voertuigen die de in artikel 462 bedoelde ritten uitvoeren, zijn uitgerust met een tachograaf die is gebouwd, geïnstalleerd, gebruikt, getest en gecontroleerd overeenkomstig bijlage 31, deel C, afdeling 2.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-f3699c950026c88ef09ff85b (context by lk-8c76d543-5b0c-4327-a3a4-d5b8ab065ce1)

```text
de geplande reis ten minste acht uur zal duren; en
b)
de bestuurder toegang heeft tot een slaapcabine op de veerboot of de trein.
13.
Tijd besteed om te reizen naar een plaats om controle te nemen over een voertuig dat onder het toepassingsgebied van deze afdeling valt, of om terug te keren van die plaats, wanneer het voertuig zich niet in de woonplaats van de bestuurder of in de exploitatievestiging van de werkgever waaraan de bestuurder normalerwijze verbonden is, bevindt, wordt niet geteld als rust of een onderbreking, tenzij de bestuurder reist met een veerboot of trein en kan beschikken over een slaapcabine, bed of slaapbank.
14.
Tijd besteed door een bestuurder om met een voertuig dat buiten het toepassingsgebied van deze afdeling valt, te rijden naar of van een voertuig dat onder het toepassingsgebied van deze afdeling valt en zich niet in de woonplaats van de bestuurder of in de exploitatievestiging van de werkgever waaraan de bestuurder normalerwijze verbonden is, bevindt, wordt geteld als "andere werkzaamheden".
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-f9a55a67f247228df73605c7 (cited by lk-8c76d543-5b0c-4327-a3a4-d5b8ab065ce1)

```text
Artikel 7
Aansprakelijkheid van ondernemers van goederenvervoer over de weg
1.
Ondernemers van goederenvervoer over de weg uit een Partij mogen bestuurders die zij in dienst hebben of die hun ter beschikking zijn gesteld, niet betalen, zelfs niet in de vorm van premies of loontoeslagen, naargelang de afgelegde afstand, de leveringssnelheid en/of de hoeveelheid vervoerde goederen indien dergelijke betalingen van die aard zijn de verkeersveiligheid in gevaar te brengen en/of inbreuken op deze afdeling aan te moedigen.
2.
Ondernemers van goederenvervoer over de weg uit een Partij organiseren het vervoer over de weg en geven passende instructies aan de bemanningsleden op een zodanige manier dat die bemanningsleden aan de bepalingen van deze afdeling kunnen voldoen.
3.
Ondernemers van goederenvervoer over de weg uit een Partij zijn aansprakelijk voor inbreuken van hun bestuurders, ook wanneer die inbreuken zijn begaan op het grondgebied van de andere Partij.
Onverminderd het recht van de Partijen om de ondernemers van goederenvervoer over de weg volledig aansprakelijk te stellen, kunnen Partijen die aansprakelijkheid laten afhangen van de vraag of de ondernemer een inbreuk tegen de leden 1 en 2 heeft begaan. De Partijen mogen alle bewijsstukken in overweging nemen die kunnen staven dat de ondernemer van goederenvervoer over de weg redelijkerwijs niet aansprakelijk kan worden gesteld voor de begane inbreuk.
4.
Ondernemers van goederenvervoer over de weg, expediteurs, bevrachters, hoofd- en onderaannemers en uitleenbedrijven voor bestuurders zorgen ervoor dat contractueel overeengekomen tijdschema's voor het vervoer in overeenstemming zijn met deze afdeling.
5.
Een ondernemer van goederenvervoer over de weg die gebruikmaakt van voertuigen die zijn uitgerust met een controleapparaat dat in overeenstemming is met deel B, afdeling 4, artikel 2, punt f), g) of h), en die onder het toepassingsgebied van deze afdeling vallen:
i)
zorgt ervoor dat alle relevante gegevens, zo vaak als door de betrokken Partij is voorgeschreven, van de voertuigunit en de bestuurderskaart worden gedownload, en dat de relevante gegevens frequenter worden overgebracht om ervoor te zorgen dat alle door of voor die ondernemer van goederenvervoer over de weg verrichte activiteiten worden overgebracht; en
ii)
zorgt ervoor dat alle gegevens die van de voertuigunit en de bestuurderskaart worden gedownload, gedurende ten minste twaalf maanden vanaf de registratie ervan worden bewaard en op verzoek van de met controle belaste ambtenaar in de vestigingen van de ondernemer van goederenvervoer over de weg rechtstreeks of op afstand toegankelijk zijn.
Voor de toepassing van dit lid heeft "gedownload" de betekenis die daaraan wordt toegekend in deel C, afdeling 2, artikel 2, lid 2, punt h).
De uiterste termijn waarbinnen de relevante gegevens uit hoofde van punt i) van dit lid moeten worden gedownload, bedraagt 90 dagen voor gegevens van de voertuigunit en 28 dagen voor gegevens van de bestuurderskaart.
```

### eu-uk-trade-cooperation-agreement-consolidated-2025-01-04 p-c26844da2320b0db863168bd (context by lk-8c76d543-5b0c-4327-a3a4-d5b8ab065ce1)

```text
Artikel 8
Uitzonderingen
1.
Mits de verkeersveiligheid niet in gevaar komt en teneinde een geschikte stopplaats te kunnen bereiken, mag de bestuurder afwijken van de artikelen 4, 5 en 6, voor zover zulks nodig is om de veiligheid van personen, van het voertuig of van zijn lading te waarborgen. De bestuurder tekent uiterlijk bij aankomst op een geschikte stopplaats aard en reden van een dergelijke afwijking met de hand aan op het registratieblad of op een afdruk van zijn controleapparaat of in het dienstrooster.
2.
Mits de verkeersveiligheid niet in gevaar komt, mag de bestuurder in uitzonderlijke omstandigheden ook afwijken van artikel 4, leden 1 en 2, en van artikel 6, lid 2, door de dagelijkse en wekelijkse rijtijd met maximaal één uur te overschrijden om de exploitatievestiging van de werkgever of zijn woonplaats te kunnen bereiken voor het nemen van een wekelijkse rusttijd.
De bestuurder mag, onder dezelfde omstandigheden, de dagelijkse en wekelijkse rijtijd met maximaal twee uur overschrijden, op voorwaarde dat onmiddellijk vóór het extra rijden een aaneengesloten onderbreking van 30 minuten is genomen, om de exploitatievestiging van de werkgever of de woonplaats van de bestuurder te bereiken met het oog op het nemen van een normale wekelijkse rusttijd.
De bestuurder moet uiterlijk bij aankomst op de bestemming of op de geschikte stopplaats de reden van een dergelijke afwijking met de hand aantekenen op het registratieblad of op een afdruk van zijn controleapparaat of in het dienstrooster.
Elke verlenging van de rijtijd wordt gecompenseerd door een equivalente periode van rust, die voor het einde van de derde week na de betrokken week en bloc in combinatie met een rusttijd moet worden genomen.
3.
Mits de verkeersveiligheid daardoor niet in het gedrang komt, mag elke Partij, en in het geval van de Unie, een lidstaat voor het eigen grondgebied of, met instemming van de andere Partij, voor het grondgebied van de andere Partij, uitzonderingen toestaan op de artikelen 3 tot en met 6, en die uitzonderingen laten afhangen van bijzondere voorwaarden, voor vervoer dat wordt verricht met:
a)
voertuigen van, of zonder bestuurder gehuurd door, de overheid voor wegvervoer dat de particuliere ondernemers voor goederenvervoer over de weg niet beconcurreert;
b)
voertuigen voor goederenvervoer van, of zonder bestuurder gehuurd door landbouw-, tuinbouw-, bosbouw-, veeteelt of visserijbedrijven die in het kader van hun eigen bedrijvigheid worden gebruikt voor ritten binnen een straal van 100 km rond de vestigingsplaats van het bedrijf;
c)
land- en bosbouwtrekkers die worden gebruikt voor land- of bosbouwwerkzaamheden, binnen een straal van 100 km rond de vestigingsplaats van het bedrijf dat die voertuigen bezit, huurt of leaset;
d)
voertuigen of een samenstel van voertuigen met een maximaal toegestane massa van niet meer dan 7,5 ton die gebruikt worden door aanbieders van universele diensten voor het bezorgen van goederen in het kader van de universele dienst. Die voertuigen mogen alleen binnen een straal van 100 km rond de vestigingsplaats van het bedrijf worden gebruikt en op voorwaarde dat dat vervoer niet de hoofdactiviteit van de bestuurder is;
e)
```

### eu-driving-times-regulation-561-2006 p-7addc1c2f58720f7775614e6 (context by lk-8c76d543-5b0c-4327-a3a4-d5b8ab065ce1)

```text
Artikel 28
Verordening (EEG) nr. 3820/85 wordt ingetrokken en vervangen door deze verordening.
Niettemin blijft artikel 5, leden 1, 2 en 4 van Verordening (EEG) nr. 3820/85 van toepassing tot de in artikel 15, lid 1, van Richtlijn 2003/59/EG vermelde data.
```

### eu-driving-times-regulation-561-2006 p-764b4abe0dc0a3a746db2e0b (cited by lk-8c76d543-5b0c-4327-a3a4-d5b8ab065ce1)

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

### arei-amendment-royal-decree-2026-07-20 p-470e57b5780cfbd7ba7b882c (context by lk-9bed14c9-598c-49b5-8af1-fb73b030dc49)

```text
Art. 13. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt a.1., tweede alinea, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moeten beschermd zijn" vervangen door de woorden "zijn beschermd" en worden de woorden "moet verzekerd zijn" vervangen door de woorden "is verzekerd".
```

### arei-amendment-royal-decree-2026-07-20 p-4dca679c7803382e7a285ffb (cited by lk-9bed14c9-598c-49b5-8af1-fb73b030dc49)

```text
Art. 14. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt b.2., van hetzelfde besluit, wordt de eerste alinea vervangen als volgt:
"Steunen van hoogspanningsluchtlijnen worden bevestigd op of in funderingen met uitzondering van steunen van tijdelijke hoogspanningsluchtlijnen.".
```

### arei-amendment-royal-decree-2026-07-20 p-bb300560ccaee39c4be39b42 (context by lk-9bed14c9-598c-49b5-8af1-fb73b030dc49)

```text
Art. 15. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt c.1., van hetzelfde besluit, worden in de Nederlandse tekst de woorden "De tuikabels moeten geaard zijn" vervangen door de woorden "De tuikabels zijn geaard".
```

### arei-amendment-royal-decree-2026-08-13 p-d2b30ff0e4fbbcd29a229386 (cited by lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85, lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

```text
Artikel 1. In bijlage 1, boek 1, deel 4, hoofdstuk 4.2., afdeling 4.2.4., onderafdeling 4.2.4.3., b., van het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie, vervangen bij het koninklijk besluit van 5 maart 2023 en gewijzigd bij de koninklijke besluiten van 3 oktober 2024 en 6 oktober 2025, wordt de derde alinea opgeheven.
```

### arei-amendment-royal-decree-2026-07-20 p-c6150b9715ee7f61d4ea7bac (context by lk-bdfb1dde-98cc-4345-8cea-a84ef6ab5ed7)

```text
Art. 16. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., van hetzelfde besluit, wordt het punt c.3. aangevuld met een derde streepje, luidende:
"- bij gebruik van tijdelijke hoogspanningsluchtlijnen.".
```

### arei-amendment-royal-decree-2026-07-20 p-023941382c71827971e97f83 (cited by lk-bdfb1dde-98cc-4345-8cea-a84ef6ab5ed7)

```text
Art. 17. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., van hetzelfde besluit, worden vóór het punt d.1. drie alinea's ingevoegd, luidende:
"De voorschriften hieronder vermeldt in de punten d.1. tot en met d.10. zijn van toepassing op steunen van luchtlijnen op laagspanning en van hoogspanningsluchtlijnen van de 1e categorie.
De nieuwe steunen en aanpassingen van bestaande steunen van hoogspanningsluchtlijnen van de 2e categorie worden uitgevoerd volgens de regels van goed vakmanschap wat betreft hun mechanische stabiliteit.
In afwijking van het voorgaande alinea is het toegestaan om voor de bestaande steunen van hoogspanningsluchtlijnen van de 2e categorie te voldoen aan de regels van goed vakmanschap van toepassing op het ogenblik van hun installatie wat betreft hun mechanische stabiliteit.".
```

### arei-amendment-royal-decree-2026-07-20 p-43a419b99cb925f7dee013ed (context by lk-bdfb1dde-98cc-4345-8cea-a84ef6ab5ed7)

```text
Art. 18. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.1., eerste alinea, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moeten berekend worden" vervangen door de woorden "worden berekend".
```

### arei-amendment-royal-decree-2026-08-13 p-b4fc47ef91d8b5e0c570b88d (context by lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

```text
Tekst
```

### arei-amendment-royal-decree-2026-08-13 p-c49fcad3a97b0a874d6ae8d0 (context by lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 10 maart 1925 op de elektriciteitsvoorziening, artikel 21, 1° ;
Gelet op het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie;
Gelet op het advies van het Vast Elektrotechnisch Comité, gegeven op 4 december 2025, op basis van artikel 22, vijfde lid, van de wet van 10 maart 1925 op de elektriciteitsvoorziening, gewijzigd bij de wet van 8 mei 2014;
Gelet op de mededeling aan de Europese Commissie, op 17 december 2025, met toepassing van artikel 5, lid 1, van de Richtlijn 2015/1535/EU van het Europees Parlement en de Raad van 9 september 2015 betreffende een informatieprocedure op het gebied van technische voorschriften en regels betreffende de diensten van de informatiemaatschappij;
Gelet op de adviesaanvraag aan de Raad van State binnen een termijn van 30 aantal dagen, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Overwegende dat de advies aanvraag is ingeschreven op 29 juli 2026 op de rol van de afdeling Wetgeving van de Raad van State onder het nummer 79.938/1/V;
Gelet op de beslissing van de afdeling Wetgeving van 29 juli 2026 om binnen de gevraagde termijn geen advies te verlenen, met toepassing van artikel 84, § 5, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Energie,
Hebben Wij besloten en besluiten Wij :
```

### arei-amendment-royal-decree-2026-08-13 p-e315ac85b017b0c494d68963 (cited by lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het koninklijk besluit dat de Minister van Energie aan u voorlegt, laat uwe Majesteit toe om sommige bepalingen van de delen 4 en 6 te wijzigen van boek 1, ingevoerd door het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie (in dit verslag "koninklijk besluit van 8 september 2019" genoemd).
I. Algemene opmerkingen
De wijzigingen aangebracht aan boek 1 van het koninklijk besluit van 8 september 2019 betreffende de aanpassing van het voorschrift gericht op de verzegeling van differentieelstroombeschermingsinrichtingen geplaatst aan het begin van een huishoudelijke elektrische installatie in geval van conformiteit bij een controle uitgevoerd door een erkend organisme.
Onderafdeling 4.2.4.3., b), van boek 1 van het koninklijk besluit van 8 september 2019 voorziet het volgende voorschrift voor huishoudelijke elektrische installaties:
"Gepaste maatregelen verzekeren de ongenaakbaarheid van de ingangsklemmen van de in de 1ste alinea bedoelde differentieelstroombeschermingsinrichting(en). Het blijvend karakter van deze ongenaakbaarheid wordt verwezenlijkt door verzegeling uitgevoerd door de persoon die volgens afdeling 6.4.1. belast is met de gelijkvormigheidscontrole vóór de ingebruikname.".
Zoals bedoeld in punt b.6. van onderafdeling 6.4.6.4. van boek 1 van het koninklijk besluit van 8 september 2019, is het voorgaande beschreven voorschrift alleen van toepassing op een huishoudelijke elektrische installatie conform verklaard door een erkend organisme belast met de gelijkvormigheidscontrole vóór de ingebruikname.
Bij een controlebezoek vereist punt b.6. van onderafdeling 6.5.7.2. van boek 1 van het koninklijk besluit van 8 september 2019 ook dat het erkend organisme belast met het controlebezoek, de differentieelstroom-beschermingsinrichtingen die aan het begin van een huishoudelijk elektrische installatie zijn geplaatst, verzegelt in geval van conformiteit.
In overleg met de vertegenwoordigers van installateurs, erkende organismen en openbare netbeheerders, is de weloverwogen beslissing gemaakt om de verplichtte verzegeling van differentieelstroom-beschermingsinrichtingen die aan het begin van een huishoudelijk elektrische installatie zijn geplaatst, op te heffen.
De motivatie voor deze opheffing is gebaseerd op de hieronder vermelde situaties, die aanleiding kunnen geven tot discussies over het belang en de toepassing van deze verzegeling in praktijk:
* in geval van verwijdering van de verzegeling op de differentieelstroombeschermingsinrichtingen die aan het begin van een huishoudelijke elektrische installatie zijn geplaatst, kunnen alleen erkende organismen een nieuwe verzegeling aanbrengen door middel van een nieuwe controle van de elektrische installatie;
* boek 1 van het koninklijk besluit van 8 september 2019 vereist niet dat het erkend organisme belast met de controle, de differentieelstroom-beschermingsinrichtingen aan het begin van een huishoudelijke elektrische installatie verzegelt als de elektrische installatie niet conform is verklaard;
* het verzegelen van de differentieelstroombeschermingsinrichtingen die aan het begin van een huishoudelijke elektrische installatie zijn geplaatst, is alleen van toepassing op huishoudelijke elektrische installaties;
* het verzegelen kan gedeeltelijk worden uitgevoerd bij de gelijkvormigheidscontrole vóór de ingebruikname van een belangrijke wijziging of uitbreiding aangebracht aan een huishoudelijke elektrische installatie, indien meerdere differentieelstroombeschermings-inrichtingen aan het begin van een huishoudelijke elektrische installatie zijn geplaatst. Enkel de differentieelstroombeschermingsinrichting waarop de belangrijke wijziging of uitbreiding betrekking heeft, moet worden verzegeld;
* het beperkte afschrikkende karakter van verzegeling als veiligheid.
Het opheffen van de verplichtte verzegeling van differentieelstroombeschermingsinrichtingen die aan het begin van een huishoudelijke elektrische installatie zijn geplaatst, zal in geval van conformiteit bij een controle uitgevoerd door een erkend organisme geen afbreuk doen aan de veiligheid van huishoudelijke elektrische installaties.
II. Artikelsgewijze bespreking
De artikelen 1 tot en met 3 heffen de voorschriften op inzake het verplicht verzegelen van differentieelstroombeschermingsinrichtingen die aan het begin van een huishoudelijke elektrische installatie zijn geplaatst. Dit is opgenomen in de delen 4 en 6 van boek 1 van het koninklijk besluit van 8 september 2019.
```

### arei-amendment-royal-decree-2026-08-13 p-28bab5adf41643ae1f7f5ab2 (context by lk-e0c63463-fbd7-47a2-88d4-2771dc654a1a)

```text
Artikel 4 bepaalt dat dit koninklijk besluit in werking treedt op de eerste dag van de tweede maand na de dag van zijn bekendmaking in het Belgisch Staatsblad.
Huishoudelijke elektrische installaties vallen onder de bevoegdheid van de Minister van Energie, die belast is met de uitvoering van dit koninklijk besluit via artikel 5.
Ik heb de eer te zijn,
Sire,
Van Uwe Majesteit,
de zeer eerbiedige en zeer getrouwe dienaar,
De Minister van Energie,
M. BIHET
Raad van State, afdeling Wetgeving
Eerste vakantiekamer
De door de Minister van Energie op 29 juli 2026 ingediende aanvraag om advies over een ontwerp van koninklijk besluit `tot wijziging van sommige bepalingen van de delen 4 en 6 van Boek 1 ingevoerd door het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie', ingeschreven op de rol van de afdeling Wetgeving van de Raad van State onder het nummer 79.938/1/V, werd op 29 juli 2026 van de rol afgevoerd, overeenkomstig artikel 84, § 5, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
```

### arei-amendment-royal-decree-2026-07-20 p-3bcf1609e0e3e078d498675c (context by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

```text
Art. 35. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.6., punt a.1., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° in de tweede alinea worden de woorden "tabel 7.14." vervangen door de woorden "tabel 7.13.";
2° de tabel 7.14. wordt vernummerd en wordt de tabel 7.13.
```

### arei-amendment-royal-decree-2026-07-20 p-22a5f98a03a3ce1da345486c (cited by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

```text
Art. 36. Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad.
```

### arei-amendment-royal-decree-2026-07-20 p-41f5adf44e85955ebb5413f0 (context by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

```text
Art. 37. De minister bevoegd voor Energie is belast met de uitvoering van dit besluit.
```

### arei-amendment-royal-decree-2026-07-20 p-bfaeccb55f4277291b4fa4c8 (context by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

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
Dossiernummer : 2026072009
Naar boven
Naar boven
```

### arei-amendment-royal-decree-2026-07-20 p-b0944917b2c6e77705a46f36 (cited by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

```text
Titel
2026005788
20 JULI 2026. - Koninklijk besluit tot wijziging van sommige delen van hoofdstuk 7.1. van het Boek 3, ingevoerd door het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie
Bron: Economie, KMO, Middenstand en Energie
Publicatie: 10 augustus 2026
Nummer: 2026005788
bladzijde: 42221
Dossiernummer: 2026-07-20/09
Inwerkingtreding : 10 augustus 2026
Deze tekst wijzigt de volgende tekst:
2019014633
```

### arei-amendment-royal-decree-2026-07-20 p-b7b96ab846f77480066c904d (context by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

```text
Inhoudstafel
```

