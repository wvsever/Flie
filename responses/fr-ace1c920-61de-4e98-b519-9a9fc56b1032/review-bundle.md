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
  "seconds": 8.2,
  "detail": "run by the remote factory executor at 9bf99b99638bd34b0c516b22f36bac8f4c14e6b0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.2,
  "detail": "run by the remote factory executor at 9bf99b99638bd34b0c516b22f36bac8f4c14e6b0"
 }
]
```

## lk-082662d2-51f7-4765-a814-68b95ef6671b

- inputSha256: `89218a4a639c219d767cae57f0eb157e7f8ef0b1de111a4a744833b51d81e839`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-505194058d896456024d8001 (context), eu-reach-regulation-1907-2006/p-ff85c3a65587ea4db3a12783 (cited), eu-reach-regulation-1907-2006/p-0d399027f14eb4d7a658d14f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-082662d2-51f7-4765-a814-68b95ef6671b","kind":"obligation","title":"REACH Article 61(1) — updated alternatives analysis","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ff85c3a65587ea4db3a12783","quote":"Indien uit de geactualiseerde versie van de analyse van de alternatieven blijkt dat er, rekening houdend met de in artikel 60, lid 5, genoemde elementen, een geschikt alternatief beschikbaar is, dient hij een vervangingsplan in, met inbegrip van een tijdschema voor voorgestelde acties van de aanvrager."}],"actor":{"text":"Authorisation holder submitting review information under Article 61(1).","evidenceIds":["e1"]},"action":{"text":"Submit a substitution plan with a timetable for proposed actions.","evidenceIds":["e1"]},"conditions":[{"text":"Updated alternatives analysis identifies a suitable alternative taking Article 60(5) elements into account.","evidenceIds":["e1"]}],"limitations":["Read the other elements of the review submission and the actual authorisation terms.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-0fec11d0-b71b-44ed-9fa3-451a41a0f383

- inputSha256: `33ccb2e1f54c981987c5b33ef6cb02a0709d81024ab639b9b9025eee2a483954`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-dc516afe4f7de7e76e72c52f (context), eu-reach-regulation-1907-2006/p-a550ce8357f434ea2b89d1fb (cited), eu-reach-regulation-1907-2006/p-e2258beaf2a5a00bc8dfed6e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0fec11d0-b71b-44ed-9fa3-451a41a0f383","kind":"obligation","title":"REACH article 7 notification substance information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a550ce8357f434ea2b89d1fb","quote":"de in artikel 20, lid 1, bedoelde registratienummers, indien beschikbaar;"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a550ce8357f434ea2b89d1fb","quote":"de identiteit van de stoffen overeenkomstig de punten 2.1 tot en met 2.3.4. van bijlage VI;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a550ce8357f434ea2b89d1fb","quote":"de indeling en etikettering van de stoffen overeenkomstig de punten 4.1 en 4.2 van bijlage VI;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a550ce8357f434ea2b89d1fb","quote":"een beknopte beschrijving van de vorm(en) van gebruik van de stof in het voorwerp overeenkomstig punt 3.5 van bijlage VI, alsook van de vormen van gebruik van het voorwerp of de voorwerpen;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a550ce8357f434ea2b89d1fb","quote":"de hoeveelheidsklasse van de stof, bijvoorbeeld 1-10 ton, 10-100 ton enz."}],"actor":{"text":"Producer or importer making article 7(4) notification","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Include available registration numbers, substance identity, classification and labelling, brief descriptions of substance and article uses, and quantity band.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Article 7(4) notification; registration numbers if available.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."]}
```

## lk-13a1e8c1-5d4e-4eaf-82b5-474d124d0db4

- inputSha256: `560e54ec258e12ff1fa8d0ad445a0b7fc8f48d08386519325827dcd30aaa05ee`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-ff85c3a65587ea4db3a12783 (context), eu-reach-regulation-1907-2006/p-0d399027f14eb4d7a658d14f (cited), eu-reach-regulation-1907-2006/p-7aadf268c9aef74263538d2a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-13a1e8c1-5d4e-4eaf-82b5-474d124d0db4","kind":"exception","title":"REACH Article 61(5) — authorisation review for river basin environmental objectives","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0d399027f14eb4d7a658d14f","quote":"Indien niet wordt voldaan aan de milieudoelstellingen als bedoeld in artikel 4, lid 1, van Richtlijn 2000/60/EG, kunnen de voor het gebruik van de betrokken stof in het betrokken stroomgebied verleende autorisaties opnieuw worden bezien."}],"actor":{"text":"Authority responsible for reviewing relevant authorisations.","evidenceIds":["e1"]},"action":{"text":"Recognise the possibility of reviewing authorisations for use in the affected river basin where the specified environmental objectives are not met.","evidenceIds":["e1"]},"conditions":[{"text":"Environmental objectives under Directive 2000/60/EC Article 4(1) not met in the relevant context.","evidenceIds":["e1"]}],"limitations":["Review is possible, not automatic revocation; verify actual authorisation decision and competent authority procedure.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-2dbe4c6a-a5a2-4518-8ba8-ce4389a0156f

- inputSha256: `07554ca57a6df3af87779aa2d899641de96d0e474832d6ab80d61a1adbd7fe06`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-ebb6fb022813f85c87bd67d0 (context), eu-reach-regulation-1907-2006/p-55a679abbb92cd7512673e35 (cited), eu-reach-regulation-1907-2006/p-78d4d2b4df4ebddfb46e03bc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2dbe4c6a-a5a2-4518-8ba8-ce4389a0156f","kind":"deadline","title":"REACH Article 58(1)(c)(ii) — latest application date","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-55a679abbb92cd7512673e35","quote":"een datum of data, ten minste 18 maanden vóór de verbodsdatum of -data, waarop aanvragen moeten zijn ontvangen indien de aanvrager de stof wil blijven gebruiken of voor een bepaald gebruik in de handel wil blijven brengen na de verbodsdatum of -data; de voortzetting van het gebruik na de verbodsdatum wordt toegestaan zolang geen besluit over de autorisatieaanvraag is genomen;"}],"actor":{"text":"Applicant wishing to continue a specific Annex XIV use or placing on the market after the sunset date.","evidenceIds":["e1"]},"action":{"text":"Ensure the application is received by the entry-specific latest application date; pending-decision continuation is provided by the provision.","evidenceIds":["e1"]},"conditions":[{"text":"Applicant wishes to continue the relevant activity after the sunset date.","evidenceIds":["e1"]}],"timing":[{"text":"Latest application date specified in the entry, at least 18 months before the sunset date.","evidenceIds":["e1"]}],"limitations":["Check exact entry dates, Article 56 and any derogations. Do not calculate an entry deadline solely by subtracting 18 months.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-4e5672d3-7448-40f4-b32e-bbf161a79925

