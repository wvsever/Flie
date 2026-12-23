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
  "seconds": 9.1,
  "detail": "run by the remote factory executor at 4e73c183c03252f467336842f1d97bca458ad78f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.8,
  "detail": "run by the remote factory executor at 4e73c183c03252f467336842f1d97bca458ad78f"
 }
]
```

## lk-25a4ec32-b840-4307-b356-ac223f8a0ce2

- inputSha256: `c3c8538f8b03eba04d5e1c41ce234bcb2d04aaeac48c91d749a9d885b6e02950`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-85bfd24048374c8d682b2f56 (cited), royal-decree-2007-12-27-gazette/p-e43ff4a625d220bc8c8acab7 (cited), royal-decree-2007-12-27-gazette/p-54d052ca5422b4329d96b204 (context), royal-decree-2007-12-27-gazette/p-3bd31164ffdf18a737e43981 (context), royal-decree-2007-12-27-gazette/p-f7fc5fdb7213aefb75d6d304 (cited), royal-decree-2007-12-27-gazette/p-3eba52dbdd6acbe6f65bf92f (context), royal-decree-2007-12-27-gazette/p-630755c4783a8d3868fec2d9 (context), royal-decree-2007-12-27-gazette/p-7c945e4f62eed0315ba621c9 (cited), royal-decree-2007-12-27-gazette/p-1dfac0b7c655a82663d07e8d (context), royal-decree-2007-12-27-gazette/p-f0966ae5a35d1dd467b49575 (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), withholding-registration-royal-decree-2012-08-03/p-c04ea9a9b142e80d51723b61 (context), withholding-registration-royal-decree-2012-08-03/p-b1d1808fd998b4f680cf0380 (cited), withholding-registration-royal-decree-2012-08-03/p-c367fdfbff202daaca6c5b6c (cited), withholding-registration-royal-decree-2012-08-03/p-b6889dbf5302aa332e107e09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-25a4ec32-b840-4307-b356-ac223f8a0ce2","kind":"reference","title":"Historical: report to the King on the royal decree of 27 December 2007, two months for the registration commission to decide on a complete application","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-e43ff4a625d220bc8c8acab7","quote":"- La CEP prend une décision dans un délai de deux mois. Ce délai - De PRC neemt binnen een termijn van twee maanden een\nprend cours à partir du moment où une demande complète (de la part beslissing. Deze termijn loopt vanaf het moment dat er een volledige\ndu demandeur) a été effectuée. Le délai précité peut éventuellement aanvraag (van de zijde van de aanvrager) is verricht. De voormelde\nêtre prolongé d’un mois à condition que la CEP en donne une termijn kan eventueel verlengd worden met één maand mits de PRC\nmotivation spécifique."},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-e43ff4a625d220bc8c8acab7","quote":"(CEC) enrichie de l’information"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-f7fc5fdb7213aefb75d6d304","quote":"Art. 12. § 1er. Après avoir examiné si les conditions mentionnées à Art. 12. § 1. Na onderzoek naar het vervuld zijn van de in artikel 2\nl’article 2 sont remplies, la commission d’enregistrement se prononce vermelde voorwaarden doet de registratiecommissie uitspraak over de\nsur la demande dans un délai de deux mois à partir de son introduction aanvraag binnen een termijn van twee maanden te rekenen vanaf de\npar le guichet d’entreprise via la plate-forme automatisée centrale. indiening ervan via het centraal informaticaplatform.\nCe délai peut être prolongé d’un mois à condition que la commission Die termijn kan met een maand worden verlengd op voorwaarde dat\nen informe l’entrepreneur endéans le délai visé à l’alinéa 1er par lettre de commissie de aannemer daarvan binnen de in het eerste lid\nrecommandée à la poste. Celle-ci doit être dûment motivée et indiquer vermelde termijn in kennis stelt bij een ter post aangetekend schrijven.\nles raisons objectives qui justifient la prolongation du délai. Dit schrijven moet behoorlijk gemotiveerd zijn en de objectieve redenen\naanduiden die de verlenging van de termijn verantwoorden."},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7c945e4f62eed0315ba621c9","quote":"Art. 33. Par dérogation à l’article 12, § 1, premier alinéa, le délai de Art. 33. In afwijking van artikel 12, § 1, eerste lid, begint, tot en met\ndeux mois qui y est mentionné commence à courir à partir de la date de de laatste dag van het trimester binnen hetwelk het in die bepaling\nréception de la demande déposée en application de l’article 32, et ce vermelde centraal informaticaplatform operationeel is geworden, de\njusqu’au dernier jour du trimestre dans lequel la plate-forme centrale aldaar vermelde termijn van twee maanden te lopen vanaf de datum\nautomatisée sera devenue opérationnelle. van ontvangst van de bij toepassing van artikel 32 ingediende\naanvragen."},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-85bfd24048374c8d682b2f56","quote":"n’interviendront que lorsque la Banque-Carrefour des Entreprises komen wanneer de Kruispuntbank van Ondernemingen klaar zal zijn\nsera prête et que les moyens informatiques nécessaires auront été en de noodzakelijke informaticamiddelen zullen zijn uitgewerkt, hetzij\ndéveloppés, soit à partir 1er janvier 2009. vanaf 1 januari 2009."},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Le présent arrêté entre en vigueur le 1er janvier 2008"},{"id":"e7","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-b1d1808fd998b4f680cf0380","quote":"De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden opgeheven."},{"id":"e8","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"Treden in werking op 1 september 2012 :"},{"id":"e9","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"2° dit besluit."}],"actor":{"text":"The provincial or central registration commission, as described in the report to the King.","evidenceIds":["e1","e2"]},"action":{"text":"According to the report the commission decides within two months from the moment a complete application has been made, and the period may be extended by one month if the commission gives a specific reason.","evidenceIds":["e1"]},"conditions":[{"text":"The binding text differed: art. 12, § 1, counted the two months from the filing by the enterprise counter through the central platform and allowed one extra month only if the commission informed the contractor within the first period by a reasoned registered letter with objective reasons.","evidenceIds":["e3"]},{"text":"For applications filed directly under art. 32, art. 33 counted the two months from receipt, until the last day of the quarter in which the platform became operational.","evidenceIds":["e4"]}],"timing":[{"text":"The report planned that the enterprise counters would take part only once the Crossroads Bank for Enterprises and the computer tools were ready, from 1 January 2009. That is a plan and no proof of the actual start.","evidenceIds":["e5"]},{"text":"Historical: art. 12 applied from 1 January 2008 (art. 43) until 31 August 2012. Arts. 1 to 18 were repealed by the royal decree of 3 August 2012 (art. 1) with effect from 1 September 2012 (art. 2, 2°).","evidenceIds":["e6","e7","e8","e9"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","The report to the King explains the decree and lays down no rule. Where it differs from the articles, the articles of the decree applied.","The date on which the central automated platform became operational was not found and stays UNKNOWN. The report to the King only names 1 January 2009 as the plan.","Changes to this article between 2008 and 2012 were not found in a dated version and stay UNKNOWN.","Registration as a contractor no longer exists under this decree, so no present duty follows from this record.","Split on 23 December 2026 from lk-cead0189-3e18-4ae5-ab52-d993d91b6655; this record states only the report on the period for deciding an application.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"MIXED","lifecycle":{"state":"HISTORICAL","reason":"The procedure described rested on art. 12, repealed from 1 September 2012 by the royal decree of 3 August 2012 (arts. 1 and 2, 2°)."},"relationships":[{"type":"SPLIT_FROM","target":"lk-cead0189-3e18-4ae5-ab52-d993d91b6655","evidenceIds":["e1"],"note":"Atomic successor: the report on the period for deciding an application."}]}
```

## lk-37a59092-809d-42d6-92e6-07e7f84dd011

- inputSha256: `344d23d5d5dd6124fa9f3cce2738da401f8b204f7f3a7b46d5c0abb7ecdb0f51`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-022b0220d004bc4ce915502a (context), royal-decree-2007-12-27-gazette/p-3d00096320c87b5e785840f7 (cited), royal-decree-2007-12-27-gazette/p-2700ad5265b9272c50cc0d99 (context), royal-decree-2007-12-27-gazette/p-01fb4e9221323c1c0ea5c5c8 (context), royal-decree-2007-12-27-gazette/p-189afc8ccc76624d88bdc10b (cited), royal-decree-2007-12-27-gazette/p-599b4848b7d9479eb122ba17 (cited), royal-decree-2007-12-27-gazette/p-aae736c5d95667989f3d3104 (context), royal-decree-2007-12-27-gazette/p-36eec66f7039f2e84b3645d6 (cited), royal-decree-2007-12-27-gazette/p-630755c4783a8d3868fec2d9 (context), royal-decree-2007-12-27-gazette/p-3c85a0304bc33e64fc0911be (context), royal-decree-2007-12-27-gazette/p-5389eafb9fed0852c2824c93 (cited), royal-decree-2007-12-27-gazette/p-78f66be892dbd91170cfacaf (cited), royal-decree-2007-12-27-gazette/p-9674497521a564b369e80853 (context), royal-decree-2007-12-27/p-247e9e1eca6f3df6fc129252 (context), royal-decree-2007-12-27/p-2846003fe10ab52a8ea7e457 (cited), royal-decree-2007-12-27/p-51f7cd8e1176127c7ea6cd78 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37a59092-809d-42d6-92e6-07e7f84dd011","kind":"reference","title":"Historical: declaration of works by the main contractor as explained in the report to the King on the royal decree of 27 December 2007, with the binding arts. 30, 31, 38 and 39 as first published","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-3d00096320c87b5e785840f7","quote":"Art. 30. § 1er. Lorsque des travaux visés à l’article 1er, doivent être Art. 30. § 1. Wanneer de in artikel 1, bedoelde werken moeten\neffectués, les renseignements visés à l’article 30bis, § 7, de la loi du worden uitgevoerd, moet de aannemer of diegene die met hem wordt\n27 juin 1969 précitée, doivent être communiqué par l’entrepreneur ou gelijkgesteld de inlichtingen bedoeld bij artikel 30bis, § 7, van voor-\ncelui qui y est assimilé à l’Office national de Sécurité sociale par la voie melde wet van 27 juni 1969 via elektronische weg, onder de vorm door\nélectronique sous la forme déterminée par ledit Office. Dès réception de de Rijksdienst voor Sociale Zekerheid opgelegd, meedelen aan de\nces renseignements, l’Office national communique à l’entrepreneur ou voormelde Rijksdienst. Na ontvangst van de inlichtingen deelt de\ncelui qui y est assimilé un numéro d’identification."},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-189afc8ccc76624d88bdc10b","quote":"- L’obligation de déclaration repose toujours sur l’entrepreneur - De meldingsplicht rust steeds op de hoofdaannemer.\nprincipal."},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-599b4848b7d9479eb122ba17","quote":"principal et non sur le commanditaire."},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-599b4848b7d9479eb122ba17","quote":"- Nature des travaux. - Aard van de werkzaamheden.\n- Lieu(x) des travaux. - Plaats(en) van de werken.\n- La durée des travaux : début et fin supposés du chantier ainsi que - De duur van de werken : vermoedelijke begin en einddatum van de\nles dates de début et de fin d’intervention des différentes entreprises sur werf en de begin- en einddatum van de tussenkomst van de verschil-\nle chantier. Ces notions sont définies dans l’arrêté. lende ondernemingen op de werf. Die begrippen worden in het besluit\nbepaald.\n- Le montant des travaux. - Het bedrag van de werken."},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-36eec66f7039f2e84b3645d6","quote":"Art. 31. L’article 30bis, § 7, précité, n’est pas applicable aux entre- Art. 31. Voormeld artikel 30bis, § 7, is niet van toepassing op de\npreneurs qui ne font pas appel à un sous-traitant, pour les travaux pour aannemers die geen beroep doen op een onderaannemer, voor de\nlesquels le montant total, non compris la taxe sur la valeur ajoutée, qui werken waarvoor het totaal bedrag, exclusief de belasting over de\nleurs sont concédés est inférieur à 25.000,00 EUR."},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-189afc8ccc76624d88bdc10b","quote":"- Le particulier (pour les besoins de sa propre habitation privée) ne se - Aan de particulier (ten behoeve van zijn eigen private woning)\nvoit pas imposer d’obligation de déclaration ou de coresponsabilité. La wordt geen meldingsplicht of medeaansprakelijkheid opgelegd. De\ndéclaration doit toutefois naturellement se faire par l’entrepreneur melding dient uiteraard wel te gebeuren door de hoofdaannemer.\nprincipal."},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-5389eafb9fed0852c2824c93","quote":"Art. 38. Par dérogation à l’article 1er, pour la période du 1er jan- Art. 38. In afwijking van artikel 1, zijn, voor de periode van\nvier 2008 au 31 mai 2009, les activités visées à l’article 30bis, § 7, de la 1 januari 2008 tot 31 mei 2009, de werkzaamheden bedoeld in\nloi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant artikel 30bis, § 7 van de wet van 27 juni 1969 tot herziening van de\nla sécurité sociale des travailleurs, sont les activités relevant du champ besluitwet van 28 december 1944 betreffende de maatschappelijke\nd’application de la Commission paritaire de la construction. zekerheid der arbeiders, de werkzaamheden die onder de werkings-\nsfeer van het Paritair Comité voor het bouwbedrijf vallen."},{"id":"e8","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-189afc8ccc76624d88bdc10b","quote":"actuellement sont maintenues et seront élargies à tous les travaux worden uitgebreid naar alle werken in onroerende staat en onroerend\nimmobiliers et immobilisés par destination à partir du 1er juin 2009. door bestemming vanaf 1 juni 2009.\n- Les déclarations se feront par voie électronique à partir du - De meldingen zullen gebeuren via elektronische weg vanaf\n1er juin 2009. 1 juni 2009."},{"id":"e9","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-78f66be892dbd91170cfacaf","quote":"Art. 39. L’entrepreneur à qui le commettant a fait appel, qui effectue Art. 39. De aannemer op wie de opdrachtgever een beroep heeft\ndes travaux sur base de conventions conclues par écrit et datées avant gedaan en die op basis van schriftelijk afgesloten overeenkomsten\nle 1er juin 2009 et qui ne devaient pas être communiquées en application gedateerd voor 1 juni 2009 werken uitvoert die met toepassing van\nde l’article 38, doit fournir les renseignements visés aux articles 30 et 31 artikel 38 niet moesten worden meegedeeld, moet de in artikelen 30 en\navant le 1er août 2009 pour autant que ces travaux ne soient pas 31 bedoelde inlichtingen verstrekken voor 1 augustus 2009, voor zover\nterminés avant le 1er octobre 2009. deze werken niet zullen zijn beëindigd voor 1 oktober 2009."},{"id":"e10","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"[1 lager is dan 30.000,00 EUR]1. [1 Artikel 30bis, § 7 is ook niet van\ntoepassing op aannemers die een beroep doen op één enkel onderaannemer voor de hen toevertrouwde\nwerkzaamheden waarvan het totale bedrag zonder belasting op de toegevoegde waarde lager is dan 5.000,00\nEUR.]1"},{"id":"e11","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"(1)<KB 2013-12-21/07, art. 3, 007; Inwerkingtreding : 01-01-2014>"},{"id":"e12","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-189afc8ccc76624d88bdc10b","quote":"- Les déclarations doivent seulement se faire pour les chantiers à - Meldingen dienen slechts te gebeuren voor werven vanaf een totaal\npartir d’un montant total de la facture de 25.000 EUR. factuurbedrag van 25.000 EUR."}],"actor":{"text":"The contractor whom the principal engaged, or a person treated as such; not the principal.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Had to give the National Social Security Office the information of art. 30bis, § 7, of the Act of 27 June 1969 electronically when works of art. 1 were to be carried out (art. 30, § 1). The report lists the nature, the place or places, the duration with expected dates and the amount of the works.","evidenceIds":["e1","e4"]},"exceptions":[{"text":"Art. 30bis, § 7, did not apply to contractors who used no subcontractor, for works entrusted to them for a total below EUR 25,000.00 excluding VAT (art. 31 as first published). Works below that amount with a subcontractor were not exempt under this article.","evidenceIds":["e5"]},{"text":"The report says that a private individual has no duty to declare for works on their own private dwelling; the main contractor still had to declare.","evidenceIds":["e6"]}],"timing":[{"text":"From 1 January 2008 to 31 May 2009 only activities within the scope of the joint committee for the construction industry were covered (art. 38); the report announces the extension to all immovable works and electronic filing from 1 June 2009.","evidenceIds":["e7","e8"]},{"text":"Works under written agreements dated before 1 June 2009 that did not have to be declared because of art. 38 had to be declared before 1 August 2009, unless they would be finished before 1 October 2009 (art. 39).","evidenceIds":["e9"]},{"text":"From 1 January 2014 art. 31 has other amounts: below EUR 30,000.00 without a subcontractor and below EUR 5,000.00 with a single subcontractor, excluding VAT.","evidenceIds":["e10","e11"]}],"quantities":[{"text":"EUR 25,000.00 excluding VAT, only for a contractor without a subcontractor. The report speaks without that limit of sites from a total invoice amount of EUR 25,000; the article prevailed.","evidenceIds":["e5","e12"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","The report to the King explains the decree and lays down no rule. Where it differs from the articles, the articles of the decree applied.","Art. 30bis, § 7, of the Act treats further persons as the contractor and was changed later; it is not described here.","Later reforms of the declaration of works were not checked in this record. Do not use its amounts or dates for current works.","Split on 23 December 2026 from lk-f7956d6b-7d00-445e-8ab8-c5feb7f447eb; this record states only the declaration of works by the main contractor.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"MIXED","lifecycle":{"state":"HISTORICAL","reason":"The amount and scope described applied in this form until 31 December 2013; the royal decree of 21 December 2013 replaced the amount in art. 31 from 1 January 2014. Arts. 30 and 31 continue to exist in amended form."},"relationships":[{"type":"SPLIT_FROM","target":"lk-f7956d6b-7d00-445e-8ab8-c5feb7f447eb","evidenceIds":["e1"],"note":"Atomic successor: the declaration of works by the main contractor."}]}
```

## lk-63d67021-8e6c-4077-88b4-9e2ae78c7eb6

- inputSha256: `e2bfb926036c1cafdde9e690cf71f4ff4bbbf4fccbc07387b8e0b8b52e37d5ae`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-3bd31164ffdf18a737e43981 (context), royal-decree-2007-12-27-gazette/p-f7fc5fdb7213aefb75d6d304 (cited), royal-decree-2007-12-27-gazette/p-3eba52dbdd6acbe6f65bf92f (context), royal-decree-2007-12-27-gazette/p-630755c4783a8d3868fec2d9 (context), royal-decree-2007-12-27-gazette/p-7c945e4f62eed0315ba621c9 (cited), royal-decree-2007-12-27-gazette/p-1dfac0b7c655a82663d07e8d (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), withholding-registration-royal-decree-2012-08-03/p-c04ea9a9b142e80d51723b61 (context), withholding-registration-royal-decree-2012-08-03/p-b1d1808fd998b4f680cf0380 (cited), withholding-registration-royal-decree-2012-08-03/p-c367fdfbff202daaca6c5b6c (cited), withholding-registration-royal-decree-2012-08-03/p-b6889dbf5302aa332e107e09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-63d67021-8e6c-4077-88b4-9e2ae78c7eb6","kind":"deadline","title":"Historical (until 31 August 2012): the registration commission decided on an application within two months (royal decree of 27 December 2007, art. 12, § 1)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-f7fc5fdb7213aefb75d6d304","quote":"Art. 12. § 1er. Après avoir examiné si les conditions mentionnées à Art. 12. § 1. Na onderzoek naar het vervuld zijn van de in artikel 2\nl’article 2 sont remplies, la commission d’enregistrement se prononce vermelde voorwaarden doet de registratiecommissie uitspraak over de\nsur la demande dans un délai de deux mois à partir de son introduction aanvraag binnen een termijn van twee maanden te rekenen vanaf de\npar le guichet d’entreprise via la plate-forme automatisée centrale. indiening ervan via het centraal informaticaplatform.\nCe délai peut être prolongé d’un mois à condition que la commission Die termijn kan met een maand worden verlengd op voorwaarde dat\nen informe l’entrepreneur endéans le délai visé à l’alinéa 1er par lettre de commissie de aannemer daarvan binnen de in het eerste lid\nrecommandée à la poste. Celle-ci doit être dûment motivée et indiquer vermelde termijn in kennis stelt bij een ter post aangetekend schrijven.\nles raisons objectives qui justifient la prolongation du délai. Dit schrijven moet behoorlijk gemotiveerd zijn en de objectieve redenen\naanduiden die de verlenging van de termijn verantwoorden."},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7c945e4f62eed0315ba621c9","quote":"Art. 33. Par dérogation à l’article 12, § 1, premier alinéa, le délai de Art. 33. In afwijking van artikel 12, § 1, eerste lid, begint, tot en met\ndeux mois qui y est mentionné commence à courir à partir de la date de de laatste dag van het trimester binnen hetwelk het in die bepaling\nréception de la demande déposée en application de l’article 32, et ce vermelde centraal informaticaplatform operationeel is geworden, de\njusqu’au dernier jour du trimestre dans lequel la plate-forme centrale aldaar vermelde termijn van twee maanden te lopen vanaf de datum\nautomatisée sera devenue opérationnelle. van ontvangst van de bij toepassing van artikel 32 ingediende\naanvragen."},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Le présent arrêté entre en vigueur le 1er janvier 2008"},{"id":"e4","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-b1d1808fd998b4f680cf0380","quote":"De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden opgeheven."},{"id":"e5","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"Treden in werking op 1 september 2012 :"},{"id":"e6","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"2° dit besluit."}],"actor":{"text":"The registration commission.","evidenceIds":["e1"]},"action":{"text":"Decided on the application after examining whether the conditions of art. 2 were met.","evidenceIds":["e1"]},"conditions":[{"text":"Extension by one month was possible only if the commission informed the contractor within the first period by registered letter, properly reasoned and stating the objective reasons for the extension.","evidenceIds":["e1"]}],"exceptions":[{"text":"For applications filed directly under art. 32 the two months ran from receipt, until the last day of the quarter in which the central platform became operational (art. 33).","evidenceIds":["e2"]}],"timing":[{"text":"Two months from the filing of the application by the enterprise counter through the central automated platform; one extension by one month.","evidenceIds":["e1"]},{"text":"Historical: art. 12 applied from 1 January 2008 (art. 43) until 31 August 2012. Arts. 1 to 18 were repealed by the royal decree of 3 August 2012 (art. 1) with effect from 1 September 2012 (art. 2, 2°).","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","The date on which the central automated platform became operational was not found and stays UNKNOWN. The report to the King only names 1 January 2009 as the plan.","Changes to this article between 2008 and 2012 were not found in a dated version and stay UNKNOWN.","Registration as a contractor no longer exists under this decree, so no present duty follows from this record.","Split on 23 December 2026 from lk-dcdb6316-fba6-4206-8b72-2d640c025dd1; this record states only the period for deciding under art. 12, § 1.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"Art. 12 was repealed from 1 September 2012 by the royal decree of 3 August 2012 (arts. 1 and 2, 2°). No successor rule on registration as a contractor was found in the decree."},"relationships":[{"type":"SPLIT_FROM","target":"lk-dcdb6316-fba6-4206-8b72-2d640c025dd1","evidenceIds":["e1"],"note":"Atomic successor: the period for deciding under art. 12, § 1."}]}
```

## lk-79ebe5f5-38e2-471d-88d0-3d53ea5659d0

- inputSha256: `62d48afd1a1ba9835699ec6d69ec8d6de9b7353572fdd00a10627cb2ab73f6f0`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-54d052ca5422b4329d96b204 (context), royal-decree-2007-12-27-gazette/p-49959e7566ca8f49d9bbd226 (cited), royal-decree-2007-12-27-gazette/p-95b9dd2baf6dec2ae331e522 (cited), royal-decree-2007-12-27-gazette/p-8587f78c7a21df03d57c618d (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), withholding-registration-royal-decree-2012-08-03/p-c04ea9a9b142e80d51723b61 (context), withholding-registration-royal-decree-2012-08-03/p-b1d1808fd998b4f680cf0380 (cited), withholding-registration-royal-decree-2012-08-03/p-c367fdfbff202daaca6c5b6c (cited), withholding-registration-royal-decree-2012-08-03/p-b6889dbf5302aa332e107e09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-79ebe5f5-38e2-471d-88d0-3d53ea5659d0","kind":"reference","title":"Historical: report to the King on the royal decree of 27 December 2007, removal of a registration after a proposal, a chance to regularise debts and a hearing","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-49959e7566ca8f49d9bbd226","quote":"- La commission informe sans délai l’entrepreneur de l’existence - De commissie licht de ondernemer onverwijld in dat er een\nd’une proposition de radiation. Si le motif de radiation est lié à schrappingsvoorstel is. Indien de reden van schrapping verband houdt\nl’existence de dettes, il s’agit d’une sorte de mise en demeure, et la met het bestaan van schulden is dit een soort waarschuwing en zal in\nproposition de radiation disposera explicitement que l’entrepreneur a het schrappingsvoorstel uitdrukkelijk worden bepaald dat de onderne-\nla possibilité de régulariser dans un bref délai déterminé (ex. : une mer de mogelijkheid krijgt om zich binnen een korte vastgestelde\nsemaine). Dans ce cas, le processus de radiation n’est bien sûr pas termijn (vb. : één week) te regulariseren. Als dit gebeurt, wordt er\npoursuivi. uiteraard niet verder gegaan met de schrapping."},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-95b9dd2baf6dec2ae331e522","quote":"- Au plus tard un mois après que l’entrepreneur a reçu la proposition - Uiterlijk één maand nadat de ondernemer het voormelde schrap-\nde radiation précitée, la commission prend une décision (devoir pingsvoorstel ontving neemt de commissie een beslissing (hoorplicht !).\nd’audition!)."},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Le présent arrêté entre en vigueur le 1er janvier 2008"},{"id":"e4","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-b1d1808fd998b4f680cf0380","quote":"De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden opgeheven."},{"id":"e5","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"Treden in werking op 1 september 2012 :"},{"id":"e6","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"2° dit besluit."}],"actor":{"text":"The competent registration commission, as described in the report to the King.","evidenceIds":["e1"]},"action":{"text":"According to the report the commission informs the contractor without delay of a removal proposal and decides at the latest one month after the contractor received the proposal, with a duty to hear the contractor.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Where the reason for removal is a debt, the proposal states that the contractor can regularise the situation within a short fixed period, for example one week. If the contractor does so, the removal is not pursued.","evidenceIds":["e1"]}],"timing":[{"text":"Historical: art. 13 applied from 1 January 2008 (art. 43) until 31 August 2012. Arts. 1 to 18 were repealed by the royal decree of 3 August 2012 (art. 1) with effect from 1 September 2012 (art. 2, 2°).","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","The report to the King explains the decree and lays down no rule. Where it differs from the articles, the articles of the decree applied.","Art. 13 of the decree as first published names the cases in which the commission decides on removal but does not contain the period of one month that the report gives.","Changes to this article between 2008 and 2012 were not found in a dated version and stay UNKNOWN.","Registration as a contractor no longer exists under this decree, so no present duty follows from this record.","Split on 23 December 2026 from lk-cead0189-3e18-4ae5-ab52-d993d91b6655; this record states only the report on the removal of a registration.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"MIXED","lifecycle":{"state":"HISTORICAL","reason":"The procedure described rested on art. 13, repealed from 1 September 2012 by the royal decree of 3 August 2012 (arts. 1 and 2, 2°)."},"relationships":[{"type":"SPLIT_FROM","target":"lk-cead0189-3e18-4ae5-ab52-d993d91b6655","evidenceIds":["e1"],"note":"Atomic successor: the report on the removal of a registration."}]}
```

## lk-b7c04136-3c6a-4dd9-bb25-e76e0feb5a8c

- inputSha256: `77e3e50c93d6d6bd08d6cebd9141decb68d41ead0dedd646a9bf48da99b02bdd`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-3bd31164ffdf18a737e43981 (context), royal-decree-2007-12-27-gazette/p-f7fc5fdb7213aefb75d6d304 (cited), royal-decree-2007-12-27-gazette/p-3eba52dbdd6acbe6f65bf92f (context), royal-decree-2007-12-27-gazette/p-b055bb23c4aafb1b1e8f77d6 (context), royal-decree-2007-12-27-gazette/p-e4a5fb7d52c9ec2f51a35984 (cited), royal-decree-2007-12-27-gazette/p-a4426f03b576309185657665 (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), withholding-registration-royal-decree-2012-08-03/p-c04ea9a9b142e80d51723b61 (context), withholding-registration-royal-decree-2012-08-03/p-b1d1808fd998b4f680cf0380 (cited), withholding-registration-royal-decree-2012-08-03/p-c367fdfbff202daaca6c5b6c (cited), withholding-registration-royal-decree-2012-08-03/p-b6889dbf5302aa332e107e09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7c04136-3c6a-4dd9-bb25-e76e0feb5a8c","kind":"reference","title":"Historical (until 31 August 2012): an application for registration could also be refused because the contractor did not answer the commission (royal decree of 27 December 2007, art. 12, § 1)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-f7fc5fdb7213aefb75d6d304","quote":"Art. 12. § 1er. Après avoir examiné si les conditions mentionnées à Art. 12. § 1. Na onderzoek naar het vervuld zijn van de in artikel 2\nl’article 2 sont remplies, la commission d’enregistrement se prononce vermelde voorwaarden doet de registratiecommissie uitspraak over de\nsur la demande dans un délai de deux mois à partir de son introduction aanvraag binnen een termijn van twee maanden te rekenen vanaf de\npar le guichet d’entreprise via la plate-forme automatisée centrale. indiening ervan via het centraal informaticaplatform.\nCe délai peut être prolongé d’un mois à condition que la commission Die termijn kan met een maand worden verlengd op voorwaarde dat\nen informe l’entrepreneur endéans le délai visé à l’alinéa 1er par lettre de commissie de aannemer daarvan binnen de in het eerste lid\nrecommandée à la poste. Celle-ci doit être dûment motivée et indiquer vermelde termijn in kennis stelt bij een ter post aangetekend schrijven.\nles raisons objectives qui justifient la prolongation du délai. Dit schrijven moet behoorlijk gemotiveerd zijn en de objectieve redenen\naanduiden die de verlenging van de termijn verantwoorden."},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-f7fc5fdb7213aefb75d6d304","quote":"Outre le non-respect des conditions de l’article 2 précité, constitue un Naast het niet vervullen van de voorwaarden van het genoemde\nmotif de rejet de la demande le fait pour l’entrepreneur de s’abstenir de artikel 2 vormt het feit dat de aannemer nalaat gevolg te geven aan de\ndonner suite à l’invitation qui lui a été adressée en vertu de l’article 10, verzoeken die krachtens artikel 10, § 2, aan hem worden gericht,"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-e4a5fb7d52c9ec2f51a35984","quote":"§ 2. Sans préjudice du droit de la commission d’enregistrement de § 2. Onverminderd het recht van de registratiecommissie om\ndemander des renseignements verbaux, tout entrepreneur a l’obliga- mondelinge inlichtingen te vragen, is ieder aannemer verplicht de\ntion, lorsqu’il en est requis par la commission, de lui fournir, par écrit, commissie, op haar verzoek, binnen de hem toegekende termijn,\ndans le délai qu’elle fixe, tous renseignements, autres que ceux schriftelijk alle andere inlichtingen te verstrekken dan die tot dewelke\nauxquels cette commission a normalement accès via la Banque- de commissie normaal gezien toegang heeft via de Kruispuntbank van\ncarrefour des entreprises ou d’autres bases de données de services Ondernemingen of andere databanken van overheidsdiensten, en die\npublics, qui lui sont réclamés dans le cadre de l’examen visé au § 1er."},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Le présent arrêté entre en vigueur le 1er janvier 2008"},{"id":"e5","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-b1d1808fd998b4f680cf0380","quote":"De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden opgeheven."},{"id":"e6","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"Treden in werking op 1 september 2012 :"},{"id":"e7","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"2° dit besluit."}],"actor":{"text":"The registration commission deciding on the application of a contractor.","evidenceIds":["e1","e2"]},"action":{"text":"Besides failure to meet the conditions of art. 2, failure of the contractor to respond to a request made under art. 10, § 2, was a ground for refusing the application.","evidenceIds":["e2"]},"conditions":[{"text":"Under art. 10, § 2, a contractor had to supply in writing, within the period set by the commission, all information requested for the examination other than information to which the commission normally had access through the Crossroads Bank for Enterprises or other public databases.","evidenceIds":["e3"]}],"timing":[{"text":"Historical: art. 12 applied from 1 January 2008 (art. 43) until 31 August 2012. Arts. 1 to 18 were repealed by the royal decree of 3 August 2012 (art. 1) with effect from 1 September 2012 (art. 2, 2°).","evidenceIds":["e4","e5","e6","e7"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","Changes to this article between 2008 and 2012 were not found in a dated version and stay UNKNOWN.","Registration as a contractor no longer exists under this decree, so no present duty follows from this record.","Split on 23 December 2026 from lk-dcdb6316-fba6-4206-8b72-2d640c025dd1; this record states only the ground for refusal in art. 12, § 1.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"Art. 12 was repealed from 1 September 2012 by the royal decree of 3 August 2012 (arts. 1 and 2, 2°). No successor rule on registration as a contractor was found in the decree."},"relationships":[{"type":"SPLIT_FROM","target":"lk-dcdb6316-fba6-4206-8b72-2d640c025dd1","evidenceIds":["e2"],"note":"Atomic successor: the ground for refusal in art. 12, § 1."}]}
```

