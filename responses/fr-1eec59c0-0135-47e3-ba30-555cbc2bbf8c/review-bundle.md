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
  "seconds": 13.0,
  "detail": "run by the remote factory executor at 8cad74914ab40878e46286630cb9a690120d578a"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at 8cad74914ab40878e46286630cb9a690120d578a"
 }
]
```

## lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde

- inputSha256: `49a05130825dd3abef0f110b47683032826e9f487623842ceca226244075f669`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-cefe9d6c4cc1271f2fb9b163 (context), brussels-road-works-implementing-decree-2019-04-04/p-baf1bb067ede9ae91a286b66 (cited), brussels-road-works-implementing-decree-2019-04-04/p-85751883cfbf07f6cb100a2b (context), brussels-road-works-implementing-decree-2019-04-04/p-29bb94a4656a6e71b33425b4 (context), brussels-road-works-implementing-decree-2019-04-04/p-c3c60b9aabb1c152eaa64e1c (cited), brussels-road-works-implementing-decree-2019-04-04/p-657425483305795fa8dcb986 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-63bd9d1523fbc46c063470d3 (context), brussels-roadworks-decree-2019-gazette-annexes/p-ba8bc2d8ed5b3178917b3acc (context), brussels-roadworks-decree-2019-gazette-annexes/p-60be872c9e76563170ff6942 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-fa223eb61b84b64f4d6b206a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2685dba3ebb3079dbf1ff40a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4b39e28126627cbeb5b30fe7 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-d2e208f2c7bdf76ec888fb17 (context), brussels-road-works-implementing-decree-2019-04-04/p-3b3602920b688da56e608d10 (context), brussels-road-works-implementing-decree-2019-04-04/p-be34825de552b81831c9c5c6 (cited), brussels-road-works-implementing-decree-2019-04-04/p-c44ba7ecb023e84fdf00ac30 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde","kind":"exception","title":"Brussels road-works decree of 4 April 2019, art. 10, § 1 (exemption under ordinance art. 11, § 2, 2°): a site on the public road needs no site-execution authorisation if it meets all nine conditions: a footprint of at most 300 m² entirely outside the carriageway and cycle path; the active-user requirements of art. 38, § 1, first paragraph, and § 2 (bypass corridor, flaggers where site machinery interferes); at least two flaggers if active users are briefly stopped; no effect on public transport stops; at most 60 working days above ground or 30 below; access to adjoining properties and traffic control kept; the surface restored within five working days of the end of the works; no other coordinated, applied-for, declared or authorised site in the footprint ten working days before the planned start; and no earlier use of the exemption","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"Sont dispensés d'autorisation de chantier les chantiers qui répondent à toutes les conditions suivantes :"},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"1° Présenter une emprise de 300 m2 maximum et entièrement située en dehors de la chaussée et de la piste cyclable;"},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"2° Respecter les exigences énoncées à l'article 38, § 1er, alinéa 1er, et § 2;"},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"3° Si la circulation des usagers actifs doit être ponctuellement interrompue, prévoir au moins deux signaleurs en charge de signaler et de faire respecter ces interruptions;"},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"4° Ne pas affecter les arrêts des lignes de transports en commun;"},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"a. pour les travaux hors sol : 60 jours ouvrables;"},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"b. pour les travaux en sous-sol : 30 jours ouvrables;"},{"id":"e8","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"a. les accès existants aux propriétés riveraines;"},{"id":"e9","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"b. le fonctionnement des dispositifs de régulation de la circulation;"},{"id":"e10","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"7° Assurer le repavage ou, plus généralement, remettre le revêtement dans son état préalable au chantier, dans les cinq jours ouvrables de la fin des travaux ayant nécessité la réalisation du chantier à la condition que, dans l'intervalle, la viabilité de la zone concernée soit provisoirement rétablie;"},{"id":"e11","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"8° Présenter une emprise dans laquelle, au plus tard dix jours ouvrables avant le démarrage prévu pour le chantier visé au présent paragraphe, il n'y a pas déjà un autre chantier qui, pour la même période d'exécution, fait l'objet d'une coordination en cours, d'une demande d'autorisation ou d'une déclaration introduite, ou d'une autorisation délivrée;"},{"id":"e12","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"9° Ne pas avoir déjà bénéficié de la dispense d'autorisation."},{"id":"e13","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-c3c60b9aabb1c152eaa64e1c","quote":"§ 1er. Lorsqu'un chantier interrompt un cheminement destiné aux usagers actifs, un couloir de contournement est mis en place, qui répond aux exigences listées à l'annexe 4, titre III, du présent arrêté."},{"id":"e14","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-c3c60b9aabb1c152eaa64e1c","quote":"§ 2. Lorsque le passage des engins de chantier ou la manutention des charges interfère avec la circulation des usagers de la voirie, des signaleurs sont positionnés de part et d'autre de tout endroit présentant un danger de manière à assurer la sécurité de ces usagers."},{"id":"e15","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e16","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"10° Werkdag : elke dag met uitzondering van zaterdagen, zondagen en wettelijke feestdagen ;"},{"id":"e17","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-60be872c9e76563170ff6942","quote":"§ 1. Zijn vrijgesteld van uitvoeringsvergunning, de bouwplaatsen die"},{"id":"e18","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b39e28126627cbeb5b30fe7","quote":"2° voor de bouwplaatsen die de Regering heeft vrijgesteld van deze verplichting"},{"id":"e19","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-be34825de552b81831c9c5c6","quote":"Complémentairement aux définitions de l'article 2 de l'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique, pour l'application du présent arrêté, on entend par :"}],"actor":{"text":"The impétrant (Dutch 'verzoeker') of a site on the Brussels public road. The decree of 4 April 2019 applies the definitions of art. 2 of the ordinance (decree art. 1, § 1), and the verzoeker is defined in art. 2, 6° of the ordinance as any person who intends to carry out, carries out or has carried out a worksite, or for whose account a worksite is to be, is or was carried out ('elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd'; French 'impétrant'): this covers the contractor that carries out the site as well as the person for whose account it is carried out. The exemption attaches to the site; the site-execution declaration that an exempt site still needs (ordinance art. 47) is a separate duty.","evidenceIds":["e1","e19","e15"]},"action":{"text":"A site that meets all conditions of art. 10, § 1, is exempt from the site-execution authorisation that ordinance art. 11, § 1, otherwise requires; the Government grants this exemption under ordinance art. 11, § 2, 2°.","evidenceIds":["e1","e17","e18"]},"conditions":[{"text":"Footprint (emprise) of at most 300 m², entirely outside the carriageway and the cycle path.","evidenceIds":["e2"]},{"text":"The requirements of art. 38, § 1, first paragraph, and § 2 are met: where the site interrupts a route for active users, a bypass corridor meeting annex 4, title III, is set up; where site machinery or load handling interferes with road users, flaggers stand on either side of every dangerous point.","evidenceIds":["e3","e13","e14"]},{"text":"If active users must occasionally be stopped, at least two flaggers signal and enforce the interruptions.","evidenceIds":["e4"]},{"text":"Public transport stops are not affected.","evidenceIds":["e5"]},{"text":"Existing access to adjoining properties and the operation of traffic control devices are maintained.","evidenceIds":["e8","e9"]},{"text":"No other site in the footprint is, for the same period, under coordination, applied for, declared or authorised at the latest ten working days before the planned start.","evidenceIds":["e11"]},{"text":"The site has not already benefited from the exemption.","evidenceIds":["e12"]}],"timing":[{"text":"Duration at most 60 working days for works above ground and 30 working days for works below ground.","evidenceIds":["e6","e7"]},{"text":"Surface relaid or restored to its prior state within five working days of the end of the works, with the area made provisionally usable meanwhile.","evidenceIds":["e10"]},{"text":"A working day is every day except Saturdays, Sundays and public holidays (ordinance, art. 2, 10°).","evidenceIds":["e16"]}],"quantities":[{"text":"300 m² footprint; two flaggers; 60 or 30 working days; five working days for repaving; ten working days before start.","evidenceIds":["e2","e4","e6","e7","e10","e11"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: art. 10, § 1 (p-baf1bb067ede9ae91a286b66), 38 (p-c3c60b9aabb1c152eaa64e1c, outside the batch, cited for the requirements art. 10 refers to); ordinance of 3 May 2018, art. 2 (p-1526e6e76a12658c3029cfe5, p-68c4fcdeffde31011fdca0bd), cited for the definitions.","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; on a given site both the contractor carrying out the site and its client therefore fall within it.","The exemption removes the authorisation only. Under the ordinance of 3 May 2018 (archived, Dutch text, read for this second opinion), sites exempt from the authorisation under art. 11, § 2, need a site-execution declaration (art. 47); proposition lk-9a681e76 records arts. 47 to 49 and is not quoted here. Point 9° ('not already benefited') is not explained further; its scope (per impétrant, place or period) is unclear.","For Flie: A site record could hold the company's own answers to the nine conditions (footprint, position, duration, flaggers) as a checklist for the office; the result is the company's own assessment. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-141a1160-09d0-4b96-a5bf-c56778f34b76 and, for § 2, lk-a9dccba6-b36e-4bd1-befd-b0bdffce2996 (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. Remarks carried over: art. 10, § 1, is not the only exemption from the authorisation, since ordinance art. 11, § 2, also exempts sites of duly reasoned urgency; peak hours, used in § 2, are defined in art. 1, § 1, 4°, of the decree (hours recorded by Brussels Mobility per road of class A0 to A3, subsidiarily fixed bands), read as context and not quoted. Art. 10, § 2 (occasional interventions of Brussels Mobility's road department and equivalent municipal and STIB services, and the placing of counting elements) is a separate exemption recorded in lk-53adc056-bb38-41ee-86c1-a222d40f61fc.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out. Item 8° counts sites 'faisant l'objet d'une coordination en cours'; how that item reads while the coordination titles are not in force was not determined.","LR5 improvement 2026-12-16: split from lk-feb5532c-6424-4219-b0a2-1fd10ea8a4d1 (art. 10, §§ 1 and 2) after blind reviews run-lr5-opus-w21-4b01-a and -b found § 2 to be a separate exemption with other beneficiaries and conditions; this record keeps § 1 with the original quotes and adds the legal basis, ordinance art. 11, § 2, 2° (Government exemptions for sites of minimal importance; p-59b681e32a6dfee04542af2d). Scope: the exemption lifts only the execution authorisation. The site still needs a site-execution declaration (ordinance art. 47, p-9cfa586425a28e3be644e667) and may still be subject to particular execution conditions unless decree art. 24 exempts it (lk-7b86797a); ordinance art. 53 (p-94b97f2d540930087f62017f) disapplies ordinance Book III, unless otherwise stated, only to sites exempt from both the authorisation and the particular execution conditions. The urgency route of ordinance art. 11, § 2, 1°, is another, separate exemption. Decree art. 48 (transitional rule for applications acknowledged complete under the ordinance of 3 July 2008) concerns files from before 1 October 2019 and was read as context.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-fy1-fix): the blind Opus final review run-lr5-opus-w21-r1-fa (package lp-557c805789d562900b8780ec) found on the twin records lk-4417537f and lk-217578b3 that rendering 'verzoeker' as 'applicant' hides that the duty also binds the person who carries out the worksite (for example the contractor) and the person for whose account it is carried out; the definition in art. 2, 6° was re-read in the archived Dutch text (p-1526e6e76a12658c3029cfe5) and the actor, which omitted the person who carries out or has carried out the site, now quotes the full definition as applied by decree art. 1, § 1; the limitation on the actor was aligned; no other change.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"relationships":[{"type":"SPLIT_FROM","target":"lk-feb5532c-6424-4219-b0a2-1fd10ea8a4d1","evidenceIds":["e1"],"note":"Atomic successor: decree art. 10, § 1 (nine cumulative conditions of the authorisation exemption)."}]}
```

## lk-2a32c34a-af64-426e-92af-8ec21311048b

