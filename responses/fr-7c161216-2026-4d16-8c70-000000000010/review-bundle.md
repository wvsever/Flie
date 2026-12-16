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
  "seconds": 8.1,
  "detail": "run by the remote factory executor at 9bf7a4ff68c7bae3ea82310d7dc4d9e53277f90b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.7,
  "detail": "run by the remote factory executor at 9bf7a4ff68c7bae3ea82310d7dc4d9e53277f90b"
 }
]
```

## lk-d58cbd8b-f61f-4f49-8240-fd66ff6b9d29

- inputSha256: `1b6faa2fb3309a28167e5cfba9825c597a0c0d70f65f236e1d52df749a549e81`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d58cbd8b-f61f-4f49-8240-fd66ff6b9d29",
 "kind": "reference",
 "title": "Deposit notice 5 August 2022: PSC 106.02 (concrete industry) agreement of 25 March 2022 on transport costs, registered 174156, valid 1 February 2022 to 31 January 2023",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "cao-deposit-notice-2022-08-05",
   "sourceSha256": "58c7612759042baf84dba5cebae04f6452b96518c7b22e58a15d2fb68836edba",
   "passageId": "p-d10f75546f2641921ece1ff6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE\nCollectieve arbeidsovereenkomst gesloten op 25/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.\n- onderwerp : Vervoerkosten\n- geldigheidsduur : van 01/02/2022 tot 31/01/2023, met opzeggingsbeding"
  },
  {
   "id": "e2",
   "sourceId": "cao-deposit-notice-2022-08-05",
   "sourceSha256": "58c7612759042baf84dba5cebae04f6452b96518c7b22e58a15d2fb68836edba",
   "passageId": "p-37d9ace0c1876636354b51a3",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- registratienummer : 174156/CO/1060200."
  }
 ],
 "actor": {
  "text": "Joint subcommittee for the concrete industry (registration suffix 1060200, i.e. PSC 106.02).",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Concluded a collective agreement on transport costs on 25 March 2022 (deposited 5 April 2022, registered 15 July 2022).",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Valid from 1 February 2022 to 31 January 2023, with a termination clause.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Registration number 174156/CO/1060200.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "limitations": [
  "Belgian Official Gazette notice of 5 August 2022 listing deposited collective agreements (archived web page). A deposit notice only records registration of an agreement; it does not reproduce its content, does not show whether it was made generally binding by royal decree, and is not itself the agreement. Content, scope and binding status were not verified.",
  "Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.",
  "The registration number is in the next passage; pairing it with this entry follows the notice's layout. The PSC number 106.02 is inferred from the registration suffix, not stated. The concrete products industry is distinct from PC 124 construction; relevant only to companies under that subcommittee. The agreement has expired per its stated term; successors were not checked."
 ]
}
```

### cao-deposit-notice-2022-08-05 p-b02e0e80c41dec76a8f3cfec (context)

```text
- onderwerp : Functieclassificatie
- vervanging van overeenkomst nummer 125906 van 22/01/2015
- vervanging van overeenkomst nummer 151588 van 25/04/2019
- geldigheidsduur : m.i.v. 01/04/2022, voor onbepaalde duur
- registratienummer : 174150/CO/1400400.
PARITAIR COMITE VOOR DE BEDIENDEN UIT DE KLEINHANDEL IN VOEDINGSWAREN
Collectieve arbeidsovereenkomst gesloten op 13/01/2022, neergelegd op 01/04/2022 en geregistreerd op 15/07/2022.
- niet van toepassing op :
- Paritair subcomit� voor de middelgrote levensmiddelenbedrijven (PSC 202.01)
- onderwerp : Lonen
- opheffing van overeenkomst nummer 154920 van 23/09/2019
- geldigheidsduur : m.i.v. 01/12/2021, voor onbepaalde duur
- registratienummer : 174151/CO/2020000.
PARITAIR COMITE VOOR DE CASINOBEDIENDEN
Collectieve arbeidsovereenkomst gesloten op 15/02/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Landingsbanen 2023
- geldigheidsduur : van 01/01/2023 tot 30/06/2023
- registratienummer : 174152/CO/2170000.
PARITAIR COMITE VOOR DE CASINOBEDIENDEN
Collectieve arbeidsovereenkomst gesloten op 29/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
```

### cao-deposit-notice-2022-08-05 p-d10f75546f2641921ece1ff6 (cited)

```text
- onderwerp : Cao van 29 maart 2022 in uitvoering van het protocolakkoord 2021-2022
- geldigheidsduur : van 01/01/2021 tot 31/12/2022, met opzeggingsbeding, behoudens andersluidende bepalingen
- registratienummer : 174153/CO/2170000.
PARITAIR COMITE VOOR DE CASINOBEDIENDEN
Collectieve arbeidsovereenkomst gesloten op 15/02/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Landingsbanen 2021-2022
- geldigheidsduur : van 01/01/2021 tot 31/12/2022
- registratienummer : 174154/CO/2170000.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 30/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Vervoerskosten
- vervanging van overeenkomst nummer 142852 van 27/09/2017
- uitvoering van overeenkomst nummer 151392 van 23/04/2019
- uitvoering van overeenkomst nummer 171523 van 02/12/2021
- geldigheidsduur : m.i.v. 01/01/2022, voor onbepaalde duur
- registratienummer : 174155/CO/1490100.
PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE
Collectieve arbeidsovereenkomst gesloten op 25/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Vervoerkosten
- geldigheidsduur : van 01/02/2022 tot 31/01/2023, met opzeggingsbeding
```

### cao-deposit-notice-2022-08-05 p-37d9ace0c1876636354b51a3 (context)

```text
- registratienummer : 174156/CO/1060200.
PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE
Collectieve arbeidsovereenkomst gesloten op 25/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Aanvullende vergoeding bij tijdskrediet landingsbaan
- geldigheidsduur : van 01/01/2022 tot 31/12/2022, met opzeggingsbeding, behoudens andersluidende bepalingen
- registratienummer : 174157/CO/1060200.
PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE
Collectieve arbeidsovereenkomst gesloten op 25/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Tijdskrediet 2021-2022
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/01/2022 tot 31/12/2022
- registratienummer : 174158/CO/1060200.
PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE
Collectieve arbeidsovereenkomst gesloten op 25/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Tijdskrediet 2023
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/01/2023 tot 30/06/2023
- registratienummer : 174159/CO/1060200.
PARITAIR SUBCOMITE VOOR DE HAVEN VAN ANTWERPEN, 'NATIONAAL PARITAIR COMITE DER HAVEN VAN ANTWERPEN' GENAAMD
Collectieve arbeidsovereenkomst gesloten op 04/04/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
```

### cao-deposit-notice-2022-08-05 p-8f8c34828de33aa57d48b576 (context)

```text
- toepassingsgebied :
- Havenarbeiders van het algemeen contingent
- onderwerp : Wijziging van de cao betreffende de loon- en arbeidsvoorwaarden van de havenarbeiders van het algemeen contingent van 6 december 2004, "Codex algemeen contingent" genaamd
- wijziging van overeenkomst nummer 073552 van 06/12/2004
- uitvoering van overeenkomst nummer 173756 van 09/03/2022
- geldigheidsduur : m.i.v. 09/03/2022, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 174160/CO/3010100.
PARITAIR SUBCOMITE VOOR DE HAVEN VAN ANTWERPEN, 'NATIONAAL PARITAIR COMITE DER HAVEN VAN ANTWERPEN' GENAAMD
Collectieve arbeidsovereenkomst gesloten op 04/04/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- toepassingsgebied :
- Logistieke werknemers met veiligheidscertificaat
- onderwerp : Wijziging van de cao betreffende de loon- en arbeidsvoorwaarden van de havenarbeiders van de logistieke werknemers met veiligheidscertificaat van 12 december 2017, "Codex logistiek" genaamd
- wijziging van overeenkomst nummer 145932 van 12/12/2017
- geldigheidsduur : m.i.v. 09/03/2022, voor onbepaalde duur
- registratienummer : 174161/CO/3010100.
PARITAIR SUBCOMITE VOOR DE HAVEN VAN ANTWERPEN, 'NATIONAAL PARITAIR COMITE DER HAVEN VAN ANTWERPEN' GENAAMD
Collectieve arbeidsovereenkomst gesloten op 04/04/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- toepassingsgebied :
- Vaklui
- onderwerp : Wijziging van de cao betreffende de loon- en arbeidsvoorwaarden van de vaklui van 12 december 2017, "Codex vaklui" genaamd
```

