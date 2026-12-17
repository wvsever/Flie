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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at 29ef19a219b36e7d0295da97733a12b374e077b9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.5,
  "detail": "run by the remote factory executor at 29ef19a219b36e7d0295da97733a12b374e077b9"
 }
]
```

## lk-b36e280d-4b91-4a63-a6b2-7ca830bc2d0c

- inputSha256: `fd3690b1dbfad0e917fef321ee89313dd704eec67b3b76b7eccefa75e64b85b5`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-760eb0bc59a6703939a647b0 (context), eu-clp-regulation-1272-2008/p-fcea58a5d5161bddbcda9896 (cited), eu-clp-regulation-1272-2008/p-fc8669b6ef85d0eb21d5dd64 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b36e280d-4b91-4a63-a6b2-7ca830bc2d0c","kind":"reference","title":"CLP Annex I 2.8.2.3: self-reactive hazard types","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fcea58a5d5161bddbcda9896","quote":"Zelfontledende stoffen en mengsels worden volgens de volgende principes ingedeeld in een van de zeven categorieën (typen A tot en met G) van deze klasse:"}],"actor":{"text":"Qualified chemical classification specialist.","evidenceIds":["e1"]},"action":{"text":"Recognise the existence of specialist self-reactive hazard types A–G.","evidenceIds":["e1"]},"limitations":["No experimental protocols, thresholds or classification calculations; use authoritative supplier documentation.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-b36e280e-4b91-4a63-a6b2-7ca830bc2d0d

- inputSha256: `cd3373924e8d1e63be36e17ebe869efb3aaffbb191526e9dd11e436385ab260a`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-fcea58a5d5161bddbcda9896 (context), eu-clp-regulation-1272-2008/p-fc8669b6ef85d0eb21d5dd64 (cited), eu-clp-regulation-1272-2008/p-283f8eb5c360f989c5bb1649 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b36e280e-4b91-4a63-a6b2-7ca830bc2d0d","kind":"obligation","title":"CLP Annex I 2.8.3: self-reactive hazard communication","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fc8669b6ef85d0eb21d5dd64","quote":"Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.8.1 vermelde etiketteringselementen gebruikt."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fc8669b6ef85d0eb21d5dd64","quote":"Aan type G zijn geen gevarenvoorlichtingselementen toegewezen, het type komt aan bod in verband met eigenschappen die behoren tot andere gevarenklassen."}],"actor":{"text":"Supplier responsible for hazard communication.","evidenceIds":["e1","e2"]},"action":{"text":"Use applicable table 2.8.1 elements and consider other hazard classes for type G.","evidenceIds":["e1","e2"]},"limitations":["Do not infer safety from the absence of class-specific label elements.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-be665b89-a114-4eb8-9ae8-3ae96e6181cf

- inputSha256: `1593fd3edcc82ddda1b11fa215f2276176a448dddaf365a72e6832b446734619`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-dc72c750215c3aa09ca7d180 (context), eu-clp-regulation-1272-2008/p-c6d92fdf84997becd915085e (cited), eu-clp-regulation-1272-2008/p-2badf32b04757d45c65b3390 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-be665b89-a114-4eb8-9ae8-3ae96e6181cf","kind":"obligation","title":"CLP Annex I 3.3.2.2.2: skin corrosion before eye-hazard testing","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c6d92fdf84997becd915085e","quote":"Voordat een test voor mogelijk ernstig oogletsel/oogirritatie wordt gemaakt, moet eerst worden beoordeeld of de stof bijtend is voor de huid, zodat voorkomen wordt dat stoffen die bijtend zijn voor de huid worden getest op plaatselijke effecten op de ogen."}],"actor":{"text":"Competent substance classifier.","evidenceIds":["e1"]},"action":{"text":"Assess skin corrosivity before possible serious eye damage/irritation test.","evidenceIds":["e1"]},"timing":[{"text":"Before eye-hazard test.","evidenceIds":["e1"]}],"limitations":["Classification methodology, not an instruction for construction staff to perform tests.","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-c47f390b-5a92-4b74-b7c3-6db941cd3e0a

- inputSha256: `b8ea1a6f5d8beb3ccc548c8f76ca91fb999ddc8f7ece9b41f277f08f98e32f81`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-3efd81747f64b514160325d5 (context), eu-clp-regulation-1272-2008/p-ae97b754e397babd9922e77b (cited), eu-clp-regulation-1272-2008/p-2b08cdb4428b9b7da088ba56 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c47f390b-5a92-4b74-b7c3-6db941cd3e0a","kind":"reference","title":"CLP Annex I 3.1.3.3: acute toxicity mixture evidence","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-ae97b754e397babd9922e77b","quote":"Om bij de gevarenindeling van mengsels gebruik te kunnen maken van alle beschikbare gegevens, zijn bepaalde uitgangspunten geformuleerd die bij de gefaseerde aanpak in voorkomend geval worden gevolgd:"}],"actor":{"text":"Qualified toxicological classification specialist.","evidenceIds":["e1"]},"action":{"text":"Consult the staged mixture assessment principles and document evidence used.","evidenceIds":["e1"]},"limitations":["Do not derive mixture toxicity from incomplete data; no toxicity formula implemented.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-c47f390c-5a92-4b74-b7c3-6db941cd3e0b

- inputSha256: `8d960d447ce2a36f1213834344f5e28e9a39587dffe8b2d7396d280b462ce19f`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-cc3554b4154eb6222dc3ae36 (context), eu-clp-regulation-1272-2008/p-a13fccc208ec2f4e8fd96137 (cited), eu-clp-regulation-1272-2008/p-09ecdca4e50110c21970af8b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c47f390c-5a92-4b74-b7c3-6db941cd3e0b","kind":"reference","title":"CLP Annex I 3.1.3.6.2: specialist expertise for acute toxicity estimation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a13fccc208ec2f4e8fd96137","quote":"Deze aanpak vergt gewoonlijk substantiële aanvullende technische informatie en hoogopgeleide en ervaren deskundigen om een betrouwbare schatting van de acute toxiciteit mogelijk te maken"}],"actor":{"text":"Qualified toxicological classification specialist.","evidenceIds":["e1"]},"action":{"text":"Recognise that the stated approach requires substantial technical information and experienced experts.","evidenceIds":["e1"]},"limitations":["Preserve unknown toxicity information in supplier documentation; no dose calculations or toxicological estimates by Flie.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-c47f390f-5a92-4b74-b7c3-6db941cd3e0e

- inputSha256: `f06a95ad2f98f63166844220819efc98a331e8a6536b5dda8a6c6c1889d5ddcf`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-347eab8a29d66e35e443bd1a (context), eu-clp-regulation-1272-2008/p-36233dfcfcf3440177e16d5c (cited), eu-clp-regulation-1272-2008/p-2feeb3bed86c4ad02a9375ae (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c47f390f-5a92-4b74-b7c3-6db941cd3e0e","kind":"reference","title":"CLP Annex I 3.2.2.2.7: skin hazard weight of evidence","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-36233dfcfcf3440177e16d5c","quote":"moet de totale hoeveelheid beschikbare informatie in aanmerking worden genomen en de bewijskracht van alle informatie worden bepaald."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-36233dfcfcf3440177e16d5c","quote":"Dit geldt in het bijzonder wanneer voor sommige parameters tegenstrijdige informatie beschikbaar is."}],"actor":{"text":"Qualified classifier assessing skin corrosion or irritation.","evidenceIds":["e1","e2"]},"action":{"text":"Consider total available evidence, particularly contradictory information.","evidenceIds":["e1","e2"]},"limitations":["Specialist assessment only; no automatic classification from isolated measurements.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-c47f3911-5a92-4b74-b7c3-6db941cd3e10

- inputSha256: `2c2243d34edf23b6b2438116afaaf6ade8f767b896b2d6ca4e9b52e36d83553b`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-2feeb3bed86c4ad02a9375ae (context), eu-clp-regulation-1272-2008/p-dc72c750215c3aa09ca7d180 (cited), eu-clp-regulation-1272-2008/p-c6d92fdf84997becd915085e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c47f3911-5a92-4b74-b7c3-6db941cd3e10","kind":"reference","title":"CLP Annex I 3.3.1.2: eye hazard evidence priority","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-dc72c750215c3aa09ca7d180","quote":"Over het algemeen moet primair de nadruk liggen op de bestaande gegevens over mensen, vervolgens op gegevens over dieren, vervolgens op in-vitrogegevens en vervolgens op andere informatiebronnen."}],"actor":{"text":"Qualified classifier assessing eye hazards.","evidenceIds":["e1"]},"action":{"text":"Consult the stated general priority of existing evidence when assessing eye hazards.","evidenceIds":["e1"]},"limitations":["Read full weight-of-evidence provisions; no new tests or automated classification.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-d58a4a01-6b93-4c85-a8d4-5ec852de4f00

- inputSha256: `21b2db4cbe7061b2a289129c2cb6a7fc3ce17bd64bf3a370c592e51e4f7c2810`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-c6d92fdf84997becd915085e (context), eu-clp-regulation-1272-2008/p-2badf32b04757d45c65b3390 (cited), eu-clp-regulation-1272-2008/p-7a0d20632333fecef5936a43 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d58a4a01-6b93-4c85-a8d4-5ec852de4f00","kind":"reference","title":"CLP Annex I 3.3.3.3.4.1: special care for eye hazard mixtures","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-2badf32b04757d45c65b3390","quote":"Aan de indeling van bepaalde soorten mengsels, die stoffen als zuren en basen, anorganische zouten, aldehyden, fenolen en oppervlakteactieve stoffen bevatten, moet bijzondere zorg worden besteed."}],"actor":{"text":"Qualified chemical classifier.","evidenceIds":["e1"]},"action":{"text":"Exercise particular care in assessment of mixtures containing the listed substance types.","evidenceIds":["e1"]},"limitations":["Do not infer hazard classification from concentration alone.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-d58a4a02-6b93-4c85-a8d4-5ec852de4f01

- inputSha256: `7b5595755c21e2b7448d6696d93e091ff5213eb1ce7342a435f4bab49430e600`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-eaaa084eba524abb879fbe98 (context), eu-clp-regulation-1272-2008/p-8a53c3f6ffdc59c8a3c98b38 (cited), eu-clp-regulation-1272-2008/p-e7f0ac811ad0b11fcc9a09de (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d58a4a02-6b93-4c85-a8d4-5ec852de4f01","kind":"reference","title":"CLP Annex I 3.4.2.2.1.3: skin sensitisation evidence","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-8a53c3f6ffdc59c8a3c98b38","quote":"De indeling van huidallergenen wordt normaal gesproken gebaseerd op effecten bij mens of dier, met inachtneming van de bewijskracht, zoals beschreven in punt 3.4.2.2.2."}],"actor":{"text":"Qualified classifier.","evidenceIds":["e1"]},"action":{"text":"Assess skin sensitisation using the prescribed weight of evidence.","evidenceIds":["e1"]},"limitations":["Preserve supplier classification; do not generate medical or toxicological assessments.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-d58a4a04-6b93-4c85-a8d4-5ec852de4f03

- inputSha256: `497794ea7ccac472b2630d43bb4fd589e7ae56a4441d695700f6810ff765e34b`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-cf4971b1c02682aa25ae24e1 (context), eu-clp-regulation-1272-2008/p-995baa8d6423291a42e6ed6c (cited), eu-clp-regulation-1272-2008/p-b6e34e5609c7452127ab8da1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d58a4a04-6b93-4c85-a8d4-5ec852de4f03","kind":"reference","title":"CLP Annex I 3.5.2.3.9: expert assessment of mutagenicity","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-995baa8d6423291a42e6ed6c","quote":"De indeling van afzonderlijke stoffen wordt gebaseerd op de totale bewijskracht, aan de hand van de mening van deskundigen (zie punt 1.1.1)."}],"actor":{"text":"Qualified classifier.","evidenceIds":["e1"]},"action":{"text":"Use total weight of evidence and expert judgement for individual substance classification.","evidenceIds":["e1"]},"limitations":["No automated classification or testing.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-d58a4a05-6b93-4c85-a8d4-5ec852de4f04

- inputSha256: `e25e9fd93594e19149958f111d037fcf14912f28be8f7045930da7ba8ed2ab67`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-995baa8d6423291a42e6ed6c (context), eu-clp-regulation-1272-2008/p-b6e34e5609c7452127ab8da1 (cited), eu-clp-regulation-1272-2008/p-bc5f88d469a28381fe10ce25 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d58a4a05-6b93-4c85-a8d4-5ec852de4f04","kind":"obligation","title":"CLP Annex I 3.5.3.2.1: mutagenicity mixture documentation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-b6e34e5609c7452127ab8da1","quote":"Passende documentatie die de indeling onderbouwt, wordt bewaard en op verzoek ter beschikking gesteld om te worden bestudeerd."}],"actor":{"text":"Classifier relying on whole-mixture test data in the specified circumstances.","evidenceIds":["e1"]},"action":{"text":"Retain supporting classification documentation and make it available for examination on request.","evidenceIds":["e1"]},"limitations":["Read full section 3.5.3.2.1; not a universal obligation for construction end users.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-d58a4a06-6b93-4c85-a8d4-5ec852de4f05

- inputSha256: `8db650cc2bd6e7636459f69e958e97c5efe82418987322abc4074a297c7dea43`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-b6e34e5609c7452127ab8da1 (context), eu-clp-regulation-1272-2008/p-bc5f88d469a28381fe10ce25 (cited), eu-clp-regulation-1272-2008/p-7363c0a6b8b5c2dfc4d226c4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d58a4a06-6b93-4c85-a8d4-5ec852de4f05","kind":"reference","title":"CLP Annex I 3.6.2.1: route-specific carcinogenicity classification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-bc5f88d469a28381fe10ce25","quote":"In bepaalde gevallen kan een routespecifieke indeling gerechtvaardigd zijn, indien overtuigend kan worden bewezen dat het gevaar bij andere blootstellingsroutes niet aanwezig is."}],"actor":{"text":"Qualified classifier.","evidenceIds":["e1"]},"action":{"text":"Consider route-specific classification only where absence of hazard through other routes is convincingly demonstrated.","evidenceIds":["e1"]},"limitations":["Do not infer that unspecified routes are safe.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-d58a4a07-6b93-4c85-a8d4-5ec852de4f06

- inputSha256: `c02a5602c1b48bde690c3f3c20b548c5c7fe56d522bc05d0b6f64a42537386d6`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-bc5f88d469a28381fe10ce25 (context), eu-clp-regulation-1272-2008/p-7363c0a6b8b5c2dfc4d226c4 (cited), eu-clp-regulation-1272-2008/p-0872254eb302a753c99788f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d58a4a07-6b93-4c85-a8d4-5ec852de4f06","kind":"reference","title":"CLP Annex I 3.6.2.2.1: carcinogenicity evidence base","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7363c0a6b8b5c2dfc4d226c4","quote":"De evaluatie wordt gebaseerd op alle bestaande gegevens, collegiaal getoetste gepubliceerde studies en aanvullende gegevens die aanvaardbaar zijn."}],"actor":{"text":"Qualified classifier.","evidenceIds":["e1"]},"action":{"text":"Consider existing data, peer-reviewed published studies and acceptable additional evidence.","evidenceIds":["e1"]},"limitations":["No independent carcinogenicity prediction.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-d58a4a08-6b93-4c85-a8d4-5ec852de4f07

- inputSha256: `4060fac48cfd085e8c097f43cf52495734aeba2d15fc6adf9335d4a7b64737ae`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-0872254eb302a753c99788f5 (context), eu-clp-regulation-1272-2008/p-04ec103901acc37c9a57af63 (cited), eu-clp-regulation-1272-2008/p-060fa2ee9cd0ff6e640a48e8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d58a4a08-6b93-4c85-a8d4-5ec852de4f07","kind":"obligation","title":"CLP Annex I 3.6.3.2.1: carcinogenicity mixture documentation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-04ec103901acc37c9a57af63","quote":"Passende documentatie die de indeling onderbouwt, wordt bewaard en op verzoek ter beschikking gesteld om te worden bestudeerd."}],"actor":{"text":"Classifier relying on whole-mixture test data in the specified circumstances.","evidenceIds":["e1"]},"action":{"text":"Retain supporting documentation and provide it on request for examination.","evidenceIds":["e1"]},"limitations":["Read full section 3.6.3.2.1; verify current REACH SDS duties separately.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-d58a4a09-6b93-4c85-a8d4-5ec852de4f08

- inputSha256: `5816b399432a7ba269e2118cd8f67f9e87d28c9b957d9a397afea35578ceb232`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-fa51ae18c38f35e3ba13ec35 (context), eu-clp-regulation-1272-2008/p-71addc032bbd9475a80661b9 (cited), eu-clp-regulation-1272-2008/p-cde1d9f6a10e8af5c1ddb5c8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d58a4a09-6b93-4c85-a8d4-5ec852de4f08","kind":"reference","title":"CLP Annex I 3.7.2.2.1: separate lactation hazard category","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-71addc032bbd9475a80661b9","quote":"Indeling in de aanvullende categorie voor effecten op of via lactatie wordt in aanmerking genomen ongeacht een indeling in categorie 1A, categorie 1B of categorie 2."}],"actor":{"text":"Qualified classifier or safety professional.","evidenceIds":["e1"]},"action":{"text":"Recognise that the supplementary lactation hazard category is considered independently of the main reproductive toxicity categories.","evidenceIds":["e1"]},"limitations":["Preserve supplier warnings; no inference about individual workers or fitness for work.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-d58a4a0a-6b93-4c85-a8d4-5ec852de4f09

- inputSha256: `3f02c362a087fd34c767e1d068666428d1d4c223e6f224d0589de6bad8414471`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-71addc032bbd9475a80661b9 (context), eu-clp-regulation-1272-2008/p-cde1d9f6a10e8af5c1ddb5c8 (cited), eu-clp-regulation-1272-2008/p-3d1711fb99f642d2a8ef4889 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d58a4a0a-6b93-4c85-a8d4-5ec852de4f09","kind":"reference","title":"CLP Annex I 3.7.2.5.2: reproductive toxicity screening evidence","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cde1d9f6a10e8af5c1ddb5c8","quote":"kunnen eveneens worden gebruikt om een indeling te rechtvaardigen, hoewel erkend wordt dat deze bewijzen minder betrouwbaar zijn dan die van volledige studies."}],"actor":{"text":"Qualified classifier reviewing the screening tests specified in the provision.","evidenceIds":["e1"]},"action":{"text":"Recognise the stated lower reliability of screening evidence relative to full studies.","evidenceIds":["e1"]},"limitations":["Read full sentence and referenced studies; no testing instructions or classification derived.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-d58a4a0b-6b93-4c85-a8d4-5ec852de4f0a

- inputSha256: `d9c6f0a8e510993d7aa5773112719bb1d55131afeada99cca582609fb2c97c48`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-cde1d9f6a10e8af5c1ddb5c8 (context), eu-clp-regulation-1272-2008/p-3d1711fb99f642d2a8ef4889 (cited), eu-clp-regulation-1272-2008/p-6f1aec32addbfb9143dc49cb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d58a4a0b-6b93-4c85-a8d4-5ec852de4f0a","kind":"reference","title":"CLP Annex I 3.7.2.5.4: insufficient reproductive toxicity data","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-3d1711fb99f642d2a8ef4889","quote":"Ontoereikende gegevens mogen niet als primaire grondslag voor indeling worden gebruikt."}],"actor":{"text":"Qualified classifier assessing the data types specified in section 3.7.2.5.4.","evidenceIds":["e1"]},"action":{"text":"Do not use insufficient data as the primary basis for classification.","evidenceIds":["e1"]},"limitations":["Read scope of preceding sentences; absence of evidence is not evidence of safety.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-d58a4a0c-6b93-4c85-a8d4-5ec852de4f0b

- inputSha256: `fcdda23a5aa79d64ee46e43f44f63dcc63e2fdc9d553fcf25649c82a43bc0a6a`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-3d1711fb99f642d2a8ef4889 (context), eu-clp-regulation-1272-2008/p-6f1aec32addbfb9143dc49cb (cited), eu-clp-regulation-1272-2008/p-06283a44204c725801abdbc5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d58a4a0c-6b93-4c85-a8d4-5ec852de4f0b","kind":"obligation","title":"CLP Annex I 3.7.3.2.1: reproductive toxicity mixture documentation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6f1aec32addbfb9143dc49cb","quote":"Passende documentatie die de indeling onderbouwt, wordt bewaard en op verzoek ter beschikking gesteld om te worden bestudeerd."}],"actor":{"text":"Classifier relying on whole-mixture test data in the specified circumstances.","evidenceIds":["e1"]},"action":{"text":"Retain classification evidence and provide it on request for examination.","evidenceIds":["e1"]},"limitations":["Read full section; not a general construction-worker record retention rule.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-d58a4a0d-6b93-4c85-a8d4-5ec852de4f0c

- inputSha256: `00734d57ad42105bb2dbe4ed2299b53e9523b116529eef07a7cbf5f798a6b934`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d34aaf190d36039f52dd5088 (context), eu-clp-regulation-1272-2008/p-50548e0219ee8fc038d705c8 (cited), eu-clp-regulation-1272-2008/p-18da64ac599057b16c8e5fa2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d58a4a0d-6b93-4c85-a8d4-5ec852de4f0c","kind":"reference","title":"CLP Annex I 3.8.2.1.7.1: single-exposure target organ evidence","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-50548e0219ee8fc038d705c8","quote":"De indeling wordt ondersteund door gegevens die aantonen dat eenmalige blootstelling aan de stof een consistent en identificeerbaar toxisch effect veroorzaakt."}],"actor":{"text":"Qualified classifier.","evidenceIds":["e1"]},"action":{"text":"Consider evidence of consistent identifiable toxic effects following single exposure.","evidenceIds":["e1"]},"limitations":["Not an individual medical diagnosis or safe exposure threshold.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-d58a4a0e-6b93-4c85-a8d4-5ec852de4f0d

- inputSha256: `698c6a45bff237b4db380b8aa677379e5588a081ba3ecaee823b0f2be067267b`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-50548e0219ee8fc038d705c8 (context), eu-clp-regulation-1272-2008/p-18da64ac599057b16c8e5fa2 (cited), eu-clp-regulation-1272-2008/p-985ef429ea8d26c519ce31e7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d58a4a0e-6b93-4c85-a8d4-5ec852de4f0d","kind":"reference","title":"CLP Annex I 3.8.2.1.10.2: human evidence priority","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-18da64ac599057b16c8e5fa2","quote":"Positieve gegevens over de mens prevaleren, ongeacht de waarschijnlijke dosis, boven gegevens over dieren."}],"actor":{"text":"Qualified classifier assessing single-exposure specific target organ toxicity.","evidenceIds":["e1"]},"action":{"text":"Recognise the stated priority of positive human evidence within this provision.","evidenceIds":["e1"]},"limitations":["Read preceding condition concerning well-founded attributable evidence; no dose calculations.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b03-7c94-4d96-b9e5-4fd963ef5002

- inputSha256: `885b29d9b71b2c96ce719ea03d7cc692024bf8db3de582dcc3ba931e497e4736`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-6ddde2d322ae7d5e9a70d0ff (context), eu-clp-regulation-1272-2008/p-d1cad31b3385f64c2201e3f4 (cited), eu-clp-regulation-1272-2008/p-bda660bee7bfbd01c7da1389 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b03-7c94-4d96-b9e5-4fd963ef5002","kind":"reference","title":"CLP Annex I 3.10.3.1: aspiration mixture evidence","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d1cad31b3385f64c2201e3f4","quote":"Een mengsel wordt op basis van betrouwbare gegevens van goede kwaliteit over mensen in categorie 1 ingedeeld."}],"actor":{"text":"Qualified chemical classifier assessing whole-mixture data.","evidenceIds":["e1"]},"action":{"text":"Consider reliable, high-quality human evidence under the specified aspiration classification provision.","evidenceIds":["e1"]},"limitations":["No independent classification or viscosity calculations; read full section.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b04-7c94-4d96-b9e5-4fd963ef5003

- inputSha256: `27cb648ec05b392b306be810074fb3a76e174887a7102f341b010c324b2d6589`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-bda660bee7bfbd01c7da1389 (context), eu-clp-regulation-1272-2008/p-ad000ee568c187e4a62d2744 (cited), eu-clp-regulation-1272-2008/p-24414755f55fe4fb69110694 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b04-7c94-4d96-b9e5-4fd963ef5003","kind":"reference","title":"CLP Annex I 3.11.1.2.2: endocrine disruptor cross-class evidence","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-ad000ee568c187e4a62d2744","quote":"Gegevens die in aanmerking moeten worden genomen voor de indeling van stoffen overeenkomstig andere delen van deze bijlage, kunnen ook worden gebruikt voor de indeling van stoffen als hormoonontregelaar met gevolgen voor de menselijke gezondheid indien aan de criteria in dit deel is voldaan."}],"actor":{"text":"Qualified classifier.","evidenceIds":["e1"]},"action":{"text":"Consider relevant evidence from other Annex I hazard classes where human-health endocrine-disruption criteria are met.","evidenceIds":["e1"]},"limitations":["No automatic cross-class inference.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b05-7c94-4d96-b9e5-4fd963ef5004

- inputSha256: `cb913fe2706d31f636df1597b058bc24c072bf0a4feee49d00a776464cd44642`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-ad000ee568c187e4a62d2744 (context), eu-clp-regulation-1272-2008/p-24414755f55fe4fb69110694 (cited), eu-clp-regulation-1272-2008/p-78eabc3c9c249102542f8d2e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b05-7c94-4d96-b9e5-4fd963ef5004","kind":"reference","title":"CLP Annex I 3.11.2.3.1: endocrine disruptor evidence assessment","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-24414755f55fe4fb69110694","quote":"De indeling als hormoonontregelaar met gevolgen voor de menselijke gezondheid vindt plaats op basis van een bepaling van de totale bewijskracht met behulp van de mening van deskundigen (zie punt 1.1.1)."}],"actor":{"text":"Qualified classifier.","evidenceIds":["e1"]},"action":{"text":"Use total weight of evidence and expert judgement for human-health endocrine disruption.","evidenceIds":["e1"]},"limitations":["No automated toxicology.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b06-7c94-4d96-b9e5-4fd963ef5005

- inputSha256: `985a7636a32ea9d885b874335131d1f07aa59f5ecc65e3fe10fba18188b013b5`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-24414755f55fe4fb69110694 (context), eu-clp-regulation-1272-2008/p-78eabc3c9c249102542f8d2e (cited), eu-clp-regulation-1272-2008/p-278f2f9bc1ffc1fc8aeb3b1c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b06-7c94-4d96-b9e5-4fd963ef5005","kind":"obligation","title":"CLP Annex I 3.11.3.2.1: endocrine disruption mixture documentation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-78eabc3c9c249102542f8d2e","quote":"Passende documentatie die de indeling onderbouwt, wordt bewaard en op verzoek ter beschikking gesteld om te worden bestudeerd."}],"actor":{"text":"Classifier relying on whole-mixture data in the specified circumstances.","evidenceIds":["e1"]},"action":{"text":"Retain supporting classification documentation and provide it for examination on request.","evidenceIds":["e1"]},"limitations":["Read full section and effective dates; not a universal contractor record duty.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-fb390e1e-97a2-466c-b0f0-5d4b411dd942

- inputSha256: `60ed8677eeff78961adde3b49b37d4396be36c5b73f8671c0d05b7e43496e751`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-7a0d20632333fecef5936a43 (context), eu-clp-regulation-1272-2008/p-eaaa084eba524abb879fbe98 (cited), eu-clp-regulation-1272-2008/p-8a53c3f6ffdc59c8a3c98b38 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fb390e1e-97a2-466c-b0f0-5d4b411dd942","kind":"obligation","title":"CLP Annex I 3.4.2.1.1.1: respiratory sensitiser category","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-eaaa084eba524abb879fbe98","quote":"Inhalatieallergenen worden in categorie 1 ingedeeld als er onvoldoende gegevens voor een nadere indeling in een van de subcategorieën zijn."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-eaaa084eba524abb879fbe98","quote":"Als er wel voldoende gegevens zijn, worden inhalatieallergenen aan de hand van een verfijnde beoordeling overeenkomstig 3.4.2.1.1.3 ingedeeld in subcategorie 1A (sterke allergenen) of 1B (overige inhalatieallergenen)."}],"actor":{"text":"Competent classifier of identified respiratory sensitisers.","evidenceIds":["e1","e2"]},"action":{"text":"Classify in category 1 if evidence insufficient for subcategorisation.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Respiratory sensitiser identified; insufficient data to distinguish subcategories.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"With sufficient data, refine assessment for category 1A or 1B.","evidenceIds":["e1","e2"]}],"limitations":["Do not classify an unknown substance as sensitiser merely because data missing.","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-760eb0bc59a6703939a647b0 (context by lk-b36e280d-4b91-4a63-a6b2-7ca830bc2d0c)

```text
Noot 2
Aerosolen worden niet als ontvlambare vaste stoffen ingedeeld; zie punt 2.3.
▼B
2.7.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.7.2 vermelde etiketteringselementen gebruikt.
Tabel 2.7.2.
Etiketteringselementen voor ontvlambare vaste stoffen
Indeling | categorie 1 | categorie 2
GHS-pictogrammen | [image: image] | [image: image]
Signaalwoord: | Gevaar | Waarschuwing
Gevarenaanduiding | H228: Ontvlambare vaste stof | H228: Ontvlambare vaste stof
Voorzorgsmaatregelen i.v.m. reactie | P210 P240 P241 P280 | P210 P240 P241 P280
Voorzorgsmaatregelen i.v.m. reactie | P370 + P378 | P370 + P378
Voorzorgsmaatregelen i.v.m. opslag
Voorzorgsmaatregelen i.v.m. reactie
2.8. Zelfontledende stoffen en mengsels
2.8.1. Definitie
2.8.1.1. Onder „zelfontledende stoffen of mengsels” worden verstaan thermisch instabiele vloeibare of vaste stoffen of mengsels die, ook zonder dat daarbij zuurstof (lucht) is betrokken, een sterk exotherme ontleding kunnen ondergaan. Stoffen en mengsels die overeenkomstig dit deel als ontplofbare stoffen, organische peroxiden of oxiderende stoffen zijn ingedeeld, vallen niet onder deze definitie.
2.8.1.2. Zelfontledende stoffen en mengsels worden geacht explosieve eigenschappen te hebben wanneer laboratoriumproeven uitwijzen dat zij kunnen detoneren, snel explosief kunnen verbranden of bij verwarming onder opsluiting een heftige reactie kunnen vertonen.
2.8.2. Indelingscriteria
```

### eu-clp-regulation-1272-2008 p-fcea58a5d5161bddbcda9896 (cited by lk-b36e280d-4b91-4a63-a6b2-7ca830bc2d0c, lk-b36e280e-4b91-4a63-a6b2-7ca830bc2d0d)

```text
2.8.2.1. Indeling in deze klasse wordt overwogen voor alle zelfontledende stoffen of mengsels, tenzij:
a) het ontplofbare stoffen overeenkomstig de criteria in punt 2.1 zijn;
b) het oxiderende vloeistoffen of vaste stoffen overeenkomstig de criteria in punt 2.13 of 2.14 zijn, met dien verstande dat mengsels van oxiderende stoffen die voor ten minste 5 % uit brandbare organische stoffen bestaan, volgens de procedure van punt 2.8.2.2 als zelfontledende stoffen worden ingedeeld;
c) het organische peroxiden overeenkomstig de criteria in punt 2.15 zijn;
d) hun ontledingswarmte minder dan 300 J/g bedraagt; of
e) hun temperatuur van zelfversnellende ontleding (SADT) hoger is dan 75 oC voor een verpakking van 50 kg ( 10 ).
2.8.2.2. Mengsels van oxiderende stoffen die aan de criteria voor indeling als oxiderende stof voldoen, voor ten minste 5 % uit brandbare organische stoffen bestaan en niet aan de in punt 2.8.2.1 onder a), c), d) of e) vermelde criteria voldoen, worden onderworpen aan de indelingsprocedure voor zelfontledende stoffen.
Wanneer dergelijke mengsels de eigenschappen van een zelfontledende stof van type B tot en met F blijken te hebben (zie punt 2.8.2.3), worden zij als zelfontledende stoffen ingedeeld.
Wanneer de test in verpakte vorm wordt uitgevoerd en de verpakking wordt gewijzigd, wordt een nieuwe test uitgevoerd wanneer geoordeeld wordt dat de wijziging van de verpakking gevolgen heeft voor de uitkomst van de test.
2.8.2.3. Zelfontledende stoffen en mengsels worden volgens de volgende principes ingedeeld in een van de zeven categorieën (typen A tot en met G) van deze klasse:
a) zelfontledende stoffen of mengsels die in de verpakking kunnen detoneren of snel explosief kunnen verbranden, worden ingedeeld als zelfontledende stof van TYPE A;
b) zelfontledende stoffen of mengsels met explosieve eigenschappen die in de verpakking niet kunnen detoneren of snel explosief kunnen verbranden, maar wel onder invloed van warmte in de verpakking kunnen ontploffen, worden ingedeeld als zelfontledende stof van TYPE B;
c) zelfontledende stoffen of mengsels met explosieve eigenschappen die in de verpakking niet kunnen detoneren, snel explosief kunnen verbranden of onder invloed van warmte kunnen ontploffen, worden ingedeeld als zelfontledende stof van TYPE C;
d) zelfontledende stoffen of mengsels die bij laboratoriumproeven:
i) gedeeltelijk detoneren, niet snel explosief verbranden en bij verwarming onder opsluiting geen heftige reactie vertonen; of
ii) in het geheel niet detoneren, langzaam explosief verbranden en bij verwarming onder opsluiting geen heftige reactie vertonen; of
iii) in het geheel niet detoneren of explosief verbranden en bij verwarming onder opsluiting een matige reactie vertonen,
worden ingedeeld als zelfontledende stof van TYPE D;
e) zelfontledende stoffen of mengsels die bij laboratoriumproeven in het geheel niet detoneren of explosief verbranden en bij verwarming onder opsluiting een geringe of geen reactie vertonen, worden ingedeeld als zelfontledende stof van TYPE E;
f) zelfontledende stoffen of mengsels die bij laboratoriumproeven niet onder invloed van cavitatie detoneren, in het geheel niet explosief verbranden, bij verwarming onder opsluiting een geringe of geen reactie vertonen en een gering of geen explosief vermogen bezitten, worden ingedeeld als zelfontledende stof van TYPE F;
```

### eu-clp-regulation-1272-2008 p-fc8669b6ef85d0eb21d5dd64 (cited by lk-b36e280d-4b91-4a63-a6b2-7ca830bc2d0c, lk-b36e280e-4b91-4a63-a6b2-7ca830bc2d0d)

```text
g) zelfontledende stoffen of mengsels die bij laboratoriumproeven niet onder invloed van cavitatie detoneren, in het geheel niet explosief verbranden, bij verwarming onder opsluiting geen reactie vertonen en geen explosief vermogen bezitten, worden, mits zij thermisch stabiel zijn (SADT tussen 60 oC en 75 oC voor een verpakking van 50 kg) en, voor vloeibare mengsels, een verdunningsmiddel met een kookpunt van ten minste 150 oC voor desensibilisatie wordt gebruikt, ingedeeld als zelfontledende stof van TYPE G. Indien het mengsel niet thermisch stabiel is of een verdunningsmiddel met een kookpunt van minder dan 150 oC voor desensibilisatie wordt gebruikt, wordt het mengsel ingedeeld als zelfontledende stof van TYPE F.
Wanneer de test in verpakte vorm wordt uitgevoerd en de verpakking wordt gewijzigd, wordt een nieuwe test uitgevoerd wanneer geoordeeld wordt dat de wijziging van de verpakking gevolgen heeft voor de uitkomst van de test.
2.8.2.4. Criteria voor temperatuurregeling
Zelfontledende stoffen worden aan temperatuurregeling onderworpen als hun SADT55 oC of lager is. Deel II, afdeling 28, van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria bevat testmethoden voor het bepalen van de SADT en het afleiden van de controletemperatuur en de kritieke temperatuur. De gekozen test wordt verricht op een wijze die representatief is voor de omvang en de materialen van de verpakking.
2.8.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.8.1 vermelde etiketteringselementen gebruikt.
▼M12
Tabel 2.8.1.
Etiketteringselementen voor zelfontledende stoffen en mengsels
Indeling | Type A | Type B | Type C & D | Type E & F | Type G (1)
GHS-pictogrammen | [image: image] | [image: image] | [image: image] | [image: image] | Aan deze gevarencategorie zijn geen etiketteringselementen toegewezen
Signaalwoord | Gevaar | Gevaar | Gevaar | Waarschuwing
Gevarenaanduiding | H240: Ontploffingsgevaar bij verwarming | H241: Brand- of ontploffingsgevaar bij verwarming | H242: Brandgevaar bij verwarming | H242: Brandgevaar bij verwarming
Veiligheidsaanbevelingen i.v.m. preventie | P210 P234 P235 P240 P280 | P210 P234 P235 P240 P280 | P210 P234 P235 P240 P280 | P210 P234 P235 P240 P280
Veiligheidsaanbevelingen i.v.m. reactie | P370 + P372 + P380 + P373 | P370 + P380 + P375 [+ P378] (2) | P370 + P378 | P370 + P378
Veiligheidsaanbevelingen i.v.m. opslag | P403 P411 P420 | P403 P411 P420 | P403 P411 P420 | P403 P411 P420
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501 | P501 | P501
(1) Aan type G zijn geen gevarenvoorlichtingselementen toegewezen, het type moet aan bod komen in verband met eigenschappen die behoren tot andere gevarenklassen. (2) Zie de inleiding in bijlage IV voor details over het gebruik van vierkante haakjes.
▼B
Aan type G zijn geen gevarenvoorlichtingselementen toegewezen, het type komt aan bod in verband met eigenschappen die behoren tot andere gevarenklassen.
```

### eu-clp-regulation-1272-2008 p-283f8eb5c360f989c5bb1649 (context by lk-b36e280e-4b91-4a63-a6b2-7ca830bc2d0d)

```text
2.8.4. Aanvullende overwegingen bij de indeling
2.8.4.1. De eigenschappen van zelfontledende stoffen of mengsels die doorslaggevend zijn voor hun indeling, worden proefondervindelijk bepaald. De indeling van een zelfontledende stof of mengsel vindt plaats overeenkomstig de testreeksen A tot en met H in deel II van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria. De indelingsprocedure is beschreven in figuur 2.8.1.
2.8.4.2. De indelingsprocedures voor zelfontledende stoffen en mengsels hoeven niet te worden toegepast als:
a) het molecuul geen chemische groepen bevat die met explosieve of zelfontledende eigenschappen worden geassocieerd. Voorbeelden van deze groepen worden gegeven in de tabellen A6.1 en A6.2 in aanhangsel 6 van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria; of
b) voor één organische stof of een homogeen mengsel van organische stoffen, de geschatte Sadt voor een verpakking van 50 kg hoger is dan 75 oC of de exotherme ontledingsenergie lager is dan 300 J/g. De begintemperatuur en de ontledingsenergie kunnen worden geschat met een geschikte calorimetrische techniek (zie deel II, onderafdeling 20.3.3.3, van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria).
▼M12
Figuur 2.8.1
Zelfontledende stoffen en mengsels
[image: image]
Tekst van het beeld
Vak 10 Test G
Wat is het effect van verwarming onder gedefinieerde opsluiting?
Verbrandt de stof/het mengsel snel explosief in een ver-pakking?
Kan de stof/het mengsel een deflagratie voort-planten?
3.2 Ja, traag
3.3 Nee
Kan de stof/het mengsel detoneren als verpakt?
Plant de stof/het meng-sel een detonatie voort?
Type E
Type D
```

### eu-clp-regulation-1272-2008 p-dc72c750215c3aa09ca7d180 (cited by lk-be665b89-a114-4eb8-9ae8-3ae96e6181cf, lk-c47f3911-5a92-4b74-b7c3-6db941cd3e10)

```text
3.3.1.2. | Over het algemeen moet primair de nadruk liggen op de bestaande gegevens over mensen, vervolgens op gegevens over dieren, vervolgens op in-vitrogegevens en vervolgens op andere informatiebronnen. De indeling vindt plaats zodra de gegevens voldoen aan de criteria. In andere gevallen wordt een stof of een mengsel ingedeeld op basis van de bewijskracht van de informatie in een fase. Bij een aanpak op basis van de totale bewijskracht wordt alle beschikbare informatie die van belang is voor de bepaling van ernstig oogletsel/oogirritatie naast elkaar gelegd, met inbegrip van de resultaten van passende gevalideerde in-vitrotesten, relevante gegevens over dieren en gegevens over mensen, zoals epidemiologische en klinische studies, en goed gedocumenteerde casusverslagen en waarnemingen (zie bijlage I, deel 1, punt 1.1.1.3).
3.3.2. Indelingscriteria voor stoffen
Stoffen worden op de volgende wijze ingedeeld in een van de categorieën binnen deze gevarenklasse, categorie 1 (ernstig oogletsel) of categorie 2 (oogirritatie):
a) Categorie 1 (ernstig oogletsel):
stoffen die ernstig oogletsel kunnen veroorzaken (zie tabel 3.3.1);
b) Categorie 2 (oogirritatie):
stoffen die omkeerbare oogirritatie kunnen veroorzaken (zie tabel 3.3.2).
3.3.2.1. Indeling op basis van standaard dierproefgegevens
3.3.2.1.1. Ernstig oogletsel (categorie 1)
3.3.2.1.1.1. Er is één gevarencategorie (categorie 1) voor stoffen die ernstig oogletsel kunnen veroorzaken. Deze gevarencategorie omvat de in tabel 3.3.1 vermelde waarnemingen als criteria. Hierbij wordt gelet op vierdegraads letsel aan het hoornvlies en andere ernstige reacties (zoals vernietiging van het hoornvlies) op enig moment tijdens de test, persisterende vertroebeling van het hoornvlies, verkleuring van het hoornvlies door een verfstof, verkleving, pannus en interferentie met de functie van de iris of andere effecten die het gezichtsvermogen schaden. In dit verband wordt met persisterend letsel bedoeld dat het letsel tijdens een observatieperiode van gewoonlijk 21 dagen niet volledig omkeerbaar is. De gevarenindeling in categorie 1 omvat ook stoffen die voldoen aan de criteria van de ogentest waarbij een waarde van ten minste 3 oplevert voor vertroebeling van het hoornvlies of een waarde van meer dan 1,5 voor iritis is waargenomen bij ten minste 2 van 3 geteste dieren, aangezien een dergelijk ernstig letsel gewoonlijk niet binnen een observatieperiode van 21 dagen omkeerbaar is.
3.3.2.1.1.2. Het gebruik van gegevens over de mens wordt behandeld in punt 3.3.2.2, alsmede in de punten 1.1.1.3, 1.1.1.4 en 1.1.1.5.
Tabel 3.3.1
Ernstig oogletsel ()
Categorie | Criteria
Categorie 1 | Een stof die: a) ten minste bij één dier effecten heeft op het hoornvlies, de iris of het oogbindvlies waarvan niet wordt verwacht dat zij omkeerbaar zijn of die niet binnen een observatieperiode van gewoonlijk 21 dagen volledig omkeerbaar zijn gebleken, en/of b) bij ten minste 2 van 3 geteste dieren een positieve reactie oplevert van: i) vertroebeling van het hoornvlies ≥ 3, en/of ii) > 1,5 voor iritis, berekend als de gemiddelde waarde van metingen 24, 48 en 72 uur na instillatie van het testmateriaal.
(1) Indelingscriteria zoals omschreven in Verordening (EG) nr. 440/2008.
3.3.2.1.2. Oogirritatie (categorie 2)
3.3.2.1.2.1. Stoffen die omkeerbare oogirritatie kunnen veroorzaken, worden ingedeeld in categorie 2 (oogirritatie).
3.3.2.1.2.2. Als de reacties bij dieren sterk variëren, wordt bij de indeling rekening gehouden met deze informatie.
3.3.2.1.2.3. Het gebruik van gegevens over de mens wordt behandeld in punt 3.3.2.2, alsmede in de punten 1.1.1.3, 1.1.1.4 en 1.1.1.5.
```

### eu-clp-regulation-1272-2008 p-c6d92fdf84997becd915085e (cited by lk-be665b89-a114-4eb8-9ae8-3ae96e6181cf, lk-c47f3911-5a92-4b74-b7c3-6db941cd3e10, lk-d58a4a01-6b93-4c85-a8d4-5ec852de4f00)

```text
Tabel 3.3.2
Oogirritatie ()
Categorie | Criteria
Categorie 2 | Stoffen die bij ten minste 2 van 3 geteste dieren een positieve reactie opleveren van: a) vertroebeling van het hoornvlies ≥ 1, en/of b) ≥ 1 voor iritis, en/of c) ≥ 2 voor conjunctivale roodheid, en/of d) ≥ 2 voor conjunctivaal oedeem (chemosis); berekend als de gemiddelde waarde van metingen 24, 48 en 72 uur na instillatie van het testmateriaal, en die binnen een periode van gewoonlijk 21 dagen volledig omkeerbaar is.
(1) Indelingscriteria zoals omschreven in Verordening (EG) nr. 440/2008.
3.3.2.2. Indeling met behulp van een gefaseerde aanpak
3.3.2.2.1. | Voor de evaluatie van de initiële informatie wordt in voorkomend geval overwogen een gefaseerde aanpak te volgen, waarbij wordt erkend dat mogelijk niet alle elementen relevant zijn.
3.3.2.2.2. | De evaluatie wordt in eerste instantie gebaseerd op bestaande gegevens over mensen en dieren, omdat deze informatie rechtstreeks van belang is voor de effecten op het oog. Voordat een test voor mogelijk ernstig oogletsel/oogirritatie wordt gemaakt, moet eerst worden beoordeeld of de stof bijtend is voor de huid, zodat voorkomen wordt dat stoffen die bijtend zijn voor de huid worden getest op plaatselijke effecten op de ogen. Stoffen die een bijtende uitwerking op de huid hebben, moeten geacht worden eveneens ernstige schade aan de ogen te veroorzaken (categorie 1), terwijl voor de huid irriterende stoffen geacht kunnen worden oogirritatie tot gevolg te hebben (categorie 2).
3.3.2.2.3. | Gevalideerde en aanvaarde in-vitroalternatieven worden gebruikt als hulp bij het nemen van de beslissing over de indeling.
3.3.2.2.4. | Ook kunnen extreme pH-waarden, zoals ≤ 2 en ≥ 11,5, een indicatie zijn voor ernstig oogletsel, met name als zij samengaan met een significante zuur-/alkalireserve (buffercapaciteit). Over het algemeen kan worden verwacht dat dergelijke stoffen significante effecten op de ogen hebben. Bij ontbreken van andere informatie wordt een stof geacht ernstig oogletsel te veroorzaken (categorie 1) als het een pH-waarde van 2 of lager, dan wel van 11,5 of hoger heeft. Indien echter op basis van de zuur-/alkalireserve wordt vermoed dat de stof ondanks de hoge of lage pH-waarde geen ernstig oogletsel veroorzaakt, dient dit te worden bevestigd door andere gegevens (bij voorkeur gegevens uit een passende gevalideerde in-vitrotest).
3.3.2.2.5. | In sommige gevallen is uit qua structuur verwante stoffen wellicht voldoende informatie beschikbaar om een beslissing over de indeling te nemen.
3.3.2.2.6. | De gefaseerde aanpak omvat richtsnoeren voor de ordening van de bestaande informatie en voor de bepaling van de bewijskracht van de informatie met het oog op de gevarenbeoordeling en -indeling. Waar mogelijk moeten dierproeven met bijtende stoffen worden vermeden. Hoewel binnen een fase informatie op de evaluatie van één parameter kan worden gebaseerd (zie punt 3.3.2.1.1), is het wenselijk de totale hoeveelheid beschikbare informatie in aanmerking te nemen en de bewijskracht van alle informatie te bepalen. Dit geldt in het bijzonder wanneer voor sommige parameters tegenstrijdige informatie beschikbaar is.
3.3.3. Indelingscriteria voor mengsels
3.3.3.1. Indeling van mengsels wanneer gegevens over het mengsel als geheel beschikbaar zijn
3.3.3.1.1. | Het mengsel wordt ingedeeld aan de hand van de criteria voor stoffen, waarbij rekening wordt gehouden met de gefaseerde aanpak om gegevens voor deze gevarenklasse te evalueren.
3.3.3.1.2. | Wanneer wordt overwogen of een mengsel met het oog op indeling moet worden getest, wordt aangeraden een gefaseerde aanpak op basis van bewijskracht te volgen, zoals beschreven in de indelingscriteria voor stoffen ten aanzien van huidcorrosie en ernstig oogletsel/oogirritatie, zodat de indeling nauwkeurig geschiedt en onnodige dierproeven worden vermeden. Bij ontbreken van andere informatie wordt een mengsel geacht ernstig oogletsel te veroorzaken (categorie 1) als het een pH-waarde van 2 of lager, dan wel van 11,5 of hoger heeft. Indien echter op basis van de zuur-/alkalireserve wordt vermoed dat het mengsel ondanks de hoge of lage pH-waarde geen ernstig oogletsel veroorzaakt, dient dit te worden bevestigd door andere gegevens (bij voorkeur gegevens uit een passende gevalideerde in-vitrotest).
3.3.3.2. Indeling van mengsels wanneer geen gegevens over het mengsel als geheel beschikbaar zijn: extrapolatieprincipes
3.3.3.2.1. | Wanneer het mengsel zelf niet op huidcorrosie of ernstig oogletsel/oogirritatie is getest, maar wel voldoende gegevens over de afzonderlijke bestanddelen en over soortgelijke geteste mengsels beschikbaar zijn om de gevaren van het mengsel adequaat te typeren, worden deze gegevens gebruikt overeenkomstig de extrapolatieregels in punt 1.1.3.
3.3.3.3. Indeling van mengsels wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
3.3.3.3.1. | Om bij de gevarenindeling voor ernstig oogletsel/oogirritatie van mengsels gebruik te kunnen maken van alle beschikbare gegevens, is het volgende uitgangspunt geformuleerd dat bij de gefaseerde aanpak in voorkomend geval wordt gevolgd: de „relevante bestanddelen” van een mengsel zijn de bestanddelen die in concentraties van ten minste 1 % (gewichtspercent voor vaste stoffen, vloeistoffen, stofdeeltjes, nevels en dampen; volumepercent voor gassen) aanwezig zijn, tenzij verondersteld wordt dat een bestanddeel dat in een lagere concentratie dan 1 % aanwezig is, toch relevant is voor de indeling van het mengsel voor ernstig oogletsel/oogirritatie (bv. bestanddelen die bijtend zijn voor de huid).
```

### eu-clp-regulation-1272-2008 p-2badf32b04757d45c65b3390 (cited by lk-be665b89-a114-4eb8-9ae8-3ae96e6181cf, lk-d58a4a01-6b93-4c85-a8d4-5ec852de4f00)

```text
3.3.3.3.2. | Wanneer gegevens over de bestanddelen van een mengsel beschikbaar zijn, maar niet over het mengsel als geheel, wordt de indeling van het mengsel als ernstig oogletsel veroorzakend of als irriterend voor de ogen in het algemeen gebaseerd op de somtheorie, dat wil zeggen dat elk bestanddeel dat bijtend is voor de huid, ernstig oogletsel veroorzaakt of irriterend is voor de ogen naar rato van zijn potentie en concentratie bijdraagt tot de algehele eigenschappen van het mengsel wat ernstig oogletsel/oogirritatie betreft. Een wegingsfactor van 10 wordt toegepast voor bestanddelen die bijtend zijn voor de huid of ernstig oogletsel veroorzaken en die in een concentratie onder de algemene concentratiegrens voor indeling in categorie 1 aanwezig zijn, maar wel in een concentratie die bijdraagt tot de indeling van het mengsel als irriterend voor de ogen. Het mengsel wordt als ernstig oogletsel veroorzakend of als irriterend voor de ogen ingedeeld als de som van de concentraties van dergelijke bestanddelen een concentratiegrens overschrijdt.
3.3.3.3.3. | In tabel 3.3.3 zijn de algemene concentratiegrenzen vermeld voor de indeling van mengsels als ernstig oogletsel veroorzakend of als irriterend voor de ogen.
3.3.3.3.4.1. | Aan de indeling van bepaalde soorten mengsels, die stoffen als zuren en basen, anorganische zouten, aldehyden, fenolen en oppervlakteactieve stoffen bevatten, moet bijzondere zorg worden besteed. De aanpak die beschreven is in de punten 3.3.3.3.1 en 3.3.3.3.2, is mogelijk niet bruikbaar omdat dergelijke stoffen veelal ernstig oogletsel veroorzaken of irriterend zijn voor de ogen bij concentraties van minder dan 1 %.
3.3.3.3.4.2. | Voor mengsels die sterke zuren of basen bevatten, wordt de pH-waarde als indelingscriterium gebruikt (zie punt 3.3.3.1.2) omdat deze een betere indicator voor ernstig oogletsel is (op basis van de zuur-/alkalireserve) dan de algemene concentratiegrenzen in tabel 3.3.3.
3.3.3.3.4.3. | Een mengsel dat bestanddelen bevat die bijtend zijn voor de huid of ernstig oogletsel veroorzaken/irriterend voor de ogen zijn en dat niet volgens de somaanpak (tabel 3.3.3) kan worden ingedeeld omdat deze aanpak wegens chemische eigenschappen onwerkbaar is, wordt ingedeeld als ernstig oogletsel veroorzakend (categorie 1) als het voor ten minste 1 % bestaat uit een bestanddeel dat is ingedeeld als bijtend voor de huid of oogletsel veroorzakend en als irriterend voor de ogen (categorie 2) als het voor ten minste 3 % bestaat uit een bestanddeel dat irriterend is voor de ogen. De indeling van mengsels met bestanddelen waarvoor de aanpak van tabel 3.3.3 ongeschikt is, is samengevat in tabel 3.3.4.
3.3.3.3.5. | Het kan voorkomen dat betrouwbare gegevens uitwijzen dat de effecten van ernstig oogletsel/oogirritatie van een bestanddeel zich niet voordoen wanneer het bestanddeel aanwezig is in een hoeveelheid gelijk aan of boven de algemene concentratiegrenzen in de tabellen 3.3.3 en 3.3.4 in punt 3.3.3.3.6. In deze gevallen wordt het mengsel overeenkomstig die gegevens ingedeeld (zie ook de artikelen 10 en 11). In andere gevallen, wanneer verwacht wordt dat het gevaar voor huidcorrosie/-irritatie of de effecten van ernstig oogletsel/oogirritatie van een bestanddeel zich niet voordoen wanneer het bestanddeel aanwezig is in een hoeveelheid gelijk aan of boven de algemene concentratiegrenzen in de tabellen 3.3.3 en 3.3.4, moet worden overwogen het mengsel te testen. In deze gevallen wordt een gefaseerde aanpak op basis van bewijskracht gevolgd.
3.3.3.3.6. | Als er gegevens zijn waaruit blijkt dat een of meer bestanddelen bijtend voor de huid zijn of ernstig oogletsel veroorzaken/irriterend zijn voor de ogen bij een concentratie van minder dan 1 % (bijtend voor de huid of ernstig oogletsel veroorzakend) of minder dan 3 % (irriterend voor de ogen), wordt het mengsel dienovereenkomstig ingedeeld.
Tabel 3.3.3
Algemene concentratiegrenzen voor voor huidcorrosie (categorie 1, 1A, 1B of 1C) en/of ernstig oogletsel (categorie 1) of oogirritatie (categorie 2) ingedeelde bestanddelen die bepalen of het mengsel wordt ingedeeld voor ernstig oogletsel/oogirritatie, wanneer de somaanpak van toepassing is
Som van bestanddelen ingedeeld in: | Concentratie waarbij het mengsel wordt ingedeeld voor:
Ernstig oogletsel | Oogirritatie
Categorie 1 | Categorie 2
Subcategorie 1A, 1B, 1C of categorie 1 (huidcorrosie) + ernstig oogletsel (categorie 1) () | ≥ 3 % | ≥ 1 % maar < 3 %
Oogirritatie (categorie 2) | | ≥ 10 %
10 × (Subcategorie 1A, 1B, 1C of categorie 1 (huidcorrosie) + ernstig oogletsel (categorie 1)) + oogirritatie (categorie 2) | | ≥ 10 %
(1) Als een bestanddeel wordt ingedeeld in zowel subcategorie 1A, 1B, 1C of categorie 1 (huidcorrosie) als ernstig oogletsel (categorie 1), wordt de concentratie ervan slechts eenmaal opgenomen in de berekening.
Tabel 3.3.4
Algemene concentratiegrenzen voor bestanddelen die bepalen of het mengsel wordt ingedeeld voor ernstig oogletsel (categorie 1) of oogirritatie (categorie 2), wanneer de somaanpak niet van toepassing is
Bestanddeel | Concentratie | Mengsel wordt ingedeeld voor:
Zuur met pH ≤ 2 | ≥ 1 % | Ernstig oogletsel (categorie 1)
```

### eu-clp-regulation-1272-2008 p-3efd81747f64b514160325d5 (context by lk-c47f390b-5a92-4b74-b7c3-6db941cd3e0a)

```text
c) De in de tabel gebruikte bereiken van ATE-waarden (acute toxiciteitsschattingen) voor toxiciteit bij inademing zijn gebaseerd op proefblootstellingen van vier uur. Bestaande gegevens over toxiciteit bij inademing die zijn verkregen bij blootstelling gedurende een uur, kunnen worden omgerekend door de waarden te delen door twee (in geval van gassen en dampen) of vier (in geval van stofdeeltjes en nevels).
▼M2
d) Sommige stoffen worden niet in een atmosfeer van uitsluitend damp getest, maar in een mengsel van vloeistof- en dampfase. Andere stoffen worden getest in een atmosfeer bestaande uit een damp die zich bijna in de gasfase bevindt. Laatstgenoemde stoffen en mengsels worden als volgt op basis van hun concentratie ingedeeld: categorie 1 (100 ppmV), categorie 2 (500 ppmV), categorie 3 (2 500 ppmV), categorie 4 (20 000 ppmV).
De begrippen „stofdeeltjes”, „nevels” en „dampen” worden als volgt gedefinieerd:
— stofdeeltjes: vaste deeltjes van stoffen of mengsels die zijn gesuspendeerd in een gas (doorgaans lucht);
— nevels: vloeibare druppels van stoffen of mengsels die zijn gesuspendeerd in een gas (doorgaans lucht);
— dampen: de gasvorm van stoffen of mengsels die uit de vloeistof- of vaste fase zijn vrijgekomen.
Stofdeeltjes worden gewoonlijk met mechanische procedés gevormd. Nevels worden gewoonlijk gevormd door condensatie van oververzadigde dampen of fysieke verneveling van vloeistoffen. De grootte van stofdeeltjes en nevels ligt gewoonlijk tussen kleiner dan 1 en ongeveer 100 μm.
▼B
3.1.2.2. Specifieke overwegingen voor indeling als acuut toxische stof
3.1.2.2.1. Voor de evaluatie van de acute toxiciteit bij orale blootstelling en inademing worden bij voorkeur ratten gebruikt, en voor de evaluatie van de acute dermale toxiciteit bij voorkeur ratten of konijnen. Wanneer experimentele gegevens over de acute toxiciteit bij verschillende diersoorten bekend zijn, wordt op wetenschappelijke gronden besloten welke LD50–waarde, voortvloeiend uit valide, correct uitgevoerde tests, wordt gekozen.
3.1.2.3. Specifieke overwegingen voor indeling als bij inademing acuut toxische stof
3.1.2.3.1. De eenheid voor de toxiciteit bij inademing hangt af van de vorm van het ingeademde materiaal. De waarden voor stofdeeltjes en nevels worden uitgedrukt in mg/l. De waarden voor gassen worden uitgedrukt in ppmV. De waarden voor dampen zijn in de tabel uitgedrukt in mg/l, al wordt erkend het testen van dampen in sommige gevallen problematisch kan zijn, omdat zij uit mengsels van vloeistof- en dampfasen kunnen bestaan. De indeling van dampen die zich bijna in de gasfase bevinden, moet echter worden gebaseerd op een waarde uitgedrukt in ppmV.
3.1.2.3.2. ►M12 Het is van bijzonder belang dat correct uitgedrukte waarden worden gebruikt bij de indeling van stofdeeltjes en nevels in de hoogste gevarencategorieën voor inademing. ◄ Ingeademde deeltjes met een massa-mediane aerodynamische diameter (Mmad) tussen 1 en 4 micrometer slaan neer in alle delen van de luchtwegen van de rat. Dit groottebereik komt overeen met een maximumdosis van ongeveer 2 mg/l. Om dierproeven te kunnen toepassen op blootstelling van mensen, zouden de stofdeeltjes en nevels die op ratten worden getest idealiter van deze afmetingen moeten zijn.
3.1.2.3.3. Indien gegevens beschikbaar zijn waaruit blijkt dat de toxiciteit voortvloeit uit een bijtende werking, wordt de stof of het mengsel, naast de indeling voor toxiciteit bij inademing, ook geëtiketteerd als „bijtend voor de luchtwegen” (zie noot 1 in 3.1.4.1). Een stof of mengsel is bijtend voor de luchtwegen als het luchtwegweefsel na één beperkte blootstellingsperiode, analoog aan de huidcorrosie wordt aangetast; ook aantasting van het slijmvlies wordt hieronder begrepen. De evaluatie van de bijtende werking kan op de mening van deskundigen worden gebaseerd aan de hand van bijvoorbeeld: ervaring bij mensen en dieren, bestaande (in-vitro)gegevens, pH-waarden en informatie over soortgelijke stoffen of andere relevante gegevens.
3.1.3. Indelingscriteria voor mengsels
3.1.3.1. De criteria voor de indeling van stoffen op basis van hun acute toxiciteit in punt 3.1.2 zijn gebaseerd op (experimentele of afgeleide) gegevens over de letale dosis. Voor mengsels moet zodanige informatie worden verkregen of afgeleid dat de indelingscriteria kunnen worden toegepast. De acute toxiciteitsindeling vindt plaats volgens een gefaseerde aanpak, afhankelijk van de hoeveelheid informatie die over het mengsel en de bestanddelen beschikbaar is. De procedure is weergegeven in het stroomschema van figuur 3.1.1.
▼M2
3.1.3.2. Voor de indeling van mengsels op basis van hun acute toxiciteit wordt elke blootstellingsroute in aanmerking genomen; slechts één blootstellingsroute is echter noodzakelijk, mits deze route voor alle bestanddelen wordt gevolgd (op basis van schattingen of tests) en er geen relevante gegevens zijn die duiden op acute toxiciteit via meerdere blootstellingsroutes. Zijn er wel relevante gegevens die duiden op toxiciteit via meerdere blootstellingsroutes, dan wordt de indeling gebaseerd op alle toepasselijke blootstellingsroutes. Alle beschikbare informatie moet in aanmerking worden genomen. Het pictogram en het signaalwoord worden gekozen op basis van de ernstigste gevarencategorie en alle toepasselijke gevarenaanduidingen moeten worden gebruikt.
▼B
```

### eu-clp-regulation-1272-2008 p-ae97b754e397babd9922e77b (cited by lk-c47f390b-5a92-4b74-b7c3-6db941cd3e0a)

```text
3.1.3.3. Om bij de gevarenindeling van mengsels gebruik te kunnen maken van alle beschikbare gegevens, zijn bepaalde uitgangspunten geformuleerd die bij de gefaseerde aanpak in voorkomend geval worden gevolgd:
a) de „relevante bestanddelen” van een mengsel zijn de bestanddelen die in concentraties van ten minste 1 % (gewichtspercent voor vaste stoffen, vloeistoffen, stofdeeltjes, nevels en dampen; volumepercent voor gassen) aanwezig zijn, tenzij er redenen zijn om te vermoeden dat een bestanddeel dat in een lagere concentratie dan 1 % aanwezig is, toch relevant is voor de acute toxiciteitsindeling van het mengsel. (Zie tabel 1.1)
b) wanneer een ingedeeld mengsel als bestanddeel van een ander mengsel wordt gebruikt, mag de feitelijke of afgeleide acute toxiciteitsschatting (ATE) van dat mengsel worden gebruikt bij de berekening van de indeling van het nieuwe mengsel met de formules in de punten 3.1.3.6.1 en 3.1.3.6.2.3.
▼M2
c) als de omgerekende acute toxiciteitsschattingen voor alle bestanddelen van een mengsel in dezelfde categorie liggen, wordt het mengsel in die categorie ingedeeld
d) als voor bestanddelen in een mengsel alleen gegevens over het toxische bereik (of informatie over de gevarencategorie voor acute toxiciteit) beschikbaar zijn, mogen die aan de hand van tabel 3.1.2 in puntschattingen worden omgezet bij de berekening van de indeling van het nieuwe mengsel met de formules in de punten 3.1.3.6.1 en 3.1.3.6.2.3.
▼B
Figuur 3.1.1
Gefaseerde aanpak voor de acute toxiciteitsindeling van mengsels
[image: image]
Tekst van het beeld
Testgegevens voor het mengsel als geheel
Nee
Ja
Voldoende gegevens over soortgelijke mengsels om de gevaren te kunnen inschatten?
Ja
Extrapolatieprincipes van afdeling 1.1.3 toepassen
INDELEN
Nee
Gegevens voor alle bestanddelen?
```

### eu-clp-regulation-1272-2008 p-2b08cdb4428b9b7da088ba56 (context by lk-c47f390b-5a92-4b74-b7c3-6db941cd3e0a)

```text
Ja
Formule van punt 3.1.3.6.1 toepassen
INDELEN
Nee
Andere gegevens om conversiewaarden te schatten?
Ja
Formule van punt 3.1.3.6.1 toepassen
INDELEN
Nee
Gevaren toekennen aan bekende bestanddelen
• Formule van punt 3.1.3.6.1 toepassen (onbekende bestanddelen ?
ou
• Formule van punt 3.1.3.6.2.3 toepassen (onbekende bestanddelen > 10%)
INDELEN
3.1.3.4. Indeling van mengsels wanneer acute toxiciteitsgegevens over het mengsel als geheel beschikbaar zijn
3.1.3.4.1. Wanneer het mengsel zelf op acute toxiciteit is getest, wordt het ingedeeld volgens de criteria in tabel 3.1.1 die ook voor stoffen worden gebruikt. Indien geen testgegevens over het mengsel beschikbaar zijn, worden de procedures van de punten 3.1.3.5 en 3.1.3.6 gevolgd.
3.1.3.5. Indeling van mengsels wanneer geen acute toxiciteitsgegevens over het mengsel als geheel beschikbaar zijn: extrapolatieprincipes
3.1.3.5.1. Wanneer het mengsel zelf niet op acute toxiciteit is getest, maar wel voldoende gegevens over de afzonderlijke bestanddelen en over soortgelijke geteste mengsels beschikbaar zijn om de gevaren van het mengsel adequaat te typeren, worden deze gegevens gebruikt overeenkomstig de extrapolatieregels in punt 1.1.3.
▼M2
3.1.3.5.2. Indien een getest mengsel wordt verdund met een verdunningsmiddel dat dezelfde toxiciteitsindeling heeft als het minst toxische oorspronkelijke bestanddeel, of een lagere indeling, en dat naar verwachting de toxiciteit van andere samenstellende stoffen niet beïnvloedt, mag het nieuwe verdunde mengsel worden ingedeeld in dezelfde categorie als het oorspronkelijke geteste mengsel. Bij wijze van alternatief kan de in punt 3.1.3.6.1 beschreven formule worden gebruikt.
```

### eu-clp-regulation-1272-2008 p-cc3554b4154eb6222dc3ae36 (context by lk-c47f390c-5a92-4b74-b7c3-6db941cd3e0b)

```text
▼B
3.1.3.6. Indeling van mengsels op basis van de bestanddelen van het mengsel (somformule)
3.1.3.6.1. Gegevens over alle bestanddelen beschikbaar
Om te waarborgen dat het mengsel accuraat wordt ingedeeld en dat de berekening voor alle systemen, sectoren en categorieën slechts een keer hoeft te worden uitgevoerd, wordt de acute toxiciteitsschatting (ATE) van de bestanddelen op de volgende beginselen gebaseerd:
a) ►M12 de bestanddelen met bekende acute toxiciteit die in een van de acute gevarencategorieën van tabel 3.1.1 vallen, worden meegerekend; ◄
b) bestanddelen waarvan aangenomen wordt dat ze niet acuut toxisch zijn (zoals water en suiker), blijven buiten beschouwing;
▼M2
c) bestanddelen waarvan de beschikbare gegevens afkomstig zijn van een limietdosistest (op de bovengrens voor categorie 4 voor de desbetreffende blootstellingsroute overeenkomstig tabel 3.1.1) en die daarbij niet acuut toxisch blijken te zijn, blijven buiten beschouwing.
De bestanddelen die overeenkomstig dit punt worden meegerekend, worden beschouwd als bestanddelen met een bekende acute toxiciteitsschatting (ATE). Zie noot b) bij tabel 3.1.1 en punt 3.1.3.3 voor een correct gebruik van de beschikbare gegevens in de onderstaande formule, alsmede punt 3.1.3.6.2.3.
▼B
De ATE van het mengsel wordt voor orale en dermale toxiciteit en toxiciteit bij inademing volgens volgende formule op basis van de ATE-waarden van alle relevante bestanddelen berekend:
[image: image]
waarin:
Ci | = | concentratie van bestanddeel i ( % w/w of % v/v)
i | = | de afzonderlijke bestanddelen 1 tot en met n;
n | = | het aantal bestanddelen;
ATEi | = | de acute toxiciteitsschatting van bestanddeel i.
3.1.3.6.2. Indeling van mengsels wanneer geen gegevens over alle bestanddelen beschikbaar zijn
3.1.3.6.2.1. Wanneer voor een afzonderlijk bestanddeel van een mengsel geen ATE beschikbaar is, maar wel op grond van de hieronder bedoelde beschikbare informatie zoals in tabel 3.1.2 een conversiewaarde kan worden afgeleid, wordt de formule in punt 3.1.3.6.1 toegepast.
De volgende gegevens worden beoordeeld:
```

### eu-clp-regulation-1272-2008 p-a13fccc208ec2f4e8fd96137 (cited by lk-c47f390c-5a92-4b74-b7c3-6db941cd3e0b)

```text
a) acute toxiciteitsschattingen ( 14 ) voor orale of dermale blootstelling of blootstelling bij inademing die naar een andere blootstellingsroute worden geëxtrapoleerd. Voor de evaluatie hiervan kunnen passende farmacodynamische en farmacokinetische gegevens vereist zijn;
b) gegevens over blootstelling van de mens die wijzen op toxische effecten, hoewel de letale dosis niet bekend is;
c) gegevens over de stof uit andere toxiciteitstests/onderzoeken die wijzen op acute toxische effecten, hoewel de letale dosis niet noodzakelijkerwijs bekend is; of
d) gegevens over nauw verwante stoffen waarop structuur-activiteitsrelaties worden toegepast.
Deze aanpak vergt gewoonlijk substantiële aanvullende technische informatie en hoogopgeleide en ervaren deskundigen om een betrouwbare schatting van de acute toxiciteit mogelijk te maken (zie punt 1.1.1 over de mening van deskundigen). Wanneer dergelijke informatie ontbreekt, wordt de procedure van punt 3.1.3.6.2.3 gevolgd.
▼M4
3.1.3.6.2.2. Wanneer een bestanddeel waarover in het geheel geen voor de indeling bruikbare informatie beschikbaar is, in een concentratie van ten minste 1 % in een mengsel wordt gebruikt, wordt geconcludeerd dat aan het mengsel geen definitieve acute toxiciteitsschatting kan worden toegekend. Het mengsel wordt dan uitsluitend op basis van de bekende bestanddelen ingedeeld, met de volgende toevoeging op het etiket en het veiligheidsinformatieblad: „het mengsel bestaat voor x procent uit een of meer bestanddelen waarvan de acute toxiciteit niet bekend is”, rekening houdend met het in punt 3.1.4.2 bepaalde.
3.1.3.6.2.3. Indien de totale concentratie van de relevante bestanddelen met onbekende acute toxiciteit niet meer dan 10 % bedraagt, wordt de formule in punt 3.1.3.6.1 gebruikt. Indien de totale concentratie van de relevante bestanddelen met onbekende toxiciteit meer dan 10 % bedraagt, wordt de formule in punt 3.1.3.6.1 als volgt gecorrigeerd voor het percentage van de onbekende bestanddelen:
[image: image]
▼B
Tabel 3.1.2
▼M2
Omrekening van experimentele gegevens over het acute toxiciteitsbereik (of gevarencategorieën voor acute toxiciteit) naar puntschattingen van de acute toxiciteit voor gebruik in de formules voor de indeling van mengsels
▼B
Blootstellingsroute | Indelingscategorie of experimentele gegevens over het acute toxiciteitsbereik | Omgerekende acute toxiciteitsschatting (zie noot 1)
Oraal (mg/kg lichaamsgewicht) | 0 < categorie 1 ≤ 5 5 < categorie 2 ≤ 50 50 < categorie 3 ≤ 300 300 < categorie 4 ≤ 2 000 | 0,5 5 100 500
Dermaal (mg/kg lichaamsgewicht) | 0 < categorie 1 ≤ 50 50 < categorie 2 ≤ 200 200 < categorie 3 ≤ 1 000 1 000 < categorie 4 ≤ 2 000 | 5 50 300 1 100
Gas (ppmV) | 0 < categorie 1 ≤ 100 100 < categorie 2 ≤ 500 500 < categorie 3 ≤ 2 500 2 500 < categorie 4 ≤ 20 000 | 10 100 700 4 500
damp (mg/l) | 0 < categorie 1 ≤ 0,5 0,5 < categorie 2 ≤ 2,0 2,0 < categorie 3 ≤ 10,0 10,0 < categorie 4 ≤ 20,0 | 0,05 0,5 3 11
stof/nevel (mg/l) | 0 < categorie 1 ≤ 0,05 0,05 < categorie 2 ≤ 0,5 0,5 < categorie 3 ≤ 1,0 1,0 < categorie 4 ≤ 5,0 | 0,005 0,05 0,5 1,5
```

### eu-clp-regulation-1272-2008 p-09ecdca4e50110c21970af8b (context by lk-c47f390c-5a92-4b74-b7c3-6db941cd3e0b)

```text
Noot 1:
Deze waarden zijn bedoeld voor de berekening van de ATE van een mengsel met het oog op indeling op basis van de bestanddelen, en vertegenwoordigen geen testresultaten.
3.1.4. Voorlichting over de gevaren
3.1.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.1.3 vermelde etiketteringselementen gebruikt. ►M2 Onverminderd artikel 27 mogen gecombineerde gevarenaanduidingen worden gebruikt overeenkomstig bijlage III. ◄
▼M4
Tabel 3.1.3.
Etiketteringselementen voor acute toxiciteit
Indeling | Categorie 1 | Categorie 2 | Categorie 3 | Categorie 4
GHS-pictogrammen | [image: image] | [image: image] | [image: image] | [image: image]
Signaalwoord | Gevaar | Gevaar | Gevaar | Waarschuwing
Gevarenaanduiding: — Oraal | H300: Dodelijk bij inslikken | H300: Dodelijk bij inslikken | H301: Giftig bij inslikken | H302: Schadelijk bij inslikken
— Dermaal | H310: Dodelijk bij contact met de huid | H310: Dodelijk bij contact met de huid | H311: Giftig bij contact met de huid | H312: Schadelijk bij contact met de huid
— Inademing (zie noot 1) | H330: Dodelijk bij inademing | H330: Dodelijk bij inademing | H331: Giftig bij inademing | H332: Schadelijk bij inademing
Veiligheidsaanbevelingen i.v.m. preventie (oraal) | P264 P270 | P264 P270 | P264 P270 | P264 P270
Veiligheidsaanbevelingen i.v.m. reactie (oraal) | P301 + P310 P321 P330 | P301 + P310 P321 P330 | P301 + P310 P321 P330 | P301 + P312 P330
Veiligheidsaanbevelingen i.v.m. opslag (oraal) | P405 | P405 | P405
Veiligheidsaanbevelingen i.v.m. verwijdering (oraal) | P501 | P501 | P501 | P501
Veiligheidsaanbevelingen i.v.m. preventie (dermaal) | P262 P264 P270 P280 | P262 P264 P270 P280 | P280 | P280
Veiligheidsaanbevelingen i.v.m. reactie (dermaal) | P302 + P352 P310 P321 P361 + P364 | P302 + P352 P310 P321 P361 + P364 | P302 + P352 P312 P321 P361 + P364 | P302 + P352 P312 P321 P362 + P364
Veiligheidsaanbevelingen i.v.m. opslag (dermaal) | P405 | P405 | P405
```

### eu-clp-regulation-1272-2008 p-347eab8a29d66e35e443bd1a (context by lk-c47f390f-5a92-4b74-b7c3-6db941cd3e0e)

```text
Stoffen worden toegewezen aan een van de volgende twee categorieën binnen deze gevarenklasse:
a) Categorie 1 (huidcorrosie)
Deze categorie is verder onderverdeeld in drie subcategorieën (1A, 1B, 1C). Bijtende stoffen worden in categorie 1 ingedeeld als er onvoldoende gegevens voor een verdere onderverdeling in een van de subcategorieën zijn. Wanneer er voldoende gegevens zijn, worden de stoffen ingedeeld in een van de drie subcategorieën 1A, 1B of 1C (zie tabel 3.2.1)
b) Categorie 2 (irriterend voor de huid) (zie tabel 3.2.2).
3.2.2.1. Indeling op basis van standaard dierproefgegevens
3.2.2.1.1. Huidcorrosie
3.2.2.1.1.1. Een stof is bijtend voor de huid wanneer bij ten minste één getest dier het huidweefsel wordt aangetast, dat wil zeggen dat na blootstelling gedurende maximaal 4 uur zichtbare necrose optreedt door de epidermis heen in de dermis.
3.2.2.1.1.2. Bijtende stoffen worden in categorie 1 ingedeeld als er onvoldoende gegevens voor een verdere onderverdeling in een van de subcategorieën zijn.
3.2.2.1.1.3. Wanneer er voldoende gegevens zijn, worden de stoffen ingedeeld in een van de drie subcategorieën 1A, 1B of 1C, overeenkomstig de criteria in tabel 3.2.1.
3.2.2.1.1.4. De categorie voor huidcorrosie is onderverdeeld in drie subcategorieën: subcategorie 1A — na blootstelling gedurende maximaal 3 minuten, binnen 1 uur corrosie waargenomen; subcategorie 1B: na blootstelling gedurende meer dan 3 minuten en maximaal 1 uur, binnen 14 dagen corrosie waargenomen, en subcategorie 1C: na blootstelling gedurende meer dan 1 uur en maximaal 4 uur, binnen 14 dagen corrosie waargenomen.
Tabel 3.2.1
Categorie en subcategorieën voor huidcorrosie
Categorie | Criteria
Categorie 1 (1) | Aantasting van het huidweefsel bij ten minste één getest dier, dat wil zeggen dat na blootstelling gedurende ≤ 4 uur zichtbare necrose optreedt door de epidermis heen in de dermis
Subcategorie 1A | Na blootstelling gedurende ≤ 3 minuten, binnen een waarnemingsperiode van ≤ 1 uur bij ten minste één dier corrosie waargenomen
Subcategorie 1B | Na blootstelling gedurende > 3 minuten en ≤ 1 uur, binnen ≤ 14 dagen bij ten minste één dier corrosie waargenomen
Subcategorie 1C | Na blootstelling gedurende > 1 en ≤ 4 uur, binnen 14 dagen bij ten minste één dier corrosie waargenomen
(1) Zie de voorwaarden voor het gebruik van categorie 1 in punt 3.2.2, onder a).
3.2.2.1.1.5. Het gebruik van gegevens over de mens wordt behandeld in de punten 3.2.1.2 en 3.2.2.2, alsmede in de punten 1.1.1.3, 1.1.1.4 en 1.1.1.5.
3.2.2.1.2. Huidirritatie
```

### eu-clp-regulation-1272-2008 p-36233dfcfcf3440177e16d5c (cited by lk-c47f390f-5a92-4b74-b7c3-6db941cd3e0e)

```text
3.2.2.1.2.1. Een stof is irriterend voor de huid wanneer een omkeerbare beschadiging van de huid ontstaat na het aanbrengen ervan gedurende maximaal 4 uur. Het belangrijkste criterium voor de categorie voor irritatie is dat ten minste twee van drie geteste dieren een gemiddelde score vertonen van ≥ 2,3 en ≤ 4,0.
3.2.2.1.2.2. Tabel 3.2.2 bevat één categorie voor irritatie (categorie 2) op basis van de resultaten van dierproeven.
3.2.2.1.2.3. Bij de evaluatie van de irritatie wordt ook rekening gehouden met de omkeerbaarheid van het huidletsel. Wanneer de ontsteking aan het einde van de observatieperiode bij twee of meer proefdieren voortduurt, gelet op alopecia (beperkt gebied), hyperkeratose, hyperplasie en schilfering, wordt het materiaal beschouwd als irriterend.
3.2.2.1.2.4. De huidirritatie kan, net als de huidcorrosie, per proefdier verschillen. Er is een speciaal criterium voor gevallen waarin significante irritatie optreedt, maar de gemiddelde score desondanks niet aan het criterium voor een positieve test voldoet. Een testmateriaal kan bijvoorbeeld als irriterend worden bestempeld indien ten minste één van de drie geteste dieren gedurende het hele onderzoek een zeer hoge gemiddelde score vertoont, met letsel dat blijft bestaan na afloop van een observatieperiode van gewoonlijk 14 dagen. Andere reacties kunnen eveneens aan dit criterium voldoen. Er dient echter vast te worden gesteld dat de reacties het gevolg zijn van blootstelling aan chemische stoffen.
Tabel 3.2.2
Categorie voor huidirritatie ()
Categorie | Criteria
Irriterend (categorie 2) | 1) Gemiddelde waarde van ≥ 2,3 en ≤ 4,0 voor erytheem/eschara of voor oedeem bij ten minste twee van de drie geteste dieren bij meting na 24, 48 en 72 uur na verwijdering van de pleister, of bij vertraagde reactie, bij meting op drie achtereenvolgende dagen na de eerste huidreacties, of 2) bij ten minste twee dieren persisterende ontsteking tot het einde van de observatieperiode van gewoonlijk 14 dagen, waarbij met name gelet wordt op alopecia (beperkt gebied), hyperkeratose, hyperplasie en schilfering, of 3) in sommige gevallen, wanneer de reactie per dier sterk verschilt, zeer duidelijke positieve effecten van de chemische blootstelling bij één dier, die echter niet aan bovenstaande criteria voldoen.
(1) Indelingscriteria zoals omschreven in Verordening (EG) nr. 440/2008.
3.2.2.1.2.5. Het gebruik van gegevens over de mens wordt behandeld in de punten 3.2.1.2 en 3.2.2.2, alsmede in de punten 1.1.1.3, 1.1.1.4 en 1.1.1.5.
3.2.2.2. Indeling met behulp van een gefaseerde aanpak
3.2.2.2.1. | Voor de evaluatie van de initiële informatie wordt in voorkomend geval overwogen een gefaseerde aanpak te volgen, waarbij wordt erkend dat mogelijk niet alle elementen relevant zijn.
3.2.2.2.2. | De evaluatie wordt in eerste instantie gebaseerd op bestaande gegevens over mensen en dieren, met inbegrip van informatie over eenmalige of herhaalde blootstelling, omdat deze informatie rechtstreeks van belang is voor de effecten op de huid.
3.2.2.2.3. | Gegevens over de acute dermale toxiciteit kunnen gebruikt worden voor de indeling. Voor stoffen met een hoge dermale toxiciteit kan geen studie naar huidcorrosie/-irritatie worden uitgevoerd, aangezien de aan te brengen hoeveelheid teststof de toxische dosis verre overschrijdt en de dieren bijgevolg zouden sterven. Wanneer bij acute toxiciteitsstudies wordt waargenomen dat stoffen bijtend of irriterend voor de huid zijn bij doses tot de limiet, kunnen deze gegevens gebruikt worden voor de indeling mits de gebruikte verdunningen en de geteste dieren gelijk zijn. Vaste stoffen (poeders) kunnen bijtend of irriterend worden wanneer zij vochtig worden of in contact komen met vochtige huid of slijmvliezen.
3.2.2.2.4. | Gevalideerde en aanvaarde in-vitroalternatieven worden gebruikt als hulp bij het nemen van de beslissing over de indeling.
3.2.2.2.5. | Ook kunnen extreme pH-waarden, zoals ≤ 2 en ≥ 11,5, duiden op mogelijke huideffecten, met name als zij samengaan met een significante zuur-/alkalireserve (buffercapaciteit). Over het algemeen kan worden verwacht dat dergelijke stoffen significante effecten op de huid hebben. Bij ontbreken van andere informatie wordt een stof beschouwd als bijtend voor de huid (bijtend voor de huid, categorie 1) als het een pH-waarde van 2 of lager, dan wel van 11,5 of hoger heeft. Indien echter op basis van de zuur-/alkalireserve wordt vermoed dat de stof ondanks de hoge of lage pH-waarde niet bijtend is, dient dit te worden bevestigd door andere gegevens (bij voorkeur gegevens uit een passende gevalideerde in-vitrotest).
3.2.2.2.6. | In sommige gevallen is uit qua structuur verwante stoffen wellicht voldoende informatie beschikbaar om een beslissing over de indeling te nemen.
3.2.2.2.7. | De gefaseerde aanpak omvat richtsnoeren voor de ordening van de bestaande informatie over een stof en voor de bepaling van de bewijskracht van de informatie met het oog op de gevarenbeoordeling en -indeling. Hoewel binnen een fase informatie op de evaluatie van één parameter kan worden gebaseerd (zie punt 3.2.2.2.1), moet de totale hoeveelheid beschikbare informatie in aanmerking worden genomen en de bewijskracht van alle informatie worden bepaald. Dit geldt in het bijzonder wanneer voor sommige parameters tegenstrijdige informatie beschikbaar is.
3.2.3. Indelingscriteria voor mengsels
3.2.3.1. Indeling van mengsels wanneer gegevens over het mengsel als geheel beschikbaar zijn
```

### eu-clp-regulation-1272-2008 p-2feeb3bed86c4ad02a9375ae (context by lk-c47f390f-5a92-4b74-b7c3-6db941cd3e0e, lk-c47f3911-5a92-4b74-b7c3-6db941cd3e10; excerpt; retrieve the complete passage with source.passages)

```text
3.2.3.1.1. | Het mengsel wordt ingedeeld aan de hand van de criteria voor stoffen, waarbij rekening wordt gehouden met de gefaseerde aanpak om gegevens voor deze gevarenklasse te evalueren.
3.2.3.1.2. | Wanneer wordt overwogen of het mengsel met het oog op indeling moet worden getest, wordt aangeraden een gefaseerde aanpak op basis van bewijskracht te volgen, zoals beschreven in de indelingscriteria voor stoffen ten aanzien van huidcorrosie en -irritatie (de punten 3.2.1.2 en 3.2.2.2), zodat de indeling nauwkeurig geschiedt en onnodige dierproeven worden vermeden. Bij ontbreken van andere informatie wordt een mengsel beschouwd als bijtend voor de huid (bijtend voor de huid, categorie 1) als het een pH-waarde van 2 of lager, dan wel van 11,5 of hoger heeft. Indien echter op basis van de zuur-/alkalireserve wordt vermoed dat het mengsel ondanks de hoge of lage pH-waarde niet bijtend is, dient dit te worden bevestigd door andere gegevens (bij voorkeur gegevens uit een passende gevalideerde in-vitrotest).
3.2.3.2. Indeling van mengsels wanneer geen gegevens over het mengsel als geheel beschikbaar zijn: extrapolatieprincipes
3.2.3.2.1. | Wanneer het mengsel zelf niet op huidirritatie/-corrosie is getest, maar wel voldoende gegevens over de afzonderlijke bestanddelen en over soortgelijke geteste mengsels beschikbaar zijn om de gevaren van het mengsel adequaat te typeren, worden deze gegevens gebruikt overeenkomstig de extrapolatieregels in punt 1.1.3.
3.2.3.3. Indeling van mengsels wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
3.2.3.3.1. | Om bij de gevarenindeling voor huidcorrosie/-irritatie van mengsels gebruik te kunnen maken van alle beschikbare gegevens, is het volgende uitgangspunt geformuleerd dat bij de gefaseerde aanpak in voorkomend geval wordt gevolgd: de „relevante bestanddelen” van een mengsel zijn de bestanddelen die in concentraties van ten minste 1 % (gewichtspercent voor vaste stoffen, vloeistoffen, stofdeeltjes, nevels en dampen; volumepercent voor gassen) aanwezig zijn, tenzij verondersteld wordt dat een bestanddeel dat in een lagere concentratie dan 1 % aanwezig is, toch relevant is voor de indeling van het mengsel voor huidcorrosie/-irritatie (bv. bestanddelen die bijtend zijn voor de huid).
3.2.3.3.2. | Wanneer gegevens over de bestanddelen van een mengsel beschikbaar zijn, maar niet over het mengsel als geheel, wordt de indeling van het mengsel als bijtend of irriterend voor de huid in het algemeen gebaseerd op de somtheorie, dat wil zeggen dat elk bestanddeel dat bijtend/irriterend voor de huid is naar rato van zijn potentie en concentratie bijdraagt tot de algehele eigenschappen van het mengsel op het gebied van huidcorrosie/huidirritatie. Een wegingsfactor van 10 wordt toegepast voor bestanddelen die bijtend zijn voor de huid en die in een concentratie onder de algemene concentratiegrens voor indeling in categorie 1 aanwezig zijn, maar wel in een concentratie die bijdraagt tot de indeling van het mengsel als irriterend voor de huid. Het mengsel wordt ingedeeld als bijtend of irriterend voor de huid als de som van de concentraties van dergelijke bestanddelen een concentratiegrens overschrijdt.
3.2.3.3.3. | In tabel 3.2.3 zijn de algemene concentratiegrenzen vermeld voor de indeling van mengsels als bijtend of irriterend voor de huid.
3.2.3.3.4.1. | Aan de indeling van bepaalde soorten mengsels, die stoffen als zuren en basen, anorganische zouten, aldehyden, fenolen en oppervlakteactieve stoffen bevatten, moet bijzondere zorg worden besteed. De aanpak die beschreven is in de punten 3.2.3.3.1 en 3.2.3.3.2, is mogelijk niet bruikbaar omdat dergelijke stoffen veelal bijtend of irriterend zijn voor de huid bij concentraties van minder dan 1 %.
3.2.3.3.4.2. | Voor mengsels die sterke zuren of basen bevatten, wordt de pH-waarde als indelingscriterium gebruikt (zie punt 3.2.3.1.2) omdat deze een betere indicator voor huidcorrosie is dan de concentratiegrenzen van tabel 3.2.3.
3.2.3.3.4.3. | Een mengsel dat bestanddelen bevat die bijtend of irriterend zijn voor de huid en dat niet volgens de somaanpak (tabel 3.2.3) kan worden ingedeeld omdat deze aanpak wegens chemische eigenschappen onwerkbaar is, wordt ingedeeld voor huidcorrosie categorie 1 als het voor ten minste 1 % bestaat uit een bestanddeel dat is ingedeeld voor huidcorrosie of voor huidirritatie (categorie 2) als het voor ten minste 3 % bestaat uit een bestanddeel dat irriterend is voor de huid. De indeling van mengsels met bestanddelen waarvoor de aanpak van tabel 3.2.3 ongeschikt is, is samengevat in tabel 3.2.4.
3.2.3.3.5. | Het kan voorkomen dat betrouwbare gegevens uitwijzen dat het gevaar voor huidcorrosie/-irritatie van een bestanddeel zich niet voordoet wanneer het bestanddeel aanwezig is in een hoeveelheid gelijk aan of boven de algemene concentratiegrenzen in de tabellen 3.2.3 en 3.2.4 in punt 3.2.3.3.6. In deze gevallen wordt het mengsel overeenkomstig die gegevens ingedeeld (zie ook de artikelen 10 en 11). In andere gevallen, wanneer verwacht wordt dat het gevaar voor huidcorrosie/-irritatie van een bestanddeel zich niet voordoet wanneer het bestanddeel aanwezig is in een hoeveelheid gelijk aan of boven de algemene concentratiegrenzen in de tabellen 3.2.3 en 3.2.4, moet worden overwogen het mengsel te testen. In deze gevallen wordt een gefaseerde aanpak op basis van bewijskracht gevolgd, zoals beschreven in punt 3.2.2.2.
3.2.3.3.6. | Als er gegevens zijn waaruit blijkt dat een of meer bestanddelen bijtend of irriterend zijn voor de huid bij een concentratie van minder dan 1 % (bijtend voor de huid) of minder dan 3 % (irriterend voor de huid), wordt het mengsel dienovereenkomstig ingedeeld. Tabel 3.2.3 Algemene concentratiegrenzen voor voor huidcorrosie (categorie 1, 1A, 1B of 1C) / huidirritatie (categorie 2) ingedeelde bestanddelen die bepalen of het mengsel voor huidcorrosie/huidirritatie wordt ingedeeld, wanneer de somaanpak van toepassing is Som van bestanddelen die zijn ingedeeld
[... 3431 more characters]
```

### eu-clp-regulation-1272-2008 p-7a0d20632333fecef5936a43 (context by lk-d58a4a01-6b93-4c85-a8d4-5ec852de4f00, lk-fb390e1e-97a2-466c-b0f0-5d4b411dd942)

```text
Base met pH ≥ 11,5 | ≥ 1 % | Ernstig oogletsel (categorie 1)
Andere bestanddelen die zijn ingedeeld voor huidcorrosie (subcategorie 1A, 1B of 1C of categorie 1) of ernstig oogletsel (categorie 1) | ≥ 1 % | Ernstig oogletsel (categorie 1)
Andere bestanddelen die zijn ingedeeld voor oogirritatie (categorie 2) | ≥ 3 % | Oogirritatie (categorie 2)
3.3.4. Voorlichting over de gevaren
3.3.4.1. | Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.3.5 vermelde etiketteringselementen gebruikt. Tabel 3.3.5 Etiketteringselementen voor ernstig oogletsel/oogirritatie () Indeling | Categorie 1 | Categorie 2 GHS-pictogrammen | [image: image] | [image: image] Signaalwoord | Gevaar | Waarschuwing Gevarenaanduiding | H318: Veroorzaakt ernstig oogletsel | H319: Veroorzaakt ernstige oogirritatie Veiligheidsaanbevelingen i.v.m. preventie | P280 | P264 P280 Veiligheidsaanbevelingen i.v.m. reactie | P305 + P351 + P338 P310 | P305 + P351 + P338 P337 + P313 Veiligheidsaanbevelingen i.v.m. opslag Veiligheidsaanbevelingen i.v.m. verwijdering (1) Wanneer een chemische stof is ingedeeld in subcategorie 1A, 1B, 1C of categorie 1 (huidcorrosie), kan de etikettering voor ernstig oogletsel/oogirritatie worden weggelaten, aangezien deze informatie al is opgenomen in gevarenaanduiding voor categorie 1 (huidcorrosie) (H314).
▼B
3.4. Sensibilisatie van de luchtwegen of van de huid
3.4.1. Definities en algemene overwegingen
▼M19
3.4.1.1. Onder „sensibilisatie van de luchtwegen” wordt verstaan overgevoeligheid van de luchtwegen na inademing van een stof of mengsel.
3.4.1.2. Onder „sensibilisatie van de huid” wordt verstaan een allergische reactie die optreedt nadat de huid in contact komt met een stof of mengsel.
▼B
3.4.1.3. Voor de toepassing van punt 3.4 omvat de sensibilisatie twee fasen: de eerste fase betreft de inductie van een gespecialiseerd immunologisch geheugen bij een individu door blootstelling aan een allergeen. De tweede fase betreft de elicitatie, dat wil zeggen het opwekken van een celgemedieerde of antilichaamgemedieerde allergische reactie door blootstelling van een gesensibiliseerd individu aan een allergeen.
3.4.1.4. Het inductiepatroon waarop de elicitatiefase volgt, is voor sensibilisatie van de luchtwegen hetzelfde als voor huidsensibilisatie. Voor huidsensibilisatie is een inductiefase vereist waarin het immuunsysteem leert te reageren; vervolgens kunnen zich klinische symptomen voordoen wanneer de blootstelling voldoende is om een zichtbare huidreactie te bewerkstelligen (elicitatiefase). Voorspellende tests volgen dan ook gewoonlijk dit patroon, waarbij er eerst een inductiefase is, en vervolgens de respons op de inductie wordt gemeten in een genormaliseerde elicitatiefase, gewoonlijk met gebruikmaking van een patchtest. Een uitzondering hierop vormt de lokale lymfkliertest, waarbij de inductierespons rechtstreeks wordt gemeten. Bij mensen wordt de huidsensibilisatie gewoonlijk met een diagnostische patchtest gemeten.
3.4.1.5. Voor zowel huid- als luchtwegsensibilisatie zijn doorgaans lagere niveaus vereist voor de elicitatie dan voor de inductie. ►M2 Bijlage II, punt 2.8 ◄ bevat bepalingen betreffende het waarschuwen van gesensibiliseerde individuen voor de aanwezigheid van een bepaald allergeen in een mengsel.
3.4.1.6. De gevarenklasse sensibilisatie van de luchtwegen of van de huid is onderverdeeld in:
— sensibilisatie van de luchtwegen; ►M2 en ◄
— sensibilisatie van de huid.
▼M2
3.4.2. Indelingscriteria voor stoffen
```

### eu-clp-regulation-1272-2008 p-eaaa084eba524abb879fbe98 (cited by lk-d58a4a02-6b93-4c85-a8d4-5ec852de4f01, lk-fb390e1e-97a2-466c-b0f0-5d4b411dd942)

```text
3.4.2.1. Inhalatieallergenen
3.4.2.1.1. Gevarencategorieën
3.4.2.1.1.1. | Inhalatieallergenen worden in categorie 1 ingedeeld als er onvoldoende gegevens voor een nadere indeling in een van de subcategorieën zijn.
3.4.2.1.1.2. | Als er wel voldoende gegevens zijn, worden inhalatieallergenen aan de hand van een verfijnde beoordeling overeenkomstig 3.4.2.1.1.3 ingedeeld in subcategorie 1A (sterke allergenen) of 1B (overige inhalatieallergenen).
3.4.2.1.1.3. | De indeling van inhalatieallergenen wordt normaal gesproken gebaseerd op effecten bij mens of dier, met inachtneming van de bewijskracht. Stoffen kunnen subcategorie 1A of 1B worden ingedeeld aan de hand van de bewijskracht overeenkomstig de criteria in tabel 3.4.1 en op grond van betrouwbare, kwalitatief goede gegevens over gevallen bij mensen of epidemiologische studies en/of waarnemingen uit geschikte dierproeven.
3.4.2.1.1.4. | Stoffen worden op grond van de in tabel 3.4.1 aangegeven criteria als inhalatieallergenen ingedeeld: Tabel 3.4.1 Gevarencategorie en subcategorieën voor inhalatieallergenen Categorie | Criteria Categorie 1 | Stoffen worden op grond van de volgende criteria als inhalatieallergenen (categorie 1) ingedeeld indien er onvoldoende gegevens voor een indeling in een van de subcategorieën zijn: a) gegevens bij de mens dat de stof specifieke overgevoeligheid van de luchtwegen kan veroorzaken en/of b) positieve resultaten van een geschikte dierproef. Subcategorie 1A | Stoffen waarvoor sensibilisatie bij mensen in hoge frequentie optreedt of waarvoor de kans op sensibilisatie op grond van dierproeven of andere tests groot wordt geacht (*1). De ernst van de reactie kan ook in aanmerking worden genomen. Subcategorie 1B | Stoffen waarvoor sensibilisatie bij mensen met lage tot matige frequentie optreedt of waarvoor de kans op sensibilisatie op grond van dierproeven of andere tests laag tot matig wordt geacht (*1). De ernst van de reactie kan ook in aanmerking worden genomen. (*1) Momenteel zijn geen erkende en gevalideerde diermodellen beschikbaar voor het testen van overgevoeligheid van de luchtwegen. Onder bepaalde omstandigheden kunnen gegevens uit dierproeven nuttige informatie opleveren bij een beoordeling op basis van de bewijskracht.
3.4.2.1.2. Gegevens bij de mens
3.4.2.1.2.1. | Gegevens dat een stof tot specifieke overgevoeligheid van de luchtwegen kan leiden, zullen gewoonlijk gebaseerd zijn op waarnemingen bij de mens. In deze context wordt bij overgevoeligheid doorgaans aan astma gedacht, maar ook andere overgevoeligheidsreacties, zoals rinitis/conjunctivitis en alveolitis, moeten in beschouwing worden genomen. De aandoening moet het klinisch karakter van een allergische reactie hebben. Immunologische mechanismen behoeven echter niet te worden aangetoond.
3.4.2.1.2.2. | Bij de evaluatie van de gegevens over de mens moet, alvorens een beslissing wordt genomen over de indeling van de stof, ook rekening worden gehouden met: a) de omvang van de blootgestelde populatie; b) de mate van blootstelling. Het gebruik van gegevens over de mens wordt behandeld in de punten 1.1.1.3, 1.1.1.4 en 1.1.1.5.
3.4.2.1.2.3. | Met bovengenoemde gegevens wordt bedoeld: a) klinische voorgeschiedenis en resultaten van geschikte longfunctieproeven met betrekking tot de blootstelling aan de stof, bevestigd door aanvullende bewijzen zoals: i) immunologische in-vivotests (bv. huidprikken); ii) immunologische in-vitrotests (bv. serologische analyse); iii) wanneer immunologische werkingsmechanismen niet zijn aangetoond, studies die wijzen op andere specifieke overgevoeligheidsreacties, bv. irritatie bij herhaalde toediening in lage concentratie, farmacologisch genedieerde effecten; iv) een chemische structuur die verwant is aan de structuur van stoffen waarvan bekend is dat zij overgevoeligheid van de luchtwegen veroorzaken; b) resultaten van een of meer positieve bronchiale provocatietests met de stof, verricht overeenkomstig aanvaarde richtsnoeren voor de bepaling van specifieke overgevoeligheidsreacties.
3.4.2.1.2.4. | De klinische voorgeschiedenis omvat zowel het medische als het beroepsverleden, zodat het verband kan worden vastgesteld tussen de blootstelling aan een specifieke stof en het ontstaan van overgevoeligheid van de luchtwegen. Tot de relevante informatie behoren eveneens verergerende factoren thuis en op het werk, het begin en het verloop van de ziekte, familiale voorgeschiedenis en medische voorgeschiedenis van de patiënt. In de medische voorgeschiedenis wordt ook vermeld of er vanaf de kinderjaren andere allergische reacties of aandoeningen van de luchtwegen zijn voorgekomen en of men roker is (geweest).
3.4.2.1.2.5. | De resultaten van positieve bronchiale provocatietests worden op zich als voldoende bewijs voor de indeling beschouwd. In de praktijk zullen echter al een groot aantal van bovengenoemde tests zijn verricht.
3.4.2.1.3. Dierproeven
▼M19
3.4.2.1.3.1. | Tot de gegevens van passende dierproeven ( 15 ) die indicatief kunnen zijn voor mogelijke overgevoeligheidsreacties van de mens ( 16 ) bij inademing, behoren de resultaten van: a) metingen van immunoglobuline E (IgE) en andere specifieke immunologische parameters, bijvoorbeeld bij muizen; b) specifieke pulmonaire reacties bij cavia's.
▼M2
3.4.2.2. Huidallergenen
3.4.2.2.1. Gevarencategorieën
3.4.2.2.1.1. | Huidallergenen worden in categorie 1 ingedeeld als er onvoldoende gegevens voor een nadere indeling in een van de subcategorieën zijn.
3.4.2.2.1.2. | Als er wel voldoende gegevens zijn, worden huidallergenen aan de hand van een verfijnde beoordeling overeenkomstig punt 3.4.2.2.1.3 ingedeeld in subcategorie 1A (sterke allergenen) of 1B (overige huidallergenen).
```

### eu-clp-regulation-1272-2008 p-8a53c3f6ffdc59c8a3c98b38 (cited by lk-d58a4a02-6b93-4c85-a8d4-5ec852de4f01, lk-fb390e1e-97a2-466c-b0f0-5d4b411dd942; excerpt; retrieve the complete passage with source.passages)

```text
3.4.2.2.1.3. | De indeling van huidallergenen wordt normaal gesproken gebaseerd op effecten bij mens of dier, met inachtneming van de bewijskracht, zoals beschreven in punt 3.4.2.2.2. Stoffen kunnen in subcategorie 1A of 1B worden ingedeeld aan de hand van de bewijskracht overeenkomstig de criteria in tabel 3.4.2 en op grond van betrouwbare, kwalitatief goede gegevens over gevallen bij mensen of epidemiologische studies en/of waarnemingen uit geschikte dierproeven overeenkomstig de richtwaarden in de punten 3.4.2.2.2.1 en 3.4.2.2.3.2 voor subcategorie 1A en de punten 3.4.2.2.2.2 en 3.4.2.2.3.3 voor subcategorie 1B.
3.4.2.2.1.4. | Stoffen worden op grond van de in tabel 3.4.2 aangegeven criteria als huidallergenen ingedeeld: Tabel 3.4.2 Gevarencategorie en subcategorieën voor huidallergenen Categorie | Criteria Categorie 1 | Stoffen worden op grond van de volgende criteria als huidallergenen (categorie 1) ingedeeld indien er onvoldoende gegevens voor een indeling in een van de subcategorieën zijn: a) gegevens bij de mens dat de stof bij huidcontact bij een substantieel aantal personen sensibilisatie kan veroorzaken; b) positieve resultaten van een geschikte dierproef (zie specifieke criteria in punt 3.4.2.2.4.1). Subcategorie 1A | Stoffen waarvoor sensibilisatie bij mensen in hoge frequentie optreedt en/of waarvoor een hoge mate van sensibilisatie bij mensen kan worden verwacht op grond van een groot sensibiliserend vermogen bij dieren. De ernst van de reactie kan ook in aanmerking worden genomen. Subcategorie 1B | Stoffen waarvoor sensibilisatie bij mensen met lage of matige frequentie optreedt en/of waarvoor sensibilisatie bij mensen kan worden verwacht 
[... 8224 characters after]
```

### eu-clp-regulation-1272-2008 p-e7f0ac811ad0b11fcc9a09de (context by lk-d58a4a02-6b93-4c85-a8d4-5ec852de4f01)

```text
3.4.3.3. Indeling van mengsels wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
3.4.3.3.1. Het mengsel wordt als inhalatie- of huidallergeen ingedeeld als ten minste één bestanddeel als inhalatie- of huidallergeen is ingedeeld en ten minste in een hoeveelheid van de in ►M2 tabel 3.4.5 ◄ vermelde algemene concentratiegrens voor vaste/vloeibare stoffen en gassen in het mengsel aanwezig is.
3.4.3.3.2. Sommige als allergenen ingedeelde stoffen kunnen bij reeds voor de stof of het mengsel gesensibiliseerde personen een reactie bewerkstelligen wanneer zij in een mengsel aanwezig zijn in een hoeveelheid beneden de in ►M2 tabel 3.4.5 ◄ vermelde concentraties (zie noot 1 bij ►M2 tabel 3.4.6 ◄ ).
▼M2
Tabel 3.4.5
Algemene concentratiegrenzen voor als inhalatie- of huidallergeen ingedeelde bestanddelen van een mengsel waarbij het mengsel wordt ingedeeld
Bestanddeel ingedeeld als: | Algemene concentratiegrenzen waarbij het mengsel wordt ingedeeld als:
Inhalatieallergeen categorie 1 | Huidallergeen categorie 1
Vaste/vloeibare stof | Gas | Alle fysische toestanden
Inhalatieallergeen categorie 1 | ≥ 1,0 % | ≥ 0,2 %
Inhalatieallergeen subcategorie 1A | ≥ 0,1 % | ≥ 0,1 %
Inhalatieallergeen subcategorie 1B | ≥ 1,0 % | ≥ 0,2 %
Huidallergeen categorie 1 | | | ≥ 1,0 %
Huidallergeen subcategorie 1A | | | ≥ 0,1 %
Huidallergeen subcategorie 1B | | | ≥ 1,0 %
▼M2
Tabel 3.4.6
Concentratiegrenzen voor elicitatie van bestanddelen van een mengsel
Bestanddeel ingedeeld als: | Concentratiegrenzen voor elicitatie
Inhalatieallergeen categorie 1 | Huidallergeen categorie 1
```

### eu-clp-regulation-1272-2008 p-cf4971b1c02682aa25ae24e1 (context by lk-d58a4a04-6b93-4c85-a8d4-5ec852de4f03)

```text
Categorieën | Criteria
CATEGORIE 1: | Stoffen waarvan bekend is dat zij erfelijke mutaties veroorzaken of die beschouwd moeten worden als stoffen die erfelijke mutaties veroorzaken in de geslachtscellen van mensen. Stoffen waarvan bekend is dat zij erfelijke mutaties in de geslachtscellen van mensen veroorzaken.
Categorie 1A: | De indeling in categorie 1A wordt gebaseerd op positieve bewijzen van epidemiologische studies bij mensen. Stoffen die beschouwd moeten worden als stoffen die erfelijke mutaties in de geslachtscellen van mensen veroorzaken.
Categorie 1B: | De indeling in categorie 1B wordt gebaseerd op: — een of meer positieve resultaten van in-vivotests op erfelijke mutageniteit in geslachtscellen van zoogdieren; of — een of meer positieve resultaten van in-vivotests op mutageniteit in somatische cellen van zoogdieren, in combinatie met enige bewijzen dat de stof mutaties van geslachtscellen kan veroorzaken. Dit ondersteunende bewijs kan ontleend worden aan in-vivotests op mutageniteit of genotoxiciteit in geslachtscellen, of berusten op het aantonen dat de stof of een of meer metabolieten ervan een interactie met het genetisch materiaal van geslachtscellen kunnen aangaan; of — positieve testresultaten die wijzen op mutagene effecten in de geslachtscellen van mensen, zonder dat aangetoond is dat deze erfelijk overdraagbaar zijn; bijvoorbeeld een toegenomen frequentie van aneuploïdie in de spermacellen van blootgestelde personen.
CATEGORIE 2: | Stoffen die reden geven tot bezorgdheid voor de mens omdat zij mogelijk erfelijke mutaties in de geslachtscellen van mensen veroorzaken De indeling in categorie 2 wordt gebaseerd op: — positieve bewijzen op basis van proeven bij zoogdieren en/of in sommige gevallen op basis van in-vitroproeven, verkregen uit: — — in-vivotests op mutageniteit in somatische cellen van zoogdieren; of — andere in-vivotests op genotoxiciteit in somatische cellen die worden bevestigd door positieve resultaten van in-vitrotests op mutageniteit. Noot: Stoffen die positief zijn bij in-vitrotests op mutageniteit bij zoogdieren en tevens een soortgelijke chemische structuur-activiteitsrelatie hebben als stoffen waarvan bekend is dat zij mutageen zijn in geslachtscellen, komen in aanmerking voor indeling als mutagene stoffen van categorie 2.
3.5.2.3. Specifieke overwegingen voor indeling als stof die mutageen is in geslachtscellen
3.5.2.3.1. Voor de indeling worden de resultaten beoordeeld van proeven ter bepaling van de mutagene en/of genotoxische effecten in geslachtscellen en/of somatische cellen van blootgestelde dieren. Ook mutagene en/of genotoxische effecten die bij in-vitrotests zijn vastgesteld, worden in de beoordeling verwerkt.
3.5.2.3.2. Het systeem is gebaseerd op gevaren en deelt stoffen in op grond van hun intrinsieke vermogen om mutaties in geslachtscellen te veroorzaken. Dit betekent dat het niet bedoeld is voor de (kwantitatieve) risicobeoordeling van stoffen.
3.5.2.3.3. De indeling voor erfelijke effecten in menselijke geslachtscellen vindt plaats op basis van correct uitgevoerde, voldoende gevalideerde tests, bij voorkeur overeenkomstig Verordening (EG) nr. 440/2008 die is aangenomen overeenkomstig artikel 13, lid 3, van Verordening (EG) nr. 1907/2006 („verordening testmethoden”), zoals de in de volgende punten opgesomde tests. De testresultaten worden beoordeeld aan de hand van de mening van deskundigen, en alle beschikbare gegevens worden gewogen met het oog op de indeling.
3.5.2.3.4. In-vivotests op erfelijke mutageniteit in geslachtscellen zoals:
— dominant-letaal-mutatietest bij knaagdieren;
— overerfbare-translokatietest bij muizen;
▼M19
3.5.2.3.5. In-vivotests op mutageniteit in somatische cellen zoals:
— test op chromosoomafwijkingen in beenmergcellen van zoogdieren;
— micronucleustest bij erytrocyten van zoogdieren.
▼B
3.5.2.3.6. Mutageniteits/genotoxiciteitstests in geslachtscellen zoals:
a) Mutageniteitstests:
— test op chromosoomafwijkingen in spermatogonia van zoogdieren;
```

### eu-clp-regulation-1272-2008 p-995baa8d6423291a42e6ed6c (cited by lk-d58a4a04-6b93-4c85-a8d4-5ec852de4f03, lk-d58a4a05-6b93-4c85-a8d4-5ec852de4f04)

```text
— spermatide micronucleustest;
b) Genotoxiciteitstests:
— Zusterchromatiden-uitwisselingstest in spermatogonia
— DNA-herstelsynthesetest (UDS) in zaadcellen
3.5.2.3.7. Genotoxiciteitstests in somatische cellen zoals:
— in-vivoherstelsynthesetest (UDS) in levercellen;
— zusterchromatiden-uitwisselingstest in beenmergcellen van zoogdieren (SCE);
3.5.2.3.8. In vitro mutageniteitstests zoals:
— in-vitrotest op chromosoomafwijkingen in zoogdiercellen;
— in-vitrogenmutatietest met zoogdiercellen;
— terugmutatietests met bacteriën.
3.5.2.3.9. De indeling van afzonderlijke stoffen wordt gebaseerd op de totale bewijskracht, aan de hand van de mening van deskundigen (zie punt 1.1.1). Wanneer één correct uitgevoerde test voor de indeling wordt gebruikt, moet deze duidelijke, ondubbelzinnige positieve resultaten hebben opgeleverd. Nieuwe, terdege gevalideerde tests mogen eveneens worden gebruikt in de totale in aanmerking te nemen bewijskracht. Er wordt ook rekening gehouden met de relevantie van de in de studie gebruikte blootstellingsroute ten opzichte van de route waarlangs de mens wordt blootgesteld.
3.5.3. Indelingscriteria voor mengsels
3.5.3.1. Indeling van mengsels wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
3.5.3.1.1. Het mengsel wordt als mutagene stof ingedeeld wanneer ten minste één bestanddeel als mutagene stof van categorie 1A, 1B of 2 is ingedeeld en ten minste in een hoeveelheid van de in tabel 3.5.2 vermelde algemene concentratiegrens voor respectievelijk categorie 1A, categorie1B en categorie 2 aanwezig is.
▼M4
Tabel 3.5.2.
Algemene concentratiegrenzen voor als mutageen in geslachtscellen ingedeelde bestanddelen van een mengsel waarbij het mengsel wordt ingedeeld
Bestanddeel ingedeeld in: | Concentratiegrenzen waarbij het mengsel wordt ingedeeld voor:
Mutageen, categorie 1 | Mutageen, categorie 2
```

### eu-clp-regulation-1272-2008 p-b6e34e5609c7452127ab8da1 (cited by lk-d58a4a04-6b93-4c85-a8d4-5ec852de4f03, lk-d58a4a05-6b93-4c85-a8d4-5ec852de4f04, lk-d58a4a06-6b93-4c85-a8d4-5ec852de4f05)

```text
Categorie 1A | Categorie 1B
Mutageen, categorie 1A | ≥ 0,1 % | — | —
Mutageen, categorie 1B | — | ≥ 0,1 % | —
Mutageen, categorie 2 | — | — | ≥ 1,0 %
▼B
Noot:
De concentratiegrenzen in bovenstaande tabel zijn van toepassing op vaste stoffen en vloeistoffen (gewichtspercent) alsmede op gassen (volumepercent).
3.5.3.2. Indeling van mengsels wanneer gegevens over het mengsel als geheel beschikbaar zijn
3.5.3.2.1. De indeling van mengsels wordt gebaseerd op de beschikbare testgegevens over de afzonderlijke bestanddelen van het mengsel, met gebruikmaking van de concentratiegrenzen voor de bestanddelen die als mutageen in geslachtscellen zijn ingedeeld. Per geval kan worden overwogen testgegevens over mengsels voor de indeling te gebruiken wanneer die effecten aantonen die niet uit de beoordeling op basis van de afzonderlijke bestanddelen blijken. In dergelijke gevallen moet aangetoond zijn dat uit de testresultaten voor het mengsel als geheel een conclusie kan worden getrokken, rekening houdend met de dosis en andere factoren zoals duur, waarnemingen, gevoeligheid en statistische analyses van testsystemen voor mutageniteit in geslachtscellen. Passende documentatie die de indeling onderbouwt, wordt bewaard en op verzoek ter beschikking gesteld om te worden bestudeerd.
3.5.3.3. Indeling van mengsels wanneer geen gegevens over het mengsel als geheel beschikbaar zijn: extrapolatieprincipes
3.5.3.3.1. Wanneer het mengsel zelf niet op gevaar voor mutageniteit in geslachtscellen is getest, maar wel voldoende gegevens over de afzonderlijke bestanddelen en over soortgelijke geteste mengsels beschikbaar zijn (waarvoor punt 3.5.3.2.1 geldt) om de gevaren van het mengsel adequaat te typeren, worden deze gegevens gebruikt overeenkomstig de extrapolatieregels in punt 1.1.3.
3.5.4. Voorlichting over de gevaren
3.5.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.5.3 vermelde etiketteringselementen gebruikt.
▼M4
Tabel 3.5.3.
Etiketteringselementen voor mutageniteit in geslachtscellen
Indeling | Categorie 1 (Categorie 1A of 1B) | Categorie 2
GHS-pictogrammen | [image: image] | [image: image]
Signaalwoord | Gevaar | Waarschuwing
Gevarenaanduiding | H340: Kan genetische schade veroorzaken (blootstellingsroute vermelden indien overtuigend bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is) | H341: Verdacht van het veroorzaken van genetische schade (blootstellingsroute vermelden indien overtuigend bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is)
```

### eu-clp-regulation-1272-2008 p-bc5f88d469a28381fe10ce25 (cited by lk-d58a4a05-6b93-4c85-a8d4-5ec852de4f04, lk-d58a4a06-6b93-4c85-a8d4-5ec852de4f05, lk-d58a4a07-6b93-4c85-a8d4-5ec852de4f06)

```text
Veiligheidsaanbevelingen i.v.m. preventie | P201 P202 P280 | P201 P202 P280
Veiligheidsaanbevelingen i.v.m. reactie | P308 + P313 | P308 + P313
Veiligheidsaanbevelingen i.v.m. opslag | P405 | P405
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501
▼B
3.5.5. Aanvullende overwegingen bij de indeling
Er wordt steeds algemener aanvaard dat het proces van door chemische stoffen geïnduceerde tumorvorming bij mensen en dieren leidt tot genetische veranderingen, bijvoorbeeld in proto-oncogenen en/of tumorsuppressorgenen van somatische cellen. Het aantonen in vivo van mutagene eigenschappen van stoffen in somatische en/of geslachtscellen bij zoogdieren kan dan ook gevolgen hebben voor de potentiële indeling van deze stoffen als kankerverwekkend (zie ook Kankerverwekkendheid, punt 3.6, punt 3.6.2.2.6).
3.6. Kankerverwekkendheid
3.6.1. Definitie
▼M19
3.6.1.1. Onder „carcinogeniteit” wordt verstaan de inductie van kanker of een toename in het voorkomen van kanker na blootstelling aan een stof of mengsel. Ook stoffen en mengsels die bij correct uitgevoerde dierproeven goed- en kwaadaardige tumoren hebben veroorzaakt, worden als kankerverwekkend voor mensen beschouwd, of ervan verdacht kankerverwekkend voor mensen te zijn, tenzij er sterke bewijzen zijn dat het mechanisme van tumorvorming voor de mens irrelevant is.
De indeling van stoffen of mengsels als mogelijk kankerverwekkend wordt gebaseerd op hun intrinsieke eigenschappen en levert geen informatie over de hoogte van de risico's voor mensen die voortvloeien uit het gebruik van die stoffen of mengsels.
▼B
3.6.2. Indelingscriteria voor stoffen
3.6.2.1. Stoffen worden op basis van de bewijskracht en aanvullende overwegingen in een van de twee categorieën voor kankerverwekkendheid ingedeeld. In bepaalde gevallen kan een routespecifieke indeling gerechtvaardigd zijn, indien overtuigend kan worden bewezen dat het gevaar bij andere blootstellingsroutes niet aanwezig is.
Tabel 3.6.1
Gevarencategorie voor kankerverwekkende stoffen
Categorieën | Criteria
CATEGORIE 1: | Stoffen waarvan bekend is of verondersteld wordt dat zij kankerverwekkend zijn voor mensen Een stof wordt in categorie 1 voor kankerverwekkendheid ingedeeld op basis van epidemiologische gegevens en/of gegevens van dierproeven.
Categorie 1A: | Een stof kan verder worden aangemerkt als behorende tot de categorie 1A, wanneer bekend is dat zij kankerverwekkend is voor mensen, waarbij de indeling grotendeels gebaseerd is op gegevens bij de mens, of als
```

### eu-clp-regulation-1272-2008 p-7363c0a6b8b5c2dfc4d226c4 (cited by lk-d58a4a06-6b93-4c85-a8d4-5ec852de4f05, lk-d58a4a07-6b93-4c85-a8d4-5ec852de4f06; excerpt; retrieve the complete passage with source.passages)

```text
[... 392 characters before]
k verband tussen de blootstelling van de mens aan een stof en de ontwikkeling van kanker wordt vastgesteld (kankerverwekkende eigenschappen voor mensen bekend); of — dierproeven die voldoende () bewijzen dat een stof kankerverwekkend voor dieren is (kankerverwekkende eigenschappen voor mensen verondersteld).
| Bovendien kan het per geval op wetenschappelijke gronden gerechtvaardigd zijn een besluit te nemen over veronderstelde kankerverwekkendheid voor mensen op basis van studies die beperkte bewijzen geven dat een stof kankerverwekkend voor mensen is, gecombineerd met beperkte bewijzen voor kankerverwekkendheid bij proefdieren.
CATEGORIE 2: | Stoffen die ervan verdacht worden kankerverwekkend voor mensen te zijn Een stof wordt in categorie 2 ingedeeld op basis van gegevens die ontleend zijn aan studies bij mensen en/of dieren, waarvan echter op grond van bewijskracht, gecombineerd met aanvullende overwegingen (zie punt 3.6.2.2), wordt vastgesteld dat zij onvoldoende overtuigend zijn om de stof in categorie 1A of 1B in te delen. De bewijzen kunnen ontleend zijn aan studies bij mensen of dieren die beperkte () bewijzen geven dat de stof kankerverwekkend is.
(1) Noot: zie 3.6.2.2.4.
3.6.2.2. Specifieke overwegingen voor indeling als kankerverwekkende stof
3.6.2.2.1. De indeling als kankerverwekkende stof vindt plaats op basis van met betrouwbare en aanvaardbare studies verkregen gegevens, en is bedoeld voor stoffen die intrinsieke eigenschappen hebben om kanker te veroorzaken. De evaluatie wordt gebaseerd op alle bestaande gegevens, collegiaal getoetste gepubliceerde studies en aanvullende gegevens die aanvaardbaar zijn.
3.6.2.2.2. Stoffen worden als kankerverwekkend ingedeeld, waarbij twee, met elkaar verband houdende, beslissingen worden genomen: de bewijskracht wordt bepaald en alle overige relevante informatie wordt beoordeeld om stoffen die mogelijk kankerverwekkend voor mensen zijn, in gevarencategorieën in te delen.
3.6.2.2.3. Bij de bepaling van de bewijskracht wordt gekeken hoeveel tumoren zich in studies bij mensen en dieren hebben ontwikkeld en in hoeverre deze statistisch significant zijn. Voldoende bewijs bij mensen houdt in dat een oorzakelijk verband tussen de blootstelling van de mens en de ontwikkeling van kanker wordt vastgesteld, terwijl voldoende bewijs bij dieren betekent dat een oorzakelijk verband tussen de stof en een toegenomen incidentie van tumoren wordt vastgesteld. Er is sprake van beperkte bewijzen bij mensen wanneer een positief verband tussen blootstelling en kanker wordt geconstateerd, maar geen oorzakelijk verband kan worden aangetoond. Er is sprake van beperkte bewijzen bij dieren wanneer de gegevens op een kankerverwekkende werking wijzen, maar onvoldoende zijn. De begrippen „voldoende bewijs” en „beperkte bewijzen” worden hier gebruikt zoals ze werden gedefinieerd door het International Agency for Research on Cancer (IARC), namelijk:
a) Kankerverwekkendheid bij mensen
De uit studies bij mensen afgeleide bewijzen van kankerverwekkendheid worden ingedeeld in de volgende categorieën:
— voldoende bewijs van kankerverwekkendheid: er werd een causaal verband va
[... 4151 characters after]
```

### eu-clp-regulation-1272-2008 p-0872254eb302a753c99788f5 (context by lk-d58a4a07-6b93-4c85-a8d4-5ec852de4f06, lk-d58a4a08-6b93-4c85-a8d4-5ec852de4f07)

```text
a) tumortype en achtergrondincidentie;
b) respons op verschillende locaties;
c) progressie naar maligniteit;
d) gereduceerde latentietijd van tumoren.
e) respons bij één of beide geslachten;
f) respons bij één of bij verschillende diersoorten;
g) structurele verwantschap met een of meer stoffen waarvan de kankerverwekkendheid voldoende bewezen is;
h) blootstellingsroutes,
i) vergelijking van absorptie, distributie, metabolisme en excretie bij proefdieren en mensen;
j) de mogelijkheid van een verstorend effect van excessieve toxiciteit bij testdoses;
k) de werkingswijze en de relevantie ervan voor mensen, zoals cytotoxiciteit met groeibevordering, mitogenese, immunosuppressie, mutageniteit.
Mutageniteit: Erkend wordt dat genetische gebeurtenissen een sleutelrol spelen in het algehele proces van kankerontwikkeling. Daarom kunnen in-vivobewijzen voor mutagene activiteit erop duiden dat een stof mogelijk kankerverwekkende effecten heeft.
3.6.2.2.7. Een stof die niet op kankerverwekkendheid is getest, kan in bepaalde gevallen in categorie 1A, 1B of 2 worden ingedeeld op basis van tumorgegevens voor een stof met een verwante structuur, gecombineerd met substantiële ondersteuning op grond van de overweging van andere belangrijke factoren, zoals de vorming van gemeenschappelijke belangrijke metabolieten, bijvoorbeeld in het geval van kleurstoffen op basis van benzidinecongeneren.
3.6.2.2.8. Bij de indeling wordt er rekening mee gehouden of de stof bij een of meer vermelde routes wordt geabsorbeerd; tevens wordt er rekening mee gehouden of er uitsluitend plaatselijke tumoren zijn op de plaats van toediening voor de geteste route(s), en of passende tests voor een of meer andere belangrijke routes uitwijzen dat de stof niet kankerverwekkend is.
3.6.2.2.9. Het is belangrijk dat bij de indeling alle bekende gegevens over de fysisch-chemische, toxicokinetische en toxicodynamische eigenschappen van de stoffen, alsook alle beschikbare relevante informatie over chemisch verwante stoffen (structuur-activiteitsrelaties) in overweging wordt genomen.
3.6.3. Indelingscriteria voor mengsels
3.6.3.1. Indeling van mengsels wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
3.6.3.1.1. Het mengsel wordt als kankerverwekkende stof ingedeeld wanneer ten minste één bestanddeel als kankerverwekkende stof van categorie 1A, 1B of 2 is ingedeeld en ten minste in een hoeveelheid van de in tabel 3.6.2 vermelde algemene concentratiegrens voor respectievelijk categorie 1A, categorie 1B en categorie 2 aanwezig is.
▼M4
Tabel 3.6.2.
```

### eu-clp-regulation-1272-2008 p-04ec103901acc37c9a57af63 (cited by lk-d58a4a08-6b93-4c85-a8d4-5ec852de4f07)

```text
Algemene concentratiegrenzen voor als kankerverwekkend ingedeelde bestanddelen van een mengsel waarbij het mengsel wordt ingedeeld
Bestanddeel ingedeeld in: | Algemene concentratiegrenzen waarbij het mengsel wordt ingedeeld als:
Kankerverwekkend, categorie 1 | Kankerverwekkend, categorie 2
Categorie 1A | Categorie 1B
Kankerverwekkend, categorie 1A | ≥ 0,1 % | — | —
Kankerverwekkend, categorie 1B | — | ≥ 0,1 % | —
Kankerverwekkend, categorie 2 | — | — | ≥ 1,0 % [noot 1]
▼B
Noot:
De concentratiegrenzen in bovenstaande tabel zijn van toepassing op vaste stoffen en vloeistoffen (gewichtspercent) alsmede op gassen (volumepercent).
Noot 1:
Als een kankerverwekkende stof van categorie 2 in een concentratie van ten minste 0,1 % in het mengsel aanwezig is, wordt op verzoek een veiligheidsinformatieblad voor het mengsel beschikbaar gesteld.
3.6.3.2. Indeling van mengsels wanneer gegevens over het mengsel als geheel beschikbaar zijn
3.6.3.2.1. De indeling van mengsels wordt gebaseerd op de beschikbare testgegevens over de afzonderlijke bestanddelen van het mengsel, met gebruikmaking van de concentratiegrenzen voor de bestanddelen die als kankerverwekkend zijn ingedeeld. Per geval kan worden overwogen testgegevens over mengsels voor de indeling te gebruiken wanneer die effecten aantonen die niet uit de beoordeling op basis van de afzonderlijke bestanddelen blijken. In dergelijke gevallen moet aangetoond zijn dat uit de testresultaten voor het mengsel als geheel een conclusie kan worden getrokken, rekening houdend met de dosis en andere factoren zoals duur, waarnemingen, gevoeligheid en statistische analyses van testsystemen voor kankerverwekkendheid. Passende documentatie die de indeling onderbouwt, wordt bewaard en op verzoek ter beschikking gesteld om te worden bestudeerd.
3.6.3.3. Indeling van mengsels wanneer geen gegevens over het mengsel als geheel beschikbaar zijn: extrapolatieprincipes
3.6.3.3.1. Wanneer het mengsel zelf niet op gevaar voor kankerverwekkendheid is getest, maar wel voldoende gegevens over de afzonderlijke bestanddelen en over soortgelijke geteste mengsels beschikbaar zijn (waarvoor punt 3.6.3.2.1 geldt) om de gevaren van het mengsel adequaat te typeren, worden deze gegevens gebruikt overeenkomstig de extrapolatieregels in punt 1.1.3.
3.6.4. Voorlichting over de gevaren
3.6.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.6.3 vermelde etiketteringselementen gebruikt.
▼M4
Tabel 3.6.3.
```

### eu-clp-regulation-1272-2008 p-060fa2ee9cd0ff6e640a48e8 (context by lk-d58a4a08-6b93-4c85-a8d4-5ec852de4f07)

```text
Etiketteringselementen voor kankerverwekkendheid
Indeling | Categorie 1 (Categorie 1A of 1B) | Categorie 2
GHS-pictogrammen | [image: image] | [image: image]
Signaalwoord | Gevaar | Waarschuwing
Gevaren-aanduiding | H350: Kan kanker veroorzaken (blootstellingsroute vermelden indien overtuigend bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is) | H351: Verdacht van het veroorzaken van kanker (blootstellingsroute vermelden indien overtuigend bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is)
Veiligheidsaanbevelingen i.v.m. preventie | P201 P202 P280 | P201 P202 P280
Veiligheidsaanbevelingen i.v.m. reactie | P308 + P313 | P308 + P313
Veiligheidsaanbevelingen i.v.m. opslag | P405 | P405
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501
▼B
3.7. Voortplantingstoxiciteit
3.7.1. Definities en algemene overwegingen
▼M19
3.7.1.1. Onder „voortplantingstoxiciteit” wordt verstaan alle schadelijke effecten op de seksuele functie en de vruchtbaarheid van volwassen mannen en vrouwen, alsmede ontwikkelingstoxiciteit bij het nageslacht die zich voordoen na blootstelling aan een stof of mengsel. Onderstaande definities zijn afgeleid van de werkdefinities die overeengekomen zijn in IPCS/EHC-document nr. 225, Principles for Evaluating Health Risks to Reproduction Associated with Exposure to Chemicals. Wat de indeling betreft, vallen genetische erfelijke effecten op het nageslacht onder mutageniteit in geslachtscellen (afdeling 3.5), omdat het bij het huidige indelingssysteem beter wordt geacht deze effecten in een afzonderlijke gevarenklasse onder te brengen.
In dit indelingssysteem wordt voortplantingstoxiciteit onderverdeeld in:
a) schadelijke effecten op de seksuele functie en de vruchtbaarheid;
b) schadelijke effecten op de ontwikkeling van het nageslacht.
Van sommige reprotoxische effecten kan niet duidelijk worden bepaald of zij de seksuele functie en de vruchtbaarheid aantasten of ontwikkelingsstoornissen veroorzaken. Desalniettemin worden stoffen en mengsels met deze effecten ingedeeld als met een algemene gevarenaanduiding.
▼B
3.7.1.2. De gevarenklasse voortplantingstoxiciteit is met het oog op de indeling onderverdeeld in:
```

### eu-clp-regulation-1272-2008 p-fa51ae18c38f35e3ba13ec35 (context by lk-d58a4a09-6b93-4c85-a8d4-5ec852de4f08)

```text
— Schadelijke effecten
— op de seksuele functie en de vruchtbaarheid of
— op de ontwikkeling;
— Effecten op of via lactatie
3.7.1.3. Schadelijke effecten op de seksuele functie en de vruchtbaarheid
Alle effecten van stoffen die de seksuele functie en de vruchtbaarheid kunnen aantasten. Hieronder vallen onder meer veranderingen aan het vrouwelijk en mannelijk voortplantingssysteem, schadelijke effecten op het begin van de puberteit, de productie en overdracht van geslachtscellen, de normale voortplantingscyclus, het seksuele gedrag, de vruchtbaarheid, de partus, de resultaten van de zwangerschap of premature voortplantingssenescentie of veranderingen in andere functies die afhankelijk zijn van de normale werking van de voortplantingssystemen.
3.7.1.4. Schadelijke effecten op de ontwikkeling van het nageslacht
Onder „ontwikkelingstoxiciteit” worden verstaan alle effecten, in de breedst mogelijke zin, op de normale ontwikkeling van het organisme, hetzij voor of na de geboorte, die voortvloeien uit blootstelling van een van beide ouders vóór de bevruchting, of van het zich ontwikkelende nageslacht tijdens de prenatale ontwikkeling of postnataal tot het tijdstip van geslachtelijke rijping. De indeling voor ontwikkelingstoxiciteit is echter primair bedoeld om zwangere vrouwen alsmede mannen en vrouwen met voortplantingscapaciteit te kunnen waarschuwen. Om pragmatische redenen met het oog op de indeling, worden onder ontwikkelingstoxiciteit daarom met name verstaan schadelijke effecten die optreden tijdens de zwangerschap of als gevolg van blootstelling van de ouders. Deze effecten kunnen zich op elk moment in het leven van het organisme manifesteren. De belangrijkste uitingen van ontwikkelingstoxiciteit zijn: (1) dood van het zich ontwikkelde organisme, 2) structurele afwijkingen, 3) afwijkende groei en 4) functiestoornissen.
3.7.1.5. Ook schadelijke effecten op of via lactatie vallen onder voortplantingstoxiciteit, maar deze worden bij de indeling afzonderlijk behandeld (zie tabel 3.7.1 (b)). De reden hiervoor is dat het wenselijk is stoffen specifiek te kunnen indelen voor schadelijke effecten op de lactatie, zodat moeders die borstvoeding geven specifiek kunnen worden gewaarschuwd voor deze effecten.
3.7.2. Indelingscriteria voor stoffen
3.7.2.1. Gevarencategorieën
3.7.2.1.1. Stoffen worden in een van de twee categorieën voor voortplantingstoxiciteit ingedeeld. Binnen elke categorie worden effecten op de seksuele functie en de vruchtbaarheid enerzijds, en op de ontwikkeling anderzijds, afzonderlijk beschouwd. Voor effecten op lactatie is er een afzonderlijke gevarencategorie.
Tabel 3.7.1 (a)
Gevarencategorieën voor reprotoxische stoffen
Categorieën | Criteria
CATEGORIE 1 | Stoffen waarvan bekend is of verondersteld wordt dat zij toxisch zijn voor de menselijke voortplanting Stoffen worden in categorie 1 voor voortplantingstoxiciteit ingedeeld wanneer bekend is dat zij schadelijke effecten op de seksuele functie en de voortplanting of op de ontwikkeling van mensen hebben, of wanneer dierproefgegevens, eventueel in combinatie met andere informatie, leiden tot de sterke veronderstelling dat de stof de menselijke voortplanting kan beïnvloeden. De indeling wordt onderverdeeld aan de hand van de vraag of het bewijs hoofdzakelijk ontleend is aan gegevens over mensen (categorie 1A) of dieren (categorie 1B).
Categorie 1A | Stoffen waarvan bekend is dat zij toxisch zijn voor de menselijke voortplanting De indeling van een stof in categorie 1A berust hoofdzakelijk op gegevens over mensen.
Categorie 1B | Stoffen waarvan verondersteld wordt dat zij toxisch zijn voor de menselijke voortplanting De indeling van een stof in categorie 1B berust hoofdzakelijk op dierproefgegevens. Deze gegevens tonen duidelijk aan dat de stof een schadelijk effect op de seksuele functie en de vruchtbaarheid of op de ontwikkeling heeft terwijl andere toxische effecten ontbreken, of als de stof ook andere toxische effecten heeft, dat het schadelijke effect op de voortplanting niet beschouwd wordt als niet-specifiek neveneffect van de andere toxische effecten. Als er echter mechanistische informatie is die twijfel doet rijzen omtrent de relevantie van het effect voor mensen, kan indeling in categorie 2 passender zijn.
CATEGORIE 2 | Stoffen die ervan verdacht worden dat zij toxisch zijn voor de menselijke voortplanting Stoffen worden in categorie 2 voor voortplantingstoxiciteit ingedeeld wanneer er enige bewijzen bij mensen of proefdieren zijn, eventueel in combinatie met andere informatie, voor een schadelijk effect op de seksuele functie en de vruchtbaarheid of op de ontwikkeling, die echter onvoldoende overtuigend zijn om de stof in categorie 1 in te delen. Als de studie onvolkomenheden vertoont waardoor de kwaliteit van het bewijs minder overtuigend is, kan indeling in categorie 2 passender zijn. Dergelijke effecten kunnen zijn waargenomen terwijl andere toxische effecten ontbreken, of in combinatie met andere toxische effecten mits het schadelijke effect op de voortplanting niet beschouwd wordt als niet-specifiek neveneffect van die andere toxische effecten.
Tabel 3.7.1 (b)
```

### eu-clp-regulation-1272-2008 p-71addc032bbd9475a80661b9 (cited by lk-d58a4a09-6b93-4c85-a8d4-5ec852de4f08, lk-d58a4a0a-6b93-4c85-a8d4-5ec852de4f09; excerpt; retrieve the complete passage with source.passages)

```text
[... 778 characters before]
’s tijdens de lactatieperiode gevaar lopen; en/of b) resultaten van studies naar een of twee generaties dieren die duidelijk aantonen dat de stof een schadelijk effect heeft op het nageslacht doordat zij in de melk voorkomt of een schadelijk effect heeft op de kwaliteit van de melk; en/of c) studies naar de absorptie, het metabolisme, de distributie en de excretie die erop wijzen dat het waarschijnlijk is dat de stof in potentieel toxische concentraties in de moedermelk voorkomt.
3.7.2.2. Indelingsgrondslag
3.7.2.2.1. De indeling vindt plaats op basis van de desbetreffende criteria, zoals hierboven beschreven, en een bepaling van de totale bewijskracht (zie punt 1.1.1). De indeling als reprotoxische stof is bedoeld voor stoffen die de intrinsieke, specifieke eigenschap hebben een schadelijk effect op de voortplanting uit te oefenen; stoffen worden niet als zodanig ingedeeld indien een dergelijk effect zich uitsluitend als niet-specifiek neveneffect van andere toxische effecten voordoet.
De indeling van een stof wordt op de gevarencategorieën gebaseerd, waarbij de volgende rangorde geldt: categorie 1A, categorie 1B, categorie 2 en de aanvullende categorie voor effecten op of via lactatie. Indien een stof voldoet aan de criteria voor indeling in beide van de hoofdcategorieën (bijvoorbeeld categorie 1B voor effecten op de seksuele functie en vruchtbaarheid en tevens categorie 2 voor ontwikkeling), dan worden beide gevarenindelingen vermeld in de respectieve gevarenaanduidingen. Indeling in de aanvullende categorie voor effecten op of via lactatie wordt in aanmerking genomen ongeacht een indeling in categorie 1A, categorie 1B of categorie 2.
3.7.2.2.2. Het is belangrijk dat bij de evaluatie van de toxische effecten op de ontwikkeling van nageslacht rekening wordt gehouden met de mogelijke invloed van maternale toxiciteit (zie punt 3.7.2.4).
3.7.2.2.3. Gegevens over mensen kunnen alleen de primaire grondslag voor indeling in categorie 1A vormen indien er betrouwbare bewijzen zijn voor een schadelijk effect op de menselijke voortplanting. De voor de indeling gebruikte gegevens zijn idealiter afkomstig van correct uitgevoerde epidemiologische studies met passende controles en een evenwichtige beoordeling, waarbij naar behoren rekening is gehouden met vertekening en verstorende factoren. Minder betrouwbare gegevens van studies bij mensen moeten worden ondersteund met adequate gegevens van dierproeven; indeling in categorie 1B moet worden overwogen.
3.7.2.3. Bewijskracht
3.7.2.3.1. De indeling als reprotoxische stof vindt plaats op basis van een bepaling van de totale bewijskracht (zie punt 1.1.1). Dit houdt in dat alle beschikbare informatie over de voortplantingstoxiciteit naast elkaar wordt gelegd, bijvoorbeeld epidemiologische studies en casusverslagen over mensen en specifieke voortplantingsstudies naast resultaten van subchronische, chronische en speciale studies bij dieren die relevante informatie opleveren over de toxiciteit voor de voortplantingsorganen en aanverwante endocriene organen. Ook kunnen chemisch verwante stoffen worden beoordeeld, met name wanneer de hoeveelheid informatie beperkt is. Het gewicht
[... 7696 characters after]
```

### eu-clp-regulation-1272-2008 p-cde1d9f6a10e8af5c1ddb5c8 (cited by lk-d58a4a09-6b93-4c85-a8d4-5ec852de4f08, lk-d58a4a0a-6b93-4c85-a8d4-5ec852de4f09, lk-d58a4a0b-6b93-4c85-a8d4-5ec852de4f0a)

```text
een hogere sterfte van behandelde moederdieren ten opzichte van de controlegroep wordt beschouwd als bewijs voor maternale toxiciteit indien de toename dosisgerelateerd is en aan de systemische toxiciteit van het testmateriaal kan worden toegeschreven. Een maternale sterfte van meer dan 10 % wordt beschouwd als excessief en de gegevens voor de desbetreffende dosis worden normaliter niet nader beoordeeld.
Paringsindex
(aantal dieren met seminale proppen of sperma/aantal dieren dat heeft gepaard x 100) ( 17 )
Vruchtbaarheidsindex
(aantal dieren met innestelingen/aantal paringen x 100)
Drachtduur
(als partus wordt toegestaan)
Lichaamsgewicht en verandering van lichaamsgewicht:
Bij de evaluatie van de maternale toxiciteit wordt ook de verandering van het lichaamsgewicht van het moederdier en/of het aangepaste (gecorrigeerde) lichaamsgewicht van het moederdier in aanmerking genomen wanneer deze gegevens beschikbaar zijn. De berekening van de aangepaste (gecorrigeerde) gemiddelde lichaamsgewichtsverandering van het moederdier, die overeenkomt met het verschil tussen het begin- en eindgewicht van het lichaam van het moederdier, verminderd met het gewicht van de baarmoeder tijdens de dracht (of bij wijze van alternatief het opgetelde gewicht van de foetussen), kan uitwijzen of het effect maternaal of intra-uterien is. Bij konijnen is de toename van het lichaamsgewicht mogelijk geen bruikbare indicator voor maternale toxiciteit, gezien de normale schommelingen in lichaamsgewicht tijdens de dracht.
Voedsel- en waterverbruik (indien relevant):
De waarneming van een significante daling van het gemiddelde voedsel- of waterverbruik bij behandelde moederdieren ten opzichte van de controlegroep is van belang voor de evaluatie van de maternale toxiciteit, met name wanneer het testmateriaal met het voedsel of het water wordt toegediend. Bij de bepaling of de waargenomen effecten met maternale toxiciteit samenhangen of slechts het gevolg zijn van de onaangename smaak van het in het voedsel of het water opgenomen testmateriaal, worden veranderingen in het voedsel- of waterverbruik in samenhang met het lichaamsgewicht van het moederdier geëvalueerd.
Klinische beoordelingen (waaronder studies naar klinische symptomen, markers, hematologie en klinische chemie):
De waarneming van een verhoogde incidentie van significante klinische symptomen van toxiciteit bij behandelde moederdieren ten opzichte van de controlegroep is van belang voor de evaluatie van de maternale toxiciteit. Als op basis hiervan de maternale toxiciteit wordt beoordeeld, moeten de aard, de incidentie, de ernst en de duur van de klinische symptomen in de studie zijn vermeld. Klinische symptomen van intoxicatie van het moederdier zijn onder meer: coma, verzwakking, hyperactiviteit, verlies van de oprichtreflex, ataxie of zware ademhaling.
Post-mortemgegevens:
Een verhoogde incidentie en/of ernst van post mortem vastgestelde feiten kan duiden op maternale toxiciteit. Het kan hierbij gaan om macro- of microscopische pathologische bevindingen of gegevens over het gewicht van organen, waaronder absoluut orgaangewicht, verhouding orgaangewicht/lichaamsgewicht of verhouding orgaangewicht/hersengewicht. Wanneer waargenomen wordt dat het gemiddelde gewicht van verdachte doelorganen van behandelde moederdieren significant afwijkt van de controlegroep, en bij de aangetaste organen tevens schadelijke histopathologische effecten zijn waargenomen, kan dit worden beschouwd als een bewijs voor maternale toxiciteit.
3.7.2.5. Gegevens over dieren en experimentele gegevens
▼M19
3.7.2.5.1. Er zijn een aantal internationaal aanvaarde testmethoden beschikbaar, waaronder methoden voor ontwikkelingstoxiciteitsproeven (bijvoorbeeld OESO-testrichtsnoer 414) en methoden voor het testen van de toxiciteit in één of twee generaties (bijvoorbeeld OESO-testrichtsnoeren 415, 416, 443).
▼B
3.7.2.5.2. De resultaten van screeningtests (bijvoorbeeld OESO-richtsnoeren 421 — voortplanting/ontwikkeling toxiciteitsscreeningtest, en 422 — gecombineerde herhaalde dosis-toxiciteitsstudie met voortplanting/ontwikkeling toxiciteitsscreeningtest), kunnen eveneens worden gebruikt om een indeling te rechtvaardigen, hoewel erkend wordt dat deze bewijzen minder betrouwbaar zijn dan die van volledige studies.
```

### eu-clp-regulation-1272-2008 p-3d1711fb99f642d2a8ef4889 (cited by lk-d58a4a0a-6b93-4c85-a8d4-5ec852de4f09, lk-d58a4a0b-6b93-4c85-a8d4-5ec852de4f0a, lk-d58a4a0c-6b93-4c85-a8d4-5ec852de4f0b)

```text
3.7.2.5.3. Schadelijke effecten of veranderingen die blijken uit toxiciteitsstudies met herhaalde blootstelling op korte of lange termijn, waarvan het waarschijnlijk wordt geacht dat zij de voortplantingsfunctie aantasten en die zich voordoen in afwezigheid van significante algehele intoxicatie, kunnen als basis voor indeling worden gebruikt, bijvoorbeeld in het geval van histopathologische veranderingen in de geslachtsklieren.
3.7.2.5.4. Gegevens van in-vitrotests of tests op niet-zoogdieren en over verwante stoffen met gebruikmaking van een structuur-activiteitsrelatie (SAR), kunnen tot de indelingsprocedure bijdragen. In dergelijke gevallen wordt altijd gebruikgemaakt van de mening van deskundigen om te beoordelen of de gegevens toereikend zijn. Ontoereikende gegevens mogen niet als primaire grondslag voor indeling worden gebruikt.
3.7.2.5.5. Het verdient de voorkeur dat bij de uitvoering van dierproeven toedieningsroutes worden gekozen die ook voor de mogelijke blootstelling van de mens van belang zijn. In de praktijk worden studies naar voortplantingstoxiciteit echter gewoonlijk oraal uitgevoerd, en dergelijke studies zijn normaliter geschikt om te beoordelen of de stof gevaarlijke reprotoxische eigenschappen heeft. Als de werkingsmechanismen of -wijzen duidelijk zijn bepaald en overtuigend kan worden aangetoond dat zij niet relevant zijn voor mensen, of de toxicokinetische verschillen zo groot zijn dat vaststaat dat de gevaarlijke eigenschap niet bij mensen tot uiting komt, wordt een stof die bij proefdieren een schadelijk effect op de voortplanting heeft, niet ingedeeld.
3.7.2.5.6. Studies waarbij toedieningsroutes als intraveneuze of intraperitoneale injecties worden gebruikt en waarbij de voortplantingsorganen aan onrealistisch hoge doses teststof worden blootgesteld of plaatselijke schade aan de voortplantingsorganen wordt veroorzaakt, waaronder irritatie, worden met zeer grote voorzichtigheid geïnterpreteerd en dienen normaliter niet op zichzelf als grondslag voor indeling.
3.7.2.5.7. Over het begrip limietdosis, waarboven het optreden van een schadelijk effect wordt beschouwd als vallend buiten de indelingscriteria, bestaat algemene overeenstemming, maar niet over de opname van een specifieke limietdosis in de criteria. Sommige richtsnoeren voor testmethoden vermelden echter wel een limietdosis en andere vermelden de limietdosis met het voorbehoud dat hogere doses nodig kunnen zijn als de verwachte blootstelling van de mens zodanig hoog is dat bij de genoemde limietdosis geen passende blootstellingsmarge wordt bereikt. Ook kan het vanwege toxicokinetische verschillen tussen mensen en dieren niet passend zijn een specifieke limietdosis vast te stellen wanneer mensen gevoeliger zijn dan het diermodel.
3.7.2.5.8. In beginsel leiden schadelijke effecten op de voortplanting die bij dierproeven uitsluitend bij zeer hoge doseringen worden waargenomen (bijvoorbeeld doses die leiden tot verzwakking, ernstige anorexie, buitensporige sterfte) in het algemeen niet tot indeling, tenzij andere, bijvoorbeeld toxicokinetische informatie beschikbaar is die uitwijst dat mensen mogelijk gevoeliger zijn dan dieren en dat de stof moet worden ingedeeld. Zie ook de sectie over maternale toxiciteit (3.7.2.4) voor verdere richtsnoeren op dit gebied.
3.7.2.5.9. De specificatie van de feitelijke „limietdosis” is echter afhankelijk van de testmethode waarmee de resultaten zijn verkregen, bijvoorbeeld in het OESO-richtsnoer voor herhaalde dosis-toxiciteitsstudies bij orale toediening wordt een maximale dosis van 1 000 mg/kg aanbevolen als limietdosis, tenzij de te verwachten reactie bij de mens een hogere dosering vergt.
3.7.3. Indelingscriteria voor mengsels
3.7.3.1. Indeling van mengsels wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
3.7.3.1.1. Het mengsel wordt als reprotoxische stof ingedeeld wanneer ten minste één bestanddeel als reprotoxische stof van categorie 1A, 1B of 2 is ingedeeld en ten minste in een hoeveelheid van de in tabel 3.7.2 vermelde algemene concentratiegrens voor respectievelijk categorie 1A, 1B en 2 aanwezig is.
3.7.3.1.2. Het mengsel wordt voor effecten op of via lactatie ingedeeld wanneer ten minste één bestanddeel is ingedeeld als stof die effecten op of via lactatie heeft en ten minste in een hoeveelheid van de in tabel 3.7.2 vermelde algemene concentratiegrens voor de aanvullende categorie voor effecten op of via lactatie aanwezig is.
▼M4
Tabel 3.7.2.
Algemene concentratiegrenzen voor als reprotoxische stof of als stof met effecten op of via lactatie ingedeelde bestanddelen van een mengsel waarbij het mengsel wordt ingedeeld
Bestanddeel ingedeeld in: | Algemene concentratiegrenzen waarbij het mengsel wordt ingedeeld als:
Reprotoxische stof van categorie 1 | Reprotoxische stof van categorie 2 | Aanvullende categorie voor effecten op of via lactatie
Categorie 1A | Categorie 1B
Reprotoxische stof van categorie 1A | ≥ 0,3 % [Noot 1]
Reprotoxische stof van categorie 1B | | ≥ 0,3 % [Noot 1]
Reprotoxische stof van categorie 2 | | | ≥ 3,0 % [Noot 1]
```

### eu-clp-regulation-1272-2008 p-6f1aec32addbfb9143dc49cb (cited by lk-d58a4a0b-6b93-4c85-a8d4-5ec852de4f0a, lk-d58a4a0c-6b93-4c85-a8d4-5ec852de4f0b)

```text
Aanvullende categorie voor effecten op of via lactatie | | | | ≥ 0,3 % [Noot 1]
Noot: De concentratiegrenzen in tabel 3.7.2 zijn van toepassing op vaste stoffen en vloeistoffen (gewichtspercent) alsmede op gassen (volumepercent). Noot 1: Als een reprotoxische stof van categorie 1 of categorie 2 of een stof die is ingedeeld in de aanvullende categorie voor effecten op of via lactatie in een concentratie van 0,1 % of meer in het mengsel aanwezig is, wordt op verzoek een veiligheidsinformatieblad voor het mengsel beschikbaar gesteld.
▼B
3.7.3.2. Indeling van mengsels wanneer gegevens over het mengsel als geheel beschikbaar zijn
3.7.3.2.1. De indeling van mengsels wordt gebaseerd op de beschikbare testgegevens over de afzonderlijke bestanddelen van het mengsel, met gebruikmaking van de concentratiegrenzen voor de bestanddelen van het mengsel. Per geval kan worden overwogen testgegevens over mengsels voor de indeling te gebruiken wanneer die effecten aantonen die niet uit de beoordeling op basis van de afzonderlijke bestanddelen blijken. In dergelijke gevallen moet aangetoond zijn dat uit de testresultaten voor het mengsel als geheel een conclusie kan worden getrokken, rekening houdend met de dosis en andere factoren zoals duur, waarnemingen, gevoeligheid en statistische analyses van testsystemen voor voortplantingstoxiciteit. Passende documentatie die de indeling onderbouwt, wordt bewaard en op verzoek ter beschikking gesteld om te worden bestudeerd.
3.7.3.3. Indeling van mengsels wanneer geen gegevens over het mengsel als geheel beschikbaar zijn: extrapolatieprincipes
3.7.3.3.1. Behoudens punt 3.7.3.2.1 wordt, wanneer het mengsel zelf niet op voortplantingstoxiciteit is getest, maar wel voldoende gegevens over de afzonderlijke bestanddelen en over soortgelijke geteste mengsels beschikbaar zijn om de gevaren van het mengsel adequaat te typeren, deze gegevens gebruikt overeenkomstig de extrapolatieregels in punt 1.1.3.
3.7.4. Voorlichting over de gevaren
3.7.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.7.3 vermelde etiketteringselementen gebruikt.
▼M4
Tabel 3.7.3.
Etiketteringselementen voor voortplantingstoxiciteit
Indeling | Categorie 1 (Categorie 1A of 1B) | Categorie 2 | Aanvullende categorie voor effecten op of via lactatie
GHS-pictogrammen | [image: image] | [image: image] | Geen pictogram
Signaalwoord | Gevaar | Waarschuwing | Geen signaalwoord
Gevarenaandui-ding | H360: Kan de vruchtbaarheid of het ongeboren kind schaden (specifiek effect vermelden als dit bekend is) (blootstellingsroute vermelden indien overtuigend bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is) | H361: Wordt ervan verdacht de vruchtbaarheid of het ongeboren kind te schaden (specifiek effect vermelden als dit bekend is) (blootstellingsroute vermelden indien overtuigend bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is) | H362: Kan schadelijk zijn via de borstvoeding
Veiligheidsaanbevelingen i.v.m. preventie | P201 P202 P280 | P201 P202 P280 | P201 P260 P263 P264 P270
Veiligheidsaanbevelingen i.v.m. reactie | P308 + P313 | P308 + P313 | P308 + P313
Veiligheidsaanbevelingen i.v.m. opslag | P405 | P405
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501
```

### eu-clp-regulation-1272-2008 p-06283a44204c725801abdbc5 (context by lk-d58a4a0c-6b93-4c85-a8d4-5ec852de4f0b)

```text
▼B
3.8. Specifieke doelorgaantoxiciteit bij eenmalige blootstelling
3.8.1. Definities en algemene bepalingen
▼M19
3.8.1.1. Onder „specifieke doelorgaantoxiciteit bij eenmalige blootstelling” wordt verstaan specifieke, niet-letale toxische effecten op doelorganen die zich voordoen na eenmalige blootstelling aan een stof of mengsel. Hieronder vallen alle significante gezondheidseffecten die lichaamsfuncties kunnen aantasten, ongeacht of zij al dan niet omkeerbaar zijn en onmiddellijk en/of vertraagd optreden, die niet specifiek behandeld zijn in de afdelingen 3.1 tot en met 3.7 en afdeling 3.10 (zie ook punt 3.8.1.6).
▼B
3.8.1.2. Indeling betekent dat een stof of mengsel toxisch is voor specifieke doelorganen en derhalve schadelijke gezondheidseffecten bij blootgestelde mensen kan veroorzaken.
3.8.1.3. Onder deze schadelijke gezondheidseffecten bij eenmalige blootstelling vallen consistente, identificeerbare toxische effecten bij mensen, of toxicologisch significante, voor de gezondheid van de mens relevante verandering bij proefdieren die de functie of de morfologie van een weefsel of orgaan hebben aangetast of ernstige biochemische of hematologische veranderingen bij het organisme hebben veroorzaakt.
3.8.1.4. Bij de beoordeling wordt niet alleen rekening gehouden met significante veranderingen in één orgaan of biologisch systeem, maar ook met minder specifieke veranderingen van minder ernstige aard in verscheidene organen.
3.8.1.5. Specifieke doelorgaantoxiciteit kan optreden bij elke voor mensen relevante route, dat wil zeggen met name orale of dermale blootstelling of inademing.
3.8.1.6. Specifieke doelorgaantoxiciteit bij herhaalde blootstelling wordt ingedeeld overeenkomstig punt 3.9 (Specifieke doelorgaantoxiciteit bij herhaalde blootstelling) en valt niet onder punt 3.8. De hieronder vermelde andere specifieke toxische effecten worden afzonderlijk beoordeeld, en komen hier niet aan de orde:
a) acute toxiciteit (punt 3.1);
b) huidcorrosie/-irritatie (punt 3.2);
c) ernstig oogletsel/oogirritatie (punt 3.3);
d) sensibilisatie van de luchtwegen of van de huid (punt 3.4);
e) mutageniteit in geslachtscellen (punt 3.5);
f) kankerverwekkendheid (punt 3.6);
g) voortplantingstoxiciteit (punt 3.7); en tevens
h) aspiratietoxiciteit (punt 3.10).
3.8.1.7. De gevarenklassen specifieke doelorgaantoxiciteit bij eenmalig blootstelling is onderverdeeld in:
```

### eu-clp-regulation-1272-2008 p-d34aaf190d36039f52dd5088 (context by lk-d58a4a0d-6b93-4c85-a8d4-5ec852de4f0c)

```text
— specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorieën 1 en 2;
— specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorie 3;
Zie tabel 3.8.1.
Tabel 3.8.1
Categorieën voor specifieke doelorgaantoxiciteit bij eenmalige blootstelling
Categorieën | Criteria
categorie 1 | Stoffen die significante toxiciteit bij mensen hebben veroorzaakt of waarvan op grond van dierproefgegevens kan worden verondersteld dat zij significante toxiciteit bij mensen kunnen veroorzaken bij eenmalige blootstelling. Stoffen worden in categorie 1 voor specifieke doelorgaantoxiciteit bij eenmalige blootstelling ingedeeld op basis van: a) betrouwbare gegevens van goede kwaliteit over gevallen bij mensen of afkomstig van epidemiologische studies; of b) waarnemingen in passende dierproeven waaruit blijkt dat zich, over het algemeen bij lage blootstellingsconcentraties, significante en/of ernstige toxische effecten voordeden die voor de gezondheid van de mens van belang zijn. Hieronder worden richtwaarden voor doses/concentraties gegeven die bij het bepalen van de bewijskracht kunnen worden gebruikt (zie punt 3.8.2.1.9).
categorie 2 | Stoffen waarvan op grond van dierproefgegevens kan worden verondersteld dat zij schadelijk kunnen zijn voor de gezondheid van de mens bij eenmalige blootstelling. Stoffen worden in categorie 2 voor specifieke doelorgaantoxiciteit bij eenmalige blootstelling ingedeeld op basis van waarnemingen in passende dierproeven waaruit blijkt dat zich, over het algemeen bij matige blootstellingsconcentraties, significante toxische effecten voordeden die voor de gezondheid van de mens van belang zijn. Hieronder worden richtwaarden voor doses/concentraties gegeven om de indeling te vergemakkelijken (zie punt 3.8.2.1.9). In uitzonderlijke gevallen kunnen ook gegevens bij de mens worden gebruikt om een stof in categorie 2 in te delen (zie punt 3.8.2.1.6).
categorie 3 | Tijdelijke effecten op doelorganen Deze categorie omvat uitsluitend narcotische werking en irritatie van de luchtwegen. Dit zijn effecten op doelorganen waarbij een stof niet aan de criteria voor indeling in bovenstaande categorie 1 of 2 voldoet. Het betreft schadelijke effecten op menselijke functies die zich gedurende een korte periode na de blootstelling voordoen en waarvan mensen binnen een redelijke termijn kunnen herstellen zonder dat significante structuur- of functieveranderingen optreden. Stoffen worden overeenkomstig punt 3.8.2.2 specifiek voor deze effecten ingedeeld.
Noot: Geprobeerd wordt te bepalen welk doelorgaan primair wordt aangetast en de stof dienovereenkomstig in te delen, bijvoorbeeld als levertoxische of neurotoxische stof. De gegevens worden nauwgezet geëvalueerd en zo mogelijk worden neveneffecten buitengesloten (zo kan een levertoxische stof neveneffecten in het zenuwstelsel of het maagdarmstelsel veroorzaken).
3.8.2. Indelingscriteria voor stoffen
3.8.2.1. Stoffen van de categorieën 1 en 2
3.8.2.1.1. Stoffen worden op basis van de bewijskracht van alle beschikbare gegevens afzonderlijk ingedeeld voor onmiddellijke of vertraagde effecten, waarbij gebruik wordt gemaakt van de mening van deskundigen (zie punt 1.1.1) en van de aanbevolen richtwaarden (zie punt 3.8.2.1.9). Afhankelijk van de aard en de ernst van de waargenomen effecten worden de stoffen vervolgens in categorie 1 of 2 ingedeeld (tabel 3.8.1).
3.8.2.1.2. Vastgesteld wordt langs welke blootstellingsroute(s) de ingedeelde stof schade veroorzaakt (zie punt 3.8.1.5).
3.8.2.1.3. De indeling vindt plaats op basis van de bewijskracht van alle beschikbare gegevens, waarbij gebruik wordt gemaakt van de mening van deskundigen (zie punt 1.1.1) en de onderstaande richtsnoeren.
3.8.2.1.4. Van alle gegevens, waaronder gegevens over incidenten bij mensen, epidemiologische studies en dierproeven, wordt de bewijskracht bepaald (zie punt 1.1.1) om toxische effecten op specifieke doelorganen te onderbouwen die indeling noodzakelijk maken.
3.8.2.1.5. De informatie die voor de evaluatie van de specifieke doelorgaantoxiciteit nodig is, betreft eenmalige blootstelling van mensen, zoals: thuis, op het werk of via het milieu, of is afkomstig van dierproeven. De standaarddierproeven bij ratten of muizen die deze informatie opleveren, zijn acute toxiciteitsstudies die klinische waarnemingen en gedetailleerd macro- en microscopisch onderzoek kunnen omvatten, waarmee de toxische effecten op de doelweefsels/-organen kunnen worden vastgesteld. Bij andere diersoorten uitgevoerde acute toxiciteitsstudies kunnen eveneens relevante informatie opleveren.
3.8.2.1.6. In uitzonderlijke gevallen is het passend bepaalde stoffen waarvoor doelorgaantoxiciteit blijkt uit gegevens bij de mens, op basis van de mening van deskundigen in categorie 2 in te delen:
a) wanneer de bewijskracht van de gegevens bij de mens onvoldoende is voor indeling in categorie 1 en/of
b) op grond van de aard en ernst van de effecten.
```

### eu-clp-regulation-1272-2008 p-50548e0219ee8fc038d705c8 (cited by lk-d58a4a0d-6b93-4c85-a8d4-5ec852de4f0c, lk-d58a4a0e-6b93-4c85-a8d4-5ec852de4f0d)

```text
Bij de indeling wordt geen rekening gehouden met de doses/concentraties bij mensen en de eventueel beschikbare dierproefgegevens moeten consistent zijn met de indeling in categorie 2. Met andere woorden, als tevens dierproefgegevens over de stof beschikbaar zijn die indeling in categorie 1 rechtvaardigen, wordt de stof in categorie 1 ingedeeld.
3.8.2.1.7. Effecten die de indeling in categorie 1 of 2 kunnen ondersteunen
3.8.2.1.7.1. De indeling wordt ondersteund door gegevens die aantonen dat eenmalige blootstelling aan de stof een consistent en identificeerbaar toxisch effect veroorzaakt.
3.8.2.1.7.2. De gegevens over ervaringen/incidenten bij mensen betreffen gewoonlijk uitsluitend meldingen van gezondheidsschade, die veelal geen uitsluitsel geven over de blootstellingsomstandigheden en minder gedetailleerde wetenschappelijke informatie opleveren dan correct uitgevoerde dierproeven.
3.8.2.1.7.3. Gegevens op basis van passende dierproeven kunnen veel meer details verschaffen op grond van klinische waarnemingen en macro- en microscopisch pathologisch onderzoek, waardoor veelal gevaren aan het licht kunnen komen die weliswaar niet levensbedreigend zijn, maar wel functieschade kunnen inhouden. Daarom moet bij de indeling rekening worden gehouden met alle beschikbare gegevens, alsmede met de relevantie voor de gezondheid van de mens, onder meer met de volgende effecten bij mensen en/of dieren:
a) morbiditeit als gevolg van eenmalige blootstelling;
b) significante niet-tijdelijke functieveranderingen in de luchtwegen, het centrale of perifere zenuwstelsel of andere organen of orgaansystemen, waaronder verschijnselen van depressie van het centrale zenuwstelsel en effecten op de zintuigen (zoals gezichtsvermogen, gehoor en reukvermogen);
c) consistente en significante verslechteringen in de klinische biochemische, hematologische of urineparameters;
d) significante orgaanschade die wordt waargenomen bij autopsie en/of bij het daarop volgende microscopisch onderzoek;
e) multifocale of diffuse necrose, fibrose of granuloomvorming in vitale organen met regeneratief vermogen;
f) morfologische veranderingen die mogelijk omkeerbaar zijn maar duidelijk op een uitgesproken orgaanstoornis wijzen;
g) bewijzen voor aanzienlijke celdood (met inbegrip van celdegeneratie en vermindering van het aantal cellen) in vitale organen zonder regeneratief vermogen.
3.8.2.1.8. Effecten die de indeling in categorie 1 of 2 niet kunnen ondersteunen
Erkend wordt dat effecten kunnen worden waargenomen die geen indeling rechtvaardigen. Dergelijke effecten bij mensen en/of dieren zijn onder meer:
a) klinische waarnemingen of kleine veranderingen in lichaamsgewichtstoename of voedsel- of waterverbruik, die enige toxicologische betekenis kunnen hebben maar op zichzelf niet wijzen op „significante” toxiciteit;
b) kleine veranderingen in de klinische biochemische, hematologische of urineparameters en/of tijdelijke effecten, wanneer de toxicologische betekenis van deze veranderingen of effecten twijfelachtig of minimaal is;
c) veranderingen in orgaangewicht zonder bewijzen voor orgaanstoornissen;
d) adaptieve responsen die niet toxicologisch relevant worden geacht;
e) door de stof veroorzaakte soortspecifieke toxiciteitsmechanismen, waarvan met redelijke zekerheid is aangetoond dat zij niet relevant zijn voor de gezondheid van de mens, kunnen indeling niet rechtvaardigen.
3.8.2.1.9. Richtwaarden om indeling op basis van dierproefgegevens in categorie 1 of 2 te vergemakkelijken
```

### eu-clp-regulation-1272-2008 p-18da64ac599057b16c8e5fa2 (cited by lk-d58a4a0d-6b93-4c85-a8d4-5ec852de4f0c, lk-d58a4a0e-6b93-4c85-a8d4-5ec852de4f0d)

```text
3.8.2.1.9.1. Om de beslissing over de indeling van een stof te vergemakkelijken, worden richtwaarden voor doses/concentraties gegeven die kunnen worden gebruikt bij de beoordeling van een dosis/concentratie waarbij significante gezondheidseffecten zijn waargenomen. De belangrijkste reden om dergelijke richtwaarden voor te stellen, is dat alle stoffen in potentie toxisch zijn, en dat er een redelijke dosis/concentratie moet zijn waarboven een zeker toxisch effect wordt erkend.
3.8.2.1.9.2. Wanneer bij dierproeven significante toxische effecten zijn waargenomen die tot indeling van de stof kunnen leiden, levert een vergelijking van de dosis/concentratie waarbij deze effecten zijn opgetreden met de voorgestelde richtwaarden nuttige informatie op die de beslissing over de vraag of de stof moet worden ingedeeld kan vergemakkelijken (omdat de toxische effecten een gevolg zijn van de gevaarlijke eigenschap(pen) en tevens van de dosis/concentratie).
3.8.2.1.9.3. De in tabel 3.8.2 vermelde richtwaarden (C) voor eenmalige blootstelling waarbij een significant niet-letaal toxisch effect is opgetreden, zijn van toepassing op acute toxiciteitstests.
Tabel 3.8.2
Richtwaarden voor eenmalige blootstellinga
| Richtwaarden voor
Blootstellingsroute | Eenheden | categorie 1 | categorie 2 | categorie 3
Oraal (ratten) | mg/kg lichaamsgewicht | C ≤ 300 | 2 000 ≥ C > 300 | Richtwaarden zijn niet van toepassingb
Dermaal (ratten of konijnen) | mg/kg lichaamsgewicht | C ≤ 1 000 | 2 000 ≥ C > 1 000
Inademing gas (ratten) | ppmV/4 uur | C ≤ 2 500 | 20 000 ≥ C > 2 500
Inademing damp (ratten) | mg/l/4 uur | C ≤ 10 | 20 ≥ C > 10
Inademing stofdeeltjes/nevel/rook (ratten) | mg/l/4 uur | C ≤ 1,0 | 5,0 ≥ C > 1,0
Noot:
a) De in tabel 3.8.2 vermelde richtwaarden en bereiken zijn uitsluitend bedoeld als leidraad, dat wil zeggen om te worden gebruikt bij het bepalen van de bewijskracht en om het nemen van een beslissing over de indeling te vergemakkelijken. Zij zijn niet bedoeld als strikte grenswaarden.
b) Er worden geen richtwaarden gegeven voor stoffen die in categorie 3 zijn ingedeeld, omdat deze indeling primair op gegevens over de mens wordt gebaseerd. Indien gegevens over dieren beschikbaar zijn, worden deze betrokken in de bepaling van de bewijskracht.
3.8.2.1.10. Andere overwegingen
3.8.2.1.10.1. Wanneer een stof uitsluitend op grond van gegevens over dieren wordt getypeerd (dit is de normale situatie voor nieuwe stoffen, maar het geldt ook voor veel bestaande stoffen), wordt bij de indeling verwezen naar richtwaarden voor doses/concentraties als een van de elementen die bijdragen tot de bepaling van de bewijskracht.
3.8.2.1.10.2. Wanneer goed onderbouwde gegevens over de mens beschikbaar zijn waaruit specifieke doelorgaantoxiciteit blijkt die met zekerheid kan worden toegeschreven aan een eenmalige blootstelling aan een stof, wordt die stof normaliter ingedeeld. Positieve gegevens over de mens prevaleren, ongeacht de waarschijnlijke dosis, boven gegevens over dieren. Dit betekent dat wanneer een stof niet is ingedeeld omdat de waargenomen specifieke doelorgaantoxiciteit niet relevant of significant voor mensen werd geacht en later gegevens over incidenten bij mensen beschikbaar komen waaruit een specifieke doelorgaantoxiciteit blijkt, de stof wordt ingedeeld.
3.8.2.1.10.3. Een stof die niet op specifieke doelorgaantoxiciteit is getest, wordt, wanneer dit passend is, ingedeeld op grond van gegevens van een gevalideerde structuur-activiteitsrelatie en extrapolatie, op basis van de mening van deskundigen, van een eerder ingedeelde stof met een verwante structuur, gecombineerd met substantiële ondersteuning op grond van de overweging van andere belangrijke factoren, zoals de vorming van gemeenschappelijke belangrijke metabolieten.
3.8.2.1.10.4. De verzadigde dampconcentratie wordt, wanneer dit passend is, als aanvullend element gebruikt om specifieke gezondheids- en veiligheidsmaatregelen te nemen.
```

### eu-clp-regulation-1272-2008 p-985ef429ea8d26c519ce31e7 (context by lk-d58a4a0e-6b93-4c85-a8d4-5ec852de4f0d)

```text
3.8.2.2. Stoffen van categorie 3: Tijdelijke effecten op doelorganen
3.8.2.2.1. Criteria voor irritatie van de luchtwegen
De criteria voor de indeling van stoffen in categorie 3 voor irritatie van de luchtwegen zijn:
a) er wordt rekening gehouden met irriterende effecten op de luchtwegen (die blijken uit lokale roodheid, oedeem, pruritus en/of pijn) die de functie aantasten, met symptomen als hoesten, pijn, verstikking en ademhalingsmoeilijkheden. Deze evaluatie wordt primair op gegevens over de mens gebaseerd.
b) subjectieve waarnemingen bij mensen kunnen worden bevestigd door objectieve metingen van duidelijke irritatie van de luchtwegen (bv. elektrofysiologische respons, ontstekingsbiomarkers in nasale of bronchoalveolaire lavagevloeistof);
c) de bij mensen waargenomen symptomen zijn typerend voor de blootgestelde populatie, en zijn geen geïsoleerde idiosyncratische reactie of respons die zich uitsluitend bij personen met overgevoelige luchtwegen voordoet. Meerduidige meldingen van „irritatie” als zodanig worden buiten beschouwing gelaten, aangezien dit begrip vaak wordt gebruikt voor zeer uiteenlopende zintuiglijke waarnemingen, zoals geur, onaangename smaak, kriebelend gevoel en droogte, waarop de indeling voor irritatie van de luchtwegen geen betrekking heeft;
d) er zijn momenteel geen gevalideerde dierproeven die specifiek betrekking hebben op irritatie van de luchtwegen, maar de toxiciteitstests voor eenmalige en herhaalde inademing kunnen nuttige informatie opleveren. Zo kunnen dierproeven nuttige informatie verschaffen in de zin van klinische symptomen van toxiciteit (dyspneu, rhinitis, enz.) en histopathologie (bij voorbeeld hyperemie, oedeem, minimale ontsteking, verdikte slijmlaag) die omkeerbaar zijn en kunnen samenhangen met de kenmerkende hierboven beschreven klinische symptomen. Dergelijke dierproeven kunnen in aanmerking worden genomen bij het bepalen van de bewijskracht;
e) deze bijzondere indeling vindt alleen plaats wanneer geen ernstigere effecten op organen, waaronder de luchtwegen, zijn waargenomen.
3.8.2.2.2. Citeria voor narcotische werking
De criteria voor de indeling van stoffen in categorie 3 voor narcotische werking zijn:
a) er wordt rekening gehouden met depressie van het centrale zenuwstelsel, met inbegrip van narcotische werking bij mensen zoals slaperigheid, narcose, verminderde waakzaamheid, verlies van reflexen, gebrek aan coördinatie en duizeligheid. Deze effecten kunnen zich ook voordoen als ernstige hoofdpijn of misselijkheid, en kunnen leiden tot een verminderd beoordelingsvermogen, duizeligheid, geïrriteerdheid, vermoeidheid, aantasting van de geheugenfunctie, verminderde waarneming en coördinatie, reactietijd of slaperigheid;
b) De narcotische werking die in dierproeven wordt waargenomen, kan betrekking hebben op lethargie, gebrek aan coördinatie, verlies van de oprichtreflex, en ataxie. Als deze effecten niet van tijdelijke aard zijn, dan worden zij geacht indeling in categorie 1 of 2, specifieke doelorgaantoxiciteit bij eenmalige blootstelling, te ondersteunen.
3.8.3. Indelingscriteria voor mengsels
3.8.3.1. Voor de indeling van mengsels worden dezelfde criteria gebruikt als voor stoffen, of wordt onderstaande procedure gevolgd. Mengsels worden, net als stoffen, ingedeeld voor specifieke doelorgaantoxiciteit bij eenmalige blootstelling.
3.8.3.2. Indeling van mengsels wanneer gegevens over het mengsel als geheel beschikbaar zijn
3.8.3.2.1. Wanneer voor het mengsel betrouwbare, kwalitatief goede gegevens op basis van ervaringen van mensen of passende dierproeven beschikbaar zijn, zoals beschreven in de criteria voor stoffen, wordt het ingedeeld op grond van de bepaling van de bewijskracht van deze gegevens (zie punt 1.1.1.4). Bij de evaluatie van de gegevens over mengsels wordt erop gelet dat de dosis, duur, waarneming of analyse niet zodanig is dat de resultaten niet overtuigend zijn.
3.8.3.3. Indeling van mengsels wanneer geen gegevens over het mengsel als geheel beschikbaar zijn: extrapolatieprincipes
3.8.3.3.1. Wanneer het mengsel zelf niet op specifieke doelorgaantoxiciteit is getest, maar wel voldoende gegevens over de afzonderlijke bestanddelen en over soortgelijke geteste mengsels beschikbaar zijn om de gevaren van het mengsel adequaat te typeren, worden deze gegevens gebruikt overeenkomstig de extrapolatieprincipes in punt 1.1.3.
3.8.3.4. Indeling van mengsels wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
▼M19
```

### eu-clp-regulation-1272-2008 p-6ddde2d322ae7d5e9a70d0ff (context by lk-e69b5b03-7c94-4d96-b9e5-4fd963ef5002)

```text
Voorzorgsmaatregelen i.v.m. opslag
Voorzorgsmaatregelen i.v.m. reactie | P501 | P501
3.10. Aspiratiegevaar
3.10.1. Definities en algemene bepalingen
3.10.1.1. Aan de hand van deze criteria kunnen stoffen of mengsels worden ingedeeld die wegens aspiratietoxiciteit mogelijk een gevaar voor mensen vormen.
3.10.1.2. Onder „aspiratie” wordt verstaan het in de luchtpijp en de onderste luchtwegen binnendringen van vloeibare of vaste stoffen of mengsels, hetzij rechtstreeks via de mond- of neusholte, hetzij indirect door braken.
▼M19
3.10.1.3. Onder „aspiratiegevaar” wordt verstaan ernstige acute effecten, zoals chemische longontsteking, longschade of dood na aspiratie van een stof of mengsel.
▼B
3.10.1.4. De aspiratie begint op het moment van inademing, in de tijd die nodig is om één keer adem te halen, wanneer het veroorzakende materiaal zich in de laryngofaryngale zone bevindt ter hoogte van het punt waar de bovenste luchtwegen op het spijsverteringskanaal aansluiten.
3.10.1.5. Een stof of mengsel kan worden geaspireerd bij braken na opname door de mond. Dit heeft gevolgen voor de etikettering, in het bijzonder wanneer in verband met acute toxiciteit wordt overwogen aan te bevelen na opname door de mond braken op te wekken. Als de stof of het mengsel echter tevens wegens aspiratietoxiciteit een gevaar vormt, wordt de aanbeveling om braken op te wekken gewijzigd.
3.10.1.6. Specifieke overwegingen
3.10.1.6.1. Uit de medische literatuur over chemische aspiratie blijkt dat sommige koolwaterstoffen (aardoliedestillaten) en bepaalde chloorkoolwaterstoffen een aspiratiegevaar voor mensen vormen.
3.10.1.6.2. In de indelingscriteria wordt verwezen naar kinematische viscositeit. Met de volgende formule kan dynamische viscositeit worden omgerekend naar kinematische viscositeit:
[image: image]
▼M2
3.10.1.6.2 bis. Hoewel het binnendringen van vaste stoffen in de luchtwegen onder de definitie van aspiratie in punt 3.10.1.2 valt, geldt de indeling overeenkomstig punt b) in tabel 3.10.1 voor categorie 1 alleen voor vloeibare stoffen en mengsels.
▼B
3.10.1.6.3. Indeling van producten in aerosol- of nevelvorm
Aerosol- en nevelvormen van stoffen of mengsels (producten) worden gewoonlijk gedistribueerd in houders zoals houders onder constante druk en trekker- en pompspuitbussen. Het belangrijkste indelingscriterium voor deze producten vormt de vraag of zich in de mond een vloeibare productmassa kan vormen, die vervolgens kan worden geaspireerd. Als de nevel of de aerosol uit een houder onder druk fijn is, kan zich geen vloeibare massa vormen. Als de houder onder druk het product echter in een stroom vrijgeeft, kan zich wel een vloeibare massa vormen, die vervolgens kan worden geaspireerd. Trekker- en pompspuitbussen produceren gewoonlijk een grove nevel, waardoor zich een vloeibare massa kan vormen, die vervolgens kan worden geaspireerd. Wanneer het pompmechanisme kan worden verwijderd en de inhoud door de mond kan worden opgenomen, dan moet worden overwogen de stof of het mengsel in te delen.
```

### eu-clp-regulation-1272-2008 p-d1cad31b3385f64c2201e3f4 (cited by lk-e69b5b03-7c94-4d96-b9e5-4fd963ef5002)

```text
3.10.2. Indelingscriteria voor stoffen
Tabel 3.10.1
Gevarencategorie voor aspiratietoxiciteit
Categorie | Criteria
Categorie 1 | Stoffen waarvan bekend is dat zij wegens aspiratietoxiciteit een gevaar voor mensen vormen of die als dergelijke stoffen moeten worden beschouwd Een stof wordt ingedeeld in categorie 1: a) op basis van betrouwbare, kwalitatief goede gegevens over mensen; of b) wanneer het een koolwaterstof betreft die bij 40 oC een kinematische viscositeit van 20,5 mm2/s of minder heeft.
Noot:
Stoffen die in categorie 1 worden ingedeeld, zijn onder meer bepaalde koolwaterstoffen, terpentijnolie en pijnolie.
3.10.3. Indelingscriteria voor mengsels
3.10.3.1. Indeling wanneer gegevens over het mengsel als geheel beschikbaar zijn
Een mengsel wordt op basis van betrouwbare gegevens van goede kwaliteit over mensen in categorie 1 ingedeeld.
3.10.3.2. Indeling wanneer geen gegevens over het mengsel als geheel beschikbaar zijn: extrapolatieprincipes
3.10.3.2.1. Wanneer het mengsel zelf niet op aspiratietoxiciteit is getest, maar wel voldoende gegevens over de afzonderlijke bestanddelen en over soortgelijke geteste mengsels beschikbaar zijn om de gevaren van het mengsel adequaat te typeren, worden deze gegevens gebruikt overeenkomstig de extrapolatieprincipes in punt 1.1.3. Wanneer het extrapolatieprincipe voor verdunning wordt toegepast, moet de concentratie van de stof(fen) met aspiratietoxiciteit 10 % of meer zijn.
3.10.3.3. Indeling wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
3.10.3.3.1. Categorie 1
▼M19
3.10.3.3.1.1. De „relevante bestanddelen” van een mengsel zijn de bestanddelen die in concentraties ≥ 1 % aanwezig zijn.
▼M19
3.10.3.3.1.2. Een mengsel wordt ingedeeld in categorie 1 indien de som van de concentraties van ingrediënten van categorie 1 ≥ 10 % en het mengsel een kinematische viscositeit heeft ≤ 20,5 mm2/s, gemeten bij 40 °C.
3.10.3.3.1.3. Mengsels die uiteenvallen in twee of meer afzonderlijke lagen worden in categorie 1 ingedeeld als de som van de concentraties aan stoffen die in categorie 1 zijn ingedeeld in een van die afzonderlijke lagen ≥ 10 %, en die laag bij 40 °C een kinematische viscositeit heeft ≤ 20,5 mm2/s.
▼B
```

### eu-clp-regulation-1272-2008 p-bda660bee7bfbd01c7da1389 (context by lk-e69b5b03-7c94-4d96-b9e5-4fd963ef5002, lk-e69b5b04-7c94-4d96-b9e5-4fd963ef5003)

```text
3.10.4. Voorlichting over de gevaren
3.10.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.10.2 vermelde etiketteringselementen gebruikt.
Tabel 3.10.2.
Etiketteringselementen voor aspiratietoxiciteit
Indeling | categorie 1
GHS-pictogram | [image: image]
Signaalwoord | Gevaarlijk
Gevarenaanduiding | H304: Kan dodelijk zijn als de stof bij inslikken in de luchtwegen terechtkomt
Voorzorgsmaatregelen i.v.m. reactie
Voorzorgsmaatregelen i.v.m. reactie | P301 + P310 P331
Voorzorgsmaatregelen i.v.m. opslag | P405
Voorzorgsmaatregelen i.v.m. reactie | P501
▼M32
3.11. Hormoonontregeling met gevolgen voor de menselijke gezondheid
3.11.1. Definities en algemene bepalingen
3.11.1.1. Definities
Voor de toepassing van punt 3.11 wordt verstaan onder:
a) „hormoonontregelaar”: een stof die of mengsel dat een of meer functies van het endocrien systeem wijzigt en bijgevolg in een intact organisme, zijn nageslacht, populaties of subpopulaties schadelijke effecten veroorzaakt;
b) „hormoonontregeling”: de wijziging van een of meer functies van het endocrien systeem als gevolg van een hormoonontregelaar;
c) „endocriene activiteit”: een interactie met het endocrien systeem die kan leiden tot een reactie van dat systeem, van doelorganen of doelweefsels, en die een stof of mengsel de mogelijkheid geeft een of meer functies van het endocrien systeem te wijzigen;
```

### eu-clp-regulation-1272-2008 p-ad000ee568c187e4a62d2744 (cited by lk-e69b5b04-7c94-4d96-b9e5-4fd963ef5003, lk-e69b5b05-7c94-4d96-b9e5-4fd963ef5004)

```text
d) „schadelijk effect”: een verandering in de morfologie, fysiologie, groei, ontwikkeling, voortplanting of levensduur van een organisme, systeem, populatie of deelpopulatie die leidt tot een functiebeperking, een beperking van het vermogen om bijkomende belasting te compenseren of een grotere gevoeligheid voor andere factoren;
e) „biologisch plausibel verband”: de correlatie tussen een endocriene activiteit en een schadelijk effect, op basis van biologische processen, waarbij het bestaan van deze correlatie aannemelijk is op grond van de bestaande wetenschappelijke kennis.
3.11.1.2. Algemene overwegingen
▼C15
3.11.1.2.1. Stoffen en mengsels die voldoen aan de criteria voor hormoonontregelaars met gevolgen voor de menselijke gezondheid op basis van de in tabel 3.11.1 bedoelde gegevens worden beschouwd als bekende of veronderstelde hormoonontregelaars met gevolgen voor de menselijke gezondheid of als stoffen en mengsels die ervan verdacht worden hormoonontregeling met gevolgen voor de menselijke gezondheid te veroorzaken, tenzij er overtuigend bewijs is dat de schadelijke effecten niet relevant zijn voor de mens.
▼M32
3.11.1.2.2. Gegevens die in aanmerking moeten worden genomen voor de indeling van stoffen overeenkomstig andere delen van deze bijlage, kunnen ook worden gebruikt voor de indeling van stoffen als hormoonontregelaar met gevolgen voor de menselijke gezondheid indien aan de criteria in dit deel is voldaan.
3.11.2. Indelingscriteria voor stoffen
3.11.2.1. Gevarencategorieën
Stoffen worden in een van de twee categorieën voor hormoonontregeling met gevolgen voor de menselijke gezondheid ingedeeld.
Tabel 3.11.1
Gevarencategorieën voor hormoonontregelaars met gevolgen voor de menselijke gezondheid
Categorieën | Criteria
CATEGORIE 1 | Bekende of veronderstelde hormoonontregelaars met gevolgen voor de menselijke gezondheid De indeling in categorie 1 moet grotendeels gestaafd zijn met ten minste een van de volgende soorten gegevens: a) gegevens met betrekking tot mensen; b) gegevens met betrekking tot dieren; c) niet op dieren betrekking hebbende gegevens met een voorspellend vermogen dat gelijkwaardig is aan dat van de in punt a) of b) bedoelde gegevens. Uit deze gegevens moet blijken dat de stof aan alle volgende criteria voldoet: a) endocriene activiteit; b) een schadelijk effect op een intact organisme of zijn nakomelingen of toekomstige generaties; c) een biologisch plausibel verband tussen de endocriene activiteit en het schadelijke effect. Wanneer er echter informatie is die ernstige twijfel doet rijzen omtrent de relevantie van de schadelijke effecten voor de mens, kan indeling in categorie 2 passender zijn.
CATEGORIE 2 | ►C15 Stoffen die ervan verdacht worden hormoonontregeling met gevolgen voor de menselijke gezondheid te veroorzaken ◄ Een stof wordt in categorie 2 ingedeeld indien aan alle volgende criteria wordt voldaan: a) er zijn aanwijzingen voor: i. een endocriene activiteit, en ii. een schadelijk effect op een intact organisme of zijn nakomelingen of toekomstige generaties; b) de in punt a) bedoelde aanwijzingen zijn onvoldoende overtuigend om de stof in categorie 1 in te delen; c) er zijn aanwijzingen voor een biologisch plausibel verband tussen de endocriene activiteit en het schadelijke effect.
Wanneer er overtuigend bewijs is dat de schadelijke effecten niet relevant zijn voor de mens, wordt de stof niet als hormoonontregelaar met gevolgen voor de menselijke gezondheid beschouwd.
3.11.2.2. Indelingsgrondslag
3.11.2.2.1. De indeling vindt plaats aan de hand van de hierboven vermelde criteria en een bepaling van de bewijskracht van elk van de criteria (zie punt 3.11.2.3) en van de bewijskracht van de totale hoeveelheid informatie (zie punt 1.1.1). De indeling als hormoonontregelaar met gevolgen voor de menselijke gezondheid is bedoeld om te worden gebruikt voor stoffen die een met hormonen samenhangend schadelijk effect bij de mens veroorzaken of kunnen veroorzaken.
3.11.2.2.2. Schadelijke effecten die uitsluitend niet-specifieke gevolgen zijn van andere toxische effecten komen niet in aanmerking voor de identificatie van een stof als hormoonontregelaar met gevolgen voor de menselijke gezondheid.
3.11.2.3. Bewijskracht en de mening van deskundigen
```

### eu-clp-regulation-1272-2008 p-24414755f55fe4fb69110694 (cited by lk-e69b5b04-7c94-4d96-b9e5-4fd963ef5003, lk-e69b5b05-7c94-4d96-b9e5-4fd963ef5004, lk-e69b5b06-7c94-4d96-b9e5-4fd963ef5005)

```text
3.11.2.3.1. De indeling als hormoonontregelaar met gevolgen voor de menselijke gezondheid vindt plaats op basis van een bepaling van de totale bewijskracht met behulp van de mening van deskundigen (zie punt 1.1.1). Dit betekent dat alle beschikbare informatie die relevant is voor de vaststelling van hormoonontregeling met gevolgen voor de menselijke gezondheid, naast elkaar wordt gelegd, bijvoorbeeld:
a) in-vivostudies of andere studies (bv. in vitro, in silico) die schadelijke effecten, endocriene activiteit of een biologisch plausibel verband bij mens of dier voorspellen;
b) gegevens over analoge stoffen waarop structuur-activiteitsrelaties (SAR) worden toegepast;
c) een mogelijk daarnaast op te nemen beoordeling van stoffen die chemisch verwant zijn aan de onderzochte stof (groepering, „read-across”), met name wanneer de hoeveelheid informatie over de stof beperkt is;
d) alle aanvullende relevante en aanvaardbare wetenschappelijke gegevens.
3.11.2.3.2. Bij de toepassing van de bepaling van de bewijskracht en de mening van deskundigen worden bij de in punt 3.11.2.3.1 bedoelde beoordeling van de wetenschappelijke gegevens met name alle volgende factoren in aanmerking genomen:
a) zowel positieve als negatieve resultaten;
b) de relevantie van de onderzoeksopzetten voor de beoordeling van de schadelijke effecten en van de endocriene activiteit;
c) de kwaliteit en de consistentie van de gegevens, rekening houdend met het patroon en de samenhang van de resultaten binnen en tussen onderzoeken met een soortgelijke opzet, alsook met betrekking tot verschillende soorten;
d) het onderzoek naar de blootstellingsroute, de toxicokinetiek en het metabolisme;
e) het concept van de limietdosis (limietconcentratie) en de internationale richtsnoeren inzake aanbevolen maximale doses (concentraties) en betreffende de beoordeling van verstorende effecten van excessieve toxiciteit.
3.11.2.3.3. Aan de hand van een bepaling van de bewijskracht wordt het verband tussen de endocriene activiteit en de schadelijke effecten vastgesteld op basis van de biologische plausibiliteit, die wordt bepaald in het licht van de beschikbare wetenschappelijke kennis. Het biologisch plausibele verband hoeft niet te worden aangetoond met stofspecifieke gegevens.
3.11.2.3.4. Met gebruikmaking van een bepaling van de bewijskracht wordt bij de beoordeling van de indeling van de stof als hormoonontregelaar met gevolgen voor de menselijke gezondheid overeenkomstig punt 3.11 rekening gehouden met gegevens die in aanmerking worden genomen voor de indeling van een stof als hormoonontregelaar met gevolgen voor het milieu zoals bedoeld in punt 4.2.
3.11.2.4. Toepassing in de tijd
Uiterlijk vanaf 1 mei 2025 worden stoffen op grond van de criteria van de punten 3.11.2.1 tot en met 3.11.2.3 ingedeeld.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet op grond van de criteria van de punten 3.11.2.1 tot en met 3.11.2.3 te worden ingedeeld.
3.11.3. Indelingscriteria voor mengsels
3.11.3.1. Indeling van mengsels wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
3.11.3.1.1. Een mengsel wordt als hormoonontregelaar met gevolgen voor de menselijke gezondheid ingedeeld als ten minste één bestanddeel als hormoonontregelaar met gevolgen voor de menselijke gezondheid, categorie 1 of 2, is ingedeeld en ten minste in een hoeveelheid van de toepasselijke in tabel 3.11.2 vermelde algemene concentratiegrens voor respectievelijk categorie 1 of categorie 2 in het mengsel aanwezig is.
Tabel 3.11.2.
```

### eu-clp-regulation-1272-2008 p-78eabc3c9c249102542f8d2e (cited by lk-e69b5b05-7c94-4d96-b9e5-4fd963ef5004, lk-e69b5b06-7c94-4d96-b9e5-4fd963ef5005)

```text
Algemene concentratiegrenzen voor als hormoonontregelaar met gevolgen voor de menselijke gezondheid ingedeelde bestanddelen van een mengsel waarbij het mengsel wordt ingedeeld
Bestanddeel ingedeeld als: | Algemene concentratiegrenzen waarbij het mengsel wordt ingedeeld als:
Hormoonontregelaar met gevolgen voor de menselijke gezondheid, categorie 1 | Hormoonontregelaar met gevolgen voor de menselijke gezondheid, categorie 2
Hormoonontregelaar met gevolgen voor de menselijke gezondheid, categorie 1 | ≥ 0,1 %
Hormoonontregelaar met gevolgen voor de menselijke gezondheid, categorie 2 | | ≥ 1 % [Noot 1]
Noot: de concentratiegrenzen in deze tabel zijn van toepassing op vaste stoffen en vloeistoffen (gewichtspercent) alsmede op gassen (volumepercent).
Noot 1: Als een hormoonontregelaar met gevolgen voor de menselijke gezondheid van categorie 2 in een concentratie ≥ 0,1 % in het mengsel aanwezig is, dan moet op aanvraag een veiligheidsinformatieblad voor het mengsel beschikbaar zijn.
3.11.3.2. Indeling van mengsels wanneer gegevens over het mengsel als geheel beschikbaar zijn
3.11.3.2.1. De indeling van mengsels wordt gebaseerd op de beschikbare testgegevens over de afzonderlijke bestanddelen van het mengsel, met gebruikmaking van de concentratiegrenzen voor de bestanddelen die als hormoonontregelaar met gevolgen voor de menselijke gezondheid zijn ingedeeld. Per geval kan worden overwogen testgegevens over het mengsel als geheel voor de indeling te gebruiken wanneer die een hormoonontregeling met gevolgen voor de menselijke gezondheid aantonen die niet uit de beoordeling op basis van de afzonderlijke bestanddelen blijkt. In dergelijke gevallen moet aangetoond zijn dat uit de testresultaten voor het mengsel als geheel een conclusie kan worden getrokken, rekening houdend met de dosis (concentratie) en andere factoren zoals duur, waarnemingen, gevoeligheid en statistische analyses van de testsystemen. Passende documentatie die de indeling onderbouwt, wordt bewaard en op verzoek ter beschikking gesteld om te worden bestudeerd.
3.11.3.3. Indeling van mengsels wanneer geen gegevens over het mengsel als geheel beschikbaar zijn: extrapolatieprincipes
3.11.3.3.1. Wanneer het mengsel zelf niet op hormoonontregeling met gevolgen voor de menselijke gezondheid is getest, maar wel voldoende gegevens over de afzonderlijke bestanddelen en over soortgelijke geteste mengsels beschikbaar zijn (waarvoor punt 3.11.3.2.1 geldt) om de gevaren van het mengsel adequaat te typeren, worden die gegevens gebruikt overeenkomstig de extrapolatiebeginselen in punt 1.1.3.
3.11.3.4. Toepassing in de tijd
Uiterlijk vanaf 1 mei 2026 worden mengsels op grond van de criteria van de punten 3.11.3.1, 3.11.3.2 en 3.11.3.3 ingedeeld.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet op grond van de criteria van de punten 3.11.3.1, 3.11.3.2 en 3.11.3.3 te worden ingedeeld.
3.11.4. Voorlichting over de gevaren
3.11.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse (Hormoonontregeling met gevolgen voor de menselijke gezondheid) voldoen, worden de in tabel 3.11.3 vermelde etiketteringselementen gebruikt.
Tabel 3.11.3
Etiketteringselementen voor hormoonontregeling met gevolgen voor de menselijke gezondheid
Indeling | Categorie 1 | Categorie 2
Symbool/pictogram
```

### eu-clp-regulation-1272-2008 p-278f2f9bc1ffc1fc8aeb3b1c (context by lk-e69b5b06-7c94-4d96-b9e5-4fd963ef5005)

```text
Signaalwoord | Gevaar | Waarschuwing
Gevarenaanduiding | EUH380: Kan hormoonontregeling bij de mens veroorzaken | EUH381: Wordt ervan verdacht hormoonontregeling bij de mens te veroorzaken
Veiligheidsaanbevelingen i.v.m. preventie | P201 P202 P263 P280 | P201 P202 P263 P280
Veiligheidsaanbevelingen i.v.m. reactie | P308 + P313 | P308 + P313
Veiligheidsaanbeveling i.v.m. opslag | P405 | P405
Veiligheidsaanbeveling i.v.m. verwijdering | P501 | P501
3.11.4.2. Toepassing in de tijd voor stoffen
Uiterlijk vanaf 1 mei 2025 worden stoffen overeenkomstig punt 3.11.4.1 geëtiketteerd.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet te worden geëtiketteerd overeenkomstig punt 3.11.4.1.
3.11.4.3. Toepassing in de tijd voor mengsels
Uiterlijk vanaf 1 mei 2026 worden mengsels overeenkomstig punt 3.11.4.1 geëtiketteerd.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet te worden geëtiketteerd overeenkomstig punt 3.11.4.1.
▼M2
4. DEEL 4: MILIEUGEVAREN
4.1. Gevaar voor het aquatisch milieu
4.1.1. Definities en algemene overwegingen
4.1.1.1. Definities
a) Onder „acute aquatische toxiciteit” wordt verstaan de intrinsieke eigenschap van een stof om bij korte aquatische blootstelling schade aan een waterorganisme te berokkenen.
b) Onder „ ►M12 (acuut) gevaar op korte termijn ◄ ” wordt met het oog op de indeling verstaan het gevaar van een stof of mengsel als gevolg van de acute toxiciteit daarvan voor een organisme bij korte aquatische blootstelling aan die stof of dat mengsel.
c) Onder de „beschikbaarheid” van een stof wordt verstaan de mate waarin de stof een oplosbare of afsplitsbare vorm krijgt. Voor metalen is dit de mate waarin het metaalion van de metaalverbinding (M°) zich van de rest van de verbinding (het molecuul) kan losmaken.
```