- inputSha256: `2ead71c3572e5a767ab34a3a954aa9304ef313321631aeb89724b82beec563e6`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-0ade4ca35bbc08626fb060eb (cited), brussels-road-works-implementing-decree-2019-04-04/p-65a64b3f7d1091881cc476e7 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a533b8fc308af213deb3e43 (cited), brussels-road-works-implementing-decree-2019-04-04/p-7265e44b71028449fac076cf (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (context), brussels-road-works-implementing-decree-2019-04-04/p-693bace06edd06251c7763d4 (context), brussels-roadworks-decree-2019-gazette-annexes/p-fcae022266fdf3608d1215da (context), brussels-roadworks-decree-2019-gazette-annexes/p-7d04385822a329cf345d2e5c (cited), brussels-roadworks-decree-2019-gazette-annexes/p-0c1352c90ec8c84f4514fdfb (context), brussels-roadworks-decree-2019-gazette-annexes/p-beafe62fae2db23c669c0630 (context), brussels-roadworks-decree-2019-gazette-annexes/p-18db303edab280e184312711 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-ac85e16fe51a8953d2d5efee (context), brussels-roadworks-decree-2019-gazette-annexes/p-e8a11caa21cb9c810b1c6bef (context), brussels-roadworks-decree-2019-gazette-annexes/p-cabbc3f963cec745660536d4 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-46de569e4661dfbcf3c2a96b (cited), brussels-roadworks-decree-2019-gazette-annexes/p-6db7b08ce9b1db209bda915b (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cef10f737ad79ff95ee7ab64 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-7ceadf071ccfbc2f51c2c874 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-092a223325fb2a6a01e322b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2a32c34a-af64-426e-92af-8ec21311048b","kind":"exception","title":"Brussels road-works decree of 4 April 2019, art. 16, with art. 49, § 2, 2°, b): exempt from the coordination obligation that ordinance art. 24 places on institutional impétrants are small sites between two crossroads (at most 1,500 m² and 20 working days on class A3 and A4 roads, 500 m² and 10 working days on A1 and A2), connection works meeting conditions such as one simultaneous customer request uploaded to Osiris, at most 20 working days and 600 m², some underground sites, scattered sites of at most 25 m by 3 m each done in one working day within 5 km², and wearing-course resurfacing, mobile and road-marking sites; the coordination title (Book II, Title 4) was to enter into force on a date still to be set","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"§ 1er. Sont dispensés de coordination les chantiers qui répondent aux conditions suivantes :"},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"1° Les chantiers, autres que les raccordements et les reprises de branchement :"},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"- 1.500 m2 pour les voiries de classes A3 et A4;"},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"- 500 m2 pour les voiries de classes A1 et A2;"},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"- 20 jours ouvrables maximum pour les voiries de classes A3 et A4;"},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"- 10 jours ouvrables maximum pour les voiries de classes A1 et A2;"},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"a) dont l'emprise se situe entre deux carrefours et n'excède pas :"},{"id":"e8","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"- englobe l'axe perpendiculaire au trottoir tracé à l'endroit où le raccordement ou la reprise de branchement croise l'alignement;"},{"id":"e9","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"- est entièrement située en dehors de la chaussée et de la piste cyclable, lorsqu'elle concerne une voirie de classe A0 à A2;"},{"id":"e10","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"2° Les chantiers de raccordement et de reprise de branchement, aux conditions suivantes :"},{"id":"e11","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"a) Les interventions des différents impétrants impliqués se suivent sans interruption;"},{"id":"e12","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"b) L'ensemble des interventions des différents impétrants concernés sont exécutées en 20 jours ouvrables maximum;"},{"id":"e13","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"c) Le client concerné a demandé simultanément les divers raccordements ou les diverses reprises de branchement qu'il souhaite et la preuve de cette demande simultanée doit être chargée dans Osiris;"},{"id":"e14","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"d) La signalisation du chantier est assurée de manière continue;"},{"id":"e15","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"- n'excède pas 600 m2;"},{"id":"e16","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"3° Les chantiers souterrains qui, en surface, répondent aux conditions suivantes :"},{"id":"e17","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3a533b8fc308af213deb3e43","quote":"§ 2. Sont dispensés de coordination les chantiers composés d'un ensemble de zones d'emprise non contiguës :"},{"id":"e18","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3a533b8fc308af213deb3e43","quote":"1° Réparties dans un périmètre de maximum 5 km2;"},{"id":"e19","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3a533b8fc308af213deb3e43","quote":"2° Couvrant chacune une surface de maximum 25 mètres de longueur sur 3 mètres de largeur;"},{"id":"e20","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3a533b8fc308af213deb3e43","quote":"4° Qui sont exécutées chacune en 1 jour ouvrable maximum."},{"id":"e21","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3a533b8fc308af213deb3e43","quote":"1° Les chantiers de réasphaltage de la couche d'usure de la voirie;"},{"id":"e22","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3a533b8fc308af213deb3e43","quote":"2° Les chantiers mobiles;"},{"id":"e23","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3a533b8fc308af213deb3e43","quote":"3° Les chantiers de marquage de la voirie."},{"id":"e24","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"b) Dans le livre II, le titre 4, relatif à la coordination des chantiers;"},{"id":"e25","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"2° Les dispositions suivantes entreront en vigueur à une date à déterminer ultérieurement :"},{"id":"e26","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e27","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-65a64b3f7d1091881cc476e7","quote":"a) Ne pas avoir d'emprise en chaussée ou, dans le cas contraire, maintenir le nombre de bandes de circulation et, le cas échéant, l'espace de circulation réservé aux véhicules de transport en commun;"},{"id":"e28","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3a533b8fc308af213deb3e43","quote":"b) Respecter les exigences énoncées à l'article 38, § 1er, alinéa 1er, et § 2."},{"id":"e29","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3a533b8fc308af213deb3e43","quote":"3° Respecter les exigences énoncées à l'article 38, § 1er, alinéa 1er, et § 2;"},{"id":"e30","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-0ade4ca35bbc08626fb060eb","quote":"TITRE 4. - LA COORDINATION DES CHANTIERS"},{"id":"e31","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-7d04385822a329cf345d2e5c","quote":"n’interdit, lorsqu’il faut intervenir sur deux voiries, de le faire soit dans"},{"id":"e32","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-7d04385822a329cf345d2e5c","quote":"le cadre d’un dossier/chantier unique, comportant deux emprises, soit"},{"id":"e33","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-7d04385822a329cf345d2e5c","quote":"dans le cadre de deux dossiers/chantiers distincts;"},{"id":"e34","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-18db303edab280e184312711","quote":"§ 1. De bouwplaatsen die aan de volgende voorwaarden voldoen zijn"},{"id":"e35","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-18db303edab280e184312711","quote":"vrijgesteld van coördinatie:"},{"id":"e36","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-cabbc3f963cec745660536d4","quote":"4° Die worden uitgevoerd binnen max. 1 werkdag."},{"id":"e37","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-46de569e4661dfbcf3c2a96b","quote":"2° Mobiele bouwplaatsen;"},{"id":"e38","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-7ceadf071ccfbc2f51c2c874","quote":"Onder voorbehoud van de in artikel 45 bedoelde hypothese, coördineren de institutionele verzoekers hun bouwplaatsen vooraleer de aanvraag voor de uitvoeringsvergunning in te dienen."},{"id":"e39","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-7ceadf071ccfbc2f51c2c874","quote":"De Regering stelt de lijst op van de bouwplaatsen die, wegens van hun minieme belang of het gebrek aan relevantie van deze vereiste voor de betrokken bouwplaats, geen coördinatie behoeven."},{"id":"e40","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"8° Institutionele verzoeker : een van de volgende personen :"}],"actor":{"text":"The institutional impétrant (ordinance art. 2, 8°: authorities, police zones, STIB, Vivaqua, Port of Brussels, Brussels Environment, Beliris, Infrabel, Citeo and holders of a legal right to work on the public road), which ordinance art. 24 obliges to coordinate its sites before applying for the execution permit; the exemption list of art. 16 is adopted under art. 24, second paragraph.","evidenceIds":["e26","e40","e38","e39"]},"action":{"text":"Sites that meet the conditions of art. 16 are exempt from the coordination obligation of ordinance art. 24. A site is exempt if it falls within any one of the grounds below (§ 1, 1°, 2° or 3°, § 2, or one of the § 3 items) and meets all sub-conditions of that ground. Context only, not a condition: the decree's preamble (Gazette text) adds that nothing prevents a connection that must be made on two roads from being handled either as one dossier/site with two footprints or as two separate dossiers/sites; a preamble does not bind as an operative condition.","evidenceIds":["e1","e34","e35","e17","e39","e31","e32","e33"]},"conditions":[{"text":"Sites other than connections: footprint between two crossroads of at most 1,500 m² (class A3 and A4 roads) or 500 m² (A1 and A2), carried out in at most 20 or 10 working days respectively.","evidenceIds":["e2","e7","e3","e4","e5","e6"]},{"text":"Connections and connection renewals: the interventions of the utilities follow each other without interruption; all of them take at most 20 working days; the customer asked for all connections at the same time and the proof is uploaded to Osiris; signalling is continuous; the footprint is at most 600 m², includes the axis where the connection crosses the building line, and is outside the carriageway and cycle path on class A0 to A2 roads.","evidenceIds":["e10","e11","e12","e13","e14","e15","e8","e9"]},{"text":"Underground sites that, at the surface, have no footprint on the carriageway or otherwise keep the number of traffic lanes and, where there is one, the space reserved for public transport vehicles, and that meet the requirements of art. 38, § 1, first paragraph, and § 2.","evidenceIds":["e16","e27","e28"]},{"text":"Sets of non-contiguous footprints within at most 5 km², each at most 25 m by 3 m, meeting the requirements of art. 38, § 1, first paragraph, and § 2, and each carried out in at most one working day.","evidenceIds":["e17","e18","e19","e29","e20","e36"]},{"text":"Wearing-course resurfacing, mobile sites and road-marking sites.","evidenceIds":["e21","e22","e23","e37"]}],"timing":[{"text":"Art. 49, § 2, 2°, b): Book II, Title 4 of the decree (coordination of sites), which contains art. 16, enters into force on a date to be set later.","evidenceIds":["e25","e24","e30"]}],"quantities":[{"text":"1,500 m² / 20 working days (A3, A4); 500 m² / 10 working days (A1, A2); connections 600 m² and 20 working days; scattered zones 25 m by 3 m, 1 working day, within 5 km².","evidenceIds":["e3","e4","e5","e6","e12","e15","e19","e20","e18"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: arts. 15 to 16 (p-0ade4ca35bbc08626fb060eb, p-65a64b3f7d1091881cc476e7, p-3a533b8fc308af213deb3e43, the last outside the batch and cited for §§ 2 and 3) and 49 (p-3545b53a685f09a3a77e9b16).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here. The coordination obligation itself rests only on institutional impétrants (ordinance art. 24, first paragraph; art. 2, 8°); the own site of a non-institutional impétrant, such as a private contractor working for itself, is outside the coordination obligation, so this exemption is irrelevant to it. Ordinance art. 24 is in Book II, Title 4 of the ordinance, whose entry into force is also deferred (see the commencement limitation).","Art. 16 sits under 'TITRE 4. - LA COORDINATION DES CHANTIERS' (heading in p-0ade4ca35bbc08626fb060eb), which art. 49 put off to a later date, as it did for the ordinance's coordination title. On Justel's lists of implementing decrees read on 10 December 2026 Title 4 is not in force (see the commencement limitation), so art. 16 does not apply yet and must not be shown as applicable. Road classes are in annex 1 (image, not read).","For Flie: For a connection job the office could record that the customer's simultaneous request exists, as the company's own note. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-0466e487-2292-4c4f-a6ad-c25ecd13602c (§ 1) and lk-5a84bb25-7f24-45a0-8f05-bf319e8607a0 (§§ 2 and 3) (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. Remarks carried over: § 1, 1°, a), gives no area for class A0 roads, and the text does not say whether such sites can ever be exempt; in § 2, 4°, the Dutch column does not repeat 'each' (chacune); 'chantier mobile' (Dutch 'mobiele bouwplaats') is not defined in the decree or in art. 2 of the archived ordinance (source brussels-public-road-works-ordinance-2018). The preamble passage is cited from the Gazette text only.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out.","Unreviewed research proposition (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w21-468c-imp, after blind reviews run-lr5-opus-w21-468c-a and -b): actor narrowed to the institutional impétrant bound by ordinance art. 24 (quoted, e38 to e40); the grounds are stated as alternatives; the preamble remark moved from conditions to the action, labelled as non-binding context.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."]}
```

## lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6

- inputSha256: `417b51fed1baf301a37c93912440f90e00452163e0ad8148f66e6351bbbcf763`
- dependencyDigests: `{"lk-dedd4148-b177-461e-9a75-4565f64faa8e": "3fcefe0c25ee82d483f746afc62fae4add27f054287a12b26a5aff60d0f6d45a"}`
- passages: flemish-energy-decree-2010/p-d16733db86b5d91cd6bb3562 (context), flemish-energy-decree-2010/p-2df7698c0dd533daccfc6c6a (cited), flemish-energy-decree-2010/p-94a8f039c69a392a7051b3ca (context), flemish-energy-decree-2010/p-c9e3bb5ce5b8e3ce108c20fd (context), flemish-energy-decree-2010/p-817b2f4ff9f0fcb02cfaf197 (cited), flemish-energy-decree-2010/p-fa106950edd35e135b228501 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6","kind":"exception","title":"Energiebesluit art. 12.3.23 (expired transitional rule): until 1 January 2025 at the latest, an existing still-valid EPC for public buildings could be used for public buildings of at most 500 m2 to meet the art. 9.2.10/2 display duty (public buildings of at least 250 m2)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-2df7698c0dd533daccfc6c6a","versionId":"1431035","versionStart":"2023-01-01","quote":"In afwijking van artikel 9.2.10/2 kan tot uiterlijk 1 januari 2025 voor publieke gebouwen met een bruikbare vloeroppervlakte van maximaal 500 m2 een bestaand nog geldig energieprestatiecertificaat voor publieke gebouwen gebruikt worden om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-2df7698c0dd533daccfc6c6a","versionId":"1431035","versionStart":"2023-01-01","quote":"In afwijking van het eerste lid vervalt de geldigheid van het energieprestatiecertificaat voor publieke gebouwen als er een energieprestatiecertificaat voor niet-residentiële gebouwen of een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt wordt."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-2df7698c0dd533daccfc6c6a","versionId":"1431035","versionStart":"2023-01-01","quote":"Als de metingen voor de opmaak van het energieprestatiecertificaat publieke gebouwen opgestart zijn voor 1 januari 2023, mag het EPC publieke gebouwen door de energiedeskundige uiterlijk op 1 februari 2024 ingediend worden en kan de gebruiker het EPC publieke gebouwen gebruiken onder de voorwaarden, vermeld in het eerste en tweede lid, om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2."},{"sourceId":"flemish-energy-decree-2010","id":"e4","passageId":"p-817b2f4ff9f0fcb02cfaf197","versionId":"1483140","versionStart":"2023-09-07","quote":"De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft."}],"actor":{"text":"User of a public building with a useful floor area of at least 250 m2 (the person bound by art. 9.2.10/2) and at most 500 m2; for the late-submission rule, also the energy expert who submits the EPC for public buildings.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Could use an existing, still valid EPC for public buildings (instead of a non-residential EPC) to meet the art. 9.2.10/2 duty to display the cover page of a valid non-residential EPC visibly to the public.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Public building with a useful floor area of at most 500 m2 (500 m2 included); the derogated duty itself applies only from 250 m2, so in practice the window concerned public buildings of 250 to 500 m2.","evidenceIds":["e1","e4"]}],"exceptions":[{"text":"The validity of the EPC for public buildings lapses when an EPC for non-residential buildings or an EPC for small non-residential buildings is drawn up.","evidenceIds":["e2"]}],"timing":[{"text":"Usable until 1 January 2025 at the latest; the window has ended and gives no current exemption.","evidenceIds":["e1"]},{"text":"If the measurements for the EPC for public buildings started before 1 January 2023, the energy expert could submit it until 1 February 2024 at the latest, and the user could use it under the conditions of the first and second paragraphs.","evidenceIds":["e3"]}],"limitations":["Archived article 12.3.23., publisher version 1431035; start metadata 2023-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Expired transitional use; no current exemption inferred.","LR5 improvement 2026-12-16: bound each element to its own paragraph, stated the art. 9.2.10/2 display duty it derogates from (user of a public building of at least 250 m2; linked by EXCEPTION_TO to lk-dedd4148-b177-461e-9a75-4565f64faa8e) and that the window concerned 250 to 500 m2 and ended on 1 January 2025. Art. 12.3.23 version 1431035 and art. 9.2.10/2 version 1483140 are the only archived versions; the article was not repealed but its window has expired."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-dedd4148-b177-461e-9a75-4565f64faa8e","evidenceIds":["e1","e4"],"note":"Art. 12.3.23 opens 'In afwijking van artikel 9.2.10/2'; the target states the art. 9.2.10/2 display duty of the user of a public building of at least 250 m2."}]}
```

## lk-418079a9-d9db-4ef5-a172-5789419c84a5

- inputSha256: `63cc432d9c2d8642c96c29bfaa67dc2b5604661364848c79bba6674898216dbf`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-502b4d1bfe0bcab228caae5f (context), brussels-road-works-implementing-decree-2019-04-04/p-693bace06edd06251c7763d4 (cited), brussels-road-works-implementing-decree-2019-04-04/p-0ade4ca35bbc08626fb060eb (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (context), brussels-roadworks-decree-2019-gazette-annexes/p-e2e87a6c4f6812c05fb3f4fe (context), brussels-roadworks-decree-2019-gazette-annexes/p-a6c0319c9bf4c831c55a17c7 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-6d6ee8f49894fce66e23ebf7 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-1b432c3a4ea21e667f5db502 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2d5c034c47412483c9ad0af1 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cef10f737ad79ff95ee7ab64 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-418079a9-d9db-4ef5-a172-5789419c84a5","kind":"exception","title":"Brussels road-works decree of 4 April 2019, art. 14: exempt from the programming obligation that ordinance art. 22 places on institutional impétrants are sites not subject to the coordination obligation, sites between two crossroads with a footprint of at most 300 m² on class A0 roads or 2,500 m² on other road classes that are carried out in at most 30 working days, and mobile sites","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"Sont dispensés de programmation les chantiers suivants :"},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"1° Les chantiers qui ne sont pas soumis à l'obligation de coordination;"},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"a) dont l'emprise se situe entre deux carrefours et n'excède pas :"},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"- 300 m2 pour les voiries de classe A0"},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"- 2.500m2 pour les autres classes de voiries ;"},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"b) qui sont exécutés en 30 jours ouvrables maximum;"},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"3° Les chantiers mobiles."},{"id":"e8","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e9","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-a6c0319c9bf4c831c55a17c7","quote":"De volgende bouwplaatsen zijn vrijgesteld van programmatie:"},{"id":"e10","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-a6c0319c9bf4c831c55a17c7","quote":"1° Bouwplaatsen die niet onder de coördinatieverplichting vallen;"},{"id":"e11","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-a6c0319c9bf4c831c55a17c7","quote":"3° Mobiele bouwplaatsen."},{"id":"e12","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d5c034c47412483c9ad0af1","quote":"Onder voorbehoud van de in artikel 15, § 3, tweede lid, en in § 2 van het huidig artikel vermelde hypotheses, stellen de institutionele verzoekers de programmatie van hun bouwplaatsen die onderworpen zijn aan de uitvoeringsvergunning op vooraleer de oproep tot coördinatie te verzenden of de vergunningsaanvraag in te dienen."},{"id":"e13","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d5c034c47412483c9ad0af1","quote":"De programmatieverplichting heeft geen betrekking op de bouwplaatsen van de institutionele verzoekers betreffende activiteiten die deze verzoekers uitoefenen in een sector met vrije concurrentie, of activiteiten die onder de nationale defensie of de binnenlandse veiligheid vallen."},{"id":"e14","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d5c034c47412483c9ad0af1","quote":"De Regering mag andere bouwplaatsen van institutionele verzoekers vrijstellen van de programmatieverplichting wegens van hun minieme omvang of omwille van het gebrek aan relevantie van deze vereiste voor de betrokken bouwplaats."},{"id":"e15","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"8° Institutionele verzoeker : een van de volgende personen :"}],"actor":{"text":"The institutional impétrant (ordinance art. 2, 8°), which ordinance art. 22, § 1, obliges to programme its sites subject to the execution permit; the exemptions of art. 14 are adopted under art. 22, § 2, second paragraph ('other sites of institutional impétrants').","evidenceIds":["e8","e15","e12","e14"]},"action":{"text":"The listed sites are exempt from programming. Any one of the grounds 1°, 2° or 3° suffices; under 2° the conditions a) and b) are cumulative.","evidenceIds":["e1","e9","e14","e13"]},"conditions":[{"text":"Sites that are not subject to the coordination obligation.","evidenceIds":["e2","e10"]},{"text":"Sites whose footprint lies between two crossroads and does not exceed 300 m² on class A0 roads or 2,500 m² on other road classes, and that are carried out in at most 30 working days.","evidenceIds":["e3","e4","e5","e6"]},{"text":"Mobile sites.","evidenceIds":["e7","e11"]}],"quantities":[{"text":"300 m² (class A0) or 2,500 m² (other classes); 30 working days.","evidenceIds":["e4","e5","e6"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: arts. 13 to 16 (p-502b4d1bfe0bcab228caae5f, p-693bace06edd06251c7763d4, p-0ade4ca35bbc08626fb060eb, p-65a64b3f7d1091881cc476e7).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","Road classes A0 to A4 are defined in annex 1, an image not read here; Flie cannot classify a road. 'Chantier mobile' (Dutch 'mobiele bouwplaats') is not defined in the decree or in art. 2 of the archived ordinance (source brussels-public-road-works-ordinance-2018); who must programme and when follows the ordinance (Book II, title 3), not recorded here. The programming obligation itself rests only on institutional impétrants, for their sites subject to the execution permit (ordinance art. 22, § 1, e12); under art. 22, § 2, first paragraph (e13), it does not cover their sites for activities in a sector open to free competition or under national defence or internal security, and art. 22, § 1, also reserves the hyper-coordination case of art. 15, § 3, second paragraph (not examined here). The own site of a non-institutional impétrant, such as a private contractor working for itself, is not programmed at all, so this exemption is irrelevant to it; a contractor is concerned only when it works on an institutional impétrant's site.","For Flie: This is background for the office; no feature is proposed. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-526ff340-70e9-4b4f-b335-b2e953596956 (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out. Item 1° refers to the coordination obligation of the ordinance's Book II, title 4; the repeal of title 3 (coordination) of the ordinance of 3 July 2008 is deferred in the same way (art. 49, § 1, 7°, a)). How item 1° applies while that title is not in force was not determined.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w21-468c-imp, after blind review run-lr5-opus-w21-468c-b): actor narrowed to the institutional impétrant bound by ordinance art. 22 (quoted, e12 to e15) and the 'mainly ... not examined' remark replaced; the three grounds are stated as alternatives.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."]}
```

## lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e

- inputSha256: `973632056fb7172f2f094f535ab8ec7ccc0c5aee7f8584a49ff2d0e7d53abe5b`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-548792c22869b91fb5037903 (context), flemish-energy-decree-2010/p-340f1787b5a6bce02506ad24 (cited), flemish-energy-decree-2010/p-e750025e269678049f07e8e4 (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context), flemish-energy-climate-amending-decree-2026-05-29/p-d4008760a7613849a8f92e98 (context), flemish-energy-climate-amending-decree-2026-05-29/p-1ba85ef08a11d2f6708239f4 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context), flemish-energy-climate-amending-decree-2026-05-29/p-7369de9097f82bead196f68d (cited), flemish-energy-climate-amending-decree-2026-05-29/p-cb907779d5159db7e3920032 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-cefacaada930cd3bad7bd654 (context), flemish-energy-climate-amending-decree-2026-05-29/p-0360603777c6b42f29da643f (context), flemish-energy-decree-2010/p-215ae05d9965497802c88c0a (context), flemish-energy-decree-2010/p-893a202e173824c08b9cbd68 (cited), flemish-energy-decree-2010/p-648b5d0470274538d4c83dad (cited), flemish-energy-decree-2010/p-4577b1a19432b7e0c57f1fbb (context), flemish-energy-decree-2010/p-2a6a4f4d9a382749bbaf7847 (cited), flemish-energy-decree-2010/p-88d80fe10190fb0e8ebef65d (context), flemish-energy-decree-2010/p-f04ab4c63b1255d2da98e5bb (context), flemish-energy-decree-2010/p-0d7a0b9896860f2767e4af8a (context), flemish-energy-decree-2010/p-813471889569088b03547deb (cited), flemish-energy-decree-2010/p-c12a49528e75f9a0859180ea (context), flemish-energy-decree-2010/p-9dd578607033d0c805071eff (context), flemish-energy-decree-2010/p-09cbbac20817ce33b3c1fb25 (cited), flemish-energy-decree-2010/p-f8e4c49a6ceae211c344beb7 (context), flemish-energy-decree-2010/p-5f0b638e9bafb0b6ca4932b1 (context), flemish-energy-decree-2010/p-2f36d55dfde4a6ae2872574a (cited), flemish-energy-decree-2010/p-dd23119c211f2b63494b31fe (cited), flemish-energy-decree-2010/p-a7789b74068464c27b073368 (context), flemish-energy-decree-2010/p-4392e24cce9dc9abb9732827 (cited), flemish-energy-decree-2010/p-557acfb0c41390f261f225fb (context), flemish-energy-decree-2010/p-0b75e7832d44e4e17136701f (context), flemish-energy-decree-2010/p-c8c22825c5901228700013bb (cited), flemish-energy-decree-2010/p-bb395840a5aba82816657dca (context), flemish-energy-decree-2010/p-6c7b806b5c9da7a25684c2b7 (context), flemish-energy-decree-2010/p-d7f10e3f5ed7f7517edec9e2 (cited), flemish-energy-decree-2010/p-6dcf9f3166849e51f554d76b (context), flemish-energy-decree-2010/p-99fe2fa32788d88b11a7d188 (context), flemish-energy-decree-2010/p-3519dac65fe6aacaac2e171b (cited), flemish-energy-decree-2010/p-0307b6c0903f1b4851a35497 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e","kind":"deadline","title":"Flemish Energiebesluit art. 6.4.1/6, § 5, first paragraph (version from 1 January 2027): the premiums of arts. 6.4.1/1 to 6.4.1/5/1 can only be applied for after the final invoice for the works has been issued; most of these premiums are closed to new applications","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-340f1787b5a6bce02506ad24","versionId":"1545978","versionStart":"2027-01-01","quote":"De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt."},{"id":"e2","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Artikelen 17, 18 en 26 treden in werking op 1 januari 2027."},{"id":"e3","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-1ba85ef08a11d2f6708239f4","quote":"Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027."},{"id":"e4","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-cb907779d5159db7e3920032","quote":"Art. 18. In artikel 6.4.1/6, § 5, eerste lid van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt de zinsnede \"6.4.1/5/2, § 1,\" vervangen door de zinsnede \"6.4.1/5/1,\"."},{"id":"e5","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-7369de9097f82bead196f68d","quote":"Art. 17. In artikel 6.4.1/5/2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 december 2025 worden de volgende wijzigingen aangebracht:"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-340f1787b5a6bce02506ad24","versionId":"1545978","versionStart":"2027-01-01","quote":"In afwijking van paragraaf 5 kan de premie vermeld in artikel 6.4.1/1/6 worden aangevraagd op basis van een factuur voor het aangekochte en zelf geplaatste materiaal."},{"id":"e7","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-7369de9097f82bead196f68d","quote":"1° paragraaf 1 wordt opgeheven;\n2° paragraaf 2 wordt opgeheven;\n3° paragraaf 4 wordt opgeheven;"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-340f1787b5a6bce02506ad24","versionId":"1545978","versionStart":"2027-01-01","quote":"De premies, vermeld in artikel 6.4.1/1/6, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode 1 juli 2022 tot en met 30 juni 2024. De premie kan worden aangevraagd tot 24 maanden volgende op de factuurdatum."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden"},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-2a6a4f4d9a382749bbaf7847","versionId":"1536095","versionStart":"2026-01-01","quote":"Voor appartementsgebouwen waarvoor een vereniging van mede-eigenaars is opgericht, komen de premies, vermeld in artikel 6.4.1/1 en artikel 6.4.1/1/1, toe aan:"},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-648b5d0470274538d4c83dad","versionId":"1536065","versionStart":"2026-01-01","quote":"2° voor premieaanvragen ingediend vanaf 1 juli 2025 tot en met 28 februari 2026: 20% van de in aanmerking komende investeringskosten, exclusief btw."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-813471889569088b03547deb","versionId":"1536071","versionStart":"2026-01-01","quote":"Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend"},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-09cbbac20817ce33b3c1fb25","versionId":"1508095","versionStart":"2025-01-01","quote":"1/1/2023-31/12/2023 150 euro vermenigvuldigd met het geïnstalleerde vermogen van de geplaatste zonnepanelen"},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-09cbbac20817ce33b3c1fb25","versionId":"1508095","versionStart":"2025-01-01","quote":"De premie wordt op straffe van onontvankelijkheid aangevraagd samen met de aanmelding van de fotovoltaïsche installatie bij de elektriciteitsdistributienetbeheerder binnen uiterlijk drie maanden na de indienstname van de fotovoltaïsche installatie."},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-2f36d55dfde4a6ae2872574a","versionId":"1536094","versionStart":"2026-01-01","quote":"§4. Vanaf 1 januari 2021 kunnen geen nieuwe vouchers als vermeld in artikel 6.4.1/1/3, worden geactiveerd."},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-4392e24cce9dc9abb9732827","versionId":"1536094","versionStart":"2026-01-01","quote":"1° de aanvrager beschikt over een energieprestatiecertificaat dat niet ouder is dan 2019 en dat dateert van ten laatste 31 december 2025, waaruit blijkt dat de woning of het collectieve woongebouw energielabel E of F had, of de wooneenheid een energielabel D, E of F had;"},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-4392e24cce9dc9abb9732827","versionId":"1536094","versionStart":"2026-01-01","quote":"Binnen vijf jaar na de datum van het energieprestatiecertificaat, vermeld in het tweede lid, 1°, beschikt de aanvrager ook over een nieuw geldig energieprestatiecertificaat, opgemaakt vanaf 2 januari 2024."},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-4392e24cce9dc9abb9732827","versionId":"1536094","versionStart":"2026-01-01","quote":"De aanvraag van de uitbetaling van de premie, vermeld in het eerste lid, wordt ingediend bij de elektriciteitsdistributiebeheerder uiterlijk binnen twaalf maanden nadat de termijn van vijf jaar, vermeld in het derde lid, is verstreken."},{"id":"e19","sourceId":"flemish-energy-decree-2010","passageId":"p-dd23119c211f2b63494b31fe","versionId":"1536094","versionStart":"2026-01-01","quote":"§5. De premies waarop de aanvraagprocedure uit dit artikel, zoals van kracht op 1 januari 2025, van toepassing is, kunnen worden aangevraagd tot en met 30 juni 2026."},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-c8c22825c5901228700013bb","versionId":"1454224","versionStart":"2022-09-10","quote":"De elektriciteitsdistributienetbeheerder geeft voor investeringen die zijn uitgevoerd en gefactureerd vanaf 1 januari 2021 tot en met 31 december 2024 een premie"},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-c8c22825c5901228700013bb","versionId":"1454224","versionStart":"2022-09-10","quote":"De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum."},{"id":"e22","sourceId":"flemish-energy-decree-2010","passageId":"p-d7f10e3f5ed7f7517edec9e2","versionId":"1536097","versionStart":"2026-01-01","quote":"De premies, vermeld in dit artikel, kunnen uiterlijk tot 28 februari 2026 worden aangevraagd."},{"id":"e23","sourceId":"flemish-energy-decree-2010","passageId":"p-3519dac65fe6aacaac2e171b","versionId":"1536098","versionStart":"2026-01-01","quote":"De premies, vermeld in dit artikel, kunnen uiterlijk tot 28 februari 2026 worden aangevraagd."}],"actor":{"text":"Applicant for a premium of arts. 6.4.1/1 to 6.4.1/5/1: in most of these articles the investor who applies for it (for example art. 6.4.1/1, § 1); for works on common parts of apartment buildings with an association of co-owners, the premiums of arts. 6.4.1/1 and 6.4.1/1/1 go to that association (art. 6.4.1/2, § 2).","evidenceIds":["e1","e9","e10"]},"action":{"text":"Apply for the premiums of arts. 6.4.1/1 to 6.4.1/5/1 only after the final invoice for the works has been issued","evidenceIds":["e1","e4"]},"exceptions":[{"text":"For applications under art. 6.4.1/5/2, §§ 1, 2 and 4 made before 1 January 2027, arts. 6.4.1/5/2 and 6.4.1/6 as in force on 31 December 2026 keep applying (art. 66 of the decree of 29 May 2026).","evidenceIds":["e3"]},{"text":"By way of derogation from § 5, the premium of art. 6.4.1/1/6 can be applied for on an invoice for material that the investor bought and placed himself (§ 5/1, kept unchanged in this version). That premium can only be paid for invoices dated 1 July 2022 to 30 June 2024 and can be applied for up to 24 months after the invoice date (§ 5/1, last paragraph), so the derogation can no longer be used for applications after 30 June 2026 and has no effect for applications under this version from 1 January 2027.","evidenceIds":["e6","e8"]}],"timing":[{"text":"After final invoice","evidenceIds":["e1"]},{"text":"This version applies from 1 January 2027 (art. 69 of the decree of 29 May 2026, which brings its arts. 17, 18 and 26 into force on that date). In it, art. 18 of that decree replaced '6.4.1/5/2, § 1,' with '6.4.1/5/1,' in this paragraph, while art. 17 repeals art. 6.4.1/5/2, §§ 1, 2 and 4; the rule therefore no longer names a premium of art. 6.4.1/5/2.","evidenceIds":["e2","e4","e5","e7"]},{"text":"The rule matters only where a premium in the range can still be applied for. Art. 6.4.1/1 (version from 1 January 2026) sets premium amounts and caps only for applications submitted up to 28 February 2026; no rate is set for later applications.","evidenceIds":["e11"]},{"text":"Art. 6.4.1/1/1 (version from 1 January 2026) sets amounts for several categories for applications submitted from 1 March 2026 to 31 December 2027; for those premiums the rule still has effect under this version.","evidenceIds":["e12"]},{"text":"Art. 6.4.1/1/2 (version from 1 January 2025, rooftop photovoltaic installation) sets amounts only for installations commissioned from 1 January 2021 to 31 December 2023, and the premium must be applied for, on pain of inadmissibility, together with the notification of the installation within three months of commissioning, so no new application is possible.","evidenceIds":["e13","e14"]},{"text":"Art. 6.4.1/1/3 (total-renovation voucher): no new vouchers can be activated from 1 January 2021 (art. 6.4.1/1/4, § 4, first paragraph).","evidenceIds":["e15"]},{"text":"Art. 6.4.1/1/4 (version from 1 January 2026, deep-renovation premium) requires a starting EPC not older than 2019 and dated no later than 31 December 2025; within five years of that EPC the applicant must hold a new valid EPC drawn up from 2 January 2024, and the payment request is filed with the distribution system operator no later than twelve months after that five-year period, so payment requests remain possible after 2026. Its § 5 limits premiums to which the application procedure of the article as in force on 1 January 2025 applies to applications up to 30 June 2026.","evidenceIds":["e16","e17","e18","e19"]},{"text":"Art. 6.4.1/1/5 covers only investments carried out and invoiced from 1 January 2021 to 31 December 2024 and is payable only for invoices dated in the 24 months before the application date, so it cannot be obtained for an application made more than 24 months after 31 December 2024. Art. 6.4.1/1/6 is payable only for invoices dated 1 July 2022 to 30 June 2024 and can be applied for up to 24 months after the invoice date (§ 5/1 of this article), so no application under it is possible after 30 June 2026.","evidenceIds":["e20","e21","e8"]},{"text":"The premiums of arts. 6.4.1/5 and 6.4.1/5/1 (buildings other than dwellings and residential buildings) can each be applied for at the latest up to 28 February 2026.","evidenceIds":["e22","e23"]}],"limitations":["Successor of lk-c9514efe-219f-4eb4-8e4a-cd52f5c43a3d for publisher version 1545978 (from 2027-01-01), the version that replaces the one the earlier proposition quotes. Change: the rule no longer names art. 6.4.1/5/2, § 1; from the same date art. 17 of the amending decree repeals art. 6.4.1/5/2, § 1 (the interior lighting premium for non-residential buildings), § 2 (the premium for an investment shown by an energy study or audit) and § 4; §§ 1 and 2 show no text in the Codex future version, while § 3 (asbestos roof removal with new solar panels) remains. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md. Amending act: Flemish government decree of 29 May 2026 on various energy and climate provisions (Gazette 10 July 2026, numac 2026005059), read on 9 December 2026.","Version dates are publisher metadata, not verified legal applicability. Verify the authentic amending act and its commencement before relying on this; empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","LR5 improvement 2026-12-17: aligned with the corrected twin lk-c9514efe-219f-4eb4-8e4a-cd52f5c43a3d (orchestrator finding after wave 23): the version of art. 6.4.1/6 from 1 January 2027 (1545978) keeps § 5/1 with the same last paragraph, so the derogation is now limited to invoices dated 1 July 2022 to 30 June 2024 and the 24-month application window (e8). The earlier review record no longer binds this digest.","LR5 improvement 2026-12-17: after the final reviews of package lp-956b0f775ee2407ac043cc52, the article and paragraph were added to the title, the actor was named (investor, or association of co-owners under art. 6.4.1/2, § 2), the art. 18 replacement note was moved from exceptions to timing, and the application periods of the premiums in the range were added as timing from the archived arts. 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5 and 6.4.1/5/1 (one archived version each, no archived future version, not amended by the decree of 29 May 2026) and art. 6.4.1/6, § 5/1. On the archived texts, in the range only art. 6.4.1/1/1 (applications up to 31 December 2027) and payment requests under art. 6.4.1/1/4 remain open; arts. 6.4.1/3 and 6.4.1/4 show no text in the archived version and art. 6.4.1/2 grants no premium of its own. Whether supplements of total-renovation vouchers activated before 2021 can still be paid is not settled here (UNKNOWN). The earlier review record no longer binds this digest.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-energy-climate-amending-decree-2026-05-29 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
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

## lk-a9d074ce-bdc7-427d-af1f-aac58f01d2ff

- inputSha256: `fdbb9ce8f964bd5989ae6e9cf24c42e50c727d617d4ffda2c2cd35790d1cf09d`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-decree-2022-recopy-2026-12/p-1f87f3b7bbd76c898f012216 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-ec6b8df7f930f294fb64c300 (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-ad905c393986f0d45cd5eb2a (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-76b52eb2522bfce55221e04d (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-cdf145c3b50c9513fd2d00ef (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-4b7c312e6ac4afeb086f5092 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-a792a34fd0ee9a642ae00192 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-37e29f8f508b711580483ee2 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-fb2f0c1d4723a3df8543c369 (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-e126bd7bc5c04ac737db4779 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a9d074ce-bdc7-427d-af1f-aac58f01d2ff","kind":"financial","title":"Brussels RENOLUTION premium decree of 31 March 2022, arts. 1, 10°, 19° and 20°, 5, 6 and 13, 1°, a): only works on a dwelling or residential building in the Brussels-Capital Region built at least ten years before the year of application qualify, for works on the minister's list (renovation or façade embellishment), and only if the necessary authorisations, including planning permits, were obtained before the works were carried out and before the application; the file states the permit number where a permit is required","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-ec6b8df7f930f294fb64c300","quote":"Art. 5. Kunnen worden gesubsidieerd:"},{"id":"e2","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-ec6b8df7f930f294fb64c300","quote":"uitgevoerd aan een woning, een voor huisvesting bestemd gebouw of een gevel van een woning of van een voor huisvesting bestemd gebouw dat werd gebouwd minstens 10 jaar voor het jaar van indiening van de premieaanvraag, en"},{"id":"e3","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-ec6b8df7f930f294fb64c300","quote":"- de werken waarvoor de noodzakelijke toelatingen, waaronder de stedenbouwkundige vergunningen, werden verkregen voorafgaand aan hun uitvoering en aan de indiening van de premieaanvraag."},{"id":"e4","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-cdf145c3b50c9513fd2d00ef","quote":"Woning of voor huisvesting bestemd gebouw: het huis, het appartement het gebouw of het deel van een gebouw, gelegen in het Brussels Hoofdstedelijk Gewest, gebouwd minstens tien jaar voor het jaar van de indiening van de premieaanvraag, na werken en in hoofdorde bestemd als hoofdverblijfplaats van een of meerdere personen. In het kader van een goed dat gedwongen mede-eigenaars toebehoort, dient het gebouw voor 80 % als woning te zijn bestemd;"},{"id":"e5","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-cdf145c3b50c9513fd2d00ef","quote":"Gevelverfraaiingswerken: de werken, opgenomen in de lijst die de Minister samenstelt op grond van artikel 6 van dit besluit, meer bepaald werken om het goed in zijn oorspronkelijke staat te herstellen, de renovatie of de opwaardering van het geheel van de gevels, met betrekking tot een woning of een gebouw dat voor huisvesting is bestemd, dat:"},{"id":"e6","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-cdf145c3b50c9513fd2d00ef","quote":"a) hetzij vanaf de openbare ruimte zichtbaar is;"},{"id":"e7","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-cdf145c3b50c9513fd2d00ef","quote":"b) hetzij maximum twaalf meter inspringt ten opzichte van de grens tussen het private terrein en de openbare weg;"},{"id":"e8","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-cdf145c3b50c9513fd2d00ef","quote":"Renovatiewerken: de werken, opgenomen in de lijst die de minister samenstelt op grond van artikel 6 van dit besluit."},{"id":"e9","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-ad905c393986f0d45cd5eb2a","quote":"Art. 6. De gedetailleerde lijst van de werken die voor de premie in aanmerking komen, van de toegestane werkwijzen en materialen, evenals van de prijzen die voor de berekening van de financiële tegemoetkoming in aanmerking worden genomen, worden bepaald door de Minister."},{"id":"e10","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-fb2f0c1d4723a3df8543c369","quote":"a) wanneer de handelingen en werken waarop de premieaanvraag betrekking heeft, een voorafgaande stedenbouwkundige vergunning vereisen, de aanwijzing dat de werken vereisen dat vooraf een stedenbouwkundige wordt verkregen en het nummer van de verkregen stedenbouwkundige vergunning."},{"id":"e11","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-cdf145c3b50c9513fd2d00ef","quote":"c) en dat, in beide gevallen, mandelig is."}],"actor":{"text":"The premium applicant (customer); the condition concerns the works the contractor carries out for that customer.","evidenceIds":["e1"]},"action":{"text":"Works are eligible only if they are on the minister's list and are carried out on a dwelling or residential building in the Brussels-Capital Region built at least ten years before the year of the application, mainly used as a main residence after the works.","evidenceIds":["e1","e2","e4","e9"]},"conditions":[{"text":"The necessary authorisations, including planning permits, were obtained before the works were carried out and before the application was filed.","evidenceIds":["e3"]},{"text":"Where the works require a prior planning permit, the application states that and gives the number of the permit obtained.","evidenceIds":["e10"]},{"text":"Façade-embellishment works concern the façades of a dwelling or residential building that is either visible from the public space or set back at most twelve metres from the boundary with the public road, and that in both cases is 'mandelig' (art. 1, 19°, c), a cumulative element not interpreted here); renovation works are those on the minister's list.","evidenceIds":["e5","e6","e7","e11","e8"]},{"text":"For a building owned by forced co-owners, the building must be 80 % intended for housing.","evidenceIds":["e4"]}],"quantities":[{"text":"Building at least ten years old, counted to the year of application; façade set back at most 12 m; 80 % housing use for co-owned buildings.","evidenceIds":["e2","e7","e4"]}],"limitations":["Package rq-b9db0ce0afa8444e974dcd48767d5ed5. Passages read: arts. 1 (10°, 19°, 20°), 5, 6 and 13; the list of works of art. 1, 20° continues in p-d73d8c1abccf90ba661c9214 (outside the batch, read: works for the regional planning regulation, quality improvement and energy saving).","Source: Justel consolidated Dutch text of the Brussels government decree of 31 March 2022 on premiums for improving the housing environment (published 4 May 2022, in force 31 March 2022, art. 23). The copy shows no later amendment. The Justel list of implementing decrees of this decree, archived on 10 December 2026 (brussels-renovation-premiums-decree-2022-implementing-decrees-list, secondary source), names only two: the ministerial decree of 31 March 2022 (Gazette 8 June 2022) and its amending ministerial decree of 19 December 2022 (Gazette 20 January 2023). No implementing decree published after January 2023 is listed as of that date. The list does not show amendments of the government decree itself; the source register records that the current Justel page of the decree, read on 10 December 2026 but not kept, gave the same text as this copy. A decree published but not yet linked by Justel cannot be ruled out. Whether the scheme still accepts applications was not verified; no source read says so.","Art. 1, 19°, c) adds a third element ('en dat, in beide gevallen, mandelig is') whose meaning for a street façade is unclear in the extraction; it was not interpreted. The list of works is in annex I of the ministerial decree, see the separate proposition on that decree.","For Flie: A site that holds the planning permit number and its date could let the office see, before works start, whether the customer's premium file will have the permit reference it needs; Flie does not decide whether a permit is required. Flie never applies for a premium, computes an amount, or tells a customer that works qualify; the customer and the administration decide.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: the quotations from brussels-renovation-premiums-decree-2022 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75

- inputSha256: `7b6b623e42b0d0f4f0b5c7647073f6f0ed5c699a33a879f3d29c47c59193bbe1`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-c9e3bb5ce5b8e3ce108c20fd (context), flemish-energy-decree-2010/p-817b2f4ff9f0fcb02cfaf197 (cited), flemish-energy-decree-2010/p-fa106950edd35e135b228501 (context), flemish-energy-decree-2010/p-0b569ef6c80341f0b276a9de (context), flemish-energy-decree-2010/p-1a55164cf8b94935d4cb9031 (cited), flemish-energy-decree-2010/p-f50004e7d9f57bc9a33c9785 (context), flemish-energy-decree-2010/p-d16733db86b5d91cd6bb3562 (context), flemish-energy-decree-2010/p-2df7698c0dd533daccfc6c6a (cited), flemish-energy-decree-2010/p-94a8f039c69a392a7051b3ca (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75","kind":"obligation","title":"Flemish Energy Decision art. 9.2.10/2, first and third paragraphs: the user of a public building of at least 250 m² displays the front page of a valid non-residential energy performance certificate where the public can see it; a valid certificate from construction may be used instead","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-817b2f4ff9f0fcb02cfaf197","versionId":"1483140","versionStart":"2023-09-07","quote":"De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-1a55164cf8b94935d4cb9031","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"83° publiek gebouw : gebouw dat vaak door het publiek wordt bezocht omdat er een publieke organisatie in is gevestigd;"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-817b2f4ff9f0fcb02cfaf197","versionId":"1483140","versionStart":"2023-09-07","quote":"kan de gebruiker, eigenaar of de houder van een zakelijk recht die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichting, vermeld in het eerste en tweede lid."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-2df7698c0dd533daccfc6c6a","versionId":"1431035","versionStart":"2023-01-01","quote":"In afwijking van artikel 9.2.10/2 kan tot uiterlijk 1 januari 2025 voor publieke gebouwen met een bruikbare vloeroppervlakte van maximaal 500 m2 een bestaand nog geldig energieprestatiecertificaat voor publieke gebouwen gebruikt worden"}],"actor":{"text":"The user of a public building.","evidenceIds":["e1"]},"action":{"text":"Display the front page of a valid energy performance certificate for non-residential buildings in a place visible to the public, in the building or non-residential unit it concerns.","evidenceIds":["e1"]},"conditions":[{"text":"The building is a public building: one that the public visits often because a public organisation is established in it (art. 1.1.1, § 2, 83°).","evidenceIds":["e2"]},{"text":"Its usable floor area is at least 250 m².","evidenceIds":["e1"]}],"exceptions":[{"text":"A user, owner or holder of a right in rem who already has a valid certificate from construction covering the whole building or unit may use that certificate instead.","evidenceIds":["e3"]}],"timing":[{"text":"Ended transitional rule (art. 12.3.23): until 1 January 2025 at the latest an existing, still valid certificate for public buildings could be used for public buildings of at most 500 m² usable floor area.","evidenceIds":["e4"]}],"quantities":[{"text":"At least 250 m² usable floor area.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen text of the Energy Decision, art. 9.2.10/2 in the version that Codex starts on 7 September 2023. The amending decree, the Gazette text and later changes were not read, so the legal start date is not stated here.","The definition of a public building is quoted from the version of art. 1.1.1 that Codex starts on 20 July 2026. A version from 1 January 2027 is also archived and has the same definition.","How long a certificate stays valid, who may draw it up and what counts as a public organisation are set by other provisions that were not read for this record.","The owner's duty to give the user a copy is a separate rule: lk-f38892ba-f78b-4ede-9c7c-35de470f567c.","LR7-D correction 2026-12-23: split from lk-dedd4148-b177-461e-9a75-4565f64faa8e. The user's duty to display the certificate (first and third paragraphs).","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company, building or product is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The archived Codex version of art. 9.2.10/2 starts on 2023-09-07; that is publisher metadata, and the amending decree was not read."},"applicationUntil":{"status":"UNKNOWN","note":"Not established from an amending or repealing instrument."},"verifiedOn":"2026-12-23"},"relationships":[{"type":"SPLIT_FROM","target":"lk-dedd4148-b177-461e-9a75-4565f64faa8e","evidenceIds":["e1"],"note":"The user's duty to display the certificate (first and third paragraphs)."}]}
```