## lk-d7ba004e-0551-4aee-8c3c-6115901cfb4c

- inputSha256: `8e9f88380c69cf8c52ff0ae934caa76ac0aac8bca2c652662a41299d8c4acb10`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d7ba004e-0551-4aee-8c3c-6115901cfb4c",
 "kind": "definition",
 "title": "Royal decree 27 December 2007 art. 38: declaration-of-works scope limited to PC 124 activities until 31 May 2009",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-5389eafb9fed0852c2824c93",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 38. In afwijking van artikel 1, zijn, voor de periode van"
  },
  {
   "id": "e2",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-5389eafb9fed0852c2824c93",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1 januari 2008 tot 31 mei 2009, de werkzaamheden bedoeld in"
  },
  {
   "id": "e3",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-5389eafb9fed0852c2824c93",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "sfeer van het Paritair Comité voor het bouwbedrijf vallen."
  }
 ],
 "actor": {
  "text": "Contractors subject to art. 30bis §7 of the Act of 27 June 1969.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "For the transitional period the activities covered by the declaration of works are those within the scope of the Joint Committee for construction (PC 124), by way of derogation from art. 1.",
  "evidenceIds": [
   "e1",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "From 1 January 2008 to 31 May 2009.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.",
  "Expired transitional scope; from 1 June 2009 art. 1 (activities of art. 20 §2 of VAT royal decree no. 1) applies, subject to later amendments not verified. Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.",
  "Second-reader check 2026-12-08: a limitation says that from 1 June 2009 art. 1 (activities of art. 20 § 2 of VAT royal decree no. 1) applies, 'subject to later amendments not verified'. The archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows art. 1 replaced by the royal decree of 17 July 2013 (in force 1 September 2013): it now defines the security-sector works, and art. 30 § 1 refers directly to art. 30bis § 1, 1° of the Act for construction. Art. 38 itself stands unchanged and is spent. Claims unchanged.",
  "Follow-up 2026-12-09: art. 38 is unchanged in the consolidated text royal-decree-2007-12-27 (passage p-e7c80fe78423304a83701d7e) and is spent. The works now covered by the declaration of works are defined in art. 30bis, § 1, of the Act of 27 June 1969 (lk-6c89c928); art. 1 of the decree now concerns the security sector only."
 ]
}
```

### royal-decree-2007-12-27-gazette p-3c85a0304bc33e64fc0911be (context)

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

### royal-decree-2007-12-27-gazette p-5389eafb9fed0852c2824c93 (cited)

```text
Art. 38. Par dérogation à l’article 1er, pour la période du 1er jan- Art. 38. In afwijking van artikel 1, zijn, voor de periode van
vier 2008 au 31 mai 2009, les activités visées à l’article 30bis, § 7, de la 1 januari 2008 tot 31 mei 2009, de werkzaamheden bedoeld in
loi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant artikel 30bis, § 7 van de wet van 27 juni 1969 tot herziening van de
la sécurité sociale des travailleurs, sont les activités relevant du champ besluitwet van 28 december 1944 betreffende de maatschappelijke
d’application de la Commission paritaire de la construction. zekerheid der arbeiders, de werkzaamheden die onder de werkings-
sfeer van het Paritair Comité voor het bouwbedrijf vallen.
```

### royal-decree-2007-12-27-gazette p-78f66be892dbd91170cfacaf (context)

```text
Art. 39. L’entrepreneur à qui le commettant a fait appel, qui effectue Art. 39. De aannemer op wie de opdrachtgever een beroep heeft
des travaux sur base de conventions conclues par écrit et datées avant gedaan en die op basis van schriftelijk afgesloten overeenkomsten
le 1er juin 2009 et qui ne devaient pas être communiquées en application gedateerd voor 1 juni 2009 werken uitvoert die met toepassing van
de l’article 38, doit fournir les renseignements visés aux articles 30 et 31 artikel 38 niet moesten worden meegedeeld, moet de in artikelen 30 en
avant le 1er août 2009 pour autant que ces travaux ne soient pas 31 bedoelde inlichtingen verstrekken voor 1 augustus 2009, voor zover
terminés avant le 1er octobre 2009. deze werken niet zullen zijn beëindigd voor 1 oktober 2009.
CHAPITRE VII. — Dispositions modificatives HOOFDSTUK VII. — Wijzigingsbepalingen
```

## lk-df8ac719-5e87-4d95-aaa0-a832c2c29d7a

- inputSha256: `f7d5fc999f5b0ad52c966290dd2b804bb1c1862e47be5494eed4b07b63ccb11d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-df8ac719-5e87-4d95-aaa0-a832c2c29d7a",
 "kind": "deadline",
 "title": "Royal decree 27 December 2007 art. 39: catch-up declaration for works under contracts dated before 1 June 2009",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-78f66be892dbd91170cfacaf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 39. De aannemer op wie de opdrachtgever een beroep heeft"
  },
  {
   "id": "e2",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-78f66be892dbd91170cfacaf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "gedateerd voor 1 juni 2009 werken uitvoert die met toepassing van"
  },
  {
   "id": "e3",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-78f66be892dbd91170cfacaf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "31 bedoelde inlichtingen verstrekken voor 1 augustus 2009, voor zover"
  },
  {
   "id": "e4",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-78f66be892dbd91170cfacaf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "deze werken niet zullen zijn beëindigd voor 1 oktober 2009."
  }
 ],
 "actor": {
  "text": "Contractor engaged by the principal performing works under written contracts dated before 1 June 2009 that did not need declaring under art. 38.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Provide the information of arts. 30 and 31.",
  "evidenceIds": [
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "Only if the works will not be completed before 1 October 2009.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Before 1 August 2009.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.",
  "Expired transitional deadline; historical only. Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.",
  "Follow-up 2026-12-09: art. 39 is unchanged in the consolidated text royal-decree-2007-12-27 (passage p-b10b1b65eda8deb8a7c67144) and is spent. The current declaration rule is in art. 30 of the decree (lk-03df5a3f-6303-4628-8b26-47e441be332f) and art. 30bis, § 7, of the Act (lk-8db5036b)."
 ]
}
```

### royal-decree-2007-12-27-gazette p-5389eafb9fed0852c2824c93 (context)

```text
Art. 38. Par dérogation à l’article 1er, pour la période du 1er jan- Art. 38. In afwijking van artikel 1, zijn, voor de periode van
vier 2008 au 31 mai 2009, les activités visées à l’article 30bis, § 7, de la 1 januari 2008 tot 31 mei 2009, de werkzaamheden bedoeld in
loi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant artikel 30bis, § 7 van de wet van 27 juni 1969 tot herziening van de
la sécurité sociale des travailleurs, sont les activités relevant du champ besluitwet van 28 december 1944 betreffende de maatschappelijke
d’application de la Commission paritaire de la construction. zekerheid der arbeiders, de werkzaamheden die onder de werkings-
sfeer van het Paritair Comité voor het bouwbedrijf vallen.
```

### royal-decree-2007-12-27-gazette p-78f66be892dbd91170cfacaf (cited)

```text
Art. 39. L’entrepreneur à qui le commettant a fait appel, qui effectue Art. 39. De aannemer op wie de opdrachtgever een beroep heeft
des travaux sur base de conventions conclues par écrit et datées avant gedaan en die op basis van schriftelijk afgesloten overeenkomsten
le 1er juin 2009 et qui ne devaient pas être communiquées en application gedateerd voor 1 juni 2009 werken uitvoert die met toepassing van
de l’article 38, doit fournir les renseignements visés aux articles 30 et 31 artikel 38 niet moesten worden meegedeeld, moet de in artikelen 30 en
avant le 1er août 2009 pour autant que ces travaux ne soient pas 31 bedoelde inlichtingen verstrekken voor 1 augustus 2009, voor zover
terminés avant le 1er octobre 2009. deze werken niet zullen zijn beëindigd voor 1 oktober 2009.
CHAPITRE VII. — Dispositions modificatives HOOFDSTUK VII. — Wijzigingsbepalingen
```

### royal-decree-2007-12-27-gazette p-9674497521a564b369e80853 (context)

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

## lk-4eb3cba7-761a-4a2d-a955-ec9241decc84

- inputSha256: `97f46d71400295ca941cf4ae2cc076240fe7d1af5be25109326dd7793a2a0d5e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-4eb3cba7-761a-4a2d-a955-ec9241decc84",
 "kind": "reference",
 "title": "Deposit notices can list a final act (slotakte) bundling several agreements, whose own registration numbers lack the committee suffix",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "cao-deposit-notice-2023-12-15",
   "sourceSha256": "c499593c2986f703f94f175e5ccbc38b05997362628f17eb6ad49cfc6879e484",
   "passageId": "p-c6ac3e865a8e15f790beaacb",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- onderwerp : Slotakte van 7 collectieve arbeidsovereenkomsten d.d. 19/09/2023\n- registratienummer : 183444/CS/1020200."
  },
  {
   "id": "e2",
   "sourceId": "cao-deposit-notice-2023-12-15",
   "sourceSha256": "c499593c2986f703f94f175e5ccbc38b05997362628f17eb6ad49cfc6879e484",
   "passageId": "p-c6ac3e865a8e15f790beaacb",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- registratienummer : 183437/CO/ ."
  },
  {
   "id": "e3",
   "sourceId": "cao-deposit-notice-2023-12-15",
   "sourceSha256": "c499593c2986f703f94f175e5ccbc38b05997362628f17eb6ad49cfc6879e484",
   "passageId": "p-f9f8901cc7b1b4620a98716d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- onderwerp : Slotakte van 7 cao's van 19 september 2023\n- registratienummer : 183480/CS/1020400."
  },
  {
   "id": "e4",
   "sourceId": "cao-deposit-notice-2023-12-15",
   "sourceSha256": "c499593c2986f703f94f175e5ccbc38b05997362628f17eb6ad49cfc6879e484",
   "passageId": "p-f9f8901cc7b1b4620a98716d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023."
  }
 ],
 "actor": {
  "text": "Anyone parsing or recording Gazette deposit notices (for Flie: an administrator recording which agreements apply).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Recognise that a notice entry may be a final act registered with a \"/CS/\" number and followed by numbered agreements whose registration numbers end in \"/CO/ .\" without the committee code.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-44f353feb20972b07ed4793fec1931a6; Belgian Official Gazette notice of 15 December 2023 (NUMAC 2023205951, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.",
  "Whether the agreement is generally binding by royal decree, its full content, later amendments, current applicability and effective period are unverified; the stated validity is the notice's summary only. Under art. 26 of the 1968 Act normative clauses of a joint-committee agreement apply 15 days after the notice (not verified for this entry).",
  "Format observation from two quarry subcommittee entries (PSC 102.02 and 102.04), not construction rules. All other entries in this package (jute bags, tailoring, technical inspection bodies, leather, printing, recovery of products, tile and brick works, quarries) are outside Flie's construction scope and were not turned into claims. Whether the CS number or the CO number is the authoritative identifier for each agreement is not verified.",
  "No executable rule; empty collections do not imply absence."
 ]
}
```

### cao-deposit-notice-2023-12-15 p-b3925d9ea981598bb7f2e7c6 (context)

```text
Collectieve arbeidsovereenkomst gesloten op 11/09/2023, neergelegd op 18/10/2023 en geregistreerd op 13/11/2023.
- onderwerp : Tijdskrediet
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183715/CO/1130400.
PARITAIR COMITE VOOR DE STEENBAKKERIJ
Collectieve arbeidsovereenkomst gesloten op 11/09/2023, neergelegd op 24/10/2023 en geregistreerd op 13/11/2023.
- onderwerp : Toekenning en wijze van uitkering van aanvullende sociale voordelen en vaststelling van het bedrag en de wijze van inning van de bijdragen van de werkgevers
- geldigheidsduur : van 01/01/2023 tot 31/12/2024
- registratienummer : 183716/CO/1140000.
PARITAIR COMITE VOOR DE STEENBAKKERIJ
Collectieve arbeidsovereenkomst gesloten op 11/09/2023, neergelegd op 24/10/2023 en geregistreerd op 13/11/2023.
- onderwerp : Meldingsplicht van de arbeidsovereenkomsten voor een bepaalde tijd en contracten van uitzendarbeid
- uitvoering van overeenkomst nummer 116317 van 16/07/2013
- geldigheidsduur : van 01/01/2023 tot 31/12/2024
- registratienummer : 183717/CO/1140000.
PARITAIR COMITE VOOR DE STEENBAKKERIJ
Collectieve arbeidsovereenkomst gesloten op 11/09/2023, neergelegd op 24/10/2023 en geregistreerd op 13/11/2023.
- onderwerp : Opleiding van risicogroepen
- geldigheidsduur : van 01/01/2023 tot 31/12/2024
```

### cao-deposit-notice-2023-12-15 p-c6ac3e865a8e15f790beaacb (cited)

```text
- registratienummer : 183718/CO/1140000.
PARITAIR COMITE VOOR DE STEENBAKKERIJ
Collectieve arbeidsovereenkomst gesloten op 11/09/2023, neergelegd op 24/10/2023 en geregistreerd op 13/11/2023.
- onderwerp : Arbeidsvoorwaarden, tewerkstelling en arbeidsomstandigheden 2023-2024
- geldigheidsduur : van 01/01/2023 tot 31/12/2024
- registratienummer : 183719/CO/1140000.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIES LUIK EN NAMEN
Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Slotakte van 7 collectieve arbeidsovereenkomsten d.d. 19/09/2023
- registratienummer : 183444/CS/1020200.
1 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Tijdskrediet
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183437/CO/ .
2 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2023-2024
- geldigheidsduur : van 01/07/2023 tot 31/12/2024
- registratienummer : 183438/CO/ .
3 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2025-2026
```

### cao-deposit-notice-2023-12-15 p-b08aee5500dc9b1635cadc07 (context)

```text
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 183439/CO/ .
4 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - Lange loopbaan
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183440/CO/ .
5 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - Zwaar beroep
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183441/CO/ .
6 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - 62 jaar
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183442/CO/ .
7 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - 33/20
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183443/CO/.
PARITAIR SUBCOMITE VOOR HET BEDRIJF VAN DE ZANDSTEEN- EN KWARTSIETGROEVEN OP HET GEHELE GRONDGEBIED VAN HET RIJK, UITGEZONDERD DE KWARTSIETGROEVEN VAN DE PROVINCIE WAALS-BRABANT
Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
```

### cao-deposit-notice-2023-12-15 p-f9f8901cc7b1b4620a98716d (cited)

```text
- onderwerp : Slotakte van 7 cao's van 19 september 2023
- registratienummer : 183480/CS/1020400.
1 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Tijdskrediet
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183481/CO/ .
2 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2023-2024
- geldigheidsduur : van 01/07/2023 tot 31/12/2024
- registratienummer : 183482/CO/ .
3 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2025-2026
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 183483/CO/ .
4 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - Lange loopbaan
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183484/CO/ .
5 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
```

### cao-deposit-notice-2023-12-15 p-2e4de1cbc0aa83b344503ef5 (context)

```text
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - Zwaar beroep
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183485/CO/ .
6 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - 62 jaar
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183486/CO/ .
7 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - 62 jaar
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183487/CO/.
```

## lk-7abe16ad-12d3-4320-8957-8c57b8fde550

- inputSha256: `941cff8787c4f53fd856d01328fb4e5c63639d406b7cbc522bbb8ee0a642766d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-7abe16ad-12d3-4320-8957-8c57b8fde550",
 "kind": "obligation",
 "title": "Royal decree 27 December 2007 art. 3 §2: competent registration commission for a contractor registration application",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-d2071c64-671b-403c-ba2f-cf46b0781181"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-b4b412cdf72881d38420fedd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 2. De aanvraag tot registratie wordt gericht tot de voorzitter van de"
  },
  {
   "id": "e2",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-b4b412cdf72881d38420fedd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de aanvrager zijn woonplaats heeft, wanneer het een natuurlijk"
  },
  {
   "id": "e3",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-b4b412cdf72881d38420fedd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de aanvrager zijn maatschappelijke zetel heeft, wanneer het een"
  },
  {
   "id": "e4",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-b4b412cdf72881d38420fedd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "worden gericht tot de voorzitter van de centrale registratiecommissie."
  }
 ],
 "actor": {
  "text": "Applicant for registration as a contractor.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Address the registration application to the chair of the commission of the area of the applicant's domicile (natural person), registered seat (legal person), main establishment (temporary or silent partnership) or a partner's domicile or seat (maatschap); an applicant under art. 2 §5 (no domicile, seat or establishment in Belgium) addresses it to the chair of the central registration commission.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Applicant established outside Belgium within the meaning of art. 2 §5 goes to the central commission.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.",
  "Concerns the contractor registration regime executing arts. 400–401 of the Income Tax Code 1992 and art. 30bis of the Act of 27 June 1969; the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows arts. 4 to 18 repealed by the royal decree of 3 August 2012 (art. 1), in force 1 September 2012. Historical context only; do not build a registration check on it.",
  "Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.",
  "Second-reader check 2026-12-08: the limitation said the end of the registration regime was not verified in this archive; the consolidated text is archived and is now cited. The art. 3 read here no longer exists: the consolidated text carries under art. 3 a different rule (meat sector: the contractor is treated as the principal), restored by the royal decree of 16 December 2015, in force 22 December 2015. Claims unchanged; they describe the first publication only.",
  "Follow-up 2026-12-09: in the consolidated text royal-decree-2007-12-27, art. 3 (passage p-5e7b6fdc69fb80c7804dd495) was restored by royal decree 2015-12-16/09 (in force 22 December 2015) with a different rule for the meat sector, and registration was abolished (arts. 4 to 18 repealed from 1 September 2012); no current proposition replaces this one."
 ]
}
```

### royal-decree-2007-12-27-gazette p-1970196a4b92568123f0d381 (context)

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

### royal-decree-2007-12-27-gazette p-b4b412cdf72881d38420fedd (cited)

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

### royal-decree-2007-12-27-gazette p-ba125c8a346a8813a4c243da (context)

```text
Art. 4. Le modèle de la demande d’enregistrement est fixé par le Art. 4. Het model van de aanvraag tot registratie wordt vastgesteld
dirigeant de l’administration en charge de l’établissement et du door de leidinggevende ambtenaar van de administratie bevoegd voor
recouvrement des impôts sur les revenus. Elle est signée par le de vestiging en de invordering van de inkomstenbelastingen. De
demandeur ou par son mandataire légal ou statutaire. aanvraag wordt ondertekend door de aanvrager of door zijn wettelijke
of statutaire lasthebber.
```

## lk-7b342a47-cede-4eee-9ed6-192d9a8ea936

- inputSha256: `80845479be9d32b3a2c5ae633facfda713235d65fd66fbad2f1c39550dfb106a`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-7b342a47-cede-4eee-9ed6-192d9a8ea936",
 "kind": "reference",
 "title": "Committee report: member states the self-employed withholding obligation would only be operational at the end of 2025",
 "actor": {
  "text": "Committee members Ms Vanrobaeys (Vooruit) and Ms Houtmeyers (N-VA), as recorded in the report.",
  "evidenceIds": [
   "e1",
   "e3"
  ]
 },
 "action": {
  "text": "Ms Vanrobaeys states, in a question, that the withholding obligation will only be operational at the end of 2025 because RSZ/ONSS still has to carry out IT developments; Ms Houtmeyers concludes the measure yields no net revenue in 2024 and 2025 and only some millions from 2026.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Operational date stated by a member as end of 2025, dependent on RSZ/ONSS IT developments.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research proposition only; empty arrays do not establish absence of conditions. No executable rule.",
  "Parliamentary committee report (Chamber DOC 55 3697/010, 14 December 2023, Social Affairs committee report on arts. 65-81 of the draft Programme Act) is preparatory work, not law. It records statements by the minister and committee members; the adopted Programme Act of 22 December 2023, its Belgian Official Gazette publication, implementing royal decrees and the current consolidated version must be checked before relying on any element.",
  "These are statements and questions by committee members; the minister's recorded answers in the report do not confirm the date. Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) notes give art. 15/1 (p-d1fd1bc5f33efbce48d7361d), art. 17bis §§ 1ter-1quinquies (p-c287c94742d6a704410f9234 notes, footnote 5) and arts. 23bis/1-23bis/3 (p-79e03f34c9e05ef215393aee, p-b0609055748760742e101aa4, p-d4fc40376c422faa2f6e736c) an entry into force of 1 July 2024 (Programme Act of 22 December 2023). The 30 October 2026 application date and the phased introduction come only from guidance (rsvz-withholding p-1240245f018e3618a0ddb72c, p-fc4f6ce8d1e9452c02bf26cd); whether any legal instrument sets them is unconfirmed: the text registered for one, rsvz-withholding-start-2026-10-30, has no copy and its existence is unconfirmed (NO_COPY, EXISTENCE_UNCONFIRMED). Current force not certified. (corrected after the Fable review of 2026-12-08)",
  "Do not use this proposition as a commencement date for any Flie rule.",
  "Contradiction: the member's 'end of 2025' expectation is contradicted by RSVZ guidance, which gives 30 October 2026 as the application date (rsvz-withholding p-1240245f018e3618a0ddb72c). Correction 2026-12-08: RSVZ's press release of 28 September 2026 (rsvz-withholding-press-release-2026-09-28 p-9821f76d7f3ab432c9559aba; same text on news.belgium.be, news-rsvz-withholding-2026-09-28 p-e4615daee3c18eaa21b435ab, p-f3dcae0ec64cfe4ef12933db) does not give 30 October: it says the withholding starts 'eind oktober' 2026, with warning letters from 1 October 2026. It too contradicts the 'end of 2025' expectation; neither is law.",
  "Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (DLPA law-firm article, undated; private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text) is headed 'from 1 October 2026' and its introduction says checks start then (p-a1c29d4f3fec3af9eb3cc400), but its 'Inwerkingtreding' paragraph (p-7c1d5dff22339172a4742dfb) says the system becomes operational on 1 October 2026, when RSVZ sends the first reminder letters, and that the first withholdings on invoices can be applied from 30 October 2026. securex-withholding-construction-cleaning-faq (Securex FAQ, last updated 19 August 2026, also private-sector guidance; p-4b0bfbb4c81384243efc60ed, p-435f3ea6af0f4039b1f7c748) says the same. Read in full, 1 October 2026 is the start of RSVZ's reminder letters and 30 October 2026 the first withholding date, which agrees with Embuild Antwerpen (embuild-antwerpen-rsvz-withholding-2026-10-30) and RSVZ guidance; only DLPA's heading and introduction put the withholding check at 1 October. No archived legal text states either date, and whether any instrument sets them is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed), so neither date is confirmed by law. (corrected after the Fable review of 2026-12-08)",
  "Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-7c1d5dff22339172a4742dfb, private commentary, not law) says the RSVZ withholding was originally planned for 1 January 2026 and postponed to 1 October 2026 (reminder letters) with first withholdings from 30 October 2026; this also departs from the member's 'end of 2025' expectation. No archived legal text records a 1 January 2026 or 1 October 2026 date, and the archived royal-decree-38-1967 notes give art. 15/1 an entry into force of 1 July 2024 (p-d1fd1bc5f33efbce48d7361d); whether any instrument defers application is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed); the archived texts can be read together without one, because the § 6 duty arises only once the public database lists the debtor (royal-decree-38-1967 p-b318df032fa7a5a808cf9e5c, p-128cadafd96d426933a3f9ca). (corrected after the Fable review of 2026-12-08)",
  "Cross-check 2026-12-08: two further guidance sources, not law, confirm the dates taken from RSVZ guidance. liantis-rsvz-withholding (Liantis social insurance fund page, Dutch; p-42e1640fab4bce60885bc4d4) says the measure was originally planned for 1 January 2026 and postponed to 1 October 2026, and that, given the steps of the mechanism (RSVZ establishes a social debt from 1 October 2026, warns the enterprise, a period to settle the debt follows), withholdings on invoices must be applied from 30 October 2026; it adds that the measure builds on the register of working partners and helpers introduced on 1 July 2024. oeccbb-inasti-withholding-2026-10-26 (OECCBB professional-body article of 26 October 2026, French; p-30d77c2f99fc61e4d60d94c2) says art. 15/1 was inserted by art. 65 of the Programme Act of 22 December 2023, that its entry into force was to be set by the King by 1 July 2024 at the latest, that application was deferred pending full roll-out of the register of working partners and helpers and then announced for 2026, that INASTI sends warning letters from 1 October 2026, monthly and preferably by eBox, and that INASTI gives 30 October 2026 as the start of withholdings; in OECCBB's own reading, because the withholding is assessed at payment, it covers payments made from that date, in principle including invoices issued earlier. OECCBB footnote 10 (p-9225c39e4c3c859b1bd8a4c6) states that the decree setting 30 October 2026 could not be identified when the article was written and that the date is the one INASTI communicated. Both sources are guidance: they confirm what RSVZ communicates, not a legal instrument; whether one sets the date is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed). Current force not certified. (corrected after the Fable review of 2026-12-08)",
  "Note (Fable review 2026-12-08): whether any instrument sets 30 October 2026 is itself unconfirmed; the start instrument is unconfirmed rather than shown to be missing. On the archived texts art. 15/1 has been in force since 1 July 2024 (royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d); the § 6 duty arises only for a payee that the public database lists as a debtor at the time of payment (p-b318df032fa7a5a808cf9e5c); listing follows a notice and fifteen calendar days without settlement or payment plan (p-128cadafd96d426933a3f9ca); and RSVZ updates the database monthly 'chaque vendredi qui suit le dernier jeudi du mois' (inasti-withholding-fr p-69dc0b3e271b7290618c9d68; Dutch rsvz-withholding p-ce1e3209ab973ec87bfae7b9). 30 October 2026 is the Friday after the last Thursday (29 October) of October 2026, so with notices from 1 October 2026 it may simply be the first monthly publication of listed debtors, an operational date needing no deferring instrument; Liantis derives the date from those steps (liantis-rsvz-withholding p-42e1640fab4bce60885bc4d4) and OECCBB could not identify a decree (oeccbb-inasti-withholding-2026-10-26 p-9225c39e4c3c859b1bd8a4c6). The weekday match is an inference, not a text, and Liantis's 'uitgesteld' leaves open whether some decision postponed the start."
 ],
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-d2071c64-671b-403c-ba2f-cf46b0781181"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "chamber-55-3697-010",
   "sourceSha256": "04dcc11dc5f87dde79f71656534951ca71231b200440b4f3130ea18f84bd4e0e",
   "passageId": "p-75436baed82338201ac0123a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "— L’obligation de retenue ne sera opérationnelle que"
  },
  {
   "id": "e2",
   "sourceId": "chamber-55-3697-010",
   "sourceSha256": "04dcc11dc5f87dde79f71656534951ca71231b200440b4f3130ea18f84bd4e0e",
   "passageId": "p-75436baed82338201ac0123a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "fin 2025. L’ONSS doit encore effectuer les développe-"
  },
  {
   "id": "e3",
   "sourceId": "chamber-55-3697-010",
   "sourceSha256": "04dcc11dc5f87dde79f71656534951ca71231b200440b4f3130ea18f84bd4e0e",
   "passageId": "p-448779aab39c9265d543089e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Mme Houtmeyers en conclut que pour 2024 et 2025,"
  },
  {
   "id": "e4",
   "sourceId": "chamber-55-3697-010",
   "sourceSha256": "04dcc11dc5f87dde79f71656534951ca71231b200440b4f3130ea18f84bd4e0e",
   "passageId": "p-448779aab39c9265d543089e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "mais ce n’est qu’à partir de 2026 qu’elle permettra"
  }
 ]
}
```

