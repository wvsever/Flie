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
  "seconds": 12.9,
  "detail": "run by the remote factory executor at 05e6cdea1bf5909acefb873465a51d2dcbe07985"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
  "detail": "run by the remote factory executor at 05e6cdea1bf5909acefb873465a51d2dcbe07985"
 }
]
```

## lk-1f17d862-d935-454f-b17d-35ef4784392e

- inputSha256: `70738ca7242cb3b82fe81136ccc309736ceca36ee9602c393058bdf8bb4a1838`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-a232d4e72596bde805b2a7f4 (context), pc124-cao-2005-12-22-working-time/p-7ac16626269c7f53667b9015 (cited), pc124-cao-2005-12-22-working-time/p-5b77162bfc7da18e4d89a2bc (context), pc124-cao-2005-12-22-working-time/p-90263f0fc2552ac9f95f07f8 (context), pc124-cao-2005-12-22-working-time/p-bf007958319f762adcc1b2f6 (cited), pc124-cao-2005-12-22-working-time/p-6c76498a61b748d9cc64c3d0 (context), pc124-cao-2005-12-22-working-time/p-4086460974e7c83b50a0f149 (context), pc124-cao-2005-12-22-working-time/p-a29b2327e3041d1a70a4158a (cited), pc124-cao-2005-12-22-working-time/p-aa71a0d004c830cdef6ce7f9 (context), pc124-cao-2005-12-22-working-time/p-829c3af4cb3e2e90fe57dde8 (context), pc124-cao-2005-12-22-working-time/p-28e03aa163f7efa532563e2c (cited), pc124-cao-2005-12-22-working-time/p-e1297cc310db6995d5e095e5 (context), pc124-cao-2005-12-22-working-time/p-e99f1f7c8bc86c11877d6b00 (context), pc124-cao-2005-12-22-working-time/p-0895cb467c9ab679a0caa0db (cited), pc124-cao-2005-12-22-working-time/p-9e3161c21f45c46206929701 (context), pc124-cao-2005-12-22-working-time/p-40b659c68b8696254e2e6fc6 (context), pc124-cao-2005-12-22-working-time/p-6659d7a48c2b2e4415c92d90 (cited), pc124-cao-2005-12-22-working-time/p-8d43180c1e291ba7b813dab0 (context), pc124-cao-2005-12-22-working-time/p-0a89fd782f07537666431001 (cited), pc124-cao-2005-12-22-working-time/p-d874513d79c7468c0ea331da (context), pc124-cao-2005-12-22-working-time/p-42154030743bdcc3497292b8 (cited), pc124-cao-2005-12-22-working-time/p-b4b1c82fa2a54687445ae37b (context), pc124-cao-2005-12-22-working-time/p-914ef690f303c9b0135d8c17 (context), pc124-cao-2005-12-22-working-time/p-27762598926a4a6086a1fe8e (cited), pc124-cao-2005-12-22-working-time/p-15d624a7b82bc7bb327799d3 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2005-12-22-working-time/p-e5361f062f926b56d3ab0dac (context), pc124-cao-2005-12-22-working-time/p-ac96c6fd42bc4b2bc5562810 (cited), pc124-cao-2005-12-22-working-time/p-c32737637b3f1b2b4519b300 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1f17d862-d935-454f-b17d-35ef4784392e","kind":"deadline","title":"PC 124 flexible regimes: 12-month period for the 40-hour average, by default 1 April to 31 March","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7ac16626269c7f53667b9015","quote":"Indien U geen andere période kiest, moet U de période gaande van 1 april tôt 31 maart van het"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7ac16626269c7f53667b9015","quote":"De geldigheidsduur van de toetredingsakte moet zo worden vastgesteld dat de regeling tenminste"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7ac16626269c7f53667b9015","quote":"een tweede toepassingsperiode van 12 maanden kan worden toegepast."},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-bf007958319f762adcc1b2f6","quote":"Article 7. La période de 12 mois au cours de laquelle la durée hebdomadaire moyenne de"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a29b2327e3041d1a70a4158a","quote":"' A défaut d'autre choix, la période à indiquer est celle qui s'étend du 1°' avril au 31 mars de l'année qui suit"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-28e03aa163f7efa532563e2c","quote":"A défaut d'autre choix, la période à indiquer est celle qui s'étend du 1 er avril au 31 mars de l'année qui suit."},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-0895cb467c9ab679a0caa0db","quote":"Article 7. La période de 12 mois au cours de laquelle la durée hebdomadaire"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6659d7a48c2b2e4415c92d90","quote":"La durée de validité de la convention d'adhésion doit être fixée de manière à permettre au moins"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-0a89fd782f07537666431001","quote":"La période de 12 mois au cours de laquelle la durée hebdomadaire moyenne"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-42154030743bdcc3497292b8","quote":"La durée de validité de l'acte d'adhésion peut être fixée de manière à permettre l'application du régime pendant"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-27762598926a4a6086a1fe8e","quote":"et au maximum deux périodes d'application Par"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e25","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"van 40 uur moet worden nageleefd over een"},{"id":"e26","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"période in zijn toepassingsakte; indien hij dit"},{"id":"e27","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"nalaat, wordt de période vastgesteld van 1 april tôt"}],"actor":{"text":"PC 124 employer adhering to the sectoral 10-hours-a-day or flexible-week regime.","evidenceIds":["e4","e7"]},"action":{"text":"Must state in the adhesion document the uninterrupted 12-month period over which the 40-hour average weekly working time is respected; if no other period is chosen, it runs from 1 April to 31 March of the following year.","evidenceIds":["e1","e4","e5","e6","e7","e9","e25","e26","e27"]},"conditions":[{"text":"The validity of the adhesion must cover at least one 12-month application period and may be set to cover a second one.","evidenceIds":["e2","e3","e8","e10"]},{"text":"The provisions of the agreement apply only to the workers referred to in art. 1 (PC 124 blue-collar workers) who are employed full-time (art. 5, context).","evidenceIds":["e13","e14","e15"]}],"timing":[{"text":"Default period 1 April - 31 March.","evidenceIds":["e1","e5","e6"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it, with the model adhesion forms, as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e16","e17","e18","e19","e20","e21","e22","e23","e24"]}],"quantities":[{"text":"12-month period; at least one and at most two application periods per adhesion.","evidenceIds":["e3","e4","e8","e10","e11"]}],"limitations":["Research package rq-b01ac7fe042824f613ca5a957e94f5f0. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 22 December 2005 on working-time organisation (78810/CO/124), in force 1 January 2006 for an indefinite period (Art. 58). The assigned passages are the model adhesion forms annexed to it (Art. 40 § 1); the forms mirror operative Articles 13-52 and are templates, not separate rules. It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing).","Later PC 124 agreements archived in the repository amend this CAO (8 October 2009: Art. 54; 1 July 2011: Art. 10 § 2; 12 June 2014: Art. 53bis; 26 June 2023: Art. 53bis and Art. 54); none of them changes the articles recorded here; whether the sectoral flexible-week (9 h) and 10 h regimes, their forms and the approval procedure are still applied in this form was not verified.","Evidence e11 (Art. 39) is outside this package and cited as context; Art. 48 (operative rule on the uninterrupted 12-month period and its default dates) is also outside it and quoted as evidence.","This proposition is based on the annexed model form; the corresponding article of the main 2005 agreement is covered by proposition lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232, which should be read together with this one.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 10, Art. 7, Art. 39."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-37729e04-d652-4635-9d60-c67f5b99ee87

- inputSha256: `368a1454bee1c440142697f4b9fc724ae85fd881e3dc6bbd9acf7d9ab41e0d99`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-travel-costs/p-9c0feb78f18b845b6f432a69 (context), pc124-cao-2014-06-12-travel-costs/p-bec3c5dc9ce277027d7cfd9f (cited), pc124-cao-2014-06-12-travel-costs/p-b1a9757e52a3e8c61431a4ed (cited), pc124-cao-2014-06-12-travel-costs/p-c31e6888f673350d891241db (cited), pc124-cao-2014-06-12-travel-costs/p-f91e917284f34772f988015d (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (cited), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3c723f2d0ab71b83977b92d4 (cited), pc124-cao-2019-09-30-travel/p-1e70e0e4e2753fab4c9855d0 (cited), pc124-cao-2019-09-30-travel/p-d7fa09f1af2612c418597140 (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-82f062b942a2ee055a68b900 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-36155f2ea8f1a982378f3444 (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-25408edea8ff105577f955e5 (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-47e28ac1dd737b6defdb2df2 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-16f7f6eeb8ab2ca0a992744a (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-dd572bba56aa298adc8336a8 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-1fe001d779309b2ab134adfd (context), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (cited), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2016-02-11-travel-baremas/p-bc54708bb6529720269343e3 (context), pc124-cao-2016-02-11-travel-baremas/p-2a03dae56bd7061af2337cd9 (cited), pc124-cao-2016-02-11-travel-baremas/p-86d305abe093f1e32819176b (context), pc124-cao-2016-02-11-travel-baremas/p-e24172c63dd45c4a7977409e (context), pc124-cao-2016-02-11-travel-baremas/p-8d994aa9657e5de7c9726964 (cited), pc124-cao-2016-02-11-travel-baremas/p-92c5224ff56643e9da7c8f5c (context), pc124-cao-2016-02-11-travel-baremas/p-9b9e9ab7b1f1726c8ca23618 (cited), pc124-cao-2016-02-11-travel-baremas/p-d75b395b1f6d6ae1e89a6564 (cited), pc124-cao-2016-02-11-travel-baremas/p-485696c976d3466102fc50ab (context), pc124-travel-cao-binding-2015-04-10/p-35eb8cbe9a74438b62dc567b (context), pc124-travel-cao-binding-2015-04-10/p-14e191b543b3daaed826bb53 (cited), pc124-travel-cao-binding-2015-04-10/p-23058a67c2b04ad83fecbe2f (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-099803f8e87e1387671a964d (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-07fb667b657e2a8c8f873841 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-fffa21a26c4704f4e255424a (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-7c48a25a1e09b89e24e97084 (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-ffa9e9e9a8fcf59d39dde69f (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-352e75901ce936080c8738a4 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-e36143b882a0bbc66224ad4f (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-37729e04-d652-4635-9d60-c67f5b99ee87","kind":"financial","title":"PC 124 mobility allowance 2014-2019: due from 10 km per day; train EUR 0.0870/km; distance bands EUR 0.0516-0.0723/km; driver EUR 0.1316/km (kept until 30 April 2020); not for cyclists, who received a bicycle allowance instead","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"Artikel 5. Voor zover de werkelijke totale afstand die Article 5. Pour autant que la distance totale réelle"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"per dag wordt afgelegd minstens 10 km bedraagt, is parcourue par jour est d'au moins 10 km, l'indemnité"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"aan € 0,0870 vermenigvuldigd met het aantal € 0,0870 multiplié par le nombre de kilomètres men-"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"door het basisbedrag te vermenigvuldigen met het parcourus."},{"id":"e5","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-b1a9757e52a3e8c61431a4ed","quote":"0 tot 59 km € 0,0516 0 à 59 km € 0,0516"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-b1a9757e52a3e8c61431a4ed","quote":"260 km en meer € 0,0723 260 km et plus € 0,0723"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-b1a9757e52a3e8c61431a4ed","quote":"forfaitaire. Celle-ci est égale à € 0,1316 par kilomètre"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-b1a9757e52a3e8c61431a4ed","quote":"vanaf de eerste kilometer. Bestaande défraiements de frais existants, au moins équiva-"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-b1a9757e52a3e8c61431a4ed","quote":"L'ouvrier qui conduit du personnel jusqu'au et du lieu"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c31e6888f673350d891241db","quote":"Indien de reistijd per rit de 2 uur overschrijdt, zijn er Si, par déplacement, le temps de parcours dépasse"},{"id":"e11","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c31e6888f673350d891241db","quote":"l'indemnité de mobilité \"chauffeur\" pour le trajet"},{"id":"e12","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c31e6888f673350d891241db","quote":"De bestuurder die geen personeel vervoert ontvangt Le chauffeur qui ne conduit pas de personnel reçoit"},{"id":"e13","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-5324fda7d3e7536fdc511653","quote":"§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail"},{"id":"e14","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre"},{"id":"e15","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3c723f2d0ab71b83977b92d4","quote":"§4. In afwijking van §1 heeft de bepaling van artikel §4. Par dérogation au 1er alinéa, la disposition de"},{"id":"e16","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3c723f2d0ab71b83977b92d4","quote":"5, §5, slechts uitwerking op het ogenblik van de l'article 5, § 5, ne prend effet qu'à l'entrée en"},{"id":"e17","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3c723f2d0ab71b83977b92d4","quote":"zekerheid der arbeiders, minimaal wordt verhoogd les dispositions suivantes restent d'application:"},{"id":"e18","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1e70e0e4e2753fab4c9855d0","quote":"0,1316 per werkelijk afgelegde kilometer"},{"id":"e19","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-d7fa09f1af2612c418597140","quote":"overschrijdt, zijn er twee chauffeurs."},{"id":"e20","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-36155f2ea8f1a982378f3444","quote":"worden de woorden \"0,1316 euro\" vervangen door de woorden \"0,1579 euro\"."},{"id":"e21","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-16f7f6eeb8ab2ca0a992744a","quote":"Publicatie: 6 april 2020"},{"id":"e22","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-25408edea8ff105577f955e5","quote":"Art. 2. Dit besluit treedt in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van tien dagen die ingaat de dag na de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e23","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-16f7f6eeb8ab2ca0a992744a","quote":"Inwerkingtreding : 1 mei 2020"},{"id":"e24","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-4746db85f08f33c27ef4746f","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e25","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e28","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-2a03dae56bd7061af2337cd9","quote":"280 106,80 20,2440 36,8480 320 108,90 23,1360 42,1120"},{"id":"e29","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-8d994aa9657e5de7c9726964","quote":"Artikel 2. Deze cao heeft tot doel de cao van 12 juni Article 2. La présente CCT a pour but de modifier la"},{"id":"e30","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-9b9e9ab7b1f1726c8ca23618","quote":"2016. De barema's A en B geldig vanaf 1 februari 1er février 2016. Les barèmes A et B valables à partir"},{"id":"e31","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-d75b395b1f6d6ae1e89a6564","quote":"Artikel 5. Deze cao treedt in werking op 1 februari Article 5. La présente CCT entre en vigueur le"},{"id":"e32","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"Art. 6. Le travailleur qui se déplace à vélo reçoit une indemnité de Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een"},{"id":"e33","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"fietsvergoeding in plaats van de terugbetaling van de reiskosten en de"},{"id":"e34","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze"},{"id":"e35","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"De fietsvergoeding bedraagt 0,22 EUR\nà bicyclette s’élève à 0,22 EUR par kilomètre effectivement parcouru. per werkelijk afgelegde kilometer."},{"id":"e36","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-07fb667b657e2a8c8f873841","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bij-\ndu 11 février 2016, reprise en annexe, conclue au sein de la Commission lage overgenomen collectieve arbeidsovereenkomst van 11 februari 2016,"},{"id":"e37","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-07fb667b657e2a8c8f873841","quote":"30640 MONITEUR BELGE — 27.02.2017 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e38","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-fffa21a26c4704f4e255424a","quote":"treerd op 7 april 2016 onder het nummer 132620/CO/124)"},{"id":"e39","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-352e75901ce936080c8738a4","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op\nle 1er février 2016. 1 februari 2016."},{"id":"e40","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 blue-collar workers whose actual total daily travel distance is at least 10 km.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (1 July 2014 - 30 November 2019; the driver allowance and its accompanying rules until 30 April 2020, see timing): the mobility allowance is due for all kilometres actually travelled: for train users EUR 0.0870 times the kilometres on the rail card; for other means a base amount per km by total daily distance band (EUR 0.0516 for 0-59 km up to EUR 0.0723 for 260 km and more) times all kilometres; a worker driving staff outside working hours in an employer vehicle receives a corrected allowance of EUR 0.1316 per km from the first km for the whole trip, including the part driven alone; a driver not carrying staff receives the passenger allowance.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e11","e12"]},"conditions":[{"text":"Total actual daily distance of at least 10 km (driver rate: from the first km).","evidenceIds":["e2","e7","e8"]}],"exceptions":[{"text":"A worker who travels by bicycle received, instead of the reimbursement of travel costs (art. 4) and the mobility allowance (art. 5), a bicycle allowance of EUR 0.22 per kilometre actually travelled (art. 6), under the same agreement and for the same period (1 July 2014 to 30 November 2019).","evidenceIds":["e32","e33","e34","e35","e13","e14"]},{"text":"Existing at least equivalent expense arrangements for drivers remain applicable.","evidenceIds":["e8"]}],"timing":[{"text":"The train and distance-band amounts and the 10 km threshold applied from 1 July 2014 until the agreement was replaced from 1 December 2019.","evidenceIds":["e13","e14"]},{"text":"Driver allowance: by way of derogation from the start of the replacing agreement of 30 September 2019 on 1 December 2019, its art. 12 §4 gives the new driver rate of its art. 5 §5 (EUR 0.1579) effect only when the royal decree raising the mobility-allowance ceiling of the royal decree of 28 November 1969 to at least EUR 0.1579 enters into force, and until then keeps in force the corrected allowance of EUR 0.1316 per km actually travelled from the first km for a worker driving staff outside working hours in an employer vehicle, existing at least equivalent arrangements, two drivers above 2 hours per trip and the driver allowance for the whole trip. The royal decree of 26 March 2020 (Art. 1) replaced '0,1316 euro' by '0,1579 euro' in art. 19 of the royal decree of 28 November 1969; published in the Belgian Official Gazette on 6 April 2020, it entered into force on the first day of the month following ten days after publication (Art. 2), 1 May 2020. So EUR 0.1316 applied to drivers until 30 April 2020, while the passenger bands changed on 1 December 2019.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e22","e23"]},{"text":"Binding force: the agreement of 12 June 2014 on travel costs (123377/CO/124) was made generally binding by the royal decree of 10 April 2015 (Art. 1), published in the Belgian Official Gazette of 6 May 2015. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement started on 1 July 2014, less than a year before 6 May 2015, so it bound all PC 124 employers and blue-collar workers from 1 July 2014.","evidenceIds":["e24","e25","e26","e27"]},{"text":"Binding force of the amendment: the agreement of 11 February 2016 (132620/CO/124) amended the 2014 agreement from 1 February 2016 (route planner and new scales A and B; the per-km mobility amounts stayed the same). That agreement was made generally binding by the royal decree of 20 January 2017 (Belgian Official Gazette of 27 February 2017, second edition), which reproduces it with its scales as its annex; it entered into force on 1 February 2016, more than a year before that publication, so under art. 32 of the Act of 5 December 1968 it is generally binding only from 27 February 2016. From 1 to 26 February 2016 it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e36","e37","e38","e39","e26","e27","e40","e29","e30","e31"]}],"quantities":[{"text":"Train EUR 0.0870/km; bands EUR 0.0516-0.0723/km; driver EUR 0.1316/km; two drivers required if a trip exceeds 2 hours.","evidenceIds":["e3","e5","e6","e7","e10"]},{"text":"Scale B annexed to the amending agreement of 11 February 2016 (valid from 1 February 2016) keeps these per-km mobility amounts, e.g. 280 km a day: passenger EUR 20.2440 (= 280 x 0.0723), driver EUR 36.8480 (= 280 x 0.1316).","evidenceIds":["e28","e30","e31","e29"]}],"limitations":["Research package rq-f9f38321b9358ee80066568d5846632c. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on travel-cost contributions (123377/CO/124), in force 1 July 2014 for an indefinite period, replacing chapter 15 of the 13 October 2011 agreement. HISTORICAL: it was replaced by the PC 124 travel-cost CAO of 30 September 2019 from 1 December 2019 (archived pc124-cao-2019-09-30-travel, Art. 12), and later travel agreements (2023, 2026) are archived; current rules must be taken from those instruments, not from this one. The 2014 agreement was made generally binding by the royal decree of 10 April 2015 archived as pc124-travel-cao-binding-2015-04-10 (Belgian Official Gazette of 6 May 2015; Art. 1 read), with effect from 1 July 2014 under art. 32 of the Act of 5 December 1968 (see timing); the replacing agreement of 30 September 2019 was made generally binding by the royal decree of 6 September 2020 archived as pc124-travel-cao-2019-binding-2020-09-06 (Belgian Official Gazette of 7 October 2020).","It was amended by the PC 124 agreement of 11 February 2016 (132620/CO/124, archived as pc124-cao-2016-02-11-travel-baremas, in force 1 February 2016, Art. 5; made generally binding by the royal decree of 20 January 2017, Gazette of 27 February 2017, second edition, archived as pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20, so generally binding from 27 February 2016, see timing), which replaced art. 3, second paragraph (route planner Google Maps instead of Mappy from 1 February 2016, Art. 3) and annexed new scales A and B adapted to the rail tariffs of 1 February 2016 (Art. 4). Its annexed scale B keeps the art. 5 per-km mobility amounts (see quantities); other index or rail-tariff scale documents of 2014-2019 are not archived and were not checked. The continuation of EUR 0.1316 for drivers under art. 12 §4 of the 2019 agreement is also recorded in lk-4c0758e1-a6d5-407f-b86e-24cff272902b, and the driver rate of EUR 0.1579 in force since 1 May 2020 in lk-5c6e3d64-05e7-47b7-a494-1af97f74784c and lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778. Proposition lk-626f9514-9255-4ffa-bcc1-726b7479ea6b covers art. 5 §4 (a worker travelling alone in a company vehicle), not the driver carrying staff.","LR5 improvement 2026-12-11: the end of the EUR 0.1316 driver allowance corrected from 30 November 2019 to 30 April 2020 (art. 12 §4 of the 2019 travel agreement and the royal decree of 26 March 2020, in force 1 May 2020), with title, action and a timing entry; the wrong pointer to lk-626f9514 for driver amounts replaced; the binding royal decree of 10 April 2015 (effect 1 July 2014) cited instead of the stale 'not archived' sentence; the amendment of 11 February 2016 and its unchanged per-km amounts added.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the bicycle allowance of art. 6, which took the place of this allowance, was added as an exception."]}
```

## lk-472177b1-5745-472f-8c18-e28503b45327

- inputSha256: `c8a3773bbc60f33cc93a984f37cc58a9a8ffe6c10383558ee3991a0e3c8835af`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-9e5c380e537fdd7d0cda8e32 (context), pc124-cao-2005-12-22-working-time/p-73f1eeec877514a8e9d0d2fd (cited), pc124-cao-2005-12-22-working-time/p-b543c1443ba151e40d603f3d (context), pc124-cao-2005-12-22-working-time/p-82bd36769174aa201a3c34f4 (context), pc124-cao-2005-12-22-working-time/p-8c330a15301832a74aa4225d (cited), pc124-cao-2005-12-22-working-time/p-eb8a7b0a5d5ba982bad2b183 (context), pc124-cao-2005-12-22-working-time/p-d9f1e383625c958076f7ca5f (cited), pc124-cao-2005-12-22-working-time/p-58c96fe1e2fed091cae853e3 (context), pc124-cao-2005-12-22-working-time/p-9d70c22a3c2340ed438e372c (cited), pc124-cao-2005-12-22-working-time/p-f27cd8df0f1f71210d8091e6 (cited), pc124-cao-2005-12-22-working-time/p-fc3845d3881dc957b4e4cdfe (cited), pc124-cao-2005-12-22-working-time/p-5883b88dd68573e1547e4829 (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (cited), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-472177b1-5745-472f-8c18-e28503b45327","kind":"reference","title":"PC 124 working-time CAO 2005 annex: model collective adhesion agreement to the 10-hour-day regime, including an eight-hour guaranteed wage","actor":{"text":"PC 124 undertaking (other than small undertakings without union delegation) adhering to the 10-hours-a-day regime by collective adhesion agreement, and the trade unions signing it.","evidenceIds":["e1","e2","e12"]},"action":{"text":"The model agreement records the regime (weekly time up to +10 hours; up to 2 extra hours a day above the normal daily time in the work rules; extra hours paid at the normal hourly rate when shorter schedules or compensatory rest are applied) and states that a wage of eight hours is guaranteed; the employer undertakes to keep monthly performance statements under art. 52.","evidenceIds":["e3","e4","e5","e6","e7","e11","e13"]},"conditions":[{"text":"Signed by the employer and union representatives (each union sitting in PC 124 and represented in the delegation, or at least two most representative unions without a delegation); sent in duplicate to the chair of PC 124 for approval by the restricted committee.","evidenceIds":["e2","e12","e14"]},{"text":"The provisions of the agreement apply only to the workers referred to in art. 1 (PC 124 blue-collar workers) who are employed full-time (art. 5, context).","evidenceIds":["e16","e17","e18"]}],"timing":[{"text":"The form states its own start and end dates and the 12-month reference period; validity must cover at least one 12-month application period (footnote).","evidenceIds":["e8","e9","e10"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it, with the model adhesion forms, as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e19","e20","e21","e22","e23","e24","e25","e26","e27"]}],"quantities":[{"text":"+10 hours a week, +2 hours a day; eight-hour guaranteed wage.","evidenceIds":["e3","e4","e7"]}],"limitations":["Research package rq-e4ff7df2c21778288b7252d8e79cad91. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","The model forms are annexes to the CAO (layout extraction, single-column Dutch text). A model form restates the CAO and is not an independent legal source; where it adds an element not found in the CAO body (noted below) that element's status is uncertain.","The phrase \"Een loon van acht uren wordt gegarandeerd\" appears in the model form (art. 5, point 5) but not in those words in the CAO body. The nearest body provision is art. 37: when the contract is suspended for incapacity for work, the guaranteed wage charged to the employer equals one fifth of the wage for the 40-hour week of art. 8 (that is, eight hours), and the same rule applies among others to the waiting day, short leave and public holidays. Whether the form sentence means only this, or also guarantees eight hours' pay on a shorter working day, and its binding force were not verified. Evidence e13 (art. 9 of the form) and e14 (address block) are context passages. Later PC 124 agreements amend this CAO. Of those archived, the CAO of 1 July 2011 (104948/CO/124, source pc124-cao-2011-07-01-working-time-organisation, in force 1 January 2011; made generally binding by the royal decree of 10 October 2012, Gazette of 13 November 2012, so under art. 32 of the Act of 5 December 1968 from 13 November 2011) adds a paragraph to art. 10 § 2 on the introduction of the art. 7 RD no. 213 regime and amends the CAO of 29 September 2005; the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; none of them changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-73f1eeec877514a8e9d0d2fd","quote":"Artikel 2. Deze collectieve arbeidsovereenkomst is van toepassing op de onderneming"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-73f1eeec877514a8e9d0d2fd","quote":"overeenkomst worden ondertekend door een vertegenwoordiger van minstens 2 vakorganisaties die zitting"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8c330a15301832a74aa4225d","quote":"1. Mag de normale wekelijkse arbeidsduur van 40 uur met maximaal 10 uurworden"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8c330a15301832a74aa4225d","quote":"ten belope van maximum twee bijkomende uren per dag4."},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8c330a15301832a74aa4225d","quote":"5. Worden de bijkomende uren betaald aan het normale uurloon van de betrokken arbeider."},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8c330a15301832a74aa4225d","quote":"uurroosters toepast met een duur korter dan 40 uur en/of inhaalrust toekent. Een loon van"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8c330a15301832a74aa4225d","quote":"acht uren wordt gegarandeerd."},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d9f1e383625c958076f7ca5f","quote":"Artikel 7. De période van 12 maanden waarbinnen de gemiddelde wekelijkse arbeidsduur"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f27cd8df0f1f71210d8091e6","quote":"Artikel 10. Deze toetredingsovereenkomst treedt in werking op en"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f27cd8df0f1f71210d8091e6","quote":"De geldigheid van de toetredingsovereenkomst moet zo worden vastgesteld dat de regeling tenminste"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f27cd8df0f1f71210d8091e6","quote":"D.w z. twee uren meer dan de in het arbeidsreglement vermelde normale dagelijkse arbeidsduur."},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-fc3845d3881dc957b4e4cdfe","quote":"• Voor elk van de vakorqanisaties:"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-9d70c22a3c2340ed438e372c","quote":"2. de maandelijkse prestatiestaten6 op te maken conform artikel 52 van de collectieve"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a0583a6602a169e2ac122523","quote":"De Voorzitter van het Paritair Comité voor het Bouwbedrijf"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e22","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e23","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e15"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 2, Art. 5, Art. 7, Art. 10, Art. 9, Art. 58."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-5faf7137-b5ff-426c-bac2-441e2c9f157d

- inputSha256: `1703135496a16e1e9a38d5b0cad444aea65aef69c978a5b08b1c3fab8131fbef`
- dependencyDigests: `{"lk-d445b94b-bfe1-4c69-9563-b626e44319d0": "87e59f81a6f9034156fdb1a4facacd2c85a3271282eb315abdbc556900498327"}`
- passages: pc124-cao-2005-12-22-working-time/p-47718499be6e106598612797 (context), pc124-cao-2005-12-22-working-time/p-163b043f0fe9e6f24d81a87f (cited), pc124-cao-2005-12-22-working-time/p-236676603464eeadaed6b8b8 (cited), pc124-cao-2005-12-22-working-time/p-35b5cb7e8fc6b9519192f413 (context), pc124-cao-2005-12-22-working-time/p-bd1cb24781e116e67b1232a0 (cited), pc124-cao-2005-12-22-working-time/p-2f1e63e0bf614656dc1100b3 (cited), pc124-cao-2005-12-22-working-time/p-65cbf437502698066445e098 (context), pc124-cao-2005-12-22-working-time/p-4717ae0f5e3fd94d283e4f3b (context), pc124-cao-2005-12-22-working-time/p-b911134c2289928506339b79 (cited), pc124-cao-2005-12-22-working-time/p-3209e39e5276e8fa2f40dc0f (cited), pc124-cao-2005-12-22-working-time/p-f847a56994b44806b3cfd3c2 (cited), pc124-cao-2005-12-22-working-time/p-8e000a28c493bd99444e71f2 (cited), pc124-cao-2005-12-22-working-time/p-15d624a7b82bc7bb327799d3 (context), pc124-cao-2005-12-22-working-time/p-084acffcfe1b269ad170f585 (cited), pc124-cao-2005-12-22-working-time/p-b0d2593af847ed46c9083ad6 (cited), pc124-cao-2005-12-22-working-time/p-d5ababe5f83bce3283636483 (context), pc124-cao-2005-12-22-working-time/p-c53ebad1717a1858902885b9 (context), pc124-cao-2005-12-22-working-time/p-b329a3d546e3e5d554a6434c (context), pc124-cao-2005-12-22-working-time/p-13557efdf521117ee6a05f38 (context), pc124-cao-2005-12-22-working-time/p-d4115ea9d46aa56f7158a392 (cited), pc124-cao-2005-12-22-working-time/p-a69b4039acd31f4d4a276269 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5faf7137-b5ff-426c-bac2-441e2c9f157d","kind":"obligation","title":"PC 124 collective adhesion agreement to the sectoral flexible-week or 10-hours-a-day regime (firms with a union delegation or 50 or more ONSS-declared workers): signed by the employer and union representatives","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-163b043f0fe9e6f24d81a87f","quote":"La présente convention doit être signée par un représentant de chacune des organisations syndicales siégeant"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-236676603464eeadaed6b8b8","quote":"dans la Commission paritaire de la Construction qui sont représentées au sein de la délégation syndicale de"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-236676603464eeadaed6b8b8","quote":"l'entreprise A défaut de délégation syndicale, la convention doit être signée par un représentant d'au moins deux"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-236676603464eeadaed6b8b8","quote":"organisations syndicales siégeant au sein de la Commission paritaire de la construction et qui sont les plus"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-2f1e63e0bf614656dc1100b3","quote":"syndicale de l'entreprise. A défaut de délégation syndicale, la convention doit être signée par un"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-bd1cb24781e116e67b1232a0","quote":"et les organisations représentatives des travailleurs suivantes :3"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-3209e39e5276e8fa2f40dc0f","quote":"Article 43. § 1 e r . Pour les entreprises visées à"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"l'article 40, paragraphe 3, l'employeur remet à la"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"délégation syndicale une copie de la convention"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"La convention collective d'adhésion est signée par"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"l'employeur et par un représentant de chacune des"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"organisations syndicales siégeant au sein de la"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"A défaut de délégation syndicale dans l'entreprise,"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"l'employeur et par un représentant d'au moins"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"deux organisations syndicales qui siègent au sein"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f847a56994b44806b3cfd3c2","quote":"sont les plus représentatives du personnel ouvrier"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"§ 2. Les entreprises qui n'ont pas de délégation"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"syndicale et qui occupent moins de 50 travailleurs,"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"déclarés à l'O.N.S.S. au 30 juin de l'année qui"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"d'adhésion ad hoc intitulé \"acte d'adhésion\"."},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b0d2593af847ed46c9083ad6","quote":"§ 3. Les autres entreprises utilisent le formulaire"},{"id":"e22","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b0d2593af847ed46c9083ad6","quote":"d'adhésion ad hoc intitulé \"convention collective"},{"id":"e23","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b911134c2289928506339b79","quote":"• signe et date l'acte d'adhésion;"},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8e000a28c493bd99444e71f2","quote":"§ 2. L'employeur communique au Président de la"},{"id":"e25","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8e000a28c493bd99444e71f2","quote":"communiquée en double exemplaire, la copie étant"},{"id":"e26","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d4115ea9d46aa56f7158a392","quote":"strictement limitée à la vérification de la conformité"},{"id":"e27","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e28","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e29","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e30","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e31","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e32","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e33","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e34","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e35","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e36","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employer adhering to the sectoral flexible-week or 10-hours-a-day regime through a 'convention collective d'adhésion', i.e. a firm referred to in art. 40 § 3 of the CAO of 22 December 2005 (one that has a union delegation or occupied 50 or more workers declared to the ONSS on 30 June of the year before adhesion).","evidenceIds":["e6","e7","e8","e21","e22"]},"action":{"text":"Under art. 43 § 1, the employer first gives the union delegation a copy of the completed collective adhesion agreement; the agreement is signed by the employer and by a representative of each union sitting in the PC 124 joint committee that is represented in the company's union delegation. Under art. 43 § 2 the employer sends the signed agreement in duplicate (copy certified by the employer) to the Chair of the joint committee.","evidenceIds":["e1","e2","e8","e9","e10","e11","e12","e24","e25"]},"conditions":[{"text":"The collective adhesion agreement, and so these signature rules, applies only to firms that are not covered by art. 40 § 2: firms that have a union delegation, or that occupied 50 or more workers (manual and white-collar) declared to the ONSS on 30 June of the year before adhesion (art. 40 §§ 2-3).","evidenceIds":["e17","e18","e19","e21","e22"]},{"text":"The restricted committee's approval is strictly limited to checking that adhesion acts and agreements conform to the CAO (art. 45 § 3), so an agreement signed under the wrong form or without the required signatures is not conforming.","evidenceIds":["e26"]}],"exceptions":[{"text":"A firm without a union delegation that must use the collective adhesion agreement (so one with 50 or more ONSS-declared workers) has it signed by the employer and by a representative of at least two unions sitting in the joint committee that are the most representative of the company's blue-collar staff (art. 43 § 1, third paragraph; repeated in the model-form footnote).","evidenceIds":["e3","e4","e5","e13","e14","e15","e16"]},{"text":"Negative scenario: a firm with no union delegation that occupied fewer than 50 ONSS-declared workers on 30 June of the preceding year (for example 30 workers) does not use the collective adhesion agreement but the 'acte d'adhésion' (art. 40 § 2); no union signature is required, and the employer signs and dates the act after the 8-day observations register of art. 42 (art. 42 § 3).","evidenceIds":["e17","e18","e19","e20","e23"]}],"timing":[{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e28","e29","e30","e31","e32","e33","e34","e35","e36"]}],"limitations":["Research package rq-b01ac7fe042824f613ca5a957e94f5f0. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 22 December 2005 on working-time organisation (78810/CO/124), in force 1 January 2006 for an indefinite period (Art. 58). The assigned passages are the model adhesion forms annexed to it (Art. 40 § 1); the forms mirror operative Articles 13-52 and are templates, not separate rules. It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing).","Later PC 124 agreements archived in the repository amend this CAO (8 October 2009: Art. 54; 1 July 2011: Art. 10 § 2; 12 June 2014: Art. 53bis; 26 June 2023: Art. 53bis and Art. 54); none of them changes the articles recorded here; whether the sectoral flexible-week (9 h) and 10 h regimes, their forms and the approval procedure are still applied in this form was not verified.","The quotes e1-e6 are footnotes of the French model forms annexed to the CAO; the operative rule is art. 43 §§ 1-2, now cited directly (e7-e16, e24-e25, French column of the bilingual text; the passage tool labels the continuation of art. 43 § 1 as 'Art. 40', but its text begins 'l'article 40, paragraphe 3' after 'Article 43. § 1 e r . Pour les entreprises visées à').","LR5 improvement 2026-12-11: the record no longer applies the signature rule to every firm. Art. 40 §§ 2-3 make the collective adhesion agreement the form only for firms with a union delegation or with 50 or more ONSS-declared workers; small firms without a delegation use the employer-signed 'acte d'adhésion' of arts. 40 § 2 and 42 without union signatures. Title, actor, conditions and exceptions were corrected, a negative scenario added, art. 43 § 1-2 cited as primary evidence, and a DEPENDS_ON edge added to the art. 40 form-choice record. The restricted committee only checks the conformity of acts and agreements with the CAO (art. 45 § 3, e26), so a file signed under the wrong procedure is not conforming.","LR5 improvement 2026-12-11: the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation, arts. 7-9) repeats the same form choice and signature rules for adhesions under art. 26bis of the Labour Act; it does not amend arts. 40-43 of the CAO of 22 December 2005, and no archived text was found that does. Whether the regimes are still used in this form remains unverified.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-d445b94b-bfe1-4c69-9563-b626e44319d0","evidenceIds":["e8","e21","e22"],"note":"Art. 43 § 1 applies to the firms of art. 40 § 3; which firms use the collective adhesion agreement is set by art. 40 §§ 2-3, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e27"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 1, Art. 1er, Art. 43, Art. 40, Art. 45."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-7bc9df00-84f8-451b-ac49-becd3d3b838f

