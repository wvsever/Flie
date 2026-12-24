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
  "detail": "run by the remote factory executor at 025ad299b6203a19c0db83e39851e8e05743697e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.1,
  "detail": "run by the remote factory executor at 025ad299b6203a19c0db83e39851e8e05743697e"
 }
]
```

## lk-027670f8-8353-4067-81e2-4f9016623cfd

- inputSha256: `8a8741af4472baab4d6b26bb00ba109c6d6d728054a8f79a310822b0a831dcd3`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-c3c60b9aabb1c152eaa64e1c (context), brussels-road-works-implementing-decree-2019-04-04/p-657425483305795fa8dcb986 (cited), brussels-road-works-implementing-decree-2019-04-04/p-cdc55ee8012da0243efcc159 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context), brussels-roadworks-decree-2019-gazette-annexes/p-f9731d3d25c302b95cf23506 (context), brussels-roadworks-decree-2019-gazette-annexes/p-ebb616b0a1c3e50665abd2d9 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-2ff84e32696285717241b7bb (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-7d8a34fd5ad3e97b6db051e5 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0cffdbec3f23f698ee8e3028 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0feb4e2c164e7e1facb1785 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cb3c02aa292529715ed5aeb0 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b16f69443a65b86f904b37fa (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4b4b4352cffcf2d6be29d10a (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-49bf503d2da41f35070c11a9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-027670f8-8353-4067-81e2-4f9016623cfd","kind":"threshold","title":"Brussels road-works decree of 4 April 2019, art. 39, § 2 (with § 3 and ordinance arts. 53, 54 and 64): unless the execution authorisation or particular execution conditions restrict them, tunnel works take place from midnight to 6:00 continuously and open-air tram-line works for at least 7 h 30 continuously either between 22:00 and 6:00 or between 7:00 and 19:00 (if necessary starting from 6:00 or ending at 22:00); 24 hours only in an emergency or where the authorisation expressly allows it, or outside the hours with the mayor's exception; not for sites outside Book III of the ordinance","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e9","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"1° Travaux en tunnel : de minuit à 6 heures, en continu;"},{"id":"e10","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"2° Travaux aux lignes de tram à l'air libre : pendant minimum 7h30 en continu, soit entre 22 heures et 6 heures, soit entre 7 heures et 19 heures; si nécessaire, les travaux peuvent commencer dès 6 heures ou se terminer à 22 heures."},{"id":"e11","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"§ 3. En dérogation aux paragraphes précédents, un chantier peut exceptionnellement être exécuté 24 heures sur 24 dans l'une des hypothèses suivantes :"},{"id":"e12","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"1° En cas d'urgence;"},{"id":"e13","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"2° Lorsque cette autorisation est expressément accordée dans l'autorisation d'exécution de chantier après qu'il y a été expressément constaté que les travaux à exécuter entre 22 heures et 6 heures ne sont pas susceptibles de causer de nuisances sonores et/ou vibratoires."},{"id":"e16","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"§ 2. Le présent arrêté entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes :"},{"id":"e18","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-ebb616b0a1c3e50665abd2d9","quote":"1° In geval van dringende noodzakelijkheid;"},{"id":"e20","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-0cffdbec3f23f698ee8e3028","quote":"Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden."},{"id":"e21","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0feb4e2c164e7e1facb1785","quote":"- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;"},{"id":"e22","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"Bij gebrek aan specificaties in geval van hoogdringendheid, kan de Regering de werfuren vaststellen waarbinnen de werken kunnen en/of moeten plaatsvinden."},{"id":"e23","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"De burgemeester kan een uitzondering toestaan waarbij wordt toegelaten buiten de vastgestelde werfuren te werken met toepassing van § 2."},{"id":"e24","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"- de motieven op te geven die verband houden met de betrokken werf en die aan de grondslag liggen van de uitzonderingsaanvraag ;\n- ter plaatse het besluit van de burgemeester die deze uitzondering toekent, uit te hangen, op een zichtbare en leesbare manier, uiterlijk op de dag van het begin van de toelating en tijdens de duur hiervan."},{"id":"e25","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"§ 2. Sous réserve des limitations qui peuvent être prévues dans l'autorisation d'exécution de chantier ou dans les conditions particulières d'exécution, les travaux suivants ont lieu dans les plages horaires suivantes :"},{"id":"e26","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes"},{"id":"e27","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"1° Dans le livre II, le titre 4, relatif à la coordination des chantiers;"}],"actor":{"text":"The impétrant (verzoeker) of a site on the Brussels public road that falls under Book III of the ordinance of 3 May 2018, that is, not a site exempt both from the execution permit and from particular execution conditions (ordinance art. 53); on a coordinated site, the lead impétrant (ordinance art. 54), but Book II, title 4 of the ordinance on the coordination of sites has not entered into force (decree art. 49, § 1, 1°), so the art. 54 rule presupposes a coordination procedure that is not yet in force.","evidenceIds":["e20","e21","e26","e27"]},"action":{"text":"Tunnel works and open-air tram-line works take place within the time slots of § 2, subject to the limitations that the site-execution authorisation or the particular execution conditions may set.","evidenceIds":["e25","e22"]},"conditions":[{"text":"Tunnel works: midnight to 6:00, continuously.","evidenceIds":["e9"]},{"text":"Open-air tram-line works: for at least 7 h 30 continuously, either between 22:00 and 6:00 or between 7:00 and 19:00; if necessary, work may start from 6:00 or end at 22:00.","evidenceIds":["e10"]}],"exceptions":[{"text":"Art. 39, § 3: by derogation, a site may exceptionally run 24 hours a day in an emergency, or where the execution authorisation expressly allows it after expressly finding that the works between 22:00 and 6:00 are not likely to cause noise or vibration nuisance.","evidenceIds":["e11","e12","e13","e18"]},{"text":"Ordinance art. 64, § 3: the mayor may grant an exception allowing work outside the site hours set under § 2; the impétrant states the site-related reasons for the request and posts the mayor's decision visibly and legibly on site at the latest on the first day of the permission and for its duration.","evidenceIds":["e23","e24"]}],"timing":[{"text":"Art. 49, § 2: the decree, including art. 39, § 2, enters into force on 1 October 2019 (only § 1, 1° and 2°, a), of art. 39 is deferred, to 1 December 2020).","evidenceIds":["e16"]}],"quantities":[{"text":"0:00-6:00 (tunnels); minimum 7 h 30 continuous within 22:00-6:00 or 7:00-19:00, extendable to 6:00 or 22:00 (tram lines).","evidenceIds":["e9","e10"]}],"limitations":["Split on 2026-12-16 from lk-693a8863-ce46-49c4-9dde-6b2e21179182 (art. 39, §§ 1 to 4); this successor states § 2 with the § 3 derogation. General hours (§ 1): lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0. Noisy techniques (§ 4): lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2.","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","Scope (ordinance art. 53, Book III): art. 39 sets the site hours that the Government may set under ordinance art. 64, § 2 (Book III, site obligations). Under art. 53, unless stated otherwise, the provisions of Book III do not apply to sites exempt both from the execution permit and from particular execution conditions (exemptions listed in decree arts. 10 and 24); these hours are therefore read as not applying to such sites. Under art. 54, on a coordinated site the Book III duties of the impétrant fall on the lead impétrant, and under art. 55 all impétrants of one site are jointly liable for them.","Decree art. 3, second paragraph, lets the road manager grant derogations from the decree's requirements in the execution authorisation where the road or site lacks the space needed for the movements of all road users, with a fixed priority order (active users, public transport, emergency and waste vehicles, ...); it concerns space for road users and is not read here as a derogation from the hours.","'Urgence' (Dutch 'dringende noodzakelijkheid') is defined in ordinance art. 2, 14°. 'Travaux en tunnel' and 'lignes de tram à l'air libre' are not further defined in the passages read. Municipal police and noise rules, environmental permits and labour law on working time apply separately and were not read.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out. Art. 39 itself is not deferred: it applies from 1 October 2019, its § 1, 1° and 2°, a), from 1 December 2020.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w21-468c-imp): created as a split successor; § 2 is stated as its own regime for tunnel and tram-line works, with the Book III scope (ordinance art. 53), art. 54 and the mayor's exception (art. 64, § 3).","For Flie: Planning could show these windows for a Brussels road-works site as information; it never prevents a worker from recording hours. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation or falls under Book III, and never blocks a worker on this proposition.","LR5 improvement 2026-12-24: the blind Opus initial review claude-w25-rev-b (package lp-0d8e838e5ef33719da7b32ed) found that the actor puts the duty on a coordinated site on the lead impétrant (ordinance art. 54) without saying that the coordination title is not in force; art. 49, § 1, 1° of the decree was re-read in the archived text and the actor now says so, as in the twin records lk-4417537f and lk-3008a560.","Research proposition, not validated; not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-693a8863-ce46-49c4-9dde-6b2e21179182","evidenceIds":["e9"],"note":"Atomic successor: art. 39, § 2 (tunnel and open-air tram-line works), with the § 3 derogation."}]}
```

## lk-02ce0e79-b046-4161-92a9-0fbdd36813fc

