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
  "seconds": 10.0,
  "detail": "run by the remote factory executor at de9231dbdf0260bed10435ca1b1c6ae1a1c9d3c1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at de9231dbdf0260bed10435ca1b1c6ae1a1c9d3c1"
 }
]
```

## lk-03c0d229-8028-4ecc-8fed-83acfc4b1190

- inputSha256: `6d40d671fd01043fa4413cafe67cdd60d96f9b1c75e0243389b899d428affaff`
- dependencyDigests: `{}`
- passages: joint-subcommittees-royal-decree-1985-03-13/p-bb3918a86ed5971323250df1 (context), joint-subcommittees-royal-decree-1985-03-13/p-9972530511d59e4ff1b0966e (cited), joint-subcommittees-royal-decree-1985-03-13/p-8965a4b8e62645e9a98440ca (context), joint-subcommittees-royal-decree-1985-03-13/p-e367f87c55232d5dc054bf74 (context), joint-subcommittees-royal-decree-1985-03-13/p-ce33cd4db86655bbf47faecd (cited), joint-subcommittees-royal-decree-1985-03-13/p-2021504232c8b42fe26d2d76 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-03c0d229-8028-4ecc-8fed-83acfc4b1190","kind":"definition","title":"Joint sub-committee for electricians (installation and distribution): manual workers of electrical installation firms not under PC 111 or PC 124","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"bevoegd voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers."},{"id":"e2","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, het Paritair Comité voor het bouwbedrijf, het Paritair Comité voor het garagebedrijf, het Paritair Comité voor de warenhuizen of het Paritair Comité voor de grote kleinhandelszaken"},{"id":"e3","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"a) de uitsluitende of hoofdzakelijke uitvoering van elektrische en elektronische montage- en installatiewerken, ook op voertuigen en schepen, met huishoudelijke, commerciële, industriële of wetenschappelijke bestemming in de volgende voornaamste gebieden : verlichting, drijfkracht, verwarming, produktiematerieel, overbrenging en omvorming van stroom op lage, hoge en zeer hoge spanning, telefonie en signalisatie, explosiemotoren, radio, zwakstroom, telefonie en telegrafie;"},{"id":"e4","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"d) het plaatsen en/of het herstellen van geluids-, beeld-, signalisatie- en belichtingsinstallaties;"},{"id":"e5","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"e) de installatie van veiligheidsapparaten."},{"id":"e6","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-ce33cd4db86655bbf47faecd","quote":"Inwerkingtreding : 26 april 1985"},{"id":"e7","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"c) de radio- en teledistributie;"},{"id":"e8","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"b) de groothandel (met inbegrip van de import-export) of kleinhandel in elektrische en elektronische toestellen, zelfs indien zij die toestellen bewerken, afwerken, onderhouden, herstellen of plaatsen, uitgezonderd deze toestellen welke specifiek bestemd zijn voor al dan niet gemotoriseerde wegvoertuigen, de elektrische en de elektronische kantoormachines;"},{"id":"e9","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit."}],"actor":{"text":"Joint Sub-committee for electricians: installation and distribution (Paritair Subcomité voor de elektriciens : installatie en distributie).","evidenceIds":["e1"]},"action":{"text":"Is competent for manual workers and their employers in undertakings that mainly carry out, exclusively or mainly, electrical and electronic assembly and installation work (lighting, power, heating, current transmission at low to very high voltage, telephony, signalling and others), wholesale or retail of electrical and electronic appliances (except those specifically for road vehicles and electrical or electronic office machines), radio and cable distribution, fitting or repair of sound, image, signalling and lighting installations, and installation of security devices.","evidenceIds":["e1","e3","e4","e5","e7","e8"]},"exceptions":[{"text":"Excluded: undertakings under the joint committees for metal, machine and electrical construction, construction, garages, department stores or large retail; and undertakings assimilated to undertakings carrying out only logistics for third parties, unless those activities are an inseparable part of a trading activity.","evidenceIds":["e2","e9"]}],"timing":[{"text":"Decree in force 26 April 1985.","evidenceIds":["e6"]}],"limitations":["Research package rq-10b7fb97448270846311042ef37c0929; reading of the royal decree of 13 March 1985 setting up joint sub-committees for sectors related to metal, machine and electrical construction (Gazette 16 April 1985, numac 1985012194), Justel consolidated text updated to 13 December 2012.","Archived metadata: entry into force 26 April 1985; latest amendment shown in force 23 December 2012. Later changes not verified; current applicability is unverified. Sub-committee numbers (such as 149.01) do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","Change 2026-12-10: e2 now quotes the whole list of excluded joint committees, e3 the whole of point a), and e8 (point b, wholesale and retail) and e9 (the logistics exclusion, inserted by the royal decree of 24 October 2012, in force 23 December 2012) were added; the exclusion text now states the exception for logistics that is an inseparable part of trade.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from joint-subcommittees-royal-decree-1985-03-13 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."]}
```

## lk-1673d337-3395-40c6-9cfb-76b3098aa811

