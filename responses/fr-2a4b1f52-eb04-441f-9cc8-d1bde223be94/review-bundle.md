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
  "seconds": 10.9,
  "detail": "run by the remote factory executor at 15f85b3c1fbd7c26efe61cba2f9451afa4eade97"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at 15f85b3c1fbd7c26efe61cba2f9451afa4eade97"
 }
]
```

## lk-027670f8-8353-4067-81e2-4f9016623cfd

- inputSha256: `c79dcdf1d38f7d3379ad072100ebc9422a93194a7838bf63a651404e4102ef2e`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-c3c60b9aabb1c152eaa64e1c (context), brussels-road-works-implementing-decree-2019-04-04/p-657425483305795fa8dcb986 (cited), brussels-road-works-implementing-decree-2019-04-04/p-cdc55ee8012da0243efcc159 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context), brussels-roadworks-decree-2019-gazette-annexes/p-f9731d3d25c302b95cf23506 (context), brussels-roadworks-decree-2019-gazette-annexes/p-ebb616b0a1c3e50665abd2d9 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-2ff84e32696285717241b7bb (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-7d8a34fd5ad3e97b6db051e5 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0cffdbec3f23f698ee8e3028 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0feb4e2c164e7e1facb1785 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cb3c02aa292529715ed5aeb0 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b16f69443a65b86f904b37fa (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4b4b4352cffcf2d6be29d10a (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-49bf503d2da41f35070c11a9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-027670f8-8353-4067-81e2-4f9016623cfd","kind":"threshold","title":"Brussels road-works decree of 4 April 2019, art. 39, § 2 (with § 3 and ordinance arts. 53, 54 and 64): unless the execution authorisation or particular execution conditions restrict them, tunnel works take place from midnight to 6:00 continuously and open-air tram-line works for at least 7 h 30 continuously either between 22:00 and 6:00 or between 7:00 and 19:00 (if necessary starting from 6:00 or ending at 22:00); 24 hours only in an emergency or where the authorisation expressly allows it, or outside the hours with the mayor's exception; not for sites outside Book III of the ordinance","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e9","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"1° Travaux en tunnel : de minuit à 6 heures, en continu;"},{"id":"e10","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"2° Travaux aux lignes de tram à l'air libre : pendant minimum 7h30 en continu, soit entre 22 heures et 6 heures, soit entre 7 heures et 19 heures; si nécessaire, les travaux peuvent commencer dès 6 heures ou se terminer à 22 heures."},{"id":"e11","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"§ 3. En dérogation aux paragraphes précédents, un chantier peut exceptionnellement être exécuté 24 heures sur 24 dans l'une des hypothèses suivantes :"},{"id":"e12","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"1° En cas d'urgence;"},{"id":"e13","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"2° Lorsque cette autorisation est expressément accordée dans l'autorisation d'exécution de chantier après qu'il y a été expressément constaté que les travaux à exécuter entre 22 heures et 6 heures ne sont pas susceptibles de causer de nuisances sonores et/ou vibratoires."},{"id":"e16","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"§ 2. Le présent arrêté entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes :"},{"id":"e18","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-ebb616b0a1c3e50665abd2d9","quote":"1° In geval van dringende noodzakelijkheid;"},{"id":"e20","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-0cffdbec3f23f698ee8e3028","quote":"Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden."},{"id":"e21","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0feb4e2c164e7e1facb1785","quote":"- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;"},{"id":"e22","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"Bij gebrek aan specificaties in geval van hoogdringendheid, kan de Regering de werfuren vaststellen waarbinnen de werken kunnen en/of moeten plaatsvinden."},{"id":"e23","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"De burgemeester kan een uitzondering toestaan waarbij wordt toegelaten buiten de vastgestelde werfuren te werken met toepassing van § 2."},{"id":"e24","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"- de motieven op te geven die verband houden met de betrokken werf en die aan de grondslag liggen van de uitzonderingsaanvraag ;\n- ter plaatse het besluit van de burgemeester die deze uitzondering toekent, uit te hangen, op een zichtbare en leesbare manier, uiterlijk op de dag van het begin van de toelating en tijdens de duur hiervan."},{"id":"e25","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"§ 2. Sous réserve des limitations qui peuvent être prévues dans l'autorisation d'exécution de chantier ou dans les conditions particulières d'exécution, les travaux suivants ont lieu dans les plages horaires suivantes :"}],"actor":{"text":"The impétrant (verzoeker) of a site on the Brussels public road that falls under Book III of the ordinance of 3 May 2018, that is, not a site exempt both from the execution permit and from particular execution conditions (ordinance art. 53); on a coordinated site, the lead impétrant (ordinance art. 54).","evidenceIds":["e20","e21"]},"action":{"text":"Tunnel works and open-air tram-line works take place within the time slots of § 2, subject to the limitations that the site-execution authorisation or the particular execution conditions may set.","evidenceIds":["e25","e22"]},"conditions":[{"text":"Tunnel works: midnight to 6:00, continuously.","evidenceIds":["e9"]},{"text":"Open-air tram-line works: for at least 7 h 30 continuously, either between 22:00 and 6:00 or between 7:00 and 19:00; if necessary, work may start from 6:00 or end at 22:00.","evidenceIds":["e10"]}],"exceptions":[{"text":"Art. 39, § 3: by derogation, a site may exceptionally run 24 hours a day in an emergency, or where the execution authorisation expressly allows it after expressly finding that the works between 22:00 and 6:00 are not likely to cause noise or vibration nuisance.","evidenceIds":["e11","e12","e13","e18"]},{"text":"Ordinance art. 64, § 3: the mayor may grant an exception allowing work outside the site hours set under § 2; the impétrant states the site-related reasons for the request and posts the mayor's decision visibly and legibly on site at the latest on the first day of the permission and for its duration.","evidenceIds":["e23","e24"]}],"timing":[{"text":"Art. 49, § 2: the decree, including art. 39, § 2, enters into force on 1 October 2019 (only § 1, 1° and 2°, a), of art. 39 is deferred, to 1 December 2020).","evidenceIds":["e16"]}],"quantities":[{"text":"0:00-6:00 (tunnels); minimum 7 h 30 continuous within 22:00-6:00 or 7:00-19:00, extendable to 6:00 or 22:00 (tram lines).","evidenceIds":["e9","e10"]}],"limitations":["Split on 2026-12-16 from lk-693a8863-ce46-49c4-9dde-6b2e21179182 (art. 39, §§ 1 to 4); this successor states § 2 with the § 3 derogation. General hours (§ 1): lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0. Noisy techniques (§ 4): lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2.","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","Scope (ordinance art. 53, Book III): art. 39 sets the site hours that the Government may set under ordinance art. 64, § 2 (Book III, site obligations). Under art. 53, unless stated otherwise, the provisions of Book III do not apply to sites exempt both from the execution permit and from particular execution conditions (exemptions listed in decree arts. 10 and 24); these hours are therefore read as not applying to such sites. Under art. 54, on a coordinated site the Book III duties of the impétrant fall on the lead impétrant, and under art. 55 all impétrants of one site are jointly liable for them.","Decree art. 3, second paragraph, lets the road manager grant derogations from the decree's requirements in the execution authorisation where the road or site lacks the space needed for the movements of all road users, with a fixed priority order (active users, public transport, emergency and waste vehicles, ...); it concerns space for road users and is not read here as a derogation from the hours.","'Urgence' (Dutch 'dringende noodzakelijkheid') is defined in ordinance art. 2, 14°. 'Travaux en tunnel' and 'lignes de tram à l'air libre' are not further defined in the passages read. Municipal police and noise rules, environmental permits and labour law on working time apply separately and were not read.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out. Art. 39 itself is not deferred: it applies from 1 October 2019, its § 1, 1° and 2°, a), from 1 December 2020.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w21-468c-imp): created as a split successor; § 2 is stated as its own regime for tunnel and tram-line works, with the Book III scope (ordinance art. 53), art. 54 and the mayor's exception (art. 64, § 3).","For Flie: Planning could show these windows for a Brussels road-works site as information; it never prevents a worker from recording hours. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation or falls under Book III, and never blocks a worker on this proposition.","Research proposition, not validated; not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-693a8863-ce46-49c4-9dde-6b2e21179182","evidenceIds":["e9"],"note":"Atomic successor: art. 39, § 2 (tunnel and open-air tram-line works), with the § 3 derogation."}]}
```

## lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde

- inputSha256: `49a05130825dd3abef0f110b47683032826e9f487623842ceca226244075f669`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-cefe9d6c4cc1271f2fb9b163 (context), brussels-road-works-implementing-decree-2019-04-04/p-baf1bb067ede9ae91a286b66 (cited), brussels-road-works-implementing-decree-2019-04-04/p-85751883cfbf07f6cb100a2b (context), brussels-road-works-implementing-decree-2019-04-04/p-29bb94a4656a6e71b33425b4 (context), brussels-road-works-implementing-decree-2019-04-04/p-c3c60b9aabb1c152eaa64e1c (cited), brussels-road-works-implementing-decree-2019-04-04/p-657425483305795fa8dcb986 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-63bd9d1523fbc46c063470d3 (context), brussels-roadworks-decree-2019-gazette-annexes/p-ba8bc2d8ed5b3178917b3acc (context), brussels-roadworks-decree-2019-gazette-annexes/p-60be872c9e76563170ff6942 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-fa223eb61b84b64f4d6b206a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2685dba3ebb3079dbf1ff40a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4b39e28126627cbeb5b30fe7 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-d2e208f2c7bdf76ec888fb17 (context), brussels-road-works-implementing-decree-2019-04-04/p-3b3602920b688da56e608d10 (context), brussels-road-works-implementing-decree-2019-04-04/p-be34825de552b81831c9c5c6 (cited), brussels-road-works-implementing-decree-2019-04-04/p-c44ba7ecb023e84fdf00ac30 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde","kind":"exception","title":"Brussels road-works decree of 4 April 2019, art. 10, § 1 (exemption under ordinance art. 11, § 2, 2°): a site on the public road needs no site-execution authorisation if it meets all nine conditions: a footprint of at most 300 m² entirely outside the carriageway and cycle path; the active-user requirements of art. 38, § 1, first paragraph, and § 2 (bypass corridor, flaggers where site machinery interferes); at least two flaggers if active users are briefly stopped; no effect on public transport stops; at most 60 working days above ground or 30 below; access to adjoining properties and traffic control kept; the surface restored within five working days of the end of the works; no other coordinated, applied-for, declared or authorised site in the footprint ten working days before the planned start; and no earlier use of the exemption","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"Sont dispensés d'autorisation de chantier les chantiers qui répondent à toutes les conditions suivantes :"},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"1° Présenter une emprise de 300 m2 maximum et entièrement située en dehors de la chaussée et de la piste cyclable;"},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"2° Respecter les exigences énoncées à l'article 38, § 1er, alinéa 1er, et § 2;"},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"3° Si la circulation des usagers actifs doit être ponctuellement interrompue, prévoir au moins deux signaleurs en charge de signaler et de faire respecter ces interruptions;"},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"4° Ne pas affecter les arrêts des lignes de transports en commun;"},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"a. pour les travaux hors sol : 60 jours ouvrables;"},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"b. pour les travaux en sous-sol : 30 jours ouvrables;"},{"id":"e8","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"a. les accès existants aux propriétés riveraines;"},{"id":"e9","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"b. le fonctionnement des dispositifs de régulation de la circulation;"},{"id":"e10","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"7° Assurer le repavage ou, plus généralement, remettre le revêtement dans son état préalable au chantier, dans les cinq jours ouvrables de la fin des travaux ayant nécessité la réalisation du chantier à la condition que, dans l'intervalle, la viabilité de la zone concernée soit provisoirement rétablie;"},{"id":"e11","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"8° Présenter une emprise dans laquelle, au plus tard dix jours ouvrables avant le démarrage prévu pour le chantier visé au présent paragraphe, il n'y a pas déjà un autre chantier qui, pour la même période d'exécution, fait l'objet d'une coordination en cours, d'une demande d'autorisation ou d'une déclaration introduite, ou d'une autorisation délivrée;"},{"id":"e12","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"9° Ne pas avoir déjà bénéficié de la dispense d'autorisation."},{"id":"e13","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-c3c60b9aabb1c152eaa64e1c","quote":"§ 1er. Lorsqu'un chantier interrompt un cheminement destiné aux usagers actifs, un couloir de contournement est mis en place, qui répond aux exigences listées à l'annexe 4, titre III, du présent arrêté."},{"id":"e14","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-c3c60b9aabb1c152eaa64e1c","quote":"§ 2. Lorsque le passage des engins de chantier ou la manutention des charges interfère avec la circulation des usagers de la voirie, des signaleurs sont positionnés de part et d'autre de tout endroit présentant un danger de manière à assurer la sécurité de ces usagers."},{"id":"e15","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e16","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"10° Werkdag : elke dag met uitzondering van zaterdagen, zondagen en wettelijke feestdagen ;"},{"id":"e17","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-60be872c9e76563170ff6942","quote":"§ 1. Zijn vrijgesteld van uitvoeringsvergunning, de bouwplaatsen die"},{"id":"e18","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b39e28126627cbeb5b30fe7","quote":"2° voor de bouwplaatsen die de Regering heeft vrijgesteld van deze verplichting"},{"id":"e19","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-be34825de552b81831c9c5c6","quote":"Complémentairement aux définitions de l'article 2 de l'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique, pour l'application du présent arrêté, on entend par :"}],"actor":{"text":"The impétrant (Dutch 'verzoeker') of a site on the Brussels public road. The decree of 4 April 2019 applies the definitions of art. 2 of the ordinance (decree art. 1, § 1), and the verzoeker is defined in art. 2, 6° of the ordinance as any person who intends to carry out, carries out or has carried out a worksite, or for whose account a worksite is to be, is or was carried out ('elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd'; French 'impétrant'): this covers the contractor that carries out the site as well as the person for whose account it is carried out. The exemption attaches to the site; the site-execution declaration that an exempt site still needs (ordinance art. 47) is a separate duty.","evidenceIds":["e1","e19","e15"]},"action":{"text":"A site that meets all conditions of art. 10, § 1, is exempt from the site-execution authorisation that ordinance art. 11, § 1, otherwise requires; the Government grants this exemption under ordinance art. 11, § 2, 2°.","evidenceIds":["e1","e17","e18"]},"conditions":[{"text":"Footprint (emprise) of at most 300 m², entirely outside the carriageway and the cycle path.","evidenceIds":["e2"]},{"text":"The requirements of art. 38, § 1, first paragraph, and § 2 are met: where the site interrupts a route for active users, a bypass corridor meeting annex 4, title III, is set up; where site machinery or load handling interferes with road users, flaggers stand on either side of every dangerous point.","evidenceIds":["e3","e13","e14"]},{"text":"If active users must occasionally be stopped, at least two flaggers signal and enforce the interruptions.","evidenceIds":["e4"]},{"text":"Public transport stops are not affected.","evidenceIds":["e5"]},{"text":"Existing access to adjoining properties and the operation of traffic control devices are maintained.","evidenceIds":["e8","e9"]},{"text":"No other site in the footprint is, for the same period, under coordination, applied for, declared or authorised at the latest ten working days before the planned start.","evidenceIds":["e11"]},{"text":"The site has not already benefited from the exemption.","evidenceIds":["e12"]}],"timing":[{"text":"Duration at most 60 working days for works above ground and 30 working days for works below ground.","evidenceIds":["e6","e7"]},{"text":"Surface relaid or restored to its prior state within five working days of the end of the works, with the area made provisionally usable meanwhile.","evidenceIds":["e10"]},{"text":"A working day is every day except Saturdays, Sundays and public holidays (ordinance, art. 2, 10°).","evidenceIds":["e16"]}],"quantities":[{"text":"300 m² footprint; two flaggers; 60 or 30 working days; five working days for repaving; ten working days before start.","evidenceIds":["e2","e4","e6","e7","e10","e11"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: art. 10, § 1 (p-baf1bb067ede9ae91a286b66), 38 (p-c3c60b9aabb1c152eaa64e1c, outside the batch, cited for the requirements art. 10 refers to); ordinance of 3 May 2018, art. 2 (p-1526e6e76a12658c3029cfe5, p-68c4fcdeffde31011fdca0bd), cited for the definitions.","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; on a given site both the contractor carrying out the site and its client therefore fall within it.","The exemption removes the authorisation only. Under the ordinance of 3 May 2018 (archived, Dutch text, read for this second opinion), sites exempt from the authorisation under art. 11, § 2, need a site-execution declaration (art. 47); proposition lk-9a681e76 records arts. 47 to 49 and is not quoted here. Point 9° ('not already benefited') is not explained further; its scope (per impétrant, place or period) is unclear.","For Flie: A site record could hold the company's own answers to the nine conditions (footprint, position, duration, flaggers) as a checklist for the office; the result is the company's own assessment. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-141a1160-09d0-4b96-a5bf-c56778f34b76 and, for § 2, lk-a9dccba6-b36e-4bd1-befd-b0bdffce2996 (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. Remarks carried over: art. 10, § 1, is not the only exemption from the authorisation, since ordinance art. 11, § 2, also exempts sites of duly reasoned urgency; peak hours, used in § 2, are defined in art. 1, § 1, 4°, of the decree (hours recorded by Brussels Mobility per road of class A0 to A3, subsidiarily fixed bands), read as context and not quoted. Art. 10, § 2 (occasional interventions of Brussels Mobility's road department and equivalent municipal and STIB services, and the placing of counting elements) is a separate exemption recorded in lk-53adc056-bb38-41ee-86c1-a222d40f61fc.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out. Item 8° counts sites 'faisant l'objet d'une coordination en cours'; how that item reads while the coordination titles are not in force was not determined.","LR5 improvement 2026-12-16: split from lk-feb5532c-6424-4219-b0a2-1fd10ea8a4d1 (art. 10, §§ 1 and 2) after blind reviews run-lr5-opus-w21-4b01-a and -b found § 2 to be a separate exemption with other beneficiaries and conditions; this record keeps § 1 with the original quotes and adds the legal basis, ordinance art. 11, § 2, 2° (Government exemptions for sites of minimal importance; p-59b681e32a6dfee04542af2d). Scope: the exemption lifts only the execution authorisation. The site still needs a site-execution declaration (ordinance art. 47, p-9cfa586425a28e3be644e667) and may still be subject to particular execution conditions unless decree art. 24 exempts it (lk-7b86797a); ordinance art. 53 (p-94b97f2d540930087f62017f) disapplies ordinance Book III, unless otherwise stated, only to sites exempt from both the authorisation and the particular execution conditions. The urgency route of ordinance art. 11, § 2, 1°, is another, separate exemption. Decree art. 48 (transitional rule for applications acknowledged complete under the ordinance of 3 July 2008) concerns files from before 1 October 2019 and was read as context.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-fy1-fix): the blind Opus final review run-lr5-opus-w21-r1-fa (package lp-557c805789d562900b8780ec) found on the twin records lk-4417537f and lk-217578b3 that rendering 'verzoeker' as 'applicant' hides that the duty also binds the person who carries out the worksite (for example the contractor) and the person for whose account it is carried out; the definition in art. 2, 6° was re-read in the archived Dutch text (p-1526e6e76a12658c3029cfe5) and the actor, which omitted the person who carries out or has carried out the site, now quotes the full definition as applied by decree art. 1, § 1; the limitation on the actor was aligned; no other change.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"relationships":[{"type":"SPLIT_FROM","target":"lk-feb5532c-6424-4219-b0a2-1fd10ea8a4d1","evidenceIds":["e1"],"note":"Atomic successor: decree art. 10, § 1 (nine cumulative conditions of the authorisation exemption)."}]}
```

## lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e

- inputSha256: `5d78bf7f6d868ca29998201933c47a235c4e5976d711cba95228504d6760e7ec`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-040749da36fb7d940c0050d3 (context), brussels-road-works-implementing-decree-2019-04-04/p-8e30988cd35e99dc0de78b63 (cited), brussels-road-works-implementing-decree-2019-04-04/p-164e0e36f17cf03645e38fc8 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (context), brussels-roadworks-decree-2019-gazette-annexes/p-f873e140c1824a1ac779e8f9 (context), brussels-roadworks-decree-2019-gazette-annexes/p-23f7e91796f2c00b1673cce3 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-54fe590d714fdbcfb0eb5fb5 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-2a973bc7be88099374f71ada (context)

```json
{"schemaVersion":"1.1.0","id":"lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e","kind":"obligation","title":"Brussels road-works decree of 4 April 2019, art. 26: for every site on the public road a natural person representing the impétrant(s) is designated as site manager at the latest in the start notice, which gives that person's name, address, telephone number and e-mail address; when road users are in danger, the impétrant, through the site manager, complies with its obligations within a quarter of an hour of being called","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-8e30988cd35e99dc0de78b63","quote":"§ 1er. Pour tous les chantiers, une personne physique chargée de représenter l'impétrant ou les impétrants doit être désignée comme responsable du chantier au plus tard dans l'avis de démarrage de chantier."},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-8e30988cd35e99dc0de78b63","quote":"Tout avis de démarrage de chantier renseigne le nom, l'adresse, le numéro de téléphone et l'adresse courriel du responsable du chantier."},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-8e30988cd35e99dc0de78b63","quote":"§ 2. En cas de danger pour les usagers de la voirie, l'impétrant, par l'intermédiaire du responsable du chantier, se conforme, dans le quart d'heure où il est fait appel à ce dernier, aux obligations qui lui incombent en vertu de l'ordonnance et du présent arrêté."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e5","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-23f7e91796f2c00b1673cce3","quote":"§ 1. Voor alle bouwplaatsen moet uiterlijk in het bericht van"},{"id":"e6","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-23f7e91796f2c00b1673cce3","quote":"In elk bericht van opstarting van de bouwplaats worden de naam, het"},{"id":"e7","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-54fe590d714fdbcfb0eb5fb5","quote":"§ 2. In geval van gevaar voor de weggebruikers zal de verzoeker via"},{"id":"e8","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-54fe590d714fdbcfb0eb5fb5","quote":"de verantwoordelijke voor de werken binnen het kwartier nadat deze"}],"actor":{"text":"The impétrant(s) of a site on the Brussels public road and the site manager (responsable du chantier) it designates.","evidenceIds":["e1","e4"]},"action":{"text":"The impétrant designates a natural person as site manager to represent it and gives that person's name, address, telephone number and e-mail address in the start notice.","evidenceIds":["e1","e2","e5","e6"]},"conditions":[{"text":"Applies to all sites.","evidenceIds":["e1"]}],"timing":[{"text":"Designation at the latest in the start notice (avis de démarrage de chantier).","evidenceIds":["e1","e5"]},{"text":"In case of danger to road users, compliance through the site manager within a quarter of an hour of the call.","evidenceIds":["e3","e7","e8"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: arts. 26 to 30 (p-8e30988cd35e99dc0de78b63; art. 27 display panels, p-164e0e36f17cf03645e38fc8, read as context).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","The regulatory register (REG-21d350fa) already records this article from an earlier reading. The site manager's personal contact data are personal data; their retention and visibility must follow Flie's privacy rules.","For Flie: A road-works site in Flie could name the company's site manager and their reachable phone number for the office to copy into the start notice, and remind that the person must be reachable to act within fifteen minutes. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-00664e99-3f23-4496-9a31-94f1619a2c98 (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. The Dutch text calls the start notice 'bericht van opstarting van de bouwplaats' and the site manager 'verantwoordelijke voor de werken'. The deadline and form of the start notice itself are in the ordinance of 3 May 2018 and are not recorded here; Flie must not claim that a start notice was filed.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."]}
```

## lk-2a32c34a-af64-426e-92af-8ec21311048b

- inputSha256: `2ead71c3572e5a767ab34a3a954aa9304ef313321631aeb89724b82beec563e6`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-0ade4ca35bbc08626fb060eb (cited), brussels-road-works-implementing-decree-2019-04-04/p-65a64b3f7d1091881cc476e7 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a533b8fc308af213deb3e43 (cited), brussels-road-works-implementing-decree-2019-04-04/p-7265e44b71028449fac076cf (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (context), brussels-road-works-implementing-decree-2019-04-04/p-693bace06edd06251c7763d4 (context), brussels-roadworks-decree-2019-gazette-annexes/p-fcae022266fdf3608d1215da (context), brussels-roadworks-decree-2019-gazette-annexes/p-7d04385822a329cf345d2e5c (cited), brussels-roadworks-decree-2019-gazette-annexes/p-0c1352c90ec8c84f4514fdfb (context), brussels-roadworks-decree-2019-gazette-annexes/p-beafe62fae2db23c669c0630 (context), brussels-roadworks-decree-2019-gazette-annexes/p-18db303edab280e184312711 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-ac85e16fe51a8953d2d5efee (context), brussels-roadworks-decree-2019-gazette-annexes/p-e8a11caa21cb9c810b1c6bef (context), brussels-roadworks-decree-2019-gazette-annexes/p-cabbc3f963cec745660536d4 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-46de569e4661dfbcf3c2a96b (cited), brussels-roadworks-decree-2019-gazette-annexes/p-6db7b08ce9b1db209bda915b (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cef10f737ad79ff95ee7ab64 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-7ceadf071ccfbc2f51c2c874 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-092a223325fb2a6a01e322b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2a32c34a-af64-426e-92af-8ec21311048b","kind":"exception","title":"Brussels road-works decree of 4 April 2019, art. 16, with art. 49, § 2, 2°, b): exempt from the coordination obligation that ordinance art. 24 places on institutional impétrants are small sites between two crossroads (at most 1,500 m² and 20 working days on class A3 and A4 roads, 500 m² and 10 working days on A1 and A2), connection works meeting conditions such as one simultaneous customer request uploaded to Osiris, at most 20 working days and 600 m², some underground sites, scattered sites of at most 25 m by 3 m each done in one working day within 5 km², and wearing-course resurfacing, mobile and road-marking sites; the coordination title (Book II, Title 4) was to enter into force on a date still to be set","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"§ 1er. Sont dispensés de coordination les chantiers qui répondent aux conditions suivantes :"},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"1° Les chantiers, autres que les raccordements et les reprises de branchement :"},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"- 1.500 m2 pour les voiries de classes A3 et A4;"},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"- 500 m2 pour les voiries de classes A1 et A2;"},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"- 20 jours ouvrables maximum pour les voiries de classes A3 et A4;"},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"- 10 jours ouvrables maximum pour les voiries de classes A1 et A2;"},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"a) dont l'emprise se situe entre deux carrefours et n'excède pas :"},{"id":"e8","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"- englobe l'axe perpendiculaire au trottoir tracé à l'endroit où le raccordement ou la reprise de branchement croise l'alignement;"},{"id":"e9","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"- est entièrement située en dehors de la chaussée et de la piste cyclable, lorsqu'elle concerne une voirie de classe A0 à A2;"},{"id":"e10","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"2° Les chantiers de raccordement et de reprise de branchement, aux conditions suivantes :"},{"id":"e11","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"a) Les interventions des différents impétrants impliqués se suivent sans interruption;"},{"id":"e12","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"b) L'ensemble des interventions des différents impétrants concernés sont exécutées en 20 jours ouvrables maximum;"},{"id":"e13","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"c) Le client concerné a demandé simultanément les divers raccordements ou les diverses reprises de branchement qu'il souhaite et la preuve de cette demande simultanée doit être chargée dans Osiris;"},{"id":"e14","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"d) La signalisation du chantier est assurée de manière continue;"},{"id":"e15","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"- n'excède pas 600 m2;"},{"id":"e16","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"3° Les chantiers souterrains qui, en surface, répondent aux conditions suivantes :"},{"id":"e17","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3a533b8fc308af213deb3e43","quote":"§ 2. Sont dispensés de coordination les chantiers composés d'un ensemble de zones d'emprise non contiguës :"},{"id":"e18","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3a533b8fc308af213deb3e43","quote":"1° Réparties dans un périmètre de maximum 5 km2;"},{"id":"e19","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3a533b8fc308af213deb3e43","quote":"2° Couvrant chacune une surface de maximum 25 mètres de longueur sur 3 mètres de largeur;"},{"id":"e20","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3a533b8fc308af213deb3e43","quote":"4° Qui sont exécutées chacune en 1 jour ouvrable maximum."},{"id":"e21","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3a533b8fc308af213deb3e43","quote":"1° Les chantiers de réasphaltage de la couche d'usure de la voirie;"},{"id":"e22","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3a533b8fc308af213deb3e43","quote":"2° Les chantiers mobiles;"},{"id":"e23","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3a533b8fc308af213deb3e43","quote":"3° Les chantiers de marquage de la voirie."},{"id":"e24","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"b) Dans le livre II, le titre 4, relatif à la coordination des chantiers;"},{"id":"e25","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"2° Les dispositions suivantes entreront en vigueur à une date à déterminer ultérieurement :"},{"id":"e26","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e27","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"a) Ne pas avoir d'emprise en chaussée ou, dans le cas contraire, maintenir le nombre de bandes de circulation et, le cas échéant, l'espace de circulation réservé aux véhicules de transport en commun;"},{"id":"e28","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3a533b8fc308af213deb3e43","quote":"b) Respecter les exigences énoncées à l'article 38, § 1er, alinéa 1er, et § 2."},{"id":"e29","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3a533b8fc308af213deb3e43","quote":"3° Respecter les exigences énoncées à l'article 38, § 1er, alinéa 1er, et § 2;"},{"id":"e30","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-0ade4ca35bbc08626fb060eb","quote":"TITRE 4. - LA COORDINATION DES CHANTIERS"},{"id":"e31","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-7d04385822a329cf345d2e5c","quote":"n’interdit, lorsqu’il faut intervenir sur deux voiries, de le faire soit dans"},{"id":"e32","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-7d04385822a329cf345d2e5c","quote":"le cadre d’un dossier/chantier unique, comportant deux emprises, soit"},{"id":"e33","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-7d04385822a329cf345d2e5c","quote":"dans le cadre de deux dossiers/chantiers distincts;"},{"id":"e34","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-18db303edab280e184312711","quote":"§ 1. De bouwplaatsen die aan de volgende voorwaarden voldoen zijn"},{"id":"e35","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-18db303edab280e184312711","quote":"vrijgesteld van coördinatie:"},{"id":"e36","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-cabbc3f963cec745660536d4","quote":"4° Die worden uitgevoerd binnen max. 1 werkdag."},{"id":"e37","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-46de569e4661dfbcf3c2a96b","quote":"2° Mobiele bouwplaatsen;"},{"id":"e38","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-7ceadf071ccfbc2f51c2c874","quote":"Onder voorbehoud van de in artikel 45 bedoelde hypothese, coördineren de institutionele verzoekers hun bouwplaatsen vooraleer de aanvraag voor de uitvoeringsvergunning in te dienen."},{"id":"e39","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-7ceadf071ccfbc2f51c2c874","quote":"De Regering stelt de lijst op van de bouwplaatsen die, wegens van hun minieme belang of het gebrek aan relevantie van deze vereiste voor de betrokken bouwplaats, geen coördinatie behoeven."},{"id":"e40","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"8° Institutionele verzoeker : een van de volgende personen :"}],"actor":{"text":"The institutional impétrant (ordinance art. 2, 8°: authorities, police zones, STIB, Vivaqua, Port of Brussels, Brussels Environment, Beliris, Infrabel, Citeo and holders of a legal right to work on the public road), which ordinance art. 24 obliges to coordinate its sites before applying for the execution permit; the exemption list of art. 16 is adopted under art. 24, second paragraph.","evidenceIds":["e26","e40","e38","e39"]},"action":{"text":"Sites that meet the conditions of art. 16 are exempt from the coordination obligation of ordinance art. 24. A site is exempt if it falls within any one of the grounds below (§ 1, 1°, 2° or 3°, § 2, or one of the § 3 items) and meets all sub-conditions of that ground. Context only, not a condition: the decree's preamble (Gazette text) adds that nothing prevents a connection that must be made on two roads from being handled either as one dossier/site with two footprints or as two separate dossiers/sites; a preamble does not bind as an operative condition.","evidenceIds":["e1","e34","e35","e17","e39","e31","e32","e33"]},"conditions":[{"text":"Sites other than connections: footprint between two crossroads of at most 1,500 m² (class A3 and A4 roads) or 500 m² (A1 and A2), carried out in at most 20 or 10 working days respectively.","evidenceIds":["e2","e7","e3","e4","e5","e6"]},{"text":"Connections and connection renewals: the interventions of the utilities follow each other without interruption; all of them take at most 20 working days; the customer asked for all connections at the same time and the proof is uploaded to Osiris; signalling is continuous; the footprint is at most 600 m², includes the axis where the connection crosses the building line, and is outside the carriageway and cycle path on class A0 to A2 roads.","evidenceIds":["e10","e11","e12","e13","e14","e15","e8","e9"]},{"text":"Underground sites that, at the surface, have no footprint on the carriageway or otherwise keep the number of traffic lanes and, where there is one, the space reserved for public transport vehicles, and that meet the requirements of art. 38, § 1, first paragraph, and § 2.","evidenceIds":["e16","e27","e28"]},{"text":"Sets of non-contiguous footprints within at most 5 km², each at most 25 m by 3 m, meeting the requirements of art. 38, § 1, first paragraph, and § 2, and each carried out in at most one working day.","evidenceIds":["e17","e18","e19","e29","e20","e36"]},{"text":"Wearing-course resurfacing, mobile sites and road-marking sites.","evidenceIds":["e21","e22","e23","e37"]}],"timing":[{"text":"Art. 49, § 2, 2°, b): Book II, Title 4 of the decree (coordination of sites), which contains art. 16, enters into force on a date to be set later.","evidenceIds":["e25","e24","e30"]}],"quantities":[{"text":"1,500 m² / 20 working days (A3, A4); 500 m² / 10 working days (A1, A2); connections 600 m² and 20 working days; scattered zones 25 m by 3 m, 1 working day, within 5 km².","evidenceIds":["e3","e4","e5","e6","e12","e15","e19","e20","e18"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: arts. 15 to 16 (p-0ade4ca35bbc08626fb060eb, p-65a64b3f7d1091881cc476e7, p-3a533b8fc308af213deb3e43, the last outside the batch and cited for §§ 2 and 3) and 49 (p-3545b53a685f09a3a77e9b16).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here. The coordination obligation itself rests only on institutional impétrants (ordinance art. 24, first paragraph; art. 2, 8°); the own site of a non-institutional impétrant, such as a private contractor working for itself, is outside the coordination obligation, so this exemption is irrelevant to it. Ordinance art. 24 is in Book II, Title 4 of the ordinance, whose entry into force is also deferred (see the commencement limitation).","Art. 16 sits under 'TITRE 4. - LA COORDINATION DES CHANTIERS' (heading in p-0ade4ca35bbc08626fb060eb), which art. 49 put off to a later date, as it did for the ordinance's coordination title. On Justel's lists of implementing decrees read on 10 December 2026 Title 4 is not in force (see the commencement limitation), so art. 16 does not apply yet and must not be shown as applicable. Road classes are in annex 1 (image, not read).","For Flie: For a connection job the office could record that the customer's simultaneous request exists, as the company's own note. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-0466e487-2292-4c4f-a6ad-c25ecd13602c (§ 1) and lk-5a84bb25-7f24-45a0-8f05-bf319e8607a0 (§§ 2 and 3) (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. Remarks carried over: § 1, 1°, a), gives no area for class A0 roads, and the text does not say whether such sites can ever be exempt; in § 2, 4°, the Dutch column does not repeat 'each' (chacune); 'chantier mobile' (Dutch 'mobiele bouwplaats') is not defined in the decree or in art. 2 of the archived ordinance (source brussels-public-road-works-ordinance-2018). The preamble passage is cited from the Gazette text only.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out.","Unreviewed research proposition (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w21-468c-imp, after blind reviews run-lr5-opus-w21-468c-a and -b): actor narrowed to the institutional impétrant bound by ordinance art. 24 (quoted, e38 to e40); the grounds are stated as alternatives; the preamble remark moved from conditions to the action, labelled as non-binding context.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."]}
```

## lk-418079a9-d9db-4ef5-a172-5789419c84a5

- inputSha256: `63cc432d9c2d8642c96c29bfaa67dc2b5604661364848c79bba6674898216dbf`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-502b4d1bfe0bcab228caae5f (context), brussels-road-works-implementing-decree-2019-04-04/p-693bace06edd06251c7763d4 (cited), brussels-road-works-implementing-decree-2019-04-04/p-0ade4ca35bbc08626fb060eb (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (context), brussels-roadworks-decree-2019-gazette-annexes/p-e2e87a6c4f6812c05fb3f4fe (context), brussels-roadworks-decree-2019-gazette-annexes/p-a6c0319c9bf4c831c55a17c7 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-6d6ee8f49894fce66e23ebf7 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-1b432c3a4ea21e667f5db502 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2d5c034c47412483c9ad0af1 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cef10f737ad79ff95ee7ab64 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-418079a9-d9db-4ef5-a172-5789419c84a5","kind":"exception","title":"Brussels road-works decree of 4 April 2019, art. 14: exempt from the programming obligation that ordinance art. 22 places on institutional impétrants are sites not subject to the coordination obligation, sites between two crossroads with a footprint of at most 300 m² on class A0 roads or 2,500 m² on other road classes that are carried out in at most 30 working days, and mobile sites","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"Sont dispensés de programmation les chantiers suivants :"},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"1° Les chantiers qui ne sont pas soumis à l'obligation de coordination;"},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"a) dont l'emprise se situe entre deux carrefours et n'excède pas :"},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"- 300 m2 pour les voiries de classe A0"},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"- 2.500m2 pour les autres classes de voiries ;"},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"b) qui sont exécutés en 30 jours ouvrables maximum;"},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"3° Les chantiers mobiles."},{"id":"e8","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e9","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-a6c0319c9bf4c831c55a17c7","quote":"De volgende bouwplaatsen zijn vrijgesteld van programmatie:"},{"id":"e10","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-a6c0319c9bf4c831c55a17c7","quote":"1° Bouwplaatsen die niet onder de coördinatieverplichting vallen;"},{"id":"e11","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-a6c0319c9bf4c831c55a17c7","quote":"3° Mobiele bouwplaatsen."},{"id":"e12","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d5c034c47412483c9ad0af1","quote":"Onder voorbehoud van de in artikel 15, § 3, tweede lid, en in § 2 van het huidig artikel vermelde hypotheses, stellen de institutionele verzoekers de programmatie van hun bouwplaatsen die onderworpen zijn aan de uitvoeringsvergunning op vooraleer de oproep tot coördinatie te verzenden of de vergunningsaanvraag in te dienen."},{"id":"e13","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d5c034c47412483c9ad0af1","quote":"De programmatieverplichting heeft geen betrekking op de bouwplaatsen van de institutionele verzoekers betreffende activiteiten die deze verzoekers uitoefenen in een sector met vrije concurrentie, of activiteiten die onder de nationale defensie of de binnenlandse veiligheid vallen."},{"id":"e14","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d5c034c47412483c9ad0af1","quote":"De Regering mag andere bouwplaatsen van institutionele verzoekers vrijstellen van de programmatieverplichting wegens van hun minieme omvang of omwille van het gebrek aan relevantie van deze vereiste voor de betrokken bouwplaats."},{"id":"e15","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"8° Institutionele verzoeker : een van de volgende personen :"}],"actor":{"text":"The institutional impétrant (ordinance art. 2, 8°), which ordinance art. 22, § 1, obliges to programme its sites subject to the execution permit; the exemptions of art. 14 are adopted under art. 22, § 2, second paragraph ('other sites of institutional impétrants').","evidenceIds":["e8","e15","e12","e14"]},"action":{"text":"The listed sites are exempt from programming. Any one of the grounds 1°, 2° or 3° suffices; under 2° the conditions a) and b) are cumulative.","evidenceIds":["e1","e9","e14","e13"]},"conditions":[{"text":"Sites that are not subject to the coordination obligation.","evidenceIds":["e2","e10"]},{"text":"Sites whose footprint lies between two crossroads and does not exceed 300 m² on class A0 roads or 2,500 m² on other road classes, and that are carried out in at most 30 working days.","evidenceIds":["e3","e4","e5","e6"]},{"text":"Mobile sites.","evidenceIds":["e7","e11"]}],"quantities":[{"text":"300 m² (class A0) or 2,500 m² (other classes); 30 working days.","evidenceIds":["e4","e5","e6"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: arts. 13 to 16 (p-502b4d1bfe0bcab228caae5f, p-693bace06edd06251c7763d4, p-0ade4ca35bbc08626fb060eb, p-65a64b3f7d1091881cc476e7).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","Road classes A0 to A4 are defined in annex 1, an image not read here; Flie cannot classify a road. 'Chantier mobile' (Dutch 'mobiele bouwplaats') is not defined in the decree or in art. 2 of the archived ordinance (source brussels-public-road-works-ordinance-2018); who must programme and when follows the ordinance (Book II, title 3), not recorded here. The programming obligation itself rests only on institutional impétrants, for their sites subject to the execution permit (ordinance art. 22, § 1, e12); under art. 22, § 2, first paragraph (e13), it does not cover their sites for activities in a sector open to free competition or under national defence or internal security, and art. 22, § 1, also reserves the hyper-coordination case of art. 15, § 3, second paragraph (not examined here). The own site of a non-institutional impétrant, such as a private contractor working for itself, is not programmed at all, so this exemption is irrelevant to it; a contractor is concerned only when it works on an institutional impétrant's site.","For Flie: This is background for the office; no feature is proposed. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-526ff340-70e9-4b4f-b335-b2e953596956 (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out. Item 1° refers to the coordination obligation of the ordinance's Book II, title 4; the repeal of title 3 (coordination) of the ordinance of 3 July 2008 is deferred in the same way (art. 49, § 1, 7°, a)). How item 1° applies while that title is not in force was not determined.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w21-468c-imp, after blind review run-lr5-opus-w21-468c-b): actor narrowed to the institutional impétrant bound by ordinance art. 22 (quoted, e12 to e15) and the 'mainly ... not examined' remark replaced; the three grounds are stated as alternatives.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."]}
```

## lk-53adc056-bb38-41ee-86c1-a222d40f61fc

- inputSha256: `b9920dd007cd563abf6920dfb8e5f6be84a3146f0ee838005bfc5e1ee3a8ba8c`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-cefe9d6c4cc1271f2fb9b163 (context), brussels-road-works-implementing-decree-2019-04-04/p-baf1bb067ede9ae91a286b66 (cited), brussels-road-works-implementing-decree-2019-04-04/p-85751883cfbf07f6cb100a2b (cited), brussels-road-works-implementing-decree-2019-04-04/p-c2c7c6d438dde9823e62a16c (context), brussels-roadworks-decree-2019-gazette-annexes/p-fa223eb61b84b64f4d6b206a (context), brussels-roadworks-decree-2019-gazette-annexes/p-a3a85acc87b83899076c7ec9 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-3513be193cfc66a1ce43d087 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-63bd9d1523fbc46c063470d3 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2685dba3ebb3079dbf1ff40a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4b39e28126627cbeb5b30fe7 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-d2e208f2c7bdf76ec888fb17 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-53adc056-bb38-41ee-86c1-a222d40f61fc","kind":"exception","title":"Brussels road-works decree of 4 April 2019, art. 10, § 2 (exemption under ordinance art. 11, § 2, 2°): occasional interventions carried out outside peak hours that keep the number of traffic lanes and do not interrupt traffic need no site-execution authorisation: sites of Brussels Mobility's road department (Direction Régie des Routes) and the equivalent services of the municipalities and STIB for securing the public space (at most one working day), repairs (at most one working day and 1 m²) and winter maintenance of the road, and the placing of counting elements needing at most ten minutes","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"§ 2. Sont dispensées d'autorisation de chantier les interventions ponctuelles suivantes, à condition d'être effectuées en dehors des heures de pointe, de maintenir le nombre de bandes de circulation et de ne pas interrompre la circulation :"},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"Les chantiers suivants effectués par la Direction Régie des Routes de Bruxelles Mobilité et par les services équivalents des communes et de la STIB :"},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"a) Sécurisation de l'espace public durant maximum 1 jour ouvrable;"},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"b) Réparation durant maximum 1 jour ouvrable et couvrant une zone de travail de maximum 1 m2;"},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"c) Viabilisation hivernale de la voirie;"},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-85751883cfbf07f6cb100a2b","quote":"Le placement d'éléments de comptage lorsqu'ils nécessitent au maximum 10 minutes d'intervention."},{"id":"e7","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-a3a85acc87b83899076c7ec9","quote":"§ 2. De volgende punctuele interventies worden vrijgesteld van een"},{"id":"e8","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-a3a85acc87b83899076c7ec9","quote":"Het plaatsen van elementen voor het tellen wanneer ze maximaal"},{"id":"e9","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"10° Werkdag : elke dag met uitzondering van zaterdagen, zondagen en wettelijke feestdagen ;"},{"id":"e10","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b39e28126627cbeb5b30fe7","quote":"2° voor de bouwplaatsen die de Regering heeft vrijgesteld van deze verplichting"}],"actor":{"text":"Brussels Mobility's road department (Direction Régie des Routes) and the equivalent services of the municipalities and STIB, for items a) to c); for the placing of counting elements the text names no actor (see limitations).","evidenceIds":["e2","e6"]},"action":{"text":"The listed occasional interventions are exempt from the site-execution authorisation that ordinance art. 11, § 1, otherwise requires; the Government grants this exemption under ordinance art. 11, § 2, 2°.","evidenceIds":["e1","e7","e10"]},"conditions":[{"text":"Carried out outside peak hours, keeping the number of traffic lanes and without interrupting traffic.","evidenceIds":["e1","e7"]},{"text":"Items of the services: a) securing the public space for at most one working day; b) a repair for at most one working day covering a work zone of at most 1 m²; c) winter maintenance of the road.","evidenceIds":["e2","e3","e4","e5"]},{"text":"Separate item: placing counting elements where this needs at most ten minutes of intervention.","evidenceIds":["e6","e8"]}],"timing":[{"text":"At most one working day for securing or repair; at most ten minutes for counting elements. A working day is every day except Saturdays, Sundays and public holidays (ordinance, art. 2, 10°).","evidenceIds":["e3","e4","e6","e9"]}],"quantities":[{"text":"1 working day; 1 m² work zone; 10 minutes.","evidenceIds":["e3","e4","e6"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: art. 10, § 2 (p-baf1bb067ede9ae91a286b66 and its tail p-85751883cfbf07f6cb100a2b; Gazette p-a3a85acc87b83899076c7ec9); ordinance of 3 May 2018, arts. 2, 10° (p-68c4fcdeffde31011fdca0bd) and 11 (p-59b681e32a6dfee04542af2d).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","Open questions not settled by the wording: (1) in both the French and the Dutch column the counting-elements item ('Le placement d'éléments de comptage', 'Het plaatsen van elementen voor het tellen') stands apart from the list of the services' sites, so whether it is limited to the same services is not settled; (2) whether a private contractor working for Brussels Mobility, a municipality or STIB benefits from the exemption is not settled. A construction company should not rely on this exemption for its own sites without the authority's confirmation.","Peak hours are defined in art. 1, § 1, 4°, of the decree: the hours recorded by Brussels Mobility's site coordination directorate per road of class A0 to A3, new hours applying three months after validation in the IT system, and subsidiarily fixed bands (A0 and A1: 7:00-9:30 and 15:00-19:00 Monday to Thursday, 7:00-9:30 and 14:30-19:00 Friday; A2 and A3: 7:00-9:30 and 16:00-18:30 Monday to Friday). Read in the Justel text as context, not quoted.","Scope: the exemption lifts only the execution authorisation. Ordinance art. 47 (p-9cfa586425a28e3be644e667) still requires a site-execution declaration for sites exempt under art. 11, § 2. The urgency route of ordinance art. 11, § 2, 1°, and the § 1 exemption (lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde) are separate exemptions.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes): same wording; the earlier duplicate reading of § 2, lk-a9dccba6-b36e-4bd1-befd-b0bdffce2996, was merged into lk-feb5532c-6424-4219-b0a2-1fd10ea8a4d1.","LR5 improvement 2026-12-16: split from lk-feb5532c-6424-4219-b0a2-1fd10ea8a4d1 (art. 10, §§ 1 and 2), where § 2 stood as an 'exception' to § 1, after blind reviews run-lr5-opus-w21-4b01-a and -b (SPLIT, atomicity); this record states § 2 on its own with the original quotes and adds the legal basis, ordinance art. 11, § 2, 2°.","For Flie: relevant mainly when the company works for one of these public services; Flie does not decide whether a site needs an authorisation, connects to no regional system (Osiris) and never blocks a worker on this record. Research proposition, not validated; not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"relationships":[{"type":"SPLIT_FROM","target":"lk-feb5532c-6424-4219-b0a2-1fd10ea8a4d1","evidenceIds":["e1"],"note":"Atomic successor: decree art. 10, § 2 (occasional interventions of the public road services and counting elements)."}]}
```

