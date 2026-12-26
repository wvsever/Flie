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
  "seconds": 13.2,
  "detail": "run by the remote factory executor at a0da36416bfb73222e75aa98fa4c8992e8dac74b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.5,
  "detail": "run by the remote factory executor at a0da36416bfb73222e75aa98fa4c8992e8dac74b"
 }
]
```

## lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100

- inputSha256: `e2c745b37acc7e3d5d96204c5a5cb5279d1265958e0595e6f32c49635d7ba838`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-5c22ea4e81264bdd1b658ec2 (context), eu-ai-act-regulation-2024-1689/p-3f0e0d41ab3f9df350ba1d6f (cited), eu-ai-act-regulation-2024-1689/p-6f6e358da9727b6542d06099 (context), eu-ai-act-regulation-2024-1689/p-1e646a810cbb6185380a119d (context), eu-ai-act-regulation-2024-1689/p-1c95c6f70291caf1e55973c9 (cited), eu-ai-act-regulation-2024-1689/p-6c983c5fcebdc0481d942c94 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100","kind":"obligation","title":"AI Act (Regulation (EU) 2024/1689) art. 11(1) with Annex IV, point 1(b), (d) and (e): the technical documentation of a high-risk AI system describes its interaction with outside hardware and software, the forms in which it is placed on the market or put into service, and the hardware it runs on (applies from 2 December 2027 or 2 August 2028)","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3f0e0d41ab3f9df350ba1d6f","quote":"hoe het AI-systeem interageert of kan worden gebruikt om te interageren met hardware of software, ook met andere AI-systemen die geen deel uitmaken van het AI-systeem zelf, indien van toepassing;"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3f0e0d41ab3f9df350ba1d6f","quote":"de beschrijving van alle vormen waarin het AI-systeem in de handel wordt gebracht of in gebruik wordt gesteld, zoals in hardware ingebedde softwarepakketten, downloads of API’s;"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3f0e0d41ab3f9df350ba1d6f","quote":"de beschrijving van de hardware waarop het AI-systeem moet worden uitgevoerd;"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1c95c6f70291caf1e55973c9","quote":"De technische documentatie van een AI-systeem met een hoog risico wordt opgesteld voordat dit systeem in de handel wordt gebracht of in gebruik wordt gesteld, en wordt geactualiseerd."},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1c95c6f70291caf1e55973c9","quote":"De documentatie omvat ten minste de in bijlage IV uiteengezette elementen. Kmo’s, met inbegrip van start-ups, en kleine midcapondernemingen, kunnen de elementen van de in bijlage IV gespecificeerde technische documentatie op vereenvoudigde wijze verstrekken."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en\nii)\n2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt;"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"}],"actor":{"text":"The provider of a high-risk AI system. Art. 11 is worded in the passive and does not name the provider; the provider duties (art. 16) were not quoted here.","evidenceIds":["e4"]},"action":{"text":"Document applicable external hardware/software interactions, forms of market placement or putting into service, and execution hardware.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The AI system is high-risk. The documentation is drawn up before the system is placed on the market or put into service and is kept up to date.","evidenceIds":["e4"]}],"exceptions":[{"text":"SMEs, start-ups included, and small mid-caps may give the Annex IV elements in a simplified way, using the form of the Commission.","evidenceIds":["e5"]}],"timing":[{"text":"Applies from 2 December 2027 to systems that are high-risk under art. 6(2) and Annex III, and from 2 August 2028 to those under art. 6(1) and Annex I (art. 113(c)). Not yet applicable on 26 December 2026.","evidenceIds":["e6"]},{"text":"Systems placed on the market or put into service before that date are covered only if their design changes significantly from that date. Systems meant for use by public authorities have a separate final date (art. 111(2)).","evidenceIds":["e7"]}],"limitations":["Read Article 11 and full Annex IV; not a blanket documentation duty for all software.","Whether a given software product is a high-risk AI system (art. 6) is not decided here.","LR5 improvement 2026-12-26: the high-risk condition of art. 11(1), the simplified form and the application dates of arts. 111 and 113 added.","Read in the archived consolidated text only; amendments after that consolidation were not checked. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e8","e6"],"note":"Future rule. Article 11 of Regulation (EU) 2024/1689 (AI Act), which makes Annex IV binding, is in Chapter III, Sections 1 to 3. Under Article 113, third paragraph, point (c), those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101

- inputSha256: `f59ada65201b624ce84a233b44e614abfde7e25cc5abd059557df5bfd9d02ebe`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-5c22ea4e81264bdd1b658ec2 (context), eu-ai-act-regulation-2024-1689/p-3f0e0d41ab3f9df350ba1d6f (cited), eu-ai-act-regulation-2024-1689/p-6f6e358da9727b6542d06099 (context), eu-ai-act-regulation-2024-1689/p-1e646a810cbb6185380a119d (context), eu-ai-act-regulation-2024-1689/p-1c95c6f70291caf1e55973c9 (cited), eu-ai-act-regulation-2024-1689/p-6c983c5fcebdc0481d942c94 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101","kind":"obligation","title":"AI Act (Regulation (EU) 2024/1689) art. 11(1) with Annex IV, point 1(g) and (h): the technical documentation of a high-risk AI system holds a basic description of the user interface and the instructions for use for the deployer (applies from 2 December 2027 or 2 August 2028)","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3f0e0d41ab3f9df350ba1d6f","quote":"een basisbeschrijving van de gebruikersinterface die aan de gebruiksverantwoordelijke wordt verstrekt;"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3f0e0d41ab3f9df350ba1d6f","quote":"gebruiksinstructies voor de gebruiksverantwoordelijke en een basisbeschrijving van de gebruikersinterface die aan de gebruiksverantwoordelijke wordt verstrekt, indien van toepassing."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1c95c6f70291caf1e55973c9","quote":"De technische documentatie van een AI-systeem met een hoog risico wordt opgesteld voordat dit systeem in de handel wordt gebracht of in gebruik wordt gesteld, en wordt geactualiseerd."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1c95c6f70291caf1e55973c9","quote":"De documentatie omvat ten minste de in bijlage IV uiteengezette elementen. Kmo’s, met inbegrip van start-ups, en kleine midcapondernemingen, kunnen de elementen van de in bijlage IV gespecificeerde technische documentatie op vereenvoudigde wijze verstrekken."},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en\nii)\n2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt;"},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"}],"actor":{"text":"The provider of a high-risk AI system. Art. 11 is worded in the passive and does not name the provider; the provider duties (art. 16) were not quoted here.","evidenceIds":["e3"]},"action":{"text":"Include the specified interface description and applicable instructions for the deployer.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The AI system is high-risk. The documentation is drawn up before the system is placed on the market or put into service and is kept up to date.","evidenceIds":["e3"]}],"exceptions":[{"text":"SMEs, start-ups included, and small mid-caps may give the Annex IV elements in a simplified way, using the form of the Commission.","evidenceIds":["e4"]}],"timing":[{"text":"Applies from 2 December 2027 to systems that are high-risk under art. 6(2) and Annex III, and from 2 August 2028 to those under art. 6(1) and Annex I (art. 113(c)). Not yet applicable on 26 December 2026.","evidenceIds":["e5"]},{"text":"Systems placed on the market or put into service before that date are covered only if their design changes significantly from that date. Systems meant for use by public authorities have a separate final date (art. 111(2)).","evidenceIds":["e6"]}],"limitations":["Read Article 11 and Annex IV scope; distinguish documentation from delivery of instructions under other provisions.","Whether a given software product is a high-risk AI system (art. 6) is not decided here.","LR5 improvement 2026-12-26: the high-risk condition of art. 11(1), the simplified form and the application dates of arts. 111 and 113 added.","Read in the archived consolidated text only; amendments after that consolidation were not checked. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e7","e5"],"note":"Future rule. Article 11 of Regulation (EU) 2024/1689 (AI Act), which makes Annex IV binding, is in Chapter III, Sections 1 to 3. Under Article 113, third paragraph, point (c), those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102

- inputSha256: `b5e141e1bc766770223f8e85d58b7c1ebd08e2d895e8e1b95f20a99dec42a06e`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-5c22ea4e81264bdd1b658ec2 (context), eu-ai-act-regulation-2024-1689/p-3f0e0d41ab3f9df350ba1d6f (cited), eu-ai-act-regulation-2024-1689/p-6f6e358da9727b6542d06099 (context), eu-ai-act-regulation-2024-1689/p-1e646a810cbb6185380a119d (context), eu-ai-act-regulation-2024-1689/p-1c95c6f70291caf1e55973c9 (cited), eu-ai-act-regulation-2024-1689/p-6c983c5fcebdc0481d942c94 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102","kind":"obligation","title":"AI Act (Regulation (EU) 2024/1689) art. 11(1) with Annex IV, point 2(a): the technical documentation of a high-risk AI system describes the methods and steps of its development, including the use of pre-trained systems or tools of third parties (applies from 2 December 2027 or 2 August 2028)","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3f0e0d41ab3f9df350ba1d6f","quote":"de uitgevoerde methoden en stappen voor de ontwikkeling van het AI-systeem, met inbegrip van, indien relevant, het gebruik van door derden geleverde vooraf getrainde systemen of hulpmiddelen en hoe die zijn gebruikt, geïntegreerd of aangepast door de aanbieder;"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1c95c6f70291caf1e55973c9","quote":"De technische documentatie van een AI-systeem met een hoog risico wordt opgesteld voordat dit systeem in de handel wordt gebracht of in gebruik wordt gesteld, en wordt geactualiseerd."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1c95c6f70291caf1e55973c9","quote":"De documentatie omvat ten minste de in bijlage IV uiteengezette elementen. Kmo’s, met inbegrip van start-ups, en kleine midcapondernemingen, kunnen de elementen van de in bijlage IV gespecificeerde technische documentatie op vereenvoudigde wijze verstrekken."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en\nii)\n2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt;"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"}],"actor":{"text":"The provider of a high-risk AI system. Art. 11 is worded in the passive and does not name the provider; the provider duties (art. 16) were not quoted here.","evidenceIds":["e2"]},"action":{"text":"Document development methods and steps, including relevant use, integration or adaptation of third-party pretrained systems or tools.","evidenceIds":["e1"]},"conditions":[{"text":"The AI system is high-risk. The documentation is drawn up before the system is placed on the market or put into service and is kept up to date.","evidenceIds":["e2"]}],"exceptions":[{"text":"SMEs, start-ups included, and small mid-caps may give the Annex IV elements in a simplified way, using the form of the Commission.","evidenceIds":["e3"]}],"timing":[{"text":"Applies from 2 December 2027 to systems that are high-risk under art. 6(2) and Annex III, and from 2 August 2028 to those under art. 6(1) and Annex I (art. 113(c)). Not yet applicable on 26 December 2026.","evidenceIds":["e4"]},{"text":"Systems placed on the market or put into service before that date are covered only if their design changes significantly from that date. Systems meant for use by public authorities have a separate final date (art. 111(2)).","evidenceIds":["e5"]}],"limitations":["Read complete Annex IV point 2 and applicability; not a claim that every tool requires third-party disclosure.","Whether a given software product is a high-risk AI system (art. 6) is not decided here.","LR5 improvement 2026-12-26: the high-risk condition of art. 11(1), the simplified form and the application dates of arts. 111 and 113 added.","Read in the archived consolidated text only; amendments after that consolidation were not checked. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e6","e4"],"note":"Future rule. Article 11 of Regulation (EU) 2024/1689 (AI Act), which makes Annex IV binding, is in Chapter III, Sections 1 to 3. Under Article 113, third paragraph, point (c), those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-ai-act-regulation-2024-1689 p-5c22ea4e81264bdd1b658ec2 (context by lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
a)
AI-systemen die bedoeld zijn om door of namens bevoegde overheidsinstanties of door instellingen, organen of instanties van de Unie te worden gebruikt als leugendetector of soortgelijke hulpmiddelen;
b)
AI-systemen die bedoeld zijn om door of namens bevoegde overheidsinstanties of door instellingen, organen of instanties van de Unie te worden gebruikt om risico’s te beoordelen, waaronder een veiligheidsrisico, een risico op illegale migratie of een gezondheidsrisico, uitgaat van een natuurlijke persoon die voornemens is het grondgebied van een lidstaat te betreden of dat heeft gedaan;
c)
AI-systemen die bedoeld zijn om door of namens bevoegde overheidsinstanties of door instellingen, organen of instanties van de Unie te worden gebruikt om bevoegde overheidsinstanties bij te staan bij de behandeling van aanvragen voor asiel, visa of verblijfsvergunningen en bij de behandeling van aanverwante klachten in verband met het al dan niet in aanmerking komen van de natuurlijke personen die een aanvraag voor een status indienen, met inbegrip van hieraan gerelateerde beoordelingen van de betrouwbaarheid van bewijsmateriaal;
d)
AI-systemen die bedoeld zijn om door of namens bevoegde overheidsinstanties, of door instellingen, organen of instanties van de Unie, te worden gebruikt in het kader van migratie-, asiel- of grenstoezichtsbeheer, met het oog op het opsporen, herkennen of identificeren van natuurlijke personen, met uitzondering van de verificatie van reisdocumenten.
8.
Rechtsbedeling en democratische processen:
a)
AI-systemen die bedoeld zijn om door of namens een gerechtelijke instantie te worden gebruikt om een gerechtelijke instantie te ondersteunen bij het onderzoeken en uitleggen van feiten of de wet en bij de toepassing van het recht op een concrete reeks feiten of om te worden gebruikt op soortgelijke wijze in het kader van alternatieve geschillenbeslechting;
b)
AI-systemen die bedoeld zijn om te worden gebruikt voor het beïnvloeden van de uitslag van een verkiezing of referendum of van het stemgedrag van natuurlijke personen bij de uitoefening van hun stemrecht bij verkiezingen of referenda. Dit geldt niet voor AI-systemen aan de output waarvan natuurlijke personen niet rechtstreeks worden blootgesteld, zoals instrumenten die worden gebruikt om politieke campagnes te organiseren, te optimaliseren of te structureren vanuit administratief of logistiek oogpunt.
BIJLAGE IV
Technische documentatie als bedoeld in artikel 11, lid 1
De technische documentatie als bedoeld in artikel 11, lid 1, bevat ten minste de volgende informatie, zoals van toepassing op het betreffende AI-systeem:
1.
Een algemene beschrijving van het AI-systeem, met daarin:
a)
```