## lk-c8fbc86b-1714-48fc-b130-78c369ca6b5b

- inputSha256: `58af03fa867dffdf8aad2b37047c684c38f93caf788a77e872e074b5b210ac58`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-92e4333acd28048dc16af88c (context), royal-decree-2007-12-27-gazette/p-8ab81a58ecbbef32588927c8 (cited), royal-decree-2007-12-27-gazette/p-1c4f02a717c577e3790389c5 (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), social-affairs-various-provisions-act-2018-12-21/p-ea5f2c2593665d0818c15675 (context), social-affairs-various-provisions-act-2018-12-21/p-b5514dc807f32bfd18592e47 (cited), social-affairs-various-provisions-act-2018-12-21/p-19e6e3e29e0d8d0725a9f941 (context), royal-decree-2007-12-27/p-6f651bd6c8bdf5b4baa2fc55 (context), royal-decree-2007-12-27/p-145561728582102427be2593 (cited), royal-decree-2007-12-27/p-efce68638d8b2517ee5cf7e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c8fbc86b-1714-48fc-b130-78c369ca6b5b","kind":"threshold","title":"Historical: when an employer counted as not being a debtor of the National Social Security Office (royal decree of 27 December 2007 as first published, art. 26, § 1, and report to the King)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8ab81a58ecbbef32588927c8","quote":"Art. 26. § 1er. Pour l’application de l’article 30bis, § 3, alinéa 7, de la Art. 26. § 1. Voor de toepassing van artikel 30bis, § 3, zevende lid,\nloi du 27 juin 1969 précitée, est considéré comme n’étant pas débiteur van de voornoemde wet van 27 juni 1969, wordt beschouwd geen\nauprès de l’Office national de Sécurité social, l’employeur qui : schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale\nZekerheid, de werkgever die :\n- a transmis à l’Office précité toutes les déclarations requises jusque et - aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezon-\ny compris celles relatives à l’avant-dernier trimestre écoulé; den tot en met de aangiften betreffende het voorlaatste verlopen\nkwartaal;\n- n’est pas redevable de plus de 2.500,00 EUR en cotisations, - niet meer dan 2.500,00 EUR verschuldigd is als bijdragen, vermeer-\nmajorations, indemnités forfaitaires, intérêts de retard ou frais judiciai- deringen, vaste vergoedingen, nalatigheidsinteresten of gerechtskosten;\nres;\n- par dérogation au tiret qui précède, pour l’employeur ressortissant - in afwijking van het streepje dat voorafgaat, voor de werkgever die\nà la Commission paritaire de la construction qui n’était pas redevable ressorteert onder het Paritair Comité voor het bouwbedrijf en die geen\nde cotisations au trimestre correspondant de l’année civile précédente, bijdragen verschuldigd was voor het overeenstemmend kwartaal van\navoir payé les provisions visées à l’article 34bis de l’arrêté royal du het vorig kalenderjaar, de provisies betaald hebben die voorzien zijn in\n28 novembre 1969 pris en exécution de la loi du 27 juin 1969 révisant artikel 34bis van het koninklijk besluit van 28 november 1969 in\nl’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet\ntravailleurs. van 28 december 1944 betreffende de sociale zekerheid der werkne-\nmers."},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Le présent arrêté entre en vigueur le 1er janvier 2008"},{"id":"e3","sourceId":"social-affairs-various-provisions-act-2018-12-21","passageId":"p-b5514dc807f32bfd18592e47","quote":"In artikel 26 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, worden de paragrafen 1, 2 en 2/1 opgeheven."},{"id":"e4","sourceId":"royal-decree-2007-12-27","passageId":"p-145561728582102427be2593","quote":"(3)<W 2018-12-21/49, art. 47, 009; Inwerkingtreding : 01-04-2019>"}],"actor":{"text":"The employer whose status as debtor had to be determined for art. 30bis, § 3, seventh paragraph, of the Act of 27 June 1969.","evidenceIds":["e1"]},"action":{"text":"Counted as not being a debtor if it had sent the Office all required declarations up to and including those for the penultimate elapsed quarter and owed no more than EUR 2,500.00 in contributions, surcharges, fixed fees, late interest or legal costs.","evidenceIds":["e1"]},"exceptions":[{"text":"By derogation from the criterion of EUR 2,500.00, an employer of the joint committee for the construction industry that owed no contributions in the corresponding quarter of the previous calendar year had to have paid the provisions of art. 34bis of the royal decree of 28 November 1969.","evidenceIds":["e1"]}],"timing":[{"text":"The report explains the text of art. 26 as first published, in force from 1 January 2008 (art. 43). Art. 26, §§ 1, 2 and 2/1, were repealed by art. 47 of the Act of 21 December 2018, with effect from 1 April 2019 according to the consolidation.","evidenceIds":["e2","e3","e4"]}],"quantities":[{"text":"EUR 2,500.00 as the maximum debt.","evidenceIds":["e1"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","The report to the King explains the decree and lays down no rule. Where it differs from the articles, the articles of the decree applied.","The report adds that the condition on provisions is assessed from the third worker employed at the end of the previous month, on the basis of DIMONA (passage p-01fb4e9221323c1c0ea5c5c8). Art. 26, § 1, does not contain that test. Art. 34bis of the royal decree of 28 November 1969 was not read, so its origin stays UNKNOWN.","Changes to art. 26 between 2008 and 2019 are not described here. The present art. 30bis, § 3/1, has other wording for construction employers; use that text for current questions.","Split on 23 December 2026 from lk-e2a08d06-704a-489c-a69a-eaa2c50a73ce; this record states only the test for debts to the National Social Security Office (art. 26, § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"MIXED","lifecycle":{"state":"HISTORICAL","reason":"Art. 26, §§ 1, 2 and 2/1, were repealed with effect from 1 April 2019 (Act of 21 December 2018, art. 47). The criteria now stand in art. 30bis, § 3/1, of the Act of 27 June 1969."},"relationships":[{"type":"SPLIT_FROM","target":"lk-e2a08d06-704a-489c-a69a-eaa2c50a73ce","evidenceIds":["e1"],"note":"Atomic successor: the test for debts to the National Social Security Office (art. 26, § 1)."}]}
```

## lk-cb01b96d-ef36-4400-be08-cdd0c0135102

- inputSha256: `f424a5443373e6cae4e8b603f5d959f4903cd9c7eb68faaae804f5815f45a978`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-8ab81a58ecbbef32588927c8 (context), royal-decree-2007-12-27-gazette/p-1c4f02a717c577e3790389c5 (cited), royal-decree-2007-12-27-gazette/p-c1389f33d91131c4ceb912d5 (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), social-affairs-various-provisions-act-2018-12-21/p-ea5f2c2593665d0818c15675 (context), social-affairs-various-provisions-act-2018-12-21/p-b5514dc807f32bfd18592e47 (cited), social-affairs-various-provisions-act-2018-12-21/p-19e6e3e29e0d8d0725a9f941 (context), royal-decree-2007-12-27/p-6f651bd6c8bdf5b4baa2fc55 (context), royal-decree-2007-12-27/p-145561728582102427be2593 (cited), royal-decree-2007-12-27/p-efce68638d8b2517ee5cf7e4 (context), royal-decree-2007-12-27-gazette/p-8587f78c7a21df03d57c618d (context), royal-decree-2007-12-27-gazette/p-01fb4e9221323c1c0ea5c5c8 (cited), royal-decree-2007-12-27-gazette/p-189afc8ccc76624d88bdc10b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cb01b96d-ef36-4400-be08-cdd0c0135102","kind":"threshold","title":"Historical: when a construction employer counted as not being a debtor of the subsistence-security fund (royal decree of 27 December 2007 as first published, art. 26, § 2, and report to the King)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1c4f02a717c577e3790389c5","quote":"§ 2. Est considéré, pour l’application des mêmes articles, comme § 2. Voor de toepassing van dezelfde artikelen wordt beschouwd\nn’étant pas débiteur auprès d’un Fonds de sécurité d’existence, geen schuldenaar te zijn ten overstaan van een Fonds voor bestaans-\nl’employeur : zekerheid, de werkgever :\n- qui ressortit à la commission paritaire de la construction (CP 124); - die valt onder bevoegdheid van het Paritair Comité voor het\nbouwbedrijf (PC 124);\n- pour lequel toutes les données relatives aux rémunérations brutes - waarvan alle gegevens betreffende de brutobezoldigingen van de\ndes travailleurs jusque et y compris l’avant dernier trimestre échu sont arbeiders tot en met het voorlaatste vervallen kwartaal ter beschikking\nà disposition de l’Office Patronal d’Organisation et de Contrôle des zijn van de Patronale Dienst voor Organisatie voor Kontrole van de\nrégimes de sécurité d’existence (OPOC) soit du fait même que ces Bestaanszekerheidsstelsels (PDOK), hetzij doordat die gegevens ter\ndonnées sont à disposition via la Banque-Carrefour de la Sécurité beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze\nsociale après qu’elles aient été transmises par l’employeur à l’O.N.S.S. door de werkgever via de Multifunctionele Aangifte (DmfA) aan de\nvia sa déclaration multifonctionnelle et validées par celui-ci, soit du fait RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat\nque l’employeur, non soumis à la déclaration multifonctionnelle, ait de werkgever die niet aan de DmfA is onderworpen de vereiste\ntransmis à l’OPOC les déclarations exigées; aangiftes aan de PDOK heeft bezorgd;\n- qui n’est pas redevable de plus de 70,00 EUR de cotisations dues - die niet meer dan 70,00 EUR verschuldigd is als verschuldigde\ndans le régime des timbres fidélité et intempéries. bijdrage voor de financiering van de getrouwheids- en weerverlet-\nzegels."},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Le présent arrêté entre en vigueur le 1er janvier 2008"},{"id":"e3","sourceId":"social-affairs-various-provisions-act-2018-12-21","passageId":"p-b5514dc807f32bfd18592e47","quote":"In artikel 26 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, worden de paragrafen 1, 2 en 2/1 opgeheven."},{"id":"e4","sourceId":"royal-decree-2007-12-27","passageId":"p-145561728582102427be2593","quote":"(3)<W 2018-12-21/49, art. 47, 009; Inwerkingtreding : 01-04-2019>"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-01fb4e9221323c1c0ea5c5c8","quote":"De même les dettes à l’égard de l’O.P.O.C. sont prises en compte à De schulden ten overstaan van de PDOK worden in aanmerking\npartir de 70 EUR. genomen vanaf 70 EUR."}],"actor":{"text":"The employer that falls under the joint committee for the construction industry (PC 124).","evidenceIds":["e1"]},"action":{"text":"Counted as not being a debtor of a subsistence-security fund if the fund body OPOC/PDOK had all data on the gross pay of the workers up to and including the penultimate elapsed quarter and the employer owed no more than EUR 70.00 in contributions for loyalty and bad-weather stamps.","evidenceIds":["e1"]},"conditions":[{"text":"The pay data had to be available either through the Crossroads Bank for Social Security after the employer had sent them to the National Social Security Office in the multifunctional declaration and the Office had validated them, or because an employer outside that declaration had sent the required declarations to OPOC/PDOK.","evidenceIds":["e1"]}],"timing":[{"text":"The report explains the text of art. 26 as first published, in force from 1 January 2008 (art. 43). Art. 26, §§ 1, 2 and 2/1, were repealed by art. 47 of the Act of 21 December 2018, with effect from 1 April 2019 according to the consolidation.","evidenceIds":["e2","e3","e4"]}],"quantities":[{"text":"EUR 70.00 as the maximum debt. The report says that debts count from EUR 70; at exactly EUR 70.00 the article treated the employer as not being a debtor if its other conditions were met.","evidenceIds":["e1","e5"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","The report to the King explains the decree and lays down no rule. Where it differs from the articles, the articles of the decree applied.","Changes to art. 26 between 2008 and 2019 are not described here. For current questions use art. 30bis, § 3/1, of the Act of 27 June 1969.","Split on 23 December 2026 from lk-e2a08d06-704a-489c-a69a-eaa2c50a73ce; this record states only the test for debts to the subsistence-security fund (art. 26, § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"MIXED","lifecycle":{"state":"HISTORICAL","reason":"Art. 26, §§ 1, 2 and 2/1, were repealed with effect from 1 April 2019 (Act of 21 December 2018, art. 47). The criteria now stand in art. 30bis, § 3/1, of the Act of 27 June 1969."},"relationships":[{"type":"SPLIT_FROM","target":"lk-e2a08d06-704a-489c-a69a-eaa2c50a73ce","evidenceIds":["e1"],"note":"Atomic successor: the test for debts to the subsistence-security fund (art. 26, § 2)."}]}
```

## lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7

- inputSha256: `75214c97b3d74daf67cd88b37ea875ba037988d5a9ae7e5fdd54409c967ca766`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-cf73224791fa23401e836c4a (context), royal-decree-2007-12-27-gazette/p-1d90a79dc6ea6073883c4dc6 (cited), royal-decree-2007-12-27-gazette/p-8e3ad3ac1300f77695d06d6e (cited), royal-decree-2007-12-27-gazette/p-e3850be47fa7c1f7de2bd9a2 (cited), royal-decree-2007-12-27-gazette/p-d5ce6fb1c3431e5e1f2d78b9 (cited), royal-decree-2007-12-27-gazette/p-25aae485c36a402d9a2cc375 (cited), royal-decree-2007-12-27-gazette/p-d42e2a95c16ac8cc4e8234f4 (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), withholding-registration-royal-decree-2012-08-03/p-c04ea9a9b142e80d51723b61 (context), withholding-registration-royal-decree-2012-08-03/p-b1d1808fd998b4f680cf0380 (cited), withholding-registration-royal-decree-2012-08-03/p-c367fdfbff202daaca6c5b6c (cited), withholding-registration-royal-decree-2012-08-03/p-b6889dbf5302aa332e107e09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7","kind":"obligation","title":"Historical (until 31 August 2012): the thirteen conditions for registration as a contractor (royal decree of 27 December 2007 as first published, art. 2, § 1)","actor":{"text":"The contractor who applied for registration; the registration commission assessed the conditions.","evidenceIds":["e1"]},"action":{"text":"Was registered as a contractor only if all conditions of art. 2, § 1, were met at the time of the decision of the registration commission.","evidenceIds":["e1"]},"conditions":[{"text":"1° Natural persons: established in Belgium, another state of the European Economic Area or a state whose undertakings must be treated like Belgian ones under an international agreement. Legal persons: constituted under the law of such a state and with their registered office, principal establishment or seat of management in the European Economic Area or that state.","evidenceIds":["e2"]},{"text":"2° and 3° For an activity under art. 1, entered in the Crossroads Bank for Enterprises as a commercial or craft undertaking or in the trade or professional register of the other state; with an enterprise number activated for VAT or, for an applicant under § 5 without such a number, the VAT number of the other state in so far as one exists.","evidenceIds":["e3","e4","e5"]},{"text":"4° Where applicable, identified as an employer under the law of the state of establishment.","evidenceIds":["e6","e7"]},{"text":"5° and 6° Not bankrupt, except after excusability or rehabilitation, and not the subject of bankruptcy or similar proceedings; not subject to a ban on commercial activity under royal decree no. 22 of 24 October 1934.","evidenceIds":["e8"]},{"text":"7° For a company: no director, manager or person with power to bind it is banned under that decree, is bankrupt (with the same exceptions) or is the subject of bankruptcy or similar proceedings.","evidenceIds":["e9"]},{"text":"8° Not declared liable for the commitments or debts of a bankrupt company under arts. 229, 5°, 265, 456, 4°, or 530 of the Companies Code in the five years before the decision.","evidenceIds":["e10","e11"]},{"text":"9° and 10° Not in serious breach of the rules on carrying out the activities of art. 1; and in the five years before the decision no repeated or serious breach of tax, social security or pay obligations, of the Act of 15 December 1980 or of the rules on carrying out those activities.","evidenceIds":["e12"]},{"text":"11° No arrears of wages, taxes, withholding taxes, social security contributions or contributions for a subsistence-security fund.","evidenceIds":["e13"]},{"text":"12° Sufficient financial, administrative and technical means to secure the tax, social security and pay obligations; a ministerial decree co-signed by three ministers set the criteria for the financial means.","evidenceIds":["e14"]},{"text":"13° No director, manager or person with power to bind the company, natural or legal, who committed repeated or serious breaches of the kind in 10° in the five years before the decision, in whatever capacity.","evidenceIds":["e15"]}],"exceptions":[{"text":"Sums under a duly respected repayment plan did not count as arrears (11°).","evidenceIds":["e16"]}],"timing":[{"text":"The conditions were assessed at the time of the decision of the registration commission.","evidenceIds":["e1"]},{"text":"Historical: art. 2, § 1, applied from 1 January 2008 (art. 43) until 31 August 2012. Arts. 1 to 18 were repealed by the royal decree of 3 August 2012 (art. 1) with effect from 1 September 2012 (art. 2, 2°).","evidenceIds":["e17","e18","e19","e20"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","Changes to this article between 2008 and 2012 were not found in a dated version and stay UNKNOWN.","The ministerial decree with the criteria for financial means (12°) was not found; those criteria stay UNKNOWN.","Art. 2, §§ 2 to 5, had further rules for temporary, internal and civil partnerships, approved social-economy undertakings, approved temporary-work agencies for construction and applicants from abroad. They are not covered here.","The present art. 2 of the decree, inserted from 1 November 2013, concerns activities in the meat sector and is no successor of this text.","Registration as a contractor no longer exists under this decree, so no present duty follows from this record.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1d90a79dc6ea6073883c4dc6","quote":"Art. 2. § 1er. L’enregistrement comme entrepreneur n’est accordé Art. 2. § 1. De registratie als aannemer wordt slechts verleend aan\nqu’aux entrepreneurs qui, au moment de la décision de la commission aannemers die op het ogenblik van de beslissing van de in afdeling 5\nd’enregistrement visée à la section 5, remplissent les conditions hierna bedoelde registratiecommissie voldoen aan de navolgende\nsuivantes : voorwaarden :"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1d90a79dc6ea6073883c4dc6","quote":"1° s’il s’agit d’une personne physique, être établie en Belgique, dans 1° indien het een natuurlijke persoon betreft, gevestigd zijn in België,\nun autre Etat membre de l’Espace économique européen ou dans un in een andere lidstaat van de Europese Economische Ruimte of in een\nEtat dont les entreprises doivent, conformément à un accord interna- staat waarvan de ondernemingen ingevolge een internationaal akkoord\ntional, être traitées en Belgique de la même façon que les entreprises in België op dezelfde manier moeten worden behandeld als de\nbelges; s’il s’agit d’une personne morale, avoir été constituée en Belgische ondernemingen; indien het een rechtspersoon betreft, opge-\nconformité avec la législation belge, avec celle d’un autre Etat membre richt zijn in overeenstemming met de Belgische wetgeving, met die van\nde l’Espace économique européen ou d’un Etat dont les entreprises een andere lidstaat van de Europese Economische Ruimte of met die\ndoivent, conformément à un accord international, être traitées en van een staat waarvan de ondernemingen ingevolge een internationaal\nBelgique de la même façon que les entreprises belges et avoir son siège akkoord in België op dezelfde manier moeten worden behandeld als de\nsocial, son principal établissement ou son siège de direction ou Belgische ondernemingen, en zijn maatschappelijke zetel, zijn voor-\nd’administration dans l’Espace économique européen ou dans cet Etat; naamste inrichting of zijn zetel van bestuur of beheer binnen die\nEuropese Economische Ruimte of in die staat hebben;"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1d90a79dc6ea6073883c4dc6","quote":"2° pour une activité visée à l’article 1er, être inscrit, soit dans la 2° voor een in artikel 1 bedoelde werkzaamheid, ofwel ingeschreven\nBanque-carrefour des Entreprises en qualité d’entreprise commerciale zijn in de Kruispuntbank van Ondernemingen in de hoedanigheid van\nou artisanale, soit au registre du commerce ou au registre professionnel een handels- of ambachtonderneming, ofwel in het handelsregister of\nconformément aux exigences de la législation de l’Etat membre de in het beroepsregister volgens de eisen van de wetgeving van de"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8e3ad3ac1300f77695d06d6e","quote":"l’Espace économique européen où ils sont établis ou de l’Etat dont les lidstaat van de Europese Economische Ruimte of van de staat waarvan\nentreprises doivent, conformément à un accord international, être de ondernemingen ingevolge een internationaal akkoord in België op\ntraitées en Belgique de la même façon que les entreprises belges; dezelfde manier moeten worden behandeld als de Belgische onderne-\nmingen, waar zij zijn gevestigd;"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8e3ad3ac1300f77695d06d6e","quote":"3° a. soit disposer d’un numéro d’entreprise attribué par la Banque- 3° a. ofwel, beschikken over een ondernemingsnummer toegekend\ncarrefour des Entreprises qui est activé comme numéro d’identification door de Kruispuntbank van Ondernemingen dat als inschrijvingsnum-\nà la taxe sur la valeur ajoutée; mer inzake de belasting over de toegevoegde waarde is geactiveerd;\nb. soit, pour un demandeur visé au § 5, qui ne dispose pas d’un b. ofwel, voor een in § 5 vermelde aanvrager, die niet beschikt over\nnuméro d’identification attribué par la Banque-carrefour des Entrepri- een identificatienummer toegekend door de Kruispuntbank van Onder-\nses qui est activé comme numéro d’identification à la taxe sur la valeur nemingen dat als inschrijvingsnummer inzake de belasting over de\najoutée, disposer, pour autant qu’il existe, d’un numéro d’identification toegevoegde waarde is geactiveerd, beschikken, voorzover het bestaat,\nà la taxe sur la valeur ajoutée dans l’Etat membre de l’Espace over een inschrijvingsnummer inzake de belasting over de toegevoegde\néconomique européen dans lequel il est établi ou dans l’Etat dont les waarde in de lidstaat van de Europese Economische Ruimte of in de\nentreprises doivent, conformément à un accord international, être staat waarvan de ondernemingen ingevolge een internationaal akkoord\ntraitées en Belgique de la même façon que les entreprises belges; in België op dezelfde manier moeten worden behandeld als de\nBelgische ondernemingen, waar hij is gevestigd;"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8e3ad3ac1300f77695d06d6e","quote":"4° le cas échéant, être identifié comme employeur conformément aux 4° in voorkomend geval, geïdentificeerd zijn als werkgever volgens\nexigences de la législation de l’Etat membre de l’Espace économique de eisen van de wetgeving van de lidstaat van de Europese Economi-\neuropéen où ils sont établis ou de l’Etat dont les entreprises doivent, sche Ruimte of van de staat waarvan de ondernemingen ingevolge een\nconformément à un accord international, être traitées en Belgique de la internationaal akkoord in België op dezelfde manier moeten worden"},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-e3850be47fa7c1f7de2bd9a2","quote":"que les entreprises belges;"},{"id":"e8","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-e3850be47fa7c1f7de2bd9a2","quote":"5° ne pas se trouver en état de faillite, sauf en cas d’excusabilité ou de 5° niet in staat van faillissement verkeren, tenzij in geval van\nréhabilitation, ni faire l’objet d’une procédure de déclaration de faillite verschoonbaarheid of rehabilitatie, noch het voorwerp zijn van een\nou d’une procédure de même nature; procedure tot faillietverklaring of soortgelijke;\n6° ne pas être l’objet d’une interdiction d’exercer, personnellement ou 6° niet het voorwerp zijn van een verbod om persoonlijk of door een\npar interposition de personne, toute activité commerciale, en vertu de tussenpersoon enig koopmansbedrijf uit te oefenen, krachtens het\nl’arrêté royal n° 22 du 24 octobre 1934, relatif à l’interdiction judiciaire koninklijk besluit nr. 22 van 24 oktober 1934, betreffende het rechterlijk\nfaite à certains condamnés et faillis d’exercer certaines fonctions, verbod aan bepaalde veroordeelden en gefailleerden om bepaalde\nprofessions ou activités; ambten, beroepen of werkzaamheden uit te oefenen;"},{"id":"e9","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-e3850be47fa7c1f7de2bd9a2","quote":"7° s’il s’agit d’une société, les administrateurs, les gérants ou les 7° indien het gaat om een vennootschap, mogen de bestuurders,\npersonnes ayant le pouvoir d’engager la société, ne peuvent pas être : zaakvoerders of personen die bevoegd zijn om de onderneming te\nverbinden :\n- des personnes à qui l’exercice de telles fonctions est défendu en - geen personen zijn aan wie het uitoefenen van dergelijke functies\nvertu de l’arrêté royal n° 22 du 24 octobre 1934 cité au 6°; verboden is krachtens het in 6° genoemd koninklijk besluit nr. 22 van\n24 oktober 1934;\n- des personnes qui se trouvent en état de faillite, sauf en cas - niet in staat van faillissement verkeren, tenzij in geval van\nd’excusabilité ou de réhabilitation, ou qui font l’objet d’une procédure verschoonbaarheid of rehabilitatie, noch het voorwerp zijn van een\nde déclaration de faillite ou d’une procédure de même nature;"},{"id":"e10","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-e3850be47fa7c1f7de2bd9a2","quote":"8° durant la période de cinq ans précédant la décision de la 8° tijdens de periode van vijf jaar voorafgaand aan de beslissing van\ncommission d’enregistrement, ne pas avoir été déclaré obligé des de registratiecommissie niet aansprakelijk gesteld zijn voor de verbin-"},{"id":"e11","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-d5ce6fb1c3431e5e1f2d78b9","quote":"engagements ou dettes d’une société faillie, en application des arti- tenissen of schulden van een gefailleerde vennootschap, bij toepassing\ncles 229, 5°, 265, 456, 4°, ou 530 du Code des sociétés; van de artikelen 229, 5°, 265, 456, 4°, of 530 van het Wetboek van\nvennootschappen;"},{"id":"e12","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-d5ce6fb1c3431e5e1f2d78b9","quote":"9° ne pas être en état d’infraction grave dans le domaine des 9° niet op ernstige wijze in overtreding zijn met de wettelijke en\ndispositions légales et réglementaires relatives à l’exercice d’activités reglementaire bepalingen in verband met de uitoefening van in artikel 1\nvisées à l’article 1er; bedoelde werkzaamheden;\n10° durant la période de cinq ans précédant la décision de la 10° tijdens de periode van vijf jaar voorafgaand aan de beslissing van\ncommission d’enregistrement, ne pas avoir commis des infractions de registratiecommissie, niet herhaaldelijk of op ernstige wijze in\nrépétées ou une infraction grave dans le domaine des obligations overtreding zijn geweest met betrekking tot de fiscale, sociale en\nfiscales, sociales et salariales, dans le domaine des dispositions de la loi loonverplichtingen, met betrekking tot de bepalingen van de wet van\ndu 15 décembre 1980 sur l’accès au territoire ou dans le domaine des 15 december 1980 betreffende de toegang tot het grondgebied of met\ndispositions légales et réglementaires relatives à l’exercice d’activités betrekking tot de wettelijke en reglementaire bepalingen in verband\nvisées à l’article 1er; met de uitoefening van in artikel 1 bedoelde werkzaamheden;"},{"id":"e13","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-d5ce6fb1c3431e5e1f2d78b9","quote":"11° ne pas être redevable d’arriérés de salaires, d’impôts, de 11° geen achterstallige bedragen verschuldigd zijn als lonen, belas-\nprécomptes, de cotisations à percevoir par un organisme de sécurité tingen, voorheffingen, bijdragen te innen door een instelling van sociale\nsociale ou de cotisations à percevoir par ou pour un fonds de sécurité zekerheid, of als bijdragen te innen door of voor een fonds voor\nd’existence en vertu de la loi du 7 janvier 1958 concernant les fonds de bestaanszekerheid krachtens de wet van 7 januari 1958 betreffende de\nsécurité d’existence;"},{"id":"e14","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-25aae485c36a402d9a2cc375","quote":"12° avoir les moyens financiers, administratifs et techniques suffi- 12° voldoende financiële, administratieve en technische middelen\nsantspour garantir l’observation des obligations fiscales, sociales et hebben om het naleven van fiscale, sociale en loonverplichtingen te\nsalariales. Les critères pour déterminer s’il y a suffisamment de moyens waarborgen. De criteria om te bepalen of er voldoende financiële\nfinanciers sont fixés par arrêté ministériel cosigné par les trois Ministres middelen zijn, worden vastgelegd bij ministerieel besluit, medeonder-\nqui ont les Finances, l’Emploi et les Affaires sociales dans leurs tekend door de drie Ministers die bevoegd zijn voor Financiën, Werk en\nattributions; Sociale Zaken;"},{"id":"e15","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-25aae485c36a402d9a2cc375","quote":"13° ne pas compter parmi les administrateurs, les gérants ou les 13° onder de bestuurders, zaakvoerders of personen die bevoegd zijn\npersonnes ayant le pouvoir d’engager la société, des personnes om de vennootschap te verbinden, geen natuurlijke of rechtspersonen\nphysiques ou morales qui, durant la période de cinq ans précédant la tellen die tijdens de periode van vijf jaar voorafgaand aan de beslissing\ndécision de la commission d’enregistrement, ont commis des infrac- van de registratiecommissie, herhaaldelijk of op ernstige wijze in\ntions répétées ou une infraction grave dans le domaine des obligations overtreding zijn geweest met betrekking tot de fiscale, sociale en\nfiscales, sociales et salariales, dans le domaine des dispositions de la loi loonverplichtingen, met betrekking tot de bepalingen van de wet van\ndu 15 décembre 1980 ou dans le domaine des dispositions légales et 15 december 1980 betreffende de toegang tot het grondgebied of met\nréglementaires relatives à l’exercice d’activités visées à l’article 1er. betrekking tot de wettelijke en reglementaire bepalingen in verband\nLe fait d’avoir commis ces infractions lors de l’exercice d’une activité à met de uitoefening van in artikel 1 bedoelde werkzaamheden.\ntitre personnel ou lors de l’exercice de responsabilités dans une société Het speelt daarbij geen rol of deze overtredingen gepleegd zijn ten\nquelconque ne joue aucun rôle; persoonlijken titel of bij de uitoefening van verantwoordelijkheden in\néén of andere vennootschap;"},{"id":"e16","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-d5ce6fb1c3431e5e1f2d78b9","quote":"sommes pour lesquelles il existe un plan d’apurement dûment respecté;"},{"id":"e17","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Le présent arrêté entre en vigueur le 1er janvier 2008"},{"id":"e18","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-b1d1808fd998b4f680cf0380","quote":"De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden opgeheven."},{"id":"e19","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"Treden in werking op 1 september 2012 :"},{"id":"e20","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"2° dit besluit."}],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"Art. 2 as first published was repealed from 1 September 2012 by the royal decree of 3 August 2012 (arts. 1 and 2, 2°). No successor rule on registration as a contractor was found in the decree."}}
```

## lk-ff882596-407a-477e-9f85-2c5ba683ca3f

- inputSha256: `64245e090330b250da9b22ea503d9a03eaa493718e03d55109a70b846cff25f8`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-6dbd796f4e58768db2d5db8b (context), royal-decree-2007-12-27-gazette/p-b04df1aafecf56af98f92134 (cited), royal-decree-2007-12-27-gazette/p-8eac12a61656e65e57edb4c5 (cited), royal-decree-2007-12-27-gazette/p-4c9f2d89aa0822ffe7376690 (context), royal-decree-2007-12-27-gazette/p-1970196a4b92568123f0d381 (cited), royal-decree-2007-12-27-gazette/p-b4b412cdf72881d38420fedd (context), royal-decree-2007-12-27-gazette/p-a2c384e0d588b4b090f12f96 (cited), royal-decree-2007-12-27-gazette/p-36f7e321922ce8b07ca271f3 (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), withholding-registration-royal-decree-2012-08-03/p-c04ea9a9b142e80d51723b61 (context), withholding-registration-royal-decree-2012-08-03/p-b1d1808fd998b4f680cf0380 (cited), withholding-registration-royal-decree-2012-08-03/p-c367fdfbff202daaca6c5b6c (cited), withholding-registration-royal-decree-2012-08-03/p-b6889dbf5302aa332e107e09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ff882596-407a-477e-9f85-2c5ba683ca3f","kind":"deadline","title":"Historical (until 31 August 2012): the enterprise counter asked the applicant for missing documents and set the period (royal decree of 27 December 2007, art. 5, § 1)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b04df1aafecf56af98f92134","quote":"Le cas échéant, le guichet d’entreprises réclame au demandeur les In voorkomend geval vraagt het ondernemingsloket aan de aanvra-\npièces manquantes ou celles pour lesquelles aucune information utile ger de ontbrekende stukken of de stukken waarvoor geen enkele\nne figure dans la Banque-Carrefour des Entreprises ou d’autres bases de nuttige informatie beschikbaar is in de Kruispuntbank van Onderne-\ndonnées de services publics accessibles pour ce guichet. mingen of in enige andere voor het loket toegankelijke gegevensbank\nvan openbare diensten."},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1970196a4b92568123f0d381","quote":"Pour être enregistré comme entrepreneur"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b04df1aafecf56af98f92134","quote":"Le guichet d’entreprises fixe le délai endéans lequel les pièces Het ondernemingsloket bepaalt de termijn binnen dewelke de"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8eac12a61656e65e57edb4c5","quote":"doivent être produites. stukken moeten worden voorgelegd."},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-a2c384e0d588b4b090f12f96","quote":"§ 2. Lorsque le document exigé au § 1er, 1°, b, ou 2°, d et e, n’est pas § 2. Wanneer het overeenkomstig § 1, 1°, b, of 2°, d en e, gevraagde\ndélivré dans l’Etat membre ou l’Etat concerné, il peut être remplacé par document niet wordt uitgereikt in de betrokken lidstaat of Staat, kan\nune déclaration sous serment ou par une déclaration solennelle faite het worden vervangen door een verklaring onder eed of een plechtige\npar l’intéressé devant une autorité judiciaire ou administrative, un verklaring van de betrokkene vóór een gerechtelijke of overheidsinstan-\nnotaire ou un organisme professionnel qualifié de cet Etat membre ou tie, een notaris of een bevoegde beroepsorganisatie van die lidstaat of\nEtat. Staat."},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Le présent arrêté entre en vigueur le 1er janvier 2008"},{"id":"e7","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-b1d1808fd998b4f680cf0380","quote":"De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden opgeheven."},{"id":"e8","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"Treden in werking op 1 september 2012 :"},{"id":"e9","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"2° dit besluit."}],"actor":{"text":"The enterprise counter that filed an application for registration as a contractor.","evidenceIds":["e1","e2"]},"action":{"text":"Where needed, asked the applicant for the missing documents, or for the documents on which no useful information was available in the Crossroads Bank for Enterprises or in other public databases accessible to the counter, and set the period within which they had to be produced.","evidenceIds":["e1","e3","e4"]},"exceptions":[{"text":"Certain documents that were not issued in the state concerned could be replaced by a declaration under oath or a solemn declaration before a judicial or administrative authority, a notary or a qualified professional body of that state (art. 5, § 2).","evidenceIds":["e5"]}],"timing":[{"text":"The article gives no number of days; the counter set the period.","evidenceIds":["e3","e4"]},{"text":"Historical: art. 5 applied from 1 January 2008 (art. 43) until 31 August 2012. Arts. 1 to 18 were repealed by the royal decree of 3 August 2012 (art. 1) with effect from 1 September 2012 (art. 2, 2°).","evidenceIds":["e6","e7","e8","e9"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","Changes to this article between 2008 and 2012 were not found in a dated version and stay UNKNOWN.","During the transition of art. 32 contractors filed directly with a registration commission instead of through a counter.","Registration as a contractor no longer exists under this decree, so no present duty follows from this record.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"Art. 5 was repealed from 1 September 2012 by the royal decree of 3 August 2012 (arts. 1 and 2, 2°). No successor rule on registration as a contractor was found in the decree."}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-2007-12-27-gazette p-85bfd24048374c8d682b2f56 (cited by lk-25a4ec32-b840-4307-b356-ac223f8a0ce2)

```text
centrale pour que l’information puisse être consultée dans tous les sens. registratiecommissie zodat de informatie consulteerbaar is in alle
En ce qui concerne les entreprises étrangères, une ’déclaration’ est faite richtingen. Voor buitenlandse ondernemingen gebeurt via het onder-
via le guichet d’entreprise, conformément à la jurisprudence de la Cour nemingsloket een melding’ in overeenstemming met de rechtspraak
de justice. L’implication de la BCE et des guichets d’entreprise devant van het Hof van Justitie. De betrokkenheid van KBO en de onderne-
être évaluée en concertation avec les administrations compétentes. mingsloketten moet voor de uitwerking worden afgetoetst in samen-
spraak met de bevoegde administraties.
- Il est prévu, dans un premier temps, de continuer comme - Er wordt in een eerste fase bepaald om verder te gaan zoals nu het
actuellement. Les entreprises introduiront elles mêmes leur dossier geval is. De ondernemingen zullen hun dossiers zelf indienen bij de
auprès de la Commission compétente. Les guichets d’entreprises bevoegde commissie. De ondernemingsloketten zullen slechts tussen-
n’interviendront que lorsque la Banque-Carrefour des Entreprises komen wanneer de Kruispuntbank van Ondernemingen klaar zal zijn
sera prête et que les moyens informatiques nécessaires auront été en de noodzakelijke informaticamiddelen zullen zijn uitgewerkt, hetzij
développés, soit à partir 1er janvier 2009. vanaf 1 januari 2009.
2. Traitement de la demande d’enregistrement. 2. Behandeling van de aanvraag voor registratie.
Il s’agit ici, Sire, de vous exposer brièvement la procédure telle qu’elle Hierna wordt de procedure zoals ze zal bestaan wanneer alle
existera lorsque tous les moyens informatiques nécessaires auront été noodzakelijke informaticamiddelen zullen zijn uitgewerkt, voor U, Sire,
développés. in het kort uiteengezet.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66273
- La demande est envoyée (par voie électronique) via le guichet - De aanvraag wordt via het ondernemersloket (OL) (unieke
d’entreprise (GE) (collecte de données unique) à la commission gegevensinzameling) op (elektronische) wijze doorgestuurd naar de
d’enregistrement provinciale compétente (CEP) ou, pour les demandes bevoegde provinciale registratiecommissie (PRC) of, voor aanvragen
```

### royal-decree-2007-12-27-gazette p-e43ff4a625d220bc8c8acab7 (cited by lk-25a4ec32-b840-4307-b356-ac223f8a0ce2)

```text
d’entrepreneurs étrangers, à la commission d’enregistrement centrale van buitenlandse aannemers, naar de centrale registratiecommissie
(CEC) enrichie de l’information (fisc) provenant de la plate-forme (CRC), aangevuld met informatie (fiscus) vanuit het informaticaplat-
informatique et contenant un certain nombre d’éléments comme le form en met inbegrip van een aantal elementen zoals het betalingsge-
comportement de paiement à l’égard du fisc. Les données que le GE drag t.o.v. fiscus. De gegevens die het OL aan de PRC dient te leveren
doit fournir à la CEP sont clairement définies afin que la CEP (ou CEC) zodat de PRC (of centrale RC) binnen een termijn van twee maanden
puisse prendre une décision dans un délai de deux mois. En attendant een beslissing kan nemen, worden duidelijk bepaald. In afwachting van
la réalisation de la plateforme informatique, un règlement de transition de realisatie van het informaticaplatform is een overgangsregeling
est prévu afin qu’un délai réaliste soit accordé à la CEP (ou CEC). bepaald zodat er een realistische termijn wordt gegeven aan de PRC (of
centrale RC).
- La CEP prend une décision dans un délai de deux mois. Ce délai - De PRC neemt binnen een termijn van twee maanden een
prend cours à partir du moment où une demande complète (de la part beslissing. Deze termijn loopt vanaf het moment dat er een volledige
du demandeur) a été effectuée. Le délai précité peut éventuellement aanvraag (van de zijde van de aanvrager) is verricht. De voormelde
être prolongé d’un mois à condition que la CEP en donne une termijn kan eventueel verlengd worden met één maand mits de PRC
motivation spécifique. hiervoor een specifieke motivatie geeft.
- Lors de l’évaluation des dossiers pour l’octroi de l’enregistrement, - De PRC’s dienen bij de beoordeling van de dossiers voor de
les CEP doivent appliquer les mêmes critères que ceux actuellement toekenning van de registratie dezelfde criteria te hanteren die nu
prévus pour l’octroi ou la radiation d’un enregistrement (réglementa- worden voorzien voor de toekenning of schrapping van een registratie
tion actuelle). Pour combattre le shopping, elles doivent en outre tenir (huidige regelgeving). Om het shoppen tegen te gaan dienen ze
compte, lors du traitement, des instructions générales (interprétation et bovendien bij de behandeling rekening te houden met de algemene
mode d’application des règles, non pas sur des dossiers individuels) richtlijnen (interpretatie en wijze van toepassing van de regels, niet op
```

### royal-decree-2007-12-27-gazette p-54d052ca5422b4329d96b204 (context by lk-25a4ec32-b840-4307-b356-ac223f8a0ce2, lk-79ebe5f5-38e2-471d-88d0-3d53ea5659d0)

```text
diffusées par le groupe d’impulsion central. Les commissions d’enre- individuele dossiers) die door de centrale stuurgroep worden ver-
gistrement auront accès à la plateforme informatique afin de pouvoir spreid. De registratiecommissies zullen toegang hebben tot het infor-
rechercher ainsi de l’information supplémentaire sur le demandeur (ou maticaplatform om zo bijkomende informatie over de aanvrager (of
administrateurs ou gérants) (par exemple : demandes refusées par le bestuurders of zaakvoerders) te kunnen opzoeken (vb. : vroeger
passé ou radiations,...). De cette manière, le ’shopping’ entre différentes afgewezen aanvragen of schrappingen,…). Hierdoor wordt het ’shop-
commissions d’enregistrement est combattu. pen’ tussen verschillende registratiecommissies bestreden.
- En ce qui concerne les entreprises étrangères qui veulent exécuter - Buitenlandse ondernemingen die in België werkzaamheden wensen
des travaux en Belgique, celles-ci doivent s’adresser au guichet uit te voeren, melden zich bij het ondernemingsloket dat zal dienst
d’entreprise qui fera office de guichet unique (par exemple : actuelle- doen als enig loket (vb. : nu aparte dienst op Economische Zaken waar
ment un service spécifique auprès des Affaires économiques où l’on men kennis van bedrijfsbeheer dient aan te tonen). Het ondernemings-
doit démontrer des connaissances en matière de gestion d’entreprise). loket zal hierbij de toegangspoort zijn. Een centrale RC (die in nauw
Le guichet d’entreprise sera à cet égard la porte d’accès. Une CE contact staat met de bestaande stuurgroep, maar wel een ander orgaan
centrale (qui est en contact étroit avec le groupe d’impulsion existant, is) zal binnen dezelfde termijn (twee maanden, eventueel verlengbaar
tout en étant un autre organe) examinera l’octroi et ce dans le même met één maand mits motivering) de toekenning onderzoeken.
délai (deux mois, éventuellement prolongé d’un mois moyennant
motivation).
3. Publication de l’enregistrement. 3. Publicatie van de registratie.
Actuellement et en 2008 les décisions d’enregistrement ainsi que les Op dit ogenblik en nog tot einde 2008 worden de beslissingen tot
décisions de radiation d’enregistrement continueront à être publiées au registratie en de beslissingen tot schrapping van de registratie bij
Moniteur belge. Il est cependant prévu qu’à termes la publicité de ces voortduur in het Belgisch Staatsblad bekendgemaakt. Op termijn is
```

### royal-decree-2007-12-27-gazette p-3bd31164ffdf18a737e43981 (context by lk-25a4ec32-b840-4307-b356-ac223f8a0ce2, lk-63d67021-8e6c-4077-88b4-9e2ae78c7eb6, lk-b7c04136-3c6a-4dd9-bb25-e76e0feb5a8c)

```text
§ 6. Les frais de fonctionnement des commissions d’enregistrement § 6. De werkingskosten van de registratiecommissies zijn ten laste
sont à la charge du budget du Service public fédéral Finances. van de begroting van de Federale Overheidsdienst Financiën.
Les frais judiciaires afférents aux litiges auxquels la commission De gerechtskosten inzake betwistingen waarin de registratiecommis-
d’enregistrement est partie sont à la charge du budget du département sie betrokken is, zijn ten laste van de begroting van het departement
dont relève le Président. waarvan de voorzitter afhangt.
Sous-section 2. — Décision relative à la demande d’enregistrement Onderafdeling 2. — Beslissing over de aanvraag tot registratie
ou à l’information d’un entrepreneur enregistré of over de mededeling door een geregistreerde aannemer
```

### royal-decree-2007-12-27-gazette p-f7fc5fdb7213aefb75d6d304 (cited by lk-25a4ec32-b840-4307-b356-ac223f8a0ce2, lk-63d67021-8e6c-4077-88b4-9e2ae78c7eb6, lk-b7c04136-3c6a-4dd9-bb25-e76e0feb5a8c)

```text
Art. 12. § 1er. Après avoir examiné si les conditions mentionnées à Art. 12. § 1. Na onderzoek naar het vervuld zijn van de in artikel 2
l’article 2 sont remplies, la commission d’enregistrement se prononce vermelde voorwaarden doet de registratiecommissie uitspraak over de
sur la demande dans un délai de deux mois à partir de son introduction aanvraag binnen een termijn van twee maanden te rekenen vanaf de
par le guichet d’entreprise via la plate-forme automatisée centrale. indiening ervan via het centraal informaticaplatform.
Ce délai peut être prolongé d’un mois à condition que la commission Die termijn kan met een maand worden verlengd op voorwaarde dat
en informe l’entrepreneur endéans le délai visé à l’alinéa 1er par lettre de commissie de aannemer daarvan binnen de in het eerste lid
recommandée à la poste. Celle-ci doit être dûment motivée et indiquer vermelde termijn in kennis stelt bij een ter post aangetekend schrijven.
les raisons objectives qui justifient la prolongation du délai. Dit schrijven moet behoorlijk gemotiveerd zijn en de objectieve redenen
aanduiden die de verlenging van de termijn verantwoorden.
Outre le non-respect des conditions de l’article 2 précité, constitue un Naast het niet vervullen van de voorwaarden van het genoemde
motif de rejet de la demande le fait pour l’entrepreneur de s’abstenir de artikel 2 vormt het feit dat de aannemer nalaat gevolg te geven aan de
donner suite à l’invitation qui lui a été adressée en vertu de l’article 10, verzoeken die krachtens artikel 10, § 2, aan hem worden gericht,
```

### royal-decree-2007-12-27-gazette p-3eba52dbdd6acbe6f65bf92f (context by lk-25a4ec32-b840-4307-b356-ac223f8a0ce2, lk-63d67021-8e6c-4077-88b4-9e2ae78c7eb6, lk-b7c04136-3c6a-4dd9-bb25-e76e0feb5a8c)

```text
§ 2. eveneens een reden tot afwijzing van de aanvraag.
```

### royal-decree-2007-12-27-gazette p-630755c4783a8d3868fec2d9 (context by lk-25a4ec32-b840-4307-b356-ac223f8a0ce2, lk-37a59092-809d-42d6-92e6-07e7f84dd011, lk-63d67021-8e6c-4077-88b4-9e2ae78c7eb6)

```text
Art. 32. Par dérogation à l’article 3, § 1er, et § 2, deuxième alinéa, Art. 32. In afwijking van artikel 3, § 1, en § 2, tweede lid, moeten de
les entrepreneurs doivent remettre les demandes d’enregistrement aannemers de aanvragen tot registratie rechtstreeks bij de bevoegde
directement à la commission d’enregistrement compétente ou à la registratiecommissie of bij de centrale registratiecommissie indienen tot
commission centrale d’enregistrement jusqu’au dernier jour du trimes- en met de laatste dag van het trimester binnen hetwelk het in die
tre durant lequel la plate-forme centrale automatisée mentionnée dans bepaling vermelde centraal informaticaplatform operationeel is gewor-
cette disposition sera devenue opérationnelle. den.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66289
```

### royal-decree-2007-12-27-gazette p-7c945e4f62eed0315ba621c9 (cited by lk-25a4ec32-b840-4307-b356-ac223f8a0ce2, lk-63d67021-8e6c-4077-88b4-9e2ae78c7eb6)

```text
Art. 33. Par dérogation à l’article 12, § 1, premier alinéa, le délai de Art. 33. In afwijking van artikel 12, § 1, eerste lid, begint, tot en met
deux mois qui y est mentionné commence à courir à partir de la date de de laatste dag van het trimester binnen hetwelk het in die bepaling
réception de la demande déposée en application de l’article 32, et ce vermelde centraal informaticaplatform operationeel is geworden, de
jusqu’au dernier jour du trimestre dans lequel la plate-forme centrale aldaar vermelde termijn van twee maanden te lopen vanaf de datum
automatisée sera devenue opérationnelle. van ontvangst van de bij toepassing van artikel 32 ingediende
aanvragen.
```

### royal-decree-2007-12-27-gazette p-1dfac0b7c655a82663d07e8d (context by lk-25a4ec32-b840-4307-b356-ac223f8a0ce2, lk-63d67021-8e6c-4077-88b4-9e2ae78c7eb6)

```text
Art. 34. Par dérogation à l’article 18, § 2, les avis du groupe Art. 34. In afwijking van artikel 18, § 2, worden de in artikel 17, § 2,
d’impulsion visés à l’article 17, § 2 sont publiés au Moniteur belge bedoelde adviezen van de stuurgroep bekend gemaakt in het Belgisch
comme les décisions coulés en force de chose jugée visées à l’article 401, Staatsblad zoals de in kracht van gewijsde gegane uitspraken als
```

### royal-decree-2007-12-27-gazette p-f0966ae5a35d1dd467b49575 (context by lk-25a4ec32-b840-4307-b356-ac223f8a0ce2)

```text
plus avoir de caractère : meer :
- automatique, - automatisch,
- préventif - preventief
- et général. - en algemeen mogen zijn.
En outre, il faut viser à une simplification et à une procédure Er dient ook te worden gestreefd naar een vereenvoudiging en een
d’enregistrement plus rapide et plus efficace. snellere en efficiëntere procedure van registratie.
Toute l’information doit être disponible par le biais d’une plate-forme Alle informatie moet beschikbaar zijn via een informaticaplatform
informatique avec des liens directs vers les bases de données nécessai- met rechtstreekse links naar de nodige gegevensbestanden.
res.
1. Principes de la Procédure d’enregistrement 1. Principes van de Registratieprocedure
- L’enregistrement est volontaire. - De registratie is vrijwillig
- L’enregistrement est d’application à tous les travaux en état - De registratie wordt van toepassing op alle werken in onroerende
immobilier et immobiliers par destination. La réglementation men- staat en onroerend door bestemming. In de reglementering wordt een
tionne une définition de cet élargissement (arrêté T.V.A. en ajoutant definitie van deze verruiming vermeld (BTW-besluit met toevoeging
d’autres activités). Il y a un enregistrement unique pour tous les van andere activiteiten). Er wordt één registratie verricht voor alle
travaux en état immobilier (et non plus les 28 catégories partielles). werken in onroerende staat (niet langer de 28 deelcategorieën).
- A termes la demande est simplifiée par une collecte unique des - Op termijn wordt de aanvraag vereenvoudigd door een unieke
données via un guichet d’entreprise. Ce guichet d’entreprise devra être gegevensinzameling via een ondernemingsloket. Dit ondernemingslo-
équipé d’une plate-forme informatique reliée à toutes les commissions ket dient uitgerust te zijn met een informaticaplatform dat in verbin-
d’enregistrement provinciales et à la commission d’enregistrement ding staat met alle provinciale registratiecommissies en de centrale
```

### royal-decree-2007-12-27-gazette p-fc00c2c49022fdb24a8d0bef (context by lk-25a4ec32-b840-4307-b356-ac223f8a0ce2, lk-63d67021-8e6c-4077-88b4-9e2ae78c7eb6, lk-79ebe5f5-38e2-471d-88d0-3d53ea5659d0, lk-b7c04136-3c6a-4dd9-bb25-e76e0feb5a8c, lk-c8fbc86b-1714-48fc-b130-78c369ca6b5b, lk-cb01b96d-ef36-4400-be08-cdd0c0135102, lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7, lk-ff882596-407a-477e-9f85-2c5ba683ca3f)

```text
Art. 42. L’arrêté royal du 26 décembre 1998 portant exécution des Art. 42. Het koninklijk besluit van 26 december 1998 tot uitvoering
articles 400, 401, 403, 404 et 406 du Code des impôts sur les revenus van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de
1992 et de l’article 30bis de la loi du 27 juin 1969 révisant l’arrêté-loi du inkomstenbelastingen 1992 en van artikel 30bis van de wet van
28 décembre 1944 concernant la sécurité sociale des travailleurs, est 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
abrogé. betreffende de maatschappelijke zekerheid der arbeiders, wordt opge-
heven.
CHAPITRE IX. — Entrée en vigueur HOOFDSTUK IX. — Inwerkingtreding
```

### royal-decree-2007-12-27-gazette p-b74ad4a3ac742c2d167ca9b0 (cited by lk-25a4ec32-b840-4307-b356-ac223f8a0ce2, lk-63d67021-8e6c-4077-88b4-9e2ae78c7eb6, lk-79ebe5f5-38e2-471d-88d0-3d53ea5659d0, lk-b7c04136-3c6a-4dd9-bb25-e76e0feb5a8c, lk-c8fbc86b-1714-48fc-b130-78c369ca6b5b, lk-cb01b96d-ef36-4400-be08-cdd0c0135102, lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7, lk-ff882596-407a-477e-9f85-2c5ba683ca3f)

```text
Art. 43. Le présent arrêté entre en vigueur le 1er janvier 2008 à Art. 43. Dit besluit treedt in werking op 1 januari 2008 met
l’exclusion des articles 2, § 5, 3, dernier alinéa et 9, § 1er, dernier alinéa uitsluiting van de artikelen 2, § 5, 3, laatste lid, en 9, § 1, laatste lid, die
qui ne sont applicables qu’aux demandes qui sont soumises à partir de slechts van toepassing zijn op de aanvragen die worden ingediend
la date de la création de la commission centrale d’enregistrement visée vanaf de datum van oprichting van de centrale registratiecommissie als
à l’article 9, § 1er, dernier alinéa. bedoeld in het genoemde artikel 9, § 1, laatste lid.
```

### royal-decree-2007-12-27-gazette p-7b8825f6ded670931aa1e7e7 (context by lk-25a4ec32-b840-4307-b356-ac223f8a0ce2, lk-63d67021-8e6c-4077-88b4-9e2ae78c7eb6, lk-79ebe5f5-38e2-471d-88d0-3d53ea5659d0, lk-b7c04136-3c6a-4dd9-bb25-e76e0feb5a8c, lk-c8fbc86b-1714-48fc-b130-78c369ca6b5b, lk-cb01b96d-ef36-4400-be08-cdd0c0135102, lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7, lk-ff882596-407a-477e-9f85-2c5ba683ca3f)

```text
Art. 44. Notre Ministre qui a les Finances dans ses attributions, Art. 44. Onze Minister die bevoegd is voor Financiën, Onze Minister
Notre Ministre qui a la Banque-Carrefour des Entreprises dans ses die bevoegd is voor de Kruispuntbank van Ondernemingen, Onze
attributions, Notre Ministre qui a les Affaires sociales dans ses Minister die bevoegd is voor Sociale Zaken, Onze Minister die bevoegd
attributions, Notre Ministre qui a les Guichets d’entreprises dans ses is voor de Ondernemingsloketten en Onze Minister die bevoegd is voor
attributions et Notre Ministre qui a l’Emploi dans ses attributions sont Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit
chargés, chacun en ce qui le concerne, de l’exécution du présent arrêté. besluit.
Donné à Châteauneuf-de-Grasse, le 27 décembre 2007. Gegeven te Châteauneuf-de-Grasse, 27 december 2007.
ALBERT ALBERT
Par le Roi : Van Koningswege :
Le Vice-Premier Ministre et Ministre des Finances, De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS D. REYNDERS
La Ministre de l’Economie, des Indépendants et de l’Agriculture, De Minister van Economie, Zelfstandigen en Landbouw,
Mme S. LARUELLE Mevr. S. LARUELLE
Le Ministre de l’Emploi, De Minister van Werk,
J. PIETTE J. PIETTE
La Ministre des Affaires sociales et de la Santé publique, De Minister van Sociale Zaken en Volksgezondheid,
Mme L. ONKELINX Mevr. L. ONKELINX
Moniteur belge, rue de Louvain 40-42, 1000 Bruxelles. − Belgisch Staatsblad, Leuvenseweg 40-42, 1000 Brussel.
Conseiller/Adviseur : A. VAN DAMME
```

### withholding-registration-royal-decree-2012-08-03 p-c04ea9a9b142e80d51723b61 (context by lk-25a4ec32-b840-4307-b356-ac223f8a0ce2, lk-63d67021-8e6c-4077-88b4-9e2ae78c7eb6, lk-79ebe5f5-38e2-471d-88d0-3d53ea5659d0, lk-b7c04136-3c6a-4dd9-bb25-e76e0feb5a8c, lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7, lk-ff882596-407a-477e-9f85-2c5ba683ca3f)

```text
Tekst
```

### withholding-registration-royal-decree-2012-08-03 p-b1d1808fd998b4f680cf0380 (cited by lk-25a4ec32-b840-4307-b356-ac223f8a0ce2, lk-63d67021-8e6c-4077-88b4-9e2ae78c7eb6, lk-79ebe5f5-38e2-471d-88d0-3d53ea5659d0, lk-b7c04136-3c6a-4dd9-bb25-e76e0feb5a8c, lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7, lk-ff882596-407a-477e-9f85-2c5ba683ca3f)

```text
Artikel 1. De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden opgeheven.
```

### withholding-registration-royal-decree-2012-08-03 p-c367fdfbff202daaca6c5b6c (cited by lk-25a4ec32-b840-4307-b356-ac223f8a0ce2, lk-63d67021-8e6c-4077-88b4-9e2ae78c7eb6, lk-79ebe5f5-38e2-471d-88d0-3d53ea5659d0, lk-b7c04136-3c6a-4dd9-bb25-e76e0feb5a8c, lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7, lk-ff882596-407a-477e-9f85-2c5ba683ca3f)

```text
Art. 2. Treden in werking op 1 september 2012 :
1° de artikelen 17, b), 18, 19 en 20 van de wet van 7 november 2011 houdende fiscale en diverse bepalingen;
2° dit besluit.
```

### withholding-registration-royal-decree-2012-08-03 p-b6889dbf5302aa332e107e09 (context by lk-25a4ec32-b840-4307-b356-ac223f8a0ce2, lk-63d67021-8e6c-4077-88b4-9e2ae78c7eb6, lk-79ebe5f5-38e2-471d-88d0-3d53ea5659d0, lk-b7c04136-3c6a-4dd9-bb25-e76e0feb5a8c, lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7, lk-ff882596-407a-477e-9f85-2c5ba683ca3f)

```text
Art. 3. Onze Minister bevoegd voor Financiën, Onze Minister bevoegd voor Sociale Zaken en Onze Minister bevoegd voor Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
Gegeven te Châteauneuf-de-Grasse, 3 augustus 2012.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
S. VANACKERE
De Vice-Eerste Minister en Minister van Sociale Zaken en Volksgezondheid,
Mevr. L. ONKELINX
De Minister van Werk,
Mevr. M. DE CONINCK
```

### royal-decree-2007-12-27-gazette p-022b0220d004bc4ce915502a (context by lk-37a59092-809d-42d6-92e6-07e7f84dd011)

```text
déclaration immédiate de l’emploi, en application de l’article 38 de la verplichtingen voorgeschreven door het koninklijk besluit van 5 novem-
loi du 26 juillet 1996 portant modernisation de la sécurité sociale et ber 2002 tot invoering van een onmiddellijke aangifte van tewerkstel-
assurant la viabilité des régimes légaux des pensions. ling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot
modernisering van de sociale zekerheid en tot vrijwaring van de
leefbaarheid van de wettelijke pensioenstelsels.
CHAPITRE V. — Communication de travaux HOOFDSTUK V. — Melding van werken
à l’Office national de Sécurité sociale aan de Rijksdienst voor Sociale Zekerheid
```

### royal-decree-2007-12-27-gazette p-3d00096320c87b5e785840f7 (cited by lk-37a59092-809d-42d6-92e6-07e7f84dd011)

```text
Art. 30. § 1er. Lorsque des travaux visés à l’article 1er, doivent être Art. 30. § 1. Wanneer de in artikel 1, bedoelde werken moeten
effectués, les renseignements visés à l’article 30bis, § 7, de la loi du worden uitgevoerd, moet de aannemer of diegene die met hem wordt
27 juin 1969 précitée, doivent être communiqué par l’entrepreneur ou gelijkgesteld de inlichtingen bedoeld bij artikel 30bis, § 7, van voor-
celui qui y est assimilé à l’Office national de Sécurité sociale par la voie melde wet van 27 juni 1969 via elektronische weg, onder de vorm door
électronique sous la forme déterminée par ledit Office. Dès réception de de Rijksdienst voor Sociale Zekerheid opgelegd, meedelen aan de
ces renseignements, l’Office national communique à l’entrepreneur ou voormelde Rijksdienst. Na ontvangst van de inlichtingen deelt de
celui qui y est assimilé un numéro d’identification. Rijksdienst aan de aannemer of diegene die met hem wordt gelijkge-
steld een identificatienummer mee.
```

### royal-decree-2007-12-27-gazette p-2700ad5265b9272c50cc0d99 (context by lk-37a59092-809d-42d6-92e6-07e7f84dd011)

```text
§ 2. Par date de fin des travaux on entend la date à laquelle la § 2. Onder einddatum van de werken wordt verstaan : de datum
présence des entrepreneurs et sous-traitants éventuels ne se justifie plus waarop de aanwezigheid van de aannemer en de eventuele onderaan-
sur le chantier, les travaux commandés étant terminés le matériel et les nemers op de werf niet langer gerechtvaardigd is, omdat de bestelde
travailleurs de(s) l’entrepreneur(s) concerné(s) n’ayant plus de raison werken zijn beëindigd, het materiaal en de werknemers van de
d’être sur le chantier et le chantier étant nettoyé. betrokken aannemer(s) zich niet langer gerechtvaardigd op de werf
bevinden en de werf is opgekuist.
Par date de début d’intervention d’un sous-traitant on entend la date Onder begindatum van de werken van een onderaannemer wordt
à laquelle celui-ci intervient physiquement pour la première fois sur le verstaan : de datum waarop de onderaannemer voor het eerst fysiek
chantier afin de commencer à exécuter la convention conclue avec son aanwezig is op de werf om met de uitvoering van het contract met de
entrepreneur. aannemer een aanvang te nemen.
Par date de fin d’intervention d’un sous-traitant on entend la date à Onder einddatum van de werken van een onderaannemer wordt
laquelle la présence dudit sous-traitants ne se justifie plus sur le verstaan : de datum waarop de aanwezigheid van de bedoelde
chantier, les travaux commandés étant terminés le matériel et les onderaannemer op de werf niet langer gerechtvaardigd is omdat de
travailleurs de(s) l’entrepreneur(s) concerné(s) n’ayant plus de raison bestelde werken zijn beëindigd omdat de bestelde werken zijn
d’être sur le chantier et le chantier étant nettoyé. beëindigd, het materiaal en de werknemers van de betrokken aanne-
mer(s) zich niet langer gerechtvaardigd op de werf bevinden en de werf
is opgekuist.
```

### royal-decree-2007-12-27-gazette p-01fb4e9221323c1c0ea5c5c8 (cited by lk-37a59092-809d-42d6-92e6-07e7f84dd011, lk-cb01b96d-ef36-4400-be08-cdd0c0135102)

```text
travailleurs. van 28 december 1944 betreffende de sociale zekerheid der werkne-
mers.
Cette dernière condition s’apprécie à partir du troisième travailleur Die laatste voorwaarde wordt beoordeeld vanaf de derde werknemer
qu’il occupe à la fin du mois précédent. Cette analyse est faite sur base die in dienst is op het einde van de vorige maand. Die analyse gebeurt
des DIMONA. op grond van de DIMONA.
De même les dettes à l’égard de l’O.P.O.C. sont prises en compte à De schulden ten overstaan van de PDOK worden in aanmerking
partir de 70 EUR. genomen vanaf 70 EUR.
La responsabilité solidaire est seulement maintenue dans le chef du De hoofdelijke aansprakelijkheid wordt enkel weerhouden in hoofde
cocontractant de l’entrepreneur ou du sous-traitant lorsque les retenues van de medecontractant van de aannemer of de onderaannemer
n’ont pas été effectuées correctement. La responsabilité solidaire en wanneer de inhoudingen niet correct werden uitgevoerd. De hoofde-
chaîne est donc purement et simplement abandonnée. lijke aansprakelijkheid binnen een keten wordt dus klaar en duidelijk
opgeheven.
La responsabilité solidaire pourra être appliquée dans le chef du De hoofdelijke aansprakelijkheid kan worden toegepast in hoofde
commettant ou de l’entrepreneur lorsque celui-ci aura contracté avec van de medecontractant of de aannemer wanneer die een beroep heeft
un entrepreneur ou un sous-traitant qui avait des dettes à la conclusion gedaan op een aannemer of een onderaannemer die schulden heeft op
du contrat et pour lequel malgré les dettes au moment du paiement des het ogenblik van het afsluiten van de overeenkomst en voor wie er
factures les retenues n’ont pas été faites. ondanks de schulden op het ogenblik van de betaling van de facturen
geen inhouding is gebeurd.
Un projet de loi portant des dispositions diverses déposé au Een wetsontwerp houdende diverse bepalingen dat is neergelegd in
parlement prévoit de suspendre l’obligation de retenues en matière de het parlement, bepaalt dat de verplichting tot inhouding inzake fiscale
```

### royal-decree-2007-12-27-gazette p-189afc8ccc76624d88bdc10b (cited by lk-37a59092-809d-42d6-92e6-07e7f84dd011, lk-cb01b96d-ef36-4400-be08-cdd0c0135102)

```text
dettes fiscales durant un an, le temps de finaliser la banque de données schulden gedurende een jaar is opgeschort, zijnde de tijd die nodig is
nécessaire à l’appréciation de l’existence ou non d’une dette fiscale. om de gegevensbank die noodzakelijk is om het al dan niet bestaan van
een fiscale schuld te beoordelen, op punt te stellen.
6. Déclarations de travaux sur le chantier. 6. Werkmeldingen op de Werf.
- Champ d’application - Toepassingsgebied
- Les déclarations de travaux telles que nous les connaissons - De werfmeldingen zoals we nu kennen blijven bestaan en zullen
actuellement sont maintenues et seront élargies à tous les travaux worden uitgebreid naar alle werken in onroerende staat en onroerend
immobiliers et immobilisés par destination à partir du 1er juin 2009. door bestemming vanaf 1 juni 2009.
- Les déclarations se feront par voie électronique à partir du - De meldingen zullen gebeuren via elektronische weg vanaf
1er juin 2009. 1 juni 2009.
- L’obligation de déclaration repose toujours sur l’entrepreneur - De meldingsplicht rust steeds op de hoofdaannemer.
principal.
- Le particulier (pour les besoins de sa propre habitation privée) ne se - Aan de particulier (ten behoeve van zijn eigen private woning)
voit pas imposer d’obligation de déclaration ou de coresponsabilité. La wordt geen meldingsplicht of medeaansprakelijkheid opgelegd. De
déclaration doit toutefois naturellement se faire par l’entrepreneur melding dient uiteraard wel te gebeuren door de hoofdaannemer.
principal.
- Les déclarations doivent seulement se faire pour les chantiers à - Meldingen dienen slechts te gebeuren voor werven vanaf een totaal
partir d’un montant total de la facture de 25.000 EUR. factuurbedrag van 25.000 EUR.
- Qui doit effectuer la déclaration ? - Wie dient de melding te verrichten ?
- L’obligation de déclaration repose uniquement sur l’entrepreneur - De meldingsplicht berust uitsluitend op de hoofdaannemer en niet
```

### royal-decree-2007-12-27-gazette p-599b4848b7d9479eb122ba17 (cited by lk-37a59092-809d-42d6-92e6-07e7f84dd011)

```text
principal et non sur le commanditaire. L’entrepreneur principal doit op de opdrachtgever. De hoofdaannemer moet op de hoogte zijn wie er
être au courant de qui travaille sur le chantier (tous les sous-traitants). allemaal werkt op de werf (onderaannemers).
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66275
- L’obligation de déclaration écrite des sous-traitants à l’entrepreneur - De schriftelijke meldingsplicht van de onderaannemers aan de
principal telle qu’actuellement prévue légalement est maintenue. hoofdaannemer zoals die nu wettelijk is bepaald, wordt behouden.
- Que faut-il déclarer ? - Wat moet worden gemeld ?
- Nature des travaux. - Aard van de werkzaamheden.
- Lieu(x) des travaux. - Plaats(en) van de werken.
- La durée des travaux : début et fin supposés du chantier ainsi que - De duur van de werken : vermoedelijke begin en einddatum van de
les dates de début et de fin d’intervention des différentes entreprises sur werf en de begin- en einddatum van de tussenkomst van de verschil-
le chantier. Ces notions sont définies dans l’arrêté. lende ondernemingen op de werf. Die begrippen worden in het besluit
bepaald.
- Le montant des travaux. - Het bedrag van de werken.
7. L’avis du Conseil d’Etat 7. Het advies van de Raad van State
La majorité des remarques émises par le Conseil d’Etat ont été De meeste opmerkingen van de Raad van State zijn gevolgd, met
rencontrées, à l’exception de : uitzondering van :
1° la remarque en ce qui concerne la notion ″infraction grave″. Il est 1° de opmerking in verband met het begrip ″op ernstige wijze in
très difficile de résumer cette notion en quelques règles simples. Déjà overtreding zijn″. Dit begrip is heel moeilijk in enkele eenvoudige
en 1978, lorsque la réglementation a été instaurée, les administrations regels samen te vatten. De betrokken administraties hebben reeds
concernées ont rédigé une liste avec les infractions graves. La législa- in 1978, toen de regeling is ingevoerd, een niet beperkende lijst gemaakt
```

### royal-decree-2007-12-27-gazette p-aae736c5d95667989f3d3104 (context by lk-37a59092-809d-42d6-92e6-07e7f84dd011)

```text
tion évoluant tout le temps, cela est aussi valable pour cette liste. En van ernstige overtredingen. Aangezien de wetgeving steeds evolueert,
outre, le groupe d’impulsion doit garantir l’uniformité des décisions, ce is dit ook het geval voor die lijst. Bovendien moet de stuurgroep toezien
qui implique qu’il doit vérifier à ce que toutes les conditions soient op de eenvormigheid van de beslissingen, wat inhoudt dat ze moet
contrôlées de la même façon. Etant donné que ce point n’a pas posé nagaan of alle voorwaarden op dezelfde wijze worden gecontroleerd.
beaucoup de critiques et que reprendre une longue liste n’augmentera Aangezien dit punt tot nog toe geen problemen heeft gegeven en
pas la lisibilité des textes, il est jugé que l’avis ne doit pas être suivi sur aangezien een lange lijst opnemen de leesbaarheid van de teksten niet
ce point. zal bevorderen, wordt geoordeeld dat het advies op dit punt niet moet
worden gevolgd;
2° la remarque concernant la publication des avis du groupe 2° de opmerking betreffende de bekendmaking van de adviezen van
d’impulsion n’est pas pertinente. Ces avis doivent être portés à la de stuurgroep is niet pertinent. Deze adviezen moet aan alle belang-
connaissance de toute personne qui est intéressée. Donc, il faut prévoir stellenden kenbaar worden gemaakt. Derhalve moet een procedure
une procédure. Dans une phase transitoire, le système actuel est worden vastgelegd. In een overgangsfase wordt het huidige systeem
maintenu ce qui implique une publication au Moniteur belge comme la behouden dat erop neerkomt dat de bekendmaking via het Belgisch
publication des décisions coulées en force de chose jugée. Une erreur de Staatsblad gebeurt zoals de bekendmaking van in kracht van gewijsde
traduction dans le texte francophone de l’article 34 qui était peut-être à gegane uitspraken. Een vertaalfout in de Franstalige tekst van artikel 34
l’origine de la remarque, est corrigée; die misschien aan de oorsprong lag van de opmerking, werd verbeterd;
3° la remarque qu’il n’y a pas de raison, suite à l’abrogation de 3° de opmerking dat er, door de opschorting van de verplichting tot
l’obligation de retenue et de la responsabilité solidaire, de fixer des inhouding en van de hoofdelijke aansprakelijkheid, geen reden is om
mesures d’exécution pour ces règles. Etant donné que l’arrêté forme un voor die regels de nodige uitvoeringsbepalingen vast te leggen.
tout qui essaie de régler tous les aspects d’exécution et que l’abrogation Aangezien dit besluit een volledig geheel vormt dat alle aspecten van
```

### royal-decree-2007-12-27-gazette p-36eec66f7039f2e84b3645d6 (cited by lk-37a59092-809d-42d6-92e6-07e7f84dd011)

```text
Art. 31. L’article 30bis, § 7, précité, n’est pas applicable aux entre- Art. 31. Voormeld artikel 30bis, § 7, is niet van toepassing op de
preneurs qui ne font pas appel à un sous-traitant, pour les travaux pour aannemers die geen beroep doen op een onderaannemer, voor de
lesquels le montant total, non compris la taxe sur la valeur ajoutée, qui werken waarvoor het totaal bedrag, exclusief de belasting over de
leurs sont concédés est inférieur à 25.000,00 EUR. toegevoegde waarde, die aan hen zijn toevertrouwd, lager is dan
25.000,00 EUR.
CHAPITRE VI. — Mesures transitoires HOOFDSTUK VI. — Overgangsbepalingen
```

### royal-decree-2007-12-27-gazette p-3c85a0304bc33e64fc0911be (context by lk-37a59092-809d-42d6-92e6-07e7f84dd011)

```text
Art. 37. Les renseignements fournis en exécution de l’arrêté royal du Art. 37. De inlichtingen verstrekt in uitvoering van het koninklijk
12 août 1994 portant exécution de l’article 30ter, § 7, deuxième alinéa, de besluit van 12 augustus 1994 tot uitvoering van artikel 30ter, § 7,
la loi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 tweede lid, van de wet van 27 juni 1969 tot herziening van de
concernant la sécurité sociale des travailleurs et de l’arrêté royal du besluitwet van 28 december 1944 betreffende de maatschappelijke
26 décembre 1998 portant exécution des articles 400, 401, 403, 404 et 406 zekerheid der arbeiders en van het koninklijk besluit van 26 decem-
du Code des impôts sur les revenus 1992 et de l’article 30bis de la loi du ber 1998 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het
27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant la Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de
sécurité sociale des travailleurs, restent encore valables pour l’applica- wet van 27 juni 1969 tot herziening van de besluitwet van 28 decem-
tion des articles 30 et 31. ber 1944 betreffende de maatschappelijke zekerheid der arbeiders,
blijven onverminderd geldig voor de toepassing van de artikelen 30
en 31.
```

### royal-decree-2007-12-27-gazette p-5389eafb9fed0852c2824c93 (cited by lk-37a59092-809d-42d6-92e6-07e7f84dd011)

```text
Art. 38. Par dérogation à l’article 1er, pour la période du 1er jan- Art. 38. In afwijking van artikel 1, zijn, voor de periode van
vier 2008 au 31 mai 2009, les activités visées à l’article 30bis, § 7, de la 1 januari 2008 tot 31 mei 2009, de werkzaamheden bedoeld in
loi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant artikel 30bis, § 7 van de wet van 27 juni 1969 tot herziening van de
la sécurité sociale des travailleurs, sont les activités relevant du champ besluitwet van 28 december 1944 betreffende de maatschappelijke
d’application de la Commission paritaire de la construction. zekerheid der arbeiders, de werkzaamheden die onder de werkings-
sfeer van het Paritair Comité voor het bouwbedrijf vallen.
```

### royal-decree-2007-12-27-gazette p-78f66be892dbd91170cfacaf (cited by lk-37a59092-809d-42d6-92e6-07e7f84dd011)

```text
Art. 39. L’entrepreneur à qui le commettant a fait appel, qui effectue Art. 39. De aannemer op wie de opdrachtgever een beroep heeft
des travaux sur base de conventions conclues par écrit et datées avant gedaan en die op basis van schriftelijk afgesloten overeenkomsten
le 1er juin 2009 et qui ne devaient pas être communiquées en application gedateerd voor 1 juni 2009 werken uitvoert die met toepassing van
de l’article 38, doit fournir les renseignements visés aux articles 30 et 31 artikel 38 niet moesten worden meegedeeld, moet de in artikelen 30 en
avant le 1er août 2009 pour autant que ces travaux ne soient pas 31 bedoelde inlichtingen verstrekken voor 1 augustus 2009, voor zover
terminés avant le 1er octobre 2009. deze werken niet zullen zijn beëindigd voor 1 oktober 2009.
CHAPITRE VII. — Dispositions modificatives HOOFDSTUK VII. — Wijzigingsbepalingen
```

### royal-decree-2007-12-27-gazette p-9674497521a564b369e80853 (context by lk-37a59092-809d-42d6-92e6-07e7f84dd011)

```text
Art. 40. Un article 2bis rédigé comme suit, est inséré dans l’arrêté Art. 40. In het koninklijk besluit van 28 mei 2003 tot vaststelling van
royal du 28 mai 2003 fixant le montant du droit d’inscription à la het bedrag van het inschrijvingsrecht voor de Kruispuntbank van
Banque-Carrefour des Entreprises en tant qu’entreprise commerciale ou Ondernemingen als handels- of ambachtsonderneming, en de vergoe-
artisanale, et la rémunération des guichets d’entreprises agréés, modifié ding van de erkende ondernemingsloketten, gewijzigd bij de besluiten
par les arrêtés des 5 juin et 21 septembre 2004 et 22 décembre 2005 : van 5 juni en 21 september 2004 en 22 december 2005, wordt een artikel
2bis ingevoegd, dat luidt als volgt :
« Art. 2bis. La rémunération perçue par le guichet d’entreprise pour « Art. 2bis. De door het ondernemingsloket geïnde vergoeding voor
introduire la demande visée à l’article 3 de l’arrêté royal du het indienen van de aanvraag bedoeld in artikel 3 van het koninklijk
27 décembre 2007 portant exécution des articles 400, 401, 403, 404 et 406 besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401,
du Code des impôts sur les revenus 1992 et de l’article 30bis de la loi du 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en
27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant la van artikel 30bis van de wet van 27 juni 1969 tot herziening van de
sécurité sociale des travailleurs, est fixée à 30,00 euros, T.V.A. com- besluitwet van 28 december 1944 betreffende de maatschappelijke
prise. » zekerheid der arbeiders, wordt bepaald op 30,00 euro, BTW inbegre-
pen. »
66290 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
```

### royal-decree-2007-12-27 p-247e9e1eca6f3df6fc129252 (context by lk-37a59092-809d-42d6-92e6-07e7f84dd011)

```text
§ 2. Onder einddatum van de werken wordt verstaan : de datum waarop de aanwezigheid van de aannemer en
de eventuele onderaannemers op de werf niet langer gerechtvaardigd is, omdat de bestelde werken zijn
beëindigd, het materiaal en de werknemers van de betrokken aannemer(s) zich niet langer gerechtvaardigd op
de werf bevinden en de werf is opgekuist.
Onder begindatum van de werken van een onderaannemer wordt verstaan : de datum waarop de
onderaannemer voor het eerst fysiek aanwezig is op de werf om met de uitvoering van het contract met de
aannemer een aanvang te nemen.
Onder einddatum van de werken van een onderaannemer wordt verstaan : de datum waarop de aanwezigheid
van de bedoelde onderaannemer op de werf niet langer gerechtvaardigd is omdat de bestelde werken zijn
beëindigd omdat de bestelde werken zijn beëindigd, het materiaal en de werknemers van de betrokken
aannemer(s) zich niet langer gerechtvaardigd op de werf bevinden en de werf is opgekuist.
----------
(1)<KB 2013-10-22/01, art. 3, 006; Inwerkingtreding : 01-11-2013>
(2)<KB 2013-12-21/07, art. 2, 007; Inwerkingtreding : 01-01-2014>
```

### royal-decree-2007-12-27 p-2846003fe10ab52a8ea7e457 (cited by lk-37a59092-809d-42d6-92e6-07e7f84dd011)

```text
Art. 31.Voormeld artikel 30bis, § 7, is niet van toepassing op de aannemers die geen beroep doen op een
onderaannemer, voor de werken waarvoor het totaal bedrag, exclusief de belasting over de toegevoegde
waarde, die aan hen zijn toevertrouwd, [1 lager is dan 30.000,00 EUR]1. [1 Artikel 30bis, § 7 is ook niet van
toepassing op aannemers die een beroep doen op één enkel onderaannemer voor de hen toevertrouwde
werkzaamheden waarvan het totale bedrag zonder belasting op de toegevoegde waarde lager is dan 5.000,00
EUR.]1
----------
(1)<KB 2013-12-21/07, art. 3, 007; Inwerkingtreding : 01-01-2014>
Pagina 7 van 9 Copyright Belgisch S taatsblad 18-02-2026
HOOFDSTUK VI. - Overgangsbepalingen.
```

### royal-decree-2007-12-27 p-51f7cd8e1176127c7ea6cd78 (context by lk-37a59092-809d-42d6-92e6-07e7f84dd011)

```text
Art. 32. In afwijking van artikel 3, § 1, en § 2, tweede lid, moeten de aannemers de aanvragen tot registratie
rechtstreeks bij de bevoegde registratiecommissie of bij de centrale registratiecommissie indienen tot en met de
laatste dag van het trimester binnen hetwelk het in die bepaling vermelde centraal informaticaplatform
operationeel is geworden.
```

### royal-decree-2007-12-27-gazette p-49959e7566ca8f49d9bbd226 (cited by lk-79ebe5f5-38e2-471d-88d0-3d53ea5659d0)

```text
décisions soit assurée par l’entremise du site internet de la Banque- bepaald dat de bekendmaking van die beslissingen zal gebeuren via de
carrefour des Entreprises. internetsite van de Kruispuntbank van Ondernemingen.
4. Radiation de l’enregistrement. 4. Schrapping van de registratie.
- L’initiative d’une proposition de radiation peut être prise par la - Het initiatief voor een schrappingsvoorstel kan door de bevoegde
commission compétente. Les critères pour déterminer quand la CEP commissie worden opgestart. De criteria om te bepalen wanneer de
(ou la CEC) peut envisager une proposition de radiation de sa propre PRC (of CRC) een schrappingsvoorstel uit eigen beweging kunnen
initiative sont déterminés dans l’arrêté. overwegen, zijn omschreven in het besluit.
- La proposition de radiation peut aussi être initiée par les - Het schrappingsvoorstel kan echter ook worden geïnitieerd door de
organisations membres de ces commissions (ex. : les partenaires ledenorganisaties van de commissies (vb. : de sociale partners), de
sociaux), les différents services d’inspection ou les services compétents verschillende inspectiediensten of bevoegde diensten (rsz, rva, BTW).
(onss, onem, T.V.A.). La commission compétente s’occupe alors de la De bevoegde commissie handelt dan dit schrappingsvoorstel verder af.
finalisation de cette proposition de radiation.
- La commission informe sans délai l’entrepreneur de l’existence - De commissie licht de ondernemer onverwijld in dat er een
d’une proposition de radiation. Si le motif de radiation est lié à schrappingsvoorstel is. Indien de reden van schrapping verband houdt
l’existence de dettes, il s’agit d’une sorte de mise en demeure, et la met het bestaan van schulden is dit een soort waarschuwing en zal in
proposition de radiation disposera explicitement que l’entrepreneur a het schrappingsvoorstel uitdrukkelijk worden bepaald dat de onderne-
la possibilité de régulariser dans un bref délai déterminé (ex. : une mer de mogelijkheid krijgt om zich binnen een korte vastgestelde
semaine). Dans ce cas, le processus de radiation n’est bien sûr pas termijn (vb. : één week) te regulariseren. Als dit gebeurt, wordt er
poursuivi. uiteraard niet verder gegaan met de schrapping.
- La commission d’enregistrement conserve dans tous les cas une - De registratiecommissie behoudt steeds een feitelijke appreciatiebe-
```

### royal-decree-2007-12-27-gazette p-95b9dd2baf6dec2ae331e522 (cited by lk-79ebe5f5-38e2-471d-88d0-3d53ea5659d0)

```text
compétence d’appréciation de fait, mais est tenue de suivre les voegdheid maar dient de richtlijnen omtrent de principes van de
directives du groupe directeur central relatives aux principes. centrale stuurgroep op te volgen.
- Au plus tard un mois après que l’entrepreneur a reçu la proposition - Uiterlijk één maand nadat de ondernemer het voormelde schrap-
de radiation précitée, la commission prend une décision (devoir pingsvoorstel ontving neemt de commissie een beslissing (hoorplicht !).
d’audition!).
5. Obligation de retenues sur factures et responsabilité solidaire. 5. Verplichting tot inhouding op factuur en hoofdelijke aansprake-
lijkheid.
L’obligation de faire ou non des retenues et la responsabilité solidaire De verplichting om al dan niet inhoudingen te verrichten en de
en cas d’absence de retenues ont été modifiées suite à l’arrêt de la hoofdelijke aansprakelijkheid bij afwezigheid van inhoudingen zijn
C.J.C.E. du 9 novembre 2006. gewijzigd ingevolge het arrest van het H.J.E.G. van 9 november 2006.
Le critère de l’enregistrement n’intervient plus dans l’appréciation de Het criterium van de registratie heeft geen invloed meer op de
l’obligation. beoordeling van de verplichting.
66274 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
Le nouveau mécanisme mis en place trouve sa pierre angulaire dans Het nieuw opgezette mechanisme heeft als hoeksteen de verplichting
l’obligation pour le commettant ou l’entrepreneur d’effectuer une voor de opdrachtgever of de aannemer om de inhouding slechts uit te
retenue uniquement en cas d’existence de dettes sociales et/ou fiscales voeren in het geval van het bestaan van sociale en/of belastingschulden
dans le chef de l’entrepreneur ou du sous-traitant cocontractant, la in hoofde van de aannemer of de onderaannemer medecontractant, en
retenue étant limitée au montant de la dette avec un maximum de 35 % deze inhouding wordt beperkt tot het bedrag van de schuld met een
(en matière de dettes sociales) ou de 15 % (en matière de dettes fiscales) maximum van 35 % (inzake sociale schulden) of 15 % (inzake fiscale
du montant dont le commettant ou l’entrepreneur est redevable. schulden) van het bedrag waarvan de opdrachtgever of de aannemer
```

### royal-decree-2007-12-27-gazette p-8587f78c7a21df03d57c618d (context by lk-79ebe5f5-38e2-471d-88d0-3d53ea5659d0, lk-cb01b96d-ef36-4400-be08-cdd0c0135102)

```text
de belastingschuldige is.
Conformément à l’article 30bis, § 3, alinéa 7, (et non § 4, alinéa 6 Overeenkomstig artikel 30bis, § 3, zevende lid, (en niet § 4, zesde lid
comme indiqué dans le texte envoyé au Conseil d’Etat, ce qui a suscité zoals was vermeld in de tekst die naar de Raad van State was gezonden
une remarque de sa part) l’arrêté définit en son article 26 les dettes qui waardoor die Raad een opmerking heeft gemaakt) bepaalt het besluit in
sont ou non prises en compte pour déterminer si un employeur est artikel 26 de schulden die al dan niet in aanmerking worden genomen
débiteur, tenant notamment compte des exigences liées à la réglemen- om te bepalen of een werkgever schuldenaar is, inzonderheid door
tation en matière de marchés publics. rekening te houden met de vereisten verbonden aan de reglementering
inzake openbare werken.
Il s’agit en l’espèce : Het gaat terzake om :
- d’avoir transmis à l’O.N.S.S. toutes les déclarations requises jusque - aan de R.S.Z. alle geëiste aangiften toegezonden hebben tot en met
et y compris celles relatives à l’avant-dernier trimestre écoulé; de aangiften betreffende het voorlaatste verlopen kwartaal;
- de ne pas être redevable de plus de 2.500,00 EUR en cotisations, - niet meer dan 2.500,00 EUR verschuldigd zijn als bijdragen,
majorations, indemnités forfaitaires, intérêts de retard ou frais judiciai- vermeerderingen, vaste vergoedingen, nalatigheidsinteresten of gerechts-
res; kosten;
- par dérogation au tiret qui précède, pour l’employeur ressortissant - in afwijking van het streepje dat voorafgaat, voor de werkgever die
à la Commission paritaire de la construction qui n’était pas redevable ressorteert onder het Paritair Comité voor het bouwbedrijf en die geen
de cotisations au trimestre correspondant de l’année civile précédente, bijdragen verschuldigd was voor het overeenstemmend kwartaal van
avoir payé les provisions visées à l’article 34bis de l’arrêté royal du het vorig kalenderjaar, de provisies betaald hebben die voorzien zijn in
28 novembre 1969 pris en exécution de la loi du 27 juin 1969 révisant artikel 34bis van het koninklijk besluit van 28 november 1969 in
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet
```

### royal-decree-2007-12-27-gazette p-b055bb23c4aafb1b1e8f77d6 (context by lk-b7c04136-3c6a-4dd9-bb25-e76e0feb5a8c)

```text
Art. 10. § 1er. Lors de l’examen relatif au respect des conditions Art. 10. § 1. Bij het onderzoek naar het vervuld zijn van de in
mentionnées à l’article 2 ou aux circonstances susceptibles de donner artikel 2 vermelde voorwaarden of naar de omstandigheden die
lieu à la radiation de l’enregistrement conformément aux articles 7 et 8, aanleiding kunnen geven tot de schrapping van de registratie overeen-
la commission d’enregistrement peut faire appel à la collaboration du komstig de artikelen 7 en 8, kan de registratiecommissie een beroep
personnel du Service public fédéral Sécurité sociale, du Service public doen op de medewerking van de personeelsleden van de Federale
fédéral Finances, du Service public fédéral Emploi, Travail et Concer- overheidsdienst Sociale Zekerheid, de Federale Overheidsdienst Finan-
tation sociale et du Service publique chargé de la surveillance ciën, de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal
concernant la réglementation sur le chômage, ainsi qu’à celle du Overleg en van de overheidsdienst belast met het toezicht op de
personnel des institutions de sécurité sociale et des Fonds de sécurité werkloosheidsreglementering, evenals op de medewerking van de
d’existence qui sont chargés de la perception des cotisations. personeelsleden van de instellingen van sociale zekerheid en de
Fondsen voor bestaanszekerheid, belast met de inning van de bijdra-
gen.
Dans le cadre de l’examen susvisé, la commission peut également In het kader van het voornoemde onderzoek kan de commissie
convoquer les personnes concernées des services publics, institutions et tevens de betrokken personen van de in het vorige lid bedoelde
fonds visés à l’alinéa précédent en vue de recueillir des explications overheidsdiensten, instellingen en fondsen oproepen met het oog op
verbales. het inwinnen van mondelinge toelichtingen.
```

### royal-decree-2007-12-27-gazette p-e4a5fb7d52c9ec2f51a35984 (cited by lk-b7c04136-3c6a-4dd9-bb25-e76e0feb5a8c)

```text
§ 2. Sans préjudice du droit de la commission d’enregistrement de § 2. Onverminderd het recht van de registratiecommissie om
demander des renseignements verbaux, tout entrepreneur a l’obliga- mondelinge inlichtingen te vragen, is ieder aannemer verplicht de
tion, lorsqu’il en est requis par la commission, de lui fournir, par écrit, commissie, op haar verzoek, binnen de hem toegekende termijn,
dans le délai qu’elle fixe, tous renseignements, autres que ceux schriftelijk alle andere inlichtingen te verstrekken dan die tot dewelke
auxquels cette commission a normalement accès via la Banque- de commissie normaal gezien toegang heeft via de Kruispuntbank van
carrefour des entreprises ou d’autres bases de données de services Ondernemingen of andere databanken van overheidsdiensten, en die
publics, qui lui sont réclamés dans le cadre de l’examen visé au § 1er. van hem worden gevorderd in het kader van het in § 1 bedoelde
La commission ne peut toutefois inviter l’entrepreneur visé à l’article 2, onderzoek. Evenwel mag de commissie ten hoogste om de drie
```

### royal-decree-2007-12-27-gazette p-a4426f03b576309185657665 (context by lk-b7c04136-3c6a-4dd9-bb25-e76e0feb5a8c)

```text
§ 5, qui a obtenu l’enregistrement comme entrepreneur, à produire de maanden vragen dat de in artikel 2, § 5, vermelde aannemer die de
nouvelles attestations similaires à celles visées à l’article 5, § 1er, 5°, registratie als aannemer heeft bekomen, nieuwe attesten voorlegt als
qu’au plus tôt tous les trois mois. vermeld in artikel 5, § 1, 5°.
Dans le cadre de l’examen susvisé, la commission peut également In het kader van het voornoemde onderzoek kan de commissie de
convoquer l’entrepreneur en vue de recueillir des explications verbales. aannemer eveneens oproepen teneinde mondeling inlichtingen in te
winnen.
```

### royal-decree-2007-12-27-gazette p-92e4333acd28048dc16af88c (context by lk-c8fbc86b-1714-48fc-b130-78c369ca6b5b)

```text
§ 2. Lorsque, conformément à l’article 24, le montant versé est affecté, § 2. Wanneer overeenkomstig artikel 24 het gestorte bedrag geheel of
en tout ou en partie, au paiement de dettes qui concernent les gedeeltelijk wordt aangewend tot betaling van schulden inzake socia-
cotisations de sécurité sociale, l’Office national en avise le demandeur lezekerheidsbijdragen, geeft de Rijksdienst binnen de in § 1 vastge-
dans le délai fixé au § 1er et lui fournit en outre toutes les données stelde termijn daarvan kennis aan de aanvrager en verstrekt hem
concernant les dettes apurées. bovendien alle gegevens omtrent de aangezuiverde schulden.
```

### royal-decree-2007-12-27-gazette p-8ab81a58ecbbef32588927c8 (cited by lk-c8fbc86b-1714-48fc-b130-78c369ca6b5b, lk-cb01b96d-ef36-4400-be08-cdd0c0135102)

```text
Art. 26. § 1er. Pour l’application de l’article 30bis, § 3, alinéa 7, de la Art. 26. § 1. Voor de toepassing van artikel 30bis, § 3, zevende lid,
loi du 27 juin 1969 précitée, est considéré comme n’étant pas débiteur van de voornoemde wet van 27 juni 1969, wordt beschouwd geen
auprès de l’Office national de Sécurité social, l’employeur qui : schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale
Zekerheid, de werkgever die :
- a transmis à l’Office précité toutes les déclarations requises jusque et - aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezon-
y compris celles relatives à l’avant-dernier trimestre écoulé; den tot en met de aangiften betreffende het voorlaatste verlopen
kwartaal;
- n’est pas redevable de plus de 2.500,00 EUR en cotisations, - niet meer dan 2.500,00 EUR verschuldigd is als bijdragen, vermeer-
majorations, indemnités forfaitaires, intérêts de retard ou frais judiciai- deringen, vaste vergoedingen, nalatigheidsinteresten of gerechtskosten;
res;
- par dérogation au tiret qui précède, pour l’employeur ressortissant - in afwijking van het streepje dat voorafgaat, voor de werkgever die
à la Commission paritaire de la construction qui n’était pas redevable ressorteert onder het Paritair Comité voor het bouwbedrijf en die geen
de cotisations au trimestre correspondant de l’année civile précédente, bijdragen verschuldigd was voor het overeenstemmend kwartaal van
avoir payé les provisions visées à l’article 34bis de l’arrêté royal du het vorig kalenderjaar, de provisies betaald hebben die voorzien zijn in
28 novembre 1969 pris en exécution de la loi du 27 juin 1969 révisant artikel 34bis van het koninklijk besluit van 28 november 1969 in
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet
travailleurs. van 28 december 1944 betreffende de sociale zekerheid der werkne-
mers.
```

### royal-decree-2007-12-27-gazette p-1c4f02a717c577e3790389c5 (cited by lk-c8fbc86b-1714-48fc-b130-78c369ca6b5b, lk-cb01b96d-ef36-4400-be08-cdd0c0135102)

```text
§ 2. Est considéré, pour l’application des mêmes articles, comme § 2. Voor de toepassing van dezelfde artikelen wordt beschouwd
n’étant pas débiteur auprès d’un Fonds de sécurité d’existence, geen schuldenaar te zijn ten overstaan van een Fonds voor bestaans-
l’employeur : zekerheid, de werkgever :
- qui ressortit à la commission paritaire de la construction (CP 124); - die valt onder bevoegdheid van het Paritair Comité voor het
bouwbedrijf (PC 124);
- pour lequel toutes les données relatives aux rémunérations brutes - waarvan alle gegevens betreffende de brutobezoldigingen van de
des travailleurs jusque et y compris l’avant dernier trimestre échu sont arbeiders tot en met het voorlaatste vervallen kwartaal ter beschikking
à disposition de l’Office Patronal d’Organisation et de Contrôle des zijn van de Patronale Dienst voor Organisatie voor Kontrole van de
régimes de sécurité d’existence (OPOC) soit du fait même que ces Bestaanszekerheidsstelsels (PDOK), hetzij doordat die gegevens ter
données sont à disposition via la Banque-Carrefour de la Sécurité beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze
sociale après qu’elles aient été transmises par l’employeur à l’O.N.S.S. door de werkgever via de Multifunctionele Aangifte (DmfA) aan de
via sa déclaration multifonctionnelle et validées par celui-ci, soit du fait RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat
que l’employeur, non soumis à la déclaration multifonctionnelle, ait de werkgever die niet aan de DmfA is onderworpen de vereiste
transmis à l’OPOC les déclarations exigées; aangiftes aan de PDOK heeft bezorgd;
- qui n’est pas redevable de plus de 70,00 EUR de cotisations dues - die niet meer dan 70,00 EUR verschuldigd is als verschuldigde
dans le régime des timbres fidélité et intempéries. bijdrage voor de financiering van de getrouwheids- en weerverlet-
zegels.
```

### social-affairs-various-provisions-act-2018-12-21 p-ea5f2c2593665d0818c15675 (context by lk-c8fbc86b-1714-48fc-b130-78c369ca6b5b, lk-cb01b96d-ef36-4400-be08-cdd0c0135102)

```text
Art. 46. In artikel 30ter van dezelfde wet worden de volgende wijzigingen aangebracht :
1° in paragraaf 2, zevende lid, gewijzigd bij de wet van 20 juli 2015, worden tussen de woorden "in zijn hoedanigheid van werkgever." en de woorden "De Koning stelt hiervan een lijst op.", de volgende zinnen ingevoegd :
"Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid de werkgever voor wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid.";
2° er wordt een paragraaf 3/1 ingevoegd, luidende :
" § 3/1. Voor de toepassing van paragraaf 2, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :
- aan de genoemde Rijksdienst alle vereiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;
Voor de toepassing van diezelfde bepaling wordt niet beschouwd als schuldenaar ten overstaan van een Fonds voor bestaanszekerheid, de werkgever :
- die onder de bevoegdheid valt van het paritair comité voor de bewakings- en/of toezichtsdiensten (PC 317), ongeacht of hij al dan niet door de minister van Binnenlandse Zaken gemachtigd is om op te treden;
- waarvan alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds, doordat die gegevens ter beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze door de werkgever via de Multifunctionele Aangifte (DmfA) aan de RSZ zijn toegezonden en door deze laatste gevalideerd;
- die niet meer dan 900,00 EUR verschuldigd is als bijdrage aan dit Fonds.".
```

### social-affairs-various-provisions-act-2018-12-21 p-b5514dc807f32bfd18592e47 (cited by lk-c8fbc86b-1714-48fc-b130-78c369ca6b5b, lk-cb01b96d-ef36-4400-be08-cdd0c0135102)

```text
Art. 47. In artikel 26 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, worden de paragrafen 1, 2 en 2/1 opgeheven.
```

### social-affairs-various-provisions-act-2018-12-21 p-19e6e3e29e0d8d0725a9f941 (context by lk-c8fbc86b-1714-48fc-b130-78c369ca6b5b, lk-cb01b96d-ef36-4400-be08-cdd0c0135102)

```text
Art. 48. Dit hoofdstuk treedt in werking op de eerste dag van het kwartaal dat volgt op het kwartaal waarin het is bekendgemaakt in het Belgisch Staatsblad.
HOOFDSTUK 6. - Gelegenheidswerknemers in de sector van de begrafenisondernemingen
Afdeling 1. - Wijziging van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
```

### royal-decree-2007-12-27 p-6f651bd6c8bdf5b4baa2fc55 (context by lk-c8fbc86b-1714-48fc-b130-78c369ca6b5b, lk-cb01b96d-ef36-4400-be08-cdd0c0135102)

```text
§ 2. [3 ...]3
[2 § 2/1. [3 ...]3]2
```

### royal-decree-2007-12-27 p-145561728582102427be2593 (cited by lk-c8fbc86b-1714-48fc-b130-78c369ca6b5b, lk-cb01b96d-ef36-4400-be08-cdd0c0135102)

```text
§ 3. De eigen sociale schulden van een werkgever zijn gevormd door :
- de socialezekerheidsbijdragen;
- de bijdrageopslag bedoeld in artikel 28 van de voornoemde wet van 27 juni 1969;
- de vaste vergoedingen bedoeld in artikelen 28, 29, 29bis en 30 van de voornoemde wet van 27 juni 1969;
- de vaste vergoeding bedoeld in artikel 38, § 3quater van de wet van 29 juni 1981 houdende de algemene
beginselen van de sociale zekerheid voor werknemers;
- de verwijlinterest bedoeld in artikel 28 van de voornoemde wet van 27 juni 1969;
- de eventuele gerechtelijke kosten.
----------
(1)<KB 2010-01-22/02, art. 4, 002; Inwerkingtreding : 01-01-2010>
(2)<KB 2013-07-17/22, art. 6, 005; Inwerkingtreding : 01-09-2013>
(3)<W 2018-12-21/49, art. 47, 009; Inwerkingtreding : 01-04-2019>
HOOFDSTUK IV. - Vermindering van de boete.
Afdeling 1. - Belastingen.
```

### royal-decree-2007-12-27 p-efce68638d8b2517ee5cf7e4 (context by lk-c8fbc86b-1714-48fc-b130-78c369ca6b5b, lk-cb01b96d-ef36-4400-be08-cdd0c0135102)

```text
Art. 27. Artikel 210, KB/WIB 92, vervangen door het koninklijk besluit van 26 december 1998, wordt vervangen
als volgt :
" Art. 210. Wanneer de in artikel 403, van hetzelfde Wetboek opgelegde storting niet is verricht, wordt de in
```

### royal-decree-2007-12-27-gazette p-c1389f33d91131c4ceb912d5 (context by lk-cb01b96d-ef36-4400-be08-cdd0c0135102)

```text
§ 3. Les dettes sociales propres d’un employeur se constituent : § 3. De eigen sociale schulden van een werkgever zijn gevormd door :
- des cotisations de sécurité sociale; - de socialezekerheidsbijdragen;
- des majorations de cotisations visées à l’article 28 de la loi précitée - de bijdrageopslag bedoeld in artikel 28 van de voornoemde wet van
du 27 juin 1969; 27 juni 1969;
- des indemnités forfaitaires visées aux articles 28, 29, 29bis et 30 de - de vaste vergoedingen bedoeld in artikelen 28, 29, 29bis en 30 van de
la loi précitée du 27 juin 1969; voornoemde wet van 27 juni 1969;
- de l’indemnité forfaitaire visée à l’article 38, § 3quater de la loi du - de vaste vergoeding bedoeld in artikel 38, § 3quater van de wet van
29 juin 1981 établissant les principes généraux de la sécurité sociale des 29 juni 1981 houdende de algemene beginselen van de sociale
travailleurs salariés; zekerheid voor werknemers;
- des intérêts de retard visés à l’article 28 de la loi précitée du - de verwijlinterest bedoeld in artikel 28 van de voornoemde wet van
27 juin 1969; 27 juni 1969;
- des éventuels frais judiciaires. - de eventuele gerechtelijke kosten.
CHAPITRE IV. — Réduction de l’amende HOOFDSTUK IV. — Vermindering van de boete
re
Section 1 . — Impôts Afdeling 1. — Belastingen
```

### royal-decree-2007-12-27-gazette p-cf73224791fa23401e836c4a (context by lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7)

```text
Article 1 . Les activités visées à l’article 400, 1°, du Code des impôts Artikel 1. De in artikel 400, 1°, van het Wetboek van de inkomsten-
sur les revenus 1992 et à l’article 30bis, § 1er, 1°, de la loi du 27 juin 1969 belastingen 1992 en in artikel 30bis, § 1, 1°, van de wet van 27 juni 1969
révisant l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale tot herziening van de besluitwet van 28 december 1944 betreffende de
des travailleurs, sont les activités visées à l’article 20, § 2, de l’arrêté maatschappelijke zekerheid der arbeiders, bedoelde werkzaamheden
royal n° 1 du 29 décembre 1992, relatif aux mesures tendant à assurer zijn de werkzaamheden die zijn vermeld in artikel 20, § 2, van het
le paiement de la taxe sur la valeur ajoutée. koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de
regeling voor de voldoening van de belasting over de toegevoegde
waarde.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66277
CHAPITRE II. — Enregistrement comme entrepreneur HOOFDSTUK II. — Registratie als aannemer
re
Section 1 . — Conditions à remplir pour pouvoir être enregistré Afdeling 1. — Voorwaarden waaraan moet worden voldaan
comme entrepreneur om als aannemer te kunnen worden geregistreerd
```

### royal-decree-2007-12-27-gazette p-1d90a79dc6ea6073883c4dc6 (cited by lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7)

```text
Art. 2. § 1er. L’enregistrement comme entrepreneur n’est accordé Art. 2. § 1. De registratie als aannemer wordt slechts verleend aan
qu’aux entrepreneurs qui, au moment de la décision de la commission aannemers die op het ogenblik van de beslissing van de in afdeling 5
d’enregistrement visée à la section 5, remplissent les conditions hierna bedoelde registratiecommissie voldoen aan de navolgende
suivantes : voorwaarden :
1° s’il s’agit d’une personne physique, être établie en Belgique, dans 1° indien het een natuurlijke persoon betreft, gevestigd zijn in België,
un autre Etat membre de l’Espace économique européen ou dans un in een andere lidstaat van de Europese Economische Ruimte of in een
Etat dont les entreprises doivent, conformément à un accord interna- staat waarvan de ondernemingen ingevolge een internationaal akkoord
tional, être traitées en Belgique de la même façon que les entreprises in België op dezelfde manier moeten worden behandeld als de
belges; s’il s’agit d’une personne morale, avoir été constituée en Belgische ondernemingen; indien het een rechtspersoon betreft, opge-
conformité avec la législation belge, avec celle d’un autre Etat membre richt zijn in overeenstemming met de Belgische wetgeving, met die van
de l’Espace économique européen ou d’un Etat dont les entreprises een andere lidstaat van de Europese Economische Ruimte of met die
doivent, conformément à un accord international, être traitées en van een staat waarvan de ondernemingen ingevolge een internationaal
Belgique de la même façon que les entreprises belges et avoir son siège akkoord in België op dezelfde manier moeten worden behandeld als de
social, son principal établissement ou son siège de direction ou Belgische ondernemingen, en zijn maatschappelijke zetel, zijn voor-
d’administration dans l’Espace économique européen ou dans cet Etat; naamste inrichting of zijn zetel van bestuur of beheer binnen die
Europese Economische Ruimte of in die staat hebben;
2° pour une activité visée à l’article 1er, être inscrit, soit dans la 2° voor een in artikel 1 bedoelde werkzaamheid, ofwel ingeschreven
Banque-carrefour des Entreprises en qualité d’entreprise commerciale zijn in de Kruispuntbank van Ondernemingen in de hoedanigheid van
ou artisanale, soit au registre du commerce ou au registre professionnel een handels- of ambachtonderneming, ofwel in het handelsregister of
conformément aux exigences de la législation de l’Etat membre de in het beroepsregister volgens de eisen van de wetgeving van de
```

### royal-decree-2007-12-27-gazette p-8e3ad3ac1300f77695d06d6e (cited by lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7)

```text
l’Espace économique européen où ils sont établis ou de l’Etat dont les lidstaat van de Europese Economische Ruimte of van de staat waarvan
entreprises doivent, conformément à un accord international, être de ondernemingen ingevolge een internationaal akkoord in België op
traitées en Belgique de la même façon que les entreprises belges; dezelfde manier moeten worden behandeld als de Belgische onderne-
mingen, waar zij zijn gevestigd;
3° a. soit disposer d’un numéro d’entreprise attribué par la Banque- 3° a. ofwel, beschikken over een ondernemingsnummer toegekend
carrefour des Entreprises qui est activé comme numéro d’identification door de Kruispuntbank van Ondernemingen dat als inschrijvingsnum-
à la taxe sur la valeur ajoutée; mer inzake de belasting over de toegevoegde waarde is geactiveerd;
b. soit, pour un demandeur visé au § 5, qui ne dispose pas d’un b. ofwel, voor een in § 5 vermelde aanvrager, die niet beschikt over
numéro d’identification attribué par la Banque-carrefour des Entrepri- een identificatienummer toegekend door de Kruispuntbank van Onder-
ses qui est activé comme numéro d’identification à la taxe sur la valeur nemingen dat als inschrijvingsnummer inzake de belasting over de
ajoutée, disposer, pour autant qu’il existe, d’un numéro d’identification toegevoegde waarde is geactiveerd, beschikken, voorzover het bestaat,
à la taxe sur la valeur ajoutée dans l’Etat membre de l’Espace over een inschrijvingsnummer inzake de belasting over de toegevoegde
économique européen dans lequel il est établi ou dans l’Etat dont les waarde in de lidstaat van de Europese Economische Ruimte of in de
entreprises doivent, conformément à un accord international, être staat waarvan de ondernemingen ingevolge een internationaal akkoord
traitées en Belgique de la même façon que les entreprises belges; in België op dezelfde manier moeten worden behandeld als de
Belgische ondernemingen, waar hij is gevestigd;
4° le cas échéant, être identifié comme employeur conformément aux 4° in voorkomend geval, geïdentificeerd zijn als werkgever volgens
exigences de la législation de l’Etat membre de l’Espace économique de eisen van de wetgeving van de lidstaat van de Europese Economi-
européen où ils sont établis ou de l’Etat dont les entreprises doivent, sche Ruimte of van de staat waarvan de ondernemingen ingevolge een
conformément à un accord international, être traitées en Belgique de la internationaal akkoord in België op dezelfde manier moeten worden
```

### royal-decree-2007-12-27-gazette p-e3850be47fa7c1f7de2bd9a2 (cited by lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7)

```text
même façon que les entreprises belges; behandeld als de Belgische ondernemingen, waar zij zijn gevestigd;
5° ne pas se trouver en état de faillite, sauf en cas d’excusabilité ou de 5° niet in staat van faillissement verkeren, tenzij in geval van
réhabilitation, ni faire l’objet d’une procédure de déclaration de faillite verschoonbaarheid of rehabilitatie, noch het voorwerp zijn van een
ou d’une procédure de même nature; procedure tot faillietverklaring of soortgelijke;
6° ne pas être l’objet d’une interdiction d’exercer, personnellement ou 6° niet het voorwerp zijn van een verbod om persoonlijk of door een
par interposition de personne, toute activité commerciale, en vertu de tussenpersoon enig koopmansbedrijf uit te oefenen, krachtens het
l’arrêté royal n° 22 du 24 octobre 1934, relatif à l’interdiction judiciaire koninklijk besluit nr. 22 van 24 oktober 1934, betreffende het rechterlijk
faite à certains condamnés et faillis d’exercer certaines fonctions, verbod aan bepaalde veroordeelden en gefailleerden om bepaalde
professions ou activités; ambten, beroepen of werkzaamheden uit te oefenen;
7° s’il s’agit d’une société, les administrateurs, les gérants ou les 7° indien het gaat om een vennootschap, mogen de bestuurders,
personnes ayant le pouvoir d’engager la société, ne peuvent pas être : zaakvoerders of personen die bevoegd zijn om de onderneming te
verbinden :
- des personnes à qui l’exercice de telles fonctions est défendu en - geen personen zijn aan wie het uitoefenen van dergelijke functies
vertu de l’arrêté royal n° 22 du 24 octobre 1934 cité au 6°; verboden is krachtens het in 6° genoemd koninklijk besluit nr. 22 van
24 oktober 1934;
- des personnes qui se trouvent en état de faillite, sauf en cas - niet in staat van faillissement verkeren, tenzij in geval van
d’excusabilité ou de réhabilitation, ou qui font l’objet d’une procédure verschoonbaarheid of rehabilitatie, noch het voorwerp zijn van een
de déclaration de faillite ou d’une procédure de même nature; procedure tot faillietverklaring of soortgelijke;
8° durant la période de cinq ans précédant la décision de la 8° tijdens de periode van vijf jaar voorafgaand aan de beslissing van
commission d’enregistrement, ne pas avoir été déclaré obligé des de registratiecommissie niet aansprakelijk gesteld zijn voor de verbin-
```

### royal-decree-2007-12-27-gazette p-d5ce6fb1c3431e5e1f2d78b9 (cited by lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7)

```text
engagements ou dettes d’une société faillie, en application des arti- tenissen of schulden van een gefailleerde vennootschap, bij toepassing
cles 229, 5°, 265, 456, 4°, ou 530 du Code des sociétés; van de artikelen 229, 5°, 265, 456, 4°, of 530 van het Wetboek van
vennootschappen;
9° ne pas être en état d’infraction grave dans le domaine des 9° niet op ernstige wijze in overtreding zijn met de wettelijke en
dispositions légales et réglementaires relatives à l’exercice d’activités reglementaire bepalingen in verband met de uitoefening van in artikel 1
visées à l’article 1er; bedoelde werkzaamheden;
10° durant la période de cinq ans précédant la décision de la 10° tijdens de periode van vijf jaar voorafgaand aan de beslissing van
commission d’enregistrement, ne pas avoir commis des infractions de registratiecommissie, niet herhaaldelijk of op ernstige wijze in
répétées ou une infraction grave dans le domaine des obligations overtreding zijn geweest met betrekking tot de fiscale, sociale en
fiscales, sociales et salariales, dans le domaine des dispositions de la loi loonverplichtingen, met betrekking tot de bepalingen van de wet van
du 15 décembre 1980 sur l’accès au territoire ou dans le domaine des 15 december 1980 betreffende de toegang tot het grondgebied of met
dispositions légales et réglementaires relatives à l’exercice d’activités betrekking tot de wettelijke en reglementaire bepalingen in verband
visées à l’article 1er; met de uitoefening van in artikel 1 bedoelde werkzaamheden;
66278 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
11° ne pas être redevable d’arriérés de salaires, d’impôts, de 11° geen achterstallige bedragen verschuldigd zijn als lonen, belas-
précomptes, de cotisations à percevoir par un organisme de sécurité tingen, voorheffingen, bijdragen te innen door een instelling van sociale
sociale ou de cotisations à percevoir par ou pour un fonds de sécurité zekerheid, of als bijdragen te innen door of voor een fonds voor
d’existence en vertu de la loi du 7 janvier 1958 concernant les fonds de bestaanszekerheid krachtens de wet van 7 januari 1958 betreffende de
sécurité d’existence; ne sont pas considérées comme arriérés les fondsen voor bestaanszekerheid; de bedragen waarvoor een afbetalings-
sommes pour lesquelles il existe un plan d’apurement dûment respecté; plan bestaat en wordt nageleefd, worden niet als achterstallige
```

### royal-decree-2007-12-27-gazette p-25aae485c36a402d9a2cc375 (cited by lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7)

```text
bedragen aangemerkt;
12° avoir les moyens financiers, administratifs et techniques suffi- 12° voldoende financiële, administratieve en technische middelen
santspour garantir l’observation des obligations fiscales, sociales et hebben om het naleven van fiscale, sociale en loonverplichtingen te
salariales. Les critères pour déterminer s’il y a suffisamment de moyens waarborgen. De criteria om te bepalen of er voldoende financiële
financiers sont fixés par arrêté ministériel cosigné par les trois Ministres middelen zijn, worden vastgelegd bij ministerieel besluit, medeonder-
qui ont les Finances, l’Emploi et les Affaires sociales dans leurs tekend door de drie Ministers die bevoegd zijn voor Financiën, Werk en
attributions; Sociale Zaken;
13° ne pas compter parmi les administrateurs, les gérants ou les 13° onder de bestuurders, zaakvoerders of personen die bevoegd zijn
personnes ayant le pouvoir d’engager la société, des personnes om de vennootschap te verbinden, geen natuurlijke of rechtspersonen
physiques ou morales qui, durant la période de cinq ans précédant la tellen die tijdens de periode van vijf jaar voorafgaand aan de beslissing
décision de la commission d’enregistrement, ont commis des infrac- van de registratiecommissie, herhaaldelijk of op ernstige wijze in
tions répétées ou une infraction grave dans le domaine des obligations overtreding zijn geweest met betrekking tot de fiscale, sociale en
fiscales, sociales et salariales, dans le domaine des dispositions de la loi loonverplichtingen, met betrekking tot de bepalingen van de wet van
du 15 décembre 1980 ou dans le domaine des dispositions légales et 15 december 1980 betreffende de toegang tot het grondgebied of met
réglementaires relatives à l’exercice d’activités visées à l’article 1er. betrekking tot de wettelijke en reglementaire bepalingen in verband
Le fait d’avoir commis ces infractions lors de l’exercice d’une activité à met de uitoefening van in artikel 1 bedoelde werkzaamheden.
titre personnel ou lors de l’exercice de responsabilités dans une société Het speelt daarbij geen rol of deze overtredingen gepleegd zijn ten
quelconque ne joue aucun rôle; persoonlijken titel of bij de uitoefening van verantwoordelijkheden in
één of andere vennootschap;
```

### royal-decree-2007-12-27-gazette p-d42e2a95c16ac8cc4e8234f4 (context by lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7)

```text
§ 2. L’enregistrement comme entrepreneur est également accordé aux § 2. De registratie als aannemer wordt eveneens verleend aan
sociétés momentanées, aux sociétés internes et aux sociétés de droit tijdelijke handelsvennootschappen, aan stille handelsvennootschappen
commun dont les associés qui exercent une activité visée à l’article 1er of aan maatschappen waarvan de deelgenoten, die een in artikel 1
remplissent les conditions fixées au § 1er. vermelde werkzaamheid verrichten, voldoen aan de in § 1 gestelde
voorwaarden.
```

### royal-decree-2007-12-27-gazette p-6dbd796f4e58768db2d5db8b (context by lk-ff882596-407a-477e-9f85-2c5ba683ca3f)

```text
tigd is;
3° par chaque demandeur : une copie de l’inscription au registre 3° door iedere aanvrager : een afschrift van de inschrijving in het
professionnel dans les conditions prévues par la législation du pays où beroepsregister volgens de eisen van de wetgeving van het land waar
il est établi; hij gevestigd is;
4° par le demandeur-employeur : 4° door de aanvrager-werkgever :
a) une attestation certifiant son inscription en tant qu’employeur a) een bewijs van de inschrijving als werkgever bij de bevoegde
auprès de l’autorité compétente, suivant les prescriptions de la overheid volgens de eisen van de wetgeving van het land waar hij
législation du pays où il est établi; gevestigd is;
b) une attestation certifiant son affiliation à un organisme d’assuran- b) een bewijs van aansluiting bij een verzekeringsorganisme voor de
ces sur la responsabilité de l’employeur en matière d’accidents de aansprakelijkheid van de werkgever inzake arbeidsongevallen;
travail;
5° par le demandeur visé à l’article 2, § 5, des attestations délivrées 5° door de in artikel 2, § 5, bedoelde aanvrager : attesten afgeleverd
par l’autorité compétente de l’Etat membre de l’Espace économique door de bevoegde overheid van de lidstaat van de Europese Economi-
européen ou de l’Etat dont les entreprises doivent, conformément à un sche Ruimte of van een staat waarvan de ondernemingen ingevolge een
accord international, être traitées en Belgique de la même façon que les internationaal akkoord in België op dezelfde manier moeten worden
entreprises belges dans lequel il est établi et certifiant qu’il n’est pas behandeld als de Belgische ondernemingen, waar hij gevestigd is en
redevable d’arriérés d’impôts ou de cotisations sociales dans cet Etat waaruit blijkt dat hij in die lidstaat geen achterstallige belastingen of
membre; sociale bijdragen verschuldigd is;
6° par les entreprises d’économie sociale agréées : la preuve de leur 6° door erkende sociale economie-ondernemingen : het bewijs van
agrément par les instances compétentes; hun erkenning door de bevoegde instanties;
```

### royal-decree-2007-12-27-gazette p-b04df1aafecf56af98f92134 (cited by lk-ff882596-407a-477e-9f85-2c5ba683ca3f)

```text
7° par le demandeur visé à l’article 2, § 5, qui ne dispose pas d’un 7° door de in artikel 2, § 5, vermelde aanvrager die niet beschikt over
numéro d’entreprise attribué par la Banque-Carrefour des Entreprises een identificatienummer toegekend door de Kruispuntbank van Onder-
qui est activé comme numéro d’identification à la taxe sur la valeur nemingen dat als inschrijvingsnummer inzake de belasting over de
ajoutée : une attestation d’assujettissement à la taxe sur la valeur toegevoegde waarde is geactiveerd : een attest afgeleverd door de
ajoutée délivrée par l’administration fiscale de l’Etat membre de fiscale administratie van de lidstaat van de Europese Economische
l’Espace économique européen ou de l’Etat dont les entreprises doivent, Ruimte of van een staat waarvan de ondernemingen ingevolge een
conformément à un accord international, être traitées en Belgique de la internationaal akkoord in België op dezelfde manier moeten worden
même façon que les entreprises belges dans lequel il est établi et behandeld als de Belgische ondernemingen, waar hij is gevestigd,
reprenant son numéro d’identification à cette taxe; waaruit blijkt dat hij de hoedanigheid van belastingplichtige inzake de
66280 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
belastingoverdetoegevoegdewaardebezitenwaaropzijninschrijvingsnum-
mer inzake die belasting voorkomt;
8° par les agences d’intérim construction agréées : la preuve de leur 8° door de uitzendkantoren erkend voor activiteiten in de bouwsec-
agrément par les instances compétentes. tor : het bewijs van hun erkenning door de bevoegde instanties.
Le cas échéant, le guichet d’entreprises réclame au demandeur les In voorkomend geval vraagt het ondernemingsloket aan de aanvra-
pièces manquantes ou celles pour lesquelles aucune information utile ger de ontbrekende stukken of de stukken waarvoor geen enkele
ne figure dans la Banque-Carrefour des Entreprises ou d’autres bases de nuttige informatie beschikbaar is in de Kruispuntbank van Onderne-
données de services publics accessibles pour ce guichet. mingen of in enige andere voor het loket toegankelijke gegevensbank
van openbare diensten.
Le guichet d’entreprises fixe le délai endéans lequel les pièces Het ondernemingsloket bepaalt de termijn binnen dewelke de
```

### royal-decree-2007-12-27-gazette p-8eac12a61656e65e57edb4c5 (cited by lk-ff882596-407a-477e-9f85-2c5ba683ca3f)

```text
doivent être produites. stukken moeten worden voorgelegd.
```

### royal-decree-2007-12-27-gazette p-4c9f2d89aa0822ffe7376690 (context by lk-ff882596-407a-477e-9f85-2c5ba683ca3f)

```text
§ 5. Le demandeur qui n’a pas en Belgique son domicile, son siège § 5. De aanvrager die zijn woonplaats, zijn maatschappelijke zetel,
social, son principal établissement ou son siège de direction ou zijn voornaamste inrichting of zijn zetel van bestuur of beheer niet in
d’administration, doit élire domicile en Belgique pour autant qu’il n’ait België heeft, moet in België woonplaats kiezen voorzover hij geen
pas mandaté un guichet d’entreprises visé à l’article 2, 7°, de la loi du mandaat heeft verleend aan een ondernemingsloket als bedoeld in
16 janvier 2003 portant création d’une Banque-Carrefour des Entrepri- artikel 2, 7°, van de wet van 16 januari 2003 tot oprichting van een
ses, modernisation du registre de commerce, création de guichets- Kruispuntbank van Ondernemingen, tot modernisering van het han-
entreprises agréés et portant diverses dispositions, pour répondre aux delsregister, tot oprichting van erkende ondernemingsloketten en
formalités administratives imposées par le présent arrêté concernant houdende diverse bepalingen, om in te staan voor het vervullen van
l’enregistrement comme entrepreneur sans préjudice des dispositions alle door dit besluit opgelegde administratieve formaliteiten met
de la loi du 5 mars 2002 transposant la Directive 96/71 du Parlement betrekking tot de registratie als aannemer, onverminderd de bepalingen
européen et du Conseil du 16 décembre 1996 concernant le détache- van de wet van 5 maart 2002 tot omzetting van de Richtlijn 96/71/EG
ment de travailleurs effectué dans le cadre d’une prestation de services van het Europees Parlement en de Raad van 16 december 1996
et instaurant un régime simplifié pour la tenue de documents sociaux betreffende de terbeschikkingstelling van werknemers met het oog op
par les entreprises qui détachent des travailleurs en Belgique. het verrichten van diensten, en tot invoering van een vereenvoudigd
stelsel betreffende het bijhouden van sociale documenten door onder-
nemingen die in België werknemers ter beschikking stellen.
Section 2. — Demande d’enregistrement Afdeling 2. — Aanvraag tot registratie
er
```

### royal-decree-2007-12-27-gazette p-1970196a4b92568123f0d381 (cited by lk-ff882596-407a-477e-9f85-2c5ba683ca3f)

```text
Art. 3. § 1 . Pour être enregistré comme entrepreneur, une demande Art. 3. § 1. Om als aannemer te worden geregistreerd, moet door een
doit être introduite par un guichet d’entreprises visé à l’article 2, 7°, ondernemingsloket als bedoeld in artikel 2, 7°, van de wet van
de la loi du 16 janvier 2003 portant création d’une Banque-Carrefour 16 januari 2003 tot oprichting van een Kruispuntbank van Onderne-
des Entreprises, modernisation du registre de commerce, création de mingen, tot modernisering van het handelsregister, tot oprichting van
guichets-entreprises agréés et portant diverses dispositions, par le biais erkende ondernemingsloketten en houdende diverse bepalingen,
de la plate-forme automatisée centrale, auprès d’une commission via het centraal informaticaplatform een aanvraag worden ingediend
d’enregistrement visée à la section 5 ci-après et selon la distinction visée bij een in afdeling 5 hierna bedoelde registratiecommissie volgens het
au § 2. in § 2 vermelde onderscheid.
```

### royal-decree-2007-12-27-gazette p-b4b412cdf72881d38420fedd (context by lk-ff882596-407a-477e-9f85-2c5ba683ca3f)

```text
§ 2. La demande d’enregistrement est adressée au président de la § 2. De aanvraag tot registratie wordt gericht tot de voorzitter van de
commission dans le ressort de laquelle : commissie van het gebied waar :
- le demandeur a son domicile, s’il s’agit d’une personne physique; - de aanvrager zijn woonplaats heeft, wanneer het een natuurlijk
persoon betreft;
- le demandeur a son siège social, s’il s’agit d’une personne morale; - de aanvrager zijn maatschappelijke zetel heeft, wanneer het een
rechtspersoon betreft;
- le demandeur a son principal établissement, s’il s’agit d’une société - de aanvrager zijn voornaamste inrichting heeft, wanneer het een
momentanée ou d’une société interne; tijdelijke handelsvennootschap of een stille handelsvennootschap betreft;
- un des associés a son domicile ou son siège social, s’il s’agit d’une - één van de vennoten zijn woonplaats of maatschappelijke zetel
société de droit commun. heeft, wanneer het een maatschap betreft.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66279
En ce qui concerne le demandeur visé à l’article 2, § 5, la demande Wat de in artikel 2, § 5, bedoelde aanvrager betreft, moet de aanvraag
doit être adressée au président de la commission d’enregistrement worden gericht tot de voorzitter van de centrale registratiecommissie.
centrale.
```

### royal-decree-2007-12-27-gazette p-a2c384e0d588b4b090f12f96 (cited by lk-ff882596-407a-477e-9f85-2c5ba683ca3f)

```text
§ 2. Lorsque le document exigé au § 1er, 1°, b, ou 2°, d et e, n’est pas § 2. Wanneer het overeenkomstig § 1, 1°, b, of 2°, d en e, gevraagde
délivré dans l’Etat membre ou l’Etat concerné, il peut être remplacé par document niet wordt uitgereikt in de betrokken lidstaat of Staat, kan
une déclaration sous serment ou par une déclaration solennelle faite het worden vervangen door een verklaring onder eed of een plechtige
par l’intéressé devant une autorité judiciaire ou administrative, un verklaring van de betrokkene vóór een gerechtelijke of overheidsinstan-
notaire ou un organisme professionnel qualifié de cet Etat membre ou tie, een notaris of een bevoegde beroepsorganisatie van die lidstaat of
Etat. Staat.
Section 3. — Devoirs de communication Afdeling 3. — Mededelingsplicht van de geregistreerde aannemers
incombant aux entrepreneurs enregistrés
```

### royal-decree-2007-12-27-gazette p-36f7e321922ce8b07ca271f3 (context by lk-ff882596-407a-477e-9f85-2c5ba683ca3f)

```text
Art. 6. § 1er. Pour autant que ces données ne soient pas déjà reprises Art. 6. § 1. Voorzover de hierna vermelde inlichtingen niet reeds zijn
dans la Banque-Carrefour des Entreprises ou d’autres bases de données opgenomen in de Kruispuntbank van Ondernemingen of in enige
de services publics accessibles pour les commissions d’enregistrement, andere voor de registratiecommissies toegankelijke gegevensbank van
tout entrepreneur enregistré est tenu de communiquer, dans les openbare diensten, is de geregistreerde aannemer verplicht de provin-
quinze jours, les données suivantes à la commission d’enregistrement ciale registratiecommissie van het gebied waar, al naargelang het geval,
dans le ressort de laquelle il a, selon le cas, son domicile, son siège social zijn woonplaats, zijn maatschappelijke zetel of zijn voornaamste
ou son principal établissement, ou à la commission d’enregistrement inrichting gelegen is, of de centrale registratiecommissie, binnen vijftien
centrale : dagen kennis te geven van de volgende inlichtingen :
1° le transfert de son domicile, de son siège social, de son principal 1° de wijziging van zijn woonplaats, zijn maatschappelijke zetel of
établissement, le transfert du domicile ou du siège social d’un des zijn voornaamste inrichting, de verplaatsing van zijn voornaamste
associés lorsqu’il s’agit d’une société de droit commun, ou la modifi- inrichting, de wijziging van de woonplaats of de maatschappelijke zetel
cation de l’adresse de son élection de domicile en Belgique conformé- van een vennoot, wat een maatschap betreft, of de wijziging van het
ment l’article 2, § 5; adres waar hij, overeenkomstig artikel 2, § 5, in België woonplaats heeft
gekozen;
2° la modification de la dénomination sous laquelle il exerce ses 2° de wijziging in de benaming waaronder hij zijn werkzaamheden
activités; verricht;
3° la cessation totale ou partielle de ses activités; 3° de gehele of gedeeltelijke stopzetting van zijn werkzaamheden;
4° s’il s’agit d’une personne morale, le transfert du pouvoir effectif de 4° ingeval het om een rechtspersoon gaat, de overdracht van de
gérer l’entreprise en d’autres mains; werkelijke bestuursbevoegdheid van de onderneming in andere han-
den;
```