### chamber-55-3697-010 p-a62ff239e6c55974866a86b6 (context)

```text
1) Outre l’aide financière, le ministre prévoit-il aussi de 1) Zal de minister de socialeverzekeringsfondsen
proposer des bonnes pratiques aux caisses d’assurances niet alleen financieel bijstaan, maar ook best practices
sociales afin qu’elles puissent remplir au mieux leur rôle? aanbieden over hoe ze deze rol kunnen uitoefenen met
het meeste kans op succes?
2) Il faut une cohérence avec les mesures prises par 2) Er is aansluiting nodig met de maatregelen op vlak
les entités fédérées en matière de prévention. Le ministre van preventie die de deelstaten nemen. Heeft de minister
s’est-il déjà concerté au niveau interfédéral avec les al interfederaal met de deelstaten overlegd? Zijn er fora
entités fédérées? Des accords ont-ils déjà été conclus waar daaromtrent afspraken worden gemaakt?
sur cette question?
Mme Anja Vanrobaeys (Vooruit) et son groupe sous- Mevrouw Anja Vanrobaeys (Vooruit) en haar fractie
crivent pleinement aux mesures inscrites dans la loi- staan volledig achter de maatregelen opgenomen in
programme. Ces initiatives permettront de lutter contre de programmawet. Deze initiatieven zullen de sociale
la fraude sociale et le dumping chez les travailleurs fraude en dumping bij zelfstandigen tegengaan. De cij-
indépendants. Les chiffres présentés par le ministre sont fers die voorgelegd zijn door de minister spreken voor
on ne peut plus clairs. Les infractions dans ce domaine, zich. Hierbij leiden wanpraktijken, soms georganiseerd
qui résultent parfois de carrousels internationaux, sapent door internationale carrousels, tot de ondermijning van
la sécurité sociale et entraînent une concurrence déloyale de sociale zekerheid en oneerlijke concurrentie voor
pour les travailleurs indépendants. de zelfstandigen.
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
16 DOC 55 3697/010
```