- inputSha256: `2f898a403b171ad3a33b72c79a4595a5960276df40bb14652ef51d16444df51b`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-b7ee548cc312a08296f8ac7e (context), annual-holidays-royal-decree-1967/p-774c94e04414badb26e18144 (cited), annual-holidays-royal-decree-1967/p-bd9b0845db93614fff882821 (cited), annual-holidays-royal-decree-1967/p-4eb1c4824bccd0468c942afe (context), social-security-principles-act-1981/p-d48fdc9b893a024b32ece90c (context), social-security-principles-act-1981/p-98d4334e48577c8559e3f01d (cited), social-security-principles-act-1981/p-60fb0cad2dc58da9692e1136 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1673d337-3395-40c6-9cfb-76b3098aa811","kind":"obligation","title":"Royal decree 30 March 1967 art. 46, § 2: holiday certificate the employer gives a white-collar worker who is called up for military service, starts a full career break or time credit, or whose contract ends, and its required contents","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"In de in § 1 bedoelde gevallen overhandigt de werkgever aan de bediende of aan de leerling-bediende voor elk dezer vakantiedienstjaren een attest, met vermelding van :"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"de periode gedurende welke de bediende of de leerling-bediende bij hem in dienst was en eventueel de gelijkgestelde periode;"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"de brutobedragen van het uitgekeerde enkel en dubbel vakantiegeld en, in voorkomend geval de periodes waarop deze bedragen betrekking hebben;"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"in voorkomend geval het aantal vakantiedagen die door de bediende reeds werden opgenomen en het regime waarin hij deze vakantiedagen heeft opgenomen."},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"het aantal overgedragen vakantiedagen krachtens artikel 64, 1°/1;"},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"het gedeelte van het vakantiegeld dat overeenkomt met het normale loon van de vakantiedagen is een voorafbetaling voor bij een andere werkgever op te nemen vakantie."},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"dient het attest met betrekking tot de jaarlijkse vakantie slechts afgeleverd bij het einde van het vakantiedienstjaar"},{"id":"e8","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"de overeengekomen arbeidsduur en, in voorkomend geval zowel de wijziging(en), zoals bedoeld in § 3;"},{"id":"e9","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"de bijdragen betaald door de werkgever op de aangegeven bedragen in toepassing van artikel 23bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers;"},{"id":"e10","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"de brutobedragen van het uitbetaald aanvullend vakantiegeld;"},{"id":"e11","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"het aantal dagen aanvullende vakantie reeds opgenomen door de bediende en het arbeidsstelsel waarin deze vakantiedagen werden opgenomen;"},{"id":"e12","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"Het enkel vertrekvakantiegeld betaald aan de bediende moet aangegeven worden zowel door de werkgever die het betaalt alsook door de werkgever die de bediende tewerkstelt op het ogenblik van de opname van alle of een gedeelte van de vakantiedagen gedekt door het vertrekvakantiegeld"},{"id":"e13","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"Wanneer een bediende of de leerling-bediende onder de wapens geroepen wordt of wanneer de beroepsloopbaanonderbreking zoals bepaald bij artikel 100 van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt, of wanneer een periode van tijdskrediet"},{"id":"e14","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"of wanneer zijn contract een einde neemt, betaalt zijn werkgever hem, bij zijn vertrek, 15,34 pct."},{"id":"e15","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen."},{"id":"e16","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken."},{"id":"e17","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag."}],"actor":{"text":"The employer of a white-collar worker or white-collar apprentice in the four cases of § 1: the worker is called up for military service, starts a career break under art. 100 of the Act of 22 January 1985, starts a period of time credit under art. 3, § 1, 1°, of collective agreement no. 77bis, or the contract ends. In the career-break and time-credit cases the contract does not have to end.","evidenceIds":["e1","e13","e14"]},"action":{"text":"Hands over a holiday certificate for each holiday service year concerned.","evidenceIds":["e1"]},"conditions":[{"text":"The certificate states: (1°) the period of employment and any assimilated period; (2°) the agreed working time and any changes; (3°) the gross single and double holiday pay paid and, where applicable, the periods they relate to; (4°) the contributions the employer paid on those amounts under art. 23bis of the Act of 29 June 1981; (5°) where applicable, the holiday days already taken and the regime in which they were taken; (6°) the gross supplementary holiday pay paid; (7°) the supplementary holiday days already taken and the working regime in which they were taken; (8°) the number of days carried over under art. 64, 1°/1; and (9°) that the part of the holiday pay equal to normal pay is a prepayment for holiday to be taken with another employer.","evidenceIds":["e2","e8","e3","e9","e4","e10","e11","e5","e6"]},{"text":"Item 9° also sets how the next employer uses the certificate: it pays the days taken on the basis of the certificate with a flat deduction of 90% of the gross daily wage for the month in which they are taken; in December of the holiday year, or at the earliest at the end of the contract, it corrects differences in single holiday pay; and it tells the worker the amount withheld or paid out through the payslip.","evidenceIds":["e15","e16","e17"]},{"text":"Why the certificate matters: under art. 23bis, § 3, of the Act of 29 June 1981 the single departure holiday pay must be declared both by the employer that pays it and by the employer that employs the white-collar worker when the holiday days it covers are taken; the certificate's day counts and amounts let the new employer do so (reading; art. 23bis does not name the certificate).","evidenceIds":["e12","e6"]}],"exceptions":[{"text":"For an agency (interim) white-collar worker, the certificate is delivered only at the end of the holiday service year, or at the end of the last agency assignment if earlier.","evidenceIds":["e7"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Title III concerns white-collar workers (bedienden), e.g. office or site-management staff of a construction company; it does not govern manual construction workers, whose holiday pay comes from the holiday funds.","For Flie, a departing worker's holiday days taken (from approved holiday requests) are an input to this certificate prepared by payroll; Flie itself does not issue it (product inference).","Follow-up 2026-12-10: art. 23bis of the Act of 29 June 1981 (social-security-principles-act-1981, Justel text updated to 1 June 2026) was read; § 3 explains the double declaration of single departure holiday pay that the certificate supports. The certificate's contents still rest on the royal decree of 30 March 1967 as updated to 18 October 2023; a later change was not checked.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from annual-holidays-royal-decree-1967 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the four cases of § 1 are named, the list of contents is complete and quotations run to the end of the phrase."]}
```

## lk-37729e04-d652-4635-9d60-c67f5b99ee87

- inputSha256: `3338f1d6cadbec55d588a55a31723d76e7c3c58a1c016bb9d810c763b7f84f4d`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-travel-costs/p-9c0feb78f18b845b6f432a69 (context), pc124-cao-2014-06-12-travel-costs/p-bec3c5dc9ce277027d7cfd9f (cited), pc124-cao-2014-06-12-travel-costs/p-b1a9757e52a3e8c61431a4ed (cited), pc124-cao-2014-06-12-travel-costs/p-c31e6888f673350d891241db (cited), pc124-cao-2014-06-12-travel-costs/p-f91e917284f34772f988015d (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (cited), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3c723f2d0ab71b83977b92d4 (cited), pc124-cao-2019-09-30-travel/p-1e70e0e4e2753fab4c9855d0 (cited), pc124-cao-2019-09-30-travel/p-d7fa09f1af2612c418597140 (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-82f062b942a2ee055a68b900 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-36155f2ea8f1a982378f3444 (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-25408edea8ff105577f955e5 (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-47e28ac1dd737b6defdb2df2 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-16f7f6eeb8ab2ca0a992744a (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-dd572bba56aa298adc8336a8 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-1fe001d779309b2ab134adfd (context), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (cited), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2016-02-11-travel-baremas/p-bc54708bb6529720269343e3 (context), pc124-cao-2016-02-11-travel-baremas/p-2a03dae56bd7061af2337cd9 (cited), pc124-cao-2016-02-11-travel-baremas/p-86d305abe093f1e32819176b (context), pc124-cao-2016-02-11-travel-baremas/p-e24172c63dd45c4a7977409e (context), pc124-cao-2016-02-11-travel-baremas/p-8d994aa9657e5de7c9726964 (cited), pc124-cao-2016-02-11-travel-baremas/p-92c5224ff56643e9da7c8f5c (context), pc124-cao-2016-02-11-travel-baremas/p-9b9e9ab7b1f1726c8ca23618 (cited), pc124-cao-2016-02-11-travel-baremas/p-d75b395b1f6d6ae1e89a6564 (cited), pc124-cao-2016-02-11-travel-baremas/p-485696c976d3466102fc50ab (context), pc124-travel-cao-binding-2015-04-10/p-35eb8cbe9a74438b62dc567b (context), pc124-travel-cao-binding-2015-04-10/p-14e191b543b3daaed826bb53 (cited), pc124-travel-cao-binding-2015-04-10/p-23058a67c2b04ad83fecbe2f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-37729e04-d652-4635-9d60-c67f5b99ee87","kind":"financial","title":"PC 124 mobility allowance 2014-2019: due from 10 km per day; train EUR 0.0870/km; distance bands EUR 0.0516-0.0723/km; driver EUR 0.1316/km (kept until 30 April 2020); not for cyclists, who received a bicycle allowance instead","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"Artikel 5. Voor zover de werkelijke totale afstand die Article 5. Pour autant que la distance totale réelle"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"per dag wordt afgelegd minstens 10 km bedraagt, is parcourue par jour est d'au moins 10 km, l'indemnité"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"aan € 0,0870 vermenigvuldigd met het aantal € 0,0870 multiplié par le nombre de kilomètres men-"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"door het basisbedrag te vermenigvuldigen met het parcourus."},{"id":"e5","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-b1a9757e52a3e8c61431a4ed","quote":"0 tot 59 km € 0,0516 0 à 59 km € 0,0516"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-b1a9757e52a3e8c61431a4ed","quote":"260 km en meer € 0,0723 260 km et plus € 0,0723"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-b1a9757e52a3e8c61431a4ed","quote":"forfaitaire. Celle-ci est égale à € 0,1316 par kilomètre"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-b1a9757e52a3e8c61431a4ed","quote":"vanaf de eerste kilometer. Bestaande défraiements de frais existants, au moins équiva-"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-b1a9757e52a3e8c61431a4ed","quote":"L'ouvrier qui conduit du personnel jusqu'au et du lieu"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c31e6888f673350d891241db","quote":"Indien de reistijd per rit de 2 uur overschrijdt, zijn er Si, par déplacement, le temps de parcours dépasse"},{"id":"e11","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c31e6888f673350d891241db","quote":"l'indemnité de mobilité \"chauffeur\" pour le trajet"},{"id":"e12","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c31e6888f673350d891241db","quote":"De bestuurder die geen personeel vervoert ontvangt Le chauffeur qui ne conduit pas de personnel reçoit"},{"id":"e13","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-5324fda7d3e7536fdc511653","quote":"§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail"},{"id":"e14","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre"},{"id":"e15","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3c723f2d0ab71b83977b92d4","quote":"§4. In afwijking van §1 heeft de bepaling van artikel §4. Par dérogation au 1er alinéa, la disposition de"},{"id":"e16","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3c723f2d0ab71b83977b92d4","quote":"5, §5, slechts uitwerking op het ogenblik van de l'article 5, § 5, ne prend effet qu'à l'entrée en"},{"id":"e17","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3c723f2d0ab71b83977b92d4","quote":"zekerheid der arbeiders, minimaal wordt verhoogd les dispositions suivantes restent d'application:"},{"id":"e18","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1e70e0e4e2753fab4c9855d0","quote":"0,1316 per werkelijk afgelegde kilometer"},{"id":"e19","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-d7fa09f1af2612c418597140","quote":"overschrijdt, zijn er twee chauffeurs."},{"id":"e20","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-36155f2ea8f1a982378f3444","quote":"worden de woorden \"0,1316 euro\" vervangen door de woorden \"0,1579 euro\"."},{"id":"e21","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-16f7f6eeb8ab2ca0a992744a","quote":"Publicatie: 6 april 2020"},{"id":"e22","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-25408edea8ff105577f955e5","quote":"Art. 2. Dit besluit treedt in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van tien dagen die ingaat de dag na de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e23","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-16f7f6eeb8ab2ca0a992744a","quote":"Inwerkingtreding : 1 mei 2020"},{"id":"e24","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-4746db85f08f33c27ef4746f","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e25","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e28","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-2a03dae56bd7061af2337cd9","quote":"280 106,80 20,2440 36,8480 320 108,90 23,1360 42,1120"},{"id":"e29","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-8d994aa9657e5de7c9726964","quote":"Artikel 2. Deze cao heeft tot doel de cao van 12 juni Article 2. La présente CCT a pour but de modifier la"},{"id":"e30","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-9b9e9ab7b1f1726c8ca23618","quote":"2016. De barema's A en B geldig vanaf 1 februari 1er février 2016. Les barèmes A et B valables à partir"},{"id":"e31","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-d75b395b1f6d6ae1e89a6564","quote":"Artikel 5. Deze cao treedt in werking op 1 februari Article 5. La présente CCT entre en vigueur le"},{"id":"e32","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"Art. 6. Le travailleur qui se déplace à vélo reçoit une indemnité de Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een"},{"id":"e33","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"fietsvergoeding in plaats van de terugbetaling van de reiskosten en de"},{"id":"e34","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze"},{"id":"e35","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"De fietsvergoeding bedraagt 0,22 EUR\nà bicyclette s’élève à 0,22 EUR par kilomètre effectivement parcouru. per werkelijk afgelegde kilometer."}],"actor":{"text":"PC 124 blue-collar workers whose actual total daily travel distance is at least 10 km.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (1 July 2014 - 30 November 2019; the driver allowance and its accompanying rules until 30 April 2020, see timing): the mobility allowance is due for all kilometres actually travelled: for train users EUR 0.0870 times the kilometres on the rail card; for other means a base amount per km by total daily distance band (EUR 0.0516 for 0-59 km up to EUR 0.0723 for 260 km and more) times all kilometres; a worker driving staff outside working hours in an employer vehicle receives a corrected allowance of EUR 0.1316 per km from the first km for the whole trip, including the part driven alone; a driver not carrying staff receives the passenger allowance.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e11","e12"]},"conditions":[{"text":"Total actual daily distance of at least 10 km (driver rate: from the first km).","evidenceIds":["e2","e7","e8"]}],"exceptions":[{"text":"A worker who travels by bicycle received, instead of the reimbursement of travel costs (art. 4) and the mobility allowance (art. 5), a bicycle allowance of EUR 0.22 per kilometre actually travelled (art. 6), under the same agreement and for the same period (1 July 2014 to 30 November 2019).","evidenceIds":["e32","e33","e34","e35","e13","e14"]},{"text":"Existing at least equivalent expense arrangements for drivers remain applicable.","evidenceIds":["e8"]}],"timing":[{"text":"The train and distance-band amounts and the 10 km threshold applied from 1 July 2014 until the agreement was replaced from 1 December 2019.","evidenceIds":["e13","e14"]},{"text":"Driver allowance: by way of derogation from the start of the replacing agreement of 30 September 2019 on 1 December 2019, its art. 12 §4 gives the new driver rate of its art. 5 §5 (EUR 0.1579) effect only when the royal decree raising the mobility-allowance ceiling of the royal decree of 28 November 1969 to at least EUR 0.1579 enters into force, and until then keeps in force the corrected allowance of EUR 0.1316 per km actually travelled from the first km for a worker driving staff outside working hours in an employer vehicle, existing at least equivalent arrangements, two drivers above 2 hours per trip and the driver allowance for the whole trip. The royal decree of 26 March 2020 (Art. 1) replaced '0,1316 euro' by '0,1579 euro' in art. 19 of the royal decree of 28 November 1969; published in the Belgian Official Gazette on 6 April 2020, it entered into force on the first day of the month following ten days after publication (Art. 2), 1 May 2020. So EUR 0.1316 applied to drivers until 30 April 2020, while the passenger bands changed on 1 December 2019.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e22","e23"]},{"text":"Binding force: the agreement of 12 June 2014 on travel costs (123377/CO/124) was made generally binding by the royal decree of 10 April 2015 (Art. 1), published in the Belgian Official Gazette of 6 May 2015. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement started on 1 July 2014, less than a year before 6 May 2015, so it bound all PC 124 employers and blue-collar workers from 1 July 2014.","evidenceIds":["e24","e25","e26","e27"]}],"quantities":[{"text":"Train EUR 0.0870/km; bands EUR 0.0516-0.0723/km; driver EUR 0.1316/km; two drivers required if a trip exceeds 2 hours.","evidenceIds":["e3","e5","e6","e7","e10"]},{"text":"Scale B annexed to the amending agreement of 11 February 2016 (valid from 1 February 2016) keeps these per-km mobility amounts, e.g. 280 km a day: passenger EUR 20.2440 (= 280 x 0.0723), driver EUR 36.8480 (= 280 x 0.1316).","evidenceIds":["e28","e30","e31","e29"]}],"limitations":["Research package rq-f9f38321b9358ee80066568d5846632c. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on travel-cost contributions (123377/CO/124), in force 1 July 2014 for an indefinite period, replacing chapter 15 of the 13 October 2011 agreement. HISTORICAL: it was replaced by the PC 124 travel-cost CAO of 30 September 2019 from 1 December 2019 (archived pc124-cao-2019-09-30-travel, Art. 12), and later travel agreements (2023, 2026) are archived; current rules must be taken from those instruments, not from this one. The 2014 agreement was made generally binding by the royal decree of 10 April 2015 archived as pc124-travel-cao-binding-2015-04-10 (Belgian Official Gazette of 6 May 2015; Art. 1 read), with effect from 1 July 2014 under art. 32 of the Act of 5 December 1968 (see timing); the replacing agreement of 30 September 2019 was made generally binding by the royal decree of 6 September 2020 archived as pc124-travel-cao-2019-binding-2020-09-06 (Belgian Official Gazette of 7 October 2020).","It was amended by the PC 124 agreement of 11 February 2016 (132620/CO/124, archived as pc124-cao-2016-02-11-travel-baremas, in force 1 February 2016, Art. 5), which replaced art. 3, second paragraph (route planner Google Maps instead of Mappy from 1 February 2016, Art. 3) and annexed new scales A and B adapted to the rail tariffs of 1 February 2016 (Art. 4). Its annexed scale B keeps the art. 5 per-km mobility amounts (see quantities); other index or rail-tariff scale documents of 2014-2019 are not archived and were not checked. The continuation of EUR 0.1316 for drivers under art. 12 §4 of the 2019 agreement is also recorded in lk-4c0758e1-a6d5-407f-b86e-24cff272902b, and the driver rate of EUR 0.1579 in force since 1 May 2020 in lk-5c6e3d64-05e7-47b7-a494-1af97f74784c and lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778. Proposition lk-626f9514-9255-4ffa-bcc1-726b7479ea6b covers art. 5 §4 (a worker travelling alone in a company vehicle), not the driver carrying staff.","LR5 improvement 2026-12-11: the end of the EUR 0.1316 driver allowance corrected from 30 November 2019 to 30 April 2020 (art. 12 §4 of the 2019 travel agreement and the royal decree of 26 March 2020, in force 1 May 2020), with title, action and a timing entry; the wrong pointer to lk-626f9514 for driver amounts replaced; the binding royal decree of 10 April 2015 (effect 1 July 2014) cited instead of the stale 'not archived' sentence; the amendment of 11 February 2016 and its unchanged per-km amounts added.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the bicycle allowance of art. 6, which took the place of this allowance, was added as an exception."]}
```

## lk-40f2c2a3-e1df-4b4b-9828-8d8350c9f022

- inputSha256: `f8afdb5d8a922b773657557d584540f67a3add65236a3e998fb482efc60135a7`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1978-07-05/p-13e62444c095453b7a842f99 (context), joint-committees-royal-decree-1978-07-05/p-64d886f52bb30a8074e1d8a5 (cited), joint-committees-royal-decree-1978-07-05/p-7ff9f68555b0c56ba9b7fc67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-40f2c2a3-e1df-4b4b-9828-8d8350c9f022","kind":"threshold","title":"Royal decree of 5 July 1978, art. 2: the joint committees for metal, machine and electrical construction, for the chemical industry, and for the white-collar staff of both industries each have twenty-two full and twenty-two substitute members","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-64d886f52bb30a8074e1d8a5","quote":"Het aantal leden van de hierna opgesomde paritaire comités wordt als volgt vastgesteld :"},{"id":"e2","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-64d886f52bb30a8074e1d8a5","quote":"1. [1 Het Paritair Comité voor de metaal-, machine- en elektrische bouw bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden.]1"},{"id":"e3","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-64d886f52bb30a8074e1d8a5","quote":"2. Het Paritair Comité voor de scheikundige nijverheid bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden."},{"id":"e4","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-64d886f52bb30a8074e1d8a5","quote":"3. Het Paritair Comité voor de bedienden der metaalfabrikaten-nijverheid bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden."},{"id":"e5","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-64d886f52bb30a8074e1d8a5","quote":"4. Het Paritair Comité voor de bedienden uit de scheikundige nijverheid bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden."},{"id":"e6","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-64d886f52bb30a8074e1d8a5","quote":"(1)<KB 2005-07-04/35, art. 1, 009; Inwerkingtreding : 06-12-2005>"}],"actor":{"text":"The four joint committees set up by the royal decree of 5 July 1978.","evidenceIds":["e1"]},"action":{"text":"Each consist of twenty-two full and twenty-two substitute members.","evidenceIds":["e2","e3","e4","e5"]},"timing":[{"text":"Point 1 (metal, machine and electrical construction) was replaced by the royal decree of 4 July 2005, in force 6 December 2005.","evidenceIds":["e2","e6"]}],"quantities":[{"text":"Twenty-two full members and twenty-two substitute members per committee.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Research package rq-adbc522a470c8578829b5f68f15146aa; reading of the royal decree of 5 July 1978 setting up certain joint committees (Gazette 28 July 1978, numac 1978070501), Justel consolidated text updated to 17 March 2015.","Archived metadata: entry into force 7 August 1978; latest amendment shown in force 15 August 2014. Amendments after the archived consolidation (updated to 17 March 2015) are not verified, so current applicability is unverified. Committee numbers do not appear in the text.","This number has no effect on an employer; Flie does not use it.","Split on 23 December 2026 from lk-1cc7d8c6-2a62-42dd-9002-17da462ae31d; this record states only the number of members of four joint committees (art. 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1cc7d8c6-2a62-42dd-9002-17da462ae31d","evidenceIds":["e2"],"note":"Atomic successor: the number of members of four joint committees (art. 2)."}]}
```

## lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13

- inputSha256: `5547144d950f7b4e2f06c14ee3065b3e3335eb6003260585e45cc4d78a81c49b`
- dependencyDigests: `{}`
- passages: nar-cao-98-binding-royal-decree-2009-06-28/p-fa0dc80aa82c0bd75bc3888c (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-390c85ab44cfae2b887dd1b0 (context), nar-cao-98-binding-royal-decree-2009-06-28/p-9967b8fb2f8602d2ba767ce0 (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-0ba72f00b8fe57a147ab554b (context), nar-cao-98bis-binding-royal-decree/p-0bf548b4b8466329d4433128 (cited), nar-cao-98bis-binding-royal-decree/p-0325a09598a7521f177c334c (context), nar-cao-98bis-binding-royal-decree/p-8f064015c3def3e5ce308fdd (cited), nar-cao-98bis-binding-royal-decree/p-76449a3798067eaa40976d30 (context), nar-cao-98bis-binding-royal-decree/p-a223af9fdb541f796edc7bd8 (context), nar-cao-98bis-binding-royal-decree/p-43b41a0812ed56aa7fc19e24 (cited), nar-cao-98bis-binding-royal-decree/p-cfff90b2af1812ffddc76f8f (context), nar-cao-98ter-binding-royal-decree/p-ce91947b877ffddd96046846 (cited), nar-cao-98ter-binding-royal-decree/p-ec5467d87fb32be996214afe (context), nar-cao-98ter-binding-royal-decree/p-7f5886f6994629f85ded33c7 (cited), nar-cao-98ter-binding-royal-decree/p-25ccd029996920cbad3327d9 (context), nar-cao-98ter-binding-royal-decree/p-586aeeb93fece27620909009 (context), nar-cao-98ter-binding-royal-decree/p-341a923af0fd8cf608887150 (cited), nar-cao-98ter-binding-royal-decree/p-bfce02d3fb30f09c2d7c0c9d (context), nar-cao-98quater-binding-royal-decree/p-c6874a2f1c7be700e57f7ae8 (cited), nar-cao-98quater-binding-royal-decree/p-bdb071551c369ae0af1abc49 (context), nar-cao-98quater-binding-royal-decree/p-86f6fc0fa8b6b25f1ef7f817 (cited), nar-cao-98quater-binding-royal-decree/p-2c0f285dbe05bef0cf6ed745 (context), nar-cao-98quater-binding-royal-decree/p-7e3341965c1cb118b008acf1 (context), nar-cao-98quater-binding-royal-decree/p-926c821dae659c6152e6c31c (cited), nar-cao-98quater-binding-royal-decree/p-aa6783e725b8a85ec11c4a07 (context), nar-cao-98quinquies-binding-royal-decree/p-c4f1df8286b13d458fc8cfa1 (cited), nar-cao-98quinquies-binding-royal-decree/p-5c6bfb61da4b6a32d7f1ee80 (context), nar-cao-98quinquies-binding-royal-decree/p-6ba58bf9edc28d94a63e89c7 (cited), nar-cao-98quinquies-binding-royal-decree/p-099fa2cd2fb1d38ed95738e2 (context), nar-cao-98quinquies-binding-royal-decree/p-4007d099463a71e141308a51 (context), nar-cao-98quinquies-binding-royal-decree/p-78bd0146e62f2e5b7f60afc4 (cited), nar-cao-98quinquies-binding-royal-decree/p-d6e112d967411fc054a14f41 (context), nar-cao-98-6-binding-royal-decree/p-7329d59733de197a87da3b3b (cited), nar-cao-98-6-binding-royal-decree/p-30b91749a4e601443abab079 (context), nar-cao-98-6-binding-royal-decree/p-1ec87aac8db70a1702e6515d (cited), nar-cao-98-6-binding-royal-decree/p-1d78937227fd389374f7a8b5 (context), nar-cao-98-6-binding-royal-decree/p-3c817461f5d9f562cd611ce3 (context), nar-cao-98-6-binding-royal-decree/p-57fdc94e2ecd497d7a3640df (cited), nar-cao-98-6-binding-royal-decree/p-f1b03c69589d5da75389bed2 (context), nar-cao-98-7-binding-royal-decree/p-9b89e84d9261eef6c534f668 (cited), nar-cao-98-7-binding-royal-decree/p-ee7ca24a0d5aee308b5ab8db (context), nar-cao-98-7-binding-royal-decree/p-3ec08ae0a8e341f42ace8295 (cited), nar-cao-98-7-binding-royal-decree/p-4b580abee8b49c8279754b3d (context), nar-cao-98-7-binding-royal-decree/p-3a4e374f69739b707e031544 (context), nar-cao-98-7-binding-royal-decree/p-00ba43d494087481825e7e35 (cited), nar-cao-98-7-binding-royal-decree/p-8bfbfc214a0bd4724bfa31bf (context), nar-cao-98-8-binding-royal-decree/p-24a821084011ec46a41e6410 (cited), nar-cao-98-8-binding-royal-decree/p-7ba63ca8ba87eef5192a2642 (context), nar-cao-98-8-binding-royal-decree/p-8b851c0eba6efc98921ef842 (cited), nar-cao-98-8-binding-royal-decree/p-5de1a33250e2ad29345bc8f3 (context), nar-cao-98-8-binding-royal-decree/p-99b3db3348407e4c3656c3d6 (context), nar-cao-98-8-binding-royal-decree/p-3d19feb0d5ffac103379c165 (cited), nar-cao-98-8-binding-royal-decree/p-2d412b7d5ee77f640d75d2b4 (context), nar-cao-98-9-binding-royal-decree/p-640c6611ae21b30ca9d0f347 (cited), nar-cao-98-9-binding-royal-decree/p-f4dba7f3c4eb500407e70e26 (context), nar-cao-98-9-binding-royal-decree/p-38feeb012ece1c5ffd12c326 (cited), nar-cao-98-9-binding-royal-decree/p-5b58962afe2f3c8648e38d42 (context), nar-cao-98-9-binding-royal-decree/p-39801ae455d5a3d3e7970e7d (context), nar-cao-98-9-binding-royal-decree/p-2d95d8de8c154837fd79c9a9 (cited), nar-cao-98-9-binding-royal-decree/p-7db2e6487c1f6fe0fbea0f28 (context), nar-cao-98-10-binding-royal-decree/p-a72c68c258597ffc3a325072 (cited), nar-cao-98-10-binding-royal-decree/p-b3e7137ad4b7debb013d3a52 (context), nar-cao-98-10-binding-royal-decree/p-387addab5ad0f1507e32e625 (cited), nar-cao-98-10-binding-royal-decree/p-fce53c01e6a31e23dcf220e6 (context), nar-cao-98-10-binding-royal-decree/p-418fdbf0a8c6a33da728fa84 (context), nar-cao-98-10-binding-royal-decree/p-d6c885cff4c687baf82e9301 (cited), nar-cao-98-10-binding-royal-decree/p-848df57996a438754b2ac912 (context), nar-cao-98-11-binding-royal-decree/p-1440328e1fe9e65e39d44fc0 (cited), nar-cao-98-11-binding-royal-decree/p-b1498b677ceb930acab0a05f (context), nar-cao-98-11-binding-royal-decree/p-79b8ae31c4163189bd011428 (cited), nar-cao-98-11-binding-royal-decree/p-ece692ae53ccbed5feed3516 (context), nar-cao-98-11-binding-royal-decree/p-4239d03e7b615ff4bed59c27 (context), nar-cao-98-11-binding-royal-decree/p-8fd3eef2de1663bf6c6a96c0 (cited), nar-cao-98-11-binding-royal-decree/p-26d0e5390e141a63ce3e1972 (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-078bc36012699945ab3a048e (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-c8c41ec594c56cff3fc5e8f4 (cited), nar-cao-98-12-binding-royal-decree-2026-03-22/p-f1edbaaf037d1fddbc033c6c (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-cdd8aad6fcd5f27157c0497b (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-1fa3e03fc7828621cdb9f92b (cited), nar-cao-98-12-binding-royal-decree-2026-03-22/p-72626e88560c1320dd710dba (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-15d3e96dc609065281927e5f (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-ba66c865b45a030a31288ab4 (cited), nar-cao-98-12-binding-royal-decree-2026-03-22/p-3eb9b22483b791b64c14a430 (context), nar-cao-98-eco-cheques-coordinated/p-e07471d84f5cdf2657b6e287 (cited), nar-cao-98-eco-cheques-coordinated/p-2e26fec89ff4f034a7919f3b (context), nar-cao-98-eco-cheques-coordinated/p-aca41d850a24ab74d1ce55da (cited), nar-cao-98-eco-cheques-coordinated/p-3e96ce6746c054e9321c8cf1 (cited), nar-cao-98-eco-cheques-coordinated/p-87e08f1213616fdda2974ddf (context), nar-cao-98-eco-cheques-coordinated/p-639bf1442b17d71fe1f5834f (context), nar-cao-98-binding-royal-decree-2009-06-28/p-2f838152824b158e1801f9cd (context), nar-cao-98-binding-royal-decree-2009-06-28/p-7951e68d5925203bd4b7c35e (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-5195610e57855aa4aa3f4587 (context), nar-cao-98-binding-royal-decree-2009-06-28/p-b89479c0846d006c68adc35c (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-645a626208329011953d9970 (context), nar-cao-98bis-binding-royal-decree/p-e3d9287a0b6471a1e66c35aa (context), nar-cao-98bis-binding-royal-decree/p-7a34097b7b3ca0860d51fd29 (cited), nar-cao-98bis-binding-royal-decree/p-c645a61b5706043d231463a8 (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-dc6c9939733605f84981d786 (cited), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-bc2a5fac5f75e30364fa878c (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-b37ae64fa60f9d84ede1fa20 (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-cdc8f33f4240d13ce158fdce (cited), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-107d68eb2363a61a4aa2b5d0 (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-be91438f23c8d1fa263e288e (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-898ea5fba0968a5a2fc78028 (cited), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-07bbd872c96faeae45bce516 (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-1cd9d78bb596ab27043a2022 (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-af60c37b19c5bd0ac48987bc (cited), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-84d3114bca0d74baaf949805 (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-abea7509a58d40820fed0cdc (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-7f0b94d174dcc178b1b2f4a3 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13","kind":"reference","title":"National CAO no. 98 on eco-cheques: every amendment from 98bis (2010) to 98/12 (2026) was made generally binding by royal decree; entry-into-force dates and differences between the NAR coordinated text and the Gazette annexes","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-fa0dc80aa82c0bd75bc3888c","quote":"Inhoudstafel van 13 juli 2009"},{"id":"e2","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-9967b8fb2f8602d2ba767ce0","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009"},{"id":"e3","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-0bf548b4b8466329d4433128","quote":"Inhoudstafel van 8 april 2011"},{"id":"e4","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-8f064015c3def3e5ce308fdd","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010"},{"id":"e5","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-43b41a0812ed56aa7fc19e24","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011, met uitzondering van de artikelen 2 en 3, die van toepassing zijn op de ecocheques die vanaf 1 januari 2011 worden afgegeven."},{"id":"e6","sourceId":"nar-cao-98ter-binding-royal-decree","passageId":"p-ce91947b877ffddd96046846","quote":"Inhoudstafel van 12 mei 2015"},{"id":"e7","sourceId":"nar-cao-98ter-binding-royal-decree","passageId":"p-7f5886f6994629f85ded33c7","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015"},{"id":"e8","sourceId":"nar-cao-98ter-binding-royal-decree","passageId":"p-341a923af0fd8cf608887150","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juni 2015."},{"id":"e9","sourceId":"nar-cao-98quater-binding-royal-decree","passageId":"p-c6874a2f1c7be700e57f7ae8","quote":"Inhoudstafel van 2 juni 2016"},{"id":"e10","sourceId":"nar-cao-98quater-binding-royal-decree","passageId":"p-86f6fc0fa8b6b25f1ef7f817","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98 quater van 26 januari 2016"},{"id":"e11","sourceId":"nar-cao-98quater-binding-royal-decree","passageId":"p-926c821dae659c6152e6c31c","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 maart 2016."},{"id":"e12","sourceId":"nar-cao-98quinquies-binding-royal-decree","passageId":"p-c4f1df8286b13d458fc8cfa1","quote":"Inhoudstafel van 21 november 2017"},{"id":"e13","sourceId":"nar-cao-98quinquies-binding-royal-decree","passageId":"p-6ba58bf9edc28d94a63e89c7","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017"},{"id":"e14","sourceId":"nar-cao-98quinquies-binding-royal-decree","passageId":"p-78bd0146e62f2e5b7f60afc4","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juni 2017."},{"id":"e15","sourceId":"nar-cao-98-6-binding-royal-decree","passageId":"p-7329d59733de197a87da3b3b","quote":"Inhoudstafel van 10 september 2019"},{"id":"e16","sourceId":"nar-cao-98-6-binding-royal-decree","passageId":"p-1ec87aac8db70a1702e6515d","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019"},{"id":"e17","sourceId":"nar-cao-98-6-binding-royal-decree","passageId":"p-57fdc94e2ecd497d7a3640df","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2019."},{"id":"e18","sourceId":"nar-cao-98-7-binding-royal-decree","passageId":"p-9b89e84d9261eef6c534f668","quote":"Inhoudstafel van 5 mei 2021"},{"id":"e19","sourceId":"nar-cao-98-7-binding-royal-decree","passageId":"p-3ec08ae0a8e341f42ace8295","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021"},{"id":"e20","sourceId":"nar-cao-98-7-binding-royal-decree","passageId":"p-00ba43d494087481825e7e35","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 maart 2021."},{"id":"e21","sourceId":"nar-cao-98-8-binding-royal-decree","passageId":"p-24a821084011ec46a41e6410","quote":"Inhoudstafel van 4 oktober 2021"},{"id":"e22","sourceId":"nar-cao-98-8-binding-royal-decree","passageId":"p-8b851c0eba6efc98921ef842","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021"},{"id":"e23","sourceId":"nar-cao-98-8-binding-royal-decree","passageId":"p-3d19feb0d5ffac103379c165","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2021."},{"id":"e24","sourceId":"nar-cao-98-9-binding-royal-decree","passageId":"p-640c6611ae21b30ca9d0f347","quote":"Inhoudstafel van 5 mei 2022"},{"id":"e25","sourceId":"nar-cao-98-9-binding-royal-decree","passageId":"p-38feeb012ece1c5ffd12c326","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/9 van 21 december 2021"},{"id":"e26","sourceId":"nar-cao-98-9-binding-royal-decree","passageId":"p-2d95d8de8c154837fd79c9a9","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2022."},{"id":"e27","sourceId":"nar-cao-98-10-binding-royal-decree","passageId":"p-a72c68c258597ffc3a325072","quote":"Inhoudstafel van 28 juni 2023"},{"id":"e28","sourceId":"nar-cao-98-10-binding-royal-decree","passageId":"p-387addab5ad0f1507e32e625","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/10 van 24 januari 2023"},{"id":"e29","sourceId":"nar-cao-98-10-binding-royal-decree","passageId":"p-d6c885cff4c687baf82e9301","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 maart 2023."},{"id":"e30","sourceId":"nar-cao-98-11-binding-royal-decree","passageId":"p-1440328e1fe9e65e39d44fc0","quote":"Inhoudstafel van 5 november 2025"},{"id":"e31","sourceId":"nar-cao-98-11-binding-royal-decree","passageId":"p-79b8ae31c4163189bd011428","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/11 van 15 juli 2025"},{"id":"e32","sourceId":"nar-cao-98-11-binding-royal-decree","passageId":"p-8fd3eef2de1663bf6c6a96c0","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 15 juli 2025."},{"id":"e33","sourceId":"nar-cao-98-12-binding-royal-decree-2026-03-22","passageId":"p-c8c41ec594c56cff3fc5e8f4","quote":"Publicatie: 1 april 2026"},{"id":"e34","sourceId":"nar-cao-98-12-binding-royal-decree-2026-03-22","passageId":"p-1fa3e03fc7828621cdb9f92b","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026"},{"id":"e35","sourceId":"nar-cao-98-12-binding-royal-decree-2026-03-22","passageId":"p-ba66c865b45a030a31288ab4","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juni 2026."},{"id":"e36","sourceId":"nar-cao-98-eco-cheques-coordinated","passageId":"p-e07471d84f5cdf2657b6e287","quote":"NR. 98/11 VAN 15 JULI 2025"},{"id":"e37","sourceId":"nar-cao-98-eco-cheques-coordinated","passageId":"p-3e96ce6746c054e9321c8cf1","quote":"- cao nr. 98/11 : 15 juli 2025"},{"id":"e38","sourceId":"nar-cao-98-eco-cheques-coordinated","passageId":"p-aca41d850a24ab74d1ce55da","quote":"dend wordt verklaard, met uitzondering van artikel 4."},{"id":"e39","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-7951e68d5925203bd4b7c35e","quote":"Art. 6. De interprofessionele organisaties die deze overeenkomst ondertekenen, verbinden zich ertoe jaarlijks na te gaan"},{"id":"e40","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-b89479c0846d006c68adc35c","quote":"Art. 8. § 1. Voor de werknemers die in de loop van het betreffende kalenderjaar in dienst zijn getreden"},{"id":"e41","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-7a34097b7b3ca0860d51fd29","quote":"Art. 2. In artikel 6, § 1, van dezelfde collectieve arbeidsovereenkomst wordt een tweede alinea ingevoegd"},{"id":"e42","sourceId":"nar-cao-98-8-binding-royal-decree","passageId":"p-3d19feb0d5ffac103379c165","quote":"Voor de raadpleging van de tabel, zie beeld"},{"id":"e43","sourceId":"nar-cao-98-12-binding-royal-decree-2026-03-22","passageId":"p-ba66c865b45a030a31288ab4","quote":"Beeld niet opgenomen om technische redenen, zie B.St. van 01-04-2026, p. 19638"},{"id":"e44","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-dc6c9939733605f84981d786","quote":"BELGISCH STAATSBLAD — 01.04.2026 — MONITEUR BELGE 19635"},{"id":"e45","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-cdc8f33f4240d13ce158fdce","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e46","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-898ea5fba0968a5a2fc78028","quote":"Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op"},{"id":"e47","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-898ea5fba0968a5a2fc78028","quote":"Bijlageaandecollectievearbeidsovereenkomstnr.98/12van24februari2026,geslotenindeNationaleArbeidsraad,totwijzigingvandecollec-"},{"id":"e48","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-af60c37b19c5bd0ac48987bc","quote":"Gezienomtewordengevoegdbijhetkoninklijkbesluitvan"},{"id":"e49","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-7f0b94d174dcc178b1b2f4a3","quote":"Vupourêtreannexeàl’arrêtéroyaldu"},{"id":"e50","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e51","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"National Labour Council (interprofessional organisations of employers and workers), with the King declaring each agreement generally binding.","evidenceIds":["e2","e4","e7","e10","e13","e16","e19","e22","e25","e28","e31","e34","e45"]},"action":{"text":"Each of the twelve agreements (98 and its amendments 98bis to 98/12) is declared generally binding by a royal decree that annexes the agreement, so it binds all employers and workers within the scope of the 1968 Act, not only members of the signing organisations.","evidenceIds":["e2","e4","e7","e10","e13","e16","e19","e22","e25","e28","e31","e34","e45"]},"timing":[{"text":"Original: national CAO no. 98 of 20 February 2009, made generally binding by royal decree of 28 June 2009 (Gazette 13 July 2009).","evidenceIds":["e1","e2"]},{"text":"Amendment 98bis (21 December 2010; royal decree of 24 March 2011, Gazette 8 April 2011; in force 1 January 2011, its arts. 2 and 3 for eco-cheques issued from 1 January 2011).","evidenceIds":["e3","e4","e5"]},{"text":"Amendment 98ter (24 March 2015; royal decree of 28 April 2015, Gazette 12 May 2015; in force 1 June 2015).","evidenceIds":["e6","e7","e8"]},{"text":"Amendment 98quater (26 January 2016; royal decree of 13 May 2016, Gazette 2 June 2016; in force 1 March 2016).","evidenceIds":["e9","e10","e11"]},{"text":"Amendment 98quinquies (23 May 2017; royal decree of 2 November 2017, Gazette 21 November 2017; in force 1 June 2017).","evidenceIds":["e12","e13","e14"]},{"text":"Amendment 98/6 (16 July 2019; royal decree of 17 August 2019, Gazette 10 September 2019; in force 1 September 2019).","evidenceIds":["e15","e16","e17"]},{"text":"Amendment 98/7 (3 March 2021; royal decree of 28 March 2021, Gazette 5 May 2021; in force 1 March 2021).","evidenceIds":["e18","e19","e20"]},{"text":"Amendment 98/8 (13 July 2021; royal decree of 16 September 2021, Gazette 4 October 2021; in force 1 September 2021).","evidenceIds":["e21","e22","e23"]},{"text":"Amendment 98/9 (21 December 2021; royal decree of 15 March 2022, Gazette 5 May 2022; in force 1 January 2022).","evidenceIds":["e24","e25","e26"]},{"text":"Amendment 98/10 (24 January 2023; royal decree of 7 April 2023, Gazette 28 June 2023; in force 1 March 2023).","evidenceIds":["e27","e28","e29"]},{"text":"Amendment 98/11 (15 July 2025; royal decree of 23 October 2025, Gazette 5 November 2025; in force 15 July 2025).","evidenceIds":["e30","e31","e32"]},{"text":"Amendment 98/12 (24 February 2026; royal decree of 22 March 2026, Gazette 1 April 2026, pp. 19635-19641, with the list as images on pp. 19638-19641; in force 1 June 2026); content recorded in lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad.","evidenceIds":["e33","e34","e35","e44","e45","e46","e47"]},{"text":"The NAR/FOD coordinated text covers amendments up to 98/11 and lists the same entry-into-force dates; it does not include 98/12.","evidenceIds":["e36","e37"]},{"text":"Text versions, documentation only. Article numbering: the 2009 Gazette annex numbers the pro rata article as art. 8 and the review clause as art. 6, whereas the amending agreements amend 'artikel 6, § 1' (pro rata) and the coordinated text numbers the review clause art. 4 and records that the NAR asked for binding force except art. 4; the Gazette annexes of the later list replacements publish the list as an image only; for 98/12 the Gazette list images (Dutch and French) were read and match the NAR list, the closing formula on the list pages leaving the decree date blank.","evidenceIds":["e38","e39","e40","e41","e42","e43","e47","e48","e49"]},{"text":"Act of 5 December 1968, art. 32: each binding decree takes effect from the date its agreement enters into force, but never more than one year before the decree's publication.","evidenceIds":["e50","e51"]}],"limitations":["Sources: Gazette/Justel pages of the twelve binding decrees (nar-cao-98-binding-royal-decree-2009-06-28, nar-cao-98bis-, -98ter-, -98quater-, -98quinquies-, -98-6- to -98-11-binding-royal-decree, nar-cao-98-12-binding-royal-decree-2026-03-22) and the Gazette of 1 April 2026 with the 98/12 agreement and list (nar-cao-98-12-binding-royal-decree-gazette-2026-04-01), all LEGISLATION, VERIFIED; the NAR text of 98/12 (nar-cao-98-12-eco-cheques) and the NAR coordinated text up to 98/11 (nar-cao-98-eco-cheques-coordinated, CAO). Read 9 December 2026. The binding decrees govern; the coordinated text is an unofficial consolidation.","What each amendment changed: 98bis inserted art. 5bis (information to a leaving worker), a second subparagraph in art. 6, § 1 (ordinary inactivity days), changed art. 6, § 3 (days of suspension), inserted chapter Vbis with art. 6bis (amount below EUR 10) and replaced the list; 98quinquies replaced art. 4 (list review every two years, in even years) and the list; 98ter, 98quater, 98/6, 98/7, 98/8, 98/9, 98/10, 98/11 and 98/12 only replaced the list of products and services. The rules on part-year workers, information and the EUR 10 alternative are recorded in lk-80e0eba0-01d0-41d6-871e-47eb74b488ea, lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61 and lk-94e7144e-621f-4435-9685-b63fd5a5b392.","Differences between the coordinated text and the Gazette annexes (documentation only, no Flie behaviour depends on them): (1) the Gazette annex of 2009 numbers the articles 3 to 9 (art. 8 holds the pro rata rule), while the NAR text, the coordinated text and every amending agreement use articles 1 to 7 (art. 6 for the pro rata rule; 98bis amends 'artikel 6, § 1'); (2) the coordinated text records that the NAR asked for the agreement to be made binding except art. 4 (annual and two-yearly review of the list, a commitment of the signatories), but the 2009 Gazette annex reproduces that article (as art. 6) and the decree declares the annexed agreement binding without that exception; art. 4 was in any case replaced by 98quinquies; (3) the 2009 annex writes 'eco-cheques', later texts 'ecocheques'; (4) the coordinated text stops at 98/11 and its annex is the list in force on 15 July 2025, so it is outdated for eco-cheques used from 1 June 2026; (5) the Gazette annexes of 98quinquies to 98/11 publish the list only as an image ('zie beeld') and the Justel page of 98/12 omits it ('Beeld niet opgenomen'), so the list texts of the 98quinquies to 98/11 Gazette annexes could not be compared with the NAR versions here; for 98/12 the Gazette of 1 April 2026 (nar-cao-98-12-binding-royal-decree-gazette-2026-04-01, pp. 19638-19641) was archived and its list images read on 9 December 2026: Dutch and French lists match the NAR text of 98/12 in every entry, and the only differences are of form (the closing formula 'Gezien om te worden gevoegd bij het koninklijk besluit van' / 'Vu pour être annexé à l'arrêté royal du' is left without a date on the list pages, while it reads 22 maart / 22 mars 2026 under the articles; details in lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad); the wording of arts. 1 to 7 in the coordinated text matches the 2009 annex as amended by 98bis and 98quinquies.","The binding decrees of 98bis, 98quater, 98quinquies, 98/6, 98/7, 98/8, 98/9, 98/10 and 98/11 were published in the Gazette after the date their agreement took effect; those of 98ter (Gazette 12 May 2015, in force 1 June 2015) and 98/12 (Gazette 1 April 2026, in force 1 June 2026) were published before it; the entry into force of the original CAO 98 is tied to another royal decree and is not dated here. The agreements' own dates are used. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force but can never reach back more than one year before its publication (timing entry on art. 32); every late publication listed here falls within that year.","LR5 improvement 2026-12-11: the list of binding decrees published after their agreement's start was wrong (it named 98/12, published before its start, and omitted 98bis, 98quater, 98quinquies, 98/6, 98/9 and 98/11); it was corrected from the record's own decree evidence, and the open question on binding before publication is answered by art. 32 of the archived Act of 5 December 1968.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the number of binding decrees in the first limitation was corrected to twelve."]}
```

## lk-60643af3-448d-40f1-9551-22d7e9b1e0fe

- inputSha256: `0a43dd757f2ee49e9eb60a579ca8bb22720d4532018f5b3140d55a16b74e45ae`
- dependencyDigests: `{}`
- passages: nar-cao-108-temporary-work-coordinated/p-a4066e06c352bcce4773202e (context), nar-cao-108-temporary-work-coordinated/p-37146261ce389e1db803172b (cited), nar-cao-108-temporary-work-coordinated/p-75f5345b229089a1227b6c91 (cited), nar-cao-108-temporary-work-coordinated/p-ac0de99c0d447c7a3e1a998e (context), nar-cao-108-3-temporary-agency-work-2022/p-79cfe269e8e0775b093810f1 (context), nar-cao-108-3-temporary-agency-work-2022/p-67701f441734aac36ce69e8a (cited), nar-cao-108-3-temporary-agency-work-2022/p-eb1a2c6b090bff4f7867db71 (cited), nar-cao-108-temporary-work-coordinated/p-37ff7e0d2f78e84c01648b46 (context), nar-cao-108-temporary-work-coordinated/p-1cd564fa59dba156d3fc16d6 (cited), nar-cao-108-temporary-work-coordinated/p-a912797047f318a627127ef5 (context), nar-cao-108-3-temporary-agency-work-2022/p-b2cbd58fddd6413611ff0ea4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-60643af3-448d-40f1-9551-22d7e9b1e0fe","kind":"obligation","title":"National Labour Council agreement no. 108, art. 34: a user of successive daily agency contracts informs the works council or, failing that, the union delegation every semester and consults it once a year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-37146261ce389e1db803172b","quote":"§ 1. De ondernemingsraad of, bij ontstentenis van een ondernemingsraad, de vakbondsafvaardiging, wordt elk\nsemester door de gebruiker geïnformeerd over het gebruik van opeenvolgende dagcontracten voor uit-\nzendarbeid."},{"id":"e2","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-75f5345b229089a1227b6c91","quote":"§ 2. De ondernemingsraad of, bij ontstentenis van een ondernemingsraad, de vakbondsafvaardiging, wordt\njaarlijks geraadpleegd over het gebruik van opeenvolgende dagcontracten voor uitzendarbeid en de moti-\nvatie om blijvend gebruik te maken van opeenvolgende dagcontracten."},{"id":"e3","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-37146261ce389e1db803172b","quote":"- Het aantal opeenvolgende dagcontracten in voorgaand semester\n- Het aantal uitzendkrachten dat in voorgaand semester met een opeenvolgend dagcontract werd te-\nwerkgesteld."},{"id":"e4","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-37146261ce389e1db803172b","quote":"3° Op uitdrukkelijk verzoek van de werknemersvertegenwoordigers van de ondernemingsraad, of bij ont-\nstentenis, de vakbondsafvaardiging, worden deze geïnformeerd over het aantal uitzendkrachten per\nschijf van opeenvolgende dagcontracten."},{"id":"e5","sourceId":"nar-cao-108-3-temporary-agency-work-2022","passageId":"p-67701f441734aac36ce69e8a","quote":"\"2° Op uitdrukkelijk verzoek van de werknemersvertegenwoordigers\ndie zitting hebben in de ondernemingsraad en, bij ontstentenis van een ondernemingsraad, de\nvakbondsafvaardiging, wordt het bewijs voor de nood aan flexibiliteit, dat de gebruiker krach-\ntens artikel 33 moet aanleveren om gebruik te maken van opeenvolgende dagcontracten voor\nuitzendarbeid, statistisch onderbouwd en kan dit aangevuld worden met elementen die aanto-\nnen dat de gebruiker alternatieven heeft onderzocht voor het gebruik van opeenvolgende dag-\ncontracten voor uitzendarbeid.\""},{"id":"e6","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-37146261ce389e1db803172b","quote":"Aldus gewijzigd door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 1)."},{"id":"e7","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-37146261ce389e1db803172b","quote":"2° Het door de gebruiker volgens artikel 33 aan te leveren bewijs voor de nood aan flexibiliteit om ge-\nbruik te maken van opeenvolgende dagcontracten, wordt statistisch onderbouwd en kan aangevuld\nworden met elementen die aantonen dat de gebruiker alternatieven heeft onderzocht voor het gebruik\nvan opeenvolgende dagcontracten."},{"id":"e8","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-1cd564fa59dba156d3fc16d6","quote":"§ 3. Bij de rechtbanken kan maar beroep worden ingesteld indien de in § 1 en § 2 bepaalde procedure niet tot\neen compromis heeft geleid."},{"id":"e9","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-37146261ce389e1db803172b","quote":"In dit kader wordt één keer bij het begin van elk semester volgende informatie van het afgelopen semester"},{"id":"e10","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-75f5345b229089a1227b6c91","quote":"Deze informatie- en raadplegings-\nverplichting moet samenvallen met één van de twee semestriële informatieverstrekkingen zoals voorzien\nin § 1."},{"id":"e11","sourceId":"nar-cao-108-3-temporary-agency-work-2022","passageId":"p-eb1a2c6b090bff4f7867db71","quote":"Ze treedt in werking op 1 januari 2023."}],"actor":{"text":"A user of successive daily agency contracts that has a works council or, failing that, a union delegation.","evidenceIds":["e1","e2"]},"action":{"text":"Informs the works council or, failing that, the union delegation every semester about the use of successive daily agency contracts, and consults it every year about that use and the reasons for continuing it.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The semester information gives the number of successive daily contracts in the past semester and the number of agency workers employed under them; at the express request of the representatives also the number of agency workers per bracket of successive daily contracts.","evidenceIds":["e3","e4"]},{"text":"From 1 January 2023 (agreement no. 108/3) the proof of the need for flexibility is statistically supported at the express request of the worker representatives and may be supplemented with elements showing that the user examined alternatives. Before that date this proof was part of the information in every case.","evidenceIds":["e5","e6","e7"]},{"text":"A court action is possible only if the dispute procedure of art. 35, §§ 1 and 2 brought no compromise.","evidenceIds":["e8"]}],"timing":[{"text":"Information once at the start of each semester about the past semester; the yearly consultation coincides with one of the two semester rounds.","evidenceIds":["e9","e10"]},{"text":"Agreement no. 108/3 of 29 November 2022 is in force from 1 January 2023 for an indefinite period.","evidenceIds":["e11"]}],"limitations":["Sources: National Labour Council agreement no. 108 of 16 July 2013, coordinated with no. 108/2 of 24 July 2018, and agreement no. 108/3 of 29 November 2022, in the texts of the Council. The coordinated text stops at no. 108/2. The royal decree that makes no. 108/3 generally binding is not archived.","Not recorded: the procedure for users without a works council or union delegation (arts. 36 to 38) and art. 39, which lets joint committees set their own arrangements.","The recitals of agreement no. 108/3 mention a special social security contribution for users above certain thresholds of successive daily contracts; its legal basis was not read and no contribution is recorded here.","In construction, daily agency contracts are excluded (lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e), so this duty should not arise for a PC 124 user that follows the ban.","Split on 23 December 2026 from lk-e3535fea-65e8-49d5-842e-95019cfa7b82; this record states only the duty to inform and consult worker representatives (agreement no. 108, art. 34).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"CAO","relationships":[{"type":"SPLIT_FROM","target":"lk-e3535fea-65e8-49d5-842e-95019cfa7b82","evidenceIds":["e1"],"note":"Atomic successor: the duty to inform and consult worker representatives (agreement no. 108, art. 34)."}]}
```

## lk-70ad6a97-ecfc-4846-b228-2d2211d54eed

- inputSha256: `49ee67257925b176ddf42a60738875aa26b1f631d49b01d2638b9230f086f8ae`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-travel-costs/p-0597d7b5821035a50f7fed70 (context), pc124-cao-2014-06-12-travel-costs/p-c2ddd8d42ba98806af9fdeb3 (cited), pc124-cao-2014-06-12-travel-costs/p-9c0feb78f18b845b6f432a69 (cited), pc124-cao-2014-06-12-travel-costs/p-bec3c5dc9ce277027d7cfd9f (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (cited), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (cited), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2016-02-11-travel-baremas/p-e24172c63dd45c4a7977409e (context), pc124-cao-2016-02-11-travel-baremas/p-8d994aa9657e5de7c9726964 (cited), pc124-cao-2016-02-11-travel-baremas/p-92c5224ff56643e9da7c8f5c (context), pc124-cao-2016-02-11-travel-baremas/p-9b9e9ab7b1f1726c8ca23618 (cited), pc124-cao-2016-02-11-travel-baremas/p-d75b395b1f6d6ae1e89a6564 (cited), pc124-cao-2016-02-11-travel-baremas/p-485696c976d3466102fc50ab (context), pc124-travel-cao-binding-2015-04-10/p-35eb8cbe9a74438b62dc567b (context), pc124-travel-cao-binding-2015-04-10/p-14e191b543b3daaed826bb53 (cited), pc124-travel-cao-binding-2015-04-10/p-23058a67c2b04ad83fecbe2f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-70ad6a97-ecfc-4846-b228-2d2211d54eed","kind":"financial","title":"PC 124 travel reimbursement 2014-2019: from the first km, weekly scales A (train) and B (other means), separate calculation for combined modes; not for cyclists, who received a bicycle allowance instead","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c2ddd8d42ba98806af9fdeb3","quote":"Artikel 4. De terugbetaling van de reiskosten Article 4. Le remboursement des frais de"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c2ddd8d42ba98806af9fdeb3","quote":"gebeurt vanaf de eerste km. déplacement est effectif dès le premier kilomètre."},{"id":"e3","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c2ddd8d42ba98806af9fdeb3","quote":"ment est repris dans le barème A. Ce barème déter-"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c2ddd8d42ba98806af9fdeb3","quote":"B. Ce barème détermine le montant hebdomadaire"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c2ddd8d42ba98806af9fdeb3","quote":"A chaque modification des tarifs des chemins de fer,"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-9c0feb78f18b845b6f432a69","quote":"Dans le cas où l'ouvrier utilise plusieurs moyens de"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-9c0feb78f18b845b6f432a69","quote":"calculée séparément pour le trajet pour lequel"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-9c0feb78f18b845b6f432a69","quote":"aldus bekomen bedragen opgeteld. ensuite additionnés."},{"id":"e9","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-5324fda7d3e7536fdc511653","quote":"§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail"},{"id":"e10","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-4746db85f08f33c27ef4746f","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-8d994aa9657e5de7c9726964","quote":"Artikel 2. Deze cao heeft tot doel de cao van 12 juni Article 2. La présente CCT a pour but de modifier la"},{"id":"e16","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-9b9e9ab7b1f1726c8ca23618","quote":"2016. De barema's A en B geldig vanaf 1 februari 1er février 2016. Les barèmes A et B valables à partir"},{"id":"e17","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-d75b395b1f6d6ae1e89a6564","quote":"Artikel 5. Deze cao treedt in werking op 1 februari Article 5. La présente CCT entre en vigueur le"},{"id":"e18","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"Art. 6. Le travailleur qui se déplace à vélo reçoit une indemnité de Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een"},{"id":"e19","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"fietsvergoeding in plaats van de terugbetaling van de reiskosten en de"},{"id":"e20","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze"},{"id":"e21","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"De fietsvergoeding bedraagt 0,22 EUR\nà bicyclette s’élève à 0,22 EUR par kilomètre effectivement parcouru. per werkelijk afgelegde kilometer."}],"actor":{"text":"PC 124 blue-collar workers travelling by their own means.","evidenceIds":["e1"]},"action":{"text":"HISTORICAL rule (1 July 2014 - 30 November 2019): travel costs are reimbursed from the first kilometre; train users per scale A (weekly amount by rail-card distance), other means per scale B (weekly amount by actual total daily distance); where several modes are combined, the train part (scale A) and the other part (scale B) are calculated separately and added; the scales are adapted at each change of rail tariffs.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"exceptions":[{"text":"A worker who travels by bicycle received, instead of the reimbursement of travel costs (art. 4) and the mobility allowance (art. 5), a bicycle allowance of EUR 0.22 per kilometre actually travelled (art. 6), under the same agreement and for the same period (1 July 2014 to 30 November 2019).","evidenceIds":["e18","e19","e20","e21","e9","e10"]}],"timing":[{"text":"Applied from 1 July 2014 until replaced from 1 December 2019.","evidenceIds":["e9","e10"]},{"text":"Binding force: the agreement of 12 June 2014 on travel costs (123377/CO/124) was made generally binding by the royal decree of 10 April 2015 (Art. 1), published in the Belgian Official Gazette of 6 May 2015. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement started on 1 July 2014, less than a year before 6 May 2015, so it bound all PC 124 employers and blue-collar workers from 1 July 2014.","evidenceIds":["e11","e12","e13","e14"]},{"text":"Under the adaptation rule recorded here, the agreement of 11 February 2016 (in force 1 February 2016) adapted the reimbursement amounts to the rail tariffs of 1 February 2016 and annexed new scales A and B valid from that date; it also replaced art. 3, second paragraph (route planner Google Maps instead of Mappy from 1 February 2016). Other scale adaptations of 2016-2019 are not archived and were not checked.","evidenceIds":["e15","e16","e17"]}],"quantities":[{"text":"Weekly reimbursement amounts per scale A or B.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-f9f38321b9358ee80066568d5846632c. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on travel-cost contributions (123377/CO/124), in force 1 July 2014 for an indefinite period, replacing chapter 15 of the 13 October 2011 agreement. HISTORICAL: it was replaced by the PC 124 travel-cost CAO of 30 September 2019 from 1 December 2019 (archived pc124-cao-2019-09-30-travel, Art. 12), and later travel agreements (2023, 2026) are archived; current rules must be taken from those instruments, not from this one. The 2014 agreement was made generally binding by the royal decree of 10 April 2015 archived as pc124-travel-cao-binding-2015-04-10 (Belgian Official Gazette of 6 May 2015; Art. 1 read), with effect from 1 July 2014 under art. 32 of the Act of 5 December 1968 (see timing); the replacing agreement of 30 September 2019 was made generally binding by the royal decree of 6 September 2020 archived as pc124-travel-cao-2019-binding-2020-09-06 (Belgian Official Gazette of 7 October 2020).","Art. 4 first paragraphs (p-c2ddd8d42ba98806af9fdeb3) are outside the assigned passages and cited as context.","lk-8b66ad3e-e77a-4eea-9afc-831601c0d947 overlaps with this record on the same agreement.","LR5 improvement 2026-12-11: the stale 'no binding royal decree archived' sentence replaced by the royal decree of 10 April 2015 (effect 1 July 2014, timing entry with quotes); the 2016 scale adaptation (agreement of 11 February 2016) added.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the bicycle allowance of art. 6, which took the place of this reimbursement, was added as an exception."]}
```

## lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e

- inputSha256: `4c51d5bd36c7d6cf44300dd6338260d23132fbf685b84ad40fc80b887d64c25c`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-f7555311eead3e5e649055b8 (context), pc124-training-employment-cao-2021-12-16/p-64f907bdd47ac3d1511e3f3c (cited), pc124-training-employment-cao-2021-12-16/p-50d0a4f8e20fcefb985feeac (cited), pc124-training-employment-cao-2021-12-16/p-f48cc3b9071087234b4a5cfb (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e","kind":"threshold","title":"PC 124 training CAO 2021 art. 47 §§ 1-2 (historical, 2021-2022): a master-mentor accompanies at most 3 workers at once in practical training and at most 9 in complementary theoretical training","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-64f907bdd47ac3d1511e3f3c","quote":"praktijkopleiding mag de meester-mentor bedoeld"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-64f907bdd47ac3d1511e3f3c","quote":"bij artikel 39 gelijktijdig maximaal 3 arbeiders"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-50d0a4f8e20fcefb985feeac","quote":"betrekking heeft op de aanvullende theoretische"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-50d0a4f8e20fcefb985feeac","quote":"meester-mentor gelijktijdig maximaal 9 arbeiders"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e6","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e7","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e8","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e13","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"Ze behoudt echter haar uitwerking tijdens de"},{"id":"e14","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"gesloten overeenkomstig de bepalingen van titel II"},{"id":"e15","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"en van hoofdstuk 5 van titellil."}],"actor":{"text":"Master-mentor in a PC 124 in-company training track.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): May simultaneously accompany at most 3 workers for the practical part of the training programme and at most 9 workers for the complementary theoretical training adapted to the trade.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Agreement in force 1 September 2021 to 31 December 2022. It keeps its effects for the duration of agreements concluded in that period under Title II and Title III, chapter 5 (art. 75, second paragraph).","evidenceIds":["e5","e13","e14","e15"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12"]}],"quantities":[{"text":"Practical training: maximum 3 workers at once; theoretical training: maximum 9 workers at once.","evidenceIds":["e2","e4"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passages p-64f907bdd47ac3d1511e3f3c (art. 47 § 1) and p-50d0a4f8e20fcefb985feeac (art. 47 § 2). Art. 47 § 3 (normal wage paid by the employer for in-company training hours) is outside the package; its 2023 successor is existing proposition lk-e15ee799-de6a-4478-8180-d32db1a8cf9e.","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 47, §§ 1 and 2 (maximum 3 and 9 workers) [corrected LR5 2026-12-11; earlier text: could not be read].","Successor 2023 rule: existing proposition lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7 (art. 54 §§ 1-2 of the CAO of 26 June 2023).","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, a planning check could count the mentored workers assigned to one mentor; any such check would be a convenience warning, not a block.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e10, e11, e12): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022). The stale note that the French Gazette text could not be read was replaced: it is archived and was read for art. 47, §§ 1 and 2 (maximum 3 and 9 workers).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the survival rule of art. 75 was added to the timing."]}
```

## lk-7aa80136-dffc-48cd-929e-284ce2efa039

- inputSha256: `f6235942b1a86fac2f138ecf88741e58d61775263ddcf0c4f986cd693e3817e6`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1978-07-05/p-c93f1bff823d20c04497c800 (context), joint-committees-royal-decree-1978-07-05/p-33c70f62a610c81af3733292 (cited), joint-committees-royal-decree-1978-07-05/p-2155914f90f631dbfe8fa142 (context), joint-committees-royal-decree-1978-07-05/p-2d256f3b52ab01cb9aee596a (cited), joint-committees-royal-decree-1978-07-05/p-7261c85e9c68e6560900f98c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7aa80136-dffc-48cd-929e-284ce2efa039","kind":"definition","title":"Joint Committee for white-collar staff of the metal manufacturing industry (royal decree of 5 July 1978, art. 1, § 2, 1): undertakings that mainly make or work metal and similar materials with the techniques of metal, machine and electrical construction, and lifting undertakings","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-33c70f62a610c81af3733292","quote":"2. Voor de werknemers die hoofdzakelijk hoofdarbeid verrichten en hun werkgevers."},{"id":"e2","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-33c70f62a610c81af3733292","quote":"de ondernemingen welke hoofdzakelijk elementen in ijzerhoudend en non-ferrometaal, edelmetaal, thermoplastisch en thermoverhardende kunststoffen of hieruit samengestelde materialen en in elke andere vervangingsstof fabriceren, verwerken, bewerken, ineenzetten of slechts één dezer verrichtingen uitvoeren wanneer de aanwending van deze materialen technieken of kennis vereist eigen aan de metaal-, machine- en elektrische bouw, alsook de studiebureaus die hiermee verband houden"},{"id":"e3","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"(de ondernemingen, met uitzondering van die waarvan de arbeiders ressorteren onder het Paritair Comité voor het bouwbedrijf, waarvan de hoofdactiviteit bestaat uit :\n_ het verhuren van diensten en/of matrieel voor het uitvoeren van allerlei hijswerken;\n_ het uitvoeren van allerlei hijswerken.)"},{"id":"e4","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-33c70f62a610c81af3733292","quote":"De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden:"},{"id":"e5","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-33c70f62a610c81af3733292","quote":"_ de fabricage en tevens het plaatsen van metalen schrijnwerk, met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;"},{"id":"e6","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-33c70f62a610c81af3733292","quote":"_ bouw, montage en controle van bruggen, gebinten en liften;"},{"id":"e7","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-33c70f62a610c81af3733292","quote":"exclusief de personen en organismen die ressorteren onder het Paritair Comité voor de erkende controleorganismen."},{"id":"e8","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"<KB 1987-03-23/30, art. 1, 004; Inwerkingtreding : 25-04-1987>"},{"id":"e9","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"<KB 1992-01-08/34, art. 1, 006; Inwerkingtreding : 31-01-1992>"}],"actor":{"text":"Employees who mainly do intellectual work, and their employers.","evidenceIds":["e1"]},"action":{"text":"Fall under this committee where the undertaking mainly makes, processes, works or assembles elements in ferrous and non-ferrous metal, precious metal, thermoplastic and thermosetting plastics, composites of these or any other substitute material, or carries out only one of these operations, when using these materials needs techniques or knowledge proper to metal, machine and electrical construction; related design offices are included.","evidenceIds":["e2"]},"conditions":[{"text":"Also covered: undertakings whose main activity is hiring out services or equipment for lifting work or carrying out lifting work.","evidenceIds":["e3"]},{"text":"The text lists sectors as examples, among them metal joinery for making and fitting, and building, assembling and inspecting bridges, trusses and lifts.","evidenceIds":["e4","e5","e6"]}],"exceptions":[{"text":"Persons and bodies under the Joint Committee for approved inspection bodies.","evidenceIds":["e7"]},{"text":"Lifting undertakings whose manual workers fall under the Joint Committee for construction.","evidenceIds":["e3"]},{"text":"Making and fitting metal joinery: undertakings whose own staff fit more than half of the yearly production, where fitting on sites takes more than 35% of the hours worked by all manual workers of the undertaking.","evidenceIds":["e5"]}],"timing":[{"text":"The definition and example list carry the marker of the royal decree of 23 March 1987, in force 25 April 1987; the lifting clause that of the royal decree of 8 January 1992, in force 31 January 1992.","evidenceIds":["e8","e9"]}],"limitations":["Research package rq-adbc522a470c8578829b5f68f15146aa; reading of the royal decree of 5 July 1978 setting up certain joint committees (Gazette 28 July 1978, numac 1978070501), Justel consolidated text updated to 17 March 2015.","Archived metadata: entry into force 7 August 1978; latest amendment shown in force 15 August 2014. Amendments after the archived consolidation (updated to 17 March 2015) are not verified, so current applicability is unverified. Committee numbers do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","The example list is long (p-33c70f62a610c81af3733292, p-2155914f90f631dbfe8fa142, p-2d256f3b52ab01cb9aee596a); only construction-adjacent items are stated.","Unlike the manual-worker committee (art. 1, § 1, 1), this text has no extension to storage and distribution undertakings and no express exclusion of port-committee undertakings, metal traders or chemical distributors.","Split on 23 December 2026 from lk-1cc7d8c6-2a62-42dd-9002-17da462ae31d; this record states only the scope of the committee for white-collar staff of metal manufacturing.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1cc7d8c6-2a62-42dd-9002-17da462ae31d","evidenceIds":["e2"],"note":"Atomic successor: the scope of the committee for white-collar staff of metal manufacturing."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### joint-subcommittees-royal-decree-1985-03-13 p-bb3918a86ed5971323250df1 (context by lk-03c0d229-8028-4ecc-8fed-83acfc4b1190)

```text
Tekst
```

### joint-subcommittees-royal-decree-1985-03-13 p-9972530511d59e4ff1b0966e (cited by lk-03c0d229-8028-4ecc-8fed-83acfc4b1190)

```text
Artikel 1.De hiernavolgende paritaire subcomités worden opgericht, bevoegd voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers.
1. Paritair Subcomité voor de elektriciens : installatie en distributie, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, het Paritair Comité voor het bouwbedrijf, het Paritair Comité voor het garagebedrijf, het Paritair Comité voor de warenhuizen of het Paritair Comité voor de grote kleinhandelszaken, zich hoofdzakelijk bezighouden met :
a) de uitsluitende of hoofdzakelijke uitvoering van elektrische en elektronische montage- en installatiewerken, ook op voertuigen en schepen, met huishoudelijke, commerciële, industriële of wetenschappelijke bestemming in de volgende voornaamste gebieden : verlichting, drijfkracht, verwarming, produktiematerieel, overbrenging en omvorming van stroom op lage, hoge en zeer hoge spanning, telefonie en signalisatie, explosiemotoren, radio, zwakstroom, telefonie en telegrafie;
b) de groothandel (met inbegrip van de import-export) of kleinhandel in elektrische en elektronische toestellen, zelfs indien zij die toestellen bewerken, afwerken, onderhouden, herstellen of plaatsen, uitgezonderd deze toestellen welke specifiek bestemd zijn voor al dan niet gemotoriseerde wegvoertuigen, de elektrische en de elektronische kantoormachines;
c) de radio- en teledistributie;
d) het plaatsen en/of het herstellen van geluids-, beeld-, signalisatie- en belichtingsinstallaties;
e) de installatie van veiligheidsapparaten.
[1 Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit.]1
2. Paritair Subcomité voor het koetswerk, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw of het Paritair Comité voor het garagebedrijf, zich hoofdzakelijk bezighouden met :
a) de herstelling van plaatwerk en spuitwerk van het koetswerk van motorvoertuigen;
b) de ombouw, de herstelling of het rechten van chassis van al dan niet gemotoriseerde wegvoertuigen;
c) de constructie en de ombouw, in beperkte serie en buiten serie, van het koetswerk van al dan niet gemotoriseerde wegvoertuigen, van cabines, aanhangwagens en opleggers; onder beperkte serie en buiten serie moet begrepen worden de vervaardiging op niet-industriële basis.
[1 Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit.]1
3. Paritair Subcomité voor de edele metalen, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, zich hoofdzakelijk bezighouden met :
a) de fabricage van en de herstelling, onderhoud en/of handel (invoer, uitvoer, groot- en/of kleinhandel) van alle horlogerieartikelen, juwelen, goud- en/of zilverwerk;
b) het vergulden, verzilveren, rhodiëren van alle horlogerieartikelen, juwelen, goud- en/of zilverwerk;
c) het polijsten van horlogerieartikelen, juwelen, goud- en/of zilverwerk;
d) de fabricage en de herstelling van de medailles in alle metalen;
e) het graveren op edele metalen;
f) het zetten van edelstenen.
```

### joint-subcommittees-royal-decree-1985-03-13 p-8965a4b8e62645e9a98440ca (context by lk-03c0d229-8028-4ecc-8fed-83acfc4b1190)

```text
4. Paritair Subcomité voor de metaalhandel, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, het Paritair Comité voor het garagebedrijf, het Paritair Comité voor de warenhuizen of het Paritair Comité voor de grote kleinhandelszaken, zich hoofdzakelijk bezighouden met :
a) de groothandel (met inbegrip van de import-export) of de kleinhandel in de hieronder vermelde ontwerpen, zelfs indien zij deze voorwerpen en/of toestellen gewoonlijk bewerken, afwerken, onderhouden, herstellen of plaatsen, voor zover deze ondernemingen niet ressorteren onder het Paritair Subcomité voor de elektriciens : installatie en distributie of onder het Paritair Subcomité voor de edele metalen :
1° materieel voor de burgerlijke bouwkunde en/of voor intern transport,
2° fietsen,
3° landbouwmateriaal, met inbegrip van de landbouwtractoren,
4° elektrische en elektronische toestellen en materieel die specifiek bestemd zijn voor al dan niet gemotoriseerde wegvoertuigen,
5° mechanische, elektrische of elektronische kantoormachines,
6° evenals elk ander voorwerp in metaal en/of mechanisch toestel;
b) de handel in kroonluchters;
c) de handel in sanitair en centrale verwarming zonder plaatsing;
d) de exploitatie, met inbegrip van de herstelling of het onderhoud van verkoopautomaten, biljarten en andere elektrische of elektronische spelen.
e) [1 het verrichten van één of meerdere handelingen met betrekking tot de behandeling of distributie van goederen voor ondernemingen die vallen onder de bevoegdheid van het Paritair Subcomité voor de metaalhandel of voor in het buitenland gevestigde ondernemingen, die een zelfde activiteit uitoefenen zoals bepaald in dit punt, op voorwaarde dat deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit. Onder het verrichten van één of meerdere handelingen met betrekking tot de behandeling of distributie van goederen wordt verstaan : het opslaan, het stouwen, het verzenden, het verpakken of herverpakken in kleinere eenheden, het merken of alle andere activiteiten gericht op de bewaring, de verkoop of de levering van goederen. Het paritair subcomité is niet bevoegd wanneer de onderneming hoofdzakelijk het vervoer voor rekening van derden verricht of wanneer zij valt onder de bevoegdheid van het Paritair Comité voor het havenbedrijf.]1
[1 Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit.]1
----------
(1)<KB 2012-10-24/12, art. 1, 008; Inwerkingtreding : 23-12-2012>
```

### joint-subcommittees-royal-decree-1985-03-13 p-e367f87c55232d5dc054bf74 (context by lk-03c0d229-8028-4ecc-8fed-83acfc4b1190)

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
Dossiernummer : 1985031335
Naar boven
Naar boven
```