- inputSha256: `85a215747d07e8d2f2e080f117e22317d90eef4170a7167cecf17cfd341034dc`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4badd7aecc225654b2b96b1e (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2d6a8ce5cd4f5cb02199ae9e (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-30d06b2470ce2a867278862b (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-7d8a34fd5ad3e97b6db051e5 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0cffdbec3f23f698ee8e3028 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0feb4e2c164e7e1facb1785 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cb3c02aa292529715ed5aeb0 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-22678cf9c041b49c760bdd54 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-021edcfc3de4b0053de8b77e (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-48c52cb02a0ad50d49ef815a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-bf1e836742e6b8e9d9425bc1 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-c2d00bf3583fe2d48b68c72c (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context), brussels-road-works-implementing-decree-2019-04-04/p-8e30988cd35e99dc0de78b63 (context), brussels-road-works-implementing-decree-2019-04-04/p-164e0e36f17cf03645e38fc8 (cited), brussels-road-works-implementing-decree-2019-04-04/p-2c9be9591df91abc1fd930a2 (cited), brussels-road-works-implementing-decree-2019-04-04/p-c79dbb1d0ed4d455bfba8596 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-1b432c3a4ea21e667f5db502 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2d5c034c47412483c9ad0af1 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cef10f737ad79ff95ee7ab64 (context), brussels-road-works-implementing-decree-2019-04-04/p-cefe9d6c4cc1271f2fb9b163 (context), brussels-road-works-implementing-decree-2019-04-04/p-baf1bb067ede9ae91a286b66 (cited), brussels-road-works-implementing-decree-2019-04-04/p-85751883cfbf07f6cb100a2b (context), brussels-road-works-implementing-decree-2019-04-04/p-b2ea597fe431a8a735bf41af (context), brussels-road-works-implementing-decree-2019-04-04/p-b774b981fd1356c7cd9919fe (cited), brussels-road-works-implementing-decree-2019-04-04/p-040749da36fb7d940c0050d3 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-63bd9d1523fbc46c063470d3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-02ce0e79-b046-4161-92a9-0fbdd36813fc","kind":"deadline","title":"Brussels ordinance of 3 May 2018 on works on the public road, art. 57 (with arts. 2, 4 and 53 to 55): the verzoeker (art. 2, 6°: any person who intends to carry out, carries out or has carried out the worksite, or for whose account it is carried out) or its delegate must inform the residents concerned and road users of at least the worksite's characteristics and impact, its own contact details and those of the executing company, the ways to complain and, where applicable, the additional information required by the execution permit or the particular execution conditions, at the latest ten days before the start for worksites requiring programming (counting unit unsettled; with a forty-working-day advance notice of the intended start), three working days before for permit worksites, the day before for permit-exempt worksites still subject to particular execution conditions, and the first working day after the start in urgency; not for worksites exempt from both the permit and particular execution conditions (art. 53)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d6a8ce5cd4f5cb02199ae9e","quote":"De verzoeker of zijn afgevaardigde deelt aan de betrokken omwonenden en de weggebruikers ten minste de volgende informatie mee :"},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d6a8ce5cd4f5cb02199ae9e","quote":"- zijn contactgegevens en die van de onderneming die belast is met de uitvoering van de bouwplaats ;"},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d6a8ce5cd4f5cb02199ae9e","quote":"- tien dagen voor het begin van de werken, voor de bouwplaatsen waarvoor de programmatie vereist is ;\n- drie werkdagen vóór het begin van de werken, voor de bouwplaatsen waarvoor een uitvoeringsvergunning vereist is ;\n- de dag voorafgaand aan de dag waarop de werken van start gaan, voor de bouwplaatsen die vrijgesteld zijn van uitvoeringsvergunning, met uitzondering van de spoedgevallen ;\n- de eerste werkdag die volgt op het begin van de bouwplaats, in spoedgevallen."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d6a8ce5cd4f5cb02199ae9e","quote":"Voor de bouwplaatsen waarvoor de programmatie vereist is, deelt de verzoeker of zijn afgevaardigde de omwonenden en de weggebruikers uiterlijk veertig werkdagen voor het begin van de werken mee wanneer hij van plan is om daarmee van start te gaan."},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d6a8ce5cd4f5cb02199ae9e","quote":"- de kenmerken van de bouwplaats, de impact ervan op de leefbaarheid van de openbare weg, met inbegrip van de aanzienlijke wijzigingen van die impact en het voorlopige tijdschema van die wijzigingen, en, desgevallend, de voorziene begeleidingsmaatregelen ;"},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d6a8ce5cd4f5cb02199ae9e","quote":"- de verschillende mogelijkheden waarover de omwonenden en de gebruikers beschikken om hun klachten, suggesties en opmerkingen over het beheer van de voorlopige inrichtingen in het kader van de werken te formuleren ;"},{"id":"e7","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d6a8ce5cd4f5cb02199ae9e","quote":"- desgevallend, de aanvullende informatie zoals bedoeld in de uitvoeringsvergunning of in de bijzondere uitvoeringsvoorwaarden."},{"id":"e8","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d6a8ce5cd4f5cb02199ae9e","quote":"Die bepaling heeft geen betrekking op de mogelijkheden voorzien in het derde streepje van het eerste lid."},{"id":"e9","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d6a8ce5cd4f5cb02199ae9e","quote":"De Regering bepaalt de vorm en de nadere voorschriften voor deze informatieplicht."},{"id":"e10","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e11","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"7° Gecoördineerde verzoeker : de verzoeker die deelneemt aan een coördinatieprocedure ;"},{"id":"e12","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-0cffdbec3f23f698ee8e3028","quote":"Art. 53. Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden."},{"id":"e13","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0feb4e2c164e7e1facb1785","quote":"- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;"},{"id":"e14","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-cb3c02aa292529715ed5aeb0","quote":"Art. 55. Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats zijn solidair aansprakelijk voor de uitvoering van de verplichtingen zoals bedoeld in dit Boek."},{"id":"e15","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-22678cf9c041b49c760bdd54","quote":"Dit artikel is ook van toepassing op bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden."},{"id":"e16","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-bf1e836742e6b8e9d9425bc1","quote":"Art. 4. Bij gebrek aan andersluidende bepaling, worden de door de huidige ordonnantie voorziene termijnen berekend in werkdagen, te rekenen vanaf de validering, in het informaticasysteem, van de betrokken stap in de procedure."},{"id":"e17","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes"},{"id":"e18","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"1° Dans le livre II, le titre 4, relatif à la coordination des chantiers;"},{"id":"e19","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-164e0e36f17cf03645e38fc8","quote":"L'impétrant met en place, dans le délai prévu à l'article 57, alinéa 2, de l'ordonnance, les panneaux d'affichage imposés dans le cadre du chantier conformément à l'annexe 5 du présent arrêté."},{"id":"e20","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-2c9be9591df91abc1fd930a2","quote":"Pour les chantiers soumis à autorisation d'exécution de chantier, l'administrateur peut, dans l'autorisation, imposer à l'impétrant :"},{"id":"e23","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d5c034c47412483c9ad0af1","quote":"stellen de institutionele verzoekers de programmatie van hun bouwplaatsen die onderworpen zijn aan de uitvoeringsvergunning op vooraleer de oproep tot coördinatie te verzenden of de vergunningsaanvraag in te dienen."},{"id":"e24","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"§ 1er. Sont dispensés d'autorisation de chantier les chantiers qui répondent à toutes les conditions suivantes :"},{"id":"e25","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"§ 1er. Sous réserve de l'alinéa 2, sont dispensés de conditions particulières d'exécution les chantiers qui répondent aux conditions suivantes :"},{"id":"e26","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"10° Werkdag : elke dag met uitzondering van zaterdagen, zondagen en wettelijke feestdagen ;"}],"actor":{"text":"The verzoeker (French 'impétrant'), defined in art. 2, 6° of the ordinance as any person who intends to carry out, carries out or has carried out a worksite, or for whose account a worksite is to be, is or was carried out, so the contractor that carries out the works as well as the person for whose account they are carried out, or its delegate ('afgevaardigde'), for a worksite on the Brussels public road that falls under Book III of the ordinance, that is, not a worksite exempt from both the execution permit and particular execution conditions (art. 53). All persons who are verzoeker on the same worksite are jointly liable for the Book III duties (art. 55). On a coordinated worksite art. 54 puts the duty on the lead verzoeker (a coordinated verzoeker being one that takes part in a coordination procedure, art. 2, 7°), but Book II, title 4 on coordination has not entered into force (decree of 4 April 2019, art. 49, § 1, 1°).","evidenceIds":["e1","e10","e12","e14","e13","e11","e17","e18"]},"action":{"text":"Inform the residents concerned and road users of at least: the worksite's characteristics and its impact on the usability of the public road, including significant changes of that impact and their provisional timetable and, where applicable, the planned accompanying measures; the contact details of the verzoeker and of the company charged with carrying out the worksite; the ways in which residents and users can submit complaints, suggestions and remarks on the management of the temporary arrangements during the works; and, where applicable, the additional information required by the execution permit or the particular execution conditions.","evidenceIds":["e1","e5","e2","e6","e7"]},"conditions":[{"text":"Scope: under art. 53, unless stated otherwise, the provisions of Book III do not apply to worksites exempt from both the execution permit and particular execution conditions (exemptions in arts. 10 and 24 of the decree of 4 April 2019). Art. 57 contains no such statement, whereas art. 59, second paragraph, expressly extends art. 59 to those worksites. Art. 57 is therefore read as not applying to worksites exempt from both, and its third deadline indent (worksites exempt from the execution permit) as reaching permit-exempt worksites that remain subject to particular execution conditions. This reading rests on the wording of arts. 53, 57 and 59; no case law or guidance was read.","evidenceIds":["e12","e15","e3","e24","e25"]},{"text":"Worksites for which programming is required: under art. 22, § 1 (subject to art. 15, § 3, second paragraph, and art. 22, § 2), institutional verzoekers draw up the programming of their worksites that are subject to the execution permit before sending the call for coordination or filing the permit application; for those worksites art. 57 sets the ten-day deadline and the forty-working-day advance notice.","evidenceIds":["e23","e3","e4"]},{"text":"Form: the Government sets the form and further rules of this duty (art. 57, last paragraph). Art. 27 of the decree of 4 April 2019 requires the impétrant to put up, within the period of art. 57, second paragraph, of the ordinance, the display panels required for the worksite in accordance with annex 5 of the decree. Under art. 28 of the decree, for worksites subject to an execution permit, the 'administrateur' may in the permit also require the impétrant to inform residents by door-to-door leaflets in a zone it defines and to take part in an information meeting it organises for a worksite on a regional road.","evidenceIds":["e9","e19","e20"]}],"timing":[{"text":"At the latest: ten days before the start of the works for worksites requiring programming; three working days before the start for worksites requiring an execution permit; the day before the day on which the works start for worksites exempt from the execution permit (within the art. 53 scope), except in urgency; the first working day after the start of the worksite, in urgency.","evidenceIds":["e3"]},{"text":"Counting unit of the ten days: art. 57 says 'tien dagen' for worksites requiring programming but 'drie werkdagen' for permit worksites. Art. 4 provides that, unless otherwise provided, the periods of the ordinance are counted in working days (art. 2, 10°: every day except Saturdays, Sundays and public holidays), from the validation of the relevant procedural step in the IT system. Whether the contrast with 'werkdagen' in the next indent is such a contrary provision, so that the ten days are calendar days, is not settled by the text and stays unknown. Ten working days before the start never falls later than ten calendar days before it.","evidenceIds":["e3","e16","e26"]},{"text":"For worksites requiring programming, announce the intended start to residents and road users at the latest forty working days before the start of the works; this advance notice does not concern the ways to complain of the third indent of the first paragraph.","evidenceIds":["e4","e8"]}],"limitations":["Archived Justel text of the Brussels ordinance of 3 May 2018 on works on the public road, Dutch, fresh copy brussels-public-road-works-ordinance-2018-recopy-2026-12 (SHA-256 657295a9…). Under 'Wijziging(en)' the page lists the Brussels decree of 4 April 2019 (published 29 April 2019) as 'MODIFIE PAR' and a Brussels decree of 14 February 2019 (published 26 February 2019) as 'INWERKINGTREDING DOOR', with 'BETROKKEN ART. : 84; 85; 86; 91,2°; 95'; no change of the quoted wording of art. 57 was seen. The French text of the ordinance is not archived. Implementing rules were read in the archived French Justel text of the Brussels Government decree of 4 April 2019 (brussels-road-works-implementing-decree-2019-04-04, SHA-256 a66d566b…).","Entry into force: art. 49, § 1 of the decree of 4 April 2019 puts the ordinance in force on 1 October 2019, except Book II, title 4 (coordination), the subsection on delegation to the Commission, arts. 45 and 62, Book VI (appeals), art. 80, § 4, second paragraph, and part of art. 91, which enter into force on a date still to be set; art. 57 is not among them. A later commencement or amending act that is not archived cannot be ruled out.","Annex 5 of the decree of 4 April 2019 (characteristics of the information panels) is archived only in the Gazette PDF (brussels-roadworks-decree-2019-gazette-annexes) and an unproofread OCR transcription (brussels-roadworks-decree-2019-annexes-ocr) and is not summarised here. Art. 60 of the ordinance requires dynamic information boards, where used, to be remotely controllable in emergencies by the regional authority competent for mobility (passage p-021edcfc3de4b0053de8b77e).","Sanction: starting a worksite without informing road users and residents in accordance with art. 57 is liable to an administrative fine of 100 to 12,500 euro under art. 81, § 3, 1° (lk-96cad648-d312-42fc-9c10-cb34fcfe4935); this administrative fine is set by the ordinance itself. The fine provision is quoted in that record.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived.","LR5 improvement 2026-12-24: after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-0d8e838e5ef33719da7b32ed) and the Opus final review claude-20261223-rr1341a (package lp-1bd2c66ca8d908638bef8a11), art. 57 and arts. 2, 4, 22, 53 to 55, 59, 60 and 81 of the ordinance and arts. 10, 24, 27, 28 and 49 of the decree of 4 April 2019 were re-read in the archived texts. The actor now states the verzoeker under art. 2, 6°, art. 54 (coordination title not in force) and art. 55; the art. 53 scope is stated (art. 57 has no contrary statement, unlike art. 59); the fourth item of information, the art. 4 counting rule for the ten days (unit unsettled), the exclusion of the complaint channels from the forty-working-day notice, decree arts. 27 and 28 and the art. 81, § 3, 1° fine are added; the stale limitations on the source copy, the entry into force, the implementing decree and the open art. 53 question are replaced."]}
```

## lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2

- inputSha256: `626ce772af4c949af907bd6cbbebe268398f677010af1248e51dff218c337d4c`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-c3c60b9aabb1c152eaa64e1c (context), brussels-road-works-implementing-decree-2019-04-04/p-657425483305795fa8dcb986 (cited), brussels-road-works-implementing-decree-2019-04-04/p-cdc55ee8012da0243efcc159 (context), brussels-roadworks-decree-2019-gazette-annexes/p-ebb616b0a1c3e50665abd2d9 (context), brussels-roadworks-decree-2019-gazette-annexes/p-2ff84e32696285717241b7bb (cited), brussels-roadworks-decree-2019-gazette-annexes/p-c80d4272e852ed84996a179e (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-7d8a34fd5ad3e97b6db051e5 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0cffdbec3f23f698ee8e3028 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0feb4e2c164e7e1facb1785 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cb3c02aa292529715ed5aeb0 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b16f69443a65b86f904b37fa (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4b4b4352cffcf2d6be29d10a (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-49bf503d2da41f35070c11a9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2","kind":"prohibition","title":"Brussels road-works decree of 4 April 2019, art. 39, § 4: except in an emergency, pile and sheet-pile driving, crushing debris and using jackhammers on a Brussels road-works site are allowed only between 9:00 and 18:00 on Sundays and between 7:00 and 18:00 on other days, unless the execution authorisation expressly allows wider hours within the limits of §§ 1 to 3; not for sites outside Book III of the ordinance","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e14","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"§ 4. Sauf en cas d'urgence, le battage de pieux et de palplanches, le concassage de débris et l'utilisation de marteaux-piqueurs ne sont autorisés qu'entre 9 heures et 18 heures le dimanche et entre 7 heures et 18 heures les autres jours, sauf si l'autorisation d'exécution de chantier autorise expressément des horaires plus larges et qui respectent les limites prévues aux paragraphes précédents."},{"id":"e19","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-2ff84e32696285717241b7bb","quote":"pikhamers niet vergund tenzij tussen 9u en 18u op zondag en tussen 7u"},{"id":"e16","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"§ 2. Le présent arrêté entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes :"},{"id":"e20","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-0cffdbec3f23f698ee8e3028","quote":"Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden."},{"id":"e21","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0feb4e2c164e7e1facb1785","quote":"- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;"},{"id":"e22","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"Bij gebrek aan specificaties in geval van hoogdringendheid, kan de Regering de werfuren vaststellen waarbinnen de werken kunnen en/of moeten plaatsvinden."},{"id":"e23","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"De burgemeester kan een uitzondering toestaan waarbij wordt toegelaten buiten de vastgestelde werfuren te werken met toepassing van § 2."},{"id":"e24","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"- de motieven op te geven die verband houden met de betrokken werf en die aan de grondslag liggen van de uitzonderingsaanvraag ;\n- ter plaatse het besluit van de burgemeester die deze uitzondering toekent, uit te hangen, op een zichtbare en leesbare manier, uiterlijk op de dag van het begin van de toelating en tijdens de duur hiervan."},{"id":"e25","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes"},{"id":"e26","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"1° Dans le livre II, le titre 4, relatif à la coordination des chantiers;"}],"actor":{"text":"The impétrant (verzoeker) of a site on the Brussels public road that falls under Book III of the ordinance of 3 May 2018, that is, not a site exempt both from the execution permit and from particular execution conditions (ordinance art. 53); on a coordinated site, the lead impétrant (ordinance art. 54), but Book II, title 4 of the ordinance on the coordination of sites has not entered into force (decree art. 49, § 1, 1°), so the art. 54 rule presupposes a coordination procedure that is not yet in force.","evidenceIds":["e20","e21","e25","e26"]},"action":{"text":"Pile and sheet-pile driving, crushing debris and using jackhammers are not allowed outside 9:00-18:00 on Sundays and 7:00-18:00 on other days.","evidenceIds":["e14","e19"]},"conditions":[{"text":"Applies to the techniques named (pile and sheet-pile driving, crushing debris, jackhammers), within the general hours of §§ 1 and 2 that the site must already respect (lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0, lk-027670f8-8353-4067-81e2-4f9016623cfd).","evidenceIds":["e14"]}],"exceptions":[{"text":"Emergency (urgence).","evidenceIds":["e14"]},{"text":"The execution authorisation expressly allows wider hours that respect the limits of §§ 1 to 3 of art. 39.","evidenceIds":["e14"]},{"text":"Ordinance art. 64, § 3: the mayor may grant an exception allowing work outside the site hours set under § 2; the impétrant states the site-related reasons and posts the mayor's decision visibly and legibly on site from the first day of the permission and for its duration. The § 4 windows are read as site hours set under art. 64, § 2 (which allows the Government to distinguish works that cause noise or vibration); no guidance confirming this reading was read.","evidenceIds":["e23","e24","e22"]}],"timing":[{"text":"Art. 49, § 2: the decree, including art. 39, § 4, enters into force on 1 October 2019.","evidenceIds":["e16"]}],"quantities":[{"text":"9:00-18:00 on Sundays; 7:00-18:00 on other days.","evidenceIds":["e14"]}],"limitations":["Split on 2026-12-16 from lk-693a8863-ce46-49c4-9dde-6b2e21179182 (art. 39, §§ 1 to 4), where § 4 was wrongly listed as an exception to § 1; it is an independent restriction triggered by the technique used. General hours: lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0; tunnel and tram hours: lk-027670f8-8353-4067-81e2-4f9016623cfd.","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","Scope (ordinance art. 53, Book III): art. 39 sets the site hours that the Government may set under ordinance art. 64, § 2 (Book III, site obligations). Under art. 53, unless stated otherwise, the provisions of Book III do not apply to sites exempt both from the execution permit and from particular execution conditions (exemptions listed in decree arts. 10 and 24); these hours are therefore read as not applying to such sites. Under art. 54, on a coordinated site the Book III duties of the impétrant fall on the lead impétrant, and under art. 55 all impétrants of one site are jointly liable for them.","§ 4 does not mention public holidays separately; 'other days' is read to include Saturdays and public holidays. 'Urgence' (Dutch 'dringende noodzakelijkheid') is defined in ordinance art. 2, 14°. Municipal noise rules, environmental permits and labour law apply separately and were not read.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out. Art. 39 itself is not deferred: it applies from 1 October 2019, its § 1, 1° and 2°, a), from 1 December 2020.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w21-468c-imp): created as a split successor after the blind review run-lr5-opus-w21-468c-b (ATOMICITY) and -a (scope art. 53, mayor's exception art. 64, § 3).","For Flie: the office could flag planned noisy tasks (pile driving, crushing, jackhammers) on a Brussels road-works site outside 7:00-18:00 (9:00-18:00 on Sunday) as information; it never prevents a worker from recording hours, does not decide whether the authorisation allows wider hours and never blocks a worker on this proposition.","LR5 improvement 2026-12-24: the blind Opus initial review claude-w25-rev-b (package lp-0d8e838e5ef33719da7b32ed) found that the actor puts the duty on a coordinated site on the lead impétrant (ordinance art. 54) without saying that the coordination title is not in force; art. 49, § 1, 1° of the decree was re-read in the archived text and the actor now says so, as in the twin records lk-4417537f and lk-3008a560.","Research proposition, not validated; not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-693a8863-ce46-49c4-9dde-6b2e21179182","evidenceIds":["e14"],"note":"Atomic successor: art. 39, § 4 (pile driving, crushing debris and jackhammers)."}]}
```

## lk-4417537f-e4be-4711-af21-026b962bd593

- inputSha256: `c61293a026d55d567af213306f24b4941bb4a87d8df97a4281449be6c44bfc53`
- dependencyDigests: `{"lk-027670f8-8353-4067-81e2-4f9016623cfd": "8a8741af4472baab4d6b26bb00ba109c6d6d728054a8f79a310822b0a831dcd3", "lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2": "626ce772af4c949af907bd6cbbebe268398f677010af1248e51dff218c337d4c", "lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0": "7ccf8942fc0bf9f2ef390f83e3871e524acbf897cf72a3f86a02058b6de47729"}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b16f69443a65b86f904b37fa (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4b4b4352cffcf2d6be29d10a (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-49bf503d2da41f35070c11a9 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-7d8a34fd5ad3e97b6db051e5 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0cffdbec3f23f698ee8e3028 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0feb4e2c164e7e1facb1785 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cb3c02aa292529715ed5aeb0 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4badd7aecc225654b2b96b1e (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-8316f83e0704611da62bc454 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0c237156d1c4842af08d0c8 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-824536317db737657474fcad (context), brussels-road-works-implementing-decree-2019-04-04/p-c3c60b9aabb1c152eaa64e1c (context), brussels-road-works-implementing-decree-2019-04-04/p-657425483305795fa8dcb986 (cited), brussels-road-works-implementing-decree-2019-04-04/p-cdc55ee8012da0243efcc159 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4417537f-e4be-4711-af21-026b962bd593","kind":"obligation","title":"Brussels ordinance of 3 May 2018 on works on the public road, art. 64, § 1 (in force since 1 October 2019): the verzoeker (art. 2, 6°: any person who intends to carry out, carries out or has carried out the worksite, or for whose account it is carried out, so the executing contractor as well as its client) must organise the works on all worksites so as to limit their duration, using the widest working hours within which it is authorised to work, and must justify this whenever the road manager asks; the Government may exempt worksites of minimal importance or for which the requirement is not relevant (no such exemption found in the archived decree of 4 April 2019); whether the duty reaches worksites exempt from both the execution permit and particular execution conditions (art. 53) is unresolved","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"De verzoeker is gehouden op alle werven werken te organiseren op een manier waardoor de duur van de werken wordt beperkt ; in dit verband moet hij gebruik maken van de meest uitgebreid mogelijke werfuren waarbinnen hij geautoriseerd is te werken."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"De wegbestuurder kan op elk moment aan de verzoeker vragen om het voorgaande lid te rechtvaardigen."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"De Regering kan bepaalde werven vrijstellen van deze verplichting wegens van hun miniem belang of wegens van het gebrek aan pertinentie van deze vereiste voor de betrokken werf."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-0cffdbec3f23f698ee8e3028","quote":"Art. 53. Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden."},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0feb4e2c164e7e1facb1785","quote":"- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;"},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-cb3c02aa292529715ed5aeb0","quote":"Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats zijn solidair aansprakelijk voor de uitvoering van de verplichtingen zoals bedoeld in dit Boek."},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes"},{"id":"e8","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"1° Dans le livre II, le titre 4, relatif à la coordination des chantiers;"},{"id":"e9","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0c237156d1c4842af08d0c8","quote":"4° op welke wijze dan ook de werfuren negeert die bedoeld zijn in artikel 64, § 1 ;"},{"id":"e10","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"Sous réserve des limitations qui peuvent être prévues dans l'autorisation d'exécution de chantier ou dans les conditions particulières d'exécution, les travaux autres que ceux visés aux paragraphes suivants ont lieu :"},{"id":"e11","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"Sauf en cas d'urgence, le battage de pieux et de palplanches, le concassage de débris et l'utilisation de marteaux-piqueurs ne sont autorisés qu'entre 9 heures et 18 heures le dimanche et entre 7 heures et 18 heures les autres jours, sauf si l'autorisation d'exécution de chantier autorise expressément des horaires plus larges et qui respectent les limites prévues aux paragraphes précédents."},{"id":"e12","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e13","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"7° Gecoördineerde verzoeker : de verzoeker die deelneemt aan een coördinatieprocedure ;"}],"actor":{"text":"The verzoeker (French 'impétrant') of a worksite on the Brussels public road, defined in art. 2, 6° of the ordinance as any person who intends to carry out, carries out or has carried out a worksite, or for whose account a worksite is to be, is or was carried out ('elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd'; French 'impétrant'): the duty binds the contractor that carries out the works as well as the person for whose account they are carried out, and all persons who are verzoeker on the same worksite are jointly liable (art. 55). On a coordinated worksite art. 54 would put the duty on the lead verzoeker (a coordinated verzoeker being one that takes part in a coordination procedure, art. 2, 7°), but the coordination title is not yet in force.","evidenceIds":["e1","e12","e13","e5","e6","e8"]},"action":{"text":"Organise the works so that their duration is limited, using the widest working hours within which it is authorised to work, and justify this to the road manager on request at any time.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The authorised working hours are those set under art. 64, § 2 in art. 39 of the decree of 4 April 2019 (general hours of § 1 in lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0, tunnel and tram-line hours of § 2 in lk-027670f8-8353-4067-81e2-4f9016623cfd, each with the 24-hour routes of § 3), subject to the limitations that the execution permit or the particular execution conditions may impose; for pile and sheet-pile driving, debris crushing and jackhammers, § 4 narrows them, except in an emergency or where the permit expressly allows wider hours (lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2). Ignoring the working hours referred to in art. 64, § 1 is subject to an administrative fine under art. 81, § 2, 4° (lk-cf434c02-6499-45eb-a250-046101bf72c4).","evidenceIds":["e1","e10","e11","e9"]},{"text":"Scope: art. 53 excludes from Book III, unless stated otherwise, worksites exempt from both the execution permit and particular execution conditions. Art. 64, § 1 says 'op alle werven' (on all worksites); whether that is a contrary statement under art. 53, so that the duty also reaches those exempt worksites, is not settled by the text and is left open.","evidenceIds":["e1","e4"]}],"exceptions":[{"text":"The Government may exempt certain worksites because of their minimal importance or because the requirement is not relevant to them; no such exemption under art. 64, § 1 was found in the archived decree of 4 April 2019.","evidenceIds":["e3"]}],"timing":[{"text":"In force since 1 October 2019 (decree of 4 April 2019, art. 49, § 1); art. 64 is not among the deferred provisions.","evidenceIds":["e7"]}],"limitations":["Archived Justel text of the Brussels ordinance of 3 May 2018 on works on the public road, Dutch, fresh copy brussels-public-road-works-ordinance-2018-recopy-2026-12 (SHA-256 657295a9…; the earlier copy brussels-public-road-works-ordinance-2018, SHA-256 4b17bfff…, stays archived). Under 'Wijziging(en)' the page lists the Brussels decree of 4 April 2019 (published 29 April 2019) as 'MODIFIE PAR' and a Brussels decree of 14 February 2019 (published 26 February 2019) as 'INWERKINGTREDING DOOR', with 'BETROKKEN ART. : 84; 85; 86; 91,2°; 95'; no change of the quoted wording of art. 64 was seen. The French text is not archived. Implementing rules read in the archived French text of the Brussels Government decree of 4 April 2019 (brussels-road-works-implementing-decree-2019-04-04, SHA-256 a66d566b…).","Entry into force: art. 49, § 1 of the decree of 4 April 2019 (passage p-3545b53a685f09a3a77e9b16; lk-13e180eb-6e26-4309-a46a-b70024a7049e) puts the ordinance in force on 1 October 2019 except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph and part of art. 91, which take effect on a date still to be set; the Justel note under art. 95 repeats this. Art. 64 is not among those exceptions. Later amendments were not found in the archive.","Scope: art. 53 makes Book III inapplicable, unless stated otherwise, to worksites exempt from both the execution permit and particular execution conditions (the exemptions are in arts. 10 and 24 of the decree of 4 April 2019, lk-feb5532c-6424-4219-b0a2-1fd10ea8a4d1 and lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32). Art. 54 puts the applicant's Book III duties on a coordinated worksite on the lead applicant, but Book II title 4 on coordination has not entered into force under art. 49, § 1, 1° of the decree; art. 55 makes all applicants on the same worksite jointly liable.","Sanction: art. 81, § 2, 4° makes anyone who in any way ignores the working hours referred to in art. 64, § 1 liable to an administrative fine of 100 to 18,750 euro (lk-cf434c02-6499-45eb-a250-046101bf72c4); this is an administrative fine set by the ordinance itself, not a criminal fine. The fine provision refers to § 1 although the hours are set under § 2; how it applies to a breach of the duration duty itself was not researched.","The mayor's exception to work outside the hours (§ 3) and the posting duty that comes with it are in lk-217578b3-e045-48bf-97e7-d291f2fd60dd.","LR5 improvement 2026-12-16: split from lk-00ffdbce-0c60-4c7d-9d96-baedf8418f8e after a blind Opus review (run-lr5-opus-w21-03e4-b) found it joined the § 1 duration duty and the § 3 duty triggered by a mayor's exception; both reviews asked for the art. 53 scope and art. 54 lead-applicant rule, added here from the archived text with the deferred coordination title (decree art. 49, § 1, 1°).","LR5 improvement 2026-12-16: the DEPENDS_ON relationship pointed at lk-693a8863-ce46-49c4-9dde-6b2e21179182 (art. 39 of the decree of 4 April 2019), which has been split; it is replaced by DEPENDS_ON relationships to its successors lk-f555abba (§ 1 with § 3), lk-027670f8 (§ 2 with § 3) and lk-383a5e77 (§ 4); conditions[0] names them and now states the § 4 restriction on noisy techniques (evidence e11, quoted from the archived decree). Art. 64 of the ordinance was re-read in the archived text; no other change.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-fy1-fix): the blind Opus final review run-lr5-opus-w21-r1-fa (package lp-557c805789d562900b8780ec) found on the twin records lk-4417537f and lk-217578b3 that rendering 'verzoeker' as 'applicant' hides that the duty also binds the person who carries out the worksite (for example the contractor) and the person for whose account it is carried out; the definition in art. 2, 6° was re-read in the archived Dutch text (p-1526e6e76a12658c3029cfe5) and the title and actor now state the actor under that definition (with art. 2, 7°, art. 54 and art. 55); no other change.","LR5 improvement 2026-12-24: the Opus final review claude-20261223-rr1341a (package lp-1169283c0b6a46ded3fef518, INFO finding) noted that limitation 0 gave the hash of the superseded file and said that Justel records no amendments; the fresh copy was re-read and limitation 0 now gives its hash and the decrees it lists under 'Wijziging(en)'; no other change.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-00ffdbce-0c60-4c7d-9d96-baedf8418f8e","evidenceIds":["e1","e2","e3"],"note":"Atomic successor holding art. 64, § 1 (duty to limit the duration of the works, justification on request, Government exemption power)."},{"type":"DEPENDS_ON","target":"lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0","evidenceIds":["e1","e10"],"note":"The working hours 'within which it is authorised to work' are, for works other than tunnel and tram-line works, those of art. 39, § 1 of the decree of 4 April 2019 (with § 3), recorded in lk-f555abba (successor of the split lk-693a8863)."},{"type":"DEPENDS_ON","target":"lk-027670f8-8353-4067-81e2-4f9016623cfd","evidenceIds":["e1","e10"],"note":"For tunnel and open-air tram-line works the authorised hours are those of art. 39, § 2 of the decree (with § 3), recorded in lk-027670f8 (successor of the split lk-693a8863)."},{"type":"DEPENDS_ON","target":"lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2","evidenceIds":["e1","e11"],"note":"For pile and sheet-pile driving, debris crushing and jackhammers the authorised hours are narrowed by art. 39, § 4 of the decree, recorded in lk-383a5e77 (successor of the split lk-693a8863)."}]}
```

## lk-a6449655-17d4-4c76-9724-d23dda17df94

- inputSha256: `25ea6f0b3a912013eaaab78c77508964d75b2bf95e162ba2da045090ce7a0349`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-008d2d314f2a415b4a60c865 (context), brussels-air-climate-energy-code-2013/p-18c42f0ca0528422d5005130 (cited), brussels-air-climate-energy-code-2013/p-5a5648e6224b6649a9b92e94 (context), brussels-air-climate-energy-code-2013/p-9de86add3eae973e51450ca2 (context), brussels-air-climate-energy-code-2013/p-6d6ae1fdcf9f148cff21d883 (cited), brussels-air-climate-energy-code-2013/p-e780a9d4d86a4b540b15b7c0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a6449655-17d4-4c76-9724-d23dda17df94","kind":"obligation","title":"Brussels Air, Climate and Energy Code (CoBrACE), art. 2.5.7: every large enterprise must have an energy audit by 31 December 2016 and then at least every four years, unless a certified management system or a valid environmental-permit audit exempts it","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"Elke grote onderneming"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"moet tegen uiterlijk 31 december 2016 het voorwerp uitmaken van een energieaudit en daarna min- stens om de vier jaar na de laatste energieaudit."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"eender welke entiteit, ongeacht haar rechtsvorm, die een economische activiteit uitoefent in de betekenis van het Europees recht, die voldoet aan de volgende criteria :"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"ofwel stelt ze ten minste 250 personen te werk ;"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"ofwel heeft ze een omzet van meer dan 50 miljoen euro en een jaarlijks balanstotaal van meer dan 43 miljoen euro ;"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"worden op een onafhankelijke en kostenefficiënte manier uitgevoerd door erkende auditeurs in overeenstemming met de bepalingen van hoofdstuk 1 van deze titel. Ze voldoen aan de in bijlage 2.3 vastgelegde minimumcriteria."},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6d6ae1fdcf9f148cff21d883","quote":"zij zijn proportioneel en voldoende representatief om de vorming van een betrouwbaar beeld van de totale energieprestaties van de gebouwen en de industriële activiteiten of installaties van de onderneming die zich op het grondgebied van het Brussels Hoofdstedelijk Gewest bevinden"},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"elke onderneming die een door een onafhankelijke organisatie gecertificeerd energie- of milieubeheersysteem implementeert in overeenstemming met de relevante normen, goedgekeurd door het Europees Comité voor Elektrotechnische Normalisatie, het Europees Instituut voor Telecommunicatienormen of de Internationale Organisatie voor Normalisatie en ter beschikking gesteld van het publiek, voor zover dat systeem in een energieaudit voorziet die aan de op bijlage 2.3 gebaseerde minimumcriteria voldoet;"},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"die een audit heeft uitgevoerd in het kader van een aanvraag van milieuvergunning en op voorwaarde dat de audit geldig is op het ogenblik waarop de grote onderneming deze vrijstelling doet gelden"},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"(1)<Ingevoegd bij ORD 2015-12-18/51, art. 11, 004; Inwerkingtreding : 23-01-2016>"},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"(2)<ORD 2018-07-23/10, art. 24, 007; Inwerkingtreding : 01-11-2018>"}],"actor":{"text":"A large enterprise: any entity, whatever its legal form, that carries on an economic activity within the meaning of European law and meets one of the two size criteria.","evidenceIds":["e1","e3","e4","e5"]},"action":{"text":"Have an energy audit carried out in an independent and cost-effective way by recognised auditors under chapter 1 of the same title, meeting the minimum criteria of annex 2.3.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"Size, one of two: at least 250 persons employed; or a turnover of more than EUR 50 million together with an annual balance sheet total of more than EUR 43 million.","evidenceIds":["e4","e5"]},{"text":"Under annex 2.3 the audit must be proportionate and representative enough to give a reliable picture of the enterprise's buildings and industrial activities or installations located in the Brussels-Capital Region. The other criteria of the annex are not listed here.","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"An enterprise with an energy or environmental management system that an independent body has certified under the relevant publicly available European or international standards, provided the system includes an energy audit that meets the minimum criteria based on annex 2.3.","evidenceIds":["e8"]},{"text":"An enterprise that had an audit carried out for an environmental-permit application, provided that audit is valid at the moment the enterprise invokes the exemption.","evidenceIds":["e9"]}],"timing":[{"text":"First audit by 31 December 2016 at the latest, then at least every four years after the last audit.","evidenceIds":["e2"]},{"text":"Article inserted with effect from 23 January 2016; the definition of a large enterprise and the current exemptions apply since 1 November 2018 (Justel notes).","evidenceIds":["e10","e11"]}],"quantities":[{"text":"At least 250 persons; or more than EUR 50 million turnover and more than EUR 43 million balance sheet total.","evidenceIds":["e4","e5"]}],"limitations":["Archived Justel consolidations of the Brussels ordinance of 2 May 2013, Dutch text (brussels-air-climate-energy-code-2013, SHA-256 3ecf26ae…) and French text (brussels-air-climate-energy-code-2013-fr, SHA-256 1c6c7e51…), both updated to 28 March 2025. Art. 2.5.7 was compared in both: the French text (passage p-23d30ae2ca6dc6084c8739d3) has the same content and the same Justel notes (inserted from 23 January 2016; ORD 2018-07-23/10 in force 1 November 2018). Amendments after 28 March 2025 were not checked; applicationUntil is therefore UNKNOWN.","The recast EU Energy Efficiency Directive (Directive (EU) 2023/1791) changes when audits are required. Whether and how Brussels has transposed it was not checked, so do not schedule an audit from this record alone.","The text does not say here how staff, turnover and balance sheet of linked enterprises are counted, and chapter 1 on the recognition of auditors was not read for this record.","The extracted text splits 'min- stens' with a hyphen and a space; it is quoted as extracted. Few construction companies are large enterprises in this sense.","LR5 improvement 2026-12-24: the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-0d8e838e5ef33719da7b32ed) found that OPEN_ENDED overstated what the archive shows after 28 March 2025 and that the French text is archived; art. 2.5.7 was re-read in both archived texts, applicationUntil is set to UNKNOWN and limitation 0 records the comparison; no other change.","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company, building or product is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-11-01","evidenceIds":["e11"],"note":"Start of the quoted wording; the audit duty itself was inserted from 23 January 2016."},"applicationUntil":{"status":"UNKNOWN","note":"The archived Dutch and French Justel consolidations are updated only to 28 March 2025 and show no end date; a later amendment, for instance in transposition of Directive (EU) 2023/1791, is not archived and cannot be excluded."},"verifiedOn":"2026-12-23"}}
```

## lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0

- inputSha256: `7ccf8942fc0bf9f2ef390f83e3871e524acbf897cf72a3f86a02058b6de47729`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-c3c60b9aabb1c152eaa64e1c (context), brussels-road-works-implementing-decree-2019-04-04/p-657425483305795fa8dcb986 (cited), brussels-road-works-implementing-decree-2019-04-04/p-cdc55ee8012da0243efcc159 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context), brussels-roadworks-decree-2019-gazette-annexes/p-a96fc111150d2f862d311cd0 (context), brussels-roadworks-decree-2019-gazette-annexes/p-5808ddedaacb651a390e9227 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-f9731d3d25c302b95cf23506 (context), brussels-roadworks-decree-2019-gazette-annexes/p-ebb616b0a1c3e50665abd2d9 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-2ff84e32696285717241b7bb (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-7d8a34fd5ad3e97b6db051e5 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0cffdbec3f23f698ee8e3028 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0feb4e2c164e7e1facb1785 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cb3c02aa292529715ed5aeb0 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b16f69443a65b86f904b37fa (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4b4b4352cffcf2d6be29d10a (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-49bf503d2da41f35070c11a9 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-3ae87e5cc3a63808568a17ee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2e84ba9eb92ad5172f43d09f (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-a936698f6d455e41fb029113 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0","kind":"threshold","title":"Brussels road-works decree of 4 April 2019, art. 39, § 1 (with § 3 and ordinance arts. 53, 54 and 64): unless the execution authorisation or particular execution conditions restrict them, open-air road-works sites other than tunnel and tram-line works run 6:00 to 22:00 continuously for level 1 or 2 sites and programmed sites on class A0 to A2 roads (A3 in hyper-coordination zones), and otherwise for at least 7 h 30 continuously between 7:00 and 19:00 (institutional impétrants) or 6:00 and 22:00 (non-institutional impétrants); 24 hours only in an emergency or where the authorisation expressly allows it, or outside the hours with the mayor's exception; not for sites outside Book III of the ordinance","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"§ 1er. Sous réserve des limitations qui peuvent être prévues dans l'autorisation d'exécution de chantier ou dans les conditions particulières d'exécution, les travaux autres que ceux visés aux paragraphes suivants ont lieu :"},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"1° De 6 heures à 22 heures en continu pour :"},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"a) les chantiers de niveau 1 ou 2 au sens de l'article 85 de l'ordonnance;"},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"b) les chantiers programmés exécutés sur les voiries de classe A0 à A2 au sens de l'annexe 1 du présent arrêté;"},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"c) les chantiers programmés exécutés sur les voiries de classe A3 au sens de l'annexe 1 du présent arrêté lorsqu'ils sont situés dans une zone d'hyper-coordination."},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"2° pendant minimum 7h30 en continu entre :"},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"a) 7 heures et 19 heures pour les autres chantiers des impétrants institutionnels;"},{"id":"e8","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"b) 6 heures et 22 heures pour les chantiers des impétrants non-institutionnels."},{"id":"e11","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"§ 3. En dérogation aux paragraphes précédents, un chantier peut exceptionnellement être exécuté 24 heures sur 24 dans l'une des hypothèses suivantes :"},{"id":"e12","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"1° En cas d'urgence;"},{"id":"e13","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"2° Lorsque cette autorisation est expressément accordée dans l'autorisation d'exécution de chantier après qu'il y a été expressément constaté que les travaux à exécuter entre 22 heures et 6 heures ne sont pas susceptibles de causer de nuisances sonores et/ou vibratoires."},{"id":"e15","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"1° Dans l'article 39, § 1er, le point 1° et le point 2°, a), entrent en vigueur le 1er décembre 2020;"},{"id":"e16","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"§ 2. Le présent arrêté entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes :"},{"id":"e17","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-5808ddedaacb651a390e9227","quote":"2° gedurende een ononderbroken periode van minstens 7u30 tussen :"},{"id":"e18","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-ebb616b0a1c3e50665abd2d9","quote":"1° In geval van dringende noodzakelijkheid;"},{"id":"e20","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-0cffdbec3f23f698ee8e3028","quote":"Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden."},{"id":"e21","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0feb4e2c164e7e1facb1785","quote":"- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;"},{"id":"e22","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"Bij gebrek aan specificaties in geval van hoogdringendheid, kan de Regering de werfuren vaststellen waarbinnen de werken kunnen en/of moeten plaatsvinden."},{"id":"e23","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"De burgemeester kan een uitzondering toestaan waarbij wordt toegelaten buiten de vastgestelde werfuren te werken met toepassing van § 2."},{"id":"e24","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"- de motieven op te geven die verband houden met de betrokken werf en die aan de grondslag liggen van de uitzonderingsaanvraag ;\n- ter plaatse het besluit van de burgemeester die deze uitzondering toekent, uit te hangen, op een zichtbare en leesbare manier, uiterlijk op de dag van het begin van de toelating en tijdens de duur hiervan."},{"id":"e25","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes"},{"id":"e26","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"1° Dans le livre II, le titre 4, relatif à la coordination des chantiers;"},{"id":"e27","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2e84ba9eb92ad5172f43d09f","quote":"De gecoördineerde werven met minstens een fase die het autoverkeer of het verkeer van het openbaar vervoer in minstens een rijrichting van de circulatie onderbreken gedurende minstens vijftien opeenvolgende kalenderdagen zijn werven van niveau 1 voor de betreffende fase(s)."},{"id":"e28","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2e84ba9eb92ad5172f43d09f","quote":"De gecoördineerde werven met minstens een fase die het autoverkeer of het verkeer van het openbaar vervoer in minstens een rijrichting onderbreken gedurende minstens negenentwintig opeenvolgende kalenderdagen zijn werven van niveau 2 voor de betreffende fase(s)."},{"id":"e29","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2e84ba9eb92ad5172f43d09f","quote":"De uitvoeringsvergunning van de werf of de gewijzigde vergunning preciseert, in voorkomende gevallen, welke fase(s) van de werf behoort (behoren) tot één van de categorieën, beschreven in de voorgaande leden."}],"actor":{"text":"The impétrant (verzoeker) of a site on the Brussels public road that falls under Book III of the ordinance of 3 May 2018, that is, not a site exempt both from the execution permit and from particular execution conditions (ordinance art. 53); on a coordinated site, the lead impétrant (ordinance art. 54), but Book II, title 4 of the ordinance on the coordination of sites has not entered into force (decree art. 49, § 1, 1°), so the art. 54 rule presupposes a coordination procedure that is not yet in force.","evidenceIds":["e20","e21","e25","e26"]},"action":{"text":"Works other than the tunnel and tram-line works of § 2 take place within the hours of § 1, subject to the limitations that the site-execution authorisation or the particular execution conditions may set. The noisy techniques of § 4 are further restricted (lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2).","evidenceIds":["e1","e22"]},"conditions":[{"text":"6:00 to 22:00 continuously for level 1 or 2 sites (ordinance art. 85), programmed sites on class A0 to A2 roads, and programmed sites on class A3 roads in a hyper-coordination zone. Under ordinance art. 85, level 1 and level 2 sites are coordinated sites with at least one phase that interrupts car or public-transport traffic in at least one direction for at least fifteen (level 1) or twenty-nine (level 2) consecutive calendar days, for the phase or phases concerned; where applicable the execution permit or the amended permit specifies which phases belong to a category. Because Book II, title 4 on coordination is not in force (decree art. 49, § 1, 1°), whether any site currently is a coordinated site of level 1 or 2 was not established.","evidenceIds":["e2","e3","e4","e5","e27","e28","e29","e25","e26"]},{"text":"Other sites: for at least 7 h 30 continuously between 7:00 and 19:00 for the other sites of institutional impétrants, or between 6:00 and 22:00 for the sites of non-institutional impétrants.","evidenceIds":["e6","e7","e8","e17"]}],"exceptions":[{"text":"Art. 39, § 3: by derogation, a site may exceptionally run 24 hours a day in an emergency, or where the execution authorisation expressly allows it after expressly finding that the works between 22:00 and 6:00 are not likely to cause noise or vibration nuisance.","evidenceIds":["e11","e12","e13","e18"]},{"text":"Ordinance art. 64, § 3: the mayor may grant an exception allowing work outside the site hours set under § 2; the impétrant states the site-related reasons for the request and posts the mayor's decision visibly and legibly on site at the latest on the first day of the permission and for its duration.","evidenceIds":["e23","e24"]}],"timing":[{"text":"Art. 49, § 2: the decree enters into force on 1 October 2019, except that in art. 39, § 1, point 1° and point 2°, a), enter into force on 1 December 2020.","evidenceIds":["e16","e15"]}],"quantities":[{"text":"6:00-22:00; minimum 7 h 30 continuous within 7:00-19:00 (institutional) or 6:00-22:00 (non-institutional).","evidenceIds":["e2","e6","e7","e8"]}],"limitations":["Split on 2026-12-16 from lk-693a8863-ce46-49c4-9dde-6b2e21179182 (art. 39, §§ 1 to 4); this successor states § 1 with the § 3 derogation. Tunnel and tram-line works (§ 2): lk-027670f8-8353-4067-81e2-4f9016623cfd. Noisy techniques (§ 4): lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2.","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","Scope (ordinance art. 53, Book III): art. 39 sets the site hours that the Government may set under ordinance art. 64, § 2 (Book III, site obligations). Under art. 53, unless stated otherwise, the provisions of Book III do not apply to sites exempt both from the execution permit and from particular execution conditions (exemptions listed in decree arts. 10 and 24); these hours are therefore read as not applying to such sites. Under art. 54, on a coordinated site the Book III duties of the impétrant fall on the lead impétrant, and under art. 55 all impétrants of one site are jointly liable for them.","Decree art. 3, second paragraph, lets the road manager grant derogations from the decree's requirements in the execution authorisation where the road or site lacks the space needed for the movements of all road users, with a fixed priority order (active users, public transport, emergency and waste vehicles, ...); it concerns space for road users and is not read here as a derogation from the hours.","Reading: § 1, 2°, requires a continuous working window of at least 7 h 30 inside the stated span; this reading was not checked against guidance. § 1 names no days of the week; whether weekends are covered must be checked against the ordinance and permit practice. 'Urgence' (Dutch 'dringende noodzakelijkheid') is defined in ordinance art. 2, 14°. 'Impétrant institutionnel' is defined in ordinance art. 2, 8° (authorities, police zones, STIB, Vivaqua, Port, Brussels Environment, Beliris, Infrabel, Citeo, and holders of a legal right to work on the road); a private contractor working for such a body may be on that body's site. Level 1 and 2 sites are defined in ordinance art. 85 (see conditions[0]); the road classes of annex 1 (image, not read) were not verified. Night work may also need a separate night-work authorisation (decree art. 8, 4°, not in force). Municipal police and noise rules, environmental permits and labour law on working time apply separately and were not read.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes): same wording; the Dutch quotes e17 and e18 come from it.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out. Art. 39 itself is not deferred: it applies from 1 October 2019, its § 1, 1° and 2°, a), from 1 December 2020.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w21-468c-imp): created as a split successor; adds the Book III scope (ordinance art. 53), the lead impétrant on a coordinated site (art. 54) and the mayor's exception (art. 64, § 3), after the blind reviews run-lr5-opus-w21-468c-a and -b.","For Flie: Planning could show these windows for a Brussels road-works site as information; it never prevents a worker from recording hours. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation or falls under Book III, and never blocks a worker on this proposition.","LR5 improvement 2026-12-24: the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-0d8e838e5ef33719da7b32ed) found that level 1 and 2 sites were called unverified although ordinance art. 85 is archived, and (rev-b) that the actor does not say that the coordination title is not in force; art. 85 of the ordinance and art. 49, § 1, 1° of the decree were re-read in the archived texts, conditions[0] now states the art. 85 definition (coordinated sites, per phase, 15 or 29 consecutive calendar days, as the permit specifies) and the actor the deferred coordination title, as in the twin records lk-4417537f and lk-3008a560.","Research proposition, not validated; not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-693a8863-ce46-49c4-9dde-6b2e21179182","evidenceIds":["e1"],"note":"Atomic successor: art. 39, § 1 (general open-air hours), with the § 3 derogation."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-road-works-implementing-decree-2019-04-04 p-c3c60b9aabb1c152eaa64e1c (context by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2, lk-4417537f-e4be-4711-af21-026b962bd593, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
Art. 38. Circulation des usagers actifs
§ 1er. Lorsqu'un chantier interrompt un cheminement destiné aux usagers actifs, un couloir de contournement est mis en place, qui répond aux exigences listées à l'annexe 4, titre III, du présent arrêté.
Celles des conditions énoncées à l'annexe 4, titre III, auxquelles le cheminement que le chantier interrompt ne répond pas lui-même ne sont pas applicables dans le cadre du chantier.
Si les caractéristiques de la voirie et/ou du chantier ne permettent pas d'établir un couloir de contournement dans l'emprise du chantier, la circulation est déviée, au moyen de la signalisation routière imposée par le Code de la route :
1° en ce qui concerne les cyclistes, sur la chaussée;
2° en ce qui concerne les autres usagers actifs, sur le trottoir opposé ou, à défaut, sur une autre portion de la voirie.
§ 2. Lorsque le passage des engins de chantier ou la manutention des charges interfère avec la circulation des usagers de la voirie, des signaleurs sont positionnés de part et d'autre de tout endroit présentant un danger de manière à assurer la sécurité de ces usagers.
```