### chamber-55-3697-010 p-75436baed82338201ac0123a (cited)

```text
Pour Mme Vanrobaeys, on peut encore aller un cran Voor mevrouw Vanrobaeys mag het nog een stap
plus loin. Les donneurs d’ordre devraient être soumis à verder gaan. Opdrachtgevers zouden hoofdelijk aan-
la responsabilité solidaire. Il est par ailleurs positif que sprakelijk moeten worden gesteld. Het is ook goed dat
les données relatives aux sous-traitants et à leurs dettes de gegevens over onderaannemers en hun sociale
sociales soient publiées sur le site internet https://www​ schulden via de website www.checkinhoudingsplicht​.be
.checkobligationderetenue.​ be/​ . Les donneurs d’ordre ont openbaar zijn. Opdrachtgevers kunnen nu eerst nagaan
désormais la possibilité de vérifier si leurs sous-traitants of hun onderaannemers geen sociale schulden hebben.
n’ont pas de dettes sociales.
L’intervenante pose encore deux questions: Het commissielid heeft nog twee vragen:
— L’obligation de retenue ne sera opérationnelle que — De inhoudingsplicht zal pas operationeel zijn eind
fin 2025. L’ONSS doit encore effectuer les développe- 2025. Het RSZ moet nog de nodige IT-ontwikkelingen
ments informatiques nécessaires à cette fin. L’ONSS doorvoeren. Zal het RSZ voldoende middelen hebben
disposera-t-elle de moyens suffisants pour mener à om dit zeker tegen eind 2025 te realiseren?
bien ce chantier d’ici la fin 2025?
— Pourquoi l’obligation de retenue se limite-t-elle à — Waarom wordt de inhoudingsplicht beperkt tot twee
deux secteurs? Prévoit-on d’étendre celle-ci à d’autres sectoren? Zal er een uitbreiding komen?
secteurs?
B. Réponses du ministre B. Antwoorden van de minister
M. David Clarinval, vice-premier ministre et ministre De heer David Clarinval, vice-eersteminister en
des Classes moyennes et des Indépendants, rappelle minister van Middenstand, Zelfstandigen, kmo’s en
```