## lk-616d0894-b951-4427-a7a8-71f00b0a54ac

- inputSha256: `fbee68c04f552b7a384e5ebeb73accf9915d1006c970549626696d50b3714282`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-cdc55ee8012da0243efcc159 (context), brussels-road-works-implementing-decree-2019-04-04/p-a2e3401c55042ec27595fa55 (cited), brussels-road-works-implementing-decree-2019-04-04/p-c9c14daf0807501e45b8d666 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-c87bc099bf13a6c36b082b23 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-061f7c0b10babe544393453f (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e222a4989fd1fb2f7ea6eb3b (context), brussels-roadworks-decree-2019-gazette-annexes/p-c80d4272e852ed84996a179e (context), brussels-roadworks-decree-2019-gazette-annexes/p-85eb2cc2360ab96f348bf979 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-35259ad53c3f063a5bc1c26d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-616d0894-b951-4427-a7a8-71f00b0a54ac","kind":"obligation","title":"Brussels road-works decree of 4 April 2019, art. 41: the notice of a decision lifting the three-year ban on a coordinated site (ordinance art. 67) is posted within 10 working days of the decision's validation in the IT system, on the model of annex 6, black on white DIN A2, on the pavement at 1.50 m height, legible for 6 working days, at each end of the perimeter and, where it is longer than 100 m, at most 100 m apart, with a QR code scanned at placing and removal; otherwise no authorisation for a coordinated site can be issued","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-a2e3401c55042ec27595fa55","quote":"L'avis de délivrance de la décision levant l'interdiction visée à l'article 67 de l'ordonnance est affiché au plus tard 10 jours ouvrables à compter de la validation de la décision dans le système informatique et est conforme au modèle joint en annexe 6."},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-a2e3401c55042ec27595fa55","quote":"L'affiche est imprimée en noir sur papier blanc de format DIN A2. Elle est disposée en trottoir, parallèlement à celui-ci, à une hauteur de 1,50 mètre, au besoin sur une palissade ou sur un panneau sur piquet, et est maintenue en parfait état de visibilité et de lisibilité durant 6 jours ouvrables."},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-a2e3401c55042ec27595fa55","quote":"Une affiche est placée à chaque extrémité du périmètre concerné par la décision et, si ce périmètre fait plus de 100 m de longueur, au maximum tous les 100 mètres."},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-a2e3401c55042ec27595fa55","quote":"L'affiche est munie d'un code QR généré par le système informatique qui permet d'en localiser le positionnement; pour ce faire, le code QR est flashé lors de la mise en place et du retrait de chaque affiche."},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-a2e3401c55042ec27595fa55","quote":"A défaut de respecter les exigences qui précèdent, aucune autorisation d'exécution d'un chantier coordonné ne peut être délivrée."},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-061f7c0b10babe544393453f","quote":"De begunstigde van de beslissing zoals bedoeld in het eerste lid is gehouden ter plaatse een bericht uit te hangen met vermelding van het bestaan van die beslissing, binnen tien werkdagen te rekenen vanaf de validering, in het informaticasysteem. Dit aanplakbiljet moet gedurende één week in een perfecte staat van zichtbaarheid en leesbaarheid worden gehouden. Zo niet, is de opheffing van het verbod niet geldig. De Regering bepaalt de nadere regels voor de uitvoering van dit lid."},{"id":"e7","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-85eb2cc2360ab96f348bf979","quote":"Het bericht van de beslissing tot opheffing van het verbod van"},{"id":"e8","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-85eb2cc2360ab96f348bf979","quote":"artikel 67 van de ordonnantie wordt uiterlijk 10 werkdagen vanaf de"},{"id":"e9","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-85eb2cc2360ab96f348bf979","quote":"en blijft goed zichtbaar en leesbaar tijdens 6"}],"actor":{"text":"The beneficiary of the Commission's decision lifting the ban: ordinance art. 67, § 2, third paragraph, puts the posting duty on that beneficiary; art. 41 of the decree itself names no actor.","evidenceIds":["e1","e6"]},"action":{"text":"The notice of the decision lifting the ban of ordinance art. 67 is posted on the annex 6 model.","evidenceIds":["e1","e7","e8"]},"conditions":[{"text":"Printed black on white DIN A2, placed on the pavement parallel to it at 1.50 m height, on a hoarding or post where needed, kept fully visible and legible.","evidenceIds":["e2"]},{"text":"One poster at each end of the perimeter concerned by the decision and, if that perimeter is longer than 100 m, posters at most 100 m apart.","evidenceIds":["e3"]},{"text":"Each poster carries a QR code from the IT system that is scanned when it is placed and when it is removed.","evidenceIds":["e4"]},{"text":"Consequence, not an exception: if these requirements are not met, no site-execution authorisation for a coordinated site can be issued. The ordinance adds that the lifting of the ban is then not valid.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Posted at the latest 10 working days after the decision is validated in the IT system, and kept perfectly visible and legible for 6 working days (the ordinance, art. 67, § 2, third paragraph, says ten working days from validation and one week).","evidenceIds":["e1","e2","e6","e8","e9"]}],"quantities":[{"text":"DIN A2; 1.50 m height; every 100 m; 10 and 6 working days.","evidenceIds":["e1","e2","e3"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: art. 41 (p-a2e3401c55042ec27595fa55).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","Ordinance art. 67 is archived (Dutch text, brussels-public-road-works-ordinance-2018, p-37448996c33a756b842bd569) and was read for this second opinion: for three years after a coordinated site, institutional impétrants may not carry out a new coordinated site in its working zone; the Commission may lift the ban in exceptional circumstances; the beneficiary of that decision posts the notice. Proposition lk-7aa7d70c records that article. The model of annex 6 is an image that was not read.","Art. 41 sits in Book III, not in the deferred Book II, Title 4 of the decree, but it only operates for coordinated sites and for the ban of ordinance art. 67; whether it has any practical effect while the coordination titles of the ordinance and the decree are not in force (see the commencement limitation) was not settled.","For Flie: No feature is proposed; a site checklist could record when posters were placed and removed as the company's own note. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-4e910c7a-eb1c-46e8-8ba6-a3ab73ca957d (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. The difference between the decree (6 working days; otherwise no authorisation for a coordinated site) and ordinance art. 67, § 2, third paragraph (one week; otherwise the lifting is not valid) stays recorded, not resolved. Annex 6 (poster model) has no readable text layer in the excerpt and was not read.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out.","Unreviewed research proposition (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."]}
```

## lk-6523ef63-427f-469d-b7e9-170350d87712

- inputSha256: `dbf9693d4b7d19b93cb05beb05098f78e8cf2794d25883495c76a8861c428fc0`
- dependencyDigests: `{"lk-c94d42de-72bc-4b97-8133-5944be01247d": "0e78d7f7c9797388a1c60547b9354be460c34c5e3cbe448e40b94f6918e2e7af"}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-61304d5982032b95b02c3d93 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-8316f83e0704611da62bc454 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0c237156d1c4842af08d0c8 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6523ef63-427f-469d-b7e9-170350d87712","kind":"obligation","title":"Brussels road works ordinance art. 80 § 4, first paragraph: the police services or the designated supervising official enter the warnings and official reports of art. 80 § 3 in the IT system (the second paragraph, on notifying the road manager and the Commission, has not yet entered into force)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-8316f83e0704611da62bc454","quote":"voert/voeren in het computersysteem de waarschuwingen in die worden bedoeld in § 3, 1°, alsook de processen-verbaal bedoeld in "},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes, qui entreront en vigueur à une date à déterminer ultérieurement :"},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"6° L'article 80, § 4, alinéa 2; relatif à l'avertissement de l'administrateur et de la Commission lors du chargement dans le système informatique d'un avertissement ou d'un procès-verbal;"}],"actor":{"text":"The police services and the supervising officials or staff designated under art. 80 § 1.","evidenceIds":["e1"]},"action":{"text":"Enter in the IT system the warnings given under art. 80 § 3, 1° and the official reports drawn up under art. 80 § 3, 2°.","evidenceIds":["e1"]},"conditions":[{"text":"A warning or an official report has been issued under art. 80 § 3.","evidenceIds":["e1"]},{"text":"Only the first paragraph is stated: the second paragraph (notification of the road manager and the Commission by the IT system) is excluded from the entry into force of 1 October 2019 until a date to be set.","evidenceIds":["e2","e3"]}],"limitations":["Archived Justel consolidation (Dutch text) of the Brussels ordinance of 3 May 2018 on road works sites (bouwplaatsen op de openbare weg; SHA-256 4b17bfff…) and archived French Justel text of the implementing decree of the Brussels Government of 4 April 2019 (SHA-256 a66d566b…). Amendments after the archive date and the text in force on 16 December 2026 were not verified.","Art. 49, § 1, 6° of the archived implementing decree of 4 April 2019 excludes art. 80, § 4, second paragraph (the IT system notifies the road manager and the Commission of the entry and of their access to the document) from the entry into force of 1 October 2019 until a date to be set; the archived Justel note under art. 95 of the ordinance says the same. Whether a later act brought it into force was not verified, so this record does not state that notification as current law. The first paragraph entered into force on 1 October 2019.","The article sets no deadline for the entry in the IT system.","LR5 improvement 2026-12-16: split from lk-378bea2c-8636-49cf-9c7a-1d557e743d79, which two blind Opus initial reviews (run-lr5-opus-w21-f64c-a and -b, package lp-f64cc47fcd1d3a09e15da830, 16 December 2026) found joined independently amendable rules with different actors, triggers or consequences; this record states art. 80, § 4, first paragraph (entry of warnings and official reports in the IT system) only, re-read in the archived text.","Check wording against the authentic Moniteur belge publication or the other language version.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-378bea2c-8636-49cf-9c7a-1d557e743d79","evidenceIds":["e1"],"note":"Atomic successor: art. 80, § 4, first paragraph (entry in the IT system), with the deferred second paragraph noted."},{"type":"DEPENDS_ON","target":"lk-c94d42de-72bc-4b97-8133-5944be01247d","evidenceIds":["e1"],"note":"The entries concern the warnings and official reports of art. 80 § 3, stated in the target."}]}
```

## lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32

- inputSha256: `d9cf6bf5e808ef4f2ec2682398b3c9c300cd6e120b2aa2904e1fbffca32cb761`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-b2ea597fe431a8a735bf41af (context), brussels-road-works-implementing-decree-2019-04-04/p-b774b981fd1356c7cd9919fe (cited), brussels-road-works-implementing-decree-2019-04-04/p-040749da36fb7d940c0050d3 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-63bd9d1523fbc46c063470d3 (context), brussels-roadworks-decree-2019-gazette-annexes/p-56cde1a44a0e46a953e0e810 (context), brussels-roadworks-decree-2019-gazette-annexes/p-1f81ca26f26bda523c36c6ce (cited), brussels-roadworks-decree-2019-gazette-annexes/p-5559f915ee645ed02f63b79c (cited), brussels-roadworks-decree-2019-gazette-annexes/p-29de35a79bb893bb79193cb3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32","kind":"exception","title":"Brussels road-works decree of 4 April 2019, art. 24: a site is exempt from particular execution conditions if its footprint is entirely outside the carriageway and cycle path with a working zone of at most 50 m², it is carried out in at most twenty-four hours and the surface is restored within five working days of the end of the works; the exemption is given to the same impétrant at the same place for only three declarations per quarter","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"§ 1er. Sous réserve de l'alinéa 2, sont dispensés de conditions particulières d'exécution les chantiers qui répondent aux conditions suivantes :"},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"1° Présenter une emprise située entièrement en dehors de la chaussée et de la piste cyclable et couvrir une zone de travail de maximum 50 m2;"},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"2° Etre exécuté en vingt-quatre heures maximum;"},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"3° Assurer le repavage ou, plus généralement, remettre le revêtement dans son état préalable au chantier, dans les cinq jours ouvrables de la fin des travaux ayant nécessité la réalisation du chantier, à la condition que, dans l'intervalle, la zone concernée soit franchissable."},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"Cette dispense n'est accordée à un même impétrant, au même endroit, que pour trois déclarations par trimestre."},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"§ 2. Sont dispensées de conditions particulières d'exécution les interventions ponctuelles visées à l'article 10, § 2, dans les conditions prévues par cette disposition."},{"id":"e7","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"10° Werkdag : elke dag met uitzondering van zaterdagen, zondagen en wettelijke feestdagen ;"},{"id":"e8","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-1f81ca26f26bda523c36c6ce","quote":"volgende voorwaarden voldoen vrijgesteld van bijzondere uitvoerings-"},{"id":"e9","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-1f81ca26f26bda523c36c6ce","quote":"Deze vrijstelling wordt slechts voor drie verklaringen per trimester"},{"id":"e10","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-1f81ca26f26bda523c36c6ce","quote":"aan dezelfde verzoeker op dezelfde plaats verleend."},{"id":"e11","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-5559f915ee645ed02f63b79c","quote":"§ 2. De in artikel 10, §2, bedoelde specifieke interventies zijn"}],"actor":{"text":"The impétrant who declares a small site on the Brussels public road.","evidenceIds":["e1","e5"]},"action":{"text":"A site that meets the conditions is exempt from particular execution conditions.","evidenceIds":["e1","e8"]},"conditions":[{"text":"Footprint entirely outside the carriageway and the cycle path, with a working zone of at most 50 m².","evidenceIds":["e2"]},{"text":"Surface relaid or restored to its prior state within five working days of the end of the works, the area remaining passable meanwhile.","evidenceIds":["e4"]}],"exceptions":[{"text":"The exemption is granted to the same impétrant at the same place for only three declarations per quarter.","evidenceIds":["e5","e9","e10"]},{"text":"The occasional interventions (interventions ponctuelles) of art. 10, § 2, are also exempt from particular execution conditions, under the conditions of that provision.","evidenceIds":["e6","e11"]}],"timing":[{"text":"Carried out in at most twenty-four hours; repaving within five working days (working days exclude Saturdays, Sundays and public holidays).","evidenceIds":["e3","e4","e7"]}],"quantities":[{"text":"50 m² working zone; 24 hours; five working days; three declarations per quarter per impétrant and place.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: arts. 22 to 25 neighbourhood and art. 24 (p-b774b981fd1356c7cd9919fe).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","The declaration regime is in the ordinance of 3 May 2018, archived in Dutch and read for this second opinion: sites exempt from the authorisation need a site-execution declaration (art. 47), the road manager may impose particular execution conditions on a declared site unless the Government exempts it (art. 48), and a site exempt from those conditions is declared at the latest on the day it starts (art. 49, 2°). Proposition lk-9a681e76 records arts. 47 to 49. Art. 10, § 2, of the decree (the occasional interventions) is recorded in lk-feb5532c.","For Flie: A count of the company's own declarations per place and quarter could be shown to the office as a reminder of the three-per-quarter limit, from the company's own records only. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-dde774d5-1d82-4c6d-8637-2a188bb2e722 and, for § 2, lk-a9dccba6-b36e-4bd1-befd-b0bdffce2996 (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. 'Au même endroit' (Dutch 'op dezelfde plaats') is not defined in the decree; whether 'the same place' means the same street, address or footprint is open. The particular execution conditions are set by the road manager under the ordinance for declared sites; their procedure and deadlines are not recorded here.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."]}
```