### joint-subcommittees-royal-decree-1985-03-13 p-ce33cd4db86655bbf47faecd (cited by lk-03c0d229-8028-4ecc-8fed-83acfc4b1190)

```text
Titel
1985012194
13 MAART 1985. - Koninklijk besluit tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van paritaire subcomités voor de sectors die aan de metaal-, machine- en elektrische bouw verwant zijn en tot vaststelling van het aantal leden ervan. (NOTA : Raadpleging van vroegere versies vanaf 05-10-1985 en tekstbijwerking tot 13-12-2012)
Bron: Tewerkstelling en Arbeid
Publicatie: 16 april 1985
Nummer: 1985012194
bladzijde: 5207
Dossiernummer: 1985-03-13/35
Inwerkingtreding : 26 april 1985
7 gearchiveerde versies
5 uitvoeringbesluiten
```

### joint-subcommittees-royal-decree-1985-03-13 p-2021504232c8b42fe26d2d76 (context by lk-03c0d229-8028-4ecc-8fed-83acfc4b1190)

```text
Inhoudstafel
```

### annual-holidays-royal-decree-1967 p-b7ee548cc312a08296f8ac7e (context by lk-1673d337-3395-40c6-9cfb-76b3098aa811)

```text
Art. 45. Behalve in de gevallen bedoeld bij de artikelen 46 en 47, betaalt de werkgever aan zijn bediende (of aan zijn leerling-bediende) : <KB 1995-05-15/48, art. 7, 019; Inwerkingtreding : 10-12-1995>
op de gewone datum het deel van het vakantiegeld beoogd bij artikel 38, 1°, en/of met de andere commissiegelden der maand waarin de hoofdvakantie ingaat, het deel bedoeld bij artikel 39, eerste lid;
wanneer de hoofdvakantie wordt verleend, het deel van het vakantiegeld bedoeld bij artikel 38, 2°, (en/of artikel 39, derde lid.) <KB 1993-12-23/46, art. 2, 017; Inwerkingtreding : 20-05-1990>
```

