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
  "seconds": 11.9,
  "detail": "run by the remote factory executor at 0062d68bb4057f2e8bc96cc05473621a1d431e22"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.1,
  "detail": "run by the remote factory executor at 0062d68bb4057f2e8bc96cc05473621a1d431e22"
 }
]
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

## lk-1533ed81-cab7-43d6-82eb-049ba1443ba9

- inputSha256: `7c76acae8c04c0a1708c108ac5aa26a0723423a25c690f01e07452e70851655c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-1533ed81-cab7-43d6-82eb-049ba1443ba9",
 "kind": "obligation",
 "title": "Additional Dimona data for occasional workers in horticulture, agriculture, funeral services, agency work and hotel and catering: daily start and end times",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-05e73db9aed7743d13a7601d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor de gelegenheidswerknemers die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :"
  },
  {
   "id": "e2",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-05e73db9aed7743d13a7601d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1� het tijdstip van het begin van de prestatie;"
  },
  {
   "id": "e3",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-05e73db9aed7743d13a7601d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2� ofwel het tijdstip van het begin van de prestatie in het geval van een dagblok."
  },
  {
   "id": "e4",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-05e73db9aed7743d13a7601d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Een dagblok stemt overeen met prestaties van 6 uur en meer."
  },
  {
   "id": "e5",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-05e73db9aed7743d13a7601d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "dit artikel uitbreiden of beperken tot de gelegenheidswerknemers en hun werkgevers die ressorteren onder de door Hem gespecificeerde sectoren."
  }
 ],
 "actor": {
  "text": "Employers under the joint committees for horticulture, agriculture, funeral undertakings, agency work, and hotel and catering, for occasional workers.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Must declare per day, with the art. 4 data, the start and end times of the work; in hotel and catering, either start and end times or only the start time for a day block.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "The King may extend or restrict the article to specified sectors.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "A day block corresponds to work of 6 hours or more.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "limitations": [
  "Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).",
  "Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked. The archived HTML renders legacy-encoded characters as U+FFFD; quotes keep them.",
  "Not applicable to PC 124 construction on this text; recorded because it shows Dimona's hour-level declaration model and correction deadlines (arts. 9ter, 9quinquies).",
  "No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation."
 ]
}
```

### dimona-royal-decree-2002 p-9da2fa795c9dced0061bb348 (context)

```text
Art. 5. <Ingevoegd bij KB 2005-10-14/38, art. 2; Inwerkingtreding : 01-01-2006> Samen met de gegevens opgesomd in artikel 4 deelt de werkgever die ressorteert onder het Paritair Comit� voor het bouwbedrijf de volgende gegevens mee :
1� de nummers van de kaarten, bedoeld in artikel 137, � 4, tweede lid van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;
2� een aanduiding van de hoedanigheid van de werknemer, indien het gaat om personen bedoeld in artikel 4 van voormeld koninklijk besluit van 28 november 1969.
```

### dimona-royal-decree-2002 p-05e73db9aed7743d13a7601d (cited)

```text
Art. 5bis.[1 � 1. [2 Voor de toepassing van dit besluit wordt verstaan onder gelegenheidswerknemers, de werknemers bedoeld bij [3 artikel 2/4 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en bij]3 artikel 8bis en artikel 31ter, eerste lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]2
� 2. De werkgever die ressorteert onder het Paritair Comit� [3 voor het tuinbouwbedrijf, het paritair comit� voor de landbouw, het paritair comit� voor de begrafenisondernemingen]3 of onder het paritair comit� voor de uitzendarbeid, deelt, voor de gelegenheidswerknemers die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1� het tijdstip van het begin van de prestatie;
2� het tijdstip van het einde van de prestatie.
� 3. [2 De werkgever die ressorteert onder het Paritair Comit� voor het hotelbedrijf of onder het paritair comit� voor de uitzendarbeid indien de gebruiker ressorteert onder het Paritair Comit� voor het hotelbedrijf, deelt, voor de gelegenheidswerknemers zoals bedoeld in artikel 31ter van het koninklijk besluit van 28 november 1969, die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1� ofwel het tijdstip van het begin van de prestatie en het tijdstip van het einde van de prestatie;
2� ofwel het tijdstip van het begin van de prestatie in het geval van een dagblok.
Een dagblok stemt overeen met prestaties van 6 uur en meer.
De werkgever die ressorteert onder het Paritair Comit� voor de uitzendarbeid en die gelegenheidswerknemers tewerkstelt bij een gebruiker die ressorteert onder het paritair comit� voor het hotelbedrijf, moet het ondernemingsnummer en het Paritair Comit� van de gebruiker vermelden.]2 ]1
[3 � 4. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, dit artikel uitbreiden of beperken tot de gelegenheidswerknemers en hun werkgevers die ressorteren onder de door Hem gespecificeerde sectoren.]3
----------
(1)<KB 2007-04-30/42, art. 5, 008; Inwerkingtreding : 01-07-2007>
(2)<KB 2013-11-12/06, art. 6, 013; Inwerkingtreding : 01-10-2013>
(3)<W 2018-12-21/49, art. 50, 021; Inwerkingtreding : 01-04-2019>
```

### dimona-royal-decree-2002 p-64104650f21c35c487e74712 (context)