## lk-8aea765c-fc7d-472a-a8ac-382f32afd595

- inputSha256: `7f42de5c1b2446fb94783428e84ca60b0fa47373ced31c5730de784a4c2565cd`
- dependencyDigests: `{"lk-d5e7414b-f491-4da3-b8a9-2c336aa4b0f4": "774b900dd11b157c5983b356a53043e9d4ae355c45d07515df7a3c3063ee4908"}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6d4439d88143469adb516c8b (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-02719c6c4855e4d1575c017f (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-dcb8e05d8c7da1b42350b20c (context), brussels-road-works-implementing-decree-2019-04-04/p-0ec784a5b120977c33a5740b (context), brussels-road-works-implementing-decree-2019-04-04/p-1f93f5f984e8e53e403abd40 (cited), brussels-road-works-implementing-decree-2019-04-04/p-e7f773d022229985e093024b (cited), brussels-road-works-implementing-decree-2019-04-04/p-f95eff0632513e6ed8b22875 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-63bd9d1523fbc46c063470d3 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context), brussels-road-works-implementing-decree-2019-04-04/p-29bb94a4656a6e71b33425b4 (context), brussels-road-works-implementing-decree-2019-04-04/p-c3c60b9aabb1c152eaa64e1c (cited), brussels-road-works-implementing-decree-2019-04-04/p-657425483305795fa8dcb986 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8aea765c-fc7d-472a-a8ac-382f32afd595","kind":"obligation","title":"Brussels ordinance of 3 May 2018 on works on the public road, art. 32 (in force since 1 October 2019): unless the Government exempts the worksite because of its small size or the irrelevance of the advice (decree of 4 April 2019, art. 20: footprint entirely outside the carriageway, at most 50 m², compliance with decree art. 38, § 1, first paragraph, and § 2, no effect on public transport stops, at most 60 working days), an execution permit application is submitted for advice to the Coordination Commission when the worksite lies wholly or partly on a regional road, on a municipal road of clear regional mobility importance or with a major public transport line (listed in annex 2 to the decree), or in a hypercoordination zone","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-02719c6c4855e4d1575c017f","quote":"Tenzij de Regering de bouwplaats daarvan vrijstelt wegens zijn geringe omvang of het gebrek aan relevantie van dit advies voor de bewuste bouwplaats, wordt het dossier van uitvoeringsvergunningsaanvraag om advies voorgelegd aan de Commissie wanneer de bouwplaats volledig of gedeeltelijk gelegen is :\n1° op een gewestweg ;\n2° op een gemeentelijke weg van duidelijk gewestelijk belang op het vlak van mobiliteit of met een belangrijke lijn van het openbaar vervoer ;\n3° in een hypercoördinatiezone."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-02719c6c4855e4d1575c017f","quote":"De Regering stelt de lijst op van de gemeentelijke wegen zoals bedoeld in het eerste lid, 2°, na het advies van de gemeenten te hebben gevraagd."},{"id":"e9","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1f93f5f984e8e53e403abd40","quote":"Sont dispensés de l'avis de la Commission les chantiers qui répondent aux conditions suivantes :"},{"id":"e10","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e7f773d022229985e093024b","quote":"La liste des voiries communales visées à l'article 32, alinéa 1er, 2°, de l'ordonnance est jointe en annexe 2."},{"id":"e11","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"10° Werkdag : elke dag met uitzondering van zaterdagen, zondagen en wettelijke feestdagen ;"},{"id":"e12","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes"},{"id":"e13","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1f93f5f984e8e53e403abd40","quote":"1° Avoir une emprise :\na) Entièrement située en dehors de la chaussée;\nb) De 50 m2 maximum;\n2° Respecter les exigences énoncées à l'article 38, § 1er, alinéa 1er, et § 2;\n3° Ne pas affecter les arrêts des lignes de transports en commun;\n4° Durer 60 jours ouvrables maximum."},{"id":"e14","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"§ 2. Le présent arrêté entre en vigueur le 1er octobre 2019"},{"id":"e15","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-c3c60b9aabb1c152eaa64e1c","quote":"§ 1er. Lorsqu'un chantier interrompt un cheminement destiné aux usagers actifs, un couloir de contournement est mis en place, qui répond aux exigences listées à l'annexe 4, titre III, du présent arrêté."}],"actor":{"text":"The road manager (bestuurder) handling the execution permit application, which submits the file for the Commission's advice (art. 33 provides that it does so through a proposal of decision); the application is made by 'de aanvrager'. The rule decides whether the application goes through the Commission's advice procedure.","evidenceIds":["e1"]},"action":{"text":"Submit the execution permit application file to the Coordination Commission for advice when the worksite lies wholly or partly in one of the three listed locations, unless the Government exempts it.","evidenceIds":["e1"]},"conditions":[{"text":"The worksite lies wholly or partly (1°) on a regional road, (2°) on a municipal road of clear regional importance for mobility or with a major public transport line, as listed by the Government after consulting the municipalities (annex 2 to the decree of 4 April 2019, art. 21), or (3°) in a hypercoordination zone.","evidenceIds":["e1","e2","e10"]}],"exceptions":[{"text":"The Government may exempt a worksite because of its small size or because the advice is not relevant to it. Decree of 4 April 2019, art. 20 exempts worksites that cumulatively (1°) have a footprint entirely outside the carriageway and of at most 50 m², (2°) comply with decree art. 38, § 1, first paragraph (where the worksite interrupts a route for active users, a bypass corridor meeting annex 4, title III, is set up; the diversion of cyclists and other active users that art. 38, § 1, third paragraph, allows when no bypass corridor can be set up does not meet this condition, because art. 20, 2° refers only to the first paragraph) and § 2 (flaggers where site machinery or handling of loads interferes with road users), (3°) do not affect public transport stops and (4°) last at most 60 working days (lk-d5e7414b-f491-4da3-b8a9-2c336aa4b0f4).","evidenceIds":["e1","e9","e13","e15"]}],"timing":[{"text":"In force since 1 October 2019 (decree of 4 April 2019, art. 49, § 1); subsection 2 (arts. 32 to 35) is not among the deferred provisions; decree arts. 20 and 21 apply from the same date (decree art. 49, § 2).","evidenceIds":["e12","e14"]}],"quantities":[{"text":"Decree art. 20 exemption: footprint of at most 50 m² entirely outside the carriageway; duration of at most 60 working days (working days exclude Saturdays, Sundays and public holidays).","evidenceIds":["e13","e11"]}],"limitations":["Archived Justel text of the Brussels ordinance of 3 May 2018 on works on the public road (Dutch, SHA-256 4b17bfff…); Justel records no amendments and no text update; the French text is not archived. Implementing rules read in the archived French text of the Brussels Government decree of 4 April 2019 (brussels-road-works-implementing-decree-2019-04-04, SHA-256 a66d566b…).","Entry into force: art. 49, § 1 of the decree of 4 April 2019 (passage p-3545b53a685f09a3a77e9b16; lk-13e180eb-6e26-4309-a46a-b70024a7049e) puts the ordinance in force on 1 October 2019 except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph and part of art. 91, which take effect on a date still to be set; the Justel note under art. 95 repeats this. Subsection 2 (arts. 32 to 35) is not among those exceptions. Later amendments were not found in the archive.","Annex 2 to the decree of 4 April 2019 (the list of municipal roads) is archived only as a gazette copy and OCR (brussels-roadworks-decree-2019-gazette-annexes, brussels-roadworks-decree-2019-annexes-ocr) and was not checked road by road here.","Art. 32 also gives the municipalities sixty working days (twenty for later changes of the list) to advise on the list of municipal roads, failing which their advice is deemed favourable; that procedure binds the Government and the municipalities, not the applicant, and is not covered here. Where the hypercoordination zones lie is not stated in this record.","Transitional: art. 93, § 1 keeps the rules of the ordinance of 3 July 2008 for the content of files that received an acknowledgement of a complete file under art. 36 of that ordinance; such files date from before 1 October 2019. The Justel lists of implementing decrees name special-powers decrees 2020/034 and 2020/048 of the Brussels Government on an exceptional regime for execution permits (2020); they are not archived and their effect and duration are unknown.","Context: an execution permit is required for any worksite on the public road unless urgent necessity is reasoned in the execution declaration or the Government exempted the worksite (art. 11; lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded). The steps of the permit procedure are in lk-582adf48-2868-4479-8889-d0ddd9e9845c (acknowledgement, art. 31), lk-8aea765c-fc7d-472a-a8ac-382f32afd595 (Commission referral scope, art. 32), lk-1d94110c-0f79-47c7-980f-bef50c984c5c (road manager's proposal, art. 33), lk-ef39a076-254d-4aa7-875f-ca1915f10af8 (Commission advice period, arts. 34-35), lk-3952a88c-5694-4e8d-ad71-0283ff75b183 (decision periods, art. 36, § 1) and lk-d8636ea6-6919-4084-b3a7-5b48d42a0c93 (silence, art. 36, § 2).","Art. 32 is the scope article ('Toepassingsgebied') of subsection 2 on the Commission's advice; the proposal period of art. 33 and the advice period of arts. 34-35 apply only to applications referred under it.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-fz-fix): split from lk-f86f7b55-8b74-403b-a413-75b8c1f41f1f after blind final review run-lr5-opus-w21-r3-fa (f1 MAJOR, ATOMICITY) found that record joined the referral scope (art. 32), the road manager's proposal duty (art. 33) and the Commission's advice duty (arts. 34-35) with different actors and consequences; the other review (run-lr5-opus-w21-r3-fb) accepted the compound. This record holds art. 32 with decree arts. 20 and 21; the decree art. 20 conditions are now stated in full (art. 38, § 1, first paragraph, and § 2 re-read); quotations re-checked in the archived texts.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-fw-fix): after blind final reviews run-lr5-opus-w21-r4-fa (f1 MAJOR) and -fb (f1 MINOR) the gloss of decree art. 20, 2° no longer reads 'a bypass corridor or diversion': art. 20, 2° refers to art. 38, § 1, first paragraph (bypass corridor meeting annex 4, title III; quoted as e15) and § 2, not to the diversion fallback of art. 38, § 1, third paragraph, so a worksite that only diverts active users does not meet the exemption condition (re-read in the archived decree). A DEPENDS_ON edge to lk-d5e7414b (decree art. 20) now links the restated exemption (f2 of both reviews).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-f86f7b55-8b74-403b-a413-75b8c1f41f1f","evidenceIds":["e1"],"note":"Atomic successor holding art. 32 (Commission referral scope and the Government exemption)."},{"type":"DEPENDS_ON","target":"lk-d5e7414b-f491-4da3-b8a9-2c336aa4b0f4","evidenceIds":["e9","e13"],"note":"The exception restates the conditions of decree art. 20 (exemption from the Commission's advice), which lk-d5e7414b holds; the two records must stay in step."}]}
```

## lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0

