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
  "seconds": 12.8,
  "detail": "run by the remote factory executor at 025ad299b6203a19c0db83e39851e8e05743697e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.4,
  "detail": "run by the remote factory executor at 025ad299b6203a19c0db83e39851e8e05743697e"
 }
]
```

## lk-f4973d45-4205-449f-89b7-24f68ba81717

- inputSha256: `3cf3ad5643e5f99cf64261f513aa63a46c392aa2a2b220cac2a26e79c528cb5c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (context), flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (cited), flemish-energy-decree-2009/p-3d8f30a5d798ef5271921ad0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f4973d45-4205-449f-89b7-24f68ba81717","kind":"definition","title":"Default EPB declaration responsibility","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige."}],"actor":{"text":"Holder of the environmental permit for urban planning acts or person subject to notification.","evidenceIds":["e1"]},"action":{"text":"Is the default EPB declarant.","evidenceIds":["e1"]},"conditions":[{"text":"EPB requirements apply under article 11.1.1 §1.","evidenceIds":["e1"]}],"limitations":["Article 11.1.9 §1; transfer conditions in same paragraph and promoter-builder exception in §2 must be evaluated separately.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.1.9, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17409cbc-bcd5-4593-9c52-12a12ea69016

- inputSha256: `49c4af4ffa3e27b0166fe30fcb692dc3c3ca1b762ede4007d4a2ced8ccd95136`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-919799b66148ab8069308a60 (context), flemish-energy-decree-2009/p-447b7af81a86b2a8b60d5abe (cited), flemish-energy-decree-2009/p-3de825b086e947dd67c7336a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17409cbc-bcd5-4593-9c52-12a12ea69016","kind":"reference","title":"Flemish EPC enabling powers and maximum validity","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-447b7af81a86b2a8b60d5abe","versionId":"1540860","versionStart":"2026-03-21","quote":"§ 1. De Vlaamse Regering kan de eigenaars, de houders van een zakelijk recht of gebruikers van een gebouw opleggen dat het gebouw over een energieprestatiecertificaat moet beschikken. De Vlaamse Regering kan een lijst van type gebouwen vaststellen die geacht worden steeds energie te verbruiken om een specifieke binnentemperatuur te bereiken."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-447b7af81a86b2a8b60d5abe","versionId":"1540860","versionStart":"2026-03-21","quote":"Het energieprestatiecertificaat bevat referentiewaarden op basis waarvan de energieprestaties van het gebouw kunnen worden beoordeeld en vergeleken met die van andere gebouwen. In het energieprestatiecertificaat worden ook aanbevelingen opgenomen voor de kostenefficiënte verbetering van de energieprestatie van het gebouw of tips voor goed gebruikersgedrag."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-447b7af81a86b2a8b60d5abe","versionId":"1540860","versionStart":"2026-03-21","quote":"De Vlaamse Regering bepaalt de berekeningsmethode, de verdere inhoud en de vorm van het energieprestatiecertificaat."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-447b7af81a86b2a8b60d5abe","versionId":"1540860","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan ook nadere regels vastleggen voor de labeling van gebouwen, gebouweenheden of groepen van gebouwen en gebouweenheden. De Vlaamse Regering kan daarbij bepalen dat gebouwen, gebouweenheden of groepen van gebouwen of gebouweenheden een minimaal energieprestatielabel behalen. De Vlaamse Regering kan daarbij een onderscheid maken naar type van gebouw of gebouweenheid."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-447b7af81a86b2a8b60d5abe","versionId":"1540860","versionStart":"2026-03-21","quote":"De geldigheidsduur van een energieprestatiecertificaat kan niet langer zijn dan tien jaar. De Vlaamse Regering bepaalt de gevallen waarin een energieprestatiecertificaat kan worden ingetrokken of aangepast."}],"actor":{"text":"Flemish Government and building owners, right holders or users in applicable implementing regimes.","evidenceIds":["e1"]},"action":{"text":"Article 11.2.1(1) enables EPC obligations, calculation, contents, labelling and minimum labels. EPC contains comparative reference values and cost-effective improvement recommendations or user tips. Its validity cannot exceed ten years; government determines withdrawal and modification cases.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.","Ten years is a statutory maximum, not the validity of every EPC. Establish implementing obligation, building category, certificate type and replacement requirements.","Independent review required. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.2.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1c626cd1-b5af-4e84-9b5b-1c7927a6db01

- inputSha256: `1f23ef7890007f1f8ab1c7280908ba2f6b7092e1c31653c1109008b320d8cf06`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-f28ad64ee1298d5f55e8ca7d (context), flemish-energy-decree-2009/p-16da8dfe6a2187ba8f4ebe7b (cited), flemish-energy-decree-2009/p-7cf65eddd6ef23384d538859 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1c626cd1-b5af-4e84-9b5b-1c7927a6db01","kind":"reference","title":"Flemish energy reporting enabling power and 10 TJ threshold","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-16da8dfe6a2187ba8f4ebe7b","versionId":"1540862","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan verplichtingen opleggen aan elke beheerder van een warmte- of koudenet, beheerder van een waterstofleiding of -net voor de distributie of het vervoer van waterstof, beheerder van een kleinschalige waterstofopslaginstallatie, beheerder van een distributienet, transmissienet, aardgasdistributienet, vervoersnet, gesloten distributienet, directe lijn, directe leiding, privédistributienet en net als vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet, elke waterstofproducent en verbruiker van waterstof, elke energieverbruiker met een verbruik van minstens 10 terajoule, elke energieleverancier en elke exploitant van een energie-opwekkingsinstallatie, om het VEKA accurate, volledige en consistente mededeling te doen van noodzakelijke gegevens voor het opmaken van het energierapport en voor de onderbouwing van het Vlaamse beleid inzake rationeel energiegebruik, hernieuwbare energiebronnen en klimaatverandering en voor het sociale energiebeleid. De Vlaamse Regering legt de eisen vast inzake accuraatheid, volledigheid en consistentie. De te verstrekken gegevens hebben minstens betrekking op :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-16da8dfe6a2187ba8f4ebe7b","versionId":"1540862","versionStart":"2026-03-21","quote":"1° de afname en het verbruik van energie door objectief omschreven categorieën van afnemers van elektriciteit, aardgas, thermische energie en andere energiebronnen en het verbruiksprofiel van die afnemers;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-16da8dfe6a2187ba8f4ebe7b","versionId":"1540862","versionStart":"2026-03-21","quote":"2° de kenmerken van energie-opwekkingsinstallaties en de hoeveelheid verwerkte en opgewekte energie in die installaties;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-16da8dfe6a2187ba8f4ebe7b","versionId":"1540862","versionStart":"2026-03-21","quote":"3° de hoeveelheid waterstof verbruikt door een rechtspersoon, evenals de wijze waarop die werd geproduceerd;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-16da8dfe6a2187ba8f4ebe7b","versionId":"1540862","versionStart":"2026-03-21","quote":"4° de hoeveelheid waterstof geproduceerd door een waterstofproducent, evenals de wijze waarop die werd geproduceerd;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-16da8dfe6a2187ba8f4ebe7b","versionId":"1540862","versionStart":"2026-03-21","quote":"5° de hoeveelheid waterstof geïnjecteerd op of afgenomen van een waterstofleiding of -net, evenals de wijze waarop die werd geproduceerd;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-16da8dfe6a2187ba8f4ebe7b","versionId":"1540862","versionStart":"2026-03-21","quote":"6° de hoeveelheid waterstof opgeslagen in of afgenomen van een klein- schalige waterstofopslaginstallatie, evenals de wijze waarop die werd geproduceerd."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-16da8dfe6a2187ba8f4ebe7b","versionId":"1540862","versionStart":"2026-03-21","quote":"De Vlaamse Regering bepaalt de categorie-indeling, de rapporteringstermijn en -wijze van de gegevens."}],"actor":{"text":"Specified network operators, hydrogen producers/users, energy users consuming at least 10 TJ, suppliers and generation operators.","evidenceIds":["e1"]},"action":{"text":"Article 12.2.1 empowers the Flemish Government to impose accurate, complete and consistent VEKA reporting for energy reports and policy. Required data include specified energy consumption profiles, generation characteristics and hydrogen data. Government sets categories, timing and reporting method.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"limitations":["P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.","The 10 TJ threshold is an enabling scope condition for energy users, not a standalone reporting deadline. Confirm applicable implementing measure and consumption period.","Independent review required. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Start of the archived Codex Vlaanderen version of Art. 12.2.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-12f97244-74fa-4c0a-a608-2bd6d46ad15f

- inputSha256: `f8cd39eb86d75ddf6a070f84fa227b3f18abc12490f97a31ae4a0b8e54f5cf63`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-293c5ad3ea4ae948ff32270f (context), flemish-energy-decree-2009/p-3084e3419ea2cb18623c37c2 (cited), flemish-energy-decree-2009/p-9d3fc8f968acf69ff3990a5d (context), flemish-energy-decree-2009/p-e48599abf57e0ea9ceae1a1a (context), flemish-energy-decree-2009/p-eb590e63e26543e5a031a654 (cited), flemish-energy-decree-2009/p-6029deef505bd42ffa38142d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-12f97244-74fa-4c0a-a608-2bd6d46ad15f","kind":"deadline","title":"Flemish regulator default notice and administrative fine payment","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3084e3419ea2cb18623c37c2","versionId":"1540867","versionStart":"2026-03-21","quote":"§ 1. Tenzij dit decreet in een specifieke procedure voorziet, kan de Vlaamse Nutsregulator elke natuurlijke persoon of rechtspersoon schriftelijk in gebreke stellen bij niet-naleving van de bepalingen van titel IV, IV/1, V, VI hoofdstuk I tot en met IV van titel VII en artikel 13.1.2, van dit decreet en de bijbehorende uitvoeringsbesluiten, met inbegrip van de tariefmethodologie, vermeld in artikel 4.1.30, de technische reglementen en het technisch reglement warmte- of koudenetten."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-eb590e63e26543e5a031a654","versionId":"1540867","versionStart":"2026-03-21","quote":"§ 5. Na de ontvangst van de kennisgeving, vermeld in § 3, moet de administratieve geldboete binnen zestig dagen betaald worden."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-eb590e63e26543e5a031a654","versionId":"1540867","versionStart":"2026-03-21","quote":"De Vlaamse Nutsregulator kan uitstel van betaling verlenen voor een door haar bepaalde termijn."}],"actor":{"text":"Flemish Utilities Regulator and notified parties subject to the specified enforcement provisions.","evidenceIds":["e1"]},"action":{"text":"Article 13.3.1(1) permits written default notice for enumerated statutory and implementing provisions unless a special procedure exists. Paragraph 5 requires payment of a notified administrative fine within sixty days of receiving the paragraph 3 notification; regulator may grant a payment extension.","evidenceIds":["e1","e2","e3"]},"limitations":["P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.","Notice is not itself a fine. Read hearing, reasoned notification, special procedures and remedies in full. No automatic fine on a construction company inferred.","Independent review required. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 13.3.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0b7217f0-81d4-4656-8ca6-4361c905c44c

- inputSha256: `ca360a5c51ce17cc529967f4e6d659c524838eb7f1effa4d6ebbbf050370e428`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-39280473840b8a5adae5d4a0 (context), flemish-energy-decree-2009/p-7e6d6aad92de359afb3a5cca (cited), flemish-energy-decree-2009/p-adb0492ba83c579b91218eb5 (context), flemish-energy-decree-2009/p-99e5af68e6edc6cf584259e7 (context), flemish-energy-decree-2009/p-3c97ca3c283912f4ee4719c3 (cited), flemish-energy-decree-2009/p-5d326a5954229dc86cf02802 (context), flemish-energy-decree-2009/p-e999eaa65e1db548029a86ee (context), flemish-energy-decree-2009/p-b55c1deeb32581611f572b4b (cited), flemish-energy-decree-2009/p-900166aac9a4803ae13e2b53 (context), flemish-energy-decree-2009/p-4d7dc5029743ab3d614da22d (context), flemish-energy-decree-2009/p-932ab4ccac4c19f33bee8a48 (cited), flemish-energy-decree-2009/p-c176f6bf602c83cdfedef5c6 (context), flemish-energy-decree-2009/p-1ebc76bae98def117f7d8528 (context), flemish-energy-decree-2009/p-91a1be32dfa5f7f9a0dae225 (cited), flemish-energy-decree-2009/p-be0799a5331a483ce36c171e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b7217f0-81d4-4656-8ca6-4361c905c44c","kind":"deadline","title":"Flemish energy administrative fine payment periods","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7e6d6aad92de359afb3a5cca","versionId":"1540874","versionStart":"2026-03-21","quote":"§ 5. De administratieve geldboete moet worden betaald binnen zestig dagen na de kennisgeving van de definitieve beslissing."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7e6d6aad92de359afb3a5cca","versionId":"1540874","versionStart":"2026-03-21","quote":"De ambtenaren, daartoe aangewezen door de Vlaamse Regering, kunnen uitstel van betaling verlenen voor een door hen bepaalde termijn."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-3c97ca3c283912f4ee4719c3","versionId":"1540878","versionStart":"2026-03-21","quote":"§ 2. Na de kennisgeving, vermeld in § 1, moet de administratieve geldboete binnen zestig dagen betaald worden."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-3c97ca3c283912f4ee4719c3","versionId":"1540878","versionStart":"2026-03-21","quote":"Het VEKA kan uitstel van betaling verlenen voor een termijn die het zelf bepaalt."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-b55c1deeb32581611f572b4b","versionId":"1540881","versionStart":"2026-03-21","quote":"§ 3. Na de ontvangst van de kennisgeving, vermeld in paragraaf 2, moet de administratieve geldboete binnen zestig dagen betaald worden. Het VEKA kan uitstel van betaling verlenen voor een door haar bepaalde termijn."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-932ab4ccac4c19f33bee8a48","versionId":"1540882","versionStart":"2026-03-21","quote":"§ 3. Na de ontvangst van de kennisgeving, vermeld in paragraaf 2, moet de administratieve geldboete binnen zestig dagen betaald worden. Het VEKA kan uitstel van betaling verlenen voor een door haar bepaalde termijn."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-91a1be32dfa5f7f9a0dae225","versionId":"1540883","versionStart":"2026-03-21","quote":"§ 3. De administratieve geldboete moet worden betaald binnen zestig dagen na de kennisgeving van de definitieve beslissing. Het VEKA kan uitstel van betaling verlenen voor een door haar bepaalde termijn."}],"actor":{"text":"Recipients of administrative fines under articles 13.4.4, 13.4.8, 13.4.11, 13.4.12 and 13.4.13.","evidenceIds":["e1"]},"action":{"text":"The cited provisions require payment within 60 days. Articles 13.4.4(5) and 13.4.13(3) use notification of the definitive decision; articles 13.4.8(2), 13.4.11(3) and 13.4.12(3) refer to the specific prior-paragraph notification. The competent officials or VEKA may grant payment deferral, as specified.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","Do not conflate notification of a definitive decision with other notices. Check the applicable sanction procedure and actual deferral.","Independent review required. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of Art. 13.4.4, Art. 13.4.8, Art. 13.4.11, Art. 13.4.12, Art. 13.4.13, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-63d471b7-bd01-45e8-9159-969158ca08da

- inputSha256: `41a15bfbb77d85eaa3e84636a915b8b52913c2e392e8fd2970b0150324c6747f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-88239a82f772b5d5f2d196e5 (context), flemish-energy-decree-2009/p-59bba2c9e71928c630db4b7f (cited), flemish-energy-decree-2009/p-10d34c303408476458c499da (context)

```json
{"schemaVersion":"1.2.0","id":"lk-63d471b7-bd01-45e8-9159-969158ca08da","kind":"financial","title":"EPB declaration form and content sanctions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-59bba2c9e71928c630db4b7f","versionId":"1540875","versionStart":"2026-03-21","quote":"§ 4. Als een EPB-aangifte niet voldoet aan de voorwaarden inzake vorm en inhoud die door de Vlaamse Regering werden vastgelegd met toepassing van artikel 11.1.13, maant het VEKA de verslaggever aan om binnen een gestelde termijn de betreffende verplichtingen na te leven."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-59bba2c9e71928c630db4b7f","versionId":"1540875","versionStart":"2026-03-21","quote":"Als de verslaggever bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op. Die administratieve geldboete bedraagt 250 euro, vermeerderd met 1 euro per kubieke meter nieuw gecreëerd beschermd volume of bij renovatie of functiewijziging nieuw gecreëerd beschermd volume. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting moet worden nageleefd."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-59bba2c9e71928c630db4b7f","versionId":"1540875","versionStart":"2026-03-21","quote":"Als de verslaggever bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 25 euro per dag dat de in het tweede lid vermelde termijn wordt overschreven."}],"actor":{"text":"EPB reporter subject to article 13.4.5(4).","evidenceIds":["e1"]},"action":{"text":"After a VEKA notice and failure to comply by the set deadline, a nonconforming form/content declaration leads to a fine of EUR 250 plus EUR 1 per cubic metre of newly created protected volume as specified. VEKA sets a new deadline; continued default triggers EUR 25 per day beyond that deadline.","evidenceIds":["e1","e2","e3"]},"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","Confirm article 11.1.13 requirements, newly created protected volume and exact renewal/renovation context. Do not equate reporter and declarant.","Independent review required. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 13.4.5, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2f21d536-90a0-455e-88ba-f52ea538c648

- inputSha256: `8c8836047082519deb3103dd2b8aba43077273342a54c44d8793cb81e4d78536`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-f50126bd0cf867a5c1ac8b6c (context), flemish-energy-decree-2009/p-3913554242a269a73ef18089 (cited), flemish-energy-decree-2009/p-7d068f2266a4f7e42d388716 (cited), flemish-energy-decree-2009/p-794cdb4818d644fb950addef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2f21d536-90a0-455e-88ba-f52ea538c648","kind":"obligation","title":"EPB corrective declaration deadline, notice and costs","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3913554242a269a73ef18089","versionId":"1540876","versionStart":"2026-03-21","quote":"§ 3. De verslaggever dient binnen zestig dagen na de vestiging van de administratieve geldboete bij het VEKA een EPB-aangifte in die in overeenstemming is met de controlevaststellingen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3913554242a269a73ef18089","versionId":"1540876","versionStart":"2026-03-21","quote":"De verslaggever brengt de aangifteplichtige daarvan onmiddellijk op de hoogte en bezorgt hem de nieuw ingediende EPB-aangifte. De kosten voor de herindiening van de EPB-aangifte vallen volledig ten laste van de verslaggever."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-7d068f2266a4f7e42d388716","versionId":"1540876","versionStart":"2026-03-21","quote":"§ 4. Als het VEKA vaststelt dat de EPB-aangifte niet in overeenstemming is met de as-builtsituatie op de datum van de indiening van de EPB-aangifte of met de gemaakte controlevaststellingen, verplicht het VEKA de verslaggever om binnen de 60 dagen een nieuwe EPB-aangifte in te dienen die in overeenstemming is met zijn controlevaststellingen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-7d068f2266a4f7e42d388716","versionId":"1540876","versionStart":"2026-03-21","quote":"Als het VEKA vaststelt dat de indeling van het bouwproject in EPB-eenheden in de EPB-aangifte niet correct is gebeurd, verplicht het VEKA de verslaggever om binnen 60 dagen een nieuwe EPB-aangifte in te dienen volgens de correcte indeling in EPB-eenheden."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-7d068f2266a4f7e42d388716","versionId":"1540876","versionStart":"2026-03-21","quote":"De verslaggever brengt de aangifteplichtige daarvan onmiddellijk op de hoogte en bezorgt hem de nieuw ingediende EPB-aangifte. De kosten voor het herindienen van de EPB-aangifte zijn volledig ten laste van de verslaggever."}],"actor":{"text":"EPB reporter under article 13.4.7(3) or (4).","evidenceIds":["e1"]},"action":{"text":"A corrected declaration must be submitted within 60 days after assessment of the administrative fine under paragraph 3, or within 60 days pursuant to VEKA's corrective requirement under paragraph 4 where as-built/control findings or unit division are incorrect. Reporter immediately informs declarant, supplies the resubmitted declaration and bears its full costs.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","The two 60-day triggers are not identical; check the actual decision and corrected scope.","Independent review required. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 13.4.7, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d288a7b0-6cc0-49d4-a388-5593ea20b1d6