```text
Art. 6.[1 � 1.]1 Samen met de gegevens opgesomd in de artikelen 4 en 5 deelt de werkgever die ressorteert onder het Paritair Comit� voor de uitzendarbeid de volgende gegevens mee :
1� de datum van aanvang van tewerkstelling bij de gebruiker;
2� de datum van het einde van de tewerkstelling bij de gebruiker;
3� het nummer waaronder de gebruiker is ingeschreven bij de instelling. Zo dit nummer niet voorhanden is, vermeldt de werkgever, indien het een natuurlijk persoon betreft, zijn naam, voornaam en hoofdverblijfplaats, ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling. Indien het een rechtspersoon betreft, vermeldt hij de maatschappelijke benaming, de rechtsvorm en de maatschappelijke zetel ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling;
4� het nummer van het Paritair Comit� voor de uitzendarbeid;
5� in voorkomend geval, het bewijs zoals bepaald door de instelling dat de sociale identiteitskaart elektronisch werd gelezen.
(6� per dag, indien de uitzendkracht is tewerkgesteld als gelegenheidswerknemer bij een gebruiker die ressorteert onder het paritair comit� van het hotelbedrijf, de landbouw of het tuinbouwbedrijf :
1� het tijdstip van het begin van de prestaties;
2� het tijdstip van het einde van de prestaties.) <KB 2005-10-14/38, art. 3, 007; Inwerkingtreding : 01-07-2006>
[1 � 2. In afwijking van paragraaf 1 deelt de werkgever die onder het Paritair Comit� voor uitzendarbeid valt en die een werknemer aanwerft met een overeenkomst voor onbepaalde duur met toepassing van artikel 8ter van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laatste op het moment waarop de werknemer zijn prestaties aanvat, de in artikel 4 en 5 opgesomde gegevens mee.
Voor uitzendopdrachten toevertrouwd aan een werknemer met een overeenkomst voor onbepaalde duur deelt de werkgever het identificatienummer van de werknemer, bedoeld in artikel 8 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, of, indien dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer mee, evenals de in � 1 opgesomde gegevens, met uitzondering van de gegevens die reeds in het bezit zijn van de instelling die de bijdragen int.]1
----------
(1)<W 2017-09-30/01, art. 42, 019; Inwerkingtreding : 16-10-2017>
```

## lk-883752e0-a43d-432d-a5b7-f221dab1f76e

