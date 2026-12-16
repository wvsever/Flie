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
  "seconds": 2.8,
  "detail": "run by the remote factory executor at 9bf7a4ff68c7bae3ea82310d7dc4d9e53277f90b"
 }
]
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

## lk-738f76c4-b502-4347-bb4b-97fb92416140

- inputSha256: `cf6170a469142662defcf13a96975b142b4781c96e25a3194af4edc44350e74e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-738f76c4-b502-4347-bb4b-97fb92416140",
 "kind": "reference",
 "title": "Report and preamble: tax withholding on invoices to be temporarily suspended until SPF Finances can publish tax debts; decree keeps the provisions",
 "actor": {
  "text": "Government (report to the King and preamble of the royal decree of 27 December 2007).",
  "evidenceIds": [
   "e1",
   "e3"
  ]
 },
 "action": {
  "text": "States that a pending bill / programme law will temporarily suspend the fiscal withholding obligation on invoices (and related joint liability) for about one year, until SPF Finances can publish its debtors' debts in compliance with privacy law.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Despite a Council of State remark, the decree keeps the implementing provisions on withholding and joint liability because the suspension is temporary.",
   "evidenceIds": [
    "e5",
    "e6"
   ]
  }
 ],
 "timing": [
  {
   "text": "Suspension described as lasting one year, pending the tax-debt database.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research proposition only; empty arrays do not establish absence of conditions. No executable rule.",
  "Source is the Belgian Official Gazette of 31 December 2007, fourth edition, a bilingual two-column PDF also containing unrelated acts; quotes are short French or Dutch fragments from one extracted line. Check the original page visually.",
  "Report to the King: explanatory text, not operative provisions. Read the operative articles of the royal decree and the statute (article 30bis of the Act of 27 June 1969; articles 400-408 CIR/WIB 1992) in their applicable versions.",
  "Describes a planned suspension in a bill that was not adopted text at the time; whether, when and how the suspension was enacted and lifted must be verified in the adopted programme law and later legislation.",
  "Cross-check 2026-12-08: fod-withholding-construction (p-d7d838e7c02ce790e2544281) states that the withholding and joint-liability provisions took effect for construction companies on 1 January 2009 and that arts. 54 and 55 WMGI apply from 1 January 2020. The act that enacted or lifted the suspension is not archived.",
  "Difference (Fable review 2026-12-08): the two language versions of the same report sentence differ. Quote e5 is the French 'suite à l’abrogation de l’obligation de retenue et de la responsabilité solidaire', while the Dutch column of the same passage says 'door de opschorting van de verplichting tot inhouding en van de hoofdelijke aansprakelijkheid' (royal-decree-2007-12-27-gazette p-aae736c5d95667989f3d3104). The claim that the suspension is temporary follows the Dutch version and the rest of the report; this is a wording difference within one source, not a conflict between sources."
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
   "passageId": "p-01fb4e9221323c1c0ea5c5c8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "parlement prévoit de suspendre l’obligation de retenues en matière de"
  },
  {
   "id": "e2",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-189afc8ccc76624d88bdc10b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "dettes fiscales durant un an, le temps de finaliser la banque de données"
  },
  {
   "id": "e3",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-1c7f16d32d3806bef7ad35ec",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "la loi-programme en préparation prévoit de, temporairement,"
  },
  {
   "id": "e4",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-bfdb6a02625dc0f8e2a21399",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "ne seront applicables que lorsque le SPF Finances sera dans la capacité"
  },
  {
   "id": "e5",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-aae736c5d95667989f3d3104",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "3° la remarque qu’il n’y a pas de raison, suite à l’abrogation de"
  },
  {
   "id": "e6",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-d988675a2a09a95dca765643",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "est en tout cas temporaire, il est jugé qu’il n’est pas opportun d’enlever"
  }
 ]
}
```

### royal-decree-2007-12-27-gazette p-8587f78c7a21df03d57c618d (context)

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

### royal-decree-2007-12-27-gazette p-01fb4e9221323c1c0ea5c5c8 (cited)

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

### royal-decree-2007-12-27-gazette p-189afc8ccc76624d88bdc10b (context)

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

### royal-decree-2007-12-27-gazette p-599b4848b7d9479eb122ba17 (context)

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

### royal-decree-2007-12-27-gazette p-519e4e20a2e6315a9192637c (context)

```text
prise commerciale ou artisanale, et la rémunération des guichets Ondernemingen als handels- of ambachtsonderneming, en de vergoe-
d’entreprises agréés, modifié par les arrêtés des 5 juin et 21 septem- ding van de erkende ondernemingsloketten, gewijzigd bij de besluiten
bre 2004 et 22 décembre 2005; van 5 juni en 21 september 2004 en 22 december 2005,
Vu l’arrêté royal du 19 juin 2003 portant sur les modalités d’accès à la Gelet op het Koninklijk besluit van 19 juni 2003 houdende de nadere
Banque-carrefour des entreprises; regelen voor de toegang tot de Kruispuntbank van Ondernemingen;
Vu les avis de l’Inspecteur des Finances, donnés les 9 mai et Gelet op de adviezen van de Inspecteur van Financiën gegeven op
22 novembre 2007; 9 mei en 22 november 2007;
Vu l’accord de Notre Ministre du Budget donné le 23 novembre 2007; Gelet op de akkoordbevinding van Onze Minister van Begroting van
23 november 2007;
Vu l’avis du Comité de gestion de l’Office national de Sécurité sociale, Gelet op het advies van het Beheerscomité van de Rijksdienst voor
donné le 27 avril 2007; Sociale Zekerheid, gegeven op 27 april 2007;
Vu l’avis du Conseil national du travail, donné le 17 juillet 2007; Gelet op het advies van de Nationale Arbeidsraad, gegeven op
17 juli 2007;
Vu l’avis 43.899/2 du Conseil d’Etat, donné le 12 décembre 2007, Gelet op advies 43.899/2 van de Raad van State, gegeven op
en application de l’article 84, § 1er, alinéa 1er, 2°, des lois coordonnées 12 december 2007, met toepassing van artikel 84, § 1, eerste lid, 2°, van
sur le Conseil d’Etat; de gecoördineerde wetten op de Raad van State;
Vu l’urgence motivée par la nécessité de faire entrer en vigueur à la Gelet op het verzoek om spoedbehandeling gemotiveerd door het feit
date prévue, soit le 1er janvier 2008, les nouvelles mesures d’exécution dat de nieuwe maatregelen tot uitvoering van artikelen 400 tot 408 van
des articles 400 à 408 du CIR/92 et 30bis de l’arrêté royal du het WIB/92 en 30bis van het koninklijk besluit van 28 november 1969
28 novembre 1969 pris en exécution de la loi du 27 juin 1969 révisant tot uitvoering van de wet van 27 juni 1969 tot herziening van de
```