### chamber-55-3697-010 p-13c703deb02a8b788fd7a325 (context)

```text
que le problème de la fraude aux associés actifs avait Landbouw, Institutionele Hervormingen en Democratische
déjà été évoqué l’année dernière, et c’est la raison pour Vernieuwing, wijst erop dat fraude met werkende venno-
laquelle il semble plus que pertinent de mettre en œuvre ten reeds vorig jaar aan bod is gekomen. Het is dan ook
les mesures en projet. meer dan relevant om de maatregelen uit het ontwerp
ten uitvoer te leggen.
Mais d’autres techniques de fraude ont été identifiées, Maar er werden ook andere fraudetechnieken bloot-
comme par exemple le recours abusif au statut de pri- gelegd, zoals het onterechte gebruik van de primo-
mo-starter, qui permet notamment de bénéficier d’une starterstatus, die recht geeft op een sociale verzekering
couverture sociale et d’un titre de séjour. Cette fraude en een verblijfstitel. Tot voor kort vormde die fraude de
était jusqu’il y a peu la principale porte d’entrée de la voornaamste toegangspoort tot de sociale fraude in ons
fraude sociale dans notre pays, il y a été mis fin en modi- land. Via een aanpassing van de relevante bepalingen
fiant les dispositions pertinentes de l’arrêté royal n° 38 van koninklijk besluit nr. 38 van 27 juli 1967 werd daar
du 27 juillet 1967: désormais, les caisses d’assurances een einde aan gemaakt. Voortaan hebben de sociale-
sociales ont une vision claire de la situation au sein de verzekeringsfondsen inzake de aansluitingen onder de
leurs diverses branches locales de même qu’au sein des primo-starterstatus duidelijk zicht op de situatie binnen
autres caisses en ce qui concerne les affiliations sous hun verscheidene lokale takken én op de situatie bij de
statut de primo-starter, ce qui permet de lutter contre andere fondsen, waardoor kan worden opgetreden tegen
les inscriptions multiples ou successives. veelvuldige of opeenvolgende inschrijvingen.
Les dispositions en projet contiennent une mesure De bepalingen over de strijd tegen de sociale fraude
supplémentaire dans cet effort de lutte contre la fraude in het ontwerp van programmawet bevatten een extra
```

