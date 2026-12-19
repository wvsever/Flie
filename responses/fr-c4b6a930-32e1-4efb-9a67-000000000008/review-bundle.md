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
  "seconds": 11.7,
  "detail": "run by the remote factory executor at 2d3a7fd5cc7725758ff68e344e4fb7f637e954e1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.8,
  "detail": "run by the remote factory executor at 2d3a7fd5cc7725758ff68e344e4fb7f637e954e1"
 }
]
```

## lk-7b78e4c8-993a-43ce-ab81-306a5f8158ea

- inputSha256: `91b30f17028246e480af26a3e54cf8770ad8fd2f2a5126e71947632b4f6270bd`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-2700ad5265b9272c50cc0d99 (context), royal-decree-2007-12-27-gazette/p-36eec66f7039f2e84b3645d6 (cited), royal-decree-2007-12-27-gazette/p-630755c4783a8d3868fec2d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7b78e4c8-993a-43ce-ab81-306a5f8158ea","kind":"threshold","title":"Royal decree 27 December 2007 art. 31 (first publication): declaration-of-works exemption below EUR 25,000 without subcontractor","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-36eec66f7039f2e84b3645d6","quote":"Art. 31. Voormeld artikel 30bis, § 7, is niet van toepassing op de"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-36eec66f7039f2e84b3645d6","quote":"aannemers die geen beroep doen op een onderaannemer, voor de"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-36eec66f7039f2e84b3645d6","quote":"werken waarvoor het totaal bedrag, exclusief de belasting over de"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-36eec66f7039f2e84b3645d6","quote":"25.000,00 EUR."}],"actor":{"text":"Contractor who does not use a subcontractor.","evidenceIds":["e2"]},"action":{"text":"Art. 30bis §7 (declaration of works) does not apply.","evidenceIds":["e1"]},"conditions":[{"text":"Total amount excluding VAT of the works entrusted to the contractor is below the threshold.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Below EUR 25,000.00 excluding VAT.","evidenceIds":["e3","e4"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.","First-publication amount only. The archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) gives the current art. 31 as amended by the royal decree of 21 December 2013 (art. 3), in force 1 January 2014: no declaration for a contractor without a subcontractor below EUR 30,000.00 excluding VAT, nor for a contractor using one single subcontractor ('één enkel onderaannemer') below EUR 5,000.00 excluding VAT. Do not use EUR 25,000 as a current threshold. Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Second-reader check 2026-12-08: a limitation said the amending instrument was not verified in this archive and described the EUR 5,000 case as 'at least one subcontractor'. The consolidated text is archived; the limitation now cites the royal decree of 21 December 2013 and the law's wording 'one single subcontractor' (with two or more there is no exemption). Claims unchanged.","Follow-up 2026-12-09: the current art. 31 (EUR 30,000 without a subcontractor, EUR 5,000 with one single subcontractor, from 1 January 2014) is stated in lk-a256f07f-419a-49f2-85e4-27c0093d0a9b, citing the consolidated text royal-decree-2007-12-27; the delegation in art. 30bis, § 9, of the Act is in lk-b916c4ee."],"lifecycle":{"state":"SUPERSEDED","reason":"Formally REJECTED as superseded: EUR 25,000 is the first-publication amount of royal decree of 27 December 2007 art. 31; the consolidated text, as amended by the royal decree of 21 December 2013 art. 3 with effect from 1 January 2014, has EUR 30,000 (no subcontractor) and EUR 5,000 (one single subcontractor). Kept unchanged as the historical record; do not use EUR 25,000 as a current threshold.","successorIds":["lk-a256f07f-419a-49f2-85e4-27c0093d0a9b"]}}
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

### royal-decree-2007-12-27-gazette p-2700ad5265b9272c50cc0d99 (context by lk-7b78e4c8-993a-43ce-ab81-306a5f8158ea)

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

### royal-decree-2007-12-27-gazette p-36eec66f7039f2e84b3645d6 (cited by lk-7b78e4c8-993a-43ce-ab81-306a5f8158ea)

```text
Art. 31. L’article 30bis, § 7, précité, n’est pas applicable aux entre- Art. 31. Voormeld artikel 30bis, § 7, is niet van toepassing op de
preneurs qui ne font pas appel à un sous-traitant, pour les travaux pour aannemers die geen beroep doen op een onderaannemer, voor de
lesquels le montant total, non compris la taxe sur la valeur ajoutée, qui werken waarvoor het totaal bedrag, exclusief de belasting over de
leurs sont concédés est inférieur à 25.000,00 EUR. toegevoegde waarde, die aan hen zijn toevertrouwd, lager is dan
25.000,00 EUR.
CHAPITRE VI. — Mesures transitoires HOOFDSTUK VI. — Overgangsbepalingen
```

### royal-decree-2007-12-27-gazette p-630755c4783a8d3868fec2d9 (context by lk-7b78e4c8-993a-43ce-ab81-306a5f8158ea)

```text
Art. 32. Par dérogation à l’article 3, § 1er, et § 2, deuxième alinéa, Art. 32. In afwijking van artikel 3, § 1, en § 2, tweede lid, moeten de
les entrepreneurs doivent remettre les demandes d’enregistrement aannemers de aanvragen tot registratie rechtstreeks bij de bevoegde
directement à la commission d’enregistrement compétente ou à la registratiecommissie of bij de centrale registratiecommissie indienen tot
commission centrale d’enregistrement jusqu’au dernier jour du trimes- en met de laatste dag van het trimester binnen hetwelk het in die
tre durant lequel la plate-forme centrale automatisée mentionnée dans bepaling vermelde centraal informaticaplatform operationeel is gewor-
cette disposition sera devenue opérationnelle. den.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66289
```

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