### annual-holidays-royal-decree-1967 p-774c94e04414badb26e18144 (cited by lk-1673d337-3395-40c6-9cfb-76b3098aa811)

```text
Art. 46.<W 2006-12-27/30, art. 179, 043; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187> § 1. Wanneer een bediende of de leerling-bediende onder de wapens geroepen wordt of wanneer de beroepsloopbaanonderbreking zoals bepaald bij artikel 100 van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt, of wanneer een periode van tijdskrediet zoals bepaald in artikel 3, § 1, 1°, van de collectieve arbeidsovereenkomst nr. 77bis van 19 december 2001 in vervanging van de collectieve arbeidsovereenkomst nr 77 van 14 februari 2001 tot invoering van een stelsel van tijdskrediet, loopbaanvermindering en vermindering van de arbeidsprestaties tot een halftijdse betrekking, zoals beoogd in artikel 103bis van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt of wanneer zijn contract een einde neemt, betaalt zijn werkgever hem, bij zijn vertrek, 15,34 pct. der bij hem tijdens het lopend vakantiedienstjaar verdiende brutowedde, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking.
Heeft de bediende of de leerling-bediende de op vorig dienstjaar betrekking hebbende vakantie nog niet genoten, dan betaalt de werkgever hem bovendien 15,34 pct. der bij hem tijdens dat vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking.
De vorige leden zijn ook van toepassing op de bedienden tewerkgesteld in het kader van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
[6 § 1/1. Voor de betaalde voetbalspelers die gebonden zijn door een arbeidsovereenkomst volgens de wet van 24 februari 1978 betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars wordt het enkel vertrekvakantiegeld en het dubbel vertrekvakantiegeld als volgt berekend:
1° Het enkel vertrekvakantiegeld is gelijk aan de helft van:
- Voor het vast gedeelte van de wedde: per werkelijk gepresteerde of ermee gelijkgestelde maand in de loop van het vakantiejaar bij de huidige werkgever een toeslag gelijk aan 1/12 van 100 pct. van de normaal verdiende vaste brutowedde van de maand van vertrek;
- Voor het veranderlijk gedeelte van de wedde: per gepresteerde of daarmee gelijkgestelde maand tijdens het vakantiejaar bij de huidige werkgever een toeslag van 1/12 van de volledige contractuele of overeengekomen bruto winstpremie van de eerste ploeg in de Belgische nationale competitie van toepassing op de eerste competitiewedstrijd van het nieuwe seizoen in het vakantiedienstjaar, ongeacht het feit of de speler effectief aan deze wedstrijd heeft deelgenomen. In geval de betaalde voetbalspeler op dat ogenblik niet in dienst was van de huidige werkgever dient de berekening te gebeuren op de eerste normale verschuldigde winstpremie.
Het enkel vertrekvakantiegeld bedraagt echter minimum 1/12 van het minimumloon voor betaalde voetbalspelers.
In geval van onvolledige prestaties tijdens een maand gebeurt de berekening pro rata de werkelijke gepresteerde of gelijkgestelde dagen in de loop van die maand.
2° Het bedrag van het dubbel vertrekvakantiegeld is gelijk aan het bedrag van het enkel vertrekvakantiegeld.]6
§ 2. In de in § 1 bedoelde gevallen overhandigt de werkgever aan de bediende of aan de leerling-bediende voor elk dezer vakantiedienstjaren een attest, met vermelding van :
1° de periode gedurende welke de bediende of de leerling-bediende bij hem in dienst was en eventueel de gelijkgestelde periode;
2° de overeengekomen arbeidsduur en, in voorkomend geval zowel de wijziging(en), zoals bedoeld in § 3;
3° de brutobedragen van het uitgekeerde enkel en dubbel vakantiegeld en, in voorkomend geval de periodes waarop deze bedragen betrekking hebben;
4° de bijdragen betaald door de werkgever op de aangegeven bedragen in toepassing van artikel 23bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers;
5° in voorkomend geval het aantal vakantiedagen die door de bediende reeds werden opgenomen en het regime waarin hij deze vakantiedagen heeft opgenomen.
[3 6° de brutobedragen van het uitbetaald aanvullend vakantiegeld;
7° het aantal dagen aanvullende vakantie reeds opgenomen door de bediende en het arbeidsstelsel waarin deze vakantiedagen werden opgenomen;]3
[7 8° het aantal overgedragen vakantiedagen krachtens artikel 64, 1°/1;]7
[8 9° het gedeelte van het vakantiegeld dat overeenkomt met het normale loon van de vakantiedagen is een voorafbetaling voor bij een andere werkgever op te nemen vakantie. De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen. In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.]8
```

### annual-holidays-royal-decree-1967 p-bd9b0845db93614fff882821 (cited by lk-1673d337-3395-40c6-9cfb-76b3098aa811)

```text
Wat de bediende interimaris betreft bedoeld bij artikel 3, 3°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, dient het attest met betrekking tot de jaarlijkse vakantie slechts afgeleverd bij het einde van het vakantiedienstjaar; indien zijn laatste tewerkstelling in hoedanigheid van interimaris echter voorkomt voor het einde van het vakantiedienstjaar, dient het attest hem afgeleverd bij het einde van deze tewerkstelling.
§ 3. [5 Wanneer een bediende, die tewerkgesteld is bij een zelfde werkgever, zijn gemiddeld aantal te presteren uren per week verlaagt, behandelt deze werkgever, met de uitbetaling van de maand december van het vakantiejaar, de betaling van het vakantiegeld zoals vermeld in de volgende leden.
De werkgever betaalt de bediende het enkel vakantiegeld met betrekking tot de niet opgenomen vakantiedagen. Dit enkel vakantiegeld is gelijk aan 7,67 pct. van de bij deze werkgever gedurende het vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking, verminderd met het enkel vakantiegeld dat de bediende reeds ontvangen heeft en dat berekend werd op basis van het arbeidsregime waarin de bediende is tewerkgesteld op het ogenblik dat hij zijn vakantie opneemt.
De werkgever betaalt eveneens met de uitbetaling van de maand december van het vakantiejaar, het dubbel vakantiegeld. Dit dubbel vakantiegeld is gelijk aan 7,67 pct. van de bij deze werkgever gedurende het vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen, verminderd met het dubbel vakantiegeld dat de bediende reeds ontvangen heeft en dat berekend werd op basis van het arbeidsregime waarin de bediende is tewerkgesteld op het ogenblik dat hij zijn vakantie opneemt.]5
De vaste eindejaarpremies worden niet in aanmerking genomen, dit wil zeggen de premies waarvan de toekenning niet gekoppeld is aan een beoordeling van de prestaties van de bediende, aan zijn productiviteit, aan het resultaat van de onderneming of van een afdeling ervan of aan ieder criterium dat de betaling ervan onzeker en wisselend maakt.
[1 De vorige leden zijn niet van toepassing op de maatregelen voor arbeidsduurverkorting vermeld in de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis [2 en op de maatregelen inzake arbeidsduurvermindering zoals [4 bedoeld in hoofdstuk II/1 van Titel III van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten]4.]2]1
----------
(1)<KB 2009-12-30/06, art. 9, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2012-03-04/15, art. 3, 047; Inwerkingtreding : 01-02-2011>
(3)<KB 2012-06-19/03, art. 3, 048; Inwerkingtreding : 01-04-2012>
(4)<KB 2013-08-30/31, art. 7, 051; Inwerkingtreding : 01-01-2012>
(5)<KB 2013-11-07/26, art. 1, 052; Inwerkingtreding : 01-01-2014>
(6)<KB 2022-11-23/02, art. 1, 062; Inwerkingtreding : 01-01-2022; Opheffing : 01-01-2023>
(7)<KB 2023-02-08/08, art. 3, 063; Inwerkingtreding : 01-01-2023>
(8)<KB 2023-09-28/06, art. 1, 064; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-4eb1c4824bccd0468c942afe (context by lk-1673d337-3395-40c6-9cfb-76b3098aa811)

```text
Art. 47. Het dagelijks bedrag der fictieve wedde voor met (dagen normale werkelijke arbeid) gelijkgestelde dagen van arbeidsonderbreking is gelijk aan de aan de bediende (of aan de leerling-bediende) verschuldigde dagelijkse wedde op het ogenblik dat de tot gelijkstelling aanleiding gevende gebeurtenis zich voordoet. <KB 1995-05-15/48, art. 9, 019; Inwerkingtreding : 10-12-1995> <KB 2001-06-10/60, art. 27, 034; Inwerkingtreding : 01-01-2003>
Voor de bedienden wier wedde evenwel volledig veranderlijk is (provisies, premiën, percenten, kortingen, enz.), is de fictieve dagelijkse wedde gelijk aan de gemiddelde dagelijkse wedde die effectief verdiend werd in de loop der twaalf maanden die voorafgaan aan de maand waarin de gebeurtenis die tot gelijkstelling aanleiding geeft, zich voordoet. <KB 1995-05-15/48, art. 9, 019; Inwerkingtreding : 10-12-1995>
Is de bediende minder dan twaalf maanden werkzaam geweest bij de werkgever die hem op het ogenblik van de tot gelijkstelling aanleiding gevende gebeurtenis in dienst heeft, dan is de fictieve dagelijkse wedde gelijk aan de gemiddelde dagelijkse wedde bij deze werkgever verdiend gedurende de maanden die de maand voorafgaan waarin de tot gelijkstelling aanleiding gevende gebeurtenis zich voorgedaan heeft.
Voor de bedienden wier wedde slechts voor een gedeelte veranderlijk is, worden voor het vast gedeelte de bepalingen van het eerste lid van dit artikel toegepast en voor het veranderlijk gedeelte de bepalingen van het tweede en het derde lid, onder voorbehoud van andere bepalingen die bij collectieve overeenkomst worden getroffen.
```

### social-security-principles-act-1981 p-d48fdc9b893a024b32ece90c (context by lk-1673d337-3395-40c6-9cfb-76b3098aa811)

```text
Art. 23.De sociale zekerheidsbijdragen worden berekend op basis van het loon van de werknemer.
Het begrip loon wordt bepaald bij artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers. Evenwel kan de Koning het aldus bepaalde begrip, bij een in Ministerraad overlegd besluit, verruimen of beperken. (De voordelen zoals bedoeld in hoofdstuk II van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008, en in Titel XIII, Enig Hoofdstuk " Invoering van een stelsel van niet-recurrente resultaatsgebonden voordelen voor de autonome overheidsbedrijven " van de wet van 24 juli 2008 houdende diverse bepalingen (I) zijn uitgesloten uit het loonbegrip ten belope van het in artikel 38, § 3novies, bepaalde bedrag.) <W 2008-07-24/35, art. 165, 080; Inwerkingtreding : 01-01-2008>
[3 Het flexiloon als bedoeld in artikel 3, 2°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, het flexivakantiegeld als bedoeld in artikel 3, 6°, van dezelfde wet en de netto-vergoedingen voor de overuren in de horecasector, zoals omschreven in artikel 3, 5°, van dezelfde wet, zijn uitgesloten uit het loonbegrip.]3
[4 De bedragen die toegekend worden als mobiliteitsvergoeding overeenkomstig de bepalingen van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding zijn uitgesloten uit het loonbegrip.]4
[5 Het saldo van het mobiliteitsbudget dat overeenkomstig artikel 8, § 3, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget ter beschikking wordt gesteld van de werknemer, wordt uitgesloten uit het loonbegrip.]5
[1 Bij betwisting van de realiteit van de kosten ten laste van de werkgever, dient de werkgever de realiteit van deze kosten aan te tonen door middel van bewijsstukken of, ingeval zulks niet mogelijk is, door alle andere door het gemeen recht toegelaten bewijsmiddelen, met uitzondering van de eed.
Bij gebreke aan bewijskrachtige gegevens aangeleverd door de werkgever, kan de Rijksdienst voor sociale zekerheid, op voorstel van de bevoegde inspectiediensten die de werkgever gehoord hebben, ambtshalve een bijkomende aangifte uitvoeren, rekening houdende met alle nuttige inlichtingen waarover hij beschikt.]1
Bij wet kan het loon echter voor het geheel van de sociale zekerheid of voor één of meer regelingen ervan of voor bepaalde categorieën van werknemers worden aangepast door toepassing van een coëfficiënt, die rekening houdt met het belang van de factor arbeid in het geheel van de produktiekosten. Het loon kan ook geheel of gedeeltelijk worden vervangen door een andere basis van berekening op grond van de aangewende produktiefaktoren in de onderneming of de resultaten ervan.
(De bijdragen bedoeld in artikel 38, § 2, 1° tot 4° en [2 § 3, 1° of 2° of 3°]2 worden met het oog op de verdeling onder de regelingen en takken bedoeld in artikel 21, § 2 samengevoegd tot een globale bijdrage, met uitzondering van de patronale sociale zekerheidsbijdragen [6 , met uitzondering van de patronale sociale zekerheidsbijdragen, berekend op het tweede deel van de vergoeding bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.]6. (...).) <KB 1997-08-08/42, art. 7, 037; Inwerkingtreding : 01-07-1997> <W 2002-12-24/31, art. 217, 059; Inwerkingtreding : 01-01-2005>
----------
(1)<W 2009-12-23/04, art. 65, 087; Inwerkingtreding : 01-01-2010>
(2)<W 2014-04-25/77, art. 50, 106; Inwerkingtreding : 01-01-2015>
(3)<W 2015-11-16/05, art. 15, 113; Inwerkingtreding : 01-12-2015>
(4)<W 2018-03-30/32, art. 21, 128; Inwerkingtreding : 01-01-2018>
(5)<W 2019-03-17/05, art. 21, 132; Inwerkingtreding : 01-03-2019>
(6)<W 2022-10-03/06, art. 25, 144; Inwerkingtreding : 01-01-2023>
```

### social-security-principles-act-1981 p-98d4334e48577c8559e3f01d (cited by lk-1673d337-3395-40c6-9cfb-76b3098aa811)

```text
Art. 23bis.<Ingevoegd bij W 2006-12-27/30, art. 176; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187> § 1. Voor de toepassing van dit artikel dient te worden verstaan onder :
1° bediende : de hoofdarbeider bedoeld in artikel 9 van de wetten betreffende de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971;
2° vertrekvakantiegeld : het vakantiegeld betaald aan een bediende in uitvoering van artikel 46 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers;
3° enkel vertrekvakantiegeld : het gedeelte van het vertrekvakantiegeld dat overeenstemt met 7,67 pct. van de bedragen en voordelen die de wedden vormen bedoeld bij artikel 46 van het voornoemd koninklijk besluit van 30 maart 1967;
4° dubbel vertrekvakantiegeld : het deel van het vertrekvakantiegeld dat overeenstemt met 7,67 pct. van de bedragen en voordelen die wedden zijn bedoeld bij artikel 46 van voormeld koninklijk besluit van 30 maart 1967.
§ 2. In afwijking van artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, is het enkel vertrekvakantiegeld betaald aan een bediende loon in de zin van artikel 23 van deze wet op het moment dat het wordt uitbetaald, met uitzondering van het enkel vertrekvakantiegeld uitbetaald aan [1 1° de bedienden tewerkgesteld in het kader van een overeenkomst bedoeld bij de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers;
2° de bedienden tewerkgesteld als gesubsidieerde contractuele onder de voorwaarden van hoofdstuk 2 van titel III van de programmawet van 30 december 1988;
3° de bedienden tewerkgesteld ter vervanging van de ambtenaren die de loopbaanonderbreking genieten, ingevoerd door de artikelen 99 tot 107 van de herstelwet van 22 januari 1985 houdende sociale bepalingen;
4° de bedienden bedoeld in artikel 9, § 1, artikel 10quater, § 1, en artikel 12, § 1, van de wet van 10 april 1995 betreffende de herverdeling van de arbeid in de openbare sector;
5° de bedienden tewerkgesteld ter vervanging van de personeelsleden bedoeld in artikel 4 van de wet van 19 juli 2012 betreffende de vierdagenweek en het halftijds werken vanaf 50 of 55 jaar in de openbare sector;
6° de gesubsidieerde contractuelen tewerkgesteld onder de voorwaarden van het koninklijk besluit nr. 474 van 28 oktober 1986 tot opzetting van een stelsel van door de Staat gesubsidieerde contractuelen bij sommige plaatselijke besturen;
7° de werknemers tewerkgesteld met toepassing van artikel 60, § 7, van de organieke wet van 8 juli 1976 betreffende de openbare centra voor maatschappelijk welzijn onder de voorwaarden van het koninklijk besluit van 2 april 1998 tot uitvoering van artikel 33 van de wet van 22 december 1995 houdende maatregelen tot uitvoering van het meerjarenplan voor werkgelegenheid.]1
[1 Wanneer de bediende die valt onder de uitzonderingen bedoeld in het eerste lid, vakantie neemt, wordt het normale loon betreffende de vakantiedagen dat door het enkel vertrekvakantiegeld is gedekt, evenwel beschouwd als loon.]1
§ 3. Het enkel vertrekvakantiegeld betaald aan de bediende moet aangegeven worden zowel door de werkgever die het betaalt alsook door de werkgever die de bediende tewerkstelt op het ogenblik van de opname van alle of een gedeelte van de vakantiedagen gedekt door het vertrekvakantiegeld, onder de voorwaarden bedoeld in artikel 21 van wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
§ 4. Zonder afbreuk te doen aan de toepassing van artikel 2, eerste lid, van de wetten betreffende de jaarlijkse vakantie van de werknemers gecoördineerd op 28 juni 1971, wat de bedienden betreft voor wie de aftrek werd verricht bedoeld bij de artikelen 48 of 49 van het voornoemd koninklijk besluit van 30 maart 1967, zijn de bijdragen verschuldigd op het bedrag van het normaal loon voor de vakantiedagen, verminderd met :
1° het bedrag van het enkel vertrekvakantiegeld dat hierop in mindering werd gebracht;
2° het bedrag waarop reeds bijdragen zijn betaald bij toepassing van artikel 19, § 1, tweede lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het vorig lid zijn niet van toepassing op werknemers [1 die vallen onder de uitzonderingen vermeld in paragraaf 2]1.
§ 5. De in artikel 39 bedoelde inhouding is eveneens van toepassing op het in § 1, 4°, bedoelde deel van het vakantiegeld, met uitzondering van het deel dat overeenstemt met het dubbel vertrekvakantiegeld vanaf de derde dag van de vierde week.
§ 6. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, de bepalingen van dit artikel wijzigen, aanvullen en opheffen.
```

### social-security-principles-act-1981 p-60fb0cad2dc58da9692e1136 (context by lk-1673d337-3395-40c6-9cfb-76b3098aa811)

```text
----------
(1)<W 2015-07-20/13, art. 12, 112; Inwerkingtreding : 01-01-2014>
```

### pc124-cao-2014-06-12-travel-costs p-9c0feb78f18b845b6f432a69 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
ondertekenende partijen van deze overeenkomst, signataires de la présente convention, est déposé au
wordt neergelegd op de griffie van- de administratie greffe de l'administration des relations collectives de
van de collectieve arbeidsbetrekkingen van de travail du Service Public Fédéral Emploi, Travail et
Federale Overheidsdienst Werkgelegenheid, Arbeid Concertation sociale.
en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik Dans le cas où l'ouvrier utilise plusieurs moyens de
maakt van meerdere vervoermiddelen (trein, auto- transport (train, autobus, véhicule personnel, etc.)
bus, persoonlijk vervoermiddel, enz.), moet de pour son déplacement, l'intervention doit être
tegemoetkoming afzonderlijk berekend worden voor calculée séparément pour le trajet pour lequel
het traject dat de arbeider per trein aflegt (barema A) l'ouvrier utilise le train (barème A) et pour le trajet
en voor het traject dat hij met andere pour lequel il utilise autres moyens de transport
vervoermiddelen aflegt (barema B), en worden de (barème B), et les montants ainsi obtenus sont
aldus bekomen bedragen opgeteld. ensuite additionnés.
Tegemoetkoming in de reiskosten — CAO — 12/06/2014— CCT — Intervention dans les frais de déplacement —2
```

### pc124-cao-2014-06-12-travel-costs p-bec3c5dc9ce277027d7cfd9f (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
Artikel 5. Voor zover de werkelijke totale afstand die Article 5. Pour autant que la distance totale réelle
per dag wordt afgelegd minstens 10 km bedraagt, is parcourue par jour est d'au moins 10 km, l'indemnité
de mobiliteitsvergoeding verschuldigd voor aile de mobilité est due pour tous les kilomètres
werkelijk afgelegde kilometers. réellement parcourus.
Voor de arbeiders die zich met de trein verplaatsen Pour les ouvriers qui se déplacent en train, le mon-
is het dagbedrag van de mobiliteitsvergoeding gelijk tant journalier de l'indemnité de mobilité est égal à
aan € 0,0870 vermenigvuldigd met het aantal € 0,0870 multiplié par le nombre de kilomètres men-
kilometers vermeld op de treinkaart of op de website tionné sur la carte-train ou sur le site web de la
van de NMBS. SNCB.
Voor de arbeiders die zich op eigen kracht met een Pour les ouvriers qui utilisent un autre moyen de
ander vervoermiddel dan de trein verplaatsen is het transport que le train, le montant de l'indemnité de
basisbedrag van de mobiliteitsvergoeding vastge- mobilité varie en fonction de la distance totale réelle-
steld in functie van de werkelijke totale afstand die ment parcourue par jour, conformément au tableau
per dag wordt afgelegd, overeenkomstig de hieron- ci-après. Le montant journalier de l'indemnité de mo-
der vermelde tabel. Het per dag verschuldigde be- bilité est obtenu en multipliant le montant de base
drag van de mobiliteitsvergoeding wordt bekomen par le nombre total de kilomètres réellement
door het basisbedrag te vermenigvuldigen met het parcourus.
totaal aantal werkelijk afgelegde kilometers.
Werkelijke totale Mobiliteitsvergoeding Distance totale Indemnité de mobilité
afgelegde afstand per km heen en terug réellement par- par km aller et retour
```

### pc124-cao-2014-06-12-travel-costs p-b1a9757e52a3e8c61431a4ed (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
per dag courue par jour
0 tot 59 km € 0,0516 0 à 59 km € 0,0516
60 tot 77 km € 0,0563 60 à 77 km € 0,0563
78 tot 103 km € 0,0583 78 à 103 km € 0,0583
104 tot 129 km € 0,0603 104 à 129 km € 0,0603
130 tot 155 km € 0,0644 130 à 155 km € 0,0644
156 tot 207 km € 0,0682 156 à 207 km € 0,0682
208 tot 259 km € 0,0703 208 à 259 km € 0,0703
260 km en meer € 0,0723 260 km et plus € 0,0723
De arbeider die personeel naar en van de L'ouvrier qui conduit du personnel jusqu'au et du lieu
werkplaats vervoert, buiten de werkuren met een de travail, en dehors des heures de travail, avec un
voertuig ter beschikking gesteld door de werkgever, véhicule mis à disposition par l'employeur, a droit, eu
'haeft, gelet op de afstanden die moeten worden égard aux distances à parcourir et aux frais particu-
afgelegd en de bijzondere onkosten eigen aan de liers exposés pour compte de l'employeur, à une in-
werkgever, recht ten titel van forfaitaire compensatie demnité corrigée de mobilité à titre de compensation
op een gecorrigeerde mobiliteitsvergoeding. Deze is forfaitaire. Celle-ci est égale à € 0,1316 par kilomètre
gelijk aan € 0,1316 per werkelijk afgelegde kilometer réellement parcouru dès le premier kilomètre. Les
vanaf de eerste kilometer. Bestaande défraiements de frais existants, au moins équiva-
onkostenvergoedingen die minstens gelijkwaardig lents, restent d'application.
zijn blijven van kracht.
```

### pc124-cao-2014-06-12-travel-costs p-c31e6888f673350d891241db (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Indien de reistijd per rit de 2 uur overschrijdt, zijn er Si, par déplacement, le temps de parcours dépasse
twee chauffeurs. 2 heures, il doit y avoir deux chauffeurs.
De chauffeur die in opdracht van de werkgever Le chauffeur qui, à la demande de l'employeur,
personeel naar de plaats van tewerkstelling vervoert conduit du personnel jusqu'au lieu de travail et/ou
en/of terug met een voertuig van de werkgever, retour avec un véhicule de l'employeur reçoit
ontvangt de mobiliteitsvergoeding chauffeur voor de l'indemnité de mobilité "chauffeur" pour le trajet
volledige rit, dus ook voor het traject dat hij alleen complet, donc également pour le trajet qu'il parcourt
rijdt. seul.
Tegemoetkoming in de reiskosten - CAO - 12/06/2014 - CCT - Intervention dané les frais de déplacement - 3
De bestuurder die geen personeel vervoert ontvangt Le chauffeur qui ne conduit pas de personnel reçoit
de mobiliteitsvergoeding passagier. l'indemnité "passager".
```

### pc124-cao-2014-06-12-travel-costs p-f91e917284f34772f988015d (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Artikel 6. De arbeider die zich met de fiets Article 6. Le travailleur qui se déplace à vélo reçoit
verplaatst, ontvangt een fietsvergoeding in plaats une indemnité de déplacement à bicyclette au lieu
van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et de
mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 l'indemnité de mobilité visés aux articles 4 et 5 de la
van deze cao. De fietsvergoeding bedraagt € 0,22 présente CCT. L'indemnité de déplacement à
per werkelijk afgelegde kilometer. bicyclette s'élève à € 0,22 par kilomètre
effectivement parcouru.
```

### pc124-cao-2019-09-30-travel p-3fd7ab4fee623bcf7bf369cd (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre
december 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,
onbepaalde duur, met dien verstande dat deze ten étant entendu qu'elle peut être modifiée à tout
allen tijde kan worden aangepast aan de moment pour tenir compte des dispositions
bepalingen van andere cao's gesloten in het d'autres CCT conclues au sein de la Commission
Paritair Comité voor het Bouwbedrijf. paritaire de la construction. .
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par chaque partie
in achtneming van een opzeggingstermijn van zes signataire, moyennant un préavis de six mois. La
maanden. De opzegging wordt betekend bij dénonciation doit être signifiée par lettre
aangetekend schrijven, gericht aan de Voorzitter recommandée au Président de la Commission
van het Paritair Comité voor het Bouwbedrijf. paritaire.
```

### pc124-cao-2019-09-30-travel p-5324fda7d3e7536fdc511653 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail
betreffende de tegemoetkoming in de reiskosten remplace la CCT du 12 juin 2014 relative aux
(registratienummer 123377IC0/1240000) interventions dans les frais de déplacement
(numéro d'enregistrement: 123377ICOI 1240000).
```

### pc124-cao-2019-09-30-travel p-6e8c6c669f9a0f79208290ac (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
§3. In afwijking van §1 hebben de bepalingen van §3. Par dérogation au 1er alinéa, les dispositions
artikelen 1 en 10 uitwerking vanaf 1 januari 2019 des articles 1 et 10 produisent leur effets à partir du
en worden gesloten voor dezelfde 1er janvier 2019 et sont conclues pour la même
geldigheidsduur en onder dezelfde voorwaarde
durée de validité et à la même condition qu'au §1er
als deze bepaald in §1.
```

### pc124-cao-2019-09-30-travel p-5745ea50a274910ddb0803a2 (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
Article 12.
```