- inputSha256: `37407991d82d1aa3e89f5178b57b334de403b3caf31fb50b6d1cf7ec66fda6e4`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-7d068f2266a4f7e42d388716 (context), flemish-energy-decree-2009/p-794cdb4818d644fb950addef (cited), flemish-energy-decree-2009/p-e3a5f79baf5c9e7e478f5bfe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d288a7b0-6cc0-49d4-a388-5593ea20b1d6","kind":"financial","title":"EPB corrective declaration default fines","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-794cdb4818d644fb950addef","versionId":"1540876","versionStart":"2026-03-21","quote":"§ 5. Als een overtreding van de verplichting, vermeld in paragraaf 3, eerste lid, of in paragraaf 4, eerste en tweede lid, wordt vastgesteld, maant het VEKA de verslaggever aan om binnen een vastgestelde termijn de verplichting na te leven. Als de verslaggever bij het verstrijken van die termijn in gebreke blijft, legt het VEKA een administratieve geldboete van 500 euro op voor elke nieuwe EPB-aangifte die niet of te laat is ingediend. Het VEKA legt ook een nieuwe termijn vast waarin de betreffende verplichting moet worden nageleefd."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-794cdb4818d644fb950addef","versionId":"1540876","versionStart":"2026-03-21","quote":"Als de verslaggever bij het verstrijken van de termijn, vermeld in het eerste lid, in fine, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 10 euro per dag dat de termijn, vermeld in het eerste lid, wordt overschreden."}],"actor":{"text":"EPB reporter subject to article 13.4.7(5).","evidenceIds":["e1"]},"action":{"text":"After VEKA notice and continued default on the specified corrective-submission obligation, VEKA imposes EUR 500 per missing or late new declaration, sets a further deadline and imposes EUR 10 per day of continued default beyond it.","evidenceIds":["e1","e2"]},"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","Requires the specified paragraph 3 or 4 obligation and notices; not an immediate fine for any error.","Independent review required. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 13.4.7, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b17a0795-2dba-4595-82a5-ab35f77c115c

- inputSha256: `906750fec8dc31bbee7fa17ed2b0b792c5567b6f77fa820a2aca395b93d29e1a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-9cf48cdf4d190e5c6b76ea97 (context), flemish-energy-decree-2009/p-9fb54e94cb792bff29921f22 (cited), flemish-energy-decree-2009/p-b2ed84fcd3c122ab99417df9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b17a0795-2dba-4595-82a5-ab35f77c115c","kind":"deadline","title":"Energy-house service data retention periods","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-9fb54e94cb792bff29921f22","versionId":"1540857","versionStart":"2026-03-21","quote":"§4. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 2°, 3° en 4°, kunnen de energiehuizen van hun klanten in hun werkingsgebied de volgende persoonsgegevens of categorieën van persoonsgegevens opvragen en verwerken:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-9fb54e94cb792bff29921f22","versionId":"1540857","versionStart":"2026-03-21","quote":"1° de gegevens over een aansluiting op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-9fb54e94cb792bff29921f22","versionId":"1540857","versionStart":"2026-03-21","quote":"2° de gegevens over toegekende premies voor werkzaamheden aan gebouwen of voor energieopwekkingsinstallaties, namelijk de categorieën van werkzaamheden waarvoor de premie is toegekend;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-9fb54e94cb792bff29921f22","versionId":"1540857","versionStart":"2026-03-21","quote":"3° de EAN-code en de gebouweenheids-ID van de woning;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-9fb54e94cb792bff29921f22","versionId":"1540857","versionStart":"2026-03-21","quote":"4° de gegevens over het energieverbruik op maandbasis van hun woning gedurende de laatste vijf jaar;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-9fb54e94cb792bff29921f22","versionId":"1540857","versionStart":"2026-03-21","quote":"5° de gegevens over het behoren tot een van de volgende doelgroepen:"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-9fb54e94cb792bff29921f22","versionId":"1540857","versionStart":"2026-03-21","quote":"a) beschermde klant;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-9fb54e94cb792bff29921f22","versionId":"1540857","versionStart":"2026-03-21","quote":"b) budgetmeter;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-9fb54e94cb792bff29921f22","versionId":"1540857","versionStart":"2026-03-21","quote":"c) advies van de lokale adviescommissie over afsluiting of heraansluiting van elektriciteit, aardgas of water."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-9fb54e94cb792bff29921f22","versionId":"1540857","versionStart":"2026-03-21","quote":"Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, zijn de energiehuizen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming."},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-9fb54e94cb792bff29921f22","versionId":"1540857","versionStart":"2026-03-21","quote":"De gegevens, vermeld in het eerste lid, 1°, 2° en 5°, worden gedurende een periode van vijf jaar bewaard. De gegevens, vermeld in het eerste lid, 3° en 4°, worden gedurende een periode van vijftien jaar bewaard. Na de voormelde periode van vijftien jaar worden de persoonsgegevens geanonimiseerd."}],"actor":{"text":"Energy houses acting as controllers for article 9.1.4(4) statutory tasks.","evidenceIds":["e1"]},"action":{"text":"Article 9.1.4(4) permits processing enumerated customer data. Data in items 1, 2 and 5 are retained for five years; items 3 and 4 for fifteen years, after which personal data in the latter category are anonymised. Item 4 concerns monthly home energy use over the last five years.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"limitations":["P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.","The five-year measurement history and fifteen-year retention are different periods. This is actor- and purpose-specific, not a generic Flie retention schedule.","Independent review required. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"],"note":"Start of the archived Codex Vlaanderen version of Art. 9.1.4, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3c831183-ca5d-4ef4-ab54-a881c3d4e5f6

- inputSha256: `93fcec2dbad72f513480bd14ba2f6356f4b41e5e2faba96cc1548b04734fc3be`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-934b696d12b08179bd6f16da (context), flemish-energy-decree-2010/p-3c831183ca5d7ef40b54a881 (cited), flemish-energy-decree-2010/p-170fe3156cddfcfb9cc5177b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3c831183-ca5d-4ef4-ab54-a881c3d4e5f6","kind":"deadline","title":"Heat or cooling network operator reports to VEKA per network, annually before 31 March, the data of Energiebesluit art. 10.1.1/1 on the previous calendar year (first report due by 1 July 2019)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-3c831183ca5d7ef40b54a881","versionId":"1414534","versionStart":"2021-01-01","quote":"De warmte- of koudenetbeheerder meldt voor het eerst tegen uiterlijk 1 juli 2019 en vervolgens jaarlijks voor 31 maart per apart warmte- of koudenet de volgende gegevens over het voorgaande kalenderjaar aan het VEKA:"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-3c831183ca5d7ef40b54a881","versionId":"1414534","versionStart":"2021-01-01","quote":"1° het netto geïnstalleerd thermisch vermogen, in MW, voor het warmte- of koudenet in totaliteit en opgesplitst volgens de technologie of opwekkingseenheid die de thermische energie aan het warmte- of koudenet levert;"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-3c831183ca5d7ef40b54a881","versionId":"1414534","versionStart":"2021-01-01","quote":"2° de netto productie van thermische energie, in TJ, geleverd aan het warmte- of koudenet in totaliteit en opgesplitst enerzijds volgens de vloeistof in warm water, stoom en koudetransportmedium en anderzijds volgens de technologie of opwekkingseenheid die de thermische energie aan het warmte- of koudenet levert;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-3c831183ca5d7ef40b54a881","versionId":"1414534","versionStart":"2021-01-01","quote":"3° voor efficiënte warmte- of koudenetten de netto thermische energie geleverd aan de afnemers van thermische energie, in TJ, in totaliteit en opgesplitst enerzijds in warm water, stoom en koudetransportmedium en anderzijds volgens de sector waaraan wordt geleverd;"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-3c831183ca5d7ef40b54a881","versionId":"1414534","versionStart":"2021-01-01","quote":"4° voor niet-efficiënte warmte- of koudenetten de netto thermische energie geleverd aan de afnemers van thermische energie, in TJ, in totaliteit en opgesplitst enerzijds in warm water, stoom en koudetransportmedium en anderzijds volgens de sector waaraan wordt geleverd;"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-3c831183ca5d7ef40b54a881","versionId":"1414534","versionStart":"2021-01-01","quote":"5° de lengte van het warmte- of koudenet, in kilometer;"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-3c831183ca5d7ef40b54a881","versionId":"1414534","versionStart":"2021-01-01","quote":"6° het aantal huishoudelijke en niet-huishoudelijke afnemers van thermische energie van het warmte of koudenet, zowel het totaal aantal als opgesplitst per warmte- of koudeleverancier."}],"actor":{"text":"Heat or cooling network operator","evidenceIds":["e1"]},"action":{"text":"Reports to VEKA, separately for each heat or cooling network, the following data on the previous calendar year: 1° net installed thermal capacity in MW, in total and by technology or generating unit; 2° net thermal energy produced and supplied to the network in TJ, in total and split by medium (hot water, steam, cooling medium) and by technology or generating unit; 3° for efficient networks, and 4° for non-efficient networks, net thermal energy delivered to customers in TJ, in total and split by medium and by customer sector; 5° network length in km; 6° number of household and non-household customers, in total and per heat or cooling supplier.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"timing":[{"text":"Annually before 31 March (31 March itself is too late), on the previous calendar year. The first report was due by 1 July 2019; that date is historical.","evidenceIds":["e1"]}],"quantities":[{"text":"Units: MW for installed thermal capacity, TJ for thermal energy produced and delivered, km for network length, number of customers.","evidenceIds":["e2","e3","e4","e5","e6","e7"]}],"limitations":["Archived article 10.1.1/1., publisher version 1414534; start metadata 2021-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","The minister may further specify and add to the list of data (art. 10.1.1/1, second paragraph); no ministerial decree doing so was researched. The definitions of heat or cooling network operator and of efficient networks are in other provisions and were not checked here. Relevance to a construction company: only if it operates a heat or cooling network.","LR5 improvement 2026-12-16: after two blind Opus initial reviews (run-lr5-opus-w22-ae41-a and -b, package lp-ae41e0ca4d9bca07ea85c058) and the GPT-6.2 review chatgpt-p1012-20261213-1922, the six statutory data items and their units are now stated (the former limitation saying they required separate review is removed), the first 2019 deadline is marked historical and the ministerial power to add data is noted. Quotations re-checked against version 1414534 (from 1 January 2021, no end date or future version)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.1.1/1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-170fe315-6cdd-4cfb-acc5-177bc3d4e5f6

- inputSha256: `67952427feabcfcdc77cd8374d30f47c20cadf87a499b1ff2becb87ad8d37cfa`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-3c831183ca5d7ef40b54a881 (context), flemish-energy-decree-2010/p-170fe3156cddfcfb9cc5177b (cited), flemish-energy-decree-2010/p-2e6d23f4e92e95f6eab8467f (context), flemish-energy-decree-2010/p-80ccc87e7e40d5bfe47131c8 (context), flemish-energy-decree-2010/p-999927bcc6a1f7ec77eedff8 (cited), flemish-energy-decree-2010/p-b3305feeb50e6518f6056a50 (cited), flemish-energy-decree-2010/p-e2f1aff97edf899da074a0bc (context), flemish-energy-decree-2010/p-cb76970b21dc5f7671a448be (context), flemish-energy-decree-2010/p-038f2d555721668d4f415991 (cited), flemish-energy-decree-2010/p-1d05b9d7a99bdce567b4a4f3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-170fe315-6cdd-4cfb-acc5-177bc3d4e5f6","kind":"deadline","title":"Flemish Energiebesluit art. 10.1.3: for each CHP installation, the operator makes the certificate, technical, fuel-use and production data of the previous calendar year and the installed capacity and owners' sectors on 31 December of that year available to VEKA each year before 1 April","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-170fe3156cddfcfb9cc5177b","versionId":"1414535","versionStart":"2021-01-01","quote":"Voor elke warmtekrachtinstallatie stelt de exploitant jaarlijks voor 1 april de gegevens inzake de toekenning van certificaten voor de installatie, de technische kenmerken van de installatie, het brandstofverbruik per type brandstof, de bruto- en netto-elektriciteitsproductie en de warmteproductie tijdens het voorgaande kalenderjaar ter beschikking van het VEKA, alsook het opgestelde elektrisch en thermisch vermogen en de sectoren waartoe de eigenaars van de warmte en de elektriciteit behoren op 31 december van het voorgaande kalenderjaar. De minister bepaalt de technische kenmerken van de installaties waarover gegevens verstrekt moeten worden."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-999927bcc6a1f7ec77eedff8","versionId":"1162386","versionStart":"2011-01-01","quote":"De minister bepaalt de sectorbenaming en -indeling, de eenheden, de vorm en de structuur waaronder de gegevens, vermeld in artikel 10.1.1 tot en met 10.1.5, ter beschikking gesteld moeten worden."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-b3305feeb50e6518f6056a50","versionId":"1162387","versionStart":"2011-01-01","quote":"De minister bepaalt de rapporteringswijze van de gegevens, vermeld in artikel 10.1.1 tot en met 10.1.5."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-038f2d555721668d4f415991","versionId":"1414539","versionStart":"2021-01-01","quote":"De gerapporteerde gegevens geven de werkelijkheid op een objectieve en onafhankelijke wijze weer."}],"actor":{"text":"Operator (exploitant) of each CHP installation; art. 10.1.3 sets no capacity threshold.","evidenceIds":["e1"]},"action":{"text":"Make the specified certificate, technical, fuel, production, capacity and sector information available to VEKA","evidenceIds":["e1"]},"conditions":[{"text":"The data are made available in the sector classification, units, form and structure (art. 10.1.7) and by the reporting method (art. 10.1.8) the minister sets, and must reflect reality objectively and independently (art. 10.1.9).","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Each year before 1 April (1 April itself is too late): certificate, technical, fuel-use, gross and net electricity and heat production data for the previous calendar year; installed electrical and thermal capacity and the sectors of the owners of the heat and electricity on 31 December of the previous calendar year.","evidenceIds":["e1"]}],"limitations":["Archived article 10.1.3., publisher version 1414535; start metadata 2021-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","The minister sets the technical characteristics to report (art. 10.1.3), the sector names and classification, units, form and structure (art. 10.1.7, e2) and the reporting method (art. 10.1.8, e3); art. 10.1.9 requires objective and independent data and lets the minister set accuracy, completeness and consistency requirements (e4). No ministerial decree under these articles was identified in the archive, so their content is unknown.","LR5 improvement 2026-12-16: the ministerial implementing powers of arts. 10.1.7-10.1.9 are cited as dependencies, the actor is tied to each CHP installation's operator, and the 'before 1 April' term and the two reference points (previous-year activity, 31 December snapshot) are separated (initial review chatgpt-p1012-20261213-1922 f1)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e1","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.1.3, Art. 10.1.9, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2e6d23f4-e92e-45f6-aab8-467fc3d4e5f6

- inputSha256: `9cab02c379a35e1f1a08921ae72353ef8ffa75c18dce6e5b55c84f5517e12617`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-170fe3156cddfcfb9cc5177b (context), flemish-energy-decree-2010/p-2e6d23f4e92e95f6eab8467f (cited), flemish-energy-decree-2010/p-cb76970b21dc5f7671a448be (context), flemish-energy-decree-2010/p-80ccc87e7e40d5bfe47131c8 (context), flemish-energy-decree-2010/p-999927bcc6a1f7ec77eedff8 (cited), flemish-energy-decree-2010/p-b3305feeb50e6518f6056a50 (cited), flemish-energy-decree-2010/p-e2f1aff97edf899da074a0bc (context), flemish-energy-decree-2010/p-038f2d555721668d4f415991 (cited), flemish-energy-decree-2010/p-1d05b9d7a99bdce567b4a4f3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2e6d23f4-e92e-45f6-aab8-467fc3d4e5f6","kind":"deadline","title":"Energiebesluit art. 10.1.4: the operator of each renewable-energy installation in Flanders makes its certificate, technical, production, source, capacity and sector data available to VEKA every year before 1 April","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-2e6d23f4e92e95f6eab8467f","versionId":"1414536","versionStart":"2021-01-01","quote":"Voor elke hernieuwbare-energie-installatie stelt de exploitant jaarlijks vóór 1 april de gegevens inzake de toekenning van certificaten voor de installatie, de technische kenmerken van de installatie, de bruto- en netto-elektriciteitsproductie en de warmteproductie tijdens het voorgaande kalenderjaar ter beschikking van het VEKA, alsook de hernieuwbare energiebron, het opgestelde elektrisch en thermisch vermogen en de sectoren waartoe de eigenaars van de warmte en de elektriciteit behoren op 31 december van het voorgaande kalenderjaar. De minister bepaalt de technische kenmerken van de hernieuwbare-energie-installaties waarvoor gegevens verstrekt moeten worden."},{"sourceId":"flemish-energy-decree-2010","id":"e2","passageId":"p-2e6d23f4e92e95f6eab8467f","versionId":"1414536","versionStart":"2021-01-01","quote":"De minister bepaalt de technische kenmerken van de hernieuwbare-energie-installaties waarvoor gegevens verstrekt moeten worden."},{"sourceId":"flemish-energy-decree-2010","id":"e3","passageId":"p-999927bcc6a1f7ec77eedff8","versionId":"1162386","versionStart":"2011-01-01","quote":"De minister bepaalt de sectorbenaming en -indeling, de eenheden, de vorm en de structuur waaronder de gegevens, vermeld in artikel 10.1.1 tot en met 10.1.5, ter beschikking gesteld moeten worden."},{"sourceId":"flemish-energy-decree-2010","id":"e4","passageId":"p-b3305feeb50e6518f6056a50","versionId":"1162387","versionStart":"2011-01-01","quote":"De minister bepaalt de rapporteringswijze van de gegevens, vermeld in artikel 10.1.1 tot en met 10.1.5."},{"sourceId":"flemish-energy-decree-2010","id":"e5","passageId":"p-038f2d555721668d4f415991","versionId":"1414539","versionStart":"2021-01-01","quote":"Als het VEKA anomalieën of belangrijke incoherenties vaststelt in de gerapporteerde gegevens, vermeld in artikel 10.1.1 tot en met 10.1.5, kan het de rapporteringsplichtige verdere informatie vragen over de betreffende afzonderlijke gegevens en over de berekeningsmethode waarop samengevoegde gegevens gebaseerd zijn."}],"actor":{"text":"The operator (exploitant) of a renewable-energy installation; the installations covered depend on the technical characteristics set by the minister.","evidenceIds":["e1","e2"]},"action":{"text":"Make specified certificate, technical, production, source, capacity and sector information available to VEKA","evidenceIds":["e1"]},"conditions":[{"text":"The minister determines the technical characteristics of the renewable-energy installations for which data must be provided, the sector names and classification, units, form and structure, and the reporting method (arts. 10.1.4, 10.1.7 and 10.1.8); those ministerial rules are not archived here, so the exact installations covered and the reporting format stay unknown.","evidenceIds":["e2","e3","e4"]},{"text":"If VEKA finds anomalies or significant inconsistencies in the reported data, it may ask the reporting party for further information on the individual data and on the calculation method behind aggregated data (art. 10.1.9).","evidenceIds":["e5"]}],"timing":[{"text":"Every year before 1 April (1 April itself is too late): production data cover the preceding calendar year; the renewable source, installed electrical and thermal capacity and the sectors of the owners of the heat and electricity are given as at 31 December of the preceding calendar year.","evidenceIds":["e1"]}],"limitations":["Archived article 10.1.4., publisher version 1414536; start metadata 2021-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","LR5 improvement 2026-12-16: added the ministerial delegations of arts. 10.1.4 (last sentence), 10.1.7 and 10.1.8 (not archived, so scope and format stay unknown) and VEKA's power under art. 10.1.9 to ask the reporting party for further information on anomalies; split the two time bases. Separate annual reporting duties apply to CHP installations (art. 10.1.3, lk-170fe315-6cdd-4cfb-acc5-177bc3d4e5f6) and self-generation installations (art. 10.1.5, lk-cb76970b-21dc-4f76-a1a4-48bec3d4e5f6); whether an installation can fall under more than one is not settled here. This is a duty of the operator, not of every installer. Art. 10.1.4 version 1414536 is the only archived version."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e1","e2","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.1.4, Art. 10.1.9, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a7ce2f19-3b1a-4a7c-8d52-9f2c6c2b7541

- inputSha256: `9d48cd727f9e28072d5bade92c507a5adb260648d14eda4df09c37c1326e26ba`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-4c8a6c1f3f42e4e883d63445 (context), flemish-energy-decree-2010/p-96acc9a203714278008311a5 (cited), flemish-energy-decree-2010/p-8ecc412ab7f0c233db5129e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a7ce2f19-3b1a-4a7c-8d52-9f2c6c2b7541","kind":"deadline","title":"Energy regulatory sandbox final evaluation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-96acc9a203714278008311a5","versionId":"1371705","versionStart":"2019-04-29","quote":"§ 2. Uiterlijk drie maanden na het verstrijken van de tijdsduur van de erkenning als regelluwe zone voor energie bezorgt de houder van de erkenning de minister een rapport met een eindevaluatie van het project. Dat eindrapport bevat minstens een bespreking van de kritische succesfactoren die hebben bijgedragen tot het al dan niet slagen van het project, de lessen die daaruit kunnen worden getrokken, en de manier waarop het project kan worden veralgemeend."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-96acc9a203714278008311a5","versionId":"1371705","versionStart":"2019-04-29","quote":"Het ontwerp-eindrapport wordt voorafgaand aan het indienen voorgelegd aan de door de Vlaamse Regering aangeduide externe experten, vermeld in artikel 10/1.1.3, eerste lid, 5°. De conclusies van deze experten worden bij het in te dienen eindrapport gevoegd."}],"actor":{"text":"Holder of energy sandbox recognition","evidenceIds":["e1","e2"]},"action":{"text":"Submit final project evaluation to the minister","evidenceIds":["e1","e2"]},"timing":[{"text":"No later than three months after the recognition period expires; external experts see the draft before submission.","evidenceIds":["e1","e2"]}],"limitations":["Archived article 10/1.4.1., publisher version 1371705; start metadata 2019-04-29T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-29","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 10/1.4.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b18da5a6-5344-4612-a7f8-ac69c3d4e5f6

- inputSha256: `32e7086e5ede78988506749d1e21b059c2cdc168003ffada483b8212b9ce39a8`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-733a3ddef1dbf5c3e502052f (context), flemish-energy-decree-2010/p-b18da5a65344d61297f8ac69 (cited), flemish-energy-decree-2010/p-d77ad20e4ccade2a5ca1bf2b (context), flemish-energy-decree-2010/p-806027d62e6bc7a02f16d66f (context), flemish-energy-decree-2010/p-666d452db2a1e0e9299d974d (cited), flemish-energy-decree-2010/p-4a163da13d73946d921495b3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b18da5a6-5344-4612-a7f8-ac69c3d4e5f6","kind":"threshold","title":"Network operator capital ownership ceiling","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-b18da5a65344d61297f8ac69","versionId":"1377024","versionStart":"2019-06-21","quote":"Producenten, invoerders van buitenlands aardgas, houders van een leveringsvergunning, tussenpersonen,aanbieder van energiediensten, ESCO's, aggregatoren of de met die ondernemingen verbonden of geassocieerde ondernemingen bezitten alleen of gezamenlijk ten hoogste 30 % van het kapitaal van de netbeheerder en de werkmaatschappij."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-666d452db2a1e0e9299d974d","versionId":"1377021","versionStart":"2019-06-21","quote":"De voorwaarden die in deze onderafdeling worden opgelegd betreffende de beheersmatige en juridische onafhankelijkheid van de netbeheerder ten aanzien van invoerders van buitenlands aardgas, producenten, houders van een leveringsvergunning , tussenpersonen, aanbieders van energiediensten, ESCO's en aggregatoren, gelden niet voor netbeheerders voor de productie en leveringsactiviteiten die zij uitoefenen op grond van artikel 4.1.7 en 4.1.22 van het Energiedecreet van 8 mei 2009, op grond van het technische reglement, vermeld in artikel 11 van de wet van 29 april 1999 betreffende de organisatie van de elektriciteitsmarkt, en op grond van de gedragscode, vermeld in artikel 15/5undecies van de wet van 12 april 1965 betreffende het vervoer van gasachtige producten en andere door middel van leidingen."}],"actor":{"text":"Listed energy market participants and affiliated or associated enterprises","evidenceIds":["e1"]},"action":{"text":"Hold individually or jointly no more than the stated proportion of network operator and operating company capital","evidenceIds":["e1"]},"exceptions":[{"text":"Art. 3.1.9: the conditions of this subsection on the management and legal independence of the network operator (Subsection IV, which contains arts. 3.1.9 to 3.1.20, art. 3.1.12 included) do not apply to network operators for the production and supply activities they carry out under arts. 4.1.7 and 4.1.22 of the Energy Decree of 8 May 2009, under the technical regulation referred to in art. 11 of the Act of 29 April 1999 on the organisation of the electricity market, and under the code of conduct referred to in art. 15/5undecies of the Act of 12 April 1965 on the transport of gaseous and other products by pipeline. The exclusion is framed by the operator's activities, while art. 3.1.12 caps the capital that third parties hold; how it limits this ceiling is not settled by the text and stays unknown.","evidenceIds":["e2"]}],"quantities":[{"text":"Maximum 30%.","evidenceIds":["e1"]}],"limitations":["Archived article 3.1.12., publisher version 1377024; start metadata 2019-06-21T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","LR5 improvement 2026-12-17: added the art. 3.1.9 exclusion (e2, archived version 1377021 from 21 June 2019), as in the corrected twin lk-d77ad20e-4cca-4e2a-aca1-bf2bc3d4e5f6 (art. 3.1.14): the archived table of contents places art. 3.1.12 in the same Subsection IV ('De voorwaarden betreffende de beheersmatige en juridische onafhankelijkheid van de netbeheerder ...') whose conditions art. 3.1.9 excludes. Art. 3.2.7 (version 1162072 from 1 January 2011) separately requires holders of a supply licence to meet arts. 3.1.12, 3.1.13, 3.1.14 and 3.1.20; that is a separate rule not stated here. Arts. 3.1.9 and 3.1.12 have no future version in the archived Codex copy and are not amended by the decree of 29 May 2026. Energy Decree arts. 4.1.7 and 4.1.22 and the referenced federal acts were not read for this exclusion."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 3.1.12, Art. 3.1.9, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1638acd7-9bf9-4a2b-aa1b-5892722a1048

- inputSha256: `d28acf41bf9515d1359c697f8160545ea5054e43319739183bb4eece6bf71c4a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-92168719ab3a03746d6a5535 (context), flemish-energy-decree-2010/p-7a118786f210724941727f8f (cited), flemish-energy-decree-2010/p-b910213a19f419e86a64ebb7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1638acd7-9bf9-4a2b-aa1b-5892722a1048","kind":"obligation","title":"Flemish Energiebesluit: Network operator designation announcement","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-7a118786f210724941727f8f","versionId":"1512664","versionStart":"2025-01-01","quote":"Het opstarten van de procedure tot aanwijzing van een of meer netbeheerders wordt door de Vlaamse Nutsregulator bekendgemaakt in het Belgisch Staatsblad met een aankondiging."}],"actor":{"text":"Flemish Utilities Regulator","evidenceIds":["e1"]},"action":{"text":"Announce the start of the network-operator designation procedure in the Belgian Official Gazette","evidenceIds":["e1"]},"limitations":["Archived article 3.1.21., publisher version 1512664, recorded start 2025-01-01T00:00:00, recorded end unknown; these are source metadata, not verified legal applicability.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 3.1.21, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7258998c-f45c-4a8e-94a5-e59327d5d20b

