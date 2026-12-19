# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 9.4,
  "detail": "run by the remote factory executor at a2a46384f61927cdcf69cc0732767b5d7cfab2df"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.5,
  "detail": "run by the remote factory executor at a2a46384f61927cdcf69cc0732767b5d7cfab2df"
 }
]
```

## lk-d7ba004e-0551-4aee-8c3c-6115901cfb4c

- inputSha256: `8e9f88380c69cf8c52ff0ae934caa76ac0aac8bca2c652662a41299d8c4acb10`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-3c85a0304bc33e64fc0911be (context), royal-decree-2007-12-27-gazette/p-5389eafb9fed0852c2824c93 (cited), royal-decree-2007-12-27-gazette/p-78f66be892dbd91170cfacaf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d7ba004e-0551-4aee-8c3c-6115901cfb4c","kind":"definition","title":"Royal decree 27 December 2007 art. 38: declaration-of-works scope limited to PC 124 activities until 31 May 2009","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-5389eafb9fed0852c2824c93","quote":"Art. 38. In afwijking van artikel 1, zijn, voor de periode van"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-5389eafb9fed0852c2824c93","quote":"1 januari 2008 tot 31 mei 2009, de werkzaamheden bedoeld in"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-5389eafb9fed0852c2824c93","quote":"sfeer van het Paritair Comité voor het bouwbedrijf vallen."}],"actor":{"text":"Contractors subject to art. 30bis §7 of the Act of 27 June 1969.","evidenceIds":["e1"]},"action":{"text":"For the transitional period the activities covered by the declaration of works are those within the scope of the Joint Committee for construction (PC 124), by way of derogation from art. 1.","evidenceIds":["e1","e3"]},"timing":[{"text":"From 1 January 2008 to 31 May 2009.","evidenceIds":["e2"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.","Expired transitional scope; from 1 June 2009 art. 1 (activities of art. 20 §2 of VAT royal decree no. 1) applies, subject to later amendments not verified. Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Second-reader check 2026-12-08: a limitation says that from 1 June 2009 art. 1 (activities of art. 20 § 2 of VAT royal decree no. 1) applies, 'subject to later amendments not verified'. The archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows art. 1 replaced by the royal decree of 17 July 2013 (in force 1 September 2013): it now defines the security-sector works, and art. 30 § 1 refers directly to art. 30bis § 1, 1° of the Act for construction. Art. 38 itself stands unchanged and is spent. Claims unchanged.","Follow-up 2026-12-09: art. 38 is unchanged in the consolidated text royal-decree-2007-12-27 (passage p-e7c80fe78423304a83701d7e) and is spent. The works now covered by the declaration of works are defined in art. 30bis, § 1, of the Act of 27 June 1969 (lk-6c89c928); art. 1 of the decree now concerns the security sector only."]}
```

## lk-df8ac719-5e87-4d95-aaa0-a832c2c29d7a

- inputSha256: `f7d5fc999f5b0ad52c966290dd2b804bb1c1862e47be5494eed4b07b63ccb11d`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-5389eafb9fed0852c2824c93 (context), royal-decree-2007-12-27-gazette/p-78f66be892dbd91170cfacaf (cited), royal-decree-2007-12-27-gazette/p-9674497521a564b369e80853 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-df8ac719-5e87-4d95-aaa0-a832c2c29d7a","kind":"deadline","title":"Royal decree 27 December 2007 art. 39: catch-up declaration for works under contracts dated before 1 June 2009","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-78f66be892dbd91170cfacaf","quote":"Art. 39. De aannemer op wie de opdrachtgever een beroep heeft"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-78f66be892dbd91170cfacaf","quote":"gedateerd voor 1 juni 2009 werken uitvoert die met toepassing van"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-78f66be892dbd91170cfacaf","quote":"31 bedoelde inlichtingen verstrekken voor 1 augustus 2009, voor zover"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-78f66be892dbd91170cfacaf","quote":"deze werken niet zullen zijn beëindigd voor 1 oktober 2009."}],"actor":{"text":"Contractor engaged by the principal performing works under written contracts dated before 1 June 2009 that did not need declaring under art. 38.","evidenceIds":["e1","e2"]},"action":{"text":"Provide the information of arts. 30 and 31.","evidenceIds":["e3"]},"conditions":[{"text":"Only if the works will not be completed before 1 October 2009.","evidenceIds":["e4"]}],"timing":[{"text":"Before 1 August 2009.","evidenceIds":["e3"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.","Expired transitional deadline; historical only. Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-09: art. 39 is unchanged in the consolidated text royal-decree-2007-12-27 (passage p-b10b1b65eda8deb8a7c67144) and is spent. The current declaration rule is in art. 30 of the decree (lk-03df5a3f-6303-4628-8b26-47e441be332f) and art. 30bis, § 7, of the Act (lk-8db5036b)."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-2007-12-27-gazette p-3c85a0304bc33e64fc0911be (context by lk-d7ba004e-0551-4aee-8c3c-6115901cfb4c)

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

### royal-decree-2007-12-27-gazette p-5389eafb9fed0852c2824c93 (cited by lk-d7ba004e-0551-4aee-8c3c-6115901cfb4c, lk-df8ac719-5e87-4d95-aaa0-a832c2c29d7a)

```text
Art. 38. Par dérogation à l’article 1er, pour la période du 1er jan- Art. 38. In afwijking van artikel 1, zijn, voor de periode van
vier 2008 au 31 mai 2009, les activités visées à l’article 30bis, § 7, de la 1 januari 2008 tot 31 mei 2009, de werkzaamheden bedoeld in
loi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant artikel 30bis, § 7 van de wet van 27 juni 1969 tot herziening van de
la sécurité sociale des travailleurs, sont les activités relevant du champ besluitwet van 28 december 1944 betreffende de maatschappelijke
d’application de la Commission paritaire de la construction. zekerheid der arbeiders, de werkzaamheden die onder de werkings-
sfeer van het Paritair Comité voor het bouwbedrijf vallen.
```

### royal-decree-2007-12-27-gazette p-78f66be892dbd91170cfacaf (cited by lk-d7ba004e-0551-4aee-8c3c-6115901cfb4c, lk-df8ac719-5e87-4d95-aaa0-a832c2c29d7a)

```text
Art. 39. L’entrepreneur à qui le commettant a fait appel, qui effectue Art. 39. De aannemer op wie de opdrachtgever een beroep heeft
des travaux sur base de conventions conclues par écrit et datées avant gedaan en die op basis van schriftelijk afgesloten overeenkomsten
le 1er juin 2009 et qui ne devaient pas être communiquées en application gedateerd voor 1 juni 2009 werken uitvoert die met toepassing van
de l’article 38, doit fournir les renseignements visés aux articles 30 et 31 artikel 38 niet moesten worden meegedeeld, moet de in artikelen 30 en
avant le 1er août 2009 pour autant que ces travaux ne soient pas 31 bedoelde inlichtingen verstrekken voor 1 augustus 2009, voor zover
terminés avant le 1er octobre 2009. deze werken niet zullen zijn beëindigd voor 1 oktober 2009.
CHAPITRE VII. — Dispositions modificatives HOOFDSTUK VII. — Wijzigingsbepalingen
```

### royal-decree-2007-12-27-gazette p-9674497521a564b369e80853 (context by lk-df8ac719-5e87-4d95-aaa0-a832c2c29d7a)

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

