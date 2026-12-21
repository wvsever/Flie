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
  "seconds": 8.4,
  "detail": "run by the remote factory executor at 3205461780bab2bf7f80fb2e79e6c0798892f1be"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.3,
  "detail": "run by the remote factory executor at 3205461780bab2bf7f80fb2e79e6c0798892f1be"
 }
]
```

## lk-8748ce22-93c8-4aee-b9c3-362b725f28fc

- inputSha256: `c3aa5c2c54b861db48e9a71f28062c682fd8fc98519800d300629f9efd2453ed`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-794cdb4818d644fb950addef (context), flemish-energy-decree-2009/p-e3a5f79baf5c9e7e478f5bfe (cited), flemish-energy-decree-2009/p-9c18a48977803fd916414ca1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8748ce22-93c8-4aee-b9c3-362b725f28fc","kind":"reference","title":"EPB reporter examination and recognition sanctions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e3a5f79baf5c9e7e478f5bfe","versionId":"1540877","versionStart":"2026-03-21","quote":"§ 1. Onverminderd artikel 13.4.7 kan het VEKA verslaggevers die herhaaldelijk fouten maken, verplichten om binnen een door het agentschap vastgestelde termijn te slagen voor een door of namens het agentschap georganiseerd examen. Verslaggevers die binnen deze termijn niet slagen voor dit examen, worden in hun activiteiten geschorst totdat zij alsnog slagen voor het examen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e3a5f79baf5c9e7e478f5bfe","versionId":"1540877","versionStart":"2026-03-21","quote":"Het VEKA kan tevens verslaggevers die blijk geven van kennelijke onbekwaamheid, die de erkenningsvoorwaarden niet naleven of die activiteiten uitvoeren die in strijd zijn met de bepalingen van artikel 11.1.6/1, § 1, tweede lid, schorsen in hun activiteiten, vermeld in dit decreet, voor een termijn die het VEKA zelf bepaalt, of de erkenning als verslaggever definitief intrekken. De Vlaamse Regering kan de gevallen bepalen waarbij vooraleer de schorsing van een verslaggever wordt opgeheven, hij dient te slagen voor een door of namens het VEKA georganiseerd examen."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-e3a5f79baf5c9e7e478f5bfe","versionId":"1540877","versionStart":"2026-03-21","quote":"Wanneer de verslaggever een rechtspersoon is, kan het VEKA de sanctie, vermeld in het eerste en tweede lid, opleggen aan één of meer van de natuurlijke personen, vermeld in artikel 1.1.3, 127°."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-e3a5f79baf5c9e7e478f5bfe","versionId":"1540877","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan bijkomende voorwaarden koppelen aan de opheffing van een schorsing."}],"actor":{"text":"EPB reporters and, for legal-person reporters, specified natural persons.","evidenceIds":["e1"]},"action":{"text":"Article 13.4.7/1 permits VEKA to require repeatedly erring reporters to pass an examination within a set period; failure suspends activities until passing. Manifest incompetence, recognition-condition breaches or specified prohibited activities may lead to suspension or permanent withdrawal of recognition. Additional examination or lifting conditions may apply.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","Do not apply to ordinary construction contractors; verify recognition conditions, designated individuals and implementing rules.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-8b77383c-6e1d-43e2-a8db-1705ea7b8b21

- inputSha256: `9943cf2e4ebae57496e29a095c47e8a6c54ee4009edca61cd4337b18e963f364`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-9635a8fa0ba191f566d7932c (context), flemish-energy-decree-2009/p-497edb20c37c846feb0fc88a (cited), flemish-energy-decree-2009/p-fc5712f058a013e3bd118ede (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b77383c-6e1d-43e2-a8db-1705ea7b8b21","kind":"obligation","title":"Distribution operator tariff proposal submission","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-497edb20c37c846feb0fc88a","versionId":"1540842","versionStart":"2026-03-21","quote":"§ 1. De distributienetbeheerders stellen hun tariefvoorstellen op met inachtneming van de tariefmethodologie en dienen die in bij de Vlaamse Nutsregulator, met inachtneming van de indienings- en goedkeuringsprocedure voor de tariefvoorstellen."}],"actor":{"text":"Distribution network operator","evidenceIds":["e1"]},"action":{"text":"Prepare tariff proposals in accordance with tariff methodology and submit to regulator in accordance with submission and approval procedure.","evidenceIds":["e1"]},"limitations":["Article 4.1.33. assigned blocks 1–1. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-8b996ccc-beec-4096-bd5a-190ece17136b

- inputSha256: `dc4b889f94ff063430f8ba699d4addaa21700082e985a30e78b6be01a522d8de`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-49041fa4362dc9863743682a (context), flemish-energy-decree-2009/p-1d65ecf8b3f572f488af298b (cited), flemish-energy-decree-2009/p-19a95751910eb38ac8ff654e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b996ccc-beec-4096-bd5a-190ece17136b","kind":"deadline","title":"Historical operating company governance transition","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1d65ecf8b3f572f488af298b","versionId":"1507479","versionStart":"2025-01-01","versionEnd":"2999-12-31","quote":"De werkmaatschappij past tegen uiterlijk 1 april 2019 de statuten en de samenstelling van haar raad van bestuur aan de voorwaarden, vermeld in artikel 4.1.5/1, aan. Als de werkmaatschappij de statuten of de samenstelling van de raad van bestuur niet aanpast, dan kan de Vlaamse Nutsregulator de toestemming, vermeld in artikel 4.1.5, eerste lid, intrekken."}],"actor":{"text":"Operating company","evidenceIds":["e1"]},"action":{"text":"Adapt articles of association and board composition to referenced conditions; regulator may withdraw consent if not adapted.","evidenceIds":["e1"]},"timing":[{"text":"By 1 April 2019.","evidenceIds":["e1"]}],"limitations":["Article 15.3.5/17. assigned blocks 1–1. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-8c72efbb-8322-4a04-a1e9-92b77194d04b

- inputSha256: `efe096422064c52ac8d823530c781475963caa39ebd417dc86e9f3f4e49140f8`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ad8261f934ec6cc278ea44e9 (context), flemish-energy-decree-2009/p-c6cf87c17d29888d8de1e246 (cited), flemish-energy-decree-2009/p-06a1aecf56c833c4b42cc6e3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c72efbb-8322-4a04-a1e9-92b77194d04b","kind":"reference","title":"VEKA grant database purposes and identifiers","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"§ 1. Het VEKA houdt een databank voor premies en subsidies bij. In die databank worden gegevens bewaard en verwerkt die noodzakelijk zijn voor de voorbereiding, ondersteuning, monitoring en evaluatie van het Vlaamse energie- en klimaatbeleid, voor de aanvraag, toekenning of weigering, uitbetaling en terugvordering van de door of krachtens dit decreet ingevoerde premies en subsidies, voor de correcte toepassing van de voorschriften die op die premies en subsidies van toepassing zijn, voor het voorkomen, detecteren en vaststellen van energiefraude, en om te voldoen aan de rapporteringsverplichtingen die op de diensten van de Vlaamse overheid rusten. Die gegevens omvatten persoons- en identificatiegegevens van natuurlijke personen en rechtspersonen die een dergelijke premie of subsidie aanvragen of hebben aangevraagd, en gegevens over de investeringen waarvoor een premie of subsidie werd aangevraagd en verkregen. De Vlaamse Regering bepaalt binnen die grenzen welke gegevens van welke natuurlijke personen en rechtspersonen in de databank worden bijgehouden, verwerkt, doorgestuurd en opgenomen. Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het BIS-nummer opgevraagd en verwerkt worden in het kader van de behandeling van premie- of subsidieaanvragen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"De databank, vermeld in het eerste lid, heeft de volgende doelstellingen:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"1° de voorbereiding en uitvoering van het Vlaamse energie- en klimaatbeleid ondersteunen, en dat beleid monitoren en evalueren;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"2° voldoen aan de rapporteringsvereisten voor energie en klimaat die in de federale, gewestelijke en Europese regelgeving zijn opgenomen;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"3° de Vlaamse en Europese doelstellingen voor energie- en klimaatbeleid monitoren;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"4° data over energie en klimaat voor communicatie en sensibilisering ter beschikking stellen;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"5° data aanleveren voor beleidsmatig wetenschappelijk onderzoek rond energie en klimaat;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"6° informatie ter beschikking stellen om informatievragen rond energie, klimaat, premies en subsidies te beantwoorden;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"7° aangevraagde en toegekende premies en subsidies controleren;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"8° informatie ter beschikking stellen om natuurlijke personen en rechtspersonen actief te kunnen informeren over premies en subsidies;"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"9° energiefraude opsporen en detecteren."}],"actor":{"text":"VEKA and Flemish Government","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"action":{"text":"Maintain grant and subsidy database for specified policy, administration, reporting, monitoring, research and anti-fraud purposes; process necessary applicant and investment data within delegated scope.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"limitations":["Article 12.4.1 §1. Unique identification may use enterprise, national register or BIS number for grant processing; not a general right for Flie to collect those identifiers.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-8dadbdbb-cb05-4d31-8e17-d3d24bed622a

- inputSha256: `d12bf6367ce16638edaa336e965da3dec074a2a8d452c9e0af5f8d0dab4fceaa`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-c6cf87c17d29888d8de1e246 (context), flemish-energy-decree-2009/p-06a1aecf56c833c4b42cc6e3 (cited), flemish-energy-decree-2009/p-ec3a77efd7707ea570e9674e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8dadbdbb-cb05-4d31-8e17-d3d24bed622a","kind":"reference","title":"Restricted access to VEKA grant database","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-06a1aecf56c833c4b42cc6e3","versionId":"1499898","versionStart":"2024-04-19","quote":"§ 2. De gegevens in de databank voor premies en subsidies zijn alleen toegankelijk voor het VEKA, het Departement Financiën en Begroting, Wonen in Vlaanderen, de netbeheerders of hun werkmaatschappij en de transmissienetbeheerder. De Vlaamse Regering kan nadere voorwaarden bepalen waaronder de gegevens aan die instanties kunnen worden vrijgegeven, en kan de voorwaarden voor de toegang, de verkrijging en het gebruik van de verwerkte gegevens vastleggen. Ze bepaalt ook de algemene organisatorische en technische maatregelen die genomen moeten worden om de kwaliteit, de vertrouwelijkheid en de veiligheid van de gegevens te garanderen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-06a1aecf56c833c4b42cc6e3","versionId":"1499898","versionStart":"2024-04-19","quote":"Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming."}],"actor":{"text":"VEKA and specified authorised institutions","evidenceIds":["e1","e2"]},"action":{"text":"Restrict access to VEKA, Department of Finance and Budget, Wonen in Vlaanderen, network operators or their operating company and transmission operator; Government may specify disclosure, access and use conditions and security measures.","evidenceIds":["e1","e2"]},"limitations":["Article 12.4.1 §2. VEKA is GDPR controller; no access right for Flie inferred.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-8e74bb9e-e70a-43a8-89cd-f44953988dba

- inputSha256: `d8ff0c4e28aaff169cb7a9a9174c4c80a0d93c5919d9529ecea815bbdaaa5a0a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-4baca40bc815c9d976cf0f70 (context), flemish-energy-decree-2009/p-6834ae291b8589a718e20226 (cited), flemish-energy-decree-2009/p-8277957a6daaefe2d05395e3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8e74bb9e-e70a-43a8-89cd-f44953988dba","kind":"obligation","title":"Flemish distribution network tariff disclosure and calculation module","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-6834ae291b8589a718e20226","versionId":"1540842","versionStart":"2026-03-21","quote":"De distributienetbeheerders delen zo spoedig mogelijk aan hun toegangshouders de tarieven mee die ze moeten toepassen en stellen ze ter beschikking van alle personen die hierom verzoeken."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-6834ae291b8589a718e20226","versionId":"1540842","versionStart":"2026-03-21","quote":"Ze publiceren die tarieven ook zo spoedig mogelijk op hun website, samen met een berekeningsmodule die de praktische toepassing ervan preciseert."}],"actor":{"text":"Distribution network operators.","evidenceIds":["e1"]},"action":{"text":"Article 4.1.33(6) requires prompt communication of applicable tariffs to access holders and availability to all requesters, plus prompt online publication with a calculation module specifying practical application.","evidenceIds":["e1","e2"]},"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026, as indexed. Verify authentic, current version and special implementing provisions.","No fixed publication deadline inferred from 'as soon as possible'. This is a network-operator obligation, not a requirement for every construction firm to publish energy tariffs.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-8f7ddfb6-31aa-40df-a60d-a242bc637ced