### eu-ai-act-regulation-2024-1689 p-3f0e0d41ab3f9df350ba1d6f (cited by lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
het beoogde doel, de naam van de aanbieder en de versie van het systeem, waarbij het verband met eerdere versies duidelijk gemaakt wordt;
b)
hoe het AI-systeem interageert of kan worden gebruikt om te interageren met hardware of software, ook met andere AI-systemen die geen deel uitmaken van het AI-systeem zelf, indien van toepassing;
c)
de versies van de betreffende software of firmware en eventuele eisen met betrekking tot versie-updates;
d)
de beschrijving van alle vormen waarin het AI-systeem in de handel wordt gebracht of in gebruik wordt gesteld, zoals in hardware ingebedde softwarepakketten, downloads of API’s;
e)
de beschrijving van de hardware waarop het AI-systeem moet worden uitgevoerd;
f)
indien het AI-systeem een component vormt van producten, foto’s of illustraties: de externe kenmerken, markeringen en interne lay-out van die producten;
g)
een basisbeschrijving van de gebruikersinterface die aan de gebruiksverantwoordelijke wordt verstrekt;
h)
gebruiksinstructies voor de gebruiksverantwoordelijke en een basisbeschrijving van de gebruikersinterface die aan de gebruiksverantwoordelijke wordt verstrekt, indien van toepassing.
2.
Een gedetailleerde beschrijving van de elementen van het AI-systeem en van het proces voor de ontwikkeling ervan, waaronder:
a)
de uitgevoerde methoden en stappen voor de ontwikkeling van het AI-systeem, met inbegrip van, indien relevant, het gebruik van door derden geleverde vooraf getrainde systemen of hulpmiddelen en hoe die zijn gebruikt, geïntegreerd of aangepast door de aanbieder;
b)
```

### eu-ai-act-regulation-2024-1689 p-6f6e358da9727b6542d06099 (context by lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
de ontwerpspecificaties van het systeem, met name de algemene logica van het AI-systeem en van de algoritmen; de belangrijkste ontwerpkeuzen, waaronder de motivering en de gedane aannamen, ook met betrekking tot personen of groepen personen ten aanzien van wie het systeem bedoeld is om te worden gebruikt; de belangrijkste classificatiekeuzen; voor welke optimalisatie het systeem is ontworpen en de relevantie van de verschillende parameters; de beschrijving van de verwachte output en outputkwaliteit van het systeem; de beslissingen ten aanzien van eventuele afwegingen met betrekking tot technische oplossingen die zijn vastgesteld om te voldoen aan de eisen van hoofdstuk III, afdeling 2;
c)
de beschrijving van de systeemarchitectuur met een toelichting bij hoe softwarecomponenten op elkaar voortbouwen of elkaar informatie aanleveren en hoe de integratie in de algemene verwerking plaatsvindt; de rekenhulpmiddelen die zijn gebruikt voor het ontwikkelen, trainen, testen en valideren van het AI-systeem;
d)
indien relevant, de datavereisten voor de informatiebladen waarop de trainingsmethoden en -technieken zijn beschreven en de gebruikte reeksen trainingsdata, met inbegrip van een algemene beschrijving van deze datasets en informatie over de herkomst, reikwijdte en belangrijkste kenmerken ervan; hoe de data zijn verkregen en geselecteerd; labelingprocedures (bv. voor gecontroleerd leren), methoden voor dataopschoning (bv. opsporing van uitschieters);
e)
een beoordeling van de in overeenstemming met artikel 14 benodigde maatregelen op het gebied van menselijk toezicht, waaronder een beoordeling van de benodigde technische maatregelen voor de vereenvoudiging van de interpretatie van de output van AI-systemen door gebruiksverantwoordelijken, in overeenstemming met artikel 13, lid 3, punt d);
f)
indien van toepassing, een gedetailleerde beschrijving van vooraf bepaalde wijzigingen in het AI-systeem en de prestaties ervan, samen met alle relevante informatie die verband houdt met de technische oplossingen die zijn ingevoerd om de voortdurende naleving door het AI-systeem van de relevante eisen van hoofdstuk III, afdeling 2, te waarborgen;
g)
de gebruikte validatie- en testprocedures, waaronder informatie over de gebruikte validatie- en testdata en de belangrijkste kenmerken ervan; de statistieken die worden gebruikt voor het meten van de nauwkeurigheid, robuustheid, en naleving van andere relevante eisen van hoofdstuk III, afdeling 2, evenals mogelijk discriminerende gevolgen; logbestanden over en alle verslagen van tests die zijn gedateerd en ondertekend door de verantwoordelijken, waaronder met betrekking tot vooraf vastgestelde wijzigingen als bedoeld in punt f);
h)
gehanteerde cyberbeveiligingsmaatregelen.
3.
Gedetailleerde informatie over de monitoring, werking en controle van het AI-systeem, meer bepaald met betrekking tot: de mogelijkheden en beperkingen op het gebied van de prestaties van het systeem, waaronder de verschillende maten van nauwkeurigheid voor specifieke personen of groepen personen waarvoor het systeem bedoeld is om te worden gebruikt en het totale verwachte nauwkeurigheidsniveau in verhouding tot het beoogde doel; de voorzienbare onbedoelde resultaten en risicobronnen voor de gezondheid en veiligheid, de grondrechten en discriminatie gelet op het beoogde doel van het AI-systeem; de in overeenstemming met artikel 14 benodigde maatregelen voor menselijk toezicht, met inbegrip van de technische maatregelen die zijn getroffen om de interpretatie van de output van AI-systemen door gebruiksverantwoordelijken te vergemakkelijken; specificaties over inputdata, indien van toepassing.
4.
Een beschrijving van de geschiktheid van de prestatiestatistieken voor het specifieke AI-systeem.
5.
Een gedetailleerde beschrijving van het systeem voor risicobeheer overeenkomstig artikel 9.
6.
```