- inputSha256: `d3a87151c4c975dffed52b86e83f43728d08137ba205c37850bc58d9a7d45fb6`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-c3c60b9aabb1c152eaa64e1c (context), brussels-road-works-implementing-decree-2019-04-04/p-657425483305795fa8dcb986 (cited), brussels-road-works-implementing-decree-2019-04-04/p-cdc55ee8012da0243efcc159 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context), brussels-roadworks-decree-2019-gazette-annexes/p-a96fc111150d2f862d311cd0 (context), brussels-roadworks-decree-2019-gazette-annexes/p-5808ddedaacb651a390e9227 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-f9731d3d25c302b95cf23506 (context), brussels-roadworks-decree-2019-gazette-annexes/p-ebb616b0a1c3e50665abd2d9 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-2ff84e32696285717241b7bb (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-7d8a34fd5ad3e97b6db051e5 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0cffdbec3f23f698ee8e3028 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0feb4e2c164e7e1facb1785 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cb3c02aa292529715ed5aeb0 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b16f69443a65b86f904b37fa (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4b4b4352cffcf2d6be29d10a (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-49bf503d2da41f35070c11a9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0","kind":"threshold","title":"Brussels road-works decree of 4 April 2019, art. 39, § 1 (with § 3 and ordinance arts. 53, 54 and 64): unless the execution authorisation or particular execution conditions restrict them, open-air road-works sites other than tunnel and tram-line works run 6:00 to 22:00 continuously for level 1 or 2 sites and programmed sites on class A0 to A2 roads (A3 in hyper-coordination zones), and otherwise for at least 7 h 30 continuously between 7:00 and 19:00 (institutional impétrants) or 6:00 and 22:00 (non-institutional impétrants); 24 hours only in an emergency or where the authorisation expressly allows it, or outside the hours with the mayor's exception; not for sites outside Book III of the ordinance","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"§ 1er. Sous réserve des limitations qui peuvent être prévues dans l'autorisation d'exécution de chantier ou dans les conditions particulières d'exécution, les travaux autres que ceux visés aux paragraphes suivants ont lieu :"},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"1° De 6 heures à 22 heures en continu pour :"},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"a) les chantiers de niveau 1 ou 2 au sens de l'article 85 de l'ordonnance;"},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"b) les chantiers programmés exécutés sur les voiries de classe A0 à A2 au sens de l'annexe 1 du présent arrêté;"},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"c) les chantiers programmés exécutés sur les voiries de classe A3 au sens de l'annexe 1 du présent arrêté lorsqu'ils sont situés dans une zone d'hyper-coordination."},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"2° pendant minimum 7h30 en continu entre :"},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"a) 7 heures et 19 heures pour les autres chantiers des impétrants institutionnels;"},{"id":"e8","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"b) 6 heures et 22 heures pour les chantiers des impétrants non-institutionnels."},{"id":"e11","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"§ 3. En dérogation aux paragraphes précédents, un chantier peut exceptionnellement être exécuté 24 heures sur 24 dans l'une des hypothèses suivantes :"},{"id":"e12","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"1° En cas d'urgence;"},{"id":"e13","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-657425483305795fa8dcb986","quote":"2° Lorsque cette autorisation est expressément accordée dans l'autorisation d'exécution de chantier après qu'il y a été expressément constaté que les travaux à exécuter entre 22 heures et 6 heures ne sont pas susceptibles de causer de nuisances sonores et/ou vibratoires."},{"id":"e15","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"1° Dans l'article 39, § 1er, le point 1° et le point 2°, a), entrent en vigueur le 1er décembre 2020;"},{"id":"e16","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"§ 2. Le présent arrêté entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes :"},{"id":"e17","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-5808ddedaacb651a390e9227","quote":"2° gedurende een ononderbroken periode van minstens 7u30 tussen :"},{"id":"e18","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-ebb616b0a1c3e50665abd2d9","quote":"1° In geval van dringende noodzakelijkheid;"},{"id":"e20","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-0cffdbec3f23f698ee8e3028","quote":"Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden."},{"id":"e21","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0feb4e2c164e7e1facb1785","quote":"- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;"},{"id":"e22","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"Bij gebrek aan specificaties in geval van hoogdringendheid, kan de Regering de werfuren vaststellen waarbinnen de werken kunnen en/of moeten plaatsvinden."},{"id":"e23","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"De burgemeester kan een uitzondering toestaan waarbij wordt toegelaten buiten de vastgestelde werfuren te werken met toepassing van § 2."},{"id":"e24","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b4b4352cffcf2d6be29d10a","quote":"- de motieven op te geven die verband houden met de betrokken werf en die aan de grondslag liggen van de uitzonderingsaanvraag ;\n- ter plaatse het besluit van de burgemeester die deze uitzondering toekent, uit te hangen, op een zichtbare en leesbare manier, uiterlijk op de dag van het begin van de toelating en tijdens de duur hiervan."}],"actor":{"text":"The impétrant (verzoeker) of a site on the Brussels public road that falls under Book III of the ordinance of 3 May 2018, that is, not a site exempt both from the execution permit and from particular execution conditions (ordinance art. 53); on a coordinated site, the lead impétrant (ordinance art. 54).","evidenceIds":["e20","e21"]},"action":{"text":"Works other than the tunnel and tram-line works of § 2 take place within the hours of § 1, subject to the limitations that the site-execution authorisation or the particular execution conditions may set. The noisy techniques of § 4 are further restricted (lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2).","evidenceIds":["e1","e22"]},"conditions":[{"text":"6:00 to 22:00 continuously for level 1 or 2 sites (ordinance art. 85), programmed sites on class A0 to A2 roads, and programmed sites on class A3 roads in a hyper-coordination zone.","evidenceIds":["e2","e3","e4","e5"]},{"text":"Other sites: for at least 7 h 30 continuously between 7:00 and 19:00 for the other sites of institutional impétrants, or between 6:00 and 22:00 for the sites of non-institutional impétrants.","evidenceIds":["e6","e7","e8","e17"]}],"exceptions":[{"text":"Art. 39, § 3: by derogation, a site may exceptionally run 24 hours a day in an emergency, or where the execution authorisation expressly allows it after expressly finding that the works between 22:00 and 6:00 are not likely to cause noise or vibration nuisance.","evidenceIds":["e11","e12","e13","e18"]},{"text":"Ordinance art. 64, § 3: the mayor may grant an exception allowing work outside the site hours set under § 2; the impétrant states the site-related reasons for the request and posts the mayor's decision visibly and legibly on site at the latest on the first day of the permission and for its duration.","evidenceIds":["e23","e24"]}],"timing":[{"text":"Art. 49, § 2: the decree enters into force on 1 October 2019, except that in art. 39, § 1, point 1° and point 2°, a), enter into force on 1 December 2020.","evidenceIds":["e16","e15"]}],"quantities":[{"text":"6:00-22:00; minimum 7 h 30 continuous within 7:00-19:00 (institutional) or 6:00-22:00 (non-institutional).","evidenceIds":["e2","e6","e7","e8"]}],"limitations":["Split on 2026-12-16 from lk-693a8863-ce46-49c4-9dde-6b2e21179182 (art. 39, §§ 1 to 4); this successor states § 1 with the § 3 derogation. Tunnel and tram-line works (§ 2): lk-027670f8-8353-4067-81e2-4f9016623cfd. Noisy techniques (§ 4): lk-383a5e77-cdf8-4294-aef8-cb5b97c8b1a2.","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","Scope (ordinance art. 53, Book III): art. 39 sets the site hours that the Government may set under ordinance art. 64, § 2 (Book III, site obligations). Under art. 53, unless stated otherwise, the provisions of Book III do not apply to sites exempt both from the execution permit and from particular execution conditions (exemptions listed in decree arts. 10 and 24); these hours are therefore read as not applying to such sites. Under art. 54, on a coordinated site the Book III duties of the impétrant fall on the lead impétrant, and under art. 55 all impétrants of one site are jointly liable for them.","Decree art. 3, second paragraph, lets the road manager grant derogations from the decree's requirements in the execution authorisation where the road or site lacks the space needed for the movements of all road users, with a fixed priority order (active users, public transport, emergency and waste vehicles, ...); it concerns space for road users and is not read here as a derogation from the hours.","Reading: § 1, 2°, requires a continuous working window of at least 7 h 30 inside the stated span; this reading was not checked against guidance. § 1 names no days of the week; whether weekends are covered must be checked against the ordinance and permit practice. 'Urgence' (Dutch 'dringende noodzakelijkheid') is defined in ordinance art. 2, 14°. 'Impétrant institutionnel' is defined in ordinance art. 2, 8° (authorities, police zones, STIB, Vivaqua, Port, Brussels Environment, Beliris, Infrabel, Citeo, and holders of a legal right to work on the road); a private contractor working for such a body may be on that body's site. Level 1 and 2 sites (ordinance art. 85) and the road classes of annex 1 (image, not read) were not verified. Night work may also need a separate night-work authorisation (decree art. 8, 4°, not in force). Municipal police and noise rules, environmental permits and labour law on working time apply separately and were not read.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes): same wording; the Dutch quotes e17 and e18 come from it.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out. Art. 39 itself is not deferred: it applies from 1 October 2019, its § 1, 1° and 2°, a), from 1 December 2020.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w21-468c-imp): created as a split successor; adds the Book III scope (ordinance art. 53), the lead impétrant on a coordinated site (art. 54) and the mayor's exception (art. 64, § 3), after the blind reviews run-lr5-opus-w21-468c-a and -b.","For Flie: Planning could show these windows for a Brussels road-works site as information; it never prevents a worker from recording hours. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation or falls under Book III, and never blocks a worker on this proposition.","Research proposition, not validated; not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-693a8863-ce46-49c4-9dde-6b2e21179182","evidenceIds":["e1"],"note":"Atomic successor: art. 39, § 1 (general open-air hours), with the § 3 derogation."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-road-works-implementing-decree-2019-04-04 p-c3c60b9aabb1c152eaa64e1c (cited by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde, lk-8aea765c-fc7d-472a-a8ac-382f32afd595, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
Art. 38. Circulation des usagers actifs
§ 1er. Lorsqu'un chantier interrompt un cheminement destiné aux usagers actifs, un couloir de contournement est mis en place, qui répond aux exigences listées à l'annexe 4, titre III, du présent arrêté.
Celles des conditions énoncées à l'annexe 4, titre III, auxquelles le cheminement que le chantier interrompt ne répond pas lui-même ne sont pas applicables dans le cadre du chantier.
Si les caractéristiques de la voirie et/ou du chantier ne permettent pas d'établir un couloir de contournement dans l'emprise du chantier, la circulation est déviée, au moyen de la signalisation routière imposée par le Code de la route :
1° en ce qui concerne les cyclistes, sur la chaussée;
2° en ce qui concerne les autres usagers actifs, sur le trottoir opposé ou, à défaut, sur une autre portion de la voirie.
§ 2. Lorsque le passage des engins de chantier ou la manutention des charges interfère avec la circulation des usagers de la voirie, des signaleurs sont positionnés de part et d'autre de tout endroit présentant un danger de manière à assurer la sécurité de ces usagers.
```

### brussels-road-works-implementing-decree-2019-04-04 p-657425483305795fa8dcb986 (cited by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde, lk-8aea765c-fc7d-472a-a8ac-382f32afd595, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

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

### brussels-road-works-implementing-decree-2019-04-04 p-cdc55ee8012da0243efcc159 (context by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-616d0894-b951-4427-a7a8-71f00b0a54ac, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
Art. 40. Interdiction d'exécution de chantier soumis à autorisation durant la période de fin d'année.
Sauf urgence ou dérogation accordée par l'administrateur dans l'autorisation d'exécution de chantier, un chantier soumis à autorisation ne peut pas se dérouler durant la période de fin d'année fixée par la Commission.
Si, en dehors des exceptions visées à l'alinéa 1er, un chantier n'est pas arrivé à son terme au moment où débute cette période de fin d'année, l'impétrant :
1° interrompt les travaux jusqu'à la fin de la période de fin d'année;
2° pendant la période de fin d'année, se conforme à l'invitation de l'administrateur de soit restaurer provisoirement la viabilité de la voirie, soit limiter autant que possible l'emprise du chantier dans le respect des obligations imposées par l'ordonnance, le présent arrêté et l'autorisation d'exécution de chantier.
```

### brussels-road-works-implementing-decree-2019-04-04 p-dd8a89de1a2e778e114add9f (context by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-2a32c34a-af64-426e-92af-8ec21311048b, lk-6523ef63-427f-469d-b7e9-170350d87712, lk-8aea765c-fc7d-472a-a8ac-382f32afd595, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
Art. 48. Disposition transitoire
Les dossiers de demande d'autorisation d'exécution de chantier qui ont fait l'objet d'un accusé de réception de dossier complet conformément à l'article 36 de l'ordonnance du 3 juillet 2008 relative aux chantiers en voirie sont instruits conformément aux dispositions de l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 30 janvier 2014 relatif à la coordination des chantiers en voirie exécutant le Livre II, Titre 4, CHAPITRE 1er et CHAPITRE 2, section 1re et section 2 de cette ordonnance. Pour le surplus, les dispositions du présent arrêté leur sont applicables.
```

### brussels-road-works-implementing-decree-2019-04-04 p-3545b53a685f09a3a77e9b16 (cited by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-2a32c34a-af64-426e-92af-8ec21311048b, lk-6523ef63-427f-469d-b7e9-170350d87712, lk-8aea765c-fc7d-472a-a8ac-382f32afd595, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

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

### brussels-road-works-implementing-decree-2019-04-04 p-3a510a8eda572446286a27ed (context by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-2a32c34a-af64-426e-92af-8ec21311048b, lk-6523ef63-427f-469d-b7e9-170350d87712, lk-8aea765c-fc7d-472a-a8ac-382f32afd595, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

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

### brussels-roadworks-decree-2019-gazette-annexes p-ebb616b0a1c3e50665abd2d9 (cited by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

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

### brussels-roadworks-decree-2019-gazette-annexes p-2ff84e32696285717241b7bb (context by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
§ 4. Sauf en cas d’urgence, le battage de pieux et de palplanches, le § 4. Behalve in geval van dringende noodzakelijkheid, zijn het heien
concassage de débris et l’utilisation de marteaux-piqueurs ne sont van palen of damwanden, het vergruizen van puin of het gebruik van
autorisés qu’entre 9 heures et 18 heures le dimanche et entre 7 heures et pikhamers niet vergund tenzij tussen 9u en 18u op zondag en tussen 7u
18 heures les autres jours, sauf si l’autorisation d’exécution de chantier en 18u op andere dagen, behalve indien de uitvoeringsvergunning van
autorise expressément des horaires plus larges et qui respectent les de werf specifiek ruimere uren vergunt en die de voorziene begrenzin-
limites prévues aux paragraphes précédents. gen in voorgaande paragrafen respecteert,.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-7d8a34fd5ad3e97b6db051e5 (context by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
Art. 52. Voor de bouwplaatsen die vrijgesteld zijn van bijzondere uitvoeringsvoorwaarden, is geen enkele interventie van de betrokken bestuurder vereist.
De aangever voltooit zijn bouwplaats op dezelfde dag als de dag waarop hij die bouwplaats opstart.
BOEK III. - UITVOERING VAN EEN BOUWPLAATS
TITEL 1. - Algemene bepalingen
Toepassingsgebied
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-0cffdbec3f23f698ee8e3028 (cited by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
Art. 53. Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden.
Terminologie
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-e0feb4e2c164e7e1facb1785 (cited by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
Art. 54. Behoudens andersluidende vermelding :
- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;
- zijn de bepalingen van dit Boek betreffende de bouwplaats, voor de bouwplaatsen die meerdere fasen omvatten, toepasselijk op elk van die fasen.
Aansprakelijkheid van de verzoekers
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-cb3c02aa292529715ed5aeb0 (context by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

```text
Art. 55. Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats zijn solidair aansprakelijk voor de uitvoering van de verplichtingen zoals bedoeld in dit Boek.
TITEL 2. - Bouwplaatsverplichtingen
HOOFDSTUK 1. - Vóór het begin van de bouwplaats
Afdeling 1. - Actieve informatie
Informatie van de overheden
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-b16f69443a65b86f904b37fa (context by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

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

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-4b4b4352cffcf2d6be29d10a (cited by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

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

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-49bf503d2da41f35070c11a9 (context by lk-027670f8-8353-4067-81e2-4f9016623cfd, lk-f555abba-ca32-4a0a-9e01-c9c47bf2a2b0)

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

### brussels-road-works-implementing-decree-2019-04-04 p-cefe9d6c4cc1271f2fb9b163 (context by lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde, lk-53adc056-bb38-41ee-86c1-a222d40f61fc)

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

### brussels-road-works-implementing-decree-2019-04-04 p-baf1bb067ede9ae91a286b66 (cited by lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde, lk-53adc056-bb38-41ee-86c1-a222d40f61fc)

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

### brussels-road-works-implementing-decree-2019-04-04 p-85751883cfbf07f6cb100a2b (cited by lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde, lk-53adc056-bb38-41ee-86c1-a222d40f61fc)

```text
Le placement d'éléments de comptage lorsqu'ils nécessitent au maximum 10 minutes d'intervention.
TITRE 2. - L'HYPER-COORDINATION
```

### brussels-road-works-implementing-decree-2019-04-04 p-29bb94a4656a6e71b33425b4 (context by lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde, lk-8aea765c-fc7d-472a-a8ac-382f32afd595)

```text
Art. 37. Clôture du chantier
§ 1er. L'emprise du chantier est isolée, en permanence, des espaces réservés à la circulation des usagers de la voirie.
Cet isolement est effectué par des barrières de clôture conformes aux exigences listées à l'annexe 4, titre I, du présent arrêté.
§ 2. Sous réserve de ce que prévoient l'ordonnance et le présent arrêté ou de ce qu'impose une autre disposition légale ou réglementaire, aucun affichage, de quelque nature que ce soit, n'est autorisé sur la clôture d'un chantier.
§ 3. Il peut être dérogé à l'interdiction énoncée au § 2 aux conditions suivantes :
1° La dérogation vise à utiliser les clôtures :
a) Comme dispositif d'information pouvant concerner le chantier et les objectifs poursuivis par celui-ci;
b) Comme dispositif d'information pouvant concerner l'accessibilité au sein et aux alentours de l'emprise du chantier;
c) Comme support pour des oeuvres d'art ou des reproductions d'oeuvres d'art;
2° Les dispositifs mentionnés au 1° sont :
a) Majoritairement composés de matériaux recyclés;
b) Gérés afin d'être revalorisés après utilisation (réutilisation, recyclage, ...) ;
3° La publicité commerciale est interdite;
4° Les clôtures dérogatoires ne peuvent pas :
a) S'écarter des exigences de l'annexe 4, titre I, relatives à la dimension des clôtures, à leur rigidité ou aux dimensions des logos;
b) Mettre en péril la lisibilité de la situation en voirie;
c) Causer un problème avec le contraste, la réflexion de la lumière, l'usage des couleurs des dispositifs dérogatoires dans le contexte urbain;
d) Mettre en péril la sécurité des usagers de la voirie;
e) Entraîner des nuisances complémentaires de quelque ordre que ce soit (sonores, vibratoires, etc.).
§ 4. Si toutes les conditions visées au § 3 ne sont pas remplies, l'administrateur peut exiger la remise en conformité sans délai à l'ensemble des exigences de l'annexe 4, titre I.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-6c4b405c4040499ddbc00aee (context by lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde, lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e, lk-2a32c34a-af64-426e-92af-8ec21311048b, lk-418079a9-d9db-4ef5-a172-5789419c84a5)

```text
Artikel 1. Deze ordonnantie regelt een aangelegenheid als bedoeld in artikel 39 van de Grondwet.
Ze beoogt meer in bijzonderheid de gedeeltelijke omzetting van de Richtlijn 2014/61/EU van het Europees Parlement en de Raad van 15 mei 2014 inzake maatregelen ter verlaging van de kosten van de aanleg van elektronische communicatienetwerken met hoge snelheid.
Definities
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-b51de4c08855bebdeffe11ad (cited by lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde, lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e, lk-2a32c34a-af64-426e-92af-8ec21311048b, lk-418079a9-d9db-4ef5-a172-5789419c84a5, lk-53adc056-bb38-41ee-86c1-a222d40f61fc, lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32, lk-8aea765c-fc7d-472a-a8ac-382f32afd595)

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

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-5d800fe704f720602f9ff44a (cited by lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde, lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e, lk-2a32c34a-af64-426e-92af-8ec21311048b, lk-418079a9-d9db-4ef5-a172-5789419c84a5, lk-53adc056-bb38-41ee-86c1-a222d40f61fc, lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32, lk-8aea765c-fc7d-472a-a8ac-382f32afd595)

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

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-63bd9d1523fbc46c063470d3 (context by lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde, lk-53adc056-bb38-41ee-86c1-a222d40f61fc, lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32, lk-8aea765c-fc7d-472a-a8ac-382f32afd595)

```text
16° Leefbaarheid van de openbare weg : de geschiktheid van de openbare weg om alle functies voor de weggebruikers te verzekeren ;
17° Openbare weg : de openbare verkeersweg te land en de aanhorigheden en bovengrondse en ondergrondse ruimtes ;
18° Werkzone : de oppervlakte van de openbare weg, voorgesteld door een convexe polygoon, waarvan de leefbaarheid aangetast wordt of moet worden wegens de directe behoeftes van de uitvoering van de bouwplaats.
TITEL 2. - Algemene beginselen
Onafhankelijkheid
```

### brussels-roadworks-decree-2019-gazette-annexes p-ba8bc2d8ed5b3178917b3acc (context by lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde)

```text
Art. 10. Dispense d’autorisation de chantier Art. 10. Vrijstelling van uitvoeringsvergunning
```

### brussels-roadworks-decree-2019-gazette-annexes p-60be872c9e76563170ff6942 (cited by lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde)

```text
§ 1er. Sont dispensés d’autorisation de chantier les chantiers qui § 1. Zijn vrijgesteld van uitvoeringsvergunning, de bouwplaatsen die
répondent à toutes les conditions suivantes : aan al de volgende omstandigheden voldoen:
1° Présenter une emprise de 300 m_ maximum et entièrement située 1° Een terrein van maximaal 300 m_ beslaan en volledig gelegen zijn
en dehors de la chaussée et de la piste cyclable; naast de rijbaan en het fietspad;
2° Respecter les exigences énoncées à l’article 38, § 1er, alinéa 1er, 2° Naleven van de eisen van artikel 38, § 1, lid 1, en § 2;
et § 2;
3° Si la circulation des usagers actifs doit être ponctuellement 3° Indien het verkeer van de actieve gebruikers af en toe onderbroken
interrompue, prévoir au moins deux signaleurs en charge de signaler et moet worden, minstens twee signaalgevers voorzien die seingeven en
de faire respecter ces interruptions; deze onderbrekingen doen naleven;
4° Ne pas affecter les arrêts des lignes de transports en commun; 4° De stopplaatsen van de openbaarvervoerlijnen niet beïnvloeden;
5° Durer au maximum : 5° Een maximale duur hebben van:
a. pour les travaux hors sol : 60 jours ouvrables; a. voor bovengrondse werken: 60 werkdagen;
b. pour les travaux en sous-sol : 30 jours ouvrables; b. voor ondergrondse werken: 30 werkdagen;
6° Maintenir : 6° Onderhouden van:
a. les accès existants aux propriétés riveraines; a. de bestaande toegangen naar de aanliggende eigendommen;
b. le fonctionnement des dispositifs de régulation de la circulation; b. de werking van de verkeersregelings-inrichtingen;
7° Assurer le repavage ou, plus généralement, remettre le revêtement 7° Zorgen voor de heraanleg of, meer in het algemeen, het terug in de
dans son état préalable au chantier, dans les cinq jours ouvrables de la staat van voor de bouwplaats brengen van de bestrating, binnen de vijf
fin des travaux ayant nécessité la réalisation du chantier à la condition werkdagen van het einde van de werken voor de uitvoering van de
que, dans l’intervalle, la viabilité de la zone concernée soit provisoire- bouwplaats op voorwaarde dat, binnen dit interval, de leefbaarheid
```

### brussels-roadworks-decree-2019-gazette-annexes p-fa223eb61b84b64f4d6b206a (context by lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde, lk-53adc056-bb38-41ee-86c1-a222d40f61fc)

```text
ment rétablie; van de desbetreffende zone tijdelijk werd hersteld;
8° Présenter une emprise dans laquelle, au plus tard dix jours 8° Een terrein beslaan waarin, uiterlijk tien werkdagen voor de
ouvrables avant le démarrage prévu pour le chantier visé au présent voorziene opstarting van de bouwplaats zoals bedoeld in deze
paragraphe, il n’y a pas déjà un autre chantier qui, pour la même paragraaf, er nog geen andere bouwplaats is die, voor dezelfde
période d’exécution, fait l’objet d’une coordination en cours, d’une uitvoeringsperiode, het voorwerp uitmaakt van een lopende coördina-
demande d’autorisation ou d’une déclaration introduite, ou d’une tie, van een vergunningsaanvraag of een ingediende verklaring of een
autorisation délivrée; afgeleverde vergunning;
9° Ne pas avoir déjà bénéficié de la dispense d’autorisation. 9° Niet al genoten hebben van de vrijstelling van vergunning.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2685dba3ebb3079dbf1ff40a (context by lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde, lk-53adc056-bb38-41ee-86c1-a222d40f61fc)

```text
Art. 10. § 1. De terbeschikkingstelling van het informaticasysteem geeft recht op de inning, ten bate van het Gewest, van een jaarlijkse variabele heffing, ten laste van de institutionele verzoekers.
Zijn vrijgesteld van deze heffing, de verzoekers waarvan het budget deel uitmaakt van het budget van het Brussels Hoofdstedelijk Gewest of van het budget van een van de gemeenten van het Gewest.
§ 2. De heffing dient om de jaarlijkse kosten te dekken in verband met :
1° het onderhoud ;
2° kleine wijzigingen ;
3° het technisch beheer ;
4° de bijstand ;
5° de beveiliging.
De Regering legt het bedrag van de heffing en de modaliteiten vast. Ze bepaalt ook de betalingswijze en -termijn.
BOEK II. - VERPLICHTINGEN VOORAFGAAND AAN DE UITVOERING VAN EEN BOUWPLAATS
TITEL 1. - Algemene bepalingen
Principe
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-4b39e28126627cbeb5b30fe7 (cited by lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde, lk-53adc056-bb38-41ee-86c1-a222d40f61fc)

```text
Art. 11. § 1. Behoudens in de in § 2 bedoelde hypothesen, mag niemand een bouwplaats uitvoeren zonder uitvoeringsvergunning.
§ 2. Een uitvoeringsvergunning is niet vereist :
1° in geval van dringende noodzakelijkheid die naar behoren is gemotiveerd in de uitvoeringsaangifte van de bouwplaats bedoeld in Titel 5, hoofdstuk 3 ;
2° voor de bouwplaatsen die de Regering heeft vrijgesteld van deze verplichting omwille van hun minieme belang of het gebrek aan relevantie van deze vereiste voor de betrokken bouwplaats.
§ 3. De beheerders van kabels, buizen en leidingen, in de zin van de ordonnantie van 26 juli 2013 betreffende de toegang tot en de uitwisseling van informatie over de ondergrondse kabels, buizen en leidingen, contacteren elkaar vóór elke uitvoering van werken teneinde na te gaan of, in de voor de werken geplande zone, de toegang tot de fysieke aanwezige infrastructuur, volgens nadere door de beheerder in kwestie vastgestelde billijke en redelijke re-gels en voorwaarden, met inbegrip van de hoogte van de prijs, technisch mogelijk of pertinent is en economisch redelijk.
Elke weigering van toegang is gebaseerd op objectieve, transparante en proportionele criteria, zoals inzonderheid de technische capaciteit van de infrastructuur in kwestie, de beschikbare ruimte, overwegingen inzake veiligheid en volksgezondheid, de integriteit en de veiligheid van het netwerk, het gevaar voor ernstige interferenties.
Elke beheerder van kabels, buizen en leidingen kan het orgaan voor de geschillenregeling, opgericht bij het samenwerkingsakkoord tussen de federale Staat, de Gemeenschappen en Gewesten in het kader van de omzetting van de richtlijn 2014/61/EU, inschakelen.
Onder fysieke infrastructuur in de zin van het eerste lid, wordt verstaan : elk onderdeel van een netwerk dat bestemd is voor andere onderdelen van een netwerk zonder zelf een actief onderdeel van dat netwerk te worden, zoals buizen, masten, sleuven, putten voor het trekken van kabels, kijkkamers, mangaten, kasten, gebouwen of toegangen tot gebouwen, installaties verbonden met antennes, torens en palen.
TITEL 2. - De hypercoördinatie
Planningsverplichting
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-d2e208f2c7bdf76ec888fb17 (context by lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde, lk-53adc056-bb38-41ee-86c1-a222d40f61fc)

```text
Art. 12. § 1. Onder voorbehoud van § 2, kondigen de institutionele verzoekers hun prioritaire doelstellingen aan in het kader van een vijfjarenplanning.
§ 2. De planningsverplichting heeft geen betrekking op de bouwplaatsen van de institutionele verzoekers voor activiteiten die deze verzoekers uitoefenen in een sector met vrije concurrentie, of activiteiten die onder de nationale defensie of de binnenlandse veiligheid vallen.
De Regering mag andere bouwplaatsen van institutionele verzoekers vrijstellen van de planningsverplichting omwille van hun miniem belang of omwille van het gebrek aan relevantie van deze vereiste voor de betrokken bouwplaats.
Planningsperiode
```

### brussels-road-works-implementing-decree-2019-04-04 p-3b3602920b688da56e608d10 (context by lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde)

```text
Texte
LIVRE IER. - DISPOSITIONS GENERALES
TITRE 1er. - DEFINITIONS
```

### brussels-road-works-implementing-decree-2019-04-04 p-be34825de552b81831c9c5c6 (cited by lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde)

```text
Article 1er. Définitions
§ 1er. Complémentairement aux définitions de l'article 2 de l'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique, pour l'application du présent arrêté, on entend par :
1° Abords (immédiats) de l'emprise du chantier : l'espace de la voirie situé en dehors de l'emprise du chantier, sur une largeur de quatre mètres à partir de la clôture;
2° Chaussée : la partie de la voirie qui est aménagée pour la circulation des véhicules en général;
3° Dépendances de la voirie : les éléments de la voirie nécessaires à son intégrité, à sa viabilité et à la sécurité des usagers, tels que, notamment, la signalisation routière (signaux lumineux de circulation, signaux routiers et marques routières), le balisage routier (en ce compris les balises des itinéraires cyclistes et pédestres), les fossés et les talus, les murs de soutènement, les filets d'eau, les rigoles, les avaloirs et les canalisations destinés au seul écoulement des eaux de ruissellement de la chaussée jusqu'à l'égout, les plantations, les dispositifs de sécurité (glissières de sécurité, postes de secours), les dispositifs antibruit, les dispositifs d'éclairage public, l'infrastructure des ouvrages d'art faisant partie de la voirie (telle que les piliers d'un pont ou d'un viaduc ou les parois d'un tunnel)...;
4° Heures de pointe : pour chaque voirie de classe A0 à A3, plages horaires reprises par la Direction Coordination des Chantiers de Bruxelles Mobilité dans le système informatique comme étant habituellement celles au cours desquelles la chaussée atteint sa capacité maximale d'utilisation. En cas de modification des heures de pointes par la Direction Coordination des Chantiers de Bruxelles Mobilité, les nouvelles heures de pointes sont d'application trois mois après leur validation dans le système informatique.
A titre subsidiaire, les heures de pointes applicables sont les suivantes;
a) En voirie de classe A0 et A1 : de 7h à 9h30 et de 15h à 19h du lundi au jeudi et de 7h à 9h30 et de 14h30 à 19h le vendredi;
b) En voirie de classe A2 et A3 : de 7h à 9h30 et de 16h à 18h30 du lundi au vendredi.
5° Mobilier urbain : l'ensemble des objets ou des dispositifs installés en voirie, appartenant à des personnes de droit public et liés à un service offert aux usagers, tels que, notamment : le mobilier de repos (bancs, banquettes, sièges, tables), les objets contribuant à la propreté de la ville (poubelles, corbeilles, sanitaires publics), les matériels d'information et de communication (plaques de rues, affichage d'informations régionales, communales ou culturelles, tables d'orientation), les jeux pour enfants, les objets utiles à la circulation des véhicules ou à la limitation de celle-ci (potelets, barrières, bornes, horodateurs, range-vélos), les grilles, tuteurs et corsets d'arbres, les abris destinés aux usagers des transports en commun...;
6° Ordonnance : l'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique;
7° Phases d'un chantier : toutes les séquences des travaux pouvant, dans l'intérêt de la viabilité de la voirie, être isolées tant dans l'espace que dans le temps et qui, ensemble, constituent une suite ordonnée ayant pour but la réalisation du chantier;
8° PMR : personnes à mobilité réduite;
9° Raccordement : chantier créant une nouvelle connexion au réseau existant d'un impétrant institutionnel;
Reprise de branchement : chantier remplaçant une connexion existante au réseau existant d'un impétrant institutionnel.
§ 2. Les différentes classes de voirie dont le présent arrêté fait usage sont définies à l'annexe 1ère.
TITRE 2. - PRINCIPES GENERAUX
```

### brussels-road-works-implementing-decree-2019-04-04 p-c44ba7ecb023e84fdf00ac30 (context by lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde)

```text
Art. 2. Habilitation
Les missions d'administrateur qui incombent à la Région de Bruxelles-Capitale sont exercées par la Direction Coordination des Chantiers de Bruxelles Mobilité.
```

### brussels-road-works-implementing-decree-2019-04-04 p-040749da36fb7d940c0050d3 (context by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e, lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32)

```text
Art. 25. Obligation générale de sécurité et de praticabilité
Les impétrants se conforment aux obligations que leur impose le présent Livre en assurant, en toutes circonstances, la sécurité des usagers et des riverains de la voirie.
En outre, les impétrants placent toute la signalisation et tous les panneaux d'information de manière à ne pas gêner les usagers et les riverains de la voirie ou, à tout le moins, à limiter autant que possible la gêne occasionnée.
TITRE 2. - OBLIGATIONS DE CHANTIER
CHAPITRE 1er. . - Avant le début du chantier
Section 1ère. - Information active
```

### brussels-road-works-implementing-decree-2019-04-04 p-8e30988cd35e99dc0de78b63 (cited by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e)

```text
Art. 26. Information des autorités - responsable du chantier
§ 1er. Pour tous les chantiers, une personne physique chargée de représenter l'impétrant ou les impétrants doit être désignée comme responsable du chantier au plus tard dans l'avis de démarrage de chantier.
Tout avis de démarrage de chantier renseigne le nom, l'adresse, le numéro de téléphone et l'adresse courriel du responsable du chantier.
§ 2. En cas de danger pour les usagers de la voirie, l'impétrant, par l'intermédiaire du responsable du chantier, se conforme, dans le quart d'heure où il est fait appel à ce dernier, aux obligations qui lui incombent en vertu de l'ordonnance et du présent arrêté.
```

### brussels-road-works-implementing-decree-2019-04-04 p-164e0e36f17cf03645e38fc8 (context by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e)

```text
Art. 27. Information des usagers et des riverains - Panneaux d'affichage
L'impétrant met en place, dans le délai prévu à l'article 57, alinéa 2, de l'ordonnance, les panneaux d'affichage imposés dans le cadre du chantier conformément à l'annexe 5 du présent arrêté.
```

### brussels-roadworks-decree-2019-gazette-annexes p-f873e140c1824a1ac779e8f9 (context by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e)

```text
Art. 26. Information des autorités – responsable du chantier Art. 26. Informatie aan de overheden – verantwoordelijke voor de
werken
```

### brussels-roadworks-decree-2019-gazette-annexes p-23f7e91796f2c00b1673cce3 (cited by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e)

```text
§ 1er. Pour tous les chantiers, une personne physique chargée de § 1. Voor alle bouwplaatsen moet uiterlijk in het bericht van
représenter l’impétrant ou les impétrants doit être désignée comme opstarting van de bouwplaats een natuurlijke persoon die de verzoe-
responsable du chantier au plus tard dans l’avis de démarrage de ker(s) vertegenwoordigt worden aangesteld als verantwoordelijke voor
chantier. de werken.
Tout avis de démarrage de chantier renseigne le nom, l’adresse, le In elk bericht van opstarting van de bouwplaats worden de naam, het
numéro de téléphone et l’adresse courriel du responsable du chantier. adres, het telefoonnummer en het e-mailadres van de verantwoorde-
lijke voor de werken vermeld.
```

### brussels-roadworks-decree-2019-gazette-annexes p-54fe590d714fdbcfb0eb5fb5 (cited by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e)

```text
§ 2. En cas de danger pour les usagers de la voirie, l’impétrant, par § 2. In geval van gevaar voor de weggebruikers zal de verzoeker via
l’intermédiaire du responsable du chantier, se conforme, dans le quart de verantwoordelijke voor de werken binnen het kwartier nadat deze
d’heure où il est fait appel à ce dernier, aux obligations qui lui laatste werd ingeroepen, voldoen aan zijn verplichtingen uit hoofde
incombent en vertu de l’ordonnance et du présent arrêté. van de ordonnantie en dit besluit.
```

### brussels-roadworks-decree-2019-gazette-annexes p-2a973bc7be88099374f71ada (context by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e)

```text
Art. 27. Information des usagers et des riverains – Panneaux Art. 27. Informatie aan weggebruikers en omwonenden – informa-
d’affichage tieborden
L’impétrant met en place, dans le délai prévu à l’article 57, alinéa 2, De verzoeker brengt binnen de in artikel 57, lid 2 van de ordonnantie
de l’ordonnance, les panneaux d’affichage imposés dans le cadre du voorziene termijn de informatieborden aan die zijn opgelegd in het
chantier conformément à l’annexe 5 du présent arrêté. kader van de bouwplaats overeenkomstig bijlage 5 van dit besluit.
```

### brussels-road-works-implementing-decree-2019-04-04 p-0ade4ca35bbc08626fb060eb (cited by lk-2a32c34a-af64-426e-92af-8ec21311048b, lk-418079a9-d9db-4ef5-a172-5789419c84a5)

```text
Art. 15. Contenu du document de programmation
Le contenu du document de programmation est identique à celui du document de planification.
TITRE 4. - LA COORDINATION DES CHANTIERS
CHAPITRE 1er. . - Généralités
```

### brussels-road-works-implementing-decree-2019-04-04 p-65a64b3f7d1091881cc476e7 (cited by lk-2a32c34a-af64-426e-92af-8ec21311048b)

```text
Art. 16. Dispense de coordination
§ 1er. Sont dispensés de coordination les chantiers qui répondent aux conditions suivantes :
1° Les chantiers, autres que les raccordements et les reprises de branchement :
a) dont l'emprise se situe entre deux carrefours et n'excède pas :
- 1.500 m2 pour les voiries de classes A3 et A4;
- 500 m2 pour les voiries de classes A1 et A2;
b) qui sont exécutés en :
- 20 jours ouvrables maximum pour les voiries de classes A3 et A4;
- 10 jours ouvrables maximum pour les voiries de classes A1 et A2;
2° Les chantiers de raccordement et de reprise de branchement, aux conditions suivantes :
a) Les interventions des différents impétrants impliqués se suivent sans interruption;
b) L'ensemble des interventions des différents impétrants concernés sont exécutées en 20 jours ouvrables maximum;
c) Le client concerné a demandé simultanément les divers raccordements ou les diverses reprises de branchement qu'il souhaite et la preuve de cette demande simultanée doit être chargée dans Osiris;
d) La signalisation du chantier est assurée de manière continue;
e) L'emprise du chantier :
- n'excède pas 600 m2;
- englobe l'axe perpendiculaire au trottoir tracé à l'endroit où le raccordement ou la reprise de branchement croise l'alignement;
- est entièrement située en dehors de la chaussée et de la piste cyclable, lorsqu'elle concerne une voirie de classe A0 à A2;
3° Les chantiers souterrains qui, en surface, répondent aux conditions suivantes :
a) Ne pas avoir d'emprise en chaussée ou, dans le cas contraire, maintenir le nombre de bandes de circulation et, le cas échéant, l'espace de circulation réservé aux véhicules de transport en commun;
```

### brussels-road-works-implementing-decree-2019-04-04 p-3a533b8fc308af213deb3e43 (cited by lk-2a32c34a-af64-426e-92af-8ec21311048b)

```text
b) Respecter les exigences énoncées à l'article 38, § 1er, alinéa 1er, et § 2.
§ 2. Sont dispensés de coordination les chantiers composés d'un ensemble de zones d'emprise non contiguës :
1° Réparties dans un périmètre de maximum 5 km2;
2° Couvrant chacune une surface de maximum 25 mètres de longueur sur 3 mètres de largeur;
3° Respecter les exigences énoncées à l'article 38, § 1er, alinéa 1er, et § 2;
4° Qui sont exécutées chacune en 1 jour ouvrable maximum.
§ 3. Sont dispensés de coordination les types de chantiers suivants :
1° Les chantiers de réasphaltage de la couche d'usure de la voirie;
2° Les chantiers mobiles;
3° Les chantiers de marquage de la voirie.
CHAPITRE 2. - La procédure de coordination
Section 1ère. - L'appel à coordination
```

### brussels-road-works-implementing-decree-2019-04-04 p-7265e44b71028449fac076cf (context by lk-2a32c34a-af64-426e-92af-8ec21311048b)

```text
Art. 17. Contenu de l'appel à coordination
L'appel à coordination précise :
1° La nature du chantier;
2° Les limites de l'emprise du chantier envisagée;
3° La période d'exécution envisagée;
4° La durée estimée du chantier;
La date de lancement de l'appel à coordination et la date-limite jusqu'à laquelle il peut y être répondu.
Section 2. - L'élaboration du rapport de coordination
```

### brussels-road-works-implementing-decree-2019-04-04 p-693bace06edd06251c7763d4 (cited by lk-2a32c34a-af64-426e-92af-8ec21311048b, lk-418079a9-d9db-4ef5-a172-5789419c84a5)

```text
Art. 14. Dispense de programmation
Sont dispensés de programmation les chantiers suivants :
1° Les chantiers qui ne sont pas soumis à l'obligation de coordination;
2° Les chantiers :
a) dont l'emprise se situe entre deux carrefours et n'excède pas :
- 300 m2 pour les voiries de classe A0
- 2.500m2 pour les autres classes de voiries ;
b) qui sont exécutés en 30 jours ouvrables maximum;
3° Les chantiers mobiles.
```

### brussels-roadworks-decree-2019-gazette-annexes p-fcae022266fdf3608d1215da (context by lk-2a32c34a-af64-426e-92af-8ec21311048b)

```text
spécialement son article 6, § 1er, X, alinéa 1er, 2°bis; instellingen, inzonderheid op artikel 6, § 1, X, eerste lid, 2°bis;
Vu la loi spéciale du 12 janvier 1989 relative aux institutions Gelet op de bijzondere wet van 12 januari 1989 betreffende de
bruxelloises, spécialement son article 4, al. 1er; Brusselse instellingen, inzonderheid op artikel 4, eerste lid;
Vu l’ordonnance du 3 mai 2018 relative aux chantiers en voirie Gelet op de ordonnantie van 3 mei 2018 betreffende de bouwplaatsen
publique; op de openbare weg;
Vu la demande d’avis, dans un délai de 30 jours, adressée au Conseil Gelet op de adviesaanvraag binnen 30 dagen, die op 4 maart 2019 bij
d’Etat le 4 mars 2019 en application de l’article 84, § 1er, alinéa 1er, 2°, de Raad van State is ingediend, met toepassing van artikel 84, § 1,
des lois sur le Conseil d’Etat coordonnées le 12 janvier 1973; eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op
12 januari 1973;
Vu l’absence de communication de l’avis dans ce délai; Gelet op het ontbreken van communicatie van het advies binnen die
termijn;
Vu l’avis du Conseil d’Etat référencé sous le numéro 65.598/4, qui Gelet op het advies met als rolnummer 65.598/4 van de Raad van
confirme que la demande d’avis a été rayée du rôle le 3 avril 2019; State, waarin bevestigd wordt dat de aanvraag om advies op 3 april 2019
van de rol werd afgevoerd;
MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD 41247
Vu le rapport d’évaluation sur l’égalité des chances, appelé « test Gelet op het evaluatieverslag over de gelijkheid van kansen, de
d’égalité des chances », requis par l’article 2, § 1er, de l’ordonnance du ’gelijkekansentest’ genaamd, die vereist wordt door artikel 2, § 1 van de
4 octobre 2018 tendant à l’introduction du test d’égalité des chances et ordonnantie van 4 oktober 2018 tot invoering van de gelijkekansentest,
par l’article 1er, §1er, de l’arrêté du 22 novembre 2018 portant exécution en door artikel 1, § 1 van het besluit van 22 november 2018 tot
de cette ordonnance, rédigé le 21 janvier 2019; uitvoering van deze ordonnantie, opgesteld op 21 januari 2019;
```

### brussels-roadworks-decree-2019-gazette-annexes p-7d04385822a329cf345d2e5c (cited by lk-2a32c34a-af64-426e-92af-8ec21311048b)

```text
Vu les discussions en Commission de coordination des chantiers sur Gelet op de bespreking in Coördinatiecommissie van de Bouwplaat-
l’avant-projet du présent arrêté, qui ont permis de dégager un sen over het voorontwerp van dit besluit, waardoor tussen alle leden
consensus entre tous les membres de la Commission sur le texte de van de Commissie een consensus kon worden bereikt over de tekst van
l’arrêté, moyennant la précision, concernant l’article 16 (relatif à la het besluit, onder voorbehoud van de verduidelijking, met betrekking
dispense de l’obligation de coordination des chantiers dans le cadre de tot artikel 16 (betreffende de vrijstelling van de verplichting tot
travaux de raccordement ou de reprise de branchement), que rien coördinatie van bouwplaatsen in het kader van aansluitings- of
n’interdit, lorsqu’il faut intervenir sur deux voiries, de le faire soit dans heraansluitingswerkzaamheden), dat niets een verbod inhoudt, wan-
le cadre d’un dossier/chantier unique, comportant deux emprises, soit neer een interventie nodig is op twee wegen, om dit te doen hetzij in het
dans le cadre de deux dossiers/chantiers distincts; kader van één enkel dossier/bouwplaats, bestaande uit twee terreinen,
hetzij in het kader van twee aparte dossiers/bouwplaatsen;
Sur la proposition du Ministre en charge de la Mobilité; Op de voordracht van de Minister bevoegd voor Mobiliteit;
Après délibération, Na beraadslaging,
Arrête : Besluit :
LIVRE IER. — DISPOSITIONS GÉNÉRALES BOEK I. — ALGEMENE BEPALINGEN
TITRE 1er. — DEFINITIONS TITEL 1. — DEFINITIES
er
```

### brussels-roadworks-decree-2019-gazette-annexes p-0c1352c90ec8c84f4514fdfb (context by lk-2a32c34a-af64-426e-92af-8ec21311048b)

```text
Article 1 . Définitions Artikel 1. Definities
```

### brussels-roadworks-decree-2019-gazette-annexes p-beafe62fae2db23c669c0630 (context by lk-2a32c34a-af64-426e-92af-8ec21311048b)

```text
Art. 16. Dispense de coordination Art. 16. Coördinatievrijstelling
er
```

### brussels-roadworks-decree-2019-gazette-annexes p-18db303edab280e184312711 (cited by lk-2a32c34a-af64-426e-92af-8ec21311048b)

```text
§ 1 . Sont dispensés de coordination les chantiers qui répondent aux § 1. De bouwplaatsen die aan de volgende voorwaarden voldoen zijn
conditions suivantes : vrijgesteld van coördinatie:
1° Les chantiers, autres que les raccordements et les reprises de 1° De bouwplaatsen, naast aansluitingen en heraansluitingen:
branchement :
a) dont l’emprise se situe entre deux carrefours et n’excède pas : a) waarvan het terrein zich tussen twee kruispunten bevindt en
niet meer dan:
- 1.500 m_ pour les voiries de classes A3 et A4; - 1.500 m_ bedraagt voor openbare wegen van soort A3 en A4;
- 500 m_ pour les voiries de classes A1 et A2; - 500 m_ bedraagt voor openbare wegen van soort A1 en A2;
b) qui sont exécutés en : b) die worden uitgevoerd binnen:
- 20 jours ouvrables maximum pour les voiries de classes A3 - maximaal 20 werkdagen voor openbare wegen van soort A3
et A4; en A4;
- 10 jours ouvrables maximum pour les voiries de classes A1 - maximaal 10 werkdagen voor openbare wegen van soort A1
et A2; en A2;
MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD 41253
2° Les chantiers de raccordement et de reprise de branchement, aux 2° De aansluitings- en heraansluitingsbouwplaatsen, onder de vol-
conditions suivantes : gende voorwaarden:
a) Les interventions des différents impétrants impliqués se suivent a) De interventies van de diverse betrokken verzoekers volgen
sans interruption; elkaar zonder onderbreking op;
b) L’ensemble des interventions des différents impétrants concer- b) Alle interventies van de diverse betrokken verzoekers worden
nés sont exécutées en 20 jours ouvrables maximum; binnen maximaal 20 werkdagen uitgevoerd;
```

### brussels-roadworks-decree-2019-gazette-annexes p-ac85e16fe51a8953d2d5efee (context by lk-2a32c34a-af64-426e-92af-8ec21311048b)

```text
c) Le client concerné a demandé simultanément les divers raccor- c) De betrokken klant heeft gelijktijdig verzocht om de verschil-
dements ou les diverses reprises de branchement qu’il souhaite lende aansluitingen of heraansluitingen die hij wenst en het
et la preuve de cette demande simultanée doit être chargée dans bewijs van dit gelijktijdige verzoek moet worden geladen in
Osiris; Osiris ;
d) La signalisation du chantier est assurée de manière continue; d) Voor de signalisatie van de bouwplaats wordt doorlopend
gezorgd;
e) L’emprise du chantier : e) Het terrein van de bouwplaats:
- n’excède pas 600 m_; - is niet groter dan 600 m_;
- englobe l’axe perpendiculaire au trottoir tracé à l’endroit où le - omvat de as die loodrecht staat op het voetpad die is getrokken
raccordement ou la reprise de branchement croise l’alignement; op het punt waar de aansluiting of heraansluiting de uitlijning
kruist;
- est entièrement située en dehors de la chaussée et de la piste - is volledig buiten de rijbaan en het fietspad gelegen, wanneer
cyclable, lorsqu’elle concerne une voirie de classe A0 à A2; het een openbare weg van soort A0 tot A2 betreft;
3° Les chantiers souterrains qui, en surface, répondent aux conditions 3° De ondergrondse bouwplaatsen die, aan het oppervlak, voldoen
suivantes : aan de volgende voorwaarden:
a) Ne pas avoir d’emprise en chaussée ou, dans le cas contraire, a) Geen terrein hebben op de rijbaan of, indien wel, het aantal
maintenir le nombre de bandes de circulation et, le cas échéant, rijstroken behouden alsmede in voorkomend geval de ruimte
l’espace de circulation réservé aux véhicules de transport en voorbehouden aan voertuigen van het openbaar vervoer;
commun;
b) Respecter les exigences énoncées à l’article 38, § 1er, alinéa 1er, b) Naleven van de eisen genoemd in artikel 38, § 1, lid 1, en § 2.
```

### brussels-roadworks-decree-2019-gazette-annexes p-e8a11caa21cb9c810b1c6bef (context by lk-2a32c34a-af64-426e-92af-8ec21311048b)

```text
et § 2.
```

### brussels-roadworks-decree-2019-gazette-annexes p-cabbc3f963cec745660536d4 (cited by lk-2a32c34a-af64-426e-92af-8ec21311048b)

```text
§ 2. Sont dispensés de coordination les chantiers composés d’un § 2. Bouwplaatsen zijn vrijgesteld van coördinatie als ze bestaan uit
ensemble de zones d’emprise non contiguës : onderbroken terreinzones:
1° Réparties dans un périmètre de maximum 5 km_; 1° Verspreid over een perimeter van maximaal 5 km_;
2° Couvrant chacune une surface de maximum 25 mètres de 2° Die elk een oppervlakte van max. 25 meter lang op 3 meter breed
longueur sur 3 mètres de largeur; beslaan;
3° Respecter les exigences énoncées à l’article 38, § 1er, alinéa 1er, 3° Die aan de eisen zoals genoemd in artikel 38, § 1, lid 1, en § 2
et § 2; voldoen;
4° Qui sont exécutées chacune en 1 jour ouvrable maximum. 4° Die worden uitgevoerd binnen max. 1 werkdag.
```

### brussels-roadworks-decree-2019-gazette-annexes p-46de569e4661dfbcf3c2a96b (cited by lk-2a32c34a-af64-426e-92af-8ec21311048b)

```text
§ 3. Sont dispensés de coordination les types de chantiers suivants : § 3. De volgende soorten bouwplaatsen zijn vrijgesteld van coördi-
natie:
1° Les chantiers de réasphaltage de la couche d’usure de la voirie; 1° Bouwplaatsen voor de herasfaltering van de wegdekslijtlaag;
2° Les chantiers mobiles; 2° Mobiele bouwplaatsen;
3° Les chantiers de marquage de la voirie. 3° Bouwplaatsen voor wegmarkering.
CHAPITRE 2. — La procédure de coordination HOOFDSTUK 2. — De coördinatieprocedure
ère
Section 1 . — L’appel à coordination Afdeling 1. — De oproep tot coördinatie
```

### brussels-roadworks-decree-2019-gazette-annexes p-6db7b08ce9b1db209bda915b (context by lk-2a32c34a-af64-426e-92af-8ec21311048b)

```text
Art. 17. Contenu de l’appel à coordination Art. 17. Inhoud van de oproep tot coördinatie
L’appel à coordination précise : De oproep tot coördinatie verduidelijkt:
1° La nature du chantier; 1° De aard van de bouwplaats;
2° Les limites de l’emprise du chantier envisagée; 2° De grenzen van het beoogde terrein van de bouwplaats;
3° La période d’exécution envisagée; 3° De beoogde uitvoeringsperiode;
4° La durée estimée du chantier; 4° De geraamde duur van de bouwplaats;
La date de lancement de l’appel à coordination et la date-limite De datum van de lancering van de oproep tot coördinatie en de
jusqu’à laquelle il peut y être répondu. uiterste datum tot dewelke erop kan worden gereageerd.
Section 2. — L’élaboration du rapport de coordination Afdeling 2. — De opmaak van het coördinatierapport
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-cef10f737ad79ff95ee7ab64 (context by lk-2a32c34a-af64-426e-92af-8ec21311048b, lk-418079a9-d9db-4ef5-a172-5789419c84a5)