### brussels-road-works-implementing-decree-2019-04-04 p-657425483305795fa8dcb986 (cited by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2, lk-4417537f-e4be-4711-af21-026b962bd593, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
Art. 39. Horaires du chantier
§ 1er. Sous réserve des limitations qui peuvent être prévues dans l'autorisation d'exécution de chantier ou dans les conditions particulières d'exécution, les travaux autres que ceux visés aux paragraphes suivants ont lieu :
1° De 6 heures à 22 heures en continu pour :
a) les chantiers de niveau 1 ou 2 au sens de l'article 85 de l'ordonnance;
b) les chantiers programmés exécutés sur les voiries de classe A0 à A2 au sens de l'annexe 1 du présent arrêté;
c) les chantiers programmés exécutés sur les voiries de classe A3 au sens de l'annexe 1 du présent arrêté lorsqu'ils sont situés dans une zone d'hyper-coordination.
2° pendant minimum 7h30 en continu entre :
a) 7 heures et 19 heures pour les autres chantiers des impétrants institutionnels;
b) 6 heures et 22 heures pour les chantiers des impétrants non-institutionnels.
§ 2. Sous réserve des limitations qui peuvent être prévues dans l'autorisation d'exécution de chantier ou dans les conditions particulières d'exécution, les travaux suivants ont lieu dans les plages horaires suivantes :
1° Travaux en tunnel : de minuit à 6 heures, en continu;
2° Travaux aux lignes de tram à l'air libre : pendant minimum 7h30 en continu, soit entre 22 heures et 6 heures, soit entre 7 heures et 19 heures; si nécessaire, les travaux peuvent commencer dès 6 heures ou se terminer à 22 heures.
§ 3. En dérogation aux paragraphes précédents, un chantier peut exceptionnellement être exécuté 24 heures sur 24 dans l'une des hypothèses suivantes :
1° En cas d'urgence;
2° Lorsque cette autorisation est expressément accordée dans l'autorisation d'exécution de chantier après qu'il y a été expressément constaté que les travaux à exécuter entre 22 heures et 6 heures ne sont pas susceptibles de causer de nuisances sonores et/ou vibratoires.
§ 4. Sauf en cas d'urgence, le battage de pieux et de palplanches, le concassage de débris et l'utilisation de marteaux-piqueurs ne sont autorisés qu'entre 9 heures et 18 heures le dimanche et entre 7 heures et 18 heures les autres jours, sauf si l'autorisation d'exécution de chantier autorise expressément des horaires plus larges et qui respectent les limites prévues aux paragraphes précédents.
```

### brussels-road-works-implementing-decree-2019-04-04 p-cdc55ee8012da0243efcc159 (context by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2, lk-4417537f-e4be-4711-af21-026b962bd593, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
Art. 40. Interdiction d'exécution de chantier soumis à autorisation durant la période de fin d'année.
Sauf urgence ou dérogation accordée par l'administrateur dans l'autorisation d'exécution de chantier, un chantier soumis à autorisation ne peut pas se dérouler durant la période de fin d'année fixée par la Commission.
Si, en dehors des exceptions visées à l'alinéa 1er, un chantier n'est pas arrivé à son terme au moment où débute cette période de fin d'année, l'impétrant :
1° interrompt les travaux jusqu'à la fin de la période de fin d'année;
2° pendant la période de fin d'année, se conforme à l'invitation de l'administrateur de soit restaurer provisoirement la viabilité de la voirie, soit limiter autant que possible l'emprise du chantier dans le respect des obligations imposées par l'ordonnance, le présent arrêté et l'autorisation d'exécution de chantier.
```

