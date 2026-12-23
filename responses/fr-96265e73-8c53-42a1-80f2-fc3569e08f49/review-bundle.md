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
  "seconds": 11.2,
  "detail": "run by the remote factory executor at 27db7f5e97e0e4426c665560bf2b433a3f11fdfe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.5,
  "detail": "run by the remote factory executor at 27db7f5e97e0e4426c665560bf2b433a3f11fdfe"
 }
]
```

## lk-807c8edb-c78c-4986-8277-95ddc27f9184

- inputSha256: `4861911516b78d94dcb8a258ff8ffc9e60d260b18a18c90343df38a0765a9b36`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-88dd710a28962393d0a5e720 (context), flemish-heritage-government-decree-2014/p-0271f1cea554d337fc53ddc4 (cited), flemish-heritage-government-decree-2014/p-bdf9a33f4a7128579a1a079a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-807c8edb-c78c-4986-8277-95ddc27f9184","kind":"financial","title":"Heritage premium via call: advance payment request","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0271f1cea554d337fc53ddc4","versionId":"1413748","versionStart":"2020-12-15","quote":"De premienemer kan bij de start van de werken of diensten een voorschot van 50 % van de toegekende erfgoedpremie vragen."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0271f1cea554d337fc53ddc4","versionId":"1413748","versionStart":"2020-12-15","quote":"Hij dient daarvoor schriftelijk of via het daarvoor voorziene digitale platform een aanvraag in bij het agentschap."}],"actor":{"text":"Premium beneficiary","evidenceIds":["e1","e2"]},"action":{"text":"Request an advance at the start of works or services by written or designated digital application.","evidenceIds":["e1","e2"]},"timing":[{"text":"At start of work or services.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"50% of awarded heritage premium.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 11.2.36; version 1413748 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-817088d2-f4b7-4c6a-a1ba-68ace2e49878

- inputSha256: `35aa2a40628736ccb14072d722a3e6386239effb4357033f07a70d26b152a524`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-12ce13a2bcfa48d9512c7c28 (context), flemish-heritage-government-decree-2014/p-02d7a34c81b894e1c92135f5 (cited), flemish-heritage-government-decree-2014/p-5bac4a744f9f81e57bce4ed7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-817088d2-f4b7-4c6a-a1ba-68ace2e49878","kind":"obligation","title":"Management agreement compliance and inspection cooperation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-02d7a34c81b894e1c92135f5","versionId":"1255564","versionStart":"2015-01-01","quote":"Vanaf het sluiten van de beheersovereenkomst moet de zakelijkrechthouder of de beheerder de beheersovereenkomst naleven, zich onderwerpen aan de controle van de naleving ervan en alle gegevens die nodig zijn om de evaluatie van de maatregelen mogelijk te maken aan de beheersdienst ter beschikking stellen."}],"actor":{"text":"Rights holder or manager","evidenceIds":["e1"]},"action":{"text":"Comply with the management agreement, submit to compliance checks and provide the management service the data necessary to evaluate measures.","evidenceIds":["e1"]},"timing":[{"text":"From conclusion of the agreement.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 10.2.3; version 1255564 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-8766507e9e0a627984330a6992bdca08. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-81c25356-4c21-4aab-9a77-9875111d1d4f

- inputSha256: `ff30de626066f11dde6640a4f5f83176939fa4f2196e8a04d4636647aba76fb8`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-d9a2cba640566331b10c008a (context), flemish-heritage-government-decree-2014/p-4cc720d16bdf288ec3e83d65 (cited), flemish-heritage-government-decree-2014/p-3af2591d9175b9e3374a1020 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-81c25356-4c21-4aab-9a77-9875111d1d4f","kind":"financial","title":"Human remains archaeology premium calculation and ceiling","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4cc720d16bdf288ec3e83d65","versionId":"1456027","versionStart":"2023-01-01","quote":"De premie voor archeologisch onderzoek van menselijke inhumatieresten wordt berekend door de variabelen die overeenstemmen met het uitgevoerde onderzoek van menselijke inhumatieresten, toe te passen en dat bedrag te vermenigvuldigen met 60%."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4cc720d16bdf288ec3e83d65","versionId":"1456027","versionStart":"2023-01-01","quote":"De minister stelt de variabelen, vermeld in het eerste lid, vast. Om de premie voor archeologisch onderzoek van menselijke inhumatieresten te berekenen, zijn de variabelen van toepassing die gelden op het moment van de aanvang van de archeologische opgraving."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4cc720d16bdf288ec3e83d65","versionId":"1456027","versionStart":"2023-01-01","quote":"De premie voor archeologisch onderzoek van menselijke inhumatieresten bedraagt maximaal 500.000 euro."}],"actor":{"text":"Authority calculating human inhumation remains research premium","evidenceIds":["e1","e2","e3"]},"action":{"text":"Apply minister-set variables applicable at excavation commencement, multiply by 60%, cap at EUR 500,000.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived Article 11.11.3. (Codex version 1456027; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-89c13456-a739-4959-83cc-033e6f04e107

- inputSha256: `10c94ff81602aa99f272822189892c3de45d4db914e9adabac306a607f11bd7d`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-9cf4d27a0f8726370bccb463 (context), flemish-heritage-government-decree-2014/p-529aad8212086a9a778037f1 (cited), flemish-heritage-government-decree-2014/p-80513826d57eb928397caffd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-89c13456-a739-4959-83cc-033e6f04e107","kind":"financial","title":"Archived heritage premium standard versus call procedure cost base","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-529aad8212086a9a778037f1","versionId":"1413718","versionStart":"2020-12-15","quote":"de standaardprocedure, waarbij maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie;"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-529aad8212086a9a778037f1","versionId":"1413718","versionStart":"2020-12-15","quote":"de procedure via oproep, waarbij de werkelijke, aanvaarde, kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie en waarbij de premienemer na toekenning ervan de werkzaamheden moet gunnen en de offertes moet indienen bij het agentschap."}],"actor":{"text":"Heritage premium applicant","evidenceIds":["e1","e2"]},"action":{"text":"Distinguish standard procedure cost base from call procedure accepted actual cost estimate; after call award, beneficiary awards work and submits quotations.","evidenceIds":["e1","e2"]},"quantities":[{"text":"Archived standard-procedure cost base maximum EUR 250,000 excluding VAT; not the premium amount.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 11.2.5; version 1413718 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-8a636701-8aee-4a95-962b-656af14e6cf8

- inputSha256: `6952913cdada877510ea481c176167f9876442854545191edb8c225d43105cb8`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-cb052cbe03d786e48850146d (context), flemish-heritage-government-decree-2014/p-50ec3d7bdd948fc56bdb34e4 (cited), flemish-heritage-government-decree-2014/p-021d499dd05e11edb897b204 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8a636701-8aee-4a95-962b-656af14e6cf8","kind":"exception","title":"Intrusive archaeological research premium public and utility project exclusions","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-50ec3d7bdd948fc56bdb34e4","versionId":"1456023","versionStart":"2023-01-01","quote":"In de volgende gevallen wordt er geen premie voor archeologisch vooronderzoek met ingreep in de bodem toegekend bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-50ec3d7bdd948fc56bdb34e4","versionId":"1456023","versionStart":"2023-01-01","quote":"1° het is een project in opdracht van de Vlaamse overheid, de Belgische staat, een federale instelling, een andere deelstaat, een provincie, autonoom provinciebedrijf, een provinciaal extern verzelfstandigd agentschap, een gemeente, een autonoom gemeentebedrijf, een intergemeentelijk samenwerkingsverband, een OCMW, een welzijnsvereniging, een sociale huisvestingsmaatschappij;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-50ec3d7bdd948fc56bdb34e4","versionId":"1456023","versionStart":"2023-01-01","quote":"2° het is een project in opdracht van een nutsbedrijf of van een beheerder van distributienetten, -netwerken of infrastructuur voor openbare nutsvoorzieningen;"}],"actor":{"text":"Applicant for intrusive preliminary research premium","evidenceIds":["e1","e2","e3"]},"action":{"text":"Projects commissioned by listed public entities or utility or public network operators are excluded; further exclusions may apply.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived Article 11.10.1. (Codex version 1456023; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-8b03454c-a8d3-4347-8f79-7e7d5058fae0

- inputSha256: `e210d579eb46356c981533d5d965cbdd8c7f12754d9d61b6aa9827f9df798152`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-0fd1508f81da67b19dbf755f (context), flemish-heritage-government-decree-2014/p-8fb9997e0e0af8f4e4428df2 (cited), flemish-heritage-government-decree-2014/p-6e303573950ab09ff9096e27 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8b03454c-a8d3-4347-8f79-7e7d5058fae0","kind":"obligation","title":"Heritage municipality subsidy policy plan","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8fb9997e0e0af8f4e4428df2","versionId":"1456001","versionStart":"2023-01-01","quote":"De subsidieaanvraag bevat minstens een actueel onroerenderfgoedbeleidsplan."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8fb9997e0e0af8f4e4428df2","versionId":"1456001","versionStart":"2023-01-01","quote":"Het agentschap stelt een modelformulier ter beschikking op zijn website om een subsidie aan te vragen."}],"actor":{"text":"Municipality subsidy applicant","evidenceIds":["e1","e2"]},"action":{"text":"Include current heritage policy plan; agency makes model application form available online.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 10.1.33. (Codex version 1456001; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-90783a34-b213-47b9-b3b4-0bc03c7dae4c

- inputSha256: `5a636e0589bc43418907a6b058f2c473f231dc4820dc287097c5e2645812f9d2`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-93af13f9cfe0bdeea42077d5 (context), flemish-heritage-government-decree-2014/p-74b10038dce24cfd9db04557 (cited), flemish-heritage-government-decree-2014/p-798bdbf3d81c48168e9818bb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-90783a34-b213-47b9-b3b4-0bc03c7dae4c","kind":"deadline","title":"Intermunicipal heritage subsidy decision","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-74b10038dce24cfd9db04557","versionId":"1455983","versionStart":"2026-01-01","quote":"Uiterlijk op 30 april van het jaar waarin de ontvankelijke subsidieaanvraag is ingediend, beslist de minister over de toekenning van de subsidie."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-74b10038dce24cfd9db04557","versionId":"1455983","versionStart":"2026-01-01","quote":"Het agentschap brengt de erkende intergemeentelijke onroerenderfgoeddienst schriftelijk op de hoogte van de beslissing, vermeld in het eerste lid."}],"actor":{"text":"Minister and agency","evidenceIds":["e1","e2"]},"action":{"text":"Minister decides by 30 April of admissible application year; agency notifies service in writing.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 10.1.8. (Codex version 1455983; publisher start 2026-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-978dc713-d885-47e6-bf37-9d15120b45e3

- inputSha256: `bfa1f09b3a0beca20538f412cdab00e54e53d843956c090ef85d4483f0e2e421`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-da82019de8efe7b13f5c36e0 (context), flemish-heritage-government-decree-2014/p-d30d097e1e11ce7d3a2d0d07 (cited), flemish-heritage-government-decree-2014/p-49b990578d022e01fea68fed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-978dc713-d885-47e6-bf37-9d15120b45e3","kind":"obligation","title":"Heritage premium notice at construction site","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d30d097e1e11ce7d3a2d0d07","versionId":"1255619","versionStart":"2015-01-01","quote":"Een premienemer is verplicht om op de werf aan te geven dat een erfgoedpremie is toegekend. De minister kan daarover nadere richtlijnen bepalen."}],"actor":{"text":"Premium beneficiary","evidenceIds":["e1"]},"action":{"text":"Indicate at the site that a heritage premium has been awarded.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 11.2.22; version 1255619 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-8766507e9e0a627984330a6992bdca08. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-98744cf4-4fa4-47c3-b7b9-264b4a74ef15

- inputSha256: `636e37217f0761f939bcfb07750208d673e76dc11920ef464c5f143df8ce6494`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-f31a7d404c83790e195858ed (context), flemish-heritage-government-decree-2014/p-1a8ad461cfc3f39bb19ef64e (cited), flemish-heritage-government-decree-2014/p-1ed86bc489fcfbbe4bf57fa5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98744cf4-4fa4-47c3-b7b9-264b4a74ef15","kind":"obligation","title":"Research premium payment documentation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1a8ad461cfc3f39bb19ef64e","versionId":"1456020","versionStart":"2023-01-01","quote":"De premienemer dient het beheersplan of het eindverslag van het voorafgaande onderzoek na oplevering van de opdracht in bij het agentschap en verzoekt schriftelijk of via het daarvoor voorziene digitale platform om de uitbetaling van de onderzoekspremie. Hij voegt ook de nodige betalingsbewijzen toe die aantonen dat de werkzaamheden of diensten die in aanmerking komen voor de premie volledig betaald zijn."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1a8ad461cfc3f39bb19ef64e","versionId":"1456020","versionStart":"2023-01-01","quote":"Als het beheersplan wordt goedgekeurd, of als vastgesteld wordt dat het voorafgaand onderzoek correct is uitgevoerd, gaat het agentschap over tot de uitbetaling van de onderzoekspremie."}],"actor":{"text":"Research premium beneficiary","evidenceIds":["e1","e2"]},"action":{"text":"Submit management plan or final research report after delivery and request payment with proof eligible costs are fully paid; agency pays after approval or confirmation of correct research.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 11.3.12. (Codex version 1456020; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-997efe95-68dc-4667-8d2a-6208181c0ba1

- inputSha256: `a257bc986ccabf20ec375ba931c0a7eaeb929158bda3d7cff7cb9ca165767d3c`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-1ed86bc489fcfbbe4bf57fa5 (context), flemish-heritage-government-decree-2014/p-cb052cbe03d786e48850146d (cited), flemish-heritage-government-decree-2014/p-50ec3d7bdd948fc56bdb34e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-997efe95-68dc-4667-8d2a-6208181c0ba1","kind":"financial","title":"Excessive archaeological excavation costs premium conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-cb052cbe03d786e48850146d","versionId":"1456022","versionStart":"2023-01-01","quote":"Een premie voor buitensporige opgravingskosten kan worden toegekend voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-cb052cbe03d786e48850146d","versionId":"1456022","versionStart":"2023-01-01","quote":"Om in aanmerking te komen voor een premie voor buitensporige opgravingskosten:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-cb052cbe03d786e48850146d","versionId":"1456022","versionStart":"2023-01-01","quote":"1° moet de archeologische opgraving uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit en de omschrijving in de archeologienota of nota waarvan akte genomen is;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-cb052cbe03d786e48850146d","versionId":"1456022","versionStart":"2023-01-01","quote":"2° mag de premienemer de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie."}],"actor":{"text":"Premium applicant for archaeological excavations within article 5.4.1 projects","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Potential premium depends on compliant excavation and absence of specified final heritage infringement or offence findings in the last ten years.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Draft reading of archived Article 11.7.3. (Codex version 1456022; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-a1b10115-2fae-4c13-9457-a6d185faefee

- inputSha256: `e3edf321a762475530110e8eae0c1f1bf144a1264d50be7623414128f58983ad`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-119ddcca6ba7ae1f2d2ebaf4 (context), flemish-heritage-government-decree-2014/p-4c3070287d6332dd4df57add (cited), flemish-heritage-government-decree-2014/p-49b4984aa0701d94703309c4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a1b10115-2fae-4c13-9457-a6d185faefee","kind":"deadline","title":"Intermunicipal heritage policy reporting","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4c3070287d6332dd4df57add","versionId":"1455940","versionStart":"2026-01-01","quote":"De erkende intergemeentelijke onroerenderfgoeddienst rapporteert over de uitvoering van zijn onroerenderfgoedbeleidsplan uiterlijk op 30 april van het tweede en het vijfde jaar van de lokale beleidscyclus, behalve als de aanvraag tot erkenning het jaar voordien werd ingediend."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4c3070287d6332dd4df57add","versionId":"1455940","versionStart":"2026-01-01","quote":"Als de erkende intergemeentelijke onroerenderfgoeddienst een samenwerkingsovereenkomst als vermeld in artikel 10.1.1 heeft afgesloten, rapporteert de erkende intergemeentelijke onroerenderfgoeddienst, in afwijking van het eerste lid, conform de termijnen bepaald in die samenwerkingsovereenkomst."}],"actor":{"text":"Recognized intermunicipal heritage service","evidenceIds":["e1","e2"]},"action":{"text":"Report by 30 April of years two and five of the local policy cycle, except if recognition applied for the preceding year; cooperation agreement reporting deadlines supersede this.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 3.3.9. (Codex version 1455940; publisher start 2026-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-a2964e6e-d022-412f-928d-96ac4a6fbb2b

- inputSha256: `7a5613f97c1e6b0038052aef016690f4e65db5edbb8a80ec1d1c9c698fe085d5`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-2c39ca5babedd770b0edf13f (context), flemish-heritage-government-decree-2014/p-297194025d36ab07855d1f0f (cited), flemish-heritage-government-decree-2014/p-02add0d9ea5c60ac718ae954 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a2964e6e-d022-412f-928d-96ac4a6fbb2b","kind":"deadline","title":"Intrusive archaeological preliminary investigation premium deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-297194025d36ab07855d1f0f","versionId":"1368528","versionStart":"2019-04-01","quote":"De premie voor archeologisch vooronderzoek met ingreep in de bodem kan aangevraagd worden vanaf de aktename van de archeologienota tot 120 dagen erna."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-297194025d36ab07855d1f0f","versionId":"1368528","versionStart":"2019-04-01","quote":"kan de premie pas aangevraagd worden vanaf de aktename van de nota die volgt op de uitvoering van dat uitgestelde vooronderzoek met ingreep in de bodem, tot 120 dagen erna."}],"actor":{"text":"Applicant for archaeological preliminary investigation premium","evidenceIds":["e1","e2"]},"action":{"text":"Apply within the prescribed window after formal acknowledgement of the archaeology note.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"For the specified deferred-investigation procedure, use formal acknowledgement of the subsequent note.","evidenceIds":["e1","e2"]}],"timing":[{"text":"120 days following the applicable formal acknowledgement.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 11.10.8; version 1368528 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-dc985dbce79ae57f42da44e361a8c919. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5

- inputSha256: `199d78316d9d1515c91d46b350e807764169fa55c5993879bdb5001d35805916`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-bd0d60ea34323f9a86625ceb (context), flemish-heritage-government-decree-2014/p-4da9103c9bcc56953abc13c3 (cited), flemish-heritage-government-decree-2014/p-1680c77ef0978984a66b57a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5","kind":"deadline","title":"Incomplete heritage authorization dossier","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4da9103c9bcc56953abc13c3","versionId":"1455963","versionStart":"2023-01-01","quote":"De erkende onroerenderfgoedgemeente gaat na of voldaan is aan alle voorwaarden, vermeld in artikel 4.2.6, en of de dossiergegevens een onderzoek ten gronde toelaten."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4da9103c9bcc56953abc13c3","versionId":"1455963","versionStart":"2023-01-01","quote":"Als de aanvraag onvolledig is of geen onderzoek ten gronde toelaat, kan de erkende onroerenderfgoedgemeente binnen een termijn van twintig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de toelating geacht te zijn geweigerd. De erkende onroerenderfgoedgemeente brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte."}],"actor":{"text":"Recognized heritage municipality","evidenceIds":["e1","e2"]},"action":{"text":"May request missing documents within twenty days starting the day after application and set a completion deadline; failure to complete within that deadline is deemed refusal.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 4.2.7. (Codex version 1455963; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-a39c280a-9e1e-4a53-9004-990d59220bd7

- inputSha256: `b8e9220644976281fe5e2ee1d218aecdc867feecd29cd9c7702cd24eeb0726af`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-1a8ad461cfc3f39bb19ef64e (context), flemish-heritage-government-decree-2014/p-1ed86bc489fcfbbe4bf57fa5 (cited), flemish-heritage-government-decree-2014/p-cb052cbe03d786e48850146d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a39c280a-9e1e-4a53-9004-990d59220bd7","kind":"exception","title":"Excessive excavation costs premium public and utility project exclusions","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1ed86bc489fcfbbe4bf57fa5","versionId":"1456021","versionStart":"2023-01-01","quote":"In de volgende gevallen wordt er geen premie voor buitensporige opgravingskosten toegekend voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1ed86bc489fcfbbe4bf57fa5","versionId":"1456021","versionStart":"2023-01-01","quote":"1° het is een project in opdracht van de Vlaamse overheid, de Belgische staat, een federale instelling, een andere deelstaat, een provincie, autonoom provinciebedrijf, een provinciaal extern verzelfstandigd agentschap, een gemeente, een autonoom gemeentebedrijf, een intergemeentelijk samenwerkingsverband, een OCMW, een welzijnsvereniging, een sociale huisvestingsmaatschappij;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1ed86bc489fcfbbe4bf57fa5","versionId":"1456021","versionStart":"2023-01-01","quote":"2° het is een project in opdracht van een nutsbedrijf of van een beheerder van distributienetten, -netwerken of infrastructuur voor openbare nutsvoorzieningen;"}],"actor":{"text":"Applicant for excessive excavation cost premium","evidenceIds":["e1","e2","e3"]},"action":{"text":"Projects commissioned by listed public entities or utility or public network operators are excluded; further exclusions may apply.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived Article 11.7.1. (Codex version 1456021; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-a6010b72-2277-4e65-a5e6-b5186ace6219

- inputSha256: `ee742a176852a5ab1ea7486aab6461dbcbe7a69fdefdd1deaf18d5acc0414dca`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-36d769862251ffbb050f7b50 (context), flemish-heritage-government-decree-2014/p-44b62fc537ca20622ba62e10 (cited), flemish-heritage-government-decree-2014/p-98c6f44056d44dea4cedb7bf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a6010b72-2277-4e65-a5e6-b5186ace6219","kind":"deadline","title":"Heritage project call application deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-44b62fc537ca20622ba62e10","versionId":"1542448","versionStart":"2026-04-15","quote":"Uiterlijk vóór de indieningstermijn in de projectoproep is verstreken, dient de aanvrager schriftelijk of via het daarvoor voorziene digitale platform een aanvraagdossier in bij het agentschap."}],"actor":{"text":"Project subsidy applicant","evidenceIds":["e1"]},"action":{"text":"Submit the dossier to the agency in writing or through designated digital platform before the call deadline expires.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 10.3.7. (Codex version 1542448; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-a648c473-f87d-4f95-9904-21f54f3528fe

- inputSha256: `bc5a981a3e3278abc3d07411ba1459651053070cfad95313ae17283c2a1023a2`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-820345ccf8b2d808f58f2cd6 (context), flemish-heritage-government-decree-2014/p-efe9cf2492bb78ddb18ec208 (cited), flemish-heritage-government-decree-2014/p-cbb746f23df7306ca7cdea96 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a648c473-f87d-4f95-9904-21f54f3528fe","kind":"threshold","title":"One excessive excavation cost premium per compulsory excavation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-efe9cf2492bb78ddb18ec208","versionId":"1278865","versionStart":"2016-01-01","quote":"In het kader van een verplicht uit te voeren archeologische opgraving kan hoogstens één premie voor buitensporige opgravingskosten toegekend worden."}],"actor":{"text":"Applicant for compulsory archaeological excavation premium","evidenceIds":["e1"]},"action":{"text":"At most one excessive excavation cost premium may be awarded for a compulsory excavation.","evidenceIds":["e1"]},"quantities":[{"text":"At most one premium.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 11.7.6; version 1278865 (2016-01-01T00:00:00 to ?); batch P1-015 package rq-970ceca8982c51b05d3463c37bb52ab4. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-a649b47f-2cba-4fce-97e2-d0c5ad040f59

- inputSha256: `9f830c71f4d340da59163ae938376fd674483514990c953c9094eee0b51dee9a`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-d9c2c16004c48336cd251d0d (context), flemish-heritage-government-decree-2014/p-3641d4eee29f1692eb6fa4f5 (cited), flemish-heritage-government-decree-2014/p-f31a7d404c83790e195858ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a649b47f-2cba-4fce-97e2-d0c5ad040f59","kind":"financial","title":"Heritage call premium protected-property scope","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3641d4eee29f1692eb6fa4f5","versionId":"1456018","versionStart":"2022-09-15","quote":"De minister kan een erfgoedpremie via oproep toekennen. Projecten worden geselecteerd via een preselectieronde met een jury waarna de geselecteerden een premiedossier kunnen indienen."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3641d4eee29f1692eb6fa4f5","versionId":"1456018","versionStart":"2022-09-15","quote":"Enkel onroerend erfgoed dat in zijn totaliteit beschermd is, komt hiervoor in aanmerking."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3641d4eee29f1692eb6fa4f5","versionId":"1456018","versionStart":"2022-09-15","quote":"De erfgoedpremie via oproep wordt berekend op de aanvaardbare kostenraming met toepassing van de premiepercentages, vermeld in onderafdeling 5."}],"actor":{"text":"Minister and premium applicant","evidenceIds":["e1","e2","e3"]},"action":{"text":"Call premium uses jury preselection; only heritage protected in its entirety qualifies; calculation applies specified premium percentages to accepted estimate.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived Article 11.2.27. (Codex version 1456018; publisher start 2022-09-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801

- inputSha256: `676b9746aa09714fe74da45ff5c1f3ba97f6590993a9be088f1409a854aa4695`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-c917d24742eb9b9326f3d9ef (context), flemish-heritage-government-decree-2014/p-ca96182dff1cc7eb76ef971a (cited), flemish-heritage-government-decree-2014/p-bfd5b4c20648952c51a58139 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801","kind":"obligation","title":"Heritage authorization notice to rights holder or user","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-ca96182dff1cc7eb76ef971a","versionId":"1455966","versionStart":"2023-01-01","quote":"Als een uitdrukkelijke of stilzwijgende toelating wordt verleend, moet de aanvrager in voorkomend geval de zakelijkrechthouder of de gebruiker per beveiligde zending de mededeling bezorgen die te kennen geeft dat de toelating is verleend."}],"actor":{"text":"Applicant","evidenceIds":["e1"]},"action":{"text":"Where applicable, send the rights holder or user notice of explicit or tacit permission by secure delivery.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 4.2.10. (Codex version 1455966; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."]}
```