## lk-f456eb77-f2b9-4ad8-b89c-4bac2252d513

- inputSha256: `998fab76fa70ea8eeff5240b9fe3d6b5ed13be79a2d4e714cde5c2914dab7780`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cb3c02aa292529715ed5aeb0 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4badd7aecc225654b2b96b1e (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2d6a8ce5cd4f5cb02199ae9e (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0cffdbec3f23f698ee8e3028 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0feb4e2c164e7e1facb1785 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-7d8a34fd5ad3e97b6db051e5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f456eb77-f2b9-4ad8-b89c-4bac2252d513","kind":"deadline","title":"Brussels ordinance of 3 May 2018 on works on the public road, art. 56: the holder of an execution permit or its delegate must file, at the latest five working days before the start, either a start notice with the exact start date or a notice of abandonment; while a request to change the start date is pending, the worksite may not start, and after a changed permit a modified start notice is filed immediately","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4badd7aecc225654b2b96b1e","quote":"De verzoeker of zijn afgevaardigde die de uitvoeringsvergunning heeft gekregen dient ten laatste vijf werkdagen vóór de start van de bouwplaats het volgende document in :\n- ofwel een bericht van opstarting van de bouwplaats, met vermelding van de exacte datum van het begin van de bouwplaats ;\n- ofwel een bericht van afzien van de bouwplaats."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4badd7aecc225654b2b96b1e","quote":"Wordt er, vóór aanvang van de bouwplaats, een verzoek of een voorstel ingediend tot wijziging van de begindatum van de bouwplaats zoals voorzien in de uitvoeringsvergunning, dan mag de bouwplaats niet beginnen zolang er geen uitspraak is gedaan over dit verzoek of dit voorstel."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4badd7aecc225654b2b96b1e","quote":"dient de verzoeker of zijn afgevaardigde die naderhand een gewijzigde uitvoeringsvergunning wat betreft de begindatum van de bouwplaats heeft ontvangen onmiddellijk een wijzigingsbericht van opstarting van bouwplaats in"},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0feb4e2c164e7e1facb1785","quote":"- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;"},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-0cffdbec3f23f698ee8e3028","quote":"Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden."}],"actor":{"text":"The applicant who obtained the execution permit, or its delegate (which can be the contractor); for coordinated worksites, the lead applicant.","evidenceIds":["e1","e4"]},"action":{"text":"File a start notice with the exact start date, or a notice of abandonment.","evidenceIds":["e1"]},"conditions":[{"text":"A pending request or proposal to change the permitted start date blocks the start until decided.","evidenceIds":["e2"]}],"exceptions":[{"text":"The Book's provisions do not apply, unless stated otherwise, to worksites exempt from both the execution permit and special execution conditions.","evidenceIds":["e5"]}],"timing":[{"text":"At the latest five working days before the start.","evidenceIds":["e1"]},{"text":"Immediately after receiving a permit amended as to the start date.","evidenceIds":["e3"]}],"limitations":["Archived Justel text of the Brussels ordinance of 3 May 2018 on works on the public road (SHA-256 4b17bfff…); Justel records no amendments and no text update. Entry into force: the Justel note under art. 95 and art. 49, § 1 of the implementing decree of 4 April 2019 (archived; proposition lk-13e180eb) put the ordinance in force on 1 October 2019, except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph, and part of art. 91, which take effect on a date still to be set; art. 56 is not among those exceptions. Later amendments were not verified.","The article does not say through which channel the notice is filed; time limits run from validation in the information system (art. 4). Starting a permitted worksite without the start notice, or abandoning it without the notice of abandonment, is subject to an administrative fine (art. 81 § 3, proposition lk-96cad648), and art. 26 of the implementing decree of 4 April 2019 has the site manager named at the latest in the start notice (lk-23cf63e2).","A site plan in Flie could show the latest filing day as a reminder; the filing itself remains in the official system.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### brussels-road-works-implementing-decree-2019-04-04 p-29bb94a4656a6e71b33425b4 (context by lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde)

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

### brussels-road-works-implementing-decree-2019-04-04 p-c3c60b9aabb1c152eaa64e1c (cited by lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde)

```text
Art. 38. Circulation des usagers actifs
§ 1er. Lorsqu'un chantier interrompt un cheminement destiné aux usagers actifs, un couloir de contournement est mis en place, qui répond aux exigences listées à l'annexe 4, titre III, du présent arrêté.
Celles des conditions énoncées à l'annexe 4, titre III, auxquelles le cheminement que le chantier interrompt ne répond pas lui-même ne sont pas applicables dans le cadre du chantier.
Si les caractéristiques de la voirie et/ou du chantier ne permettent pas d'établir un couloir de contournement dans l'emprise du chantier, la circulation est déviée, au moyen de la signalisation routière imposée par le Code de la route :
1° en ce qui concerne les cyclistes, sur la chaussée;
2° en ce qui concerne les autres usagers actifs, sur le trottoir opposé ou, à défaut, sur une autre portion de la voirie.
§ 2. Lorsque le passage des engins de chantier ou la manutention des charges interfère avec la circulation des usagers de la voirie, des signaleurs sont positionnés de part et d'autre de tout endroit présentant un danger de manière à assurer la sécurité de ces usagers.
```

### brussels-road-works-implementing-decree-2019-04-04 p-657425483305795fa8dcb986 (context by lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde)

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

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-6c4b405c4040499ddbc00aee (context by lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde, lk-2a32c34a-af64-426e-92af-8ec21311048b, lk-418079a9-d9db-4ef5-a172-5789419c84a5)

```text
Artikel 1. Deze ordonnantie regelt een aangelegenheid als bedoeld in artikel 39 van de Grondwet.
Ze beoogt meer in bijzonderheid de gedeeltelijke omzetting van de Richtlijn 2014/61/EU van het Europees Parlement en de Raad van 15 mei 2014 inzake maatregelen ter verlaging van de kosten van de aanleg van elektronische communicatienetwerken met hoge snelheid.
Definities
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-b51de4c08855bebdeffe11ad (cited by lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde, lk-2a32c34a-af64-426e-92af-8ec21311048b, lk-418079a9-d9db-4ef5-a172-5789419c84a5, lk-53adc056-bb38-41ee-86c1-a222d40f61fc)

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

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-5d800fe704f720602f9ff44a (cited by lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde, lk-2a32c34a-af64-426e-92af-8ec21311048b, lk-418079a9-d9db-4ef5-a172-5789419c84a5, lk-53adc056-bb38-41ee-86c1-a222d40f61fc)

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

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-63bd9d1523fbc46c063470d3 (context by lk-1a2fe61d-a2a0-4838-bffe-1439139ebcde, lk-53adc056-bb38-41ee-86c1-a222d40f61fc)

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

### brussels-road-works-implementing-decree-2019-04-04 p-dd8a89de1a2e778e114add9f (context by lk-2a32c34a-af64-426e-92af-8ec21311048b)

```text
Art. 48. Disposition transitoire
Les dossiers de demande d'autorisation d'exécution de chantier qui ont fait l'objet d'un accusé de réception de dossier complet conformément à l'article 36 de l'ordonnance du 3 juillet 2008 relative aux chantiers en voirie sont instruits conformément aux dispositions de l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 30 janvier 2014 relatif à la coordination des chantiers en voirie exécutant le Livre II, Titre 4, CHAPITRE 1er et CHAPITRE 2, section 1re et section 2 de cette ordonnance. Pour le surplus, les dispositions du présent arrêté leur sont applicables.
```

### brussels-road-works-implementing-decree-2019-04-04 p-3545b53a685f09a3a77e9b16 (cited by lk-2a32c34a-af64-426e-92af-8ec21311048b)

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

### brussels-road-works-implementing-decree-2019-04-04 p-3a510a8eda572446286a27ed (context by lk-2a32c34a-af64-426e-92af-8ec21311048b)

```text
Art. 50. Le Ministre ayant la Mobilité dans ses attributions est chargé de l'exécution du présent arrêté.
ANNEXES.
Art. N.
(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2019, p. 41263)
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

### flemish-energy-decree-2010 p-d16733db86b5d91cd6bb3562 (context by lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6, lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75)

```text
De verplichtingen zoals vermeld in artikel 9.3.1 worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter. Wanneer er meerdere eigenaars, opstalhouders of erfpachters zijn, rust deze verplichting op elk van hen.
```

### flemish-energy-decree-2010 p-2df7698c0dd533daccfc6c6a (cited by lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6, lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75)

```text
In afwijking van artikel 9.2.10/2 kan tot uiterlijk 1 januari 2025 voor publieke gebouwen met een bruikbare vloeroppervlakte van maximaal 500 m2 een bestaand nog geldig energieprestatiecertificaat voor publieke gebouwen gebruikt worden om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2.
In afwijking van het eerste lid vervalt de geldigheid van het energieprestatiecertificaat voor publieke gebouwen als er een energieprestatiecertificaat voor niet-residentiële gebouwen of een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt wordt.
Als de metingen voor de opmaak van het energieprestatiecertificaat publieke gebouwen opgestart zijn voor 1 januari 2023, mag het EPC publieke gebouwen door de energiedeskundige uiterlijk op 1 februari 2024 ingediend worden en kan de gebruiker het EPC publieke gebouwen gebruiken onder de voorwaarden, vermeld in het eerste en tweede lid, om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2.
```

### flemish-energy-decree-2010 p-94a8f039c69a392a7051b3ca (context by lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6, lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75)

```text
§ 1. Onder de voorwaarden, vermeld in dit artikel, kunnen schulden kwijtgescholden worden die het OCMW heeft ten aanzien van het Vlaamse Gewest in het kader van de toekenning van steun voor energetische renovatieprojecten van noodkoopwoningen, nadat een noodkoper in gebreke is gebleven bij de terugbetaling van een noodkooplening.
De kwijtschelding wordt beperkt tot het bedrag van de onbetaalde hoofdsom van de noodkooplening waarvoor de noodkoper in gebreke blijft, verminderd met een franchise van 750 euro per individuele lening die ten laste blijft van het OCMW.
De kwijtschelding kan alleen worden ingeroepen nadat het OCMW de lening aan de noodkoper heeft opgezegd overeenkomstig de bepalingen die zijn opgenomen in de leningsovereenkomst die is afgesloten tussen het OCMW en de noodkoper, en nadat het OCMW aanspraak heeft gemaakt op de realisatie van de gestelde zakelijke en persoonlijke zekerheden.
Als een kwijtschelding is verleend, worden alle bedragen die het OCMW ontvangt van de noodkoper die in gebreke blijft, onmiddellijk overgemaakt aan het Vlaamse Gewest. Daarbij kunnen eventuele gerechtskosten die met de verdere invordering gepaard gaan, in mindering worden gebracht.
Als de kwijtschelding volledig of gedeeltelijk wordt geweigerd door een fout of nalatigheid van het OCMW, ongeacht enig opzet daartoe, wordt de uitstaande schuld ten aanzien van het Vlaamse Gewest en voor het bedrag dat niet kwijtgescholden wordt, door het OCMW afgelost. Het VEKA kan daarvoor de modaliteiten bepalen.
```

### flemish-energy-decree-2010 p-c9e3bb5ce5b8e3ce108c20fd (context by lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6, lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75)

```text
De verplichting, vermeld in artikel 9.2.8, §1, eerste lid en artikel 9.2.8/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in artikel 9.2.8, § 1, eerste lid en artikel 9.2.8/1, §1, eerste lid.
```

### flemish-energy-decree-2010 p-817b2f4ff9f0fcb02cfaf197 (cited by lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6, lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75)

```text
De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft.
Als de gebruiker van het publieke gebouw, vermeld in het eerste lid, niet tegelijkertijd ook de eigenaar, of de houder van een zakelijk recht de erfpachter of de opstalhouder ervan is, dan wordt door de eigenaar, of de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het publieke gebouw bestaat door respectievelijk de erfpachter of de opstalhouder, een kopie van het geldig energieprestatiecertificaat niet-residentiële gebouwen aan de gebruiker bezorgd.
In afwijking van het eerste en tweede lid, kan de gebruiker, eigenaar of de houder van een zakelijk recht die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichting, vermeld in het eerste en tweede lid.
```

### flemish-energy-decree-2010 p-fa106950edd35e135b228501 (context by lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6, lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75)

```text
In afwijking van artikel 9.2.1, § 5 en onverminderd artikel 9.2.5 komen vanaf 1 januari 2022 enkel nog energieprestatiecertificaten residentiële gebouwen die zijn opgemaakt vanaf 1 januari 2019 in aanmerking voor de verplichting, vermeld in artikel 9.2.3 en artikel 9.2.3/1.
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

### flemish-energy-decree-2010 p-548792c22869b91fb5037903 (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2010 p-340f1787b5a6bce02506ad24 (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§5. De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt.
De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
Het ventilatiesysteem, vermeld in artikel 6.4.1/1/3, eerste lid, kan alleen worden aangemeld voor facturen die gedateerd zijn in de periode van 24 maanden die voorafgaan aan de datum van de aanmelding.
Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten.
Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1.
§5/1. In afwijking van paragraaf 5 kan de premie vermeld in artikel 6.4.1/1/6 worden aangevraagd op basis van een factuur voor het aangekochte en zelf geplaatste materiaal. Deze factuur vermeldt minstens de volgende gegevens:
1° naam en adres van de investeerder;
2° de soort, het merk en het type van het isolatiemateriaal;
3° de kostprijs van het materiaal;
4° het aantal vierkante meter isolatiemateriaal;
5° de dikte van het isolatiemateriaal;
6° de Rd-waarde van het isolatiemateriaal.
De som van de premie, vermeld in artikel 6.4.1/1/6, tweede lid, en de verhoging, vermeld in artikel 6.4.1/1/6, derde lid, inclusief de premie, vermeld in artikel 6.4.1/1/3, is begrensd tot 100% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premies, vermeld in artikel 6.4.1/1/6, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode 1 juli 2022 tot en met 30 juni 2024. De premie kan worden aangevraagd tot 24 maanden volgende op de factuurdatum.
```

### flemish-energy-decree-2010 p-e750025e269678049f07e8e4 (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§6. In afwijking van 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/1/6 en 6.4.1/6 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-af3bdf0dcf39ffa497ece9d5 (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
Art. 69. Artikel 48 treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
Artikelen 31 en 42 treden in werking op 1 juli 2026.
Artikelen 43 tot en met 47 treden in werking op 1 september 2026.
Artikelen 17, 18 en 26 treden in werking op 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-737d3511083b71c08399e922 (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
Art. 70. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het klimaat, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
Brussel, 29 mei 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
H. BONTE
```

### flemish-energy-climate-amending-decree-2026-05-29 p-d4008760a7613849a8f92e98 (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
Art. 65. Artikel 36 van het decreet van 27 februari 2026 houdende diverse bepalingen inzake energie en klimaat treedt in werking op 1 september 2026.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-1ba85ef08a11d2f6708239f4 (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-b4c1b17f3920475d6ff06b0f (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
Art. 67. Artikel 7.4.4, § 1, eerste lid, laatste zin van het Energiebesluit van 19 november 2010, zoals van kracht vóór de datum van de inwerkingtreding van artikel 25, 2° van dit besluit, blijft van toepassing op projecten waarvoor de steunaanvragen voor de datum van de inwerkingtreding van artikel 25, 2° van dit besluit zijn ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-7369de9097f82bead196f68d (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
Art. 17. In artikel 6.4.1/5/2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 december 2025 worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt opgeheven;
2° paragraaf 2 wordt opgeheven;
3° paragraaf 4 wordt opgeheven;
4° in paragraaf 5, eerste lid wordt de zin "De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw." opgeheven;
5° in paragraaf 5, eerste lid wordt de zinsnede "2," opgeheven;
6° in paragraaf 5, eerste lid wordt de zinsnede "en 4," opgeheven;
7° in paragraaf 5, worden het tweede lid tot en met het derde lid opgeheven;
8° in paragraaf 6 wordt de zinsnede "1, 2," opgeheven;
9° in paragraaf 6 wordt de zinsnede "en 4" opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-cb907779d5159db7e3920032 (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
Art. 18. In artikel 6.4.1/6, § 5, eerste lid van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt de zinsnede "6.4.1/5/2, § 1," vervangen door de zinsnede "6.4.1/5/1,".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-cefacaada930cd3bad7bd654 (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
Art. 19. In artikel 6.4.1/6/3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 juni 2023 en gewijzigd bij de besluiten van de Vlaamse Regering van 4 maart 2025 en 12 december 2025 worden de volgende wijzigingen aangebracht:
1° het tweede lid wordt vervangen door wat volgt:
"Om in aanmerking te komen voor de tegemoetkomingen, vermeld in artikel 6.4.1/8, bedraagt het inkomen van de afnemer niet meer dan:
1° 29.220 euro voor een alleenstaande;
2° 43.820 euro voor een alleenstaande met één persoon ten laste, te verhogen met 4.320 euro per bijkomende persoon ten laste;
3° 43.820 euro voor andere personen, te verhogen met 4.320 euro per persoon ten laste.";
2° het derde lid wordt vervangen door wat volgt:
"De bedragen, vermeld in het tweede lid, worden gekoppeld aan het gezondheidsindexcijfer, vermeld in artikel 5.187, vijfde en zesde lid, van het Besluit Vlaamse Codex Wonen van 2021.";
3° het vierde lid wordt opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-0360603777c6b42f29da643f (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
Art. 16. In artikel 5.7.1, eerste lid, 1°, o) van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, worden de woorden "professioneel invorderingsbureau" vervangen door de zinsnede "onderneming die voor rekening van de leverancier onbetaalde schulden minnelijk zal invorderen of die tegen betaling overgenomen schuldvorderingen minnelijk zal invorderen, in het kader van de toepassing van artikel XIX.20, § 1 van het Wetboek van economisch recht".
```

### flemish-energy-decree-2010 p-215ae05d9965497802c88c0a (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§ 7. In afwijking van paragraaf 1 tot en met 4 komen dossiers waarbij de omgevingsvergunning voor stedenbouwkundige handelingen werd aangevraagd vanaf de dag dat voor de werken en doelgroep die het voorwerp uitmaakt van deze premie een btw-verlaging van minder dan 21% in werking treedt, niet in aanmerking voor de sloop-en-heropbouwpremie indien zij op basis van de federale btw-wetgeving in aanmerking kunnen komen voor de btw-verlaging van minder dan 21% bij sloop en heropbouw.
```

### flemish-energy-decree-2010 p-893a202e173824c08b9cbd68 (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§1. Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, woongebouwen en collectieve woongebouwen of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:
1° een premie voor nieuwe dak- of zoldervloerisolatie die door een aannemer is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 4 euro/m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 8 euro/m2 begrensd op 100 m2
2° een premie voor nieuwe spouwmuurisolatie die door een aannemer in een buitenmuur is geplaatst. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 5 euro/m2 / de gebruikte materialen, de plaatsingstechnieken en de plaatsers voldoen volledig aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 5 euro/m2 de premies vermeld, in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
3° een premie voor nieuwe isolatie die door een aannemer aan de buitenkant van een buitenmuur is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 30 euro per m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 15 euro per m2 de premies, vermeld in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
4° een premie voor isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 15 euro per m2 / de uitgevoerde werkzaamheden worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie als vermeld in artikel 8.5.1, §1, 8°, van dit besluit. Als die aannemer niet beschikt over het certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie, vermeld in artikel 8.5.1, §1, 8°, van dit besluit, wordt de kwaliteitsvolle uitvoering gevalideerd door een persoon die beschikt over dat certificaat.
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 10 euro per m2 de premies, vermeld in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
5° een premie voor nieuwe vloerisolatie die een aannemer op volle grond heeft geplaatst of nieuwe isolatie die een aannemer op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 6 euro/m2 /
```

### flemish-energy-decree-2010 p-648b5d0470274538d4c83dad (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 6 euro/m2 begrensd op 75 m2
6° een premie voor nieuwe oppervlaktebeglazing die een aannemer heeft geplaatst, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 16 euro/m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 30 euro/m2 begrensd op 20 m2
De premies, vermeld in het eerste lid, worden op de volgende wijze begrensd:
1° voor premieaanvragen ingediend tot en met 30 juni 2025: 40% van de in aanmerking komende investeringskosten, exclusief btw;
2° voor premieaanvragen ingediend vanaf 1 juli 2025 tot en met 28 februari 2026: 20% van de in aanmerking komende investeringskosten, exclusief btw.
Voor huishoudelijke afnemers die zijn aangesloten op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief, zijn de volgende verhogingen van toepassing op eindfacturen vanaf 1 januari 2021 en premieaanvragen die vóór 1 juli 2025 zijn ingediend:
1° de premie, vermeld in het eerste lid, 1°, wordt verhoogd met 2 euro per m2;
2° de premie, vermeld in het eerste lid, 2°, wordt verhoogd met 2,5 euro per m2;
3° de premie, vermeld in het eerste lid, 3°, wordt verhoogd met 15 euro per m2;
4° de premie, vermeld in het eerste lid, 4°, wordt verhoogd met 7,5 euro per m2;
5° de premie, vermeld in het eerste lid, 5°, wordt verhoogd met 3 euro per m2;
6° de premie, vermeld in het eerste lid, 6°, wordt verhoogd met 8 euro per m2.
De som van de premie, vermeld in het eerste lid, en de verhoging, vermeld in het derde lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste dak- of zoldervloerisolatie, vermeld in het eerste lid, 1°, wordt verhoogd met 8 euro per m2 als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021. De som van de premie, vermeld in het eerste lid, 1°, de verhoging, vermeld in het derde lid, 1°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in het eerste lid, 3°, wordt verhoogd met 8 euro per m2 als de plaatsing van isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021 en aanvragen die vóór 1 juli 2025 zijn ingediend. De som van de premie, vermeld in het eerste lid, 3°, de verhoging, vermeld in het derde lid, 3°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
Als de plaatsing van de nieuwe oppervlaktebeglazing, vermeld in het eerste lid, 6°, gepaard gaat met de vervanging van buitenschrijnwerk, wordt bij premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend ook voldaan aan tenminste een van de volgende eisen:
1° de luchttoevoereisen, vermeld in bijlage IX, die bij dit besluit is gevoegd, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;
```

### flemish-energy-decree-2010 p-4577b1a19432b7e0c57f1fbb (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§1. Bij woongebouwen in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht komen de premies, vermeld in artikel 6.4.1/1/2, artikel 6.4.1/1/5 en artikel 6.4.1/1/6, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/2 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
In afwijking van het eerste lid, 2°, kan de vereniging van mede-eigenaars in geval van een gezamenlijke investering, een gezamenlijke factuur en het schriftelijke akkoord van alle individuele investeerders, in hun naam en voor hun rekening, de premie-aanvraag indienen.
```

### flemish-energy-decree-2010 p-2a6a4f4d9a382749bbaf7847 (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§2. Voor appartementsgebouwen waarvoor een vereniging van mede-eigenaars is opgericht, komen de premies, vermeld in artikel 6.4.1/1 en artikel 6.4.1/1/1, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/1 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
De premies voor werkzaamheden aan de gemeenschappelijke delen, vermeld in het eerste lid, 1°, worden aangevraagd door de vereniging van mede-eigenaars conform de aanvraagprocedure, vermeld in artikel 5.191, §5, en artikel 5.193 van het Besluit Vlaamse Codex Wonen van 2021. In afwijking van artikel 6.4.1/1, §1, eerste en tweede lid, zijn bij premieaanvragen die vanaf 1 juli 2025 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen de premies, vermeld in artikel 6.4.1/1, §2, en artikel 6.4.1/1/1, tweede lid, van toepassing. In afwijking van artikel 6.4.1/1 en 6.4.1/1/1 worden die premies echter telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
De premies voor werkzaamheden aan de gemeenschappelijke delen, vermeld in het eerste lid, 1°, worden aangevraagd door de vereniging van mede-eigenaars conform de aanvraagprocedure, vermeld in artikel 5.191, §5, en artikel 5.193 van het Besluit Vlaamse Codex Wonen van 2021. In afwijking van het tweede lid en van artikel 6.4.1/1, §1, eerste en tweede lid, en artikel 6.4.1/1/1, is de volgende regeling van toepassing:
1° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1, §2, die tot en met 28 februari 2026 kunnen worden ingediend, van toepassing. In afwijking van artikel 6.4.1/1 worden die premies echter begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
2° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1/1, tweede lid, die vanaf 1 maart 2026 tot en met 21 december 2027 kunnen worden ingediend, van toepassing. In afwijking van artikel 6.4.1/1/1 worden die premies echter begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
De premies voor werkzaamheden aan de privatieve delen, vermeld in het eerste lid, 2°, moeten worden aangevraagd door de individuele investeerder per appartement.
Indien er geen vereniging van mede-eigenaars is opgericht voor het appartementsgebouw, worden de premies, vermeld in het eerste lid, aangevraagd door één individuele investeerder, met het schriftelijk akkoord van alle eigenaars van dat woongebouw conform artikel 5.191, §5, tweede lid van het Besluit Vlaamse Codex Wonen van 2021. De premie wordt in haar geheel uitbetaald aan deze aanvrager.
```

### flemish-energy-decree-2010 p-88d80fe10190fb0e8ebef65d (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
...
```

### flemish-energy-decree-2010 p-f04ab4c63b1255d2da98e5bb (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
2° de minimale ventilatievoorzieningen, vermeld in deel IX.2 van bijlage 18/4 van het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten, de certificering van aannemers en installateurs en de renovatieverplichting.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, de producten en de gebouwschildelen, vermeld in het eerste, vijfde en zesde lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van die werkzaamheden en producten moeten voldoen om in aanmerking te komen voor de premies, vermeld in het eerste lid, 1° tot en met 6°. De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, of de uitvoerders respectievelijk plaatsers van de werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de verhoogde premies, vermeld in het vijfde en zesde lid. De minister kan nadere regels bepalen voor de wijze waarop de asbestverwijdering kan worden aangetoond en kan de verhoogde isolatiepremies, vermeld in het vijfde lid, koppelen aan het onderzoek van de haalbaarheid van een zonnedak. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De minister bepaalt met welk bewijsstuk de aanvrager aantoont dat voldaan is aan de eisen, vermeld in het achtste lid.
```

### flemish-energy-decree-2010 p-0d7a0b9896860f2767e4af8a (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§2. In afwijking van paragraaf 1, eerste en tweede lid, wordt bij premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend voor eigenaars-bewoners van wie het inkomen voldoet aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 2°, van het Besluit Vlaamse Codex Wonen van 2021 en als voldaan is aan de voorwaarden, vermeld in artikel 5.188 van het voormelde besluit:
1° de premie, vermeld in paragraaf 1, eerste lid, 1°, verdubbeld;
2° de premie, vermeld in paragraaf 1, eerste lid, 2° tot en met 5°, met 50% verhoogd,
3° de premie, vermeld in paragraaf 1, eerste lid, 6°, verhoogd tot 64 euro/m2.
De premies, vermeld in het eerste lid, worden begrensd tot 25% van de in aanmerking komende investeringskosten, exclusief btw.
De overige voorwaarden, vermeld in paragraaf 1, blijven van overeenkomstige toepassing.
```

### flemish-energy-decree-2010 p-813471889569088b03547deb (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e; excerpt; retrieve the complete passage with source.passages)

```text
[... 1682 characters before]
ndsverwarming in een volledige premiewoning of nieuwe premiewoning of een volledig collectief woongebouw of nieuw collectief woongebouw, of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw die in een gebied liggen waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vóór 1 juli 2025 zijn ingediend 8000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten
premieaanvragen (ander dan de vijfde rij) die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend
4000 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
volledige vervanging van elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of een volledig woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw, die op het ogenblik van de werken op het elektriciteitsdistributienet is aangesloten met toepassing van uitsluitend nachttarief of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw die gelegen is in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 6000 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend 4000 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
3° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw voor een door een aannemer nieuw geplaatste lucht-waterwarmtepomp, volgens de volgende criteria:
criterium premie
premieaanvragen (ander dan de tweede en derde rij) die vóór 1 juli 2025 zijn ingediend 3000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vóór 1 juli 2025 zijn ingediend 3600 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
vervanging van elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of een volledig collectief woongebouw of nieuw collectief woongebouw, of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw die in een gebied liggen waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vóór 1 juli 2025 zijn ingediend 6000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Premieaanvragen (ander dan de vijfde rij) die vanaf 1 juli 
[... 1301 characters after]
```

### flemish-energy-decree-2010 p-c12a49528e75f9a0859180ea (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
criterium premie
premieaanvragen (ander dan de tweede en derde rij) die vóór 1 juli 2025 zijn ingediend 2000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectieve woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vóór 1 juli 2025 zijn ingediend 2400 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
vervanging van elektrische weerstandsverwarming in een volledige premiewoning, nieuwe premiewoning of volledig collectief woongebouw of nieuw collectief woongebouw, voor premieaanvragen die vóór 1 juli 2025 zijn ingediend 4000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
premieaanvragen (ander dan de vijfde rij) die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 1500 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
volledige vervanging van elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of een volledig woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw, die op het ogenblik van de werken op het elektriciteitsdistributienet is aangesloten met toepassing van uitsluitend nachttarief, voor premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 2250 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend 800 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
4° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste lucht-luchtwarmtepomp, volgens de volgende criteria:
criterium premie
premieaanvragen (ander dan de tweede en derde rij) die voor 1 juli 2025 zijn ingediend 300 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 30 juni 2025 360 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of het volledige collectief woongebouw of nieuw collectief woongebouw, of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 30 juni 2025 600 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
premieaanvragen (ander dan de vijfde rij) die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend
300 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
volledige vervanging van elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of een volledig woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw, die op het ogenblik van de werken op het elektriciteitsdistributienet is aangesloten met toepassing van uitsluitend nachttarief of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw die gelegen is in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 450 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend 300 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
5° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste warmtepompboiler die uitsluitend gebruikt wordt voor de productie van sanitair warm water en beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen, volgens de volgende criteria:
criterium premie
premieaanvragen (ander dan de tweede rij) die vóór 1 juli 2025 zijn ingediend
900 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
```

### flemish-energy-decree-2010 p-9dd578607033d0c805071eff (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§ 2. De meetapparatuur, vermeld in paragraaf 1, de meetopstelling en de toegepaste meetprocedures voldoen aan de ter zake geldende internationale en nationale normen.
```

### flemish-energy-decree-2010 p-09cbbac20817ce33b3c1fb25 (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§1. Aan de investeerder die daarvoor een aanvraag indient, wordt door de elektriciteitsdistributienetbeheerder een premie verleend voor een door een aannemer nieuwe op een dak geplaatste fotovoltaïsche installatie met een maximaal AC-vermogen van de omvormer van 10 kVA volgens de volgende criteria:
datum van indienstname premie
1/1/2021-31/12/2022 300 euro vermenigvuldigd met het geïnstalleerde vermogen van de geplaatste zonnepanelen, uitgedrukt in kilowattpiek voor de eerste 4 kilowattpiek, en 150 euro vermenigvuldigd met het extra geïnstalleerde vermogen van de geplaatste zonnepanelen bovenop de eerste 4 kilowattpiek. Dat extra vermogen komt in aanmerking tot maximaal 2 kilowattpiek extra vermogen van de geplaatste zonnepanelen.
1/1/2023-31/12/2023 150 euro vermenigvuldigd met het geïnstalleerde vermogen van de geplaatste zonnepanelen, uitgedrukt in kilowattpiek voor de eerste 4 kilowattpiek, en 75 euro vermenigvuldigd met het extra geïnstalleerde vermogen van de geplaatste zonnepanelen bovenop de eerste 4 kilowattpiek. Dat extra vermogen komt in aanmerking tot maximaal 2 kilowattpiek extra vermogen van de geplaatste zonnepanelen.
Per gebouw kan maar één premie voor een fotovoltaïsche installatie worden toegekend, op voorwaarde dat achter het aansluitingspunt in kwestie nog geen andere fotovoltaïsche installatie in dienst is gesteld, met uitzondering van het geval van een eigendomsoverdracht waarbij voorafgaand aan de eigendomsoverdracht de installatie is verwijderd. De fotovoltaïsche installatie mag gedurende een periode van minstens vijftien jaar na de indienstname niet worden verplaatst naar een ander perceel.
De premie, vermeld in het eerste lid, kan alleen worden toegekend als voldaan is aan een van de volgende voorwaarden:
1° het gebouw is aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar geleden verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn of de administratieve geldboete voor het niet-voldoen aan de EPB-eisen zoals vermeld in artikel 13.4.6 van het Energiedecreet van 8 mei 2009 bedraagt minder dan 250 euro.
De premie, vermeld in het eerste lid, is begrensd tot 40% van de investeringskosten, exclusief btw, vermeld op de betreffende facturen.
De premie wordt op straffe van onontvankelijkheid aangevraagd samen met de aanmelding van de fotovoltaïsche installatie bij de elektriciteitsdistributienetbeheerder binnen uiterlijk drie maanden na de indienstname van de fotovoltaïsche installatie. De premie kan alleen worden toegekend als er binnen de termijn, vermeld in artikel 3.1.52, § 1, vijfde lid of artikel 12.3.36, op het toegangspunt een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst. De datum van de indienstname van de fotovoltaïsche installatie bepaalt de premiebedragen en de premievoorwaarden die van toepassing zijn.
De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor investeringen met eindfactuur vanaf 2021 en voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden en de installaties, vermeld in het eerste lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van de installaties, moeten voldoen om in aanmerking te komen voor de premies. De minister kan in het kader van de toepassing van de premies, vermeld in het eerste lid, kwaliteitseisen en kwaliteitscontroles opleggen aan installateurs van fotovoltaïsche zonnepanelen. De minister kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De minister kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren, moeten voldoen. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-f8e4c49a6ceae211c344beb7 (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§ 2. ...
```

### flemish-energy-decree-2010 p-5f0b638e9bafb0b6ca4932b1 (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§3. In afwijking van paragraaf 1 komen aanvragers die voor 1 januari 2021 al minstens één investering als vermeld in artikel 6.4.1/1/3, met eindfacturen tot en met 31 december 2020 hebben gedaan en daarvoor een premie hebben aangevraagd, niet in aanmerking voor de premie, vermeld in paragraaf 1, tenzij de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, is verstreken.
Als de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, is verstreken, dan dateert het energieprestatiecertificaat, vermeld in paragraaf 1, derde lid, echter van na het verstrijken van de termijn, vermeld in artikel 6.4.1/1/3, eerste lid.
Als de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, niet is verstreken, blijft de woning, het collectieve woongebouw of de wooneenheid onderworpen aan de premievoorwaarden, vermeld in artikel 6.4.1/1/3.
In afwijking van het eerste tot en met het derde lid komen aanvragers die vanaf 1 januari 2021 de nieuwe houder van het zakelijk recht van de woning, het collectieve woongebouw of de wooneenheid zijn geworden, in aanmerking voor de premie, vermeld in dit artikel. In hoofde van de nieuwe houder van het zakelijk recht wordt het recht op een geactiveerde voucher, vermeld in artikel 6.4.1/1/3, beëindigd. Het recht op een geactiveerde voucher, vermeld in artikel 6.4.1/1/3, van de nieuwe houder van het zakelijk recht wordt beëindigd op de datum van de eigendomsoverdracht.
```

### flemish-energy-decree-2010 p-2f36d55dfde4a6ae2872574a (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§4. Vanaf 1 januari 2021 kunnen geen nieuwe vouchers als vermeld in artikel 6.4.1/1/3, worden geactiveerd.
In afwijking van het eerste lid en van paragraaf 1 kunnen de aanvragers, vermeld in paragraaf 1, eerste lid, kiezen tussen de premie, vermeld in paragraaf 1, of de premie, vermeld in artikel 6.4.1/1/3, als al de volgende voorwaarden zijn vervuld:
1° de voucher, vermeld in artikel 6.4.1/1/3 is voor 1 januari 2021 nog niet geactiveerd;
2° de eerste eindfactuur voor de gedane investeringen heeft een datum vanaf 1 januari 2021 tot en met 31 december 2021;
3° de aanvragers- kunnen voor de eindfactuur, vermeld in punt 2°, een ondertekende bestelbon of ondertekende offerte voorleggen die dateert van vóór 1 januari 2021;
4° de aanvraag van de premie voor de investeringen die op de eindfactuur, vermeld in punt 2°, vermeld zijn, wordt ingediend voor 1 juli 2022.
De keuze van de aanvragers, vermeld in het paragraaf 1, eerste lid, is voor die woning, dat collectieve woongebouw of die wooneenheid onherroepelijk. Als de aanvrager kiest voor de premies, vermeld in artikel 6.4.1/1/3, blijft die woning, dat collectieve woongebouw of die wooneenheid onderworpen aan de daarbij van toepassing zijnde premievoorwaarden.
De minister kan nadere regels bepalen voor de wijze waarop aanvragers de elektriciteitsdistributienetbeheerder op de hoogte kunnen brengen van hun keuze en voor de bewijsdocumenten die vereist zijn.
```

### flemish-energy-decree-2010 p-dd23119c211f2b63494b31fe (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§5. De premies waarop de aanvraagprocedure uit dit artikel, zoals van kracht op 1 januari 2025, van toepassing is, kunnen worden aangevraagd tot en met 30 juni 2026.
```

### flemish-energy-decree-2010 p-a7789b74068464c27b073368 (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
premieaanvragen die vanaf 1 juli 2025 zijn ingediend 1200 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
De premies voor een thermisch zonnecollectorsysteem en een warmtepompboiler zijn niet cumuleerbaar met elkaar. De premies voor een geothermische warmtepomp,of een lucht-waterwarmtepomp of een hybride lucht-waterwarmtepomp en een warmtepompboiler zijn alleen cumuleerbaar met elkaar als de plaatsing en de factuurdatum van de warmtepompboiler voorafgaan aan die van de warmtepomp.
In afwijking van het eerste lid, 5° en het tweede lid, 5°, moet de nieuw geplaatste warmtepompboiler niet beschikken over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen voor investeringen met eindfacturen tot en met 31 december 2020.
In het geval van een nieuwe gemeenschappelijke zonneboiler, warmtepomp of warmtepompboiler in een woongebouw worden de in het eerste lid van dit artikel vermelde maximumpremies toegekend per wooneenheid of niet-residentiële eenheid in het woongebouw die gebruik maken van deze gemeenschappelijke zonneboiler, warmtepomp of warmtepompboiler en per wooneenheid of niet-residentiële eenheid begrensd tot 40% van de in aanmerking komende investeringskosten exclusief btw, die betrekking hebben op de wooneenheid of niet-residentiële eenheid in het woongebouw.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden en de installaties, vermeld in dit artikel, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van de installaties moeten voldoen om in aanmerking te komen voor de premies. De minister kan in het kader van de toepassing van de premies, vermeld in dit artikel, kwaliteitseisen en kwaliteitscontroles opleggen aan installateurs van warmtepompen, thermische zonnecollectorsystemen en warmtepompboilers. De minister kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De minister kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren, moeten voldoen. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De minister kan de bewijsstukken bepalen die nodig zijn om aan te tonen dat voldaan is aan de voorwaarden, vermeld in het achtste lid.
```

### flemish-energy-decree-2010 p-4392e24cce9dc9abb9732827 (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§1. De elektriciteitsdistributienetbeheerder geeft vanaf 2021 aan aanvragers een premie voor de grondige energiebesparende werkzaamheden aan een woning, collectief woongebouw of wooneenheid. De voormelde aanvragers zijn voor de voormelde woning, het voormelde collectieve woongebouw of de voormelde wooneenheid uitgesloten van de premie, vermeld in artikel 6.4.1/1/3.
Aanvragers kunnen de premie, vermeld in het eerste lid, verkrijgen als al de volgende voorwaarden zijn vervuld:
1° de aanvrager beschikt over een energieprestatiecertificaat dat niet ouder is dan 2019 en dat dateert van ten laatste 31 december 2025, waaruit blijkt dat de woning of het collectieve woongebouw energielabel E of F had, of de wooneenheid een energielabel D, E of F had;
2° er is nog geen voucher, vermeld in artikel 6.4.1/1/3, geactiveerd;
3° de aanvrager is houder van een zakelijk recht verbonden aan de voormelde woning, het voormelde collectief woongebouw of de voormelde wooneenheid.
Binnen vijf jaar na de datum van het energieprestatiecertificaat, vermeld in het tweede lid, 1°, beschikt de aanvrager ook over een nieuw geldig energieprestatiecertificaat, opgemaakt vanaf 2 januari 2024. Voor energieprestatiecertificaten als vermeld in het tweede lid, 1°, die zijn opgemaakt in 2019 of 2020, begint de voormelde termijn te lopen vanaf 1 januari 2021.
Uit het nieuwe energieprestatiecertificaat, vermeld in het derde lid, blijkt minstens de volgende energetische verbetering:
1° voor een wooneenheid een energieprestatiecertificaat met minstens label B;
2° voor een woning of collectief woongebouw een energieprestatiecertificaat met minstens label C.
De aanvraag van de uitbetaling van de premie, vermeld in het eerste lid, wordt ingediend bij de elektriciteitsdistributiebeheerder uiterlijk binnen twaalf maanden nadat de termijn van vijf jaar, vermeld in het derde lid, is verstreken.
Voor elke woning, elk collectief woongebouw of elke wooneenheid kan maar één aanvraag als vermeld in het vijfde lid, worden ingediend en de voormelde aanvraag blijft verbonden aan de woning, het collectieve woongebouw of de wooneenheid.
Als een aanvrager als vermeld in het eerste lid, achtereenvolgens verschillende geldige energieprestatiecertificaten met opeenvolgende labelverbeteringen voorlegt gedurende de periode, vermeld in het vierde lid, wordt na de uitbetaling van een eerdere premie als bijkomende premie alleen het verschil tussen de premie voor het label waarvoor al een premie is uitbetaald, en de premie die gekoppeld is aan het nieuw bereikte label, vermeld in het vijfde lid, uitbetaald, waarbij dat laatste label altijd beter moet zijn dan het vorige bereikte label.
De minister kan nadere regels bepalen voor de manier waarop de premie kan worden aangevraagd en de bewijsstukken die worden vereist.
```

### flemish-energy-decree-2010 p-557acfb0c41390f261f225fb (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§2. Voor uitbetalingen van premies als vermeld in paragraaf 1, die worden aangevraagd vanaf 1 januari 2025, worden de volgende bedragen toegekend aan de aanvrager:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 4000 euro 5000 euro
B 3000 euro 3750 euro
C 2000 euro 2500 euro
wooneenheid A 3000 euro 3750 euro
B 2000 euro 2500 euro
In afwijking van het eerste lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 2°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 5000 euro 6000 euro
B 3750 euro 4500 euro
C 2500 euro 3000 euro
wooneenheid A 3750 euro 4500 euro
B 2500 euro 3000 euro
In afwijking van het eerste en tweede lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, en aan de verhuurders, vermeld in artikel 5.186, eerste lid, 8°, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 6000 euro 7000 euro
B 4500 euro 5250 euro
C 3000 euro 3500 euro
wooneenheid A 4500 euro 5250 euro
```

### flemish-energy-decree-2010 p-0b75e7832d44e4e17136701f (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
De minister kan nadere regels vaststellen betreffende de indeling van biogasinstallaties en verbrandingsinstallaties die gebruik maken van gemengde inputstromen, en legt het betreffende ministerieel besluit voorafgaand aan de ondertekening als mededeling voor aan de Vlaamse Regering.
Het VEKA gebruikt voor haar berekening de berekeningsmethodiek en de parameters, zoals bepaald in bijlage III/2.
Voor projecten die ook groenestroomcertificaten ontvangen, wordt eerst de onrendabele top en bandingfactor voor de toekenning van warmtekrachtcertificaten berekend zonder steun via de groenestroomcertificaten. Indien de onrendabele top niet volledig gedekt wordt door de toekenning van warmtekrachtcertificaten, wordt vervolgens de onrendabele top en bandingfactor voor de toekenning van groenestroomcertificaten berekend.
Een aanvraag om bijkomende representatieve projectcategorieën toe te voegen, kan ingediend worden bij het VEKA. Het VEKA stelt daarvoor een aanvraagformulier ter beschikking.
```

### flemish-energy-decree-2010 p-c8c22825c5901228700013bb (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
De elektriciteitsdistributienetbeheerder geeft voor investeringen die zijn uitgevoerd en gefactureerd vanaf 1 januari 2021 tot en met 31 december 2024 een premie aan de investeerder in de installatie van apparaten die de bestaande apparatuur bij accumulatieverwarming, elektrische boilers en warmtepompen sturen om het eigenverbruik in bijna-realtime te verhogen, elektrische belastingen te verschuiven naar perioden waarin er een overvloed aan elektriciteit wordt geproduceerd of het energieverbruik van de afnemer te verminderen.
De premie bedraagt 50% van het factuurbedrag voor het sturingsapparaat, vermeld in het eerste lid, met een maximum van 400 euro.
Per EAN-code kan maximaal één premie, als vermeld in het eerste lid, worden toegekend.
De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in dit artikel moeten voldoen om in aanmerking te komen voor de premie, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-bb395840a5aba82816657dca (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
Op initiatief en onder de verantwoordelijkheid van de exploitant stellen aanvaarde energiedeskundigen het energieplan en de energiestudie op. De exploitant stelt de energiedeskundigen alle nodige informatie ter beschikking en verleent de nodige medewerking.
```

### flemish-energy-decree-2010 p-6c7b806b5c9da7a25684c2b7 (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
Aan de investeerder die een niet-commerciële instelling of coöperatieve vennootschap is en die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in andere bestaande gebouwen dan premiewoningen, woongebouwen en collectieve woongebouwen, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen voor zover men eigenaar is van het desbetreffende gebouw of er een zakelijk recht op gevestigd heeft en het gebouw bestemd is voor eigen gebruik:
1° een premie van 4 euro per m2 voor door een aannemer nieuw geplaatste dak- of zoldervloerisolatie, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt;
2° een premie van 5 euro per m2 voor door een aannemer nieuw geplaatste spouwmuurisolatie in een buitenmuur, op voorwaarde dat de gebruikte materialen, de plaatsingstechnieken en de plaatsers volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het Koninklijk Besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren;
3° een premie voor nieuwe isolatie die een aannemer aan de buitenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie
premieaanvragen die vóór 1 juli 2025 zijn ingediend 30 euro per m2
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 15 euro per m2
4° een premie voor nieuwe isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 15 euro per m2 de uitgevoerde werkzaamheden worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie als vermeld in artikel 8.5.1, §1, 8°, van dit besluit. Als die aannemer niet beschikt over het certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie, vermeld in artikel 8.5.1, §1, 8°, van dit besluit, wordt de kwaliteitsvolle uitvoering gevalideerd door een persoon die beschikt over dat certificaat.
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 10 euro per m2
5° een premie van 6 euro per m2 voor door een aannemer nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt;
6° een premie van 16 euro per m2 voor door een aannemer nieuw geplaatste oppervlakte beglazing, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft.
De premies, vermeld in het eerste lid, worden telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw.
De premie voor nieuw geplaatste dak- of zoldervloerisolatie, vermeld in het eerste lid, 1°, wordt verhoogd met 8 euro per m2 als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De som van de premie, vermeld in het eerste lid, 1°, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw. De verhogingen zijn van toepassing op eindfacturen vanaf 1 januari 2021 en aanvragen die vóór 1 juli 2025 zijn ingediend.
De premie voor nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in het eerste lid, 3°, wordt verhoogd met 8 euro per m2 als de plaatsing van isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De som van de premie, vermeld in het eerste lid, 3°, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw. De verhogingen zijn van toepassing op eindfacturen vanaf 1 januari 2021 en aanvragen die vóór 1 juli 2025 zijn ingediend.
Opdat de verwijdering van asbest, vermeld in het derde en vierde lid, wordt beschouwd als voorafgaand aan de plaatsing van nieuwe isolatie, moet voldaan zijn aan de volgende voorwaarden:
1° ...;
2° de eindfactuur van de eerste investering is niet vroeger gedateerd dan 1 januari 2021.
In afwijking van het eerste lid, 3°, bedraagt de premie voor door een aannemer nieuw geplaatste isolatie aan de buitenkant van een buitenmuur 15 euro per m2 voor eindfacturen tot en met 31 december 2020. De premie is begrensd tot 40% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
```

### flemish-energy-decree-2010 p-d7f10e3f5ed7f7517edec9e2 (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
In afwijking van het eerste lid, 6°, bedraagt de premie voor door een aannemer nieuw geplaatste oppervlakte beglazing 8 euro per m2 voor eindfacturen tot en met 31 december 2020. De premie is begrensd tot 40% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, de producten en de gebouwschildelen, vermeld in het eerste, derde en vierde lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van die werkzaamheden en producten moeten voldoen om in aanmerking te komen voor de premies, vermeld in het eerste lid, 1° tot en met 6°. De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties of de uitvoerders respectievelijk plaatsers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de verhoogde premies, vermeld in het derde en vierde lid. De minister kan nadere regels bepalen voor de wijze waarop de asbestverwijdering kan worden aangetoond en kan de verhoogde isolatiepremies, vermeld in het derde en vierde lid koppelen aan het onderzoek van de haalbaarheid van een zonnedak. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De premies, vermeld in dit artikel, kunnen uiterlijk tot 28 februari 2026 worden aangevraagd.
```

### flemish-energy-decree-2010 p-6dcf9f3166849e51f554d76b (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
Aan de investeerder die daarvoor een aanvraag indient, worden de volgende premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in andere bestaande gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen voor zover men eigenaar is van het desbetreffende gebouw of er een zakelijk recht op gevestigd heeft en het gebouw bestemd is voor eigen gebruik:
1° een premie van 200 euro per m2 apertuuroppervlakte voor premieaanvragen die vóór 1 juli 2025 zijn ingediend voor een door een aannemer nieuw geplaatst thermisch zonnecollectorsysteem voor de productie van sanitair warm water, beperkt tot 20.000 euro per geplaatste installatie;
2° een premie voor een door een aannemer nieuw geplaatste warmtepomp, volgens de volgende criteria:
datum eindfactuur datum premieaanvraag type warmtepomp premie naargelang het elektrische compressorvermogen dan wel het geïnstalleerde gasvermogen, uitgedrukt in kW
/ / geothermische warmtepomp 1) tot en met 10 kW: 4000 euro
2) hoger dan 10 kW tot en met 25 kW: 4000 euro + 800 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 16.000 euro + 600 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 28.000 euro + 400 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 34.000 euro + 200 euro * (vermogen-60)
6) hoger dan 100 kW: 42.000 euro + 150 euro * (vermogen-100) met een maximum van 57.000 euro
tot en met 31 december 2021 / lucht-waterwarmtepomp 1) tot en met 10 kW: 1500 euro
2) hoger dan 10 kW tot en met 25 kW: 1500 euro + 300 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 6000 euro + 230 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 10.600 euro + 160 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 13.000 euro + 110 euro * (vermogen-60)
6) hoger dan 100 kW: 17.400 euro + 60 euro * (vermogen-100) met een maximum van 23.500 euro
vanaf 1 januari 2022 Tot en met 30 juni 2025 lucht-waterwarmtepomp 1) tot en met 10 kW: 3000 euro
2) hoger dan 10 kW tot en met 25 kW: 3000 euro + 600 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 12.000 euro + 460 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 21.200 euro + 320 euro * (vermogen-45)
```

### flemish-energy-decree-2010 p-99fe2fa32788d88b11a7d188 (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
Vanaf 1 januari 2022 Tot en met 30 juni 2025 hybride lucht-waterwarmtepomp 1) tot en met 10 kW: 2000 euro
2) hoger dan 10 kW tot en met 25 kW: 2000 euro + 400 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 8000 euro + 307,5 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 14.150 euro + 212,5 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 17.337,5 euro + 145 euro * (vermogen-60)
6) hoger dan 100 kW: 23.137,5 euro + 80 euro * (vermogen-100) met een maximum van 31.250 euro
/ Vanaf 1 juli 2025 tot en met 28 februari 2026 hybride lucht-waterwarmtepomp 1) tot en met 10 kW: 1500 euro
2) hoger dan 10 kW tot en met 25 kW: 1500 euro + 300 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 6000 euro + 230 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 10.600 euro + 160 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 13.000 euro + 110 euro * (vermogen-60)
6) hoger dan 100 kW: 17.400 euro + 60 euro * (vermogen-100) met een maximum van 23.500 euro
3° een premie voor een door een aannemer nieuw geplaatste warmtepompboiler die uitsluitend gebruikt wordt voor de productie van sanitair warm water en beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen, volgens de volgende criteria:
criterium vermogen premie
premieaanvragen die vanaf 1 juli 2022 zijn ingediend tot en met 2 kW 900 euro per geplaatste warmtepompboiler
hoger dan 2 kW 900 euro + 180 euro * (vermogen-2) met een maximum van 11.340 euro per geplaatste warmtepompboiler
Als de warmtepomp, vermeld in het eerste lid, 2°, wordt geplaatst in een ander gebouw dan een premiewoning, woongebouw of collectief woongebouw, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken wordt:
1° de premie en, in voorkomend geval, het maximum, vermeld in het eerste lid, 2°, verdubbeld voor premieaanvragen ingediend tot en met 30 juni 2025;
2° de premie voor premieaanvragen ingediend vanaf 1 juli 2025 tot en met 28 februari 2026 met 50% verhoogd.
De premies, vermeld in het eerste lid, worden telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw. De verdubbeling, vermeld in het tweede lid wordt eveneens beperkt tot 40% van de in aanmerking komende investeringskosten, exclusief btw.
```

### flemish-energy-decree-2010 p-3519dac65fe6aacaac2e171b (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
De premies voor een thermisch zonnecollectorsysteem en een warmtepompboiler zijn niet cumuleerbaar met elkaar. De premies voor een geothermische warmtepomp , een lucht-waterwarmtepomp of een hybride lucht-waterwarmtepomp en een warmtepompboiler zijn alleen cumuleerbaar met elkaar als de plaatsing en de factuurdatum van de warmtepompboiler voorafgaan aan die van de warmtepomp.
In afwijking van het eerste lid worden de premies, vermeld in het eerste lid, 1°, 2° en 3°, niet verleend aan een afnemer die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, die de afnemer niet heeft ondertekend of niet naleeft.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden en de installaties, vermeld in het eerste lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van de installaties moeten voldoen om in aanmerking te komen voor de premies. De minister kan in het kader van de toepassing van de premies, vermeld in het eerste lid, kwaliteitseisen en kwaliteitscontroles opleggen aan installateurs van warmtepompen, thermische zonnecollectorsystemen en warmtepompboilers. De minister kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De minister kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren, moeten voldoen. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De premies, vermeld in dit artikel, kunnen uiterlijk tot 28 februari 2026 worden aangevraagd.
De minister kan de bewijsstukken bepalen die nodig zijn om aan te tonen dat voldaan is aan de voorwaarden, vermeld in het zesde lid.
```