### chamber-55-3697-010 p-639eca220ece6a8bcc570024 (context)

```text
taux d’emploi. België en halen de werkzaamheidsgraad naar beneden.
Selon le CGG, 40 % des travailleurs indépendants Volgens het ABC bevinden zich onder de buitenlandse
étrangers sont de faux travailleurs indépendants. Cela zelfstandigen 40 % schijnzelfstandigen. Dit komt neer
représente 30.000 individus. Ce groupe ne cotise jamais op 30.000 casussen. Deze groep draagt nooit bij aan de
à la sécurité sociale et constitue un coût direct et indirect sociale zekerheid en berokkent het socialezekerheids-
pour le système de sécurité sociale. stelsel directe en indirecte kosten.
En outre, les créances impayées de cotisations sociales Daarnaast worden openstaande vorderingen aan
et d’impôts ne sont jamais ou presque jamais recouvrées sociale bijdragen en belastingen in het buitenland nooit
à l’étranger. Dans certains cas, ces indépendants sou- of amper ingevorderd. Soms willen deze zelfstandigen
haitent obtenir des droits de séjour, en combinaison ou verblijfsrechten verkrijgen, al dan niet in combinatie met
non avec des prestations sociales. Dans d’autres cas, il sociale voordelen. Soms gaat het over schijnzelfstandig-
s’agit de faux indépendants pour qui aucune cotisation heid waarop geen RSZ-bijdrage of belasting wordt geïnd.
ONSS ou aucune taxe n’est perçue. Par cas, le montant Per case loopt de niet ingevorderde bijdrage of belasting
non perçu s’élève en moyenne à 10.000 euros. Il s’agit gemiddeld op tot 10.000 euro. Er zijn 30.000 casussen.
de 30.000 cas. Selon l’intervenante, les intéressés font De sociale zekerheid loopt dus 300 miljoen euro mis,
donc perdre 300 millions d’euros à la sécurité sociale. aldus de spreekster.
Selon le groupe N-VA, cette mesure de la loi-pro- De N-VA-fractie vindt deze maatregel uit de program-
gramme est très insuffisante. Elle ne s’appliquera qu’à mawet een druppel op de hete plaat. De maatregel
deux secteurs. En outre, s’il a déjà des dettes au titre is van toepassing op slechts twee sectoren. Als er
de l’obligation de retenue à l’égard de l’ONSS et du bovendien al schulden bestaan in het kader van de
```

### chamber-55-3697-010 p-448779aab39c9265d543089e (cited)

```text
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/010 9
fisc, le sous-traitant concerné ne sera pas soumis à la inhoudingsverplichting van de RSZ en de fiscus, dan zal
nouvelle obligation de retenue. de betrokken onderaannemer niet worden onderworpen
aan de nieuwe inhoudingsplicht.
Mme Houtmeyers en conclut que pour 2024 et 2025, Mevrouw Houtmeyers concludeert dat voor 2024 en
cette mesure anti-fraude ne rapportera rien. Les recettes 2025 deze maatregel tegen fraudebestrijding helemaal
suffiront à couvrir le coût de cette nouvelle procédure niets oplevert. De opbrengsten zullen genoeg zijn om
mais ce n’est qu’à partir de 2026 qu’elle permettra de kosten van deze nieuwe procedure te dekken. Pas
d’engranger quelques millions de recettes. Les actions vanaf 2026 zal het resulteren in enkele miljoenen op-
se feront donc attendre alors que le problème est très brengst. De acties laten dus op zich wachten, terwijl het
actuel. probleem zeer actueel is.
L’intervenante pose les questions suivantes à propos Het commissielid stelt volgende vragen met betrek-
de ces articles: king tot deze artikels:
1) Pourquoi cette mesure est-elle introduite dans deux 1) Waarom wordt deze maatregel in twee sectoren
secteurs? Pourquoi cette restriction? ingevoerd? Vanwaar deze beperking?
2) De quels chiffres dispose-t-on en ce qui concerne 2) Wat zijn de beschikbare cijfers van fictieve aanslui-
les affiliations fictives? Le ministre a-t-il déjà calculé le tingen? Heeft de minister al berekend wat het potentieel
manque à gagner potentiel en matière de cotisations bedrag is aan gemiste inkomsten uit de sociale bijdragen
sociales et d’impôts? en belastingen?
```

### chamber-55-3697-010 p-2038e2e8972b70182d315992 (context)