```text
Art. 23. Minstens eenmaal per semester en ten laatste op 30 april en 31 oktober van elk jaar, voeren de institutionele verzoekers in het informaticasysteem de bijgewerkte programmatie van hun bouwplaatsen voor het komende jaar in.
De Regering bepaalt de inhoud van dit programmatiedocument.
TITEL 4. - De coördinatie van de bouwplaatsen
HOOFDSTUK 1. - Algemeen
Principe van de coördinatie
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-7ceadf071ccfbc2f51c2c874 (cited by lk-2a32c34a-af64-426e-92af-8ec21311048b)

```text
Art. 24. Onder voorbehoud van de in artikel 45 bedoelde hypothese, coördineren de institutionele verzoekers hun bouwplaatsen vooraleer de aanvraag voor de uitvoeringsvergunning in te dienen.
De Regering stelt de lijst op van de bouwplaatsen die, wegens van hun minieme belang of het gebrek aan relevantie van deze vereiste voor de betrokken bouwplaats, geen coördinatie behoeven.
HOOFDSTUK 2. - De coördinatieprocedure
Afdeling 1. - De oproep tot coördinatie
Indiening van de oproep tot coördinatie
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-092a223325fb2a6a01e322b2 (context by lk-2a32c34a-af64-426e-92af-8ec21311048b)

