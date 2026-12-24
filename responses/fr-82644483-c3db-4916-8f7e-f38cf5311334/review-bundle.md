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
  "seconds": 12.9,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 }
]
```

## lk-a5c8e824-6764-4b9c-a164-2109269ee5b5

- inputSha256: `a05e31991be9adaa5ec388f8700734b1a116b0ea49ad3d68eaa4275cd9aff8c9`
- dependencyDigests: `{}`
- passages: flemish-klip-government-decree-2009/p-255259dd9be7d18c7da91e6b (context), flemish-klip-government-decree-2009/p-db2c6617ca82838676bcd6f1 (cited), flemish-klip-government-decree-2009/p-88e6e5ce404998aead88acec (context), flemish-klip-government-decree-2009/p-fbe2bbfdca7758d73c122a07 (context), flemish-klip-government-decree-2009/p-67c73109b64df86c1246f1e7 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-a5c8e824-6764-4b9c-a164-2109269ee5b5","kind":"deadline","title":"KLIP implementing decree of 20 March 2009 art. 3 § 2 (version from 1 January 2016): if the agency intends to refuse a registration in KLIP (for example as professional plan requester), it notifies the applicant electronically; the applicant may within three working days give further explanation and comments, the agency then decides within three working days, and if registration is granted after all, the application date counts as the date of registration","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-klip-government-decree-2009","passageId":"p-db2c6617ca82838676bcd6f1","versionId":"1328347","versionStart":"2016-01-01","quote":"§ 2. Als het agentschap op grond van de controle van oordeel is dat de aanvrager niet voldoet aan de definities, vermeld in artikel 2 van het decreet van 14 maart 2008, of als er een opheffing is van een eerdere registratie als professionele planaanvrager of ODB en de reden hiervoor volgens het agentschap een nieuwe registratie verhindert, wordt de aanvrager door het agentschap met een elektronisch bericht op de hoogte gebracht van het voornemen om zijn registratie te weigeren."},{"id":"e2","sourceId":"flemish-klip-government-decree-2009","passageId":"p-db2c6617ca82838676bcd6f1","versionId":"1328347","versionStart":"2016-01-01","quote":"De aanvrager kan dan binnen drie werkdagen met een elektronisch bericht nadere toelichting verstrekken bij zijn aanvraag en opmerkingen formuleren bij het voornemen van het agentschap om de registratie te weigeren."},{"id":"e3","sourceId":"flemish-klip-government-decree-2009","passageId":"p-db2c6617ca82838676bcd6f1","versionId":"1328347","versionStart":"2016-01-01","quote":"In het licht van die nadere toelichting of het ontbreken ervan dient het agentschap vervolgens binnen drie werkdagen te beslissen over de registratie en de aanvrager daarvan vervolgens met een elektronisch bericht op de hoogte te brengen."},{"id":"e4","sourceId":"flemish-klip-government-decree-2009","passageId":"p-db2c6617ca82838676bcd6f1","versionId":"1328347","versionStart":"2016-01-01","quote":"Als alsnog beslist wordt tot registratie, geldt de aanvraagdatum als datum van effectieve registratie."},{"id":"e5","sourceId":"flemish-klip-government-decree-2009","passageId":"p-67c73109b64df86c1246f1e7","versionId":"1328346","versionStart":"2016-01-01","quote":"Het agentschap voert, nadat het een elektronische aanvraag tot registratie heeft ontvangen, binnen drie werkdagen een controle uit."}],"actor":{"text":"The KLIP agency, and a person applying for registration as KLB, professional plan requester or public-domain manager (ODB).","evidenceIds":["e1","e5"]},"action":{"text":"On an intended refusal the agency informs the applicant electronically; the applicant may respond, after which the agency decides and informs the applicant electronically.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Refusal is intended where the applicant does not meet the definitions of art. 2 of the decree, or where an earlier registration as professional plan requester or ODB was revoked for a reason that in the agency's view prevents a new registration.","evidenceIds":["e1"]}],"timing":[{"text":"The agency checks an electronic registration application within three working days (art. 2, context).","evidenceIds":["e5"]},{"text":"The applicant may respond within three working days; the agency decides within three working days after that.","evidenceIds":["e2","e3"]},{"text":"If registration is granted after all, the application date is the date of effective registration.","evidenceIds":["e4"]}],"quantities":[{"text":"Three working days for each step.","evidenceIds":["e2","e3","e5"]}],"limitations":["KLIP implementing decree of the Flemish Government of 20 March 2009, Codex Vlaanderen consolidation archived with SHA-256 c0250e06…; art. 3 § 2 is quoted in its version from 1 January 2016. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified. Art. 2 is cited as context only.","The text does not say from when the applicant's three working days run (presumably from the agency's message); that is not stated and was not verified.","Until registration, a company is a private plan requester under art. 2 § 1, 6° of the decree; what that changes in practice (handling rules, fees) was not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-01-01","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 3, Art. 2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-klip-government-decree-2009 p-255259dd9be7d18c7da91e6b (context by lk-a5c8e824-6764-4b9c-a164-2109269ee5b5)

```text
§ 1. Als uit de controle blijkt dat de aanvrager voldoet aan de definities, vermeld in artikel 2 van het decreet van 14 maart 2008 en er geen opheffing is van een eerdere registratie als professionele planaanvrager of ODB of als de reden hiervoor volgens het agentschap een nieuwe registratie niet verhindert, wordt de aanvrager als KLB, professionele planaanvrager of ODB geregistreerd in het KLIP. De aanvraagdatum geldt als datum van effectieve registratie.
Het agentschap brengt de aanvrager met een elektronisch bericht op de hoogte van de registratie. De betrokkene kan, na validatie van het paswoord, gebruikmaken van de functionaliteiten van het KLIP waarvoor hij werd geregistreerd.
```

### flemish-klip-government-decree-2009 p-db2c6617ca82838676bcd6f1 (cited by lk-a5c8e824-6764-4b9c-a164-2109269ee5b5)

```text
§ 2. Als het agentschap op grond van de controle van oordeel is dat de aanvrager niet voldoet aan de definities, vermeld in artikel 2 van het decreet van 14 maart 2008, of als er een opheffing is van een eerdere registratie als professionele planaanvrager of ODB en de reden hiervoor volgens het agentschap een nieuwe registratie verhindert, wordt de aanvrager door het agentschap met een elektronisch bericht op de hoogte gebracht van het voornemen om zijn registratie te weigeren. De aanvrager kan dan binnen drie werkdagen met een elektronisch bericht nadere toelichting verstrekken bij zijn aanvraag en opmerkingen formuleren bij het voornemen van het agentschap om de registratie te weigeren. In het licht van die nadere toelichting of het ontbreken ervan dient het agentschap vervolgens binnen drie werkdagen te beslissen over de registratie en de aanvrager daarvan vervolgens met een elektronisch bericht op de hoogte te brengen. Als alsnog beslist wordt tot registratie, geldt de aanvraagdatum als datum van effectieve registratie.
```

### flemish-klip-government-decree-2009 p-88e6e5ce404998aead88acec (context by lk-a5c8e824-6764-4b9c-a164-2109269ee5b5)

```text
§ 1. Tot de opheffing van de registratie van een KLB kan door het agentschap worden besloten als hij effectief geen kabels en leidingen meer in beheer heeft.
```

### flemish-klip-government-decree-2009 p-fbe2bbfdca7758d73c122a07 (context by lk-a5c8e824-6764-4b9c-a164-2109269ee5b5)

```text
De Vlaamse minister, bevoegd voor de uitbouw van een geografische informatie-infrastructuur, is belast met de uitvoering van dit besluit.
```

### flemish-klip-government-decree-2009 p-67c73109b64df86c1246f1e7 (cited by lk-a5c8e824-6764-4b9c-a164-2109269ee5b5)

```text
Het agentschap voert, nadat het een elektronische aanvraag tot registratie heeft ontvangen, binnen drie werkdagen een controle uit. Bij de controle wordt nagegaan of de persoon die om de registratie verzoekt als een professionele planaanvrager, KLB of ODB, voldoet aan de definitie, vermeld in artikel 2 van het decreet van 14 maart 2008, en of zijn registratie als professionele planaanvrager of ODB niet eerder al opgeheven was en wat hiervoor in voorkomend geval de reden was.
```