### pc124-cao-2019-09-30-travel p-3c723f2d0ab71b83977b92d4 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
§4. In afwijking van §1 heeft de bepaling van artikel §4. Par dérogation au 1er alinéa, la disposition de
5, §5, slechts uitwerking op het ogenblik van de l'article 5, § 5, ne prend effet qu'à l'entrée en
inwerkingtreding van het koninklijk besluit waarbij vigueur de l'arrêté royal par lequel la limite de
het grensbedrag van de mobiliteitsvergoeding,
l'allocation de mobilité prévue par l'AR du 28
bepaald in het KB van 28 november 1969 tot
uitvoering van de wet van 27 juni 1969 tot novembre 1969 pris en exécution de la loi du 27
herziening van de besluitwet van 28 december juin 1969 révisant l'arrêté-loi du 28 décembre 1944
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT -Intervention dans les frais de déplacement - 6
1944 betreffende de maatschappelijke zekerheid concernant la sécurité sociale des travailleurs, est
der arbeiders, minimaal wordt verhoogd tot € portée au minimum à 0,1579 euro.
0,1579.
Jusqu'à l'entrée en vigueur de l'arrêté royal par
Tot het ogenblik van de inwerkingtreding van het
koninklijk besluit waarbij het grensbedrag van de lequella limite de l'allocation de mobilité prévue par
mobiliteitsvergoeding, bepaald in het KB van 28 l'AR du 28 novembre 1969 portant exécution de la
november 1969 tot uitvoering van de wet van 27 loi du 27 juin 1969 révisant l'arrêté-loi du 28
juni 1969 tot herziening van de besluitwet van 28 décembre 1944 concernant la sécurité sociale des
december 1944 betreffende de maatschappelijke travailleurs, est portée au minimum à 0,1579 euro,
zekerheid der arbeiders, minimaal wordt verhoogd les dispositions suivantes restent d'application:
```

### pc124-cao-2019-09-30-travel p-1e70e0e4e2753fab4c9855d0 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
tot € 0,1579, blijven de volgende bepalingen van
kracht:
1. De arbeider die personeel naar en van de 1. L'ouvrier qui transporte du personnel à
werkplaats vervoert, buiten de werkuren destination et en provenance du lieu de
met een voertuig ter beschikking gesteld travail, en dehors des heures de travail au
door de werkgever, heeft, gelet op de moyen d'un véhicule mis à la disposition
afstanden die moeten worden afgelegd en par l'employeur, a droit à une indemnité de
mobilité corrigée à titre de de
de bijzondere onkosten eigen aan de
compensation forfaitaire, compte tenu des
werkgever, recht ten titel van forfaitaire
distances à parcourir et des dépenses
compensatie op een gecorrigeerde
spéciales propres à l'employeur. Cette
mobiliteitsvergoeding. Deze is gelijk aan €
indemnité s'élève à 0,1316 Euro par
0,1316 per werkelijk afgelegde kilometer
kilomètre effectivement parcouru dès le
vanaf de eerste kilometer. Bestaande
premier kilomètre. Les défraiements
```