### royal-decree-2007-12-27-gazette p-1c7f16d32d3806bef7ad35ec (cited)

```text
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des besluitwet van 28 december 1944 betreffende de maatschappelijke
travailleurs tels que modifiés par la loi-programme du 27 avril 2007 afin zekerheid der arbeiders zoals gewijzigd bij de programmawet van
de mettre lesdites dispositions en conformité avec l’arrêt rendu le 27 april 2007 op de voorziene datum, namelijk 1 januari 2008, in
9 novembre 2006 par la Cour de justice des Communautés européennes werking moeten treden om voormelde bepalingen in overeenstemming
(réf. : C-433/04); te brengen met het arrest dat het Hof van Justitie van de Europese
Gemeenschappen op 9 november 2006 heeft gewezen (ref. : C-433/04);
Qu’à défaut de mesures d’exécution nouvelles les articles 400 à 408 Dat, bij gebrek aan nieuwe uitvoeringsmaatregelen, artikelen 400
du CIR/92 et 30bis de l’arrêté royal précité du 28 novembre 1969 ne tot 408 van het WIB/92 en 30bis van voormeld koninklijk besluit van
seraient plus opérants, certaines mesures contenues dans l’arrêté 28 november 1969 niet meer uitvoerbaar zouden zijn aangezien het Hof
d’exécution du 26 décembre 1998 ayant été sanctionnées par la Cour de van Justitie bepaalde maatregelen in het uitvoeringsbesluit van 26 decem-
justice; ber 1998 heeft veroordeeld;
Qu’il n’est pas dans les intentions du gouvernement de supprimer Dat de regering niet de bedoeling heeft deze maatregelen tot
purement et simplement ces mesures visant à lutter contre la fraude bestrijding van fraude in de bouwsector zomaar in te trekken;
dans le secteur de la construction;
Que, tenant compte de la condamnation intervenue le 9 novem- Dat, rekening houdende met de veroordeling op 9 november 2006 en
bre 2006 et des délais nécessaires aux différentes administrations pour met de voor de verschillende administraties nodige termijnen om te
pouvoir disposer des applications informatiques permettant d’appli- kunnen beschikken over informatica-applicaties waarbij de reglemen-
quer la réglementation sans contrevenir à nouveau aux articles 49 CE tering kan worden toegepast zonder nieuwe overtreding van artike-
et 50 CE la loi-programme en préparation prévoit de, temporairement, len 49 EG en 50 EG, voorziet de programmawet in voorbereiding in de
suspendre les mesures fiscales obligeant les commettants et entrepre- tijdelijke opschorting van de fiscale maatregelen waarbij de opdracht-
```

### royal-decree-2007-12-27-gazette p-bfdb6a02625dc0f8e2a21399 (context)