- inputSha256: `d8ff0ffd5d868e7552ae1f3634bc1ccc46fc25b611b5ba83a9dfd896ac3b2297`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-883752e0-a43d-432d-a5b7-f221dab1f76e",
 "kind": "obligation",
 "title": "Child performers: written individual derogation required beforehand, answered within one month and shown on request",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-6b4a079e62415b622caf782f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Een individuele afwijking kan enkel toegestaan worden nadat de schriftelijke aanvraag aan een onderzoek werd onderworpen."
  },
  {
   "id": "e2",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-6b4a079e62415b622caf782f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De individuele afwijking kan enkel schriftelijk worden toegestaan."
  },
  {
   "id": "e3",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-0ec5088b892517cd43f0ded6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het is verboden het kind een werkzaamheid bedoeld in artikel 7.2 te doen of laten uitvoeren vooraleer de aanvrager van de bevoegde ambtenaar daartoe een schriftelijke individuele afwijking heeft bekomen."
  },
  {
   "id": "e4",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-0ec5088b892517cd43f0ded6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De bevoegde ambtenaar moet antwoorden binnen een termijn van hoogstens"
  },
  {
   "id": "e5",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-0ec5088b892517cd43f0ded6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "maand, te rekenen van de indiening van de geldige aanvraag."
  },
  {
   "id": "e6",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-0f07f6c1861030e82e10e41e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "moet, op het ogenblik en de plaats waar het kind de werkzaamheid uitvoert, door de aanvrager of de persoon die hij daartoe aangewezen heeft aan de officieren van gerechtelijke politie of aan de bij artikel 49 bedoelde personen vertoond worden op hun verzoek."
  },
  {
   "id": "e7",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-6b4a079e62415b622caf782f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij het Mininisterie van Tewerkstelling en Arbeid wordt een Adviesraad Kinderarbeid opgericht."
  },
  {
   "id": "e8",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-1c1aa5f9cdfd7bbb7db4ce61",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "als acteur, figurant, zanger, muzikant of danser aan uitvoeringen van culturele, wetenschappelijke, opvoedkundige of artistieke aard"
  },
  {
   "id": "e9",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-9f7469cc6cb38d950e3de93f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De aanvraag tot het bekomen van een individuele afwijking kan enkel ingediend worden door een natuurlijke persoon die in Belgi"
  }
 ],
 "actor": {
  "text": "Applicant (the natural person resident in Belgium responsible for organising the activity) who wants a child to take part in an activity listed in art. 7.2 (cultural, artistic, media, photo or fashion performances).",
  "evidenceIds": [
   "e3",
   "e8",
   "e9"
  ]
 },
 "action": {
  "text": "Obtains a written individual derogation from the competent official before the child performs, after a written request has been examined; shows the written derogation at the time and place of the activity to judicial police officers or social inspectors on request.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e6"
  ]
 },
 "conditions": [
  {
   "text": "A Child Labour Advisory Council at the Ministry advises on general questions and, at the official's request, on individual requests and their follow-up.",
   "evidenceIds": [
    "e7"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "The official answers within at most one month from filing a valid request.",
   "evidenceIds": [
    "e4",
    "e5"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).",
  "The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.",
  "Not relevant to construction work, for which no derogation is possible under art. 7.2's list; recorded because it is in the assigned package.",
  "The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.",
  "No executable rule; empty collections do not imply absence of further conditions or exceptions.",
  "Second-reader check 2026-12-09: the actor description came from art. 7.6, which was not cited; added evidence e9 (art. 7.6) and corrected 'person' to 'natural person', as the text allows only a natural person domiciled in Belgium to apply. Also compared with the archived Act of 18 May 2026 (labour-act-2026-05-18, the amending Act, not a consolidation): its arts. 11 to 16 change only arts. 35 to 38 of the Labour Act, and the cited consolidation already carries those changes (version 050, in force 1 June 2026), so the cited wording is unchanged by it."
 ]
}
```

### labour-act-1971 p-9f7469cc6cb38d950e3de93f (context)

```text
Art. 7.6. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Een individuele afwijking kan enkel toegestaan worden wanneer een schriftelijke aanvraag daartoe werd ingediend.
De aanvraag tot het bekomen van een individuele afwijking kan enkel ingediend worden door een natuurlijke persoon die in Belgi� zijn woonplaats heeft en die de verantwoordelijkheid heeft voor het organiseren van een activiteit in het kader waarvan het kind een in artikel 7.2 bedoelde werkzaaheid zal uitvoeren.
```

### labour-act-1971 p-6b4a079e62415b622caf782f (cited)

```text
Art. 7.7. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Een individuele afwijking kan enkel toegestaan worden nadat de schriftelijke aanvraag aan een onderzoek werd onderworpen.
2. De individuele afwijking kan enkel schriftelijk worden toegestaan.
3. Bij het Mininisterie van Tewerkstelling en Arbeid wordt een Adviesraad Kinderarbeid opgericht.
De Koning bepaalt de samenstelling en de werkwijze van deze Raad.
4. De Adviesraad Kinderarbeid heeft tot opdracht :
4.1. aan de Minister van Tewerkstelling en Arbeid en aan de bevoegde ambtenaren, hetzij uit eigen beweging, hetzij op hun aanvraag, advies uit te brengen of voorstellen te doen inzake de algemene vraagstukken betreffende de kinderarbeid in de vorm van verslagen die de verschillende in zijn midden uiteengezette standpunten weergeven;
4.2. op vraag van de bevoegde ambtenaar hem van advies te dienen bij het onderzoek van de aanvraag en de opvolging van de naleving van de toegestane individuele afwijking;
4.3. de documentatie in verband met kinderarbeid te verzamelen;
4.4. het onderzoek op het gebied van de kinderarbeid te co�rdineren, op te volgen en te evalueren;
4.5. een jaarverslag op te stellen over zijn activiteiten en over de toepassing van de wetgeving op de kinderarbeid. Dit jaarverslag moet aan de Minister van Tewerkstelling en Arbeid en aan de Nationale Arbeidsraad worden toegezonden.
De Koning kan, bij een in Ministerraad overlegd besluit, de opdrachten van deze Adviesraad uitbreiden.
5. Bij het onderzoek van de aanvraag en de opvolging van de naleving van de toegestane individuele afwijking kan de bevoegde ambtenaar zich laten bijstaan door ��n of meer deskundigen of door de Adviesraad Kinderarbeid.
```

### labour-act-1971 p-45521bacb179f4b394b39679 (context)

```text
Art. 7.8. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> In de individuele afwijking bepaalt de bevoegde ambtenaar bijkomende bijzondere voorwaarden voor het uitvoeren van de werkzaamheden bedoeld bij artikel 7.2.
2. Deze bijkomende bijzondere voorwaarden hebben onder meer betrekking op :
2.1. het geheel van de voorwaarden in verband met het aanvangs- en het einduur, de duur en de frequentie van de werkzaamheden waarvoor een individuele afwijking kan worden toegestaan, met inbegrip van de voorbereidingen en de wacht- en rusttijden, alsmede in verband met de reistijden;
2.2. de begeleiding en de opvang van het kind tijdens deze werkzaamheden, met inbegrip van de voorbereidingen en de wacht- en rusttijden, alsmede tijdens de reistijden;
2.3. het schoolverzuim; een individuele afwijking kan enkel worden toegestaan indien een dergelijk verzuim onontbeerlijk is om de betrokken werkzaamheid te kunnen uitvoeren en nadat daaromtrent het advies van het betrokken schoolhoofd werd ingewonnen;
2.4. de verplichting om het kind een deskundigenonderzoek te laten ondergaan of een begeleiding te voorzien door een deskundige, inzonderheid wanneer de kans op het cre�ren van een zogenaamde kindster re�el is;
2.5. het sluiten van de nodige verzekeringen;
2.6. de maatregelen die de aanvrager moet treffen om te voorkomen dat het uitvoeren van de werkzaamheid waarvoor de individuele afwijking wordt toegestaan een nadelige invloed heeft op de ontwikkeling van het kind op pedagogisch, intellectueel en sociaal vlak, zijn fysieke, psychische en morele integriteit in gevaar brengt of schadelijk is voor enig aspect van zijn welzijn;
2.7. de vaststelling van het feit of het kind al dan niet instemt met het uitvoeren van de werkzaamheid waarbij aan de mening van het kind passend belang wordt gehecht in overeenstemming met zijn leeftijd en rijpheid.
```

### labour-act-1971 p-0ec5088b892517cd43f0ded6 (cited)

```text
Art. 7.9. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Het is verboden het kind een werkzaamheid bedoeld in artikel 7.2 te doen of laten uitvoeren vooraleer de aanvrager van de bevoegde ambtenaar daartoe een schriftelijke individuele afwijking heeft bekomen.
De bevoegde ambtenaar moet antwoorden binnen een termijn van hoogstens ��n maand, te rekenen van de indiening van de geldige aanvraag.
```

### labour-act-1971 p-0f07f6c1861030e82e10e41e (context)

```text
Art. 7.10. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> De schriftelijke individuele afwijking die de aanvrager ontvangen heeft van de bevoegde ambtenaar moet, op het ogenblik en de plaats waar het kind de werkzaamheid uitvoert, door de aanvrager of de persoon die hij daartoe aangewezen heeft aan de officieren van gerechtelijke politie of aan de bij artikel 49 bedoelde personen vertoond worden op hun verzoek.
```

### labour-act-1971 p-abb8772fdeca0eb1eabd55b5 (context)

```text
Art. 7.11. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Het is verboden als tussenpersoon of bemiddelaar, al dan niet tegen vergoeding, voorstellen te doen, rechtshandelingen te stellen of reclame te maken ten einde werkzaamheden bedoeld bij artikel 7.2, waarvoor geen individuele afwijking gevraagd wordt, te bevorderen of mee helpen tot stand te brengen.
Onderafdeling 4. - Loon.
```

### labour-act-1971 p-0e1bab590e7724cb8fa67aa9 (context)

```text
Art. 7.1. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Het is verboden kinderen arbeid te doen of laten verrichten of enige werkzaamheid buiten het kader van hun opvoeding of vorming te doen of laten uitvoeren.
2. Het is in ieder geval verboden kinderen enige werkzaamheid te doen of laten uitvoeren die een nadelige invloed kan hebben op de ontwikkeling van het kind op pedagogisch, intellectueel of sociaal vlak, zijn fysieke, psychische of morele integriteit in gevaar brengt of die schadelijk is voor enig aspect van zijn welzijn.
Onderafdeling 3. - Individuele afwijking.
```

### labour-act-1971 p-1c1aa5f9cdfd7bbb7db4ce61 (cited)

```text
Art. 7.2. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Individuele afwijkingen van het verbod van het doen of laten uitvoeren van werkzaamheden door kinderen kunnen enkel worden toegestaan voor de medewerking van kinderen :
1.1. als acteur, figurant, zanger, muzikant of danser aan uitvoeringen van culturele, wetenschappelijke, opvoedkundige of artistieke aard, zoals onder andere :
a) toneel, opera, operette, ballet of circus;
b) dans-, muziek- of zangwedstrijden of enige andere podiumwedstrijd of -activiteit;
1.2. als acteur, figurant, zanger, muzikant of model aan beeld- of klankregistraties of rechtstreekse uitzendingen voor radio of televisie, al dan niet voor reclamedoeleinden;
1.3. als figurant of model aan fotosessies, al dan niet voor reclamedoeleinden;
1.4. als model of figurant aan modeshows en voorstellingen van collecties klederen.
2. De Koning kan, bij een in Ministerraad overlegd besluit, de opsomming van de gevallen waarin individuele afwijkingen kunnen worden toegestaan beperken of uitbreiden.
```

### labour-act-1971 p-5d0a561bb84f5e46f9d4566b (context)

```text
Art. 7.3. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> De bij artikel 7.2 bedoelde individuele afwijkingen kunnen enkel worden toegestaan op voorwaarde dat :
1.1. de persoon die de individuele afwijking aanvraagt zich ertoe verbindt erop toe te zien dat het uitvoeren van de bij artikel 7.2 bedoelde werkzaamheid, waarvoor de afwijking aangevraagd wordt, geen nadelige invloed heeft op de ontwikkeling van het kind op pedagogisch, intellectueel en sociaal vlak, zijn fysieke, psychische en morele integriteit niet in gevaar brengt en niet schadelijk is voor enig aspect van zijn welzijn;
1.2. de vader, moeder of de voogd, voorafgaand hun schriftelijke toelating geven voor het uitvoeren van deze werkzaamheid;
1.3. de in 1.1 bedoelde aanvrager zich ertoe verbindt de bijkomende algemene voorwaarden die de Koning kan bepalen voor het uitvoeren van deze werkzaamheid, na te leven;
1.4. de in 1.1 bedoelde aanvrager zich ertoe verbindt de bijkomende bijzondere voorwaarden die in de individuele afwijking kunnen bepaald worden voor het uitvoeren van deze werkzaamheid, na te leven.
2. Deze individuele afwijkingen worden maar toegestaan voor een bepaalde tijd en voor een bepaalde werkzaamheid.
```

### labour-act-1971 p-89d4f0389f29a19cc1a11f78 (context)

```text
Art. 7.5. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> De Koning stelt de nadere procedureregelen vast tot het verkrijgen van de in artikel 7.2 bedoelde individuele afwijking.
Hij wijst de ambtenaren aan die deze individuele afwijkingen kunnen toestaan.
```

## lk-12652118-1aff-4fa8-9e1b-4f04c856b794

- inputSha256: `324911b605c13449fa378b89b0f0149be4f75c91a062b7de9b39b1be098748dd`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-12652118-1aff-4fa8-9e1b-4f04c856b794",
 "kind": "threshold",
 "title": "Quorum and unanimity for joint committee deliberations",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "collective-agreements-act-1968",
   "sourceSha256": "9bcdab92898a6c477cf8022c6c885244cf3c0e76ce70fc0312b9039ffadacd30",
   "passageId": "p-530ea54b11f6643ccc3e97ba",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De paritaire comit�s en subcomit�s beraadslagen en beslissen alleen dan geldig"
  },
  {
   "id": "e2",
   "sourceId": "collective-agreements-act-1968",
   "sourceSha256": "9bcdab92898a6c477cf8022c6c885244cf3c0e76ce70fc0312b9039ffadacd30",
   "passageId": "p-530ea54b11f6643ccc3e97ba",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "wanneer ten minste de helft van de gewone of plaatsvervangende leden die de werkgevers vertegenwoordigen, en de helft van de gewone of plaatsvervangende leden die de werknemers vertegenwoordigen, aanwezig zijn."
  },
  {
   "id": "e3",
   "sourceId": "collective-agreements-act-1968",
   "sourceSha256": "9bcdab92898a6c477cf8022c6c885244cf3c0e76ce70fc0312b9039ffadacd30",
   "passageId": "p-530ea54b11f6643ccc3e97ba",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Mits akkoord van alle organisaties bij de aanvang van de vergadering en op basis van een beslissing van de voorzitter"
  },
  {
   "id": "e4",
   "sourceId": "collective-agreements-act-1968",
   "sourceSha256": "9bcdab92898a6c477cf8022c6c885244cf3c0e76ce70fc0312b9039ffadacd30",
   "passageId": "p-530ea54b11f6643ccc3e97ba",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De beslissingen worden genomen bij eenparigheid van stemmen van de aanwezige leden, tenzij een bijzondere wet het anders bepaald."
  },
  {
   "id": "e5",
   "sourceId": "collective-agreements-act-1968",
   "sourceSha256": "9bcdab92898a6c477cf8022c6c885244cf3c0e76ce70fc0312b9039ffadacd30",
   "passageId": "p-530ea54b11f6643ccc3e97ba",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(1)<KB 37 2020-06-24/10, art. 3, 030; Inwerkingtreding : 03-07-2020>"
  }
 ],
 "actor": {
  "text": "Joint committees and subcommittees.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Deliberate and decide validly only when at least half of the employer members and half of the employee members (full or substitute) are present; decisions are unanimous among members present unless a special law provides otherwise.",
  "evidenceIds": [
   "e1",
   "e2",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "With agreement of all organisations at the start and a chair's decision, one member per represented organisation on each side suffices.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "timing": [
  {
   "text": "Current wording in force 3 July 2020 per footnote.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "quantities": [
  {
   "text": "At least half of each side present.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "limitations": [
  "Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).",
  "The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.",
  "Internal procedure of joint bodies; no direct effect on Flie's behaviour.",
  "No executable rule; empty collections do not imply absence."
 ]
}
```