```text
3) Les dettes impayées à l’étranger sont à peine 3) De openstaande schulden in het buitenland worden
récupérées, voire pas du tout. Ces dettes impayées sont amper of niet ingevorderd. Deze openstaande schulden
plutôt présentées comme des exceptions à l’égard de worden net aangehaald als uitzondering voor de nieuwe
la nouvelle obligation de retenue. C’est contradictoire. inhoudingsplicht. Dat is contradictorisch. Waarom is
Pourquoi cette mesure a-t-elle été prévue? deze maatregel van toepassing?
4) La nouvelle procédure exige un effort de la part 4) De nieuwe procedure vraagt een inspanning van
des caisses d’assurances sociales et de l’INASTI. Ils de socialeverzekeringsfondsen en de RSVZ. Zij krijgen
recevront pour cela 3 millions d’euros en 2024. Que hiervoor 3 miljoen euro in 2024. Waarvoor staan deze
représentent ces 3 millions d’euros? S’agit-il d’un coût 3 miljoen euro? Gaat het om een arbeidskost voor het
salarial pour le recrutement de nouveaux contrôleurs? aanwerven van nieuwe controleurs? Zijn deze mensen
Ces personnes ont-elles déjà été trouvées? al gevonden?
5) Le CGG indique qu’une solution structurelle sera 5) Het ABC geeft aan dat een structurele oplossing
nécessaire pour recouvrer les cotisations et les impôts nodig is om de openstaande invorderingen aan bijdragen
impayés à l’étranger. Que va-t-on entreprendre sur le en belastingen in het buitenland te innen. Wat zal er struc-
plan structurel dans les mois à venir? tureel nog ondernomen worden de komende maanden?
Le membre de la commission conclut de ce qui pré- Het commissielid besluit dat deze maatregel niet ge-
cède que cette mesure ne témoigne pas d’une approche tuigt van een krachtdadige aanpak. Ze zal de maatregel
vigoureuse. Elle la soutiendra, mais il faudra aller plus steunen, maar er moet meer gebeuren in de toekomst.
loin à l’avenir.
En ce qui concerne le soutien de la santé mentale Wat de ondersteuning van zelfstandigen op mentaal
```

## lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7

- inputSha256: `1846cef4c0cf7e831cd54b3b85b994b0d0300e202d516721a15eba973c60ab48`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7",
 "kind": "obligation",
 "title": "Royal decree of 27 December 2007 (as first published), article 2 § 1: conditions an entrepreneur had to meet to be registered as contractor",
 "actor": {
  "text": "Registration commission deciding on registration as contractor; applicant entrepreneur.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Registration as contractor is granted only to entrepreneurs meeting the article 2 § 1 conditions at the time of the commission's decision.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Enrolment in the Crossroads Bank for Enterprises as commercial or craft enterprise (or equivalent EEA register); enterprise number activated for VAT (or EEA VAT number for foreign applicants); identified as employer where applicable.",
   "evidenceIds": [
    "e3",
    "e4",
    "e5"
   ]
  },
  {
   "text": "Not bankrupt (save excusability or rehabilitation), not banned, no liability for debts of a bankrupt company in the previous five years, no serious or repeated infringements.",
   "evidenceIds": [
    "e6",
    "e7"
   ]
  },
  {
   "text": "No arrears of wages, taxes, prepayments, social security or subsistence-fund contributions; sufficient financial, administrative and technical means.",
   "evidenceIds": [
    "e8",
    "e10"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Sums covered by a duly respected repayment plan are not arrears.",
   "evidenceIds": [
    "e9"
   ]
  }
 ],
 "timing": [
  {
   "text": "Conditions assessed at the time of the registration commission's decision; several look back five years.",
   "evidenceIds": [
    "e2",
    "e7"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research proposition only; empty arrays do not establish absence of conditions. No executable rule.",
  "Source is the Belgian Official Gazette of 31 December 2007, fourth edition, a bilingual two-column PDF also containing unrelated acts; quotes are short French or Dutch fragments from one extracted line. Check the original page visually.",
  "Contractor registration (enregistrement / registratie) was later abolished; verify current law before any use. This proposition describes the text as first published only.",
  "Cross-check 2026-12-08: in the consolidated copy royal-decree-2007-12-27 art. 2 now designates meat-sector activities (text inserted by the royal decree of 22.10.2013, in force 1 November 2013, p-01d0268de2b5560e05ca3ee9, p-c3c0428bd2f35442e56d5fdb), so the original registration text of art. 2 survives only in the gazette copy. Article 2 §§ 2-4 extend registration to temporary/internal/civil partnerships, approved social-economy enterprises and approved temporary-work agencies (neighbouring passages, not cited). Conditions 1°, 6°, 7°, 9°, 10° and 13° are summarised but only partly quoted.",
  "Cross-check 2026-12-08: royal-decree-2007-12-27 (consolidated, amendments published up to 12.02.2026) shows the registration articles 4 to 18 as repealed by the royal decree of 3 August 2012, in force 1 September 2012 (e.g. p-209820b78b043e864cdc7609, p-4ec1b005ec0dc766170b4a1c), and social-security-act-1969 art. 30bis (Justel text updated to 02.07.2026) shows § 1, 5° and § 2 as repealed by the Act of 7 November 2011, in force 1 September 2012 (p-2e81f493b150b2b7a3791242). The act that removed registration from the Income Tax Code 1992 is not archived."
 ],
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-d2071c64-671b-403c-ba2f-cf46b0781181"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-1d90a79dc6ea6073883c4dc6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 2. § 1er. L’enregistrement comme entrepreneur n’est accordé"
  },
  {
   "id": "e2",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-1d90a79dc6ea6073883c4dc6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "qu’aux entrepreneurs qui, au moment de la décision de la commission"
  },
  {
   "id": "e3",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-1d90a79dc6ea6073883c4dc6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2° pour une activité visée à l’article 1er, être inscrit, soit dans la"
  },
  {
   "id": "e4",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-8e3ad3ac1300f77695d06d6e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "3° a. soit disposer d’un numéro d’entreprise attribué par la Banque-"
  },
  {
   "id": "e5",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-8e3ad3ac1300f77695d06d6e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "4° le cas échéant, être identifié comme employeur conformément aux"
  },
  {
   "id": "e6",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-e3850be47fa7c1f7de2bd9a2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "5° ne pas se trouver en état de faillite, sauf en cas d’excusabilité ou de"
  },
  {
   "id": "e7",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-e3850be47fa7c1f7de2bd9a2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "8° durant la période de cinq ans précédant la décision de la"
  },
  {
   "id": "e8",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-d5ce6fb1c3431e5e1f2d78b9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "11° ne pas être redevable d’arriérés de salaires, d’impôts, de"
  },
  {
   "id": "e9",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-d5ce6fb1c3431e5e1f2d78b9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "sommes pour lesquelles il existe un plan d’apurement dûment respecté;"
  },
  {
   "id": "e10",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-25aae485c36a402d9a2cc375",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "12° avoir les moyens financiers, administratifs et techniques suffi-"
  }
 ]
}
```

### royal-decree-2007-12-27-gazette p-cf73224791fa23401e836c4a (context)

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

### royal-decree-2007-12-27-gazette p-1d90a79dc6ea6073883c4dc6 (cited)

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

### royal-decree-2007-12-27-gazette p-8e3ad3ac1300f77695d06d6e (context)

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

### royal-decree-2007-12-27-gazette p-e3850be47fa7c1f7de2bd9a2 (context)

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

### royal-decree-2007-12-27-gazette p-d5ce6fb1c3431e5e1f2d78b9 (context)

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

### royal-decree-2007-12-27-gazette p-25aae485c36a402d9a2cc375 (context)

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

### royal-decree-2007-12-27-gazette p-d42e2a95c16ac8cc4e8234f4 (context)

```text
§ 2. L’enregistrement comme entrepreneur est également accordé aux § 2. De registratie als aannemer wordt eveneens verleend aan
sociétés momentanées, aux sociétés internes et aux sociétés de droit tijdelijke handelsvennootschappen, aan stille handelsvennootschappen
commun dont les associés qui exercent une activité visée à l’article 1er of aan maatschappen waarvan de deelgenoten, die een in artikel 1
remplissent les conditions fixées au § 1er. vermelde werkzaamheid verrichten, voldoen aan de in § 1 gestelde
voorwaarden.
```

## lk-ff882596-407a-477e-9f85-2c5ba683ca3f

- inputSha256: `8b11c971c3018d8d259d53adbb6609310b15eff0030dbd9e44910f07b8cdfc39`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-ff882596-407a-477e-9f85-2c5ba683ca3f",
 "kind": "deadline",
 "title": "Royal decree 27 December 2007 art. 5 §1, last paragraphs: enterprise counter requests missing documents and sets the deadline",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-d2071c64-671b-403c-ba2f-cf46b0781181"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-b04df1aafecf56af98f92134",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In voorkomend geval vraagt het ondernemingsloket aan de aanvra-"
  },
  {
   "id": "e2",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-b04df1aafecf56af98f92134",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het ondernemingsloket bepaalt de termijn binnen dewelke de"
  },
  {
   "id": "e3",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-8eac12a61656e65e57edb4c5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "stukken moeten worden voorgelegd."
  }
 ],
 "actor": {
  "text": "Enterprise counter (ondernemingsloket) filing a contractor registration application.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Request missing documents, or documents for which no useful data is in the Crossroads Bank for Enterprises or another accessible public database, from the applicant.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "The counter sets the period within which the documents must be produced; no fixed number of days is stated.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.",
  "Concerns the contractor registration regime executing arts. 400–401 of the Income Tax Code 1992 and art. 30bis of the Act of 27 June 1969; the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows arts. 4 to 18 repealed by the royal decree of 3 August 2012 (art. 1), in force 1 September 2012. Historical context only; do not build a registration check on it.",
  "Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.",
  "Second-reader check 2026-12-08: the limitation said the end of the registration regime was not verified in this archive; the consolidated text is archived and is now cited. Art. 5 is repealed from 1 September 2012 (royal decree of 3 August 2012, art. 1). Claims unchanged; they describe the first publication only.",
  "Follow-up 2026-12-09: the registration articles 4 to 18 (including this one) are shown as repealed by royal decree 2012-08-03/08, art. 1, in force 1 September 2012 (consolidated text royal-decree-2007-12-27, passage p-81f50f6e86ef4be7f3769694); there is no current registration rule in this decree, so no proposition states one."
 ]
}
```