### brussels-road-works-implementing-decree-2019-04-04 p-dd8a89de1a2e778e114add9f (context by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2, lk-4417537f-e4be-4711-af21-026b962bd593, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
Art. 48. Disposition transitoire
Les dossiers de demande d'autorisation d'exécution de chantier qui ont fait l'objet d'un accusé de réception de dossier complet conformément à l'article 36 de l'ordonnance du 3 juillet 2008 relative aux chantiers en voirie sont instruits conformément aux dispositions de l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 30 janvier 2014 relatif à la coordination des chantiers en voirie exécutant le Livre II, Titre 4, CHAPITRE 1er et CHAPITRE 2, section 1re et section 2 de cette ordonnance. Pour le surplus, les dispositions du présent arrêté leur sont applicables.
```

### brussels-road-works-implementing-decree-2019-04-04 p-3545b53a685f09a3a77e9b16 (cited by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2, lk-4417537f-e4be-4711-af21-026b962bd593, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
Art. 49. Entrée en vigueur
§ 1er. L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes, qui entreront en vigueur à une date à déterminer ultérieurement :
1° Dans le livre II, le titre 4, relatif à la coordination des chantiers;
2° Dans le livre II, titre 5, chapitre 1er, section 1re, la sous-section 4, relative à la possibilité de délégation à la Commission;
3° L'article 45, relatif à la demande d'autorisation modificative introduite par un impétrant non coordonné;
4° L'article 62, relatif à l'identification du matériel;
5° Le livre VI, relatif aux recours;
6° L'article 80, § 4, alinéa 2; relatif à l'avertissement de l'administrateur et de la Commission lors du chargement dans le système informatique d'un avertissement ou d'un procès-verbal;
7° L'article 91 en ce qu'il abroge, dans l'ordonnance du 3 juillet 2008 relative aux chantiers en voirie :
a) le titre 3, relatif à la coordination des chantiers;
b) le livre V relatif aux recours.
§ 2. Le présent arrêté entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes :
1° Dans l'article 39, § 1er, le point 1° et le point 2°, a), entrent en vigueur le 1er décembre 2020;
2° Les dispositions suivantes entreront en vigueur à une date à déterminer ultérieurement :
a) L'article 8, relatif aux autres décisions à charger dans le système informatique;
b) Dans le livre II, le titre 4, relatif à la coordination des chantiers;
c) L'article 33, relatif à l'identification du matériel;
d) L'article 46, § 2, 2°.
```

### brussels-road-works-implementing-decree-2019-04-04 p-3a510a8eda572446286a27ed (context by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2, lk-4417537f-e4be-4711-af21-026b962bd593, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
Art. 50. Le Ministre ayant la Mobilité dans ses attributions est chargé de l'exécution du présent arrêté.
ANNEXES.
Art. N.
(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2019, p. 41263)
```

### brussels-roadworks-decree-2019-gazette-annexes p-f9731d3d25c302b95cf23506 (context by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
§ 2. Sous réserve des limitations qui peuvent être prévues dans § 2. Onder voorbehoud van de beperkingen die kunnen worden
l’autorisation d’exécution de chantier ou dans les conditions particu- voorzien in de uitvoeringsvergunning of in de bijzondere uitvoerings-
lières d’exécution, les travaux suivants ont lieu dans les plages horaires voorwaarden, worden de volgende werken binnen de volgende
suivantes : werfuren uitgevoerd:
1° Travaux en tunnel : de minuit à 6 heures, en continu; 1° Werken in een tunnel: van middernacht tot 6u, ononderbroken;
2° Travaux aux lignes de tram à l’air libre : pendant minimum 7h30 2° Werken aan tramlijnen in open lucht: gedurende een ononderbro-
en continu, soit entre 22 heures et 6 heures, soit entre 7 heures et ken periode van minstens 7u30, hetzij tussen 22u en 6u, hetzij tussen 7u
19 heures; si nécessaire, les travaux peuvent commencer dès 6 heures en 19u; indien noodzakelijk, mogen de werken om 6u beginnen of om
ou se terminer à 22 heures. 22u eindigen.
```