```text
neurs à effectuer des retenues sur factures à défaut de quoi leur gevers en aannemers verplicht zijn inhoudingen op facturen te doen,
responsabilité solidaire peut être mise en cause. Les textes en question zonder dewelke ze hoofdelijk aansprakelijk kunnen worden gesteld.
ne seront applicables que lorsque le SPF Finances sera dans la capacité Bedoelde teksten zullen slechts van toepassing zijn wanneer de FOD
de faire la publicité des dettes de ses débiteurs dans le respect de la loi Financiën de schulden van zijn schuldenaars zal kunnen bekendmaken
du 8 décembre 1992 relative à la protection de la vie privée à l’égard des mits naleving van de wet van 8 december 1992 tot bescherming van de
traitements de données à caractère personnel. Cette suspension n’entrant persoonlijke levenssfeer ten opzichte van de verwerking van persoons-
pas dans les mesures transitoires que le Roi peut prendre en application gegevens. Deze opschorting maakt geen deel uit van de overgangs-
de l’article 146 de la loi-programme du 27 avril 2007; maatregelen die de Koning bij toepassing van artikel 146 van de
programmawet van 27 april 2007 kan nemen;
Sur la proposition de Notre Vice-Premier Ministre et Ministre des Op de voordracht van Onze Vice-Eerste Minister en Minister van
Finances, de Notre Ministre de l’Economie et des Indépendants, de Financiën, Onze Minister van Economie en Zelfstandigen, Onze
Notre Ministre des Affaires sociales et de Notre Ministre de l’Emploi, Minister van Sociale Zaken en Onze Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
CHAPITRE I . — Champ d’application HOOFDSTUK I. — Werkingssfeer
er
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

### royal-decree-2007-12-27-gazette p-aae736c5d95667989f3d3104 (cited)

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

### royal-decree-2007-12-27-gazette p-d988675a2a09a95dca765643 (context)

```text
est en tout cas temporaire, il est jugé qu’il n’est pas opportun d’enlever de uitvoering poogt te regelen en aangezien de opschorting hoe dan
ces dispositions des textes pour les remettre dans quelques mois. ook tijdelijk is, wordt gemeend dat het niet opportuun is die bepalingen
nu uit de teksten te verwijderen om ze binnen enkele maanden terug in
te voeren.
Le Ministre des Finances, De Minister van Financiën,
D. REYNDERS D. REYNDERS
La Ministre de l’Economie, des Indépendants et de l’Agriculture, De Minister van Economie, Zelfstandigen en Landbouw,
Mme S. LARUELLE Mevr. S. LARUELLE
Le Ministre de l’Emploi, De Minister van Werk,
J. PIETTE J. PIETTE
La Ministre des Affaires sociales et de la Santé publique, De Minister van Sociale Zaken en Volksgezondheid,
Mme L. ONKELINX Mevr. L. ONKELINX
27 DECEMBRE 2007. — Arrêté royal portant exécution des 27 DECEMBER 2007. — Koninklijk besluit tot uitvoering van de
articles 400, 401, 403, 404 et 406 du Code des impôts sur les artikelen 400, 401, 403, 404 en 406 van het Wetboek van de
revenus 1992 et de l’article 30bis de la loi du 27 juin 1969 révisant inkomstenbelastingen 1992 en van artikel 30bis van de wet van
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
travailleurs betreffende de maatschappelijke zekerheid der arbeiders
ALBERT II, Roi des Belges, ALBERT II, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 Gelet op de wet van 27 juni 1969 tot herziening van de besluitwet van
```

### royal-decree-2007-12-27-gazette p-72074cc781ccf3d378c7f784 (context)

```text
concernant la sécurité sociale des travailleurs, notamment l’article 30bis, 28 december 1944 betreffende de maatschappelijke zekerheid der
```

## lk-7b78e4c8-993a-43ce-ab81-306a5f8158ea

- inputSha256: `91b30f17028246e480af26a3e54cf8770ad8fd2f2a5126e71947632b4f6270bd`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-7b78e4c8-993a-43ce-ab81-306a5f8158ea",
 "kind": "threshold",
 "title": "Royal decree 27 December 2007 art. 31 (first publication): declaration-of-works exemption below EUR 25,000 without subcontractor",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-36eec66f7039f2e84b3645d6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 31. Voormeld artikel 30bis, § 7, is niet van toepassing op de"
  },
  {
   "id": "e2",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-36eec66f7039f2e84b3645d6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "aannemers die geen beroep doen op een onderaannemer, voor de"
  },
  {
   "id": "e3",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-36eec66f7039f2e84b3645d6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "werken waarvoor het totaal bedrag, exclusief de belasting over de"
  },
  {
   "id": "e4",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-36eec66f7039f2e84b3645d6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "25.000,00 EUR."
  }
 ],
 "actor": {
  "text": "Contractor who does not use a subcontractor.",
  "evidenceIds": [
   "e2"
  ]
 },
 "action": {
  "text": "Art. 30bis §7 (declaration of works) does not apply.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Total amount excluding VAT of the works entrusted to the contractor is below the threshold.",
   "evidenceIds": [
    "e3",
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "Below EUR 25,000.00 excluding VAT.",
   "evidenceIds": [
    "e3",
    "e4"
   ]
  }
 ],
 "limitations": [
  "Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.",
  "First-publication amount only. The archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) gives the current art. 31 as amended by the royal decree of 21 December 2013 (art. 3), in force 1 January 2014: no declaration for a contractor without a subcontractor below EUR 30,000.00 excluding VAT, nor for a contractor using one single subcontractor ('één enkel onderaannemer') below EUR 5,000.00 excluding VAT. Do not use EUR 25,000 as a current threshold. Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.",
  "Second-reader check 2026-12-08: a limitation said the amending instrument was not verified in this archive and described the EUR 5,000 case as 'at least one subcontractor'. The consolidated text is archived; the limitation now cites the royal decree of 21 December 2013 and the law's wording 'one single subcontractor' (with two or more there is no exemption). Claims unchanged.",
  "Follow-up 2026-12-09: the current art. 31 (EUR 30,000 without a subcontractor, EUR 5,000 with one single subcontractor, from 1 January 2014) is stated in lk-a256f07f-419a-49f2-85e4-27c0093d0a9b, citing the consolidated text royal-decree-2007-12-27; the delegation in art. 30bis, § 9, of the Act is in lk-b916c4ee."
 ],
 "lifecycle": {
  "state": "SUPERSEDED",
  "reason": "Formally REJECTED as superseded: EUR 25,000 is the first-publication amount of royal decree of 27 December 2007 art. 31; the consolidated text, as amended by the royal decree of 21 December 2013 art. 3 with effect from 1 January 2014, has EUR 30,000 (no subcontractor) and EUR 5,000 (one single subcontractor). Kept unchanged as the historical record; do not use EUR 25,000 as a current threshold.",
  "successorIds": [
   "lk-a256f07f-419a-49f2-85e4-27c0093d0a9b"
  ]
 }
}
```

### royal-decree-2007-12-27-gazette p-2700ad5265b9272c50cc0d99 (context)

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

### royal-decree-2007-12-27-gazette p-36eec66f7039f2e84b3645d6 (cited)

```text
Art. 31. L’article 30bis, § 7, précité, n’est pas applicable aux entre- Art. 31. Voormeld artikel 30bis, § 7, is niet van toepassing op de
preneurs qui ne font pas appel à un sous-traitant, pour les travaux pour aannemers die geen beroep doen op een onderaannemer, voor de
lesquels le montant total, non compris la taxe sur la valeur ajoutée, qui werken waarvoor het totaal bedrag, exclusief de belasting over de
leurs sont concédés est inférieur à 25.000,00 EUR. toegevoegde waarde, die aan hen zijn toevertrouwd, lager is dan
25.000,00 EUR.
CHAPITRE VI. — Mesures transitoires HOOFDSTUK VI. — Overgangsbepalingen
```

### royal-decree-2007-12-27-gazette p-630755c4783a8d3868fec2d9 (context)

```text
Art. 32. Par dérogation à l’article 3, § 1er, et § 2, deuxième alinéa, Art. 32. In afwijking van artikel 3, § 1, en § 2, tweede lid, moeten de
les entrepreneurs doivent remettre les demandes d’enregistrement aannemers de aanvragen tot registratie rechtstreeks bij de bevoegde
directement à la commission d’enregistrement compétente ou à la registratiecommissie of bij de centrale registratiecommissie indienen tot
commission centrale d’enregistrement jusqu’au dernier jour du trimes- en met de laatste dag van het trimester binnen hetwelk het in die
tre durant lequel la plate-forme centrale automatisée mentionnée dans bepaling vermelde centraal informaticaplatform operationeel is gewor-
cette disposition sera devenue opérationnelle. den.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66289
```

## lk-89fd86ba-7db0-45dc-901f-e6a6d189e857