### royal-decree-2007-12-27-gazette p-6dbd796f4e58768db2d5db8b (context)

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

### royal-decree-2007-12-27-gazette p-b04df1aafecf56af98f92134 (cited)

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

### royal-decree-2007-12-27-gazette p-8eac12a61656e65e57edb4c5 (context)

```text
doivent être produites. stukken moeten worden voorgelegd.
```

### royal-decree-2007-12-27-gazette p-a2c384e0d588b4b090f12f96 (context)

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

## lk-0233dfbc-d6b1-4976-99bf-80a6c300e51b

- inputSha256: `544fa5eca3cd3d07784bec5b08ebfad3bc7631c9def708c5cd9762fd05f7c980`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-0233dfbc-d6b1-4976-99bf-80a6c300e51b",
 "kind": "prohibition",
 "title": "No paid-sportsperson employment contract below the minimum age set under the Act of 24 February 1978",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-436105e921b38c5a30d79880",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "mogen niet worden tewerkgesteld krachtens een arbeidsovereenkomst voor betaalde sportbeoefenaars."
  }
 ],
 "actor": {
  "text": "Employer of a person below the age limit set in or under art. 6 of the Act of 24 February 1978 on paid sportspersons.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Must not employ that person under an employment contract for paid sportspersons.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).",
  "The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.",
  "Not relevant to construction; the age limit itself is not in this source.",
  "The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.",
  "No executable rule; empty collections do not imply absence of further conditions or exceptions."
 ]
}
```

### labour-act-1971 p-c41018141022578d322ead46 (context)

```text
Art. 10.De Koning kan het verrichten van gevaarlijke of ongezonde arbeid aan [1 ...]1 jeugdige werknemers verbieden of afhankelijk maken van de inachtneming van bepaalde beschermingsmaatregelen.
----------
(1)<W 2010-04-28/01, art. 116, 029; Inwerkingtreding : 20-05-2010>
```

### labour-act-1971 p-436105e921b38c5a30d79880 (cited)

```text
Art. 10bis. <W 24-02-1978, art. 12> De personen die de leeftijdsgrens, bepaald in of in uitvoering van artikel 6 van de wet van 24 februari 1978, betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars niet bereikt hebben, mogen niet worden tewerkgesteld krachtens een arbeidsovereenkomst voor betaalde sportbeoefenaars.
HOOFDSTUK III. - Arbeids- en rusttijden.
Afdeling 1. - Zondagsrust.
```

### labour-act-1971 p-c7f7c64dcd1660ca97aed747 (context)

```text
Art. 11. Het is verboden werknemers 's zondags tewerk te stellen.
```

## lk-31d17ac8-f21a-472d-bb0b-6c8bdc745701

- inputSha256: `b6460d05841ba632a074df75e8cff035a6b592e4a1f9445977e5439b835819fd`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-31d17ac8-f21a-472d-bb0b-6c8bdc745701",
 "kind": "reference",
 "title": "RSZ evaluation reports on Dimona for occasional workers due by 15 October 2007 and 1 March 2009",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-416033577be867e70ff52c00",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Tegen uiterlijk 15 oktober 2007 bezorgt de Rijksdienst voor Sociale Zekerheid aan de Minister van Sociale Zaken, aan de Minister van Werk alsook aan de Nationale Arbeidsraad een evaluatieverslag over dit stelsel van DIMONA voor gelegenheidswerknemers."
  },
  {
   "id": "e2",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-416033577be867e70ff52c00",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Tegen uiterlijk 1 maart 2009 bezorgt de Rijksdienst voor Sociale Zekerheid"
  }
 ],
 "actor": {
  "text": "RSZ/ONSS.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Had to deliver evaluation reports on Dimona for occasional workers (traceability of corrections and cancellations, feedback per employer, inspection of late corrections) to the ministers and the National Labour Council.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "By 15 October 2007, and by 1 March 2009 for hotel and catering occasional workers.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).",
  "Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked. The archived HTML renders legacy-encoded characters as U+FFFD; quotes keep them.",
  "Historical; deadlines have passed. No obligation for employers.",
  "No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation."
 ]
}
```

### dimona-royal-decree-2002 p-36cadf589131f2f9fab1d2ae (context)

```text
Art. 9sexies. <ingevoegd bij KB 2006-07-01/62, art. 2; Inwerkingtreding : 01-07-2006> Een DIMONA-aangifte kan tot het einde van de kalenderdag waarop deze betrekking heeft worden geannuleerd.
Als de DIMONA-aangifte sloeg op een periode die twee kalenderdagen of meer bestrijkt, dient deze te worden geannuleerd uiterlijk op het einde van de eerste kalenderdag van de prestatie dat was voorzien.
```

### dimona-royal-decree-2002 p-416033577be867e70ff52c00 (cited)

```text
Art. 9septies.[1 � 1. Tegen uiterlijk 15 oktober 2007 bezorgt de Rijksdienst voor Sociale Zekerheid aan de Minister van Sociale Zaken, aan de Minister van Werk alsook aan de Nationale Arbeidsraad een evaluatieverslag over dit stelsel van DIMONA voor gelegenheidswerknemers.
Dit evaluatierapport moet betrekking hebben op wat volgt :
- de traceerbaarheid van de corrigerende aangiften en de annuleringen;
- de feedback per werkgever, uitgevoerd door het bestuur van de sociale zekerheid, met name over de annuleringen van de DIMONA;
- een onderzoek door de inspectiediensten van de gevallen waarin de werkgevers hun corrigerende aangifte of de annulering te laat verrichten en de redenen die de werkgevers daarvoor geven.
In dat opzicht moeten duidelijke stromen worden ge�dentificeerd om de anomalie�n en de eventuele technieken voor afspraken tussen werkgevers en werknemers aan het licht te brengen.
� 2. Tegen uiterlijk 1 maart 2009 bezorgt de Rijksdienst voor Sociale Zekerheid aan de Minister van Sociale Zaken, aan de Minister van Werk alsook aan de Nationale Arbeidsraad een evaluatieverslag over het stelsel van DIMONA dat vanaf 1 juli 2007 van kracht is voor de gelegenheidswerknemers in de sector van het hotelbedrijf.
Dit evaluatierapport moet betrekking hebben op de elementen vermeld in � 1, lid 2 en 3.]1
----------
(1)<KB 2007-04-30/42, art. 6, 008; Inwerkingtreding : 01-07-2007>
```

### dimona-royal-decree-2002 p-df488782640fee1bf1dbb84f (context)

```text
Art. 9octies.
<Opgeheven bij KB 2013-11-12/06, art. 7, 013; Inwerkingtreding : 01-10-2013>
```