- inputSha256: `41d33bc4cd755d558bce9245e9133de935e2b6512de469df636cbb71b65e97b9`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-a550ce8357f434ea2b89d1fb (context), eu-reach-regulation-1907-2006/p-e2258beaf2a5a00bc8dfed6e (cited), eu-reach-regulation-1907-2006/p-206f542138676543217eb6a7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4e5672d3-7448-40f4-b32e-bbf161a79925","kind":"deadline","title":"REACH article 7 notification provisions: six months after candidate-list identification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e2258beaf2a5a00bc8dfed6e","quote":"De leden 2, 3 en 4 zijn zes maanden na de identificatie van een stof overeenkomstig artikel 59, lid 1, van toepassing, vanaf 1 juni 2011."}],"actor":{"text":"Actor assessing obligations under REACH Article 7 paragraphs 2–4","evidenceIds":["e1"]},"action":{"text":"Apply paragraphs 2, 3 and 4 six months after identification of a substance under Article 59(1), from 1 June 2011.","evidenceIds":["e1"]},"conditions":[{"text":"Substance identified under Article 59(1); check applicability and exemptions of the operative paragraphs.","evidenceIds":["e1"]}],"timing":[{"text":"Six months after identification; provision applies from 1 June 2011.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."]}
```

## lk-53dce837-c812-466c-861d-a75faf816460

- inputSha256: `1e714202cdb31bd9d5cbe5ddd4d9bda19487f53bc86caf2fd2eda504d70f7a92`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-55a679abbb92cd7512673e35 (context), eu-reach-regulation-1907-2006/p-78d4d2b4df4ebddfb46e03bc (cited), eu-reach-regulation-1907-2006/p-7d95b8eb8cf9320e142e1339 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-53dce837-c812-466c-861d-a75faf816460","kind":"obligation","title":"REACH Article 58(4) — consultation before Annex XIV recommendations","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-78d4d2b4df4ebddfb46e03bc","quote":"Het Agentschap roept alle belanghebbende partijen op binnen drie maanden na de publicatiedatum opmerkingen te maken, in het bijzonder over vormen van gebruik die van de autorisatieplicht moeten worden vrijgesteld."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-78d4d2b4df4ebddfb46e03bc","quote":"Het Agentschap past zijn aanbevelingen aan en houdt daarbij rekening met de ontvangen opmerkingen."}],"actor":{"text":"ECHA; interested parties.","evidenceIds":["e1","e2"]},"action":{"text":"Invite comments, especially on uses proposed for authorisation exemption, and take received comments into account in recommendations.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Published Annex XIV inclusion recommendation.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Three months after publication for comments.","evidenceIds":["e1","e2"]}],"limitations":["Participation is voluntary; a recommendation or request for an exemption does not itself create an exemption.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-5666e66c-706b-45d7-82ca-5ac6c28a4b67

- inputSha256: `0b4b1bd2bf5c3c273b5d1ff9b8e20561b20e856afd47d177e765e2ab7a0862e5`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-b54f15da0b146f2ddaf4a6e4 (context), eu-reach-regulation-1907-2006/p-3ad85fefb1c3a9dacff7dbe9 (cited), eu-reach-regulation-1907-2006/p-56342f228f73ec885eecd3d4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5666e66c-706b-45d7-82ca-5ac6c28a4b67","kind":"deadline","title":"REACH Article 64(5) — applicant notice of intention to comment","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3ad85fefb1c3a9dacff7dbe9","quote":"De aanvrager kan binnen een maand na ontvangst van het ontwerp-advies schriftelijk te kennen geven dat hij opmerkingen wenst te maken."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3ad85fefb1c3a9dacff7dbe9","quote":"Zeven dagen nadat het ontwerp-advies door het Agentschap is verzonden, wordt het geacht te zijn ontvangen."}],"actor":{"text":"Applicant for authorisation receiving draft committee opinions.","evidenceIds":["e1","e2"]},"action":{"text":"May notify ECHA in writing of intention to comment within the specified period; apply the stated deemed-receipt rule.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applicant receives draft opinion and wishes to comment.","evidenceIds":["e1","e2"]}],"timing":[{"text":"One month from receipt; deemed received seven days after ECHA dispatch.","evidenceIds":["e1","e2"]}],"limitations":["Distinguish notice of intention from the two-month deadline for written arguments under Article 64(5). Verify procedural dates and applicable rules.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-605b47c9-f503-461a-97fd-201a07451b6b

- inputSha256: `fc3e98d48da689f41593d73c5b51a9195992965b160a0c152481f20be7175c7f`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-89d047d82c8e0ca7fca7a4e5 (context), eu-reach-regulation-1907-2006/p-731eb63653b70643e82210e3 (cited), eu-reach-regulation-1907-2006/p-1e9e02f89ecdef4512ba067e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-605b47c9-f503-461a-97fd-201a07451b6b","kind":"obligation","title":"REACH Article 71(1) — consultation on draft socioeconomic opinion","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-731eb63653b70643e82210e3","quote":"Het Agentschap publiceert het ontwerp-advies onverwijld op zijn website."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-731eb63653b70643e82210e3","quote":"Het Agentschap roept belanghebbende partijen op uiterlijk binnen 60 dagen na de publicatie van het ontwerp-advies opmerkingen ter zake in te dienen."}],"actor":{"text":"ECHA and interested parties.","evidenceIds":["e1","e2"]},"action":{"text":"Publish draft socioeconomic opinion without delay and invite interested parties to submit comments.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Draft socioeconomic opinion on a proposed restriction.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Comments within 60 days after publication.","evidenceIds":["e1","e2"]}],"limitations":["Participation is voluntary; distinguish this consultation from the Article 69(6) six-month consultation.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-694019ee-f3f5-4db4-bf72-9d0fbad76395

- inputSha256: `b817948aa5a175ef9a3b3be392ea3c718a98d2acc504ede7274fb07a271fff0b`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-4b433aad6f1dd344db8bc976 (context), eu-reach-regulation-1907-2006/p-c36173b0c84fdfb4754a2c3a (cited), eu-reach-regulation-1907-2006/p-71164ad82b3a8196623b6e02 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-694019ee-f3f5-4db4-bf72-9d0fbad76395","kind":"amendment","title":"REACH Article 68(2) — consumer CMR restriction procedure","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c36173b0c84fdfb4754a2c3a","quote":"Voor een stof als zodanig, in een mengsel of in een voorwerp, die aan de criteria voor indeling in de gevarenklassen kankerverwekkendheid, mutageniteit in geslachtscellen of giftig voor de voortplanting, categorie 1A of 1B, voldoet en die door consumenten zou kunnen worden gebruikt, en waarvoor de Commissie beperkingen op het gebruik door consumenten voorstelt, wordt bijlage XVII volgens de in artikel 133, lid 4, bedoelde procedure gewijzigd."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c36173b0c84fdfb4754a2c3a","quote":"De artikelen 69 tot en met 73 zijn niet van toepassing."}],"actor":{"text":"EU institutions considering Commission-proposed consumer-use restrictions.","evidenceIds":["e1","e2"]},"action":{"text":"Amend Annex XVII through Article 133(4) rather than Articles 69–73.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Category 1A or 1B CMR substance capable of consumer use; Commission proposes consumer-use restrictions.","evidenceIds":["e1","e2"]}],"limitations":["Institutional procedure only; the specific prohibition requires an adopted Annex XVII entry.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-6aabf2de-62e8-47d0-9602-ec9d72970693

- inputSha256: `7ddd6107e7c79cad792fab64600231cf1fb36429d21b0aac725500217d7014a2`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-ebb6fb022813f85c87bd67d0 (context), eu-reach-regulation-1907-2006/p-55a679abbb92cd7512673e35 (cited), eu-reach-regulation-1907-2006/p-78d4d2b4df4ebddfb46e03bc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6aabf2de-62e8-47d0-9602-ec9d72970693","kind":"exception","title":"REACH Article 58(2) — use-category authorisation exemptions","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-55a679abbb92cd7512673e35","quote":"Vormen van gebruik of categorieën van gebruik kunnen van de autorisatieplicht worden vrijgesteld, mits het risico naar behoren wordt beheerst op grond van de bestaande specifieke Gemeenschapswetgeving die minimumeisen aan het gebruik van de stof stelt in verband met de bescherming van de gezondheid van de mens of het milieu."}],"actor":{"text":"Authority determining exemptions in Annex XIV; relevant users.","evidenceIds":["e1"]},"action":{"text":"Recognise the possibility of a specified use or use-category exemption where risk is properly controlled under existing specific EU legislation setting minimum use requirements.","evidenceIds":["e1"]},"conditions":[{"text":"Applicable exemption established; statutory risk-control criteria satisfied.","evidenceIds":["e1"]}],"limitations":["An exemption must actually exist for the substance and use; a company cannot self-declare an exemption merely because it considers risk controlled.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-8db92110-014d-4a63-a5d1-121c6bbcf1d2

- inputSha256: `37940d9f76631beb3cb693f8aaecf1416068ea3d1dba055694aa1ae439334e4f`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-7aadf268c9aef74263538d2a (context), eu-reach-regulation-1907-2006/p-77ad007b28753160e3a3c47d (cited), eu-reach-regulation-1907-2006/p-b54f15da0b146f2ddaf4a6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8db92110-014d-4a63-a5d1-121c6bbcf1d2","kind":"financial","title":"REACH Article 62(7) — authorisation application fee","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-77ad007b28753160e3a3c47d","quote":"Bij de indiening van een autorisatieaanvraag wordt de overeenkomstig titel IX vereiste vergoeding betaald."}],"actor":{"text":"Applicant for REACH authorisation.","evidenceIds":["e1"]},"action":{"text":"Pay the fee required under Title IX.","evidenceIds":["e1"]},"conditions":[{"text":"Authorisation application.","evidenceIds":["e1"]}],"timing":[{"text":"At submission.","evidenceIds":["e1"]}],"limitations":["Verify applicable fee regulation and any reductions; no fee amount is inferred.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-a1ea5e5a-e030-4d93-bd48-f9b10da11756

- inputSha256: `d42b48fa5d3449cf682efc5f34f26ad526d901ac97aba2185db1bae596860e7c`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-c36173b0c84fdfb4754a2c3a (context), eu-reach-regulation-1907-2006/p-71164ad82b3a8196623b6e02 (cited), eu-reach-regulation-1907-2006/p-89d047d82c8e0ca7fca7a4e5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a1ea5e5a-e030-4d93-bd48-f9b10da11756","kind":"obligation","title":"REACH Article 69(6) — restriction proposal public consultation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-71164ad82b3a8196623b6e02","quote":"Het Agentschap roept alle belanghebbende partijen op binnen zes maanden na de publicatiedatum individueel of gezamenlijk:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-71164ad82b3a8196623b6e02","quote":"opmerkingen over de dossiers en de voorgestelde beperkingen te maken;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-71164ad82b3a8196623b6e02","quote":"een sociaaleconomische analyse van de voorgestelde beperkingen, of informatie die daartoe kan bijdragen, in te dienen, waarbij de voor- en nadelen van de voorgestelde beperkingen worden onderzocht."}],"actor":{"text":"ECHA and interested parties.","evidenceIds":["e1","e2","e3"]},"action":{"text":"ECHA invites comments and socioeconomic analysis or contributing information on proposed restrictions; interested parties may participate individually or jointly.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Publication of Annex XV restriction dossier under Article 69(6).","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Six months from publication.","evidenceIds":["e1","e2","e3"]}],"limitations":["Consultation participation is voluntary for stakeholders, not a duty to submit comments; verify the live dossier deadline and Annex XVI requirements.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-ac8fc3dd-40f7-4968-bf3d-de59a23dca34

- inputSha256: `25b38c1187509b3f3e1021eaf1208cb8580a6cc52fecb86125b5fbea087d9c79`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-731eb63653b70643e82210e3 (context), eu-reach-regulation-1907-2006/p-1e9e02f89ecdef4512ba067e (cited), eu-reach-regulation-1907-2006/p-eadd4aa1332cf9a1cfea63be (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ac8fc3dd-40f7-4968-bf3d-de59a23dca34","kind":"obligation","title":"REACH Article 72(2) — publication of restriction committee opinions","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-1e9e02f89ecdef4512ba067e","quote":"Onverminderd de artikelen 118 en 119, publiceert het Agentschap de adviezen van de twee comités onverwijld op zijn website."}],"actor":{"text":"ECHA.","evidenceIds":["e1"]},"action":{"text":"Publish the two committee opinions on its website without delay.","evidenceIds":["e1"]},"conditions":[{"text":"Opinions on proposed restrictions under Article 72.","evidenceIds":["e1"]}],"timing":[{"text":"Without delay.","evidenceIds":["e1"]}],"limitations":["Subject to Articles 118 and 119. A committee opinion is not an enacted restriction.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-adfc5ce6-39c3-4f4a-b2d0-41fb6f343caa

- inputSha256: `137308662bc4cc213538e43696fb7c5c64f00a86aa25eee05df2bd9a65048114`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-382cce195b617c718d20cb53 (context), eu-reach-regulation-1907-2006/p-7582e3a5f0b19f479ab1267d (cited), eu-reach-regulation-1907-2006/p-dc516afe4f7de7e76e72c52f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-adfc5ce6-39c3-4f4a-b2d0-41fb6f343caa","kind":"obligation","title":"REACH article 6(3) polymer monomer registration","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7582e3a5f0b19f479ab1267d","quote":"De fabrikant of importeur van een polymeer dient voor de monomeren of andere stoffen die nog niet zijn geregistreerd door een actor hogerop in de toeleveringsketen, een registratie bij het Agentschap in indien aan beide onderstaande voorwaarden is voldaan:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7582e3a5f0b19f479ab1267d","quote":"het polymeer bestaat uit minimaal 2 gewichtsprocent (g/g) van die monomeren of andere stoffen in de vorm van monomeereenheden en chemisch gebonden stoffen;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7582e3a5f0b19f479ab1267d","quote":"de totale hoeveelheid van die monomeren of andere stoffen bedraagt 1 ton of meer per jaar."}],"actor":{"text":"Manufacturer or importer of a polymer","evidenceIds":["e1","e2","e3"]},"action":{"text":"Register monomers or other substances not already registered by an upstream actor if both polymer composition and annual quantity thresholds are met.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Both composition and annual quantity conditions apply.","evidenceIds":["e1","e2","e3"]}],"exceptions":[{"text":"Already registered by an upstream supply-chain actor.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"At least 2% w/w in the specified bound forms and at least 1 tonne per year total.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."]}
```

## lk-af83f418-f702-4997-aafc-c80296939273

- inputSha256: `3b580c210252cfb6636dc53af0fca31052a862738c01ba229cbb67de067f4195`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-1e9e02f89ecdef4512ba067e (context), eu-reach-regulation-1907-2006/p-eadd4aa1332cf9a1cfea63be (cited), eu-reach-regulation-1907-2006/p-b330e3fc8b536748e79bb14e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-af83f418-f702-4997-aafc-c80296939273","kind":"obligation","title":"REACH Article 73(1) — draft amendment of Annex XVII","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-eadd4aa1332cf9a1cfea63be","quote":"Indien aan de voorwaarden van artikel 68 is voldaan, stelt de Commissie binnen drie maanden na ontvangst van het advies van het Comité sociaaleconomische analyse, of, indien dit eerder is, na het verstrijken van de krachtens artikel 71 gestelde termijn indien dat comité geen advies uitbrengt, een ontwerp tot wijziging van bijlage XVII op."}],"actor":{"text":"European Commission.","evidenceIds":["e1"]},"action":{"text":"Prepare a draft amendment to Annex XVII when Article 68 conditions are satisfied.","evidenceIds":["e1"]},"conditions":[{"text":"Article 68 conditions satisfied; socioeconomic committee opinion received or relevant deadline expires without opinion.","evidenceIds":["e1"]}],"timing":[{"text":"Three months from receipt of opinion or earlier expiry of Article 71 deadline if no opinion is issued.","evidenceIds":["e1"]}],"limitations":["Draft preparation is not the date a restriction takes effect; verify final adoption and applicability provisions.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-b2533fc5-e086-49cd-b105-735b3bdadad2

- inputSha256: `d0e7e9ec5b83262f419042fc983c0b564af0ed807ebf468106b3b5b175399ed5`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-d6899fbd0d2b54babf7c5249 (context), eu-reach-regulation-1907-2006/p-50ecdb0854653eb80b1f3c37 (cited), eu-reach-regulation-1907-2006/p-679f25e0ae7f18c4aec2bc9d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b2533fc5-e086-49cd-b105-735b3bdadad2","kind":"financial","title":"REACH Article 53(2) — equal sharing of testing costs","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-50ecdb0854653eb80b1f3c37","quote":"Indien een registrant of downstreamgebruiker een proef namens anderen uitvoert, zullen zij de kosten van het onderzoek gelijkelijk delen."}],"actor":{"text":"Registrants or downstream users involved in Article 53 testing.","evidenceIds":["e1"]},"action":{"text":"Share study costs equally where one registrant or downstream user performs the test on behalf of the others.","evidenceIds":["e1"]},"conditions":[{"text":"Test performed on behalf of others in Article 53 context.","evidenceIds":["e1"]}],"limitations":["Do not generalise this allocation to every REACH data-sharing arrangement; Article 27 has distinct rules.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-c207724c-e913-4a14-9a58-8b10aa016c1b

- inputSha256: `d2c9ef50170929834e38d8844725dff7ea8b2f799c42784ec2424c0bd3dcab5b`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-d6899fbd0d2b54babf7c5249 (context), eu-reach-regulation-1907-2006/p-50ecdb0854653eb80b1f3c37 (cited), eu-reach-regulation-1907-2006/p-679f25e0ae7f18c4aec2bc9d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c207724c-e913-4a14-9a58-8b10aa016c1b","kind":"obligation","title":"REACH Article 53(3) — supply full study report to other participants","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-50ecdb0854653eb80b1f3c37","quote":"In het in lid 1 bedoelde geval verstrekt de registrant of downstreamgebruiker die de proef uitvoert een kopie van het volledige onderzoeksverslag aan alle andere betrokkenen."}],"actor":{"text":"Registrant or downstream user conducting the test under Article 53(1).","evidenceIds":["e1"]},"action":{"text":"Provide a copy of the full study report to all other affected parties.","evidenceIds":["e1"]},"conditions":[{"text":"Test under Article 53(1).","evidenceIds":["e1"]}],"limitations":["Distinguish full study report from a study summary; check lawful handling of sensitive information.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-c321bc18-2650-4b12-a765-843469ec16af