### brussels-roadworks-decree-2019-gazette-annexes p-ebb616b0a1c3e50665abd2d9 (cited by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
§ 3. En dérogation aux paragraphes précédents, un chantier peut § 3. In afwijking van de voorgaande leden mag een bouwplaats bij
exceptionnellement être exécuté 24 heures sur 24 dans l’une des wijze van uitzondering 24 uur op 24 worden uitgevoerd in een van de
hypothèses suivantes : volgende gevallen:
1° En cas d’urgence; 1° In geval van dringende noodzakelijkheid;
2° Lorsque cette autorisation est expressément accordée dans l’auto- 2° Wanneer deze toelating uitdrukkelijk wordt verleend in de
risation d’exécution de chantier après qu’il y a été expressément uitvoeringsvergunning nadat er uitdrukkelijk werd vastgesteld dat de
constaté que les travaux à exécuter entre 22 heures et 6 heures ne sont tussen 22u en 6u uit te voeren werken naar alle waarschijnlijkheid geen
pas susceptibles de causer de nuisances sonores et/ou vibratoires. geluidsoverlast en/of trillingen zullen veroorzaken.
```

### brussels-roadworks-decree-2019-gazette-annexes p-2ff84e32696285717241b7bb (cited by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
§ 4. Sauf en cas d’urgence, le battage de pieux et de palplanches, le § 4. Behalve in geval van dringende noodzakelijkheid, zijn het heien
concassage de débris et l’utilisation de marteaux-piqueurs ne sont van palen of damwanden, het vergruizen van puin of het gebruik van
autorisés qu’entre 9 heures et 18 heures le dimanche et entre 7 heures et pikhamers niet vergund tenzij tussen 9u en 18u op zondag en tussen 7u
18 heures les autres jours, sauf si l’autorisation d’exécution de chantier en 18u op andere dagen, behalve indien de uitvoeringsvergunning van
autorise expressément des horaires plus larges et qui respectent les de werf specifiek ruimere uren vergunt en die de voorziene begrenzin-
limites prévues aux paragraphes précédents. gen in voorgaande paragrafen respecteert,.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-7d8a34fd5ad3e97b6db051e5 (context by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2, lk-4417537f-e4be-4711-af21-026b962bd593, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
Art. 52. Voor de bouwplaatsen die vrijgesteld zijn van bijzondere uitvoeringsvoorwaarden, is geen enkele interventie van de betrokken bestuurder vereist.
De aangever voltooit zijn bouwplaats op dezelfde dag als de dag waarop hij die bouwplaats opstart.
BOEK III. - UITVOERING VAN EEN BOUWPLAATS
TITEL 1. - Algemene bepalingen
Toepassingsgebied
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-0cffdbec3f23f698ee8e3028 (cited by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2, lk-4417537f-e4be-4711-af21-026b962bd593, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
Art. 53. Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden.
Terminologie
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-e0feb4e2c164e7e1facb1785 (cited by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2, lk-4417537f-e4be-4711-af21-026b962bd593, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
Art. 54. Behoudens andersluidende vermelding :
- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;
- zijn de bepalingen van dit Boek betreffende de bouwplaats, voor de bouwplaatsen die meerdere fasen omvatten, toepasselijk op elk van die fasen.
Aansprakelijkheid van de verzoekers
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-cb3c02aa292529715ed5aeb0 (cited by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2, lk-4417537f-e4be-4711-af21-026b962bd593, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
Art. 55. Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats zijn solidair aansprakelijk voor de uitvoering van de verplichtingen zoals bedoeld in dit Boek.
TITEL 2. - Bouwplaatsverplichtingen
HOOFDSTUK 1. - Vóór het begin van de bouwplaats
Afdeling 1. - Actieve informatie
Informatie van de overheden
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-b16f69443a65b86f904b37fa (context by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2, lk-4417537f-e4be-4711-af21-026b962bd593, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
Art. 63. § 1. Vanaf de start tot het einde van de bouwplaats is de verzoeker verantwoordelijk voor het beheer ervan om de leefbaarheid van de openbare weg te vrijwaren.
Te dien einde moet de verzoeker :
1° het terrein van de bouwplaats afsluiten met afsluitingen ;
2° de aanhorigheden van de openbare weg gelegen op het terrein van de bouwplaats en in de onmiddellijke omgeving, beschermen ;
3° het terrein van de bouwplaats en de onmiddellijke omgeving in goede staat houden wat betreft orde en netheid ;
4° signalisatie aanbrengen op zijn terrein en in de omgeving ;
5° verlichting aanbrengen op zijn terrein en in de onmiddellijke omgeving ;
6° indien nodig, de bouwplaats in fasen uitvoeren ;
7° het verkeer van de bouwplaatsvoertuigen over vastgestelde routes regelen ;
8° langs het terrein van de bouwplaats, op de openbare weg, de ruimte aangeven die is voorbehouden voor de verplaatsingen van de actieve gebruikers ;
9° langs het terrein van de bouwplaats en de onmiddellijke omgeving, het verkeer verzekeren van voertuigen die een openbare dienst verzekeren ;
10° de toegang tot de naburige gebouwen verzekeren ;
11° zorgen voor de toegang tot de ingangen van metrostations, haltes van het openbaar vervoer, taxistandplaatsen, zones voor het laden en lossen van goederen en plaatsen en installaties voor personen met beperkte mobiliteit ;
12° geen enkel materiaal, materieel, toestel of voertuig van de bouwplaats buiten zijn terrein plaatsen.
De Regering kan de bovenstaande voorschriften nader bepalen en eender welk ander voorschrift vaststellen dat van aard is de leefbaarheid van de openbare weg te verzekeren en de afsluitingen en de omgeving van de bouwplaats te verfraaien.
§ 2. Tijdens de werken en voor zover de leefbaarheid van de openbare weg dit vereist, mag de bestuurder, mits gegronde motivering, aan een verzoeker bevelen zijn werken stil te leggen en ze, in voorkomend geval, te hervatten op de door hem bepaalde datum.
Werfuren
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-4b4b4352cffcf2d6be29d10a (cited by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2, lk-4417537f-e4be-4711-af21-026b962bd593, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
Art. 64. § 1. De verzoeker is gehouden op alle werven werken te organiseren op een manier waardoor de duur van de werken wordt beperkt ; in dit verband moet hij gebruik maken van de meest uitgebreid mogelijke werfuren waarbinnen hij geautoriseerd is te werken. De Regering kan bepaalde werven vrijstellen van deze verplichting wegens van hun miniem belang of wegens van het gebrek aan pertinentie van deze vereiste voor de betrokken werf.
De wegbestuurder kan op elk moment aan de verzoeker vragen om het voorgaande lid te rechtvaardigen.
§ 2. Bij gebrek aan specificaties in geval van hoogdringendheid, kan de Regering de werfuren vaststellen waarbinnen de werken kunnen en/of moeten plaatsvinden.
Binnen dit kader, kan een onderscheid gemaakt worden tussen verschillende categorieën van werken, zoals :
- de werken die plaatsvinden in een tunnel ;
- de werken in open lucht met betrekking tot tramlijnen ;
- andere werken in open lucht ;
- onafhankelijk van de omgeving waarin ze plaatsvinden, de werken die geen geluidsoverlast en/of trillingen veroorzaken.
§ 3. De burgemeester kan een uitzondering toestaan waarbij wordt toegelaten buiten de vastgestelde werfuren te werken met toepassing van § 2.
In dit kader, dient de verzoeker :
- de motieven op te geven die verband houden met de betrokken werf en die aan de grondslag liggen van de uitzonderingsaanvraag ;
- ter plaatse het besluit van de burgemeester die deze uitzondering toekent, uit te hangen, op een zichtbare en leesbare manier, uiterlijk op de dag van het begin van de toelating en tijdens de duur hiervan.
HOOFDSTUK 3. - Aan het einde van de bouwplaats
Einde van de bouwplaats
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-49bf503d2da41f35070c11a9 (context by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2, lk-4417537f-e4be-4711-af21-026b962bd593, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
Art. 65. § 1. Zodra de werken zijn voltooid, geeft de verzoeker het terrein van de bouwplaats vrij en haalt hij alle bouwplaatsmaterieel weg teneinde de leefbaarheid van de openbare weg te herstellen overeenkomstig de leefbaarheid die bestond vóór de werken of de leefbaarheid die moet bestaan na afloop van de werken. De termijn tussen het moment waarop de werken worden beëindigd en het vrijgeven van de bouwplaats en het weghalen van het materiaal mag niet meer bedragen dan drie werkdagen.
Hoe dan ook, schikt de verzoeker zich naar de voorschriften van de uitvoeringsvergunning of van de bijzondere uitvoeringsvoorwaarden.
§ 2. De dag waarop er volledig is voldaan aan alle verplichtingen zoals bedoeld in § 1, brengt de verzoeker de bevoegde wegbestuurder daarvan op de hoogte.
Binnen de tien werkdagen die volgen op de vervulling van de formaliteit zoals bedoeld in lid 1, kan de bevoegde bestuurder aan de verzoeker laten weten :
- dat hij niet beschouwt dat de bouwplaats is beëindigd ;
- welke problemen inzake leefbaarheid hij heeft vastgesteld en op grond waarvan hij tot deze conclusie komt ;
- welke maatregelen de verzoeker moet nemen om de leefbaarheid van de openbare weg te verzekeren overeenkomstig de eisen van § 1.
Wanneer de verzoeker meent dat hij de maatregelen zoals bedoeld in het tweede lid volledig heeft uitgevoerd, zijn §§ 1 en 2 opnieuw toepasselijk.
§ 3. Het einde van de bouwplaats wordt bereikt op het einde van de termijn zoals bedoeld in § 2, tweede lid, bij gebrek aan verzet vanwege de bevoegde bestuurder dat voldoet aan alle voorwaarden waarin deze bepaling voorziet.
Vrijgave van de bankwaarborg
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-4badd7aecc225654b2b96b1e (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-4417537f-e4be-4711-af21-026b962bd593)

```text
Art. 56. § 1. De verzoeker of zijn afgevaardigde die de uitvoeringsvergunning heeft gekregen dient ten laatste vijf werkdagen vóór de start van de bouwplaats het volgende document in :
- ofwel een bericht van opstarting van de bouwplaats, met vermelding van de exacte datum van het begin van de bouwplaats ;
- ofwel een bericht van afzien van de bouwplaats.
§ 2. Wordt er, vóór aanvang van de bouwplaats, een verzoek of een voorstel ingediend tot wijziging van de begindatum van de bouwplaats zoals voorzien in de uitvoeringsvergunning, dan mag de bouwplaats niet beginnen zolang er geen uitspraak is gedaan over dit verzoek of dit voorstel.
§ 3. Is de begindatum van de bouwplaats al meegedeeld overeenkomstig § 1, dan dient de verzoeker of zijn afgevaardigde die naderhand een gewijzigde uitvoeringsvergunning wat betreft de begindatum van de bouwplaats heeft ontvangen onmiddellijk een wijzigingsbericht van opstarting van bouwplaats in en bevestigt hij opnieuw, desgevallend, dat de einddatum van de werken wordt vastgesteld overeenkomstig hetgeen wordt opgelegd door de gewijzigde uitvoeringsvergunning.
Informatie aan weggebruikers en omwonenden
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2d6a8ce5cd4f5cb02199ae9e (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 57. De verzoeker of zijn afgevaardigde deelt aan de betrokken omwonenden en de weggebruikers ten minste de volgende informatie mee :
- de kenmerken van de bouwplaats, de impact ervan op de leefbaarheid van de openbare weg, met inbegrip van de aanzienlijke wijzigingen van die impact en het voorlopige tijdschema van die wijzigingen, en, desgevallend, de voorziene begeleidingsmaatregelen ;
- zijn contactgegevens en die van de onderneming die belast is met de uitvoering van de bouwplaats ;
- de verschillende mogelijkheden waarover de omwonenden en de gebruikers beschikken om hun klachten, suggesties en opmerkingen over het beheer van de voorlopige inrichtingen in het kader van de werken te formuleren ;
- desgevallend, de aanvullende informatie zoals bedoeld in de uitvoeringsvergunning of in de bijzondere uitvoeringsvoorwaarden.
De informatie wordt ten laatste meegedeeld :
- tien dagen voor het begin van de werken, voor de bouwplaatsen waarvoor de programmatie vereist is ;
- drie werkdagen vóór het begin van de werken, voor de bouwplaatsen waarvoor een uitvoeringsvergunning vereist is ;
- de dag voorafgaand aan de dag waarop de werken van start gaan, voor de bouwplaatsen die vrijgesteld zijn van uitvoeringsvergunning, met uitzondering van de spoedgevallen ;
- de eerste werkdag die volgt op het begin van de bouwplaats, in spoedgevallen.
Voor de bouwplaatsen waarvoor de programmatie vereist is, deelt de verzoeker of zijn afgevaardigde de omwonenden en de weggebruikers uiterlijk veertig werkdagen voor het begin van de werken mee wanneer hij van plan is om daarmee van start te gaan. Die bepaling heeft geen betrekking op de mogelijkheden voorzien in het derde streepje van het eerste lid.
De Regering bepaalt de vorm en de nadere voorschriften voor deze informatieplicht.
Afdeling 2. - Bankwaarborg
Bankwaarborg
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-30d06b2470ce2a867278862b (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 58. § 1. De institutionele verzoekers zoals bedoeld in artikel 2, 8°, d) en j) stellen een meerjarenwaarborg ten gunste van alle wegbestuurders en geldend voor alle bouwplaatsen die ze uitvoeren op het hele grondgebied van het Brussels Hoofdstedelijk Gewest, tijdens een welbepaalde periode.
De bankwaarborg wordt uitgegeven door een kredietinstelling die erkend is ofwel bij de Autoriteit voor Financiële Diensten en Markten (FSMA) ofwel bij een overheid van een lidstaat van de Europese Unie die gemachtigd is om de kredietinstellingen te controleren.
De Regering stelt, met inachtneming van het evenredigheidsbeginsel, het bedrag van de bankwaarborg vast per vierkante meter terrein van de bouwplaats. Ze stelt ook de vorm en de regels vast voor het stellen, de vrijgave en de opname van de bankwaarborg alsook de wijze van bewijs van het stellen ervan en de aanpassing ervan.
§ 2. De bankwaarborg heeft tot doel de invordering te waarborgen van de bedragen die verschuldigd zijn met toepassing van de artikelen 10, 68, 82 en 86. De bedragen die op hun vervaldag niet zijn betaald, worden door de bestuurder van rechtswege verrekend met de bankwaarborg, zonder enige andere formaliteit dan de betrokken verzoeker daarvan op de hoogte te brengen volgens de door de Regering vastgestelde nadere bepalingen.
§ 3. De Regering mag de lijst opmaken van de bouwplaatsen die vrijgesteld zijn van de verplichting om een bankwaarborg te stellen als gevolg van hun geringe omvang of het gebrek aan relevantie van deze vereiste voor de betrokken bouwplaats.
HOOFDSTUK 2. - Tijdens de werken
Afdeling 1. - Actieve informatie
Informatie aan de overheden
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-6c4b405c4040499ddbc00aee (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-4417537f-e4be-4711-af21-026b962bd593)

```text
Artikel 1. Deze ordonnantie regelt een aangelegenheid als bedoeld in artikel 39 van de Grondwet.
Ze beoogt meer in bijzonderheid de gedeeltelijke omzetting van de Richtlijn 2014/61/EU van het Europees Parlement en de Raad van 15 mei 2014 inzake maatregelen ter verlaging van de kosten van de aanleg van elektronische communicatienetwerken met hoge snelheid.
Definities
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-b51de4c08855bebdeffe11ad (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-4417537f-e4be-4711-af21-026b962bd593)

```text
Art. 2. Voor de toepassing van deze ordonnantie wordt begrepen onder :
1° Bestuurder : de overheid die verantwoordelijk is voor de orde op de bouwplaats, te weten :
a) het Brussels Hoofdstedelijk Gewest, wanneer de openbare weg waarop de bouwplaats betrekking heeft een gewestweg is ;
b) de gemeente, wanneer de openbare weg waarop de bouwplaats betrekking heeft een gemeenteweg is ;
2° Bouwplaats : ieder geïsoleerd werk of elk geheel van werken onder, op of boven de openbare weg die een impact hebben op de leefbaarheid van de openbare weg ;
3° Gecoördineerde bouwplaats : een bouwplaats die meerdere verzoekers heeft, en in het kader waarvan de verschil-lende administratieve en technische taken van elk van deze verzoeker gecoördineerd worden ;
4° Terrein : de oppervlakte van de openbare weg, voorgesteld door een convexe polygoon, die de werkzone en de ruimtes omvat waarvan de leefbaarheid aangetast wordt of moet worden wegens de indirecte behoeftes van de uitvoering van de bouwplaats omgeeft, hierbij inbegrepen :
- de los- en laadzones voor materialen en bouwplaatsmaterialen ;
- de parkeerplaatsen voor toestellen en voertuigen voor de bouwplaats ;
- wanneer de bouwplaats wordt uitgevoerd onder of boven de openbare weg, de orthogonaal op de oppervlakte van de openbare weg geprojecteerde zones ;
5° Regering : de Brusselse Hoofdstedelijke Regering ;
6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;
7° Gecoördineerde verzoeker : de verzoeker die deelneemt aan een coördinatieprocedure ;
8° Institutionele verzoeker : een van de volgende personen :
a) de verzoekers die afhangen van een federale, gewestelijke, gemeenschaps-, provinciale of gemeentelijke administratie ;
b) de politiezones ;
c) de MIVB ;
d) Vivaqua ;
e) de Haven van Brussel ;
f) Leefmilieu Brussel-BIM ;
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-5d800fe704f720602f9ff44a (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc, lk-4417537f-e4be-4711-af21-026b962bd593)