- inputSha256: `3a7a7c328c602ea2d9b247b5e3b19161752ecffc6e0bf6bf93a41a2c86938c45`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-89fd86ba-7db0-45dc-901f-e6a6d189e857",
 "kind": "financial",
 "title": "Employer mandataries that breach their obligations owe RSZ a fixed fee (art. 30)",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "social-security-act-1969",
   "sourceSha256": "ff4dfc9d3a8f80a4f8ac66f966f6769eeadcebeb8a45893547af3c3a97c0d882",
   "passageId": "p-847566d99cea4f6023123711",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "zijn de lasthebbers van de werkgevers die de uit hoofde van hun mandaat opgelegde verplichtingen niet nakomen of die de bepalingen niet naleven van de ter uitvoering van deze wet uitgevaardigde besluiten, aan de Rijksdienst voor sociale zekerheid een vaste vergoeding verschuldigd"
  },
  {
   "id": "e2",
   "sourceId": "social-security-act-1969",
   "sourceSha256": "ff4dfc9d3a8f80a4f8ac66f966f6769eeadcebeb8a45893547af3c3a97c0d882",
   "passageId": "p-c50b6145b1048f05bb01948d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(2)<W 2026-05-30/01, art. 118, 094; Inwerkingtreding : 01-01-2027>"
  }
 ],
 "actor": {
  "text": "Mandataries of employers (for example payroll service providers acting for the employer).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Owe RSZ a fixed fee, set by royal decree, when they fail to meet the obligations of their mandate or the implementing decrees.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "A future-law version amends the cross-reference to art. 28, with entry into force recorded as 1 January 2027 (Act of 30 May 2026, art. 118).",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.",
  "The implementing royal decrees (amounts, time limits, modalities, lists of debts) are not part of this source and were not verified here.",
  "Social secretariats (arts. 27 and 27bis) and their recognition were not analysed; Flie is not a mandatary."
 ]
}
```

### social-security-act-1969 p-424d09a327f43f5b968f6e03 (context)

```text
Art. 29bis.
<Opgeheven bij W 2015-07-20/13, art. 5, 058; Inwerkingtreding : 01-09-2015>
```

### social-security-act-1969 p-847566d99cea4f6023123711 (cited)

```text
Art. 30.<W 1999-01-25/32, art. 66, 016; Inwerkingtreding : 16-02-1999> Onverminderd de bij artikel 28, � 1bis, bepaalde vaste vergoeding, de bij [1 artikel 29]1 bepaalde vaste vergoeding, alsmede de bij artikel 28, � 1, eerste lid, bepaalde bijdrageopslagen en verwijlinteresten, zijn de lasthebbers van de werkgevers die de uit hoofde van hun mandaat opgelegde verplichtingen niet nakomen of die de bepalingen niet naleven van de ter uitvoering van deze wet uitgevaardigde besluiten, aan de Rijksdienst voor sociale zekerheid een vaste vergoeding verschuldigd, waarvan het bedrag en de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld.
(De Koning bepaalt ook de voorwaarden waaronder de Rijksdienst voor sociale zekerheid aan de lasthebber van de werkgever de kwijtschelding of de vermindering van de forfaitaire vergoeding beoogd in het eerste lid kan toekennen.) <W 2003-12-22/42, art. 243, 022; Inwerkingtreding : 01-01-2004>
[1 Het beroep tegen deze beslissing van de Rijksdienst voor Sociale Zekerheid inzake kwijtschelding of vermindering dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 6, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
```

### social-security-act-1969 p-c50b6145b1048f05bb01948d (context)

```text
Art. 30 TOEKOMSTIG RECHT.
<W 1999-01-25/32, art. 66, 016; Inwerkingtreding : 16-02-1999> Onverminderd de bij artikel [2 artikel 28, � 2]2, bepaalde vaste vergoeding, de bij [1 artikel 29]1 bepaalde vaste vergoeding, alsmede de bij artikel 28, � 1, eerste lid, bepaalde bijdrageopslagen en verwijlinteresten, zijn de lasthebbers van de werkgevers die de uit hoofde van hun mandaat opgelegde verplichtingen niet nakomen of die de bepalingen niet naleven van de ter uitvoering van deze wet uitgevaardigde besluiten, aan de Rijksdienst voor sociale zekerheid een vaste vergoeding verschuldigd, waarvan het bedrag en de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld.
(De Koning bepaalt ook de voorwaarden waaronder de Rijksdienst voor sociale zekerheid aan de lasthebber van de werkgever de kwijtschelding of de vermindering van de forfaitaire vergoeding beoogd in het eerste lid kan toekennen.) <W 2003-12-22/42, art. 243, 022; Inwerkingtreding : 01-01-2004>
[1 Het beroep tegen deze beslissing van de Rijksdienst voor Sociale Zekerheid inzake kwijtschelding of vermindering dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 6, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(2)<W 2026-05-30/01, art. 118, 094; Inwerkingtreding : 01-01-2027>
Afdeling 2bis. - <W 04-08-1978, art. 61> Betaling door een hoofdelijk aansprakelijke.
```

### social-security-act-1969 p-e912ae67d2080c9e4ec2ce1c (context)

```text
Art. 30bis.<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> � 1. Voor de toepassing van dit artikel wordt verstaan onder :
1� [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, � 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comit� voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2) teelt van rijst;
3) teelt van groenten, meloenen en wortel- en knolgewassen;
4) teelt van suikerriet;
5) teelt van tabak;
6) teelt van vezelgewassen;
7) teelt van bloemen;
8) teelt van andere eenjarige gewassen;
9) teelt van druiven;
10) teelt van tropisch en subtropisch fruit;
11) teelt van citrusvruchten;
12) teelt van pit- en steenvruchten;
13) teelt van andere boomvruchten, kleinfruit en noten;
14) teelt van oliehoudende vruchten;
15) teelt van gewassen bestemd voor de vervaardiging van dranken;
16) teelt van specerijgewassen en van aromatische en medicinale gewassen;
17) teelt van andere meerjarige gewassen;
```

## lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02

- inputSha256: `df436fabee5f28087948a1b19d7edbe5c15716557eba7b867a1d2c32b8a2308e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02",
 "kind": "reference",
 "title": "Deposit notice (2023) identifies PSC 106.02 (concrete industry) agreement 183476 on a supplementary allowance for landing-job time credit",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "cao-deposit-notice-2023-12-15",
   "sourceSha256": "c499593c2986f703f94f175e5ccbc38b05997362628f17eb6ad49cfc6879e484",
   "passageId": "p-2b9f5b42008d2435eb0ce256",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE\nCollectieve arbeidsovereenkomst gesloten op 22/09/2023, neergelegd op 17/10/2023 en geregistreerd op 31/10/2023.\n- onderwerp : Aanvullende vergoeding bij tijdskrediet landingsbaan\n- uitvoering van overeenkomst nummer 110211 van 27/06/2012\n- geldigheidsduur : van 01/07/2023 tot 30/06/2025, met opzeggingsbeding, behoudens andersluidende bepalingen\n- registratienummer : 183476/CO/1060200."
  }
 ],
 "actor": {
  "text": "PSC 106.02 joint subcommittee for the concrete industry.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "The notice identifies agreement 183476 of 22 September 2023 on a supplementary allowance for landing-job time credit, implementing agreement 110211.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Valid 1 July 2023 to 30 June 2025 with termination clause (expired per stated validity).",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research package rq-9a4d8e79db252956a8b302383079fe47; Belgian Official Gazette notice of 15 December 2023 (NUMAC 2023205951, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.",
  "Whether the agreement is generally binding by royal decree, its full content, later amendments, current applicability and effective period are unverified; the stated validity is the notice's summary only. Under art. 26 of the 1968 Act normative clauses of a joint-committee agreement apply 15 days after the notice (not verified for this entry).",
  "Concrete products industry, not PC 124 construction. Expired per stated validity.",
  "No executable rule; empty collections do not imply absence."
 ]
}
```

### cao-deposit-notice-2023-12-15 p-df4c734ca63acd00e608a170 (context)

```text
- geldigheidsduur : van 01/01/2023 tot 30/06/2025
- registratienummer : 183472/CO/1280000.
PARITAIR COMITE VOOR HET HUIDEN- EN LEDERBEDRIJF EN VERVANGINGSPRODUCTEN
Collectieve arbeidsovereenkomst gesloten op 18/10/2023, neergelegd op 20/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - zwaar beroep 35 jaar
- uitvoering van overeenkomst nummer 059603 van 02/10/2001
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183473/CO/1280000.
PARITAIR COMITE VOOR HET GAS- EN ELEKTRICITEITSBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 12/10/2023, neergelegd op 20/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Syndicale telling, syndicale premie en syndicaal vormingsfonds
- uitvoering van overeenkomst nummer 110237 van 28/06/2012
- geldigheidsduur : m.i.v. 28/09/2023, voor onbepaalde duur
- registratienummer : 183474/CO/3260000.
PARITAIR COMITE VOOR HET GAS- EN ELEKTRICITEITSBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 12/10/2023, neergelegd op 20/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Landingsbaan
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183475/CO/3260000.
```

### cao-deposit-notice-2023-12-15 p-2b9f5b42008d2435eb0ce256 (cited)

```text
PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE
Collectieve arbeidsovereenkomst gesloten op 22/09/2023, neergelegd op 17/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Aanvullende vergoeding bij tijdskrediet landingsbaan
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/07/2023 tot 30/06/2025, met opzeggingsbeding, behoudens andersluidende bepalingen
- registratienummer : 183476/CO/1060200.
PARITAIR COMITE VOOR DE BEDIENDEN UIT DE VOEDINGSNIJVERHEID
Collectieve arbeidsovereenkomst gesloten op 02/10/2023, neergelegd op 16/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - zwaar beroep
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183477/CO/2200000.
PARITAIR COMITE VOOR DE BEDIENDEN UIT DE VOEDINGSNIJVERHEID
Collectieve arbeidsovereenkomst gesloten op 02/10/2023, neergelegd op 16/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Sociale programmatie 2023/2024
- geldigheidsduur : m.i.v. 01/10/2023, voor onbepaalde duur
- registratienummer : 183478/CO/2200000.
PARITAIR SUBCOMITE VOOR HET BEDRIJF VAN DE ZANDSTEEN- EN KWARTSIETGROEVEN OP HET GEHELE GRONDGEBIED VAN HET RIJK, UITGEZONDERD DE KWARTSIETGROEVEN VAN DE PROVINCIE WAALS-BRABANT
Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Protocolakkoord 2023-2024
- geldigheidsduur : van 01/01/2023 tot 31/12/2024, behoudens andersluidende bepalingen
```

### cao-deposit-notice-2023-12-15 p-a7470766299776fe83ff3631 (context)

```text
- registratienummer : 183479/CO/1020400.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Tijdskrediet
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : m.i.v. 01/07/2023, voor onbepaalde duur
- registratienummer : 183488/CO/1020100.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2025-2026
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 183489/CO/1020100.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - Lange loopbaan
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183490/CO/1020100.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - 33/20
```

## lk-a5852833-3e19-4d0c-a0b1-ef41055c94cb

- inputSha256: `bbb89cef20525728f4439ab17c324321690ec406914124fc84c4201af50c39e0`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a5852833-3e19-4d0c-a0b1-ef41055c94cb",
 "kind": "deadline",
 "title": "Royal decree 27 December 2007 art. 6 §2: continuation of a registered contractor's activities by spouse or heirs",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-d2071c64-671b-403c-ba2f-cf46b0781181"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-dcae1563bd84283be0609ac2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 2. Wanneer een geregistreerde aannemer zijn werkzaamheden"
  },
  {
   "id": "e2",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-dcae1563bd84283be0609ac2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "binnen vijftien dagen kennis geven aan de bevoegde registratie-"
  },
  {
   "id": "e3",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-dcae1563bd84283be0609ac2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "stopzet en die werkzaamheden worden voortgezet door de echtgenoot"
  },
  {
   "id": "e4",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-dcae1563bd84283be0609ac2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "commissie. Die kennisgeving geldt als een aanvraag tot registratie"
  },
  {
   "id": "e5",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-dcae1563bd84283be0609ac2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "commissie wordt de oorspronkelijke registratie geacht geldig te blijven"
  }
 ],
 "actor": {
  "text": "Spouse, heir or direct-line successor who continues the activities of a registered contractor who stopped.",
  "evidenceIds": [
   "e1",
   "e3"
  ]
 },
 "action": {
  "text": "Notify the competent registration commission; the notification counts as a registration application and the original registration is deemed to remain valid in the continuer's name pending the decision.",
  "evidenceIds": [
   "e2",
   "e4",
   "e5"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Within fifteen days.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.",
  "Concerns the contractor registration regime executing arts. 400–401 of the Income Tax Code 1992 and art. 30bis of the Act of 27 June 1969; the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows arts. 4 to 18 repealed by the royal decree of 3 August 2012 (art. 1), in force 1 September 2012. Historical context only; do not build a registration check on it.",
  "Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.",
  "Second-reader check 2026-12-08: the limitation said the end of the registration regime was not verified in this archive; the consolidated text is archived and is now cited. Art. 6 is repealed from 1 September 2012 (royal decree of 3 August 2012, art. 1). Claims unchanged; they describe the first publication only.",
  "Follow-up 2026-12-09: the registration articles 4 to 18 (including this one) are shown as repealed by royal decree 2012-08-03/08, art. 1, in force 1 September 2012 (consolidated text royal-decree-2007-12-27, passage p-f9936ac6c2a6ecebe4cc5d1d); there is no current registration rule in this decree, so no proposition states one."
 ]
}
```