### collective-agreements-act-1968 p-e1cd8d157d07028de53eb471 (context)

```text
Art. 46. De Koning bepaalt de toekenningsvoorwaarden en het bedrag van de vergoedingen die worden toegekend aan de voorzitters, ondervoorzitters, leden en secretarissen van de paritaire comit�s en subcomit�s.
AFDELING III. _ WERKING.
```

### collective-agreements-act-1968 p-530ea54b11f6643ccc3e97ba (cited)

```text
Art. 47.[1 � 1. De paritaire comit�s en subcomit�s beraadslagen en beslissen alleen dan geldig, wanneer ten minste de helft van de gewone of plaatsvervangende leden die de werkgevers vertegenwoordigen, en de helft van de gewone of plaatsvervangende leden die de werknemers vertegenwoordigen, aanwezig zijn.
Mits akkoord van alle organisaties bij de aanvang van de vergadering en op basis van een beslissing van de voorzitter kunnen de leden van de paritaire comit�s en subcomit�s ook geldig beraadslagen en beslissen, wanneer minstens ��n gewoon of plaatsvervangend lid van elke organisatie die de werkgevers vertegenwoordigt en ��n gewoon of plaatsvervangend lid van elke organisatie die de werknemers vertegenwoordigt, aanwezig is, ongeacht het aantal aanwezige gewone of plaatsvervangende leden.
� 2. Alleen de bij artikel 39, 2, bedoelde leden hebben een beslissende stem.
De beslissingen worden genomen bij eenparigheid van stemmen van de aanwezige leden, tenzij een bijzondere wet het anders bepaald.]1
----------
(1)<KB 37 2020-06-24/10, art. 3, 030; Inwerkingtreding : 03-07-2020>
```