- inputSha256: `e7698d6758a610065507f6924285413174d24c34c75e1e6705e82342ef541b0e`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-fc3845d3881dc957b4e4cdfe (context), pc124-cao-2005-12-22-working-time/p-5883b88dd68573e1547e4829 (cited), pc124-cao-2005-12-22-working-time/p-78008980ca5dbb9e951fb97b (cited), pc124-cao-2005-12-22-working-time/p-7da2a4061958510b1b76935b (cited), pc124-cao-2005-12-22-working-time/p-8286d81547687d9265f7d734 (cited), pc124-cao-2005-12-22-working-time/p-34605a2e4843ed7114565499 (cited), pc124-cao-2005-12-22-working-time/p-38e43ef97449a22d00ab782e (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7bc9df00-84f8-451b-ac49-becd3d3b838f","kind":"reference","title":"PC 124 working-time CAO 2005 annex: model adhesion act to the 10-hour-day regime for undertakings without union delegation and under 50 workers","actor":{"text":"PC 124 construction undertaking with fewer than 50 workers on 30 June of the preceding year and no union delegation, adhering to the 10-hours-a-day regime.","evidenceIds":["e1","e3"]},"action":{"text":"The model act records the regime (weekly time up to +10 hours; up to 2 extra hours a day; shorter schedules with a minimum of 6 hours and/or rest days; extra hours at normal hourly rate), the 12-month reference period, and the employer's confirmations that no union delegation exists and that the art. 42 worker-consultation procedure was followed; the employer undertakes to keep the employment level, keep monthly performance statements (art. 52), and attach the approved act to the work rules (it also undertakes to apply the regime in line with the CAO), and annexes among others the observations register and a copy of the normal working schedules.","evidenceIds":["e2","e4","e5","e6","e7","e8","e10","e11","e12","e13","e14","e28","e29"]},"conditions":[{"text":"Only usable by construction undertakings with fewer than 50 workers on 30 June of the preceding year and no union delegation.","evidenceIds":["e3","e1"]},{"text":"The provisions of the agreement apply only to the workers referred to in art. 1 (PC 124 blue-collar workers) who are employed full-time (art. 5, context).","evidenceIds":["e16","e17","e18"]}],"timing":[{"text":"Default 12-month period 1 April - 31 March if no other is chosen (footnote).","evidenceIds":["e9"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it, with the model adhesion forms, as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e19","e20","e21","e22","e23","e24","e25","e26","e27"]}],"limitations":["Research package rq-e4ff7df2c21778288b7252d8e79cad91. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","The model forms are annexes to the CAO (layout extraction, single-column Dutch text). A model form restates the CAO and is not an independent legal source; where it adds an element not found in the CAO body (noted below) that element's status is uncertain.","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 1 July 2011 (104948/CO/124, source pc124-cao-2011-07-01-working-time-organisation, in force 1 January 2011; made generally binding by the royal decree of 10 October 2012, Gazette of 13 November 2012, so under art. 32 of the Act of 5 December 1968 from 13 November 2011) adds a paragraph to art. 10 § 2 on the introduction of the art. 7 RD no. 213 regime and amends the CAO of 29 September 2005; the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; none of them changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5883b88dd68573e1547e4829","quote":"Aantal aan de R.S.Z. aangegeven werknemers (arbeiders en bedienden) op 30 juni"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5883b88dd68573e1547e4829","quote":"• In toepassing van de sectorale regeling van de 10 uren per dag mag"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-78008980ca5dbb9e951fb97b","quote":"Dit model van toetredingsakte kan slechts worden gebruikt door de bouwondernemingen die minder dan 50"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-78008980ca5dbb9e951fb97b","quote":"maandag tôt vrijdag, ten belope van maximum twee bijkomende uren"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7da2a4061958510b1b76935b","quote":"door de invoering van uurregelingen met kortere duur (minimale dagelijkse"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7da2a4061958510b1b76935b","quote":"De bijkomende uren worden betaald aan het normale uurloon van de"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8286d81547687d9265f7d734","quote":"• dat er in de onderneming geen vakbondsafvaardiging bestaat;"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8286d81547687d9265f7d734","quote":"• dat de raadplegingsprocedure van de arbeiders van de onderneming werd"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8286d81547687d9265f7d734","quote":"Indien U geen andere période kiest, moet U de période gaande van 1 april tôt 31 maart van het volgende jaar"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-34605a2e4843ed7114565499","quote":"• het tewerkstellingspeil in de ondememing te behouden tijdens de"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-34605a2e4843ed7114565499","quote":"• de maandelijkse prestatiestaat9 op te maken bepaald in artikel 52 van de"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-34605a2e4843ed7114565499","quote":"• Het register voor opmerkingen dat gedurende de bij punt 4.1. bedoelde"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-34605a2e4843ed7114565499","quote":"goedgekeurde toetredingsakte bij het arbeidsreglement van de"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-34605a2e4843ed7114565499","quote":"• de sectorale regeling van de 10 uren per dag toe te passen"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e22","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e23","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e28","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5883b88dd68573e1547e4829","quote":"de normale wekelijkse arbeidsduur van 40 uur met maximaal 10 uur\nworden verhoogd."},{"id":"e29","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-34605a2e4843ed7114565499","quote":"• Een kopie van de normale uurregelingen die in de ondememing worden"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e15"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 10."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-8ef6ca16-a676-470b-8342-84fb56745290

- inputSha256: `d22d92e7d95685dfe439b0088d4ecd984faf6bb8c4379397c1d3f47e67d6e3d1`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-7ac16626269c7f53667b9015 (context), pc124-cao-2005-12-22-working-time/p-5b77162bfc7da18e4d89a2bc (cited), pc124-cao-2005-12-22-working-time/p-47718499be6e106598612797 (context), pc124-cao-2005-12-22-working-time/p-b0d2593af847ed46c9083ad6 (context), pc124-cao-2005-12-22-working-time/p-d5ababe5f83bce3283636483 (cited), pc124-cao-2005-12-22-working-time/p-8c773676840b4835506e28fe (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8ef6ca16-a676-470b-8342-84fb56745290","kind":"obligation","title":"PC 124 sectoral flexible week: documents to annex to the adhesion act","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b77162bfc7da18e4d89a2bc","quote":"Ondergetekende voegt documenten als bijlage bij deze toetredingsakte"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b77162bfc7da18e4d89a2bc","quote":"• Het register voor opmerkingen dat gedurende de bij punt 4.1.2. bedoelde"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b77162bfc7da18e4d89a2bc","quote":"• Een kopie van de normale uurregelingen die in de ondememing worden"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b77162bfc7da18e4d89a2bc","quote":"• Een kopie van het bij punt 2.5. bedoelde document i.v.m. de verschillende"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b77162bfc7da18e4d89a2bc","quote":"Ik bevestig op mijn eer dat deze verklaring getrouw en volledig is."},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d5ababe5f83bce3283636483","quote":"§ 4. L'employeur joint à son formulaire d'adhésion"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employer signing the adhesion act (no union delegation, under 50 workers) to the sectoral flexible-week regime.","evidenceIds":["e1"]},"action":{"text":"Annexes to the act the register of observations kept available to the workers during the consultation period, a copy of the normal working schedules applied in the company and a copy of the document listing the schedules that may be applied under the sectoral flexible week, and certifies on honour that the declaration is true and complete.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"timing":[{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it, with the model adhesion forms, as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15","e16"]}],"limitations":["Research package rq-b01ac7fe042824f613ca5a957e94f5f0. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 22 December 2005 on working-time organisation (78810/CO/124), in force 1 January 2006 for an indefinite period (Art. 58). The assigned passages are the model adhesion forms annexed to it (Art. 40 § 1); the forms mirror operative Articles 13-52 and are templates, not separate rules. It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing).","Later PC 124 agreements archived in the repository amend this CAO (8 October 2009: Art. 54; 1 July 2011: Art. 10 § 2; 12 June 2014: Art. 53bis; 26 June 2023: Art. 53bis and Art. 54); none of them changes the articles recorded here; whether the sectoral flexible-week (9 h) and 10 h regimes, their forms and the approval procedure are still applied in this form was not verified.","Art. 40 § 4 (schedules document) and Art. 42 (consultation register, 8 days) are operative provisions outside this package, read as context.","This proposition is based on the annexed model form; the corresponding article of the main 2005 agreement is covered by proposition lk-d445b94b-bfe1-4c69-9563-b626e44319d0, which should be read together with this one.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 10, Art. 40."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01

- inputSha256: `6f85324705568195f42e1696879879d98f137a62f843adc0de042c569d46bfbb`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-051d7c6f27c4f5134aa12dda (cited), labour-act-1971/p-d2468476d92d8240d8cc36be (cited), labour-act-1971/p-fdd7b7d5a130a168f1ee3102 (cited), labour-act-1971/p-68390c1a6cd21b2ae1e8f0d2 (context), labour-act-1971/p-9e1182be0002e35ce54b3fa4 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01","kind":"definition","title":"Labour Act art. 35, §§ 1 and 2: night work is work between 20:00 and 06:00; for undertakings in the distribution and related sectors, including e-commerce, work between 23:00 and 06:00","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"Onder nachtarbeid wordt verstaan de arbeid verricht tussen 20 en 6 uur."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"In afwijking van paragraaf 1 wordt, voor de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, onder nachtarbeid verstaan de arbeid verricht tussen 23 uur en 6 uur."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"de ondernemingen die, cumulatief:"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"2° al naargelang het geval, een van de volgende activiteiten uitoefenen:"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"a) bpost."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"- het paritair subcomité voor de elektriciens: installatie en distributie;"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"(1)<W 2026-05-18/10, art. 12, 050; Inwerkingtreding : 01-06-2026>"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-051d7c6f27c4f5134aa12dda","quote":"Afdeling 4. - <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998> Nachtarbeid."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."}],"actor":{"text":"Employers and employees within the scope of chapter III, section 4 of the Labour Act (see exceptions).","evidenceIds":["e1","e8"]},"action":{"text":"Night work means work performed between 20:00 and 06:00.","evidenceIds":["e1"]},"exceptions":[{"text":"For undertakings in the distribution sector and related sectors, including e-commerce, night work means work performed between 23:00 and 06:00.","evidenceIds":["e2"]},{"text":"The distribution sector and related sectors, including e-commerce, are the undertakings that cumulatively fall under one of the joint committees listed in § 5, 2° and carry on retail, wholesale, third-party logistics or e-commerce as defined there, and bpost.","evidenceIds":["e3","e4","e5","e6"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 35 is in section 4) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e8","e16","e17"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e18","e19","e20"]}],"timing":[{"text":"In force from 1 June 2026 (Act of 18 May 2026, art. 12).","evidenceIds":["e7"]}],"quantities":[{"text":"20:00 to 06:00 in general; 23:00 to 06:00 in the distribution and related sectors.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The construction joint committee (PC 124) is not among the listed joint committees; the joint subcommittee for electricians (installation and distribution) is. The committee and activities of the undertaking decide.","The King may change the definition of the distribution sector after an evaluation report of the Central Economic Council and the National Labour Council, due between 1 April and 30 September 2027, or, from 1 October 2027, after asking the advice of both councils (§ 6); no such decree is archived.","Split on 23 December 2026 from lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770; this record states only the definition of night work (art. 35, §§ 1 and 2, first sentence).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770","evidenceIds":["e1"],"note":"Atomic successor: the definition of night work (art. 35, §§ 1 and 2, first sentence)."}]}
```

## lk-a416e801-8d78-4757-b7c6-e2abd361665f

- inputSha256: `cda1b2be6d1a631d7c86c4e247d404c70d0bc038a2cb3e9b6cb227476c034f5c`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-5b77162bfc7da18e4d89a2bc (context), pc124-cao-2005-12-22-working-time/p-47718499be6e106598612797 (cited), pc124-cao-2005-12-22-working-time/p-163b043f0fe9e6f24d81a87f (context), pc124-cao-2005-12-22-working-time/p-a29b2327e3041d1a70a4158a (cited), pc124-cao-2005-12-22-working-time/p-aa71a0d004c830cdef6ce7f9 (cited), pc124-cao-2005-12-22-working-time/p-7f91a79682ca0a0caf4dd2b9 (context), pc124-cao-2005-12-22-working-time/p-e1297cc310db6995d5e095e5 (context), pc124-cao-2005-12-22-working-time/p-4717ae0f5e3fd94d283e4f3b (cited), pc124-cao-2005-12-22-working-time/p-bd1cb24781e116e67b1232a0 (context), pc124-cao-2005-12-22-working-time/p-40b659c68b8696254e2e6fc6 (context), pc124-cao-2005-12-22-working-time/p-6659d7a48c2b2e4415c92d90 (cited), pc124-cao-2005-12-22-working-time/p-8d43180c1e291ba7b813dab0 (context), pc124-cao-2005-12-22-working-time/p-4086460974e7c83b50a0f149 (context), pc124-cao-2005-12-22-working-time/p-d4115ea9d46aa56f7158a392 (context), pc124-cao-2005-12-22-working-time/p-a69b4039acd31f4d4a276269 (cited), pc124-cao-2005-12-22-working-time/p-a3dc2c4bcb7313d4faed831d (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2005-12-22-working-time/p-b329a3d546e3e5d554a6434c (context), pc124-cao-2005-12-22-working-time/p-c9193ac3896d8796b5a6f5c2 (cited), pc124-cao-2005-12-22-working-time/p-13557efdf521117ee6a05f38 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a416e801-8d78-4757-b7c6-e2abd361665f","kind":"obligation","title":"PC 124 flexible-regime adhesion documents are sent in duplicate for approval by the Restricted Committee","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-47718499be6e106598612797","quote":"Cette convention d'adhésion dûment complétée, datée et signée doit être envoyée en double"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-47718499be6e106598612797","quote":"exemplaire (original et copie certifiée conforme par l'employeur), pour approbation par le"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-aa71a0d004c830cdef6ce7f9","quote":"Cet acte d'adhésion dûment complété, daté et signé doit être envoyé en double exemplaire"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4717ae0f5e3fd94d283e4f3b","quote":"approbation par le Comité restreint de la Commission paritaire de la Construction,"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6659d7a48c2b2e4415c92d90","quote":"(original et copie certifiée conforme par l'employeur), pour approbation par le Comité restreint"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a29b2327e3041d1a70a4158a","quote":"Cette convention est conclue sous réserve d'approbation par le Comité restreint de la"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"45, la convention d'adhésion ou l'acte d'adhésion"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"est considéré comme ayant été approuvé."},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9193ac3896d8796b5a6f5c2","quote":"van de aanwezige leden, binnen een termijn van"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9193ac3896d8796b5a6f5c2","quote":"zes weken vanaf de datum waarop de Voorzitter"},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9193ac3896d8796b5a6f5c2","quote":"zes weken met twee weken worden verlengd. De"}],"actor":{"text":"PC 124 employer adhering to the sectoral 10-hours-a-day or flexible-week regime.","evidenceIds":["e1","e3"]},"action":{"text":"Must send the completed, dated and signed adhesion act or collective adhesion agreement in two copies (original and a copy certified by the employer) to the President of the PC 124 joint committee for approval by the Restricted Committee; the agreement is concluded subject to that approval.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"timing":[{"text":"If the Restricted Committee takes no decision within the Art. 45 time limit (six weeks from receipt of the complete file by the chair, extendable by two weeks on a reasoned request of a committee member), the act or agreement is deemed approved.","evidenceIds":["e7","e8","e19","e20","e21"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it, with the model adhesion forms, as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18"]}],"limitations":["Research package rq-b01ac7fe042824f613ca5a957e94f5f0. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 22 December 2005 on working-time organisation (78810/CO/124), in force 1 January 2006 for an indefinite period (Art. 58). The assigned passages are the model adhesion forms annexed to it (Art. 40 § 1); the forms mirror operative Articles 13-52 and are templates, not separate rules. It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing).","Later PC 124 agreements archived in the repository amend this CAO (8 October 2009: Art. 54; 1 July 2011: Art. 10 § 2; 12 June 2014: Art. 53bis; 26 June 2023: Art. 53bis and Art. 54); none of them changes the articles recorded here; whether the sectoral flexible-week (9 h) and 10 h regimes, their forms and the approval procedure are still applied in this form was not verified.","Art. 45-46 (decision period, deemed approval) are cited from passages outside this package as context. The forms give a postal address for the joint committee president; it is not reproduced here and may have changed.","This proposition is based on the annexed model form; the corresponding article of the main 2005 agreement is covered by proposition lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09, which should be read together with this one.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 10, Art. 46."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5

- inputSha256: `b74bc5d261f19873d3b984c7b8fbf18e45cc5e724276beae4b32d1b9964536b4`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-a232d4e72596bde805b2a7f4 (context), pc124-cao-2005-12-22-working-time/p-7ac16626269c7f53667b9015 (cited), pc124-cao-2005-12-22-working-time/p-5b77162bfc7da18e4d89a2bc (cited), pc124-cao-2005-12-22-working-time/p-47718499be6e106598612797 (context), pc124-cao-2005-12-22-working-time/p-d874513d79c7468c0ea331da (context), pc124-cao-2005-12-22-working-time/p-42154030743bdcc3497292b8 (cited), pc124-cao-2005-12-22-working-time/p-b4b1c82fa2a54687445ae37b (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5","kind":"obligation","title":"PC 124 sectoral flexible week: employer undertakings in the adhesion act, including monthly performance statements to the FBZ","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7ac16626269c7f53667b9015","quote":"de wettelijke regeling van de flexibele arbeidsweek (art. 20 bis van de wet"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7ac16626269c7f53667b9015","quote":"het tewerkstellingspeil in de ondememing te behouden tijdens de"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7ac16626269c7f53667b9015","quote":"de maandelijkse prestatiestaat9 op te maken en elke maand op te sturen"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7ac16626269c7f53667b9015","quote":"naar het Fonds voor Bestaanszekerheid van de Werkiieden uit het"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b77162bfc7da18e4d89a2bc","quote":"op vraag van het Fonds voor Bestaanszekerheid van de Werkiieden uit het"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b77162bfc7da18e4d89a2bc","quote":"waardoor het Fonds de toekenning van de inhaalrust kan controleren;"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b77162bfc7da18e4d89a2bc","quote":"goedgekeurde toetredingsakte bij het arbeidsreglement van de"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-42154030743bdcc3497292b8","quote":"à ne pas appliquer, pendant la durée de validité du présent acte"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-42154030743bdcc3497292b8","quote":"à établir les états mensuels de prestations9 et à communiquer ceux-ci"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-42154030743bdcc3497292b8","quote":"chaque mois au Fonds de Sécurité d'Existence des ouvriers de la"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7ac16626269c7f53667b9015","quote":"de sectorale regeling van de flexibele arbeidsweek toe te passen"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employer signing the adhesion act to the sectoral flexible-week (9 hours a day) regime.","evidenceIds":["e11","e8"]},"action":{"text":"Undertakes, for the validity of the act, not to apply the statutory flexible week (Labour Act Art. 20bis), to maintain the employment level, to draw up the monthly performance statement and send it every month to the Fund for Security of Subsistence of construction workers (FBZ/FSE), to provide the Fund on request with further information and supporting documents to check the compensatory rest, and to attach the approved act to the work rules.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"The provisions of the agreement apply only to the workers referred to in art. 1 (PC 124 blue-collar workers) who are employed full-time (art. 5, context).","evidenceIds":["e13","e14","e15"]}],"timing":[{"text":"Monthly performance statements are sent every month.","evidenceIds":["e3","e9","e10"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it, with the model adhesion forms, as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e16","e17","e18","e19","e20","e21","e22","e23","e24"]}],"limitations":["Research package rq-b01ac7fe042824f613ca5a957e94f5f0. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 22 December 2005 on working-time organisation (78810/CO/124), in force 1 January 2006 for an indefinite period (Art. 58). The assigned passages are the model adhesion forms annexed to it (Art. 40 § 1); the forms mirror operative Articles 13-52 and are templates, not separate rules. It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing).","Later PC 124 agreements archived in the repository amend this CAO (8 October 2009: Art. 54; 1 July 2011: Art. 10 § 2; 12 June 2014: Art. 53bis; 26 June 2023: Art. 53bis and Art. 54); none of them changes the articles recorded here; whether the sectoral flexible-week (9 h) and 10 h regimes, their forms and the approval procedure are still applied in this form was not verified.","The Dutch quotes come from the annexed Dutch adhesion act and the French ones from the French act for the same regime. The content of the monthly performance statement is set by Art. 52 (identity, extra hours worked, recovered and outstanding, dates and reasons of rest days), read as context outside this package. Current FBZ/FSE reporting channels and deadlines were not verified; under Art. 22 (read as context) the Fund's board sets the deadlines and modalities of the monthly communication. Overlap: existing proposition lk-b9f52ff1-9433-4230-af34-ef4c5945fe34 records the statutory-flexible-week, monthly-statement and information undertakings from the model forms; the employment-level and work-rules undertakings are added here.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 10."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6

- inputSha256: `3c8e81769d2e1220fd90fe567c441337c0c6d45b5fa6e9e379bbfd226e3072c7`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-fc1c4325b62d3bf7b7bdc380 (context), labour-act-1971/p-a6e78a280b8b4f7b594cffef (cited), labour-act-1971/p-56896541c7333c44d793c993 (context), labour-act-1971/p-63a66554b15e01dd15b1e5db (context), labour-act-1971/p-ba68551f3619e2bbedddbe16 (cited), labour-act-1971/p-f35053acdc31aa97756e2642 (context), labour-act-1971/p-c41018141022578d322ead46 (context), labour-act-1971/p-436105e921b38c5a30d79880 (cited), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6","kind":"obligation","title":"Labour Act art. 15: an employer who has Sunday work done under the twelve-Sundays permission notifies the official designated by the King within 24 hours","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-a6e78a280b8b4f7b594cffef","quote":"De werkgever die zondagsarbeid met toepassing van het eerste lid doet verrichten, brengt dit binnen vierentwintig uur ter kennis van de door de Koning aangewezen ambtenaar."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-ba68551f3619e2bbedddbe16","quote":"Inwerkingtreding : 9 april 1971"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-436105e921b38c5a30d79880","quote":"Afdeling 1. - Zondagsrust."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:\n1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;\n2° de werknemers tewerkgesteld in onderwijsinstellingen."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."}],"actor":{"text":"An employer who has Sunday work done under art. 15, first paragraph, within the scope of chapter III, section 1 of the Labour Act (see exceptions).","evidenceIds":["e1","e3"]},"action":{"text":"Must notify the official designated by the King.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only to Sunday work done under art. 15, first paragraph (the royal permission for seasonal or open-air undertakings).","evidenceIds":["e1"]}],"exceptions":[{"text":"Section 1 of chapter III, which holds art. 15, does not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); crews on water transport, except workers with an employment contract for inland navigation, and workers in educational institutions (art. 3, § 2); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e3","e4","e5","e6","e7","e11","e8","e9","e10"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e12","e13","e14"]}],"timing":[{"text":"Within twenty-four hours.","evidenceIds":["e1"]}],"limitations":["Added 9 December 2026 outside the research queue: arts. 15 and 16 were not covered by the P1-035 Labour Act propositions. Reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026; the Act of 18 May 2026 amends only arts. 35 to 38, so these articles are unchanged by it.","The text does not say whether the 24 hours run from the start or the end of the Sunday work, nor the form of the notice; the designated official and any form are set by royal decree, which is not archived (the social inspection is the likely recipient, unverified).","No royal decree designating the art. 15 official is archived. Do not confuse this notice with the separate construction notice: under the Act of 6 April 1960 art. 5 and the royal decree of 30 May 1960 art. 2 (construction-works-royal-decree-1960-05-30), use of a working-time or rest-day derogation outside the art. 4 limits is notified in writing to the social inspector of the district at the latest the day before, or within twenty-four hours after the start of the works when that was not possible, unless the work schedule is in the work rules; that is a different duty with a different deadline. The Social Penal Code art. 141 (social-penal-code-2010) sanctions at level 2 unlawful Sunday work and failure to grant the catch-up rest; it does not name the art. 15 notice.","Quotes are exact extracted text of the archived HTML; some were cut. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","The royal decrees that extend or limit the exclusions of arts. 3 to 3quater were not read for this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1971-04-09","evidenceIds":["e2"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 15."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce

- inputSha256: `885229432aeca85a29836f15b1e8f194932232f475dfd5ab60d1bd5feb4f0d41`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-48b823c28ee12ee5dd86147b (context), pc124-cao-2005-12-22-working-time/p-ff4fab2d9dc9040a3b4f4f8e (cited), pc124-cao-2005-12-22-working-time/p-7926c6e52eb96b8d735a488d (cited), pc124-cao-2005-12-22-working-time/p-b699af3c3138ed6b484961c7 (cited), pc124-cao-2005-12-22-working-time/p-e6c928bee848122efab82903 (cited), pc124-cao-2005-12-22-working-time/p-f9067ba0ac580f4270931905 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-8afbcd50ed5009305b0cc396 (context), pc124-cao-2005-12-22-working-time/p-cf2f751f43d0143cd8c7a445 (cited), pc124-cao-2005-12-22-working-time/p-754ec217d2a1f4ba5a2c3ba9 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce","kind":"obligation","title":"PC 124 working-time CAO 2005 arts. 17-18: flexible week — one paid rest day per 8 extra hours, granted on bad-weather or economic-shortage days, on a normal working day","actor":{"text":"Employer applying the PC 124 sector flexible-week regime.","evidenceIds":["e1","e2"]},"action":{"text":"Must compensate the extra hours with full paid rest days, one rest day per 8 extra hours worked, granted to the workers concerned as soon as one or more bad-weather days or a period of lack of work for economic reasons occurs that, without the rest days, would have justified temporary unemployment.","evidenceIds":["e1","e2","e3","e5","e6","e7","e8","e14"]},"conditions":[{"text":"The sector flexible-week regime applies only after the employer has acceded to it under the procedures and rules of chapter 6 (art. 20).","evidenceIds":["e16","e17"]},{"text":"The rest day must fall on a day on which the worker would normally have worked had there been no compensatory rest.","evidenceIds":["e9","e10","e11"]},{"text":"The provisions of the agreement apply only to the workers referred to in art. 1 (PC 124 blue-collar workers) who are employed full-time (art. 5, context).","evidenceIds":["e19","e20","e21"]}],"exceptions":[{"text":"Rest may be granted at other times only when the internal limit of 65 hours (art. 26bis Labour Act) is reached, or when the bad-weather/economic days are insufficient to absorb the balance before the end of the 12-month period (art. 17 § 3, context).","evidenceIds":["e12","e13"]}],"timing":[{"text":"Within the uninterrupted 12-month period of art. 48; CAO in force 1 January 2006.","evidenceIds":["e4","e15"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e22","e23","e24","e25","e26","e27","e28","e29","e30"]}],"quantities":[{"text":"One rest day per 8 extra hours.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 1 July 2011 (104948/CO/124, source pc124-cao-2011-07-01-working-time-organisation, in force 1 January 2011; made generally binding by the royal decree of 10 October 2012, Gazette of 13 November 2012, so under art. 32 of the Act of 5 December 1968 from 13 November 2011) adds a paragraph to art. 10 § 2 on the introduction of the art. 7 RD no. 213 regime and amends the CAO of 29 September 2005; the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; none of them changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Art. 17 §§ 1 and 3 (e1, e12, e13) lie outside research package rq-9e1edc5299b4526ed466fff784e030a6 and were read as context there; art. 17 § 2 (e2-e8, e14) and art. 18 (e9-e11) are in it, and art. 58 (e15) comes from another research package. All are cited as evidence here. Art. 19 keeps the internal limit of 130 hours of the CAO of 29 September 2005 (not read); that CAO was repealed from 1 January 2014 by art. 14, § 3, of the archived CAO of 12 June 2014, which sets its own art. 26bis limits, so the reference in art. 19 is outdated. This links weather records to rest-day planning: on a qualifying bad-weather day a flexible-week company grants a rest day instead of temporary unemployment while extra hours remain; Flie does not make that choice. The 65 hours is the wording of this 2005 agreement: the current text of art. 26bis of the Labour Act in the saved copy (source labour-act-1971) sets the internal limit of § 1bis at 143 hours since 1 February 2017 and mentions 65 hours only in § 3, not as an internal limit but as the amount by which the average may be exceeded in the cases of arts. 25 and 26 § 2, so which limit applies to this regime today was not checked.","LR5 improvement 2026-12-10: the note on cited and context passages was made precise (non-material).","LR5 improvement 2026-12-10: the accession condition of art. 20 (e16, e17) was added; chapter 6 procedures were not read."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ff4fab2d9dc9040a3b4f4f8e","quote":"toekenning van volledige betaalde rustdagen."},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"§ 2. De compensatie gebeurt door één inhaalrust-"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"dag per 8 bijkomende uren die werden gepres-"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"12 maanden, bedoeld in artikel 48, zodra:"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"• één of meerdere dagen slecht weer voor-"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"geweest, de tijdelijke werkloosheid van deze"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"• zich een période van gebrek aan werk om"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"economische redenen aandient die, indien er"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e6c928bee848122efab82903","quote":"Artikel 18. De bij artikel 17 bedoelde inhaalrust"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e6c928bee848122efab82903","quote":"moet samenvallen met een dag waarop de"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e6c928bee848122efab82903","quote":"arbeider normaal zou hebben gewerkt indien deze"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b699af3c3138ed6b484961c7","quote":"• de interne limiet van 65 uren, bedoeld in artikel"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b699af3c3138ed6b484961c7","quote":"van bijkomende uren weg te werken vôôr het"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"teerd. Zij moet aan de betrokken arbeiders worden"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf2f751f43d0143cd8c7a445","quote":"bedoeld in artikel 1, nadat de werkgever tôt de"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf2f751f43d0143cd8c7a445","quote":"sectorale regeling is toegetreden volgens de pro-"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e22","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e23","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e25","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e26","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e27","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e18"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 17, Art. 18, Art. 58, Art. 20."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64

- inputSha256: `5a14f54231f9c67186f8e86499e87de6e65a4e8ab0d5fb2c2ef28439c20241e4`
- dependencyDigests: `{}`
- passages: pc124-cao-2011-10-13-conditions/p-4edf397b2ed8c413f5ac613b (context), pc124-cao-2011-10-13-conditions/p-059ff60975efac927b35cc80 (cited), pc124-cao-2011-10-13-conditions/p-673ecefdd10aa02f08382ee5 (cited), pc124-cao-2011-10-13-conditions/p-3f85f47c66c24b91a7a0b6b2 (context), pc124-cao-2011-10-13-conditions/p-7c4296cc60e5c5d07cb8d749 (cited), pc124-cao-2011-10-13-conditions/p-277fe6d490c8b20243106362 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-ae0c654c1f1a29d990439f52 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-aad22f4b428cc007967513b0 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-903b1e9eb15ce8d0a59f77f6 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-99bd15ab06a6e7227a7487f4 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-07dc62f8c19c9365ba773406 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-29b88c4a09599f34b1290995 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-3a06133e552139c674bdb00f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-4e02ea4cd78163852cdb8e4c (context), pc124-wage-supplements-cao-binding-2015-04-10/p-d7fb04535dfe3b853a1fb17b (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-fd58d9118fc006509f5857f0 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2011-10-13-conditions/p-d1e2aa396eeac74dfa6d3d23 (context), pc124-cao-2011-10-13-conditions/p-d46be5e39404138ca48880dd (cited), pc124-cao-2011-10-13-conditions/p-67c3598c414a0f595ec91698 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-e2e8b457c1ae1751f7cca34f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-7a5ef7877bc1f9e45de50333 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-6606ba3411b9e510e733ee83 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-6c0f9d22cc19a38477e939f5 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2e0e9c2149be74c81b5839dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-d48b0ff3e2349efc67b77c9a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f570259461c14d93bcf677e9 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f2508cdd54ddf66605b8e6a5 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-882fa18d3cbeb63fe9f2c651 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-5a5776d92f1fffe336215e5b (context), pc124-wage-supplements-cao-binding-2015-04-10/p-167b1a9f743ac0ebbba20037 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-66bcf6b3bc44746783360b19 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64","kind":"financial","title":"PC 124 arduous-work supplements (list B; 2011 agreement art. 23 B, same wording as art. 3 B of agreement 123049/CO/124 from 1 July 2014): insulation, concrete breakers, joint blowing, road asphalting, thermal lance","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-059ff60975efac927b35cc80","quote":"B. Lijst der hinderlijke of lastige werken B. Liste des travaux incommodes ou pénibles"},{"id":"e2","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-059ff60975efac927b35cc80","quote":"gebruiken 5 de verre en vrac 5"},{"id":"e3","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-059ff60975efac927b35cc80","quote":"heiblok of de pneumatische hamer 10 du marteau pneumatique 10"},{"id":"e4","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-673ecefdd10aa02f08382ee5","quote":"Soufflage des joints de pavage par air comprimé . 10"},{"id":"e5","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-673ecefdd10aa02f08382ee5","quote":"de walsbestuurders 10 les cylindreurs 10"},{"id":"e6","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-673ecefdd10aa02f08382ee5","quote":"- buiten 25 - à l'air libre 25"},{"id":"e7","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-673ecefdd10aa02f08382ee5","quote":"- binnen 50 - à l'intérieur 50"},{"id":"e8","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7c4296cc60e5c5d07cb8d749","quote":"bijslagen niet leiden tot een totaal bedrag dat 50%"},{"id":"e9","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7c4296cc60e5c5d07cb8d749","quote":"sible entre les travaux énumérés dans un même arti-"},{"id":"e10","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7c4296cc60e5c5d07cb8d749","quote":"alleen maar verschuldigd voor de tijd waarin bedoel-"},{"id":"e11","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e12","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e13","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"de loontoeslagen (1)"},{"id":"e14","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-99bd15ab06a6e7227a7487f4","quote":"MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699"},{"id":"e15","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-29b88c4a09599f34b1290995","quote":"onder het nummer 123049/CO/124)"},{"id":"e16","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve"},{"id":"e17","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e20","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-d46be5e39404138ca48880dd","quote":"Artikel 35. Deze CAO treedt in werking op 1 januari"},{"id":"e21","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"B. Liste des travaux incommodes ou pénibles B. Lijst der hinderlijke of lastige werken"},{"id":"e22","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travail des ouvriers calorifugeurs employant l’ouate de verre en Werk van de kalorifugeurs wanneer zij los glaswol gebruiken ...... 5"},{"id":"e23","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Maniement du brise-béton, de la dame mécanique ou du marteau Het hanteren van de betonbreker, het mechanische heiblok of de"},{"id":"e24","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"pneumatique ................................................................................................ 10 pneumatische hamer .................................................................................. 10"},{"id":"e25","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Soufflage des joints de pavage par air comprimé ............................ 10 Uitblazen van bestratingsvoegen met samengeperste lucht ......... 10"},{"id":"e26","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travaux d’asphaltage des routes : pour les conducteurs de la Aanleggen van wegenasfalt : voor de bestuurders van de afwerk-"},{"id":"e27","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"finisseuse, les latteurs, les ratisseurs et les cylindreurs ....................... 10 machine, de aanstampers, de harkers en de walsbestuurders ........... 10"},{"id":"e28","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travail à la lance thermique : Werken met een thermische lans :"},{"id":"e29","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"- à l’air libre ............................................................................................. 25 - buiten ...................................................................................................... 25"},{"id":"e30","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"- à l’intérieur ............................................................................................ 50 - binnen ..................................................................................................... 50"},{"id":"e31","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2e0e9c2149be74c81b5839dc","quote":"Inhoudstafel van 11 oktober 2012"},{"id":"e32","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-d48b0ff3e2349efc67b77c9a","quote":"20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e33","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e34","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-882fa18d3cbeb63fe9f2c651","quote":"Bedienen van een pneumatische boorhamer of betonbreker van minstens 15 kilo . . . . . 15"},{"id":"e35","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Maniement du marteau pneumatique perforateur ou brise béton d’au Bedienen van een pneumatische boorhamer of betonbreker van"},{"id":"e36","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"moins 15 kilos .............................................................................................. 15 minstens 15 kilo .......................................................................................... 15"},{"id":"e37","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"Art. 3. Comme pour l’article 2, c’est en raison de la nature spéciale Art. 3. Zoals voor artikel 2 zijn de aangegeven loonbijslagen wegens"},{"id":"e38","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"de ce genre de prestations que les suppléments de salaires indiqués ne de bijzondere aard van deze werken alleen maar verschuldigd voor de"},{"id":"e39","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"sont dus que pour le temps pendant lequel les travaux en cause sont tijd waarin bedoelde werken worden uitgevoerd."}],"actor":{"text":"PC 124 blue-collar workers performing the arduous works in list B of Art. 23 of the 2011 working-conditions agreement (list B of art. 3 of agreement 123049/CO/124 from 1 July 2014, same wording).","evidenceIds":["e1","e21"]},"action":{"text":"Are entitled, for the time spent on those works, to a supplement of 5% for insulation workers using loose glass wool; 10% for operating a concrete breaker, mechanical rammer or pneumatic hammer (the same list sets 15%, not 10%, for a pneumatic hammer drill or concrete breaker of at least 15 kg), blowing paving joints with compressed air and for road-asphalting crews (finisher drivers, screeders, rakers, roller drivers); 25% outdoors and 50% indoors for thermal-lance work.","evidenceIds":["e2","e3","e4","e5","e6","e7","e10","e22","e23","e24","e25","e26","e27","e28","e29","e30","e34","e35","e36","e37","e38","e39"]},"conditions":[{"text":"Cumulation of supplements is possible only in some cases and not between works listed in the same article: two Art. 23 supplements (lists A and B) cannot be cumulated with each other, while an Art. 23 supplement can in some cases be cumulated with an Art. 22 supplement; the total is capped at 50% of the normal wage. From 1 July 2014 the same rule is art. 4 of agreement 123049/CO/124, where lists A and B are both in art. 3 (quoted in lk-0ffcc0dc-3590-432a-ba7c-a409b4974031).","evidenceIds":["e8","e9"]}],"timing":[{"text":"Art. 23 B of the agreement of 13 October 2011 applied in this wording from 1 January 2011 until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on wage supplements (123049/CO/124), concluded for an indefinite period, replaces chapters X, XII and XIII of the 2011 agreement, and its art. 3 B repeats the rule with the same wording, works and percentages. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014. For employers outside the signatory organisations the 2011 wording applied only from 11 October 2011: the royal decree of 20 September 2012 making the agreement generally binding was published in the Belgian Official Gazette of 11 October 2012, and under art. 32 of the Act of 5 December 1968 it cannot take effect more than one year before its publication; before that the agreement bound only the signatory organisations and their member employers, from its entry into force (art. 19, 1° of that Act).","evidenceIds":["e20","e11","e12","e13","e14","e15","e16","e17","e18","e19","e32","e31","e33"]}],"quantities":[{"text":"5%, 10% (15% for a pneumatic hammer drill or concrete breaker of at least 15 kg), 25% (thermal lance outdoors) or 50% (indoors).","evidenceIds":["e2","e3","e6","e7","e34","e35","e36"]}],"limitations":["Research package rq-9fe44f07af77be7f15c3159ce389f9f4. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 13 October 2011 on working conditions (106851/CO/124), in force 1 January 2011 for an indefinite period (Art. 35); made generally binding by the royal decree of 20 September 2012 archived as pc124-conditions-cao-2011-binding-2012-09-20-a (Belgian Official Gazette of 11 October 2012; Art. 1 names the agreement registered as 106851/CO/124). The copy pc124-conditions-cao-2011-binding-2012-09-20-b binds a different agreement (106850/CO/124, for 2009-2010) and is not relevant here. Chapter 10 (Art. 22-24) was replaced from 1 July 2014 by art. 8 of agreement 123049/CO/124 of 12 June 2014, whose art. 3 B repeats list B with the same wording (see timing).","Roofing 4%, paving 10%, pneumatic drill or breaker of at least 15 kg 15%, lime soil stabilisation 25% and compressed-air work are in existing proposition lk-4126323b-c74e-4de9-aa44-f19ca53a404e and are not repeated. List B gives no weight for the 10% row; that a tool of at least 15 kg gets the 15% and not the 10% follows from reading the two rows together, and the agreement does not say so in terms.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","The printed Art. 23 table gives bare numbers under the heading for the supplement; that they are percentages of the normal wage is inferred from Art. 24 (cumulation capped at 50% of the normal wage); the text read does not state the base of the percentage in terms. The supplement applies only for the time the works are actually carried out (Art. 24, last paragraph, evidence e10).","LR5 improvement 2026-12-11: currency settled from the archived binding text. The royal decree of 10 April 2015 (Gazette of 6 May 2015, second edition) makes agreement 123049/CO/124 generally binding; its art. 8 replaces chapters X, XII and XIII of the 2011 agreement from 1 July 2014, and its art. 3 B repeats every list B row recorded here with the same percentage (compared with the Gazette annex and the deposited text). 2014 quotations, a timing entry and legalValidity (2011-01-01, open-ended) were added; the 2011 text is history until 30 June 2014 and the same rule applies from 1 July 2014. The time-only rule and the cumulation rule in their 2014 wording are recorded in lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11 (art. 3) and lk-0ffcc0dc-3590-432a-ba7c-a409b4974031 (art. 4) and are not repeated. The effective date follows from applying art. 32 of the Act of 5 December 1968; the decree itself does not state it.","LR5 improvement 2026-12-11: the 2011 dating now separates the agreement's own entry into force (1 January 2011, Art. 35; binding on the signatory organisations and their member employers under art. 19, 1° of the Act of 5 December 1968) from its generally binding effect: the royal decree of 20 September 2012 was published in the Belgian Official Gazette of 11 October 2012 (passage p-2e0e9c2149be74c81b5839dc, 'Inhoudstafel van 11 oktober 2012'), and art. 32 of that Act limits its retroactive effect to one year before publication, so the 2011 wording bound all PC 124 employers only from 11 October 2011. entryIntoForce stays 2011-01-01; the timing entry and the legalValidity note say this.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e20","e32","e31","e33","e18","e19"],"note":"Entry into force of the agreement of 13 October 2011 (Art. 35), which first carried this rule in the wording recorded here. It bound the signatory organisations and their member employers from that date (art. 19, 1° of the Act of 5 December 1968); the royal decree of 20 September 2012 making it generally binding was published in the Belgian Official Gazette of 11 October 2012, so under art. 32 of that Act it bound all PC 124 employers only from 11 October 2011."},"applicationUntil":{"status":"OPEN_ENDED","note":"The 2011 wording applied until 30 June 2014; from 1 July 2014 the same rule is art. 3 B of agreement 123049/CO/124, concluded for an indefinite period (art. 8). No end date and no amending or replacing agreement were found in the archive; amendments outside the archive were not searched."},"verifiedOn":"2026-12-11"},"lifecycle":{"state":"ACTIVE","reason":"Rule in force: 2011 wording until 30 June 2014 and the same wording as art. 3 B of agreement 123049/CO/124 (generally binding by the royal decree of 10 April 2015) from 1 July 2014."}}
```

## lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd

- inputSha256: `3d13f7e38746e645614ae9cf8163470c076c3695a4ac8fb2a91dfb670a4e24c6`
- dependencyDigests: `{}`
- passages: pc124-cao-2011-10-13-conditions/p-e55107a8ab6cbc72fc33d770 (context), pc124-cao-2011-10-13-conditions/p-3e29c0be8b5c788a4b5cd25a (cited), pc124-cao-2011-10-13-conditions/p-2d48ef158b3134fc1a7f694a (context), pc124-cao-2014-06-12-wage-scales/p-aa88866bd7cee8dae0482d51 (context), pc124-cao-2014-06-12-wage-scales/p-64a517a5a4a1f6a076f1cd83 (cited), pc124-cao-2014-06-12-wage-scales/p-d115634e2d313f82fcc5d572 (context), pc124-wage-scales-cao-binding-2015-04-10/p-5872aa79f2686d24bb20b939 (context), pc124-wage-scales-cao-binding-2015-04-10/p-e2b8c5b88e47eeee9a034075 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-00407e8b060a8b7ea89297ad (context), programme-act-2026/p-f213934d6810efc081cd4681 (cited), programme-act-2026/p-4706fdcae1579d7590d21e03 (cited), programme-act-2026/p-d42c6588c92330adc657a591 (context), programme-act-2026/p-92c633ae72c8adfefd68aa51 (context), programme-act-2026/p-7112f73158e086df0f18ea08 (context), programme-act-2026/p-da9119f4a57261d0a5799a49 (cited), programme-act-2026/p-385220488e8a6cbcf6a31f8f (context), programme-act-2026/p-b6ccf84820ed6d103e96b3a9 (cited), programme-act-2026/p-385d25ca99d1d9232e71ebd3 (context), pc124-wage-scales-cao-binding-2015-04-10/p-99713c8655cb1befaf26bedd (context), pc124-wage-scales-cao-binding-2015-04-10/p-069a7d65cf9989efc6ed0de6 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-6926ea9932cf28451ca813cd (context), pc124-wage-scales-cao-binding-2015-04-10/p-d5eba4aea34d80da9eaa7685 (context), pc124-wage-scales-cao-binding-2015-04-10/p-efd654be7d561dbf05b1eae7 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-39ac4e92aa0e38a268a17fbc (context), pc124-wage-scales-cao-binding-2015-04-10/p-372a1a2ae52f30f5b81e6fbd (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd","kind":"deadline","title":"PC 124 index-linked wage adjustments apply from the first pay period starting after the change","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-3e29c0be8b5c788a4b5cd25a","quote":"Dans les entreprises où les périodes de paie ne"},{"id":"e2","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-3e29c0be8b5c788a4b5cd25a","quote":"té sont applicables à partir de la première période de"},{"id":"e3","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-3e29c0be8b5c788a4b5cd25a","quote":"paie débutant après la modification."},{"id":"e4","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-3e29c0be8b5c788a4b5cd25a","quote":"l'employeur est en règle avec ses obligations"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-64a517a5a4a1f6a076f1cd83","quote":"Dans les entreprises où les périodes de paie ne"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-64a517a5a4a1f6a076f1cd83","quote":"té sont applicables à partir de la première période de"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-64a517a5a4a1f6a076f1cd83","quote":"paie débutant après la modification."},{"id":"e8","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-64a517a5a4a1f6a076f1cd83","quote":"l'employeur est en règle avec ses obligations"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-64a517a5a4a1f6a076f1cd83","quote":"troi de salaires supérieurs relève de la seule appré-"},{"id":"e10","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"De loonsverhogingen ten gevolge van de wijzigingen van de minimumlonen en de effectieve lonen gaan in op de in artikel 4 opgegeven datum."},{"id":"e11","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Onverminderd het bepaalde in de volgende zin, is de werkgever in orde met zijn verplichtingen"},{"id":"e12","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Zo de werkgever hogere lonen uitkeert, dan moeten de bij overeenkomst bepaalde verhogingen, inclusief de kwartaalaanpassingen ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer, gevoegd worden bij al de lonen die werkelijk uitbetaald worden op het ogenblik waarop de wijziging intreedt."},{"id":"e13","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro."},{"id":"e14","sourceId":"programme-act-2026","passageId":"p-f213934d6810efc081cd4681","quote":"Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.\nOm de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast."},{"id":"e15","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"of wanneer het contractueel loon hoger is dan het baremiek basisloon."},{"id":"e16","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie."},{"id":"e17","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent."},{"id":"e18","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexeringspercentage en 2 procent.\n§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking."},{"id":"e19","sourceId":"programme-act-2026","passageId":"p-b6ccf84820ed6d103e96b3a9","quote":"toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd."},{"id":"e20","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-069a7d65cf9989efc6ed0de6","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden"},{"id":"e21","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-efd654be7d561dbf05b1eae7","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e22","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-372a1a2ae52f30f5b81e6fbd","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employers whose pay periods do not start on the first day of the month.","evidenceIds":["e1","e5"]},"action":{"text":"Apply wage adjustments resulting from the health-index link from the first pay period that starts after the change.","evidenceIds":["e2","e3","e6","e7"]},"conditions":[{"text":"Otherwise the increases take effect on the dates stated in the wage article (art. 4). Subject to the next sentence of the article, the employer is compliant once it pays the agreed minimum wages, and granting higher wages is at the employer's discretion; under that next sentence an employer that pays higher wages must add the agreed increases, including the quarterly index adjustments, to the wages actually paid (see lk-1d03b9ac-7087-448d-8b51-6aa666b3bead).","evidenceIds":["e4","e8","e9","e10","e11","e12"]}],"exceptions":[{"text":"Since 1 June 2026 the size of the index adjustment (not its starting date) is limited for workers whose reference wage exceeds EUR 4,000 a month at the moment the index is applied (Programme Act of 30 May 2026, arts. 56 to 61; see lk-9c245777-4bd8-40a0-b16b-6098eb3df50e). A clause of a collective agreement that links scale and real basic wages to an index then has effect only up to 2 percent of the reference wage capped at EUR 4,000, until, for that worker, the index percentages since the start of the moderation period add up to 2 percent; any part above 2 percent is then applied to the whole reference wage, and indexation again has full effect. The contractual wage is the reference wage where it is higher than the scale wage; for hourly wages it is the hourly wage multiplied by the full-time weekly working time for the function, multiplied by thirteen and divided by three (at 40 hours a week, EUR 4,000 is about EUR 23.08 an hour). Contrary clauses are treated as non-existent.","evidenceIds":["e13","e14","e15","e16","e17","e18","e19"]}],"timing":[{"text":"First pay period starting after the index change.","evidenceIds":["e2","e3","e6","e7"]},{"text":"The rule is art. 15 of the working-conditions agreement of 13 October 2011 until 30 June 2014 and art. 6, second paragraph, of the wage-scale agreement of 12 June 2014 (123027/CO/124) from 1 July 2014. The 2014 agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015): under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so here from 1 July 2014.","evidenceIds":["e1","e5","e20","e21","e22","e23"]}],"limitations":["Research package rq-9fe44f07af77be7f15c3159ce389f9f4 and rq-948d8b94542356e7bafbdc9c51f4a8fd. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 13 October 2011 on working conditions (106851/CO/124), in force 1 January 2011 for an indefinite period (Art. 35); made generally binding by the royal decree of 20 September 2012 archived as pc124-conditions-cao-2011-binding-2012-09-20-a (Belgian Official Gazette of 11 October 2012; Art. 1 names the agreement registered as 106851/CO/124). The copy pc124-conditions-cao-2011-binding-2012-09-20-b binds a different agreement (106850/CO/124, for 2009-2010) and is not relevant here. From 1 July 2014 its chapters 2, 5-8 were replaced by the 12 June 2014 wage-scales agreement, chapters 3, 4 and 9 by the 12 June 2014 worker-categories agreement and chapter 15 by the 12 June 2014 travel-cost agreement (all archived). PC 124 CAO of 12 June 2014 on sectoral wage scales (123027/CO/124), in force 1 July 2014 for an indefinite period, replacing chapters 2, 5, 6, 7 and 8 of the 2011 agreement; it was made generally binding by the royal decree of 10 April 2015 archived as pc124-wage-scales-cao-binding-2015-04-10 (Belgian Official Gazette of 6 May 2015; Art. 1 read). The archived later wage-scale agreements, made binding by the decrees of 12 December 2016, 31 January 2018, 3 December 2019, 26 June 2022, 8 January 2024 and 15 September 2026, amend arts. 4, 8/1 and 10 of the 2014 agreement, not art. 6.","That agreed increases and index adjustments must be added to higher actual wages is covered by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead (2014 agreement) and, for the period before 1 July 2014, by lk-350a901b-b074-4ac6-b67f-f6455c9fae30 (2011 agreement); here it is mentioned only as context.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."]}
```

## lk-d445b94b-bfe1-4c69-9563-b626e44319d0

- inputSha256: `87e59f81a6f9034156fdb1a4facacd2c85a3271282eb315abdbc556900498327`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-15d624a7b82bc7bb327799d3 (cited), pc124-cao-2005-12-22-working-time/p-084acffcfe1b269ad170f585 (cited), pc124-cao-2005-12-22-working-time/p-b0d2593af847ed46c9083ad6 (cited), pc124-cao-2005-12-22-working-time/p-d5ababe5f83bce3283636483 (cited), pc124-cao-2005-12-22-working-time/p-8c773676840b4835506e28fe (context), pc124-cao-2005-12-22-working-time/p-27762598926a4a6086a1fe8e (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-7f91a79682ca0a0caf4dd2b9 (context), pc124-cao-2005-12-22-working-time/p-92827e4fef6b1243f03a6eb6 (cited), pc124-cao-2005-12-22-working-time/p-829c3af4cb3e2e90fe57dde8 (context), pc124-cao-2005-12-22-working-time/p-6659d7a48c2b2e4415c92d90 (context), pc124-cao-2005-12-22-working-time/p-8d43180c1e291ba7b813dab0 (cited), pc124-cao-2005-12-22-working-time/p-0a89fd782f07537666431001 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d445b94b-bfe1-4c69-9563-b626e44319d0","kind":"obligation","title":"PC 124 working-time CAO 2005 art. 40: adhesion form — \"toetredingsakte\" for undertakings without union delegation and under 50 RSZ-declared workers, otherwise a collective adhesion agreement","actor":{"text":"Employer joining a PC 124 sector flexible working regime (flexible week or 10 hours a day).","evidenceIds":["e10"]},"action":{"text":"Uses the \"toetredingsakte\" (adhesion act) form if the undertaking has no union delegation and employed fewer than 50 workers declared to RSZ on 30 June of the year before adhesion; other undertakings use the \"collectieve toetredingsovereenkomst\" (collective adhesion agreement).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e12","e13","e14"]},"conditions":[{"text":"The employer attaches a document with the various schedules that may be applied under the sector regime (art. 40 § 4, context).","evidenceIds":["e9"]}],"timing":[{"text":"Headcount measured on 30 June of the year preceding adhesion; CAO in force 1 January 2006.","evidenceIds":["e2","e11"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e16","e17","e18","e19","e20","e21","e22","e23","e24"]}],"quantities":[{"text":"Fewer than 50 RSZ-declared workers.","evidenceIds":["e3","e4","e13"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 1 July 2011 (104948/CO/124, source pc124-cao-2011-07-01-working-time-organisation, in force 1 January 2011; made generally binding by the royal decree of 10 October 2012, Gazette of 13 November 2012, so under art. 32 of the Act of 5 December 1968 from 13 November 2011) adds a paragraph to art. 10 § 2 on the introduction of the art. 7 RD no. 213 regime and amends the CAO of 29 September 2005; the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; none of them changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Arts. 40 §§ 1, 3, 4 are context passages. The model forms in the annex count both manual workers and white-collar staff (\"arbeiders en bedienden\") in the 50 threshold. Evidence e12-e14 quotes the French-language model adhesion act(s) annexed to the CAO (single-column pages), not the Dutch column."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"§ 2. De ondernemingen die geen vakbondsafvaar-"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"diging hebben en op 30 juni van het aan de toetre-"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"ding voorafgaande jaar minder dan 50 aan de"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"R.S.Z. aangegeven werknemers tewerkstellen,"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"gebruiken het ad hoc-toetredingsformulier met het"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"opschrift \"toetredingsakte\""},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b0d2593af847ed46c9083ad6","quote":"§ 3. De andere ondernemingen gebruiken het ad"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b0d2593af847ed46c9083ad6","quote":"tieve toetredingsovereenkomst\""},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d5ababe5f83bce3283636483","quote":"formulier een document dat de verschillende uur-"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-15d624a7b82bc7bb327799d3","quote":"regeling toetreedt gebruikt, afhankelijk van het"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-92827e4fef6b1243f03a6eb6","quote":"Ce modèle d'acte d'adhésion ne peut être utilisé que par les entreprises de construction n'ayant pas de"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-92827e4fef6b1243f03a6eb6","quote":"délégation syndicale et occupant moins de 50 travailleurs au 30 juin de l'année qui précède celle de l'adhésion."},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8d43180c1e291ba7b813dab0","quote":"Ce modèle d'acte d'adhésion ne peut être utilisé que par les entreprises de construction n'ayant pas de"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e15"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 40, Art. 58, Art. 10."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-eb70b8c0-8ef3-4953-86a7-10193728baf3

- inputSha256: `9316fce2aaf05e0469554339c368bd58b3b4a8de112b4bad7ba0a421d3ff8aa7`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-travel-costs/p-5f1435077f86f1b3a1164769 (cited), pc124-cao-2014-06-12-travel-costs/p-7b48f22c0e61087a1fe0bf73 (context), pc124-cao-2014-06-12-travel-costs/p-e2915084e2999628771dc720 (context), pc124-cao-2014-06-12-travel-costs/p-898cb4f327f3aeec17cd45a1 (cited), pc124-cao-2014-06-12-travel-costs/p-cb953e0223bae1ca12747afc (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (cited), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (cited), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2016-02-11-travel-baremas/p-e24172c63dd45c4a7977409e (context), pc124-cao-2016-02-11-travel-baremas/p-8d994aa9657e5de7c9726964 (cited), pc124-cao-2016-02-11-travel-baremas/p-92c5224ff56643e9da7c8f5c (cited), pc124-cao-2016-02-11-travel-baremas/p-9b9e9ab7b1f1726c8ca23618 (cited), pc124-cao-2016-02-11-travel-baremas/p-d75b395b1f6d6ae1e89a6564 (cited), pc124-cao-2016-02-11-travel-baremas/p-485696c976d3466102fc50ab (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-099803f8e87e1387671a964d (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-07fb667b657e2a8c8f873841 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-fffa21a26c4704f4e255424a (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-7c48a25a1e09b89e24e97084 (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-ffa9e9e9a8fcf59d39dde69f (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-352e75901ce936080c8738a4 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-e36143b882a0bbc66224ad4f (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-eb70b8c0-8ef3-4953-86a7-10193728baf3","kind":"amendment","title":"PC 124 travel-cost CAO of 12 June 2014 replaced chapter 15 of the 2011 conditions agreement from 1 July 2014 and was itself replaced from 1 December 2019","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-5f1435077f86f1b3a1164769","quote":"CAO van 12 juni 2014 CCT du 12 juin 2014"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-898cb4f327f3aeec17cd45a1","quote":"Artikel 11. Deze CAO treedt in werking op 1 juli Article 11. La présente CCT entre en vigueur le"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-898cb4f327f3aeec17cd45a1","quote":"2014 en vervangt hoofdstuk 15 van de CAO van 13 ler juillet 2014 et remplace le chapitre 15 de la CCT"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-898cb4f327f3aeec17cd45a1","quote":"maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-"},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-5324fda7d3e7536fdc511653","quote":"§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail"},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre"},{"id":"e7","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-4746db85f08f33c27ef4746f","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e8","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e11","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-8d994aa9657e5de7c9726964","quote":"Artikel 2. Deze cao heeft tot doel de cao van 12 juni Article 2. La présente CCT a pour but de modifier la"},{"id":"e12","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-9b9e9ab7b1f1726c8ca23618","quote":"2016. De barema's A en B geldig vanaf 1 februari 1er février 2016. Les barèmes A et B valables à partir"},{"id":"e13","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-d75b395b1f6d6ae1e89a6564","quote":"Artikel 5. Deze cao treedt in werking op 1 februari Article 5. La présente CCT entre en vigueur le"},{"id":"e14","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-92c5224ff56643e9da7c8f5c","quote":"- Vanaf 1 februari 2016 met toepassing van de - A partir du 1er février 2016, à l'aide du calculateur"},{"id":"e15","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-07fb667b657e2a8c8f873841","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bij-\ndu 11 février 2016, reprise en annexe, conclue au sein de la Commission lage overgenomen collectieve arbeidsovereenkomst van 11 februari 2016,"},{"id":"e16","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-07fb667b657e2a8c8f873841","quote":"30640 MONITEUR BELGE — 27.02.2017 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e17","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-fffa21a26c4704f4e255424a","quote":"treerd op 7 april 2016 onder het nummer 132620/CO/124)"},{"id":"e18","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-352e75901ce936080c8738a4","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op\nle 1er février 2016. 1 februari 2016."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"The PC 124 travel-cost agreement of 12 June 2014.","evidenceIds":["e1"]},"action":{"text":"Entered into force on 1 July 2014 for an indefinite period and replaced chapter 15 of the CAO of 13 October 2011 on working conditions; it could be terminated with six months' notice by registered letter to the PC 124 chair; it was replaced by the travel-cost CAO of 30 September 2019, in force from 1 December 2019.","evidenceIds":["e2","e3","e4","e5","e6"]},"timing":[{"text":"In force 1 July 2014; replaced from 1 December 2019.","evidenceIds":["e2","e3","e6"]},{"text":"Binding force: the agreement of 12 June 2014 on travel costs (123377/CO/124) was made generally binding by the royal decree of 10 April 2015 (Art. 1), published in the Belgian Official Gazette of 6 May 2015. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement started on 1 July 2014, less than a year before 6 May 2015, so it bound all PC 124 employers and blue-collar workers from 1 July 2014.","evidenceIds":["e7","e8","e9","e10"]},{"text":"Amended during its life by the agreement of 11 February 2016 (132620/CO/124, in force 1 February 2016, with the same duration and notice terms): art. 3, second paragraph replaced (Google Maps instead of Mappy from 1 February 2016) and new scales A and B annexed, adapted to the rail tariffs of 1 February 2016. That agreement was made generally binding by the royal decree of 20 January 2017 (Belgian Official Gazette of 27 February 2017, second edition), which reproduces it with its scales as its annex; it entered into force on 1 February 2016, more than a year before that publication, so under art. 32 of the Act of 5 December 1968 it is generally binding only from 27 February 2016. From 1 to 26 February 2016 it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18","e9","e10","e19"]}],"limitations":["Research package rq-f9f38321b9358ee80066568d5846632c. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on travel-cost contributions (123377/CO/124), in force 1 July 2014 for an indefinite period, replacing chapter 15 of the 13 October 2011 agreement. HISTORICAL: it was replaced by the PC 124 travel-cost CAO of 30 September 2019 from 1 December 2019 (archived pc124-cao-2019-09-30-travel, Art. 12), and later travel agreements (2023, 2026) are archived; current rules must be taken from those instruments, not from this one. The 2014 agreement was made generally binding by the royal decree of 10 April 2015 archived as pc124-travel-cao-binding-2015-04-10 (Belgian Official Gazette of 6 May 2015; Art. 1 read), with effect from 1 July 2014 under art. 32 of the Act of 5 December 1968 (see timing); the amending agreement of 11 February 2016 was made generally binding by the royal decree of 20 January 2017 archived as pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 (Belgian Official Gazette of 27 February 2017, second edition), with effect from 27 February 2016 (see timing); the replacing agreement of 30 September 2019 was made generally binding by the royal decree of 6 September 2020 archived as pc124-travel-cao-2019-binding-2020-09-06 (Belgian Official Gazette of 7 October 2020).","Existing proposition lk-aca396ce-45e2-4e06-8d12-16ab43cf9217 (2011 travel provisions, royal-decree text) should be read as superseded for home-site travel costs from 1 July 2014; this was not re-checked for each provision.","LR5 improvement 2026-12-11: the stale 'no binding royal decree archived' sentence replaced by the royal decree of 10 April 2015 (effect 1 July 2014, timing entry with quotes); the amending agreement of 11 February 2016 added to the history.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-ed5bad6d-bb63-4c77-af89-711451fc92ff

- inputSha256: `44be40d0c88c4c79d0ee1f8b7d2cb95958de2499911fdadbd68cb27e68eb9505`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-1e130b79a7a83599013f3b5a (context), labour-act-1971/p-ee216fdfa4c29a5937de6588 (cited), labour-act-1971/p-8cbac2e29f3698bfaeef673f (cited), labour-act-1971/p-b58b64eeb717814fbde42e44 (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ed5bad6d-bb63-4c77-af89-711451fc92ff","kind":"obligation","title":"Labour Act art. 20quater: alternating-week agreement before the cycle starts, refusal reasoned within a month, two weeks' notice to stop, documents kept 5 years, worker protection","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"De werkgever die weigert in te gaan op het verzoek van de werknemer, bedoeld in paragraaf 1, eerste lid, moet deze weigering schriftelijk motiveren en binnen de maand aan de werknemer bezorgen."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"uiterlijk gesloten op het tijdstip waarop de werknemer de arbeidsprestaties binnen de in het kader van het wisselend weekregime overeengekomen cyclus aanvangt."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"Bij toepassing van een wisselend weekregime moet bovendien op elk tijdstip kunnen worden vastgesteld wanneer de cyclus begint."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"De werknemer heeft het recht om het wisselend weekregime vroegtijdig stop te zetten ten einde zijn oorspronkelijke arbeidsregeling te hervatten, mits hij de werkgever hiervan twee weken voor de start van een nieuwe cyclus op de hoogte brengt."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"Nadien moet het door de werkgever worden bewaard gedurende vijf jaar te rekenen vanaf het einde van de periode waarop het betrekking heeft."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"Nadien moet ze gedurende vijf jaar worden bewaard, te rekenen vanaf de erin vermelde einddatum."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"Nadien moet zij gedurende een jaar worden bewaard, te rekenen vanaf de dag waarop de erin opgenomen uurroosters niet langer van toepassing zijn."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"Het verzoek van de werknemer bedoeld in paragraaf 1, eerste lid, kan geen aanleiding geven tot een nadelige behandeling vanwege de werkgever."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in paragraaf 1, eerste lid, behalve om redenen die vreemd zijn aan dit verzoek."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"gelden als arbeidsduur voor de berekening van de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"<Ingevoegd bij W 2022-10-03/06, art. 6, 047; Inwerkingtreding : 20-11-2022>"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"Deze overeenkomst vermeldt eveneens de begin- en einddatum van de periode gedurende dewelke het wisselend weekregime wordt toegepast, zonder de maximale duur van zes maanden, bedoeld in paragraaf 1, eerste lid, te overschrijden."}],"actor":{"text":"Employer receiving a request for an alternating week regime under art. 20quater, within the scope of chapter III, section 2 of the Labour Act (see exceptions).","evidenceIds":["e1","e2","e12"]},"action":{"text":"Concludes the written agreement (with start and end dates, max six months) at the latest when the cycle starts, keeps the start of the cycle ascertainable at all times, reasons any refusal in writing within a month, and keeps request and agreement where the work rules are kept and afterwards for five years.","evidenceIds":["e1","e2","e3","e5","e6","e25"]},"conditions":[{"text":"No detrimental treatment and no unilateral termination because of the request.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Termination for reasons unrelated to the request remains possible; the adapted four-week agreement under § 2 is kept for one year after its schedules cease to apply.","evidenceIds":["e7","e9"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 20quater is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e12","e20","e21"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e22","e23","e24"]}],"timing":[{"text":"Worker may stop early by informing the employer two weeks before the start of a new cycle; public holidays and suspension periods count as working time for the cycle average.","evidenceIds":["e4","e10"]}],"quantities":[{"text":"Retention 5 years (request, agreement); 1 year (§ 2 agreement); 2 weeks' notice to stop.","evidenceIds":["e4","e5","e6","e7"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","Copies of the agreement also go to the worker and, on request, to the prevention committee or union delegation (not quoted).","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-20","evidenceIds":["e11"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 20quater. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3

- inputSha256: `3e457fad2e58674623c6e824afc565b43ee61040436fafdf6fdcc80d90eae690`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-1e130b79a7a83599013f3b5a (context), labour-act-1971/p-ee216fdfa4c29a5937de6588 (cited), labour-act-1971/p-8cbac2e29f3698bfaeef673f (cited), labour-act-1971/p-b58b64eeb717814fbde42e44 (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3","kind":"exception","title":"Labour Act art. 20quater: alternating week regime (two-week cycle, four weeks in the third quarter) on the full-time worker's written request; max 9 h a day and 45 h a week","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"Het arbeidsreglement kan voorzien dat, op voorafgaandelijk schriftelijk verzoek van de voltijdse werknemer en na het sluiten van de overeenkomst"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"een wisselend week-regime kan worden toegepast waarbij de bij artikel 19 vastgestelde grenzen worden overschreden. Het verzoek heeft betrekking op een periode van maximum zes maanden en is hernieuwbaar."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"een arbeidsregeling georganiseerd volgens een cyclus die is gespreid over een periode van twee opeenvolgende weken waarbij de prestaties in de eerste week worden gecompenseerd door de prestaties in de tweede week"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"In afwijking hierop kan tijdens het 3de trimester een cyclus zich spreiden over een periode van vier opeenvolgende weken"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"week: een periode van zeven opeenvolgende dagen, die zich niet noodzakelijk uitstrekt van maandag tot en met zondag."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"ten gevolge van een onvoorziene gebeurtenis in hoofde van de werknemer, kunnen de partijen overeenkomen dat de cyclus zich uitstrekt over een periode van vier opeenvolgende weken."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"de minimale en maximale dagelijkse arbeidsduur, zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"de minimale en maximale wekelijkse arbeidsduur, zonder dat de arbeidsduur per week vijfenveertig uren mag overschrijden."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"De toepassing van artikel 25bis is enkel toegelaten in de weken waarin een overschrijding van de normale wekelijkse arbeidsduur is voorzien in toepassing van dit artikel."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"<Ingevoegd bij W 2022-10-03/06, art. 6, 047; Inwerkingtreding : 20-11-2022>"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"kunnen worden overschreden in geval van toepassing van de artikelen 25, 25bis en 26."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"<Ingevoegd bij W 2022-10-03/06, art. 6, 047; Inwerkingtreding : 20-11-2022>"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"cyclus: de opeenvolging van dagelijkse werkroosters in een vaste volgorde die bepaald wordt in een schriftelijke overeenkomst tussen de werkgever en werknemer"},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"1° de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus;\n2° de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;\n3° het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;"}],"actor":{"text":"Full-time employee who requests an alternating week regime, and the employer whose work rules provide for it, within the scope of chapter III, section 2 of the Labour Act (see exceptions).","evidenceIds":["e1","e13"]},"action":{"text":"The art. 19 limits may be exceeded in a cycle over two consecutive weeks in which hours in the first week are compensated in the second, so that the normal weekly working time is respected on average.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The work rules provide for it; the worker makes a prior written request and a written agreement fixes the cycle.","evidenceIds":["e1","e26"]},{"text":"Work rules state at least the average weekly time, possible days and daily time window, and minimum and maximum daily (max 9 h) and weekly (max 45 h) working time.","evidenceIds":["e27","e7","e8"]}],"exceptions":[{"text":"In the third quarter a cycle may span four consecutive weeks; an unforeseen event affecting the worker may also justify a four-week cycle by written, reasoned request and annexed agreement.","evidenceIds":["e4","e6"]},{"text":"The 9 h/day and 45 h/week limits may be exceeded when arts. 25, 25bis and 26 apply; voluntary overtime under art. 25bis is only allowed in weeks in which the regime provides for exceeding the normal weekly working time.","evidenceIds":["e9","e11"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 20quater is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e13","e14","e15","e16","e17","e18","e19","e20"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e13","e21","e22"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e23","e24","e25"]}],"timing":[{"text":"Request covers at most six months, renewable; a \"week\" is any seven consecutive days; inserted with effect from 20 November 2022.","evidenceIds":["e2","e5","e10"]}],"quantities":[{"text":"Two-week cycle (four weeks in Q3 or after an unforeseen event); max 9 h/day; max 45 h/week; max six months per request.","evidenceIds":["e2","e3","e4","e6","e7","e8"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","Agreement, retention, refusal and protection duties of the same article are a separate proposition.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-20","evidenceIds":["e12"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 20quater. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-cao-2005-12-22-working-time p-a232d4e72596bde805b2a7f4 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5)

```text
De bijkomende uren worden betaald aan het normale uurloon van de
betrokken arbeider. Het loon voor de bijkomende uren wordt betaald op het
ogenblik dat de inhaalrust wordt toegekend.
2.5. Altematieve uurregelingen
De verschillende uurregelingen die in toepassing van de sectorale regeling
van de flexibele arbeidsweek in de ondememing kunnen worden toegepast,
zijn opgenomen in een document dat aan deze akte wordt toegevoegd en
samen met de akte bij het arbeidsreglement wordt gevoegd.
3. Geldigheidsduur van de toetredingsakte:
7
Deze toetredingsakte is geldig van tôt .
Ze is opgesteld onder voorbehoud van goedkeuring door het Beperkt Comité van het
Paritair Comité voor het Bouwbedrijf.
4. Bijkomende verklaringen
4.1. De ondergetekende bevestigt:
• dat er in de ondememing geen vakbondsafvaardiging bestaat;
• dat de raadplegingsprocedure van de arbeiders van de ondememing werd
nageleefd overeenkomstig de bepalingen van artikel 42 van de C.A.O. van
22 december2005.
4.2. De onderqetekende verbindt zich ertoe:
```

### pc124-cao-2005-12-22-working-time p-7ac16626269c7f53667b9015 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5)

```text
• de sectorale regeling van de flexibele arbeidsweek toe te passen
overeenkomstig de bepalingen van de terzake toepasselijke collectieve
arbeidsovereenkomsten8;
b
Indien U geen andere période kiest, moet U de période gaande van 1 april tôt 31 maart van het
volgende jaar invullen
De geldigheidsduur van de toetredingsakte moet zo worden vastgesteld dat de regeling tenminste
gedurende de onder punt 2.2. van deze akte bedoelde toepassingsperiode van 12 maanden kan
worden toegepast.
De geldigheidsduur van de toetredingsakte kan ook zo worden vastgesteld dat de regeling gedurende
een tweede toepassingsperiode van 12 maanden kan worden toegepast.
8
CAO. van 22 december 2005 - arbeidstijdorganisatie.
de wettelijke regeling van de flexibele arbeidsweek (art. 20 bis van de wet
van 16/03/1971) niet toe te passen tijdens de geldigheidsduur van deze
toetredingsakte;
het tewerkstellingspeil in de ondememing te behouden tijdens de
geldigheidsduur van deze toetredingsakte;
de maandelijkse prestatiestaat9 op te maken en elke maand op te sturen
naar het Fonds voor Bestaanszekerheid van de Werkiieden uit het
```

### pc124-cao-2005-12-22-working-time p-5b77162bfc7da18e4d89a2bc (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5)

```text
Bouwbedrijf;
op vraag van het Fonds voor Bestaanszekerheid van de Werkiieden uit het
Bouwbedrijf bijkomende inlichtingen en bewijsstukken overte maken
waardoor het Fonds de toekenning van de inhaalrust kan controleren;
deze door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf
goedgekeurde toetredingsakte bij het arbeidsreglement van de
ondememing te voegen.
5. Biilagen
Ondergetekende voegt documenten als bijlage bij deze toetredingsakte
waaronder:
• Het register voor opmerkingen dat gedurende de bij punt 4.1.2. bedoelde
raadplegingsperiode ter beschikking van de arbeiders moet worden
gehouden.
• Een kopie van de normale uurregelingen die in de ondememing worden
toegepast.
• Een kopie van het bij punt 2.5. bedoelde document i.v.m. de verschillende
uurregelingen die in de ondememing toepasbaarzijn in uitvoering van de
sectorale regeling van de flexibele arbeidsweek.
Ik bevestig op mijn eer dat deze verklaring getrouw en volledig is.
Opgemaaktte , op
```

### pc124-cao-2005-12-22-working-time p-90263f0fc2552ac9f95f07f8 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
Article 6. Les différents horaires de travail applicables dans l'entreprise en exécution du
régime sectoriel des 10 heures par jour sont mentionnés dans un document annexé à la
présente convention. Ce document reprend également les horaires normaux applicables
dans l'entreprise.
```