### pc124-cao-2019-09-30-travel p-d7fa09f1af2612c418597140 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
onkostenvergoedingen die minstens
existants au moins équivalents restent
gelijkwaardig zijn blijven van kracht.
d'application.
2. Si le temps de déplacement par trajet
2. Indien de reistijd per rit de 2 uur
dépasse 2 heures, il y a deux conducteurs.
overschrijdt, zijn er twee chauffeurs.
3. Le conducteur qui, au nom de l'employeur,
3. 3. De chauffeur die in opdracht van de
transporte du personnel au lieu
werkgever personeel naar de plaats van
d'affectation et lou revient avec un
tewerkstelling vervoert enlof terug met een véhicule de l'employeur, perçoit
voertuig van de werkgever, ontvangt de l'indemnité de mobilité du conducteur pour
mobiliteitsvergoeding chauffeur voor de l'ensemble du trajet, y compris le trajet qu'il
volledige rit, dus ook voor het traject dat hij effectue seul.
alleen rijdt.
Tegemoetkoming in de reiskosten CAO 30/09/2019 - CCT -Intervention dans les frais de déplacement - 7
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-82f062b942a2ee055a68b900 (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Tekst
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-36155f2ea8f1a982378f3444 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Artikel 1. In artikel 19, § 2, 4°, tweede lid, c), van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, gewijzigd bij de koninklijke besluiten van 19 juli 1995 en 13 februari 2009, worden de woorden "0,1316 euro" vervangen door de woorden "0,1579 euro".
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-25408edea8ff105577f955e5 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Art. 2. Dit besluit treedt in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van tien dagen die ingaat de dag na de bekendmaking ervan in het Belgisch Staatsblad.
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-47e28ac1dd737b6defdb2df2 (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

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
Dossiernummer : 2020032612
Naar boven
Naar boven
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-16f7f6eeb8ab2ca0a992744a (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Titel
2020201745
26 MAART 2020. - Koninklijk besluit tot wijziging van artikel 19, § 2, 4°, tweede lid, c), van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Bron: Sociale Zekerheid - Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 6 april 2020
Nummer: 2020201745
bladzijde: 24668
Dossiernummer: 2020-03-26/12
Inwerkingtreding : 1 mei 2020
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-dd572bba56aa298adc8336a8 (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Inhoudstafel
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-1fe001d779309b2ab134adfd (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Art. 3. De minister bevoegd voor Sociale Zaken en de minister bevoegd voor Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### pc124-travel-cao-binding-2015-04-10 p-f75dff7ef885f5e110c7999e (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-binding-2015-04-10 p-4746db85f08f33c27ef4746f (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à l’intervention dans les frais de ten in het Paritair Comité voor het bouwbedrijf, betreffende de
déplacement. tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2015-04-10 p-952176e8187fc951aa2fc823 (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Intervention dans les frais de déplacement (Convention Tegemoetkoming in de reiskosten (Overeenkomst
enregistrée le 16 septembre 2014 sous le numéro 123377/CO/124) geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)
```

### pc124-travel-cao-binding-2015-04-10 p-3dd5dc2ffa780e7d52e631c4 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[C − 2015/12046] [C − 2015/12046]
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative à l’intervention gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
dans les frais de déplacement (1) de tegemoetkoming in de reiskosten (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed, lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-cao-2016-02-11-travel-baremas p-bc54708bb6529720269343e3 (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
249 95,70 17,5047 32,7684 289 108,90 20,8947 38,0324
250 95,70 17,5750 32,9000 290 108,90 20,9670 38,1640
251 95,70 17,6453 33,0316 291 108,90 21,0393 38,2956
252 95,70 17,7156 33,1632 292 108,90 21,1116 38,4272
253 96,75 17,7859 33,2948 293 108,90 21,1839 38,5588
254 97,80 17,8562 33,4264 294 108,90 21,2562 38,6904
255 97,80 17,9265 33,5580 295 108,90 21,3285 38,8220
256 97,80 17,9968 33,6896 296 108,90 21,4008 38,9536
257 97,80 18,0671 33,8212 297 108,90 21,4731 39,0852
258 97,80 18,1374 33,9528 298 108,90 21,5454 39,2168
259 99,00 18,2077 34,0844 299 108,90 21,6177 39,3484
260 100,20 18,7980 34,2160 300 108,90 21,6900 39,4800
261 101,25 18,8703 34,3476 301 108,90 21,7623 39,6116
262 102,30 18,9426 34,4792 302 108,90 21,8346 39,7432
263 102,30 19,0149 34,6108 303 108,90 21,9069 39,8748
264 102,30 19,0872 34,7424 304 108,90 21,9792 40,0064
265 102,30 19,1595 34,8740 305 108,90 22,0515 40,1380
266 102,30 19,2318 35,0056 306 108,90 22,1238 40,2696
267 102,30 19,3041 35,1372 307 108,90 22,1961 40,4012
268 102,30 19,3764 35,2688 308 108,90 22,2684 40,5328
```

### pc124-cao-2016-02-11-travel-baremas p-2a03dae56bd7061af2337cd9 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
269 103,35 19,4487 35,4004 309 108,90 22,3407 40,6644
270 104,40 19,5210 35,5320 310 108,90 22,4130 40,7960
271 104,40 19,5933 35,6636 311 108,90 22,4853 40,9276
272 104,40 19,6656 35,7952 312 108,90 22,5576 41,0592
273 104,40 19,7379 35,9268 313 108,90 22,6299 41,1908
274 104,40 19,8102 36,0584 314 108,90 22,7022 41,3224
275 105,60 19,8825 36,1900 315 108,90 22,7745 41,4540
276 106,80 19,9548 36,3216 316 108,90 22,8468 41,5856
277 106,80 20,0271 36,4532 317 108,90 22,9191 41,7172
278 106,80 20,0994 36,5848 318 108,90 22,9914 41,8488
279 106,80 20,1717 36,7164 319 108,90 23,0637 41,9804
280 106,80 20,2440 36,8480 320 108,90 23,1360 42,1120
Afstand dagelijkse Afstand dagelijkse mobiliteitsvergoeding
in km verplaatsin in km verplaatsing bedrag per dag
Werkelijke Werkelijke
totale Bedrag per totale Bedrag per
Passagier Bestuurder Passagier Bestuurder
afstand per week afstand per week
dag dag
Tegemoetkoming reiskosten - CAO - 11/02/2016 - CCT - tnterventien frais de déplacement - 8
```

### pc124-cao-2016-02-11-travel-baremas p-86d305abe093f1e32819176b (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Barème B - Ouvriers qui se déplacent par tous autres moyens
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
(valable à partir du / geldig vanaf 01.02.2016)
Distance déplacement indemnité de mobilité Distance déplacement indemnité de mobilité
en km quotidien montant par jour en km quotidien montant par jour
Distance Distance
Montant par Montant par
totale réelle Passager Chauffeur totale réelle Passager Chauffeur
semaine semaine
par jour par jour
321 108,90 23,2083 42,2436 336 108,90 24,2928 44,2176
322 108,90 23,2806 42,3752 337 108,90 24,3651 44,3492
323 108,90 23,3529 42,5068 338 108,90 24,4374 44,4808
324 108,90 23,4252 42,6384 339 108,90 24,5097 44,6124
325 108,90 23,4975 42,7700 340 108,90 24,5820 44,7440
326 108,90 23,5698 42,9016 341 108,90 24,6543 44,8756
327 108,90 23,6421 43,0332 342 108,90 24,7266 45,0072
328 108,90 23,7144 43,1648 343 108,90 24,7989 45,1388
329 108,90 23,7867 43,2964 344 108,90 24,8712 45,2704
330 108,90 23,8590 43,4280 345 108,90 24,9435 45,4020
```

### pc124-cao-2016-02-11-travel-baremas p-e24172c63dd45c4a7977409e (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
Artikel 1. Deze cao is van toepassing op de werk- Article 1er• La présente convention collective de tra-
gevers van de ondernemingen die ressorteren onder vail s'applique aux employeurs des entreprises res-
het Paritair Comité voor het Bouwbedrijf en op de ar- sortissant à la Commission paritaire de la Construc-
beiders die zij tewerkstellen. tion et aux ouvriers qu'ils occupent.
Onder "arbeiders" verstaat men, de arbeiders en On entend par "ouvriers", les ouvriers et les ouvrières
arbeidsters tewerkgesteld krachtens een arbeids- occupés en vertu d'un contrat de travail d'ouvrier, vi-
overeenkomst voor werklieden, bedoeld in artikel 2 sé à l'article 2 de la loi du 3 juillet 1978 relative aux
van de wet van 3 juli 1978 betreffende de contrats de travail.
arbeidsovereenkomsten.
```

### pc124-cao-2016-02-11-travel-baremas p-8d994aa9657e5de7c9726964 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
Artikel 2. Deze cao heeft tot doel de cao van 12 juni Article 2. La présente CCT a pour but de modifier la
2014 betreffende de tegoemoetkoming in de CCT du 12 juin 2014 relative à l'intervention dans les
reiskosten (registratienummer: 123377/CO/124) te frais de déplacement (numéro d'enregistrement:
wijzigen. 123377/CO/124).
Hoofdstuk 2 - Wijzigende bepaling Chapitre 2 - Disposition modificative
```

### pc124-cao-2016-02-11-travel-baremas p-92c5224ff56643e9da7c8f5c (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
Artikel 3. Artikel 3, lid 2, van de voormelde cao van Article 3. L'article 3, alinéa 2, de la CGT précitée du
12 juni 2014 betreffende de tegoemoetkoming in de 12 juin 2014 relative à l'intervention dans les frais de
reiskosten, wordt vervangen door de volgende déplacement, est remplacé par la disposition
bepaling: suivante:
"Indien de berekeningswijze niet is vastgelegd op "Si le mode de calcul n'est pas fixé au niveau de l'en-
ondernemingsniveau of bij betwisting, wordt het treprise ou en cas de contestation, le nombre de kilo-
aantal te vergoeden kilometers bepaald: mètres à indemniser est alors déterminé:
- Tot 31 januari 2016 met toepassing van de - Jusqu'au 31 janvier 2016, à l'aide du calculateur
routeplanner Mappy beschikbaar op het internet d'itinéraires Mappy, disponible sur internet
(http://www.mappy.be); (http://www.mappy.be);
- Vanaf 1 februari 2016 met toepassing van de - A partir du 1er février 2016, à l'aide du calculateur
routeplanner Google Maps beschikbaar op het d'itinéraires Google Maps, disponible sur internet
internet (https://www.google.be/maps). Bij het (https://www.google.be/maps). Lors de l'usage de
gebruik van deze routeplanner moet rekening ce calculateur d'itinéraires, il y a lieu de tenir
gehouden worden met het reëel afgelegde compte du trajet réellement parcouru."
traject."
Tegemoetkoming reiskosten - CAO - 11/02/2016 - CCT -Intervention frais de déplacement - 1
Hoofdstuk 3 - Nieuwe barema's A en B Chapitre 3 - Nouveaux barèmes A et B
```

### pc124-cao-2016-02-11-travel-baremas p-9b9e9ab7b1f1726c8ca23618 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
Artikel 4. Conform artikel 4, 4e lid van de voormelde Article 4. Conformément à l'article 4, alinéa 4 de la
cao van 12 juni 2014, worden de bedragen van de CCT précitée du 12 juin 2014, les montants du
terugbetaling van de reiskosten aangepast aan de remboursement des frais de déplacement sont
wijziging van de tarieven van de NMBS per 1 februari adaptés à la modification des tarifs de la SNCB au
2016. De barema's A en B geldig vanaf 1 februari 1er février 2016. Les barèmes A et B valables à partir
2016 zijn als bijlage bij deze cao gevoegd. du 1er février 2016 sont mis en annexe de la présente
CCT.
Hoofdstuk 4 - Geldigheidsduur Chapitre 4 - Durée de validité
```

### pc124-cao-2016-02-11-travel-baremas p-d75b395b1f6d6ae1e89a6564 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
Artikel 5. Deze cao treedt in werking op 1 februari Article 5. La présente CCT entre en vigueur le
2016. 1er février 2016.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de dénonciation
opzegmodaliteiten als de voormelde cao van 12 juni sont identiques à celles de la CCT précitée du
2014 betreffende de tegoemoetkoming in de 12 juin 2014 relative à l'intervention dans les frais de
reiskosten, die zij wijzigt. déplacement, qu'elle modifie.
Tegemoetkoming reiskosten - CAO - 11/02/2016 - CCT -:-Intervention frais de déplacement - 2
Barème A: Ouvriers qui se déplacent par chemin de fer
Barema A: Arbeiders die met de trein reizen
(valable à partir du / geldig vanaf 01.02.2016)
Distance Déplacement Indemnité Distance Déplacement Indemnité
en km quotidien de mobilité en km uotidien de mobilité
Montant Montant journalier Montant Montant journalier
hebdomadaire hebdomadaire
1 10,05 39 36,00 3,3930
2 10,05 40 37,80 3,4800
3 10,05 41 37,80 3,5670
4 10,95 42 37,80 3,6540
5 11,85 0,4350 43 39,60 3,7410
6 12,60 0,5220 44 39,60 3,8280
```

### pc124-cao-2016-02-11-travel-baremas p-485696c976d3466102fc50ab (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
7 13,35 0,6090 45 39,60 3,9150
8 14,25 0,6960 46 41,40 4,0020
9 15,00 0,7830 47 41,40 4,0890
10 15,60 0,8700 48 41,40 4,1760
11 16,50 0,9570 49 43,50 4,2630
12 17,10 1,0440 50 43,50 4,3500
13 18,00 1,1310 51 43,50 4,4370
14 18,60 1,2180 52 44,70 4,5240
15 19,50 1,3050 53 44,70 4,6110
16 20,40 1,3920 54 44,70 4,6980
17 21,00 1,4790 55 45,90 4,7850
18 21,90 1,5660 56 . 45,90 4,8720
19 22,50 1,6530 57 45,90 4,9590
20 23,40 1,7400 58 47,40 5,0460
21 24,00 1,8270 59 47,40 5,1330
22 24,90 1,9140 60 47,40 5,2200
23 25,50 2,0010 61 49,20 5,3070
24 26,40 2,0880 62 49,20 5,3940
25 27,00 2,1750 63 49,20 5,4810
26 27,90 2,2620 64 49,20 5,5680
```

### pc124-travel-cao-binding-2015-04-10 p-35eb8cbe9a74438b62dc567b (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
″passager″. vergoeding passagier.
```

### pc124-travel-cao-binding-2015-04-10 p-14e191b543b3daaed826bb53 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
Art. 6. Le travailleur qui se déplace à vélo reçoit une indemnité de Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een
déplacement à bicyclette au lieu d’un remboursement des frais de fietsvergoeding in plaats van de terugbetaling van de reiskosten en de
déplacement et de l’indemnité de mobilité visés aux articles 4 et 5 de la mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze
présente convention collective de travail. L’indemnité de déplacement collectieve arbeidsovereenkomst. De fietsvergoeding bedraagt 0,22 EUR
à bicyclette s’élève à 0,22 EUR par kilomètre effectivement parcouru. per werkelijk afgelegde kilometer.
```

### pc124-travel-cao-binding-2015-04-10 p-23058a67c2b04ad83fecbe2f (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
Art. 7. L’intervention patronale est scindée pour sa comptabilisation Art. 7. De patronale tussenkomst wordt, voor wat betreft zijn
en deux parties. La première concerne le déplacement normal courant berekeningswijze, in twee delen gesplitst. Het eerste deel betreft de
entre le domicile et le siège social ou l’endroit de prise en charge. La normale verplaatsing tussen de woonplaats en de sociale zetel of de
deuxième concerne le déplacement excédentaire jusqu’au chantier. opstapplaats. Het tweede deel betreft de ex-sedentaire verplaatsing tot
aan de werf.
```

### joint-committees-royal-decree-1978-07-05 p-13e62444c095453b7a842f99 (context by lk-40f2c2a3-e1df-4b4b-9828-8d8350c9f022)

```text
_ samengeperste, vloeibaar gemaakte en opgeloste gassen, met uitzondering van petroleumprodukten;
_ kantoorprodukten en -benodigdheden;
_ extractie van plantaardige en dierlijke derivaten;
_ fabricage van minerale oliën en vetten, met uitzondering van de bedrijven welke onder de bevoegdheid van het Paritair Comité voor de petroleumnijverheid en -handel ressorteren;
_ laboratoria voor industriële analyse van produkten, van de hinder en van de verontreiniging;
_ de studiebureaus die materies behandelen welke verband houden met de scheikundige nijverheid;
_ alle toepassingen en afgeleide produkten van de kernnijverheid, de centrales die energie voortbrengen uitgezonderd;
_ scheikundige technologie;
_ exploitatie, industriële behandeling en terugwinning van afvalstoffen, nevenprodukten en bezinksels door fysico-scheikundige en/of scheikundige procédés;
_ verpakking in aërosols van produkten die niet voor de voeding bestemd zijn;
_ verwerking en/of bewerking van kunstmatige en synthetische plastische stoffen, met inbegrip van de fabricage, in hoofdzaak, van kunstbloemen in plastiek;
_ reinigen van opslagtanks door fysico-scheikundige en/of scheikundige procédés;
_ latexeren, voor zover deze activiteit niet vermeld is onder een ander paritair comité, het Aanvullend Paritair Comité voor de werklieden uitgezonderd.) <KB 1981-06-05/02, art. 4, 002>
----------
(1)<KB 2014-07-21/07, art. 1, 012; Inwerkingtreding : 15-08-2014>
(2)<KB 2015-02-26/16, art. 1, 013; Inwerkingtreding : 15-08-2014>
```

### joint-committees-royal-decree-1978-07-05 p-64d886f52bb30a8074e1d8a5 (cited by lk-40f2c2a3-e1df-4b4b-9828-8d8350c9f022)

```text
Art. 2.Het aantal leden van de hierna opgesomde paritaire comités wordt als volgt vastgesteld :
1. [1 Het Paritair Comité voor de metaal-, machine- en elektrische bouw bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden.]1
2. Het Paritair Comité voor de scheikundige nijverheid bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden.
3. Het Paritair Comité voor de bedienden der metaalfabrikaten-nijverheid bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden.
4. Het Paritair Comité voor de bedienden uit de scheikundige nijverheid bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden.
----------
(1)<KB 2005-07-04/35, art. 1, 009; Inwerkingtreding : 06-12-2005>
```

### joint-committees-royal-decree-1978-07-05 p-7ff9f68555b0c56ba9b7fc67 (context by lk-40f2c2a3-e1df-4b4b-9828-8d8350c9f022)

```text
Art. 3. <Opheffingsbepaling>
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-fa0dc80aa82c0bd75bc3888c (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Belgisch Staatsblad
Inhoudstafel van 13 juli 2009
Numac : 2009202707
2009202707
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-390c85ab44cfae2b887dd1b0 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
28 JUNI 2009. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009, gesloten in de Nationale Arbeidsraad, betreffende de eco-cheques (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-9967b8fb2f8602d2ba767ce0 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009, gesloten in de Nationale Arbeidsraad, betreffende de eco-cheques.
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-0ba72f00b8fe57a147ab554b (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 28 juni 2009.
Van Koningswege :
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen,
Mevr. J. MILQUET
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009
Eco-cheques (Overeenkomst geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op het interprofessioneel akkoord van 22 december 2008 voor de onderhandelingen op sector- en ondernemingsvlak in de periode 2009-2010 - Bijdrage tot het herstel van het vertrouwen, meer bepaald de akkoorden van de sociale partners met betrekking tot de koopkracht van de werknemers;
Overwegende dat het interprofessioneel akkoord voorziet in de uitwerking van een regeling van vrijstelling, voor werkgever en werknemer, van belastingen en sociale bijdragen bij de toekenning van "groene cheques" (de zogenaamde eco-cheques) bestemd voor de aankoop van ecologische producten en diensten;
Overwegende dat de ecologische producten en diensten die met eco-cheques kunnen worden aangekocht, de informatieverstrekking aan de werknemers en de wijze van berekening van het aantal aan de werknemers toe te kennen ecocheques precies moeten worden vastgesteld;
Hebben de navolgende interprofessionele organisaties van werkgevers en van werknemers :
- het Verbond van Belgische Ondernemingen;
```

### nar-cao-98bis-binding-royal-decree p-0bf548b4b8466329d4433128 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Belgisch Staatsblad
Inhoudstafel van 8 april 2011
Numac : 2011200818
2011200818
```

### nar-cao-98bis-binding-royal-decree p-0325a09598a7521f177c334c (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
24 MAART 2011. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98bis-binding-royal-decree p-8f064015c3def3e5ce308fdd (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98bis-binding-royal-decree p-76449a3798067eaa40976d30 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 24 maart 2011.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
(Overeenkomst geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques;
Overwegende dat een aantal punten van de voornoemde collectieve arbeidsovereenkomst nr. 98 moeten worden verduidelijkt;
Overwegende dat daarnaast de lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden, bevestigd dient te worden en dat er een aantal verduidelijkingen in aangebracht moeten worden om ervoor te zorgen dat die lijst in de praktijk wordt nageleefd;
```

### nar-cao-98bis-binding-royal-decree p-a223af9fdb541f796edc7bd8 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 5. De lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden, welke lijst bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques is gevoegd, wordt vervangen door de lijst die als bijlage bij deze collectieve arbeidsovereenkomst is opgenomen.
```

### nar-cao-98bis-binding-royal-decree p-43b41a0812ed56aa7fc19e24 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011, met uitzondering van de artikelen 2 en 3, die van toepassing zijn op de ecocheques die vanaf 1 januari 2011 worden afgegeven.
Zij heeft dezelfde geldigheidsduur en kan volgens dezelfde termijnen en nadere regels worden opgezegd als de collectieve arbeidsovereenkomst die ze wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 24 maart 2011.
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
Bijlage 1 aan de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
LIJST VAN ECOLOGISCHE PRODUCTEN EN DIENSTEN DIE MET ECOCHEQUES AANGEKOCHT KUNNEN WORDEN
I. Energiebesparing
A. Aankoop en/of plaatsing (door geregistreerde aannemers) van producten en diensten die voldoen aan de criteria van de in artikel 145, 24°, van het Wetboek Inkomstenbelastingen bepaalde federale fiscale verminderingen met het oog op energiebesparing;
B. Producten en diensten die in een van de Gewesten op 30 september 2010 of later in aanmerking komen voor regionale subsidies in het kader van het beleid inzake rationeel energiegebruik, met inbegrip van de regionale subsidies voor de aankoop van energiezuinige elektrische apparaten;
C. Aankoop van producten die specifiek zijn bestemd voor de isolatie van woningen;
D. Aankoop van spaarlampen, tl-lampen en led-verlichting;
E. Elektrische apparaten die uitsluitend werken op zonne-energie of op handmatig geproduceerde energie;
F. Aankoop en plaatsing van beheerssystemen voor ventilatie van woningen, die voldoen aan de norm NBN 50-001 types C (met vraagsturing) en D (met warmteterugwinning).
II. Waterbesparing
A. Spaardouchekop;
B. Recuperatietank voor regenwater;
C. Hulpstuk voor waterbesparing op kranen;
D. Spoelbak voor toiletten met spaarknop.
III. Bevordering duurzame mobiliteit
```

### nar-cao-98bis-binding-royal-decree p-cfff90b2af1812ffddc76f8f (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
A. Plaatsing van roetfilters in personendieselwagens met bouwjaar tot en met 2005;
B. Plaatsing LPG-installatie in personenwagens;
C. Vervoersbewijzen voor openbaar vervoer, met uitzondering van abonnementen;
D. Aankoop en onderhoud van fietsen, met inbegrip van fietsen uitsluitend ondersteund door een elektrische hulpmotor, fietsonderdelen en fietstoebehoren; aankoop en onderhoud van elektrische scooters;
E. Cursussen ecodriving;
F. Verplaatsingen met de autocar.
IV. Afvalbeheer
A. Aankoop van oplaadbare, draagbare NiMH-batterijen en van oplaadtoestellen voor dergelijke batterijen;
B. Compostvat of compostbak;
C. Producten die volledig bestaan uit composteerbaar of biologisch afbreekbaar materiaal, die voldoen aan de norm NBN EN 13432, alsook wasbare luiers;
D. Papier dat voor 100 pct. gerecycleerd is en dat ongebleekt of TCF-gebleekt is.
V. Bevordering van ecodesign : producten en diensten met het Europese ecolabel of het EU-logo voor biologische productie
VI. Bevordering van de aandacht voor de natuur
A. Aankoop van duurzaam geëxploiteerd hout (FSC of PEFC) of houtproducten gemaakt uit duurzaam geëxploiteerd hout, alsook papier dat geproduceerd is met gerecycleerde vezels of met verse vezels afkomstig van duurzaam geëxploiteerd hout;
B. Aankoop van bomen en buitenplanten, bloembollen en zaden voor buiten, niet gemotoriseerde tuingereedschappen, potgrond, teelaarde en compost die voldoet aan de door de Gewesten gestelde voorwaarden, alsook meststoffen met biogarantie.
Gezien om te worden gevoegd bij het koninklijk besluit van 24 maart 2011.
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
Bijlage 2 aan de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
WIJZIGING VAN DE COMMENTAAR BIJ DE COLLECTIEVE ARBEIDSOVEREENKOMST NR. 98 VAN 20 FEBRUARI 2009 BETREFFENDE DE ECOCHEQUES
```

### nar-cao-98ter-binding-royal-decree p-ce91947b877ffddd96046846 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Belgisch Staatsblad
Inhoudstafel van 12 mei 2015
Numac : 2015201872
2015201872
```

### nar-cao-98ter-binding-royal-decree p-ec5467d87fb32be996214afe (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
28 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98ter-binding-royal-decree p-7f5886f6994629f85ded33c7 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98ter-binding-royal-decree p-25ccd029996920cbad3327d9 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 28 april 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlagen
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 2 april 2015 onder het nummer 126264/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300;
Overwegende dat de sociale gesprekspartners zich overeenkomstig artikel 4 van de collectieve arbeidsovereenkomst nr. 98 ertoe verbinden om de twee jaar te evalueren of de lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden inhoudelijk moet worden bijgewerkt;
Overwegende dat bij die evaluatie rekening moet worden gehouden met de nieuwe ecologische inzichten en beleidsontwikkelingen, maar ook met de nood aan stabiliteit van het stelsel van de ecocheques;
```

### nar-cao-98ter-binding-royal-decree p-586aeeb93fece27620909009 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden, welke lijst bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques is gevoegd, wordt vervangen door de lijst die als bijlage bij deze collectieve arbeidsovereenkomst is opgenomen.
```

### nar-cao-98ter-binding-royal-decree p-341a923af0fd8cf608887150 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juni 2015.
Zij is gesloten voor onbepaalde tijd. Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden er zich toe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken.
Gezien om te worden gevoegd bij het koninklijk besluit van 28 april 2015.
De Minister van Werk,
K. PEETERS
Bijlage aan de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
Lijst van producten en diensten die met ecocheques aangekocht kunnen worden
I. Energiebesparing
A. Aankoop en/of plaatsing (door geregistreerde aannemers) van producten en diensten die voldoen aan de criteria van de in artikel 145, 24° van het Wetboek Inkomstenbelastingen bepaalde federale fiscale verminderingen met het oog op energiebesparing;
B. Aankoop en plaatsing van de volgende producten met het Europese energielabel vanaf de klasse :
- A++ : * huishoudelijke afwasmachines;
* koelkasten, diepvriezers en combinaties daarvan;
* huishoudelijke wasmachines, droogtrommels en combinaties daarvan;
- A+ : televisies, ovens en afzuigkappen, ruimteverwarmingstoestellen en warmwatertoestellen;
- B : stofzuigers en elektrische lampen, verlichtingsarmaturen en ledverlichting;
C. Aankoop van producten die specifiek bestemd zijn voor de isolatie van woningen;
D. Bouw en renovatie van woningen met een energienorm die voldoet aan de Europese criteria voor bijna-energieneutrale gebouwen of passiefwoningen;
E. Aankoop van producten en diensten die zorgen voor energiebesparing in woningen, namelijk hoogrendementsketels, systemen voor warmteregeling en thermostatische kranen, hoogrendementsglas (U-waarde van maximum 0,8), energie-audits, audits via infraroodthermografie en luchtdichtheidstests;
F. Aankoop van apparaten die consumenten bewust maken van hun energieverbruik en apparaten die de energie registreren en meten;
G. Aankoop en plaatsing van beheerssystemen voor ventilatie van woningen, die voldoen aan de norm NBN 50-001 types C (met vraagsturing) en D (met warmteterugwinning).
```

### nar-cao-98ter-binding-royal-decree p-bfce02d3fb30f09c2d7c0c9d (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
II. Hernieuwbare energie
A. Elektrische apparaten die uitsluitend werken op zonne-energie of op handmatig geproduceerde energie;
B. Aankoop en plaatsing van producten voor huishoudelijk gebruik waarmee hernieuwbare energie kan worden opgewekt, namelijk fotovoltaïsche panelen, zonneboilers, zonnecollectoren, warmtepompen en windturbines, inclusief meters en omvormers om die producten aan het elektriciteitsnet te koppelen.
III. Waterbesparing en -beheer
A. Spaardouchekop;
B. Recuperatietank voor regenwater;
C. Hulpstuk voor waterbesparing op kranen;
D. Spoelbak voor toiletten met spaarknop;
E. Aankoop en plaatsing van grastegels (met honingraatstructuur) en waterdoorlatende tegels.
IV. Bevordering duurzame mobiliteit
A. Plaatsing van roetfilters in personendieselwagens met bouwjaar tot en met 2005;
B. Plaatsing van een lpg-installatie in personenwagens;
C. Vervoerbewijzen voor openbaar vervoer, met uitzondering van abonnementen;
D. Huur, aankoop en onderhoud van fietsen, met inbegrip van fietsen uitsluitend ondersteund door een elektrische hulpmotor, fietsonderdelen en fietstoebehoren. Huur, aankoop en onderhoud van elektrische scooters;
E. Diensten voor de terbeschikkingstelling van - al dan niet elektrische - deelfietsen en -auto's zonder chauffeur;
F. Cursussen ecodriving;
G. Verplaatsingen met de autocar;
H. Aankoop en plaatsing van herlaadpalen om een elektrisch voertuig op te laden.
V. Afvalbeheer
A. Aankoop van oplaadbare, draagbare NiMH-batterijen en van oplaadtoestellen voor dergelijke batterijen;
```

### nar-cao-98quater-binding-royal-decree p-c6874a2f1c7be700e57f7ae8 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Belgisch Staatsblad
Inhoudstafel van 2 juni 2016
Numac : 2016201848
2016201848
```

### nar-cao-98quater-binding-royal-decree p-bdb071551c369ae0af1abc49 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
13 MEI 2016. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98quater-binding-royal-decree p-86f6fc0fa8b6b25f1ef7f817 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98 quater van 26 januari 2016, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98quater-binding-royal-decree p-2c0f285dbe05bef0cf6ed745 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 13 mei 2016.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlagen
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, en nr. 98ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300;
Overwegende dat de sociale gesprekspartners zich overeenkomstig artikel 4 van de collectieve arbeidsovereenkomst nr. 98 ertoe verbinden om de twee jaar te evalueren of de lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden inhoudelijk moet worden bijgewerkt;
Overwegende dat bij die evaluatie rekening moet worden gehouden met de nieuwe ecologische inzichten en beleidsontwikkelingen, maar ook met de nood aan stabiliteit van het stelsel van de ecocheques;
```

### nar-cao-98quater-binding-royal-decree p-7e3341965c1cb118b008acf1 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden, welke lijst bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques is gevoegd, wordt vervangen door de lijst die als bijlage bij deze collectieve arbeidsovereenkomst is opgenomen.
```

### nar-cao-98quater-binding-royal-decree p-926c821dae659c6152e6c31c (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 maart 2016.
Zij is gesloten voor onbepaalde tijd. Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden er zich toe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken.
Gezien om te worden gevoegd bij het koninklijk besluit van 13 mei 2016.
De Minister van Werk,
K. PEETERS
Bijlage aan de collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
Lijst van producten en diensten die met ecocheques aangekocht kunnen worden.
I. Energiebesparing
A. Aankoop, plaatsing en herstelling van de volgende producten met het Europese energielabel vanaf de klasse :
- A++ : * huishoudelijke afwasmachines;
* koelkasten, diepvriezers en combinaties daarvan;
* huishoudelijke wasmachines, droogtrommels en combinaties daarvan;
- A+ : televisies, ovens en afzuigkappen, ruimteverwarmingstoestellen en warmwatertoestellen;
- B : stofzuigers en elektrische lampen, verlichtingsarmaturen en ledverlichting;
B. Aankoop en plaatsing van producten die specifiek bestemd zijn voor de isolatie van woningen;
C. Bouw en renovatie van woningen met een energienorm die voldoet aan de Europese criteria voor bijna-energieneutrale gebouwen of passiefwoningen;
D. Aankoop van diensten en aankoop, plaatsing, herstelling en onderhoud van producten die zorgen voor energiebesparing in woningen, namelijk hoogrendementsketels, systemen voor warmteregeling en thermostatische kranen, hoogrendementsglas (U-waarde van maximum 0,8), energie-audits, audits via infraroodthermografie en luchtdichtheidstests;
E. Aankoop, plaatsing, herstelling en onderhoud van apparaten die consumenten bewust maken van hun energieverbruik en apparaten die de energie registreren en meten;
F. Aankoop, plaatsing, herstelling en onderhoud van beheerssystemen voor ventilatie van woningen, die voldoen aan de norm NBN 50-001 types C (met vraagsturing) en D (met warmteterugwin-ning).
II. Hernieuwbare energie
```

### nar-cao-98quater-binding-royal-decree p-aa6783e725b8a85ec11c4a07 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
A. Aankoop, plaatsing, herstelling en onderhoud van elektrische apparaten die uitsluitend werken op zonne-energie of op handmatig geproduceerde energie;
B. Aankoop en plaatsing van producten voor huishoudelijk gebruik waarmee hernieuwbare energie kan worden opgewekt, namelijk fotovoltaïsche panelen, zonneboilers, zonnecollectoren, warmtepompen en windturbines, inclusief meters en omvormers om die producten aan het elektriciteitsnet te koppelen.
III. Waterbesparing en -beheer
A. Aankoop en plaatsing van spaardouchekoppen;
B. Aankoop, plaatsing, herstelling en onderhoud van recuperatietanks voor regenwater;
C. Aankoop, plaatsing en herstelling van hulpstukken voor waterbesparing op kranen;
D. Aankoop, plaatsing en herstelling van spoelbakken voor toiletten met spaarknop;
E. Aankoop en plaatsing van grastegels (met honingraatstructuur) en waterdoorlatende tegels.
IV. Bevordering duurzame mobiliteit
A. Aankoop, plaatsing, herstelling en onderhoud van roetfilters in personendieselwagens met bouwjaar tot en met 2005;
B. Aankoop, plaatsing, herstelling en onderhoud van een LPG-installatie in personenwagens;
C. Aankoop van vervoerbewijzen voor openbaar vervoer, met uitzondering van abonnementen;
D. Huur, aankoop, herstelling en onderhoud van fietsen, met inbegrip van fietsen uitsluitend ondersteund door een elektrische hulpmotor, aankoop van fietsonderdelen en fietstoebehoren. Huur, aankoop, herstelling en onderhoud van elektrische scooters;
E. Diensten voor de terbeschikkingstelling van - al dan niet elektrische - deelfietsen en -auto's zonder chauffeur;
F. Cursussen ecodriving;
G. Verplaatsingen met de autocar;
H. Aankoop, plaatsing en herstelling van herlaadpalen om een elektrisch voertuig op te laden, met inbegrip van de aankoop van kabels die specifiek bestemd zijn voor aansluiting op die palen en van abonnementen die uitsluitend bestemd zijn voor aansluiting op die palen, met uitsluiting van de kosten van het elektrisch verbruik.
V. Afvalbeheer
A. Aankoop van oplaadbare, draagbare NiMH-batterijen en van oplaadtoestellen voor dergelijke batterijen;
B. Aankoop van compostvaten of compostbakken;
```

### nar-cao-98quinquies-binding-royal-decree p-c4f1df8286b13d458fc8cfa1 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Belgisch Staatsblad
Inhoudstafel van 21 november 2017
Numac : 2017205666
2017205666
```

### nar-cao-98quinquies-binding-royal-decree p-5c6bfb61da4b6a32d7f1ee80 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
2 NOVEMBER 2017. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98quinquies-binding-royal-decree p-6ba58bf9edc28d94a63e89c7 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98quinquies-binding-royal-decree p-099fa2cd2fb1d38ed95738e2 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Ciergnon, 2 november 2017.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300 en de collectieve arbeidsovereenkomst nr. 98 quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300;
Overwegende het advies nr. 2.029 van 24 maart 2017 en het advies nr. 2.033 van 23 mei 2017 van de Nationale Arbeidsraad;
Overwegende dat de sociale gesprekspartners de doelstelling willen bevestigen die ze hebben vastgesteld bij de uitwerking van het stelsel van de ecocheques, namelijk een verhoging van de koopkracht van de werknemers door de toekenning van een voordeel dat specifiek bestemd is voor de aankoop van producten of diensten met een ecologische toegevoegde waarde;
```

### nar-cao-98quinquies-binding-royal-decree p-4007d099463a71e141308a51 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98quinquies-binding-royal-decree p-78bd0146e62f2e5b7f60afc4 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 3. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juni 2017.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken.
Gezien om te worden gevoegd bij het koninklijk besluit van 2 december2017.
De Minister van Werk,
K. PEETERS
Bijlage aan de collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
WIJZIGING VAN DE COMMENTAAR VAN DE COLLECTIEVE ARBEIDSOVEREENKOMST NR. 98 VAN 20 FEBRUARI 2009 BETREFFENDE DE ECOCHEQUES
Op 23 mei 2017 hebben de in de Nationale Arbeidsraad vertegenwoordigde werkgevers- en werknemersorganisaties een collectieve arbeidsovereenkomst gesloten tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
Die wijziging heeft meer bepaald tot doel de lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden te verbeteren en te vereenvoudigen. Met de eventueel aangepaste lijst zal zo rekening kunnen worden gehouden tijdens de tweejaarlijkse sectorale onderhandelingscycli.
De in de Nationale Arbeidsraad vertegenwoordigde werkgevers- en werknemersorganisaties hebben het dan ook noodzakelijk geacht de commentaar bij artikel 4 van de collectieve arbeidsovereenkomst nr. 98 te vervangen door de volgende commentaar :
"Commnetaar
De producten en diensten die zijn opgenomen in de in artikel 3 van deze overeenkomst genoemde lijst beantwoorden aan de huidige milieu-uitdagingen. Die lijst kan worden aangepast in het licht van eventuele ontwikkelingen.
Zo zullen de sociale gesprekspartners een discussie ten gronde voeren over een eventuele aanpassing van de lijst aan de nieuwe ecologische inzichten en de beleidsontwikkelingen inzake ecologische innovatie.
Met het oog op verbetering van de lijst, zal die evaluatie om de twee jaar, in de even jaren, plaatsvinden. Met de eventueel aangepaste lijst zal zo rekening kunnen worden gehouden tijdens de tweejaarlijkse sectorale onderhandelingscycli.
Die evaluatie kan gebeuren op basis van voorstellen van de bevoegde overheden en andere concrete aanpassingsvoorstellen die voldoen aan de door de Nationale Arbeidsraad vastgestelde criteria en die rechtstreeks aan de Nationale Arbeidsraad worden bezorgd uiterlijk op 30 juni van het jaar waarin de betreffende evaluatie plaatsvindt, meer bepaald op 30 juni van elk even jaar."
Gezien om te worden gevoegd bij het koninklijk besluit van 2 november 2017.
De Minister van Werk,
K. PEETERS
Voor de raadpleging van de tabel, zie beeld
```

### nar-cao-98quinquies-binding-royal-decree p-d6e112d967411fc054a14f41 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2017/11/02/2017205666/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 21 november 2017
JUSTEL - Geconsolideerde wetgeving
```

### nar-cao-98-6-binding-royal-decree p-7329d59733de197a87da3b3b (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Belgisch Staatsblad
Inhoudstafel van 10 september 2019
Numac : 2019203597
2019203597
```

### nar-cao-98-6-binding-royal-decree p-30b91749a4e601443abab079 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
17 AUGUSTUS 2019. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98-6-binding-royal-decree p-1ec87aac8db70a1702e6515d (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98-6-binding-royal-decree p-1d78937227fd389374f7a8b5 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 17 augustus 2019.
FILIP
Van Koningswege :
De Minister van Werk,
W. BEKE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 24 juli 2019 onder het nummer 152788/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300, de collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300 en de collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017 geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300;
Overwegende de adviezen nr. 2.029 van 24 maart 2017, nr. 2.033 van 23 mei 2017, nr. 2.096 van 25 september 2018 en het advies nr. 2.136 van 16 juli 2019;
Overwegende dat de sociale gesprekspartners de doelstelling willen bevestigen die ze hebben vastgesteld bij de uitwerking van het stelsel van de ecocheques, namelijk een verhoging van de koopkracht van de werknemers door de toekenning van een voordeel dat specifiek bestemd is voor de aankoop van producten of diensten met een ecologische toegevoegde waarde;
```

### nar-cao-98-6-binding-royal-decree p-3c817461f5d9f562cd611ce3 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van de producten en diensten die met ecocheques kunnen worden aangekocht, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98-6-binding-royal-decree p-57fdc94e2ecd497d7a3640df (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2019.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken.
Gezien om te worden gevoegd bij het koninklijk besluit van 17 augustus 2019.
De Minister van Werk,
W. BEKE
Voor de raadpleging van de tabel, zie beeld
```

### nar-cao-98-6-binding-royal-decree p-f1b03c69589d5da75389bed2 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2019/08/17/2019203597/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 10 september 2019
JUSTEL - Geconsolideerde wetgeving
```

### nar-cao-98-7-binding-royal-decree p-9b89e84d9261eef6c534f668 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Belgisch Staatsblad
Inhoudstafel van 5 mei 2021
Numac : 2021040985
2021040985
```

### nar-cao-98-7-binding-royal-decree p-ee7ca24a0d5aee308b5ab8db (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
28 MAART 2021. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98-7-binding-royal-decree p-3ec08ae0a8e341f42ace8295 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98-7-binding-royal-decree p-4b580abee8b49c8279754b3d (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 28 maart 2021.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 11 maart 2021 onder het nummer 163667/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300, de collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300, de collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017 geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300 en de collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019 geregistreerd op 24 juli 2019 onder het nummer 152788/CO/300;
Overwegende de adviezen nr. 2.029 van 24 maart 2017, nr. 2.033 van 23 mei 2017, nr. 2.136 van 16 juli 2019 en het advies nr. 2.200 van 3 maart 2021;
Overwegende dat de sociale gesprekspartners de doelstelling willen bevestigen die ze hebben vastgesteld bij de uitwerking van het stelsel van de eco-cheques, namelijk een verhoging van de koopkracht van de werknemers door de toekenning van een voordeel dat specifiek bestemd is voor de aankoop van producten of diensten met een ecologische toegevoegde waarde;
```

### nar-cao-98-7-binding-royal-decree p-3a4e374f69739b707e031544 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van de ecologische producten en diensten die met ecocheques kunnen worden aangekocht, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98-7-binding-royal-decree p-00ba43d494087481825e7e35 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 maart 2021.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken.
Overeenkomstig artikel 14 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, wat de ondertekening van deze collectieve arbeidsovereenkomst betreft, worden de handtekeningen van de personen die ze sluiten in naam van de werknemersorganisaties enerzijds en in naam van de werkgeversorganisaties anderzijds, vervangen door de notulen van de vergadering die zijn goedgekeurd door de leden en ondertekend door de voorzitter en de secretaris.
Gezien om te worden gevoegd bij het koninklijk besluit van28 maart 2021.
De Minister van Werk,
P.-Y. DERMAGNE
Voor de raadpleging van de tabel, zie beeld
Gezien om te worden gevoegd bij het koninklijk besluit van 28 maart 2021.
De Minister van Werk,
P.-Y. DERMAGNE
```

### nar-cao-98-7-binding-royal-decree p-8bfbfc214a0bd4724bfa31bf (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2021/03/28/2021040985/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 5 mei 2021
JUSTEL - Geconsolideerde wetgeving
```

### nar-cao-98-8-binding-royal-decree p-24a821084011ec46a41e6410 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Belgisch Staatsblad
Inhoudstafel van 4 oktober 2021
Numac : 2021032799
2021032799
```

### nar-cao-98-8-binding-royal-decree p-7ba63ca8ba87eef5192a2642 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
16 SEPTEMBER 2021. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98-8-binding-royal-decree p-8b851c0eba6efc98921ef842 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98-8-binding-royal-decree p-5de1a33250e2ad29345bc8f3 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 16 september 2021.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 30 augustus 2021 onder het nummer 166860/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300, de collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300, de collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017, geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300 en de collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019, geregistreerd op 24 juli 2019 onder het nummer 152788/CO/300 en de collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021, geregistreerd op 11 maart 2021 onder het nummer 163667/CO/300;
Overwegende de adviezen nr. 2.029 van 24 maart 2017, nr. 2.033 van 23 mei 2017, nr. 2.136 van 16 juli 2019, nr. 2.200 van 3 maart 2021 en nr. 2.232 van 13 juli 2021;
Overwegende dat de sociale gesprekspartners de doelstelling willen bevestigen die ze hebben vastgesteld bij de uitwerking van de ecocheques, namelijk een verhoging van de koopkracht van de werknemers door de toekenning van een voordeel dat specifiek bestemd is voor de aankoop van producten of diensten met een ecologische toegevoegde waarde;
```

### nar-cao-98-8-binding-royal-decree p-99b3db3348407e4c3656c3d6 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van de ecologische producten en diensten die met ecocheques kunnen worden aangekocht, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98-8-binding-royal-decree p-3d19feb0d5ffac103379c165 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2021.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe die binnen een maand na ontvangst ervan, in de Nationale Arbeidsraad te bespreken.
Overeenkomstig artikel 14 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, wat de ondertekening van deze collectieve arbeidsovereenkomst betreft, worden de handtekeningen van de personen die ze sluiten in naam van de werknemersorganisaties enerzijds en in naam van de werkgeversorganisaties anderzijds, vervangen door de notulen van de vergadering die zijn goedgekeurd door de leden en ondertekend door de voorzitter en de secretaris.
Gezien om te worden gevoegd bij het koninklijk besluit van 16 september 2021.
De Minister van Werk,
P.-Y. DERMAGNE
Bijlage aan de collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
Voor de raadpleging van de tabel, zie beeld
Gezien om te worden gevoegd bij het koninklijk besluit van 16 september 2021.
De Minister van Werk,
P.-Y. DERMAGNE
```

### nar-cao-98-8-binding-royal-decree p-2d412b7d5ee77f640d75d2b4 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2021/09/16/2021032799/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 4 oktober 2021
JUSTEL - Geconsolideerde wetgeving
```

### nar-cao-98-9-binding-royal-decree p-640c6611ae21b30ca9d0f347 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Belgisch Staatsblad
Inhoudstafel van 5 mei 2022
Numac : 2022040424
2022040424
```

### nar-cao-98-9-binding-royal-decree p-f4dba7f3c4eb500407e70e26 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
15 MAART 2022. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98/9 van 21 december 2021, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98-9-binding-royal-decree p-38feeb012ece1c5ffd12c326 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/9 van 21 december 2021, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98-9-binding-royal-decree p-5b58962afe2f3c8648e38d42 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 15 mars 2022.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98/9 van 21 december 2021
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
(Overeenkomst geregistreerd op 1 februari 2022 onder het nummer 169873/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98 ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300, de collectieve arbeidsovereenkomst nr. 98 quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300, de collectieve arbeidsovereenkomst nr. 98 quinquies van 23 mei 2017 geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300, de collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019 geregistreerd op 24 juli 2019 onder het nummer 152788/CO/300, de collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021 geregistreerd op 11 maart 2021 onder het nummer 163667/CO/300 en de collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021 geregistreerd op 30 augustus 2021 onder het nummer 166860/CO/300;
Overwegende de adviezen nr. 2.029 van 24 maart 2017, nr. 2.033 van 23 mei 2017, nr. 2.136 van 16 juli 2019, nr. 2.200 van 3 maart 2021, nr. 2.232 van 13 juli 2021 en nr. 2.260 van 21 december 2021;
```

### nar-cao-98-9-binding-royal-decree p-39801ae455d5a3d3e7970e7d (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van de ecologische producten en diensten die met ecocheques kunnen worden aangekocht, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98-9-binding-royal-decree p-2d95d8de8c154837fd79c9a9 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2022.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe die binnen een maand na ontvangst ervan, in de Nationale Arbeidsraad te bespreken.
Overeenkomstig artikel 14 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, wat de ondertekening van deze collectieve arbeidsovereenkomst betreft, worden de handtekeningen van de personen die ze sluiten in naam van de werknemersorganisaties enerzijds en in naam van de werkgeversorganisaties anderzijds, vervangen door de notulen van de vergadering die zijn goedgekeurd door de leden en ondertekend door de voorzitter en de secretaris.
Gezien om te worden gevoegd bij het koninklijk besluit van 15 maart 2022.
De Minister van Werk,
P.-Y. DERMAGNE
Voor de raadpleging van de tabel, zie beeld
Gezien om te worden gevoegd bij het koninklijk besluit van 15 maart 2022.
De Minister van Werk,
P.-Y. DERMAGNE
```

### nar-cao-98-9-binding-royal-decree p-7db2e6487c1f6fe0fbea0f28 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2022/03/15/2022040424/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 5 mei 2022
JUSTEL - Geconsolideerde wetgeving
```

### nar-cao-98-10-binding-royal-decree p-a72c68c258597ffc3a325072 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Belgisch Staatsblad
Inhoudstafel van 28 juni 2023
Numac : 2023041347
2023041347
```

### nar-cao-98-10-binding-royal-decree p-b3e7137ad4b7debb013d3a52 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
7 APRIL 2023. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98/10 van 24 januari 2023, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98-10-binding-royal-decree p-387addab5ad0f1507e32e625 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/10 van 24 januari 2023, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98-10-binding-royal-decree p-fce53c01e6a31e23dcf220e6 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 7 april 2023.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98/10 van 24 januari 2023
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 9 februari 2023 onder het nummer 178037/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betref-fende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300, de collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300, de collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017, geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300, de collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019, geregistreerd op 24 juli 2019 onder het nummer 152788/CO/300, de collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021, geregistreerd op 11 maart 2021 onder het nummer 163667/CO/300, de collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021, geregistreerd op 30 augustus 2021 onder het nummer 166860/CO/300 en de collectieve arbeidsovereenkomst nr. 98/9 van 21 december 2021, geregistreerd op 1 februari 2022 onder het nummer 169873/CO/300;
Overwegende de adviezen nr. 2.029 van 24 maart 2017, nr. 2.033 van 23 mei 2017, nr. 2.136 van 16 juli 2019, nr. 2.200 van 3 maart 2021, nr. 2.232 van 13 juli 2021, nr. 2.260 van 21 december 2021 en nr. 2.302 van 28 juni 2022;
Overwegende dat de sociale gesprekspartners de doelstelling willen bevestigen die ze hebben vastgesteld bij de uitwerking van de ecocheques, namelijk een verhoging van de koopkracht van de werknemers door de toekenning van een voordeel dat specifiek bestemd is voor de aankoop van producten of diensten met een ecologische toegevoegde waarde;
```

### nar-cao-98-10-binding-royal-decree p-418fdbf0a8c6a33da728fa84 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van de ecologische producten en diensten die met ecocheques kunnen worden aangekocht, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98-10-binding-royal-decree p-d6c885cff4c687baf82e9301 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 maart 2023.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe die binnen een maand na ontvangst ervan, in de Nationale Arbeidsraad te bespreken.
Gezien om te worden gevoegd bij het koninklijk besluit van 7 april 2023.
De Minister van Werk,
P.-Y. DERMAGNE
Voor de raadpleging van de tabel, zie beeld
```

### nar-cao-98-10-binding-royal-decree p-848df57996a438754b2ac912 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2023/04/07/2023041347/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 28 juni 2023
JUSTEL - Geconsolideerde wetgeving
```

### nar-cao-98-11-binding-royal-decree p-1440328e1fe9e65e39d44fc0 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Belgisch Staatsblad
Inhoudstafel van 5 november 2025
Numac : 2025006046
2025006046
```

### nar-cao-98-11-binding-royal-decree p-b1498b677ceb930acab0a05f (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
23 OKTOBER 2025. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98/11 van 15 juli 2025, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98-11-binding-royal-decree p-79b8ae31c4163189bd011428 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/11 van 15 juli 2025, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98-11-binding-royal-decree p-ece692ae53ccbed5feed3516 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 23 oktober 2025.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98/11 van 15 juli 2025
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 28 juli 2025 onder het nummer 194641/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98 ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300, de collectieve arbeidsovereenkomst nr. 98 quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300, de collectieve arbeidsovereenkomst nr. 98 quinquies van 23 mei 2017, geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300, de collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019, geregistreerd op 24 juli 2019 onder het nummer 152788/CO/300, de collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021, geregistreerd op 11 maart 2021 onder het nummer 163667/CO/300, de collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021, geregistreerd op 30 augustus 2021 onder het nummer 166860/CO/300, de collectieve arbeidsovereenkomst nr. 98/9 van 21 december 2021, geregistreerd op 1 februari 2022 onder het nummer 169873/CO/300 en de collectieve arbeidsovereenkomst nr. 98/10 van 24 januari 2023, geregistreerd op 9 februari 2023 onder het nummer 178037/CO/300;
Overwegende de adviezen nr. 2.029 van 24 maart 2017, nr. 2.033 van 23 mei 2017, nr. 2.136 van 16 juli 2019, nr. 2.200 van 3 maart 2021, nr. 2.232 van 13 juli 2021, nr. 2.260 van 21 december 2021, nr. 2.302 van 28 juni 2022, nr. 2.344 van 24 januari 2023, nr. 2.436 van 17 december 2024 en nr. 2.452 van 15 juli 2025;
Overwegende dat de sociale gesprekspartners de doelstelling willen bevestigen die ze hebben vastgesteld bij de uitwerking van de ecocheques, namelijk een verhoging van de koopkracht van de werknemers door de toekenning van een voordeel dat specifiek bestemd is voor de aankoop van producten of diensten met een ecologische toegevoegde waarde;
```

### nar-cao-98-11-binding-royal-decree p-4239d03e7b615ff4bed59c27 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. . De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van de ecologische producten en diensten die met ecocheques kunnen worden aangekocht, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98-11-binding-royal-decree p-8fd3eef2de1663bf6c6a96c0 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 15 juli 2025.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe die binnen een maand na ontvangst ervan, in de Nationale Arbeidsraad te bespreken.
Gezien om te worden gevoegd bij het koninklijk besluit van 23 oktober 2025.
De Minister van Werk,
D. CLARINVAL
Voor de raadpleging van de tabel, zie beeld
Gezien om te worden gevoegd bij het koninklijk besluit van 23 oktober 2025.
De Minister van Werk,
D. CLARINVAL
```

### nar-cao-98-11-binding-royal-decree p-26d0e5390e141a63ce3e1972 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2025/10/23/2025006046/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 5 november 2025
JUSTEL - Geconsolideerde wetgeving
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-078bc36012699945ab3a048e (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Dossiernummer : 2026032203
Naar boven
Naar boven
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-c8c41ec594c56cff3fc5e8f4 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Titel
2026002149
22 MAART 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 1 april 2026
Nummer: 2026002149
bladzijde: 19635
Dossiernummer: 2026-03-22/03
Inwerkingtreding : 1 juni 2026
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-f1edbaaf037d1fddbc033c6c (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Inhoudstafel
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-cdd8aad6fcd5f27157c0497b (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Tekst
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-1fa3e03fc7828621cdb9f92b (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-72626e88560c1320dd710dba (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
BIJLAGE.
Art. N. Bijlage.
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 12 maart 2026 onder het nummer 198462/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300, de collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300, de collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017, geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300, de collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019, geregistreerd op 24 juli 2019 onder het nummer 152788/CO/300, de collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021, geregistreerd op 11 maart 2021 onder het nummer 163667/CO/300, de collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021, geregistreerd op 30 augustus 2021 onder het nummer 166860/CO/300, de collectieve arbeidsovereenkomst arbeidsovereenkomst nr. 98/9 van 21 december 2021, geregistreerd op 1 februari 2022 onder het nummer 169873/CO/300, de collectieve arbeidsovereenkomst nr. 98/10 van 24 januari 2023, geregistreerd op 9 februari 2023 onder het nummer 178037/CO/300 en de collectieve arbeidsovereenkomst nr. 98/11 van 15 juli 2025, geregistreerd op 28 juli 2025 onder het nummer 194641/CO/300;
Overwegende de adviezen nr. 2.029 van 24 maart 2017, nr. 2.033 van 23 mei 2017, nr. 2.136 van 16 juli 2019, nr. 2.200 van 3 maart 2021, nr. 2.232 van 13 juli 2021, nr. 2.260 van 21 december 2021, nr. 2.302 van 28 juni 2022, nr. 2.344 van 24 januari 2023, nr. 2.436 van 17 december 2024, nr. 2.452 van 15 juli 2025 en nr. 2.479 van 24 februari 2026;
Overwegende dat de sociale gesprekspartners de doelstelling willen bevestigen die ze hebben vastgesteld bij de uitwerking van de ecocheques, namelijk een verhoging van de koopkracht van de werknemers door de toekenning van een voordeel dat specifiek bestemd is voor de aankoop van producten of diensten met een ecologische toegevoegde waarde;
Overwegende dat de lijst van de producten en diensten die met ecocheques aangekocht kunnen worden, exhaustief en limitatief is en transparant, duidelijk en makkelijk toepasbaar moet zijn;
Overwegende dat de stabiliteit van de lijst, die voortaan in principe om de twee jaar in de even jaren wordt geëvalueerd, moet worden gewaarborgd;
Overwegende dat de sociale gesprekspartners evenwel zijn overeengekomen dat toekomstige evaluaties van de lijst, als daar reden toe is, op kortere termijn kunnen worden opgestart;
Overwegende dat de sociale gesprekspartners zich er in het advies nr. 2.452 van 15 juli 2025 toe hebben verbonden de rubriek "Energievriendelijke elektro" van de lijst te herzien, op basis van de resultaten van een grondige analyse van de gegevens over de beschikbaarheid op de Belgische markt, per energieklasse, van elektrische apparaten met het Europese energielabel;
Overwegende dat bij die analyse rekening werd gehouden met zowel de EPREL-gegevens van de FOD Economie als met de resultaten van een grondig onderzoek door de Nationale Arbeidsraad naar zowel de beschikbaarheid in een aantal winkels (aantal modellen) als de prijzen van bepaalde elektrische apparaten, uitgesplitst per energieklasse;
Overwegende dat de sociale gesprekspartners de lijst bovendien evalueren rekening houdend met opvallende evoluties van bepaalde ecologische opvattingen, met name op het gebied van duurzame consumptie en productie;
Overwegende de evaluatiecriteria die door de sociale gesprekspartners zijn ontwikkeld in het advies nr. 1.928 van 24 maart 2015 en in hun daaropvolgende adviezen, waaronder het advies nr. 2.479 van 24 februari 2026, voor het al dan niet opnemen van labels in de lijst;
Hebben de navolgende interprofessionele organisaties van werkgevers en werknemers :
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-15d3e96dc609065281927e5f (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van de ecologische producten en diensten die met ecocheques kunnen worden aangekocht, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-ba66c865b45a030a31288ab4 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juni 2026.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe die binnen een maand na ontvangst ervan, in de Nationale Arbeidsraad te bespreken.
(Beeld niet opgenomen om technische redenen, zie B.St. van 01-04-2026, p. 19638)(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-3eb9b22483b791b64c14a430 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Handtekening
Gegeven te Brussel, 22 maart 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
```

### nar-cao-98-eco-cheques-coordinated p-e07471d84f5cdf2657b6e287 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
GECOÖRDINEERDE VERSIE
COLLECTIEVE ARBEIDSOVEREENKOMST NR. 98 VAN 20 FEBRUARI 2009 BETREFFENDE DE
ECOCHEQUES, GEWIJZIGD DOOR DE COLLECTIEVE ARBEIDSOVEREENKOMSTEN NR. 98 BIS
VAN 21 DECEMBER 2010, NR. 98 TER VAN 24 MAART 2015, NR. 98 QUATER VAN 26 JANUARI
2016, NR. 98 QUINQUIES VAN 23 MEI 2017, NR. 98/6 VAN 16 JULI 2019, NR. 98/7 VAN 3 MAART 2021,
NR. 98/8 VAN 13 JULI 2021, NR. 98/9 VAN 21 DECEMBER 2021, NR. 98/10 VAN 24 JANUARI 2023 EN
NR. 98/11 VAN 15 JULI 2025
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van
de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op het interprofessioneel akkoord van 22 december 2008 voor de onderhandelingen op sector- en onderne-
mingsvlak in de periode 2009-2010 - Bijdrage tot het herstel van het vertrouwen, meer bepaald de akkoorden van
de sociale partners met betrekking tot de koopkracht van de werknemers;
Overwegende dat het interprofessioneel akkoord voorziet in de uitwerking van een regeling van vrijstelling, voor
werkgever en werknemer, van belastingen en sociale bijdragen bij de toekenning van "groene cheques" (de zoge-
naamde ecocheques) bestemd voor de aankoop van ecologische producten en diensten;
Overwegende dat de ecologische producten en diensten die met ecocheques kunnen worden aangekocht, de infor-
matieverstrekking aan de werknemers en de wijze van berekening van het aantal aan de werknemers toe te kennen
ecocheques precies moeten worden vastgesteld;
Hebben de navolgende interprofessionele organisaties van werkgevers en van werknemers …
```

### nar-cao-98-eco-cheques-coordinated p-2e26fec89ff4f034a7919f3b (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
op 20 februari 2009 in de Nationale Arbeidsraad de volgende collectieve arbeidsovereenkomst gesloten.
HOOFDSTUK I - ONDERWERP EN TOEPASSINGSGEBIED
```

### nar-cao-98-eco-cheques-coordinated p-aca41d850a24ab74d1ce55da (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 7
Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd. Zij treedt in werking op dezelfde dag als
de bepalingen van het koninklijk besluit tot invoeging van een artikel 19 quater in het koninklijk besluit van 28
november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
betreffende de maatschappelijke zekerheid der arbeiders.
Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van
een opzeggingstermijn van twaalf maanden.
Bij een opzegging blijft de in artikel 3 van deze overeenkomst genoemde lijst na de opzegging in ieder geval
gelden voor de ecocheques die al aan de werknemers werden toegekend.
De organisatie die het initiatief tot herziening of opzegging neemt, moet de redenen ervan aangeven en amende-
mentsvoorstellen indienen; de andere organisaties verbinden zich ertoe deze binnen een maand na ontvangst ervan
in de Nationale Arbeidsraad te bespreken.
Gedaan te Brussel, op twintig februari tweeduizend en negen.
***
Gelet op artikel 28 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de
paritaire comités, vraagt de Nationale Arbeidsraad dat deze overeenkomst bij koninklijk besluit algemeen verbin-
dend wordt verklaard, met uitzondering van artikel 4.
***
Inwerkingtreding van de collectieve arbeidsovereenkomsten tot wijziging van de cao nr. 98 :
- cao nr. 98 bis : 1 januari 2011, met uitzondering van de artikelen 2 en 3, die van toepassing zijn op de
```

### nar-cao-98-eco-cheques-coordinated p-3e96ce6746c054e9321c8cf1 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
ecocheques die vanaf 1 januari 2011 worden afgegeven.
- cao nr. 98 ter: 1 juni 2015.
- cao nr. 98 quater: 1 maart 2016
- cao nr. 98 quinquies: 1 juni 2017
- cao nr. 98/6: 1 september 2019
- cao nr. 98/7: 1 maart 2021
- cao nr. 98/8 : 1 september 2021
- cao nr. 98/9 : 1 januari 2022
- cao nr. 98/10 : 1 maart 2023
- cao nr. 98/11 : 15 juli 2025
7 Ingevoegd door collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010 (artikel 4).
cao 98/4. 15.07.2025
Bijlage: Lijst van de producten en diensten die met ecocheques aangekocht kunnen worden. In werking op 15 juli 2025 ©
ECOLOGISCHE PRODUCTEN & DIENSTEN
Duurzaam omgaan met energie en water Biologische producten
• Alle producten en diensten die er specifiek op gericht zijn om water en energie te besparen Biologische landbouw – Voedingsproducten
• Alle producten en diensten om woningen te isoleren (thermisch en akoestisch)
• Alle producten die uitsluitend werken op hernieuwbare energie of die hernieuwbare • Alle producten met het EU-logo voor biologische productie
energie kunnen opwekken
• Alle producten met het Biogarantie-label
```

### nar-cao-98-eco-cheques-coordinated p-87e08f1213616fdda2974ddf (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
• Alle producten gekocht in een Biogarantie-winkel
• Alle producten van de zee met het MSC-label
Energievriendelijke elektro
• Koelapparaten voor huishoudelijk gebruik
Cosmetica-, hygiëne- en verzorgings-, onderhoudsproducten
van klassen A, B, C of D
• Huishoudelijke vaatwassers van klassen
• Alle producten met het Ecogarantie-label
A, B of C
• Huishoudelijke wasmachines en huishoudelijke
• Alle producten met het COSMEBIO-label die over een “bio”-logo beschikken
was-droogcombinaties van klasse A
• Droogtrommels van klassen A of B
• Smartphones en slatecomputers (tablets)
van klasse A
• Elektronische beeldschermen, met inbegrip
Textielproducten
van televisies en schermen van klassen
A, B, C, D of E
• Alle textielproducten met het GOTS-label
```

### nar-cao-98-eco-cheques-coordinated p-639bf1442b17d71fe1f5834f (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 6 bis
Wanneer voor de referteperiode waarvoor ecocheques worden toegekend, het totale bedrag van die ecocheques
minder dan 10 euro bedraagt, kan de werkgever naar keuze die ecocheques effectief afgeven of dat bedrag, ver-
hoogd met 50 %, toevoegen aan het loon.] 7
HOOFDSTUK VI - SLOTBEPALINGEN
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-2f838152824b158e1801f9cd (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 5. De werknemers kunnen met eco-cheques alleen de producten of diensten van ecologische aard aankopen die expliciet opgenomen zijn in de bij deze overeenkomst gevoegde lijst.
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-7951e68d5925203bd4b7c35e (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 6. De interprofessionele organisaties die deze overeenkomst ondertekenen, verbinden zich ertoe jaarlijks na te gaan of de in artikel 3 van deze overeenkomst genoemde lijst met diensten en producten van ecologische aard moet worden aangevuld. Ze verbinden zich ertoe om de twee jaar te evalueren of die lijst inhoudelijk moet worden bijgewerkt.
Commentaar : de producten en diensten die zijn opgenomen in de in artikel 3 van deze overeenkomst genoemde lijst beantwoorden aan de huidige milieu-uitdagingen. Die lijst kan worden aangepast in het licht van eventuele ontwikkelingen. Zo zullen de sociale partners ieder jaar nagaan of er ecologische diensten en producten aan de lijst moeten worden toegevoegd. Verder zullen zij om de twee jaar een discussie ten gronde voeren over een eventuele aanpassing van de lijst aan nieuwe ecologische inzichten en beleidsontwikkelingen inzake ecologische innovatie.
Die evaluaties kunnen gebeuren onder meer op basis van voorstellen gedaan door de bevoegde overheden.
HOOFDSTUK IV. - Informatieverstrekking aan de werknemers
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-5195610e57855aa4aa3f4587 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 7. Als de eco-cheques voor het eerst aan de betrokken werknemers worden afgegeven, informeert de werkgever hen met alle dienstige middelen over de inhoud van de in artikel 3 van deze overeenkomst genoemde lijst.
HOOFDSTUK V. - Wijze van berekening van het aantal aan de werknemers toe te kennen eco-cheques
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-b89479c0846d006c68adc35c (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 8. § 1. Voor de werknemers die in de loop van het betreffende kalenderjaar in dienst zijn getreden van de werkgever of hem hebben verlaten, gebeurt de berekening van het aantal aan hen toe te kennen eco-cheques op zijn minst pro rata temporis van de periodes gedurende welke zij op basis van een arbeidsovereenkomst bij die werkgever waren tewerkgesteld tijdens het betreffende kalenderjaar.
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-645a626208329011953d9970 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
§ 2. De in § 1 van dit artikel vastgestelde regel geldt ook bij een verandering van personeelscategorie.
```

### nar-cao-98bis-binding-royal-decree p-e3d9287a0b6471a1e66c35aa (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. In de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques wordt een artikel 5bis ingevoegd, luidende :
"Art. 5bis. Tegelijk met de hem bezorgde informatie wordt de werknemer die de werkgever verlaat in kennis gesteld van het aantal ecocheques die hem moeten worden toegekend en van het ogenblik waarop die ecocheques hem effectief zullen worden afgegeven.".
```

### nar-cao-98bis-binding-royal-decree p-7a34097b7b3ca0860d51fd29 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. In artikel 6, § 1, van dezelfde collectieve arbeidsovereenkomst wordt een tweede alinea ingevoegd, luidende :
"De gewone inactiviteitsdagen vormen geen onderbreking van de in de vorige alinea bedoelde periodes voor zover ze tussen twee van die periodes liggen. Die dagen moeten in aanmerking worden genomen voor de vaststelling van de duur van de tewerkstellingsperiode."
```

### nar-cao-98bis-binding-royal-decree p-c645a61b5706043d231463a8 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 3. In artikel 6, § 3, eerste alinea van dezelfde collectieve arbeidsovereenkomst worden de woorden "of vakantiegeld" opgeheven en wordt de zin verder aangevuld als volgt : "of het aantal dagen tijdens welke de uitvoering van de arbeidsovereenkomst is geschorst ingevolge artikel 28, 1°, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten"
Commentaar
De dagen tijdens welke de uitvoering van de arbeidsovereenkomst is geschorst ingevolge artikel 28, 1°, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, worden geacht de periodes te omvatten die gedekt zijn door een jeugdvakantie-uitkering of een seniorvakantie-uitkering.
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-dc6c9939733605f84981d786 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
BELGISCH STAATSBLAD — 01.04.2026 — MONITEUR BELGE 19635
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-bc2a5fac5f75e30364fa878c (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 63. In artikel 17, 2°, van dezelfde wet worden de woorden “als Art. 63. Dans l’article 17, 2°, de la même loi, les mots “qu’auteur,
dader, mededader of medeplichtige, in België of in het buitenland, tot coauteur ou complice, en Belgique ou à l’étranger, à une peine
een correctionele of criminele hoofdstraf, zelfs met uitstel, bestaande uit principale correctionnelle ou criminelle, même assortie d’un sursis,
een gevangenisstraf, een geldboete, een werkstraf, een elektronisch consistant en un emprisonnement, une amende, une peine de travail,
toezicht of een autonome probatie” vervangen door de woorden “als une surveillance électronique ou une probation autonome” sont
dader of deelnemer, in België of in het buitenland, tot een in remplacés par les mots “qu’auteur ou participant à une peine principale
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-b37ae64fa60f9d84ede1fa20 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad; Vu la demande du Conseil national du Travail;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij: Nous avons arrêté et arrêtons :
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-cdc8f33f4240d13ce158fdce (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst nr. 98/12 van n° 98/12 du 24 février 2026, reprise en annexe, conclue au sein du
24 februari 2026, gesloten in de Nationale Arbeidsraad, tot wijziging Conseil national du Travail, modifiant la convention collective de
van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betref- travail n° 98 du 20 février 2009 concernant les éco-chèques.
fende de ecocheques.
19636 BELGISCH STAATSBLAD — 01.04.2026 — MONITEUR BELGE
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-107d68eb2363a61a4aa2b5d0 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 22 maart 2026. Donné à Bruxelles, le 22 mars 2026.
FILIP PHILIPPE
Van Koningswege: Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
D. CLARINVAL D. CLARINVAL
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Nationale Arbeidsraad Conseil national du Travail
Collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026 Convention collective de travail n° 98/12 du 24 février 2026
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van Modification de la convention collective de travail n° 98 du
20 februari 2009 betreffende de ecocheques (Overeenkomst geregis- 20 février 2009 concernant les éco-chèques (Convention enregistrée le
treerd op 12 maart 2026 onder het nummer 198462/CO/300) 12 mars 2026 sous le numéro 198462/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités; et les commissions paritaires;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering Vu l’arrêté royal du 28 novembre 1969 pris en exécution de la loi du
van de wet van 27 juni 1969 tot herziening van de besluitwet van 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant la
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-be91438f23c8d1fa263e288e (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De bij de collectieve arbeidsovereenkomst nr. 98 van Article 1er. La liste des produits et services écologiques pouvant être
20 februari 2009 betreffende de ecocheques gevoegde lijst van de acquis avec des éco-chèques annexée à la convention collective de
ecologische producten en diensten die met ecocheques kunnen worden travail n° 98 du 20 février 2009 concernant les éco-chèques est
aangekocht, wordt vervangen door de bij deze collectieve arbeidsover- remplacée par la liste annexée à la présente convention collective de
eenkomst gevoegde lijst. travail.
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-898ea5fba0968a5a2fc78028 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 2. La présente convention collective de travail entre en vigueur
1 juni 2026. le 1er juin 2026.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest Elle est conclue pour une durée indéterminée. Elle pourra être révisée
gerede ondertekenende partij worden herzien of opgezegd, met ou dénoncée à la demande de la partie signataire le plus diligente,
inachtneming van een opzeggingstermijn van zes maanden. De orga- moyennant un préavis de six mois. L’organisation qui prend l’initiative
nisatie die het initiatief tot herziening of opzegging neemt, moet in een de la révision ou de la dénonciation doit indiquer, par lettre ordinaire
gewone brief aan de voorzitter van de Nationale Arbeidsraad de adressée au président du Conseil national du Travail, les motifs et
redenen ervan aangeven en amendementsvoorstellen indienen; de déposer des propositions d’amendements que les autres organisations
andere organisaties verbinden zich ertoe die binnen een maand na s’engagent à discuter au sein du Conseil national du Travail dans le
ontvangst ervan, in de Nationale Arbeidsraad te bespreken. délai d’un mois de leur réception.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 22 mars 2026.
22 maart 2026.
De Minister van Werk, Le Ministre de l’Emploi,
D. CLARINVAL D. CLARINVAL
19638
Bijlageaandecollectievearbeidsovereenkomstnr.98/12van24februari2026,geslotenindeNationaleArbeidsraad,totwijzigingvandecollec-
tievearbeidsovereenkomstnr.98van20februari2009betreffendedeecocheques
  
           

```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-07bbd872c96faeae45bce516 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
  

"&))*+&,"!'-) .&/"0!1! "0+/"0
!!!!!  
            
        
         #(
(
 
      ! 
  !  
#!  !!!2 3(
"  !  
)"% 
#!  !!!!!!!!#+&3(

 
   !#$!!%!& 


```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-1cd9d78bb596ab27043a2022 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
  


 
%(
  





 
 
 


 "
'


```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-af60c37b19c5bd0ac48987bc (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text

+ 3 ' 
        
BELGISCH STAATSBLAD — 01.04.2026 — MONITEUR BELGE
Gezienomtewordengevoegdbijhetkoninklijkbesluitvan
DeMinistervanWerk,
D.CLARINVAL
19639
19640
Annexeàlac
conventioncollectivedetravailn°9
°98/12du24février2026,conclueauseinduConseilnationalduTravail,modifiantlaconvention
collectivedetravailn°98du20février2009concernantleséco-chèques
      
  
 

()*+!,-.$-$.)/,'.$0'**1,2!.
!""  #   $ ( # 
       
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-84d3114bca0d74baaf949805 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text


   
     
   
                     *+(

          " 
       "   
- $$ $$$#3 
               ,-&

  - $$ $$$4$$$5  $$$#$.'
 $$%$& '


     
 

  
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-abea7509a58d40820fed0cdc (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
      "    
  $
%    !    '# ( ")$ * ")$ *
      ")$ ( ")$
    !   '# ( #4
    !"   # 2$  ( # # 

&&
     !#
! '#" !   
   !      "
()    !"  3      %
! '     3  *  


 #
*  !+   !   #" !  
 %   
- , #  
          
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-7f0b94d174dcc178b1b2f4a3 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
     
BELGISCH STAATSBLAD — 01.04.2026 — MONITEUR BELGE
Vupourêtreannexeàl’arrêtéroyaldu
LeMinistredel’Emploi,
D.CLARINVAL
19641
```

### nar-cao-108-temporary-work-coordinated p-a4066e06c352bcce4773202e (context by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
§ 2. Opeenvolgende dagcontracten voor uitzendarbeid bij eenzelfde gebruiker zijn toegestaan voor zover de
nood aan flexibiliteit voor het gebruik van dergelijke opeenvolgende dagcontracten kan worden bewezen
door de gebruiker.
[§ 3. De nood aan flexibiliteit wordt door de gebruiker bewezen voor zover en in de mate dat het werkvolume
bij de gebruiker afhankelijk is van externe factoren of het werkvolume sterk fluctueert of gekoppeld is
aan de aard van de opdracht.]1
Commentaar
Het begrip "gewone inactiviteitsdag", bedoeld in § 1, zoals het al is opgenomen in artikel 6 van de wet van 4
januari 1974 betreffende de feestdagen, heeft volgens het arrest van het Hof van Cassatie van 22 september 1980
betrekking op de inactiviteitsdagen die eigen zijn aan de arbeidsregeling die van toepassing is in de onderneming
of in een van de afdelingen van de onderneming, en niet op de gewone inactiviteitsdagen die eigen zijn aan de
arbeidsregeling die voor elke werknemer individueel geldt.
Afdeling II - Informatieverstrekking, raadpleging en betwistingen
Onderafdeling I - Gebruiker met een ondernemingsraad of een vakbondsafvaardiging
[Artikel 34
```

### nar-cao-108-temporary-work-coordinated p-37146261ce389e1db803172b (cited by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
§ 1. De ondernemingsraad of, bij ontstentenis van een ondernemingsraad, de vakbondsafvaardiging, wordt elk
semester door de gebruiker geïnformeerd over het gebruik van opeenvolgende dagcontracten voor uit-
zendarbeid.
1
Aldus gewijzigd door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 1).
cao 108/17. 24.07.2018
In dit kader wordt één keer bij het begin van elk semester volgende informatie van het afgelopen semester
ter beschikking gesteld van de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, de vak-
bondsafvaardiging, ongeacht de concrete datum van het sociaal overleg:
1° Gedetailleerde informatie over het gebruik van opeenvolgende dagcontracten:
- Het aantal opeenvolgende dagcontracten in voorgaand semester
- Het aantal uitzendkrachten dat in voorgaand semester met een opeenvolgend dagcontract werd te-
werkgesteld.
2° Het door de gebruiker volgens artikel 33 aan te leveren bewijs voor de nood aan flexibiliteit om ge-
bruik te maken van opeenvolgende dagcontracten, wordt statistisch onderbouwd en kan aangevuld
worden met elementen die aantonen dat de gebruiker alternatieven heeft onderzocht voor het gebruik
van opeenvolgende dagcontracten.
3° Op uitdrukkelijk verzoek van de werknemersvertegenwoordigers van de ondernemingsraad, of bij ont-
stentenis, de vakbondsafvaardiging, worden deze geïnformeerd over het aantal uitzendkrachten per
schijf van opeenvolgende dagcontracten.
```

### nar-cao-108-temporary-work-coordinated p-75f5345b229089a1227b6c91 (cited by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
§ 2. De ondernemingsraad of, bij ontstentenis van een ondernemingsraad, de vakbondsafvaardiging, wordt
jaarlijks geraadpleegd over het gebruik van opeenvolgende dagcontracten voor uitzendarbeid en de moti-
vatie om blijvend gebruik te maken van opeenvolgende dagcontracten. Deze informatie- en raadplegings-
verplichting moet samenvallen met één van de twee semestriële informatieverstrekkingen zoals voorzien
in § 1.
Commentaar
Het aantal opeenvolgende dagcontracten moet proportioneel zijn ten opzichte van de aangetoonde nood aan
flexibiliteit.
Het aantal uitzendkrachten per schijf van opeenvolgende dagcontracten wordt collectief en niet-nominatief mee-
gedeeld. Het indicatief modelformulier dat als bijlage bij deze overeenkomst is gevoegd, kan hiervoor gebruikt
worden. Indien gebruik wordt gemaakt van een bedrijfseigen systeem van informatieverstrekking moeten min-
stens de in het modelformulier opgenomen rubrieken worden weergegeven.
De informatie- en raadplegingsverplichting opgenomen in § 1 en § 2 heeft de bedoeling om het oneigenlijk ge-
bruik van opeenvolgende dagcontracten te bestrijden."]2
```

### nar-cao-108-temporary-work-coordinated p-ac0de99c0d447c7a3e1a998e (context by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
Artikel 35
```

### nar-cao-108-3-temporary-agency-work-2022 p-79cfe269e8e0775b093810f1 (context by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
- De organisaties voorgedragen door de Hoge Raad voor de Zelfstandigen en de Kleine en
Middelgrote Ondernemingen
- De Boerenbond
- “La Fédération wallonne de l’Agriculture”
- De Unie van socialprofitondernemingen
- Het Algemeen Christelijk Vakverbond van België
- Het Algemeen Belgisch Vakverbond
- De Algemene Centrale der Liberale Vakbonden van België
op 29 november 2022 in de Nationale Arbeidsraad de volgende collectieve arbeidsovereen-
komst gesloten.
```

### nar-cao-108-3-temporary-agency-work-2022 p-67701f441734aac36ce69e8a (cited by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
Artikel 1
In artikel 34 van de collectieve arbeidsovereenkomst nr. 108 van 16
juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid, wordt paragraaf 1, 2°, als volgt
vervangen:
"2° Op uitdrukkelijk verzoek van de werknemersvertegenwoordigers
die zitting hebben in de ondernemingsraad en, bij ontstentenis van een ondernemingsraad, de
vakbondsafvaardiging, wordt het bewijs voor de nood aan flexibiliteit, dat de gebruiker krach-
tens artikel 33 moet aanleveren om gebruik te maken van opeenvolgende dagcontracten voor
uitzendarbeid, statistisch onderbouwd en kan dit aangevuld worden met elementen die aanto-
nen dat de gebruiker alternatieven heeft onderzocht voor het gebruik van opeenvolgende dag-
contracten voor uitzendarbeid."
cao nr. 108/3
-3-
```

### nar-cao-108-3-temporary-agency-work-2022 p-eb1a2c6b090bff4f7867db71 (cited by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
Artikel 2
Deze collectieve arbeidsovereenkomst wordt voor onbepaalde
tijd gesloten.
Ze treedt in werking op 1 januari 2023.
Ze heeft dezelfde geldigheidsduur en kan volgens dezelfde ter-
mijnen en nadere regels worden herzien of opgezegd als de collectieve arbeidsovereenkomst
die ze wijzigt. Zij kan op verzoek van de meest gerede ondertekenende partij geheel of ge-
deeltelijk worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes
maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een ge-
wone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en
amendementsvoorstellen indienen. De andere organisaties verbinden er zich toe deze binnen
een maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken.
Overeenkomstig artikel 14 van de wet van 5 december 1968 be-
treffende de collectieve arbeidsovereenkomsten en de paritaire comités, wat de ondertekening
van deze collectieve arbeidsovereenkomst betreft, worden de handtekeningen van de perso-
nen die ze sluiten in naam van de werknemersorganisaties enerzijds en in naam van de werk-
geversorganisaties anderzijds, vervangen door de notulen van de vergadering die zijn goed-
gekeurd door de leden en ondertekend door de voorzitter en de secretaris.
Gedaan te Brussel op, negenentwintig november tweeduizend
tweeëntwintig.
```

### nar-cao-108-temporary-work-coordinated p-37ff7e0d2f78e84c01648b46 (context by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
§ 2. Wanneer wordt geconstateerd dat eventueel oneigenlijk gebruik wordt gemaakt van opeenvolgende dag-
contracten voor uitzendarbeid, wordt het geschil voorgelegd aan het paritair comité.
```

### nar-cao-108-temporary-work-coordinated p-1cd564fa59dba156d3fc16d6 (cited by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
§ 3. Bij de rechtbanken kan maar beroep worden ingesteld indien de in § 1 en § 2 bepaalde procedure niet tot
een compromis heeft geleid.
2
Aldus gewijzigd door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 2).
cao 108/18. 24.07.2018
Onderafdeling II - Gebruiker zonder ondernemingsraad of vakbondsafvaardiging
```

### nar-cao-108-temporary-work-coordinated p-a912797047f318a627127ef5 (context by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
Artikel 36
[§ 1. Dezelfde informatie zoals bepaald in artikel 34 van deze overeenkomst wordt voor elke betrokken ge-
bruiker en volgens dezelfde periodiciteit door het Fonds voor bestaanszekerheid voor de uitzendkrachten
ter beschikking gesteld van de representatieve werknemersorganisaties. Daartoe bezorgt elk uitzendkan-
toor de nodige gegevens aan het Fonds voor bestaanszekerheid voor de uitzendkrachten.]3
```

### nar-cao-108-3-temporary-agency-work-2022 p-b2cbd58fddd6413611ff0ea4 (context by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
Voor goedkeuring Voor goedkeuring
J.-P. Delcroix R. Delarue
Secretaris Voorzitter
Voor het Verbond van Belgische Ondernemingen
C. VERMEERSCH
cao nr. 108/3
-4-
Voor de Unie van Zelfstandige Ondernemers en “l’Union des Classes moyennes”, organisaties
voorgedragen door de Hoge Raad voor de Zelfstandigen en de Kleine en Middelgrote Onder-
nemingen
M. DEWEVRE
Voor de Boerenbond, "la Fédération wallonne de l'Agriculture"
C. BOTTERMAN
Voor de Unie van socialprofitondernemingen
M. DE GOLS
Voor het Algemeen Christelijk Vakverbond van België
M. VERJANS
Voor het Algemeen Belgisch Vakverbond
M. ULENS
Voor de Algemene Centrale der Liberale Vakbonden van België
```

### pc124-cao-2014-06-12-travel-costs p-0597d7b5821035a50f7fed70 (context by lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
Artikel 3. Het bedrag van de tussenkomsten van de Article 3. Le montant des interventions de
werkgever wordt bepaald op basis van het aantal l'employeur est calculé sur la base du nombre réel
werkelijk afgelegde kilometers. De wijze en de de kilomètres parcourus. Le mode et les modalités
modaliteiten van de berekening van de werkelijk du calcul de la distance réellement parcourue sont
afgelegde afstand, worden in overleg op fixés en concertation au niveau de l'entreprise. En
ondernemingsniveau vastgesteld. Voor cas de déplacements en train, la distance réellement
verplaatsingen met de trein geldt ais werkelijk parcourue sera toujours égale au nombre de
afgelegde afstand steeds het aantal kilometer kilomètres mentionné sur la carte-train ou sur le site
vermeld op de treinkaart of op de website van de web de la SNCB (distance à consulter via le module
NMBS (afstand te raadplegen via de 'module `zoek "Recherche billets & abonnements" sous "Titres de
biljetten en abonnementen' onder 'vervoersbewijzen' transport" sur www.belgianrail.be).
op www.beigianrail
Indien de berekeningswijze niet is vastgelegd op Si le mode de calcul n'est pas fixé au niveau de l'en-
ondernemingsniveau of bij betwisting wordt het treprise ou en cas de contestation, le nombre de
aantal te vergoeden kilometers bepaald met toepas- kilomètres à indemniser est alors déterminé à l'aide
sing van de routeplanner Mappy beschikbaar op het du calculateur d'itinéraires Mappy, disponible sur
internet (1-Mpeereeve.nuppy.t.)e). internet (http://www ,m_Lapny,tle
```

### pc124-cao-2014-06-12-travel-costs p-c2ddd8d42ba98806af9fdeb3 (cited by lk-70ad6a97-ecfc-4846-b228-2d2211d54eed)

```text
Artikel 4. De terugbetaling van de reiskosten Article 4. Le remboursement des frais de
gebeurt vanaf de eerste km. déplacement est effectif dès le premier kilomètre.
Voor de arbeiders die zich met de trein verplaatsten Pour les ouvriers qui se déplacent en train, le
is het bedrag van de terugbetaling van de reiskosten montant du remboursement des frais de déplace-
opgenomen in barema A. Dit barema bepaalt het ment est repris dans le barème A. Ce barème déter-
wekelijks verschuldigd bedrag per afstand in mine le montant hebdomadaire dû pour la distance
kilometer, zoals vermeld op de treinkaart of op de en kilomètres mentionnée sur la carte-train ou sur le
website van de NMBS. site web de la SNCB.
Voor de arbeiders die zich op eigen kracht met een Pour les ouvriers qui utilisent un autre moyen de
ander vervoermiddel dan de trein verplaatsen is het transport que le train, le montant du remboursement
bedrag van de terugbetaling van de reiskosten opge- des frais de déplacement est repris dans le barème
nomen in barema B. Dit barema bepaalt het B. Ce barème détermine le montant hebdomadaire
wekelijks verschuldigd bedrag voor de werkelijke dû pour la distance totale réellement parcourue par
totale afstand die per dag wordt afgelegd. jour.
Bij elke wijziging van de tarieven van het spoorweg- A chaque modification des tarifs des chemins de fer,
,
vervoer wordt het bedrag van de terugbetaling van le montant du remboursement des frais de déplace-
de reiskosten vermeld in de barema's A en B aange- ment mentionné dans les barèmes A et B est
past. De nieuwe barema's maken telkens het voor- adapté. Les nouveaux barèmes feront à chaque fois
werp uit van een document dat, na akkoord van de l'objet d'un document qui, après accord des parties
```

### pc124-training-employment-cao-2021-12-16 p-f7555311eead3e5e649055b8 (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
Artikel 46. De inhoud van het Article 46. Le contenu du programme de formation
opleidingsprogramma wordt opgesteld, op grond est établi, sur la base de l'évaluation visée à
van de evaluatie bedoeld bij artikel 45 van deze l'article 45 de cette convention, par l'employeur et
overeenkomst door de werkgever en de meester- Ie maître-mentor en collaboration avec
mentor in samenwerking met Constructiv. Het Constructiv. Le programme de formation est
opleidingsprogramma bestaat hoofdzakelijk uit uren composé principalement d'heures de formation
praktische opleiding en bijkomstig uit uren pratique et accessoirement d'heures de formation
aanvullende theoretische opleiding aangepast aan théorique complémentaire adaptée au métier.
het beroep.
```

### pc124-training-employment-cao-2021-12-16 p-64f907bdd47ac3d1511e3f3c (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
Artikel 47. §1. Voor het deel van het Article 47. § 1er• Pour la partie du programme de
opleidingsprogramma dat betrekking heeft op de formation qui concerne la formation pratique, le
praktijkopleiding mag de meester-mentor bedoeld maître-mentor visé à l'article 39 peut assurer
bij artikel 39 gelijktijdig maximaal 3 arbeiders simultanément l'accompagnement de maximum
begeleiden. 3 ouvriers.
```

### pc124-training-employment-cao-2021-12-16 p-50d0a4f8e20fcefb985feeac (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
§2. Voor het deel van het opleidingsprogramma dat § 2. Pour la partie du programme de formation qui
betrekking heeft op de aanvullende theoretische concerne la formation théorique complémentaire
opleiding aangepast aan het beroep mag een adaptée au métier, un maître-mentor peut assurer
meester-mentor gelijktijdig maximaal 9 arbeiders simultanément l'accompagnement de maximum
begeleiden 9 ouvriers.
```

### pc124-training-employment-cao-2021-12-16 p-f48cc3b9071087234b4a5cfb (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
§3. Voor de uren bedrijfsinterne opleiding heeft de § 3. L'ouvrier a droit à sa rémunération normale à
arbeider recht op de betaling, door de werkgever, charge de l'employeur pour les heures de
van zijn normale loon. formation interne en entreprise.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi -17
```

### pc124-training-employment-cao-2021-12-16 p-dbc951de9dbd883139962086 (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
§ 4. Het uitvoerend bureau van het regionale § 4. Le bureau exécutif de la plateforme régionale
platform van Constructiv Building on People is de Constructiv Building on People, composé, de
paritair samengesteld uit vertegenwoordigers van manière paritaire, de représentants des
de patronale en syndicale organisaties van de organisations patronales et syndicales du secteur
bouwsector. Het spant zich over het algemeen in de la construction s'efforce de manière générale:
om: • de promouvoir la formation dans les métiers
• bouwopleidingen te bevorderen; de la construction;
• de beroepsoriëntatie van met name de .. de stimuler l'orientation professionnelle,
jongeren naar de bouwsector te stimuleren; notamment des jeunes, vers les emplois dans
.. de bijzonderheden van de plaatselijke le secteur de la construction;
arbeidsmarkt te analyseren en er de lessen uit ti d'analyser les particularités du marché local
te trekken voor de volbrenging van de du travail et d'en tirer les enseignements pour
algemene promotieactie. l'accomplissement de l'action générale de
promotion.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 26
Titel VI. Slotbepalingen Titre VI. Dispositions finales
```

### pc124-training-employment-cao-2021-12-16 p-24eb0f022bb574667f1d0703 (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
Artikel 75. Deze collectieve arbeidsovereenkomst Article 75. Cette convention collective de travail
wordt gesloten voor bepaalde duur. Deze est conclue pour une durée déterminée. Cette
collectieve arbeidsovereenkomst treedt in werking convention collective de travail entre en vigueur le
op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre
2022. 2022.
Ze behoudt echter haar uitwerking tijdens de Elle maintient toutefois ses effets pendant la durée
looptijd van de overeenkomsten die tijdens de in de validité des conventions conclues en application
lid 1 vastgestelde geldigheidsperiode werden des dispositions du Titre II et du Chapitre 5 du
gesloten overeenkomstig de bepalingen van titel II Titre III pendant la période de validité déterminée à
en van hoofdstuk 5 van titellil. l'alinéa 1er.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 27
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-d23c1f7b072a5a3b99b2cf34 (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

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
Belgisch Staatsblad
Inhoudstafel van 30 januari 2023
Numac : 2022205126
2022205126
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eb3a2d1677a64b7bcf231253 (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
7 OKTOBER 2022. - Koninklijk besluit waarbij algemeen verbindend worden verklaard : a) de collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels; b) de collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-b44c42ae752b8896aed383dc (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
Artikel 1. Algemeen verbindend worden verklaard :
a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels;
b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a17050e697340b125590ae0d (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 7 oktober 2022.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage 1
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 16 december 2021
Organisatie van opleidings- en tewerkstellingsstelsels (Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)
TITEL I. - Algemene bepalingen
HOOFDSTUK I. - Toepassingsgebied, referenties en definities
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eac2f8ce51a973bfacd70aed (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en arbeidsters.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
Art. 18.[1 § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### joint-committees-royal-decree-1978-07-05 p-c93f1bff823d20c04497c800 (context by lk-7aa80136-dffc-48cd-929e-284ce2efa039)

```text
_ produktie van pesticiden, met inbegrip van de produktie tegen maakloon en van de verpakking;
_ kleurstoffen, pigmenten, verglaasde brandverf;
_ verf, vernis, email, plamuur, stopverf, drukinkt, afdichtingsmassa's, produkten voor de bescherming van hout en van metalen, produkten voor het bouwbedrijf;
_ vluchtige oliën, extracten, aromaten, essences, additieprodukten voor de menselijke voeding en voor het veevoeder, voor zover zij het aanwenden van een scheikundig procédé noodzaken;
_ reukwerk, extracten van toiletwater, kosmetische produkten, produkten voor de hygiëne en toiletprodukten, met inbegrip van de produktie tegen maakloon en van de verpakking;
_ zeep, tensioactieva, reinigingsmiddelen, logen, huishoud- en onderhoudsprodukten;
_ lijm, gelatine, hechtingsmiddelen, kleefmiddelen;
_ kruit, springstoffen, vuurwerk, met inbegrip van de bijbenodigdheden, lucifers;
_ fotografische produkten en produkten voor films, lichtgevoelige oppervlakten, beeld- en klankdragers;
_ produktie van kunstmatige en synthetische plastische stoffen, met inbegrip van de cellulosederivaten, doch met uitzondering van kunstmatige en synthetische vezels;
_ produktie van synthetische rubber, de vulkanisatie en het verzolen van autobanden, zo deze activiteiten niet geintegreerd zijn in een garagebedrijf;
_ verwerking en bewerking van natuurlijk en synthetisch rubber en van de verbindingen ervan met de plastische stoffen;
_ distillatie van hout;
_ distillatie van steenkolenteer en van de derivaten van de carbonisatie van steenkolen;
_ verwerking van vetstoffen, andere dan voedingsstoffen;
_ samengeperste, vloeibaar gemaakte en opgeloste gassen, met uitzondering van petroleumprodukten;
_ kantoorprodukten en -benodigdheden;
_ extractie van plantaardige en dierlijke derivaten;
_ fabricage van minerale oliën en vetten, met uitzondering van de bedrijven welke onder de bevoegdheid van het Paritair Comité voor de petroleumnijverheid en -handel ressorteren;
_ laboratoria voor industriële analyse van produkten, van de hinder en de verontreiniging;
```

### joint-committees-royal-decree-1978-07-05 p-33c70f62a610c81af3733292 (cited by lk-7aa80136-dffc-48cd-929e-284ce2efa039)

```text
_ de studiebureaus die materies behandelen welke verband houden met de chemische nijverheid;
_ alle toepassingen en afgeleide produkten van de kernnijverheid, exclusief de centrales die energie voortbrengen;
_ chemische technologie;
_ exploitatie, industriële behandeling en terugwinning van afvalstoffen, nevenprodukten en bezinksels door fysico-chemische en/of chemische procédés;
_ verpakking in aërosols van produkten die niet voor de voeding bestemd zijn;
(_ verwerking en/of bewerking van kunstmatige en synthetische plastische stoffen, met inbegrip van de fabricage in hoofdzaak , van kunstbloemen in plastiek;) <KB 1981-06-05/02, art. 2, 002>
_ reinigen van opslagtanks door fysico-chemische en/of chemische procédés.
(_ latexeren, voor zover deze activiteit niet vermeld is onder een ander paritair comité, het Aanvullend Paritair Comité voor de werklieden uitgezonderd.) <KB 1981-06-05/02, art. 3, 002>
§ 2. Voor de werknemers die hoofdzakelijk hoofdarbeid verrichten en hun werkgevers.
1. (Paritair Comité voor de bedienden der metaalfabrikatennijverheid, te weten: de ondernemingen welke hoofdzakelijk elementen in ijzerhoudend en non-ferrometaal, edelmetaal, thermoplastisch en thermoverhardende kunststoffen of hieruit samengestelde materialen en in elke andere vervangingsstof fabriceren, verwerken, bewerken, ineenzetten of slechts één dezer verrichtingen uitvoeren wanneer de aanwending van deze materialen technieken of kennis vereist eigen aan de metaal-, machine- en elektrische bouw, alsook de studiebureaus die hiermee verband houden, exclusief de personen en organismen die ressorteren onder het Paritair Comité voor de erkende controleorganismen.
De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden:
_ ijzer- en staalvormgieterijen;
_ draadtrekkerij, metaaltrekkerij, koudwalsen, profileren, kalanderen en de technieken die eraan verwant zijn;
_ smeden, persen, indrijven van grote stukken, vormgeving na verwarming, en aanverwante bedrijven waaronder profielijzers, kettingen en buizen, de ongelaste stalen buizen uitgezonderd;
_ plaatijzerbewerking en verschillende fabricages, zoals lichte en zware verpakkingen, plaatijzeren artikelen met industriële of niet-industriële bestemming, huishoudelijke toestellen, onderdelen voor het bouwbedrijf, metalen schrijnwerk, metalen meubelen, bedden, metalen ondermatrassen en matrassen;
_ de fabricage en tevens het plaatsen van metalen schrijnwerk, met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;
_ bouw, montage en controle van bruggen, gebinten en liften;
_ ketelmakerij en ketels;
_ bouw van schepen en boten en de herstelling van zee- en binnenschepen, (...) <KB 1995-09-19/32, art. 4, 007; Inwerkingtreding : 27-10-1995>
_ spoorweg- en trammaterieel;
```

### joint-committees-royal-decree-1978-07-05 p-2155914f90f631dbfe8fa142 (context by lk-7aa80136-dffc-48cd-929e-284ce2efa039)

```text
_ auto's, fietsen, vliegwezen en aanverwante bedrijven, waaronder de industriële fabricage van koetswerk, caravans, aanhangwagens en opleggers, alsmede de kinderwagens; de industriële fabricage veronderstelt de toepassing van industriële technieken zoals de produktie aan de lopende band of in serie, met uitsluiting van kleine series of buiten series, en in tegenstelling met de ambachtelijke technieken;
_ drijfkrachtmachines, pneumatische en hydraulische machines, compressors, pompen, ventilators, werktuigmachines, textielmachines, machines en werktuigen voor het vormen van thermoplastische en thermohardende kunststoffen of hieruit samengestelde materialen, diverse machines en al de onderdelen ervan, gereedschap;
_ diverse mechaniekconstructies zoals voor raderwerk, kranenmakerij, algemene mechaniek, bandwerk;
_ hef-, behandeling- en weegtoestellen;
_ machines, toestellen en installaties voor verschillende nijverheidstakken, lichte machinebouw;
_ materieel voor landbouw, tuinbouw en veeteelt;
_ (herstellen, onderhouden en controle van machines, apparaten, installaties en voertuigen voortgebracht door ondernemingen die afhangen van de metaal-, machine- en elektrische bouw, met uitzondering van die welke ressorteren onder het Paritair Comité voor het garagebedrijf of het Paritair Comité voor de handelsluchtvaart); <KB 2008-02-10/32, art. 2, 011; Inwerkingtreding : 28-02-2008>
_ werken voor verbetering;
_ revisie van benzine- en dieselmotoren;
_ messenmakerij;
_ kroonluchterfabricage;
_ fabricage van alle verlichtings- en signalisatieapparatuur, inclusief hun plaatsing wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk vervaardigt;
_ industrieel elektrische materieel, klein installatiematerieel, elektrische huishoudtoestellen, fabricage, zonder plaatsing van gloei-, fluor-, neon-, kwikdamp- en straallampen, lampbuizen en andere lampen;
_ het aanleggen van elektrische installaties, met inbegrip van de neonisten, wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk industrieel vervaardigt;
_ batterijen, accumulatoren;
_ telecommunicaties, elektronica voor industrieel of algemeen gebruik;
_ radio- en televisietoestellen en de onderdelen ervan;
_ meet- en laboratoriumtoestellen en soortgelijke toestellen;
_ optiektoestellen;
_ speciale medische uitrustingen, met uitzondering van die welke ressorteren onder het Paritair Comité voor de scheikundige nijverheid;
```

### joint-committees-royal-decree-1978-07-05 p-2d256f3b52ab01cb9aee596a (cited by lk-7aa80136-dffc-48cd-929e-284ce2efa039)

```text
_ ritssluitingen;
_ metalen speelgoed;
_ fabricage van muziekinstrumenten;
_ galvanisatie, vernikkelen, chromeren, polijsten, emailleren, schilderen van machines, metalen stukken of elementen, metaalkleuren, overschilderen en verlakken in de oven, bedekken van metaal door indompeling, omvlechten, plastificeren en de technieken die daarvan zijn afgeleid;
_ verwerking en/of bewerking van plastische stoffen en aanverwante materialen voor het vervaardigen van produkten voor de metaal-, machine en elektrische bouw volgens technieken eigen aan de metaalverwerking;
_ fabricage van gewapende plastiek;
_ fabricage van elementen voor verluchtings- en luchtbehandelingsinstallaties;
_ installaties voor waterbehandeling, inbegrepen de waterzuiveringsinstallaties (het elektromechanisch gedeelte);
_ installaties voor afvalbehandeling (het elektromechanisch gedeelte);
_ industriële uurwerkmakerij en goudsmederij;
_ [2 wapens en munitie]2;
_ studiebureaus betreffende voornoemde bedrijfssectoren). <KB 1987-03-23/30, art. 1, 004; Inwerkingtreding : 25-04-1987>
(de ondernemingen, met uitzondering van die waarvan de arbeiders ressorteren onder het Paritair Comité voor het bouwbedrijf, waarvan de hoofdactiviteit bestaat uit :
_ het verhuren van diensten en/of matrieel voor het uitvoeren van allerlei hijswerken;
_ het uitvoeren van allerlei hijswerken.) <KB 1992-01-08/34, art. 1, 006; Inwerkingtreding : 31-01-1992>
(2. Paritair Comité voor de bedienden uit de scheikundige nijverheid, te weten :
met uitzondering van de ondernemingen die ressorteren onder het Paritair Comité voor de grote kleinhandelszaken, het Paritair Comité voor de warenhuizen, of het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen, de ondernemingen die voor eigen rekening of voor rekening van derden zich bezighouden met de produktie, de verwerking, de bewerking, de verpakking, de handel en de distributie van scheikundige produkten, geneesmiddelen voor mens of dier uitgesloten, alsmede met de produktie van synthetische produkten en de verwerking en bewerking van deze produkten wanneer geen aan een andere bedrijfstak eigen techniek of vakkundigheid noodzakelijk is, alsook de studiebureaus die hiermee verband houden.
De volgende bedrijfssectoren worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden;
_ fabricage, verwerking, bewerking, verpakking en opslaan van alle scheikundige produkten, inbegrepen deze bekomen door het vergassen;
_ anorganische scheikunde : elementen, zuren, zouten en basen, anorganische meststoffen, alkaliën en hun derivaten;
```

### joint-committees-royal-decree-1978-07-05 p-7261c85e9c68e6560900f98c (context by lk-7aa80136-dffc-48cd-929e-284ce2efa039)

```text
_ stikstofhoudende meststoffen en produkten evenals de ervan afgeleide produkten;
_ elektrochemie en elektrothermie;
_ organische scheikunde en petrochemie;
_ produktie, synthese, biosynthese en cultuur van werkende stoffen voor therapeutisch gebruik;
_ produktie van geneesmiddelen voor de mensen- en dierengeneeskunde met inbegrip van de produktie tegen maakloon en van de verpakking;
_ produktie van pesticiden met inbegrip van de produktie tegen maakloon en van de verpakking;
_ kleurstoffen, pigmenten en verglaasde brandverf;
_ verf, vernis, email, plamuur, stofverf, drukinkt, afdichtingsmassa's, produkten voor de bescherming van hout en van metalen en produkten voor het bouwbedrijf;
_ vluchtige oliën, extracten, aromaten, essences en additieprodukten voor de menselijke voeding en voor het veevoeder voor zover zij het aanwenden van een scheikundig procédé noodzaken;
_ reukwerk, extracten van toiletwaters, kosmetische produkten, produkten voor de hygiëne en toiletprodukten met inbegrip van de produktie tegen maakloon en van de verpakking;
_ zeep, tensioactieva, reinigingsmiddelen, waspoeders, huishoud- en onderhoudsprodukten;
_ lijm, gelatine, hechtingsmiddelen en kleefmiddelen;
_ kruit, springstoffen, vuurwerk met inbegrip van de bijbenodigdheden en lucifers;
_ fotografische produkten en produkten voor films, lichtgevoelige oppervlakten, beeld- en klankdragers;
_ produktie van kunstmatige en synthetische plastische stoffen met inbegrip van de cellulosederivaten, maar met uitzondering van kunstmatige en synthetische vezels;
_ produktie van synthetische rubber, de vulkanisatie en het verzolen van autobanden zo deze activiteiten niet geintegreerd zijn in een garagebedrijf;
_ verwerking en bewerking van natuurlijk en synthetisch rubber en van de verbindingen ervan met de plastische stoffen;
_ distillatie van hout;
_ distillatie van steenkolenteer en van de derivaten van de carbonisatie van steenkolen;
_ verwerking van vetstoffen, andere dan voedingsstoffen;
```