## lk-a8083196-fa39-4ddb-96a2-7539c692c2e4

- inputSha256: `aabdc14fc7f063eff2477c04c8375501376f0c1eb5deb8569635f99d4e9920a9`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-b31cb4cab469d51deb5f5793 (context), flemish-heritage-government-decree-2014/p-9c82bf749c3857115034677b (cited), flemish-heritage-government-decree-2014/p-35bf5c0cb421b99248dfff61 (context), flemish-heritage-decree-2013/p-7e283504d6da9fccb48f70a7 (context), flemish-heritage-decree-2013/p-c8a4a3d264a87226098f1907 (cited), flemish-heritage-decree-2013/p-17d70a887ea9bba5ba202708 (context), flemish-heritage-government-decree-2014/p-25031aee02581756effd238e (context), flemish-heritage-government-decree-2014/p-49750c41df18e486690dea3e (cited), flemish-heritage-government-decree-2014/p-7286bd402b1b79438f205a89 (context), flemish-heritage-government-decree-2014/p-e60c57b5c54c6146e56e8d18 (context), flemish-heritage-government-decree-2014/p-0e5a990d3a474372ddb8b232 (cited), flemish-heritage-government-decree-2014/p-366c27092409ec55fde17112 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a8083196-fa39-4ddb-96a2-7539c692c2e4","kind":"prohibition","title":"Protected cultural landscape construction threshold","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9c82bf749c3857115034677b","versionId":"1455975","versionStart":"2023-01-01","quote":"De volgende handelingen aan of in beschermde cultuurhistorische landschappen kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9c82bf749c3857115034677b","versionId":"1455975","versionStart":"2023-01-01","quote":"1° het plaatsen van constructies met een minimale grondoppervlakte van 6 m² en een minimale hoogte van 4 meter, met uitzondering van niet-permanente en verplaatsbare constructies binnen een straal van 30 meter rond een vergund of vergund geacht gebouw;"},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-c8a4a3d264a87226098f1907","versionId":"1546587","versionStart":"2026-07-23","quote":"§ 1. Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:\n1° zonder toelating van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt, tenzij ze zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-49750c41df18e486690dea3e","versionId":"1303348","versionStart":"2017-01-01","quote":"Er is geen toelating vereist voor de uitvoering van handelingen aan of in beschermde goederen, als die handelingen uitdrukkelijk van toelating zijn vrijgesteld in een daarvoor opgestelde lijst die bij een overeenkomstig artikel 8.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013 goedgekeurd beheersplan hoort."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0e5a990d3a474372ddb8b232","versionId":"1361343","versionStart":"2019-01-01","quote":"Als voor de handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, een omgevingsvergunning voor de exploitatie van een gedeelde inrichting of activiteit, een vergunning, toelating, machtiging, ontheffing of afwijking overeenkomstig de bepalingen van het Bosdecreet van 13 juni 1990, het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu of het decreet van 25 april 2014 betreffende de omgevingsvergunning vereist is, wordt de aanvraag van een toelating ingediend en behandeld volgens de procedure vermeld in artikel 6.4.4, § 2 en § 3, van het Onroerenderfgoeddecreet van 12 juli 2013."}],"actor":{"text":"Person carrying out works in a protected cultural landscape","evidenceIds":["e1","e2"]},"action":{"text":"Do not start placing a qualifying structure in or on a protected cultural landscape without the standalone authorization of the agency or, where applicable, the recognized heritage municipality.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Both the minimum footprint and minimum height are met; the structure is placed in or on a protected cultural landscape.","evidenceIds":["e1","e2"]},{"text":"The standalone authorization route applies when no other permit, authorization, power, exemption or derogation listed in decree art. 6.4.4 §1 and implementing art. 6.3.1 is required.","evidenceIds":["e3","e5"]}],"exceptions":[{"text":"Non-permanent and movable structures within a radius of 30 metres of a permitted or deemed-permitted building are excepted from this item.","evidenceIds":["e2"]},{"text":"A specific act expressly exempted by the list accompanying a management plan approved under decree art. 8.1.1 does not require the separate heritage authorization.","evidenceIds":["e3","e4"]},{"text":"Where another listed permit is required, the authorization application is dealt with by the integrated procedure under decree art. 6.4.4 §§2–3, rather than the standalone procedure.","evidenceIds":["e5"]}],"quantities":[{"text":"Minimum ground area 6 m² AND minimum height 4 m; both inclusive.","evidenceIds":["e2"]}],"limitations":["Draft reading of archived Article 6.2.6. (Codex version 1455975; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","2026-12-14 targeted correction: arts. 6.2.6(1), 6.2.2, 6.3.1 and decree 6.4.4 read together. Below one threshold or qualifying for this exception does not establish permission under other list items, the protection decision or other planning/environmental legislation. Applicable property-specific plan and permit status must be checked."]}
```

## lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710

- inputSha256: `56ed465079aea5eab3a6d4319345a9133b0578caed9be17534dffa6faccc61ad`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-dfd527d85eb22ef07f06cfcd (context), flemish-heritage-government-decree-2014/p-fcd64420a76bc80ae93d2bda (cited), flemish-heritage-government-decree-2014/p-605529a659812006b0cb54e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710","kind":"deadline","title":"Heritage premium: advance notification of start and work duration","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fcd64420a76bc80ae93d2bda","versionId":"1413727","versionStart":"2020-12-15","quote":"De premienemer brengt het agentschap minstens vijftien dagen op voorhand schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start van de werken of diensten en van de vastgelegde uitvoeringstermijn."}],"actor":{"text":"Premium beneficiary","evidenceIds":["e1"]},"action":{"text":"Notify the agency in writing or via designated digital platform of start and agreed execution period.","evidenceIds":["e1"]},"timing":[{"text":"At least fifteen days in advance.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 11.2.21; version 1413727 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-heritage-government-decree-2014 p-88dd710a28962393d0a5e720 (context by lk-807c8edb-c78c-4986-8277-95ddc27f9184)

```text
De leidend ambtenaar van het agentschap bevestigt het bedrag van de erfgoedpremie of past het aan als het bedrag van de offerte op basis waarvan de werkzaamheden worden gegund, lager is dan de goedgekeurde kostenraming. Het bedrag van de erfgoedpremie wordt in dat geval herberekend op basis van de geselecteerde offerten.
```

### flemish-heritage-government-decree-2014 p-0271f1cea554d337fc53ddc4 (cited by lk-807c8edb-c78c-4986-8277-95ddc27f9184)

```text
De premienemer kan bij de start van de werken of diensten een voorschot van 50 % van de toegekende erfgoedpremie vragen. Hij dient daarvoor schriftelijk of via het daarvoor voorziene digitale platform een aanvraag in bij het agentschap. Die aanvraag bevat, als dat van toepassing is:
1° de bestelling van de werken of diensten;
2° een afschrift van het aanvangsbevel;
3° het borgstellingbewijs;
4° het rekeningnummer waarop de premie moet worden gestort;
5° de data van de werfvergaderingen.
```

### flemish-heritage-government-decree-2014 p-bdf9a33f4a7128579a1a079a (context by lk-807c8edb-c78c-4986-8277-95ddc27f9184)

```text
Het in totaal uit te keren bedrag van een erfgoedpremie ligt niet hoger dan het definitieve premiebedrag dat aan de premienemer is meegedeeld in de toekenning of het besluit van de leidend ambtenaar van het agentschap, als het bedrag van de erfgoedpremie met toepassing van artikel 11.2.35 is verlaagd.
Bij de afrekening van een toegekende erfgoedpremie neemt de premienemer bijgevolg de aanvullende kosten voor de meer- en bijwerken voor zijn rekening voor als het bedrag van de eindafrekening hoger is dan het definitieve premiebedrag dat aan de premienemer is meegedeeld.
```

### flemish-heritage-government-decree-2014 p-12ce13a2bcfa48d9512c7c28 (context by lk-817088d2-f4b7-4c6a-a1ba-68ace2e49878)

```text
Het agentschap beoordeelt de ontvankelijke subsidieaanvraag van het erkende onroerenderfgoeddepot en brengt daarover advies uit aan de minister.
```

### flemish-heritage-government-decree-2014 p-02d7a34c81b894e1c92135f5 (cited by lk-817088d2-f4b7-4c6a-a1ba-68ace2e49878)

```text
Vanaf het sluiten van de beheersovereenkomst moet de zakelijkrechthouder of de beheerder de beheersovereenkomst naleven, zich onderwerpen aan de controle van de naleving ervan en alle gegevens die nodig zijn om de evaluatie van de maatregelen mogelijk te maken aan de beheersdienst ter beschikking stellen.
```

### flemish-heritage-government-decree-2014 p-5bac4a744f9f81e57bce4ed7 (context by lk-817088d2-f4b7-4c6a-a1ba-68ace2e49878)

```text
In de beheerspakketten worden beheersmaatregelen opgenomen, die wezenlijk bijdragen tot de instandhouding en bescherming van de erfgoedkenmerken en de erfgoedwaarden.
De minister bepaalt voor elk beheerspakket de beheersmaatregelen en voorwaarden.
```

### flemish-heritage-government-decree-2014 p-d9a2cba640566331b10c008a (context by lk-81c25356-4c21-4aab-9a77-9875111d1d4f)

```text
Voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet kan een premie voor archeologisch onderzoek van menselijke inhumatieresten worden toegekend als aan al de volgende voorwaarden is voldaan:
1° de archeologische opgraving moet uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit, de code van goede praktijk en de omschrijving in de archeologienota of nota waarvan akte genomen is;
2° de premienemer mag de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie;
3° het bedrag van de premie dat is berekend conform artikel 11.11.4 van dit besluit, op basis van het uitgevoerde onderzoek van menselijke inhumatieresten, bedraagt minstens 25.000 euro.
```

### flemish-heritage-government-decree-2014 p-4cc720d16bdf288ec3e83d65 (cited by lk-81c25356-4c21-4aab-9a77-9875111d1d4f)

```text
De premie voor archeologisch onderzoek van menselijke inhumatieresten wordt berekend door de variabelen die overeenstemmen met het uitgevoerde onderzoek van menselijke inhumatieresten, toe te passen en dat bedrag te vermenigvuldigen met 60%.
De minister stelt de variabelen, vermeld in het eerste lid, vast. Om de premie voor archeologisch onderzoek van menselijke inhumatieresten te berekenen, zijn de variabelen van toepassing die gelden op het moment van de aanvang van de archeologische opgraving.
De premie voor archeologisch onderzoek van menselijke inhumatieresten bedraagt maximaal 500.000 euro.
```

### flemish-heritage-government-decree-2014 p-3af2591d9175b9e3374a1020 (context by lk-81c25356-4c21-4aab-9a77-9875111d1d4f)

```text
Het archeologisch onderzoek van menselijke inhumatieresten mag ook gefinancierd worden met andere overheidsbijdragen. De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan de totale en aangetoonde kostprijs van het archeologisch onderzoek.
```

### flemish-heritage-government-decree-2014 p-9cf4d27a0f8726370bccb463 (context by lk-89c13456-a739-4959-83cc-033e6f04e107)

```text
...
```

### flemish-heritage-government-decree-2014 p-529aad8212086a9a778037f1 (cited by lk-89c13456-a739-4959-83cc-033e6f04e107)

```text
De erfgoedpremie kan worden aangevraagd volgens twee procedures:
1° de standaardprocedure, waarbij maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie;
2° de procedure via oproep, waarbij de werkelijke, aanvaarde, kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie en waarbij de premienemer na toekenning ervan de werkzaamheden moet gunnen en de offertes moet indienen bij het agentschap.
```

### flemish-heritage-government-decree-2014 p-80513826d57eb928397caffd (context by lk-89c13456-a739-4959-83cc-033e6f04e107)

```text
De erfgoedpremie wordt berekend op basis van de aanvaarde kostenraming. Bij de standaardprocedure, vermeld in onderafdeling 8 en 9, wordt maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking genomen.
De minister kan na mededeling aan de Vlaamse Regering beslissen om het maximale bedrag van de aanvaarde kostenraming, vermeld in het eerste lid, te verlagen. Het bedrag van de aanvaarde kostenraming kan niet lager zijn dan 50.000 euro, exclusief btw. De verlaging is van onbepaalde duur en geldt totdat de minister die opheft of wijzigt. Voor ontvankelijke premieaanvragen die ingediend zijn vóór de beslissing tot verlaging of wijziging, wordt het bedrag van de maximale aanvaarde kostenraming toegepast dat gold voor de verlaging of wijziging.
```

### flemish-heritage-government-decree-2014 p-cb052cbe03d786e48850146d (cited by lk-8a636701-8aee-4a95-962b-656af14e6cf8, lk-997efe95-68dc-4667-8d2a-6208181c0ba1, lk-a39c280a-9e1e-4a53-9004-990d59220bd7)

```text
Een premie voor buitensporige opgravingskosten kan worden toegekend voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet.
Om in aanmerking te komen voor een premie voor buitensporige opgravingskosten:
1° moet de archeologische opgraving uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit en de omschrijving in de archeologienota of nota waarvan akte genomen is;
2° mag de premienemer de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie.
```

### flemish-heritage-government-decree-2014 p-50ec3d7bdd948fc56bdb34e4 (cited by lk-8a636701-8aee-4a95-962b-656af14e6cf8, lk-997efe95-68dc-4667-8d2a-6208181c0ba1)

```text
In de volgende gevallen wordt er geen premie voor archeologisch vooronderzoek met ingreep in de bodem toegekend bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013:
1° het is een project in opdracht van de Vlaamse overheid, de Belgische staat, een federale instelling, een andere deelstaat, een provincie, autonoom provinciebedrijf, een provinciaal extern verzelfstandigd agentschap, een gemeente, een autonoom gemeentebedrijf, een intergemeentelijk samenwerkingsverband, een OCMW, een welzijnsvereniging, een sociale huisvestingsmaatschappij;
2° het is een project in opdracht van een nutsbedrijf of van een beheerder van distributienetten, -netwerken of infrastructuur voor openbare nutsvoorzieningen;
3° de opdrachtgever van het project behoort tot de vastgoedsector;
4° het is een project waarbij er een overeenkomst werd gesloten tot eigendomsovergang van een te bouwen, of in aanbouw zijnde huis of appartement, mits het huis of het appartement tot huisvesting of tot beroepsdoeleinden en huisvesting is bestemd en de koper of de opdrachtgever volgens de overeenkomst verplicht is vóór de voltooiing van het gebouw een of meer stortingen te doen.
```

### flemish-heritage-government-decree-2014 p-021d499dd05e11edb897b204 (context by lk-8a636701-8aee-4a95-962b-656af14e6cf8)

```text
Een premie voor archeologisch vooronderzoek met ingreep in de bodem kan worden toegekend voor archeologisch vooronderzoek met ingreep in de bodem bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013.
Om in aanmerking te komen voor een premie voor archeologisch vooronderzoek met ingreep in de bodem :
1° moet het archeologisch vooronderzoek met ingreep in de bodem uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit, de omschrijving in de toelating of de archeologienota waarvan akte is genomen;
2° mag de premienemer de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie.
```

### flemish-heritage-government-decree-2014 p-0fd1508f81da67b19dbf755f (context by lk-8b03454c-a8d3-4347-8f79-7e7d5058fae0)

```text
De aanvrager kan de subsidieaanvraag gelijktijdig indienen met de aanvraag tot erkenning als onroerenderfgoedgemeente, vermeld in artikel 3.2.2.
```

### flemish-heritage-government-decree-2014 p-8fb9997e0e0af8f4e4428df2 (cited by lk-8b03454c-a8d3-4347-8f79-7e7d5058fae0)

```text
De subsidieaanvraag bevat minstens een actueel onroerenderfgoedbeleidsplan.
Het agentschap stelt een modelformulier ter beschikking op zijn website om een subsidie aan te vragen.
```

### flemish-heritage-government-decree-2014 p-6e303573950ab09ff9096e27 (context by lk-8b03454c-a8d3-4347-8f79-7e7d5058fae0)

```text
De subsidieaanvraag is ontvankelijk als ze tijdig wordt ingediend en volledig is.
Als het agentschap vaststelt dat de aanvraag niet alle vereiste elementen, vermeld in artikel 10.1.33 eerste lid, bevat, brengt het de aanvrager binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van de subsidieaanvraag schriftelijk op de hoogte van de ontbrekende elementen.
Als de aanvrager het dossier niet aanvult binnen een termijn van veertien dagen, die ingaat op de dag na de kennisgeving van het verzoek tot aanvulling, wordt de subsidieaanvraag onontvankelijk verklaard. Het agentschap brengt de aanvrager schriftelijk op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-93af13f9cfe0bdeea42077d5 (context by lk-90783a34-b213-47b9-b3b4-0bc03c7dae4c)

```text
De subsidieaanvraag bevat minstens de volgende elementen:
1° een actueel onroerenderfgoedbeleidsplan. Dat onroerenderfgoedbeleidsplan richt zich op de volledige looptijd van de samenwerkingsovereenkomst en omvat ook een actuele omgevingsanalyse;
2° een meerjarenbegroting waarin alle verwachte kosten en opbrengsten van de erkende intergemeentelijke onroerenderfgoeddienst opgenomen zijn, met vermelding van de bijdragen van de gemeenten die ervan deel uitmaken, vermeld in artikel 10.1.3, eerste lid, 2° ;
3° een document waarin minstens al de volgende vragen worden beantwoord:
a) welke expertise binnen de erkende intergemeentelijke onroerenderfgoeddienst aanwezig is;
b) welke initiatieven voor draagvlakverbreding worden genomen;
c) in voorkomend geval, op welke wijze de ondersteuning van erkende onroerenderfgoedgemeenten binnen het werkingsgebied zal worden aangepakt.
Het agentschap stelt hiervoor een modelformulier ter beschikking op zijn website. Als de aanvrager gelijktijdig een erkenning als intergemeentelijke onroerenderfgoeddienst en een subsidie aanvraagt, voegt hij de elementen, vermeld in het eerste lid, bij het modelformulier, vermeld in artikel 3.3.3.
```

### flemish-heritage-government-decree-2014 p-74b10038dce24cfd9db04557 (cited by lk-90783a34-b213-47b9-b3b4-0bc03c7dae4c)

```text
Uiterlijk op 30 april van het jaar waarin de ontvankelijke subsidieaanvraag is ingediend, beslist de minister over de toekenning van de subsidie.
Het agentschap brengt de erkende intergemeentelijke onroerenderfgoeddienst schriftelijk op de hoogte van de beslissing, vermeld in het eerste lid.
```

### flemish-heritage-government-decree-2014 p-798bdbf3d81c48168e9818bb (context by lk-90783a34-b213-47b9-b3b4-0bc03c7dae4c)

```text
Uiterlijk op 1 november van het jaar waarin de subsidieaanvraag is goedgekeurd, ondertekenen het agentschap en de erkende intergemeentelijke onroerenderfgoeddienst waaraan de subsidie is toegekend een samenwerkingsovereenkomst.
De samenwerkingsovereenkomst bevat minstens de volgende elementen:
1° het bedrag van de jaarlijkse subsidie;
2° de looptijd;
3° de rapporteringsverplichtingen met het oog op het jaarlijkse toezicht, vermeld in artikel 10.1.12;
4° de rapporteringsverplichtingen met het oog op de driejaarlijkse evaluatie, vermeld in artikel 10.1.13;
5° een afsprakennota met de te bereiken doelstellingen;
6° de uiterste indieningsdata voor het tussentijds inhoudelijk rapport en het inhoudelijk eindrapport vermeld in artikel 10.1.13.
```

### flemish-heritage-government-decree-2014 p-da82019de8efe7b13f5c36e0 (context by lk-978dc713-d885-47e6-bf37-9d15120b45e3)

```text
De premienemer voert de aangevraagde werken volledig en volgens het goedgekeurde dossier uit. Eventuele wijzigingen moeten vooraf voorgelegd worden aan en goedgekeurd worden door het agentschap.
```

### flemish-heritage-government-decree-2014 p-d30d097e1e11ce7d3a2d0d07 (cited by lk-978dc713-d885-47e6-bf37-9d15120b45e3)

```text
Een premienemer is verplicht om op de werf aan te geven dat een erfgoedpremie is toegekend. De minister kan daarover nadere richtlijnen bepalen.
```

### flemish-heritage-government-decree-2014 p-49b990578d022e01fea68fed (context by lk-978dc713-d885-47e6-bf37-9d15120b45e3)

```text
Het bedrag van de erfgoedpremie dat in totaal uitgekeerd moet worden, ligt niet hoger dan het definitieve premiebedrag dat aan de premienemer is meegedeeld in de beslissing van het agentschap waarbij de aanvraag is goedgekeurd.
Bij de afrekening van een toegekende erfgoedpremie neemt de premienemer bijgevolg de aanvullende kosten voor de meer- en bijwerken voor zijn rekening als het bedrag van de eindafrekening hoger is dan het definitieve premiebedrag dat aan de premienemer is meegedeeld.
```

### flemish-heritage-government-decree-2014 p-f31a7d404c83790e195858ed (context by lk-98744cf4-4fa4-47c3-b7b9-264b4a74ef15, lk-a649b47f-2cba-4fce-97e2-d0c5ad040f59)

```text
Het saldo van de erfgoedpremie kan, nadat de premienemer daar schriftelijk of via het daarvoor voorziene digitale platform toe verzoekt, worden uitbetaald nadat hij het agentschap in het bezit heeft gesteld van:
1° een eindverslag dat, als dat van toepassing is, de volgende documenten bevat:
a) de werfverslagen;
b) het proces-verbaal van de oplevering, aangevuld met een evaluatief relaas van de wijze waarop de aannemers de werken of diensten hebben uitgevoerd;
c) de resultaten of verslagen van onderzoeken, analyses en controles, uitgevoerd tijdens en na de werken;
d) een vergelijkend fotografisch verslag;
e) een opgave van de ontwerper(s), de hoofdaannemer en de onderaannemers met vermelding van de uitgevoerde werken of diensten en contactgegevens;
f) de richtlijnen voor verder beheer en onderhoud met het oog op de opgelegde toestandsrapporten;
g) de as-builtattesten, vermeld in artikel 4.2.9 van de Vlaamse Codex Ruimtelijke Ordening;
h) een beknopte toelichting bij de uitgevoerde werken of diensten en de verwerkte materialen die niet in het premiedossier opgenomen waren;
i) productfiches van de aangewende materialen die niet in het premiedossier vermeld waren;
2° een afrekening, die volgens post gerelateerd is aan de kostenraming;
3° betalingsbewijzen die aantonen dat de werken of diensten die in aanmerking komen voor de erfgoedpremie volledig betaald zijn.
4° als een aanvullende premie van 10%, als vermeld in artikel 11.2.12, § 1, werd toegekend, een uittreksel van een onderhoudslogboek dat betrekking heeft op de periode tussen de aanvraag en de toekenning van de premie.
In de oproep kan de minister de nadere regels voor de inhoud van de in te dienen documenten bepalen.
Na controle van de ingediende stukken en de uitgevoerde werken of diensten door het agentschap wordt de erfgoedpremie, in geval van akkoord, uitbetaald.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-1a8ad461cfc3f39bb19ef64e (cited by lk-98744cf4-4fa4-47c3-b7b9-264b4a74ef15, lk-a39c280a-9e1e-4a53-9004-990d59220bd7)

```text
De premienemer dient het beheersplan of het eindverslag van het voorafgaande onderzoek na oplevering van de opdracht in bij het agentschap en verzoekt schriftelijk of via het daarvoor voorziene digitale platform om de uitbetaling van de onderzoekspremie. Hij voegt ook de nodige betalingsbewijzen toe die aantonen dat de werkzaamheden of diensten die in aanmerking komen voor de premie volledig betaald zijn.
Als het beheersplan wordt goedgekeurd, of als vastgesteld wordt dat het voorafgaand onderzoek correct is uitgevoerd, gaat het agentschap over tot de uitbetaling van de onderzoekspremie.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-1ed86bc489fcfbbe4bf57fa5 (cited by lk-98744cf4-4fa4-47c3-b7b9-264b4a74ef15, lk-997efe95-68dc-4667-8d2a-6208181c0ba1, lk-a39c280a-9e1e-4a53-9004-990d59220bd7)

```text
In de volgende gevallen wordt er geen premie voor buitensporige opgravingskosten toegekend voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013:
1° het is een project in opdracht van de Vlaamse overheid, de Belgische staat, een federale instelling, een andere deelstaat, een provincie, autonoom provinciebedrijf, een provinciaal extern verzelfstandigd agentschap, een gemeente, een autonoom gemeentebedrijf, een intergemeentelijk samenwerkingsverband, een OCMW, een welzijnsvereniging, een sociale huisvestingsmaatschappij;
2° het is een project in opdracht van een nutsbedrijf of van een beheerder van distributienetten, -netwerken of infrastructuur voor openbare nutsvoorzieningen;
3° de opdrachtgever van het project behoort tot de vastgoedsector;
4° het is een project waarbij er een overeenkomst werd gesloten tot eigendomsovergang van een te bouwen, of in aanbouw zijnde huis of appartement, mits het huis of het appartement tot huisvesting of tot beroepsdoeleinden en huisvesting is bestemd en de koper of de opdrachtgever volgens de overeenkomst verplicht is vóór de voltooiing van het gebouw een of meer stortingen te doen.
```

### flemish-heritage-government-decree-2014 p-119ddcca6ba7ae1f2d2ebaf4 (context by lk-a1b10115-2fae-4c13-9457-a6d185faefee)

```text
Op basis van het advies van het agentschap beslist de minister over de erkenning van de intergemeentelijke onroerenderfgoeddienst.
```

### flemish-heritage-government-decree-2014 p-4c3070287d6332dd4df57add (cited by lk-a1b10115-2fae-4c13-9457-a6d185faefee)

```text
De erkende intergemeentelijke onroerenderfgoeddienst rapporteert over de uitvoering van zijn onroerenderfgoedbeleidsplan uiterlijk op 30 april van het tweede en het vijfde jaar van de lokale beleidscyclus, behalve als de aanvraag tot erkenning het jaar voordien werd ingediend.
Als de erkende intergemeentelijke onroerenderfgoeddienst een samenwerkingsovereenkomst als vermeld in artikel 10.1.1 heeft afgesloten, rapporteert de erkende intergemeentelijke onroerenderfgoeddienst, in afwijking van het eerste lid, conform de termijnen bepaald in die samenwerkingsovereenkomst.
```

### flemish-heritage-government-decree-2014 p-49b4984aa0701d94703309c4 (context by lk-a1b10115-2fae-4c13-9457-a6d185faefee)

```text
Als de intergemeentelijke onroerenderfgoeddienst niet voldoet aan de erkenningsvoorwaarden of aan de rapporteringsverplichtingen of als de rapportering manifest onduidelijk is of als de intergemeentelijke onroerenderfgoeddienst onvoldoende aantoont dat hij de vooropgestelde doelstellingen heeft nagestreefd, maakt de minister binnen een termijn van negentig dagen, die ingaat op de dag na de uiterste rapportagedatum vermeld in artikel 3.3.9, per beveiligde zending bezwaar bij de intergemeentelijke onroerenderfgoeddienst. De intergemeentelijke onroerenderfgoeddienst bezorgt, binnen een termijn van zestig dagen, die ingaat op de dag na de ontvangst van het bezwaar, de minister een aangepaste rapportering of een motiverende nota met de redenen waarom bepaalde engagementen niet zijn nagekomen.
```

### flemish-heritage-government-decree-2014 p-2c39ca5babedd770b0edf13f (context by lk-a2964e6e-d022-412f-928d-96ac4a6fbb2b)

```text
Een premienemer dient de aanvraag van een premie voor archeologisch vooronderzoek met ingreep in de bodem in bij het agentschap.
Het aanvraagdossier bevat een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap.
De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen.
```

### flemish-heritage-government-decree-2014 p-297194025d36ab07855d1f0f (cited by lk-a2964e6e-d022-412f-928d-96ac4a6fbb2b)

```text
De premie voor archeologisch vooronderzoek met ingreep in de bodem kan aangevraagd worden vanaf de aktename van de archeologienota tot 120 dagen erna.
Als de archeologienota uitgesteld archeologisch vooronderzoek met ingreep in de bodem als maatregel bevat omdat toepassing is gemaakt van de procedure, vermeld in artikel 5.4.12 tot en met 5.4.19 van het Onroerenderfgoeddecreet van 12 juli 2013, kan de premie pas aangevraagd worden vanaf de aktename van de nota die volgt op de uitvoering van dat uitgestelde vooronderzoek met ingreep in de bodem, tot 120 dagen erna.
```

### flemish-heritage-government-decree-2014 p-02add0d9ea5c60ac718ae954 (context by lk-a2964e6e-d022-412f-928d-96ac4a6fbb2b)

```text
Het agentschap gaat na of de aanvraag voldoet aan artikel 11.10.7. Als de aanvraag onvolledig is, kan het agentschap binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren.
Het agentschap beslist over de aanvraag binnen een termijn van negentig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ontvangen. De aanvrager wordt hiervan schriftelijk op de hoogte gesteld.
In geval van akkoord wordt de premie voor archeologisch vooronderzoek vastgelegd, waarna een afschrift van dit besluit schriftelijk aan de aanvrager wordt bezorgd en het agentschap overgaat tot de uitbetaling van de premie.
```

### flemish-heritage-government-decree-2014 p-bd0d60ea34323f9a86625ceb (context by lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5)

```text
De aanvraag van een toelating als vermeld in artikel 4.1.10/1, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013, wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente waar het onroerend goed ligt.
De aanvraag bevat minstens al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van de erkende onroerenderfgoedgemeente of via het daarvoor voorziene digitale platform;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen;
5° de vermelding van de vermoedelijke datum van het begin en het einde van de handelingen.
```

### flemish-heritage-government-decree-2014 p-4da9103c9bcc56953abc13c3 (cited by lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5)

```text
De erkende onroerenderfgoedgemeente gaat na of voldaan is aan alle voorwaarden, vermeld in artikel 4.2.6, en of de dossiergegevens een onderzoek ten gronde toelaten.
Als de aanvraag onvolledig is of geen onderzoek ten gronde toelaat, kan de erkende onroerenderfgoedgemeente binnen een termijn van twintig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de toelating geacht te zijn geweigerd. De erkende onroerenderfgoedgemeente brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
```

### flemish-heritage-government-decree-2014 p-1680c77ef0978984a66b57a0 (context by lk-a3758a1b-af31-43ea-9c6a-a3d3103b36c5)

```text
Het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente neemt een beslissing over de aanvraag binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ingediend.
Als geen beslissing is genomen binnen de termijn, vermeld in het eerste lid, wordt de toelating geacht te zijn goedgekeurd.
De beslissing vermeldt de voorwaarden die van toepassing zijn.
Als de toelating voor een bepaalde duur wordt verleend, vermeldt de beslissing de duur van de toelating en de reden daarvoor.
```

### flemish-heritage-government-decree-2014 p-36d769862251ffbb050f7b50 (context by lk-a6010b72-2277-4e65-a5e6-b5186ace6219)

```text
De minister lanceert een projectoproep als vermeld in artikel 10.3.2, minstens op de website van het agentschap.
In de projectoproep bepaalt de minister al de volgende elementen:
1° het thema, de doelstellingen en de doelgroep van de oproep;
2° het subsidiepercentage;
3° het maximumbedrag van de subsidie;
4° de subsidiabele en niet-subsidiabele projectkosten;
5° de maximale duurtijd en de uiterste startdatum van de projecten;
6° het totaalbudget dat beschikbaar is om de oproep tot projectsubsidieaanvragen te financieren;
7° de deelnemingsvoorwaarden;
8° de beoordelingscriteria, eventueel aangevuld met bijkomende beoordelingscriteria zoals vermeld in artikel 10.3.8, tweede lid;
9° de volgende elementen van de aanvraag- en selectieprocedure:
a) de indieningstermijn voor het aanvraagdossier;
b) de dossiersamenstelling van de subsidieaanvraag;
c) de selectieprocedure, en in voorkomend geval, de samenstelling en de nadere regels voor de werking en de organisatie van de jury;
d) de uiterste datum van de selectiebeslissing vermeld in artikel 10.3.10;
e) de wijze van openbaarmaking van de geselecteerde projecten;
10° de eventuele nadere regels over:
a) de uitvoering van en de rapportage over de voortgang van het project en de termijn waarin het inhoudelijk en financiële eindrapport vermeld in artikel 10.3.13, moet worden ingediend;
b) het toezicht op de aanwending van de subsidie en de uitbetaling van de subsidie.
```

### flemish-heritage-government-decree-2014 p-44b62fc537ca20622ba62e10 (cited by lk-a6010b72-2277-4e65-a5e6-b5186ace6219)

```text
Uiterlijk vóór de indieningstermijn in de projectoproep is verstreken, dient de aanvrager schriftelijk of via het daarvoor voorziene digitale platform een aanvraagdossier in bij het agentschap.
Het aanvraagdossier bevat al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een inhoudelijke beschrijving van het project, die al de volgende gegevens bevat:
a) een omschrijving van de probleemstelling, vraagstelling, nood of opportuniteit die aanleiding geeft tot het project;
b) een omschrijving van een of meer doelgroepen;
c) een uitwerking van de doelstellingen en de visie van het project in functie van de beoogde meerwaarde voor de doelgroep(en);
3° een motivatie waaruit blijkt dat het project voldoet aan de deelnemingsvoorwaarden, het thema en de doelstellingen vermeld in de projectoproep;
4° een plan van aanpak, dat al de volgende gegevens bevat:
a) de totale uitvoeringstermijn van het project;
b) een stappenplan met timing en opgave van de verschillende fasen, de beoogde tussentijdse resultaten en de mijlpalen van het project;
c) de uitvoerders van het project en de personen of organisaties die erbij betrokken zijn of zullen worden in functie van hun bijdrage in de verschillende fasen;
5° een financieel plan, dat al de volgende gegevens bevat:
a) de hoofdlijnen van de begroting voor het project;
b) een raming van de benodigde personeels- en werkingsmiddelen;
c) de financieringswijze van alle kosten die inherent zijn aan het project;
d) de opgave van subsidies die al zijn verkregen, of die nog te verwachten of nog aan te vragen zijn, en die de aanvrager op grond van andere wetgeving of reglementering dan dit besluit heeft verkregen of kan verkrijgen, en welke andere actoren het project mee bekostigen.
Het agentschap gaat na of het aanvraagdossier alle elementen, vermeld in het tweede lid, bevat en of de aanvraag voldoet aan de deelnemingsvoorwaarden vermeld in de projectoproep. Als het agentschap vaststelt dat de aanvraag niet alle elementen vermeld in het tweede lid bevat, kan het agentschap de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarin dat moet gebeuren. In de projectoproep vermeld in artikel 10.3.2, kan de termijn bepaald worden waarin het agentschap om ontbrekende gegevens of documenten kan verzoeken.
Als de aanvrager nalaat de ontbrekende gegevens of documenten in te dienen binnen de termijn vermeld in het verzoek tot aanvulling, vermeld in het derde lid of niet voldoet aan de deelnemingsvoorwaarden, wordt de aanvraag onontvankelijk verklaard . Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
```

### flemish-heritage-government-decree-2014 p-98c6f44056d44dea4cedb7bf (context by lk-a6010b72-2277-4e65-a5e6-b5186ace6219)

```text
De ontvankelijke projectvoorstellen worden beoordeeld op basis van de volgende criteria:
1° de inhoudelijke kwaliteit van het project;
2° de bijdrage van het project aan de vergroting van het maatschappelijke draagvlak voor de erfgoedzorg en de positieve impact op de beoogde doelgroep of doelgroepen;
3° de maatschappelijke relevantie van het project en de voorbeeldfunctie van het project;
4° de kwaliteit van de organisatiestructuur en het projectmanagement;
5° de financiële haalbaarheid van het project.
De minister kan in de projectoproep de criteria verduidelijken of bijkomende criteria bepalen over het thema, de doelstellingen en de doelgroep van de oproep. De minister kan in de projectoproep daarvoor eventuele bijkomende bewijsdocumenten bepalen die deel uitmaken van het aanvraagdossier.
```

### flemish-heritage-government-decree-2014 p-820345ccf8b2d808f58f2cd6 (context by lk-a648c473-f87d-4f95-9904-21f54f3528fe)

```text
De archeologische opgraving mag ook gefinancierd worden met andere overheidsbijdragen. De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan het product van de forfaitaire basiskosten en de variabelen die overeenstemmen met de aangetroffen toestand, zoals vastgesteld door de minister.
```

### flemish-heritage-government-decree-2014 p-efe9cf2492bb78ddb18ec208 (cited by lk-a648c473-f87d-4f95-9904-21f54f3528fe)

```text
In het kader van een verplicht uit te voeren archeologische opgraving kan hoogstens één premie voor buitensporige opgravingskosten toegekend worden.
```

### flemish-heritage-government-decree-2014 p-cbb746f23df7306ca7cdea96 (context by lk-a648c473-f87d-4f95-9904-21f54f3528fe)

```text
Een premienemer dient de aanvraag voor een premie voor buitensporige opgravingskosten in bij het agentschap.
Het aanvraagdossier bevat een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap.
De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen.
```

### flemish-heritage-government-decree-2014 p-d9c2c16004c48336cd251d0d (context by lk-a649b47f-2cba-4fce-97e2-d0c5ad040f59)

```text
Na afloop van de werken of diensten bezorgt de premienemer het agentschap een gedocumenteerd overzicht van de uitgevoerde werken of diensten en vraagt hij schriftelijk of via het daarvoor voorziene digitale platform de uitbetaling van de premie. De premienemer voegt bij de aanvraag in voorkomend geval de nodige betalingsbewijzen die aantonen dat de werken of diensten die in aanmerking komen voor de premie, volledig betaald zijn.
Na controle van de ingediende stukken en van de uitgevoerde werken of diensten door het agentschap wordt de erfgoedpremie uitbetaald.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-3641d4eee29f1692eb6fa4f5 (cited by lk-a649b47f-2cba-4fce-97e2-d0c5ad040f59)

```text
De minister kan een erfgoedpremie via oproep toekennen. Projecten worden geselecteerd via een preselectieronde met een jury waarna de geselecteerden een premiedossier kunnen indienen.
Enkel onroerend erfgoed dat in zijn totaliteit beschermd is, komt hiervoor in aanmerking.
De erfgoedpremie via oproep wordt berekend op de aanvaardbare kostenraming met toepassing van de premiepercentages, vermeld in onderafdeling 5.
In afwijking van artikel 11.2.1, eerste lid, kunnen energiebesparende maatregelen, beveiligingswerkzaamheden en werken of diensten die opgelegd zijn door andere regelgeving of bijdragen aan de doelstelling, vermeld in de oproep ook in aanmerking komen voor een erfgoedpremie via oproep als dit bepaald is in de oproep en als voldaan is aan de voorwaarden daarin.
```

### flemish-heritage-government-decree-2014 p-c917d24742eb9b9326f3d9ef (context by lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
Het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente maakt de beslissing vermeld in artikel 4.2.8 binnen een ordetermijn van tien dagen, die ingaat op de dag na de datum van de beslissing of de dag na het verstrijken van de termijn, vermeld in artikel 4.2.8, eerste lid, als volgt bekend:
1° het brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de uitdrukkelijke of stilzwijgende beslissing;
2° de beslissing wordt ingeschreven in de databank van toelatingen en adviezen, vermeld in artikel 6.5.1.
```

### flemish-heritage-government-decree-2014 p-ca96182dff1cc7eb76ef971a (cited by lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
Als een uitdrukkelijke of stilzwijgende toelating wordt verleend, moet de aanvrager in voorkomend geval de zakelijkrechthouder of de gebruiker per beveiligde zending de mededeling bezorgen die te kennen geeft dat de toelating is verleend.
```

### flemish-heritage-government-decree-2014 p-bfd5b4c20648952c51a58139 (context by lk-a6e78ffd-32bc-4cda-90bd-51b2e7591801)

```text
Als dat opgenomen is in de voorwaarden van de toelating, meldt de aanvrager de start en het einde van de uitvoering van de werken aan het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente. De werken worden uitgevoerd overeenkomstig de voorwaarden die bepaald zijn in de toelating.
```

### flemish-heritage-government-decree-2014 p-b31cb4cab469d51deb5f5793 (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
In het eerste lid wordt verstaan onder aard- en nagelvast: duurzaam met de grond of met gebouwen of constructies verenigd.
Als voor de handelingen, vermeld in het eerste lid, ook een toelating vereist is omwille van een bescherming als monument, cultuurhistorisch landschap of archeologische site, geldt de meldingsprocedure, vermeld in artikel 6.3.12, niet.
```

### flemish-heritage-government-decree-2014 p-9c82bf749c3857115034677b (cited by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
De volgende handelingen aan of in beschermde cultuurhistorische landschappen kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° het plaatsen van constructies met een minimale grondoppervlakte van 6 m² en een minimale hoogte van 4 meter, met uitzondering van niet-permanente en verplaatsbare constructies binnen een straal van 30 meter rond een vergund of vergund geacht gebouw;
2° het slopen, verbouwen of heropbouwen van constructies die als erfgoedelement zijn opgenomen of als karakteristiek gebouw zijn aangegeven in beschermingsbesluit;
3° het aanbrengen, vervangen of wijzigen van opschriften, publiciteitsinrichtingen of uithangborden, met uitzondering van verkiezingspubliciteit en met uitzondering van publiciteitsinrichtingen, waarbij wordt bekendgemaakt dat het goed te koop of te huur is, op voorwaarde dat de totale maximale oppervlakte niet meer bedraagt dan 4 m²;
4° het plaatsen of wijzigen van bovengrondse nutsvoorzieningen en leidingen;
5° het plaatsen of wijzigen van afsluitingen, met uitzondering van gladde schrikdraad en prikkeldraad ten behoeve van veekering;
6° het aanleggen, structureel en fundamenteel wijzigen of verwijderen van wegen en paden;
7° het vellen of beschadigen van bomen en struiken of kleine landschapselementen die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan, en elke handeling die een wijziging van de groeiplaats en groeivorm van de bomen en de struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan tot gevolg kan hebben;
8° het aanleggen of wijzigen van verharding met een minimale gezamenlijke grondoppervlakte van 30 m² of het uitbreiden van bestaande verhardingen met minimaal 30 m²;
9° het plaatsen of wijzigen van straatmeubilair, met uitzondering van niet-aard- en niet-nagelvaste elementen en verkeersborden vermeld in artikel 65 van het Koninklijk Besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
10° het aanleggen van sport- en spelinfrastructuur of parkeerplaatsen;
11° het fundamenteel en structureel wijzigen van de aanleg van tuinen of parken met erfgoedwaarde en begraafplaatsen;
12° het organiseren van grote evenementen, die het normaal gebruik van het beschermd cultuurhistorisch landschap overstijgen;
13° het scheuren van grasland of het omzetten van grasland in akkerland van:
1) historisch permanent grasland: een halfnatuurlijke vegetatie die bestaat uit grasland dat gekenmerkt wordt door het langdurig grondgebruik als graasweide, hooiland of wisselweide met cultuurhistorische waarde of met een soortenrijke vegetatie van kruiden en grassoorten waarbij het milieu meestal wordt gekenmerkt door de aanwezigheid van sloten, greppels, poelen, uitgesproken microreliëf, bronnen of kwelzones;
2) overig grasland in de groengebieden, parkgebieden, buffergebieden, bosgebieden, valleigebieden, brongebieden, agrarische gebieden met ecologisch belang, agrarische gebieden met bijzondere waarde, natuurontwikkelingsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen met als overdruk overstromingsgebied, wachtbekkens en militaire domeinen, ontginningsgebieden die een van de bestemmingen, vermeld in dit artikel, als nabestemming hebben, op de plannen van aanleg en de ruimtelijke uitvoeringsplannen met toepassing van de VCRO;
3) overig grasland in de beschermde duingebieden, aangewezen met toepassing van het decreet van 14 juli 1993 houdende maatregelen tot bescherming van de kustduinen;
14° het plaatsen of wijzigen van oeverbeschoeiing.
```

### flemish-heritage-government-decree-2014 p-35bf5c0cb421b99248dfff61 (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
Het agentschap of, in voorkomend geval, het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente maakt de beslissing binnen een ordetermijn van tien dagen, die ingaat op de dag na de datum van de beslissing of de dag na het verstrijken van de termijn, vermeld in artikel 6.3.5, eerste lid, als volgt bekend:
1° het agentschap of, in voorkomend geval, het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de uitdrukkelijke of stilzwijgende beslissing;
2° als het gaat om een beslissing van het agentschap wordt een afschrift van die uitdrukkelijke beslissing of een kennisgeving van de stilzwijgende beslissing gelijktijdig en schriftelijk aan de gemeente bezorgd, en wordt die beslissing ingeschreven in de databank van toelatingen en adviezen, vermeld in artikel 6.5.1;
3° als het gaat om een beslissing van het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente wordt die beslissing ingeschreven in de databank van toelatingen en adviezen, vermeld in artikel 6.5.1.
```