### royal-decree-2007-12-27-gazette p-b6c670d025bef6268a6f6ee6 (context)

```text
5° le fait qu’il est devenu employeur; 5° het feit dat hij werkgever is geworden;
6° le renouvellement de l’agrément d’une entreprise déconomie 6° de hernieuwing van de erkenning bedoeld in artikel 5, § 1, 6°, van
sociale, visée à l’article 5, § 1er, 6°; een sociale economiebedrijf;
7° le retrait de l’agrément d’une entreprise d’économie sociale, visée 7° de intrekking van de erkenning bedoeld in artikel 5, § 1, 6°, van
à l’article 5, § 1er, 6°; een sociale economiebedrijf;
8° le renouvellement de l’agrément d’une entreprise d’interim de 8° de hernieuwing van de erkenning bedoeld in artikel 5, § 1, 8°, van
construction, visée à l’article 5, § 1er, 8°; een uitzendkantoor in de bouwsector;
9° le retrait de l’agrément d’une entreprise d’interim de construction, 9° de intrekking van de erkenning bedoeld in artikel 5, § 1, 8°, van
visée à l’article 5, § 1er, 8°; een uitzendkantoor in de bouwsector;
10° la transformation d’une entreprise d’insertion enregistrée en 10° de omvorming van een geregistreerd inschakelingsbedrijf tot een
société à finalité sociale. vennootschap met een sociaal oogmerk.
La prise de connaissance par la commission d’enregistrement De kennisneming door de bevoegde registratiecommissie van de in
compétente des informations visées à l’alinéa 1er, 4° et 10°, via la het eerste lid, 4° en 10°, vermelde inlichtingen via de Kruispuntbank
Banque-carrefour des Entreprises, via d’autres bases de données de van Ondernemingen, via enige andere voor de registratiecommissies
services publics accessibles pour les commissions d’enregistrement ou toegankelijke gegevensbank van openbare diensten of ten gevolge van
suite à la communication de l’entrepreneur, est considérée comme une de kennisgeving door de aannemer geldt als een nieuwe aanvraag tot
nouvelle demande d’enregistrement conformément à l’article 3. registratie overeenkomstig artikel 3. In afwachting van een nieuwe
En attendant une nouvelle décision de la commission, l’enregistrement beslissing van de commissie blijft de oorspronkelijke registratie van
initial reste en vigueur. kracht.
```

