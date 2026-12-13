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
  "seconds": 15.7,
  "detail": "run by the remote factory executor at 8e1a041fa8af0e06835e144277859054a5772ab8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.0,
  "detail": "run by the remote factory executor at 8e1a041fa8af0e06835e144277859054a5772ab8"
 }
]
```

## lk-36f92498-94d3-444c-9f92-1e626db6be3a

- inputSha256: `587990fca1cb71d29499851fcdb69390ef474240cf00e5effc8bacd94117bd5d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-36f92498-94d3-444c-9f92-1e626db6be3a",
 "kind": "reference",
 "title": "Voluntary dissolution of Constructiv: joint committee appoints liquidators and allocates assets close to the fund's purposes",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-9c0921929a886304fea38237",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Artikel 41. In geval van vrijwillige ontbinding van"
  },
  {
   "id": "e2",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-9c0921929a886304fea38237",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Constructiv, stelt het Paritair Comité vereffenaars"
  },
  {
   "id": "e3",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-9c0921929a886304fea38237",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Deze bestemming zal zo nauw mogelijk aansluiten"
  }
 ],
 "actor": {
  "text": "The PC 124 joint committee.",
  "evidenceIds": [
   "e2"
  ]
 },
 "action": {
  "text": "On voluntary dissolution of Constructiv, appoints liquidators, sets their powers and decides on the allocation of assets after paying debts, as close as possible to Constructiv's purposes.",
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
  "Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).",
  "The agreement states entry into force on 1 October 2016 for an indefinite period; whether it was made generally binding by royal decree, later amendments (e.g. the agreement of 19 March 2026, archived as constructiv-statutes-cao-2026) and current applicability are unverified.",
  "Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.",
  "No effect on Flie.",
  "No executable rule; empty collections do not imply absence."
 ]
}
```

### constructiv-statutes-cao-2016 p-fca9f44f3a344438a892b3de (context)

```text
Artikel 40. Over een statutenwijziging kan slechts Article 40. Une modification des statuts peut
beraadslaagd worden indien deze uitdrukkelijk seulement faire l'objet d'une délibération si elle a
vermeld werd in de agenda van de uitnodiging voor été explicitement annoncée dans l'ordre du jour de
de vergadering van het Paritair Comité voor het la convocation à la réunion de la Commission
bouwbedrijf. paritaire de la construction.
Titel VIII - Wijze van ontbinding, Titre VIII - Mode de dissolution, de
verevening en aanwending van liquidation et d'affectation du
het vermogen patrimoine
```

### constructiv-statutes-cao-2016 p-9c0921929a886304fea38237 (cited)

```text
Artikel 41. In geval van vrijwillige ontbinding van Article 41. En cas de dissolution volontaire de
Constructiv, stelt het Paritair Comité vereffenaars Constructiv, la Commission paritaire nomme des
aan, bepaalt hun bevoegdheden en beslist over de liquidateurs, détermine leurs pouvoirs et décide de
bestemming van de goederen en de waarden van l'affectation des biens et valeurs de Constructiv,
Constructiv na vereffening van de schulden. après acquittement du passif.
Deze bestemming zal zo nauw mogelijk aansluiten Cette affectation doit se rapprocher autant que
op de doelen waarvoor Constructiv werd opgericht. possible des objets pour lesquels Constructiv a été
créé.
***** *****
Constructiv _ statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 23/23
```

## lk-efebddf2-3795-4da6-b062-6448ca7171e1

- inputSha256: `80a67ad1da6fedeebbbb828d61b7332a3cadc9f5b2909be592bd792324f89bcb`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-efebddf2-3795-4da6-b062-6448ca7171e1",
 "kind": "reference",
 "title": "Transitional designation of Constructiv's directors, chair and vice-chairs for 3 years and 3 months at entry into force",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-2999446db74927468ba49ef2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 7. In afwijking van artikel 18 § 3, § 5 en § 6 gaat"
  },
  {
   "id": "e2",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-2999446db74927468ba49ef2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "aanduiding voor 3 jaar en 3 maanden van de"
  },
  {
   "id": "e3",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-0ea974cb5eb3b2662720c497",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 1. Constructiv wordt bestuurd door een raad van"
  }
 ],
 "actor": {
  "text": "The PC 124 joint committee for construction.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "By derogation from art. 18, §§ 3, 5 and 6, designates Constructiv's directors, chair and vice-chairs for 3 years and 3 months when this agreement enters into force.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "At entry into force of the agreement (1 October 2016), for 3 years and 3 months.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Term of 3 years and 3 months; the board has fourteen directors (art. 18, § 1).",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "limitations": [
  "Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).",
  "The agreement states entry into force on 1 October 2016 for an indefinite period; whether it was made generally binding by royal decree, later amendments (e.g. the agreement of 19 March 2026, archived as constructiv-statutes-cao-2026) and current applicability are unverified.",
  "Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.",
  "Governance only; no effect on Flie.",
  "No executable rule; empty collections do not imply absence."
 ]
}
```