### flemish-heritage-decree-2013 p-7e283504d6da9fccb48f70a7 (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
De Vlaamse Regering kan binnen de perken van de daartoe op de begroting van de Vlaamse Gemeenschap beschikbare kredieten :
1° subsidies toekennen aan erkende onroerenderfgoedgemeenten, erkende intergemeentelijke onroerenderfgoeddiensten, erkende onroerenderfgoeddepots en andere actoren die bijdragen aan het onroerenderfgoedbeleid;
2° beheersovereenkomsten sluiten met de zakelijkrechthouder of de beheerder van een archeologische site, monument, een of meer percelen in een cultuurhistorisch landschap, stads- of dorpsgezicht of erfgoedlandschap en in het kader van de beheersovereenkomst subsidies toekennen;
3° projectsubsidies toekennen.
De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-c8a4a3d264a87226098f1907 (cited by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
§ 1. Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:
1° zonder toelating van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt, tenzij ze zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd;
2° in geval van handelingen aan of in beschermde stads- of dorpsgezichten, zonder een voorafgaande melding bij het college van burgemeester en schepenen van de gemeente waar het beschermde goed ligt tenzij zij zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd.
De Vlaamse Regering bepaalt de nadere regels voor het aanvragen en afleveren van de toelating en melding.
```

### flemish-heritage-decree-2013 p-17d70a887ea9bba5ba202708 (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
§ 2. Als voor handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden vereist is, wint de vergunningverlenende overheid in eerste aanleg advies in bij het agentschap overeenkomstig de procedurebepalingen van het decreet van 25 april 2014 betreffende de omgevingsvergunning. Dit advies heeft de gevolgen als omschreven in artikel 4.3.3 en 4.3.4 van de VCRO. Het advies toetst de voorliggende handelingen aan het actief- en passiefbehoudsbeginsel alsook aan de bepalingen van het individuele beschermingsbesluit van het betrokken onroerend erfgoed en in voorkomend geval aan de beheersdoelstellingen die zijn opgenomen in het goedgekeurde beheersplan van het onroerend erfgoed in kwestie.
```

### flemish-heritage-government-decree-2014 p-25031aee02581756effd238e (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
De nota, opgemaakt overeenkomstig artikel 5.4.16 van het Onroerenderfgoeddecreet van 12 juli 2013, bevat, naast de gegevens, vermeld in het voormelde artikel, de volgende bijkomende gegevens:
1° de naam en het adres van de initiatiefnemer;
2° het erkenningsnummer van de erkende archeoloog;
3° de woonplaats of maatschappelijke zetel van de erkende archeoloog;
4° een gegeorefereerd plan waarop de betrokken percelen, de precieze plaats van het archeologisch vooronderzoek en de geplande werken nauwkeurig worden afgelijnd;
5° de aanleiding voor het archeologisch vooronderzoek;
6° de doelstellingen en de te beantwoorden onderzoeksvragen van het archeologisch vooronderzoek;
7° de uitvoeringswijze van het archeologisch vooronderzoek;
8° de naam van de andere personen dan de erkende archeoloog die bij het archeologisch vooronderzoek betrokken zijn;
9° de resultaten van het archeologisch vooronderzoek, overeenkomstig de bepalingen daarover in de code van goede praktijk;
10° de volgende gegevens van de zakelijkrechthouder en de gebruiker van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek:
a) de naam;
b) het adres of de maatschappelijke zetel;
11° de bewaarplaats van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek;
12° plannen, kaarten, tekeningen, foto's, lijsten, formulieren en ander illustratief materiaal, noodzakelijk voor een goed begrip van de archeologienota.
```

### flemish-heritage-government-decree-2014 p-49750c41df18e486690dea3e (cited by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
Er is geen toelating vereist voor de uitvoering van handelingen aan of in beschermde goederen, als die handelingen uitdrukkelijk van toelating zijn vrijgesteld in een daarvoor opgestelde lijst die bij een overeenkomstig artikel 8.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013 goedgekeurd beheersplan hoort.
Als een toelating vereist is voor de uitvoering van handelingen aan of in beschermde goederen die niet uitdrukkelijk van toelating zijn vrijgesteld in een daarvoor opgestelde lijst die bij een overeenkomstig artikel 8.1.1 of artikel 8.1.3 van het Onroerenderfgoeddecreet van 12 juli 2013 goedgekeurd beheersplan hoort, is een motivering die voortbouwt op het goedgekeurde beheersplan verplicht.
```