### collective-agreements-act-1968 p-efcec0a5b4db6b97220a8525 (context)

```text
Art. 48. De plaatsvervangende leden kunnen alleen zitting hebben ter vervanging van de gewone leden, die verhinderd zijn.
```

## lk-2f15a43f-0660-4662-bfea-4ee397ed377e

- inputSha256: `2c1815f1953ad79d3bdc0099d96bdcd76e9eca99ebc5690f7b9ce713092dd08e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-2f15a43f-0660-4662-bfea-4ee397ed377e",
 "kind": "reference",
 "title": "Annex 1 lists PC 124 training and employment agreements that referred to the training fund fvb-ffc Constructiv",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-bf3a333f478ab3e670d1f455",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Artikel 1. De collectieve arbeidsovereenkomsten"
  },
  {
   "id": "e2",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-d7fce8fa962995d157d515b6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "20 cao van 25 juni 2009 betreffende de organisatie"
  },
  {
   "id": "e3",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-d7fce8fa962995d157d515b6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "95393/CO/124, koninklijk besluit van 19 mei"
  },
  {
   "id": "e4",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-d7fce8fa962995d157d515b6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "30 cao van 25 juni 2009 betreffende de toekenning"
  },
  {
   "id": "e5",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-d7fce8fa962995d157d515b6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "van een opleidingspremie (registratienummer:"
  }
 ],
 "actor": {
  "text": "PC 124 social partners and readers of training-related PC 124 agreements.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Annex 1 enumerates the agreements referring to fvb-ffc Constructiv, including the agreement of 25 June 2009 on application procedures for training and employment schemes 2009-2013 (95393/CO/124, royal decree of 19 May 2010) and the agreement of 25 June 2009 on a training premium (95394/CO/124), each as amended in 2014.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).",
  "The agreement states entry into force on 1 October 2016 for an indefinite period; whether it was made generally binding by royal decree, later amendments (e.g. the agreement of 19 March 2026, archived as constructiv-statutes-cao-2026) and current applicability are unverified.",
  "Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.",
  "Listing only; the content of the listed training agreements is not researched. Read with art. 3 of the agreement, which redirects those references to fbz-fse Constructiv. The '20'/'30' prefixes are OCR renderings of 2°/3°. Passage p-bf3a333f478ab3e670d1f455 read as neighbouring context.",
  "No executable rule; empty collections do not imply absence."
 ]
}
```