### royal-decree-2007-12-27-gazette p-dcae1563bd84283be0609ac2 (cited)

```text
§ 2. Lorsqu’un entrepreneur enregistré cesse ses activités et que ces § 2. Wanneer een geregistreerde aannemer zijn werkzaamheden
activités sont continuées par le conjoint ou par un ou plusieurs héritiers stopzet en die werkzaamheden worden voortgezet door de echtgenoot
ou successibles en ligne directe de cet entrepreneur, celui qui continue of door één of meer erfgenamen of erfgerechtigden in de rechte lijn van
les activités doit en informer dans les quinze jours la commission die aannemer, moet degene die de werkzaamheden voortzet daarvan
d’enregistrement compétente. Cette information est considérée comme binnen vijftien dagen kennis geven aan de bevoegde registratie-
une demande d’enregistrement conformément à l’article 3. En atten- commissie. Die kennisgeving geldt als een aanvraag tot registratie
dant la décision de la commission, l’enregistrement initial est censé overeenkomstig artikel 3. In afwachting van een beslissing van de
valoir dans le chef de la personne qui continue les activités. commissie wordt de oorspronkelijke registratie geacht geldig te blijven
ten name van degene die de werkzaamheden voortzet.
```

### royal-decree-2007-12-27-gazette p-f551df350a6a89b7f3ed3d9a (context)

```text
§ 3. Lorsqu’un entrepreneur enregistré transforme son entreprise § 3. Wanneer een geregistreerde aannemer zijn eenmanszaak omvormt
individuelle en une société dans laquelle il est l’unique associé, tot een vennootschap waarin hij de enige vennoot is, moet die
cette société doit en informer la commission d’enregistrement compé- vennootschap binnen vijftien dagen nadat de oprichtingsakte van de
tente dans les quinze jours de l’acte de constitution de la société. vennootschap is verleden, de bevoegde registratiecommissie inlichten.
Cette information est considérée comme une demande d’enregistre- Die kennisgeving geldt als een nieuwe aanvraag tot registratie over-
ment conformément à l’article 3. En attendant la décision de la eenkomstig artikel 3. In afwachting van een beslissing van de
commission, l’enregistrement initial est censé valoir dans le chef de la commissie wordt de oorspronkelijke registratie geacht geldig te blijven
société. ten name van de vennootschap.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66281
Section 4. — Radiation de l’enregistrement Afdeling 4. — Schrapping van de registratie
```

## lk-b62565af-c28c-4a48-b851-2e046f0a3d83