### flemish-heritage-government-decree-2014 p-7286bd402b1b79438f205a89 (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
...
```

### flemish-heritage-government-decree-2014 p-e60c57b5c54c6146e56e8d18 (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
Het beroepschrift wordt schriftelijk ingediend binnen een termijn van dertig dagen, die ingaat op de dag na de kennisgeving van de beslissing van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente over:
1° het weigeren van een toelating voor archeologisch vooronderzoek met ingreep in de bodem of het koppelen van voorwaarden daaraan;
2° het akte nemen van de archeologienota, het niet akte nemen daarvan of het koppelen van voorwaarden daaraan;
3° het akte nemen van de nota, het niet akte nemen daarvan of het koppelen van voorwaarden daaraan;
4° het weigeren van een toelating voor een archeologisch vooronderzoek met ingreep in de bodem of een archeologische opgraving met het oog op wetenschappelijke vraagstellingen of het koppelen van voorwaarden daaraan.
Het beroepschrift bestaat minstens uit een gemotiveerd verzoekschrift met vermelding van de datum en het referentienummer van de bestreden beslissing.
Het beroepschrift wordt gedagtekend en ondertekend door de indiener van het beroep of door zijn raadsman. Als de woonplaatskeuze wordt gedaan bij de raadsman van de indiener van het beroep, wordt dat ook in het beroepschrift aangegeven.
De indiener van het beroep kan bij het beroepschrift de bewijsstukken voegen die hij nodig acht. De bewijsstukken worden door de indiener van het beroep gebundeld en op een inventaris ingeschreven.
```