```text
Art. 25. § 1. Wanneer hij een bouwplaats wenst uit te voeren, dient de institutionele verzoeker, hierna genoemd de appellerende verzoeker, in het informaticasysteem een oproep tot coördinatie in voor de andere institutionele verzoekers, hierna geappelleerde verzoekers genoemd.
De oproep tot coördinatie betreft het deel van de openbare weg dat zich in en rond de bouwplaats bevindt, de coördinatiezone genaamd, en dat wordt afgebakend :
- door uitlijningen aan weerszijden van de openbare weg ;
- door de eerste kruispunten voor en na de bouwplaats, inclusief de eerste vijftien meter van elke verkeersweg van deze kruispunten.
De geappelleerde verzoekers die onder, op of boven de coördinatiezone een bouwplaats wensen uit te voeren, brengen de appellerende verzoeker daar binnen vijftien dagen volgend op de indiening van de oproep tot coördinatie van op de hoogte. Zo niet, worden ze geacht ontkennend op deze oproep te hebben geantwoord.
§ 2. Wanneer de bouwplaats geprogrammeerd werd en de appellerende verzoeker de oproep tot coördinatie bin-nen een termijn korter dan zestig werkdagen sinds de overdracht van de programmatie verzendt, kan iedere verzoeker-geappelleerde zich binnen de termijn van vijftien werkdagen bedoeld in § 1 tegen deze oproep verzetten.
Bij verzet, kan de appellerende verzoeker geen nieuwe oproep tot coördinatie verzenden vooraleer een termijn van zestig werkdagen, die begint te lopen bij de overdracht van de programmatie, is verstreken.
§ 3. De Regering bepaalt de inhoud van de oproep tot coördinatie.
Afdeling 2. - De opmaak van het coördinatierapport
Vereenvoudigd dossier
```

### brussels-road-works-implementing-decree-2019-04-04 p-502b4d1bfe0bcab228caae5f (context by lk-418079a9-d9db-4ef5-a172-5789419c84a5)

```text
Art. 13. Contenu du programme d'hyper-coordination
Outre celles listées dans l'ordonnance, le programme d'hyper-coordination contient les informations suivantes :
1° Pour l'ensemble des chantiers à prendre en compte dans le cadre de la réalisation du programme d'hyper-coordination :
a) La nature des interventions, les limites de l'emprise et de la zone de travail envisagées;
b) Les périodes de démarrage et de clôture envisagées;
2° La représentation spatiale des voiries ou parties de voiries, même situées hors de la zone d'hyper-coordination, dont la viabilité et la sécurité routière seront affectées par tout ou partie des chantiers pris en compte dans le programme d'hyper-coordination;
3° Les mesures d'accompagnement et de communication envisagées pour chaque type d'usager de la voirie ( usagers actifs, véhicules de moins et de plus de 3,5 tonnes, véhicules de transport en commun, services d'urgence, véhicules de ramassage des déchets, convois exceptionnels, ...);
4° Les mesures d'accompagnement et de communication envisagées pour les commerçants installés dans ou en bordure de la zone d'hyper-coordination.
TITRE 3. - LA PROGRAMMATION DES CHANTIERS
```

### brussels-roadworks-decree-2019-gazette-annexes p-e2e87a6c4f6812c05fb3f4fe (context by lk-418079a9-d9db-4ef5-a172-5789419c84a5)

```text
d’hyper-coordination. zijn.
TITRE 3. — LA PROGRAMMATION DES CHANTIERS TITEL 3. — DE PROGRAMMATIE VAN DE BOUWPLAATSEN
```

### brussels-roadworks-decree-2019-gazette-annexes p-a6c0319c9bf4c831c55a17c7 (cited by lk-418079a9-d9db-4ef5-a172-5789419c84a5)

```text
Art. 14. Dispense de programmation Art. 14. Programmatievrijstelling
Sont dispensés de programmation les chantiers suivants : De volgende bouwplaatsen zijn vrijgesteld van programmatie:
1° Les chantiers qui ne sont pas soumis à l’obligation de coordination; 1° Bouwplaatsen die niet onder de coördinatieverplichting vallen;
2° Les chantiers : 2° Bouwplaatsen:
a) dont l’emprise se situe entre deux carrefours et n’excède pas : a) waarvan het terrein zich tussen twee kruispunten bevindt en
niet meer dan:
- 300 m_ pour les voiries de classe A0 - 300 m_ bedraagt voor openbare wegen van soort A0
- 2.500m_ pour les autres classes de voiries ; - 2.500m_ bedraagt voor openbare wegen van een andere soort;
b) qui sont exécutés en 30 jours ouvrables maximum; b) die in maximaal 30 werkdagen worden uitgevoerd;
3° Les chantiers mobiles. 3° Mobiele bouwplaatsen.
```

### brussels-roadworks-decree-2019-gazette-annexes p-6d6ee8f49894fce66e23ebf7 (context by lk-418079a9-d9db-4ef5-a172-5789419c84a5)

```text
Art. 15. Contenu du document de programmation Art. 15. Inhoud van het programmatiedocument
Le contenu du document de programmation est identique à celui du De inhoud van het programmatiedocument is identiek aan die van
document de planification. het planningsdocument.
TITRE 4. — LA COORDINATION DES CHANTIERS TITEL 4. — DE COÖRDINATIE VAN DE BOUWPLAATSEN
CHAPITRE 1er. — Généralités HOOFDSTUK 1. — Algemeen
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-1b432c3a4ea21e667f5db502 (context by lk-418079a9-d9db-4ef5-a172-5789419c84a5)

```text
Art. 21. Op eigen initiatief of op voorstel van een van de betrokken verzoekers of van een van de betrokken bestuurders, stelt de Commissie aan de Regering voor om de hypercoördinatiezone op te heffen wanneer ze meent dat de hypergecoördineerde bouwplaatsen een vorderingsstaat bereikt hebben waarbij er niet langer gevreesd moet worden voor grote verstoringen van de leefbaarheid van de openbare weg.
De Regering beslist binnen vijftien werkdagen na het voorstel van de Commissie om de hypercoördinatiezone op te heffen. Zodra deze termijn is afgelopen, wordt de hypercoördinatiezone beschouwd als overeenkomstig dit voorstel te zijn opgeheven.
Het in het tweede lid bedoelde besluit of, indien de in dezelfde paragraaf beoogde termijn werd overschreden, wordt een bericht dat vaststelt dat de hypercoördinatiezone overeenkomstig het voorstel van de Commissie geacht wordt te zijn opgeheven gepubliceerd in het Belgisch Staatsblad.
TITEL 3. - De programmatie van de bouwplaatsen
Principe
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2d5c034c47412483c9ad0af1 (cited by lk-418079a9-d9db-4ef5-a172-5789419c84a5)

```text
Art. 22. § 1. Onder voorbehoud van de in artikel 15, § 3, tweede lid, en in § 2 van het huidig artikel vermelde hypotheses, stellen de institutionele verzoekers de programmatie van hun bouwplaatsen die onderworpen zijn aan de uitvoeringsvergunning op vooraleer de oproep tot coördinatie te verzenden of de vergunningsaanvraag in te dienen.
§ 2. De programmatieverplichting heeft geen betrekking op de bouwplaatsen van de institutionele verzoekers betreffende activiteiten die deze verzoekers uitoefenen in een sector met vrije concurrentie, of activiteiten die onder de nationale defensie of de binnenlandse veiligheid vallen.
De Regering mag andere bouwplaatsen van institutionele verzoekers vrijstellen van de programmatieverplichting wegens van hun minieme omvang of omwille van het gebrek aan relevantie van deze vereiste voor de betrokken bouwplaats.
Programmatieperiodes
```

### brussels-road-works-implementing-decree-2019-04-04 p-c2c7c6d438dde9823e62a16c (context by lk-53adc056-bb38-41ee-86c1-a222d40f61fc)

```text
Art. 11. Contenu du document de planification
§ 1er. Le document de planification des impétrants institutionnels visés à l'article 2, 8°, d) à j), de l'ordonnance contient les informations générales et synthétiques suivantes, à l'échelle de la Région :
1° La localisation cartographique, les caractéristiques et l'état de tous les réseaux existants exploités;
2° Les scénarios d'adaptation de ces réseaux;
3° Le planning concret élaboré pour la gestion, l'entretien et la rénovation des réseaux exploités.
§ 2. Le document de planification de tous les impétrants institutionnels contient les informations suivantes, pour chaque chantier planifié.
1° La nature du chantier;
2° Les limites de l'emprise et de la zone de travail envisagées pour le chantier;
3° La période d'exécution envisagée;
4° La durée estimée du chantier;
5° Le critère de fiabilité.
§ 3. Le document de planification peut en outre fournir les informations suivantes :
1° Le phasage envisagé;
2° Les déviations envisagées pour chaque type d'usager de la voirie et, le cas échéant, pour chaque phase envisagée, et une analyse de la sécurité routière de ces déviations.
```

### brussels-roadworks-decree-2019-gazette-annexes p-a3a85acc87b83899076c7ec9 (cited by lk-53adc056-bb38-41ee-86c1-a222d40f61fc)

```text
§ 2. Sont dispensées d’autorisation de chantier les interventions § 2. De volgende punctuele interventies worden vrijgesteld van een
ponctuelles suivantes, à condition d’être effectuées en dehors des uitvoeringsvergunning, op voorwaarde dat ze buiten de spitsuren
heures de pointe, de maintenir le nombre de bandes de circulation et de gedaan worden, dat het aantal rijstroken wordt behouden en het
ne pas interrompre la circulation : verkeer niet wordt onderbroken:
Les chantiers suivants effectués par la Direction Régie des Routes de Volgende bouwplaatsen door de Directie der Wegen van Brussel
Bruxelles Mobilité et par les services équivalents des communes et de la Mobiliteit en door gelijkwaardige diensten van gemeenten en van de
STIB : MIVB:
a) Sécurisation de l’espace public durant maximum 1 jour ouvra- a) Beveiliging van de publieke ruimte tijdens maximaal 1 werkdag;
ble;
b) Réparation durant maximum 1 jour ouvrable et couvrant une b) Reparatie tijdens maximaal 1 werkdag en van een werkzone van
zone de travail de maximum 1 m_; maximaal 1 m_;
c) Viabilisation hivernale de la voirie; c) Het berijdbaar maken van de openbare weg in de winterperiode;
Le placement d’éléments de comptage lorsqu’ils nécessitent au Het plaatsen van elementen voor het tellen wanneer ze maximaal
maximum 10 minutes d’intervention. 10 minuten interventie vereisen.
TITRE 2. — L’HYPER-COORDINATION TITEL 2. — HYPERCOÖRDINATIE
```

### brussels-roadworks-decree-2019-gazette-annexes p-3513be193cfc66a1ce43d087 (context by lk-53adc056-bb38-41ee-86c1-a222d40f61fc)

```text
Art. 11. Contenu du document de planification Art. 11. Inhoud van het planningsdocument
```

### brussels-road-works-implementing-decree-2019-04-04 p-a2e3401c55042ec27595fa55 (cited by lk-616d0894-b951-4427-a7a8-71f00b0a54ac)

```text
Art. 41. Interdiction d'exécution de chantier coordonné durant trois ans
L'avis de délivrance de la décision levant l'interdiction visée à l'article 67 de l'ordonnance est affiché au plus tard 10 jours ouvrables à compter de la validation de la décision dans le système informatique et est conforme au modèle joint en annexe 6.
L'affiche est imprimée en noir sur papier blanc de format DIN A2. Elle est disposée en trottoir, parallèlement à celui-ci, à une hauteur de 1,50 mètre, au besoin sur une palissade ou sur un panneau sur piquet, et est maintenue en parfait état de visibilité et de lisibilité durant 6 jours ouvrables.
Une affiche est placée à chaque extrémité du périmètre concerné par la décision et, si ce périmètre fait plus de 100 m de longueur, au maximum tous les 100 mètres.
L'affiche est munie d'un code QR généré par le système informatique qui permet d'en localiser le positionnement; pour ce faire, le code QR est flashé lors de la mise en place et du retrait de chaque affiche.
A défaut de respecter les exigences qui précèdent, aucune autorisation d'exécution d'un chantier coordonné ne peut être délivrée.
TITRE 3. - MESURES D'OFFICE
```

### brussels-road-works-implementing-decree-2019-04-04 p-c9c14daf0807501e45b8d666 (context by lk-616d0894-b951-4427-a7a8-71f00b0a54ac)