- inputSha256: `da2878df2e3e295a6c4765cadb857c25f63bfb04267623c8a93d7a77c3a24b29`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b62565af-c28c-4a48-b851-2e046f0a3d83",
 "kind": "definition",
 "title": "Royal decree 27 December 2007 art. 26 §2: PC 124 employer not considered a debtor towards a subsistence fund",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-d2071c64-671b-403c-ba2f-cf46b0781181",
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-1c4f02a717c577e3790389c5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "geen schuldenaar te zijn ten overstaan van een Fonds voor bestaans-"
  },
  {
   "id": "e2",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-1c4f02a717c577e3790389c5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "bouwbedrijf (PC 124);"
  },
  {
   "id": "e3",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-1c4f02a717c577e3790389c5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "arbeiders tot en met het voorlaatste vervallen kwartaal ter beschikking"
  },
  {
   "id": "e4",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-1c4f02a717c577e3790389c5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "zijn van de Patronale Dienst voor Organisatie voor Kontrole van de"
  },
  {
   "id": "e5",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-1c4f02a717c577e3790389c5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde"
  },
  {
   "id": "e6",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-1c4f02a717c577e3790389c5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "bijdrage voor de financiering van de getrouwheids- en weerverlet-"
  }
 ],
 "actor": {
  "text": "Employer under the Joint Committee for construction (PC 124).",
  "evidenceIds": [
   "e2"
  ]
 },
 "action": {
  "text": "Is considered not to be a debtor towards a Fund for subsistence security (Fonds voor bestaanszekerheid) when the listed conditions are met.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "All gross-pay data of the workers up to and including the penultimate elapsed quarter are available to the PDOK/OPOC, via the DmfA through the Crossroads Bank for Social Security or by direct declarations for employers outside the DmfA.",
   "evidenceIds": [
    "e3",
    "e4"
   ]
  },
  {
   "text": "Owes no more than EUR 70 in contributions financing the loyalty and bad-weather stamps.",
   "evidenceIds": [
    "e5",
    "e6"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "EUR 70.00 maximum outstanding.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "limitations": [
  "Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.",
  "Organisations (PDOK/OPOC) and stamp schemes may have been reorganised since 2007; verify the current text. Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.",
  "Second-reader check 2026-12-08: the limitations asked to verify the current text; the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows art. 26 § 2 repealed by the Act of 21 December 2018 (art. 47), in force 1 April 2019. The claims are historical only; the current rule on when a PC 124 employer counts as a debtor must be read in art. 30bis of the Act of 27 June 1969, not here. Claims unchanged.",
  "Follow-up 2026-12-09: art. 26, § 2, is shown as repealed by the Act of 21 December 2018 (W 2018-12-21/49, art. 47), in force 1 April 2019, in the consolidated text royal-decree-2007-12-27 (passage p-6f651bd6c8bdf5b4baa2fc55). The current rule on debtors towards a subsistence-security fund is in art. 30bis, §§ 3 and 3/1, of the Act of 27 June 1969 (lk-779d3696, lk-498e3469)."
 ]
}
```

### royal-decree-2007-12-27-gazette p-8ab81a58ecbbef32588927c8 (context)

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

### royal-decree-2007-12-27-gazette p-1c4f02a717c577e3790389c5 (cited)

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

### royal-decree-2007-12-27-gazette p-c1389f33d91131c4ceb912d5 (context)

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

## lk-c25a0abb-bd45-4468-bd17-3a4f936ce93d

- inputSha256: `fd0c0ab2cf27c2ee29db9dcfd14d68cdc5991d7bbc76425802b963e06731f47b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-c25a0abb-bd45-4468-bd17-3a4f936ce93d",
 "kind": "deadline",
 "title": "Royal decree 27 December 2007 art. 6 §3: sole trader converted to a one-partner company informs the commission",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-d2071c64-671b-403c-ba2f-cf46b0781181"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-f551df350a6a89b7f3ed3d9a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 3. Wanneer een geregistreerde aannemer zijn eenmanszaak omvormt"
  },
  {
   "id": "e2",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-f551df350a6a89b7f3ed3d9a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "vennootschap binnen vijftien dagen nadat de oprichtingsakte van de"
  },
  {
   "id": "e3",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-f551df350a6a89b7f3ed3d9a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Die kennisgeving geldt als een nieuwe aanvraag tot registratie over-"
  },
  {
   "id": "e4",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-f551df350a6a89b7f3ed3d9a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "ten name van de vennootschap."
  }
 ],
 "actor": {
  "text": "Company into which a registered contractor converted his sole proprietorship and of which he is the only partner.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Inform the competent registration commission; the notice counts as a new registration application and the original registration is deemed valid in the company's name pending the decision.",
  "evidenceIds": [
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Within fifteen days after the company's deed of incorporation.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.",
  "Concerns the contractor registration regime executing arts. 400–401 of the Income Tax Code 1992 and art. 30bis of the Act of 27 June 1969; the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows arts. 4 to 18 repealed by the royal decree of 3 August 2012 (art. 1), in force 1 September 2012. Historical context only; do not build a registration check on it.",
  "Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.",
  "Second-reader check 2026-12-08: the limitation said the end of the registration regime was not verified in this archive; the consolidated text is archived and is now cited. Art. 6 is repealed from 1 September 2012 (royal decree of 3 August 2012, art. 1). Claims unchanged; they describe the first publication only.",
  "Follow-up 2026-12-09: the registration articles 4 to 18 (including this one) are shown as repealed by royal decree 2012-08-03/08, art. 1, in force 1 September 2012 (consolidated text royal-decree-2007-12-27, passage p-f9936ac6c2a6ecebe4cc5d1d); there is no current registration rule in this decree, so no proposition states one."
 ]
}
```

### royal-decree-2007-12-27-gazette p-dcae1563bd84283be0609ac2 (context)

```text
§ 2. Lorsqu’un entrepreneur enregistré cesse ses activités et que ces § 2. Wanneer een geregistreerde aannemer zijn werkzaamheden
activités sont continuées par le conjoint ou par un ou plusieurs héritiers stopzet en die werkzaamheden worden voortgezet door de echtgenoot
ou successibles en ligne directe de cet entrepreneur, celui qui continue of door één of meer erfgenamen of erfgerechtigden in de rechte lijn van
les activités doit en informer dans les quinze jours la commission die aannemer, moet degene die de werkzaamheden voortzet daarvan
d’enregistrement compétente. Cette information est considérée comme binnen vijftien dagen kennis geven aan de bevoegde registratie-
une demande d’enregistrement conformément à l’article 3. En atten- commissie. Die kennisgeving geldt als een aanvraag tot registratie
dant la décision de la commission, l’enregistrement initial est censé overeenkomstig artikel 3. In afwachting van een beslissing van de
valoir dans le chef de la personne qui continue les activités. commissie wordt de oorspronkelijke registratie geacht geldig te blijven
ten name van degene die de werkzaamheden voortzet.
```

### royal-decree-2007-12-27-gazette p-f551df350a6a89b7f3ed3d9a (cited)

```text
§ 3. Lorsqu’un entrepreneur enregistré transforme son entreprise § 3. Wanneer een geregistreerde aannemer zijn eenmanszaak omvormt
individuelle en une société dans laquelle il est l’unique associé, tot een vennootschap waarin hij de enige vennoot is, moet die
cette société doit en informer la commission d’enregistrement compé- vennootschap binnen vijftien dagen nadat de oprichtingsakte van de
tente dans les quinze jours de l’acte de constitution de la société. vennootschap is verleden, de bevoegde registratiecommissie inlichten.
Cette information est considérée comme une demande d’enregistre- Die kennisgeving geldt als een nieuwe aanvraag tot registratie over-
ment conformément à l’article 3. En attendant la décision de la eenkomstig artikel 3. In afwachting van een beslissing van de
commission, l’enregistrement initial est censé valoir dans le chef de la commissie wordt de oorspronkelijke registratie geacht geldig te blijven
société. ten name van de vennootschap.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66281
Section 4. — Radiation de l’enregistrement Afdeling 4. — Schrapping van de registratie
```

### royal-decree-2007-12-27-gazette p-43d28745763067fdeb617e2b (context)

```text
Art. 7. La commission d’enregistrement visée à la section 5 ci-après Art. 7. De in afdeling 5 hierna bedoelde registratiecommissie kan in
peut décider la radiation de l’enregistrement dans les cas suivants : de navolgende gevallen beslissen dat de registratie wordt geschrapt :
1° lorsqu’il se produit un fait, autre que ceux visés à l’article 8, 1° wanneer zich een ander feit dan de in artikel 8 bedoelde feiten,
qui aurait constitué un empêchement à l’octroi de l’enregistrement en voordoet dat een beletsel zou zijn geweest voor het verlenen van de
application de l’article 2 s’il s’était produit auparavant; registratie bij toepassing van artikel 2, mocht het zich tevoren hebben
voorgedaan;
2° lorsque l’intéressé néglige de fournir aux organismes compétents, 2° wanneer de betrokkene nalaat gegevens nodig voor de berekening
dans les délais prescrits et conformément aux prescriptions du pays van de bijdragen voor sociale zekerheid, binnen de voorgeschreven
concerné, les données nécessaires au calcul des cotisations à la sécurité termijnen aan de bevoegde instellingen te bezorgen volgens de
sociale; voorschriften van het betrokken land;
3° lorsque l’intéressé accuse un retard de plus de trois mois dans le 3° wanneer de betrokkene meer dan drie maanden ten achteren is
dépôt de ses déclarations en matière de précompte professionnel ou de met het indienen van zijn aangiften inzake bedrijfsvoorheffing of
taxe sur la valeur ajoutée; belasting over de toegevoegde waarde;
4° lorsqu’un ensemble de circonstances fait apparaître que l’on peut 4° wanneer uit een geheel van omstandigheden blijkt dat er een
sérieusement craindre que l’intéressé ne remplira pas ses obligations ernstig gevaar bestaat dat de betrokkene zijn fiscale of sociale
fiscales ou sociales; verplichtingen niet zal nakomen;
5° lorsque l’intéressé s’est abstenu de donner suite à l’invitation qui 5° wanneer de betrokkene heeft nagelaten gevolg te geven aan de
lui a été adressée en vertu de l’article 10, § 2; verzoeken die krachtens artikel 10, § 2, aan hem worden gericht;
6° lorsque les prescriptions de l’article 6 du présent arrête ne sont pas 6° wanneer het bepaalde in artikel 6 van dit besluit niet wordt
observées; nageleefd;
```

## lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db

- inputSha256: `14296e84e44dc99739aeb16f0d3ae6edb81bad2b67010c18494f8f41d97dfcc1`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db",
 "kind": "definition",
 "title": "Royal decree 27 December 2007 art. 26 §1: employer not considered an RSZ debtor for art. 30bis §3",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-d2071c64-671b-403c-ba2f-cf46b0781181",
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-8ab81a58ecbbef32588927c8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 26. § 1. Voor de toepassing van artikel 30bis, § 3, zevende lid,"
  },
  {
   "id": "e2",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-8ab81a58ecbbef32588927c8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezon-"
  },
  {
   "id": "e3",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-8ab81a58ecbbef32588927c8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "den tot en met de aangiften betreffende het voorlaatste verlopen"
  },
  {
   "id": "e4",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-8ab81a58ecbbef32588927c8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- niet meer dan 2.500,00 EUR verschuldigd is als bijdragen, vermeer-"
  },
  {
   "id": "e5",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-8ab81a58ecbbef32588927c8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- in afwijking van het streepje dat voorafgaat, voor de werkgever die"
  },
  {
   "id": "e6",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-8ab81a58ecbbef32588927c8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "ressorteert onder het Paritair Comité voor het bouwbedrijf en die geen"
  },
  {
   "id": "e7",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-8ab81a58ecbbef32588927c8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het vorig kalenderjaar, de provisies betaald hebben die voorzien zijn in"
  }
 ],
 "actor": {
  "text": "Employer assessed for the purposes of art. 30bis §3, seventh paragraph, of the Act of 27 June 1969.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Is considered not to be a debtor towards RSZ when the listed conditions are met.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "All required declarations up to and including the penultimate elapsed quarter were sent to RSZ.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  },
  {
   "text": "Owes no more than EUR 2,500 in contributions, surcharges, fixed indemnities, late interest or court costs.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "For an employer under the Joint Committee for construction (PC 124) that owed no contributions for the corresponding quarter of the previous calendar year, the EUR 2,500 condition is replaced by having paid the provisions of art. 34bis of the royal decree of 28 November 1969.",
   "evidenceIds": [
    "e5",
    "e6",
    "e7"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "EUR 2,500.00 maximum outstanding.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "limitations": [
  "Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.",
  "The EUR 2,500 amount and the exact paragraph of art. 30bis it serves may have been amended since 2007; verify the current consolidated decree and the current RSZ withholding-obligation consultation. Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.",
  "Second-reader check 2026-12-08: the limitations asked to verify the current text; the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows art. 26 § 1 repealed by the Act of 21 December 2018 (art. 47), in force 1 April 2019. The EUR 2,500 amount and the PC 124 derogation claimed here are the 2007 wording only; the current debtor definition must be read in art. 30bis of the Act of 27 June 1969. Claims unchanged.",
  "Follow-up 2026-12-09: art. 26, § 1, is shown as repealed by the Act of 21 December 2018 (art. 47), in force 1 April 2019, in the consolidated text royal-decree-2007-12-27 (passage p-08b87a9e9be09a817c70876d). The EUR 2,500 rule now sits in art. 30bis, § 3/1, of the Act of 27 June 1969 (lk-498e3469); who counts as a debtor in art. 30bis, § 3 (lk-779d3696)."
 ]
}
```

### royal-decree-2007-12-27-gazette p-92e4333acd28048dc16af88c (context)

```text
§ 2. Lorsque, conformément à l’article 24, le montant versé est affecté, § 2. Wanneer overeenkomstig artikel 24 het gestorte bedrag geheel of
en tout ou en partie, au paiement de dettes qui concernent les gedeeltelijk wordt aangewend tot betaling van schulden inzake socia-
cotisations de sécurité sociale, l’Office national en avise le demandeur lezekerheidsbijdragen, geeft de Rijksdienst binnen de in § 1 vastge-
dans le délai fixé au § 1er et lui fournit en outre toutes les données stelde termijn daarvan kennis aan de aanvrager en verstrekt hem
concernant les dettes apurées. bovendien alle gegevens omtrent de aangezuiverde schulden.
```

### royal-decree-2007-12-27-gazette p-8ab81a58ecbbef32588927c8 (cited)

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

### royal-decree-2007-12-27-gazette p-1c4f02a717c577e3790389c5 (context)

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