### flemish-heritage-government-decree-2014 p-0e5a990d3a474372ddb8b232 (cited by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
Als voor de handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, een omgevingsvergunning voor de exploitatie van een gedeelde inrichting of activiteit, een vergunning, toelating, machtiging, ontheffing of afwijking overeenkomstig de bepalingen van het Bosdecreet van 13 juni 1990, het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu of het decreet van 25 april 2014 betreffende de omgevingsvergunning vereist is, wordt de aanvraag van een toelating ingediend en behandeld volgens de procedure vermeld in artikel 6.4.4, § 2 en § 3, van het Onroerenderfgoeddecreet van 12 juli 2013.
Als voor de handelingen aan of in beschermde goederen geen omgevingsvergunning, geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking zoals vermeld in het eerste lid vereist is, wordt de aanvraag van een toelating voor handelingen aan of in beschermde monumenten, beschermde cultuurhistorische landschappen of beschermde archeologische sites ingediend en behandeld volgens de procedure vermeld in artikel 6.3.2 tot en met 6.3.11 van dit besluit.
```

### flemish-heritage-government-decree-2014 p-366c27092409ec55fde17112 (context by lk-a8083196-fa39-4ddb-96a2-7539c692c2e4)

```text
De aanvrager mag alleen gebruik maken van de toelating, als hij niet binnen een termijn van dertig dagen, die ingaat op de dag na de dag van aanplakking of op de dag na de dag waarop de laatste belanghebbende de mededeling, vermeld in artikel 6.3.7, 2°, heeft ontvangen, op de hoogte is gebracht van de instelling van een schorsend administratief beroep, als vermeld in artikel 6.3.14.
```

### flemish-heritage-government-decree-2014 p-dfd527d85eb22ef07f06cfcd (context by lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710)

```text
De minister beslist na inhoudelijk akkoord van het agentschap met het premiedossier over de toekenning van de premie binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie. Het agentschap heeft de delegatie om binnen dezelfde termijn te beslissen over de toekenning van premies tot en met 50.000 euro. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing, in voorkomend geval samen met de beslissing van het agentschap over de toelating voor de aangevraagde handelingen.
Als het premiedossier onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. De termijn vermeld in het eerste lid wordt geschorst tijdens de voormelde termijn voor het toevoegen van ontbrekende gegevens of documenten. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als het premiedossier niet in aanmerking komt voor een erfgoedpremie volgens de standaardprocedure of als de waarborgen voor een vakkundige uitvoering onvoldoende worden geacht, weigert het agentschap de aanvraag binnen een termijn van 120 dagen, die ingaat op de dag na de indiening van de aanvraag van een erfgoedpremie. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-fcd64420a76bc80ae93d2bda (cited by lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710)