### flemish-energy-decree-2010 p-0307b6c0903f1b4851a35497 (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§1. Kortingsbonnen als vermeld in artikel 6.4.1/4 die voorafgaand aan de inwerkingtreding van het besluit van de Vlaamse Regering van 4 maart 2025 tot wijziging van het Energiebesluit van 19 november 2010, wat betreft de premie voor de aankoop of verhuur van energiezuinige huishoudtoestellen, vermeld in artikel 6.4.1/4 van het voormelde besluit en wat betreft de verbouwlening, vermeld in artikel 7.9.2/0/7 e.v. van het voormelde besluit werden uitgegeven behouden hun geldigheid voor de duur en voor de huishoudtoestellen waarvoor ze werden uitgeven.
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

### brussels-road-works-implementing-decree-2019-04-04 p-cdc55ee8012da0243efcc159 (context by lk-616d0894-b951-4427-a7a8-71f00b0a54ac)

```text
Art. 40. Interdiction d'exécution de chantier soumis à autorisation durant la période de fin d'année.
Sauf urgence ou dérogation accordée par l'administrateur dans l'autorisation d'exécution de chantier, un chantier soumis à autorisation ne peut pas se dérouler durant la période de fin d'année fixée par la Commission.
Si, en dehors des exceptions visées à l'alinéa 1er, un chantier n'est pas arrivé à son terme au moment où débute cette période de fin d'année, l'impétrant :
1° interrompt les travaux jusqu'à la fin de la période de fin d'année;
2° pendant la période de fin d'année, se conforme à l'invitation de l'administrateur de soit restaurer provisoirement la viabilité de la voirie, soit limiter autant que possible l'emprise du chantier dans le respect des obligations imposées par l'ordonnance, le présent arrêté et l'autorisation d'exécution de chantier.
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

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-1f87f3b7bbd76c898f012216 (context by lk-a9d074ce-bdc7-427d-af1f-aac58f01d2ff)

```text
Art. 4. Mogen geen aanvraag indienen tot een premie of geen premie genieten:
1° de huisvestingsmaatschappijen zoals bepaald in artikel 1, 17° ;
2° de Gewestelijke Ontwikkelingsmaatschappij voor het Brussels Hoofdstedelijk Gewest;
3° de gemeentelijke en gewestelijke grondregieën;
4° de gemeenten;
5° de openbare centra voor maatschappelijk welzijn;
6° de collectieve verblijven (zoals internaten en studentenkamers die eigendom zijn van een universiteit), behalve welke door een SVK voor studenten worden omkaderd, de bejaardentehuizen, rusthuizen, rust- en verzorgingstehuizen, evenals de homes en de gebouwen met een gelijkaardige functie;
7° de federale, gewestelijke, communautaire, Europese, internationale of supranationale overheidsdiensten.
HOOFDSTUK III. - Subsidieerbare werken
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-ec6b8df7f930f294fb64c300 (cited by lk-a9d074ce-bdc7-427d-af1f-aac58f01d2ff)