### constructiv-statutes-cao-2016 p-4f97826d90cc980fe9736584 (context)

```text
Artikel 6. Deze collectieve arbeidsovereenkomst Article 6. La présente convention collective de travail
kan slechts opgezegd worden volgens de ne peut être dénoncée que selon les modalités
Constructiv _statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 2/23
,,/
modaliteiten voorzien bij de initiële beslissing tot prévues par la décision initiale d'institution du fonds
oprichting van het fonds voor bestaanszekerheid de sécurité d'existence dénommé {( Fonds de
genaamd "Fonds voor bestaanszekerheid van de sécurité d'existence des ouvriers de la construction ».
werklieden uit het bouwbedrijf'.
***** *****
Constructiv_statuten_30.06.2016 Constructiv_statuts_30.06.2016 3/23
Bijlage 1 bij de CAO van 30 juni Annexe 1 à la CCT du 30 juin 2016
2016 houdende wijziging en portant modification et
coördinatie van de statuten van coordination des statuts du Fonds
het Fonds voor bestaanszekerheid de sécurité d'existence des
van de werklieden uit het ouvriers de la construction - fbz-
bouwbedrijf - fbz-fse Constructiv fse Constructiv dans Ie cadre de
in het kader van de integratie van l'intégration des fonds sectoriels
de sectorfondsen
```

### constructiv-statutes-cao-2016 p-bf3a333f478ab3e670d1f455 (cited)

```text
Artikel 1. De collectieve arbeidsovereenkomsten Article 1. Les conventions collectives de travail
afgesloten in het Paritair Comité voor het conclues au sein de la commission partiaire de la
bouwbedrijf die naar het "Fonds voor Vakopleiding construction qui renvoient vers le « Fonds de
in de Bouwnijverheid - fvb-ffc Constructiv" Formation professionnelle de la Construction - fvb-
verwijzen, zijn de volgende: ffc Constructlv », sont les suivantes:
1a cao van 25 juni 2009 betreffende de organisatie 10 cet du 25 juin 2009 relative à l'organisation des
van opleidings- en tewerkstellingsstelsels voor régimes de formation et d'emploi pour les
de jaren 2009 tot 2013 (registratienummer: années 2009 à 2013 (numéro d'enregistrement:
95392/CO/124, koninklijk besluit van 17 juni 95392/CO/124, arrêté royal du 17 juin 2010,
2010, Belgisch Staatsblad van 5 augustus Moniteur belge du 5 août 2010);
2010):
a) gewijzigd door de cao van 12 juni 2014 tot a) modifiée par la cct du 12 juin 2014 modifiant
wijziging van sommige collectieve certaines conventions collectives de travail
arbeidsovereenkomsten over tewerkstelling relatives à l'emploi et à la formation (numéro
en opleiding (registratienummer: d'enregistrement: 123031/CO/124, arrêté
123031/CO/124, koninklijk besluit van 10 royal du 10 avril 2015, Moniteur belge
april 2015, Belgisch Staatsblad van 6 mei du 6 mai 2015);
2015);
b) gewijzigd door de cao van 10 december b) modifiée par la cet du 10 décembre 2015
2015 tot wijziging van de cao van 25 juni modifiant la cet du 25 juin 2009 relative à
```

### constructiv-statutes-cao-2016 p-d7fce8fa962995d157d515b6 (context)

```text
2009 betreffende de organisatie van l'organisation des régimes de formation et
opleidings- en tewerkstellingsstelsels d'emploi (numéro d'enregistrement:
(registratienummer: 132265/CO/124). 132265/CO/124).
20 cao van 25 juni 2009 betreffende de organisatie 20 cet du 25 juin 2009 relative à l'organisation des
van toepassingsprocedures voor de opleidings- procédures d'application des régimes de
en tewerkstellingsprocedures voor werknemers formation et d'emploi des travailleurs pour les
voor de jaren 2009 tot 2013 (registratienummer: années 2009 à 2013 (numéro d'enregistrement:
95393/CO/124, koninklijk besluit van 19 mei 95393/CO/124, arrêté royal du 19 mai 2010,
2010, Belgisch Staatsblad van 2 augustus Moniteur belge du 2 août 2010), modifiée par la
2010), gewijzigd door de cao van 12 juni 2014 cet du 12 juin 2014 modifiant certaines
tot wijziging van sommige collectieve conventions collectives de travail relatives à
arbeidsovereenkomsten over tewerkstelling en l'emploi et à la formation (numéro
opleiding (registratienummer: 123031/CO/124, d'enregistrement: 123031/CO/124, arrêté royal
koninklijk besluit van 10 april 2015, Belgisch du 10 avril 2015, Moniteur belge
Staatsblad van 6 mei 2015); du 6 mai 2015);
30 cao van 25 juni 2009 betreffende de toekenning 30 cet du 25 juin 2009 relative à l'octroi d'une prime
van een opleidingspremie (registratienummer: à la formation (numéro d'enregistrement:
95394/CO/124, koninklijk besluit van 19 mei 95394/CO/124, arrêté royal du 19 mai 2010,
2010, Belgisch Staatsblad van 2 augustus Moniteur belge du 2 août 2010), modifiée par la
2010), gewijzigd door de cao van 12 juni 2014 cet du 12 juin 2014 modifiant certaines
```