```text
g) Beliris ;
h) de naamloze vennootschap van publiek recht Infrabel ;
i) de naamloze vennootschap van publiek recht Citeo ;
j) de verzoekers waarvoor een wetgeving of sectorale reglementering het recht erkent om werken op de openbare weg uit te voeren ;
9° Installaties :
a) de kabels, wachtleidingen, bovengrondse kabels of kabelkanalen, hierbij inbegrepen de verwante uitrustingen en bouwwerken ervan ;
b) de basisstations, steunen, antennes en telefoon- en semafoonantennesites, in de betekenis van de wet van 13 juni 2005 betreffende de elektronische communicatie ;
10° Werkdag : elke dag met uitzondering van zaterdagen, zondagen en wettelijke feestdagen ;
11° Uitvoeringsperiode : de periode van het jaar tijdens welke de bouwplaats wordt uitgevoerd, bepaald in uur, dag, week, halve maand, maand of trimester ;
12° Omwonende : iedere persoon die, voor private of professionele doeleinden, een gebouw of een gedeelte van een gebouw bezet langs het gedeelte van de openbare weg dat het voorwerp is van de bouwplaats ;
13° Informaticasysteem : het informaticasysteem dat door artikel 9 van de huidige ordonnantie wordt ingesteld ;
14° Dringende noodzakelijkheid : situatie waarin er
a) een risico bestaat op aantasting :
- hetzij van de integriteit van de personen ;
- hetzij van de integriteit van de goederen wanneer een imminent risico inzake de stabiliteit, hygiënische toestand of veiligheid ervan wordt bevestigd door een hulpdienst, een erkende deskundige of de wegbestuurder ;
- hetzij van de continuïteit van één van de overheidsdiensten waarvoor een recht van gebruik van de openbare weg erkend wordt door artikel 89 van de huidige ordonnantie of door een andere wettelijke bepaling ;
- hetzij van de continuïteit van de hulpdiensten ;
- hetzij van het milieu, op voorwaarde dat de dringende interventie toelaat het geconstateerde risico of de aanzienlijke verergering van de reeds gepleegde inbreuk te verhinderen ;
b) een bouwplaats moet onverwijld en zonder onderbreking uitgevoerd worden. Wordt niet als een onderbreking beschouwd, het feit om de rijweg definitief opnieuw te plaveien binnen de vijf dagen die volgen op het einde van de interventie waarvoor het noodzakelijk was om de openbare weg open te maken, op voorwaarde dat, in de tussentijd, de werkzone voorlopig opnieuw in orde gemaakt is om de leefbaarheid van de openbare weg te verzekeren ;
15° Actieve gebruikers : de voetgangers, de personen met beperkte mobiliteit, de fietsers en de gebruikers van een voertuig om zich te verplaatsen, in de zin van artikel 2.15.2 van de wegcode ;
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-22678cf9c041b49c760bdd54 (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 59. De verzoeker of zijn afgevaardigde meldt in reële tijd, met behulp van het door de Regering ter beschikking ge-stelde elektronisch communicatiemiddel, het begin en het einde van elke fase van de bouwplaats, i.e. van elke werkperiode die gepaard gaat met ernstige verstoringen van de leefbaarheid van de openbare weg of een wijziging van deze verstoringen. De Regering bepaalt wat er dient te worden verstaan onder " ernstige verstoring van de leefbaarheid van de openbare weg " en onder " wijziging van deze verstoringen ".
Dit artikel is ook van toepassing op bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden.
Informatie aan weggebruikers en omwonenden
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-021edcfc3de4b0053de8b77e (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 60. Wanneer de ter beschikking gestelde informatiemiddelen dynamische informatieborden omvatten, moeten die borden in spoedgevallen van op afstand kunnen worden gecontroleerd door de gewestelijke overheid die bevoegd is voor Mobiliteit.
Afdeling 2. - Passieve informatie
Voorlegging van documenten op de bouwplaats
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-48c52cb02a0ad50d49ef815a (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 3. De bestuurders delen aan de Commissie de identiteit en de coördinaten mee van de personen belast met hun vertegenwoordiging in het kader van de huidige ordonnantie.
De bestuurders mogen hiervoor geen medewerkers of ambtenaren aanwijzen die voor een gewestelijke of gemeentelijke verzoeker werken.
Berekening van de termijnen
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-bf1e836742e6b8e9d9425bc1 (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 4. Bij gebrek aan andersluidende bepaling, worden de door de huidige ordonnantie voorziene termijnen berekend in werkdagen, te rekenen vanaf de validering, in het informaticasysteem, van de betrokken stap in de procedure.
TITEL 3. - De Coördinatiecommissie van de bouwplaatsen
Opdrachten
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-c2d00bf3583fe2d48b68c72c (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 5. § 1. Er wordt een Coördinatiecommissie van de bouwplaatsen in het leven geroepen, hierna genoemd de Commissie, die als opdracht heeft :
1° om het register van de institutionele verzoekers bij te houden en ter beschikking te stellen van deze personen en van de bestuurders ;
2° om een advies uit te brengen over de aanvragen voor uitvoeringsvergunningen of wijzigingsvergunning in de gevallen beoogd in artikel 32 ;
3° om toe te zien op de invoering, de werking, de update van het informaticasysteem en op de communicatie over het gebruik van deze tool ;
4° om de in Boek V bedoelde verzoening te organiseren via het Verzoeningscomité ;
5° om, op eigen initiatief of op verzoek hetzij van de Regering, hetzij van een gemeente van het Brussels Hoofdstedelijk Gewest :
- een advies uit te brengen over de aanvragen voor uitvoeringsvergunningen of wijzigingsvergunning in de gevallen die niet voorzien zijn in artikel 32 ;
- opmerkingen te formuleren en suggesties of algemene voorstellen te doen met betrekking tot iedere vraag over de bouwplaatsen ;
6° om hypercoördinatiezones voor te stellen en de supervisie over de hypercoördinatieprocedure te verzekeren overeenkomstig Boek II, Titel 2 ;
7° om de aanvragen voor het opheffen van het verbod bedoeld in artikel 67, § 1, te behandelen ;
8° om een jaarverslag over de activiteiten op te stellen ;
9° om de eindejaarsperiode vast te leggen gedurende welke, behalve de uitzonderingen bepaald door de Regering, de bouwplaatsen die onderworpen zijn aan de uitvoeringsvergunning niet mogen beginnen of mogen geschorst worden overeenkomstig de door de Regering bepaalde modaliteiten ;
10° de strategische kruispunten te bepalen waar de aanwezigheid van politie gewenst is om de verkeersvlotheid te waarborgen in geval van een bouwplaats die hinder veroorzaakt, en die informatie door te spelen aan de politiezones in kwestie.
§ 2. De vergaderingen van de Commissie zijn openbaar, behalve als deze bij wijze van uitzondering en op gemotiveerde wijze beslist om met gesloten deuren te werken. Het tijdschema en de agenda van de Commissie worden bekendgemaakt op de website van de Commissie.
De Regering kan de vertrouwelijkheidsregels die de Commissie in de uitoefening van haar opdrachten moet naleven, bepalen.
Samenstelling
```

### brussels-road-works-implementing-decree-2019-04-04 p-8e30988cd35e99dc0de78b63 (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 26. Information des autorités - responsable du chantier
§ 1er. Pour tous les chantiers, une personne physique chargée de représenter l'impétrant ou les impétrants doit être désignée comme responsable du chantier au plus tard dans l'avis de démarrage de chantier.
Tout avis de démarrage de chantier renseigne le nom, l'adresse, le numéro de téléphone et l'adresse courriel du responsable du chantier.
§ 2. En cas de danger pour les usagers de la voirie, l'impétrant, par l'intermédiaire du responsable du chantier, se conforme, dans le quart d'heure où il est fait appel à ce dernier, aux obligations qui lui incombent en vertu de l'ordonnance et du présent arrêté.
```

### brussels-road-works-implementing-decree-2019-04-04 p-164e0e36f17cf03645e38fc8 (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 27. Information des usagers et des riverains - Panneaux d'affichage
L'impétrant met en place, dans le délai prévu à l'article 57, alinéa 2, de l'ordonnance, les panneaux d'affichage imposés dans le cadre du chantier conformément à l'annexe 5 du présent arrêté.
```

### brussels-road-works-implementing-decree-2019-04-04 p-2c9be9591df91abc1fd930a2 (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 28. Information des usagers et des riverains - Toutes-boîtes et réunion d'information
Pour les chantiers soumis à autorisation d'exécution de chantier, l'administrateur peut, dans l'autorisation, imposer à l'impétrant :
1. d'informer les riverains par le biais de toutes-boîtes à distribuer dans une zone que l'administrateur définit.
Outre les informations listées à l'annexe 5, le toutes-boîtes informe les riverains sur les mesures prises en application des articles 22, 1° à 4°, 32, 34, 35, 36 et 39, § 3.
2° de participer à une réunion d'information des usagers et des riverains, organisée par l'administrateur, en vue de présenter son chantier sur une voirie régionale et les implications de celui-ci en termes de viabilité de la voirie.
Section 2. - Garantie bancaire
```

### brussels-road-works-implementing-decree-2019-04-04 p-c79dbb1d0ed4d455bfba8596 (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 29. Montant de la garantie bancaire
Le montant de la garantie s'élève à la somme forfaitaire de 50.000 euros.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-1b432c3a4ea21e667f5db502 (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 21. Op eigen initiatief of op voorstel van een van de betrokken verzoekers of van een van de betrokken bestuurders, stelt de Commissie aan de Regering voor om de hypercoördinatiezone op te heffen wanneer ze meent dat de hypergecoördineerde bouwplaatsen een vorderingsstaat bereikt hebben waarbij er niet langer gevreesd moet worden voor grote verstoringen van de leefbaarheid van de openbare weg.
De Regering beslist binnen vijftien werkdagen na het voorstel van de Commissie om de hypercoördinatiezone op te heffen. Zodra deze termijn is afgelopen, wordt de hypercoördinatiezone beschouwd als overeenkomstig dit voorstel te zijn opgeheven.
Het in het tweede lid bedoelde besluit of, indien de in dezelfde paragraaf beoogde termijn werd overschreden, wordt een bericht dat vaststelt dat de hypercoördinatiezone overeenkomstig het voorstel van de Commissie geacht wordt te zijn opgeheven gepubliceerd in het Belgisch Staatsblad.
TITEL 3. - De programmatie van de bouwplaatsen
Principe
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2d5c034c47412483c9ad0af1 (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 22. § 1. Onder voorbehoud van de in artikel 15, § 3, tweede lid, en in § 2 van het huidig artikel vermelde hypotheses, stellen de institutionele verzoekers de programmatie van hun bouwplaatsen die onderworpen zijn aan de uitvoeringsvergunning op vooraleer de oproep tot coördinatie te verzenden of de vergunningsaanvraag in te dienen.
§ 2. De programmatieverplichting heeft geen betrekking op de bouwplaatsen van de institutionele verzoekers betreffende activiteiten die deze verzoekers uitoefenen in een sector met vrije concurrentie, of activiteiten die onder de nationale defensie of de binnenlandse veiligheid vallen.
De Regering mag andere bouwplaatsen van institutionele verzoekers vrijstellen van de programmatieverplichting wegens van hun minieme omvang of omwille van het gebrek aan relevantie van deze vereiste voor de betrokken bouwplaats.
Programmatieperiodes
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-cef10f737ad79ff95ee7ab64 (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 23. Minstens eenmaal per semester en ten laatste op 30 april en 31 oktober van elk jaar, voeren de institutionele verzoekers in het informaticasysteem de bijgewerkte programmatie van hun bouwplaatsen voor het komende jaar in.
De Regering bepaalt de inhoud van dit programmatiedocument.
TITEL 4. - De coördinatie van de bouwplaatsen
HOOFDSTUK 1. - Algemeen
Principe van de coördinatie
```

### brussels-road-works-implementing-decree-2019-04-04 p-cefe9d6c4cc1271f2fb9b163 (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 9. Redevance
§ 1er. Le montant de la redevance visée à l'article 10 de l'ordonnance est fixé par le Ministre en charge de la Mobilité et couvre les coûts annuels suivants :
1° Les frais liés à l'hébergement et à l'infrastructure d'Osiris ainsi qu'au service de management qui en découle;
2° Les frais liés à la maintenance, aux modifications mineures ou demandées par le Conseil des Gestionnaires de Réseaux de Bruxelles et aux développements liés à ces modifications;
3° Les frais liés à l'accompagnement fonctionnel dans le cadre de la gestion d'Osiris.
§ 2. La redevance est établie et calculée de la manière suivante :
1° Un montant correspondant à 30 % du décompte réel est payé chaque année par les impétrants institutionnels et est destiné à couvrir la mise à leur disposition du système informatique et le droit d'usage de celle-ci, indépendamment du nombre de chantiers qu'ils effectuent;
2° Un montant correspondant à 70 % du décompte réel est payé chaque année par les impétrants institutionnels au prorata de leur utilisation active du système informatique. Ce montant est réparti entre eux en fonction du nombre de participations à une coordination.
§ 3. Dans la mesure où le décompte réel ne peut être établi par la Région qu'à la fin d'une année d'utilisation, la redevance est payée, pour chaque année d'utilisation, en deux tranches selon les modalités suivantes :
1° Lors de la première année d'utilisation, il est fait application d'un montant de redevance correspondant aux coûts estimés;
La première tranche correspond à 30 % de ce montant et est divisée par le nombre d'impétrants institutionnels, de sorte que chacun en paie une part égale; cette tranche est payée en début d'année d'utilisation;
La deuxième tranche correspond à 70 % de ce montant et est payée par les impétrants institutionnels au prorata de leur utilisation effective d'Osiris;
2° Lors de la deuxième année d'utilisation, le montant estimé de la redevance est établi sur la base du décompte réel de la première année d'utilisation ;
La première tranche versée en début d'année d'utilisation correspond à 30 % de ce montant et est divisée par le nombre d'impétrants institutionnels; un mécanisme correcteur lui est appliqué, de sorte que le montant effectivement payé lors de la première année d'utilisation corresponde au coût du service rendu pour chaque impétrant institutionnel;
La part de la première tranche due par chaque impétrant institutionnel est réduite ou augmentée de manière à faire correspondre les tranches payées lors de la première année d'utilisation, d'une part, au décompte réel établi en fin de première année pour la première tranche et, d'autre part, au décompte réel établi en fin de première année ainsi qu'au prorata de l'utilisation active d'Osiris pour l'autre tranche; si le montant perçu par la Région pour l'un des impétrants institutionnels excède le montant réellement dû par celui-ci pour la première année d'utilisation et si ce montant excède celui de la première tranche, le montant perçu en trop est défalqué des tranches suivantes jusqu'à extinction;
La tranche suivante correspond à 70 % de ce montant estimé et sont payées par les impétrants institutionnels au prorata de leur utilisation effective d'Osiris; cette tranche est payée à la fin de l'année;
3° Pour chaque année d'utilisation ultérieure, le montant estimé de la redevance est établi sur la base du décompte réel de l'année précédente; les deux tranches sont calculées conformément au 2°, alinéas 2 à 4, le même mécanisme correcteur étant appliqué chaque année à la première tranche.
§ 4. Les impétrants institutionnels payent la redevance, sur le compte bancaire qui leur est indiqué, dans les 30 jours de la réception de la lettre recommandée par laquelle la Région les y invite.
LIVRE II. - OBLIGATIONS PREALABLES A L'EXECUTION D'UN CHANTIER
TITRE 1er. - DISPOSITIONS GENERALES
```

### brussels-road-works-implementing-decree-2019-04-04 p-baf1bb067ede9ae91a286b66 (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 10. Dispense d'autorisation de chantier
§ 1er. Sont dispensés d'autorisation de chantier les chantiers qui répondent à toutes les conditions suivantes :
1° Présenter une emprise de 300 m2 maximum et entièrement située en dehors de la chaussée et de la piste cyclable;
2° Respecter les exigences énoncées à l'article 38, § 1er, alinéa 1er, et § 2;
3° Si la circulation des usagers actifs doit être ponctuellement interrompue, prévoir au moins deux signaleurs en charge de signaler et de faire respecter ces interruptions;
4° Ne pas affecter les arrêts des lignes de transports en commun;
5° Durer au maximum :
a. pour les travaux hors sol : 60 jours ouvrables;
b. pour les travaux en sous-sol : 30 jours ouvrables;
6° Maintenir :
a. les accès existants aux propriétés riveraines;
b. le fonctionnement des dispositifs de régulation de la circulation;
7° Assurer le repavage ou, plus généralement, remettre le revêtement dans son état préalable au chantier, dans les cinq jours ouvrables de la fin des travaux ayant nécessité la réalisation du chantier à la condition que, dans l'intervalle, la viabilité de la zone concernée soit provisoirement rétablie;
8° Présenter une emprise dans laquelle, au plus tard dix jours ouvrables avant le démarrage prévu pour le chantier visé au présent paragraphe, il n'y a pas déjà un autre chantier qui, pour la même période d'exécution, fait l'objet d'une coordination en cours, d'une demande d'autorisation ou d'une déclaration introduite, ou d'une autorisation délivrée;
9° Ne pas avoir déjà bénéficié de la dispense d'autorisation.
§ 2. Sont dispensées d'autorisation de chantier les interventions ponctuelles suivantes, à condition d'être effectuées en dehors des heures de pointe, de maintenir le nombre de bandes de circulation et de ne pas interrompre la circulation :
Les chantiers suivants effectués par la Direction Régie des Routes de Bruxelles Mobilité et par les services équivalents des communes et de la STIB :
a) Sécurisation de l'espace public durant maximum 1 jour ouvrable;
b) Réparation durant maximum 1 jour ouvrable et couvrant une zone de travail de maximum 1 m2;
c) Viabilisation hivernale de la voirie;
```

### brussels-road-works-implementing-decree-2019-04-04 p-85751883cfbf07f6cb100a2b (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Le placement d'éléments de comptage lorsqu'ils nécessitent au maximum 10 minutes d'intervention.
TITRE 2. - L'HYPER-COORDINATION
```

### brussels-road-works-implementing-decree-2019-04-04 p-b2ea597fe431a8a735bf41af (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 23. Contenu de la déclaration d'exécution de chantier
§ 1er. Le dossier de déclaration d'exécution de chantier contient les informations suivantes :
1° La nature du chantier;
2° Les limites de l'emprise du chantier envisagée;
3° La ou les zone(s) de travail;
4° La période d'exécution envisagée;
La durée estimée du chantier.
§ 2. Le cas échéant, le dossier de déclaration d'exécution de chantier contient les informations complémentaires suivantes :
1° Si l'emprise du chantier nécessite d'empiéter sur un emplacement de stationnement réservé aux taxis ou sur un arrêt d'une ligne de transports en commun : la localisation de l'emplacement ou de l'arrêt de substitution temporaire éventuellement proposé par l'impétrant et l'avis de la Direction des Taxis de Bruxelles Mobilité à ce sujet. A défaut d'avis rendu dans les dix jours ouvrables de la demande, cette exigence est levée;
2° Si l'emprise du chantier nécessite d'empiéter sur un emplacement de stationnement ou sur un arrêt réservé une autre catégorie de véhicules que celles visées au point précédent ou sur un emplacement ou une installation (rampe, accès aux édicules des transports en commun...) destiné(e) aux PMR : la localisation de l'emplacement, de l'arrêt ou de l'installation de substitution temporaire éventuellement proposé(e) par l'impétrant.
```