- inputSha256: `9a2fe810051c7b061a3585dc6821512d2d2277790df25902714670b3163714ce`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-0d399027f14eb4d7a658d14f (context), eu-reach-regulation-1907-2006/p-7aadf268c9aef74263538d2a (cited), eu-reach-regulation-1907-2006/p-77ad007b28753160e3a3c47d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c321bc18-2650-4b12-a765-843469ec16af","kind":"obligation","title":"REACH Article 62(4)(e) — authorisation alternatives analysis","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7aadf268c9aef74263538d2a","quote":"Een autorisatieaanvraag bevat de volgende informatie:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7aadf268c9aef74263538d2a","quote":"een analyse van de alternatieven waarin de risico's van die alternatieven en de technische en economische haalbaarheid van vervanging worden beoordeeld, met inbegrip, waar passend, van informatie over alle relevante door de aanvrager uitgevoerde onderzoeks- en ontwikkelingsactiviteiten;"}],"actor":{"text":"Applicant for REACH authorisation.","evidenceIds":["e1","e2"]},"action":{"text":"Include an alternatives analysis assessing risks and technical and economic substitution feasibility, with relevant applicant research and development information where appropriate.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Authorisation application under Article 62.","evidenceIds":["e1","e2"]}],"limitations":["Other application elements are required; do not infer that this analysis alone is a complete application.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-db16c406-b087-43e5-adc1-15f4ebc0a3b2

- inputSha256: `5de62f4a40cd2ff45ab925faa9fc6722eb47d46c0e1e32c4c55a0c21b4c1a24c`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-7fe55389d1d51e7658e7c662 (context), eu-reach-regulation-1907-2006/p-9be3363dd05755b17675254b (cited), eu-reach-regulation-1907-2006/p-17fc624d2181093bdd0ed8bf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-db16c406-b087-43e5-adc1-15f4ebc0a3b2","kind":"exception","title":"REACH Article 56(3) — scientific research and development authorisation exception","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9be3363dd05755b17675254b","quote":"De leden 1 en 2 zijn niet van toepassing op het gebruik van stoffen bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9be3363dd05755b17675254b","quote":"In bijlage XIV wordt bepaald of de leden 1 en 2 van toepassing zijn op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximumhoeveelheid gespecificeerd."}],"actor":{"text":"Manufacturer, importer or downstream user engaged in qualifying research and development.","evidenceIds":["e1","e2"]},"action":{"text":"Recognise the scientific research and development exception to Article 56(1) and (2); check Annex XIV for product and process oriented research and development applicability and exempt maximum quantity.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Qualifying scientific research and development, or relevant Annex XIV product and process oriented research and development provision.","evidenceIds":["e1","e2"]}],"limitations":["Verify Article 3 definitions and substance-specific Annex XIV entry. Not a general research exemption from REACH.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-e1bf7998-c8a5-4f34-9b3b-bdf10e67f48a

- inputSha256: `45ded3756f3925186f2daf74d29500b95f93d07fd4eb99256107abfb74a95fc0`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-757e5bb6dc1bc47834d23ac2 (context), eu-reach-regulation-1907-2006/p-ca896f643821b06ad81ecec0 (cited), eu-reach-regulation-1907-2006/p-91e5cef4d109f63002c1d6f7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e1bf7998-c8a5-4f34-9b3b-bdf10e67f48a","kind":"obligation","title":"REACH Article 60(4) — socioeconomic authorisation conditions","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ca896f643821b06ad81ecec0","quote":"Indien krachtens lid 2 geen autorisatie kan worden verleend, of in geval van in lid 3 bedoelde stoffen, kan een autorisatie alleen worden verleend wanneer wordt aangetoond dat de sociaaleconomische voordelen zwaarder wegen dan het risico voor de gezondheid van de mens of voor het milieu van het gebruik van de stof en er geen geschikte alternatieve stoffen of technieken zijn."}],"actor":{"text":"European Commission; applicant seeking authorisation through Article 60(4).","evidenceIds":["e1"]},"action":{"text":"Grant authorisation through this route only where socioeconomic benefits outweigh the relevant risk and no suitable alternative substances or technologies exist.","evidenceIds":["e1"]},"conditions":[{"text":"Article 60(2) authorisation unavailable or substance covered by Article 60(3); both statutory criteria demonstrated.","evidenceIds":["e1"]}],"limitations":["Read Article 60 in full, including consideration of committee opinions and alternatives; no entitlement to authorisation is established by this proposition.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-e1ce87d8-bba8-4a80-9ba7-4a7806732f56

- inputSha256: `42517de73bbc1bc90c3b5d12168ce6838c79d303aa6c1e2970dc2a8702861795`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-dc516afe4f7de7e76e72c52f (context), eu-reach-regulation-1907-2006/p-a550ce8357f434ea2b89d1fb (cited), eu-reach-regulation-1907-2006/p-e2258beaf2a5a00bc8dfed6e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e1ce87d8-bba8-4a80-9ba7-4a7806732f56","kind":"obligation","title":"REACH article 7 notification producer identity","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a550ce8357f434ea2b89d1fb","quote":"de identiteit en de contactgegevens van de producent of importeur overeenkomstig punt 1 van bijlage VI, met uitzondering van hun eigen gebruikslocaties;"}],"actor":{"text":"Producer or importer providing Article 7(4) notification","evidenceIds":["e1"]},"action":{"text":"Provide identity and contact details according to Annex VI point 1, excluding own sites of use.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."]}
```

## lk-f8e17962-7ca9-4c3f-bb15-5c0ca45193f0

- inputSha256: `5824ae770454b4add53bf463619af28eeaed0f976fa12a879c90fa70154c0007`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-7aadf268c9aef74263538d2a (context), eu-reach-regulation-1907-2006/p-77ad007b28753160e3a3c47d (cited), eu-reach-regulation-1907-2006/p-b54f15da0b146f2ddaf4a6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f8e17962-7ca9-4c3f-bb15-5c0ca45193f0","kind":"obligation","title":"REACH Article 62(4)(f) — initial authorisation substitution plan","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-77ad007b28753160e3a3c47d","quote":"indien uit de onder e) bedoelde analyse blijkt dat er, rekening houdend met de in artikel 60, lid 5, genoemde elementen, geschikte alternatieven beschikbaar zijn, dient hij een vervangingsplan in, met inbegrip van een tijdschema voor voorgestelde acties van de aanvrager."}],"actor":{"text":"Applicant for REACH authorisation.","evidenceIds":["e1"]},"action":{"text":"Submit a substitution plan with a timetable of proposed actions.","evidenceIds":["e1"]},"conditions":[{"text":"Article 62(4)(e) analysis indicates suitable alternatives taking Article 60(5) elements into account.","evidenceIds":["e1"]}],"limitations":["Distinct from substitution plans submitted for authorisation review under Article 61.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-f9d028f2-4c91-4fa7-8fa4-b663de68b217

- inputSha256: `419c5c746435896d9c32e5f426d5b939eb5d32b7e81e79ef8c6a0ddd837d605c`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-7582e3a5f0b19f479ab1267d (context), eu-reach-regulation-1907-2006/p-dc516afe4f7de7e76e72c52f (cited), eu-reach-regulation-1907-2006/p-a550ce8357f434ea2b89d1fb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f9d028f2-4c91-4fa7-8fa4-b663de68b217","kind":"exception","title":"REACH article 7(3): exclusion of exposure","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-dc516afe4f7de7e76e72c52f","quote":"Lid 2 is niet van toepassing wanneer de producent of importeur blootstelling van de mens of het milieu bij normale of redelijkerwijs te voorziene gebruiksomstandigheden, inclusief verwijdering, kan uitsluiten. In dat geval verstrekt de producent of importeur de afnemer van het voorwerp passende instructies."}],"actor":{"text":"Producer or importer of articles.","evidenceIds":["e1"]},"action":{"text":"Article 7(2) does not apply when exposure of humans or environment can be excluded in normal or reasonably foreseeable use including disposal; provide appropriate instructions to the recipient.","evidenceIds":["e1"]},"conditions":[{"text":"Exposure can be excluded including disposal.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Check the current consolidated REACH text and precise supply-chain role, six-month notification timing and prior-registration exemption. No executable rule."]}
```

## lk-fe5de2fd-d6a6-4643-9823-e0b7619cc69e