```text
Art. 5. Kunnen worden gesubsidieerd:
- de werken zoals bedoeld in artikel 1, 19° en 20°, uitgevoerd aan een woning, een voor huisvesting bestemd gebouw of een gevel van een woning of van een voor huisvesting bestemd gebouw dat werd gebouwd minstens 10 jaar voor het jaar van indiening van de premieaanvraag, en
- de werken waarvoor de noodzakelijke toelatingen, waaronder de stedenbouwkundige vergunningen, werden verkregen voorafgaand aan hun uitvoering en aan de indiening van de premieaanvraag.
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-ad905c393986f0d45cd5eb2a (cited by lk-a9d074ce-bdc7-427d-af1f-aac58f01d2ff)

```text
Art. 6. De gedetailleerde lijst van de werken die voor de premie in aanmerking komen, van de toegestane werkwijzen en materialen, evenals van de prijzen die voor de berekening van de financiële tegemoetkoming in aanmerking worden genomen, worden bepaald door de Minister.
HOOFDSTUK IV. - Gewestelijke tegemoetkoming
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-76b52eb2522bfce55221e04d (context by lk-a9d074ce-bdc7-427d-af1f-aac58f01d2ff)

```text
Artikel 1. Voor de toepassing van dit besluit wordt verstaan onder:
1° Bevoegd bestuur: hetzij het bestuur dat bevoegd is voor Stadsvernieuwing, hetzij het bestuur dat bevoegd is voor Energie, afhankelijk van het type aanvrager en van het type premie zoals bepaald door de bevoegde Minister(s);
2° Sociaal verhuurkantoor (SVK): vereniging zoals bedoeld in de artikelen 120 en volgende van de Brusselse Huisvestingscode. Onder deze definitie vallen ook de Sociale verhuurkantoren voor studenten (SVKS);
3° Vereniging van mede-eigenaars: vereniging, bedoeld in artikel 3.86 van boek 3 van het burgerlijk wetboek, dit wil zeggen de rechtspersoonlijkheid die een geheel van gedwongen mede-eigenaars kan aannemen voor het beheer van het gebouw;
4° Attest van de aannemer: het attest opgemaakt door de aannemer zoals bepaald in 7°, waarvan een model door het bevoegd bestuur ter beschikking wordt gesteld, dat strekt tot de vervollediging van de informatie in de factuur zoals gedefinieerd in 9° en dat volgende inlichtingen bevat: de beschrijving van de technieken, van de methodes en van de gebruikte producten, evenals hun hoeveelheid en - per vertrek of per m2 - de details over de verschillende uitgevoerde werken;
5° Gedwongen mede-eigenaars: mede-eigenaars, bedoeld in artikel 3.78 van boek 3 van het burgerlijk wetboek, dit wil zeggen alle personen die een kavel van een gebouw bezitten bestaande uit een privaat deel en een aandeel in het gemeenschappelijke deel van dit gebouw, geregeld door een basisakte en een reglement van mede-eigendom;
6° Toevallige en vrijwillige mede-eigenaars: de mede-eigenaars bedoeld door de ondertitels 1 en 2 van Titel 4 van boek 3 van het burgerlijk wetboek, dit wil zeggen alle personen een gebouw in onverdeelde eigendom bezitten;
7° Aannemer: de aannemer die, uiterlijk op het ogenblik van de uitvoering van de werken, ingeschreven is in het register van de Kuispuntbank voor Ondernemingen, btw-plichtig is, die met de aanvrager van de premie, die als bouwheer optreedt, een aannemingsovereenkomst sluit en gereglementeerde toegang tot het beroep heeft voor de werken die voor de premie in aanmerking komen;
8° Staat van de eigendom: de inlichtingen over de eigendomstitel van het goed bedoeld door de premieaanvraag, afgegeven conform artikel 144 van het wetboek der successierechten door de bevoegde bureaus van de Algemene Administratie van de Patrimoniumdocumentatie in wiens rechtsgebied het goed is gelegen of, indien de akte dateert van minder dan 6 maanden voor de indiening van de aanvraag, een attest van de notaris die deze akte heeft opgesteld;
9° Factuur: de gedetailleerde factuur op naam van de aanvrager of, indien de aanvraag werken betreft die een of meerdere gemeenschappelijke delen betreffen, op naam van de vereniging van mede-eigenaars, opgemaakt door een aannemer zoals beschreven in 7°, met vermelding van het adres van de werf en van:
- de datum van de factuur,
- het factuurnummer,
- de naam van de aannemer of de maatschappelijke naam van zijn bedrijf, evenals de vorm ervan,
- zijn btw- en ondernemingsnummer,
- zijn rekeningnummer,
- zijn adres,
- de nauwkeurige beschrijving (hoeveelheid en soort) van de benodigdheden, van de geleverde goederen of van de gepresteerde diensten,
- de eenheidsprijs exclusief btw in euro, evenals de eventuele kortingen voor contante betaling, reducties, prijsverminderingen, restituties en de transportkosten,
- het btw-tarief, toegepast op elke maatstaf van heffing,
- het verschuldigde btw-bedrag,
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-cdf145c3b50c9513fd2d00ef (cited by lk-a9d074ce-bdc7-427d-af1f-aac58f01d2ff)

```text
- de totaalprijs,
- de datum van levering of prestatie;
10° Woning of voor huisvesting bestemd gebouw: het huis, het appartement het gebouw of het deel van een gebouw, gelegen in het Brussels Hoofdstedelijk Gewest, gebouwd minstens tien jaar voor het jaar van de indiening van de premieaanvraag, na werken en in hoofdorde bestemd als hoofdverblijfplaats van een of meerdere personen. In het kader van een goed dat gedwongen mede-eigenaars toebehoort, dient het gebouw voor 80 % als woning te zijn bestemd;
11° Gezin: het gezin zoals bepaald in artikel 2, § 1, 6°, van de Brusselse Huisvestingscode;
12° Minister: de minister die bevoegd is voor Stadsvernieuwing;
13° Personen ten laste: de personen ten laste in de zin van artikel 136 van het wetboek van inkomstenbelastingen 1992 gedurende het jaar bedoeld in 16°, derde lid, van dit artikel;
13° bis: Erkende gehandicapte persoon: de persoon erkend als gehandicapte overeenkomstig artikel 135, eerste lid, van het Wetboek van de Inkomstenbelastingen. Bovendien wordt de persoon die voor meer dan 66 % als gehandicapte door de Federale Overheidsdienst Sociale Zekerheid op basis van feiten opgetreden na de leeftijd van 65 jaar erkend is, als erkende gehandicapte persoon beschouwd;
14° Premie: het financiële voordeel dat overeenkomt met een deel van de aankoopprijs van een voorziening of van een studie, of van de kostprijs van een investering of een prestatie van diensten, met als doel renovatie- of gevelverfraaiingswerken uit te voeren of werken ter bevordering van rationeel energieverbruik, van de energieprestatie en van de luchtkwaliteit van een of meerdere gebouwen, het gebruik van hernieuwbare energiebronnen, inclusief de bevordering van het respect voor het milieu bij de keuze van technieken en materialen;
15° Eigenaar: houder van een zakelijk eigendomsrecht op een woning;
16° Inkomen: de som van de globaal belastbare inkomens van het gezin.
Worden eveneens in aanmerking genomen: de inkomsten van de personen, bedoeld in artikel 4 van het wetboek van inkomstenbelastingen van 1992, die niet aan de personenbelasting zijn onderworpen.
De inkomsten die in aanmerking worden genomen, zijn die welke worden vermeld op het laatst beschikbare aanslagbiljet, per persoon die in het vorige lid wordt bedoeld, op het ogenblik van de indiening van de aanvraag, of, bij het ontbreken van een dergelijk aanslagbiljet of in geval van een aanslagbiljet waaruit de reële inkomsten niet blijken, op een equivalent fiscaal attest;
17° Huisvestingsmaatschappij: hetzij de openbare vastgoedmaatschappij erkend door de Brusselse Gewestelijke Huisvestingsmaatschappij, hetzij het Woningfonds van het Brussels Hoofdstedelijk Gewest;
18° Syndicus: verantwoordelijke voor het dagelijks beheer van de mede-eigendom, aangeduid conform artikel 3.89 van boek 3 van het burgerlijk wetboek;
19° Gevelverfraaiingswerken: de werken, opgenomen in de lijst die de Minister samenstelt op grond van artikel 6 van dit besluit, meer bepaald werken om het goed in zijn oorspronkelijke staat te herstellen, de renovatie of de opwaardering van het geheel van de gevels, met betrekking tot een woning of een gebouw dat voor huisvesting is bestemd, dat:
a) hetzij vanaf de openbare ruimte zichtbaar is;
b) hetzij maximum twaalf meter inspringt ten opzichte van de grens tussen het private terrein en de openbare weg;
c) en dat, in beide gevallen, mandelig is.
20° Renovatiewerken: de werken, opgenomen in de lijst die de minister samenstelt op grond van artikel 6 van dit besluit. Het betreft meer bepaald volgende werken:
- de werken betreffende de bouwfysische toestand van de woning of van het voor huisvesting bestemde gebouw en die bijdragen tot het voldoen aan de minimumvoorwaarden op het vlak van gezondheid en veiligheid, overeenkomstig het besluit van de Brusselse Hoofdstedelijke Regering van 4 september 2003 tot bepaling van de elementaire verplichtingen inzake veiligheid, gezondheid en uitrusting van de woningen;
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-4b7c312e6ac4afeb086f5092 (context by lk-a9d074ce-bdc7-427d-af1f-aac58f01d2ff)