### pc124-cao-2005-12-22-working-time p-bf007958319f762adcc1b2f6 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
Article 7. La période de 12 mois au cours de laquelle la durée hebdomadaire moyenne de
b
travail de 40 heures doit être respectée, s'étend du au .
```

### pc124-cao-2005-12-22-working-time p-6c76498a61b748d9cc64c3d0 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
Article 8. La présente convention d'adhésion, approuvée par le Comité restreint de la
Commission paritaire de la construction, et l'annexe mentionnée à l'article 6 seront jointes au
règlement de travail de l'entreprise.
```

### pc124-cao-2005-12-22-working-time p-4086460974e7c83b50a0f149 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Article 9. L'employeur s'engage:
1. A maintenir le volume d'emploi dans l'entreprise pendant la durée de validité de la
présente convention d'adhésion.
2. A établir les états mensuels de prestations(1 conformément à l'article 52 de la convention
collective de travail du 22 décembre 2005;
```

### pc124-cao-2005-12-22-working-time p-a29b2327e3041d1a70a4158a (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Article 10. La présente convention d'adhésion entre en vigueur le
et prend fin le '.
* C'est-à-dire deux heures de plus que la durée journalière normale de travail inscrite dans le règlement de travail.
' A défaut d'autre choix, la période à indiquer est celle qui s'étend du 1°' avril au 31 mars de l'année qui suit
(
' Ces documents peuvent être obtenus auprès des organisations d'employeurs du secteur de la construction ou
auprès du Fonds de Sécurité d'Existence des ouvriers de la construction
' La durée de validité de la convention d'adhésion doit être fixée de manière à permettre au moins l'application du
régime pendant la période d'application de 12 mois visée à l'article 7 de la présente convention. La durée de
validité de la convention d'adhésion peut être fixée de manière à permettre l'application du régime pendant une
deuxième période d'application de 12 mois
Cette convention est conclue sous réserve d'approbation par le Comité restreint de la
Commission paritaire.
Les parties signataires :
• Pour l'entreprise :
(nom)
(fonction)
(signature)
Pour chacune des organisations syndicales :
(nom)
```

### pc124-cao-2005-12-22-working-time p-aa71a0d004c830cdef6ce7f9 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
(fonction)
(signature)
. (nom)
. (fonction)
(signature)
. (nom)
. (fonction)
(signature)
•r
COMMISSION PARITAIRE DE LA CONSTRUCTION
ACTE D'ADHESION1 AU REGIME SECTORIEL DES
10 HEURES PAR JOUR2
Acte d'adhésion du de l'entreprise
Cet acte d'adhésion dûment complété, daté et signé doit être envoyé en double exemplaire
(original et copie certifiée conforme par l'employeur), pour approbation par le Comité
restreint de la Commission paritaire de la construction, au :
Président de la Commission paritaire de la construction
Fonds de Sécurité d'Existence des Ouvriers de la Construction
Rue Royale 132 bte 1
1000 BRUXELLES
```

### pc124-cao-2005-12-22-working-time p-829c3af4cb3e2e90fe57dde8 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
heures au moins) et/ou par l'octroi de jours de repos dès que survient une
journée ou une période d'intempéries ou de manque de travail qui, à défaut de
repos, auraient justifié la mise en chômage temporaire des ouvriers concernés
par l'application du régime.
2.4. Paiement de la rémunération des heures complémentaires
Les heures complémentaires sont rémunérées au taux normal du salaire
horaire de l'ouvrier concerné. La rémunération de ces heures complémen-
taires est payée au moment de l'introduction d'horaires de travail d'une durée
inférieure (durée minimale par jour de 6 heures au moins) et/ou de l'octroi des
jours de repos.
2.5. Horaires de travail alternatifs
Les différents horaires de travail applicables dans l'entreprise en exécution du
régime sectoriel des 10 heures par jour sont mentionnés dans un document
annexé au présent acte d'adhésion, l'ensemble étant joint au règlement de
travail de l'entreprise.
3. Durée de validité de l'acte d'adhésion
Le présent acte d'adhésion est valable du au
Cet acte est établi sous réserve de son approbation par le Comité restreint de la
Commission paritaire de la construction.
4 Déclarations de l'employeur
```

### pc124-cao-2005-12-22-working-time p-28e03aa163f7efa532563e2c (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
4.1. Le soussigné atteste:
• qu'il n'y a pas de délégation syndicale dans l'entreprise,
• que la procédure de consultation des ouvriers de l'entreprise a été
appliquée conformément aux dispositions de l'article 42 de la convention
collective de travail du 22 décembre 2005.
6
A défaut d'autre choix, la période à indiquer est celle qui s'étend du 1 er avril au 31 mars de l'année qui suit.
La durée de validité de l'acte d'adhésion doit être fixée de manière à permettre au moins l'application du régime
pendant la période d'application de 12 mois visée au point 2.2. du présent acte.
La durée de validité de l'acte d'adhésion peut être fixée de manière à permettre l'application du régime pendant
une deuxième période d'application de 12 mois.
4.2. Le soussigné s'engage:
• à appliquer le régime sectoriel des 10 heures par jour conformément aux
dispositions de la convention collective de travail applicable en la matière8;
• à maintenir le volume d'emploi dans l'entreprise pendant la durée de
validité du présent acte d'adhésion;
• à établir les états mensuels de prestations9 définis à l'article 52 de la
convention collective de travail applicable en la matière;
• à joindre au règlement de travail de l'entreprise, le présent acte d'adhésion
approuvé par le Comité restreint de la Commission paritaire de la
```

### pc124-cao-2005-12-22-working-time p-e1297cc310db6995d5e095e5 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
construction.
5. Annexes
Le soussigné joint documents en annexe au présent acte d'adhésion,
dont:
• le registre d'observations mis à la disposition des ouvriers durant la procédure
de consultation visée au point 4.1. ci-avant;
• une copie des horaires normaux applicables dans l'entreprise;
• une copie du document visé au point 2.5. ci-avant relatif aux différents
horaires de travail applicables dans l'entreprise en exécution du régime
sectoriel des 10 heures par jour.
J'affirme sur l'honneur que la présente déclaration est sincère et complète.
Fait à Je
(signature et identité de l'employeur ou de son délégué)
8
C.C.T. du 22 décembre 2005 - organisation du temps de travail
9
Ces documents peuvent être obtenus auprès des organisations d'employeurs du secteur de la construction ou
auprès du Fonds de Sécurité d'Existence des ouvriers de la construction.
COMMISSION PARITAIRE DE LA CONSTRUCTION
CONVENTION COLLECTIVE D'ADHESION AU REGIME
```

### pc124-cao-2005-12-22-working-time p-e99f1f7c8bc86c11877d6b00 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
Article 6. Les différents horaires de travail applicables dans l'entreprise en exécution
du régime sectoriel de la semaine de travail flexible sont mentionnés dans un
document annexé à la présente convention. Ce document reprend également les
horaires normaux applicables dans l'entreprise.
```

### pc124-cao-2005-12-22-working-time p-0895cb467c9ab679a0caa0db (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
Article 7. La période de 12 mois au cours de laquelle la durée hebdomadaire
moyenne de travail de 40 heures doit être respectée, s'étend du au
```

### pc124-cao-2005-12-22-working-time p-9e3161c21f45c46206929701 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
Article 8. La présente convention d'adhésion, approuvée par le Comité restreint de
la Commission paritaire de la construction, et l'annexe mentionnée à l'article 6 seront
jointes au règlement de travail de l'entreprise.
```

### pc124-cao-2005-12-22-working-time p-40b659c68b8696254e2e6fc6 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Article 10. La présente convention d'adhésion entre en vigueur le
7
et prend fin le .
Cette convention est conclue sous réserve d'approbation par le Comité restreint de la
Commission paritaire.
Les parties signataires :
• Pour l'entreprise :
(nom)
(fonction)
(signature)
• Pour chacune des organisations syndicales :
(nom)
(fonction)
(signature)
(nom)
(fonction)
(signature)
(nom)
(fonction)
(signature)
```

### pc124-cao-2005-12-22-working-time p-6659d7a48c2b2e4415c92d90 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
La durée de validité de la convention d'adhésion doit être fixée de manière à permettre au moins
l'application du régime pendant la période d'application de 12 mois visée à l'article 7 de la présente
convention. La durée de validité de la convention d'adhésion peut être fixée de manière à permettre
l'application du régime pendant une deuxième période d'application de 12 mois
COMMISSION PARITAIRE DE LA CONSTRUCTION
ACTE D'ADHESION1 AU REGIME SECTORIEL DES 9 HEURES PAR
JOUR - SEMAINE DE TRAVAIL FLEXIBLE2
3
Acte d'adhésion du de l'entreprise
Cet acte d'adhésion dûment complété, daté et signé doit être envoyé en double exemplaire
(original et copie certifiée conforme par l'employeur), pour approbation par le Comité restreint
de la Commission paritaire de la construction, au :
Président de la Commission paritaire de la construction
Fonds de Sécurité d'Existence des Ouvriers de la Construction
Rue Royale 132 bte 1
1000 BRUXELLES
1. Identification de l'employeur
Nom et prénom ou raison sociale:
Domicile ou siège social: Rue
Code postal: Commune:
```

### pc124-cao-2005-12-22-working-time p-8d43180c1e291ba7b813dab0 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
Téléphone:
Identité de l'employeur4:
Fonction:
Numéro d'immatriculation à l'O.N.S.S.:
Nombre de travailleurs (ouvriers et employés) déclarés à l'O.N.S.S. (au 30 juin de
l'année précédant celle de l'adhésion):
2. Introduction du régime sectoriel de la semaine de travail flexible
2.1. Régime applicable
• En application du régime sectoriel de la semaine de travail flexible, la
durée hebdomadaire normale de travail de 40 heures peut être
augmentée à concurrence d'un nombre maximum de 5 heures.
• Le crédit hebdomadaire d'heures complémentaires est utilisé au cours
des journées du lundi au vendredi, à raison d'une heure
complémentaire par jour au maximum5.
• La durée hebdomadaire moyenne de travail de 40 heures est
respectée sur une base annuelle par l'octroi de jours de repos
1
Ce modèle d'acte d'adhésion ne peut être utilisé que par les entreprises de construction n'ayant pas de
délégation syndicale et occupant moins de 50 travailleurs au 30 juin de l'année qui précède celle de l'adhésion.
•^ C.C.T du 22 décembre 2005 - organisation du temps de travail.
```

### pc124-cao-2005-12-22-working-time p-0a89fd782f07537666431001 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
' Date de la signature de l'acte d'adhésion dans l'entreprise.
4
Ou de son délégué L'identité mentionnée ici doit correspondre à celle du signataire figurant à la fin du
formulaire
' C.-à-d. une heure de plus que la durée journalière normale de travail inscrite dans le règlement de travail.
rémunères.
2.2. Détermination de la période pour le respect de la durée hebdomadaire
moyenne de travail
La période de 12 mois au cours de laquelle la durée hebdomadaire moyenne
de travail de 40 heures doit être respectée s'étend du
6
au
2.3. Octroi du repos compensatoire
Les jours de repos sont octroyés dès que surviennent une journée ou une
période d'intempéries ou de manque de travail qui, à défaut de repos, auraient
justifié la mise en chômage temporaire des ouvriers concernés par
l'application du régime.
2.4. Paiement de la rémunération des heures complémentaires
Les heures complémentaires sont rémunérées au taux normal du salaire
horaire de l'ouvrier concerné. La rémunération de ces heures
```

### pc124-cao-2005-12-22-working-time p-d874513d79c7468c0ea331da (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5)

```text
complémentaires est payée au moment de l'octroi des jours de repos.
2.5. Horaires de travail alternatifs
Les différents horaires de travail applicables dans l'entreprise en exécution du
régime sectoriel de la semaine de travail flexible sont mentionnés dans un
document annexé au présent acte d'adhésion, l'ensemble étant joint au
règlement de travail de l'entreprise.
Durée de validité de l'acte d'adhésion
Le présent acte d'adhésion est valable du au
Cet acte est établi sous réserve de son approbation par le Comité restreint de la
Commission paritaire de la construction.
4. Déclarations de l'employeur
4.1. Le soussigné atteste :
• qu'il n'y a pas de délégation syndicale dans l'entreprise;
• que la procédure de consultation des ouvriers de l'entreprise a été
appliquée conformément aux dispositions de l'article 42 de la convention
collective de travail du 22 décembre 2005.
4.2. Le soussigné s'engage:
• à appliquer le régime sectoriel de la semaine de travail flexible
conformément aux dispositions de la convention collective de travail
applicable en la matière 8;
```

### pc124-cao-2005-12-22-working-time p-42154030743bdcc3497292b8 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5)

```text
6
A défaut d'autre choix, la période à indiquer est celle qui s'étend du 1 er avril au 31 mars de l'année qui suit.
' La durée de validité de l'acte d'adhésion doit être fixée de manière à permettre au moins l'application du régime
pendant la période d'application de 12 mois visée au point 2.2. du présent acte.
La durée de validité de l'acte d'adhésion peut être fixée de manière à permettre l'application du régime pendant
une deuxième période d'application de 12 mois.
8
C C I du 22 décembre 2005 - organisation du temps de travail.
à ne pas appliquer, pendant la durée de validité du présent acte
d'adhésion, le régime légal de la semaine de travail flexible (art. 20bis, loi
16 mars 1971);
à maintenir le volume d'emploi dans l'entreprise pendant la durée de
validité du présent acte d'adhésion;
à établir les états mensuels de prestations9 et à communiquer ceux-ci
chaque mois au Fonds de Sécurité d'Existence des ouvriers de la
construction;
à communiquer, sur demande du Fonds de Sécurité d'Existence des
ouvriers de la construction, les renseignements complémentaires et
documents permettant au Fonds d'exercer le contrôle de l'octroi des repos
compensatoires;
```

### pc124-cao-2005-12-22-working-time p-b4b1c82fa2a54687445ae37b (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5)

```text
à joindre au règlement de travail de l'entreprise, le présent acte d'adhésion
approuvé par le Comité restreint de la Commission paritaire de la
construction.
5. Annexes
Le soussigné joint documents en annexe au présent acte d'adhésion,
dont:
• le registre d'observations mis à la disposition des ouvriers durant la procédure
de consultation visée au point 4.1. ci-avant;
• une copie des horaires normaux applicables dans l'entreprise;
• une copie du document visé au point 2.5. ci-avant relatif aux différents
horaires de travail applicables dans l'entreprise en exécution du régime
sectoriel de la semaine de travail flexible;
J'affirme sur l'honneur que la présente déclaration est sincère et complète.
Fait à Je
(signature et identité de l'employeur ou de son délégué)
9
Ces documents peuvent être obtenus auprès des organisations d'employeurs du secteur de la construction ou
auprès du Fonds de Sécurité d'Existence des ouvriers de la construction.
```

### pc124-cao-2005-12-22-working-time p-914ef690f303c9b0135d8c17 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
Artikel 38. Tijdens de toepassing van een in Article 38. Pendant la durée d'application d'un
hoofdstuk 4, afdeling 2, of hoofdstuk 5 bedoelde régime de travail visé au chapitre 4, section 2 ou
arbeidsregeling, moet de in artikel 1 bedoelde on- au chapitre 5, l'entreprise visée à l'article 1 e r
dememing zich ertoe verbinden het tewerkstel- s'engage à maintenir le niveau de l'emploi dans
lingspeil in de onderneming te behouden geduren- l'entreprise durant la période d'application.
de de toepassingsperiode.
Afdelina 2 Toetredinqsprocedure Section 2. Procédure d'adhésion
Onderafdelinq 1. ToetredinQsmodaliteiten Sous-section 1. Modalités d'adhésion
```

### pc124-cao-2005-12-22-working-time p-27762598926a4a6086a1fe8e (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
Artikel 39. De toetreding gebeurt voor een période Article 39. L'adhésion s'opère pour une durée
die minimum 1 en maximum 2 toepassingsperio- comportant au minimum une période d'application
den bevat. Onder toepassingsperiode van de rege- et au maximum deux périodes d'application Par
ling, verstaat men de bij artikel 48 bedoelde onon- période d'application du régime, on entend la
derbroken période van 12 maanden. période ininterrompue de 12 mois visée à l'article
48.
CAO 22/12/2005 10 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-15d624a7b82bc7bb327799d3 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
Artikel 40. § 1. De werkgever die tôt de sectorale Article 40. § 1 e r . L'employeur qui adhère au
regeling toetreedt gebruikt, afhankelijk van het régime sectoriel utilise, selon le cas, le formulaire
geval, het toetredingsformulier met als opschrift d'adhésion intitulé "acte d'adhésion" ou
"toetredingsakte" of "collectieve toetredings- "convention collective d'adhésion", dont les
overeenkomst" waarvan de modellen bij deze modèles sont joints en annexe à la présente
overeenkomst zijn gevoegd. convention.
```

### pc124-cao-2005-12-22-working-time p-f1b48c3367ead4ddac11371f (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-472177b1-5745-472f-8c18-e28503b45327, lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
Artikel 57. De collectieve arbeidsovereenkomst Article 57. La convention collective de travail du 5
van 5 juli 2001 betreffende de organisatie van de juillet 2001 portant organisation du régime sectoriel
sectorale regeling van de flexibele arbeidsweek, de la semaine flexible, prolongée pour une durée
verlengd voor een jaar van 1 juli 2005 tôt 30 juni d'un an du 1 e r juillet 2005 au 30 juin 2006, par la
2006 door de collectieve arbeidsovereenkomst van convention collective de travail du 24 juin 2005 est
24 juni 2005, wordt opgeheven op de datum van abrogée à la date d'entrée en vigueur de la cette
inwerkingtreding van deze collectieve arbeidsover- convention collective de travail.
eenkomst.
Zij blijft evenwel van toepassing tijdens de geldig- Elle reste toutefois d'application pendant la durée
heidsduur tôt 31 december 2007 voor aile goedge- de validité jusqu'au 31 décembre 2007 pour toutes
keurde toetredingen die vôôr 2 december 2005 les adhésions approuvées qui ont été introduites
werden ingediend. avant le 2 décembre 2005.
Het verlengen van een toetredingsakte of collectie- La prolongation d'un acte ou d'une convention
ve toetredingsovereenkomst gebeurt overeenkom- collective d'adhésion s'effectue conformément aux
stig de bepalingen van deze collectieve arbeids- dispositions de cette convention collective de
overeenkomst. travail.
```

### pc124-cao-2005-12-22-working-time p-58aaff95c440fed03e42dc72 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-472177b1-5745-472f-8c18-e28503b45327, lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
Artikel 58. Deze collectieve arbeidsovereenkomst Article 58. La présente convention collective de
treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est
gesloten voor een onbepaalde tijd. conclue pour une durée indéterminée.
Zij kan worden opgezegd door één der partijen met Elle peut être dénoncée par chacune des parties
een opzegtermijn van zes maanden betekend bij moyennant un préavis de six mois notifié par lettre
een ter post aangetekende brief gericht aan de recommandée adressée au Président de la
Voorzitter van het Paritair Comité voor het Commission paritaire de la construction.
Bouwbedrijf.
CAO 22/12/2005 17 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
COLLECTIEVE TOETREDINGSOVEREENKOMST TOT DE
SECTORALE REGELING VAN DE 10 UREN PER DAG1
2
Collectieve toetredingsovereenkomst van van
de onderneming
Deze toetredingsovereenkomst moet behoorlijk ingevuld, gedateerd en ondertekend, in
dubbel exemplaar (origineel en een door de werkgever voor eensluidend verkiaarde kopie),
voor goedkeuring door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf
worden verstuurd naar:
```

### pc124-cao-2005-12-22-working-time p-a0583a6602a169e2ac122523 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-472177b1-5745-472f-8c18-e28503b45327, lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2005-12-22-working-time p-f434cf5c2271793cda31e142 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-472177b1-5745-472f-8c18-e28503b45327, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce)

```text
Artikel 4. De bepalingen van deze collectieve Article 4. Les dispositions de cette convention
overeenkomst doen geen afbreuk aan de beschik- collective ne portent pas préjudice au temps de
baarheidstijd zoals vastgesteld door het koninklijk disponibilité tel que défini par l'arrêté royal du 10
besluit van 10 augustus 2005. août 2005.
```

### pc124-cao-2005-12-22-working-time p-4cbccd595557cf3aa1728443 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-472177b1-5745-472f-8c18-e28503b45327, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce)

```text
Artikel 5. De bepalingen van deze overeenkomst Article 5. Les dispositions de cette convention
zijn van toepassing op de in artikel 1 bedoelde s'appliquent aux travailleurs visés à l'article 1 e r qui
werknemers die voltijds zijn tewerkgesteld. sont occupés dans un régime de travail à temps
plein.
```

### pc124-cao-2005-12-22-working-time p-fae96c201b46df57eaa899fc (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-472177b1-5745-472f-8c18-e28503b45327, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce)

```text
Artikel 6. Mits naleving van de toepasselijke pro- Article 6. Dans le respect des procédures
cédures kan de werkgever de productietijd, de applicables, l'employeur peut adapter le temps de
werktijd en de in de onderneming toegepaste uur- production, la durée du travail et les horaires de
regelingen aanpassen aan de schommelingen in travail appliqués dans l'entreprise en fonction des
de activiteit van de onderneming. variations dans l'activité de l'entreprise.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-cfa653571ac8d1b9138c018e (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-472177b1-5745-472f-8c18-e28503b45327, lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
72200 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2006 — 5091 [C − 2006/12428] F. 2006 — 5091 [C − 2006/12428]
24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen 24 SEPTEMBRE 2006. — Arrêté royal rendant obligatoire la conven-
verbindend wordt verklaard de collectieve arbeidsovereenkomst tion collective de travail du 22 décembre 2005, conclue au sein de la
van 22 december 2005, gesloten in het Paritair Comité voor het Commission paritaire de la construction, relative à l’organisation
bouwbedrijf, betreffende de arbeidstijdorganisatie (1) du temps de travail (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-b705527a45529e9b8f0c366d (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-472177b1-5745-472f-8c18-e28503b45327, lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van Onze Minister van Werk, Sur la proposition de Notre Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-9d7b8f1f72cfec6d4f68f80c (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-472177b1-5745-472f-8c18-e28503b45327, lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 22 december 2005, du 22 décembre 2005, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation du
arbeidstijdorganisatie. temps de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-87feb53f60354fd0b4c92e82 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-472177b1-5745-472f-8c18-e28503b45327, lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
Art. 2. Onze Minister van Werk is belast met de uitvoering van dit Art. 2. Notre Ministre de l’Emploi est chargé de l’exécution du
besluit. présent arrêté.
Gegeven te Brussel, 24 september 2006. Donné à Bruxelles, le 24 septembre 2006.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
Nota’s Notes
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 22 december 2005 Convention collective de travail du 22 décembre 2005
Arbeidstijdorganisatie (Overeenkomst geregistreerd Organisation du temps de travail (Convention enregistrée
op 23 februari 2006 onder het nummer 78810/CO/124) le 23 février 2006 sous le numéro 78810/CO/124)
HOOFDSTUK I. — Algemene beginselen CHAPITRE Ier. — Principes généraux
er
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-74f189313191ff89daab2d55 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-472177b1-5745-472f-8c18-e28503b45327, lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op Article 1 . La présente convention collective de travail s’applique
de werkgevers en de arbeiders van de ondernemingen die onder de aux employeurs et aux ouvriers des entreprises qui ressortissent à la
bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren. Commission paritaire de la construction.
Onder ″arbeiders″ wordt verstaan : de arbeiders en de arbeidsters. Par ″ouvriers″, on entend : les ouvriers et les ouvrières.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-66a1e38918ef52bef0ce542a (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-472177b1-5745-472f-8c18-e28503b45327, lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
Art. 57. De collectieve arbeidsovereenkomst van 5 juli 2001 betref- Art. 57. La convention collective de travail du 5 juillet 2001 portant
fende de organisatie van de sectorale regeling van de flexibele organisation du régime sectoriel de la semaine flexible, prolongée pour
arbeidsweek, verlengd voor een jaar van 1 juli 2005 tot 30 juni 2006 door une durée d’un an du 1er juillet 2005 au 30 juin 2006, par la convention
de collectieve arbeidsovereenkomst van 24 juni 2005, wordt opgeheven collective de travail du 24 juin 2005 est abrogée à la date d’entrée en
op de datum van inwerkingtreding van deze collectieve arbeidsover- vigueur de la présente convention collective de travail.
eenkomst.
Zij blijft evenwel van toepassing tijdens de geldigheidsduur tot Elle reste toutefois d’application pendant la durée de validité
31 december 2007 voor alle goedgekeurde toetredingen die vóór jusqu’au 31 décembre 2007 pour toutes les adhésions approuvées qui
2 december 2005 werden ingediend. ont été introduites avant le 2 décembre 2005.
Het verlengen van een toetredingsakte of collectieve toetredingsover- La prolongation d’un acte ou d’une convention collective d’adhésion
eenkomst gebeurt overeenkomstig de bepalingen van deze collectieve s’effectue conformément aux dispositions de cette convention collective
arbeidsovereenkomst. de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-5c09db3f4534820de13fceff (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-472177b1-5745-472f-8c18-e28503b45327, lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
Art. 58. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 58. La présente convention collective de travail entre en vigueur
1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd. le 1er janvier 2006. Elle est conclue pour une durée indéterminée.
Zij kan worden opgezegd door één van de partijen met een Elle peut être dénoncée par chacune des parties moyennant un
opzegtermijn van zes maanden betekend bij een ter post aangetekende préavis de six mois notifié par lettre recommandée adressée au
brief gericht aan de voorzitter van het Paritair Comité voor het président de la Commission paritaire de la construction.
bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 24 septembre 2006.
24 september 2006.
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
72208 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72209
72210 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72211
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72212 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72213
72214 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-3edf293105fda25cbf24b70d (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-472177b1-5745-472f-8c18-e28503b45327, lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72215
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72216 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72217
72218 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72219
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72220 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72221
72222 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72223
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72224 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72225
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-472177b1-5745-472f-8c18-e28503b45327, lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-472177b1-5745-472f-8c18-e28503b45327, lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd, lk-d445b94b-bfe1-4c69-9563-b626e44319d0, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-472177b1-5745-472f-8c18-e28503b45327, lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd, lk-d445b94b-bfe1-4c69-9563-b626e44319d0, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-472177b1-5745-472f-8c18-e28503b45327, lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd, lk-d445b94b-bfe1-4c69-9563-b626e44319d0, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-cao-2005-12-22-working-time p-e5361f062f926b56d3ab0dac (context by lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
§ 2. De arbeiders worden voorafgaandelijk, via § 2. Les ouvriers sont préalablement informés, par
aanplakking in de gebouwen van de onderneming la voie d'affichage dans les locaux de l'entreprise
of op de bouwplaatsen, ingelicht over het ou sur les chantiers, de l'horaire hebdomadaire de
wekelijkse uurrooster dat voortvloeit uit het gebruik travail résultant de l'utilisation du crédit visé à
van het bij artikel 16 of 30 bedoelde krediet. l'article 16 ou à l'article 30.
CAO 22/12/2005 13 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Afdeling 3. Naleving van de gemiddelde Section 3. Respect de la durée moyenne de travail
arbeidsduur
```

### pc124-cao-2005-12-22-working-time p-ac96c6fd42bc4b2bc5562810 (cited by lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
Artikel 48. De gemiddelde wekelijkse arbeidsduur Article 48. La durée hebdomadaire moyenne de
van 40 uur moet worden nageleefd over een travail de 40 heures doit être respectée sur une
ononderbroken période van 12 maanden. période ininterrompue de 12 mois.
De werkgever bepaalt begin en einde van deze L'employeur détermine le début et la fin de cette
période in zijn toepassingsakte; indien hij dit période dans son acte d'application; à défaut, la
nalaat, wordt de période vastgesteld van 1 april tôt période est fixée du 1 e r avril au 31 mars de l'année
31 maart van het volgende jaar. suivante.
```

### pc124-cao-2005-12-22-working-time p-c32737637b3f1b2b4519b300 (context by lk-1f17d862-d935-454f-b17d-35ef4784392e)

```text
Artikel 49. De bijkomende uren van het bij artikel Article 49. Les heures complémentaires du crédit
16 of bij artikel 30 bedoelde weekkrediet worden hebdomadaire visé aux articles 16 ou 30 sont
betaald aan het normale tarief van het uurloon van rémunérées au taux normal du salaire horaire de
de betrokken arbeider. l'ouvrier concerné.
Het loon voor deze bijkomende uren wordt betaald La rémunération de ces heures complémentaires
op het ogenblik dat de in artikel 17 of 32, § 2 en 3 est payée au moment de l'octroi des jours com-
bedoelde volledige rustdagen worden toegekend. plets de repos visés aux articles 17 ou 32, § 2 et 3.
```

### pc124-cao-2014-06-12-travel-costs p-9c0feb78f18b845b6f432a69 (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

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

### pc124-cao-2014-06-12-travel-costs p-bec3c5dc9ce277027d7cfd9f (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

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

### pc124-cao-2019-09-30-travel p-3fd7ab4fee623bcf7bf369cd (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-cao-2019-09-30-travel p-5324fda7d3e7536fdc511653 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail
betreffende de tegemoetkoming in de reiskosten remplace la CCT du 12 juin 2014 relative aux
(registratienummer 123377IC0/1240000) interventions dans les frais de déplacement
(numéro d'enregistrement: 123377ICOI 1240000).
```

### pc124-cao-2019-09-30-travel p-6e8c6c669f9a0f79208290ac (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
§3. In afwijking van §1 hebben de bepalingen van §3. Par dérogation au 1er alinéa, les dispositions
artikelen 1 en 10 uitwerking vanaf 1 januari 2019 des articles 1 et 10 produisent leur effets à partir du
en worden gesloten voor dezelfde 1er janvier 2019 et sont conclues pour la même
geldigheidsduur en onder dezelfde voorwaarde
durée de validité et à la même condition qu'au §1er
als deze bepaald in §1.
```

### pc124-cao-2019-09-30-travel p-5745ea50a274910ddb0803a2 (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-travel-cao-binding-2015-04-10 p-f75dff7ef885f5e110c7999e (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-binding-2015-04-10 p-4746db85f08f33c27ef4746f (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à l’intervention dans les frais de ten in het Paritair Comité voor het bouwbedrijf, betreffende de
déplacement. tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2015-04-10 p-952176e8187fc951aa2fc823 (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-travel-cao-binding-2015-04-10 p-3dd5dc2ffa780e7d52e631c4 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-cao-2016-02-11-travel-baremas p-e24172c63dd45c4a7977409e (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-cao-2016-02-11-travel-baremas p-8d994aa9657e5de7c9726964 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Artikel 2. Deze cao heeft tot doel de cao van 12 juni Article 2. La présente CCT a pour but de modifier la
2014 betreffende de tegoemoetkoming in de CCT du 12 juin 2014 relative à l'intervention dans les
reiskosten (registratienummer: 123377/CO/124) te frais de déplacement (numéro d'enregistrement:
wijzigen. 123377/CO/124).
Hoofdstuk 2 - Wijzigende bepaling Chapitre 2 - Disposition modificative
```

### pc124-cao-2016-02-11-travel-baremas p-92c5224ff56643e9da7c8f5c (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-cao-2016-02-11-travel-baremas p-9b9e9ab7b1f1726c8ca23618 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-cao-2016-02-11-travel-baremas p-d75b395b1f6d6ae1e89a6564 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-cao-2016-02-11-travel-baremas p-485696c976d3466102fc50ab (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-travel-cao-binding-2015-04-10 p-35eb8cbe9a74438b62dc567b (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
″passager″. vergoeding passagier.
```

### pc124-travel-cao-binding-2015-04-10 p-14e191b543b3daaed826bb53 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Art. 6. Le travailleur qui se déplace à vélo reçoit une indemnité de Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een
déplacement à bicyclette au lieu d’un remboursement des frais de fietsvergoeding in plaats van de terugbetaling van de reiskosten en de
déplacement et de l’indemnité de mobilité visés aux articles 4 et 5 de la mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze
présente convention collective de travail. L’indemnité de déplacement collectieve arbeidsovereenkomst. De fietsvergoeding bedraagt 0,22 EUR
à bicyclette s’élève à 0,22 EUR par kilomètre effectivement parcouru. per werkelijk afgelegde kilometer.
```

### pc124-travel-cao-binding-2015-04-10 p-23058a67c2b04ad83fecbe2f (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Art. 7. L’intervention patronale est scindée pour sa comptabilisation Art. 7. De patronale tussenkomst wordt, voor wat betreft zijn
en deux parties. La première concerne le déplacement normal courant berekeningswijze, in twee delen gesplitst. Het eerste deel betreft de
entre le domicile et le siège social ou l’endroit de prise en charge. La normale verplaatsing tussen de woonplaats en de sociale zetel of de
deuxième concerne le déplacement excédentaire jusqu’au chantier. opstapplaats. Het tweede deel betreft de ex-sedentaire verplaatsing tot
aan de werf.
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-099803f8e87e1387671a964d (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-07fb667b657e2a8c8f873841 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bij-
du 11 février 2016, reprise en annexe, conclue au sein de la Commission lage overgenomen collectieve arbeidsovereenkomst van 11 februari 2016,
paritaire de la construction, modifiant la convention collective de gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van
travail du 12 juin 2014 relative à l’intervention dans les frais de de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de
déplacement. tegemoetkoming in de reiskosten.
30640 MONITEUR BELGE — 27.02.2017 − Ed. 2 — BELGISCH STAATSBLAD
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-fffa21a26c4704f4e255424a (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 20 janvier 2017. Gegeven te Brussel, 20 januari 2017.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 11 février 2016 Collectieve arbeidsovereenkomst van 11 februari 2016
Modification de la convention collective de travail du 12 juin 2014 rela- Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betref-
tive à l’intervention dans les frais de déplacement (Convention fende de tegemoetkoming in de reiskosten (Overeenkomst geregis-
enregistrée le 7 avril 2016 sous le numéro 132620/CO/124) treerd op 7 april 2016 onder het nummer 132620/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
er
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-7c48a25a1e09b89e24e97084 (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Article 1 . La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden,
3 juillet 1978 relative aux contrats de travail. bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de
arbeidsovereenkomsten.
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-ffa9e9e9a8fcf59d39dde69f (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Art. 4. Conformément à l’article 4, alinéa 4 de la convention Art. 4. Conform artikel 4, 4de lid van de voormelde collectieve
collective de travail précitée du 12 juin 2014, les montants du arbeidsovereenkomst van 12 juni 2014, worden de bedragen van de
remboursement des frais de déplacement sont adaptés à la modification terugbetaling van de reiskosten aangepast aan de wijziging van de
des tarifs de la SNCB au 1er février 2016. Les barèmes A et B valables à tarieven van de NMBS per 1 februari 2016. De barema’s A en B geldig
partir du 1er février 2016 sont mis en annexe de la présente convention vanaf 1 februari 2016 zijn als bijlage bij deze collectieve arbeids-
collective de travail. overeenkomst gevoegd.
CHAPITRE IV. — Durée de validité HOOFDSTUK IV. — Geldigheidsduur
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-352e75901ce936080c8738a4 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Art. 5. La présente convention collective de travail entre en vigueur Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er février 2016. 1 februari 2016.
Sa durée de validité et ses modalités de dénonciation sont identiques Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de
à celles de la convention collective de travail précitée du 12 juin 2014 rela- voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref-
tive à l’intervention dans les frais de déplacement, qu’elle modifie. fende de tegemoetkoming in de reiskosten, die zij wijzigt.
Vu pour être annexé à l’arrêté royal du 20 janvier 2017. Gezien om te worden gevoegd bij het koninklijk besluit van
20 januari 2017.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
MONITEUR BELGE — 27.02.2017 − Ed. 2 — BELGISCH STAATSBLAD 30641
Bijlage aan de collectieve arbeidsovereenkomst van 11 februari 2016, gesloten in het Paritair Comité voor het
bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetko-
ming in de reiskosten
Annexe à la convention collective de travail du 11 février 2016, conclue au sein de la Commission paritaire de la
construction, modifiant la convention collective de travail du 12 juin 2014 relative à l’intervention dans les frais de
déplacement
Barema A : Arbeiders die met de trein reizen (geldig vanaf 1 februari 2016)
Barème A : Ouvriers qui se déplacent par chemin de fer (valable à partir du 1er février 2016)
Bedrag per week Dagbedrag
Afstand in km
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-e36143b882a0bbc66224ad4f (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Dagelijkse verplaatsing Mobiliteits-vergoeding
Déplacement quotidien Indemnité de mobilité
Distance en km
Montant hebdomadaire Montant journalier
1 10,05
2 10,05
3 10,05
4 10,95
5 11,85 0,4350
6 12,60 0,5220
7 13,35 0,6090
8 14,25 0,6960
9 15,00 0,7830
10 15,60 0,8700
11 16,50 0,9570
12 17,10 1,0440
13 18,00 1,1310
14 18,60 1,2180
15 19,50 1,3050
16 20,40 1,3920
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-cao-2005-12-22-working-time p-9e5c380e537fdd7d0cda8e32 (context by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 1. Deze collectieve toetredingsovereenkomst wordt gesloten tussen:
• De ondememinq:
- Woonplaats of sociale zetel:
- Postcode: Gemeente:
- Telefoon:
- Inschrijvingsnummer R.S.Z.:
- Aantal aan de R.S.Z. aangegeven werknemers (arbeiders en bedienden) op 30 juni van
het aan de toetreding voorafgaande jaar:
- Vertegenwoordigd door:
(naam enfunctie)
• en de volqende representatieve vakorganisaties3
- De A.C.V. Bouwen Industrie, vertegenwoordigd door:
(naam en functie)
- De Algemene Centrale, vertegenwoordigd door:
(naam enfunctie)
- De A.C.L.V.B., vertegenwoordigd door:
(naam en functie)
```

### pc124-cao-2005-12-22-working-time p-73f1eeec877514a8e9d0d2fd (cited by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst is van toepassing op de onderneming
bedoeld in artikel 1 en op de arbeiders die zij tewerkstelt.
1
CAO. van 22 december 2005 - Arbeidstijdorganisatie.
Datum waarop de toetredingsovereenkomst in de onderneming wordt ondertekend.
* Deze overeenkomst moet worden ondertekend door een vertegenwoordiger van elk van de vakorganisaties die
zitting hebben in het Paritair Comité voor het Bouwbedrijf en die vertegenwoordigd zijn in de
vakbondsafvaardiging van de onderneming. Bij ontstentenis van een vakbondsafvaardiging moet de
overeenkomst worden ondertekend door een vertegenwoordiger van minstens 2 vakorganisaties die zitting
hebben in het Paritair Comité voor het Bouwbedrijf en die het meest representatief zijn voor het
arbeiderspersoneel van de onderneming.
```

### pc124-cao-2005-12-22-working-time p-b543c1443ba151e40d603f3d (context by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 3. Deze overeenkomst heeft tôt doel toe te treden tôt de sectorale regeling van de 10
uren per dag zoals georganiseerd door hoofdstuk 5 van de collectieve arbeidsovereenkomst
- arbeidstijdorganisatie die op 22 december 2005 werd gesloten in het Paritair Comité voor
het Bouwbedrijf.
```

### pc124-cao-2005-12-22-working-time p-82bd36769174aa201a3c34f4 (context by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 4. De werkgever zal de regeling bedoeld in artikel 3 van deze overeenkomst
toepassen met inachtneming van de bepalingen van voormelde C.A.O. van 22 december
2005.
```

### pc124-cao-2005-12-22-working-time p-8c330a15301832a74aa4225d (cited by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 5. In toepassing van de sectorale regeling van de 10 uren per dag:
1. Mag de normale wekelijkse arbeidsduur van 40 uur met maximaal 10 uurworden
verhoogd.
2. Wordt het weekkrediet aan bijkomende uren gebruikt in de loop van maandag tôt vrijdag,
ten belope van maximum twee bijkomende uren per dag4.
3. Wordt de gemiddelde wekelijkse arbeidsduur van 40 uur op jaarbasis nageleefd door het
invoeren van uurroosters van een duur die korter is dan de wekelijkse arbeidsduur van 40
uur en/of door toekenning van betaalde rustdagen.
4. Worden de rustdagen toegekend zodra één of meerdere dagen of perioden van slecht
weer of gebrek aan werk voorkomen die, indien er geen rustdagen waren geweest, de
tijdelijke werkloosheid van de arbeiders waarop de regeling van toepassing is, zou
hebben gerechtvaardigd.
5. Worden de bijkomende uren betaald aan het normale uurloon van de betrokken arbeider.
Het loon voor de bijkomende uren wordt betaald op het ogenblik dat de ondememing
uurroosters toepast met een duur korter dan 40 uur en/of inhaalrust toekent. Een loon van
acht uren wordt gegarandeerd.
```

### pc124-cao-2005-12-22-working-time p-eb8a7b0a5d5ba982bad2b183 (context by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 6. De verschillende uurregelingen die in toepassing van de sectorale regeling van de
10 uren per dag in de ondememing kunnen worden toegepast, zijn in een document
opgenomen dat wordt toegevoegd aan deze overeenkomst. Dit document vermeldt
eveneens de normale uurregelingen die in de ondememing van toepassing zijn.
```

### pc124-cao-2005-12-22-working-time p-d9f1e383625c958076f7ca5f (cited by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 7. De période van 12 maanden waarbinnen de gemiddelde wekelijkse arbeidsduur
5
van 40 uur moet worden nageleefd, loopt van tôt .
```

### pc124-cao-2005-12-22-working-time p-58c96fe1e2fed091cae853e3 (context by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 8. Deze toetredingsovereenkomst wordt, na goedkeuring door het Beperkt Comité
van het Paritair Comité, samen met de in artikel 6 bedoelde bijlage, bij het arbeidsreglement
van de ondememing gevoegd.
```

### pc124-cao-2005-12-22-working-time p-9d70c22a3c2340ed438e372c (cited by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 9. De werkgever verbindt zich ertoe:
1. het tewerkstellingspeil in de ondememing te behouden tijdens de geldigheidsduur van
deze toetredingsovereenkomst;
2. de maandelijkse prestatiestaten6 op te maken conform artikel 52 van de collectieve
arbeidsovereenkomst van 22 december 2005.
```

### pc124-cao-2005-12-22-working-time p-f27cd8df0f1f71210d8091e6 (cited by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 10. Deze toetredingsovereenkomst treedt in werking op en
7
verstrijkt op
4
D.w z. twee uren meer dan de in het arbeidsreglement vermelde normale dagelijkse arbeidsduur.
^ Indien geen andere période wordt gekozen, moet de période gaande van 1 april tôt 31 maart van het volgende
iaar worden ingevuld.
Deze documenten zijn verkrijgbaar bij de werkgeversorganisaties van de bouwsector of bij het Fonds voor
Bestaanszekerheid van de Werklieden uit het Bouwbedrijf.
7
De geldigheid van de toetredingsovereenkomst moet zo worden vastgesteld dat de regeling tenminste
gedurende de bij artikel 7 bedoelde toepassingsperiode van 12 maanden kan worden toegepast. De
geldigheidsduur van de toetredingsovereenkomst kan ook zo worden vastgesteld dat de regeling gedurende een
tweede toepassingsperiode van 12 maanden kan worden toegepast
Deze overeenkomst is gesloten onder voorbehoud van goedkeuring door het Beperkt Comité
van het Paritair Comité voor het Bouwbedrijf.
De ondertekenende partijen:
• Voor de ondememing:
(naam)
(functie)
```

### pc124-cao-2005-12-22-working-time p-fc3845d3881dc957b4e4cdfe (cited by lk-472177b1-5745-472f-8c18-e28503b45327, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f)

```text
(handtekening)
• Voor elk van de vakorqanisaties:
(naam)
. (functie)
... (handtekening)
(naam)
. (functie)
... (handtekening)
(naam)
. (functie)
... (handtekening)
PARITAIR COMITE VOOR HET BOUWBEDRIJF
TOETREDINGSAKTE 1TOT DE SECTORALE REGELING VAN 10
UREN PER DAG2
3
Toetredingsakte van .... . van de onderneming
Deze toetredingsakte moet behoorlijk ingevuld, gedateerd en ondertekend, in twee
exemplaren (origineel en een door de werkgever voor eensluidend verklaarde kopie), voor
goedkeuring door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf, worden
verstuurd naar:
```

### pc124-cao-2005-12-22-working-time p-5883b88dd68573e1547e4829 (cited by lk-472177b1-5745-472f-8c18-e28503b45327, lk-7bc9df00-84f8-451b-ac49-becd3d3b838f)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
1. Identificatie van de werkqever
Naam en voomaam of firmanaam:
Woonplaats of sociale zetel: Straat
Postcode: Gemeente:
Telefoon:
Identiteit van de werkgever4:
Functie:
Inschrijvingsnummer R.S.Z.:
Aantal aan de R.S.Z. aangegeven werknemers (arbeiders en bedienden) op 30 juni
van het jaar voorafgaand aan de toetreding:
2. Invoering van de sectorale regeling van de flexibele arbeidsweek
2.1. Inqevoerde regelinq
• In toepassing van de sectorale regeling van de 10 uren per dag mag
de normale wekelijkse arbeidsduur van 40 uur met maximaal 10 uur
worden verhoogd.
• Het weekkrediet aan bijkomende uren wordt gebruikt in de loop van
```

### pc124-cao-2005-12-22-working-time p-47718499be6e106598612797 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-af9c0123-6bc7-4edd-9db2-a6f43e4ae4c5)

```text
(Handtekening en identiteit van de werkgever of zijn afgevaardigde).
9
Deze documenten zijn verkrijgbaar bij de werkgeversorganisaties van de bouwsector of bij het Fonds
voor Bestaanszekerheid van de Werkiieden uit het Bouwbedrijf.
COMMISSION PARITAIRE DE LA CONSTRUCTION
CONVENTION COLLECTIVE D'ADHESION AU
REGIME DES 10 HEURES PAR JOUR1
2
Convention d'adhésion du de
l'entreprise
Cette convention d'adhésion dûment complétée, datée et signée doit être envoyée en double
exemplaire (original et copie certifiée conforme par l'employeur), pour approbation par le
Comité restreint de la Commission paritaire de la Construction, au:
Président de la Commission paritaire de la Construction
Fonds de Sécurité d'Existence des Ouvriers de la Construction
Rue Royale 132 bte 1
1000 Bruxelles
```

### pc124-cao-2005-12-22-working-time p-163b043f0fe9e6f24d81a87f (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Article 1 e r . La présente convention collective de travail est conclue entre :
• L'entreprise :
- domicile ou siège social :
- code postal : commune :
- téléphone :
- numéro d'immatriculation à l'O.N.S.S. :
- occupant travailleurs (ouvriers et employés) au 30 juin de l'année
précédant celle de l'adhésion.
- représentée par
(nom et fonction)
• et les organisations représentatives des travailleurs suivantes :3
- La C.S.C. Bâtiment et Industrie, représentée par
(nom et fonction)
- La Centrale Générale, représentée par
(nom et fonction)
- La C.G.S.L.B., représentée par
(nom et fonction)
C.C.T. du 22 décembre 2005 - organisation du temps de travail.
Date de la conclusion de la convention d'adhésion dans l'entreprise
La présente convention doit être signée par un représentant de chacune des organisations syndicales siégeant
```

### pc124-cao-2005-12-22-working-time p-236676603464eeadaed6b8b8 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
dans la Commission paritaire de la Construction qui sont représentées au sein de la délégation syndicale de
l'entreprise A défaut de délégation syndicale, la convention doit être signée par un représentant d'au moins deux
organisations syndicales siégeant au sein de la Commission paritaire de la construction et qui sont les plus
représentatives du personnel ouvrier de l'entreprise
```

### pc124-cao-2005-12-22-working-time p-35b5cb7e8fc6b9519192f413 (context by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
Article 2. La présente convention est applicable à l'employeur et aux ouvriers de l'entreprise
visée à l'article 1 e r .
```

### pc124-cao-2005-12-22-working-time p-bd1cb24781e116e67b1232a0 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Article 1er. La présente convention collective de travail est conclue entre :
• L'eniieprjse :
- domicile ou siège social :
- code postal : commune :
- téléphone :
- numéro d'immatriculation à l'O.N.S.S. :
- occupant travailleurs (ouvriers et employés) au 30 juin de ...
l'année précédant celle de l'adhésion.
- représentée par
(nom et fonction)
et les organisations représentatives des travailleurs suivantes :3
- La C.S.C. Bâtiment et Industrie, représentée par
(nom et fonction)
- La Centrale Générale, représentée par
(nom et fonction)
- La C.G.S.L.B., représentée par
(nom et fonction)
\ CC T. du 22 décembre 2005 - Organisation du temps de travail.
' Date de la conclusion de la convention d'adhésion dans l'entreprise.
La présente convention doit être signée par un représentant de chacune des organisations syndicales
```

### pc124-cao-2005-12-22-working-time p-2f1e63e0bf614656dc1100b3 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
siégeant dans la Commission paritaire de la Construction qui sont représentées au sein de la délégation
syndicale de l'entreprise. A défaut de délégation syndicale, la convention doit être signée par un
représentant d'au moins deux organisations syndicales siégeant au sein de la Commission paritaire de
la construction et qui sont les plus représentatives du personnel ouvrier de l'entreprise.
```

### pc124-cao-2005-12-22-working-time p-65cbf437502698066445e098 (context by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
Article 2. La présente convention est applicable à l'employeur et aux ouvriers de
l'entreprise visée à l'article 1 e r .
```

### pc124-cao-2005-12-22-working-time p-4717ae0f5e3fd94d283e4f3b (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
SECTORIEL DES 9 HEURES PAR JOUR - SEMAINE DE
TRAVAIL FLEXIBLE1
2
Convention d'adhésion du de
l'entreprise
Cette convention d'adhésion dûment complétée, datée et signée doit être envoyée
en double exemplaire (original et copie certifiée conforme par l'employeur), pour
approbation par le Comité restreint de la Commission paritaire de la Construction,
au:
Président de la Commission paritaire de la Construction
Fonds de Sécurité d'Existence des Ouvriers de la Construction
Rue Royale 132 bte 1
1000 Bruxelles
```

### pc124-cao-2005-12-22-working-time p-b911134c2289928506339b79 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
§ 3. Na afloop van de bij paragraaf 2 bedoelde § 3. Au terme du délai de 8 jours visé au
termijn van 8 dagen: paragraphe 2, l'employeur:
• tekent en dagtekent de werkgever de toetre- • signe et date l'acte d'adhésion;
dingsakte;
CAO 22/12/2005 11 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
• stuurt de werkgever deze toetredingsakte • communique cet acte d'adhésion ainsi que le
evenals het bij hetzelfde lid bedoelde register registre d'observations, visé au même alinéa,
met opmerkingen naar de Voorzitter van het au Président de la Commission paritaire de la
Paritair Comité voor het Bouwbedrijf. construction.
De bij lid 1 bedoelde documenten worden in twee La communication des documents visés à l'alinéa
exemplaren verstuurd waarbij de kopie door de 1 e r se fait en double exemplaire, la copie étant
werkgever voor eensluidend met het origineel is certifiée conforme à l'original par l'employeur.
verklaard.
```

### pc124-cao-2005-12-22-working-time p-3209e39e5276e8fa2f40dc0f (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
Artikel 43. § 1. Voor de ondernemingen bedoeld in Article 43. § 1 e r . Pour les entreprises visées à
```

### pc124-cao-2005-12-22-working-time p-f847a56994b44806b3cfd3c2 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
artikel 40, paragraaf 3, bezorgt de werkgever een l'article 40, paragraphe 3, l'employeur remet à la
kopie van de behoorlijk ingevulde collectieve toe- délégation syndicale une copie de la convention
tredingsovereenkomst aan de vakbondsaf- collective d'adhésion dûment complétée.
vaardiging.
De collectieve toetredingsovereenkomst wordt La convention collective d'adhésion est signée par
getekend door de werkgever en een vertegen- l'employeur et par un représentant de chacune des
woordiger van elk van de vakorganisaties die zit- organisations syndicales siégeant au sein de la
ting hebben in het Paritair Comité voor het Bouw- Commission paritaire de la construction et repré-
bedrijf en die vertegenwoordigd zijn in de vak- sentées au sein de la délégation syndicale de
bondsafvaardiging van de onderneming. l'entreprise.
Bij ontstentenis van een vakbondsafvaardiging in A défaut de délégation syndicale dans l'entreprise,
de onderneming, wordt de bij lid 1 bedoelde over- la convention visée à l'alinéa 1 e r est signée par
eenkomst getekend door de werkgever en een l'employeur et par un représentant d'au moins
vertegenwoordiger van minstens twee vakorgani- deux organisations syndicales qui siègent au sein
saties die zitting hebben in het Paritair Comité voor de la Commission paritaire de la construction et qui
het Bouwbedrijf en die het meest representatief sont les plus représentatives du personnel ouvrier
zijn voor het arbeiderspersoneel van de onderne- de l'entreprise.
ming.
```

### pc124-cao-2005-12-22-working-time p-8e000a28c493bd99444e71f2 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
§ 2. De werkgever stuurt de overeenkomstig de § 2. L'employeur communique au Président de la
bepalingen van lid 1 en 2 van paragraaf 1 onderte- Commission paritaire de la construction la
kende collectieve toetredingsovereenkomst naar convention collective d'adhésion signée confor-
de Voorzitter van het Paritair Comité voor het mément aux dispositions des alinéas 2 et 3 du
Bouwbedrijf. Deze overeenkomst wordt in twee paragraphe 1er. Cette convention est
exemplaren opgestuurd, waarbij de kopie door de communiquée en double exemplaire, la copie étant
werkgever voor eensluidend met het origineel is certifiée conforme à l'original par l'employeur.
verklaard.
Afdelinp 2. Goedkeurinqsprocedure Sous-section 2. Procédure d'approbation
```

### pc124-cao-2005-12-22-working-time p-084acffcfe1b269ad170f585 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
§ 2. De ondernemingen die geen vakbondsafvaar- § 2. Les entreprises qui n'ont pas de délégation
diging hebben en op 30 juni van het aan de toetre- syndicale et qui occupent moins de 50 travailleurs,
ding voorafgaande jaar minder dan 50 aan de déclarés à l'O.N.S.S. au 30 juin de l'année qui
R.S.Z. aangegeven werknemers tewerkstellen, précède celle de l'adhésion, utilisent le formulaire
gebruiken het ad hoc-toetredingsformulier met het d'adhésion ad hoc intitulé "acte d'adhésion".
opschrift "toetredingsakte"
```

### pc124-cao-2005-12-22-working-time p-b0d2593af847ed46c9083ad6 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
§ 3. De andere ondernemingen gebruiken het ad § 3. Les autres entreprises utilisent le formulaire
hoc-toetredingsformulier met het opschrift "collec- d'adhésion ad hoc intitulé "convention collective
tieve toetredingsovereenkomst" d'adhésion
```

### pc124-cao-2005-12-22-working-time p-d5ababe5f83bce3283636483 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
§ 4. De werkgever voegt bij zijn toetredings- § 4. L'employeur joint à son formulaire d'adhésion
formulier een document dat de verschillende uur- un document comportant les différents horaires de
roosters bevat die in toepassing van de sectorale travail susceptibles d'être appliqués dans
regeling van de flexibele arbeidsweek in de onder- l'entreprise.
neming kunnen worden toegepast.
```

### pc124-cao-2005-12-22-working-time p-c53ebad1717a1858902885b9 (context by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d)

```text
§ 2. Gedurende 8 dagen vanaf de bij Hd 1 bedoel- § 2. Pendant 8 jours à dater de la communication
de overhandiging, houdt de werkgever een register visée à l'alinéa 1 e r , l'employeur tient à la
ter beschikking van de arbeiders waarin ze hun disposition des ouvriers un registre où ceux-ci
opmerkingen kunnen optekenen. peuvent consigner leurs observations.
Gedurende deze termijn van 8 dagen kan de ar- Pendant ce même délai de 8 jours, l'ouvrier ou son
beider of zijn vertegenwoordiger eveneens zijn représentant peut également communiquer les
opmerkingen meedelen aan het districtshoofd van observations au chef de district de l'Inspection des
de Inspectie der Sociale Wetten van de plaats lois sociales du lieu d'établissement de l'entreprise.
waar de onderneming gevestigd is. De naam van Le nom de l'ouvrier ne peut être ni communiqué, ni
de arbeider mag niet meegedeeld of ruchtbaar divulgué.
gemaakt worden.
```

### pc124-cao-2005-12-22-working-time p-b329a3d546e3e5d554a6434c (context by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Artikel 44. Het bestaan van het Beperkt Comité, Article 44. L'existence du Comité restreint, institué
bij artikel 56 van de collectieve arbeidsovereen- au sein de la Commission paritaire de la
komst van *11 mei 1995 betreffende de bevordering construction par l'article 56 de la convention
van de tewerkstelling in 1995-1996 opgericht bin- collective de travail du 11 mai 1995 relative à la
nen het Paritair Comité voor het Bouwbedrijf, wordt promotion de l'emploi en 1995 et 1996, est
voor de geldigheidsduur van deze collectieve ar- prolongée pour la durée de validité de cette
beidsovereenkomst verlengd. Dit Comité beslist convention collective. Ce Comité se prononce sur
over de aanvragen tôt goedkeuring van de toetre- les demandes d'approbation des actes et
dingsakten en -overeenkomsten tôt de sectorale conventions d'adhésion aux régimes sectoriels.
regelingen.
CAO 22/12/2005 12 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-13557efdf521117ee6a05f38 (context by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
§ 2. Het dossier is volledig wanneer het aile in § 2. Le dossier est complet lorsqu'il comporte tous
deze overeenkomst vastgestelde documenten en les documents et éléments déterminés par la
elementen bevat. présente convention.
```

### pc124-cao-2005-12-22-working-time p-d4115ea9d46aa56f7158a392 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
§ 3. De bevoegdheid van het Beperkt Comité is § 3. La compétence du Comité restreint est
strikt beperkt tôt het nazicht van de conformiteit strictement limitée à la vérification de la conformité
van de toetredingsovereenkomsten en -akten met des actes et des conventions d'adhésion aux
de bepalingen van deze overeenkomst. dispositions de cette convention.
```

### pc124-cao-2005-12-22-working-time p-a69b4039acd31f4d4a276269 (cited by lk-5faf7137-b5ff-426c-bac2-441e2c9f157d, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Artikel 46. De Voorzitter van het Paritair comité Article 46. Le président de la Commission paritaire
brengt de werkgever binnen 8 dagen op de hoogte informe l'employeur dans les 8 jours de la décision
van de beslissing van het beperkt comité. arrêtée par le Comité restreint.
Indien binnen de in artikel 45 bedoelde termijn A défaut d'une décision dans le délai visé à l'article
geen beslissing wordt genomen, wordt de toetre- 45, la convention d'adhésion ou l'acte d'adhésion
dingsovereenkomst of -akte als goedgekeurd be- est considéré comme ayant été approuvé.
schouwd.
In geval van een gemotiveerde weigering tôt goed- En cas de refus motivé d'approbation dans le délai
keuring binnen de in artikel 45 bedoelde termijn, visé à l'article 45, la convention ou l'acte d'adhé-
kan de toetredingsovereenkomst of -akte niet wor- sion ne peuvent être considérés comme ayant été
den beschouwd als opgesteld in uitvoering van établis en exécution de cette convention.
huidige overeenkomst.
Onderafdelina 3 Uitvoehna Sous-section 3. Mise en oeuvre
```

### pc124-cao-2005-12-22-working-time p-78008980ca5dbb9e951fb97b (cited by lk-7bc9df00-84f8-451b-ac49-becd3d3b838f)

```text
maandag tôt vrijdag, ten belope van maximum twee bijkomende uren
per dag
• De gemiddelde wekelijkse arbeidsduur van 40 uur wordt op jaarbasis
nageleefd door het invoeren van uurregelingen van een duur die korter
is dan de wekelijkse arbeidsduur van 40 uren en/of doortoekenning
1
Dit model van toetredingsakte kan slechts worden gebruikt door de bouwondernemingen die minder dan 50
werknemers tewerkstellen op 30 juni van het aan de toetreding voorafgaande jaar en die geen
vakbondsafvaardiging hebben.
2
CAO. van 22 december 2005 - Arbeidstijdorganisatie.
3
Datum waarop de toetredingsakte in de onderneming wordt getekend.
4
Of van zijn afgevaardigde. De identiteit die hier wordt vermeld, moet overeenstemmen met die van de
ondertekenaar op het einde van het formulier.
5
D.w.z. twee uren meer dan de in het arbeidsreglement vermelde normale dagelijkse arbeidsduur.
van betaalde volledige rustdagen.
2.2. Vaststellinq van de période voor het naleven van de qemiddelde wekeliikse
```

### pc124-cao-2005-12-22-working-time p-7da2a4061958510b1b76935b (cited by lk-7bc9df00-84f8-451b-ac49-becd3d3b838f)

```text
arbeidsduur
De période van 12 maanden waarbinnen de gemiddelde wekelijkse
arbeidsduur van 40 uur moet worden nageleefd, loopt van
6
tôt .
2.3. Toekenninq inhaalrust
De naleving van de gemiddelde wekelijkse arbeidsduur van 40 uur geschiedt
door de invoering van uurregelingen met kortere duur (minimale dagelijkse
duur van minstens 6 uren) en/of door de toekenning van rustdagen zodra één
of meerdere dagen of perioden van slecht weer of gebrek aan werk
voorkomen die, indien ergeen rustdagen waren geweest, de tijdelijke
werkloosheid van de arbeiders waarop de regeling van toepassing is, zou
hebben gerechtvaardigd.
2.4. Betalinq van het loon voor de bijkomende uren
De bijkomende uren worden betaald aan het normale uurloon van de
betrokken arbeider. Het loon voor de bijkomende uren wordt betaald op het
ogenblik dat uurroosters van een kortere duur (minimale dagelijkse duur van
minstens 6 uren) worden ingediend en/of dat inhaalrust wordt toegekend.
2.5. Altematieve uurregelingen
De verschillende uurregelingen die in toepassing van de sectorale regeling
```

### pc124-cao-2005-12-22-working-time p-8286d81547687d9265f7d734 (cited by lk-7bc9df00-84f8-451b-ac49-becd3d3b838f)

```text
van de 10 uren per dag in de onderneming kunnen worden toegepast, zijn
opgenomen in een document dat aan deze akte wordt toegevoegd en samen
met de akte bij het arbeidsreglement wordt gevoegd.
3. Geldigheidsduur van de toetredingsakte:
7
Deze toetredingsakte is geldig van tôt .
Ze is opgesteld onder voorbehoud van goedkeuring door het Beperkt Comité van het
Paritair Comité voor het Bouwbedrijf.
4. Bijkomende verklarinqen
4.1. De onderqetekende bevestiqt:
• dat er in de onderneming geen vakbondsafvaardiging bestaat;
• dat de raadplegingsprocedure van de arbeiders van de onderneming werd
nageleefd overeenkomstig de bepalingen van artikel 42 van de C.A.O. van
22december2005.
6
Indien U geen andere période kiest, moet U de période gaande van 1 april tôt 31 maart van het volgende jaar
invullen
7
De geldigheidsduur van de toetredingsakte moetzo worden vastgesteld dat de regeling tenminste gedurende de
onder punt 2.2. van deze akte bedoelde toepassingsperiode van 12 maanden kan worden toegepast.
```

### pc124-cao-2005-12-22-working-time p-34605a2e4843ed7114565499 (cited by lk-7bc9df00-84f8-451b-ac49-becd3d3b838f)

```text
De geldigheidsduur van de toetredingsakte kan ook zo worden vastgesteld dat de regeling gedurende een
tweede toepassingsperiode van 12 maanden kan worden toegepast.
4.2. De ondergetekende verbindt zich ertoe:
• de sectorale regeling van de 10 uren per dag toe te passen
overeenkomstig de bepalingen van de terzake toepasselijke collectieve
arbeidsovereenkomst8;
• het tewerkstellingspeil in de ondememing te behouden tijdens de
geldigheidsduur van deze toetredingsakte;
• de maandelijkse prestatiestaat9 op te maken bepaald in artikel 52 van de
terzake toepasselijke collectieve arbeidsovereenkomst;
• deze door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf
goedgekeurde toetredingsakte bij het arbeidsreglement van de
ondememing te voegen.
5. Bijlagen
Ondergetekende voegt documenten als bijlage bij deze toetredingsakte
waaronder:
• Het register voor opmerkingen dat gedurende de bij punt 4.1. bedoelde
raadplegingsperiode ter beschikking van de arbeiders moet worden
gehouden.
• Een kopie van de normale uurregelingen die in de ondememing worden
```

### pc124-cao-2005-12-22-working-time p-38e43ef97449a22d00ab782e (context by lk-7bc9df00-84f8-451b-ac49-becd3d3b838f)

```text
toegepast.
• Een kopie van het bij punt 2.5. bedoelde document i.v.m. de verschillende
uurregelingen die in de ondememing toepasbaarzijn in uitvoering van de
sectorale regeling van de 10 uren per dag.
Ik bevestig op mijn eer dat deze verklaring getrouw en volledig is.
Opgemaaktte , op
(Handtekening en identiteit van de werkgever of zijn afgevaardigde).
;
CAO. van 22 december 2005 - Arbeidstijdorganisatie.
9
' Deze documenten zijn verkrijgbaar bij de werkgeversorganisaties
werkgeversorç van de bouwsector of bij het Fonds voor
Bestaanszekerheid van de Werklieden uit het Bouwbedrijf.
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
COLLECTIEVE TOETREDINGSOVEREENKOMST TOT DE
SECTORALE REGELING VAN DE 9 UREN PER PAG - FLEXIBELE
ARBEIDSWEEK1
2
Collectieve toetredingsovereenkomst van van
de onderneming
```

### pc124-cao-2005-12-22-working-time p-8c773676840b4835506e28fe (context by lk-8ef6ca16-a676-470b-8342-84fb56745290, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
Artikel 42. § 1. In de ondernemingen bedoeld bij Article 42. § 1 e r . Pour les entreprises visées à
```

### labour-act-1971 p-051d7c6f27c4f5134aa12dda (cited by lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01)

```text
Art. 34ter. <Ingevoegd bij W 1997-02-17/47, art. 5; Inwerkingtreding : 08-04-1998> De tijd tussen de beëindiging en de hervatting van de arbeid moet uit ten minste twaalf opeenvolgende uren rust bestaan.
Afdeling 4. - <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998> Nachtarbeid.
Onderafdeling 1. [1 Definitie van nachtarbeid]1
----------
(1)<W 2026-05-18/10, art. 11, 050; Inwerkingtreding : 01-06-2026>
```

### labour-act-1971 p-d2468476d92d8240d8cc36be (cited by lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01)

```text
Art. 35.[1 § 1. Onder nachtarbeid wordt verstaan de arbeid verricht tussen 20 en 6 uur.
§ 2. In afwijking van paragraaf 1 wordt, voor de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, onder nachtarbeid verstaan de arbeid verricht tussen 23 uur en 6 uur. Voor de nieuwe werknemers die vanaf 1 juni 2026 in dienst treden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, zullen de premies en voordelen verbonden aan de uren tussen 20 en 6 uur, die worden voorzien door conventionele of reglementaire bepalingen of door het arbeidsreglement, uitsluitend gelden voor de arbeidsprestaties die worden verricht tussen 23 uur en 6 uur. Van het voorgaande kan worden afgeweken door conventionele of reglementaire bepalingen of door het arbeidsreglement, voor zover die afwijking in voege treedt na 1 juni 2026.
§ 3. Het bedrag van de premie voor de arbeidsprestaties verricht tussen 23 uur en 6 uur in de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedraagt minimaal het bedrag van de financiële vergoeding per uur zoals bepaald in artikel 2, § 1, van de collectieve arbeidsovereenkomst nr. 49 van 21 mei 1991 betreffende de waarborg van een specifieke financiële vergoeding ten gunste van de werknemers die zijn tewerkgesteld in het kader van ploegenarbeid met nachtprestaties of andere vormen van arbeid met nachtprestaties.
§ 4. Voor de werknemers die vóór 1 juni 2026 in dienst zijn getreden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, blijven de premies en voordelen voor de arbeidsprestaties verricht tussen 20 en 6 uur, zoals vastgesteld bij de conventionele of reglementaire bepalingen of bij het arbeidsreglement van kracht op 1 juni 2026, onverkort van toepassing. De werkgever uit de distributiesector of uit de aanverwante sectoren, met inbegrip van de elektronische handel, die om economische redenen het voornemen heeft wijzigingen aan te brengen aan deze bestaande premies en voordelen, vat het paritair comité zodat het comité de voorgenomen wijzigingen kan toetsen aan de sectorale afspraken en aanbevelingen kan formuleren ter ondersteuning van het sociaal overleg op het niveau van de onderneming.
§ 5. Voor de toepassing van dit artikel, wordt begrepen onder:
1° werknemers die vanaf 1 juni 2026 in dienst treden: de personen die op basis van een dienstbetrekking waarvan de uitvoering aanvangt vanaf 1 juni 2026, worden tewerkgesteld bij de werkgever bedoeld in paragraaf 2. Werknemers die gedurende een deel of het geheel van de periode van 1 juni 2025 tot 31 mei 2026 tewerkgesteld waren als werknemer of uitzendkracht op basis van een andere dienstbetrekking bij deze werkgever, worden evenwel niet beschouwd als werknemers die vanaf 1 juni 2026 in dienst treden;
2° distributiesector en aanverwante sectoren, met inbegrip van de elektronische handel:
a) de ondernemingen die, cumulatief:
1° al naargelang het geval, onder de bevoegdheid vallen van:
- het aanvullend paritair comité voor de werklieden;
- het paritair comité voor de handel in voedingswaren;
- het paritair subcomité voor de houthandel;
- het paritair comité voor de handel in brandstoffen;
- het paritair subcomité voor het wegvervoer en de logistiek voor rekening van derden;
- het paritair subcomité voor de elektriciens: installatie en distributie;
- het paritair subcomité voor de metaalhandel;
- het aanvullend paritair comité voor de bedienden;
- het paritair comité voor de zelfstandige kleinhandel;
- het paritair comité voor de bedienden uit de kleinhandel in voedingswaren;
- het paritair subcomité voor de middelgrote levens- middelenbedrijven;
```

### labour-act-1971 p-fdd7b7d5a130a168f1ee3102 (cited by lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01)

```text
- het paritair comité voor de bedienden uit de internationale handel, het vervoer en de logistiek;
- het paritair comité voor de grote kleinhandelszaken;
- het paritair comité voor de warenhuizen, en die
2° al naargelang het geval, een van de volgende activiteiten uitoefenen:
- de kleinhandel.
Onder kleinhandel wordt verstaan: het gewoonlijk produceren of aankopen en doorverkopen van goederen onder eigen naam en voor eigen rekening aan consumenten, aan particulieren en, behalve voor wat de dagbladhandelaars, nachtwinkels en winkels in tankstations betreft, op voorwaarde dat dit geheel of gedeeltelijk online gebeurt;
- de groothandel.
Onder groothandel wordt verstaan: de aankoop en de verkoop van goederen, hetzij aan handelaars die de goederen op hun beurt gaan doorverkopen, hetzij aan beroepsgebruikers, zijnde aan natuurlijke personen of rechtspersonen die deze goederen gaan gebruiken in het kader van hun beroep, voor de uitoefening van hun activiteit;
- de logistieke activiteiten voor rekening van derden.
Onder logistieke activiteiten wordt verstaan: ontvangst, opslag, weging, verpakking, etikettering, voorbereiding van bestellingen, beheer van voorraden of verzending van grondstoffen, goederen of producten in de verschillende stadia van hun economische cyclus, zonder dat er nieuwe halfafgewerkte of afgewerkte grondstoffen, goederen of producten worden voortgebracht;
- de elektronische handel.
Onder elektronische handel wordt verstaan: de handel die behoort tot de klein- en groothandel en die verloopt via het internet;
a) bpost.
§ 6. Vanaf 1 april 2027, maar uiterlijk op 30 september 2027, bezorgen de Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad op eigen initiatief een evaluatierapport aan de minister van Werk over de definitie van de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedoeld in paragraaf 5, 2°. Na ontvangst van een dergelijk evaluatierapport kan de Koning, bij besluit vastgesteld na overleg in de Ministerraad, deze definitie wijzigen.
Onverminderd het eerste lid, kan de Koning, bij besluit vastgesteld na overleg in de Ministerraad, vanaf 1 oktober 2027, de definitie van de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedoeld in paragraaf 5, 2°, eveneens wijzigen na het advies van de Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad te hebben ingewonnen. De Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad bezorgen hun advies binnen de twee maanden na het verzoek, bij gebreke waarvan er niettemin zal worden doorgegaan]1.
----------
(1)<W 2026-05-18/10, art. 12, 050; Inwerkingtreding : 01-06-2026>
Onderafdeling 2. [1 Arbeidsregeling met prestaties tussen 20 en 6 uur maar die geen arbeidsregeling met nachtprestaties is in de zin van artikel 38, § 4.]1
----------
(1)<W 2026-05-18/10, art. 13, 050; Inwerkingtreding : 01-06-2026>
```

### labour-act-1971 p-68390c1a6cd21b2ae1e8f0d2 (context by lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01)

```text
Art. 36.[1 Ingeval van een arbeidsregeling met prestaties tussen 20 uur en 6 uur die geen arbeidsregeling met nachtprestaties inhoudt in de zin van artikel 38, worden deze prestaties en het uurrooster vastgesteld door een beroep te doen op de bepalingen bedoeld in de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Indien een arbeidsregeling als bedoeld in het eerste lid wordt ingevoerd en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
Onverminderd het eerste en het tweede lid, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel van roerende goederen, arbeid tussen 20 uur en 6 uur, die geen arbeidsregeling met nachtprestaties in de zin van artikel 38 inhoudt, in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<W 2026-05-18/10, art. 14, 050; Inwerkingtreding : 01-06-2026>
```

### labour-act-1971 p-9e1182be0002e35ce54b3fa4 (context by lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01)

```text
Art. 34bis. <Ingevoegd bij W 1997-02-17/47, art. 4; Inwerkingtreding : 08-04-1998> § 1. Jeugdige werknemers mogen geen nachtarbeid verrichten.
Jeugdige werknemers ouder dan zestien jaar mogen evenwel in de bij artikel 26 bedoelde gevallen tot 23 uur worden tewerkgesteld. De werkgever die in toepassing van deze afwijking nachtarbeid doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar.
De Koning kan, zo nodig en onder de door Hem vast te stellen voorwaarden, toelaten dat er 's nachts wordt gewerkt in bepaalde bedrijfstakken, bedrijven of beroepen voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers.
De Koning mag deze bevoegdheid enkel uitoefenen voor de jeugdige werknemers ouder dan 16 jaar, tenzij voor een werkzaamheid bedoeld bij hoofdstuk II, afdeling I, onderafdeling 3.
§ 2. Onder nachtarbeid wordt verstaan de arbeid verricht tussen 20 en 6 uur.
Deze tijdsgrenzen worden vastgesteld op hetzij 22 en 6 uur, hetzij 23 en 7 uur voor de jeugdige werknemers ouder dan 16 jaar die :
1° arbeid verrichten die wegens de aard niet mag worden onderbroken;
2° arbeid in opeenvolgende ploegen verrichten.
§ 3. Voor jeugdige werknemers en in geval van toepassing van § 1, derde lid, blijft nachtarbeid verboden tussen middernacht en vier uur.
```

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (context by lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6, lk-ed5bad6d-bb63-4c77-af89-711451fc92ff, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (cited by lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6, lk-ed5bad6d-bb63-4c77-af89-711451fc92ff, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 3. § 1. De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op: <W 1998-12-04/31, art. 2, 1°, 019; Inwerkingtreding : 27-12-1998>
1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;
2° (Opgeheven) <W 1996-12-06/30, art. 5, 016; Inwerkingtreding : 03-01-1997>;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;
4° (...); <W 2005-07-20/41, art. 93, 025; Inwerkingtreding : 01-10-2005>
5° het varend personeel van de visserijbedrijven (...); <W 2006-07-20/39, art. 249, 026; Inwerkingtreding : 07-08-2006>
6° (...) <W 2002-08-02/45, art. 92, 022 Inwerkingtreding : 29-08-2002>
§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:
1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;
2° de werknemers tewerkgesteld in onderwijsinstellingen.
§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op: <W 1998-12-04/31, art. 2, 2°, 019; Inwerkingtreding : 27-12-1998>
1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;
2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;
3° de handelsvertegenwoordigers.
```

### labour-act-1971 p-652c3ddbd48a1e971a078a4a (cited by lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6, lk-ed5bad6d-bb63-4c77-af89-711451fc92ff, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 3bis. <Ingevoegd bij W 1996-12-06/30, art. 6; Inwerkingtreding : 03-01-1997> De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders. <W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>
De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
Bij ontstentenis van het in het tweede lid bedoeld voorstel en na advies van de Nationale Arbeidsraad, kan de Koning, onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
```

### labour-act-1971 p-f7e82da32a5c0b51abd959f6 (cited by lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6, lk-ed5bad6d-bb63-4c77-af89-711451fc92ff, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 3ter.<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002> De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts.
[1 ...]1
----------
(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (cited by lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6, lk-ed5bad6d-bb63-4c77-af89-711451fc92ff, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (cited by lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6, lk-ed5bad6d-bb63-4c77-af89-711451fc92ff, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

### labour-act-1971 p-dc7862084523992b76d447dc (context by lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6, lk-ed5bad6d-bb63-4c77-af89-711451fc92ff, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 5.De nietigheid van de dienstbetrekking kan niet worden ingeroepen:
1° tegen jeugdige werknemers;
2° tegen andere dan jeugdige werknemers, wanneer arbeid wordt verricht:
a) ingevolge een dienstbetrekking nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
b) in speelzalen;
[1 3° tegen werknemers die zich prostitueren.]1
----------
(1)<W 2022-02-21/06, art. 6, 045; Inwerkingtreding : 31-03-2022>
HOOFDSTUK II. - Verbod om arbeid te verrichten.
Afdeling 1. <L 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> _ Kinderarbeid.
Onderafdeling 1. - Definities.
```

### pc124-cao-2005-12-22-working-time p-7f91a79682ca0a0caf4dd2b9 (context by lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
1. Identification de l'employeur
Nom et prénom ou raison sociale:
Domicile ou siège social: Rue
Code postal: Commune:
Téléphone:
Identité de l'employeur 4 :
Fonction:
Numéro d'immatriculation à l'O.N.S.S.:
Nombre de travailleurs (ouvriers et employés) déclarés à l'O.N.S.S. (au 30 juin de
l'année précédant celle de l'adhésion):
2. Introduction du régime sectoriel des 10 heures par jour
2.1. Régime applicable
• En application du régime sectoriel des 10 heures par jour, la durée
hebdomadaire normale de travail de 40 heures peut être augmentée à
concurrence d'un nombre maximum de 10 heures.
• Le crédit hebdomadaire d'heures complémentaires est utilisé au cours
des journées du lundi au vendredi, à raison de deux heures
complémentaires par jour au maximum5.
• La durée hebdomadaire moyenne de travail de 40 heures est
respectée sur une base annuelle par l'introduction d'horaires de travail
```

### pc124-cao-2005-12-22-working-time p-a3dc2c4bcb7313d4faed831d (context by lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Artikel 47 § 1. De werkgever voegt de uurroosters Article 47. § 1 e r . L'employeur joint les horaires de
bij zijn arbeidsreglement. Die toevoeging brengt, travail à son règlement de travail. Cet ajout
tijdens de toepassingsduur, van rechtswege de entraîne de plein droit modification du règlement
wijziging van het arbeidsreglement mee. de travail pendant la période d'application.
```

### pc124-cao-2005-12-22-working-time p-c9193ac3896d8796b5a6f5c2 (cited by lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Artikel 45. § 1. Het Beperkt Comité spreekt zich uit Article 45. § 1 e r . Le Comité restreint se prononce
bij gemotiveerde beslissing. par décision motivée.
Deze beslissing wordt genomen bij eenparigheid Cette décision est prise, à l'unanimité des mem-
van de aanwezige leden, binnen een termijn van bres présents, dans un délai de six semaines à
zes weken vanaf de datum waarop de Voorzitter dater du jour de la réception, par le Président de la
van het Paritair comité het volledige dossier heeft Commission paritaire, du dossier complet tel que
ontvangen, zoals omschreven in paragraaf 2. défini au paragraphe 2.
Op gemotiveerd verzoek van een lid van het Be- Sur demande motivée d'un membre du Comité
perkt Comité, kan de bij lid 1 bedoelde termijn van restreint, le délai de six semaines visé à l'alinéa 1 e '
zes weken met twee weken worden verlengd. De peut être prolongé d'une période de deux semai-
Voorzitter van het Paritair comité brengt de werk- nes. Le Président de la Commission paritaire in-
gever op de hoogte van de verlenging van de ter- forme l'employeur de la prolongation du délai.
mijn.
```

### labour-act-1971 p-fc1c4325b62d3bf7b7bdc380 (context by lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6)

```text
Art. 14.§ 1.In de andere kleinhandelszaken dan die waarin de zondagsarbeid toegelaten werd in uitvoering van artikel 13, mogen de werknemers 's zondags van 8 uur 's morgens tot 's middags worden tewerkgesteld.
Nochtans kan de Koning in bepaalde gemeenten :
1° deze tewerkstelling op zondag verbieden of de duur ervan beperken;
2° deze tewerkstelling op zondag gedurende ten hoogste zes weken per jaar toelaten op andere uren of gedurende een groter aantal uren dan bepaald in het eerste lid, wanneer bijzondere omstandigheden dit vorderen.
§ 2. [1 In badplaatsen, luchtkuuroorden en toeristische centra mogen de werknemers 's zondags tewerkgesteld worden in kleinhandelszaken en kapperssalons, op voorwaarde dat de tewerkstelling op zondag in toepassing van deze paragraaf voor elke individuele werknemer wordt beperkt tot 39 zondagen per kalenderjaar.
De Koning bepaalt wat moet worden verstaan onder badplaatsen, luchtkuuroorden en toeristische centra, met inbegrip van de voorwaarden en de procedure voor erkenning van badplaatsen, luchtkuuroorden en toeristische centra.]1
----------
(1)<W 2018-10-11/19, art. 2, 041; Inwerkingtreding : 10-11-2018>
```

### labour-act-1971 p-a6e78a280b8b4f7b594cffef (cited by lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6)

```text
Art. 15. De Koning kan toestaan dat de werknemers twaalf maal per jaar 's zondags tewerkgesteld worden, zonder dat evenwel meer dan vier opeenvolgende weken van dit recht mag gebruik worden gemaakt :
1° in bedrijven die gedurende slechts een gedeelte van het jaar werken of waarin gedurende zekere seizoenen van het jaar intenser wordt gewerkt;
2° in bedrijven die in openlucht worden uitgeoefend en waarin de arbeid kan worden belemmerd door ongunstig weder.
De werkgever die zondagsarbeid met toepassing van het eerste lid doet verrichten, brengt dit binnen vierentwintig uur ter kennis van de door de Koning aangewezen ambtenaar.
```

### labour-act-1971 p-56896541c7333c44d793c993 (context by lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6)

```text
Art. 16. De werknemers die zondagsarbeid verrichten met toepassing van de artikelen 12, 13, 14 en 15, hebben recht op inhaalrust in de loop van de zes dagen die op de bewuste zondag volgen.
De rusttijd bedraagt een volle dag, indien de zondagsarbeid langer dan vier uren heeft geduurd en ten minste een halve dag indien hij niet langer dan vier uren heeft geduurd; in dit laatste geval moet de inhaalrust worden verleend vóór of na 13 uur en op die dag mag niet langer dan vijf uur arbeid worden verricht.
De Koning kan een andere regeling voor inhaalrust voorschrijven. Hij mag evenwel de in het tweede lid bepaalde duur van de inhaalrust niet wijzigen, tenzij om deze vast te stellen op de werkelijke duur van de verrichte zondagsarbeid.
```

### labour-act-1971 p-63a66554b15e01dd15b1e5db (context by lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6)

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
Dossiernummer : 1971031602
Naar boven
Naar boven
```

### labour-act-1971 p-ba68551f3619e2bbedddbe16 (cited by lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6)

```text
Titel
1971031602
16 MAART 1971. - Arbeidswet(NOTA : Raadpleging van vroegere versies vanaf 24-01-1985 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 30 maart 1971
Nummer: 1971031602
bladzijde: 3931
Dossiernummer: 1971-03-16/02
Inwerkingtreding : 9 april 1971
Erratum :Publicatie van 12 oktober 1971, nummer 1971031605, ERRATUM
50 gearchiveerde versies
586 uitvoeringbesluiten
```

### labour-act-1971 p-f35053acdc31aa97756e2642 (context by lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

### labour-act-1971 p-c41018141022578d322ead46 (context by lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6)

```text
Art. 10.De Koning kan het verrichten van gevaarlijke of ongezonde arbeid aan [1 ...]1 jeugdige werknemers verbieden of afhankelijk maken van de inachtneming van bepaalde beschermingsmaatregelen.
----------
(1)<W 2010-04-28/01, art. 116, 029; Inwerkingtreding : 20-05-2010>
```

### labour-act-1971 p-436105e921b38c5a30d79880 (cited by lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6)

```text
Art. 10bis. <W 24-02-1978, art. 12> De personen die de leeftijdsgrens, bepaald in of in uitvoering van artikel 6 van de wet van 24 februari 1978, betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars niet bereikt hebben, mogen niet worden tewerkgesteld krachtens een arbeidsovereenkomst voor betaalde sportbeoefenaars.
HOOFDSTUK III. - Arbeids- en rusttijden.
Afdeling 1. - Zondagsrust.
```

### labour-act-1971 p-c7f7c64dcd1660ca97aed747 (context by lk-b4159235-6dac-4d6b-8f77-d98ebb17eaf6)

```text
Art. 11. Het is verboden werknemers 's zondags tewerk te stellen.
```

### pc124-cao-2005-12-22-working-time p-48b823c28ee12ee5dd86147b (context by lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce)

```text
Artikel 16. Door de toepassing van de sectorale Article 16. L'application du régime sectoriel de la
regeling van de flexibele arbeidsweek mag de semaine de travail flexible permet à l'employeur
werkgever de bij artikel 8 bedoelde wekelijkse d'adapter la durée hebdomadaire de travail visée à
arbeidsduur aanpassen aan de behoeften van de l'article 8 aux besoins de la production, en
productie door deze wekelijkse duur met maximum augmentant cette durée hebdomadaire à
5 uur te verhogen concurrence d'un nombre maximum de 5 heures.
Het in lid 1 bedoelde weekkrediet aan bijkomende Le crédit hebdomadaire d'heures complémentaires
uren wordt gebruikt in de loop van maandag tôt visé à l'alinéa 1 e r est utilisé au cours des journées
vrijdag, ten beloop van maximaal 1 uur per dag ten du lundi au vendredi à raison d'une heure par jour
opzichte van de in het arbeidsreglement voorziene au maximum par rapport à la durée journalière de
dagelijkse arbeidsduur. travail inscrite dans le règlement de travail.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-ff4fab2d9dc9040a3b4f4f8e (cited by lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce)

```text
Artikel 17. § 1. De naleving van de bij artikel 8 Article 17. § 1 e r . Le respect de la durée
bedoelde wekelijkse duur gebeurt door de hebdomadaire fixée à l'article 8 s'opère par l'octroi
toekenning van volledige betaalde rustdagen. de jours complets de repos rémunérés.
```

### pc124-cao-2005-12-22-working-time p-7926c6e52eb96b8d735a488d (cited by lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce)

```text
§ 2. De compensatie gebeurt door één inhaalrust- § 2. La compensation s'opère à raison d'un jour de
dag per 8 bijkomende uren die werden gepres- repos par tranche de 8 heures complémentaires
teerd. Zij moet aan de betrokken arbeiders worden prestées. Elle doit être octroyée aux ouvriers
toegekend tijdens de ononderbroken période van concernés durant la période ininterrompue de 12
12 maanden, bedoeld in artikel 48, zodra: mois visée à l'article 48 dès que survient:
• één of meerdere dagen slecht weer voor- • une ou plusieurs journées d'intempéries qui, à
komen die, indien er geen rustdagen waren défaut de repos, auraient justifié la mise en
geweest, de tijdelijke werkloosheid van deze chômage temporaire de ces ouvriers;
arbeiders zouden gerechtvaardigd hebben;
• zich een période van gebrek aan werk om • une période de manque de travail pour causes
economische redenen aandient die, indien er économiques qui, à défaut de repos, aurait
geen rustdagen waren geweest, de tijdelijke justifié la mise en chômage temporaire de ces
werkloosheid van deze arbeiders zou ouvriers.
gerechtvaardigd hebben.
```

### pc124-cao-2005-12-22-working-time p-b699af3c3138ed6b484961c7 (cited by lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce)

```text
§ 3. De rust mag slechts op andere ogenblikken § 3. Le repos ne peut être octroyé à d'autres
dan bedoeld in paragraaf 2 worden toegekend moments que ceux visés au paragraphe 2 que
wanneer: dans les cas où:
• de interne limiet van 65 uren, bedoeld in artikel • la limite interne de 65 heures visée à l'article
26bis van de arbeidswet van 16 maart 1971, 26bis de la loi du 16 mars 1971 sur le travail
werd bereikt; est atteinte;
• de dagen of périodes die in paragraaf 2 wor- • les journées ou périodes déterminées par le
den bepaald, onvoldoende zijn om het saldo paragraphe 2 sont insuffisantes pour résorber
van bijkomende uren weg te werken vôôr het le solde d'heures complémentaires avant la fin
einde van de ononderbroken période van 12 de la période ininterrompue de 12 mois visée à
maanden, bedoeld in artikel 48. l'article 48.
```

### pc124-cao-2005-12-22-working-time p-e6c928bee848122efab82903 (cited by lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce)

```text
Artikel 18. De bij artikel 17 bedoelde inhaalrust Article 18. Le repos compensatoire visé à l'article
moet samenvallen met een dag waarop de 17 doit coïncider avec un jour durant lequel
arbeider normaal zou hebben gewerkt indien deze l'ouvrier aurait normalement travaillé si cet ouvrier
arbeider geen inhaalrust overeenkomstig de n'avait pas bénéficié du repos compensatoire
bepalingen van dit artikel 17 had genoten. conformément aux dispositions de cet article 17.
```

### pc124-cao-2005-12-22-working-time p-f9067ba0ac580f4270931905 (context by lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce)

```text
Artikel 19. De bepaling van artikel 17, § 3 doet Article 19. La disposition de l'article 17, § 3 ne
geen afbreuk aan de toepassing van de regel van porte pas préjudice à l'application de la limite
de interne grens van 130 uren, vastgesteld bij interne des 130 heures déterminée par l'article 3
```

### pc124-cao-2005-12-22-working-time p-8afbcd50ed5009305b0cc396 (context by lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce)

```text
artikel 3 van de collectieve arbeidsovereenkomst de la convention collective de travail du 29
van 29 september 2005 ter uitvoering van artikel septembre 2005 portant exécution de l'article 26bis
26bis van de arbeidswet van 16 maart 1971. de la loi du 16 mars 1971 sur le travail.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Onderafdelinci 3. ToepassinQsvoorwaarden Sous-section 3. Conditions d'application du régime
```

### pc124-cao-2005-12-22-working-time p-cf2f751f43d0143cd8c7a445 (cited by lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce)

```text
Artikel 20. Het sectoraal stelsel van de flexibele Article 20. Le régime sectoriel de la semaine de
werkweek is van toepassing in de ondernemingen travail flexible est applicable dans les entreprises
bedoeld in artikel 1, nadat de werkgever tôt de visées à l'article 1 e r , après que l'employeur ait
sectorale regeling is toegetreden volgens de pro- adhéré au régime sectoriel conformément aux
cédures en regels van hoofdstuk 6. procédures et modalités déterminées par le
chapitre 6.
```

### pc124-cao-2005-12-22-working-time p-754ec217d2a1f4ba5a2c3ba9 (context by lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce)

```text
Artikel 21. De toetreding tôt de sectorale regeling Article 21. L'adhésion du régime sectoriel de la
van de flexibele arbeidsweek houdt in dat de semaine de travail flexible comporte l'engagement
werkgever er zich toe verbindt de contrôle- de l'employeur de respecter les procédures de
procédures op de compensatie van het bij artikel contrôle de la compensation du crédit d'heures
16 bedoelde urenkrediet en de toekenning van het visé à l'article 16 et de l'octroi de l'avantage
bij artikel 24 bedoelde specifiek voordeel, na te spécifique visé à l'article 24.
leven.
Onderafdelinq 4. Regels voor het toezicht op de Sous-section 4. Modalités de contrôle de la
compensatie van de biikomende uren compensation des heures complémentaires
```

### pc124-cao-2011-10-13-conditions p-4edf397b2ed8c413f5ac613b (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Flet werken met een snijschijf ais tertminste 1 uur Travail à la disqueuse si le travail est fait de manière
lang ononderbroken wordt gewerkt 10 continue pendant au moins 1 heure d'affilée 10
Flet uitgieten van zakken cement in de beton- Vidage des sacs de ciment dans la béton-
molen 12,5 nière 12,5
Behandeling van los cernent wanneer er geen spe- Manipulation du ciment en vrac lorsqu'il n'y a pas
ciale installaties zijn en de arbeider ernstig bloot- d'installations spéciales et que l'ouvrier est sérieuse-
gesteld is aan stuivend cement 12,5 ment exposé aux poussières de ciment 12,5
Belangrijke schraapwerkzaamheden op stukadoors- Travaux importants de décapage de plafonnage ef-
werken door arbeiders stukadoors 12,5 fectués par des ouvriers plafonneurs 12,5
Impregneren van hout door bevochtiging met scha- Imprégnation des bois par trempage avec des pro-
delijke producten en/of bewerking van het aldus be- duits nocifs et/ou façonnage des bois ainsi traités 15
handelde hout 15
Deze loonbijslag is niet toepasselijk op de dakdek- Ce supplément de salaire n'est pas applicable aux
kers. ouvriers-couvreurs.
Herstelling van stookketels (vuurvaste stenen) 25 Réparation de chaudières (briques réfractaires) ... 25
Graven van putten en tunnels met de kaphamer .. 25 Travaux de creusage au marteau-pic de puits ou
tunnels 25
Werken in ingebruik zijnde tunnels 25 Travaux dans les tunnels en service 25
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 18
Werken bij de uitvoering waarvan de arbeider op ern- Travaux pour l'exécution desquels l'ouvrier est sé-
```

### pc124-cao-2011-10-13-conditions p-059ff60975efac927b35cc80 (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
stige wijze blootgesteld is aan aanrakingen met in rieusement exposé au contact de matières organi-
ontbinding verkerende organische stoffen, aan de uit- ques en décomposition, à l'influence du feu, de l'eau,
werkselen van vuur, water, radioactieve bestralingen, des radiations radioactives, des marais de la boue,
moerassen, slijk, roet, gassen, bijtende stoffen, zu- des suies, des gaz, de matières corrosives, d'acides,
ren, stof in gesloten lokalen; werken voor ontstopping des poussières dans les locaux fermés; travaux de
van riolen in gebouwen 25 désobstruction d'égouts dans les bâtiments 25
Reinigen en herstellen van oude beerputten; reinigen Nettoyage et réparation d'anciennes fosses d'aisan-
en herstellen van nijverheidsovens, wanneer deze ce; nettoyage et réparation de fours industriels dans
schadelijke gassen uitwasemen; het buitenwerk met le cas où se dégageraient des émanations nocives;
het cementgum 50 travail au cement-gum à l'extérieur 50
Het teren van beerputten, het binnenwerk met het ce- Goudronnage de fosses d'aisance; travail au cernent-
mentgum 100 gum à l'intérieur 100
B. Lijst der hinderlijke of lastige werken B. Liste des travaux incommodes ou pénibles
Toe te kennen loonbijslag Supplément de salaire à accorder
Werkzaamheden van arbeiders belast met werken Travaux des ouvriers chargés effectivement des tra-
van effectieve dakbedekking 4 vaux de couverture 4
Werk van de kalorifugeurs wanneer zij los glaswol Travail des ouvriers calorifugeurs employant l'ouate
gebruiken 5 de verre en vrac 5
Flet hanteren van de betonbreker, het mechanische Maniement du brise-béton, de la dame mécanique ou
heiblok of de pneumatische hamer 10 du marteau pneumatique 10
```

### pc124-cao-2011-10-13-conditions p-673ecefdd10aa02f08382ee5 (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Bedienen van een pneumatische boorhamer of be- Maniement du marteau pneumatique perforateur ou
tonbreker van minstens 15 kilo 15 brise béton d'au moins 15 kilos 15
Bestratingwerken 10 Travaux de pavage 10
Uitblazen van bestratingsvoegen met samengeperste Soufflage des joints de pavage par air comprimé . 10
lucht 10
Aanleggen van wegenasfalt: voor de bestuurders van Travaux d'asphaltage des routes: pour les conduc-
de afwerkmachine, de aanstampers, de harkers en teurs de la finisseuse, les latteurs, les ratisseurs et
de walsbestuurders 10 les cylindreurs 10
Grondstabilisatiewerken met kalk met inbegrip van Travaux de stabilisation de sol à la chaux, y compris
de chauffeurs doorlopend tewerkgesteld op een der- les chauffeurs occupés en permanence sur ce genre
gelijke bouwplaats 25 de chantiers 25
Het werken met een thermische lans: Travail à la lance thermique:
- buiten 25 - à l'air libre 25
- binnen 50 - à l'intérieur 50
Werken in samengeperste lucht: Travail dans l'air comprimé:
Druk van: Pression de:
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 19
é
0 tot 1.250 g/cm2 50 0 à 1.250 g/cm2 50
1.251 tot 2.000 g/cm2 100 1.251 à 2.000 g/cm2 100
```

### pc124-cao-2011-10-13-conditions p-3f85f47c66c24b91a7a0b6b2 (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
2.001 tot 2.500 g/cm2 200 2.001 à 2.500 g/cm2 200
2.501 tot 3.000 g/cm2 300 2.501 à 3.000 g/cm2 300
De volgende prestaties worden van de arbeiders ge- Les prestations réclamées des ouvriers sont les sui-
vraagd: vantes:
Druk van: Pression de:
0 tot 1.250 g/cm2: 3 ploegen van 8 uur 0 à 1.250 g/cm2: 3 équipes de 8 heures
1.251 tot 2.000 g/cm2: 4 ploegen van 6 uur 1.251 à 2.000 g/cm2: 4 équipes de 6 heures
2.001 tot 2.500 g/cm2: 6 ploegen van 4 uur 2.001 à 2.500 g/cm2: 6 équipes de 4 heures
2.501 tot 3.000 g/cm2: 8 ploegen van 3 uur 2.501 à 3.000 g/cm2: 8 équipes de 3 heures
Voor de werken waarbij men zich bedient van bonen Pour les travaux où l'on se sert de bottes ou de cuis-
of dijlaarzen, moeten deze door de werkgever ver- sardes, celles-ci doivent être fournies par l'em-
schaft worden. ployeur.
Samenvoeging van de loonbijslagen voor bijzon- III. Cumul des suppléments de salaires pour travaux
dere werken spéciaux
```

### pc124-cao-2011-10-13-conditions p-7c4296cc60e5c5d07cb8d749 (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Artikel 24. In bepaalde gevallen kan men Article 24. Dans certains cas les suppléments de sa-
. de loonbij-
slagen bepaald bij de artikelen 22 en 23 samenvoe- laires prévus aux articles 22 et 23 peuvent être cu-
gen. mulés.
Het samenvoegen van de bijslagen is evenwel niet Toutefois, le cumul des suppléments n'est pas pos-
mogelijk voor de in eenzelfde artikel vermelde wer- sible entre les travaux énumérés dans un même arti-
ken. Bovendien mag de samenvoeging van de loon- cle. De plus, le cumul ne peut conduire à un supplé-
bijslagen niet leiden tot een totaal bedrag dat 50% ment de salaire total supérieur à 50% du salaire nor-
van het normale loon overschrijdt. mal.
Net ais bij de artikelen 22 en 23 zijn deze loonbijsla- Comme pour les articles 22 et 23, c'est en raison de
gen, wegens de bijzondere aard van deze werken, la nature spéciale de ce genre de prestations que
alleen maar verschuldigd voor de tijd waarin bedoel- ces suppléments de salaire sont uniquement dus
de werken inderdaad worden uitgevoerd. pour le temps pendant lequel les travaux en cause
sont réellement effectués.
Hoofdstuk 11 — Beschermingskleding Chapitre 11 — Vêtements de protection
```

### pc124-cao-2011-10-13-conditions p-277fe6d490c8b20243106362 (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Artikel 25. De werkgevers zijn verplicht bescher- Article 25. Les employeurs sont tenus de fournir des
mingskledij tegen regen en koude ter beschikking te vêtements de protection contre la pluie et le froid aux
stellen van de arbeiders die aan dergelijk weer zijn ouvriers soumis à de semblables intempéries. Les
blootgesteld. De kledij moet de bescherming geven vêtements doivent offrir la protection telle que déter-
zoals bepaald in het ARAB, de codex over het welzijn minée dans le RGPT, le codex sur le bien-être au
op het werk en de welzijnswet van 4 augustus 1996 travail et la loi du 4 août 1996 sur le bien-être et ses
en haar uitvoeringsbesluiten. arrêtés d'exécution.
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail —20
d
Hoofdstuk 12— Arbeid in opeenvolgende Chapitre 12 — Travail en équipes successives
ploegen
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-ae0c654c1f1a29d990439f52 (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Art. 10. A l’article 14 de la convention collective de travail du Art. 10. In artikel 14 van de collectieve arbeidsovereenkomst van
25 juin 2009 - Octroi d’une prime à la formation, la date du 25 juni 2009 - Toekenning van een opleidingspremie, wordt datum
31 décembre 2013 est remplacée par ″31 décembre 2017″. 31 december 2013 door ″31 december 2017″ vervangen.
CHAPITRE V. — Dispositions finales HOOFDSTUK V. — Slotbepalingen
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-aad22f4b428cc007967513b0 (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Art. 11. Cette convention collective de travail est conclue pour une Art. 11. Deze collectieve arbeidsovereenkomst wordt gesloten voor
durée déterminée. Elle entre en vigueur le 1er janvier 2014 et expire le een bepaalde duur. Ze treedt in werking op 1 januari 2014 en verstrijkt
31 décembre 2017. op 31 december 2017.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/200998] [2015/200998]
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux suppléments gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
de salaires (1) de loontoeslagen (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-903b1e9eb15ce8d0a59f77f6 (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-99bd15ab06a6e7227a7487f4 (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699
CHAPITRE IV. — Convention collective de travail du 25 juin 2009 HOOFDSTUK IV. — Collectieve arbeidsovereenkomst van 25 juni 2009
Octroi d’une prime à la formation Toekenning van een opleidingspremie
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-07dc62f8c19c9365ba773406 (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014,
paritaire de la construction, relative aux suppléments de salaires. gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
loontoeslagen.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-29b88c4a09599f34b1290995 (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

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
Suppléments de salaires Loontoeslagen
(Convention enregistrée le 19 août 2014 (Overeenkomst geregistreerd op 19 augustus 2014
sous le numéro 123049/CO/124) onder het nummer 123049/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
er
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-3a06133e552139c674bdb00f (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Article 1 . La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
24700 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
CHAPITRE II. — Suppléments de salaire pour travaux spéciaux HOOFDSTUK II. — Loonbijslagen voor bijzondere werken
I. Travaux pour l’exécution desquels les ouvriers sont exposés à I. Werken bij de uitvoering waarvan de arbeiders gevoelens van
éprouver des sentiments d’insécurité, d’appréhension, d’inquiétude, onzekerheid, vrees, onrust, kunnen ondervinden, in weerwil van de
en dépit des mesures de sécurité prises getroffen veiligheidsmaatregelen
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-4e02ea4cd78163852cdb8e4c (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Art. 7. Les heures prestées la nuit entre 22 et 6 heures sont payées à Art. 7. ’s Nachts gepresteerde uren tussen 22 en 6 uur worden
raison de 125 p.c. du salaire. betaald tegen 125 pct. van het loon.
Dans ce cas également, il est accordé une demi-heure d’interruption In dit geval wordt er eveneens een half uur dienstonderbreking voor
du travail sans perte de rémunération, destinée à la prise d’un repas. schafttijd toegekend, zonder loonverlies.
Pour les travaux subissant l’influence des marées (tels que les travaux Voor de werken die de invloed van de getijden ondergaan (zoals
aux digues et aux brise-lames), les heures prestées le matin entre 6 et werken aan dijken en golfbrekers), worden de ’s ochtends tussen 6 en
7 heures et les heures prestées le soir, entre 18 et 22 heures sont payées 7 uur en ’s avonds tussen 18 en 22 uur gepresteerde uren betaald tegen
à raison de 115 p.c. du salaire. 115 pct. van het loon.
Cette disposition ne peut toutefois pas entraîner la réduction de ce Deze bepaling mag echter niet tot gevolg hebben dat het bedrag
que l’employeur octroyait jusqu’ici en application de dispositions vermindert van hetgeen de werkgever tot hiertoe in het kader van de
propres à l’entreprise. beschikkingen eigen aan de onderneming, toekende.
CHAPITRE V. — Durée de validité HOOFDSTUK V. — Geldigheidsduur
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-d7fb04535dfe3b853a1fb17b (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres X, XII et XIII de la convention 1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve
collective de travail du 13 octobre 2011 relative aux conditions de travail arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoor-
(numéro d’enregistrement : 106851/CO/124). waarden (registratienummer: 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids-
Commission paritaire de la construction. overeenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[C − 2015/12066] [C − 2015/12066]
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-fd58d9118fc006509f5857f0 (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative à la modernisa- gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
tion du droit du travail et la modification de différentes conven- de modernisering van het arbeidsrecht en wijziging van verschil-
tions collectives de travail relatives à l’organisation du temps de lende collectieve arbeidsovereenkomsten over arbeidstijdorganisa-
travail dans les entreprises qui ressortissent à la Commission tie in de ondernemingen die ressorteren onder het Paritair Comité
paritaire de la construction (1) voor het bouwbedrijf (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-cao-2011-10-13-conditions p-d1e2aa396eeac74dfa6d3d23 (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Artikel 34. De werkgever neemt de kosten op zich Article 34. L'employeur prend à sa charge les frais
die verbonden zijn aan de persoonlijke kaart voor het liés à la carte personnelle pour l'utilisation du tachy-
gebruik van de tachograaf. Indien de betrokken ar- graphe. Si l'ouvrier concerné quitte volontairement
beider binnen de 5 jaar de onderneming verlaat of l'entreprise ou est licencié pour motif grave dans les
ontslagen wordt om dringende redenen, dan dient hij 5 ans, il doit alors rembourser une partie de ces frais
een deel van deze kost (pro rata temporis) terug te à l'employeur (proportionnellement au temps écoulé).
betalen.
Hoofdstuk 18 — Geldigheidsduur Chapitre 18 — Durée de validité
```

### pc124-cao-2011-10-13-conditions p-d46be5e39404138ca48880dd (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Artikel 35. Deze CAO treedt in werking op 1 januari Article 35. La présente CCT entre en vigueur le
2011 en vervangt de CAO van 21 juni 2007 betref- 1 er janvier 2011 et remplace la CCT du 21 juin 2007
fende de arbeidsvoorwaarden en de cao van 13 relative aux conditions de travail et la CCT du 13
oktober 2011 betreffende de arbeidsvoorwaarden, octobre 2011 relative aux conditions de travail,
geldig van 1 januari 2009 tot 31 december 2010. valable du 1 janvier 2009 au 31 décembre 2010.
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT con-
voor het Bouwbedrijf gesloten CAO's. clues au sein de la Commission Paritaire de la Cons-
truction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij aangete- gnifiée par lettre recommandée, adressée au Prési-
kend schrijven, gericht aan de Voorzitter van het Pa- dent de la Commission Paritaire de la Construction.
ritair Comité voor het Bouwbedrijf.
```

### pc124-cao-2011-10-13-conditions p-67c3598c414a0f595ec91698 (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Artikel 36. In afwijking op artikel 35, 1 ste lid heeft Article 36. Par dérogation à l'article 35, 1 er alinéa,
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 28
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-e2e8b457c1ae1751f7cca34f (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
ciment ........................................................................................................ 12,5
24702 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
Travaux importants de décapage de plafonnage effectués par des Belangrijke schraapwerkzaamheden op stukadoorswerken door arbei-
ouvriers plafonneurs ............................................................................... 12,5 ders stukadoors ........................................................................................ 12,5
Imprégnation des bois par trempage avec des produits nocifs et/ou Impregneren van hout door bevochtiging met schadelijke producten
façonnage des bois ainsi traités ............................................................... 15 en/of bewerking van het aldus behandelde hout ................................... 15
Ce supplément de salaire n’est pas applicable aux ouvriers- Deze loonbijslag is niet toepasselijk op de dakdekkers.
couvreurs.
Réparation de chaudières (briques réfractaires) ............................... 25 Herstelling van stookketels (vuurvaste stenen) ................................ 25
Travaux de creusage au marteau-pic de puits ou tunnels .............. 25 Graven van putten en tunnels met de kaphamer ............................ 25
Travaux dans les tunnels en service .................................................... 25 Werken in ingebruik zijnde tunnels .................................................... 25
Travaux pour l’exécution desquels l’ouvrier est sérieusement exposé Werken bij de uitvoering waarvan de arbeider op ernstige wijze
au contact de matières organiques en décomposition, à l’influence du blootgesteld is aan aanrakingen met in ontbinding verkerende organi-
feu, de l’eau, des radiations radioactives, des marais, de la boue, des sche stoffen, aan de uitwerkselen van vuur, water, radioactieve
usines, des gaz, de matières corrosives, d’acides, des poussières dans bestralingen, moerassen, slijk, roet, gassen, bijtende stoffen, zuren,
les locaux fermés; travaux de désobstruction d’égouts dans les bâti- stof in gesloten lokalen; werken voor ontstopping van riolen in
ments ............................................................................................................. 25 gebouwen ..................................................................................................... 25
Nettoyage et réparation d’anciennes fosses d’aisance; nettoyage et Reinigen en herstellen van oude beerputten; reinigen en herstellen
réparation de fours industriels dans le cas où se dégageraient des van nijverheidsovens, wanneer deze schadelijke gassen uitwasemen;
émanations nocives; travail au cement-gum à l’extérieur .................. 50 het buitenwerk met het cementgum ....................................................... 50
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-7a5ef7877bc1f9e45de50333 (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Goudronnage de fosses d’aisance; travail au cement-gum à l’inté- Het teren van beerputten, het binnenwerk met het cement-
rieur ............................................................................................................. 100 gum ............................................................................................................ 100
B. Liste des travaux incommodes ou pénibles B. Lijst der hinderlijke of lastige werken
Supplément de salaires à accorder p.c. Toe te kennen loonbijslag pct.
Travaux des ouvriers chargés effectivement des travaux de couver- Werkzaamheden van arbeiders belast met werken van effectieve
ture .................................................................................................................. 4 dakbedekking ................................................................................................ 4
Travail des ouvriers calorifugeurs employant l’ouate de verre en Werk van de kalorifugeurs wanneer zij los glaswol gebruiken ...... 5
vrac .................................................................................................................. 5
Maniement du brise-béton, de la dame mécanique ou du marteau Het hanteren van de betonbreker, het mechanische heiblok of de
pneumatique ................................................................................................ 10 pneumatische hamer .................................................................................. 10
Maniement du marteau pneumatique perforateur ou brise béton d’au Bedienen van een pneumatische boorhamer of betonbreker van
moins 15 kilos .............................................................................................. 15 minstens 15 kilo .......................................................................................... 15
Travaux de pavage ................................................................................. 10 Bestratingwerken .................................................................................... 10
Soufflage des joints de pavage par air comprimé ............................ 10 Uitblazen van bestratingsvoegen met samengeperste lucht ......... 10
Travaux d’asphaltage des routes : pour les conducteurs de la Aanleggen van wegenasfalt : voor de bestuurders van de afwerk-
finisseuse, les latteurs, les ratisseurs et les cylindreurs ....................... 10 machine, de aanstampers, de harkers en de walsbestuurders ........... 10
Travaux de stabilisation de sol à la chaux, y compris les chauffeurs Grondstabilisatiewerken met kalk met inbegrip van de chauffeurs
occupés en permanence sur ce genre de chantiers .............................. 25 doorlopend tewerkgesteld op een dergelijke bouwplaats .................. 25
Travail à la lance thermique : Werken met een thermische lans :
- à l’air libre ............................................................................................. 25 - buiten ...................................................................................................... 25
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-6606ba3411b9e510e733ee83 (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
- à l’intérieur ............................................................................................ 50 - binnen ..................................................................................................... 50
Travail dans l’air comprimé : Werken in samengeperste lucht :
Pression de : Druk van :
2
- 0 à 1 250 g/cm .................................................................................... 50 - 0 tot 1 250 g/cm2 .................................................................................. 50
2
- 1 251 à 2 000 g/cm ........................................................................... 100 - 1 251 tot 2 000 g/cm2 ......................................................................... 100
- 2 001 à 2 500 g/cm2 ........................................................................... 200 - 2 001 tot 2 500 g/cm2 ......................................................................... 200
2
- 2 501 à 3 000 g/cm ........................................................................... 300 - 2 501 tot 3 000 g/cm2 ......................................................................... 300
Les prestations réclamées des ouvriers sont les suivantes : De volgende prestaties worden van de arbeiders gevraagd :
Pression de : Druk van :
- 0 à 1 250 g/cm2 : 3 équipes de 8 heures; - 0 tot 1 250 g/cm2 : 3 ploegen van 8 uur;
- 1 251 à 2 000 g/cm2 : 4 équipes de 6 heures; - 1 251 tot 2 000 g/cm2 : 4 ploegen van 6 uur;
2
- 2 001 à 2 500 g/cm : 6 équipes de 4 heures; - 2 001 tot 2 500 g/cm2 : 6 ploegen van 4 uur;
- 2 501 à 3 000 g/cm2 : 8 équipes de 3 heures; - 2 501 tot 3 000 g/cm2 : 8 ploegen van 3 uur.
Pour les travaux où l’on se sert de bottes ou de cuissardes, celles-ci Voor de werken waarbij men zich bedient van botten of dijlaarzen,
doivent être fournies par l’employeur. moeten deze door de werkgever verschaft worden.
III. Cumul des suppléments de salaires pour travaux spéciaux III. Samenvoeging van de loonbijslagen voor bijzondere werken
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-6c0f9d22cc19a38477e939f5 (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Art. 4. Dans certains cas les suppléments de salaires prévus aux Art. 4. In bepaalde gevallen kan men de loonbijslagen bepaald bij de
articles 2 et 3 peuvent être cumulés. artikelen 2 en 3 samenvoegen.
Toutefois, le cumul des suppléments n’est pas possible entre les Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de
travaux énumérés dans un même article. De plus, le cumul ne peut in eenzelfde artikel vermelde werken. Bovendien mag de samenvoe-
conduire à un supplément de salaire total supérieur à 50 p.c. du salaire ging van de loonbijslagen niet leiden tot een totaal bedrag dat 50 pct.
normal. van het normale loon overschrijdt.
Comme pour les articles 2 et 3, c’est en raison de la nature spéciale de Net als bij de artikelen 2 en 3 zijn deze loonbijslagen, wegens de
ce genre de prestations que ces suppléments de salaire sont uniquement bijzondere aard van deze werken, alleen maar verschuldigd voor de tijd
dus pour le temps pendant lequel les travaux en cause sont réellement waarin bedoelde werken inderdaad worden uitgevoerd.
effectués.
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24703
CHAPITRE III. — Travail en équipes successives HOOFDSTUK III. — Arbeid in opeenvolgende ploegen
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2e0e9c2149be74c81b5839dc (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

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
Inhoudstafel van 11 oktober 2012
Numac : 2012012040
2012012040
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-d48b0ff3e2349efc67b77c9a (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f570259461c14d93bcf677e9 (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f2508cdd54ddf66605b8e6a5 (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Art. 23. Zoals voor artikel 22 zijn de aangegeven loonbijslagen wegens de bijzondere aard van deze werken alleen maar verschuldigd voor de tijd waarin bedoelde werken worden uitgevoerd.
A. Lijst der ongezonde werken
Toe te kennen loonbijslag (pct.)
Werken met de steekvlam met gas of met elektrische boogvlam op geschilderde, gegalvaniseerde of verloodde metalen . . . . . 10
Pistoolschilderwerken en verstuivingwerken . . . . . 10
Het werk met pistool in de stukadoorwerken . . . . . 10
Reinigen met zandstralen . . . . . 10
Werk uitgeoefend door arbeiders die met de spuit koolwaterstofhoudende producten (teer of bitumen) in de vorm van vloeistof en onder druk spreiden, of die rechtstreeks in contact komen met die producten . . . . . 10
Het werken met een snijschijf als tenminste 1 uur lang ononderbroken wordt gewerkt . . . . . 10
Het uitgieten van zakken cernent in de betonmolen . . . . . 12,5
Behandeling van los cement wanneer er geen spe- ciale installaties zijn en de arbeider ernstig blootgesteld is aan stuivend cement . . . . . 12,5
Belangrijke schraapwerkzaamheden op stukadoorswerken door arbeiders stukadoors . . . . . 12,5
lmpregneren van hout door bevochtiging met schadelijke producten en/of bewerking van het aldus behandelde hout . . . . . 15
Deze loonbijslag is niet toepasselijk op de dakdekkers.
Herstelling van stookketels (vuurvaste stenen) . . . . . 25
Graven van putten en tunnels met de kaphamer . . . . . 25
Werken in ingebruik zijnde tunnels . . . . . 25
Werken bij de uitvoering waarvan de arbeider op ernstige wijze blootgesteld is aan aanrakingen met in ontbinding verkerende organische stoffen, aan de uitwerkselen van vuur, water, radioactieve bestralingen, moerassen, slijk, roet, gassen, bijtende stoffen, zuren, stof in gesloten lokalen; werken voor ontstopping van riolen in gebouwen . . . . . 25
Reinigen en herstellen van oude beerputten; reinigen en herstellen van nijverheidsovens, wanneer deze schadelijke gassen uitwasemen; het buitenwerk met het cementgum . . . . . 50
Het teren van beerputten, het binnenwerk met het cementgum . . . . . 100
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-882fa18d3cbeb63fe9f2c651 (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
B. Lijst der hinderlijke of lastige werken
Toe te kennen loonbijslag (pct.)
Werkzaamheden van arbeiders belast met werken van effectieve dakbedekking . . . . . 4
Werk van de kalorifugeurs wanneer zij los glasvvol gebruiken . . . . . 5
Het hanteren van de betonbreker, het mechanische heiblok of de pneumatische hamer . . . . . 10
Bedienen van een pneumatische boorhamer of betonbreker van minstens 15 kilo . . . . . 15
Bestratingwerken . . . . . 10
Uitblazen van bestratingsvoegen met samengeperste lucht . . . . . 10
Aanleggen van wegenasfalt : voor de bestuurders van de afwerkmachine, de aanstampers, de harkers en de walsbestuurders . . . . . 10
Grondstabilisatiewerken met kalk met inbegrip van de chauffeurs doorlopend tewerkgesteld op een der gelijke bouwplaats . . . . . 25
Het werken met een thermische lans :
- buiten . . . . . 25
- binnen . . . . . 50
Werken in samengeperste lucht :
Druk van :
0 tot 1.250 g/cm2 . . . . . 50
1.251 tot 2.000 g/cm2 . . . . . 100
2.001 tot 2.500 g/cm2 . . . . . 200
2.501 tot 3.000 g/cm2 . . . . . 300
De volgende prestaties worden van de arbeiders gevraagd :
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-5a5776d92f1fffe336215e5b (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Druk van :
0 tot 1.250 g/cm2 : 3 ploegen van 8 uur 0 à 1.250 g/cm2 : 3 équipes de 8 heures
1.251 tot 2.000 g/cm2 : 4 ploegen van 6 uur 1.251 à 2.000 g/cm2 : 4 équipes de 6 heures
2.001 tot 2.500 g/cm2 : 6 ploegen van 4 uur 2.001 à 2.500 g/cm2 : 6 équipes de 4 heures
2.501 tot 3.000 g/cm2 : 8 ploegen van 3 uur 2.501 à 3.000 g/cm2 : 8 équipes de 3 heures
Voor de werken waarbij men zich bedient van botten of dijlaarzen, moeten deze door de werkgever ver-schaft worden.
Samenvoeging van de loonbijslagen voor bijzondere werken
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-167b1a9f743ac0ebbba20037 (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
au-dessus du vide et à plus de 15 mètres de hauteur pour autant de ruimte en meer dan 15 meter hoog voorzover de arbeiders zich
que les ouvriers se trouvent sur des échelles suspendues, bevinden op hangladders, hangende loopplanken, hangbruggen of
des passerelles suspendues, des ponts suspendus ou des échafaudages hangsteigers ................................................................................................. 10
suspendus ..................................................................................................... 10
Les travaux exécutés dans les corniches sont exclus. Werken in de dakgoten zijn uitgesloten.
Les suppléments de salaires pour le placement et l’enlèvement De loonbijslagen voor het oprichten en het afbreken van steigers
d’échafaudages au-dessus de 15 mètres de vide et pour le travail aux meer dan 15 meter in de ruimte en voor werken aan dakgoten op
corniches, sur échelles, passerelles, ponts et échafaudages suspendus ne hangladders, hangende loopplanken, hangbruggen en hangsteigers zijn
sont pas applicables aux travaux exécutés par des ouvriers couvreurs. niet van toepassing voor de werken uitgevoerd door de dakdekkers.
Les pourcentages indiqués doivent être calculés sur le salaire De aangeduide percentages moeten berekend worden op het rege-
conventionnel et ne doivent être payés qu’aux seuls ouvriers travaillant lingsloon en hoeven slechts uitbetaald te worden aan de arbeiders die
aux diverses hauteurs citées et pour les heures consacrées à ces travaux. werken op de verschillende aangeduide hoogten en voor de uren die
aan deze werken besteed worden.
II. Travaux insalubres, incommodes ou pénibles II. Ongezonde, hinderlijke of lastige werken
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-66bcf6b3bc44746783360b19 (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Art. 3. Comme pour l’article 2, c’est en raison de la nature spéciale Art. 3. Zoals voor artikel 2 zijn de aangegeven loonbijslagen wegens
de ce genre de prestations que les suppléments de salaires indiqués ne de bijzondere aard van deze werken alleen maar verschuldigd voor de
sont dus que pour le temps pendant lequel les travaux en cause sont tijd waarin bedoelde werken worden uitgevoerd.
réellement effectués.
A. Liste des travaux insalubres A. Lijst der ongezonde werken
Supplément de salaire à accorder p.c. Toe te kennen loonbijslag pct.
Travail au chalumeau à gaz ou à l’arc électrique sur métaux ayant été Werken met de steekvlam met gas of met elektrische boogvlam op
peints, galvanisés ou plombés .................................................................. 10 geschilderde, gegalvaniseerde of verloodde metalen .......................... 10
Travaux de peinture au pistolet et de vaporisation ......................... 10 Pistoolschilderwerken en verstuivingwerken .................................. 10
Travail au pistolet dans les travaux de plafonnage ......................... 10 Het werk met pistool in de stukadoorwerken ................................. 10
Nettoyage au jet de sable ...................................................................... 10 Reinigen met zandstralen ...................................................................... 10
Travail effectué par les ouvriers affectés à l’épandage à la lance de Werk uitgeoefend door arbeiders die met de spuit koolwaterstof-
produits hydrocarbonés (goudron ou bitume) sous forme liquide et houdende producten (teer of bitumen) in de vorm van vloeistof en
sous pression ou qui sont en contact direct avec ces produits .......... 10 onder druk spreiden, of die rechtstreeks in contact komen met die
producten ..................................................................................................... 10
Travail à la disqueuse si le travail est fait de manière continue Het werken met een snijschijf als tenminste 1 uur lang ononder-
pendant au moins 1 heure d’affilée ......................................................... 10 broken wordt gewerkt ............................................................................... 10
Vidage des sacs de ciment dans la bétonnière ............................... 12,5 Het uitgieten van zakken cement in de betonmolen .................... 12,5
Manipulation du ciment en vrac lorsqu’il n’y a pas d’installations Behandeling van los cement wanneer er geen speciale installaties zijn
spéciales et que l’ouvrier est sérieusement exposé aux poussières de en de arbeider ernstig blootgesteld is aan stuivend cement ........... 12,5
```

### pc124-cao-2011-10-13-conditions p-e55107a8ab6cbc72fc33d770 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
noemer van de breuk gevornnd wordt door de noemer dénominateur utilisé pour le calcul des salaires du tri-
dienstig voor de berekening van de lonen van het mestre précédent.
voorgaand kwartaal.
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 10
Het op deze wijze verkregen uurloon, wordt afgerond Le salaire horaire ainsi obtenu, est arrondi jusque
tot op drie decimalen volgens volgende methode: trois décimales par la méthode suivante:
- indien de vierde decimaal gelijk is aan of kleiner - si la quatrième décimale est égale ou inférieure à
dan 4, blijft de derde decimaal ongewijzigd; 4, la troisième décimale reste inchangée;
- indien de vierde decimaal gelijk is aan of hoger si la quatrième décimale est égale ou supérieure
dan 5, wordt de derde decimaal met één eenheid à 5, la troisième décimale est augmentée d'une
vermeerderd. unité.
Hoofdstuk 6 — Verschillende modaliteiten Chapitre 6 — Modalités diverses
```

### pc124-cao-2011-10-13-conditions p-3e29c0be8b5c788a4b5cd25a (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Artikel 15. De loonsverhogingen ten gevolge van de Article 15. Les majorations des salaires résultant de
wijzigingen van de minimumlonen en de effectieve la modification des salaires minimum et des salaires
lonen gaan in op de in artikel 4 opgegeven data. effectifs prennent cours aux dates de modification in-
diquées à l'article 4.
Voor de ondernemingen waar de betaalperioden niet Dans les entreprises où les périodes de paie ne
op de eerste dag van de maand beginnen te lopen, prennent pas cours le premier du mois, les adapta-
geldt de regel dat de loonaanpassingen ten gevolge tions de salaires résultant de la liaison à l'indice san-
van de koppeling aan het gezondheidsindexcijfer van té sont applicables à partir de la première période de
kracht worden met ingang van de eerstkomende be- paie débutant après la modification.
taalperiode na de wijziging.
Onverminderd het bepaalde in de volgende zin, is de Sans préjudice de ce qui est stipulé à la phrase sui-
werkgever in orde met zijn verplichtingen, zodra hij vante, l'employeur est en règle avec ses obligations
de lonen welke voorkomen in artikel 4 betaalt; de toe- dès qu'il paie les salaires prévus dans l'article 4; l'oc-
kenning van hogere lonen wordt alleén door de werk- troi de salaires supérieurs relève de la seule appré-
gever beoordeeld. ciation de l'employeur.
Zo de werkgever hogere lonen uitkeert, dan moeten Au cas où l'employeur allouerait des salaires supé-
de bij overeenkomst bepaalde verhogingen, inclusief rieurs, les majorations conventionnellement fixées, y
de kwartaalaanpassingen ten gevolge van de kop- compris les adaptations trimestrielles des salaires
peling van de minimumlonen aan het gezondheids- minimums résultant de la liaison à l'indice santé sont
indexcijfer, gevoegd worden bij al de lonen die wer- à ajouter à tous les salaires effectivement payés au
```

### pc124-cao-2011-10-13-conditions p-2d48ef158b3134fc1a7f694a (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
kelijk uitbetaald worden op het ogenblik waarop de moment où la modification survient.
wijziging intreedt.
Wanneer een arbeider van een vorige werkgever een Lorsqu'un ouvrier a obtenu d'un employeur précédent
hoger loon verkregen heeft dan in artikel 4 is vastge- un salaire supérieur à celui prévu dans l'article 4, il
legd, bestaat er voor de nieuwe werkgever geen ver- n'y a pas d'obligation pour le nouvel employeur de lui
plichting hem hetzelfde loon uit te betalen. conférer ce même salaire.
De indienstneming mag bijgevolg altijd geschieden L'embauchage peut donc toujours s'effectuer en ap-
met strikte toepassing van de bedragen die voorko- pliquant strictement les taux figurant dans l'article 4.
men in artikel 4.
De uitbetaling van het loon aan de arbeiders ge- Le paiement du salaire aux ouvriers est effectué
schiedt normaal vôôr het einde van de arbeidsdag normalement avant la fin de la journée de travail au
tijdens dewelke het loon overeenkomstig het arbeids- cours de laquelle la paie a lieu conformément au rè-
reglement wordt betaald. glement de travail.
Onverminderd de bepalingen van de wet van 12 april Sans préjudice des dispositions de la loi du 12 avril
1965 betreffende de bescherming van het loon der 1965 concernant la protection de la rémunération des
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 11
werknemers wordt, in geval van afdanking van een travailleurs, le salaire dû, en cas de licenciement d'un
arbeider, het hem verschuldigde loon vereffend op ouvrier, est réglé à l'intéressé à la fin de la période
het einde van de opzeggingstermijn of uiterlijk binnen de préavis ou, au plus tard, dans les quatre jours qui
vier dagen na het einde van deze termijn. suivent la fin de cette période.
```

### pc124-cao-2014-06-12-wage-scales p-aa88866bd7cee8dae0482d51 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
taal aangepast, rekening houdend met het feit dat de fait que le dénominateur de la fraction est formé du
noemer van de breuk gevormd wordt door de noemer dénominateur utilisé pour le calcul des salaires du tri-
dienstig voor de berekening van de lonen van het mestre précédent.
voorgaand kwartaal.
Het op deze wijze verkregen uurloon, wordt afgerond Le salaire horaire ainsi obtenu, est arrondi jusque
tot op drie decimalen volgens volgende methode: trois décimales par la méthode suivante:
- indien de vierde decimaal gelijk is aan of kleiner - si la quatrième décimale est égale ou inférieure à
dan 4, blijft de derde decimaal ongewijzigd; 4, la troisième décimale reste inchangée;
- indien de vierde decimaal gelijk is aan of hoger - si la quatrième décimale est égale ou supérieure
dan 5, wordt de derde decimaal met één eenheid à 5, la troisième décimale est augmentée d'une
vermeerderd. unité.
Hoofdstuk 4 — Verschillende modaliteiten Chapitre 4 — Modalités diverses
```

### pc124-cao-2014-06-12-wage-scales p-64a517a5a4a1f6a076f1cd83 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Artikel 6. De loonsverhogingen ten gevolge van de Article 6. Les majorations des salaires résultant de
wijzigingen van de minimumlonen en de effectieve la modification des salaires minimum et des salaires
lonen gaan in op de in artikel 4 opgegeven datum. effectifs prennent cours à la date indiquée à l'article
4.
Voor de ondernemingen waar de betaalperioden niet Dans les entreprises où les périodes de paie ne
op de eerste dag van de maand beginnen te lopen, prennent pas cours le premier du mois, les adapta-
geldt de regel dat de loonaanpassingen ten gevolge tions de salaires résultant de la liaison à l'indice san-
van de koppeling aan het gezondheidsindexcijfer van té sont applicables à partir de la première période de
kracht worden met ingang van de eerstkomende be- paie débutant après la modification.
taalperiode na de wijziging.
Onverminderd het bepaalde in de volgende zin, is de Sans préjudice de ce qui est stipulé à la phrase sui-
werkgever in orde met zijn verplichtingen, zodra hij vante, l'employeur est en règle avec ses obligations
de lonen welke voorkomen in artikel 4 betaalt; de toe- dès qu'il paie les salaires prévus dans l'article 4; l'oc-
kenning van hogere lonen wordt alleen door de werk- troi de salaires supérieurs relève de la seule appré-
gever beoordeeld. ciation de l'employeur.
Zo de werkgever hogere lonen uitkeert, dan moeten Au cas où l'employeur allouerait des salaires supé-
de bij overeenkomst bepaalde verhogingen, inclusief rieurs, les majorations conventionnellement fixées, y
de kwartaalaanpassingen ten gevolge van de kop- compris les adaptations trimestrielles des salaires
peling van de minimumlonen aan het gezondheids- minimums résultant de la liaison à l'indice santé sont
indexcijfer, gevoegd worden bij al de lonen die wer- à ajouter à tous les salaires effectivement payés au
```

### pc124-cao-2014-06-12-wage-scales p-d115634e2d313f82fcc5d572 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
kelijk uitbetaald worden op het ogenblik waarop de moment où la modification survient.
wijziging intreedt.
Wanneer een arbeider van een vorige werkgever een Lorsqu'un ouvrier a obtenu d'un employeur précédent
hoger bon verkregen heeft dan in artikel 4 is vastge- un salaire supérieur à celui prévu dans l'article 4, il
legd, bestaat er voor de nieuwe werkgever geen ver- n'y a pas d'obligation pour le nouvel employeur de lui
plichting hem hetzelfde loon uit te betalen. conférer ce même salaire.
De indienstneming mag bijgevolg altijd geschieden L'embauchage peut donc toujours s'effectuer en ap-
Sectorale loobarema's — CAO — 12/06/2014 — CCT — Barèmes des salaires sectoriels — 3
met strikte toepassing van de bedragen die voorko- pliquant strictement les taux figurant dans l'article 4.
men in artikel 4.
De uitbetaling van het bon aan de arbeiders ge- Le paiement du salaire aux ouvriers est effectué
schiedt normaal v66r het einde van de arbeidsdag normalement avant la fin de la journée de travail au
tijdens dewelke het loon overeenkomstig het arbeids- cours de laquelle la paie a lieu conformément au rè-
reglement wordt betaald. glement de travail.
Onverminderd de bepalingen van de wet van 12 april Sans préjudice des dispositions de la loi du 12 avril
1965 betreffende de bescherming van het bon der 1965 concernant la protection de la rémunération des
werknemers wordt, in geval van afdanking van een travailleurs, le salaire dû, en cas de licenciement d'un
arbeider, het hem verschuldigde bon vereffend op ouvrier, est réglé à l'intéressé à la fin de la période
het einde van de opzeggingstermijn of uiterlijk binnen de préavis ou, au plus tard, dans les quatre jours qui
vier dagen na het einde van deze termijn. suivent la fin de cette période.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-5872aa79f2686d24bb20b939 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 5. De in artikel 4 opgenomen minimumlonen worden per kwartaal aangepast aan de evolutie van het gezondheidsindexcijfer waarbij het indexpercentage gelijk is aan de breuk van het gemiddelde van de eerste twee maanden van het laatste kwartaal gedeeld door het gemiddelde van de eerste twee maanden van het voorlaatste kwartaal, hetzij :
a) de minimumlonen voor het 1ste kwartaal (januari, februari, maart) worden verkregen door de minimumlonen van het 4de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor juli en augustus;
b) de minimumlonen voor het 2de kwartaal (april, mei, juni) worden verkregen door de minimumlonen van het 1ste kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november;
c) de minimumlonen voor het 3de kwartaal (juli, augustus, september) worden verkregen door de minimumlonen van het 2de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor april en mei, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari;
d) de minimumlonen voor het 4de kwartaal (oktober, november, december) worden verkregen door de minimumlonen van het 3de kwartaal te vermenigvuldigden met het gemiddelde van de viermaandelijkse indexcijfer van juli en augustus, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor april en mei.
Indien het resultaat van deze berekening een negatief bedrag geeft, wordt dit bedrag niet toegepast, maar verrekend met het volgend kwartaal. In dit geval worden de minimumlonen van dat volgend kwartaal aangepast, rekening houdend met het feit dat de noemer van de breuk gevormd wordt door de noemer dienstig voor de berekening van de lonen van het voorgaand kwartaal.
Het op deze wijze verkregen uurloon, wordt afgerond tot op drie decimalen volgens volgende methode :
- indien de vierde decimaal gelijk is aan of kleiner dan 4, blijft de derde decimaal ongewijzigd;
- indien de vierde decimaal gelijk is aan of hoger dan 5, wordt de derde decimaal met één eenheid vermeerderd.
HOOFDSTUK IV. - Verschillende modaliteiten
```

### pc124-wage-scales-cao-binding-2015-04-10 p-e2b8c5b88e47eeee9a034075 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 6. De loonsverhogingen ten gevolge van de wijzigingen van de minimumlonen en de effectieve lonen gaan in op de in artikel 4 opgegeven datum.
Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het gezondheidsindexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
Onverminderd het bepaalde in de volgende zin, is de werkgever in orde met zijn verplichtingen, zodra hij de lonen welke voorkomen in artikel 4 betaalt; de toekenning van hogere lonen wordt alleen door de werkgever beoordeeld.
Zo de werkgever hogere lonen uitkeert, dan moeten de bij overeenkomst bepaalde verhogingen, inclusief de kwartaalaanpassingen ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer, gevoegd worden bij al de lonen die werkelijk uitbetaald worden op het ogenblik waarop de wijziging intreedt.
Wanneer een arbeider van een vorige werkgever een hoger loon verkregen heeft dan in artikel 4 is vastgelegd, bestaat er voor de nieuwe werkgever geen verplichting hem hetzelfde loon uit te betalen.
De indienstneming mag bijgevolg altijd geschieden met strikte toepassing van de bedragen die voorkomen in artikel 4.
De uitbetaling van het loon aan de arbeiders geschiedt normaal vóór het einde van de arbeidsdag tijdens dewelke het loon overeenkomstig het arbeidsreglement wordt betaald.
Onverminderd de bepalingen van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers wordt, in geval van afdanking van een arbeider, het hem verschuldigde loon vereffend op het einde van de opzeggingstermijn of uiterlijk binnen vier dagen na het einde van deze termijn.
Binnen de termijnen bepaald bij de desbetreffende overeenkomst, moet hem eveneens zijn "weerverletkaart" en zijn "getrouwheidskaart" voorzien van de nodige zegels, overhandigd worden.
Overeenkomstig artikel 141 van het Verdrag van 25 maart 1957 tot oprichting van de europese Gemeenschap wordt de gelijke beloning verzekerd aan de arbeiders en arbeidsters die hetzelfde werk verrichten.
Gelijkheid van beloning in de zin van vorig lid houdt in :
a) dat de beloning voor gelijke arbeid in stukloon wordt vastgesteld op basis van eenzelfde maatstaf;
b) dat de beloning voor arbeid in tijdloon dezelfde is voor eenzelfde functie.
HOOFDSTUK V. - Vaststelling van de lonen
```

### pc124-wage-scales-cao-binding-2015-04-10 p-00407e8b060a8b7ea89297ad (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 7. De lonen worden bepaald naar gelang van :
a) de beroepsbekwaamheid van de arbeiders (zie collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de arbeiders-categorieën);
b) de leeftijd van de jonge arbeiders (zie artikel 9).
```

### programme-act-2026 p-f213934d6810efc081cd4681 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.
Om de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast.
Dit hoofdstuk is eveneens van toepassing op de loonschalen, bedragen en barema's vastgesteld op sectoraal of ondernemingsniveau Binnen sectoren en ondernemingen die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen.
```

### programme-act-2026 p-4706fdcae1579d7590d21e03 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 59. § 1. Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Het in het eerste lid vastgestelde grensbedrag van 4000 euro is een vast bedrag dat gedurende de eerste matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer, in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigde loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage, hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexeringspercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de personen bedoeld in artikel 57 die in dienst zijn getreden na de aanvangsdatum van de eerste matigingsperiode, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvangsdatum van de eerste matigingsperiode.
```

### programme-act-2026 p-d42c6588c92330adc657a591 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 60. § 1. Vanaf 1 januari 2028 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in een koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Op de eerste dag van de tweede matigingsperiode wordt het in het eerste lid en het in artikel 58, eerste lid, bedoelde grensbedrag van 4000 euro, gekoppeld aan de spilindex die van kracht is op 1 juni 2026 en wordt het geïndexeerd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
Het overeenkomstig het eerste en tweede lid vastgestelde grensbedrag betreft een vast bedrag dat gedurende de tweede matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigd loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexpercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de in artikel 57 bedoelde personen die na 1 januari 2028 in dienst zijn getreden bij betreffende werkgever, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvang van de tweede matigingsperiode op 1 januari 2028.
§ 7. Wanneer het in artikel 59 beoogde matigingseffect nog niet op 1 januari 2028 werd bereikt voor alle lonen waarop een indexmechanisme van toepassing is, dan wordt de in dit artikel vermelde datum van 1 januari 2028, bij een besluit vastgesteld na overleg in de Ministerraad, telkens vervangen door de datum vastgesteld door de Koning.
```

### programme-act-2026 p-92c633ae72c8adfefd68aa51 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
§ 4. De Koning kan het toepassingsgebied van deze bepaling nader bepalen bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-7112f73158e086df0f18ea08 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 55. In dezelfde wet wordt een artikel 28/1 ingevoegd, luidende:
"Art. 28/1. In afwijking van artikel 22 worden de in bewaring gegeven goederen waarvan de in artikel 22, eerste lid, 1° en 2° bedoelde verjaringstermijnen op het moment van de inwerkingtreding van dit artikel zijn verstreken, onmiddellijk aan de Schatkist toegewezen.".
TITEL 3. - Maatregelen met betrekking tot de index
HOOFDSTUK 1. - Loonmatiging door tijdelijke beperking van de aanpassing van de lonen overeenkomstig een indexeringsmechanisme
```

### programme-act-2026 p-da9119f4a57261d0a5799a49 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 56. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° referteloon: het geïndexeerd vast baremiek maandelijks basisloon of, in voorkomend geval, het geïndexeerd contractueel maandelijks basisloon uitgedrukt op voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt bepaald op basis van het geïndexeerd contractueel basisloon wanneer geen baremiek basisloon werd vastgesteld of wanneer het contractueel loon hoger is dan het baremiek basisloon.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor deeltijdse werknemers bepaald door het deeltijds loon overeenkomstig de tewerkstellingsbreuk om te rekenen naar voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor werknemers voor wie het basisloon wordt uitgedrukt als uurloon, bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie.
Voor werknemers van wie het basisloon wordt uitgedrukt als dagloon wordt het maandloon in een vijfdagenweek bepaald door het dagloon te vermenigvuldigen met vijfenzestig en te delen door drie.
2° tewerkstellingsbreuk: de verhouding tussen het gemiddeld aantal uren per week gedurende dewelke de werknemer geacht wordt arbeid te verrichten en het gemiddeld aantal uren per week gedurende dewelke de maatpersoon geacht wordt deze arbeid te verrichten;
3° globale werkgeversbijdrage: de som van de basiswerkgeversbijdrage bedoeld in artikel 38, § 3, eerste lid, 1°, 2° of 3°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, en de loonmatigingsbijdrage bedoeld in artikel 38, § 3bis, van dezelfde wet;
4° eerste matigingsperiode: periode die aanvangt op 1 juni 2026 en eindigt op de dag waarop het in artikel 59 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad;
5° tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7, en die eindigt op de dag waarop het in artikel 60 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-385220488e8a6cbcf6a31f8f (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 57. § 1. De bepalingen van dit hoofdstuk zijn van toepassing op de werknemers en de werkgevers verbonden door een arbeidsovereenkomst en op de hiermee gelijkgestelde personen als bedoeld in de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en diens uitvoeringsbesluiten.
§ 2. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op de in vast verband benoemde, stagedoende, contractuele en hulppersoneelsleden van de werkgevers van de publieke sector, met name:
1° de administraties en andere diensten van de federale overheid, met inbegrip van het Ministerie van Defensie, de federale politie, de rechterlijke macht, de Raad van State en het Grondwettelijk Hof;
2° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de federale overheid;
3° de autonome overheidsbedrijven die vallen onder het toepassingsgebied van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven en HR Rail;
4° de administraties en andere diensten van de Gemeenschappen en de Gewesten;
5° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de gemeenschappen en de gewesten, de Gemeenschappelijke Gemeenschapscommissie, de Vlaamse Gemeenschapscommissie en de Franse Gemeenschapscommissie;
6° de administraties en diensten van de provincies en gemeenten, evenals de instellingen van openbaar nut en publiekrechtelijke verenigingen onderworpen aan hun toezicht of voogdij, de agglomeraties en federaties van gemeenten en van elke publiekrechtelijke rechtspersoon opgericht en ingericht door of krachtens een wet, een decreet of een ordonnantie;
7° de door de gemeenschappen of de federale overheid gesubsidieerde officiële en vrije onderwijsinrichtingen, met daarin begrepen het universitair onderwijs en de door de gemeenschappen gesubsidieerde officiële en vrije psycho-medico-sociale centra;
8° de verenigingen van openbare besturen of gemengde economie, de verenigingen zonder winstoogmerk en de instellingen van openbaar nut in wiens oprichting of beheer een overwicht van de openbare overheid aanwezig is;
9° de lokale politie;
10° de administratieve rechtscolleges ingesteld krachtens artikel 161 van de Grondwet;
11° de wetgevende vergaderingen en de diensten die ervan afhangen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering.
§ 3. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op:
1° de ministers en Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering, de magistraten van de hoven en rechtbanken en van de Raad van State, de leden van het Rekenhof en het Grondwettelijk Hof en van de Vaste Comités van toezicht op de politie- en inlichtingendiensten;
2° de Gemeenschaps- en Gewestministers, de gewestelijke Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering;
3° de bedienaars van erkende erediensten en de lekenraadgevers die op de begroting van een ministerieel departement zijn ingeschreven;
4° de provinciegouverneurs, de vice-gouverneur van Brabant, de leden van de bestendige deputaties, de arrondissementscommissarissen, en adjunct-arrondissementscommissarissen, de provinciale griffiers, de gewestelijke ontvangers, de burgemeesters en de schepenen, de voorzitters van de Raden voor maatschappelijk welzijn en op het geheel der mandatarissen die genieten van een wedde ten laste van de in paragraaf 2, 2°, 3°, 4° en 6° bedoelde rechtspersonen;
5° de leden van de raad van bestuur, het beheerscomité en andere beheersorganen van de in paragraaf 2, 2°, 3°, 5°, 6° en 8° bedoelde rechtspersonen;
6° de werknemers, werkgevers en hiermee gelijkgestelde personen die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, voor zover zij niet reeds door de paragrafen 1 tot 3, 1° tot 5°, zijn omvat.
```

### programme-act-2026 p-b6ccf84820ed6d103e96b3a9 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 61. De in artikel 57 bedoelde werkgevers worden voor de toepassing van dit hoofdstuk geacht de wettelijke en reglementaire bepalingen, evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten, waardoor baremieke en reële basislonen gekoppeld worden aan een indexmechanisme, toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd.
```

### programme-act-2026 p-385d25ca99d1d9232e71ebd3 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 62. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden voor de loonmatiging bepalen.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-99713c8655cb1befaf26bedd (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 10. Het minimum uurloon voor de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor studenten, bedoeld bij titel VII van de wet van 3 juli 1978 op de arbeidsovereenkomsten, wordt per 1 juli 2014 als volgt vastgesteld, ongeacht de periode van tewerkstelling :
- voor de studenten die een bouwopleiding volgen : 9,775 EUR;
- voor de overige studenten : 8,967 EUR.
Deze uurlonen worden ieder jaar per 1 juli geïndexeerd. Het nieuwe minimumloon is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
Voor de toepassing van het 2de lid wordt verstaan onder :
- "basisbedrag" : het bedrag geldig op 1 juli 2014;
- het "nieuwe indexcijfer" : het gemiddelde van de viermaandelijkse gezondheidsindexcijfers voor april en mei van het jaar waarin de aanpassing gebeurt;
- het "aanvangsindexcijfer" : 100,61.
HOOFDSTUK VII. - Geldigheidsduur
```

### pc124-wage-scales-cao-binding-2015-04-10 p-069a7d65cf9989efc6ed0de6 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-6926ea9932cf28451ca813cd (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 12. In afwijking op artikel 11, 1ste lid heeft artikel 8, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
Gezien om te worden gevoegd bij het koninklijk besluit van 10 april 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-wage-scales-cao-binding-2015-04-10 p-d5eba4aea34d80da9eaa7685 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de sectorale loonschalen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-wage-scales-cao-binding-2015-04-10 p-efd654be7d561dbf05b1eae7 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de sectorale loonschalen.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-39ac4e92aa0e38a268a17fbc (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 10 april 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 12 juni 2014
Sectorale loonschalen
(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123027/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-wage-scales-cao-binding-2015-04-10 p-372a1a2ae52f30f5b81e6fbd (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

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
Inhoudstafel van 6 mei 2015
Numac : 2015012048
2015012048
```

### pc124-cao-2005-12-22-working-time p-92827e4fef6b1243f03a6eb6 (cited by lk-d445b94b-bfe1-4c69-9563-b626e44319d0)

```text
d'une durée inférieure à la durée hebdomadaire de 40 heures et/ou par
Ce modèle d'acte d'adhésion ne peut être utilisé que par les entreprises de construction n'ayant pas de
délégation syndicale et occupant moins de 50 travailleurs au 30 juin de l'année qui précède celle de l'adhésion.
; C.C.T. du 22 décembre 2005 - organisation du temps de travail - Chapitre 5. 10 heures par jour.
1
Date de la signature de l'acte d'adhésion dans l'entreprise.
4
Ou de son délégué. L'identité mentionnée ici doit correspondre à celle du signataire figurant à la fin du
formulaire.
' C.-à-d. deux heures de plus que la durée journalière normale de travail inscrite dans le règlement de travail.
l'octroi de jours de repos rémunérés.
2.2. Détermination de la période pour le respect de la durée hebdomadaire
moyenne de travail
La période de 12 mois au cours de laquelle la durée hebdomadaire moyenne
de travail de 40 heures doit être respectée s'étend du
6
au
2.3. Octroi du repos compensatoire
Le respect de la durée hebdomadaire des 40 heures s'opère par l'introduction
d'horaires de travail d'une durée inférieure (durée minimale par jour de 6
```

### pc124-cao-2014-06-12-travel-costs p-5f1435077f86f1b3a1164769 (cited by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Neerlegging-Dépôt: 20/06/2014
Regist.-Enregistr.: 16/09/2014
N°: 1233771C01124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 12 juni 2014 CCT du 12 juin 2014
Tegemoetkoming in de reiskosten Intervention dans les frais de
déplacement
```

### pc124-cao-2014-06-12-travel-costs p-7b48f22c0e61087a1fe0bf73 (context by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article 1er. La présente convention collective de
van toepassing op de werkgevers van de travail s'applique aux employeurs des entreprises
ondernemingen die onder het Paritair Comité voor ressortissant à la Commission paritaire de la cons-
het Bouwbedrijf ressorteren en op de arbeiders die truction et aux ouvriers qu'ils occupent.
zij tewerkstellen.
Onder "arbeiders" verstaat men, de arbeiders en ar- On entend par "ouvriers", les ouvriers et les
beidsters tewerkgesteld krachtens een arbeidsover- ouvrières occupés en vertu d'un contrat de travail
eenkomst voor werklieden, bedoeld in artikel 2 van d'ouvrier, visé à l'article 2 de la loi du 3 juillet 1978
de wet van 3 juli 1978 betreffende de arbeidsover- relative aux contrats de travail.
eenkomsten.
```

### pc124-cao-2014-06-12-travel-costs p-e2915084e2999628771dc720 (context by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Artikel 10. De ondernemingen werken op Article 10. Les entreprises établissent un plan de
bedrijfsniveau een mobiliteitsplan uit in overleg met mobilité au niveau de l'entreprise en concertation
de syndicale delegatie en de werknemers. avec la délégation syndicale et les travailleurs.
De werkgever zal de principes opstellen voor het L'employeur établira les principes pour le transport
vervoer van de arbeiders naar de bouwplaatsen, des ouvriers vers les chantiers, en tenant compte
Tegemoetkoming in de reiskosten — CAO — 12/06/2014— CCT — Intervention dans les frais de déplacement — 4
waarbij zal rekening gehouden worden met volgende des éléments suivants: l'emplacement du chantier, le
elementen: de plaats van de bouwplaats, de lieu de résidence des ouvriers et les compétences
woonplaats van de arbeiders en de competenties nécessaires sur le chantier.
nodig op de bouwplaats.
```

### pc124-cao-2014-06-12-travel-costs p-898cb4f327f3aeec17cd45a1 (cited by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Artikel 11. Deze CAO treedt in werking op 1 juli Article 11. La présente CCT entre en vigueur le
2014 en vervangt hoofdstuk 15 van de CAO van 13 ler juillet 2014 et remplace le chapitre 15 de la CCT
oktober 2011 betreffende de arbeidsvoorwaarden du 13 octobre 2011 relative aux conditions de travail
(reg istratienummer: 106851/C0/1240000). (numéro d'enregistrement: 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par une des parties, moyen-
in achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aangetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Paritair Comité voor het Bouwbedrijf.
Tegemoetkoming in de reiskosten — CAO — 12/06/2014 — CCT — Intervention dans les frais de déplacement —5
Barème A: Ouvriers qui se déplacent par chemin de fer
Barema A: Arbeiders die met de trein reizen
(valable à partir du / geldig vanaf 01.07.2014)
Distance Déplacement Indemnité Distance Déplacement Indemnité
en km quotidien de mobilité en km quotidien de mobilité
```

### pc124-cao-2014-06-12-travel-costs p-cb953e0223bae1ca12747afc (context by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Carte train Montant journalier Carte train Montant journalier
hebdomadaire hebdomadaire
10,00 39 35,50 3,3930
2 10,00 40 37,00 3,4800
3 10,00 41 37,00 3,5670
4 10,90 42 37,00 3,6540
5 11,70 0,4350 43 39,00 3,7410
6 12,50 0,5220 44 39,00 3,8280
7 13,20 0,6090 45 39,00 3,9150
8 14,00 0,6960 46 41,00 4,0020
9 14,70 0,7830 47 41,00 4,0890
10 15,50 0,8700 48 41,00 4,1760
11 16,20 0,9570 49 43,00 4,2630
12 17,00 1,0440 50 43,00 4,3500
13 17,70 1,1310 51 43,00 4,4370
14 18,50 1,2180 52 44,00 4,5240
15 19,20 1,3050 53 44,00 4,6110
16 20,00 1,3920 54 44,00 4,6980
17 20,70 1,4790 55 45,50 4,7850
18 21,50 1,5660 56 45,50 4,8720
```

### labour-act-1971 p-1e130b79a7a83599013f3b5a (context by lk-ed5bad6d-bb63-4c77-af89-711451fc92ff, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
(1)<Ingevoegd bij W 2017-03-05/03, art. 68, 038; Inwerkingtreding : 01-02-2017>
```

### labour-act-1971 p-ee216fdfa4c29a5937de6588 (cited by lk-ed5bad6d-bb63-4c77-af89-711451fc92ff, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 20quater. [1 § 1. Het arbeidsreglement kan voorzien dat, op voorafgaandelijk schriftelijk verzoek van de voltijdse werknemer en na het sluiten van de overeenkomst, bedoeld in het tweede lid, 2°, volgens de voorschriften bepaald in paragraaf 5, een wisselend week-regime kan worden toegepast waarbij de bij artikel 19 vastgestelde grenzen worden overschreden. Het verzoek heeft betrekking op een periode van maximum zes maanden en is hernieuwbaar.
Voor de toepassing van dit artikel wordt verstaan onder:
1° wisselend weekregime: een arbeidsregeling georganiseerd volgens een cyclus die is gespreid over een periode van twee opeenvolgende weken waarbij de prestaties in de eerste week worden gecompenseerd door de prestaties in de tweede week, teneinde de normale wekelijkse arbeidsduur gemiddeld na te leven. In afwijking hierop kan tijdens het 3de trimester een cyclus zich spreiden over een periode van vier opeenvolgende weken tijdens dewelke de normale wekelijkse arbeidsduur gemiddeld moet worden nageleefd;
2° cyclus: de opeenvolging van dagelijkse werkroosters in een vaste volgorde die bepaald wordt in een schriftelijke overeenkomst tussen de werkgever en werknemer en waarvan de prestaties zich situeren binnen het kader dat voor de toepassing van het wisselend weekregime is vastgesteld in het arbeidsreglement;
3° week: een periode van zeven opeenvolgende dagen, die zich niet noodzakelijk uitstrekt van maandag tot en met zondag.
§ 2. In afwijking van paragraaf 1, tweede lid, 1°, en ten gevolge van een onvoorziene gebeurtenis in hoofde van de werknemer, kunnen de partijen overeenkomen dat de cyclus zich uitstrekt over een periode van vier opeenvolgende weken. In dergelijk geval zal de normale wekelijkse arbeidsduur gemiddeld nageleefd moeten worden tijdens deze cyclus van vier weken. Deze afwijking dient het voorwerp uit te maken van een geschreven en gemotiveerd verzoek vanwege de werknemer waarin de onvoorzienbare gebeurtenis in diens hoofde opgenomen is en van een schriftelijke overeenkomst tussen de werkgever en de werknemer die als bijlage gaat bij de overeenkomst bedoeld in paragraaf 1, tweede lid, 2°. Deze overeenkomst vermeldt de overeengekomen cyclus gespreid over een periode van vier opeenvolgende weken, alsook de periode gedurende welke deze van toepassing is en moet uiterlijk worden afgesloten op het ogenblik dat de werknemer begint te werken in het kader van deze afwijking.
§ 3. Het arbeidsreglement vermeldt minstens het volgende:
1° de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus;
2° de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
3° het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
4° de minimale en maximale dagelijkse arbeidsduur, zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;
5° de minimale en maximale wekelijkse arbeidsduur, zonder dat de arbeidsduur per week vijfenveertig uren mag overschrijden.
§ 4. De werkgever die weigert in te gaan op het verzoek van de werknemer, bedoeld in paragraaf 1, eerste lid, moet deze weigering schriftelijk motiveren en binnen de maand aan de werknemer bezorgen.
§ 5. Indien de werkgever ingaat op het verzoek van de werknemer, wordt de schriftelijke overeenkomst, bedoeld in paragraaf 1, tweede lid, 2°, uiterlijk gesloten op het tijdstip waarop de werknemer de arbeidsprestaties binnen de in het kader van het wisselend weekregime overeengekomen cyclus aanvangt. Deze overeenkomst vermeldt eveneens de begin- en einddatum van de periode gedurende dewelke het wisselend weekregime wordt toegepast, zonder de maximale duur van zes maanden, bedoeld in paragraaf 1, eerste lid, te overschrijden.
Bij toepassing van een wisselend weekregime moet bovendien op elk tijdstip kunnen worden vastgesteld wanneer de cyclus begint.
De werknemer heeft het recht om het wisselend weekregime vroegtijdig stop te zetten ten einde zijn oorspronkelijke arbeidsregeling te hervatten, mits hij de werkgever hiervan twee weken voor de start van een nieuwe cyclus op de hoogte brengt.
§ 6. Het verzoek van de werknemer, bedoeld in paragraaf 1, eerste lid, of een afschrift ervan, moet zich, gedurende de periode waarop het betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van voormelde wet van 8 april 1965. Nadien moet het door de werkgever worden bewaard gedurende vijf jaar te rekenen vanaf het einde van de periode waarop het betrekking heeft.
Een afschrift van de overeenkomst, bedoeld in paragraaf 1, tweede lid, 2°, wordt overgemaakt aan de werknemer. Wanneer het Comité voor preventie en bescherming op het werk, of, bij ontstentenis daarvan, de vakbondsafvaardiging, hierom verzoekt, wordt hen eveneens een afschrift van deze overeenkomst overgemaakt.
De overeenkomst, bedoeld in paragraaf 1, tweede lid, 2°, of een afschrift ervan, moet zich, gedurende de periode waarop zij betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van voormelde wet van 8 april 1965. Nadien moet ze gedurende vijf jaar worden bewaard, te rekenen vanaf de erin vermelde einddatum.
Indien de partijen overeengekomen zijn om een aangepast weekregime toe te passen als bedoeld in paragraaf 2, moet de overeenkomst bedoeld in paragraaf 2 of een afschrift ervan, zich bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd in uitvoering van artikel 15 van voormelde wet van 8 april 1965 gedurende de hele periode tijdens dewelke deze van toepassing is. Nadien moet zij gedurende een jaar worden bewaard, te rekenen vanaf de dag waarop de erin opgenomen uurroosters niet langer van toepassing zijn.
```

### labour-act-1971 p-8cbac2e29f3698bfaeef673f (cited by lk-ed5bad6d-bb63-4c77-af89-711451fc92ff, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
§ 7. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten gelden als arbeidsduur voor de berekening van de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus.
§ 8. De grenzen vastgesteld in paragraaf 3, 4° en 5°, kunnen worden overschreden in geval van toepassing van de artikelen 25, 25bis en 26.
De toepassing van artikel 25bis is enkel toegelaten in de weken waarin een overschrijding van de normale wekelijkse arbeidsduur is voorzien in toepassing van dit artikel.
§ 9. Het verzoek van de werknemer bedoeld in paragraaf 1, eerste lid, kan geen aanleiding geven tot een nadelige behandeling vanwege de werkgever.
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in paragraaf 1, eerste lid, behalve om redenen die vreemd zijn aan dit verzoek.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 6, 047; Inwerkingtreding : 20-11-2022>
```

### labour-act-1971 p-b58b64eeb717814fbde42e44 (context by lk-ed5bad6d-bb63-4c77-af89-711451fc92ff, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 21. <W 1989-12-22/31, art. 189, 006; Inwerkingtreding : 09-01-1990> De duur van elke werkperiode mag niet korter zijn dan drie uren. Deze duur kan gewijzigd worden door de Koning of door een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
Onverminderd de bepalingen van het eerste lid, kan de Koning voorwaarden stellen aan de verdeling van prestaties in verschillende werkperiodes tijdens eenzelfde dag.
```

### labour-act-1971 p-30572a674f52503287340477 (context by lk-ed5bad6d-bb63-4c77-af89-711451fc92ff, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 17. <W 1987-03-17/33, art. 19, 002; Inwerkingtreding : 01-07-1987> De werknemers die (arbeid verrichten in opeenvolgende ploegen) kunnen op zondag worden tewerkgesteld op voorwaarde dat hun arbeid een keer per week wordt onderbroken gedurende een periode van vierentwintig opeenvolgende uren waarvan er ten minste achttien op de zondag vallen. <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998>
```

### labour-act-1971 p-486dd6ab912ed2a5e57e6811 (cited by lk-ed5bad6d-bb63-4c77-af89-711451fc92ff, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 18. De rusttijdregeling wordt bij verordening vastgesteld :
1° voor de door het Rijk beheerde bedrijven;
2° voor de spoor- en buurtspoorwegbedrijven; deze verordeningen behoeven goedkeuring van de Minister tot wiens bevoegdheid het Verkeerswezen behoort.
Afdeling 2. - Arbeidsduur.
```

### labour-act-1971 p-cc64248a0e5facaae025e8a0 (context by lk-ed5bad6d-bb63-4c77-af89-711451fc92ff, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 19. De arbeidsduur van de werknemers mag niet meer belopen dan acht uren per dag of 40 uren per week.
Onder arbeidsduur wordt verstaan : de tijd gedurende welke het personeel ter beschikking is van de werkgever.
Op verzoek van het bevoegde Paritair Comité, kan de Koning de tijd bepalen gedurende welke het personeel ter beschikking van de werkgever is, ten aanzien van :
1° de vervoerondernemingen;
2° de werknemers tewerkgesteld aan vervoerwerken;
3° de werknemers tewerkgesteld aan werken die hoofdzakelijk bij tussenpozen worden verricht.
Ten aanzien van de werknemers van de zeevaartondernemingen en van de ondernemingen van vervoer langs de binnenwateren, kan de Koning, op voorstel van het bevoegde Paritair Comité, de modaliteiten van toepassing in het bepaalde in het eerste lid bepalen.
De arbeidsduur van de werknemers tewerkgesteld in de mijnen, groeven en graverijen, bevat de tijd die normaal nodig is om af te dalen naar de plaats van het werk en om ervan terug naar boven te komen of om ervan terug af te dalen.
```