### eu-ai-act-regulation-2024-1689 p-1e646a810cbb6185380a119d (context by lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
g)
en passende maatregelen om mogelijke overeenkomstig punt f) vastgestelde vertekeningen op te sporen, te voorkomen en te beperken;
h)
het identificeren van relevante leemten of tekortkomingen in de data die naleving van deze verordening in de weg staan, en de manier waarop deze leemten en tekortkomingen kunnen worden aangepakt.
3.
Datasets voor training, validatie en tests zijn relevant, voldoende representatief, en zoveel mogelijk foutenvrij en volledig met het oog op het beoogde doel. De datasets hebben bovendien de passende statistische kenmerken, onder meer, waar van toepassing, met betrekking tot de personen of groepen personen ten aanzien van wie de AI-systemen met een hoog risico moeten worden gebruikt. Deze kenmerken van de datasets kunnen op het niveau van de afzonderlijke datasets of combinatie daarvan worden verwezenlijkt.
4.
Ten aanzien van datasets wordt, voor zover vereist gezien het beoogde doel hiervan, rekening gehouden met de eigenschappen of elementen die specifiek zijn voor een bepaalde geografische, contextuele, functionele of gedragsomgeving waarin het AI-systeem met een hoog risico moet worden gebruikt.
▼M1 —————
▼M1
6.
Voor de ontwikkeling van AI-systemen met een hoog risico die geen technieken voor de training van AI-modellen gebruiken, zijn de leden 2, 3 en 4 van dit artikel en artikel 4 bis, lid 1, uitsluitend van toepassing op de datasets voor tests.
▼B
```

### eu-ai-act-regulation-2024-1689 p-1c95c6f70291caf1e55973c9 (cited by lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
Artikel 11
Technische documentatie
1.
De technische documentatie van een AI-systeem met een hoog risico wordt opgesteld voordat dit systeem in de handel wordt gebracht of in gebruik wordt gesteld, en wordt geactualiseerd.
▼M1
Die technische documentatie wordt op zodanige wijze opgesteld dat wordt aangetoond dat het AI-systeem met een hoog risico in overeenstemming is met de eisen van deze afdeling en dat nationale bevoegde autoriteiten en aangemelde instanties over de noodzakelijke, op heldere en begrijpelijke wijze gestelde informatie beschikken om de overeenstemming van het AI-systeem met deze voorschriften te kunnen beoordelen. De documentatie omvat ten minste de in bijlage IV uiteengezette elementen. Kmo’s, met inbegrip van start-ups, en kleine midcapondernemingen, kunnen de elementen van de in bijlage IV gespecificeerde technische documentatie op vereenvoudigde wijze verstrekken. Daartoe stelt de Commissie een vereenvoudigd formulier voor technische documentatie op dat is afgestemd op de behoeften van kmo’s, met inbegrip van start-ups, en kleine midcapondernemingen. Kmo’s, met inbegrip van start-ups, of kleine midcapondernemingen die ervoor kiezen de in bijlage IV vereiste informatie op vereenvoudigde wijze te verstrekken, gebruiken het in dit lid bedoelde formulier. Aangemelde instanties aanvaarden het formulier met het oog op de conformiteitsbeoordeling.
▼B
2.
Wanneer een AI-systeem met een hoog risico dat verband houdt met een product dat valt onder de in bijlage I, afdeling A, opgenomen harmonisatiewetgeving van de Unie in de handel wordt gebracht of in gebruik wordt gesteld, wordt een enkel technisch document opgesteld dat alle informatie bevat zoals uiteengezet in lid 1, alsook de informatie die vereist is op grond van die rechtshandelingen.
3.
De Commissie is bevoegd overeenkomstig artikel 97 gedelegeerde handelingen vast te stellen om, waar nodig, bijlage IV te wijzigen om, in het licht van de technische vooruitgang, te waarborgen dat in de technische documentatie alle noodzakelijke informatie wordt verstrekt om de overeenstemming van het systeem met de eisen van deze afdeling te kunnen beoordelen.
```