```text
- de werken met als doel de woning of het voor huisvesting bestemde gebouw aan te passen aan de normen bepaald in de gewestelijke stedenbouwkundige verordening;
- de werken met betrekking tot het betrekken van de woning of van het voor huisvesting bestemde gebouw en die de kwaliteitsverbetering ervan nastreven, met inbegrip van deze die beogen een oorspronkelijke toestand weg te werken die de kwaliteit van de woning of van het voor huisvesting bestemde gebouw aanzienlijk bezwaart;
- de energiebesparingswerken met betrekking tot een woning of een voor huisvesting bestemd gebouw;
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-a792a34fd0ee9a642ae00192 (context by lk-a9d074ce-bdc7-427d-af1f-aac58f01d2ff)

```text
Art. 7. Er wordt een tegemoetkoming door het Gewest toegekend wanneer het bedrag van de premie minstens 250 EUR per aanvraag bedraagt.
Voor eenzelfde woning of voor huisvesting bestemd gebouw kunnen meerdere premieaanvragen worden ingediend voor zover het bedrag van de premie voor elke aanvraag het hierboven genoemde minimum haalt, zonder dat evenwel het totaalbedrag van deze aanvragen hoger ligt dan de maximumbedragen die in artikel 8 worden voorzien.
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-37e29f8f508b711580483ee2 (context by lk-a9d074ce-bdc7-427d-af1f-aac58f01d2ff)