### constructiv-statutes-cao-2016 p-de0686ceaa621cda1c48d079 (context)

```text
tot wijziging van sommige collectieve conventions collectives de travail relatives à
Constructiv _statuten_ 30.06.2016 Constructiv _ statuts_ 30.06.2016 4/23
arbeidsovereenkomsten over tewerkstelling en l'emploi et à la formation (numéro
opleiding (registratienummer: 123031/CO/124, d'enregistrement: 123031/CO/124, arrêté royal
koninklijk besluit van 10 april 2015, Belgisch du 10 avril 2015, Moniteur belge du 6 mai
Staatsblad van 6 mei 2015); 2015);
4° cao van 25 juni 2015 betreffende duurzame 4° cet du 25 juin 2015 concernant l'insertion
beroepsintegratie, herintegratie en opleiding van durable, la réinsertion et la formation
risicogroepen (registratienummer: professionnelle des groupes à risque (numéro
129079/CO/124, koninklijk besluit van 1 april d'enregistrement: 129079/CO/124, arrêté royal
2016, Belgisch Staatsblad van 17 mei 2016) : dut" avril 2016, Moniteur belge du 17 mai
2016) :
a) gewijzigd door de cao van 24 september a) modifiée par la cet du 24 septembre 2015
2015 tot wijziging van de cao van 25 juni modifiant la cet du 25 juin 2015 concernant
2015 betreffende de duurzame l'insertion durable, la réinsertion et la
beroepsintegratie, herintegratie en opleiding formation professionnelle des groupes à
van risicogroepen (registratienummer: risque (numéro d'enregistrement:
129814/CO/124, koninklijk besluit van 1 129814/CO/124; arrêté royal du 1er avril
,april 2016, Belgisch Staatsblad van 7 juni 2016, Moniteur belge du 7 juin 2016);
2016);
```

## lk-d8f14ba0-6748-48a0-bc0d-83084afa2366