- inputSha256: `98e42f9621e8da483845774310c92803f83498f5aa5f33ad50706f9e107d1ea2`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-382cce195b617c718d20cb53 (context), eu-reach-regulation-1907-2006/p-7582e3a5f0b19f479ab1267d (cited), eu-reach-regulation-1907-2006/p-dc516afe4f7de7e76e72c52f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fe5de2fd-d6a6-4643-9823-e0b7619cc69e","kind":"obligation","title":"REACH article 6: registration fee","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7582e3a5f0b19f479ab1267d","quote":"Bij de indiening van een registratie wordt de overeenkomstig titel IX vereiste vergoeding betaald."}],"actor":{"text":"Registrant submitting a registration under article 6.","evidenceIds":["e1"]},"action":{"text":"Pay the fee required under Title IX when submitting a registration.","evidenceIds":["e1"]},"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","REACH roles, exemptions, prior registration for the use, and current consolidated wording require separate review. Do not treat all construction users as producers or importers."]}
```

## lk-ff1f649d-8bda-40eb-b1d5-13277a4bb7d5

- inputSha256: `f8c73fbf60d95fdf125fc47f6ad65ee0340ece930b4fba44ef1e0456c0759bd4`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-78d4d2b4df4ebddfb46e03bc (context), eu-reach-regulation-1907-2006/p-7d95b8eb8cf9320e142e1339 (cited), eu-reach-regulation-1907-2006/p-757e5bb6dc1bc47834d23ac2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ff1f649d-8bda-40eb-b1d5-13277a4bb7d5","kind":"obligation","title":"REACH Article 59(4) — consultation on SVHC identification dossier","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7d95b8eb8cf9320e142e1339","quote":"Het Agentschap plaatst op haar website een bericht dat voor een stof een dossier overeenkomstig bijlage XV is opgesteld."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7d95b8eb8cf9320e142e1339","quote":"Het Agentschap nodigt alle belanghebbende partijen uit om binnen een vastgestelde termijn hun opmerkingen aan het Agentschap te doen toekomen."}],"actor":{"text":"ECHA.","evidenceIds":["e1","e2"]},"action":{"text":"Publish notice of an Annex XV dossier and invite interested parties to submit comments within the established period.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Annex XV dossier prepared for Article 59 identification.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Period established for the consultation.","evidenceIds":["e1","e2"]}],"limitations":["Do not conflate stakeholder comment period with the separate 60-day period in Article 59(5). A dossier notice is not itself Candidate List inclusion.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-505194058d896456024d8001 (context by lk-082662d2-51f7-4765-a814-68b95ef6671b)

```text
de persoon of personen aan wie de autorisatie wordt verleend;
b)
de identiteit van de stoffen;
c)
de vormen van gebruik waarvoor de autorisatie wordt verleend;
d)
eventuele aan de autorisatie verbonden voorwaarden;
e)
de herbeoordelingstermijn;
f)
een eventuele toezichtregeling.
10.
Niettegenstaande de eventuele voorwaarden van een autorisatie zorgt de houder van de autorisatie ervoor dat de blootstelling tot het laagste technisch en praktisch haalbare niveau wordt beperkt.
```

### eu-reach-regulation-1907-2006 p-ff85c3a65587ea4db3a12783 (cited by lk-082662d2-51f7-4765-a814-68b95ef6671b, lk-13a1e8c1-5d4e-4eaf-82b5-474d124d0db4)

```text
Artikel 61
Herbeoordeling van autorisaties
1.
Overeenkomstig artikel 60 verleende autorisaties worden als geldig beschouwd totdat de Commissie in het kader van een herbeoordeling besluit om een autorisatie te wijzigen of in te trekken, mits de houder van de autorisatie binnen 18 maanden voor het verstrijken van de herbeoordelingstermijn een herbeoordelingsverslag indient. Behoudens de tweede, derde en vierde alinea, kan de houder van een autorisatie, in plaats van voor de nieuwe aanvraag alle elementen van de oorspronkelijke aanvraag opnieuw in te dienen, uitsluitend het nummer van de huidige autorisatie vermelden.
De houder van een overeenkomstig artikel 60 verleende autorisatie dient een geactualiseerde versie van de analyse van de alternatieven, zoals bedoeld in artikel 62, lid 4, onder e), met inbegrip, waar passend, van informatie over alle relevante door de aanvrager uitgevoerde onderzoeks- en ontwikkelingsactiviteiten, en een eventueel krachtens artikel 62, lid 4, onder f), voorgelegd vervangingsplan in. Indien uit de geactualiseerde versie van de analyse van de alternatieven blijkt dat er, rekening houdend met de in artikel 60, lid 5, genoemde elementen, een geschikt alternatief beschikbaar is, dient hij een vervangingsplan in, met inbegrip van een tijdschema voor voorgestelde acties van de aanvrager. Indien de houder niet kan aantonen dat het risico afdoende wordt beheerst, dient hij eveneens bijgewerkte versies in van de sociaaleconomische analyse in de oorspronkelijke aanvraag.
Indien hij dan wel kan aantonen dat het risico afdoende wordt beheerst, dient hij een bijgewerkte versie van het chemischeveiligheidsrapport in.
Indien andere elementen van de oorspronkelijke aanvraag zijn gewijzigd, dient hij eveneens bijgewerkte versies van die elementen in.
Wanneer geactualiseerde informatie overeenkomstig dit lid wordt ingediend, wordt een besluit tot wijziging of intrekking van de autorisatie in de context van de herbeoordeling genomen overeenkomstig de procedure van artikel 64, die mutatis mutandis zal worden toegepast.
2.
Autorisaties kunnen op elk moment opnieuw worden beoordeeld indien:
a)
de omstandigheden van de oorspronkelijke autorisatie zodanig zijn gewijzigd dat het risico voor de gezondheid van de mens of voor het milieu, of de sociaaleconomische gevolgen zijn veranderd; of
b)
nieuwe informatie over mogelijke vervangingsmiddelen beschikbaar komt.
De Commissie stelt een redelijke uiterste termijn vast waarbinnen de houder of houders van de autorisatie nadere informatie kunnen verstrekken die voor de herbeoordeling nodig is en zij deelt mee wanneer zij overeenkomstig artikel 64 een besluit zal nemen.
3.
Bij de herbeoordeling kan de Commissie, indien de omstandigheden zijn gewijzigd en met inachtneming van het evenredigheidsbeginsel, de autorisatie wijzigen of de autorisatie met onmiddellijke ingang intrekken indien deze onder de gewijzigde omstandigheden niet zou zijn verleend of indien er geschikte alternatieven overeenkomstig artikel 60, lid 5, beschikbaar komen. In het laatstgenoemde geval verlangt de Commissie van de houder van de autorisatie dat hij een vervangingsplan indient ingeval een dergelijk plan nog niet was ingediend als onderdeel van zijn aanvraag of actualisering.
In gevallen waarin een ernstig en direct risico voor de gezondheid van de mens of voor het milieu bestaat, kan de Commissie de autorisatie hangende de herbeoordeling schorsen, met inachtneming van het evenredigheidsbeginsel.
4.
Indien niet wordt voldaan aan een milieukwaliteitsnorm als bedoeld in Richtlijn 96/61/EG, kunnen de voor het gebruik van de betrokken stof verleende autorisaties opnieuw worden bezien.
```

### eu-reach-regulation-1907-2006 p-0d399027f14eb4d7a658d14f (cited by lk-082662d2-51f7-4765-a814-68b95ef6671b, lk-13a1e8c1-5d4e-4eaf-82b5-474d124d0db4, lk-c321bc18-2650-4b12-a765-843469ec16af)

```text
5.
Indien niet wordt voldaan aan de milieudoelstellingen als bedoeld in artikel 4, lid 1, van Richtlijn 2000/60/EG, kunnen de voor het gebruik van de betrokken stof in het betrokken stroomgebied verleende autorisaties opnieuw worden bezien.
6.
Indien een bepaald gebruik van een stof vervolgens overeenkomstig Verordening nr. 850/2004 van het Europees Parlement en de Raad van 29 april 2004 betreffende persistente organische verontreinigende stoffen ( 26 ) wordt verboden of anderszins beperkt, trekt de Commissie de autorisatie voor dat gebruik in.
```

### eu-reach-regulation-1907-2006 p-dc516afe4f7de7e76e72c52f (cited by lk-0fec11d0-b71b-44ed-9fa3-451a41a0f383, lk-adfc5ce6-39c3-4f4a-b2d0-41fb6f343caa, lk-e1ce87d8-bba8-4a80-9ba7-4a7806732f56, lk-f9d028f2-4c91-4fa7-8fa4-b663de68b217, lk-fe5de2fd-d6a6-4643-9823-e0b7619cc69e)

```text
Artikel 7
Registratie en mededeling van stoffen in voorwerpen
1.
De producent of importeur van voorwerpen dient voor elke in die voorwerpen opgenomen stof een registratie bij het Agentschap in indien aan alle onderstaande voorwaarden is voldaan:
a)
de stof is in hoeveelheden van in totaal meer dan 1 ton per jaar per producent of importeur in die voorwerpen aanwezig;
b)
de stof is bedoeld om bij normale of redelijkerwijs te voorziene gebruiksomstandigheden vrij te komen.
Bij de indiening van een registratie wordt de overeenkomstig titel IX vereiste vergoeding betaald.
2.
Een producent of importeur van voorwerpen dient overeenkomstig lid 4 van dit artikel aan het Agentschap informatie te doen toekomen indien een stof voldoet aan de criteria van artikel 57 en wordt geïdentificeerd overeenkomstig artikel 59, lid 1, en indien aan alle onderstaande voorwaarden is voldaan:
a)
de stof is in hoeveelheden van in totaal meer dan 1 ton per jaar per producent of importeur in die voorwerpen aanwezig;
b)
de stof is in een concentratie van meer dan 0,1 gewichtsprocent (g/g) in die voorwerpen aanwezig.
3.
Lid 2 is niet van toepassing wanneer de producent of importeur blootstelling van de mens of het milieu bij normale of redelijkerwijs te voorziene gebruiksomstandigheden, inclusief verwijdering, kan uitsluiten. In dat geval verstrekt de producent of importeur de afnemer van het voorwerp passende instructies.
4.
De volgende informatie wordt meegedeeld:
a)
```

### eu-reach-regulation-1907-2006 p-a550ce8357f434ea2b89d1fb (cited by lk-0fec11d0-b71b-44ed-9fa3-451a41a0f383, lk-4e5672d3-7448-40f4-b32e-bbf161a79925, lk-e1ce87d8-bba8-4a80-9ba7-4a7806732f56, lk-f9d028f2-4c91-4fa7-8fa4-b663de68b217)

```text
de identiteit en de contactgegevens van de producent of importeur overeenkomstig punt 1 van bijlage VI, met uitzondering van hun eigen gebruikslocaties;
b)
de in artikel 20, lid 1, bedoelde registratienummers, indien beschikbaar;
c)
de identiteit van de stoffen overeenkomstig de punten 2.1 tot en met 2.3.4. van bijlage VI;
d)
de indeling en etikettering van de stoffen overeenkomstig de punten 4.1 en 4.2 van bijlage VI;
e)
een beknopte beschrijving van de vorm(en) van gebruik van de stof in het voorwerp overeenkomstig punt 3.5 van bijlage VI, alsook van de vormen van gebruik van het voorwerp of de voorwerpen;
f)
de hoeveelheidsklasse van de stof, bijvoorbeeld 1-10 ton, 10-100 ton enz.
5.
Het Agentschap kan besluiten dat de producent of importeur van voorwerpen wordt verplicht voor elke in die voorwerpen opgenomen stof een registratie overeenkomstig deze titel in te dienen indien aan alle onderstaande voorwaarden is voldaan:
a)
de stof is in hoeveelheden van in totaal meer dan 1 ton per jaar per producent of importeur in die voorwerpen aanwezig;
b)
het Agentschap heeft redenen om te vermoeden dat:
i)
de stof vrijkomt uit de voorwerpen; en
ii)
```

### eu-reach-regulation-1907-2006 p-e2258beaf2a5a00bc8dfed6e (cited by lk-0fec11d0-b71b-44ed-9fa3-451a41a0f383, lk-4e5672d3-7448-40f4-b32e-bbf161a79925, lk-e1ce87d8-bba8-4a80-9ba7-4a7806732f56)

```text
het vrijkomen van de stof uit de voorwerpen een gevaar vormt voor de gezondheid van de mens of voor het milieu;
c)
de stof valt niet onder lid 1.
Bij de indiening van een registratie wordt de overeenkomstig titel IX vereiste vergoeding betaald.
6.
De leden 1 tot en met 5 zijn niet van toepassing op stoffen die reeds voor dat gebruik zijn geregistreerd.
7.
De leden 2, 3 en 4 zijn zes maanden na de identificatie van een stof overeenkomstig artikel 59, lid 1, van toepassing, vanaf 1 juni 2011.
8.
Maatregelen ter uitvoering van de leden 1 tot en met 7, worden vastgesteld volgens de in artikel 133, lid 3, bedoelde procedure.
```

### eu-reach-regulation-1907-2006 p-7aadf268c9aef74263538d2a (cited by lk-13a1e8c1-5d4e-4eaf-82b5-474d124d0db4, lk-8db92110-014d-4a63-a5d1-121c6bbcf1d2, lk-c321bc18-2650-4b12-a765-843469ec16af, lk-f8e17962-7ca9-4c3f-bb15-5c0ca45193f0)

```text
Artikel 62
Autorisatieaanvragen
1.
Autorisaties worden bij het Agentschap aangevraagd.
2.
Autorisaties kunnen worden aangevraagd door de fabrikant(en), importeur(s) en/of downstreamgebruiker(s) van de stof. Aanvragen kunnen door een of meer personen worden ingediend.
3.
Aanvragen kunnen worden ingediend voor een of meer stoffen waarop de definitie voor groep van stoffen in punt 1.5 van bijlage XI van toepassing is en voor een of meer vormen van gebruik. Aanvragen kunnen worden ingediend voor eigen gebruik van de aanvrager en/of voor gebruik waarvoor hij voornemens is de stof in de handel te brengen.
4.
Een autorisatieaanvraag bevat de volgende informatie:
a)
de identiteit van de stoffen, overeenkomstig punt 2 van bijlage VI;
b)
de naam en de contactgegevens van de persoon of personen die de aanvraag indienen;
c)
een verzoek om verlening van een autorisatie, met vermelding van de vormen van gebruik waarvoor de autorisatie wordt aangevraagd, die in voorkomend geval het gebruik van de stof in ►M3 mengsels ◄ en/of de opname van de stof in voorwerpen omvatten;
d)
een chemischeveiligheidsrapport overeenkomstig bijlage I waarin de risico's voor de gezondheid van de mens en/of voor het milieu van het gebruik van de stoffen als gevolg van de in bijlage XIV vermelde intrinsieke eigenschappen aan de orde komen, tenzij dit verslag reeds ten behoeve van de registratie is ingediend;
e)
een analyse van de alternatieven waarin de risico's van die alternatieven en de technische en economische haalbaarheid van vervanging worden beoordeeld, met inbegrip, waar passend, van informatie over alle relevante door de aanvrager uitgevoerde onderzoeks- en ontwikkelingsactiviteiten;
```

### eu-reach-regulation-1907-2006 p-ebb6fb022813f85c87bd67d0 (context by lk-2dbe4c6a-a5a2-4518-8ba8-ce4389a0156f, lk-6aabf2de-62e8-47d0-9602-ec9d72970693)

```text
Artikel 57
Stoffen die in bijlage XIV kunnen worden opgenomen
De volgende stoffen kunnen volgens de procedure van artikel 58 in bijlage XIV worden opgenomen:
▼M3
a)
stoffen die voldoen aan de criteria voor indeling in de gevarenklasse kankerverwekkendheid van categorie 1A of 1B overeenkomstig afdeling 3.6, van bijlage I bij Verordening (EG) nr. 1272/2008;
b)
stoffen die voldoen aan de criteria voor indeling in de gevarenklasse mutageniteit in geslachtscellen van categorie 1A of 1B overeenkomstig afdeling 3.5, van bijlage I bij Verordening (EG) nr. 1272/2008;
c)
stoffen die voldoen aan de criteria voor indeling in de gevarenklasse voortplantingstoxiciteit categorie 1A of 1B, schadelijke effecten voor de seksuele functie, de vruchtbaarheid of de ontwikkeling, overeenkomstig afdeling 3.7, van bijlage I bij Verordening (EG) nr. 1272/2008;
▼C1
d)
stoffen die volgens de criteria van bijlage XIII persistent, bioaccumulerend en toxisch zijn;
e)
stoffen die volgens de criteria van bijlage XIII zeer persistent en zeer bioaccumulerend zijn;
f)
stoffen, zoals die welke hormoonontregelende eigenschappen hebben of die welke persistente, bioaccumulerende en toxische eigenschappen of zeer persistente en zeer bioaccumulerende eigenschappen hebben, die niet aan de criteria onder d) en e) voldoen, ten aanzien waarvan wetenschappelijke aanwijzingen worden gevonden voor waarschijnlijke ernstige gevolgen voor de gezondheid van de mens of voor het milieu die even zorgwekkend zijn als die van de stoffen die onder a) tot en met e) zijn vermeld en die per afzonderlijk geval volgens de procedure van artikel 59 worden vastgesteld.
```

### eu-reach-regulation-1907-2006 p-55a679abbb92cd7512673e35 (cited by lk-2dbe4c6a-a5a2-4518-8ba8-ce4389a0156f, lk-53dce837-c812-466c-861d-a75faf816460, lk-6aabf2de-62e8-47d0-9602-ec9d72970693)

```text
Artikel 58
Opname van stoffen in bijlage XIV
1.
Wanneer wordt besloten stoffen als bedoeld in artikel 57 in bijlage XIV op te nemen, wordt dat besluit volgens de in artikel 133, lid 4, bedoelde procedure genomen. In het besluit worden van elke stof de volgende gegevens vermeld:
a)
de identiteit van de stof overeenkomstig punt 2 van bijlage VI;
b)
de in artikel 57 bedoelde intrinsieke eigenschap of eigenschappen van de stof;
c)
overgangsregelingen:
i)
de datum of data vanaf wanneer het in de handel brengen en het gebruik van de stof verboden is, tenzij daarvoor een autorisatie is verleend, hierna „de verbodsdatum” genoemd, waarvoor, naargelang het geval, rekening moet worden gehouden met de voor dat gebruik omschreven productiecyclus;
ii)
een datum of data, ten minste 18 maanden vóór de verbodsdatum of -data, waarop aanvragen moeten zijn ontvangen indien de aanvrager de stof wil blijven gebruiken of voor een bepaald gebruik in de handel wil blijven brengen na de verbodsdatum of -data; de voortzetting van het gebruik na de verbodsdatum wordt toegestaan zolang geen besluit over de autorisatieaanvraag is genomen;
d)
in voorkomend geval, herbeoordelingstermijnen voor bepaalde vormen van gebruik;
e)
eventueel van de autorisatieplicht vrijgestelde vormen van gebruik of categorieën van gebruik, en de eventuele voorwaarden voor die vrijstellingen.
2.
Vormen van gebruik of categorieën van gebruik kunnen van de autorisatieplicht worden vrijgesteld, mits het risico naar behoren wordt beheerst op grond van de bestaande specifieke Gemeenschapswetgeving die minimumeisen aan het gebruik van de stof stelt in verband met de bescherming van de gezondheid van de mens of het milieu. Bij de vaststelling van die vrijstellingen wordt in het bijzonder rekening gehouden met de evenredigheid van het risico voor de gezondheid van de mens en voor het milieu met de aard van de stof, bijvoorbeeld wanneer het risico verandert naargelang de fysische vorm.
```

### eu-reach-regulation-1907-2006 p-78d4d2b4df4ebddfb46e03bc (cited by lk-2dbe4c6a-a5a2-4518-8ba8-ce4389a0156f, lk-53dce837-c812-466c-861d-a75faf816460, lk-6aabf2de-62e8-47d0-9602-ec9d72970693, lk-ff1f649d-8bda-40eb-b1d5-13277a4bb7d5)

```text
3.
Voordat een besluit wordt genomen over de opname van stoffen in bijlage XIV, doet het Agentschap, met inachtneming van het advies van het Comité lidstaten, aanbevelingen voor stoffen die met voorrang moeten worden opgenomen, waarbij voor elke stof de in lid 1 genoemde gegevens worden vermeld. Normaliter wordt voorrang gegeven aan stoffen met:
a)
PBT- of zPzB-eigenschappen; of
b)
sterk verspreid gebruik; of
c)
grote hoeveelheden.
Bij de vaststelling van het aantal stoffen dat in bijlage XIV wordt opgenomen en de in lid 1 vermelde data wordt ook rekening gehouden met de capaciteit van het Agentschap om de aanvragen binnen de gestelde termijn te behandelen. Het Agentschap doet zijn eerste aanbeveling inzake stoffen die met voorrang in bijlage XIV moeten worden opgenomen, uiterlijk op 1 juni 2009. Het Agentschap doet ten minste om de twee jaar verdere aanbevelingen om additionele stoffen in bijlage XIV op te nemen.
4.
Alvorens zijn aanbevelingen aan de Commissie te zenden, publiceert het Agentschap die op zijn website, onder duidelijke vermelding van de publicatiedatum en met inachtneming van de artikelen 118 en 119 inzake toegang tot informatie. Het Agentschap roept alle belanghebbende partijen op binnen drie maanden na de publicatiedatum opmerkingen te maken, in het bijzonder over vormen van gebruik die van de autorisatieplicht moeten worden vrijgesteld.
Het Agentschap past zijn aanbevelingen aan en houdt daarbij rekening met de ontvangen opmerkingen.
5.
Behoudens lid 6 worden, nadat een stof in bijlage XIV is opgenomen, aan die stof geen nieuwe beperkingen gesteld volgens de procedure van titel VIII die betrekking heeft op de risico's voor de gezondheid van de mens of voor het milieu waarmee het gebruik van de stof als zodanig, in een ►M3 mengsel ◄ of in een voorwerp gepaard gaat, als gevolg van de in bijlage XIV vermelde intrinsieke eigenschappen.
6.
Nadat een stof in bijlage XIV is opgenomen, kunnen aan die stof nieuwe beperkingen worden gesteld volgens de procedure van titel VIII betreffende de risico's voor de gezondheid van de mens of voor het milieu als gevolg van de aanwezigheid van die stof in een voorwerp of voorwerpen.
7.
Stoffen waarvan elk gebruik krachtens titel VIII of krachtens andere Gemeenschapswetgeving verboden is, worden niet in bijlage XIV opgenomen of worden daaruit geschrapt.
8.
Stoffen die op grond van nieuwe informatie niet meer voldoen aan de criteria van artikel 57, worden uit bijlage XIV geschrapt volgens de in artikel 133, lid 4 bedoelde procedure.
```

### eu-reach-regulation-1907-2006 p-206f542138676543217eb6a7 (context by lk-4e5672d3-7448-40f4-b32e-bbf161a79925)

```text
Artikel 8
Enige vertegenwoordiger van een buiten de Gemeenschap gevestigde fabrikant
1.
Een buiten de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die een stof als zodanig dan wel in ►M3 mengsels ◄ of in voorwerpen vervaardigt, een ►M3 mengsel ◄ formuleert of een voorwerp vervaardigt dat in de Gemeenschap wordt ingevoerd, kan met wederzijdse instemming een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon aanwijzen om als zijn enige vertegenwoordiger de verplichtingen voor importeurs overeenkomstig deze titel te vervullen.
2.
De vertegenwoordiger voldoet tevens aan alle andere verplichtingen voor importeurs overeenkomstig deze verordening. Hij moet daarom voldoende kennis hebben van de praktische hantering van stoffen en van de informatie over die stoffen en hij moet, onverminderd artikel 36, actuele informatie beschikbaar houden over de ingevoerde hoeveelheden en de afnemers aan wie stoffen zijn verkocht, alsmede over de verstrekking van de recentste versie van het veiligheidsinformatieblad bedoeld in artikel 31.
3.
Indien overeenkomstig de leden 1 en 2, een vertegenwoordiger wordt aangewezen, stelt de buiten de Gemeenschap gevestigde fabrikant de importeurs in dezelfde toeleveringsketen daarvan op de hoogte. Deze importeurs worden voor de toepassing van deze verordening als downstreamgebruikers beschouwd.
```

### eu-reach-regulation-1907-2006 p-7d95b8eb8cf9320e142e1339 (cited by lk-53dce837-c812-466c-861d-a75faf816460, lk-ff1f649d-8bda-40eb-b1d5-13277a4bb7d5)

```text
Artikel 59
Vaststelling van de in artikel 57 bedoelde stoffen
1.
De procedure van de leden 2 tot en met 10 van dit artikel wordt toegepast voor de vaststelling van stoffen die aan de criteria van artikel 57 voldoen en voor de opstelling van een lijst van stoffen die in aanmerking komen om uiteindelijk in bijlage XIV te worden opgenomen. Het Agentschap vermeldt op deze lijst de stoffen die volgens artikel 83, lid 3, onder e), deel uitmaken van zijn werkprogramma.
2.
De Commissie kan het Agentschap verzoeken een dossier overeenkomstig de desbetreffende punten van bijlage XV op te stellen voor stoffen die naar haar oordeel aan de criteria van artikel 57 voldoen. ►M3 Het dossier kan, indien opportuun, beperkt blijven tot een verwijzing naar een vermelding in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008. ◄ Het Agentschap stelt dit dossier ter beschikking van de lidstaten.
3.
Elke lidstaat kan een dossier overeenkomstig bijlage XV opstellen voor stoffen die naar zijn oordeel aan de criteria van artikel 57 voldoen en dat dossier naar het Agentschap zenden. ►M3 Het dossier kan, indien opportuun, beperkt blijven tot een verwijzing naar een vermelding in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008. ◄ Het Agentschap stelt dit dossier binnen 30 dagen na ontvangst ter beschikking van de overige lidstaten.
4.
Het Agentschap plaatst op haar website een bericht dat voor een stof een dossier overeenkomstig bijlage XV is opgesteld. Het Agentschap nodigt alle belanghebbende partijen uit om binnen een vastgestelde termijn hun opmerkingen aan het Agentschap te doen toekomen.
5.
De overige lidstaten of het Agentschap kunnen binnen 60 dagen na de verspreiding opmerkingen over de identificatie van de stof met betrekking tot de criteria van artikel 57 in het dossier aan het Agentschap doen toekomen.
6.
Indien het Agentschap geen opmerkingen ontvangt of maakt, neemt het de stof in de in lid 1 bedoelde lijst op. Het Agentschap kan die stof opnemen in zijn aanbevelingen, als bedoeld in artikel 58, lid 3.
7.
Wanneer opmerkingen worden ontvangen of gemaakt, legt het Agentschap het dossier binnen 15 dagen na het verstrijken van de in lid 5 bedoelde termijn van 60 dagen aan het Comité lidstaten voor.
8.
Indien het Comité lidstaten binnen 30 dagen na de voorlegging met eenparigheid van stemmen overeenstemming bereikt over de identificatie, neemt het Agentschap de stof in de in lid 1 bedoelde lijst op. Het Agentschap kan die stof opnemen in zijn aanbevelingen, als bedoeld in artikel 58, lid 3.
9.
Indien het Comité lidstaten geen overeenstemming met eenparigheid van stemmen bereikt, stelt de Commissie binnen drie maanden na ontvangst van het advies van het Comité lidstaten een ontwerp-voorstel op over de identificatie van de stof. Het uiteindelijke besluit over de identificatie van de stof wordt genomen volgens de in artikel 133, lid 3, bedoelde procedure.
```

### eu-reach-regulation-1907-2006 p-b54f15da0b146f2ddaf4a6e4 (context by lk-5666e66c-706b-45d7-82ca-5ac6c28a4b67, lk-8db92110-014d-4a63-a5d1-121c6bbcf1d2, lk-f8e17962-7ca9-4c3f-bb15-5c0ca45193f0)

```text
Artikel 63
Latere autorisatieaanvragen
1.
Indien een aanvraag voor een bepaald gebruik van een stof is ingediend, kan een latere aanvrager verwijzen naar de toepasselijke delen van de eerdere aanvraag die overeenkomstig artikel 62, lid 4, onder d), e) en f), en lid 5, onder a), is ingediend, mits de latere aanvrager van de eerdere aanvrager de toestemming heeft gekregen om naar deze delen van de aanvraag te verwijzen.
2.
Indien een aanvraag voor een bepaald gebruik van een stof is verleend, kan een latere aanvrager via een door de eerdere aanvrager verleende verklaring van toegang verwijzen naar de toepasselijke delen van de eerdere aanvraag die overeenkomstig artikel 62, lid 4, onder d), e) en f), en lid 5, onder a), is ingediend, mits de latere aanvrager van de houder van de autorisatie de toestemming heeft gekregen om naar deze delen van de aanvraag te verwijzen.
3.
Alvorens te verwijzen naar een eerdere aanvraag overeenkomstig de leden 1 en 2 actualiseert de latere aanvrager zo nodig de informatie van de oorspronkelijke aanvraag.
```

### eu-reach-regulation-1907-2006 p-3ad85fefb1c3a9dacff7dbe9 (cited by lk-5666e66c-706b-45d7-82ca-5ac6c28a4b67)

```text
Artikel 64
Procedure voor besluiten over autorisaties
1.
Het Agentschap bevestigt de ontvangstdatum van de aanvraag. Het Comité risicobeoordeling en het Comité sociaaleconomische analyse van het Agentschap brengen binnen tien maanden na de ontvangstdatum van de aanvraag hun ontwerp-adviezen uit.
2.
Het Agentschap stelt, met inachtneming van de artikelen 118 en 119 inzake toegang tot informatie, op zijn website algemene informatie beschikbaar over het gebruik waarvoor aanvragen zijn ontvangen en over herbeoordelingen van autorisaties, en vermeldt daarbij de uiterste termijn waarbinnen belanghebbende derden informatie over alternatieve stoffen of technieken kunnen indienen.
3.
Bij de opstelling van hun adviezen controleren de in lid 1 genoemde comités eerst of de aanvraag alle in artikel 62 vermelde informatie bevat die voor de bevoegdheid van het comité van belang is. Zo nodig richten de comités in onderling overleg een gezamenlijk verzoek aan de aanvrager om nadere informatie om de aanvraag in overeenstemming te brengen met de eisen van artikel 62. Het Comité sociaaleconomische analyse kan, indien het dat noodzakelijk acht, de aanvrager ertoe verplichten dan wel een derde verzoeken binnen de gestelde termijn aanvullende informatie over mogelijke alternatieve stoffen of technologieën in te dienen. Elk comité houdt tevens rekening met informatie die door derden is verstrekt.
4.
De ontwerp-adviezen omvatten de volgende elementen:
a)
Comité risicobeoordeling: een beoordeling van het risico voor de gezondheid van de mens en/of voor het milieu van de in de aanvraag beschreven vormen van gebruik van de stof, met inbegrip van de geschiktheid en de doeltreffendheid van de risicobeheersmaatregelen, en, indien relevant, een beoordeling van de risico's die aan de mogelijke alternatieven verbonden zijn;
b)
Comité sociaaleconomische analyse: een beoordeling van de sociaaleconomische factoren, alsmede van de beschikbaarheid, geschiktheid en technische haalbaarheid van alternatieven, in verband met de in de aanvraag beschreven vormen van gebruik van de stof, indien de aanvraag overeenkomstig artikel 62 wordt ingediend, en van de bijdragen van elke derde partij, conform lid 2 van dit artikel.
5.
Het Agentschap zendt deze ontwerp-adviezen naar de aanvrager voordat de in lid 1 vermelde uiterste termijn is verstreken. De aanvrager kan binnen een maand na ontvangst van het ontwerp-advies schriftelijk te kennen geven dat hij opmerkingen wenst te maken. Zeven dagen nadat het ontwerp-advies door het Agentschap is verzonden, wordt het geacht te zijn ontvangen.
Indien de aanvrager geen opmerkingen wenst te maken, zendt het Agentschap binnen 15 dagen na het verstrijken van de termijn waarbinnen de aanvrager opmerkingen kan maken of binnen 15 dagen na ontvangst van de mededeling dat de aanvrager geen opmerkingen wenst te maken, de adviezen naar de Commissie, de lidstaten en de aanvrager.
Indien de aanvrager opmerkingen wenst te maken, stuurt hij binnen twee maanden na ontvangst van het ontwerp-advies zijn schriftelijke argumentatie naar het Agentschap. Binnen twee maanden na ontvangst van de schriftelijke argumentatie nemen de comités de opmerkingen in overweging en stellen zij hun definitieve adviezen vast, waarbij zij, indien dit passend is, rekening houden met de argumentatie. Binnen een termijn van nog eens 15 dagen zendt het Agentschap de adviezen, waaraan het de schriftelijke argumentatie als aanhangsel toevoegt, naar de Commissie, de lidstaten en de aanvrager.
6.
Het Agentschap bepaalt overeenkomstig de artikelen 118 en 119 welke delen van zijn adviezen en van eventuele bijbehorende aanhangsels op zijn website openbaar worden gemaakt.
```

### eu-reach-regulation-1907-2006 p-56342f228f73ec885eecd3d4 (context by lk-5666e66c-706b-45d7-82ca-5ac6c28a4b67)

```text
7.
In de gevallen waarop artikel 63, lid 1, betrekking heeft, behandelt het Agentschap de aanvragen gezamenlijk, mits de uiterste termijnen voor de eerste aanvraag kunnen worden gehaald.
8.
De Commissie stelt binnen drie maanden na ontvangst van de adviezen van het Agentschap een ontwerp-besluit betreffende de autorisatie op. Het uiteindelijke besluit tot verlening of weigering van de autorisatie wordt vastgesteld volgens de in artikel 133, lid 3, bedoelde procedure.
9.
Samenvattingen van de besluiten van de Commissie, met vermelding van het nummer van de autorisatie en de gronden voor het besluit, in het bijzonder wanneer er geschikte alternatieven bestaan, worden in het Publicatieblad van de Europese Unie bekendgemaakt en worden voor het publiek beschikbaar gesteld in een databank die het Agentschap opzet en bijhoudt.
10.
In de gevallen waarop artikel 63, lid 2, betrekking heeft, wordt de in lid 1 van dit artikel bedoelde uiterste termijn tot vijf maanden bekort.
HOOFDSTUK 3
Autorisaties in de toeleveringsketen
```

### eu-reach-regulation-1907-2006 p-89d047d82c8e0ca7fca7a4e5 (context by lk-605b47c9-f503-461a-97fd-201a07451b6b, lk-a1ea5e5a-e030-4d93-bd48-f9b10da11756)

```text
Artikel 70
Advies van het Agentschap: Comité risicobeoordeling
Binnen negen maanden na de in artikel 69, lid 6, bedoelde publicatiedatum brengt het Comité risicobeoordeling op grond van zijn beoordeling van de relevante delen van het dossier advies uit over de vraag of de voorgestelde beperkingen geschikt zijn om het risico voor de gezondheid van de mens en/of voor het milieu terug te dringen. In dit advies wordt rekening gehouden met het dossier van de lidstaat of met het dossier dat op verzoek van de Commissie door het Agentschap is samengesteld, en met de opmerkingen van de belanghebbende partijen, als bedoeld in artikel 69, lid 6, onder a).
```

### eu-reach-regulation-1907-2006 p-731eb63653b70643e82210e3 (cited by lk-605b47c9-f503-461a-97fd-201a07451b6b, lk-ac8fc3dd-40f7-4968-bf3d-de59a23dca34)

```text
Artikel 71
Advies van het Agentschap: Comité sociaaleconomische analyse
1.
Binnen twaalf maanden na de in artikel 69, lid 6, bedoelde publicatiedatum brengt het Comité sociaaleconomische analyse op grond van zijn beoordeling van de toepasselijke delen van het dossier en de sociaaleconomische gevolgen advies uit over de voorgestelde beperkingen. Het stelt een ontwerp-advies op over de voorgestelde beperkingen en de sociaaleconomische gevolgen ervan, waarbij rekening wordt gehouden met de eventuele analysen en informatie als bedoeld in artikel 69, lid 6, onder b). Het Agentschap publiceert het ontwerp-advies onverwijld op zijn website. Het Agentschap roept belanghebbende partijen op uiterlijk binnen 60 dagen na de publicatie van het ontwerp-advies opmerkingen ter zake in te dienen.
2.
Het Comité sociaaleconomische analyse keurt onverwijld zijn advies goed, waarbij het, indien passend, rekening houdt met de nadere opmerkingen die binnen de gestelde termijn zijn ontvangen. In dit advies wordt rekening gehouden met de overeenkomstig artikel 69, lid 6, onder b), en lid 1 van dit artikel ingediende opmerkingen en sociaaleconomische analysen van belanghebbende partijen.
3.
Wanneer het advies van het Comité risicobeoordeling aanzienlijk afwijkt van de voorgestelde beperkingen, kan het Agentschap de termijn voor het advies van het Comité sociaaleconomische analyse met maximaal 90 dagen verlengen.
```

### eu-reach-regulation-1907-2006 p-1e9e02f89ecdef4512ba067e (cited by lk-605b47c9-f503-461a-97fd-201a07451b6b, lk-ac8fc3dd-40f7-4968-bf3d-de59a23dca34, lk-af83f418-f702-4997-aafc-c80296939273)

```text
Artikel 72
Voorlegging van een advies aan de Commissie
1.
Het Agentschap dient de adviezen van het Comité risicobeoordeling en het Comité sociaaleconomische analyse over de voorgestelde beperkingen voor stoffen als zodanig of in ►M3 mengsels ◄ of voorwerpen onverwijld bij de Commissie in. Indien een of beide comités niet binnen de in artikel 70 en artikel 71, lid 1, gestelde termijn advies uitbrengen, stelt het Agentschap de Commissie daarvan op de hoogte, met vermelding van de redenen.
2.
Onverminderd de artikelen 118 en 119, publiceert het Agentschap de adviezen van de twee comités onverwijld op zijn website.
3.
Het Agentschap verstrekt de Commissie en/of een lidstaat op verzoek alle documenten en bewijzen die het heeft ontvangen of overwogen.
```

### eu-reach-regulation-1907-2006 p-4b433aad6f1dd344db8bc976 (context by lk-694019ee-f3f5-4db4-bf72-9d0fbad76395)

```text
Artikel 67
Algemene bepalingen
1.
Een stof als zodanig of in een ►M3 mengsel ◄ of voorwerp waarvoor in bijlage XVII een beperking is opgenomen, mag niet worden vervaardigd, in de handel worden gebracht of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan. Dit geldt niet voor de vervaardiging, het in de handel brengen en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling. In bijlage XVII wordt bepaald wanneer de beperking niet van toepassing is op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximumhoeveelheid gespecificeerd.
2.
Lid 1 is niet van toepassing op het gebruik van stoffen in cosmetische producten, als gedefinieerd in Richtlijn 76/768/EEG, wat betreft beperkingen die betrekking hebben op de risico's voor de gezondheid van de mens binnen het toepassingsgebied van die richtlijn.
3.
Tot 1 juni 2013 kan een lidstaat bestaande en strengere met bijlage XVII verband houdende beperkingen van de vervaardiging, het in de handel brengen en het gebruik van een stof handhaven, mits van die beperkingen kennis is gegeven overeenkomstig het Verdrag. De Commissie stelt een overzicht van deze beperkingen op publiceert dit uiterlijk op 1 juni 2009.
HOOFDSTUK 2
Procedure voor beperkingen
```

### eu-reach-regulation-1907-2006 p-c36173b0c84fdfb4754a2c3a (cited by lk-694019ee-f3f5-4db4-bf72-9d0fbad76395, lk-a1ea5e5a-e030-4d93-bd48-f9b10da11756)

```text
Artikel 68
Invoering van nieuwe beperkingen en wijziging van bestaande beperkingen
1.
Wanneer aan de vervaardiging, het gebruik of het in de handel brengen van stoffen een onaanvaardbaar risico voor de gezondheid van de mens of voor het milieu is verbonden dat een aanpak op Gemeenschapsniveau vereist, wordt bijlage XVII volgens de in artikel 133, lid 4, bedoelde procedure zodanig gewijzigd dat aan de vervaardiging, het gebruik of het in de handel brengen van de stoffen, als zodanig of in ►M3 mengsels ◄ of voorwerpen, nieuwe beperkingen worden gesteld of bestaande beperkingen van die bijlage worden gewijzigd volgens de procedure van de artikelen 69 tot en met 73. Voor een dergelijk besluit wordt rekening gehouden met het sociaaleconomische effect van de beperking, met inbegrip van de beschikbaarheid van alternatieven.
De eerste alinea is niet van toepassing op het gebruik van een stof als locatiegebonden geïsoleerd tussenproduct.
▼M3
2.
Voor een stof als zodanig, in een mengsel of in een voorwerp, die aan de criteria voor indeling in de gevarenklassen kankerverwekkendheid, mutageniteit in geslachtscellen of giftig voor de voortplanting, categorie 1A of 1B, voldoet en die door consumenten zou kunnen worden gebruikt, en waarvoor de Commissie beperkingen op het gebruik door consumenten voorstelt, wordt bijlage XVII volgens de in artikel 133, lid 4, bedoelde procedure gewijzigd. De artikelen 69 tot en met 73 zijn niet van toepassing.
▼C1
```

### eu-reach-regulation-1907-2006 p-71164ad82b3a8196623b6e02 (cited by lk-694019ee-f3f5-4db4-bf72-9d0fbad76395, lk-a1ea5e5a-e030-4d93-bd48-f9b10da11756)

```text
Artikel 69
Opstelling van een voorstel
1.
Indien de Commissie van oordeel is dat de vervaardiging, het in de handel brengen of het gebruik van een stof als zodanig of in een ►M3 mengsel ◄ of voorwerp een risico voor de gezondheid van de mens of voor het milieu met zich meebrengt dat niet afdoende wordt beheerst en moet worden aangepakt, verzoekt zij het Agentschap een dossier samen te stellen overeenkomstig de voorschriften van bijlage XV.
2.
Na de in artikel 58, lid 1, onder c), i), bedoelde datum voor een stof die in bijlage XIV is opgenomen, beoordeelt het Agentschap of het gebruik van deze stof in voorwerpen een niet afdoende beheerst risico voor de gezondheid van de mens of voor het milieu met zich meebrengt. Indien het Agentschap van oordeel is dat het risico niet afdoende wordt beheerst, stelt het een dossier samen overeenkomstig de voorschriften van bijlage XV.
3.
Indien uit dat dossier blijkt dat het risico aanvaardbaar is en er derhalve, naast de eventueel reeds genomen maatregelen, maatregelen op Gemeenschapsniveau nodig zijn, stelt het Agentschap binnen twaalf maanden na ontvangst van het verzoek van de Commissie in de zin van lid 1 beperkingen voor teneinde de procedure voor beperkingen op gang te brengen.
4.
Indien een lidstaat van oordeel is dat de vervaardiging, het in de handel brengen of het gebruik van een stof als zodanig of in een ►M3 mengsel ◄ of voorwerp een risico voor de gezondheid van de mens of voor het milieu met zich meebrengt dat niet afdoende wordt beheerst en moet worden aangepakt, deelt hij het Agentschap mee voornemens te zijn een dossier samen te stellen overeenkomstig de voorschriften van de desbetreffende punten van bijlage XV. Indien de stof niet voorkomt in de door het Agentschap beheerde lijst van lid 5 van dit artikel, stelt de lidstaat binnen twaalf maanden na de mededeling aan het Agentschap een dossier samen overeenkomstig de voorschriften van bijlage XV. Indien uit dat dossier blijkt dat, naast de eventueel reeds genomen maatregelen, maatregelen op Gemeenschapsniveau nodig zijn, zendt de lidstaat het dossier in de in bijlage XV beschreven indeling naar het Agentschap teneinde de procedure voor beperkingen op gang te brengen.
Het Agentschap of de lidstaten raadplegen alle dossiers, chemischeveiligheidsrapporten of risicobeoordelingen die krachtens deze verordening bij het Agentschap of de lidstaten zijn ingediend. Ook raadplegen het Agentschap of de lidstaten alle toepasselijke risicobeoordelingen die ten behoeve van andere communautaire verordeningen of richtlijnen zijn ingediend. Andere lichamen, zoals bureaus die overeenkomstig het Gemeenschapsrecht zijn opgericht en een soortgelijke taak verrichten, verstrekken het Agentschap of de betrokken lidstaat daartoe op verzoek informatie.
Het Comité risicobeoordeling en het Comité sociaaleconomische analyse controleren of het ingediende dossier met de voorschriften van bijlage XV overeenstemt. Binnen 30 dagen na ontvangst deelt het respectieve comité het Agentschap of de lidstaat die beperkingen voorstelt mee of het dossier met die voorschriften overeenstemt. Indien het dossier daarmee niet overeenstemt, worden het Agentschap of de lidstaat binnen 45 dagen na ontvangst schriftelijk de redenen meegedeeld. Het Agentschap of de lidstaat brengt het dossier binnen 60 dagen na ontvangst van de redenen van de Comités in overeenstemming met de voorschriften; anders wordt de procedure van dit hoofdstuk beëindigd. Het Agentschap maakt onverwijld het voornemen van de Commissie of een lidstaat bekend om een procedure voor een beperking ten aanzien van een stof in te leiden, en stelt degenen die een registratie voor die stof hebben ingediend daarvan op de hoogte.
5.
Het Agentschap beheert een lijst van stoffen waarvoor door het Agentschap of een lidstaat met het oog op een voorgestelde beperking een dossier dat aan de eisen van bijlage XV voldoet, wordt of zal worden samengesteld. Indien een stof in die lijst voorkomt, wordt er geen ander dossier samengesteld. Indien door een lidstaat of het Agentschap wordt voorgesteld een in bijlage XVII vermelde beperking te heroverwegen, wordt daarover volgens de in artikel 133, lid 2, bedoelde procedure een besluit genomen op basis van door de lidstaat of het Agentschap ingediende informatie.
6.
Onverminderd de artikelen 118 en 119, publiceert het Agentschap onverwijld op zijn website alle dossiers die aan bijlage XV voldoen, inclusief de overeenkomstig de leden 3 en 4 van dit artikel voorgestelde beperkingen, waarbij de publicatiedatum duidelijk wordt vermeld. Het Agentschap roept alle belanghebbende partijen op binnen zes maanden na de publicatiedatum individueel of gezamenlijk:
a)
opmerkingen over de dossiers en de voorgestelde beperkingen te maken;
b)
een sociaaleconomische analyse van de voorgestelde beperkingen, of informatie die daartoe kan bijdragen, in te dienen, waarbij de voor- en nadelen van de voorgestelde beperkingen worden onderzocht. Deze analyse moet met de voorschriften van bijlage XVI overeenstemmen.
```

### eu-reach-regulation-1907-2006 p-77ad007b28753160e3a3c47d (cited by lk-8db92110-014d-4a63-a5d1-121c6bbcf1d2, lk-c321bc18-2650-4b12-a765-843469ec16af, lk-f8e17962-7ca9-4c3f-bb15-5c0ca45193f0)

```text
f)
indien uit de onder e) bedoelde analyse blijkt dat er, rekening houdend met de in artikel 60, lid 5, genoemde elementen, geschikte alternatieven beschikbaar zijn, dient hij een vervangingsplan in, met inbegrip van een tijdschema voor voorgestelde acties van de aanvrager.
5.
De aanvraag kan het volgende bevatten:
a)
een overeenkomstig bijlage XVI uitgevoerde sociaaleconomische analyse;
b)
een motivering van het buiten beschouwing laten van risico's voor de gezondheid van de mens en voor het milieu ten gevolge van:
i)
emissies van een stof uit een installatie waarvoor overeenkomstig Richtlijn 96/61/EG een autorisatie is verleend; of
ii)
lozingen van een stof uit een puntbron die valt onder de vereiste voorafgaande regulering als bedoeld in artikel 11, lid 3, onder g), van Richtlijn 2000/60/EG en wetgeving die is goedgekeurd krachtens artikel 16 van die richtlijn.
6.
De aanvraag bevat niet de risico's voor de gezondheid van de mens ten gevolge van het gebruik van een stof in een medisch hulpmiddel waarop Richtlijn 90/385/EEG, 93/42/EEG of 98/79/EG van toepassing is.
7.
Bij de indiening van een autorisatieaanvraag wordt de overeenkomstig titel IX vereiste vergoeding betaald.
```

### eu-reach-regulation-1907-2006 p-eadd4aa1332cf9a1cfea63be (cited by lk-ac8fc3dd-40f7-4968-bf3d-de59a23dca34, lk-af83f418-f702-4997-aafc-c80296939273)

```text
Artikel 73
Besluit van de Commissie
1.
Indien aan de voorwaarden van artikel 68 is voldaan, stelt de Commissie binnen drie maanden na ontvangst van het advies van het Comité sociaaleconomische analyse, of, indien dit eerder is, na het verstrijken van de krachtens artikel 71 gestelde termijn indien dat comité geen advies uitbrengt, een ontwerp tot wijziging van bijlage XVII op.
Wanneer in de ontwerp-wijziging wordt afgeweken van het oorspronkelijke voorstel of de adviezen van het Agentschap niet in aanmerking worden genomen, geeft de Commissie een uitvoerige toelichting op de redenen voor de verschillen.
2.
Het uiteindelijke besluit wordt vastgesteld volgens de in artikel 133, lid 4, bedoelde procedure. De Commissie zendt de ontwerp-wijziging ten minste 45 dagen voor de stemming aan de lidstaten toe.
TITEL IX
VERGOEDINGEN
```

### eu-reach-regulation-1907-2006 p-382cce195b617c718d20cb53 (context by lk-adfc5ce6-39c3-4f4a-b2d0-41fb6f343caa, lk-fe5de2fd-d6a6-4643-9823-e0b7619cc69e)

```text
Artikel 5
Zonder gegevens geen handel
Onverminderd de artikelen 6, 7, 21 en 23 mogen stoffen als zodanig en stoffen in ►M3 mengsels ◄ of in voorwerpen niet in de Gemeenschap worden vervaardigd of in de handel worden gebracht, tenzij deze, in de gevallen waarin dit vereist is overeenkomstig de desbetreffende bepalingen van deze titel, zijn geregistreerd.
```

### eu-reach-regulation-1907-2006 p-7582e3a5f0b19f479ab1267d (cited by lk-adfc5ce6-39c3-4f4a-b2d0-41fb6f343caa, lk-f9d028f2-4c91-4fa7-8fa4-b663de68b217, lk-fe5de2fd-d6a6-4643-9823-e0b7619cc69e)

```text
Artikel 6
Algemene registratieplicht voor stoffen als zodanig of in ►M3 mengsels ◄
1.
Behalve wanneer in deze verordening anders is bepaald, dient elke fabrikant of importeur die een stof, als zodanig of in een of meer ►M3 mengsels ◄ , in hoeveelheden van 1 ton of meer per jaar vervaardigt of invoert, een registratie bij het Agentschap in.
2.
Op monomeren die als locatiegebonden geïsoleerd tussenproduct of als vervoerd geïsoleerd tussenproduct worden gebruikt, zijn de artikelen 17 en 18 niet van toepassing.
3.
De fabrikant of importeur van een polymeer dient voor de monomeren of andere stoffen die nog niet zijn geregistreerd door een actor hogerop in de toeleveringsketen, een registratie bij het Agentschap in indien aan beide onderstaande voorwaarden is voldaan:
a)
het polymeer bestaat uit minimaal 2 gewichtsprocent (g/g) van die monomeren of andere stoffen in de vorm van monomeereenheden en chemisch gebonden stoffen;
b)
de totale hoeveelheid van die monomeren of andere stoffen bedraagt 1 ton of meer per jaar.
4.
Bij de indiening van een registratie wordt de overeenkomstig titel IX vereiste vergoeding betaald.
```

### eu-reach-regulation-1907-2006 p-b330e3fc8b536748e79bb14e (context by lk-af83f418-f702-4997-aafc-c80296939273)

```text
Artikel 74
Vergoedingen
1.
De krachtens artikel 6, lid 4, artikel 7, leden 1 en 5, artikel 9, lid 2, artikel 11, lid 4, artikel 17, lid 2, artikel 18, lid 2, artikel 19, lid 3, artikel 22, lid 5, artikel 62, lid 7, en artikel 92, lid 3, vereiste vergoedingen worden vastgesteld in een verordening van de Commissie die binnen 1 juni 2008 volgens de in artikel 133, lid 3, bedoelde procedure wordt aangenomen.
2.
Voor registratie van een stof in een hoeveelheid tussen 1 en 10 ton behoeft geen vergoeding te worden betaald indien het registratiedossier de volledige informatie in bijlage VII bevat.
3.
De structuur en de hoogte van de in lid 1 bedoelde vergoedingen worden zo bepaald dat rekening wordt gehouden met de in het kader van deze verordening vereiste werklast voor het Agentschap en de bevoegde instantie, en de opbrengsten ervan in combinatie met andere inkomstenbronnen van het Agentschap overeenkomstig artikel 96, lid 1, toereikend zijn om de kosten van de verrichte diensten te dekken. Bij het bepalen van de vergoedingen voor registratie wordt rekening gehouden met de werkzaamheden die overeenkomstig titel VI kunnen worden verricht.
In het geval van artikel 6, lid 4, artikel 7, leden 1 en 5, artikel 9, lid 2, artikel 11, lid 4, artikel 17, lid 2, en artikel 18, lid 2, wordt bij het bepalen van de structuur en de hoogte van de vergoedingen rekening gehouden met de hoeveelheidsklasse van de te registreren stof.
In alle gevallen wordt er een lagere vergoeding voor kleine en middelgrote ondernemingen vastgesteld.
In het geval van artikel 11, lid 4, wordt bij de specificatie en de hoogte van de vergoedingen rekening gehouden met de gezamenlijke dan wel afzonderlijke indiening van de informatie.
In geval van een verzoek overeenkomstig artikel 10, onder a), xi), wordt bij het bepalen van de structuur en de hoogte van de vergoedingen rekening gehouden met de werklast van het Agentschap voor de beoordeling van de verantwoording.
4.
In de in lid 1 bedoelde verordening is bepaald in welke omstandigheden een deel van de vergoedingen aan de bevoegde instantie van de betrokken lidstaat wordt overgedragen.
5.
Het Agentschap kan kosten aanrekenen voor de andere van zijn geleverde diensten.
TITEL X
AGENTSCHAP
```

### eu-reach-regulation-1907-2006 p-d6899fbd0d2b54babf7c5249 (context by lk-b2533fc5-e086-49cd-b105-735b3bdadad2, lk-c207724c-e913-4a14-9a58-8b10aa016c1b)

```text
Artikel 52
Aanneming van besluiten in het kader van de beoordeling van stoffen
1.
De bevoegde instantie zendt haar ontwerp-besluit overeenkomstig artikel 46, met de eventuele opmerkingen van de registrant of downstreamgebruiker, toe aan het Agentschap en de bevoegde instanties van de overige lidstaten.
2.
De bepalingen van artikel 51, leden 2 tot en met 8, zijn van overeenkomstige toepassing.
```

### eu-reach-regulation-1907-2006 p-50ecdb0854653eb80b1f3c37 (cited by lk-b2533fc5-e086-49cd-b105-735b3bdadad2, lk-c207724c-e913-4a14-9a58-8b10aa016c1b)

```text
Artikel 53
Deling van de kosten voor proeven zonder overeenstemming tussen de registranten en/of de downstreamgebruikers
1.
Wanneer registranten of downstreamgebruikers ingevolge een krachtens deze titel genomen besluit een proef moeten uitvoeren, stellen zij alles in het werk om overeen te komen wie de proef namens de andere registranten of downstreamgebruikers zal uitvoeren, en om het Agentschap daarvan binnen 90 dagen op de hoogte te stellen. Indien het Agentschap niet binnen 90 dagen van een dergelijke overeenstemming in kennis is gesteld, wijst het een van de registranten of downstreamgebruikers aan om de proef namens hen allen uit te voeren.
2.
Indien een registrant of downstreamgebruiker een proef namens anderen uitvoert, zullen zij de kosten van het onderzoek gelijkelijk delen.
3.
In het in lid 1 bedoelde geval verstrekt de registrant of downstreamgebruiker die de proef uitvoert een kopie van het volledige onderzoeksverslag aan alle andere betrokkenen.
4.
De persoon die het onderzoek uitvoert en indient, heeft een vordering ten opzichte van de anderen. Elke betrokken persoon kan vorderen dat een andere persoon wordt verboden de stof te vervaardigen, in te voeren of in de handel te brengen indien die persoon zijn aandeel in de kosten niet betaalt, geen zekerheid voor dat bedrag stelt of geen exemplaar van het volledige onderzoeksverslag van het uitgevoerde onderzoek overhandigt. Alle vorderingen zijn afdwingbaar voor de nationale rechter. De personen kunnen hun vorderingen inzake vergoeding voorleggen aan een arbitragecollege en de uitspraak in arbitrage aanvaarden.
```

### eu-reach-regulation-1907-2006 p-679f25e0ae7f18c4aec2bc9d (context by lk-b2533fc5-e086-49cd-b105-735b3bdadad2, lk-c207724c-e913-4a14-9a58-8b10aa016c1b)

```text
Artikel 54
Publicatie van informatie over beoordeling
Jaarlijks publiceert het Agentschap uiterlijk op 28 februari op zijn website een verslag over de voortgang die in het voorafgaande kalenderjaar is geboekt bij het vervullen van zijn beoordelingsverplichtingen. Dat verslag bevat met name aanbevelingen aan potentiële registranten ten behoeve van een hogere kwaliteit van toekomstige registraties.
TITEL VII
AUTORISATIES
HOOFDSTUK 1
Autorisatieplicht
```

### eu-reach-regulation-1907-2006 p-7fe55389d1d51e7658e7c662 (context by lk-db16c406-b087-43e5-adc1-15f4ebc0a3b2)

```text
Artikel 55
Doel van de autorisatie en overwegingen ten aanzien van vervanging
Deze titel heeft tot doel de goede werking van de interne markt te waarborgen en er tegelijkertijd voor te zorgen dat de risico's van zeer zorgwekkende stoffen naar behoren worden beheerst en dat deze stoffen gestaag worden vervangen door geschikte alternatieve stoffen of technieken, mits die economisch haalbaar en technisch uitvoerbaar zijn. Hiertoe analyseren alle fabrikanten, importeurs en downstreamgebruikers die een autorisatieaanvraag doen of er alternatieven beschikbaar zijn en overwegen zij de risico's, alsmede de technische en economische haalbaarheid van vervanging.
```

### eu-reach-regulation-1907-2006 p-9be3363dd05755b17675254b (cited by lk-db16c406-b087-43e5-adc1-15f4ebc0a3b2)

```text
Artikel 56
Algemene bepalingen
1.
Een fabrikant, importeur of downstreamgebruiker mag een in bijlage XIV opgenomen stof niet voor een bepaald gebruik in de handel brengen of zelf gebruiken, tenzij:
a)
overeenkomstig de artikelen 60 tot en met 64 autorisatie is verleend voor de vormen van gebruik van die stof als zodanig of in een ►M3 mengsel ◄ , of voor de opname van de stof in een voorwerp met het oog waarop de stof in de handel wordt gebracht of hij de stof zelf gebruikt; of
b)
de vormen van gebruik van die stof als zodanig of in een ►M3 mengsel ◄ , of de opname van de stof in een voorwerp, met het oog waarop de stof in de handel wordt gebracht of hij de stof zelf gebruikt, overeenkomstig artikel 58, lid 2, van de aan de autorisatieplicht in bijlage XIV zijn vrijgesteld; of
c)
de in artikel 58, lid 1, onder c), i), bedoelde datum niet is bereikt; of
d)
de in artikel 58, lid 1, onder c), i), bedoelde datum is gehaald en hij 18 maanden voor die datum een aanvraag heeft ingediend, maar nog geen besluit over de autorisatieaanvraag is genomen; of
e)
in gevallen waarin de stof in de handel wordt gebracht, een autorisatie voor dat gebruik aan zijn directe downstreamgebruiker is verleend.
2.
Een downstreamgebruiker mag een stof die aan de in lid 1 vermelde criteria voldoet gebruiken mits het gebruik voldoet aan de voorwaarden van een voor dat gebruik aan een actor eerder in de toeleveringsketen verleende autorisatie.
3.
De leden 1 en 2 zijn niet van toepassing op het gebruik van stoffen bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling. In bijlage XIV wordt bepaald of de leden 1 en 2 van toepassing zijn op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximumhoeveelheid gespecificeerd.
4.
De leden 1 en 2 zijn niet van toepassing op het volgende gebruik van stoffen:
```

### eu-reach-regulation-1907-2006 p-17fc624d2181093bdd0ed8bf (context by lk-db16c406-b087-43e5-adc1-15f4ebc0a3b2)

```text
a)
gebruik in gewasbeschermingsmiddelen die binnen het toepassingsgebied van Richtlijn 91/414/EEG vallen;
b)
gebruik in biociden die binnen het toepassingsgebied van Richtlijn 98/8/EG vallen;
c)
gebruik als motorbrandstof die binnen het toepassingsgebied van Richtlijn 98/70/EG van het Europees Parlement en de Raad van 13 oktober 1998 betreffende de kwaliteit van benzine en van dieselbrandstof ( 22 ) valt;
d)
gebruik als brandstof in mobiele of vaste stookinstallaties voor mineraleolieproducten en gebruik als brandstof in gesloten systemen.
5.
In het geval van stoffen die uitsluitend autorisatieplichtig zijn omdat zij aan de criteria van artikel 57, onder a), b) of c), voldoen, of omdat zij uitsluitend vanwege gevaren voor de gezondheid van de mens overeenkomstig artikel 57, onder f), zijn aangewezen, zijn de leden 1 en 2 van dit artikel niet van toepassing op het volgende gebruik:
a)
gebruik in cosmetische producten die binnen het toepassingsgebied van Richtlijn 76/768/EEG vallen;
b)
gebruik in met levensmiddelen in aanraking komende materialen die binnen het toepassingsgebied van Verordening (EG) nr. 1935/2004 vallen.
6.
De leden 1 en 2 zijn niet van toepassing op het gebruik van stoffen wanneer zij aanwezig zijn in ►M3 mengsels ◄ :
a)
onder een concentratiegrens van 0,1 gewichtsprocent (g/g), wat betreft de stoffen bedoeld in artikel 57, onder d), e) en f);
▼M3
b)
```

### eu-reach-regulation-1907-2006 p-757e5bb6dc1bc47834d23ac2 (context by lk-e1bf7998-c8a5-4f34-9b3b-bdf10e67f48a, lk-ff1f649d-8bda-40eb-b1d5-13277a4bb7d5)

```text
10.
Het Agentschap publiceert en actualiseert de in lid 1 bedoelde lijst onverwijld op zijn website nadat er een besluit over de opneming van een stof is genomen.
HOOFDSTUK 2
Verlening van autorisaties
```

### eu-reach-regulation-1907-2006 p-ca896f643821b06ad81ecec0 (cited by lk-e1bf7998-c8a5-4f34-9b3b-bdf10e67f48a)

```text
Artikel 60
Verlening van autorisaties
1.
De Commissie is verantwoordelijk voor het nemen van besluiten over autorisatieaanvragen overeenkomstig deze titel.
2.
Onverminderd het bepaalde in lid 3 wordt een autorisatie verleend indien het risico voor de gezondheid van de mens of voor het milieu van het gebruik van een stof als gevolg van de in bijlage XIV vermelde intrinsieke eigenschappen afdoende wordt beheerst overeenkomstig bijlage I, punt 6.4, en overeenkomstig de documentatie in het chemischeveiligheidsrapport van de aanvrager, waarbij rekening wordt gehouden met het advies van het Comité risicobeoordeling zoals bedoeld in artikel 64, lid 4 onder a). Bij het verlenen van autorisatie, en onder alle daarin vermelde voorwaarden, houdt de Commissie rekening met alle lozingen, emissies en verliezen, met inbegrip van risico's als gevolg van diffuus of wijdverbreid gebruik, die op het tijdstip van het besluit bekend zijn.
De Commissie houdt geen rekening met risico's voor de gezondheid van de mens ten gevolge van het gebruik van een stof in een medisch hulpmiddel waarop Richtlijn 90/385/EEG van de Raad van 20 juni 1990 betreffende de onderlinge aanpassing van de wetgevingen van de lidstaten inzake actieve implanteerbare medische hulpmiddelen ( 23 ), Richtlijn 93/42/EEG van de Raad van 14 juni 1993 betreffende medische hulpmiddelen ( 24 ) of Richtlijn 98/79/EG van het Europees Parlement en de Raad van 27 oktober 1998 betreffende medische hulpmiddelen voor in-vitrodiagnostiek ( 25 ) van toepassing is.
3.
Lid 2 is niet van toepassing op:
a)
stoffen die voldoen aan de criteria van artikel 57, onder a), b), c) of f), waarvoor geen drempelwaarde als bedoeld in bijlage I, punt 6.4, kan worden vastgesteld;
b)
stoffen die voldoen aan de criteria van artikel 57, onder d) of e);
c)
stoffen zoals vermeld in artikel 57, onder f), die persistente, bioaccumulerende en toxische eigenschappen of zeer persistente en zeer bioaccumulerende eigenschappen hebben.
4.
Indien krachtens lid 2 geen autorisatie kan worden verleend, of in geval van in lid 3 bedoelde stoffen, kan een autorisatie alleen worden verleend wanneer wordt aangetoond dat de sociaaleconomische voordelen zwaarder wegen dan het risico voor de gezondheid van de mens of voor het milieu van het gebruik van de stof en er geen geschikte alternatieve stoffen of technieken zijn. Hierover wordt besloten nadat de volgende elementen zijn overwogen en rekening is gehouden met de adviezen van het Comité risicobeoordeling en Comité sociaaleconomische analyse zoals vermeld in artikel 64, lid 4, onder a) en b):
a)
het risico dat het gebruik van de stof met zich meebrengt, met inbegrip van de geschiktheid en de doeltreffendheid van de voorgestelde risicobeheersmaatregelen;
b)
```

### eu-reach-regulation-1907-2006 p-91e5cef4d109f63002c1d6f7 (context by lk-e1bf7998-c8a5-4f34-9b3b-bdf10e67f48a)

```text
de sociaaleconomische voordelen van het gebruik van de stof en de sociaaleconomische gevolgen van de weigering om een autorisatie te verlenen die de aanvrager of andere belanghebbende partijen aantonen;
c)
de door de aanvrager krachtens artikel 62, lid 4, onder e) ingediende analyse van de alternatieven of een eventueel door de aanvrager voorgelegd vervangingsplan krachtens artikel 62, lid 4, onder f), en eventuele krachtens artikel 64, lid 2, ingediende bijdragen van derden;
d)
de beschikbare informatie over de risico's voor de gezondheid van de mens of voor het milieu van eventuele alternatieve stoffen of technieken.
5.
Bij haar beoordeling van de vraag of er geschikte alternatieve stoffen of technieken beschikbaar zijn, houdt de Commissie rekening met alle relevante aspecten, met inbegrip van:
a)
de vraag of de overschakeling op alternatieven leidt tot verlaging van het algehele risico voor de gezondheid van de mens en het milieu, rekening houdend met de geschiktheid en de doeltreffendheid van risicobeheersmaatregelen;
b)
de vraag of alternatieven voor de aanvrager technisch en economisch haalbaar zijn.
6.
Voor een bepaald gebruik wordt geen autorisatie verleend indien dat zou betekenen dat een in bijlage XVII vermelde beperking wordt versoepeld.
7.
Een autorisatie wordt uitsluitend verleend indien de aanvraag in overeenstemming is met de voorschriften van artikel 62.
8.
Autorisaties zijn gebonden aan herbeoordeling binnen een bepaalde termijn, zonder dat hiermee vooruitgelopen wordt op besluiten over toekomstige herbeoordelingstermijnen en zijn in de regel aan voorwaarden, waaronder toezicht, onderworpen. De duur van een tijdsgebonden herbeoordeling wordt per geval vastgesteld, waarbij rekening wordt gehouden met alle relevante informatie, met inbegrip van de elementen zoals vermeld in lid 4, onder a) tot en met d), indien van toepassing.
9.
In de autorisatie worden de volgende gegevens vermeld:
a)
```