```text
Art. 12. § 1. Op straffe van niet-ontvankelijkheid dient de aanvraag te worden ingediend:
- door middel van het behoorlijk ingevulde formulier, dat op het gewestelijke onlineportaal beschikbaar is;
- vergezeld van een volledig dossier, conform artikel 13 van dit besluit;
- bij het bevoegde bestuur;
- binnen de twaalf maanden na de factuurdatum die de eindafrekening bevat van de in aanmerking komende werken die door de aannemer werden uitgevoerd.
§ 2. Het formulier dat op het gewestelijke onlineportaal beschikbaar is, vraagt de gegevens die noodzakelijk zijn voor de behandeling van de aanvragen die op grond van dit besluit worden ingediend, met name:
- De gegevens over de aanvrager, de samenstelling van zijn gezin en zijn inkomen;
- Het adres van het betreffende goed;
- Gegevens met betrekking tot de woning of het voor huisvesting bestemde gebouw;
- De bewoning van het goed;
- Het bestaan van een lening bij het Woningfonds van het Brussels Hoofdstedelijk Gewest;
- De beschrijving van de uitgevoerde werken;
- De toelatingen van de (mede-)eigenaars zoals deze in het kader van artikel 13 worden gevraagd.
§ 3. Het formulier stelt bovendien dat de aanvrager er door de indiening van zijn aanvraag mee instemt om in het kader van deze aanvraag op digitale wijze met het bevoegde bestuur te communiceren en dat deze uitwisselingen rechtsgevolgen hebben voor hem.
§ 4. De persoonsgegevens die in dit kader worden verzameld, worden door het bestuur behandeld conform de Verordening (EU) 2016/679 van het Europees parlement en de Raad van 27 april 2016 betreffende de bescherming van de natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG, en conform de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens.
§ 5. Het bevoegde bestuur is verantwoordelijk voor de behandeling van de persoonsgegevens die noodzakelijk zijn voor de uitvoering van de opdrachten waartoe het krachtens dit besluit is gehouden.
§ 6. De persoonsgegevens worden door het bevoegde bestuur tien jaar bewaard.
Afdeling 2. - Samenstelling van het aanvraagdossier
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-fb2f0c1d4723a3df8543c369 (cited by lk-a9d074ce-bdc7-427d-af1f-aac58f01d2ff)

```text
Art. 13.De aanvraag is volledig, als bij het aanvraagformulier volgende documenten werden gevoegd:
1° in ieder geval:
a) wanneer de handelingen en werken waarop de premieaanvraag betrekking heeft, een voorafgaande stedenbouwkundige vergunning vereisen, de aanwijzing dat de werken vereisen dat vooraf een stedenbouwkundige wordt verkregen en het nummer van de verkregen stedenbouwkundige vergunning. Indien de plannen aangehecht aan de stedenbouwkundige vergunning niet in het bezit zijn van de uitreikende overheid dient de aanvrager deze te verstrekken.;
b) een toestemming voor het bestuur om de kadastrale gegevens te gebruiken, met naleving van de wet van 30 juli 2018 tot bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens, of, bij gebrek hieraan, een uittreksel van de kadastrale legger dat niet ouder is dan één jaar en waarin de einddatum van de bouwwerken aan de woning of aan het voor huisvesting bestemde gebouw vermeldt wordt;
c) de factuur/uren met de eindafrekening van de in aanmerking komende werken die de aannemer heeft uitgevoerd en waarvoor een premieaanvraag werd ingediend.
d) het bewijs van betaling van deze factuur/uren;
e) het attest van de aannemer;
f) met betrekking tot de gevelverfraaiingswerken, relevante foto's die de uitgevoerde werken aan de straatgevel illustreren;
g) wanneer de aanvraag wordt ingediend door een persoon met een erkende handicap, een toestemming voor het bestuur om de gegevens te gebruiken van de Federale Overheidsdienst Sociale Zekerheid, de directie-generaal Personen met een handicap met betrekking tot het statuut van de handicap van de aanvrager, of, bij gebrek hieraan, een attest van erkenning of een attest dat recht biedt op een uitkering voor personen met een erkende handicap;
2° wanneer de aanvraag wordt ingediend door een eigenaar, een erfpachter of toevallige of vrijwillige mede-eigenaars:
a) een staat van eigendom zoals bepaald in artikel 1, 8°, of de erfpachtovereenkomst;
b) een toestemming voor het bestuur om de gegevens van het rijksregister te gebruiken, met naleving van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens, of, bij gebrek hieraan, een attest van gezinssamenstelling, afgegeven door het gemeentebestuur van de verblijfsplaats minder dan drie maanden voor de indiening van de aanvraag;
c) een toestemming voor het bestuur om de gegevens van het ministerie van Financiën met betrekking tot het inkomen te gebruiken, met naleving van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegeven of, bij gebrek hieraan, een afschrift van het aanslagbiljet betreffende het inkomen of een gelijkwaardig fiscaal attest, zoals bedoeld in artikel 1, 16° ;
d) indien de aanvraag door toevallige of vrijwillige mede-eigenaars wordt ingediend, een document dat de goedkeuring van alle mede-eigenaars garandeert met betrekking tot de uitvoering van de werken waarop de premieaanvraag betrekking heeft, tot de aanvraag van premies en tot het bankrekeningnummer waarop de premie dient te worden betaald;
3° Wanneer de aanvraag wordt ingediend voor gedwongen mede-eigenaars, via hun syndicus of hun vereniging van mede-eigenaars:
a) een kopie van de notulen van de algemene vergadering, of, bij gebrek hieraan, een kopie van het akkoord van alle mede-eigenaars waaruit de instemming van de mede-eigendom blijkt over:
- de uitvoering van de werken die het voorwerp van de premieaanvraag uitmaken,
- de premieaanvraag,
- de verplichtingen die eruit voortvloeien,
- het bankrekeningnummer waarop de premie dient te worden betaald;
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-e126bd7bc5c04ac737db4779 (context by lk-a9d074ce-bdc7-427d-af1f-aac58f01d2ff)