### eu-ai-act-regulation-2024-1689 p-6c983c5fcebdc0481d942c94 (context by lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
Artikel 12
Registratie
1.
AI-systemen met een hoog risico zijn dusdanig technisch vormgegeven dat gebeurtenissen gedurende de levenscyclus van het systeem automatisch worden geregistreerd („logs”).
2.
Teneinde ervoor te zorgen dat de werking van het AI-systeem met een hoog risico een niveau van traceerbaarheid heeft dat passend is voor het beoogde doel van het systeem, maken loggingfuncties het mogelijk om gebeurtenissen te registreren die relevant zijn ter:
a)
identificatie van situaties die ertoe kunnen leiden dat het AI-systeem met een hoog risico een risico vormt in de zin van artikel 79, lid 1, of dat er een substantiële wijziging optreedt;
b)
facilitering van de in artikel 72 bedoelde monitoring na het in de handel brengen, en
c)
monitoring van de werking van in artikel 26, lid 5, bedoelde AI-systemen met een hoog risico.
3.
Voor AI-systemen met een hoog risico als bedoeld in punt 1, a), van bijlage III voorzien de loggingcapaciteiten ten minste in:
a)
de registratie van de duur van elk gebruik van het systeem (begindatum en -tijd en einddatum en -tijd van elk gebruik);
b)
de referentiedatabank aan de hand waarvan de inputdata zijn gecontroleerd door het systeem;
c)
de inputdata ten aanzien waarvan de zoekopdracht een match heeft opgeleverd;
```

### eu-ai-act-regulation-2024-1689 p-4e428ce07092f67101cb9e4e (context by lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
b)
de lijst van verboden praktijken als vastgelegd in artikel 5, en
c)
de lijst van AI-systemen die aanvullende transparantieverplichtingen met zich meebrengen op grond van artikel 50.
12.
Elke wijziging van deze verordening op grond van lid 10, of relevante gedelegeerde handelingen of uitvoeringshandelingen, die betrekking heeft op sectorale harmonisatie-wetgeving van de Unie zoals vermeld in bijlage I, afdeling B, wordt rekening gehouden met de regelgevingsspecificaties van elke sector, met de bestaande mechanismen voor governance, conformiteitsbeoordeling en handhaving en met de autoriteiten die daarin zijn vastgesteld.
13.
Uiterlijk op 2 augustus 2031 voert de Commissie een beoordeling uit van de handhaving van deze verordening en brengt hierover verslag uit aan het Europees Parlement, de Raad en het Europees Economisch en Sociaal Comité, waarbij de eerste jaren van toepassing van deze verordening worden meegenomen. Op basis van de bevindingen gaat dit verslag, indien van toepassing, vergezeld van een voorstel tot wijziging van deze verordening met betrekking tot de handhavingsstructuur en de behoefte aan een agentschap van de Unie om eventueel vastgestelde tekortkomingen op te lossen.
```