### constructiv-statutes-cao-2016 p-2604ffbd347a3f34a0b33579 (context)

```text
§ 6. Het Paritair Comité voor het bouwbedrijf § 6. La Commission paritaire de la construction
Constructiv _ statuten_ 30.06.2016 Constructiv_statuts _30.06.2016 13/23
benoemt eveneens om de drie jaar de twee nomme également tous les trois ans, les deux vice-
ondervoorzitters, die worden voorgesteld door de présidents proposés par le conseil d'administration,
raad van bestuur, de ene vanuit de groep van de l'un émanant du groupe des travailleurs et l'autre
werknemers en de andere vanuit de groep van de émanant du groupe des employeurs.
werkgevers.
Wanneer de voorzitter verhinderd is op een En cas d'empêchement du président pour une
vergadering van de raad van bestuur, neemt één réunion du conseil d'administration, un des vice-
van de ondervoorzitters zijn ambt waar. présidents exerce ses fonctions.
```

### constructiv-statutes-cao-2016 p-2999446db74927468ba49ef2 (cited)

```text
§ 7. In afwijking van artikel 18 § 3, § 5 en § 6 gaat § 7. Par dérogation à l'article 18 § 3, § 5 et § 6 et
het Paritair Comité voor het Bouwbedrijf bij de lors de l'entrée en vigueur de la présente CCT, la
inwerkingtreding van de huidige CAO over tot de Commission paritaire de la construction procède à
aanduiding voor 3 jaar en 3 maanden van de la désignation pour 3 ans et 3 mois, des
bestuurders, de voorzitter eri de ondervoorzitters administrateurs, président et vice-présidents de
van Constructiv. Constructiv.
Artikel19 - Bevoegdheden van de raad van Article 19 - Compétences du conseil
bestuur d'administration
```

### constructiv-statutes-cao-2016 p-a62d7939690b0942b74c087a (context)

```text
§ 1. De raad van bestuur is belast met de uitvoering § 1. Le conseil d'administration est chargé de
van de richtlijnen van het Paritair Comité voor het l'exécution des directives de la Commission
bouwbedrijf en is verantwoordelijk voor zijn paritaire de la construction et est responsable de
activiteiten tegenover deze laatste. son activité vis-à-vis de cette dernière.
De raad van bestuur legt ten laatste zes maanden Au plus tard 6 mois après la fin de l'année
na het einde van het boekjaar een jaarverslag met comptable, le conseil d'administration dépose un
inbegrip van de jaarrekening voor aan het Paritair rapport annuel incluant les comptes annuels devant
Comité voor het bouwbedrijf. la Commission paritaire de la construction.
```

### constructiv-statutes-cao-2016 p-9fae18837c3cb3a03d24bbc8 (context)

```text
Artikel 18 - Samenstelling van de raad van Article 18 - Composition du conseil
bestuur d'administration
```

### constructiv-statutes-cao-2016 p-0ea974cb5eb3b2662720c497 (cited)

```text
§ 1. Constructiv wordt bestuurd door een raad van § 1. Constructiv est administré par un conseil
bestuur die is samengesteld uit veertien d'administration, composé de quatorze
Constructiv _ statuten_ 30.06.2016 Constructiv _ statuts _ 30.06.2016 12/23
bestuurders die door en onder de leden van het administrateurs désignés par et parmi les membres
Paritair Comité voor het bouwbedrijf worden de la Commission paritaire de la construction.
aangeduid.
```

### constructiv-statutes-cao-2016 p-c380c12b5a573c4d7dd541d1 (context)

```text
§ 2. Deze bestuurders worden voor de helft § 2. Ces administrateurs sont désignés pour moitié
aangeduid op voordracht van de organisaties die de sur proposition des organisations qui représentent
werkgevers vertegenwoordigen en voor de andere les employeurs et pour l'autre moitié, sur
helft op voordracht van de organisaties die de proposition des organisations qui représentent les
werknemers vertegenwoordigen: travailleurs:
1 zeven
0
vertegenwoordigers van de 1 sept représentants des organisations des
0
werkgeversorganisaties, waarvan: employeurs dont:
a) vier aangeduid door de Confederatie Bouw; a) quatre désignés par la Confédération
b) twee aangeduid door Bouwunie; Construction;
c) een aangeduid door FEMA. b) deux désignés par Bouwunie ;
c) un désigné par FEMA.
2 0
zeven vertegenwoordigers van de 2 sept
0
représentants des organisations
werknemersorganisaties, waarvan: syndicales dont:
a) drie aangeduid door ACV~BIE; a) trois désignés par la CSC~BIE;
```