- inputSha256: `84bfe1b2406e7ff545fe972279f154b4b4b970d40f121d71ae1207e8781e8794`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-fa9b8b39913101fabf89881d (context), flemish-energy-decree-2010/p-6335e5fb2627cd1a69946534 (cited), flemish-energy-decree-2010/p-f95007a6ebb61a4c924a33ae (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7258998c-f45c-4a8e-94a5-e59327d5d20b","kind":"obligation","title":"Flemish Energiebesluit: Plug-in PV notification and digital-meter exception","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-6335e5fb2627cd1a69946534","versionId":"1527312","versionStart":"2025-06-19","quote":"Een netgebruiker meldt de koppeling van stekkerzonnepanelen aan zijn elektrische binneninstallatie bij de elektriciteitsdistributienetbeheerder binnen 30 dagen na koppeling, tenzij op zijn toegangspunt reeds een digitale meter geplaatst werd en het vermogen van de stekkerzonnepalen beperkt is tot 800 Watt."}],"actor":{"text":"Network user","evidenceIds":["e1"]},"action":{"text":"Notify the electricity distribution network operator of connection of plug-in solar panels to the internal electrical installation","evidenceIds":["e1"]},"exceptions":[{"text":"Digital meter already installed at access point and plug-in PV power limited to 800 W","evidenceIds":["e1"]}],"timing":[{"text":"Within 30 days after connection","evidenceIds":["e1"]}],"limitations":["Archived article 3.1.52/1., publisher version 1527312, recorded start 2025-06-19T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.","Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-06-19","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 3.1.52/1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-945cff76-ad4f-4420-ac16-2a2dd4e5f6a7

- inputSha256: `cf1b5fa871fbcb1216a2ee5d0362a1eb0a17c9483161e76e416fb0dd730bc563`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-ec83b66394d2917601d52ce8 (context), flemish-energy-decree-2010/p-945cff76ad4f34204c162a2d (cited), flemish-energy-decree-2010/p-459e3f7fe231ba0cdc2621a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-945cff76-ad4f-4420-ac16-2a2dd4e5f6a7","kind":"obligation","title":"Network operator processor agreement for personal metering data","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-945cff76ad4f34204c162a2d","versionId":"1377048","versionStart":"2019-06-21","quote":"Als de netbeheerder voor de verwerking van relationele gegevens, technische gegevens en meetgegevens die ook persoonsgegevens zijn, die deel uitmaakt van de uitoefening van zijn taken, vermeld in artikel 4.1.8/2, eerste lid, 1° en 3°, van het Energiedecreet van 8 mei 2006, een beroep doet op een verwerker, sluit de netbeheerder, hierin bijgestaan door de functionaris voor gegevensbescherming, een schriftelijke overeenkomst met die verwerker conform artikel 28 van de algemene verordening gegevensbescherming. Die overeenkomst bepaalt:"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-945cff76ad4f34204c162a2d","versionId":"1377048","versionStart":"2019-06-21","quote":"1° het onderwerp en de duur van de verwerking;"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-945cff76ad4f34204c162a2d","versionId":"1377048","versionStart":"2019-06-21","quote":"2° de aard en het doel van de verwerking;"}],"actor":{"text":"Network operator assisted by its data protection officer","evidenceIds":["e1","e2","e3"]},"action":{"text":"Conclude a written GDPR article 28 agreement with the processor","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Processor engaged for personal relational, technical or metering data in the referenced statutory tasks.","evidenceIds":["e1","e2","e3"]}],"limitations":["Archived article 3.1.60., publisher version 1377048; start metadata 2019-06-21T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Full mandatory contractual contents and apparent date error in the archive cross-reference require review."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 3.1.60, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8f427eb9-57b8-4aa5-ba15-71db5fa8c2fa

- inputSha256: `72991bfae876def5c7643da9157623fa70e46fe53437f83e0898fa014543a6d6`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-b8ba08e59d2efc77a0b27b9e (context), flemish-energy-decree-2010/p-96bb1ee39739d8713b1f0210 (cited), flemish-energy-decree-2010/p-964ecd31950fe025a6d8b53e (context), flemish-energy-decree-2009/p-c4b33c15e42d6b395ba44390 (context), flemish-energy-decree-2009/p-e96015cebe287db853db2588 (cited), flemish-energy-decree-2009/p-d67919ecee3558e367499a2a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8f427eb9-57b8-4aa5-ba15-71db5fa8c2fa","kind":"obligation","title":"Flemish Energiebesluit art. 3.1.61, § 3, first and second paragraphs: the network operator keeps the data collected from digital, electronic or analogue meters under Energy Decree art. 4.1.8/2 in a separate database that is not linked to its other databases, files or data unless necessary for its tasks or another legal obligation, and that is accessible only to the parties listed in Energy Decree art. 4.1.22/5","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-96bb1ee39739d8713b1f0210","versionId":"1377049","versionStart":"2019-06-21","quote":"§ 3. De netbeheerder zorgt ervoor dat de gegevens verzameld uit de digitale, elektronische of analoge meters overeenkomstig artikel 4.1.8/2 van het Energiedecreet van 8 mei 2009, worden bewaard in een afzonderlijke databank, in de zin van artikel I.13, 6° Wetboek Economisch Recht, die op geen enkele wijze gelinkt wordt met andere databanken, bestanden en/of gegevens van de netbeheerder, tenzij dit noodzakelijk zou zijn ingevolge de uitvoering van zijn taken voortvloeiend uit het Energiedecreet van 8 mei 2009, dit besluit of ter nakoming van enige andere wettelijke verplichting."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-96bb1ee39739d8713b1f0210","versionId":"1377049","versionStart":"2019-06-21","quote":"De gegevens in de databank, vermeld in het eerste lid, zijn alleen toegankelijk voor de partijen opgesomd in artikel 4.1.22/5 van het Energiedecreet van 8 mei 2009."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-e96015cebe287db853db2588","versionId":"1507360","versionStart":"2025-01-01","quote":"De netbeheerder of zijn werkmaatschappij verleent, met inachtneming van het tweede lid en hetgeen bepaald is in artikel 4.1.8/2, aan de volgende partijen toegang tot de gegevens verzameld uit de digitale, elektronische of analoge meter:"}],"actor":{"text":"Network operator (netbeheerder)","evidenceIds":["e1"]},"action":{"text":"Ensure that the data collected from digital, electronic or analogue meters under Energy Decree art. 4.1.8/2 are kept in a separate database (within the meaning of Code of Economic Law art. I.13, 6°) that is not linked in any way to other databases, files or data of the network operator, and that the data in that database are accessible only to the parties listed in Energy Decree art. 4.1.22/5.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"The database may be linked where this is necessary to carry out the network operator's tasks under the Energy Decree of 8 May 2009 or the Energiebesluit, or to comply with any other legal obligation. The exception concerns linking only, not the access restriction.","evidenceIds":["e1"]}],"limitations":["Archived article 3.1.61., publisher version 1377049; start metadata 2019-06-21T00:00:00, end metadata unknown, no future version in the archive and not amended by the government decree of 29 May 2026. Dates are not a current applicability conclusion.","Scope: art. 3.1.61 sits in title III, chapter I (management of the distribution networks and the local transport network of electricity in the Flemish Region), section X (data processing), subsection III (risk management system), as read in the archived table of contents.","The parties listed in Energy Decree art. 4.1.22/5 (version 1507360, from 1 January 2025) include authorities, bodies with tasks of general interest, network operators, producers, suppliers and other market parties, the network user, another party with the network user's consent, and any party for fully anonymised data; the network operator grants each party access only to the data strictly necessary for its tasks (second paragraph). The list is context and is not restated as a claim.","Not covered here: the duty of the parties with access to limit processing and not to combine the data (third paragraph of § 3, successor lk-af13785c-c028-4896-b307-5bc96185b526); the network operator's duty to publish on its website a list of the situations in which combining databases is legally allowed (fourth paragraph); the security, pseudonymisation and encryption requirement (fifth paragraph); and the data protection impact assessment duties of §§ 1 and 2.","LR5 improvement 2026-12-17: split from the compound record lk-96bb1ee3-9739-4871-ab1f-0210d4e5f6a7 after two blind Opus initial reviews (run-lr5-opus-w23-7804-a and -b, package lp-780484206e126f8302d89d40), which found duties of different actors joined; this record states the network operator's separate-database and access-restriction duty with its linking exception. Quotations re-checked against version 1377049.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-96bb1ee3-9739-4871-ab1f-0210d4e5f6a7","evidenceIds":["e1","e2"],"note":"Atomic successor: network operator's separate-database and access-restriction duty, art. 3.1.61, § 3, first and second paragraphs."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.1.22/5, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-af13785c-c028-4896-b307-5bc96185b526

- inputSha256: `c09f785d69f9032a827209e313c5edea37804d7b75e1480d1c23a2a84613638d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-b8ba08e59d2efc77a0b27b9e (context), flemish-energy-decree-2010/p-96bb1ee39739d8713b1f0210 (cited), flemish-energy-decree-2010/p-964ecd31950fe025a6d8b53e (context), flemish-energy-decree-2009/p-c4b33c15e42d6b395ba44390 (context), flemish-energy-decree-2009/p-e96015cebe287db853db2588 (cited), flemish-energy-decree-2009/p-d67919ecee3558e367499a2a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-af13785c-c028-4896-b307-5bc96185b526","kind":"obligation","title":"Flemish Energiebesluit art. 3.1.61, § 3, third paragraph: parties with access under Energy Decree art. 4.1.22/5 to the meter data read by the network operator process those data only for the tasks of Energy Decree arts. 4.1.22/6 to 4.1.22/12 or another legal obligation, and do not combine them with other data they already process unless required for those tasks or another legal obligation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-96bb1ee39739d8713b1f0210","versionId":"1377049","versionStart":"2019-06-21","quote":"De partijen die overeenkomstig artikel 4.1.22/5 van het Energiedecreet van 8 mei 2009 toegang hebben tot de gegevens die door de netbeheerder overeenkomstig artikel 4.1.8/2 van hetzelfde decreet worden af- en uitgelezen, zorgen ervoor dat deze gegevens enkel verwerkt worden om de taken vermeld in artikel 4.1.22/6 tot en met 4.1.22/12 van het voormelde decreet uit te voeren of om te voldoen aan enige andere wettelijke verplichting. Deze gegevens worden niet gecombineerd met andere gegevens die de partij reeds verwerkt, tenzij dit vereist is om voormelde taken uit te voeren of te voldoen aan enige andere wettelijke verplichting."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e96015cebe287db853db2588","versionId":"1507360","versionStart":"2025-01-01","quote":"De netbeheerder of zijn werkmaatschappij verleent, met inachtneming van het tweede lid en hetgeen bepaald is in artikel 4.1.8/2, aan de volgende partijen toegang tot de gegevens verzameld uit de digitale, elektronische of analoge meter:"}],"actor":{"text":"Each party that has access, under Energy Decree art. 4.1.22/5, to the data read by the network operator under Energy Decree art. 4.1.8/2","evidenceIds":["e1","e2"]},"action":{"text":"Ensure that these data are processed only to carry out the tasks set out in Energy Decree arts. 4.1.22/6 to 4.1.22/12 or to comply with any other legal obligation, and do not combine them with other data the party already processes.","evidenceIds":["e1"]},"exceptions":[{"text":"Combining with other data the party already processes is allowed where it is required to carry out those tasks or to comply with any other legal obligation.","evidenceIds":["e1"]}],"limitations":["Archived article 3.1.61., publisher version 1377049; start metadata 2019-06-21T00:00:00, end metadata unknown, no future version in the archive and not amended by the government decree of 29 May 2026. Dates are not a current applicability conclusion.","Scope: art. 3.1.61 sits in title III, chapter I (management of the distribution networks and the local transport network of electricity in the Flemish Region), section X (data processing), subsection III (risk management system), as read in the archived table of contents.","Arts. 4.1.22/6 to 4.1.22/12 of the Energy Decree set the processing purposes of particular parties (for example the network operator, suppliers, energy service providers, flexibility service providers and aggregators, authorities, bodies with tasks of general interest and the Flemish Utility Regulator). Not every party in art. 4.1.22/5 (for example the network user, a party with the network user's consent, or a party receiving fully anonymised data) was matched to a task article; how the purpose limitation applies to those parties is left unknown.","The network operator's separate-database and access-restriction duty (first and second paragraphs of § 3) is in successor lk-8f427eb9-57b8-4aa5-ba15-71db5fa8c2fa. The publication of the list of situations in which databases may be combined, the security, pseudonymisation and encryption requirement, and the impact assessment duties of §§ 1 and 2 are not stated here.","Relevance to a construction company: it is not a listed market party; it could have access only as a network user or with the network user's consent (art. 4.1.22/5, first paragraph, 4° and 5°), which is not established here.","LR5 improvement 2026-12-17: split from the compound record lk-96bb1ee3-9739-4871-ab1f-0210d4e5f6a7 after two blind Opus initial reviews (run-lr5-opus-w23-7804-a and -b, package lp-780484206e126f8302d89d40), which found that the third paragraph binds the parties with access, not the network operator named as actor. Quotations re-checked against version 1377049 of art. 3.1.61 and version 1507360 of Energy Decree art. 4.1.22/5.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-96bb1ee3-9739-4871-ab1f-0210d4e5f6a7","evidenceIds":["e1"],"note":"Atomic successor: purpose limitation and ban on combining for parties with access, art. 3.1.61, § 3, third paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.1.22/5, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6a731ce5-2e51-4b9a-97fc-ec6a18d073b5

- inputSha256: `6fa4f3f8f66b5a33684a55c3a56d502391776edf8ec509225ddabc95e4769eb3`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-d431ee809e41dc32ad9eabb6 (context), flemish-energy-decree-2010/p-ad55610c83ac7cf6e231ea1b (cited), flemish-energy-decree-2010/p-4efb7169e202214785766d1a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6a731ce5-2e51-4b9a-97fc-ec6a18d073b5","kind":"prohibition","title":"Energy community membership agreement must be voluntary","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-ad55610c83ac7cf6e231ea1b","versionId":"1439808","versionStart":"2022-01-01","quote":"De overeenkomst tussen de energiegemeenschap van burgers of de hernieuwbare-energiegemeenschap en elk van de vennoten of leden ervan, wordt gesloten op volstrekt vrijwillige basis en kan niet verplicht worden gesteld door enige andere overeenkomst die de partijen bindt. De overeenkomst wordt geformuleerd in duidelijke en begrijpelijke taal en omvat de volgende gegevens:"}],"actor":{"text":"Energy community and its members or partners","evidenceIds":["e1"]},"action":{"text":"Conclude membership agreement voluntarily; do not make it compulsory by another binding agreement","evidenceIds":["e1"]},"conditions":[{"text":"Agreement between citizen or renewable energy community and each partner/member.","evidenceIds":["e1"]}],"limitations":["Archived article 3.3.1., publisher version 1439808; start metadata 2022-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","The following mandatory agreement particulars require separate examination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 3.3.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-fec35aa385277d88b870c83e (context by lk-f4973d45-4205-449f-89b7-24f68ba81717)

```text
De Vlaamse Regering bepaalt de voorwaarden waaraan de energiehuizen moeten voldoen om in het kader van de taken, vermeld in artikel 9.1.1, door het Vlaamse Gewest te worden aanvaard.
Onverminderd het eerste lid voldoet elk energiehuis om als kredietbemiddelaar of kredietgever als vermeld in artikel 9.1.1, 1°, op te treden minstens aan de volgende voorwaarden:
1° het beschikt over rechtspersoonlijkheid;
2° het beschikt over de nodige expertise en kritische capaciteit op technisch, juridisch, financieel en boekhoudkundig vlak;
3° het kan werken volgens het derde-investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de door de Vlaamse Regering vastgestelde doelgroep;
4° het kan de sociale begeleiding van de door de Vlaamse Regering vastgestelde doelgroep garanderen.
```

### flemish-energy-decree-2009 p-ee9fc4812325e08dc7241f7a (cited by lk-f4973d45-4205-449f-89b7-24f68ba81717)

```text
§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige.
Als een gebouw dat gebouwd moet worden of in aanbouw is, door de aangifteplichtige wordt vervreemd voor een EPB-aangifte is ingediend, of als de omgevingsvergunning voor stedenbouwkundige handelingen door de aangifte- plichtige wordt overgedragen voor een EPB-aangifte is ingediend, wordt respectievelijk de nieuwe eigenaar of de nieuwe houder van de omgevingsvergunning voor stedenbouwkundige handelingen de nieuwe aangifteplichtige als aan de volgende voorwaarden is voldaan:
1° op het moment van de vervreemding of overdacht van de omgevingsvergunning voor stedenbouwkundige handelingen is het gebouw nog niet voorlopig opgeleverd;
2° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
3° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de oorspronkelijke aangifteplichtige is aangesteld, en dat is ondertekend door de verslaggever, de oorspronkelijke aangifteplichtige en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen instaat;
4° de oorspronkelijke aangifteplichtige stelt de nodige gegevens van werken die door hem of in zijn opdracht zijn uitgevoerd, ter beschikking van de nieuwe aangifteplichtige om de definitieve EPB-aangifte op te stellen.
De Vlaamse Regering kan nadere regels bepalen voor de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het tweede lid, 3°.
```

### flemish-energy-decree-2009 p-3d8f30a5d798ef5271921ad0 (context by lk-f4973d45-4205-449f-89b7-24f68ba81717)

```text
§ 2. In afwijking van paragraaf 1 is bij een overeenkomst tussen een promotor-bouwheer en een natuurlijke persoon of een rechtspersoon, en die tot doel heeft een gebouw te verkopen, te bouwen of te verbouwen, de promotor-bouwheer altijd de aangifteplichtige, tenzij aan de volgende drie voorwaarden is voldaan:
1° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
2° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de promotor-bouwheer is aangesteld, en dat is ondertekend door de verslaggever, de promotor-bouwheer en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen zal instaan;
3° de promotor-bouwheer stelt na de beëindiging van de werken de nodige gegevens van de door hem of in zijn opdracht uitgevoerde werken, ter beschikking van de aangifteplichtige met het oog op het opstellen van de definitieve EPB-aangifte.
Het eerste lid is ook van toepassing op elke overeenkomst waarbij de Woningbouwwet van toepassing is of contractueel van toepassing is gemaakt.
De Vlaamse Regering kan nadere regels bepalen met betrekking tot de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het eerste lid, 2°.
```

### flemish-energy-decree-2009 p-919799b66148ab8069308a60 (context by lk-17409cbc-bcd5-4593-9c52-12a12ea69016)

```text
Niet-residentiële gebouwen met verwarmingssystemen of met gecombineerde ruimteverwarmingsen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW en niet-residentiële gebouwen met airconditioningsystemen of gecombineerde airconditioningen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW, hebben uiterlijk op 31 december 2025 gebouwautomatisering en -controlesystemen. Vanaf 31 december 2029 geldt deze eis voor een nominaal vermogen van meer dan 70 kW.
De gebouwautomatisering en -controlesystemen, vermeld in het eerste lid, kunnen ten minste:
1° het energieverbruik permanent controleren, bijhouden, analyseren en de bijsturing ervan mogelijk maken;
2° de energie-efficiëntie van het gebouw toetsen, rendementsverliezen van technische bouwsystemen opsporen, en de persoon die verantwoordelijk is voor het beheer van de voorzieningen of de technische installaties, informeren over de mogelijkheden om de energie-efficiëntie te verbeteren;
3° communicatie met verbonden technische bouwsystemen en andere apparaten in het gebouw mogelijk maken, en interoperabel zijn met technische bouwsystemen van verschillende soorten eigendomstechnologieën, toestellen en fabrikanten;
4° de binnenmilieukwaliteit monitoren.
De Vlaamse Regering kan uitzonderingen bepalen voor gevallen waar het technisch of economisch niet haalbaar is om gebouwen van gebouwautomatisering en -controlesystemen te voorzien.
De Vlaamse Regering kan voor bepaalde gebouwen die voldoen aan de voorwaarden, vermeld in het eerste en tweede lid, vrijstellingen bepalen met betrekking tot verplichtingen aangaande regelmatige keuringen van:
1° de toegankelijke delen van verwarmingssystemen of van gecombineerde ruimteverwarmings-en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW;
2° de toegankelijke delen van airconditioningsystemen of gecombineerde airconditionings-en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW.
De Vlaamse Regering kan bepalen hoe het nominaal vermogen berekend wordt en kan nadere vereisten bepalen voor een systeem voor gebouwautomatisering en -controle.
De Vlaamse Regering kan de eigenaars, de houders van een zakelijk recht of gebruikers van een gebouw of installatie opleggen dat het gebouw over een systeem voor gebouwautomatisering en -controle beschikt.
```

### flemish-energy-decree-2009 p-447b7af81a86b2a8b60d5abe (cited by lk-17409cbc-bcd5-4593-9c52-12a12ea69016)

```text
§ 1. De Vlaamse Regering kan de eigenaars, de houders van een zakelijk recht of gebruikers van een gebouw opleggen dat het gebouw over een energieprestatiecertificaat moet beschikken. De Vlaamse Regering kan een lijst van type gebouwen vaststellen die geacht worden steeds energie te verbruiken om een specifieke binnentemperatuur te bereiken.
Het energieprestatiecertificaat bevat referentiewaarden op basis waarvan de energieprestaties van het gebouw kunnen worden beoordeeld en vergeleken met die van andere gebouwen. In het energieprestatiecertificaat worden ook aanbevelingen opgenomen voor de kostenefficiënte verbetering van de energieprestatie van het gebouw of tips voor goed gebruikersgedrag.
De Vlaamse Regering bepaalt de berekeningsmethode, de verdere inhoud en de vorm van het energieprestatiecertificaat.
De Vlaamse Regering kan ook nadere regels vastleggen voor de labeling van gebouwen, gebouweenheden of groepen van gebouwen en gebouweenheden. De Vlaamse Regering kan daarbij bepalen dat gebouwen, gebouweenheden of groepen van gebouwen of gebouweenheden een minimaal energieprestatielabel behalen. De Vlaamse Regering kan daarbij een onderscheid maken naar type van gebouw of gebouweenheid.
De geldigheidsduur van een energieprestatiecertificaat kan niet langer zijn dan tien jaar. De Vlaamse Regering bepaalt de gevallen waarin een energieprestatiecertificaat kan worden ingetrokken of aangepast.
```

### flemish-energy-decree-2009 p-3de825b086e947dd67c7336a (context by lk-17409cbc-bcd5-4593-9c52-12a12ea69016)

```text
§ 2. In gebouwen met een bruikbare vloeroppervlakte groter dan 1 000 m2 en waarin overheidsdiensten en instellingen gevestigd zijn die aan een groot aantal personen overheidsdiensten verstrekken, en die derhalve vaak door het publiek bezocht worden, wordt een geldig energieprestatiecertificaat aangebracht op een opvallende plaats die duidelijk zichtbaar is voor het publiek.
Vanaf 1 januari 2013 wordt de oppervlaktegrens, vermeld in het eerste lid, verlaagd tot 500 m2 en vanaf 1 januari 2015 tot 250 m2.
Met ingang van 1 januari 2013 wordt in niet-residentiële gebouwen met een totale bruikbare vloeroppervlakte van meer dan 500 m2, die frequent door het publiek worden bezocht, een geldig energieprestatiecertificaat aangebracht op een opvallende plaats die duidelijk zichtbaar is voor het publiek.
De Vlaamse Regering bepaalt de nadere regels om de bruikbare vloeroppervlakte te bepalen.
De Vlaamse Regering kan bepalen welke delen van het energieprestatiecertificaat aangebracht worden op een opvallende plaats die duidelijk zichtbaar is voor het publiek.
```

### flemish-energy-decree-2009 p-f28ad64ee1298d5f55e8ca7d (context by lk-1c626cd1-b5af-4e84-9b5b-1c7927a6db01)

```text
§ 2. Iedereen die een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit vermelden dat er verplichtingen gelden als vermeld in paragraaf 1.
Iedereen die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een onderhandse overeenkomst voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden dat voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid verplichtingen gelden als vermeld in paragraaf 1.
De instrumenterende ambtenaar die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een authentieke akte voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden welke verplichtingen, als vermeld in paragraaf 1, gelden voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid.
De Vlaamse Regering kan aan de instrumenterende ambtenaar, de personen, vermeld in het eerste lid, en aan derden verplichtingen opleggen in het kader van de uitvoering van de verplichtingen, vermeld in het eerste tot en met derde lid.
```

### flemish-energy-decree-2009 p-16da8dfe6a2187ba8f4ebe7b (cited by lk-1c626cd1-b5af-4e84-9b5b-1c7927a6db01)

```text
De Vlaamse Regering kan verplichtingen opleggen aan elke beheerder van een warmte- of koudenet, beheerder van een waterstofleiding of -net voor de distributie of het vervoer van waterstof, beheerder van een kleinschalige waterstofopslaginstallatie, beheerder van een distributienet, transmissienet, aardgasdistributienet, vervoersnet, gesloten distributienet, directe lijn, directe leiding, privédistributienet en net als vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet, elke waterstofproducent en verbruiker van waterstof, elke energieverbruiker met een verbruik van minstens 10 terajoule, elke energieleverancier en elke exploitant van een energie-opwekkingsinstallatie, om het VEKA accurate, volledige en consistente mededeling te doen van noodzakelijke gegevens voor het opmaken van het energierapport en voor de onderbouwing van het Vlaamse beleid inzake rationeel energiegebruik, hernieuwbare energiebronnen en klimaatverandering en voor het sociale energiebeleid. De Vlaamse Regering legt de eisen vast inzake accuraatheid, volledigheid en consistentie. De te verstrekken gegevens hebben minstens betrekking op :
1° de afname en het verbruik van energie door objectief omschreven categorieën van afnemers van elektriciteit, aardgas, thermische energie en andere energiebronnen en het verbruiksprofiel van die afnemers;
2° de kenmerken van energie-opwekkingsinstallaties en de hoeveelheid verwerkte en opgewekte energie in die installaties;
3° de hoeveelheid waterstof verbruikt door een rechtspersoon, evenals de wijze waarop die werd geproduceerd;
4° de hoeveelheid waterstof geproduceerd door een waterstofproducent, evenals de wijze waarop die werd geproduceerd;
5° de hoeveelheid waterstof geïnjecteerd op of afgenomen van een waterstofleiding of -net, evenals de wijze waarop die werd geproduceerd;
6° de hoeveelheid waterstof opgeslagen in of afgenomen van een klein- schalige waterstofopslaginstallatie, evenals de wijze waarop die werd geproduceerd.
De Vlaamse Regering bepaalt de categorie-indeling, de rapporteringstermijn en -wijze van de gegevens.
```

### flemish-energy-decree-2009 p-7cf65eddd6ef23384d538859 (context by lk-1c626cd1-b5af-4e84-9b5b-1c7927a6db01)

```text
§ 1. Het VEKA houdt een databank voor energiegebruik en energieproductie bij. De databank bevat gegevens met betrekking tot de gebouwen in het Vlaamse Gewest, hun ligging, hun verwarmingsinstallaties, de bijhorende energieopwekkingsinstallaties, en de energieproductie en het energieverbruik bij die gebouwen. De Vlaamse Regering bepaalt welke gegevens in die databank worden bijgehouden, doorgestuurd en opgenomen. Voor de unieke identificatie van de betrokken gebouweigenaars, huurders en houders van een zakelijk recht en van de personen op wie in het kader van deze databank verplichtingen rusten, kunnen de identificatiegegevens waaronder het ondernemingsnummer, het rijksregisternummer of het BIS-nummer, de naam en het adres opgevraagd en verwerkt worden.
De databank heeft de volgende doelstellingen:
1° de voorbereiding van het Vlaamse energie- en klimaatbeleid ondersteunen, en dat beleid monitoren en evalueren;
2° aan de rapporteringsvereisten inzake energie- en klimaat voldoen die in de federale, gewestelijke en Europese regelgeving zijn opgenomen;
3° de Vlaamse en Europese doelstellingen inzake energieen klimaatbeleid volgen;
4° data voor beleidsmatig wetenschappelijk onderzoek rond energie en klimaat aanleveren;
5° data voor communicatie en sensibilisering ter beschikking stellen;
6° informatievragen van derden over energie en klimaat beantwoorden;
7° de evolutie van de verduurzaming van de verwarming van het gebouwenpark volgen;
8° het volgen en handhaven van verplichtingen die aan installateurs, gebouweigenaars, huurders en houders van een zakelijk recht worden opgelegd voor de verwarmingsinstallaties in het gebouw;
8°/1 het volgen en handhaven van verplichtingen die aan afnemers, gebouweigenaars, erfpachters of opstalhouders worden opgelegd door of krachtens artikel 7.7.3;
8°/2 de verplichtingen volgen en handhaven die aan ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen wor-den opgelegd krachtens artikel 7.7.2;
9° energiefraude opsporen en detecteren;
10° de evolutie van hernieuwbaar en niet-hernieuwbaar energiegebruik van het residentiële en niet-residentiële gebouwenpark volgen;
11° de evolutie van hernieuwbare energieproductie van het residentiële en niet-residentiële gebouwenpark volgen;
12° gegevens ter beschikking stellen voor het opmaken van een energieprestatiecertificaat voor residentiële en niet-residentiële gebouwen;
13° de renovatieverplichting die aan gebouweigenaars, erfpachters of opstalhouders van residentiële en niet-residentiële gebouwen wordt opgelegd, volgen en handhaven;
14° de minimale eis voor het energieprestatielabel die aan gebouweigenaars, erfpachters of opstalhouders van residentiële en niet-residentiële gebouwen wordt opgelegd, bijsturen;
15° de verplichtingen volgen en handhaven voor energiedeskundigen, die gel-den bij de opmaak van een energieprestatiecertificaat voor niet-residenti-ele gebouwen.
```

### flemish-energy-decree-2009 p-293c5ad3ea4ae948ff32270f (context by lk-12f97244-74fa-4c0a-a608-2bd6d46ad15f)

```text
Elke overtreding van het beroepsgeheim, zoals vermeld in de artikelen 4.1.11 en 4.6.7, wordt gestraft met de straffen die bepaald zijn in artikel 352 van het Strafwetboek.
```

### flemish-energy-decree-2009 p-3084e3419ea2cb18623c37c2 (cited by lk-12f97244-74fa-4c0a-a608-2bd6d46ad15f)

```text
§ 1. Tenzij dit decreet in een specifieke procedure voorziet, kan de Vlaamse Nutsregulator elke natuurlijke persoon of rechtspersoon schriftelijk in gebreke stellen bij niet-naleving van de bepalingen van titel IV, IV/1, V, VI hoofdstuk I tot en met IV van titel VII en artikel 13.1.2, van dit decreet en de bijbehorende uitvoeringsbesluiten, met inbegrip van de tariefmethodologie, vermeld in artikel 4.1.30, de technische reglementen en het technisch reglement warmte- of koudenetten.
```

### flemish-energy-decree-2009 p-9d3fc8f968acf69ff3990a5d (context by lk-12f97244-74fa-4c0a-a608-2bd6d46ad15f)

```text
§ 2. De Vlaamse Nutsregulator kan de persoon die in gebreke werd gesteld overeenkomstig § 1 en werd gehoord of daartoe naar behoren werd opgeroepen, een van de administratieve geldboetes, vermeld in artikel 13.3.2, 13.3.3, 13.3.4 of 13.3.6, opleggen. De Vlaamse Nutsregulator zorgt ervoor dat er in deze gevallen geen kennelijke wanverhouding bestaat tussen de feiten die aan de administratieve boete ten grondslag ligt en de administratieve boete die op grond van die feiten wordt opgelegd.
De Vlaamse Nutsregulator legt de persoon die in gebreke werd gesteld wegens niet-naleving van de artikelen 7.1.10, 7.1.11 of 7.2.3, en werd gehoord of daartoe naar behoren werd opgeroepen, de administratieve boete op, voorzien in artikel 13.3.5.
```

### flemish-energy-decree-2009 p-e48599abf57e0ea9ceae1a1a (context by lk-12f97244-74fa-4c0a-a608-2bd6d46ad15f)

```text
§ 4. ...
```

### flemish-energy-decree-2009 p-eb590e63e26543e5a031a654 (cited by lk-12f97244-74fa-4c0a-a608-2bd6d46ad15f)

```text
§ 5. Na de ontvangst van de kennisgeving, vermeld in § 3, moet de administratieve geldboete binnen zestig dagen betaald worden.
De Vlaamse Nutsregulator kan uitstel van betaling verlenen voor een door haar bepaalde termijn.
```

### flemish-energy-decree-2009 p-6029deef505bd42ffa38142d (context by lk-12f97244-74fa-4c0a-a608-2bd6d46ad15f)

```text
§ 6. Als de betrokkene nalaat de administratieve geldboete binnen de in § 5 bepaalde termijn te betalen, wordt de geldboete bij dwangbevel ingevorderd.
Het dwangbevel wordt geviseerd en uitvoerbaar verklaard door een ambtenaar die daartoe door de Vlaamse Regering wordt aangewezen.
Het dwangbevel wordt betekend bij gerechtsdeurwaardersexploot met bevel tot betaling of bij aangetekende brief.
```

### flemish-energy-decree-2009 p-39280473840b8a5adae5d4a0 (context by lk-0b7217f0-81d4-4656-8ca6-4361c905c44c)

```text
§ 4. ...
```

### flemish-energy-decree-2009 p-7e6d6aad92de359afb3a5cca (cited by lk-0b7217f0-81d4-4656-8ca6-4361c905c44c)

```text
§ 5. De administratieve geldboete moet worden betaald binnen zestig dagen na de kennisgeving van de definitieve beslissing.
De ambtenaren, daartoe aangewezen door de Vlaamse Regering, kunnen uitstel van betaling verlenen voor een door hen bepaalde termijn.
```

### flemish-energy-decree-2009 p-adb0492ba83c579b91218eb5 (context by lk-0b7217f0-81d4-4656-8ca6-4361c905c44c)

```text
§ 6. De vordering tot betaling van de administratieve geldboete verjaart na verloop van vijf jaar, te rekenen vanaf de dag waarop ze is ontstaan.
De verjaring wordt gestuit op de wijze en onder de voorwaarden, die bepaald zijn in artikel 2244 en volgende van het Burgerlijk Wetboek.
```

### flemish-energy-decree-2009 p-99e5af68e6edc6cf584259e7 (context by lk-0b7217f0-81d4-4656-8ca6-4361c905c44c)

```text
§ 1. Het bedrag van de verschuldigde administratieve geldboete wordt aan de betrokkene meegedeeld per aangetekende zending, met vermelding van de redenen waarom de boete wordt opgelegd en met verwijzing naar de artikelen die van toepassing zijn. In voorkomend geval wordt de berekening bijgevoegd.
Indien de betrokkene het oneens is met de sanctie kan hij, binnen dertig dagen na de kennisgeving, vermeld in het eerste lid, het VEKA van zijn tegenargumenten op de hoogte brengen per aangetekende zending. Na het verstrijken van die termijn is de beslissing definitief.
Het VEKA kan zijn beslissing herroepen of het bedrag van de administratieve geldboete aanpassen als die tegenargumenten gegrond blijken te zijn. In dat geval vindt binnen de dertig dagen na het ontvangen van de tegenargumenten van de betrokkene een nieuwe kennisgeving plaats.
```

### flemish-energy-decree-2009 p-3c97ca3c283912f4ee4719c3 (cited by lk-0b7217f0-81d4-4656-8ca6-4361c905c44c)

```text
§ 2. Na de kennisgeving, vermeld in § 1, moet de administratieve geldboete binnen zestig dagen betaald worden.
Het VEKA kan uitstel van betaling verlenen voor een termijn die het zelf bepaalt.
```

### flemish-energy-decree-2009 p-5d326a5954229dc86cf02802 (context by lk-0b7217f0-81d4-4656-8ca6-4361c905c44c)

```text
§ 3. Indien de betrokkene in gebreke blijft bij het betalen van de administratieve geldboete, wordt de geldboete bij dwangbevel ingevorderd.
Het dwangbevel wordt geviseerd en uitvoerbaar verklaard door een ambtenaar die daartoe door de Vlaamse Regering wordt aangewezen.
Het dwangbevel wordt betekend bij gerechtsdeurwaardersexploot of per aangetekende zending. Op het dwangbevel zijn de bepalingen van toepassing van deel V van het Gerechtelijk Wetboek houdende bewarend beslag en middelen tot tenuitvoerlegging.
```

### flemish-energy-decree-2009 p-e999eaa65e1db548029a86ee (context by lk-0b7217f0-81d4-4656-8ca6-4361c905c44c)

```text
§ 2. Het opleggen van de administratieve boete wordt aan de betrokkene meegedeeld in een met redenen omklede aangetekende brief, met verwijzing naar de bepalingen die van toepassing zijn en de hoogte van de administratieve boete.
```

### flemish-energy-decree-2009 p-b55c1deeb32581611f572b4b (cited by lk-0b7217f0-81d4-4656-8ca6-4361c905c44c)

```text
§ 3. Na de ontvangst van de kennisgeving, vermeld in paragraaf 2, moet de administratieve geldboete binnen zestig dagen betaald worden. Het VEKA kan uitstel van betaling verlenen voor een door haar bepaalde termijn.
```

### flemish-energy-decree-2009 p-900166aac9a4803ae13e2b53 (context by lk-0b7217f0-81d4-4656-8ca6-4361c905c44c)

```text
§ 4. Als de betrokkene nalaat de administratieve geldboete binnen de in paragraaf 3 bepaalde termijn te betalen, wordt de geldboete bij dwangbevel ingevorderd.
Het dwangbevel wordt geviseerd en uitvoerbaar verklaard door een ambtenaar die daartoe door de Vlaamse Regering wordt aangewezen. Het dwangbevel wordt betekend bij gerechtsdeurwaardersexploot met bevel tot betaling of bij aangetekende brief.
```

### flemish-energy-decree-2009 p-4d7dc5029743ab3d614da22d (context by lk-0b7217f0-81d4-4656-8ca6-4361c905c44c)

```text
§ 2. Het opleggen van de administratieve boete wordt aan de betrokkene meegedeeld in een met redenen omklede aangetekende brief, met verwijzing naar de bepalingen die van toepassing zijn en de hoogte van de administratieve boete.
```

### flemish-energy-decree-2009 p-932ab4ccac4c19f33bee8a48 (cited by lk-0b7217f0-81d4-4656-8ca6-4361c905c44c)

```text
§ 3. Na de ontvangst van de kennisgeving, vermeld in paragraaf 2, moet de administratieve geldboete binnen zestig dagen betaald worden. Het VEKA kan uitstel van betaling verlenen voor een door haar bepaalde termijn.
```

### flemish-energy-decree-2009 p-c176f6bf602c83cdfedef5c6 (context by lk-0b7217f0-81d4-4656-8ca6-4361c905c44c)

```text
§ 4. Als de betrokkene nalaat de administratieve geldboete binnen de in paragraaf 3 bepaalde termijn te betalen, wordt de geldboete bij dwangbevel ingevorderd.
Het dwangbevel wordt geviseerd en uitvoerbaar verklaard door een ambtenaar die daartoe door de Vlaamse Regering wordt aangewezen. Het dwangbevel wordt betekend bij gerechtsdeurwaardersexploot met bevel tot betaling of bij aangetekende brief.
```

### flemish-energy-decree-2009 p-1ebc76bae98def117f7d8528 (context by lk-0b7217f0-81d4-4656-8ca6-4361c905c44c)

```text
§ 2. De betrokkene wordt van de beslissing tot het opleggen van de administratieve geldboete in kennis gesteld met een aangetekende brief. De met redenen omklede kennisgeving vermeldt het bedrag van de administratieve geldboete, de bepalingen die van belang zijn en de beroepsmogelijkheid.
```

### flemish-energy-decree-2009 p-91a1be32dfa5f7f9a0dae225 (cited by lk-0b7217f0-81d4-4656-8ca6-4361c905c44c)

```text
§ 3. De administratieve geldboete moet worden betaald binnen zestig dagen na de kennisgeving van de definitieve beslissing. Het VEKA kan uitstel van betaling verlenen voor een door haar bepaalde termijn.
```

### flemish-energy-decree-2009 p-be0799a5331a483ce36c171e (context by lk-0b7217f0-81d4-4656-8ca6-4361c905c44c)

```text
§ 4. De vordering tot betaling van de administratieve geldboete verjaart na verloop van vijf jaar, te rekenen vanaf de dag waarop ze is ontstaan.
De verjaring wordt gestuit op de wijze en onder de voorwaarden, die bepaald zijn in artikel 2244 en volgende van het Burgerlijk Wetboek.
```

### flemish-energy-decree-2009 p-88239a82f772b5d5f2d196e5 (context by lk-63d471b7-bd01-45e8-9159-969158ca08da)

```text
§ 3. Als een startverklaring of een voorafberekening laattijdig of helemaal niet wordt ingediend, maant het VEKA de aangifteplichtige aan om binnen een gestelde termijn de betreffende verplichtingen na te leven.
Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft, legt het VEKA de aangifteplichtige een administratieve geldboete op. Die administratieve geldboete bedraagt 250 euro.
```

### flemish-energy-decree-2009 p-59bba2c9e71928c630db4b7f (cited by lk-63d471b7-bd01-45e8-9159-969158ca08da)

```text
§ 4. Als een EPB-aangifte niet voldoet aan de voorwaarden inzake vorm en inhoud die door de Vlaamse Regering werden vastgelegd met toepassing van artikel 11.1.13, maant het VEKA de verslaggever aan om binnen een gestelde termijn de betreffende verplichtingen na te leven.
Als de verslaggever bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op. Die administratieve geldboete bedraagt 250 euro, vermeerderd met 1 euro per kubieke meter nieuw gecreëerd beschermd volume of bij renovatie of functiewijziging nieuw gecreëerd beschermd volume. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting moet worden nageleefd.
Als de verslaggever bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 25 euro per dag dat de in het tweede lid vermelde termijn wordt overschreven.
```

### flemish-energy-decree-2009 p-10d34c303408476458c499da (context by lk-63d471b7-bd01-45e8-9159-969158ca08da)

```text
§ 5. Als een EPB-aangifte laattijdig of helemaal niet wordt ingediend, maant het VEKA de aangifteplichtige aan om binnen een gestelde termijn de betreffende verplichtingen na te leven.
Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft, legt het VEKA de aangifteplichtige een administratieve geldboete op. Die administratieve geldboete bedraagt 1000 euro voor elke EPB-aangifte die niet of te laat is ingediend, vermeerderd met 1 euro per kubieke meter nieuw gecreëerd beschermd volume of bij renovatie of functiewijziging nieuw gecreëerd beschermd volume. Het VEKA legt ook een nieuwe termijn vast waarin de betreffende verplichting moet worden nageleefd. De maximale boete bedraagt 10.000 euro per EPB-aangifte die niet of te laat is ingediend.
Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, legt het VEKA de aangifteplichtige een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 10 euro per dag dat de in het tweede lid vermelde termijn wordt overschreden.
Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft en uit een controle blijkt dat de EPB-eisen niet werden gerespecteerd, legt het VEKA, naast de administratieve geldboete, vermeld in het tweede lid, de aangifteplichtige een administratieve geldboete op die het dubbele bedraagt van de administratieve geldboete die berekend is volgens de bepalingen van artikel 13.4.6. Voor de bepaling van die administratieve geldboete worden daarbij de waarden die vastgesteld zijn in de EPB-aangifte, vervangen door de waarden vastgesteld bij controle.
```

### flemish-energy-decree-2009 p-f50126bd0cf867a5c1ac8b6c (context by lk-2f21d536-90a0-455e-88ba-f52ea538c648)

```text
§ 2. Voor EPB-aangiften met betrekking tot gebouwen waarvan de startverklaring in 2006 werd ingediend, bedraagt de administratieve geldboete slechts de helft van het bedrag dat op basis van § 1, eerste lid, is verschuldigd, met een minimum van 250 euro.
```

### flemish-energy-decree-2009 p-3913554242a269a73ef18089 (cited by lk-2f21d536-90a0-455e-88ba-f52ea538c648)

```text
§ 3. De verslaggever dient binnen zestig dagen na de vestiging van de administratieve geldboete bij het VEKA een EPB-aangifte in die in overeenstemming is met de controlevaststellingen.
De verslaggever brengt de aangifteplichtige daarvan onmiddellijk op de hoogte en bezorgt hem de nieuw ingediende EPB-aangifte. De kosten voor de herindiening van de EPB-aangifte vallen volledig ten laste van de verslaggever.
```

### flemish-energy-decree-2009 p-7d068f2266a4f7e42d388716 (cited by lk-2f21d536-90a0-455e-88ba-f52ea538c648, lk-d288a7b0-6cc0-49d4-a388-5593ea20b1d6)

```text
§ 4. Als het VEKA vaststelt dat de EPB-aangifte niet in overeenstemming is met de as-builtsituatie op de datum van de indiening van de EPB-aangifte of met de gemaakte controlevaststellingen, verplicht het VEKA de verslaggever om binnen de 60 dagen een nieuwe EPB-aangifte in te dienen die in overeenstemming is met zijn controlevaststellingen.
Als het VEKA vaststelt dat de indeling van het bouwproject in EPB-eenheden in de EPB-aangifte niet correct is gebeurd, verplicht het VEKA de verslaggever om binnen 60 dagen een nieuwe EPB-aangifte in te dienen volgens de correcte indeling in EPB-eenheden.
De verslaggever brengt de aangifteplichtige daarvan onmiddellijk op de hoogte en bezorgt hem de nieuw ingediende EPB-aangifte. De kosten voor het herindienen van de EPB-aangifte zijn volledig ten laste van de verslaggever.
```

### flemish-energy-decree-2009 p-794cdb4818d644fb950addef (cited by lk-2f21d536-90a0-455e-88ba-f52ea538c648, lk-d288a7b0-6cc0-49d4-a388-5593ea20b1d6)

```text
§ 5. Als een overtreding van de verplichting, vermeld in paragraaf 3, eerste lid, of in paragraaf 4, eerste en tweede lid, wordt vastgesteld, maant het VEKA de verslaggever aan om binnen een vastgestelde termijn de verplichting na te leven. Als de verslaggever bij het verstrijken van die termijn in gebreke blijft, legt het VEKA een administratieve geldboete van 500 euro op voor elke nieuwe EPB-aangifte die niet of te laat is ingediend. Het VEKA legt ook een nieuwe termijn vast waarin de betreffende verplichting moet worden nageleefd.
Als de verslaggever bij het verstrijken van de termijn, vermeld in het eerste lid, in fine, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 10 euro per dag dat de termijn, vermeld in het eerste lid, wordt overschreden.
```

### flemish-energy-decree-2009 p-e3a5f79baf5c9e7e478f5bfe (context by lk-d288a7b0-6cc0-49d4-a388-5593ea20b1d6)

```text
§ 1. Onverminderd artikel 13.4.7 kan het VEKA verslaggevers die herhaaldelijk fouten maken, verplichten om binnen een door het agentschap vastgestelde termijn te slagen voor een door of namens het agentschap georganiseerd examen. Verslaggevers die binnen deze termijn niet slagen voor dit examen, worden in hun activiteiten geschorst totdat zij alsnog slagen voor het examen.
Het VEKA kan tevens verslaggevers die blijk geven van kennelijke onbekwaamheid, die de erkenningsvoorwaarden niet naleven of die activiteiten uitvoeren die in strijd zijn met de bepalingen van artikel 11.1.6/1, § 1, tweede lid, schorsen in hun activiteiten, vermeld in dit decreet, voor een termijn die het VEKA zelf bepaalt, of de erkenning als verslaggever definitief intrekken. De Vlaamse Regering kan de gevallen bepalen waarbij vooraleer de schorsing van een verslaggever wordt opgeheven, hij dient te slagen voor een door of namens het VEKA georganiseerd examen.
Wanneer de verslaggever een rechtspersoon is, kan het VEKA de sanctie, vermeld in het eerste en tweede lid, opleggen aan één of meer van de natuurlijke personen, vermeld in artikel 1.1.3, 127°.
De Vlaamse Regering kan bijkomende voorwaarden koppelen aan de opheffing van een schorsing.
```

### flemish-energy-decree-2009 p-9cf48cdf4d190e5c6b76ea97 (context by lk-b17a0795-2dba-4595-82a5-ab35f77c115c)

```text
§3. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 1°, of om Wonen in Vlaanderen de mogelijkheid te bieden na te gaan of een aanvrager of begunstigde van de subsidies, vermeld in artikel 5.52/1 van de Vlaamse Codex Wonen van 2021, voldoet aan de voor- waarden die de Vlaamse Regering vaststelt ter uitvoering van artikel 5.52/1, derde lid, van de voormelde codex, kunnen de energiehuizen de volgende categorieën van persoonsgegevens aan Wonen in Vlaanderen bezorgen:
1° de identificatiegegevens van de kredietnemers;
2° de identificatiegegevens en het type van het gebouw of de gebouweenheid; 3° de voorwaarden en kenmerken van de toegekende lening.
De Vlaamse Regering kan bepalen voor welk type lening die persoonsgegevens aan Wonen in Vlaanderen moeten worden bezorgd.
Voor de verdere verwerking van de persoonsgegevens, vermeld in het eerste lid, in het kader van de controle op de naleving van de leningsvoorwaarden die de Vlaamse Regering krachtens de Vlaamse Codex Wonen van 2021 vaststelt, is Wonen in Vlaanderen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De Vlaamse Regering kan nadere voorwaarden en modaliteiten bepalen voor de gegevensuitwisseling tussen de energiehuizen en Wonen in Vlaanderen.
```

### flemish-energy-decree-2009 p-9fb54e94cb792bff29921f22 (cited by lk-b17a0795-2dba-4595-82a5-ab35f77c115c)

```text
§4. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 2°, 3° en 4°, kunnen de energiehuizen van hun klanten in hun werkingsgebied de volgende persoonsgegevens of categorieën van persoonsgegevens opvragen en verwerken:
1° de gegevens over een aansluiting op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief;
2° de gegevens over toegekende premies voor werkzaamheden aan gebouwen of voor energieopwekkingsinstallaties, namelijk de categorieën van werkzaamheden waarvoor de premie is toegekend;
3° de EAN-code en de gebouweenheids-ID van de woning;
4° de gegevens over het energieverbruik op maandbasis van hun woning gedurende de laatste vijf jaar;
5° de gegevens over het behoren tot een van de volgende doelgroepen:
a) beschermde klant;
b) budgetmeter;
c) advies van de lokale adviescommissie over afsluiting of heraansluiting van elektriciteit, aardgas of water.
Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, zijn de energiehuizen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De gegevens, vermeld in het eerste lid, 1°, 2° en 5°, worden gedurende een periode van vijf jaar bewaard. De gegevens, vermeld in het eerste lid, 3° en 4°, worden gedurende een periode van vijftien jaar bewaard. Na de voormelde periode van vijftien jaar worden de persoonsgegevens geanonimiseerd.
```

### flemish-energy-decree-2009 p-b2ed84fcd3c122ab99417df9 (context by lk-b17a0795-2dba-4595-82a5-ab35f77c115c)

```text
§ 1.Voor nieuwbouw gebouwen waarvoor EPB-eisen gelden als vermeld in artikel 11.1.1, § 1, dient de verslaggever namens de aangifteplichtige een EPB-aangifte in bij het VEKA binnen een termijn van twaalf maanden die ingaat van zodra een van de volgende voorwaarden is vervuld:
1° de ingebruikname van het gebouw, waarbij bij een nieuwbouw dit moment ten laatste steeds de eerste domiciliering van natuurlijke personen in een gebouw of de vestiging van een maatschappelijke zetel van een rechtspersoon in een gebouw is;
2° het beëindigen van de vergunnings- of meldingsplichtige werken of handelingen.
De EPB-aangifte wordt in elk geval ten laatste zes jaar na het verlenen van de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen of na het neerleggen van de melding ingediend.
In afwijking van het tweede lid dient in het geval bij de nieuwbouw van meerdere EPB-eenheden de stedenbouwkundige vergunning voor onbepaalde duur conform artikel 4.2.21 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 of de omgevingsvergunning voor stedenbouwkundige handelingen conform artikel 80 van het decreet van 25 april 2014 betreffende de omgevingsvergunning uitdrukkelijk melding maakt van de verschillende fasen van het bouwproject, de termijn van zes jaar, vermeld in het tweede lid, voor elke EPB-eenheid van die vergunning te worden gerekend per fase waaronder zij valt en waaronder de werken aan die EPB-eenheid het eerst werden gestart.
Voor de EPB-aangifte met betrekking tot gebouwen waarvan de stedenbouwkundige vergunning in 2006 werd aangevraagd, dient de verslaggever uiterlijk twaalf maanden na de ingebruikname van het gebouw en uiterlijk zes jaar na het verlenen van de stedenbouwkundige vergunning namens de aangifteplichtige een EPB-aangifte in bij het VEKA.
§ 1/1. Voor andere gebouwen dan de gebouwen, vermeld in paragraaf 1, waarvoor EPB-eisen gelden als vermeld in artikel 11.1.1, § 1, dient de verslaggever namens de aangifteplichtige een EPB-aangifte in bij het VEKA binnen een termijn van zes jaar na het verlenen van de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen of na het indienen van de melding.
Als de stedenbouwkundige vergunning voor onbepaalde duur, conform artikel 4.2.21 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, of de omgevingsvergunning voor stedenbouwkundige handelingen, conform artikel 80 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, uitdrukkelijk melding maakt van de verschillende fasen van het bouwproject, wordt de termijn van zes jaar, vermeld in het eerste lid, in afwijking van het eerste lid, voor elke EPB-eenheid van die vergunning gerekend per fase waaronder ze valt en waaronder de werken aan die EPB-eenheid het eerst zijn gestart.
```

### flemish-energy-decree-2010 p-934b696d12b08179bd6f16da (context by lk-3c831183-ca5d-4ef4-ab54-a881c3d4e5f6)

```text
Bij de renovatie van een gebouw gelden de volgende EPB-eisen:
1° de nieuwe, vernieuwde en na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt of aan de minimale warmteweerstand zoals vastgelegd in bijlage VII, die bij dit besluit is gevoegd;
2° het nieuw gebouwde toegevoegde deel, voldoet aan de eisen voor nieuwe gebouwen met dezelfde bestemming, vermeld in artikel 9.1.6 en artikel 9.1.7. Als een nieuw gebouwde residentiële ruimte alleen met bestaande ruimten in verbinding staat via bestaande verticale scheidingsconstructies waaraan niets vervangen, vernieuwd of verbouwd wordt, dan hoeft in die ruimte niet voldaan te worden aan :
a) de luchtafvoereisen, als de nieuw gebouwde residentiële ruimte een woonkamer, slaapkamer, studeerkamer, speelkamer of analoge ruimte is;
b) de luchttoevoereisen, als de nieuw gebouwde residentiële ruimte een keuken, toilet, wasplaats, badkamer, droogplaats of analoge ruimte is; In geval van een uitbreiding in de hoogte wordt de oppervlakte van de verticale projectie onder deze uitbreiding als nieuw gebouwd toegevoegd deel beschouwd;
3° in de bestaande ruimten van EPW-eenheden waar vensters worden vervangen of toegevoegd, moet worden voldaan aan de luchttoevoereisen, vermeld in bijlage IX, die bij dit besluit is gevoegd. Die eis geldt niet voor keukens, toiletten, wasplaatsen, badkamers, droogplaatsen en analoge ruimten. In die bestaande ruimten van EPN-eenheden waar vensters worden vervangen of toegevoegd, moet worden voldaan aan de luchttoevoereisen, vermeld in bijlage X, die bij dit besluit is gevoegd. Voor de toepassing van deze eis worden dakkoepels en andere transparante openingen in een plat dak of in een dak met helling kleiner dan 30° niet als vensters beschouwd;
4° de nieuw geplaatste installaties of de vernieuwde installaties voldoen aan de eisen voor technische installaties vermeld in bijlage XII.
In afwijking van het eerste lid kan de administrateur-generaal van het VEKA na gemotiveerde vraag van een aangifteplichtige de eisen, vermeld in artikel 9.1.17, van toepassing maken op renovaties waarbij de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen maar waarbij minder dan 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving, worden geïsoleerd.
In afwijking van het eerste lid kan de administrateur-generaal van het VEKA na gemotiveerde vraag van een aangifteplichtige de eisen, vermeld in artikel 9.1.17, van toepassing maken op renovaties waarbij minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving, worden geïsoleerd maar waarbij de opwekkers om een specifiek binnenklimaat te realiseren maximaal 5 jaar geleden werd vervangen.
```

### flemish-energy-decree-2010 p-3c831183ca5d7ef40b54a881 (cited by lk-3c831183-ca5d-4ef4-ab54-a881c3d4e5f6, lk-170fe315-6cdd-4cfb-acc5-177bc3d4e5f6)

```text
De warmte- of koudenetbeheerder meldt voor het eerst tegen uiterlijk 1 juli 2019 en vervolgens jaarlijks voor 31 maart per apart warmte- of koudenet de volgende gegevens over het voorgaande kalenderjaar aan het VEKA:
1° het netto geïnstalleerd thermisch vermogen, in MW, voor het warmte- of koudenet in totaliteit en opgesplitst volgens de technologie of opwekkingseenheid die de thermische energie aan het warmte- of koudenet levert;
2° de netto productie van thermische energie, in TJ, geleverd aan het warmte- of koudenet in totaliteit en opgesplitst enerzijds volgens de vloeistof in warm water, stoom en koudetransportmedium en anderzijds volgens de technologie of opwekkingseenheid die de thermische energie aan het warmte- of koudenet levert;
3° voor efficiënte warmte- of koudenetten de netto thermische energie geleverd aan de afnemers van thermische energie, in TJ, in totaliteit en opgesplitst enerzijds in warm water, stoom en koudetransportmedium en anderzijds volgens de sector waaraan wordt geleverd;
4° voor niet-efficiënte warmte- of koudenetten de netto thermische energie geleverd aan de afnemers van thermische energie, in TJ, in totaliteit en opgesplitst enerzijds in warm water, stoom en koudetransportmedium en anderzijds volgens de sector waaraan wordt geleverd;
5° de lengte van het warmte- of koudenet, in kilometer;
6° het aantal huishoudelijke en niet-huishoudelijke afnemers van thermische energie van het warmte of koudenet, zowel het totaal aantal als opgesplitst per warmte- of koudeleverancier.
De minister kan de lijst van te melden gegevens, vermeld in het eerste lid, verder specificeren en aanvullen.
```

### flemish-energy-decree-2010 p-170fe3156cddfcfb9cc5177b (cited by lk-3c831183-ca5d-4ef4-ab54-a881c3d4e5f6, lk-170fe315-6cdd-4cfb-acc5-177bc3d4e5f6, lk-2e6d23f4-e92e-45f6-aab8-467fc3d4e5f6)

```text
Voor elke warmtekrachtinstallatie stelt de exploitant jaarlijks voor 1 april de gegevens inzake de toekenning van certificaten voor de installatie, de technische kenmerken van de installatie, het brandstofverbruik per type brandstof, de bruto- en netto-elektriciteitsproductie en de warmteproductie tijdens het voorgaande kalenderjaar ter beschikking van het VEKA, alsook het opgestelde elektrisch en thermisch vermogen en de sectoren waartoe de eigenaars van de warmte en de elektriciteit behoren op 31 december van het voorgaande kalenderjaar. De minister bepaalt de technische kenmerken van de installaties waarover gegevens verstrekt moeten worden.
```

### flemish-energy-decree-2010 p-2e6d23f4e92e95f6eab8467f (cited by lk-170fe315-6cdd-4cfb-acc5-177bc3d4e5f6, lk-2e6d23f4-e92e-45f6-aab8-467fc3d4e5f6)

```text
Voor elke hernieuwbare-energie-installatie stelt de exploitant jaarlijks vóór 1 april de gegevens inzake de toekenning van certificaten voor de installatie, de technische kenmerken van de installatie, de bruto- en netto-elektriciteitsproductie en de warmteproductie tijdens het voorgaande kalenderjaar ter beschikking van het VEKA, alsook de hernieuwbare energiebron, het opgestelde elektrisch en thermisch vermogen en de sectoren waartoe de eigenaars van de warmte en de elektriciteit behoren op 31 december van het voorgaande kalenderjaar. De minister bepaalt de technische kenmerken van de hernieuwbare-energie-installaties waarvoor gegevens verstrekt moeten worden.
```

### flemish-energy-decree-2010 p-80ccc87e7e40d5bfe47131c8 (context by lk-170fe315-6cdd-4cfb-acc5-177bc3d4e5f6, lk-2e6d23f4-e92e-45f6-aab8-467fc3d4e5f6)

```text
Voor gebouwen die gebruikmaken van innovatieve bouwconcepten of technologieën waarop de berekeningswijzen, vermeld in de bijlagen bij dit hoofdstuk, niet kunnen worden toegepast, kan een afwijking aangevraagd worden om te worden beoordeeld door middel van een alternatieve berekeningswijze, voor zover aangetoond kan worden dat de prestatieniveaus van het gebouw minstens gelijkwaardig zijn aan de eisen, vermeld in dit hoofdstuk.
```

### flemish-energy-decree-2010 p-999927bcc6a1f7ec77eedff8 (cited by lk-170fe315-6cdd-4cfb-acc5-177bc3d4e5f6, lk-2e6d23f4-e92e-45f6-aab8-467fc3d4e5f6)

```text
De minister bepaalt de sectorbenaming en -indeling, de eenheden, de vorm en de structuur waaronder de gegevens, vermeld in artikel 10.1.1 tot en met 10.1.5, ter beschikking gesteld moeten worden.
```

### flemish-energy-decree-2010 p-b3305feeb50e6518f6056a50 (cited by lk-170fe315-6cdd-4cfb-acc5-177bc3d4e5f6, lk-2e6d23f4-e92e-45f6-aab8-467fc3d4e5f6)

```text
De minister bepaalt de rapporteringswijze van de gegevens, vermeld in artikel 10.1.1 tot en met 10.1.5.
```

### flemish-energy-decree-2010 p-e2f1aff97edf899da074a0bc (context by lk-170fe315-6cdd-4cfb-acc5-177bc3d4e5f6, lk-2e6d23f4-e92e-45f6-aab8-467fc3d4e5f6)

```text
De Vlaamse minister, bevoegd voor de financiën, wijst de ambtenaren aan die bevoegd zijn om het dwangbevel vermeld in artikel 13.4.4, § 7, en in artikel 13.4.8, § 3, van het Energiedecreet van 8 mei 2009 te viseren en uitvoerbaar te verklaren.
```

### flemish-energy-decree-2010 p-cb76970b21dc5f7671a448be (context by lk-170fe315-6cdd-4cfb-acc5-177bc3d4e5f6, lk-2e6d23f4-e92e-45f6-aab8-467fc3d4e5f6)

```text
Voor elke zelfopwekkingsinstallatie stelt de producent jaarlijks vóór 1 april de technische kenmerken van de installatie, het brandstofverbruik per type brandstof en de bruto- en netto-elektriciteitsproductie tijdens het voorgaande kalenderjaar ter beschikking van het VEKA, alsook het opgestelde elektrisch vermogen en de sector waartoe de producent behoort op 31 december van het voorgaande kalenderjaar. De minister bepaalt de technische kenmerken van de installaties waarover gegevens verstrekt moeten worden.
```

### flemish-energy-decree-2010 p-038f2d555721668d4f415991 (cited by lk-170fe315-6cdd-4cfb-acc5-177bc3d4e5f6, lk-2e6d23f4-e92e-45f6-aab8-467fc3d4e5f6)

```text
De gerapporteerde gegevens geven de werkelijkheid op een objectieve en onafhankelijke wijze weer. De minister legt de eisen vast inzake accuraatheid, volledigheid en consistentie. Als het VEKA anomalieën of belangrijke incoherenties vaststelt in de gerapporteerde gegevens, vermeld in artikel 10.1.1 tot en met 10.1.5, kan het de rapporteringsplichtige verdere informatie vragen over de betreffende afzonderlijke gegevens en over de berekeningsmethode waarop samengevoegde gegevens gebaseerd zijn.
```

### flemish-energy-decree-2010 p-1d05b9d7a99bdce567b4a4f3 (context by lk-170fe315-6cdd-4cfb-acc5-177bc3d4e5f6, lk-2e6d23f4-e92e-45f6-aab8-467fc3d4e5f6)

```text
Publieke organisaties stellen op eenvoudig verzoek aan het VEKA op accurate, volledige en consistente wijze de gegevens ter beschikking die zijn gebruikt in het kader van de opmaak en het uithangen van het energieprestatiecertificaat, vermeld in artikel 9.2.12. Als het VEKA anomalieën of belangrijke incoherenties vaststelt in de gerapporteerde gegevens, kan het de publieke organisatie verdere informatie vragen over de betreffende afzonderlijke gegevens en over de berekeningsmethode waarop de gegevens gebaseerd zijn.
De minister kan nadere regels bepalen voor de rapporteringswijze van die gegevens.
```

### flemish-energy-decree-2010 p-4c8a6c1f3f42e4e883d63445 (context by lk-a7ce2f19-3b1a-4a7c-8d52-9f2c6c2b7541)

```text
§ 1. De houder van de erkenning als regelluwe zone rapporteert jaarlijks tegen 1 juli, aan de minister over de voortgang, de kritische succesfactoren, de resultaten van zijn project die al zijn verwezenlijkt en de lessen die al zijn getrokken. Hij doet dat voor het eerst in het jaar dat volgt op de erkenning. De minister kan nadere regels bepalen over de inhoud en de wijze waarop het rapport wordt ingediend.
```

### flemish-energy-decree-2010 p-96acc9a203714278008311a5 (cited by lk-a7ce2f19-3b1a-4a7c-8d52-9f2c6c2b7541)

```text
§ 2. Uiterlijk drie maanden na het verstrijken van de tijdsduur van de erkenning als regelluwe zone voor energie bezorgt de houder van de erkenning de minister een rapport met een eindevaluatie van het project. Dat eindrapport bevat minstens een bespreking van de kritische succesfactoren die hebben bijgedragen tot het al dan niet slagen van het project, de lessen die daaruit kunnen worden getrokken, en de manier waarop het project kan worden veralgemeend.
Het ontwerp-eindrapport wordt voorafgaand aan het indienen voorgelegd aan de door de Vlaamse Regering aangeduide externe experten, vermeld in artikel 10/1.1.3, eerste lid, 5°. De conclusies van deze experten worden bij het in te dienen eindrapport gevoegd.
De minister kan nadere regels bepalen over de inhoud en de wijze waarop het eindrapport wordt ingediend. Het eindrapport wordt bekendgemaakt op de website van de Vlaamse overheid.
```

### flemish-energy-decree-2010 p-8ecc412ab7f0c233db5129e3 (context by lk-a7ce2f19-3b1a-4a7c-8d52-9f2c6c2b7541)

```text
§ 3. De minister brengt de Vlaamse Regering op basis van de ingediende rapporten, vermeld in paragraaf 1 en 2, jaarlijks voor 1 oktober verslag uit over de stand van zaken van de erkende regelluwe zones voor energie. Het verslag wordt bekendgemaakt op de website van de Vlaamse overheid.
```

### flemish-energy-decree-2010 p-733a3ddef1dbf5c3e502052f (context by lk-b18da5a6-5344-4612-a7f8-ac69c3d4e5f6)

```text
Voor de uitoefening van zijn taken vermeld in artikel 4.1.6/1, eerste lid, en artikel 4.1.8/3, eerste lid, van het Energiedecreet van 8 mei 2009 kan de netbeheerder of zijn werkmaatschappij een beroep doen op de statutairen die op 1 april 2019 personeelslid zijn van een opdrachthoudende vereniging met eenzelfde maatschappelijk doel als de distributienetbeheerder of zijn werkmaatschappij of met een maatschappelijk doel dat de ondersteuning van de distributienetbeheerder of zijn werkmaatschappij omvat.
```

### flemish-energy-decree-2010 p-b18da5a65344d61297f8ac69 (cited by lk-b18da5a6-5344-4612-a7f8-ac69c3d4e5f6)

```text
Producenten, invoerders van buitenlands aardgas, houders van een leveringsvergunning, tussenpersonen,aanbieder van energiediensten, ESCO's, aggregatoren of de met die ondernemingen verbonden of geassocieerde ondernemingen bezitten alleen of gezamenlijk ten hoogste 30 % van het kapitaal van de netbeheerder en de werkmaatschappij.
```

### flemish-energy-decree-2010 p-d77ad20e4ccade2a5ca1bf2b (context by lk-b18da5a6-5344-4612-a7f8-ac69c3d4e5f6)

```text
De netbeheerder en de werkmaatschappijen bevoordelen geen enkele producent, invoerder van buitenlands aardgas, houder van een leveringsvergunning, tussenpersoon,aanbieder van energiediensten, ESCO's, aggregatoren of met die ondernemingen verbonden of geassocieerde ondernemingen boven andere ondernemingen en kennen geen voordelen toe die verder gaan dan in het normale handelsverkeer gebruikelijk is.
Het is de netbeheerder en de werkmaatschappijen in ieder geval verboden :
1° een onderneming goederen of diensten te verstrekken tegen een vergoeding die lager is dan de redelijkerwijze daaraan toe te rekenen kosten, verhoogd met een redelijke winstmarge;
2° van een onderneming goederen of diensten aan te kopen tegen een vergoeding die hoger is dan de redelijkerwijze daaraan toe te rekenen kosten, verhoogd met een redelijke winstmarge;
3° rechtstreeks of onrechtstreeks een onderneming inzicht te verstrekken in de informatie, vermeld in artikel 3.1.19;
4° een onderneming toe te staan de naam en het beeldmerk van de netbeheerder te gebruiken.
```

### flemish-energy-decree-2010 p-806027d62e6bc7a02f16d66f (context by lk-b18da5a6-5344-4612-a7f8-ac69c3d4e5f6)

```text
De technische capaciteit kan onder meer aangetoond worden door de volgende documenten :
1° een lijst met de relevante studie- en beroepskwalificaties van de personeelsleden;
2° een lijst met de belangrijkste activiteiten in de laatste drie jaar;
3° een verklaring die de vermelding bevat van de werktuigen, het materiaal en de technische uitrusting waarover de netbeheerder beschikt voor het beheer van het distributienet of het plaatselijk vervoernet van elektriciteit en voor de activiteiten inzake databeheer;
4° een verklaring die de gemiddelde jaarlijkse personeelsbezetting en de omvang van het kader weergeeft tijdens de laatste drie jaar;
5° een verklaring waarin de technici of de technische diensten vermeld worden die, al dan niet deel uitmakend van de netbeheerder, ter beschikking staan van de netbeheerder voor het beheer van het distributienet of het plaatselijk vervoernet van elektriciteit en voor de activiteiten inzake databeheer;
6° een lijst van de gebruikte software en een beschrijving van de manier waarop die software voldoet aan de vereisten voor informatieveiligheid.
```

### flemish-energy-decree-2010 p-666d452db2a1e0e9299d974d (cited by lk-b18da5a6-5344-4612-a7f8-ac69c3d4e5f6)

```text
De voorwaarden die in deze onderafdeling worden opgelegd betreffende de beheersmatige en juridische onafhankelijkheid van de netbeheerder ten aanzien van invoerders van buitenlands aardgas, producenten, houders van een leveringsvergunning , tussenpersonen, aanbieders van energiediensten, ESCO's en aggregatoren, gelden niet voor netbeheerders voor de productie en leveringsactiviteiten die zij uitoefenen op grond van artikel 4.1.7 en 4.1.22 van het Energiedecreet van 8 mei 2009, op grond van het technische reglement, vermeld in artikel 11 van de wet van 29 april 1999 betreffende de organisatie van de elektriciteitsmarkt, en op grond van de gedragscode, vermeld in artikel 15/5undecies van de wet van 12 april 1965 betreffende het vervoer van gasachtige producten en andere door middel van leidingen.
```

### flemish-energy-decree-2010 p-4a163da13d73946d921495b3 (context by lk-b18da5a6-5344-4612-a7f8-ac69c3d4e5f6)

```text
De netbeheerder en de werkmaatschappijen mogen geen andere activiteiten ondernemen inzake de productie van energie en de levering van aardgas of elektriciteit dan de activiteiten, vermeld in artikel 4.1.8, 4.1.20 en 4.1.22 van het Energiedecreet van 8 mei 2009, in het technische reglement, vermeld in artikel 11 van de wet van 29 april 1999 betreffende de organisatie van de elektriciteitsmarkt en in de gedragscode, vermeld in artikel 15/5undecies van de wet van 12 april 1965 betreffende het vervoer van gasachtige producten en andere door middel van leidingen.
```

### flemish-energy-decree-2010 p-92168719ab3a03746d6a5535 (context by lk-1638acd7-9bf9-4a2b-aa1b-5892722a1048)

```text
De Vlaamse Nutsregulator kan beslissen dat er geen blijk van professionele betrouwbaarheid wordt gegeven door degene :
1° die zelf, of waarvan een bestuurs- of directielid, bij een vonnis of arrest dat in kracht van gewijsde is gegaan, veroordeeld is geweest voor een misdrijf dat zijn professionele integriteit aantast;
2° die bij zijn beroepsuitoefening een ernstige fout heeft begaan, vastgesteld op elke grond die de Vlaamse Nutsregulator aannemelijk kan maken;
3° die niet voldaan heeft aan de verplichtingen inzake de betaling van de bijdragen voor de sociale zekerheid die op hem rusten overeenkomstig de Belgische wetgeving of de wetgeving van het land waar hij gevestigd is;
4° die niet voldaan heeft aan de verplichtingen inzake de betaling van belastingen die op hem rusten overeenkomstig de Belgische wetgeving of de wetgeving van het land waar hij gevestigd is;
5° die zich schuldig heeft gemaakt aan het afleggen van valse verklaringen bij het verstrekken van inlichtingen die op grond van titels IV, V, VI en hoofdstuk I tot en met IV van titel VII van het Energiedecreet van 8 mei 2009, en de uitvoeringsbesluiten
ervan verstrekt moeten worden;
6° die een gerechtelijk akkoord heeft verkregen, voor wie een procedure van gerechtelijk akkoord aanhangig is, of die het voorwerp is van een soortgelijke procedure die bestaat in de wetgevingen en reglementeringen van de lidstaten van de Europese Unie.
```

### flemish-energy-decree-2010 p-7a118786f210724941727f8f (cited by lk-1638acd7-9bf9-4a2b-aa1b-5892722a1048)

```text
Het opstarten van de procedure tot aanwijzing van een of meer netbeheerders wordt door de Vlaamse Nutsregulator bekendgemaakt in het Belgisch Staatsblad met een aankondiging.
De aankondiging vermeldt onder meer :
1° de naam, het adres, het telefoon- en faxnummer van de Vlaamse Nutsregulator;
2° de termijn waarin de aanvragen tot aanwijzing als netbeheerder ingediend moeten worden;
3° de stukken die nodig zijn om na te gaan of de kandidaat-netbeheerder :
a) over een voldoende technische, financiële en organisatorische capaciteit beschikt;
b) voldoet aan de voorwaarden betreffende professionele betrouwbaarheid;
c) over de volle eigendom of een exploitatierecht over het distributienet of het plaatselijk vervoernet van elektriciteit beschikt of zal beschikken op het ogenblik van zijn aanwijzing;
d) voldoet aan de voorwaarden betreffende beheersmatige en juridische onafhankelijkheid ten aanzien van producenten, invoerders van buitenlands aardgas, houders van een leveringsvergunning, aanbieders van energiediensten, ESCO's en aggregatoren;
e) beschikt over een voldoende capaciteit om bij de uitoefening van zijn activiteiten inzake databeheer te voldoen aan de vereisten van de algemene verordening gegevensbescherming;
f) beschikt over een voldoende capaciteit om de uniforme voorwaarden na te leven voor een continu risicobeheersingssysteem met betrekking tot de waarschijnlijkheid en ernst van de uiteenlopende risico's voor de rechten en vrijheden van natuurlijke personen.
4° de wijze waarop het dossier van de kandidaat-netbeheerders samengesteld moet zijn.
Met behoud van de toepassing van de bepalingen in lid 2, 3°, bevat het dossier minstens :
1° een schriftelijk en door de gemeente of groep van gemeenten ondertekend voorstel tot aanwijzing, als de kandidaat-netbeheerder, overeenkomstig artikel 4.1.1 van het Energiedecreet van 8 mei 2009, voorgesteld wordt door een gemeente of een groep van gemeenten;
2° een gedetailleerde omschrijving van het gebied waarop de aanvraag betrekking heeft.
```

### flemish-energy-decree-2010 p-b910213a19f419e86a64ebb7 (context by lk-1638acd7-9bf9-4a2b-aa1b-5892722a1048)

```text
De aanvraag tot aanwijzing als netbeheerder wordt gericht aan de Vlaamse Nutsregulator, en wordt ingediend met een aangetekende brief of afgegeven tegen ontvangstbewijs.
```

### flemish-energy-decree-2010 p-fa9b8b39913101fabf89881d (context by lk-7258998c-f45c-4a8e-94a5-e59327d5d20b)

```text
3.1.4 M 3.4
De marktwaarde van de elektriciteit bij zelfafname of verkoop wordt voor het volgende kalenderjaar vastgesteld door het VEKA op basis van de gemiddelde ENDEX (year ahead) tijdens de meest recente periode van twaalf maanden voor injectie, en op basis van referentiebronnen die vastgesteld worden door het VEKA voor elektriciteit die niet geïnjecteerd wordt. Voor de daaropvolgende jaren wordt deze marktwaarde geïndexeerd.
In afwijking van het eerste lid, wordt voor projecten waarvoor de onrendabele top niet geactualiseerd wordt, zoals bepaald in art. 7.1.4/1, § 4, derde lid van het Energiedecreet, de marktwaarde van de elektriciteit bij zelfafname of verkoop voor het volgende kalenderjaar vastgesteld door het VEKA op basis van de gemiddelde ENDEX (year ahead) tijdens de meest recente periode van 24 maanden voor injectie, en op basis van referentiebronnen die vastgesteld worden door het VEKA voor elektriciteit die niet geïnjecteerd wordt.
Voor de voorgaande kalenderjaren wordt telkens uitgegaan van de gemiddelde ENDEX (year ahead) tijdens het voorafgaande jaar voor injectie, en van referentiebronnen die vastgesteld worden door het VEKA voor elektriciteit die niet geïnjecteerd wordt.".
3.1.5 M 3.5
Het VEKA legt de waarden vast volgens modelparameters zoals gebruikt door VITO of andere referentiebronnen voor nieuwe projecten, en behoudt deze waarden voor lopende projecten. Parameter b wordt voor alle lopende projecten met startdatum vanaf 1 januari 2013 en nieuwe projecten met een startdatum vanaf 1 augustus tot en met 31 december van het lopende kalenderjaar geactualiseerd.
3.1.6 M 3.6
Het VEKA legt de waarde vast op basis van het verwachte aandeel zelfafname, en actualiseert dit jaarlijks.
Voor de berekening van de zelfafname kan lokaal gebruik ook in rekening worden gebracht. Hieronder wordt verstaan elektriciteit uit hernieuwbare energiebronnen die na de productie ervan:
1° hetzij wordt geïnjecteerd in een directe lijn en door de eindafnemer wordt afgenomen via die directe lijn;
2° hetzij achter het aansluitingspunt of koppelpunt met het elektriciteitsdistributienet wordt geïnjecteerd en daarbij ter plaatse of nabij door een eindafnemer afgenomen en verbruikt wordt op een locatie gelegen achter ofwel hetzelfde aansluitingspunt van de eindafnemer met het elektriciteitsdistributienet, ofwel achter hetzelfde koppelpunt van een gesloten distributienet met het elektriciteitsdistributienet of het plaatselijk vervoersnet van elektriciteit.
3.1.7 M 3.7
....
3.1.8 M 3.8
Het VEKA legt de parameterwaarden voor de berekening van de aparte projectspecifieke bandingfactor voor zowel de bestaande installatie als voor de uitbreiding vast op basis van de parameterwaarden die het best aansluiten bij de desbetreffende situatie. Bij actualisatie worden deze parameterwaarden behouden, behalve voor PIN en PIN,t die wel geactualiseerd worden.
3.1.9 M 3.9
Het VEKA legt de waarden vast op basis van de projectparameters voor nieuwe projecten, en behoudt die waarden voor lopende projecten. Die waarde is maximaal de waarde die door het VEKA vastgelegd is op basis van een referentie-installatie voor nieuwe projecten. Het VEKA publiceert vanaf 2021 die waarde in het jaar n-1 voor projecten waarvoor de projectspecifieke bandingfactor berekend wordt in het jaar n.
3.1.10 M 3.10
Het VEKA legt de waarden vast op basis van de projectparameters voor nieuwe projecten, en behoudt die waarden voor lopende projecten. De waarde is maximaal de waarde, vermeld in M 3.9, vermenigvuldigd met een factor 1,15.
```

### flemish-energy-decree-2010 p-6335e5fb2627cd1a69946534 (cited by lk-7258998c-f45c-4a8e-94a5-e59327d5d20b)

```text
Een netgebruiker meldt de koppeling van stekkerzonnepanelen aan zijn elektrische binneninstallatie bij de elektriciteitsdistributienetbeheerder binnen 30 dagen na koppeling, tenzij op zijn toegangspunt reeds een digitale meter geplaatst werd en het vermogen van de stekkerzonnepalen beperkt is tot 800 Watt. De elektriciteitsdistributienetbeheerder plaatst dan een digitale meter bij de netgebruiker conform de procedure, vermeld in artikel 3.1.52, §1, vijfde lid.
```

### flemish-energy-decree-2010 p-f95007a6ebb61a4c924a33ae (context by lk-7258998c-f45c-4a8e-94a5-e59327d5d20b)

```text
De indienstname van de installatie is de datum van het eerste AREI-keuringsverslag. Als een bijkomende installatie wordt geplaatst of de bestaande installatie wordt uitgebreid, dan geldt de datum van het eerste AREI-keuringsverslag van het oorspronkelijke deel.
Als er bij de koppeling van stekkerzonnepanelen aan de elektrische binneninstallatie geen AREI-keuring vereist is, wordt de indienstname, vermeld in het eerste lid, geacht plaats te vinden op een van de volgende momenten:
1° het moment waarop de elektriciteitsdistributienetbeheerder de stekkerzonnepanelen het eerst detecteert op basis van gegevens die worden verstuurd door de digitale meter;
2° het moment waarop de netgebruiker de stekkerzonnepanelen aanmeldt bij de elektriciteitsdistributienetbeheerder als de aanmelding niet kan plaatsvinden via detectie.
In geval de netbeheerder energiefraude, zoals vermeld in artikel 1.1.3, 40° /1, c) van het Energiedecreet van 8 mei 2009, objectief vaststelt, bepaalt de netbeheerder, in afwijking van het eerste lid, de datum van indienstname.
```

### flemish-energy-decree-2010 p-ec83b66394d2917601d52ce8 (context by lk-945cff76-ad4f-4420-ac16-2a2dd4e5f6a7)

```text
§ 2. De communicatie met de meetinrichting is geschikt om:
1° de actuele meterstand in m® per telwerk door te sturen naar de databeheersystemen dat beheerd wordt door de distributienetbeheerder;
2° ten minste elk uur de gegevens, vermeld in punt 1°, te registreren en die gegevens ten minste dagelijks op afstand met de distributienetbeheerder uit te wisselen, zodat de distributienetbeheerder de uitgewisselde gegevens kan lezen en gebruiken;
3° op afstand besturings- en toepassingsprogrammatuur van de meetinrichting te laten aanpassen door de aardgasdistributienetbeheerder;
4° op afstand de toegang tot het aardgasdistributienet te laten onderbreken en te laten verlenen door de aardgasdistributienetbeheerder. Dat geldt niet voor een meetinrichting voor aardgas die wordt gebruikt bij een aansluiting met aansluitingscapaciteit van meer dan 10 m³(n) per uur.;
5° informatie over misbruik van of inbreuk op de meetinrichting of pogingen daartoe op afstand uit te wisselen met de aardgasdistributienetbeheerder;
6° de gegevens, vermeld in paragraaf 1, 1° en 3°, door te sturen naar de gebruikerspoort van de digitale meter voor elektriciteit die geschikt is om daarop applicaties aan te sluiten, en aan die applicaties informatie op zodanige wijze door te sturen dat die informatie leesbaar en bruikbaar is voor degene die bevoegd is om die informatie te verwerken.
Voor het toepassen van de functionaliteit, bedoeld in het eerste lid, 4°, en voor zover de veilige en betrouwbare werking van zijn net in het gedrang komt, bepaalt de aardgasdistributienetbeheerder in welke gevallen een manuele bevestiging door de aardgasdistributienetgebruiker noodzakelijk is alvorens de levering of injectie kan worden hervat.
```

### flemish-energy-decree-2010 p-945cff76ad4f34204c162a2d (cited by lk-945cff76-ad4f-4420-ac16-2a2dd4e5f6a7)

```text
Als de netbeheerder voor de verwerking van relationele gegevens, technische gegevens en meetgegevens die ook persoonsgegevens zijn, die deel uitmaakt van de uitoefening van zijn taken, vermeld in artikel 4.1.8/2, eerste lid, 1° en 3°, van het Energiedecreet van 8 mei 2006, een beroep doet op een verwerker, sluit de netbeheerder, hierin bijgestaan door de functionaris voor gegevensbescherming, een schriftelijke overeenkomst met die verwerker conform artikel 28 van de algemene verordening gegevensbescherming. Die overeenkomst bepaalt:
1° het onderwerp en de duur van de verwerking;
2° de aard en het doel van de verwerking;
3° de soort persoonsgegevens die worden verwerkt;
4° de categorieën van betrokkenen;
5° dat de verwerker garandeert om passende technische en organisatorische maatregelen te nemen conform artikel 32 van de algemene verordening gegevensbescherming ter bescherming van de persoonsgegevens in kwestie;
6° dat de verwerker alleen handelt op basis van schriftelijke instructies van de netbeheerder;
7° dat de verwerker de persoonsgegevens vertrouwelijk behandelt en de nodige maatregelen neemt om ervoor te zorgen dat zijn personeel gebonden is door dezelfde vertrouwelijkheidsverbintenis;
8° dat de verwerker geen andere verwerker in dienst neemt zonder voorafgaande algemene of specifieke schriftelijke toestemming van de verwerkingsverantwoordelijke;
9° dat de verwerker in voorkomend geval bijstand en hulp verleent aan de netbeheerder;
10° dat de verwerker na afloop van de verwerkingsactiviteit, naargelang de keuze van de netbeheerder, alle persoonsgegevens wist of aan de netbeheerder terugbezorgt en bestaande kopieën verwijdert, tenzij verdere opslag door de verwerker wettelijk verplicht is.
Onder de voorwaarde van het verkrijgen van de algemene toestemming van de netbeheerder, vermeld in het eerste lid, 8°, kan de verwerker op wie de netbeheerder een beroep doet, zelf een beroep doen op een verwerker. In dat geval wordt dat opgenomen in de overeenkomst tussen de netbeheerder en de verwerker op wie hij een beroep doet. De verwerker informeert de netbeheerder over de beoogde toevoegingen of wijzigingen van andere verwerkers, waarbij de netbeheerder de mogelijkheid krijgt tegen die veranderingen bezwaar te maken. In voorkomend geval sluit de verwerker ook met zijn verwerkers een schriftelijke overeenkomst conform artikel 28 van de algemene verordening gegevensbescherming.
Telkens als de verwerker op wie de netbeheerder een beroep doet, zelf een beroep doet op een verwerker, is de specifieke toestemming van de netbeheerder vereist, vermeld in het eerste lid, 8°.
De verwerker op wie de netbeheerder een beroep doet, verleent bijstand en hulp aan de netbeheerder als vermeld in het eerste lid, 9°, in de volgende gevallen:
1° bij het beantwoorden van een verzoek van de betrokkene om zijn rechten uit te oefenen op grond van de algemene verordening gegevensbescherming;
2° bij het melden van een inbreuk in verband met persoonsgegevens aan de betrokken toezichthoudende autoriteit of de betrokkene;
3° bij het uitvoeren van een gegevensbeschermingseffectbeoordeling en de eventuele voorafgaande raadpleging van de gegevensbeschermingsautoriteit;
4° bij het uitvoeren van een audit of een inspectie door de netbeheerder of door een persoon die daarvoor gemachtigd is door de netbeheerder.
```

### flemish-energy-decree-2010 p-459e3f7fe231ba0cdc2621a8 (context by lk-945cff76-ad4f-4420-ac16-2a2dd4e5f6a7)

```text
§ 1. In dit artikel wordt verstaan onder pseudonimiseren: het toepassen van pseudonimisering als vermeld in artikel 4, 5), van de algemene verordening gegevensbescherming.
De partijen, vermeld in artikel 4.1.22/6 tot en met artikel 4.1.22/12 van het Energiedecreet van 8 mei 2009, voeren voorafgaand aan de toegang tot de persoonsgegevens, vermeld in artikel 4.1.22/5 van het voormelde decreet, een gegevensbeschermingseffectbeoordeling uit om het effect van de beoogde verwerkingsactiviteiten op de bescherming van de persoonsgegevens en het vaststellen van de beveiligingseisen te beoordelen.
Na het uitvoeren van de voorafgaande gegevensbeschermingseffectbeoordeling, vermeld in het eerste lid, voeren de partijen, vermeld in artikel 4.1.22/6 tot en met artikel 4.1.22/12 van het voormelde decreet, een continue risico-opvolging uit, waarbij enerzijds de risico's die tijdens de voorafgaande gegevensbeschermingseffectbeoordeling geïdentificeerd zijn, opnieuw worden geanalyseerd, en anderzijds de nieuwe risico's worden geanalyseerd.
Minstens om de twee jaar en met behoud van de toepassing van artikel 35 van de algemene verordening gegevensbescherming wordt een gegevensbeschermingseffectbeoordeling uitgevoerd. Daarnaast wordt een bijkomende gegevensbeschermingseffectbeoordeling uitgevoerd in de volgende gevallen:
1° bij beduidende veranderingen in de toepassing van de digitale meters, zoals veranderingen in gebruik van de persoonsgegevens die verder gaan dan de initieel vooropgestelde doeleinden;
2° bij de verwerking van nieuwe categorieën van persoonsgegevens;
3° na een onverwachte inbreuk op persoonsgegevens met verregaande gevolgen, waarbij het risico op de inbreuk niet voorzien was in de gegevensbeschermingseffectbeoordeling die eraan voorafgegaan is;
4° bij beduidende veranderingen in de technische organisatie van de digitale meters en de verwerkingsactiviteit;
5° bij beduidende veranderingen in het meetregime van de digitale meters.
```

### flemish-energy-decree-2010 p-b8ba08e59d2efc77a0b27b9e (context by lk-8f427eb9-57b8-4aa5-ba15-71db5fa8c2fa, lk-af13785c-c028-4896-b307-5bc96185b526)

```text
§ 2. De gegevensbeschermingseffectbeoordeling, vermeld in paragraaf 1, wordt uitgevoerd door een multidisciplinair team met kennis en ervaring in:
1° IT-architectuur en systeemkunde;
2° informatieveiligheid;
3° regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens;
4° recht;
5° projectmanagement.
Het multidisciplinair team wordt voorafgaandelijk en tijdens het uitvoeren van de gegevensbeschermingseffectbeoordeling geadviseerd door de functionaris voor gegevensbescherming.
De functionaris voor gegevensbescherming die is aangesteld door de netbeheerder maakt van zijn advies, vermeld in het tweede lid, een schriftelijk verslag op. Na het uitvoeren van de gegevensbeschermingseffectbeoordeling kijkt de functionaris voor gegevensbescherming die is aangesteld door de netbeheerder toe op de uitvoering ervan. Hij neemt zijn bevindingen op in een schriftelijk verslag.
```

### flemish-energy-decree-2010 p-96bb1ee39739d8713b1f0210 (cited by lk-8f427eb9-57b8-4aa5-ba15-71db5fa8c2fa, lk-af13785c-c028-4896-b307-5bc96185b526)

```text
§ 3. De netbeheerder zorgt ervoor dat de gegevens verzameld uit de digitale, elektronische of analoge meters overeenkomstig artikel 4.1.8/2 van het Energiedecreet van 8 mei 2009, worden bewaard in een afzonderlijke databank, in de zin van artikel I.13, 6° Wetboek Economisch Recht, die op geen enkele wijze gelinkt wordt met andere databanken, bestanden en/of gegevens van de netbeheerder, tenzij dit noodzakelijk zou zijn ingevolge de uitvoering van zijn taken voortvloeiend uit het Energiedecreet van 8 mei 2009, dit besluit of ter nakoming van enige andere wettelijke verplichting.
De gegevens in de databank, vermeld in het eerste lid, zijn alleen toegankelijk voor de partijen opgesomd in artikel 4.1.22/5 van het Energiedecreet van 8 mei 2009.
De partijen die overeenkomstig artikel 4.1.22/5 van het Energiedecreet van 8 mei 2009 toegang hebben tot de gegevens die door de netbeheerder overeenkomstig artikel 4.1.8/2 van hetzelfde decreet worden af- en uitgelezen, zorgen ervoor dat deze gegevens enkel verwerkt worden om de taken vermeld in artikel 4.1.22/6 tot en met 4.1.22/12 van het voormelde decreet uit te voeren of om te voldoen aan enige andere wettelijke verplichting. Deze gegevens worden niet gecombineerd met andere gegevens die de partij reeds verwerkt, tenzij dit vereist is om voormelde taken uit te voeren of te voldoen aan enige andere wettelijke verplichting.
De netbeheerder stelt op zijn website een lijst ter beschikking van de situaties waarin wettelijk bepaald is dat databanken mogen worden gecombineerd.
De gegevens worden beveiligd met passende technische en organisatorische maatregelen om de informatieveiligheid te garanderen. De persoonsgegevens die de partijen, vermeld in artikel 4.1.22/6 tot en met artikel 4.1.22/12 van het Energiedecreet van 8 mei 2009, verwerken, worden zo veel mogelijk gepseudonimiseerd en versleuteld.
```

### flemish-energy-decree-2010 p-964ecd31950fe025a6d8b53e (context by lk-8f427eb9-57b8-4aa5-ba15-71db5fa8c2fa, lk-af13785c-c028-4896-b307-5bc96185b526)

```text
§ 4. De aanwerving van een functionaris voor gegevensbescherming, als dat vereist is conform artikel 37 algemene verordening gegevensbescherming, verloopt transparant. De aanwervings- en selectieprocedure wordt op voorhand bekendgemaakt door degene die een functionaris voor gegevensbescherming aanwerft.
```

### flemish-energy-decree-2009 p-c4b33c15e42d6b395ba44390 (context by lk-8f427eb9-57b8-4aa5-ba15-71db5fa8c2fa, lk-af13785c-c028-4896-b307-5bc96185b526)

```text
De Vlaamse Regering kan, na advies van de Vlaamse Nutsregulator, de netbeheerders openbaredienstverplichtingen opleggen met betrekking tot hun dienstverlening aan de leveranciers die toegang hebben tot hun net en/of hun aangestelden.
Deze openbaredienstverplichtingen kunnen onder meer handelen over de termijnen waarbinnen meetgegevens en de aansluitingsgegevens van de klanten van de leverancier door de netbeheerder worden overgemaakt aan de leverancier en/of zijn aangestelde.
```

### flemish-energy-decree-2009 p-e96015cebe287db853db2588 (cited by lk-8f427eb9-57b8-4aa5-ba15-71db5fa8c2fa, lk-af13785c-c028-4896-b307-5bc96185b526)

```text
De netbeheerder of zijn werkmaatschappij verleent, met inachtneming van het tweede lid en hetgeen bepaald is in artikel 4.1.8/2, aan de volgende partijen toegang tot de gegevens verzameld uit de digitale, elektronische of analoge meter:
1° de overheden voor de gegevens die ze gemachtigd zijn te kennen uit hoofde van een wet, een decreet of een ordonnantie;
2° de instellingen en de natuurlijke personen of rechtspersonen voor de informatie die ze nodig hebben om de opdrachten van algemeen belang te vervullen die hun zijn toevertrouwd door of krachtens een wet, een decreet of een ordonnantie;
3° distributienetbeheerders en hun werkmaatschappij, beheerders van een gesloten distributienet, de transmissienetbeheerder, de vervoeronderneming, de beheerder van het plaatselijk vervoernet, producenten, leveranciers, tussenpersonen, bevrachters, dienstverleners van flexibiliteit, aggregatoren, evenwichtsverantwoordelijken en de Vlaamse Nutsregulator;
4° de netgebruiker en in voorkomend geval de natuurlijke persoon van wie de persoonsgegevens worden verwerkt;
5° een andere partij, op voorwaarde dat de netgebruiker en in voorkomend geval de natuurlijke persoon van wie de persoonsgegevens worden verwerkt, toestemming heeft gegeven aan die partij;
6° elke partij voor zover de gegevens die worden verwerkt volledig geanonimiseerd zijn.
De netbeheerder of zijn werkmaatschappij verleent de partijen, vermeld in het eerste lid, alleen toegang tot die gegevens die strikt noodzakelijk zijn om hun respectieve taken uit te oefenen. Die gegevens zijn toereikend, ter zake dienend en niet overmatig ten opzichte van de doeleinden waarvoor ze gebruikt zullen worden.
De Vlaamse Regering kan nadere voorwaarden en modaliteiten vastleggen met betrekking tot de gegevensuitwisseling tussen netbeheerder of zijn werkmaatschappij en de andere gelegitimeerde partijen.
```

### flemish-energy-decree-2009 p-d67919ecee3558e367499a2a (context by lk-8f427eb9-57b8-4aa5-ba15-71db5fa8c2fa, lk-af13785c-c028-4896-b307-5bc96185b526)

```text
De Vlaamse Nutsregulator verwerkt technische gegevens, relationele gegevens en meetgegevens, waartoe hij via de netbeheerder of zijn werkmaatschappij overeenkomstig artikel 4.1.22/5 toegang heeft, met het oog op het uitvoeren van zijn taken die hem worden opgelegd door of krachtens dit decreet.
Alle technische gegevens, relationele gegevens en meetgegevens, vermeld in het eerste lid, kunnen ook persoonsgegevens zijn.
Voor de verwerkingen van persoonsgegevens in het kader van de doeleinden, vermeld in het eerste lid, is de Vlaamse Nutsregulator de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
```

### flemish-energy-decree-2010 p-d431ee809e41dc32ad9eabb6 (context by lk-6a731ce5-2e51-4b9a-97fc-ec6a18d073b5)

```text
Op voorwaarde dat de netgebruiker een overeenkomst sluit met de leverancier voor de aanrekening van dynamische energieprijzen en op voorwaarde dat de meetinrichting het mogelijk maakt voor de netgebruiker om te kiezen voor een meetregime waarbij verbruiksgegevens per elementaire periode beschikbaar worden gesteld, stelt de distributienetbeheerder vanaf 1 januari 2021 gevalideerde verbruiksgegevens per kwartier, die de basis vormen voor de aanrekening van de dynamische energieprijzen door de leverancier, ter beschikking aan de toegangshouder voor het desbetreffende toegangspunt.
```

### flemish-energy-decree-2010 p-ad55610c83ac7cf6e231ea1b (cited by lk-6a731ce5-2e51-4b9a-97fc-ec6a18d073b5)

```text
De overeenkomst tussen de energiegemeenschap van burgers of de hernieuwbare-energiegemeenschap en elk van de vennoten of leden ervan, wordt gesloten op volstrekt vrijwillige basis en kan niet verplicht worden gesteld door enige andere overeenkomst die de partijen bindt. De overeenkomst wordt geformuleerd in duidelijke en begrijpelijke taal en omvat de volgende gegevens:
1° de naam, de rechtsvorm en het adres van de energiegemeenschap;
2° bepalingen over de levensduur en de ontbinding van de energiegemeenschap;
3° het aanspreekpunt van de energiegemeenschap;
4° een beschrijving van de ecologische, economische of sociale doelstellingen van de energiegemeenschap;
5° de bepalingen over de kosten van de gemeenschap en de bestemming van de eventuele winst die door de activiteiten van de energiegemeenschap wordt gegenereerd;
6° als dat van toepassing is, de bepalingen over het beheer van de groenestroomcertificaten, warmte-krachtcertificaten en garanties van oorsprong;
7° de bepalingen over het daadwerkelijke zeggenschap of de controle over de activiteiten van de energiegemeenschap en de wijze van stemming binnen de organen van de energiegemeenschap;
8° in geval van een hernieuwbare-energiegemeenschap, de wijze waarop de autonomie wordt gewaarborgd en de productie-installaties waarvan ze eigenaar is en die ze kan gebruiken om haar activiteiten uit te oefenen;
9° de activiteiten, vermeld in artikel 4.8.4, § 1, eerste en tweede lid, van het Energiedecreet van 8 mei 2009, die de energiegemeenschap zal uitoefenen;
10° als dat van toepassing is, en in overeenstemming met het technisch reglement distributie elektriciteit, de vastlegging van de verdeelsleutel die van toepassing is en de eventuele financiële gevolgen in het kader van energiedelen en de voorwaarden en de procedure waaronder de verdeelsleutel gewijzigd kan worden. De regels voor het energiedelen zijn eerlijk, transparant en niet-discriminerend;
11° de voorwaarden voor de toetreding tot en de uitstap uit de energiegemeenschap, en als dat van toepassing is, de voorwaarden voor de toetreding tot en de uitstap uit het energiedelen in overeenstemming met het technisch reglement distributie elektriciteit. De voorwaarden zijn transparant, objectief, billijk, niet-discriminerend en proportioneel;
12° als dat van toepassing is, en in overeenstemming met het technisch reglement distributie elektriciteit, de methode om fouten te melden met betrekking tot de toegepaste verdeelsleutel;
13° de methode om een klacht in te dienen bij de energiegemeenschap;
14° de methode om procedures voor de beslechting van geschillen met de energiegemeenschap in te leiden;
15° de bepalingen over de rechten en plichten van de energiegemeenschap en haar leden of vennoten over de eerbiediging van de persoonlijke levenssfeer en de bescherming van persoonsgegevens.
```

### flemish-energy-decree-2010 p-4efb7169e202214785766d1a (context by lk-6a731ce5-2e51-4b9a-97fc-ec6a18d073b5)

```text
De rechtspersoon die op 1 januari 2022 al bestaat en die voldoet aan de vereisten van een energiegemeenschap van burgers, vermeld in artikel 4.8.1 van het Energiedecreet van 8 mei 2009 of de vereisten van een hernieuwbare-energiegemeenschap, vermeld in artikel 4.8.2 van het Energiedecreet van 8 mei 2009, meldt de gegevens, vermeld in artikel 3.3.2, eerste lid, uiterlijk op 1 april 2022 aan de VREG.
```