### eu-ai-act-regulation-2024-1689 p-6abc0547ec41fe9c00919b55 (cited by lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
Artikel 113
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van 2 augustus 2026.
Evenwel zijn:
▼M1
a)
de hoofdstukken I en II van toepassing met ingang van 2 februari 2025, met uitzondering van artikel 5, lid 1, eerste alinea, punten b bis) en b ter), en artikel 5, leden 1 bis en lid 1 ter, die van toepassing zijn met ingang van 2 december 2026;
▼B
b)
hoofdstuk III, afdeling 4, hoofdstuk V, hoofdstuk VII en hoofdstuk XII en artikel 78 van toepassing met ingang van 2 augustus 2025, met uitzondering van artikel 101;
▼M1
c)
hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:
i)
2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en
ii)
2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt;.
▼M1
d)
```

### eu-ai-act-regulation-2024-1689 p-222f08e18c23360bf25d3be9 (context by lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
de artikelen 102 tot en met 110 van toepassing met ingang van 27 juli 2026.
▼B
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
Lijst van harmonisatiewetgeving van de Unie
Afdeling A — Lijst van harmonisatiewetgeving van de Unie op basis van het nieuwe wetgevingskader
▼M1 —————
▼B
2. Richtlijn 2009/48/EG van het Europees Parlement en de Raad van 18 juni 2009 betreffende de veiligheid van speelgoed (PB L 170 van 30.6.2009, blz. 1)
3. Richtlijn 2013/53/EU van het Europees Parlement en de Raad van 20 november 2013 betreffende pleziervaartuigen en waterscooters en tot intrekking van Richtlijn 94/25/EG (PB L 354 van 28.12.2013, blz. 90)
4. Richtlijn 2014/33/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake liften en veiligheidscomponenten voor liften (PB L 96 van 29.3.2014, blz. 251)
5. Richtlijn 2014/34/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake apparaten en beveiligingssystemen bedoeld voor gebruik op plaatsen waar ontploffingsgevaar kan heersen (PB L 96 van 29.3.2014, blz. 309)
6. Richtlijn 2014/53/EU van het Europees Parlement en de Raad van 16 april 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van radioapparatuur en tot intrekking van Richtlijn 1999/5/EG (PB L 153 van 22.5.2014, blz. 62)
7. Richtlijn 2014/68/EU van het Europees Parlement en de Raad van 15 mei 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van drukapparatuur (PB L 189 van 27.6.2014, blz. 164)
8. Verordening (EU) 2016/424 van het Europees Parlement en de Raad van 9 maart 2016 betreffende kabelbaaninstallaties en tot intrekking van Richtlijn 2000/9/EG (PB L 81 van 31.3.2016, blz. 1)
9. Verordening (EU) 2016/425 van het Europees Parlement en de Raad van 9 maart 2016 betreffende persoonlijke beschermingsmiddelen en tot intrekking van Richtlijn 89/686/EEG van de Raad (PB L 81 van 31.3.2016, blz. 51)
10. Verordening (EU) 2016/426 van het Europees Parlement en de Raad van 9 maart 2016 betreffende gasverbrandingstoestellen en tot intrekking van Richtlijn 2009/142/EG (PB L 81 van 31.3.2016, blz. 99)
11. Verordening (EU) 2017/745 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen, tot wijziging van Richtlijn 2001/83/EG, Verordening (EG) nr. 178/2002 en Verordening (EG) nr. 1223/2009, en tot intrekking van Richtlijnen 90/385/EEG en 93/42/EEG van de Raad (PB L 117 van 5.5.2017, blz. 1)
12. Verordening (EU) 2017/746 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen voor in-vitrodiagnostiek en tot intrekking van Richtlijn 98/79/EG en Besluit 2010/227/EU van de Commissie (PB L 117 van 5.5.2017, blz. 176)
Afdeling B — Lijst van andere harmonisatiewetgeving van de Unie
```