```text
b) een afschrift van de basisakte;
c) Indien een van de mede-eigenaars een bijkomende premie aanvraagt conform artikel 10, § 3, vijfde lid, de staat van eigendom van de mede-eigenaar die de bijkomende premie aanvraagt;
d) Indien een van de mede-eigenaars een bijkomende premie aanvraagt, conform artikel 10, § 3, vijfde lid, een toestemming van de mede-eigenaar die de bijkomende premie aanvraagt, aan het bestuur om de gegevens van het ministerie van Financiën met betrekking tot het inkomen te gebruiken, met naleving van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens of, bij gebrek hieraan, een afschrift van het aanslagbiljet betreffende het inkomen of een gelijkwaardig fiscaal attest, zoals bedoeld in artikel 1, 16° ;
e) Indien een van de mede-eigenaars een bijkomende premie aanvraagt conform artikel 10, § 3, vijfde lid, een toestemming van de mede-eigenaar die de bijkomende premie aanvraagt, aan het bestuur om de gegevens van het rijksregister te gebruiken, met naleving van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens, of, bij gebrek hieraan, een attest van gezinssamenstelling, afgegeven door het gemeentebestuur van de verblijfsplaats minder dan drie maanden voor de indiening van de aanvraag;
4° Wanneer de aanvraag wordt ingediend door de aanvragers, bedoeld in artikel 3, 1° :
a) de staat van eigendom zoals bepaald in artikel 1, 8° ;
b) het afschrift van het eventuele beheermandaat, bedoeld in artikel 3 , 1° ;
c) het afschrift van eventuele huurcontracten, bedoeld in artikel 3, 1°, met de verbintenis tot registratie van de eventuele huurcontracten.
Wanneer enkel de elementen, bedoeld in artikel 13, 2°, c), en 3°, d), ontbreken, wordt de aanvraag geacht volledig te zijn en wordt de aanvrager beschouwd als behorend tot de inkomenscategorie I, conform artikel 10, § 3, vierde lid, van dit besluit.
```

### flemish-energy-decree-2010 p-0b569ef6c80341f0b276a9de (context by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75)

```text
72° /1/1/1 no-regret maatregelen: "maatregelen met een terugverdientijd van minder dan drie jaar;
72°/1/2 nuttige groene warmte : groene warmte die voor ruimteverwarming of -koeling, sanitair warm water of als proceswarmte wordt aangewend, en die wordt geproduceerd om aan een economisch aantoonbare vraag te voldoen;
72°/2 nuttige-groenewarmte-installatie : een installatie, gelegen in het Vlaamse Gewest die nuttige groene warmte opwekt en waarbij het geheel of een gedeelte van de in de installatie opgewekte warmte niet wordt gebruikt in een kwalitatieve warmtekrachtkoppelingsinstallatie of waarbij het geheel of een gedeelte van de in de installatie gebruikte warmte niet afkomstig is van een kwalitatieve warmtekrachtkoppelingsinstallatie;
73° nuttige warmte : warmte die in een warmtekrachtinstallatie wordt geproduceerd om aan een economisch aantoonbare vraag te voldoen;
73°/0 omgevingsenergie: van nature voorkomende thermische energie en geaccumuleerde energie in het milieu met afgebakende grenzen, die in de omgevingslucht, met uitzondering van afvoerlucht, of in oppervlakte- of rioolwater kan worden opgeslagen;
73/1° omgevingsvergunning voor stedenbouwkundige handelingen : de omgevingsvergunning voor stedenbouwkundige handelingen als vermeld in artikel 4.2.1 van de Vlaamse Codex Ruimtelijke Ordening en artikel 2, eerste lid, 7°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning;
73° /2 Omgevingsvergunningenbesluit: het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning;
74° onafhankelijke bestuurder : elke bestuurder die een natuurlijke persoon of een eenpersoonsvennootschap met een natuurlijke persoon als aandeelhouder is en die :
a) geen goederen of diensten levert aan en geen significant vermogensbelang heeft in een vennootschap of vereniging die goederen of diensten levert aan de netbeheerder, zijn werkmaatschappij of aan met de netbeheerder verbonden of geassocieerde ondernemingen;
b) geen lid is van het orgaan dat belast is met de dagelijkse leiding van de netbeheerder en die geen familiebanden tot en met de derde graad heeft met een lid van dat orgaan;
c) geen enkele functie of activiteit uitoefent, al dan niet bezoldigd, voor een producent, een invoerder van buitenlands aardgas, een houder van een leveringsvergunning, een tussenpersoon, een aanbieder van energiediensten, een ESCO, een aggregator of een dominerende aandeelhouder, en die zo'n functie of activiteit niet heeft uitgeoefend tijdens de twaalf maanden voor zijn benoeming als bestuurder van de netbeheerder;
d) geen enkele andere, directe of indirecte, relatie onderhoudt met een van de personen, vermeld in punt c), of met daarmee verbonden of geassocieerde ondernemingen die, volgens de Vlaamse Nutsregulator, zijn oordeel kunnen beïnvloeden;
75° onderste verbrandingswaarde : de hoeveelheid warmte die vrijkomt bij de volledige verbranding van een brandstof, zonder condensatie van de waterdamp in de verbrandingsgassen;
76° onderwijsinstelling : alle scholen, internaten, centra voor volwassenenonderwijs en voor basiseducatie, centra voor leerlingenbegeleiding, hogescholen en universiteiten, die gefinancierd, gesubsidieerd of erkend zijn door het Vlaams Ministerie van Onderwijs en Vorming;
77° ...;
77°/0 oorsprongsgebied: het geografisch omschreven gebied waar de grondstof voor bosbiomassa vandaan komt, waarvan betrouwbare en onafhankelijke informatie beschikbaar is en waar de omstandigheden voldoende homogeen zijn om het risico inzake de duurzaamheids- en rechtmatigheidskenmerken van de bosbiomassa te beoordelen;
77/1° Oplaadpunt voor hoog vermogen: een oplaadpunt met een vermogen boven 22 kW waarmee elektriciteit kan worden overgebracht op een elektrisch voertuig; oplaadpunten voor hoog vermogen met wisselstroom (AC) voor elektrische voertuigen dienen vanwege de interoperabiliteit ten minste te zijn uitgerust met connectoren van het type 2, zoals nader omschreven in norm EN62196-2; oplaadpunten voor hoog vermogen met gelijkstroom (DC) voor elektrische voertuigen dienen vanwege de interoperabiliteit ten minste te zijn uitgerust met connectoren van het gecombineerde AC/DC laadsysteem van het type "Combo 2", zoals nader omschreven in norm EN62196-3;
77/2° oplaadpunt voor normaal vermogen: een oplaadpunt met een vermogen van hoogstens 22 kW, waarmee elektriciteit kan worden overgebracht op een elektrisch voertuig, met uitzondering van voorzieningen met een vermogen van hoogstens 3,7 kW, die in particuliere huishoudens zijn geïnstalleerd of waarvan de voornaamste doelstelling er niet in bestaat elektrische voertuigen op te laden, die niet publiek toegankelijk zijn en die uitgerust zijn met contactdozen of voertuigconnectoren van het type 2, zoals nader omschreven in norm EN62196-2;
78° organisch-biologische stoffen of afvalstoffen : organische stoffen van biologische oorsprong of afvalstoffen van biologische oorsprong, meer bepaald stoffen die via natuurlijke biologische processen in een korte tijdspanne kunnen worden omgezet in elementaire chemische bouwstenen;
78° /1 parkeergebouw: een bouwwerk dat een voor mensen toegankelijk overdekt geheel vormt en dat commercieel wordt uitgebaat om auto's te laten parkeren;
```

### flemish-energy-decree-2010 p-1a55164cf8b94935d4cb9031 (cited by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75)

```text
79° personen die in onderling overleg optreden : alle natuurlijke of rechtspersonen waartussen een akkoord bestaat met als doel of gevolg dat ze een parallelle gedragslijn volgen voor de uitoefening van hun stemrechten binnen de netbeheerder;
80° petroleumproducten : lpg, benzine, kerosine, lamppetroleum, gas- en dieselolie, zware stookolie, propaan en butaan;
81° primaire energiebesparing : relatieve besparing ten opzichte van het normale verloop van het primaire energieverbruik als geen REG-actieplan wordt uitgevoerd;
81° /1° prioritaire doelgroep van de energieleningen : de groep van :
a) beschermde afnemers;
b) de natuurlijke personen die aan de voorwaarden voldoen om een verwarmingstoelage te ontvangen, die wordt toegekend door de openbare centra voor maatschappelijk welzijn vermeld in titel 10, hoofdstuk 3 van de programmawet van 22 december 2008;
c) personen waarvan het aan de personenbelasting onderworpen inkomen van het derde jaar dat aan de aanvraagdatum voorafgaat, in voorkomend geval verhoogd met het inkomen van de persoon met wie hij wettelijk of feitelijk samenwoont, en verminderd met 1.300 euro per persoon ten laste, niet meer bedraagt dan 25.000 euro. Dit bedrag wordt jaarlijks met ingang van 1 januari 2018 aangepast aan de ontwikkeling van de gezondheidsindex. De basisindex is die van de maand oktober 2006. De nieuwe index is die van de maand oktober van het jaar dat voorafgaat aan het jaar waarin de index aangepast wordt. Alle bedragen worden afgerond naar het hogere tiental;
81° /1/0 prioritaire doelgroep van de verbouwlening: de doelgroep van particulieren die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021 en die de woning, waarvoor ze de verbouwlening aanvragen en waarvan ze eigenaar zijn, uiterlijk na de werken waarvoor de renteloze lening wordt aangevraagd en in elk geval binnen 36 maanden nadat de renteloze lening is toegekend zelf bewonen als hoofdverblijfplaats;
81° /1/1 privaat huishouden: een persoon die gewoonlijk alleen leeft, of twee of meer personen die, al dan niet door familiebanden verbonden, gewoonlijk dezelfde woning betrekken en er samen leven, uitgezonderd de personen die in een collectief huishouden verblijven zoals kloostergemeenschappen, rusthuizen, weeshuizen, studenten- of arbeidershuizen;
81/2° proceswarmte: de warmte of de koude die voor een bepaald proces wordt opgewekt, behalve voor de opwekking van elektriciteit;
81/2/1° productiebos: bosgebied dat primair bestemd is voor de productie van hout, vezels, bio-energie of andere bosproducten dan hout;
81/3 productiecoördinator: de instantie die het overzicht bewaart op de hoeveelheid energie die recht geeft op de toekenning van garanties van oorsprong en die de consistentie en kwaliteit bewaakt van de activiteiten van de productieregistratoren;
81/4 productieregistrator: de instantie die de aanvraag tot toekenning van garanties van oorsprong behandelt en de hoeveelheid elektriciteit, gas, warmte of koude die in de installatie wordt geproduceerd, registreert en controleert;
81/5° projectdossier: bevat alle stavingsstukken die gebruikt worden voor de invoer en opmaak van een energieprestatiecertificaat, inclusief foto's en schetsen van vaststellingen ter plaatse;
82° promotor : een niet-commerciële instelling die een projectvoorstel indient, die het project coördineert en die de eindverantwoordelijkheid draagt van het project;
83° publiek gebouw : gebouw dat vaak door het publiek wordt bezocht omdat er een publieke organisatie in is gevestigd;
84° ...;
84/1° Publiek toegankelijk oplaadpunt voor een elektrisch voertuig: een oplaadpunt voor een elektrisch voertuig dat op niet-discriminerende basis gedurende elke dag van de week en vierentwintig uur per dag toegang verleent aan gebruikers in de hele Europese Unie. Publiek toegankelijke oplaadpunten kunnen oplaadpunten zijn in particulier bezit; of voorzieningen die voor het publiek toegankelijk zijn via registratiekaarten of tegen betaling; of oplaadpunten van autodeelconcepten, waartoe derden toegang krijgen via een abonnement; of oplaadpunten op openbare parkeerterreinen. De toegang op niet-discriminerende basis kan verschillende vormen van authenticatie, gebruik en betaling inhouden. Alle publiek toegankelijke oplaadpunten moeten gebruikers van elektrische voertuigen ook een ad-hoc oplaadmogelijkheid bieden zonder dat een contract moet worden gesloten met de betrokken elektriciteitsleverancier of exploitant;
84° /2 raamovereenkomst: een raamovereenkomst, zoals deze in titel VII, Hoofdstuk XV van dit besluit wordt vermeld, in toepassing waarvan een hypothecair krediet wordt toegekend;
85° referentie-installatie : installatie voor elektriciteitsproductie of voor warmteproductie, die gebruikmaakt van de best beschikbare technologie die algemeen toepasbaar is;
```

### flemish-energy-decree-2010 p-f50004e7d9f57bc9a33c9785 (context by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75)

```text
86° relatieve primaire energiebesparing : verhouding tussen enerzijds de warmtekrachtbesparing, en anderzijds het energieverbruik van de referentie-installatie of de best beschikbare aandrijftechnologie om dezelfde hoeveelheid elektriciteit, mechanische energie of nuttige warmte op te wekken;
86° /1 renovatiekrediet: een hypothecair krediet dat, of een schijf bij een hoofdkrediet die samen en gelijktijdig met een hoofdkrediet, i) wordt toegestaan met aflossing van het kapitaal als vermeld in artikel I.9, 61°, van het Wetboek van economisch recht middels periodieke terugbetalingen en ii) uitsluitend betrekking heeft op de financiering van de grondige energetische renovatie of de sloop-en-heropbouw van niet-energiezuinige woningen of appartementen;
86°/2 repowering: het vernieuwen van hernieuwbare energie producerende elektriciteitscentrales, met inbegrip van de volledige of gedeeltelijke vervanging van installaties of exploitatiesystemen en apparatuur, teneinde de capaciteit te vervangen of de efficiëntie of capaciteit van de installatie te verhogen;
87° residentieel gebouw : elk gebouw dat bestemd is voor individuele of collectieve bewoning;
87° /1 residu: een stof die niet het rechtstreekse doel van een productieproces zijnde eindproduct is en geen hoofddoel van het productieproces vormt en het proces is niet opzettelijk gewijzigd voor het produceren ervan;
87° /2 residuele mix: de totale jaarlijkse energiemix van de elektriciteitsleveringen in het Vlaamse Gewest, met uitzondering van het aandeel dat gestaafd is met de inlevering van garanties van oorsprong;
88° restafval : de fractie van huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen die bij de producent niet-selectief is ingezameld en waarop, met uitzondering van het vervoeren, de opslag en/of de overslag, geen enkele be- of verwerking is uitgevoerd;
88/1° rondhout: onbewerkt hout van de stam van een boom; niet van de takken, stronk of wortel;
88/2° rotatieperiode: in geval van vlaktegewijze kap, de periode tussen aanleg en eindkap. In geval van een uitkapbos, de periode tussen twee oogsten. Deze laatste wordt ook kapcyclus genoemd;
89° R-waarde : warmteweerstand van een constructieonderdeel;
90° sanering: werkzaamheden die voorafgaan aan de plaatsing van de digitale meter, die niet het gevolg zijn van esthetische keuzes of andere wensen van de netgebruiker, en die noodzakelijk zijn voor:
a) een veilige plaatsing van de digitale meter, zoals asbestsverwijdering;
b) een goede werking van de digitale meter, zoals de aanpassing van kabels;
91° schoolgebouw : gebouw dat bestemd is voor een onderwijsfunctie;
92° schrijfrecht : recht op toegang tot de centrale databank, vermeld in artikel 6.1.14 en 6.2.11, om gegevens over bepaalde groenestroomcertificaten of warmtekrachtcertificaten te consulteren en die gegevens aan te passen;
92/1° semi natuurlijk bos: bos waarbij de natuurlijke processen een belangrijke invloed hebben op de ontwikkeling;
93° sensibilisering en algemene informatieverspreiding : actie die gericht is op de verspreiding van informatie over rationeel energiegebruik en de promotie ervan, door middel van onder meer brochures, publicaties en uitzendingen in de geschreven en audiovisuele pers, deelname aan beurzen en andere evenementen;
94° site : voor de toepassing van titel VI, hoofdstuk I tot en met II/1, de locatie van een kwalitatieve warmtekrachtinstallatie of een verzameling kwalitatieve warmtekrachtinstallaties voor de productie van mechanische energie of elektriciteit, dan wel een installatie of verzameling installaties voor de productie van elektriciteit op basis van dezelfde hernieuwbare energiebron en dezelfde productiemethode, waarbij de geproduceerde elektriciteit ter plaatse verbruikt of geleverd wordt aan het distributienet, het plaatselijk vervoernet van elektriciteit of het transmissienet of aan directe lijnen via één aansluitingspunt en waarvoor de overeenstemmende warmtekrachtcertificaten of groenestroomcertificaten toekomen aan één certificaatgerechtigde;
95° sociale maximumprijs voor aardgas : de aardgasprijs, vermeld in artikel 15/10, § 2 en § 3, 4° en 5°, van de wet van 12 april 1965 betreffende het vervoer van gasachtige producten en andere door middel van leidingen;
96° sociale maximumprijs voor elektriciteit : de elektriciteitsprijs, vermeld in artikel 20, § 2 en § 3, 4°, van de wet van 29 april 1999 betreffende de organisatie van de elektriciteitsmarkt;
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-cb3c02aa292529715ed5aeb0 (context by lk-f456eb77-f2b9-4ad8-b89c-4bac2252d513)

```text
Art. 55. Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats zijn solidair aansprakelijk voor de uitvoering van de verplichtingen zoals bedoeld in dit Boek.
TITEL 2. - Bouwplaatsverplichtingen
HOOFDSTUK 1. - Vóór het begin van de bouwplaats
Afdeling 1. - Actieve informatie
Informatie van de overheden
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-4badd7aecc225654b2b96b1e (cited by lk-f456eb77-f2b9-4ad8-b89c-4bac2252d513)

```text
Art. 56. § 1. De verzoeker of zijn afgevaardigde die de uitvoeringsvergunning heeft gekregen dient ten laatste vijf werkdagen vóór de start van de bouwplaats het volgende document in :
- ofwel een bericht van opstarting van de bouwplaats, met vermelding van de exacte datum van het begin van de bouwplaats ;
- ofwel een bericht van afzien van de bouwplaats.
§ 2. Wordt er, vóór aanvang van de bouwplaats, een verzoek of een voorstel ingediend tot wijziging van de begindatum van de bouwplaats zoals voorzien in de uitvoeringsvergunning, dan mag de bouwplaats niet beginnen zolang er geen uitspraak is gedaan over dit verzoek of dit voorstel.
§ 3. Is de begindatum van de bouwplaats al meegedeeld overeenkomstig § 1, dan dient de verzoeker of zijn afgevaardigde die naderhand een gewijzigde uitvoeringsvergunning wat betreft de begindatum van de bouwplaats heeft ontvangen onmiddellijk een wijzigingsbericht van opstarting van bouwplaats in en bevestigt hij opnieuw, desgevallend, dat de einddatum van de werken wordt vastgesteld overeenkomstig hetgeen wordt opgelegd door de gewijzigde uitvoeringsvergunning.
Informatie aan weggebruikers en omwonenden
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2d6a8ce5cd4f5cb02199ae9e (context by lk-f456eb77-f2b9-4ad8-b89c-4bac2252d513)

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

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-0cffdbec3f23f698ee8e3028 (cited by lk-f456eb77-f2b9-4ad8-b89c-4bac2252d513)

```text
Art. 53. Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden.
Terminologie
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-e0feb4e2c164e7e1facb1785 (cited by lk-f456eb77-f2b9-4ad8-b89c-4bac2252d513)

```text
Art. 54. Behoudens andersluidende vermelding :
- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;
- zijn de bepalingen van dit Boek betreffende de bouwplaats, voor de bouwplaatsen die meerdere fasen omvatten, toepasselijk op elk van die fasen.
Aansprakelijkheid van de verzoekers
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-7d8a34fd5ad3e97b6db051e5 (context by lk-f456eb77-f2b9-4ad8-b89c-4bac2252d513)

```text
Art. 52. Voor de bouwplaatsen die vrijgesteld zijn van bijzondere uitvoeringsvoorwaarden, is geen enkele interventie van de betrokken bestuurder vereist.
De aangever voltooit zijn bouwplaats op dezelfde dag als de dag waarop hij die bouwplaats opstart.
BOEK III. - UITVOERING VAN EEN BOUWPLAATS
TITEL 1. - Algemene bepalingen
Toepassingsgebied
```