- inputSha256: `28a36a420816f8d6573dca3baffdf10c5fcf01260884d8af058d86b48a593ac0`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d8f14ba0-6748-48a0-bc0d-83084afa2366",
 "kind": "reference",
 "title": "Organisations may litigate on collective agreements; damages from organisations only where the agreement expressly provides",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "collective-agreements-act-1968",
   "sourceSha256": "9bcdab92898a6c477cf8022c6c885244cf3c0e76ce70fc0312b9039ffadacd30",
   "passageId": "p-8c81dd1adf933828e5de2bb8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De organisaties mogen in rechte optreden in alle geschillen die uit de toepassing van deze wet kunnen ontstaan en ter verdediging van de rechten welke haar leden putten in de door haar gesloten overeenkomsten."
  },
  {
   "id": "e2",
   "sourceId": "collective-agreements-act-1968",
   "sourceSha256": "9bcdab92898a6c477cf8022c6c885244cf3c0e76ce70fc0312b9039ffadacd30",
   "passageId": "p-8c81dd1adf933828e5de2bb8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het optreden van de organisaties laat het recht van de leden onverkort om zelf op te treden"
  },
  {
   "id": "e3",
   "sourceId": "collective-agreements-act-1968",
   "sourceSha256": "9bcdab92898a6c477cf8022c6c885244cf3c0e76ce70fc0312b9039ffadacd30",
   "passageId": "p-8c81dd1adf933828e5de2bb8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Van de organisaties kan evenwel maar schadevergoeding wegens niet-naleving van de uit een overeenkomst voortvloeiende verplichtingen worden gevorderd in de mate waarin zulks door de overeenkomst uitdrukkelijk is geregeld."
  }
 ],
 "actor": {
  "text": "Representative organisations (employer and employee organisations) and their members.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Organisations may act in court in disputes on the Act and to defend members' rights under agreements they concluded; members keep their own right to act. Damages for non-performance may be claimed from an organisation only to the extent the agreement expressly provides.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).",
  "The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.",
  "Litigation standing only; little direct effect on payroll or time recording.",
  "No executable rule; empty collections do not imply absence."
 ]
}
```

### collective-agreements-act-1968 p-773bce9afb1625f27c693bdb (context)

```text
Art. 3.Voor de toepassing van deze wet worden als representatieve werknemers- en werkgeversorganisaties aangemerkt :
1. de interprofessionele organisaties van werknemers en van werkgevers, die voor het gehele land zijn opgericht en die in de Centrale Raad voor het bedrijfsleven en in de Nationale Arbeidsraad vertegenwoordigd zijn; [1 ...]1;
2. de vakorganisaties die aangesloten zijn bij of deel uitmaken van een onder 1 genoemde interprofessionele organisatie;
3. de vakorganisaties van werkgevers die de Koning, op advies van de Nationale Arbeidsraad, als representatief in een bepaalde bedrijfstak erkent.
[2 Worden bovendien als representatieve werkgeversorganisaties aangemerkt de overeenkomstig de wet van 24 april 2014 betreffende de organisatie van de vertegenwoordiging van de zelfstandigen en de kmo's erkende interprofessionele organisaties en beroepsorganisaties die representatief zijn voor de zelfstandigen, de kleine en middelgrote ondernemingen, het ambachtswezen en de vrije en intellectuele beroepen.]2
----------
(1)<W 2009-12-30/01, art. 93, 022; Inwerkingtreding : 01-01-2010>
(2)<W 2018-01-15/02, art. 3, 028; Inwerkingtreding : 15-02-2018>
```

### collective-agreements-act-1968 p-8c81dd1adf933828e5de2bb8 (cited)

```text
Art. 4. De organisaties mogen in rechte optreden in alle geschillen die uit de toepassing van deze wet kunnen ontstaan en ter verdediging van de rechten welke haar leden putten in de door haar gesloten overeenkomsten. Het optreden van de organisaties laat het recht van de leden onverkort om zelf op te treden, zich bij een vordering aan te sluiten of in het geding tussen te komen.
Van de organisaties kan evenwel maar schadevergoeding wegens niet-naleving van de uit een overeenkomst voortvloeiende verplichtingen worden gevorderd in de mate waarin zulks door de overeenkomst uitdrukkelijk is geregeld.
Tenzij de statuten het anders bepalen, worden de organisaties in rechte vertegenwoordigd door de persoon die met het dagelijks beheer van de organisatie is belast.
HOOFDSTUK II. _ COLLECTIEVE ARBEIDSOVEREENKOMST.
AFDELING I. _ BEGRIPSOMSCHRIJVING EN INHOUD.
```

### collective-agreements-act-1968 p-5cca8d4f7dd38725d79fb648 (context)

```text
Art. 5. De collectieve arbeidsovereenkomst is een akkoord dat gesloten wordt tussen ��n of meer werknemersorganisaties en ��n of meer werkgeversorganisaties of ��n of meer werkgevers en waarbij individuele en collectieve betrekkingen tussen werkgevers en werknemers in ondernemingen of in een bedrijfstak worden vastgesteld en de rechten en verplichtingen van de contracterende partijen worden geregeld.
```

## lk-e5aed98e-4f96-49e4-9354-4e46b978a8b4

- inputSha256: `6949911e062ee6327893ea2fa12a0ac69e50acda82fb79a62441567d88dfd266`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e5aed98e-4f96-49e4-9354-4e46b978a8b4",
 "kind": "reference",
 "title": "Agreements of the metal-related sub-committees need no approval by the parent joint committee",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "joint-subcommittees-royal-decree-1985-03-13",
   "sourceSha256": "49e9e34c1cb87be19d4053b673a01cad7703de2b5b7902f694c2afd755442bfa",
   "passageId": "p-246b381e39651e662f3c8490",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De collectieve arbeidsovereenkomsten, gesloten in de bij artikel 1 opgerichte paritaire subcomit"
  },
  {
   "id": "e2",
   "sourceId": "joint-subcommittees-royal-decree-1985-03-13",
   "sourceSha256": "49e9e34c1cb87be19d4053b673a01cad7703de2b5b7902f694c2afd755442bfa",
   "passageId": "p-246b381e39651e662f3c8490",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "moeten door het Paritair Comit"
  },
  {
   "id": "e3",
   "sourceId": "joint-subcommittees-royal-decree-1985-03-13",
   "sourceSha256": "49e9e34c1cb87be19d4053b673a01cad7703de2b5b7902f694c2afd755442bfa",
   "passageId": "p-246b381e39651e662f3c8490",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor de sectors die aan de metaal-, machine- en elektrische bouw verwant zijn, niet worden goedgekeurd."
  }
 ],
 "actor": {
  "text": "Collective agreements concluded in the sub-committees set up by art. 1.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Do not need to be approved by the Joint Committee for sectors related to metal, machine and electrical construction.",
  "evidenceIds": [
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-10b7fb97448270846311042ef37c0929; reading of the royal decree of 13 March 1985 setting up joint sub-committees for sectors related to metal, machine and electrical construction (Gazette 16 April 1985, numac 1985012194), Justel consolidated text updated to 13 December 2012.",
  "Archived metadata: entry into force 26 April 1985; latest amendment shown in force 23 December 2012. Later changes not verified; current applicability is unverified. Sub-committee numbers (such as 149.01) do not appear in the text.",
  "Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.",
  "Whether and when such agreements bind employers (Act of 5 December 1968, arts. 26 and 32) is outside this text.",
  "The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.",
  "No executable rule; empty collections do not imply absence of further conditions or exceptions."
 ]
}
```

### joint-subcommittees-royal-decree-1985-03-13 p-6ed01121a9eb340ab3b83468 (context)

```text
Art. 2. <KB 1985-09-05/34, art. 1, 002> Het aantal leden van de bij artikel 1 opgerichte paritaire subcomit�s wordt als volgt vastgesteld :
1. (het Paritair Subcomit� voor de elektriciens : installatie en distributie bestaat uit achttien gewone en achttien plaatsvervangende leden;) <KB 2000-03-01/34, art. 1, 005; Inwerkingtreding : 5555-55-55>
2. het Paritair Subcomit� voor het koetswerk bestaat uit veertien gewone en veertien plaatsvervangende leden;
(3. het Paritair Subcomit� voor de edele metalen bestaat uit tien gewone en tien plaatsvervangende leden;) <KB 1999-06-21/49, art. 1, 004; Inwerkingtreding : 1999-09-25>
4. het Paritair Subcomit� voor de metaalhandel bestaat uit achttien gewone en achttien plaatsvervangende leden.
```

### joint-subcommittees-royal-decree-1985-03-13 p-246b381e39651e662f3c8490 (cited)

```text
Art. 3. De collectieve arbeidsovereenkomsten, gesloten in de bij artikel 1 opgerichte paritaire subcomit�s, moeten door het Paritair Comit� voor de sectors die aan de metaal-, machine- en elektrische bouw verwant zijn, niet worden goedgekeurd.
```

### joint-subcommittees-royal-decree-1985-03-13 p-5e291e932b6dd5fbb5179260 (context)

```text
Art. 4. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
```