### eu-ai-act-regulation-2024-1689 p-832a64cb73d3a07d36f3c601 (context by lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
Artikel 110
Wijziging van Richtlijn (EU) 2020/1828
In bijlage I bij Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad ( 3 ) wordt het volgende punt toegevoegd:
„68)
Verordening (EU) 2024/1689 van het Europees Parlement en de Raad van 13 juni 2024 tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144 en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie) (PB L, 2024/1689, 12.7.2024, ELI: http://data.europa.eu/eli/reg/2024/1689/oj).”.
```

### eu-ai-act-regulation-2024-1689 p-7e5599173ccdfa0a72c39cdf (cited by lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
Artikel 111
Reeds in de handel gebrachte of in gebruik gestelde AI-systemen
1.
Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, lid 3, punt a), worden AI-systemen die componenten zijn van de bij de in bijlage X vermelde rechtshandelingen opgezette grootschalige IT-systemen die vóór 2 augustus 2027 in de handel zijn gebracht of in gebruik zijn gesteld, uiterlijk op 31 december 2030 in overeenstemming met deze verordening gebracht.
De in deze verordening vastgelegde eisen worden in aanmerking genomen bij de evaluatie van elk volgens de in bijlage X vermelde rechtshandelingen opgezet grootschalig IT-systeem die moet worden uitgevoerd zoals bepaald in die rechtshandelingen en wanneer die rechtshandelingen worden vervangen of gewijzigd.
▼M1
2.
Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, derde alinea, punt a), is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan. In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen.
▼B
3.
Aanbieders van AI-modellen voor algemene doeleinden die vóór 2 augustus 2025 in de handel zijn gebracht, ondernemen de nodige stappen om uiterlijk op 2 augustus 2027 aan de verplichtingen van deze verordening te voldoen.
▼M1
4.
Aanbieders van AI-systemen, met inbegrip van AI-systemen voor algemene doeleinden, die synthetische audio-, beeld-, video- of tekstinhoud genereren en vóór 2 augustus 2026 in de handel zijn gebracht, nemen de nodige stappen om uiterlijk op 2 december 2026 aan artikel 50, lid 2, te voldoen.
▼B
```

### eu-ai-act-regulation-2024-1689 p-d74437c90f0ce84590a81d82 (context by lk-f7ac6c01-8d95-4ea7-aaf6-3ae074f06100, lk-f7ac6c02-8d95-4ea7-aaf6-3ae074f06101, lk-f7ac6c03-8d95-4ea7-aaf6-3ae074f06102)

```text
Artikel 112
Evaluatie en toetsing
1.
De Commissie beoordeelt vanaf de inwerkingtreding van deze verordening en tot het einde van de in artikel 97 vermelde periode van de bevoegdheidsdelegatie eenmaal per jaar of de lijst van bijlage III en de lijst van de verboden AI-praktijken in artikel 5 moeten worden gewijzigd. De Commissie deelt de bevindingen van die beoordeling mee aan het Europees Parlement en de Raad.
2.
Uiterlijk op 2 augustus 2028 en vervolgens om de vier jaar verricht de Commissie een evaluatie en brengt zij verslag uit bij het Europees Parlement en de Raad over het volgende:
a)
de noodzaak om bestaande gebiedsrubrieken uit te breiden of nieuwe gebiedsrubrieken toe te voegen aan bijlage III;
b)
wijzigingen van de lijst van AI-systemen die aanvullende transparantiemaatregelen vereisen krachtens artikel 50;
c)
wijzigingen ter verbetering van de doeltreffendheid van het toezicht- en governancesysteem.
3.
Uiterlijk op 2 augustus 2029 en vervolgens om de vier jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en de toetsing van deze verordening. Het verslag bevat een beoordeling van de structuur van de handhaving en de eventuele noodzaak van een Agentschap van de Unie om vastgestelde tekortkomingen op te lossen. Op basis van de bevindingen gaat dat verslag indien passend vergezeld van een voorstel tot wijziging van deze verordening. De verslagen worden openbaar gemaakt.
4.
In de in lid 2 bedoelde verslagen wordt specifieke aandacht besteed aan het volgende:
a)
de status van de financiële, technische en personele middelen van de nationale bevoegde autoriteiten teneinde de hun krachtens deze verordening toegewezen taken doeltreffend uit te voeren;
b)
de stand van zaken wat betreft sancties, met name administratieve geldboeten als bedoeld in artikel 99, lid 1, die door lidstaten zijn toegepast wegens inbreuken op deze verordening;
```