### brussels-road-works-implementing-decree-2019-04-04 p-b774b981fd1356c7cd9919fe (cited by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 24. Dispense de conditions particulières d'exécution
§ 1er. Sous réserve de l'alinéa 2, sont dispensés de conditions particulières d'exécution les chantiers qui répondent aux conditions suivantes :
1° Présenter une emprise située entièrement en dehors de la chaussée et de la piste cyclable et couvrir une zone de travail de maximum 50 m2;
2° Etre exécuté en vingt-quatre heures maximum;
3° Assurer le repavage ou, plus généralement, remettre le revêtement dans son état préalable au chantier, dans les cinq jours ouvrables de la fin des travaux ayant nécessité la réalisation du chantier, à la condition que, dans l'intervalle, la zone concernée soit franchissable.
Cette dispense n'est accordée à un même impétrant, au même endroit, que pour trois déclarations par trimestre.
§ 2. Sont dispensées de conditions particulières d'exécution les interventions ponctuelles visées à l'article 10, § 2, dans les conditions prévues par cette disposition.
LIVRE III. - EXECUTION D'UN CHANTIER
TITRE 1er. . - DISPOSITIONS GENERALES
```

### brussels-road-works-implementing-decree-2019-04-04 p-040749da36fb7d940c0050d3 (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
Art. 25. Obligation générale de sécurité et de praticabilité
Les impétrants se conforment aux obligations que leur impose le présent Livre en assurant, en toutes circonstances, la sécurité des usagers et des riverains de la voirie.
En outre, les impétrants placent toute la signalisation et tous les panneaux d'information de manière à ne pas gêner les usagers et les riverains de la voirie ou, à tout le moins, à limiter autant que possible la gêne occasionnée.
TITRE 2. - OBLIGATIONS DE CHANTIER
CHAPITRE 1er. . - Avant le début du chantier
Section 1ère. - Information active
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-63bd9d1523fbc46c063470d3 (context by lk-02ce0e79-b046-4161-92a9-0fbdd36813fc)

```text
16° Leefbaarheid van de openbare weg : de geschiktheid van de openbare weg om alle functies voor de weggebruikers te verzekeren ;
17° Openbare weg : de openbare verkeersweg te land en de aanhorigheden en bovengrondse en ondergrondse ruimtes ;
18° Werkzone : de oppervlakte van de openbare weg, voorgesteld door een convexe polygoon, waarvan de leefbaarheid aangetast wordt of moet worden wegens de directe behoeftes van de uitvoering van de bouwplaats.
TITEL 2. - Algemene beginselen
Onafhankelijkheid
```

### brussels-roadworks-decree-2019-gazette-annexes p-c80d4272e852ed84996a179e (context by lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2)

```text
Art. 40. Interdiction d’exécution de chantier soumis à autorisation Art. 40. Verbod op de uitvoering van werken onderworpen aan een
durant la période de fin d’année. vergunning tijdens de eindejaarsperiode.
Sauf urgence ou dérogation accordée par l’administrateur dans Behalve dringende noodzakelijkheid of wanneer de bestuurder in de
l’autorisation d’exécution de chantier, un chantier soumis à autorisation uitvoeringsvergunning een afwijking heeft toegestaan, mogen vergun-
ne peut pas se dérouler durant la période de fin d’année fixée par la ningsplichtige werken niet plaatsvinden tijdens de door de Commissie
Commission. vastgestelde eindejaarsperiode.
Si, en dehors des exceptions visées à l’alinéa 1er, un chantier n’est pas Indien, behoudens de in het eerste lid genoemde uitzonderingen, een
arrivé à son terme au moment où débute cette période de fin d’année, bouwplaats bij aanvang van deze eindejaarsperiode nog niet is
l’impétrant : voltooid:
1° interrompt les travaux jusqu’à la fin de la période de fin d’année; 1° onderbreekt de verzoeker de werkzaamheden tot het einde van de
eindejaarsperiode;
2° pendant la période de fin d’année, se conforme à l’invitation de 2° geeft de verzoeker tijdens de eindejaars-periode gevolg aan het
l’administrateur de soit restaurer provisoirement la viabilité de la verzoek van de bestuurder om de leefbaarheid van de openbare weg
voirie, soit limiter autant que possible l’emprise du chantier dans le tijdelijk te herstellen of om de doorgang van het terrein van de
respect des obligations imposées par l’ordonnance, le présent arrêté et bouwplaats zoveel mogelijk te beperken overeenkomstig de verplich-
l’autorisation d’exécution de chantier. tingen uit hoofde van de ordonnantie, dit besluit en de uitvoeringsver-
gunning.
41260 MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-8316f83e0704611da62bc454 (context by lk-4417537f-e4be-4711-af21-026b962bd593)

```text
Art. 80. § 1. Onverminderd de bevoegdheden van de politiediensten, stelt de Regering de ambtenaren en gewestelijke personeelsleden aan die bevoegd zijn om toezicht te houden op de uitvoering van onderhavige ordonnantie. Het college van burgemeester en schepenen doet hetzelfde met de gemeentelijke ambtenaren en personeelsleden.
De ambtenaren en personeelsleden waarvan sprake in het eerste lid, hebben de hoedanigheid van agenten of officieren van de gerechtelijke politie en dienen een eed af te leggen, conform de van kracht zijnde wetten en verordeningen.
§ 2. De ambtenaren en personeelsleden bedoeld in § 1 kunnen, in de uitoefening van hun opdracht :
1° op ieder uur van de dag en de nacht, het terrein betreden, op voorwaarde dat het geen woonplaats is in de betekenis van artikel 15 van de Grondwet ;
2° de politiediensten oproepen om hen bij te staan ;
3° zich laten vergezellen door experten ;
4° overgaan tot ieder onderzoek, iedere controle, iedere ondervraging en alle informatie verzamelen, en meer in het bijzonder :
a) iedere persoon ondervragen ;
b) ieder document of ieder stuk opsporen, raadplegen of opvragen zonder verplaatsing ;
c) foto's of andere kopieën nemen van de gevraagde documenten, of ze meenemen tegen ontvangstbewijs.
§ 3. In geval van overtreding op deze ordonnantie, kunnen de politiediensten en de ambtenaren en personeelsleden bedoeld in § 1 :
1° een verwittiging geven aan de overtreder en een termijn vastleggen, bedoeld om hem de tijd te geven de vastgestelde overtreding te beëindigen ; indien de verwittiging mondeling wordt gegeven, moeten zij deze, binnen vijf dagen, bevestigen bij aangetekende zending of tegen ontvangstbewijs ;
2° een rechtsgeldig proces-verbaal opstellen tot het tegendeel is bewezen ; dit proces-verbaal wordt aan de overtreder bezorgd, op straffe van nietigheid, bij aangetekende zending of tegen ontvangstbewijs en dit binnen tien werkdagen volgend op de dag waarop het werd opgesteld of op de vervaldag van de in 1° bedoelde termijn.
§ 4. De politiediensten, de ambtenaar of het personeelslid bedoeld in § 1 voert/voeren in het computersysteem de waarschuwingen in die worden bedoeld in § 3, 1°, alsook de processen-verbaal bedoeld in § 3, 2°.
Het computersysteem verwittigt de bestuurder en de Commissie van deze gegevensinvoer en van het feit dat zij toegang hebben tot het ingevoerde document.
Overtredingen en sancties
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-e0c237156d1c4842af08d0c8 (cited by lk-4417537f-e4be-4711-af21-026b962bd593)

```text
Art. 81. § 1. Is beboetbaar met een administratieve boete van 250 euro tot 25.000 euro :
1° eenieder die :
a) een bouwplaats opstart zonder uitvoeringsvergunning ;
b) op welke wijze ook, de voorschriften van artikel 68, eerste en tweede lid, alsook de bevelen van de bestuurder bedoeld in de artikelen 51, 63, § 2, en 68, negeert ;
2° de institutionele verzoeker die een gecoördineerde bouwplaats start op een plaats waar een verbod op gecoördineerde bouwplaatsuitvoering van kracht is, zoals bedoeld in artikel 67, § 1.
§ 2. Is beboetbaar met een administratieve boete van 100 euro tot 18.750 euro, eenieder die :
1° een bouwplaats vrijgesteld van uitvoeringsvergunning opstart, zonder de verklaring van uitvoering van de bouwplaats te hebben bezorgd zoals bedoeld in artikel 47 ;
2° een bouwplaats vrijgesteld van uitvoeringsvergunning opstart, zonder de aangiftetermijn te hebben gerespecteerd zoals bedoeld in artikel 49 ;
3° op welke wijze dan ook de voorschriften negeert die bedoeld zijn in artikel 63, § 1, of elk ander voorschrift dat deel uitmaakt van een uitvoeringsvergunning of van bijzondere uitvoeringsvoorwaarden ;
4° op welke wijze dan ook de werfuren negeert die bedoeld zijn in artikel 64, § 1 ;
5° zich niet houdt aan de voorschriften als bedoeld in artikel 65, § 1.
§ 3. Is beboetbaar met een administratieve boete van 100 euro tot 12.500 euro, eenieder die :
1° een bouwplaats opstart zonder de weggebruikers en omwonenden op de hoogte te hebben gebracht in overeenstemming met artikel 57 ;
2° een bouwplaats gedekt door een uitvoeringsvergunning opstart, zonder evenwel het bericht van de opstarting van de bouwplaats te hebben ingediend conform artikel 56 ;
3° afziet van de uitvoering van een bouwplaats die wordt gedekt door een uitvoeringsvergunning, zonder evenwel de kennisgeving van verzaking van de bouwplaats te hebben ingediend conform artikel 56 ;
4° de realtime informatieverplichtingen niet naleeft zoals wordt bepaald door artikel 59 ;
5° zijn informatieverplichtingen verzaakt die hem ten deel vallen krachtens onderhavige ordonnantie en wel op een dusdanige wijze dat de maatschappijen voor openbaar vervoer, het Gewestelijk Agentschap voor Netheid en/of de Dienst voor Brandbestrijding en Dringende Medische Hulp hun verplaatsingen moeten reorganiseren aan of in de omgeving van het terrein van de betrokken bouwplaats.
§ 4. Is beboetbaar met een administratieve boete van 100 euro tot 6.250 euro, hij die een bouwplaats uitvoert zonder de kopie van de uitvoeringsvergunning of de bouwplaatsaangifte te kunnen voorleggen, in voorkomend geval aangevuld met de bijzondere opgelegde uitvoeringsvoorwaarden, alsook het bericht van de opstart van de bouwplaats conform artikel 61.
§ 5. Is beboetbaar met een administratieve boete waarvan het bedrag gelijk is aan het dubbele van het bedrag van de bankwaarborg, eenieder die een bouwplaats start, zonder de bankwaarborg te hebben gesteld zoals bepaald door artikel 58.
§ 6. In geval van een combinatie van meerdere in §§ 1 tot 4 bedoelde overtredingen, worden de bedragen van de administratieve boetes samengeteld, zonder dat ze echter het bedrag van 50.000 euro mogen overschrijden.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-824536317db737657474fcad (context by lk-4417537f-e4be-4711-af21-026b962bd593)

```text
§ 7. Wanneer een tweede inbreuk wordt gepleegd binnen het jaar dat volgt op een definitieve administratieve veroordeling voor een identieke inbreuk, worden de minimum- en maximumbedragen van de administratieve boetes voorzien in de §§ 1 tot 4 verdubbeld.
Voor elke nieuwe inbreuk die wordt gepleegd binnen het jaar dat volgt op de definitieve administratieve veroordeling uit hoofde van een tweede inbreuk bedoeld in het vorige lid, worden de minimum- en maximumbedragen van de administratieve boeten voorzien in de §§ 1 tot 4 verdrievoudigd.
In geval van een combinatie van meerdere in §§ 1 tot 4 bedoelde overtredingen en van herhaaldelijke overtredingen in de zin van het eerste lid, worden de bedragen van de administratieve boeten samengeteld, zonder dat ze echter het bedrag van 100.000 euro mogen overschrijden.
In geval van een combinatie van meerdere in §§ 1 tot 4 bedoelde overtredingen en van herhaaldelijke overtredingen in de zin van het tweede lid, worden de bedragen van de administratieve boetes samengeteld, zonder dat ze echter het bedrag van 150.000 euro mogen overschrijden.
§ 8. De Regering kan de bedragen voorzien in onderhavig artikel aanpassen aan de evolutie van het indexcijfer der consumptieprijzen.
§ 9. Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats dienen solidair in te staan voor de betaling van de boeten bedoeld in onderhavig artikel.
Procedure
```

### brussels-air-climate-energy-code-2013 p-008d2d314f2a415b4a60c865 (context by lk-a6449655-17d4-4c76-9724-d23dda17df94)

```text
Art. 2.5.6.§ 1. De Regering voert een certificeringssysteem in voor installateurs HE voor kleine installaties.
§ 2. Het certificeringssysteem is op de volgende principes gebaseerd :
1° Er bestaan verschillende categorieën certificeringen. Die categorieën hebben ten minste betrekking op installateurs van ketels en kachels op biomassa, fotovoltaïsche zonne- of thermische systemen, [1 ondiepe geothermische systemen en warmtepompen]1.
2° De certificering is ondergeschikt aan het volgen van een opleiding en het slagen voor een examen erkend door een orgaan dat aangesteld is door de Regering.
3° De certificering wordt afgeleverd voor een bepaalde duur en kan hernieuwd worden.
§ 3. In uitvoering van § 1 en in overeenstemming met § 2, treft de Regering een besluit over met name :
1° de procedure en de voorwaarden voor de toekenning, schorsing, intrekking en hernieuwing van de certificering;
2° de procedure en de voorwaarden voor de toekenning, de schorsing en de intrekking van de erkenning van de opleiding en het examen zoals bedoeld in § 2, 2°.
§ 4. De Regering kan beslissen om een kwaliteitscontroleorgaan te belasten met het controleren van de kwaliteit van de activiteiten van de installateurs HE en kan de modaliteiten voor de aanstelling alsook de opdrachten bepalen.
§ 5. In het kader van het certificeringssysteem bedoeld in § 1, kan de Regering deelnemen in een vereniging zonder winstoogmerk die hoofdzakelijk zal instaan voor de volgende opdrachten :
1° de toekenning, hernieuwing, schorsing en intrekking van de certificering;
2° de toekenning, schorsing en intrekking van de erkenning van de opleiding en het examen zoals bedoeld in § 2, 2° ;
3° een kwaliteitscontrole van het werk dat verricht werd door de installateurs HE.
§ 6. De certificaten afgeleverd door een andere lidstaat van de Europese Unie of een ermee gelijkgestelde Staat of een ander Gewest in overeenstemming met de criteria vastgelegd in Richtlijn 2009/28/EG, zijn erkend als zijnde gelijkwaardig met de certificaten die krachtens deze bepaling worden afgeleverd.
----------
(1)<ORD 2018-07-23/10, art. 23, 007; Inwerkingtreding : 01-11-2018>
HOOFDSTUK 2. [1 - Verplichte energieaudit voor de grote ondernemingen]1
----------
(1)<Ingevoegd bij ORD 2015-12-18/51, art. 10, 004; Inwerkingtreding : 23-01-2016>
```

### brussels-air-climate-energy-code-2013 p-18c42f0ca0528422d5005130 (cited by lk-a6449655-17d4-4c76-9724-d23dda17df94)