- inputSha256: `829ba1ba8f3383d9d31ac1426346946ac0c8e0756e883af2c896122d1d1cd60f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-412ae09cd5ae54db29c39db6 (context), flemish-energy-decree-2009/p-b4b4a5a5c2a77d4106ee84d3 (cited), flemish-energy-decree-2009/p-541d67f0222226c1f4e6169f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8f7ddfb6-31aa-40df-a60d-a242bc637ced","kind":"reference","title":"Recognition conditions for external guarantees of origin","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-b4b4a5a5c2a77d4106ee84d3","versionId":"1195441","versionStart":"2012-07-30","quote":"De Vlaamse Regering bepaalt onder welke voorwaarden garanties van oorsprong die toegekend zijn door de daarvoor bevoegde instantie van de federale overheid, de andere gewesten of andere landen, kunnen worden ingeleverd, zoals vermeld in artikel 7.1/1.2. Die voorwaarden moeten objectief, transparant en niet-discriminerend zijn."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"Set objective, transparent and nondiscriminatory conditions for surrender of guarantees of origin awarded by competent authorities of federal government, other regions or countries.","evidenceIds":["e1"]},"limitations":["Article 7.1/1.3. Verify article 7.1/1.2 and implementing conditions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-8f8b239e-6380-4b51-bd41-073244630f61

- inputSha256: `7274b13fbb99728962ba6656e5f769e8c45fb6777556c676e4950ffc4972ce96`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-8602650a37c0bfd62c5d6480 (context), flemish-energy-decree-2009/p-0646adc542ed9ee05ad71865 (cited), flemish-energy-decree-2009/p-a24546719eb4616f617c6803 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8f8b239e-6380-4b51-bd41-073244630f61","kind":"reference","title":"Delegated loans for home energy efficiency and quality","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0646adc542ed9ee05ad71865","versionId":"1463228","versionStart":"2023-01-23","quote":"§1. De Vlaamse Regering kan leningen verstrekken ter ondersteuning van investeringen in het kader van de bevordering van het rationeel energieverbruik of de woningkwaliteit, door:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-0646adc542ed9ee05ad71865","versionId":"1463228","versionStart":"2023-01-23","quote":"1° via energiehuizen leningen aan eigenaars of aan eindafnemers te verstrekken voor de financiering van investeringen in privéwoningen die dienen als hoofdverblijfplaats, of voor de financiering van investeringen aan de gemene delen van het gebouw waartoe een privéwoning waarvan ze eigenaar zijn, behoort;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-0646adc542ed9ee05ad71865","versionId":"1463228","versionStart":"2023-01-23","quote":"2° het rechtstreeks verstrekken van deze leningen aan eindafnemers."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-0646adc542ed9ee05ad71865","versionId":"1463228","versionStart":"2023-01-23","quote":"De Vlaamse Regering kan de modaliteiten voor de leningen bepalen evenals de procedure voor aanvraag en toekenning."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-0646adc542ed9ee05ad71865","versionId":"1463228","versionStart":"2023-01-23","quote":"De Vlaamse Regering kan voorwaarden koppelen aan het verkrijgen van een lening, zoals de opmaak van een energieprestatiecertificaat, het behalen van een minimaal energieprestatieniveau of het voldoen aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, vastgesteld met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-0646adc542ed9ee05ad71865","versionId":"1463228","versionStart":"2023-01-23","quote":"De Vlaamse Regering kan bij het verstrekken van de leningen, vermeld in het eerste lid, gebruikmaken van de diensten van het PMV/z-Leningen."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"May provide loans via energy houses for eligible investments in primary private residences or common parts of buildings containing owned private dwellings, or directly to end consumers; may set loan modalities, application procedure and conditions.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Eligible investment in rational energy use or housing quality; exact applicant categories and conditions to be verified.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Article 8.2.2 §1. Potential EPC, minimum energy performance and housing-quality requirements are delegated conditions, not universal eligibility guarantees.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-8fabb0f2-4c21-4c10-ae36-e91134c3b252

- inputSha256: `d47fc00ff835556ab1627339a9eeb5afc5d4c96a0f2913887e576a4ae0d6000b`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e4ac82810b81b45132459c17 (context), flemish-energy-decree-2009/p-5ab220046569b68baec21c40 (cited), flemish-energy-decree-2009/p-0dd8b0c7c5e81b22011767ca (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8fabb0f2-4c21-4c10-ae36-e91134c3b252","kind":"prohibition","title":"EPB reporter independence from contracting","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5ab220046569b68baec21c40","versionId":"1312298","versionStart":"2017-03-30","quote":"Die verslaggever vervult zijn opdracht onafhankelijk, objectief en neutraal ten aanzien van de aangifteplichtige."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5ab220046569b68baec21c40","versionId":"1312298","versionStart":"2017-03-30","quote":"De functie van verslaggever is onverenigbaar met het beroep van aannemer. Ieder mandaat, iedere functie of activiteit, al dan niet bezoldigd, in dienst van een aannemingsbedrijf is dan ook verboden."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-5ab220046569b68baec21c40","versionId":"1312298","versionStart":"2017-03-30","quote":"De verslaggever mag de als onverenigbaar aangemerkte handelingen niet rechtstreeks en evenmin onrechtstreeks of met een tussenpersoon verrichten."}],"actor":{"text":"EPB reporter.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Perform duties independently; do not combine the reporter role with contracting or a mandate, function or activity in the service of a contracting company, directly or indirectly.","evidenceIds":["e1","e2","e3"]},"limitations":["Article 11.1.6/1 §1; no determination of particular employment or ownership relationships.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-901b0680-f62e-4e98-9479-5e774852118a

- inputSha256: `46bf99acde64f86a92de91be02a144ac607fd3e300349b6ce530d582ad49aadb`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-da126d8471f0f7e8063cfe64 (context), flemish-energy-decree-2009/p-5b2ff0d85e8ac90a0e800199 (cited), flemish-energy-decree-2009/p-ee5115caeb3a2707e85d85f3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-901b0680-f62e-4e98-9479-5e774852118a","kind":"obligation","title":"Market-oriented procurement of non-frequency ancillary services","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5b2ff0d85e8ac90a0e800199","versionId":"1507335","versionStart":"2025-01-01","quote":"§ 2. Bij het verrichten van de taken, vermeld in paragraaf 1, kopen de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit de niet-frequentiegerelateerde ondersteunende diensten aan die nodig zijn voor hun net, volgens transparante, niet-discriminerende en marktgerichte procedures, tenzij de Vlaamse Nutsregulator van oordeel is dat de marktgebaseerde verlening van niet-frequentiegerelateerde ondersteunende diensten economisch niet efficiënt is en een afwijking heeft toegestaan. De Vlaamse Nutsregulator werkt de nadere regels in verband met die afwijking uit in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5b2ff0d85e8ac90a0e800199","versionId":"1507335","versionStart":"2025-01-01","quote":"De verplichting om niet-frequentiegerelateerde ondersteunende diensten in te kopen, is niet van toepassing op volledig geïntegreerde netwerkcomponenten. De Vlaamse Nutsregulator bepaalt in de technische reglementen waarvoor die vrijstelling niet geldt."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-5b2ff0d85e8ac90a0e800199","versionId":"1507335","versionStart":"2025-01-01","quote":"Bij de aankoop van de diensten, vermeld in het eerste lid, wordt de effectieve deelname gewaarborgd van alle marktdeelnemers, waaronder marktdeelnemers die energie uit hernieuwbare bronnen aanbieden, marktdeelnemers die aan vraagrespons en flexibiliteit doen, exploitanten van elektriciteitsopslagfaciliteiten, dienstverleners van flexibiliteit en marktdeelnemers die aan aggregatie doen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-5b2ff0d85e8ac90a0e800199","versionId":"1507335","versionStart":"2025-01-01","quote":"De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit behandelen de dienstverleners van flexibiliteit en marktdeelnemers die aan aggregatie van vraagrespons doen, met inachtneming van hun technische mogelijkheden, niet-discriminerend ten opzichte van producenten bij het verrichten van de taken, vermeld in paragraaf 1."}],"actor":{"text":"Electricity distribution and local electricity transport network operators","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Procure needed non-frequency ancillary services through transparent nondiscriminatory market-oriented procedures and ensure effective participation of specified market participants; treat flexibility and demand-response aggregators nondiscriminatorily relative to producers considering technical abilities.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Regulator-approved economic inefficiency derogation; fully integrated network components exempt unless technical regulations specify otherwise.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 4.1.17/6. assigned blocks 3–6. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-794cdb4818d644fb950addef (context by lk-8748ce22-93c8-4aee-b9c3-362b725f28fc)

```text
§ 5. Als een overtreding van de verplichting, vermeld in paragraaf 3, eerste lid, of in paragraaf 4, eerste en tweede lid, wordt vastgesteld, maant het VEKA de verslaggever aan om binnen een vastgestelde termijn de verplichting na te leven. Als de verslaggever bij het verstrijken van die termijn in gebreke blijft, legt het VEKA een administratieve geldboete van 500 euro op voor elke nieuwe EPB-aangifte die niet of te laat is ingediend. Het VEKA legt ook een nieuwe termijn vast waarin de betreffende verplichting moet worden nageleefd.
Als de verslaggever bij het verstrijken van de termijn, vermeld in het eerste lid, in fine, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 10 euro per dag dat de termijn, vermeld in het eerste lid, wordt overschreden.
```

### flemish-energy-decree-2009 p-e3a5f79baf5c9e7e478f5bfe (cited by lk-8748ce22-93c8-4aee-b9c3-362b725f28fc)

```text
§ 1. Onverminderd artikel 13.4.7 kan het VEKA verslaggevers die herhaaldelijk fouten maken, verplichten om binnen een door het agentschap vastgestelde termijn te slagen voor een door of namens het agentschap georganiseerd examen. Verslaggevers die binnen deze termijn niet slagen voor dit examen, worden in hun activiteiten geschorst totdat zij alsnog slagen voor het examen.
Het VEKA kan tevens verslaggevers die blijk geven van kennelijke onbekwaamheid, die de erkenningsvoorwaarden niet naleven of die activiteiten uitvoeren die in strijd zijn met de bepalingen van artikel 11.1.6/1, § 1, tweede lid, schorsen in hun activiteiten, vermeld in dit decreet, voor een termijn die het VEKA zelf bepaalt, of de erkenning als verslaggever definitief intrekken. De Vlaamse Regering kan de gevallen bepalen waarbij vooraleer de schorsing van een verslaggever wordt opgeheven, hij dient te slagen voor een door of namens het VEKA georganiseerd examen.
Wanneer de verslaggever een rechtspersoon is, kan het VEKA de sanctie, vermeld in het eerste en tweede lid, opleggen aan één of meer van de natuurlijke personen, vermeld in artikel 1.1.3, 127°.
De Vlaamse Regering kan bijkomende voorwaarden koppelen aan de opheffing van een schorsing.
```

### flemish-energy-decree-2009 p-9c18a48977803fd916414ca1 (context by lk-8748ce22-93c8-4aee-b9c3-362b725f28fc)

```text
§ 2. Binnen een termijn van dertig dagen na de betekening van de beslissing van het VEKA, kan de betrokken verslaggever bij wege van aangetekend schrijven met ontvangstbewijs beroep aantekenen bij de minister. De verslaggever kan vragen om gehoord te worden.
De minister of zijn gemachtigde neemt een beslissing binnen een termijn van dertig dagen, die ingaat op de dag waarop het beroep is ontvangen.
Als de minister of zijn gemachtigde zijn beslissing niet heeft betekend binnen de in het vorige lid bepaalde termijn, wordt ervan uitgegaan dat het beroep werd ingewilligd.
```

### flemish-energy-decree-2009 p-9635a8fa0ba191f566d7932c (context by lk-8b77383c-6e1d-43e2-a8db-1705ea7b8b21)

```text
§ 5. De Vlaamse Nutsregulator heeft de mogelijkheid om de tariefmethodologie gedurende de reguleringsperiode op elk moment en in afwijking van de termijnen, vermeld in paragraaf 1 en 2, op eigen initiatief te wijzigen.
```

### flemish-energy-decree-2009 p-497edb20c37c846feb0fc88a (cited by lk-8b77383c-6e1d-43e2-a8db-1705ea7b8b21)

```text
§ 1. De distributienetbeheerders stellen hun tariefvoorstellen op met inachtneming van de tariefmethodologie en dienen die in bij de Vlaamse Nutsregulator, met inachtneming van de indienings- en goedkeuringsprocedure voor de tariefvoorstellen.
```

### flemish-energy-decree-2009 p-fc5712f058a013e3bd118ede (context by lk-8b77383c-6e1d-43e2-a8db-1705ea7b8b21)

```text
§ 2. De Vlaamse Nutsregulator onderzoekt het tariefvoorstel, beslist over de goedkeuring ervan en deelt zijn gemotiveerde beslissing mee aan de distributienetbeheerder met inachtneming van de indienings- en goedkeuringsprocedure voor de tariefvoorstellen.
```

### flemish-energy-decree-2009 p-49041fa4362dc9863743682a (context by lk-8b996ccc-beec-4096-bd5a-190ece17136b)

```text
De leveranciers die actief zijn in het Vlaamse Gewest en die op de dag van inwerkingtreding van artikel 4.3.1, § 1, eerste lid, van dit decreet, zoals gewijzigd bij het decreet van 26 april 2019 tot wijziging van het Energiedecreet van 8 mei 2009, wat betreft de uitrol van digitale meters en tot wijziging van artikel 7.1.1, 7.1.2 en 7.1.5 van hetzelfde decreet, nog geen leveringsvergunning van de Vlaamse Nutsregulator zouden hebben, krijgen bij wijze van overgangsregeling zes maanden de tijd vanaf de dag van inwerkingtreding van voormeld artikel om een leveringsvergunning van de Vlaamse Nutsregulator te verkrijgen.
```

### flemish-energy-decree-2009 p-1d65ecf8b3f572f488af298b (cited by lk-8b996ccc-beec-4096-bd5a-190ece17136b)

```text
De werkmaatschappij past tegen uiterlijk 1 april 2019 de statuten en de samenstelling van haar raad van bestuur aan de voorwaarden, vermeld in artikel 4.1.5/1, aan. Als de werkmaatschappij de statuten of de samenstelling van de raad van bestuur niet aanpast, dan kan de Vlaamse Nutsregulator de toestemming, vermeld in artikel 4.1.5, eerste lid, intrekken.
```

### flemish-energy-decree-2009 p-19a95751910eb38ac8ff654e (context by lk-8b996ccc-beec-4096-bd5a-190ece17136b)

```text
§1. In afwijking van artikel 4.1.1, eerste lid, hebben de distributienetbeheerders tot 1 september 2023 de tijd om te voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid. De distributienetbeheerders bezorgen de Vlaamse Nutsregulator uiterlijk op 1 september 2023 het bewijs dat ze voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid.
In afwijking van het eerste lid heeft een distributienetbeheerder tot 1 januari 2025 de tijd om te voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid, op voorwaarde dat hij voor 1 september 2023 aan de Vlaamse Nutsregulator het bewijs bezorgt dat het bevoegde orgaan de onomkeerbare beslissing heeft genomen om alle nodige rechtshandelingen te stellen die resulteren in de naleving van die voor- waarden.
De Vlaamse Nutsregulator doet conform de procedure die de Vlaamse Regering volgens artikel 4.1.4 heeft vastgesteld, waar dat nodig is, een nieuwe aanwijzing als distributienetbeheerder of wijzigt de bestaande aanwijzing als distributienetbeheerder.
```

### flemish-energy-decree-2009 p-ad8261f934ec6cc278ea44e9 (context by lk-8c72efbb-8322-4a04-a1e9-92b77194d04b)

```text
§ 3. Om rekening te houden met de heffingen die hem niet volledig gestort zouden worden door afnemers, mag elke toegangshouder een forfait van 0,5 procent afhouden van de heffingen die in rekening worden gebracht op de afrekeningsfacturen en slotfacturen.
Bij de jaarlijkse afsluiting van de rekeningen, uiterlijk zes maanden later, deelt de toegangshouder aan de Vlaamse Belastingdienst het bedrag van de boekhoudkundig geregistreerde niet-invorderbare schuldvorderingen van de heffing mee dat betrekking heeft op de leveringen onderworpen aan deze heffing.
Als het totaal bedrag van de niet-invorderbare schuldvorderingen hoger is dan het jaarlijks bedrag van het forfait bedoeld in het eerste lid, wordt het verschil door de toegangshouder in mindering gebracht van het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten.
Als het totaal bedrag van de niet-invorderbare schuldvorderingen lager is dan het jaarlijks bedrag van het forfait bedoeld in het eerste lid, wordt het verschil door de toegangshouder opgeteld bij het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten.
```

### flemish-energy-decree-2009 p-c6cf87c17d29888d8de1e246 (cited by lk-8c72efbb-8322-4a04-a1e9-92b77194d04b, lk-8dadbdbb-cb05-4d31-8e17-d3d24bed622a)

```text
§ 1. Het VEKA houdt een databank voor premies en subsidies bij. In die databank worden gegevens bewaard en verwerkt die noodzakelijk zijn voor de voorbereiding, ondersteuning, monitoring en evaluatie van het Vlaamse energie- en klimaatbeleid, voor de aanvraag, toekenning of weigering, uitbetaling en terugvordering van de door of krachtens dit decreet ingevoerde premies en subsidies, voor de correcte toepassing van de voorschriften die op die premies en subsidies van toepassing zijn, voor het voorkomen, detecteren en vaststellen van energiefraude, en om te voldoen aan de rapporteringsverplichtingen die op de diensten van de Vlaamse overheid rusten. Die gegevens omvatten persoons- en identificatiegegevens van natuurlijke personen en rechtspersonen die een dergelijke premie of subsidie aanvragen of hebben aangevraagd, en gegevens over de investeringen waarvoor een premie of subsidie werd aangevraagd en verkregen. De Vlaamse Regering bepaalt binnen die grenzen welke gegevens van welke natuurlijke personen en rechtspersonen in de databank worden bijgehouden, verwerkt, doorgestuurd en opgenomen. Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het BIS-nummer opgevraagd en verwerkt worden in het kader van de behandeling van premie- of subsidieaanvragen.
De databank, vermeld in het eerste lid, heeft de volgende doelstellingen:
1° de voorbereiding en uitvoering van het Vlaamse energie- en klimaatbeleid ondersteunen, en dat beleid monitoren en evalueren;
2° voldoen aan de rapporteringsvereisten voor energie en klimaat die in de federale, gewestelijke en Europese regelgeving zijn opgenomen;
3° de Vlaamse en Europese doelstellingen voor energie- en klimaatbeleid monitoren;
4° data over energie en klimaat voor communicatie en sensibilisering ter beschikking stellen;
5° data aanleveren voor beleidsmatig wetenschappelijk onderzoek rond energie en klimaat;
6° informatie ter beschikking stellen om informatievragen rond energie, klimaat, premies en subsidies te beantwoorden;
7° aangevraagde en toegekende premies en subsidies controleren;
8° informatie ter beschikking stellen om natuurlijke personen en rechtspersonen actief te kunnen informeren over premies en subsidies;
9° energiefraude opsporen en detecteren.
```

### flemish-energy-decree-2009 p-06a1aecf56c833c4b42cc6e3 (cited by lk-8c72efbb-8322-4a04-a1e9-92b77194d04b, lk-8dadbdbb-cb05-4d31-8e17-d3d24bed622a)

```text
§ 2. De gegevens in de databank voor premies en subsidies zijn alleen toegankelijk voor het VEKA, het Departement Financiën en Begroting, Wonen in Vlaanderen, de netbeheerders of hun werkmaatschappij en de transmissienetbeheerder. De Vlaamse Regering kan nadere voorwaarden bepalen waaronder de gegevens aan die instanties kunnen worden vrijgegeven, en kan de voorwaarden voor de toegang, de verkrijging en het gebruik van de verwerkte gegevens vastleggen. Ze bepaalt ook de algemene organisatorische en technische maatregelen die genomen moeten worden om de kwaliteit, de vertrouwelijkheid en de veiligheid van de gegevens te garanderen.
Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
```

### flemish-energy-decree-2009 p-ec3a77efd7707ea570e9674e (context by lk-8dadbdbb-cb05-4d31-8e17-d3d24bed622a)

```text
§ 3. Het VEKA kan voor statistische en wetenschappelijke doeleinden geanonimiseerde gegevens uit de databank voor premies en subsidies ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt onder welke voorwaarden die gegevens mogen worden gebruikt.
```

### flemish-energy-decree-2009 p-4baca40bc815c9d976cf0f70 (context by lk-8e74bb9e-e70a-43a8-89cd-f44953988dba)

```text
§ 5. Met inachtneming van de vertrouwelijkheid van informatie met een persoonlijk karakter of van commercieel gevoelige informatie met betrekking tot de distributienetbeheerders, leveranciers of de netgebruikers publiceert de Vlaamse Nutsregulator op zijn website, op een transparante wijze, de stand van zaken van de goedkeuringsprocedure van de tariefvoorstellen, de ontwerpen van tarifaire beslissingen en, in voorkomend geval, de goedgekeurde tariefvoorstellen die de distributienetbeheerders hebben ingediend.
De Vlaamse Nutsregulator publiceert de tarieven en hun motivering binnen drie werkdagen na hun goedkeuring op zijn website. De Vlaamse Nutsregulator houdt rekening met een redelijke implementatietermijn voor de leveranciers.
```

### flemish-energy-decree-2009 p-6834ae291b8589a718e20226 (cited by lk-8e74bb9e-e70a-43a8-89cd-f44953988dba)

```text
§ 6. De distributienetbeheerders delen zo spoedig mogelijk aan hun toegangshouders de tarieven mee die ze moeten toepassen en stellen ze ter beschikking van alle personen die hierom verzoeken. Ze publiceren die tarieven ook zo spoedig mogelijk op hun website, samen met een berekeningsmodule die de praktische toepassing ervan preciseert.
```

### flemish-energy-decree-2009 p-8277957a6daaefe2d05395e3 (context by lk-8e74bb9e-e70a-43a8-89cd-f44953988dba)

```text
§ 1. Achterliggende netgebruikers hebben recht op toegang tot een gesloten distributienet voor de afname en injectie van elektriciteit of aardgas.
De technische reglementen bepalen wie door de toegangsgerechtigden, bedoeld in het voorgaande lid, als toegangshouder op een toegangspunt aangeduid kan worden. Op elk toegangspunt kan zowel voor de afname als voor de injectie telkens slechts één toegangshouder worden aangeduid.
```

### flemish-energy-decree-2009 p-412ae09cd5ae54db29c39db6 (context by lk-8f7ddfb6-31aa-40df-a60d-a242bc637ced)

```text
[noot: Dit artikel werd vernietigd bij arrest Grondwettelijk Hof nr. 154/2013 van 13 november 2013]
Elke leverancier mag maximaal de door hem daadwerkelijk gemaakte kosten om te voldoen aan de verplichting, vermeld in artikel 7.1.10 en 7.1.11, doorrekenen aan de eindgebruiker.
Als een leverancier die kosten expliciet vermeldt op de factuur, mag het vermelde bedrag niet hoger zijn dan het bedrag dat de VREG voor die leverancier gepubliceerd heeft in het rapport, vermeld in artikel 3.1.3, eerste lid, 4°, d).
```

### flemish-energy-decree-2009 p-b4b4a5a5c2a77d4106ee84d3 (cited by lk-8f7ddfb6-31aa-40df-a60d-a242bc637ced)

```text
De Vlaamse Regering bepaalt onder welke voorwaarden garanties van oorsprong die toegekend zijn door de daarvoor bevoegde instantie van de federale overheid, de andere gewesten of andere landen, kunnen worden ingeleverd, zoals vermeld in artikel 7.1/1.2. Die voorwaarden moeten objectief, transparant en niet-discriminerend zijn.
```

### flemish-energy-decree-2009 p-541d67f0222226c1f4e6169f (context by lk-8f7ddfb6-31aa-40df-a60d-a242bc637ced)

```text
Groenestroomcertificaten en warmte-krachtcertificaten, afgeleverd voor 1 januari 2013, worden op 1 januari 2013 opgesplitst in de centrale databank in enerzijds respectievelijk een groenestroomcertificaat of warmte-krachtcertificaat en anderzijds een garantie van oorsprong. De vermeldingen die op deze certificaten vermeld staan op 1 januari 2013, blijven daarbij behouden.
```

### flemish-energy-decree-2009 p-8602650a37c0bfd62c5d6480 (context by lk-8f8b239e-6380-4b51-bd41-073244630f61)

```text
§4. Als het VEKA vaststelt dat de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daarvoor door hem is aangewezen, informatie als vermeld in paragraaf 1, 2 en 3, heeft bezorgd die door het VEKA is opgevraagd en die volgens de feiten die op dat moment bekend zijn, niet consistent of niet in overeenstemming is met de realiteit, en dat een correcte toepassing van de in paragraaf 1, 2 en 3 vermelde bepalingen van dit decreet in de weg staat, zon- der dat daarvoor onterecht steun is toegekend, kan het VEKA die eigenaar, of de natuurlijke persoon of rechtspersoon die daarvoor door hem is aangewezen, een administratieve geldboete opleggen. De administratieve geldboete is niet lager dan 500 euro en niet hoger dan 500.000 euro.
```

### flemish-energy-decree-2009 p-0646adc542ed9ee05ad71865 (cited by lk-8f8b239e-6380-4b51-bd41-073244630f61)

```text
§1. De Vlaamse Regering kan leningen verstrekken ter ondersteuning van investeringen in het kader van de bevordering van het rationeel energieverbruik of de woningkwaliteit, door:
1° via energiehuizen leningen aan eigenaars of aan eindafnemers te verstrekken voor de financiering van investeringen in privéwoningen die dienen als hoofdverblijfplaats, of voor de financiering van investeringen aan de gemene delen van het gebouw waartoe een privéwoning waarvan ze eigenaar zijn, behoort;
2° het rechtstreeks verstrekken van deze leningen aan eindafnemers.
De Vlaamse Regering kan de modaliteiten voor de leningen bepalen evenals de procedure voor aanvraag en toekenning.
De Vlaamse Regering kan voorwaarden koppelen aan het verkrijgen van een lening, zoals de opmaak van een energieprestatiecertificaat, het behalen van een minimaal energieprestatieniveau of het voldoen aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, vastgesteld met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021.
De Vlaamse Regering kan bij het verstrekken van de leningen, vermeld in het eerste lid, gebruikmaken van de diensten van het PMV/z-Leningen.
```

### flemish-energy-decree-2009 p-a24546719eb4616f617c6803 (context by lk-8f8b239e-6380-4b51-bd41-073244630f61)

```text
§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen.
```

### flemish-energy-decree-2009 p-e4ac82810b81b45132459c17 (context by lk-8fabb0f2-4c21-4c10-ae36-e91134c3b252)

```text
De Vlaamse Regering legt de berekeningsmethode van de energieprestatie van een gebouw vast op basis van het algemene kader in de bijlage van de richtlijn 2010/31/EG.
De Vlaamse Regering kan daarbij bepalen dat gebouwen die gebruikmaken van innovatieve bouwconcepten of technologieën een alternatieve berekeningsmethode mogen toepassen. De Vlaamse Regering kan daarbij afwijkingen toestaan van de indieningstermijn, vermeld in artikel 11.1.8, § 1.
De Vlaamse Regering kan in het kader van de toepassing van de berekeningsmethode kwaliteitseisen en kwaliteitscontroles opleggen aan aannemers van werken en diensten en aan verslaggevers. De Vlaamse Regering kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De Vlaamse Regering kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.
De energieprestatie van een gebouw wordt op transparante wijze uitgedrukt.
```

### flemish-energy-decree-2009 p-5ab220046569b68baec21c40 (cited by lk-8fabb0f2-4c21-4c10-ae36-e91134c3b252)

```text
§ 1. Voor werken en handelingen aan gebouwen waarvoor met toepassing van artikel 11.1.1, § 1, EPB-eisen gelden, stelt de aangifteplichtige voor de aanvang van de werken en handelingen een verslaggever aan.
Die verslaggever vervult zijn opdracht onafhankelijk, objectief en neutraal ten aanzien van de aangifteplichtige. Tijdens het contact met de aangifteplichtige onthoudt hij zich ervan commerciële voorstellen te doen met betrekking tot energieleveringen aan het gebouw of met betrekking tot de te realiseren maatregelen om te voldoen aan de EPB-eisen. De functie van verslaggever is onverenigbaar met het beroep van aannemer. Ieder mandaat, iedere functie of activiteit, al dan niet bezoldigd, in dienst van een aannemingsbedrijf is dan ook verboden. De verslaggever mag de als onverenigbaar aangemerkte handelingen niet rechtstreeks en evenmin onrechtstreeks of met een tussenpersoon verrichten.
```

### flemish-energy-decree-2009 p-0dd8b0c7c5e81b22011767ca (context by lk-8fabb0f2-4c21-4c10-ae36-e91134c3b252)

```text
§ 2. Voorafgaand aan de start van de werken dient de verslaggever een berekening te maken met de maatregelen die door de architect en in voorkomend geval, de ontwerper van technische bouwsystemen zijn genomen om de EPB-eisen te halen. De verslaggever maakt de berekening op basis van de materialen en de keuzes die door de architect en de ontwerper van de technische bouwsystemen zijn gemaakt om aan de EPB-eisen te voldoen. De architect en de ontwerper van de technische bouwsystemen zijn ertoe gehouden die gegevens ter beschikking te stellen van de aangifteplichtige en de verslaggever.
Als de berekening aantoont dat het ontworpen gebouw niet zal voldoen aan de EPB-eisen, signaleert de verslaggever dat aan de aangifteplichtige en aan de architect. De verslaggever geeft hen één schriftelijk niet-bindend advies over hoe ze kunnen voldoen aan de EPB-eisen. Hij toont aan welke punten kunnen worden bijgestuurd en bakent de probleemzones af. De aangifteplichtige neemt mede op voorstel van de architect, de uiteindelijke beslissing over de maatregelen om te voldoen aan de EPB-eisen en de eventuele noodzakelijke bijsturingen.
```

### flemish-energy-decree-2009 p-da126d8471f0f7e8063cfe64 (context by lk-901b0680-f62e-4e98-9479-5e774852118a)

```text
§ 1. De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit zijn verantwoordelijk voor de aankoop van producten en diensten, namelijk voor de aankoop van energie voor het dekken van netverliezen en niet-frequentiegerelateerde ondersteunende diensten, die nodig zijn voor een efficiënt, betrouwbaar en veilig beheer van het elektriciteitsdistributienet en plaatselijk vervoernet van elektriciteit, en stellen daarvoor de transparante, objectieve en niet-discriminerende regels op, in een transparant en participatief overleg met de transmissienetbeheerder en alle relevante marktdeelnemers. Die regels worden, na het voormelde overleg, ter goedkeuring voorgelegd aan de Vlaamse Nutsregulator.
De Vlaamse Nutsregulator stelt de voorwaarden, met inbegrip van de regels en voor de elektriciteitsdistributienetbeheerders ook de vergoedingen, voor het verstrekken van producten en diensten als vermeld in het eerste lid, aan elektriciteitsdistributie-netbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit vast op een niet-discriminerende en kostenreflectieve wijze. Voor de hoogte van de vergoeding gebeurt dat jaarlijks. Die voorwaarden worden bekendgemaakt op de website van de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit.
```

### flemish-energy-decree-2009 p-5b2ff0d85e8ac90a0e800199 (cited by lk-901b0680-f62e-4e98-9479-5e774852118a)

```text
§ 2. Bij het verrichten van de taken, vermeld in paragraaf 1, kopen de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit de niet-frequentiegerelateerde ondersteunende diensten aan die nodig zijn voor hun net, volgens transparante, niet-discriminerende en marktgerichte procedures, tenzij de Vlaamse Nutsregulator van oordeel is dat de marktgebaseerde verlening van niet-frequentiegerelateerde ondersteunende diensten economisch niet efficiënt is en een afwijking heeft toegestaan. De Vlaamse Nutsregulator werkt de nadere regels in verband met die afwijking uit in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit.
De verplichting om niet-frequentiegerelateerde ondersteunende diensten in te kopen, is niet van toepassing op volledig geïntegreerde netwerkcomponenten. De Vlaamse Nutsregulator bepaalt in de technische reglementen waarvoor die vrijstelling niet geldt.
Bij de aankoop van de diensten, vermeld in het eerste lid, wordt de effectieve deelname gewaarborgd van alle marktdeelnemers, waaronder marktdeelnemers die energie uit hernieuwbare bronnen aanbieden, marktdeelnemers die aan vraagrespons en flexibiliteit doen, exploitanten van elektriciteitsopslagfaciliteiten, dienstverleners van flexibiliteit en marktdeelnemers die aan aggregatie doen.
De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit behandelen de dienstverleners van flexibiliteit en marktdeelnemers die aan aggregatie van vraagrespons doen, met inachtneming van hun technische mogelijkheden, niet-discriminerend ten opzichte van producenten bij het verrichten van de taken, vermeld in paragraaf 1.
```

### flemish-energy-decree-2009 p-ee5115caeb3a2707e85d85f3 (context by lk-901b0680-f62e-4e98-9479-5e774852118a)

```text
De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit stellen jaarlijks een rapport op over het vermogen, de opslagcapaciteit en het type van de elektriciteitsopslagfaciliteiten die aan het elektriciteitsdistributienet en aan het plaatselijk vervoernet van elektriciteit gekoppeld worden.
Het rapport wordt bekendgemaakt op de website van de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit en ter informatie aan de Vlaamse Nutsregulator en de minister bezorgd.
De Vlaamse Regering bepaalt de timing voor de publicatie en het indienen van het rapport.
```