```text
De premienemer start op straffe van verval van de premie met de werken of diensten binnen een termijn van één jaar, die ingaat op de dag na de beslissing vermeld in artikel 11.2.20, eerste lid. In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming van het agentschap kan die termijn eenmalig verlengd worden met maximaal één jaar. Daarvoor richt de premienemer vóór de termijn verstreken is, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap.
De premienemer brengt het agentschap minstens vijftien dagen op voorhand schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start van de werken of diensten en van de vastgelegde uitvoeringstermijn.
In geval van verval van de premie zoals vermeld in het eerste lid, kan de premienemer voor dezelfde werken of diensten geen nieuwe premie aanvragen gedurende een periode van een jaar, die ingaat op de dag na het verstrijken van de termijn van één jaar of de verlengde termijn vermeld in het eerste lid
```

### flemish-heritage-government-decree-2014 p-605529a659812006b0cb54e0 (context by lk-ab2f2a28-9f87-4ce9-a5fd-0a579f92b710)

```text
Bij de uitbetaling van de erfgoedpremie volgens de standaardprocedure wordt alleen rekening gehouden met de werken of diensten die werkelijk en volgens de regels van de kunst en volgens de beslissing vermeld in artikel 11.2.20 uitgevoerd zijn, en die, in voorkomend geval, bewezen kunnen worden aan de hand van betalingsbewijzen.
```