```text
Art. 2.5.7.[1 § 1. [2 Elke grote onderneming]2 moet tegen uiterlijk 31 december 2016 het voorwerp uitmaken van een energieaudit en daarna min- stens om de vier jaar na de laatste energieaudit.
[2 Voor de toepassing van deze bepaling wordt bedoeld met :
1° " grote onderneming " : eender welke entiteit, ongeacht haar rechtsvorm, die een economische activiteit uitoefent in de betekenis van het Europees recht, die voldoet aan de volgende criteria :
- ofwel stelt ze ten minste 250 personen te werk ;
- ofwel heeft ze een omzet van meer dan 50 miljoen euro en een jaarlijks balanstotaal van meer dan 43 miljoen euro ;
2° " energieaudit " : een systematische procedure met als doel toereikende informatie te verzamelen omtrent het huidige energieverbruiksprofiel van een gebouw of groep gebouwen, van een industriële of commerciële activiteit of installatie of van private of publieke diensten, mogelijkheden voor kosteneffectieve energiebesparing te signaleren en te kwantificeren en verslag uit te brengen van de resultaten.]2
De energieaudits die in het eerste lid worden beoogd, worden op een onafhankelijke en kostenefficiënte manier uitgevoerd door erkende auditeurs in overeenstemming met de bepalingen van hoofdstuk 1 van deze titel. Ze voldoen aan de in bijlage 2.3 vastgelegde minimumcriteria.
§ 2. Zijn vrijgesteld van de bij § 1 bedoelde verplichting :
- elke onderneming die een door een onafhankelijke organisatie gecertificeerd energie- of milieubeheersysteem implementeert in overeenstemming met de relevante normen, goedgekeurd door het Europees Comité voor Elektrotechnische Normalisatie, het Europees Instituut voor Telecommunicatienormen of de Internationale Organisatie voor Normalisatie en ter beschikking gesteld van het publiek, voor zover dat systeem in een energieaudit voorziet die aan de op bijlage 2.3 gebaseerde minimumcriteria voldoet; onder " energie- of milieubeheersysteem " moet " een reeks van onderling verband houdende of op elkaar inwerkende elementen van een plan waarin een energie-efficiëntiedoelstelling en een strategie om deze doelstelling te verwezenlijken, is vastgelegd " verstaan worden;
[2 ...]2
- elke onderneming [2 die een audit heeft uitgevoerd in het kader van een aanvraag van milieuvergunning en op voorwaarde dat de audit geldig is op het ogenblik waarop de grote onderneming deze vrijstelling doet gelden]2.]1
----------
(1)<Ingevoegd bij ORD 2015-12-18/51, art. 11, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2018-07-23/10, art. 24, 007; Inwerkingtreding : 01-11-2018>
HOOFDSTUK 3.TOEKOMSTIG_RECHT.
[1 Duurzaam en verantwoord digitaal plan [2 en verplichtingen voor datacentra]2]1
----------
(1)<ORD 2023-03-02/16, art. 11, 021; Inwerkingtreding : onbepaald >
(2)<ORD 2024-03-07/16, art. 57, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-5a5648e6224b6649a9b92e94 (context by lk-a6449655-17d4-4c76-9724-d23dda17df94)

```text
Art. 2.5.8.TOEKOMSTIG_RECHT. [1 De operatoren en broadcast-operatoren naar wie wordt verwezen in de ordonnantie van 1 maart 2007 betreffende de bescherming van het leefmilieu tegen de eventuele schadelijke effecten en hinder van niet-ioniserende stralingen en van wie de lijst door de Regering vastgelegd is, zijn verplicht om op de door de Regering vastgelegde datum en uiterlijk binnen twee jaar na de inwerkingtreding van dit artikel een " duurzaam en verantwoord digitaal plan " op te stellen met het doel het energieverbruik en de broeikasgasemissies van hun activiteiten te verminderen, met name door het vergroten van het bewustzijn van het stijgende mobiele dataverbruik. Het plan bestrijkt een periode van vijf jaar en wordt daarna met een periode van telkens vijf jaar verlengd. Het plan wordt goedgekeurd door Leefmilieu Brussel voordat het wordt uitgevoerd.
De Regering bepaalt de modaliteiten voor de opstelling en uitvoering van dit plan. Zij bepaalt met name de minimale inhoud van het plan en de modaliteiten van zijn goedkeuring, wijziging en hernieuwing, alsook de cijferdoelstellingen die het plan moet vooropstellen. De Regering kan de verplichting om een " duurzaam en verantwoord digitaal plan " op te stellen ook uitbreiden tot andere rechtspersonen.]1
----------
(1)<Ingevoegd bij ORD 2023-03-02/16, art. 11, 021; Inwerkingtreding : onbepaald >
```

### brussels-air-climate-energy-code-2013 p-9de86add3eae973e51450ca2 (context by lk-a6449655-17d4-4c76-9724-d23dda17df94)

```text
4. [1 ...]1
5. Voor deze berekening, [1 kunnen de gebouwen onderverdeeld worden]1 in de volgende categorieën :
a) eengezinswoningen van verschillende typen;
b) gemeenschappelijk residentieel;
c) kantoren;
d) onderwijsgebouwen;
e) ziekenhuizen;
f) hotels en restaurants;
g) sportvoorzieningen;
h) groot- en kleinhandelsgebouwen;
i) andere typen energieverbruikende gebouwen.
[2 [3 5/1.]3 Bij de berekening wordt rekening gehouden met de positieve invloed van de volgende aspecten :
a) plaatselijke blootstelling aan zonlicht, actieve zonnesystemen en andere verwarmings- en elektriciteitssystemen op basis van energie uit hernieuwbare bronnen ;
b) elektriciteit geproduceerd door middel van warmtekrachtkoppeling ;
c) stadsverwarmings- en stadskoelingssystemen of blokverwarmings- en blokkoelingssystemen ;
d) natuurlijk licht.]2
[3 6. Het aardopwarmingsvermogen (GWP) wordt uitgedrukt als een numerieke indicator voor elke levenscyclusfase, uitgedrukt in kgCO2 eq/(m2.jaar) waarvan het gemiddelde wordt berekend over één jaar van een 50-jarige basisstudieperiode. De gegevensselectie, de scenariobepaling en de berekeningen worden uitgevoerd in overeenstemming met EN 15978 (EN 15978:2011 Sustainability of construction works. Assessment of environmental performance of buildings. Calculation method).]3
----------
(1)<ORD 2018-07-23/10, art. 31, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2020-12-18/18, art. 17, 011; Inwerkingtreding : 21-01-2021>
```

### brussels-air-climate-energy-code-2013 p-6d6ae1fdcf9f148cff21d883 (cited by lk-a6449655-17d4-4c76-9724-d23dda17df94)

```text
(3)<ORD 2024-03-07/16, art. 66, 017; Inwerkingtreding : 01-04-2024>
Art. N2.2.
<Opgeheven bij ORD 2024-03-07/16, art. 67, 017; Inwerkingtreding : 01-04-2024>
Art. N2.3. [1 Bijlage 2.3. - Minimumcriteria voor de energieaudits bedoeld bij artikel 2.5.7, met inbegrip van die welke in het kader van energiebeheersystemen worden uitgevoerd
De in artikel 2.5.7 bedoelde energieaudits zijn gebaseerd op de volgende richtsnoeren :
a) zij zijn gebaseerd op actuele, gemeten, traceerbare operationele gegevens betreffende het energieverbruik en (voor elektriciteit) belastings- profielen;
b) zij omvatten een gedetailleerd overzicht van het energieverbruiksprofiel van gebouwen of groepen van gebouwen, industriële processen of installaties, met inbegrip van vervoer;
c) zij bouwen, zoveel mogelijk, voort op een analyse van de levenscycluskosten, in plaats van simpele terugverdienperioden, om rekening te houden met langetermijnbesparingen, residuele waarden van langetermijninvesteringen en discontopercentages;
d) zij zijn proportioneel en voldoende representatief om de vorming van een betrouwbaar beeld van de totale energieprestaties van de gebouwen en de industriële activiteiten of installaties van de onderneming die zich op het grondgebied van het Brussels Hoofdstedelijk Gewest bevinden en de betrouwbare bepaling van de belangrijkste punten ter verbetering mogelijk te maken.
Energieaudits maken gedetailleerde en gevalideerde berekeningen voor de voorgestelde maatregelen mogelijk, zodat duidelijke informatie over potentiële besparingen wordt verstrekt.
De bij energieaudits gebruikte gegevens moeten opgeslagen kunnen worden met het oog op historische analyse en het opvolgen van de prestaties.]1
----------
(1)<Ingevoegd bij ORD 2015-12-18/51, art. 14, 004; Inwerkingtreding : 23-01-2016>
Art. N2.4.<ORD 2024-03-07/16, art. 68, 017; Inwerkingtreding : 01-04-2024; wijziging van bijlage N2.4>BOEK 3. - SPECIFIEKE BEPALINGEN VOOR LUCHT EN KLIMAAT
TITEL 1. - Algemeenheden
```

### brussels-air-climate-energy-code-2013 p-e780a9d4d86a4b540b15b7c0 (context by lk-a6449655-17d4-4c76-9724-d23dda17df94)

```text
Art. 3.1.1.In de zin van onderhavig boek, verstaat men onder :
1° " Lucht " : de buitenlucht in de troposfeer, met uitsluiting van de lucht op de werkplek waarop de bepalingen inzake gezondheid en veiligheid op het werk van toepassing zijn en waar het publiek normaal gezien geen toegang heeft;
2° " IRCEL " : de Intergewestelijke Cel voor Leefmilieu, opgericht door het samenwerkingsakkoord van 18 mei 1994 tussen het Brusselse, Vlaamse en Waalse Gewest inzake het toezicht op emissies in de lucht en op de structurering van de gegevens;
3° " Verontreinigende stof " : elke stof die direct of indirect in de lucht aanwezig is en die schadelijke gevolgen kan hebben voor de gezondheid van de mens en/of voor het milieu in zijn geheel en die onder meer schadelijk kan zijn voor de biologische hulpbronnen en de ecosystemen, de klimaatveranderingen kan beïnvloeden, de materiële goederen kan aantasten en buitensporige geurhinder kan veroorzaken;
4° " Binnenvervuiling " : de slechte luchtkwaliteit in gesloten ruimten met uitsluiting van de lucht op de werkplek waarop de bepalingen inzake gezondheid en veiligheid op het werk van toepassing zijn;
5° " Niveau " : de concentratie van een verontreinigende stof in de lucht of de neerslag daarvan op oppervlakken binnen een bepaalde tijd;
6° " Beoordeling " : een methode die wordt gebruikt om het niveau van een verontreinigende stof in de omgevingslucht te meten, te berekenen, te voorspellen of te ramen;
7° " Grenswaarde " : een niveau dat op basis van wetenschappelijke kennis is vastgesteld om schadelijke gevolgen voor de gezondheid van de mens en/of voor het milieu in zijn geheel te voorkomen, te verhinderen of te verminderen binnen een bepaalde termijn en, eenmaal bereikt, niet meer mag worden overschreden;
8° " Streefwaarde " : een niveau dat is vastgesteld om schadelijke effecten voor de gezondheid van de mens en/of voor het milieu in zijn geheel op lange termijn te vermijden, te verhinderen of te verminderen en dat zoveel mogelijk binnen een gegeven periode moet worden bereikt;
9° " Alarmdrempel " : niveau waarboven een kortstondige blootstelling risico's voor de menselijke gezondheid van de volledige bevolking inhoudt en de Brusselse Hoofdstedelijke Regering verplicht om dringende maatregelen te nemen;
10° " Kritiek niveau " : een niveau dat op basis van wetenschappelijke kennis wordt vastgesteld waarboven rechtstreekse schadelijke gevolgen kunnen optreden voor sommige receptoren, zoals bomen, andere planten of natuurlijke ecosystemen, doch niet voor de mens;
11° " Europese Richtlijnen betreffende de luchtkwaliteit " : Richtlijn 2008/50/EG van het Europees Parlement en de Raad van 21 mei 2008 betreffende de luchtkwaliteit en schonere lucht voor Europa, Richtlijn 2004/107/EG van het Europees Parlement en de Raad van 15 december 2004 betreffende arseen, cadmium, kwik, nikkel en polycyclische aromatische koolwaterstoffen in de lucht en de wijzigingsRichtlijnen;
12° " Overschrijdingsmarge " : het percentage van de grenswaarde voor luchtkwaliteit waarmee deze onder de door Richtlijn 2008/50/EG vastgelegde voorwaarden kan worden overschreden;
13° " Informatiedrempel " : een niveau waarboven kortstondige blootstelling een gezondheidsrisico inhoudt voor bijzonder kwetsbare bevolkingsgroepen en voor wie een onmiddellijke en toereikende informatievoorziening noodzakelijk is;
14° " Langetermijndoelstelling " : een niveau dat op lange termijn zou moeten worden bereikt, behalve waar dit niet door geproportioneerde maatregelen kan worden bereikt, met het doel de menselijke gezondheid en het milieu een doeltreffende bescherming te bieden;
15° " Zone " : het gehele grondgebied van het Gewest of een door het Gewest met het oog op de beoordeling en het beheer van de luchtkwaliteit afgebakend gedeelte van zijn grondgebied;
16° " PM10 " : deeltjes die een op grootte selecterende inlaat als omschreven in de referentiemethode voor bemonsteren en meten van PM10 EN 12341 passeren met een efficiencygrens van 50 % bij een aerodynamische diameter van 10 µm;
17° " PM2,5 " : deeltjes die een op grootte selecterende inlaat als omschreven in de referentiemethode voor bemonsteren en meten van PM2,5 EN 14907 passeren met een efficiencygrens van 50 % bij een aerodynamische diameter van 2,5 µm;
18° " Nationale streefwaarde inzake vermindering van de blootstelling " : een procentuele vermindering van de gemiddelde blootstelling van de Belgische bevolking die voor het referentiejaar wordt vastgesteld met het doel de schadelijke gevolgen voor de menselijke gezondheid te verminderen en die, waar mogelijk, binnen een bepaalde termijn moet worden bereikt;
19° " Gemiddelde-blootstellingsindex " : een gemiddeld niveau dat wordt bepaald op basis van metingen verricht door de Gewesten en gecoördineerd door IRCEL op stedelijke-achtergrondlocaties verspreid over het gehele grondgebied van België. Deze index geeft de blootstelling van de bevolking weer; hij wordt gebruikt om de nationale streefwaarde inzake vermindering van de blootstelling alsmede de blootstellingsconcentratieverplichting te berekenen;
```

### brussels-roadworks-decree-2019-gazette-annexes p-a96fc111150d2f862d311cd0 (context by lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
Art. 39. Horaires du chantier Art. 39. Werfuren
er
```

### brussels-roadworks-decree-2019-gazette-annexes p-5808ddedaacb651a390e9227 (cited by lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
§ 1 . Sous réserve des limitations qui peuvent être prévues dans § 1. Onder voorbehoud van de beperkingen die kunnen worden
l’autorisation d’exécution de chantier ou dans les conditions particu- voorzien in de uitvoeringsvergunning of in de bijzondere uitvoerings-
lières d’exécution, les travaux autres que ceux visés aux paragraphes voorwaarden, worden de andere werken dan die bedoeld in volgende
suivants ont lieu : paragrafen uitgevoerd:
1° De 6 heures à 22 heures en continu pour : 1° Continu van 6u tot 22u voor;
a) les chantiers de niveau 1 ou 2 au sens de l’article 85 de a) de werven van niveau 1 of 2 volgens artikel 85 van de
l’ordonnance; ordonnantie;
b) les chantiers programmés exécutés sur les voiries de classe A0 à b) de geprogrammeerde werven uitgevoerd op wegen van klasse
A2 au sens de l’annexe 1 du présent arrêté; A0-A2 volgens bijlage 1 van dit besluit;
c) les chantiers programmés exécutés sur les voiries de classe A3 au c) de geprogrammeerde werven uitgevoerd op wegen van klasse
sens de l’annexe 1 du présent arrêté lorsqu’ils sont situés dans A3 volgens bijlage 1 van dit besluit wanneer ze zich situeren in
une zone d’hyper-coordination. een hypercoördinatiezone;
2° pendant minimum 7h30 en continu entre : 2° gedurende een ononderbroken periode van minstens 7u30 tussen :
a) 7 heures et 19 heures pour les autres chantiers des impétrants a) 7u en 19u, voor de overige werven van de institutionele
institutionnels; verzoekers;
b) 6 heures et 22 heures pour les chantiers des impétrants b) 6u en 22u voor de werven van de niet-institutionele verzoekers.
non-institutionnels.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-3ae87e5cc3a63808568a17ee (context by lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
Art. 84. § 1. Binnen de limieten van de beschikbare budgettaire kredieten, kan de Regering een forfaitaire schadevergoeding toekennen aan de handelszaken die gelegen zijn binnen het terrein of die gelegen zijn aan het terrein van een werffase van niveau 2, gedefinieerd in artikel 85.
Met " handelszaak " wordt elke onderneming bedoeld die, op het moment van de aanvraag, minder dan tien voltijdse werknemers in dienst heeft met uitzondering van de uitzendkrachten en de studenten, en waarvan het jaarlijkse omzetcijfer of de jaarlijkse financiële balans twee miljoen euro niet overschrijdt.
De overheidsbedrijven, de ondernemingen die opdrachten van algemeen belang vervullen, de ondernemingen waarvan het sociaal oogmerk geen economisch en commercieel karakter heeft en de ondernemingen waarvan de overheidsfinanciering het vastgestelde percentage door de overheid overschrijdt, zijn geen handelszaken in de zin van huidig boek.
De handelszaken hebben als hoofdactiviteit de directe verkoop van producten of het aanbieden van diensten aan consumenten of aan kleine gebruikers, waarbij een direct en persoonlijk contact met de klanten plaatsvindt, in normale omstandigheden, binnen een gebouw.
De Regering kan de sectoren vaststellen die uitgesloten zijn van een forfaitaire schadevergoeding.
§ 2. De Regering bepaalt het bedrag van de forfaitaire schadevergoeding, in verhouding tot het aantal voltijdse werknemers, met de uitzondering van uitzendkrachten en studenten die in dienst zijn van de handelszaak.
§ 3. De Regering bepaalt de procedure en de termijnen voor het indienen van dossiers tot aanvraag van een forfaitaire schadevergoeding, en voor de uitbetaling van de forfaitaire schadevergoeding.
§ 4. Artikel 9 is niet van toepassing op huidig boek.
§ 5. De handelszaken kunnen, voor eenzelfde werf, een nieuwe aanvraag indienen honderdtachtig dagen na ontvangstdatum van hun voorgaande aanvraag tot schadevergoeding.
Niveaus van overlast
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2e84ba9eb92ad5172f43d09f (cited by lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
Art. 85. De gecoördineerde werven met minstens een fase die het autoverkeer of het verkeer van het openbaar vervoer in minstens een rijrichting van de circulatie onderbreken gedurende minstens vijftien opeenvolgende kalenderdagen zijn werven van niveau 1 voor de betreffende fase(s).
De gecoördineerde werven met minstens een fase die het autoverkeer of het verkeer van het openbaar vervoer in minstens een rijrichting onderbreken gedurende minstens negenentwintig opeenvolgende kalenderdagen zijn werven van niveau 2 voor de betreffende fase(s).
De uitvoeringsvergunning van de werf of de gewijzigde vergunning preciseert, in voorkomende gevallen, welke fase(s) van de werf behoort (behoren) tot één van de categorieën, beschreven in de voorgaande leden.
Controle en restitutie van de vergoeding
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-a936698f6d455e41fb029113 (context by lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
Art. 86. § 1. De ambtenaren, benoemd door de Regering, controleren de toepassing van artikel 84 en van de uitvoeringsmaatregelen ervan, en houden toezicht op het respecteren hiervan.
§ 2. In het licht van het onderzoek en de vaststelling van overtredingen van artikel 84 en van de uitvoeringsmaatregelen ervan, beschikken de ambtenaren, bedoeld in § 1, over de volgende bevoegdheden :
1° het betreden van of toegang hebben tot, tijdens de openingsuren of de gebruikelijke werkuren, de plaatsen waar ze achten dat het noodzakelijk is om deze te betreden, op basis van redelijke motieven, om hun taak te vervullen, met uitzondering van bewoonde lokalen waar ze geen toegang tot hebben tenzij met een voorafgaande en schriftelijke toelating van de bewoner ;
2° het doen van alle noodzakelijke vaststellingen, het overgaan tot alle onderzoeken, controles, inspecties en het verzamelen van alle informatie die ze noodzakelijk achten om te verzekeren dat de bepalingen van huidige ordonnantie en haar uitvoeringsbesluiten worden gerespecteerd ;
3° het ondervragen van elke persoon rond elk feit waarvan de kennis nuttig is voor het onderzoek of de vaststelling ;
4° het verzamelen van alle inlichtingen, documenten, stukken, boeken, dossiers, databanken en informatiedragers met gegevens die ze noodzakelijk achten om hun taken te vervullen, en hiervan gratis een kopie nemen of ze gratis meenemen tegen afgifte van een ontvangstbewijs ;
5° het overgaan tot vaststellingen door het maken van beelden of geluidsopnames, ongeacht de drager, en het gebruiken van beelden van derden, voor zover deze personen deze beelden hebben gemaakt of verkregen op legitieme wijze.
§ 3. De bepalingen van de ordonnantie van 8 oktober 2015 houdende algemene regels betreffende de inhouding, de terugvordering en de niet-vereffening van subsidies op het vlak van werkgelegenheid en economie zijn van toepassing op de forfaitaire schadevergoedingen, bedoeld in artikel 84, § 1.
BOEK IX. - SLOT-, WIJZIGINGS- EN OVERGANGSBEPALINGEN
Dossierrechten
```