```text
Art. 42. Remboursement
L'administrateur notifie à l'impétrant, par le biais du système informatique, le décompte des frais qu'il a exposés au titre des mesures d'office.
L'impétrant rembourse dans les 30 jours ouvrables à compter de la validation du décompte dans le système informatique.
A défaut, le montant exigé est automatiquement majoré d'un forfait de 15 % destiné à couvrir les frais de recouvrement.
LIVRE IV. - CONCILIATION
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-c87bc099bf13a6c36b082b23 (context by lk-616d0894-b951-4427-a7a8-71f00b0a54ac)

```text
Art. 66. Het einde van de bouwplaats heeft als gevolg dat de bankwaarborg die is gesteld voor de behoeften van de bouwplaats wordt vrijgegeven.
Bij afwijking van het eerste lid en indien er een bankwaarborg voor meerdere jaren is gesteld, leidt het einde van de laatste bouwplaats waarop de waarborg betrekking heeft tot de vrijgave van die waarborg.
Verbod op uitvoering van gecoördineerde bouwplaats gedurende drie jaar
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-061f7c0b10babe544393453f (cited by lk-616d0894-b951-4427-a7a8-71f00b0a54ac)

```text
Art. 67. § 1. Onder voorbehoud van § 2, mogen de institutionele verzoekers geen nieuwe gecoördineerde bouwplaats uitvoeren in de werkzone van een gecoördineerde bouwplaats gedurende een termijn van drie jaar vanaf het einde van de genoemde gecoördineerde bouwplaats.
Het verbod zoals bedoeld in het eerste lid heeft ten minste betrekking op, wanneer de werkzone niet buiten de grenzen van deze ruimte gaat :
- ofwel de breedte van de ruimte gevormd door het voetpad en/of de parkeerzone ;
- ofwel de breedte van de ruimte gevormd door de rijstro(o)k(en).
De Commissie kan beslissen om het verbod uit te breiden of te beperken, in afwijking van het tweede lid, op verzoek van de betrokken bestuurder.
§ 2. In uitzonderlijke omstandigheden, die naar behoren worden gemotiveerd in de oproep tot coördinatie, kan de Commissie het verbod opheffen zoals bedoeld in § 1.
Worden meer bepaald beschouwd als uitzonderlijke omstandigheden :
1° de onmogelijkheid om de bouwplaats te coördineren wegens vertraging bij de aflevering van de stedenbouwkundige vergunning voor die bouwplaats om redenen die onafhankelijk zijn van de wil van de begunstigde van de genoemde vergunning en van eender welke persoon die hij belast met de uitvoering ervan ;
2° de noodzaak om een aansluiting te leggen, op voorwaarde dat alle betrokken verzoekers met elkaar overleggen om deze aansluiting te realiseren.
De begunstigde van de beslissing zoals bedoeld in het eerste lid is gehouden ter plaatse een bericht uit te hangen met vermelding van het bestaan van die beslissing, binnen tien werkdagen te rekenen vanaf de validering, in het informaticasysteem. Dit aanplakbiljet moet gedurende één week in een perfecte staat van zichtbaarheid en leesbaarheid worden gehouden. Zo niet, is de opheffing van het verbod niet geldig. De Regering bepaalt de nadere regels voor de uitvoering van dit lid.
§ 3. Tegen de beslissing van de Commissie zoals bedoeld in § 2 kan er, op initiatief van eender welke belanghebbende persoon, niet-opschortend beroep worden ingesteld bij de Regering binnen twee weken vanaf de einddatum van de aanplakkingsduur zoals bedoeld in § 2, derde lid.
De Regering doet uitspraak binnen vijftig werkdagen vanaf de datum van verzending van het beroep. Komt er geen uitspraak, dan wordt de opheffing van het verbod geacht te zijn geweigerd.
TITEL 3. - In gebreke blijven van een verzoeker in het kader van de uitvoering van een bouwplaats
In gebreke blijven
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-e222a4989fd1fb2f7ea6eb3b (context by lk-616d0894-b951-4427-a7a8-71f00b0a54ac)

```text
Art. 68. De verzoeker blijft in gebreke wanneer :
1° hij, op welke wijze ook, de verplichtingen negeert die te zijnen laste worden gelegd door dit Boek, door de uitvoeringsvergunning voor de bouwplaats die hij uitvoert of door de aan hem opgelegde bijzondere uitvoeringsvoorwaarden ;
2° hij, zonder gewettigde reden, de uitvoering van de bouwplaats gedurende langer dan vijf werkdagen onderbreekt.
De bestuurder geeft aan de verzoeker het bevel om zijn tekortkoming te verhelpen.
TITEL 4. - Maatregelen van ambtswege
Vervanging
```

### brussels-roadworks-decree-2019-gazette-annexes p-c80d4272e852ed84996a179e (context by lk-616d0894-b951-4427-a7a8-71f00b0a54ac)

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

### brussels-roadworks-decree-2019-gazette-annexes p-85eb2cc2360ab96f348bf979 (cited by lk-616d0894-b951-4427-a7a8-71f00b0a54ac)

```text
Art. 41. Interdiction d’exécution de chantier coordonné durant Art. 41. Verbod op uitvoering van gecoördineerde bouwplaats gedu-
trois ans rende drie jaar
L’avis de délivrance de la décision levant l’interdiction visée à Het bericht van de beslissing tot opheffing van het verbod van
l’article 67 de l’ordonnance est affiché au plus tard 10 jours ouvrables à artikel 67 van de ordonnantie wordt uiterlijk 10 werkdagen vanaf de
compter de la validation de la décision dans le système informatique et validering van de beslissing in het informaticasysteem geafficheerd en
est conforme au modèle joint en annexe 6. is in overeenstemming met het model in bijlage 6.
L’affiche est imprimée en noir sur papier blanc de format DIN A2. De affiche wordt in het zwart op wit papier van formaat DIN A2
Elle est disposée en trottoir, parallèlement à celui-ci, à une hauteur de gedrukt. Het wordt op het voetpad en gelijklopend ermee aangebracht,
1,50 mètre, au besoin sur une palissade ou sur un panneau sur piquet, op een hoogte van 1,50 meter, indien nodig op een schutting of op een
et est maintenue en parfait état de visibilité et de lisibilité durant 6 jours paal met paneel, en blijft goed zichtbaar en leesbaar tijdens 6
ouvrables. werkdagen.
Une affiche est placée à chaque extrémité du périmètre concerné par Er wordt een affiche geplaatst op elk uiterste van de perimeter
la décision et, si ce périmètre fait plus de 100 m de longueur, au waarop de beslissing betrekking heeft en, indien deze perimeter langer
maximum tous les 100 mètres. is dan 100, ten hoogste om de 100 meter.
L’affiche est munie d’un code QR généré par le système informatique De affiche is voorzien van een door het informaticasysteem gegene-
qui permet d’en localiser le positionnement; pour ce faire, le code QR reerde QR-code waarmee de positionering kan worden gelokaliseerd;
est flashé lors de la mise en place et du retrait de chaque affiche. hiervoor wordt de QR-code geflasht tijdens het aanbrengen en verwij-
deren van elk aanplakbiljet.
À défaut de respecter les exigences qui précèdent, aucune autorisa- Indien niet aan bovenstaande eisen wordt voldaan, kan er geen
tion d’exécution d’un chantier coordonné ne peut être délivrée. uitvoeringsvergunning voor een gecoördineerde bouwplaats worden
```

### brussels-roadworks-decree-2019-gazette-annexes p-35259ad53c3f063a5bc1c26d (context by lk-616d0894-b951-4427-a7a8-71f00b0a54ac)

```text
verleend.
TITRE 3. — MESURES D’OFFICE TITEL 3. — MAATREGELEN VAN AMBTSWEGE
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-61304d5982032b95b02c3d93 (context by lk-6523ef63-427f-469d-b7e9-170350d87712)

```text
Art. 79. De beslissing van de Regering of van de door haar afgevaardigde persoon wordt meegedeeld aan de partijen binnen zestig werkdagen volgend op de indiening van het beroep. Worden de partijen gehoord, dan wordt de termijn verlengd met vijftien werkdagen.
Bij gebrek aan mededeling van de beslissing binnen deze termijn, wordt de oorspronkelijke beslissing, ook stilzwijgend, beschouwd als bevestigd.
Indien de Regering of de door haar afgevaardigde persoon de uitvoeringsvergunning afgeeft, bevat deze beslissing, in voorkomend geval, de in artikel 42 bedoelde vermeldingen.
BOEK VII. - DE SANCTIES
Opsporing en vaststelling van overtredingen
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-8316f83e0704611da62bc454 (cited by lk-6523ef63-427f-469d-b7e9-170350d87712)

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

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-e0c237156d1c4842af08d0c8 (context by lk-6523ef63-427f-469d-b7e9-170350d87712)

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

### brussels-road-works-implementing-decree-2019-04-04 p-b2ea597fe431a8a735bf41af (context by lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32)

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

### brussels-road-works-implementing-decree-2019-04-04 p-b774b981fd1356c7cd9919fe (cited by lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32)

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

### brussels-roadworks-decree-2019-gazette-annexes p-56cde1a44a0e46a953e0e810 (context by lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32)

```text
Art. 24. Dispense de conditions particulières d’exécution Art. 24. Vrijstelling van bijzondere uitvoeringsvoorwaarden
```

### brussels-roadworks-decree-2019-gazette-annexes p-1f81ca26f26bda523c36c6ce (cited by lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32)

```text
§ 1er. Sous réserve de l’alinéa 2, sont dispensés de conditions § 1er. Onder voorbehoud van lid 2 zijn bouwplaatsen die aan de
particulières d’exécution les chantiers qui répondent aux conditions volgende voorwaarden voldoen vrijgesteld van bijzondere uitvoerings-
suivantes : voorwaarden:
1° Présenter une emprise située entièrement en dehors de la chaussée 1° Een terrein hebben dat volledig naast de rijbaan en het fietspad is
et de la piste cyclable et couvrir une zone de travail de maximum 50 m_; gelegen met een werkzone van max. 50 m_;
2° Etre exécuté en vingt-quatre heures maximum; 2° Worden uitgevoerd binnen max. vierentwintig uur;
3° Assurer le repavage ou, plus généralement, remettre le revêtement 3° Zorgen voor de heraanleg of, meer in het algemeen, het terug in de
dans son état préalable au chantier, dans les cinq jours ouvrables de la staat van voor de bouwplaats brengen van de bestrating, binnen de vijf
fin des travaux ayant nécessité la réalisation du chantier, à la condition werkdagen van het einde van de werken voor de uitvoering van de
que, dans l’intervalle, la zone concernée soit franchissable. bouwplaats op voorwaarde dat, binnen dit interval, de desbetreffende
zone kan worden doorkruist.
Cette dispense n’est accordée à un même impétrant, au même Deze vrijstelling wordt slechts voor drie verklaringen per trimester
endroit, que pour trois déclarations par trimestre. aan dezelfde verzoeker op dezelfde plaats verleend.
```

### brussels-roadworks-decree-2019-gazette-annexes p-5559f915ee645ed02f63b79c (cited by lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32)

```text
§ 2. Sont dispensées de conditions particulières d’exécution les § 2. De in artikel 10, §2, bedoelde specifieke interventies zijn
interventions ponctuelles visées à l’article 10, § 2, dans les conditions vrijgesteld van bijzondere uitvoeringsvoorwaarden, onder de voorwaar-
prévues par cette disposition. den zoals bepaald in dit artikel.
LIVRE III. — EXÉCUTION D’UN CHANTIER BOEK III. — UITVOERING VAN EEN BOUWPLAATS
er
TITRE 1 . — DISPOSITIONS GÉNÉRALES TITEL 1. — Algemene bepalingen
```

### brussels-roadworks-decree-2019-gazette-annexes p-29de35a79bb893bb79193cb3 (context by lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32)

```text
Art. 25. Obligation générale de sécurité et de praticabilité Art. 25. Algemene eisen op het gebied van beveiliging en uitvoer-
baarheid
Les impétrants se conforment aux obligations que leur impose le De verzoekers moeten voldoen aan de verplichtingen die dit Boek
présent Livre en assurant, en toutes circonstances, la sécurité des hen oplegt door in alle omstandigheden de veiligheid van de wegge-
usagers et des riverains de la voirie. bruikers en de buurtbewoners te garanderen.
41256 MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD
En outre, les impétrants placent toute la signalisation et tous les Daarnaast brengen de verzoekers alle signalisatie en informatiebor-
panneaux d’information de manière à ne pas gêner les usagers et les den aan, zonder de weggebruikers en buurtbewoners te hinderen of, op
riverains de la voirie ou, à tout le moins, à limiter autant que possible zijn minst, door het ongemak zoveel mogelijk te beperken.
la gêne occasionnée.
TITRE 2. — OBLIGATIONS DE CHANTIER TITEL 2. — BOUWPLAATSVERPLICHTINGEN
er
CHAPITRE 1 . — Avant le début du chantier HOOFDSTUK 1. — Vóór het begin van de bouwplaats
ère
Section 1 . — Information active Afdeling 1. — Actieve informatie
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-6d4439d88143469adb516c8b (context by lk-8aea765c-fc7d-472a-a8ac-382f32afd595)

```text
Art. 31. § 1. Binnen dertig werkdagen vanaf de indiening van het dossier van uitvoeringsvergunningsaanvraag, bezorgt de bestuurder :
1° ofwel een ontvangstbewijs van volledig en conform dossier ;
2° ofwel een ontvangstbewijs van onvolledig of niet-conform dossier dat aan de aanvrager aangeeft welke inlichtingen of documenten ontbreken en/of welke aanvullende informatie de bestuurder noodzakelijk acht om de aanvraag te begrijpen en die hij de aanvrager verzoekt in te dienen.
§ 2. De aanvrager dient de ontbrekende inlichtingen en/of documenten in. De bepalingen van § 1 zijn opnieuw toepasselijk.
Subafdeling 2. - Het advies van de Commissie
Toepassingsgebied
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-02719c6c4855e4d1575c017f (cited by lk-8aea765c-fc7d-472a-a8ac-382f32afd595)

```text
Art. 32. Tenzij de Regering de bouwplaats daarvan vrijstelt wegens zijn geringe omvang of het gebrek aan relevantie van dit advies voor de bewuste bouwplaats, wordt het dossier van uitvoeringsvergunningsaanvraag om advies voorgelegd aan de Commissie wanneer de bouwplaats volledig of gedeeltelijk gelegen is :
1° op een gewestweg ;
2° op een gemeentelijke weg van duidelijk gewestelijk belang op het vlak van mobiliteit of met een belangrijke lijn van het openbaar vervoer ;
3° in een hypercoördinatiezone.
De Regering stelt de lijst op van de gemeentelijke wegen zoals bedoeld in het eerste lid, 2°, na het advies van de gemeenten te hebben gevraagd. De gemeente die haar advies niet geeft binnen een termijn van zestig werkdagen vanaf de invoering van de adviesaanvraag in het informaticasysteem, wordt geacht een gunstig advies te hebben gegeven.
In geval van latere wijziging van de lijst zoals bedoeld in het vorige lid, wordt de termijn binnen welke de gemeenten hun advies dienen te geven beperkt tot twintig werkdagen.
Aanhangigmaking voor de Commissie
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-dcb8e05d8c7da1b42350b20c (context by lk-8aea765c-fc7d-472a-a8ac-382f32afd595)

```text
Art. 33. Met het oog op de voorlegging om advies van de Commissie, dient de bestuurder een voorstel van beslissing in binnen twintig werkdagen vanaf de uitgiftedatum van het ontvangstbewijs van volledig en conform dossier of vanaf de einddatum van de termijn zoals bedoeld in artikel 31, § 1.
Hoorzitting, bijkomende informatie en advies
```

### brussels-road-works-implementing-decree-2019-04-04 p-0ec784a5b120977c33a5740b (context by lk-8aea765c-fc7d-472a-a8ac-382f32afd595)

```text
Art. 19. Dossier de demande d'autorisation d'exécution de chantier
§ 1er. Le dossier de demande d'autorisation d'exécution de chantier contient les informations suivantes :
1° La nature du chantier;
2° Les limites de l'emprise du chantier envisagée;
3° La ou les zone(s) de travail;
4° Les zones de chargement/ déchargement, de stationnement des véhicules de chantier, de placement de containers et de stockage;
5° La période d'exécution envisagée;
6° La durée estimée du chantier;
7° Une brève description, en termes non techniques, à destination du public, des travaux à effectuer et de leur finalité.
§ 2. Le cas échéant, le dossier de demande d'autorisation d'exécution de chantier contient les informations complémentaires suivantes :
1° Pour les chantiers soumis à l'obligation de coordination : le rapport de coordination visé à l'article 27 de l'ordonnance.
2° Si le chantier nécessite un charroi important : le(s) itinéraire(s) de desserte proposé(s) par l'impétrant;
3° Si l'emprise du chantier nécessite d'empiéter sur un emplacement de stationnement réservé aux taxis ou sur un arrêt d'une ligne de transports en commun : la localisation de l'emplacement de substitution temporaire éventuellement proposé par l'impétrant et l'avis, respectivement, de la Direction des Taxis de Bruxelles Mobilité ou de la société de transports en commun concernée à ce sujet;
4° Si l'emprise du chantier nécessite d'empiéter sur un emplacement de stationnement ou sur un arrêt réservé à une autre catégorie de véhicules que celles visées au point précédent ou sur un emplacement ou une installation (rampe, accès aux édicules des transports en commun...) destiné(e) aux PMR : la localisation de l'emplacement, de l'arrêt ou de l'installation de substitution temporaire éventuellement proposé(e) par l'impétrant;
5° Si l'impétrant souhaite effectuer des opérations de chargement/ déchargement ponctuelles en dehors de l'emprise du chantier : une demande expressément motivée à ce sujet.
Sous-section 2. - L'avis de la Commission
```

### brussels-road-works-implementing-decree-2019-04-04 p-1f93f5f984e8e53e403abd40 (cited by lk-8aea765c-fc7d-472a-a8ac-382f32afd595)

```text
Art. 20. Dispense d'avis de la Commission
Sont dispensés de l'avis de la Commission les chantiers qui répondent aux conditions suivantes :
1° Avoir une emprise :
a) Entièrement située en dehors de la chaussée;
b) De 50 m2 maximum;
2° Respecter les exigences énoncées à l'article 38, § 1er, alinéa 1er, et § 2;
3° Ne pas affecter les arrêts des lignes de transports en commun;
4° Durer 60 jours ouvrables maximum.
```

### brussels-road-works-implementing-decree-2019-04-04 p-e7f773d022229985e093024b (cited by lk-8aea765c-fc7d-472a-a8ac-382f32afd595)

```text
Art. 21. Voiries communales nécessitant l'avis de la Commission
La liste des voiries communales visées à l'article 32, alinéa 1er, 2°, de l'ordonnance est jointe en annexe 2.
Section 2. - Le contenu de l'autorisation
```

### brussels-road-works-implementing-decree-2019-04-04 p-f95eff0632513e6ed8b22875 (context by lk-8aea765c-fc7d-472a-a8ac-382f32afd595)

```text
Art. 22. Contenu
Sous réserve de la possibilité de dérogation prévue à l'article 3, l'autorisation d'exécution de chantier impose le respect des obligations listées aux annexes 3 et 4 et prévoit, le cas échéant :
1° Si le chantier nécessite un charroi important : le (ou les) itinéraire(s) de desserte imposé(s);
2° Si l'emprise du chantier nécessite d'empiéter sur un emplacement de stationnement réservé à une catégorie de véhicules, ou sur un arrêt d'une ligne de transports en commun, ou sur un emplacement ou une installation (rampe, accès aux édicules des transports en commun...) destiné(e) aux PMR : la localisation de l'emplacement, de l'arrêt ou de l'installation de substitution temporaire éventuellement imposé(e);
3° Si l'administrateur fait droit à la demande de l'impétrant de pouvoir effectuer des opérations de chargement/déchargement ponctuelles en dehors de l'emprise du chantier : une motivation expresse de cette décision;
4° L'obligation de désigner un médiateur chargé de :
a) Recueillir les doléances des riverains concernant leur information et la gestion du chantier;
b) Transmettre ces doléances - s'il les juge fondées - à l'impétrant, accompagnées d'un rapport formulant ses recommandations.
5° L'interdiction de recourir à la technique des tranchées ouvertes continues et/ou à toute autre technique dont l'administrateur estimerait les incidences disproportionnées;
6° L'exécution par l'administrateur, aux frais de l'impétrant, de parties des travaux telles que l'ouverture de la voirie, la préparation de la tranchée, la réparation et/ou la réfection de la voirie.
CHAPITRE 3. - La déclaration d'exécution de chantier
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

