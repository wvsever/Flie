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
  "detail": "run by the remote factory executor at ebc2ed23b2432338af79a2d76ac81133a543a7ee"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at ebc2ed23b2432338af79a2d76ac81133a543a7ee"
 }
]
```

## lk-01cd1c7d-f18b-4ee3-8327-3f3d71fd5116

- inputSha256: `2c4210d14ae8ad0d1596deb0060f6c1d600254d0c795ad686223cd74f51752ee`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-719d45e30cefe37736a8ab6f (context), eu-ai-act-regulation-2024-1689/p-258688cd1d4c680f9b26d004 (cited), eu-ai-act-regulation-2024-1689/p-47bee2b7107ca9cea49bfb56 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-01cd1c7d-f18b-4ee3-8327-3f3d71fd5116","kind":"obligation","title":"AI Act market surveillance access to high-risk AI documentation and datasets","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-258688cd1d4c680f9b26d004","quote":"Onverminderd de bevoegdheden krachtens Verordening (EU) 2019/1020, en voor zover relevant en beperkt tot wat nodig is om hun taken uit te voeren, verlenen aanbieders de markttoezichtautoriteiten volledige toegang tot de documentatie en tot de datasets voor het trainen, valideren en testen die worden gebruikt voor de ontwikkeling van AI-systemen met een hoog risico, onder meer, in voorkomend geval en met inachtneming van beveiligingswaarborgen, via applicatieprogramma-interfaces („API’s”) of andere relevante technische middelen en instrumenten die toegang op afstand mogelijk maken."}],"actor":{"text":"Providers of high-risk AI systems.","evidenceIds":["e1"]},"action":{"text":"Give market surveillance authorities full access to relevant documentation and development training, validation and test datasets.","evidenceIds":["e1"]},"conditions":[{"text":"Access limited to what is relevant and necessary for authority tasks; remote access where appropriate subject to security safeguards.","evidenceIds":["e1"]}],"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions. For the sectoral authority, consult the derogation in Article 74(3), second subparagraph. No classification of Flie is inferred.","Research proposition reviewed by Fable against the saved texts, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-0c26251e-7ec6-4d8b-85b9-7ecfef01be70

- inputSha256: `bd0b8380b75b78961904c3b4b87339c3eeaf32c1984b6000a6d5d3f462e2afbb`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-645dc9b9f9147859b5d851ce (context), eu-ai-act-regulation-2024-1689/p-941afc8082eb6949ba61e644 (cited), eu-ai-act-regulation-2024-1689/p-2e7ec8f1ec44edcda85acc97 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0c26251e-7ec6-4d8b-85b9-7ecfef01be70","kind":"reference","title":"AI Act common specifications presumption of conformity","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-941afc8082eb6949ba61e644","quote":"AI-systemen met een hoog risico of AI-modellen voor algemene doeleinden die in overeenstemming zijn met de in lid 1 bedoelde gemeenschappelijke specificaties of delen daarvan worden geacht in overeenstemming te zijn met de in afdeling 2 van dit hoofdstuk beschreven voorschriften, of, in voorkomend geval, met de verplichtingen van hoofdstuk V, afdelingen 2 en 3, voor zover die voorschriften of die verplichtingen door die gemeenschappelijke specificaties worden bestreken."}],"actor":{"text":"High-risk AI systems and general-purpose AI models.","evidenceIds":["e1"]},"action":{"text":"Conformity with article 41(1) common specifications gives the presumption for requirements those specifications cover.","evidenceIds":["e1"]},"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions. No classification of Flie is inferred.","Research proposition reviewed by Fable against the saved texts, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-1ea156e9-1177-4a46-8f83-188ee5d44b39

- inputSha256: `b601319ba817e2e3d22aae25549da2bfb8712b2e9130a5100c8c9403b4990088`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-bd7c3ff4ff669ef829aa4e84 (context), eu-ai-act-regulation-2024-1689/p-44e2d2a9c1eaae77395a4073 (cited), eu-ai-act-regulation-2024-1689/p-85d199b9e2edcdf5c3417dc0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1ea156e9-1177-4a46-8f83-188ee5d44b39","kind":"exception","title":"AI Act predetermined learning changes are not substantial modifications","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-44e2d2a9c1eaae77395a4073","quote":"Voor AI-systemen met een hoog risico die doorgaan met leren na in de handel te zijn gebracht of in gebruik te zijn gesteld, vormen veranderingen van het AI-systeem met een hoog risico en de prestaties ervan die op het moment van de eerste conformiteitsbeoordeling vooraf door de aanbieder zijn bepaald en deel uitmaken van de informatie in de in punt 2, f), van bijlage IV bedoelde technische documentatie, geen substantiële wijziging."}],"actor":{"text":"Providers and deployers evaluating changes to a high-risk AI system that continues learning.","evidenceIds":["e1"]},"action":{"text":"Treat qualifying predetermined and documented changes as not constituting a substantial modification under this paragraph.","evidenceIds":["e1"]},"conditions":[{"text":"Changes predetermined by the provider at initial conformity assessment and included in technical documentation under Annex IV point 2(f).","evidenceIds":["e1"]}],"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions. No classification of Flie is inferred.","Research proposition reviewed by Fable against the saved texts, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-227ffbc3-155c-4c02-85b3-b59f379d044a

- inputSha256: `d5b45969ff1cd6e78734f04399761d4a9d4b78062132b6b1ca3b7163b07c32dc`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-015b2cae79a8fbfe893a95e1 (context), eu-ai-act-regulation-2024-1689/p-cca9b2cd66b1202351ab0de7 (cited), eu-ai-act-regulation-2024-1689/p-9f7362368c322e877dbee96a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-227ffbc3-155c-4c02-85b3-b59f379d044a","kind":"definition","title":"AI Act downstream provider includes third-party model integration","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-cca9b2cd66b1202351ab0de7","quote":"„aanbieder verder in de AI-waardeketen”: een aanbieder van een AI-systeem, met inbegrip van een AI-systeem voor algemene doeleinden, waarin een AI-model is geïntegreerd, ongeacht of het AI-model door hemzelf wordt verstrekt en verticaal geïntegreerd is of door een andere entiteit wordt aangeboden op basis van contractuele betrekkingen."}],"actor":{"text":"Provider of an AI system incorporating an AI model.","evidenceIds":["e1"]},"action":{"text":"Downstream provider definition includes both vertically integrated own-model systems and systems incorporating a model offered by another entity under contractual relations.","evidenceIds":["e1"]},"limitations":["Archived consolidated text of 27 July 2026; verify authentic Official Journal acts, amendment commencement and Article 113 application dates, role and complete classification provisions before applying. No classification of Flie is inferred.","Research proposition reviewed by Fable against the saved texts, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-31ed54ca-9be3-4ba7-8c28-18054461fc01

- inputSha256: `88e701ab985c2233a6161f94293efd6b026bc66570a4c78c6092d549852ffc97`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-bd7c3ff4ff669ef829aa4e84 (context), eu-ai-act-regulation-2024-1689/p-44e2d2a9c1eaae77395a4073 (cited), eu-ai-act-regulation-2024-1689/p-85d199b9e2edcdf5c3417dc0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-31ed54ca-9be3-4ba7-8c28-18054461fc01","kind":"obligation","title":"AI Act new conformity assessment after substantial modification","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-44e2d2a9c1eaae77395a4073","quote":"AI-systemen met een hoog risico die reeds aan een conformiteitsbeoordelingsprocedure zijn onderworpen, ondergaan een nieuwe conformiteitsbeoordelingsprocedure telkens wanneer zij substantieel zijn gewijzigd, ongeacht of het gewijzigde systeem bedoeld is om verder te worden gedistribueerd of door de huidige gebruiksverantwoordelijke gebruikt blijft worden."}],"actor":{"text":"Actors responsible for conformity assessment of previously assessed high-risk AI systems.","evidenceIds":["e1"]},"action":{"text":"Perform a new conformity assessment whenever the system is substantially modified, including continued use by the current deployer.","evidenceIds":["e1"]},"conditions":[{"text":"Substantial modification; read with article 43(4) exception for predetermined learning changes.","evidenceIds":["e1"]}],"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions. No classification of Flie is inferred.","Research proposition reviewed by Fable against the saved texts, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-478e7d38-77f0-4a0e-badb-0e5c681c1467

- inputSha256: `c42fd12a22474408e263cb974247c3e79350cc0abb6d3bc073551ae7c213c131`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-416af52e06308e53e1842ea2 (context), eu-ai-act-regulation-2024-1689/p-a8fe715aecd682c2e244ff4c (cited), eu-ai-act-regulation-2024-1689/p-a541e76706b7ad19b0997f8e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-478e7d38-77f0-4a0e-badb-0e5c681c1467","kind":"exception","title":"AI Act right to lodge market surveillance complaint","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a8fe715aecd682c2e244ff4c","quote":"Onverminderd andere administratieve of gerechtelijke rechtsmiddelen kan elke natuurlijke of rechtspersoon die redenen heeft om van mening te zijn dat er inbreuk is gepleegd op de bepalingen van deze verordening, klachten indienen bij de relevante markttoezichtautoriteit."}],"actor":{"text":"Any natural or legal person with reason to believe the regulation has been infringed.","evidenceIds":["e1"]},"action":{"text":"May complain to the relevant market surveillance authority without prejudice to other remedies.","evidenceIds":["e1"]},"limitations":["Archived consolidated text of 27 July 2026. Verify article 113 staggered application dates, role, article 2 scope, article 6 classification, applicable annexes and amendments before any product rule; no high-risk classification inferred.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-ac1b2c4f-2892-4c80-a69b-38dc392ce8d1

- inputSha256: `680ab27bdd16c8e74de2efbe7e52dad5106149071b9b8e5a76fde29bc9665ea5`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-719d45e30cefe37736a8ab6f (context), eu-ai-act-regulation-2024-1689/p-258688cd1d4c680f9b26d004 (cited), eu-ai-act-regulation-2024-1689/p-47bee2b7107ca9cea49bfb56 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ac1b2c4f-2892-4c80-a69b-38dc392ce8d1","kind":"obligation","title":"AI Act source-code access only on reasoned request and cumulative conditions","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-258688cd1d4c680f9b26d004","quote":"Markttoezichtautoriteiten wordt toegang tot de broncode van het AI-systeem met een hoog risico verleend op een met redenen omkleed verzoek en uitsluitend als aan beide onderstaande voorwaarden wordt voldaan:"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-258688cd1d4c680f9b26d004","quote":"toegang tot de broncode is noodzakelijk om te beoordelen of een AI-systeem met een hoog risico overeenstemt met de voorschriften van afdeling 2 van hoofdstuk III, en"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-258688cd1d4c680f9b26d004","quote":"de test- of auditprocedures en verificaties op basis van de door de aanbieder verstrekte gegevens en documentatie zijn uitgeput of ontoereikend gebleken."}],"actor":{"text":"Providers and market surveillance authorities concerning high-risk AI systems.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Grant source-code access on a reasoned request only when both specified conditions are met.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Source-code access is necessary to assess compliance with Chapter III section 2.","evidenceIds":["e1","e2","e3"]},{"text":"Testing, auditing and verification based on supplied data and documentation have been exhausted or proved inadequate.","evidenceIds":["e1","e2","e3"]}],"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions. For the sectoral authority, consult the derogation in Article 74(3), second subparagraph. No classification of Flie is inferred.","Research proposition reviewed by Opus against the saved texts, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-cda1c713-e2f0-457f-b333-2b98739a5ce8

- inputSha256: `9178b8d3f3e1508bb027b06faed35ab226e8efa72dee03aca9891dbe9ff4371d`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-645dc9b9f9147859b5d851ce (context), eu-ai-act-regulation-2024-1689/p-941afc8082eb6949ba61e644 (cited), eu-ai-act-regulation-2024-1689/p-2e7ec8f1ec44edcda85acc97 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cda1c713-e2f0-457f-b333-2b98739a5ce8","kind":"obligation","title":"AI Act justification of alternative technical solutions","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-941afc8082eb6949ba61e644","quote":"Wanneer aanbieders van AI-systemen met een hoog risico of AI-modellen voor algemene doeleinden niet voldoen aan de in lid 1 bedoelde gemeenschappelijke specificaties, moeten zij naar behoren rechtvaardigen dat zij technische oplossingen hebben gekozen die voldoen aan de in afdeling 2 van dit hoofdstuk beschreven voorschriften of, in voorkomend geval, aan de verplichtingen van hoofdstuk V, afdelingen 2 en 3, in een mate die minstens gelijkwaardig daarmee is."}],"actor":{"text":"Providers of high-risk AI systems or general-purpose AI models.","evidenceIds":["e1"]},"action":{"text":"Duly justify technical solutions meeting the relevant requirements or obligations to at least an equivalent degree.","evidenceIds":["e1"]},"conditions":[{"text":"Where the provider does not comply with the applicable article 41(1) common specifications.","evidenceIds":["e1"]}],"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions. No classification of Flie is inferred.","Research proposition reviewed by Opus against the saved texts, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-dbff6e2b-2209-4bf8-ac8f-b88488a2e47c

- inputSha256: `9b3e5a705d7952433b25f5f660f41339b16782869e94dbce661127584f479509`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-07313550e030a766dcf15d21 (context), eu-ai-act-regulation-2024-1689/p-400d6326bb23b0f89df345c1 (cited), eu-ai-act-regulation-2024-1689/p-645dc9b9f9147859b5d851ce (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dbff6e2b-2209-4bf8-ac8f-b88488a2e47c","kind":"reference","title":"AI Act harmonised standards presumption of conformity","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-400d6326bb23b0f89df345c1","quote":"AI-systemen met een hoog risico of AI-modellen voor algemene doeleinden die in overeenstemming zijn met geharmoniseerde normen of delen daarvan, waarvan de referenties in het Publicatieblad van de Europese Unie zijn bekendgemaakt, overeenkomstig Verordening (EU) nr. 1025/2012, worden geacht in overeenstemming te zijn met de in afdeling 2 van dit hoofdstuk beschreven eisen, of, naargelang het geval, de in hoofdstuk V, afdelingen 2 en 3, van deze verordening beschreven verplichtingen, voor zover die eisen of verplichtingen door die normen worden gedekt."}],"actor":{"text":"High-risk AI systems and general-purpose AI models.","evidenceIds":["e1"]},"action":{"text":"Conformity to referenced harmonised standards gives a presumption of conformity only for covered requirements.","evidenceIds":["e1"]},"conditions":[{"text":"References published in the EU Official Journal pursuant to Regulation 1025/2012; scope limited to requirements or obligations covered by those standards.","evidenceIds":["e1"]}],"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions. No classification of Flie is inferred.","Research proposition reviewed by Opus against the saved texts, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127

- inputSha256: `6bf6d2cf883650366311fc95282641a2bd082fccf00087ee44909808f8cd3a88`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-a8fe715aecd682c2e244ff4c (context), eu-ai-act-regulation-2024-1689/p-a541e76706b7ad19b0997f8e (cited), eu-ai-act-regulation-2024-1689/p-4cc7f8aff8b9a906be978915 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127","kind":"obligation","title":"AI Act affected person's right to individual decision explanation","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a541e76706b7ad19b0997f8e","quote":"Elke getroffen persoon op wie een besluit van toepassing is dat door de gebruiksverantwoordelijke wordt genomen op basis van de output van een in bijlage III vermeld AI-systeem met een hoog risico, met uitzondering van systemen die in punt 2 van die bijlage zijn vermeld, en dat rechtsgevolgen heeft voor die persoon, of op deze op vergelijkbare wijze aanzienlijke invloed heeft die hij of zij als nadelige gevolgen voor zijn of haar gezondheid, veiligheid of grondrechten beschouwt, heeft het recht om van de gebruiksverantwoordelijke duidelijke, inhoudelijke uitleg te verkrijgen bij de rol van het AI-systeem in de besluitvormingsprocedure en de voornaamste elementen van het genomen besluit."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a541e76706b7ad19b0997f8e","quote":"Lid 1 is niet van toepassing op het gebruik van AI-systemen waarvoor uitzonderingen op of beperkingen van de verplichting krachtens dat lid voortvloeien uit het Unierecht of het nationale recht in naleving van het Unierecht."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a541e76706b7ad19b0997f8e","quote":"Dit artikel is enkel van toepassing voor zover het Unierecht niet anderszins in het in lid 1 bedoelde recht voorziet."}],"actor":{"text":"Affected person subject to a deployer decision within article 86; deployer supplies the explanation.","evidenceIds":["e1"]},"action":{"text":"Entitled to clear meaningful explanation of the AI system's role and the main elements of the decision.","evidenceIds":["e1"]},"conditions":[{"text":"Decision based on Annex III high-risk AI output, excluding point 2; legal effects or similarly significant influence perceived as adverse to health, safety or fundamental rights.","evidenceIds":["e1"]}],"exceptions":[{"text":"Exceptions or limitations under Union law or compatible national law.","evidenceIds":["e2"]},{"text":"Applies only to extent Union law does not otherwise provide this right.","evidenceIds":["e3"]}],"limitations":["Archived consolidated text of 27 July 2026; verify articles 2, 3, 6, 113, annexes, authentic amendments and role-specific applicability. No classification of Flie as a high-risk AI system is inferred.","Research proposition reviewed by Opus against the saved texts, not validated; empty claim lists are not proof that no additional conditions or exceptions exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-ai-act-regulation-2024-1689 p-719d45e30cefe37736a8ab6f (context by lk-01cd1c7d-f18b-4ee3-8327-3f3d71fd5116, lk-ac1b2c4f-2892-4c80-a69b-38dc392ce8d1)

```text
Artikel 74
Markttoezicht op en controle van AI-systemen op de markt van de Unie
1.
Verordening (EU) 2019/1020 is van toepassing op AI-systemen die onder deze verordening vallen. Ten behoeve van de doeltreffende handhaving van deze verordening geldt echter het volgende:
a)
verwijzingen naar een marktdeelnemer krachtens Verordening (EU) 2019/1020 worden begrepen als verwijzingen naar alle in artikel 2, lid 1, van deze verordening geïdentificeerde operators;
b)
verwijzingen naar een product krachtens Verordening (EU) 2019/1020 worden begrepen als verwijzingen naar alle AI-systemen die binnen het toepassingsgebied van deze verordening vallen.
2.
In het kader van hun rapportageverplichtingen krachtens artikel 34, lid 4, van Verordening (EU) 2019/1020 brengen de markttoezichtautoriteiten jaarlijks aan de Commissie en de bevoegde nationale mededingingsautoriteiten verslag uit over alle informatie die in het kader van markttoezichtactiviteiten is verkregen en die van belang kan zijn voor de toepassing van het Unierecht inzake mededingingsregels. Daarnaast brengen zij de Commissie jaarlijks verslag uit over het gebruik van verboden praktijken in de loop van dat jaar en over de maatregelen die genomen zijn.
3.
Voor AI-systemen met een hoog risico met betrekking tot producten waarop de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie van toepassing is, is voor de toepassing van deze verordening de markttoezichtautoriteit de autoriteit die verantwoordelijk is voor markttoezichtactiviteiten uit hoofde van die rechtshandelingen.
In afwijking van de eerste alinea kunnen de lidstaten in passende omstandigheden een andere relevante autoriteit aanwijzen om als markttoezichtautoriteit op te treden, mits zij zorgen voor coördinatie met de relevante sectorale markttoezichtautoriteiten die verantwoordelijk zijn voor de handhaving van de in bijlage I vermelde harmonisatiewetgeving van de Unie.
4.
De in de artikelen 79 tot en met 83 van deze verordening bedoelde procedures zijn niet van toepassing op AI-systemen die verband houden met producten waarop in de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie van toepassing is, indien de betrokken rechtshandelingen reeds voorzien in procedures die een gelijkwaardig niveau van bescherming waarborgen en hetzelfde doel hebben. In dergelijke gevallen zijn in plaats daarvan de betrokken sectorale procedures van toepassing.
5.
Onverminderd de bevoegdheden van markttoezichtautoriteiten krachtens artikel 14 van Verordening (EU) 2019/1020 kunnen markttoezichtautoriteiten met het oog op de doeltreffende handhaving van deze verordening de in artikel 14, lid 4, punten d) en j), van die verordening bedoelde bevoegdheden naargelang van het geval op afstand uitoefenen.
6.
Voor AI-systemen met een hoog risico die in de handel worden gebracht, in gebruik worden gesteld of worden gebruikt door financiële instellingen die onder het Unierecht inzake financiële diensten vallen, is de markttoezichtautoriteit voor de toepassing van deze verordening de relevante nationale autoriteit die verantwoordelijk is voor het financiële toezicht op die instellingen krachtens die wetgeving, voor zover het in de handel brengen, in gebruik stellen of gebruik van het AI-systeem rechtstreeks verband houdt met de verlening van die financiële diensten.
7.
```

### eu-ai-act-regulation-2024-1689 p-258688cd1d4c680f9b26d004 (cited by lk-01cd1c7d-f18b-4ee3-8327-3f3d71fd5116, lk-ac1b2c4f-2892-4c80-a69b-38dc392ce8d1)

```text
In afwijking van lid 6 kan in gerechtvaardigde omstandigheden en op voorwaarde dat er coördinatie wordt gewaarborgd, een andere relevante autoriteit door de lidstaat als markttoezichtautoriteit worden aangewezen voor de toepassing van deze verordening.
Nationale markttoezichtautoriteiten die toezicht houden op gereglementeerde kredietinstellingen die onder Richtlijn 2013/36/EU vallen en die deelnemen aan het bij Verordening (EU) nr. 1024/2013 ingestelde gemeenschappelijk toezichtsmechanisme, moeten onverwijld bij de Europese Centrale Bank alle informatie melden die zij bij hun markttoezichtactiviteiten hebben verkregen en die potentieel van belang kan zijn voor de in die verordening nader bepaalde prudentiële-toezichtstaken van de Europese Centrale Bank.
8.
Voor AI-systemen met een hoog risico die zijn vermeld in punt 1 van bijlage III, bij deze verordening, voor zover die systemen worden gebruikt voor rechtshandhavingsdoeleinden, grenstoezicht en rechtsbedeling en democratie, en voor AI-systemen met een hoog risico die zijn vermeld in de punten 6, 7 en 8 van bijlage III, bij deze verordening wijzen de lidstaten als markttoezichtautoriteiten voor de toepassing van deze verordening hetzij de bevoegde toezichthoudende autoriteiten voor gegevensbescherming krachtens Verordening (EU) 2016/679 of Richtlijn (EU) 2016/680 aan, hetzij een andere autoriteit die is aangewezen onder dezelfde voorwaarden van de artikelen 41 tot en met 44 van Richtlijn (EU) 2016/680. De markttoezichtactiviteiten mogen geenszins afbreuk doen aan de onafhankelijkheid van gerechtelijke instanties of anderszins afbreuk doen aan hun activiteiten wanneer zij optreden in hun gerechtelijke hoedanigheid.
9.
Indien instellingen, organen of instanties van de Unie binnen het toepassingsgebied van deze verordening vallen, treedt de Europese Toezichthouder voor gegevensbescherming als hun markttoezichtautoriteit op, behalve ten aanzien van het Hof van Justitie van de Europese Unie in zijn gerechtelijke hoedanigheid.
10.
De lidstaten faciliteren de coördinatie tussen krachtens deze verordening aangewezen markttoezichtautoriteiten en andere relevante nationale autoriteiten of instanties die toezicht houden op de toepassing van de in bijlage I vermelde harmonisatiewetgeving van de Unie of andere Unieregels, die mogelijk relevant kunnen zijn voor de in bijlage III vermelde AI-systemen met een hoog risico.
11.
Markttoezichtautoriteiten en de Commissie kunnen gezamenlijke activiteiten, waaronder gezamenlijke onderzoeken, voorstellen die door markttoezichtautoriteiten alleen of gezamenlijk met de Commissie moeten worden uitgevoerd, met als doel de naleving te bevorderen, niet-naleving vast te stellen, bewustmaking of richtsnoeren met betrekking tot deze verordening te verstrekken over specifieke categorieën AI-systemen met een hoog risico die in twee of meer lidstaten een ernstig risico blijken te vormen, overeenkomstig artikel 9 van Verordening (EU) 2019/1020. Het AI-bureau draagt zorg voor coördinerende ondersteuning van gezamenlijke onderzoeken.
12.
Onverminderd de bevoegdheden krachtens Verordening (EU) 2019/1020, en voor zover relevant en beperkt tot wat nodig is om hun taken uit te voeren, verlenen aanbieders de markttoezichtautoriteiten volledige toegang tot de documentatie en tot de datasets voor het trainen, valideren en testen die worden gebruikt voor de ontwikkeling van AI-systemen met een hoog risico, onder meer, in voorkomend geval en met inachtneming van beveiligingswaarborgen, via applicatieprogramma-interfaces („API’s”) of andere relevante technische middelen en instrumenten die toegang op afstand mogelijk maken.
13.
Markttoezichtautoriteiten wordt toegang tot de broncode van het AI-systeem met een hoog risico verleend op een met redenen omkleed verzoek en uitsluitend als aan beide onderstaande voorwaarden wordt voldaan:
a)
toegang tot de broncode is noodzakelijk om te beoordelen of een AI-systeem met een hoog risico overeenstemt met de voorschriften van afdeling 2 van hoofdstuk III, en
b)
de test- of auditprocedures en verificaties op basis van de door de aanbieder verstrekte gegevens en documentatie zijn uitgeput of ontoereikend gebleken.
14.
De door de markttoezichtautoriteiten verkregen informatie of documentatie worden verwerkt overeenkomstig de in artikel 78 vastgelegde vertrouwelijkheidsverplichtingen.
```

### eu-ai-act-regulation-2024-1689 p-47bee2b7107ca9cea49bfb56 (context by lk-01cd1c7d-f18b-4ee3-8327-3f3d71fd5116, lk-ac1b2c4f-2892-4c80-a69b-38dc392ce8d1)

```text
Artikel 75
▼M1
Markttoezicht en controle van AI-systemen en wederzijdse bijstand
1.
Het AI-bureau is exclusief bevoegd voor het toezicht op en de handhaving van de verplichtingen uit hoofde van deze verordening met betrekking tot de volgende AI-systemen:
a)
AI-systemen die gebaseerd zijn op AI-modellen voor algemene doeleinden wanneer het model en het systeem door dezelfde aanbieder zijn ontwikkeld, of door aanbieders die deel uitmaken van dezelfde onderneming als die aanbieder, met uitzondering van:
i)
AI-systemen die verband houden met producten die onder de in bijlage I vermelde harmonisatiewetgeving van de Unie vallen;
ii)
AI-systemen zoals bedoeld in bijlage III, punt 2;
iii)
AI-systemen die worden aangeboden door rechtshandhavingsinstanties, grensbeheerautoriteiten en financiële instellingen, voor zover die AI-systemen onder artikel 74, lid 6, vallen; en
iv)
AI-systemen zoals bedoeld in bijlage III, punt 8, wat betreft de rechtsbedeling;
b)
AI-systemen die een overeenkomstig Verordening (EU) 2022/2065 aangewezen zeer groot onlineplatform of zeer grote onlinezoekmachine vormen of daarin zijn geïntegreerd.
De exclusieve bevoegdheid zoals bedoeld in de eerste alinea is van toepassing op de aanbieders van die systemen. Zij is alleen op de gebruiksverantwoordelijken van die systemen van toepassing wanneer zij ook de aanbieder zijn of deel uitmaken van dezelfde onderneming als de aanbieder.
▼M1
1 bis.
```

### eu-ai-act-regulation-2024-1689 p-645dc9b9f9147859b5d851ce (context by lk-0c26251e-7ec6-4d8b-85b9-7ecfef01be70, lk-cda1c713-e2f0-457f-b333-2b98739a5ce8, lk-dbff6e2b-2209-4bf8-ac8f-b88488a2e47c)

```text
Artikel 41
Gemeenschappelijke specificaties
1.
De Commissie kan uitvoeringshandelingen vaststellen tot vaststelling van gemeenschappelijke specificaties voor de eisen van afdeling 2 van dit hoofdstuk of, in voorkomend geval, voor de verplichtingen van hoofdstuk V, afdelingen 2 en 3, indien aan de volgende voorwaarden is voldaan:
a)
de Commissie heeft op grond van artikel 10, lid 1, van Verordening (EU) nr. 1025/2012 een of meer Europese normalisatieorganisaties verzocht een geharmoniseerde norm op te stellen voor de in afdeling 2 van dit hoofdstuk beschreven eisen, of, in voorkomend geval, voor de verplichtingen van hoofdstuk V, afdelingen 2 en 3, en:
i)
het verzoek is door geen enkele van de Europese normalisatieorganisaties aanvaard, of
ii)
de geharmoniseerde normen waarop dat verzoek betrekking heeft, worden niet binnen de overeenkomstig artikel 10, lid 1, van Verordening (EU) nr. 1025/2012 vastgestelde termijn geleverd, of
iii)
in de relevante geharmoniseerde normen wordt onvoldoende rekening gehouden met problemen op het gebied van de grondrechten, of
iv)
de geharmoniseerde normen voldoen niet aan het verzoek, en
b)
er is geen referentie van geharmoniseerde normen overeenkomstig Verordening (EU) nr. 1025/2012 bekendgemaakt in het Publicatieblad van de Europese Unie voor de eisen van afdeling 2 van dit hoofdstuk of, in voorkomend geval, voor de verplichtingen van hoofdstuk V, afdelingen 2 en 3, en een dergelijke referentie zal naar verwachting niet binnen een redelijke termijn worden bekendgemaakt.
Bij het opstellen van de gemeenschappelijke specificaties raadpleegt de Commissie het in artikel 67 bedoelde adviesforum.
De in de eerste alinea van dit lid bedoelde uitvoeringshandelingen worden vastgesteld volgens de in artikel 98, lid 2, bedoelde onderzoeksprocedure.
2.
Alvorens een ontwerpuitvoeringshandeling op te stellen, stelt de Commissie het in artikel 22 van Verordening (EU) nr. 1025/2012 bedoelde comité ervan in kennis dat zij van oordeel is dat aan de voorwaarden van lid 1 van dit artikel is voldaan.
```

### eu-ai-act-regulation-2024-1689 p-941afc8082eb6949ba61e644 (cited by lk-0c26251e-7ec6-4d8b-85b9-7ecfef01be70, lk-cda1c713-e2f0-457f-b333-2b98739a5ce8)

```text
3.
AI-systemen met een hoog risico of AI-modellen voor algemene doeleinden die in overeenstemming zijn met de in lid 1 bedoelde gemeenschappelijke specificaties of delen daarvan worden geacht in overeenstemming te zijn met de in afdeling 2 van dit hoofdstuk beschreven voorschriften, of, in voorkomend geval, met de verplichtingen van hoofdstuk V, afdelingen 2 en 3, voor zover die voorschriften of die verplichtingen door die gemeenschappelijke specificaties worden bestreken.
4.
Wanneer een Europese normalisatieorganisatie een geharmoniseerde norm vaststelt en deze aan de Commissie voorstelt met het oog op de bekendmaking van de referentie ervan in het Publicatieblad van de Europese Unie, beoordeelt de Commissie de geharmoniseerde norm overeenkomstig Verordening (EU) nr. 1025/2012. Wanneer de referentie van een geharmoniseerde norm in het Publicatieblad van de Europese Unie wordt bekendgemaakt, trekt de Commissie de in lid 1 bedoelde uitvoeringshandelingen of delen daarvan die dezelfde in afdeling 2 van dit hoofdstuk vermelde eisen of, in voorkomend geval, dezelfde verplichtingen van hoofdstuk V, afdelingen 2 en 3, dekken, in.
5.
Wanneer aanbieders van AI-systemen met een hoog risico of AI-modellen voor algemene doeleinden niet voldoen aan de in lid 1 bedoelde gemeenschappelijke specificaties, moeten zij naar behoren rechtvaardigen dat zij technische oplossingen hebben gekozen die voldoen aan de in afdeling 2 van dit hoofdstuk beschreven voorschriften of, in voorkomend geval, aan de verplichtingen van hoofdstuk V, afdelingen 2 en 3, in een mate die minstens gelijkwaardig daarmee is.
6.
Wanneer een lidstaat van oordeel is dat een gemeenschappelijke specificatie niet volledig aan de eisen van afdeling 2 van dit hoofdstuk of, in voorkomend geval, de verplichtingen van hoofdstuk V, afdelingen 2 en 3, voldoet, stelt deze lidstaat de Commissie daarvan in kennis met een gedetailleerde toelichting. De Commissie beoordeelt die informatie en wijzigt de uitvoeringshandeling tot vaststelling van de betrokken gemeenschappelijke specificatie zo nodig.
```

### eu-ai-act-regulation-2024-1689 p-2e7ec8f1ec44edcda85acc97 (context by lk-0c26251e-7ec6-4d8b-85b9-7ecfef01be70, lk-cda1c713-e2f0-457f-b333-2b98739a5ce8)

```text
Artikel 42
Vermoeden van conformiteit met bepaalde eisen
1.
AI-systemen met een hoog risico die zijn getraind en getest op data die overeenkomen met de specifieke geografische, gedragsgerelateerde, contextuele of functionele omgeving waarin zij zullen worden gebruikt, geacht te voldoen de in artikel 10, lid 4, beschreven relevante eisen.
2.
AI-systemen met een hoog risico die zijn gecertificeerd of waarvoor een conformiteitsverklaring is verstrekt volgens een cyberbeveiligingsregeling krachtens Verordening (EU) 2019/881 en waarvan de referenties in het Publicatieblad van de Europese Unie zijn bekendgemaakt, worden geacht te voldoen aan de in artikel 15 van deze verordening beschreven cyberbeveiligingseisen, voor zover die eisen door het cyberbeveiligingscertificaat of de conformiteitsverklaring of delen daarvan worden bestreken.
▼M1
3.
Wanneer AI-systemen met een hoog risico binnen het toepassingsgebied van Verordening (EU) 2024/2847 vallen en aan de voorwaarden van artikel 12, lid 1, van die verordening is voldaan, worden zij geacht te voldoen aan de cyberbeveiligingsvereisten van artikel 15 van deze verordening.
▼B
```

### eu-ai-act-regulation-2024-1689 p-bd7c3ff4ff669ef829aa4e84 (context by lk-1ea156e9-1177-4a46-8f83-188ee5d44b39, lk-31ed54ca-9be3-4ba7-8c28-18054461fc01)

```text
Artikel 43
Conformiteitsbeoordeling
1.
Voor in punt 1 van bijlage III opgesomde AI-systemen met een hoog risico kiest de aanbieder, wanneer de aanbieder bij het aantonen van de overeenstemming met de in afdeling 2 beschreven voorschriften van een AI-systeem met een hoog risico geharmoniseerde normen als bedoeld in artikel 40 of in voorkomend geval gemeenschappelijke specificaties als bedoeld in artikel 41 heeft toegepast, een van de volgende conformiteitsbeoordelingsprocedures op basis van:
a)
de in bijlage VI bedoelde interne controle, of
b)
de beoordeling van het systeem voor kwaliteitsbeheer en de beoordeling van de technische documentatie, met betrokkenheid van een aangemelde instantie, als bedoeld in bijlage VII.
Bij het aantonen van de overeenstemming met de in afdeling 2 beschreven voorschriften van een AI-systeem met een hoog risico volgt de aanbieder de conformiteitsbeoordelingsprocedure van bijlage VII indien:
a)
er geen geharmoniseerde normen als bedoeld in artikel 40 bestaan en er geen gemeenschappelijke specificaties als bedoeld in artikel 41 voorhanden zijn;
b)
de aanbieder de geharmoniseerde norm niet of slechts gedeeltelijk heeft toegepast;
c)
de in punt a) bedoelde gemeenschappelijke specificaties bestaan, maar de aanbieder deze niet heeft toegepast;
d)
een of meer van de in punt a) bedoelde geharmoniseerde normen met beperkingen zijn bekendgemaakt, en alleen met betrekking tot het deel van de norm waarvoor de beperkingen gelden.
Ten behoeve van de in bijlage VII bedoelde conformiteitsbeoordelingsprocedure kan de aanbieder om het even welke aangemelde instantie kiezen. Wanneer het AI-systeem met een hoog risico echter is bedoeld om door rechtshandhavingsinstanties, immigratie- of asielautoriteiten of door instellingen, organen of instanties van de Unie in gebruik te worden gesteld, treedt de markttoezichtautoriteit als bedoeld in artikel 74, lid 8 of lid 9, naargelang van toepassing, als aangemelde instantie op.
2.
Voor AI-systemen met een hoog risico als bedoeld in de punten 2 tot en met 8 van bijlage III volgen aanbieders de in bijlage VI bedoelde conformiteitsbeoordelingsprocedure op basis van interne controle, waarvoor de betrokkenheid van een aangemelde instantie niet nodig is.
```

### eu-ai-act-regulation-2024-1689 p-44e2d2a9c1eaae77395a4073 (cited by lk-1ea156e9-1177-4a46-8f83-188ee5d44b39, lk-31ed54ca-9be3-4ba7-8c28-18054461fc01)

```text
▼M1
3.
Voor AI-systemen met een hoog risico die onder de in bijlage I, afdeling A, vermelde harmonisatiewetgeving van de Unie vallen, volgt de aanbieder van het systeem de relevante conformiteitsbeoordelingsprocedure zoals vereist volgens de relevante harmonisatiewetgeving van de Unie. De in afdeling 2 van dit hoofdstuk vastgestelde voorschriften zijn van toepassing op die AI-systemen met een hoog risico en maken deel uit van die beoordeling. Een beoordeling van het in artikel 17 bedoelde kwaliteitsbeheersysteem wordt eveneens uitgevoerd, en de punten 3, 4.3, 4.4 en 4.5, punt 4.6, vijfde alinea, en punt 5 van bijlage VII zijn van toepassing.
Ten behoeve van die conformiteitsbeoordeling hebben aangemelde instanties die uit hoofde van de in bijlage I, afdeling A, vermelde harmonisatiewetgeving van de Unie zijn aangemeld, de bevoegdheid om de conformiteit van de AI-systemen met een hoog risico te beoordelen aan de hand van de in afdeling 2 van dit hoofdstuk vastgestelde voorschriften, mits de overeenstemming van die aangemelde instanties met de in artikel 31, leden 4, 5, 10 en 11, vastgestelde voorschriften is beoordeeld in de context van de aanmeldingsprocedure volgens de relevante harmonisatiewetgeving van de Unie, hetgeen blijkt uit de beoordeling als onderdeel van de bestaande aanmelding. Onverminderd artikel 28 dienen dergelijke aangemelde instanties die uit hoofde van de in bijlage I, afdeling A, vermelde harmonisatiewetgeving van de Unie zijn aangemeld, uiterlijk op 28 januari 2028 overeenkomstig afdeling 4 van dit hoofdstuk een aanvraag om aanmelding in.
Wanneer de in bijlage I, afdeling A, vermelde harmonisatiewetgeving van de Unie de productfabrikant de mogelijkheid biedt zich te baseren op een conformiteitsbeoordeling waarbij geen derde partij betrokken is, mits die fabrikant geharmoniseerde normen heeft toegepast om de naleving van alle relevante voorschriften te waarborgen, kan die fabrikant alleen van die mogelijkheid gebruikmaken als hij ook geharmoniseerde normen of, in voorkomend geval, gemeenschappelijke specificaties als bedoeld in artikel 41 heeft toegepast voor alle in afdeling 2 van dit hoofdstuk vastgestelde voorschriften. De classificatie van een product als AI-systeem met een hoog risico overeenkomstig artikel 6, lid 1, heeft geen invloed op de keuze van de conformiteitsbeoordelingsprocedure die ter beschikking wordt gesteld aan fabrikanten van producten die vallen onder in bijlage I, afdeling A, vermelde harmonisatiewetgeving van de Unie, met inbegrip van, in voorkomend geval, de mogelijkheid om gebruik te maken van geharmoniseerde normen. De fabrikanten van dergelijke producten zijn niet verplicht te kiezen voor een conformiteitsbeoordelingsprocedure die een conformiteitsbeoordeling door derden omvat uitsluitend omdat het product een AI-systeem met een hoog risico als veiligheidscomponent bevat, als dit niet vereist is door de in bijlage I, afdeling A, vermelde harmonisatiewetgeving van de Unie.
Voor AI-systemen met een hoog risico die zowel onder de in bijlage I, afdeling A, vermelde harmonisatiewetgeving van de Unie vallen, als onder één van de in bijlage III genoemde categorieën, volgt de aanbieder van dat systeem de relevante conformiteitsbeoordelingsprocedure zoals vereist uit hoofde van de relevante in bijlage I, afdeling A, vermelde harmonisatiewetgeving van de Unie.
▼B
4.
AI-systemen met een hoog risico die reeds aan een conformiteitsbeoordelingsprocedure zijn onderworpen, ondergaan een nieuwe conformiteitsbeoordelingsprocedure telkens wanneer zij substantieel zijn gewijzigd, ongeacht of het gewijzigde systeem bedoeld is om verder te worden gedistribueerd of door de huidige gebruiksverantwoordelijke gebruikt blijft worden.
Voor AI-systemen met een hoog risico die doorgaan met leren na in de handel te zijn gebracht of in gebruik te zijn gesteld, vormen veranderingen van het AI-systeem met een hoog risico en de prestaties ervan die op het moment van de eerste conformiteitsbeoordeling vooraf door de aanbieder zijn bepaald en deel uitmaken van de informatie in de in punt 2, f), van bijlage IV bedoelde technische documentatie, geen substantiële wijziging.
5.
De Commissie is bevoegd overeenkomstig artikel 97 gedelegeerde handelingen vast te stellen om bijlagen VI en VII te wijzigen teneinde hen te actualiseren in het licht van technologische vooruitgang.
6.
De Commissie is bevoegd overeenkomstig artikel 97 gedelegeerde handelingen vast te stellen om de leden 1 en 2 te wijzigen, teneinde AI-systemen met een hoog risico als bedoeld in de punten 2 tot en met 8 van bijlage III te onderwerpen aan de conformiteitsbeoordelingsprocedure als bedoeld in bijlage VII of delen daarvan. De Commissie stelt zulke gedelegeerde handelingen vast rekening houdend met de doeltreffendheid van de conformiteitsbeoordelingsprocedure op basis van interne controle als bedoeld in bijlage VI bij het voorkomen of minimaliseren van de risico’s voor de gezondheid en veiligheid en de bescherming van grondrechten die zulke systemen inhouden alsook met de beschikbaarheid van voldoende capaciteit en personeel onder aangemelde instanties.
```

### eu-ai-act-regulation-2024-1689 p-85d199b9e2edcdf5c3417dc0 (context by lk-1ea156e9-1177-4a46-8f83-188ee5d44b39, lk-31ed54ca-9be3-4ba7-8c28-18054461fc01)

```text
Artikel 44
Certificaten
1.
Door aangemelde instanties overeenkomstig bijlage VII afgegeven certificaten worden opgesteld in een taal die de desbetreffende autoriteiten in de lidstaat waar de aangemelde instantie is gevestigd, gemakkelijk kunnen begrijpen.
2.
Certificaten zijn geldig gedurende de daarin aangegeven periode, die niet meer dan vijf jaar mag bedragen voor AI-systemen die onder bijlage I vallen, en niet meer dan vier jaar voor AI-systemen die onder bijlage III vallen. Op verzoek van de aanbieder kan de geldigheidsduur van een certificaat op grond van een herbeoordeling volgens de toepasselijke conformiteitsbeoordelingsprocedures worden verlengd met bijkomende perioden, die elk niet meer dan vijf jaar mogen bedragen voor AI-systemen die onder bijlage I vallen en niet meer dan vier jaar voor AI-systemen die onder bijlage III vallen. Aanvullingen op een certificaat blijven geldig zolang het certificaat dat zij aanvullen geldig blijft.
3.
Indien een aangemelde instantie vaststelt dat een AI-systeem niet meer aan de in afdeling 2 beschreven voorschriften voldoet, gaat zij, rekening houdend met het evenredigheidsbeginsel, over tot schorsing of intrekking van het afgegeven certificaat of legt zij beperkingen op, tenzij de aanbieder van het systeem, met het oog op de naleving van deze voorschriften, binnen een door de aangemelde instantie vastgestelde passende termijn adequate corrigerende actie onderneemt. De aangemelde instantie geeft de redenen voor haar besluit op.
Er wordt voorzien in een beroepsprocedure tegen besluiten van de aangemelde instanties, ook inzake afgegeven conformiteitscertificaten.
```

### eu-ai-act-regulation-2024-1689 p-015b2cae79a8fbfe893a95e1 (context by lk-227ffbc3-155c-4c02-85b3-b59f379d044a)

```text
60)
„deepfake”: door AI gegenereerd of gemanipuleerd beeld-, audio- of videomateriaal dat een gelijkenis vertoont met bestaande personen, voorwerpen, plaatsen, entiteiten of gebeurtenissen, en door een persoon ten onrechte voor authentiek of waarheidsgetrouw zou worden aangezien;
61)
„wijdverbreide inbreuk”: alle handelingen of omissies die in strijd zijn met het Unierecht ter bescherming van de belangen van natuurlijke personen, waarbij:
a)
schade is veroorzaakt of waarschijnlijk zal worden veroorzaakt aan de collectieve belangen van natuurlijke personen met verblijfplaats in ten minste twee andere lidstaten dan de lidstaat waar:
i)
de handeling of omissie haar oorsprong vond of plaatshad;
ii)
de betrokken aanbieder of, waar van toepassing, diens gemachtigde zich bevindt of is gevestigd, of
iii)
de gebruiksverantwoordelijke is gevestigd, indien de inbreuk door de gebruiksverantwoordelijke is gepleegd;
b)
schade is veroorzaakt, wordt veroorzaakt of waarschijnlijk zal worden veroorzaakt aan de collectieve belangen van natuurlijke personen, en die gemeenschappelijke kenmerken hebben, waaronder dezelfde onrechtmatige praktijk of een inbreuk op hetzelfde belang, en die zich gelijktijdig voordoen en door dezelfde operator worden begaan in ten minste drie lidstaten;
62)
„kritieke infrastructuur”: kritieke infrastructuur zoals gedefinieerd in artikel 2, punt 4, van Richtlijn (EU) 2022/2557;
63)
„AI-model voor algemene doeleinden”: een AI-model, ook wanneer het is getraind met een grote hoeveelheid data met behulp van self-supervision op grote schaal, dat een aanzienlijk algemeen karakter vertoont en in staat is op competente wijze een breed scala aan verschillende taken uit te voeren, ongeacht de wijze waarop het model in de handel wordt gebracht, en dat kan worden geïntegreerd in een verscheidenheid aan systemen verder in de AI-waardeketen of toepassingen verder in de AI-waardeketen, met uitzondering van AI-modellen die worden gebruikt voor onderzoek, ontwikkeling of prototypingactiviteiten alvorens zij in de handel worden gebracht;
64)
„capaciteiten met een grote impact”: capaciteiten die overeenkomen met of groter zijn dan de capaciteiten die worden opgetekend bij de meest geavanceerde AI-modellen voor algemene doeleinden;
```

### eu-ai-act-regulation-2024-1689 p-cca9b2cd66b1202351ab0de7 (cited by lk-227ffbc3-155c-4c02-85b3-b59f379d044a)

```text
65)
„systeemrisico”: een risico dat specifiek is voor de capaciteiten met een grote impact van AI-modellen voor algemene doeleinden, die aanzienlijke gevolgen hebben voor de markt van de Unie vanwege hun bereik, of vanwege feitelijke of redelijkerwijs te voorziene negatieve gevolgen voor de gezondheid, de veiligheid, de openbare veiligheid, de grondrechten of de samenleving als geheel, en dat op grote schaal in de hele waardeketen kan worden verspreid;
66)
„AI-systeem voor algemene doeleinden”: een AI-systeem dat is gebaseerd op een AI-model voor algemene doeleinden en dat verschillende doeleinden kan dienen, zowel voor direct gebruik als voor integratie in andere AI-systemen;
67)
zwevendekommabewerking of „floating-point operation (FLOP)”: elke wiskundige bewerking of toewijzing met zwevendekommagetallen, die een subset vormen van de reële getallen die gewoonlijk op computers worden gerepresenteerd door een geheel getal met een vaste precisie, geschaald door een gehele exponent van een vaste basis;
68)
„aanbieder verder in de AI-waardeketen”: een aanbieder van een AI-systeem, met inbegrip van een AI-systeem voor algemene doeleinden, waarin een AI-model is geïntegreerd, ongeacht of het AI-model door hemzelf wordt verstrekt en verticaal geïntegreerd is of door een andere entiteit wordt aangeboden op basis van contractuele betrekkingen.
▼M1
```

### eu-ai-act-regulation-2024-1689 p-9f7362368c322e877dbee96a (context by lk-227ffbc3-155c-4c02-85b3-b59f379d044a)

```text
Artikel 4
AI-geletterdheid
1.
Aanbieders en gebruiksverantwoordelijken van AI-systemen nemen maatregelen om de ontwikkeling van AI-geletterdheid van hun personeel en andere personen die namens hen AI-systemen exploiteren en gebruiken, te ondersteunen, en houden daarbij rekening met hun technische kennis, ervaring, onderwijs en opleiding en de context waarin de AI-systemen zullen worden gebruikt, evenals met de personen of groepen personen ten aanzien van wie de AI-systemen zullen worden gebruikt. Deze verplichting houdt niet in dat aanbieders of gebruiksverantwoordelijken een bepaald niveau van AI-geletterdheid moeten waarborgen voor personen.
2.
De Commissie en de lidstaten ondersteunen en faciliteren de inspanningen van aanbieders en gebruiksverantwoordelijken van AI-systemen, met name kmo’s, bij het nakomen van hun verplichting uit hoofde van lid 1 van dit artikel. Daartoe publiceert de Commissie op het in artikel 62, lid 3, punt b), bedoelde centraal informatieplatform praktische voorbeelden van hoe die verplichting na te leven.
3.
De AI-board stelt, rekening houdend met Europese competentiekaders, aanbevelingen vast om de Commissie en de lidstaten te ondersteunen bij de bevordering van de krachtens lid 1 vereiste AI-geletterdheid, onder meer door gemeenschappelijke doelstellingen vast te stellen.
▼M1
```

### eu-ai-act-regulation-2024-1689 p-416af52e06308e53e1842ea2 (context by lk-478e7d38-77f0-4a0e-badb-0e5c681c1467)

```text
Artikel 84
Ondersteunende AI-teststructuren van de Unie
1.
De Commissie wijst een of meer ondersteunende AI-teststructuren van de Unie aan om op het gebied van AI de in artikel 21, lid 6, van Verordening (EU) 2019/1020 vermelde taken uit te voeren.
2.
Onverminderd de in lid 1 bedoelde taken, verstrekken de ondersteunende AI-teststructuren van de Unie ook onafhankelijk technisch of wetenschappelijk advies op verzoek van de AI-board, de Commissie of markttoezichtautoriteiten.
AFDELING 4
Rechtsmiddelen
```

### eu-ai-act-regulation-2024-1689 p-a8fe715aecd682c2e244ff4c (cited by lk-478e7d38-77f0-4a0e-badb-0e5c681c1467, lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127)

```text
Artikel 85
Recht om een klacht in te dienen bij een markttoezichtautoriteit
Onverminderd andere administratieve of gerechtelijke rechtsmiddelen kan elke natuurlijke of rechtspersoon die redenen heeft om van mening te zijn dat er inbreuk is gepleegd op de bepalingen van deze verordening, klachten indienen bij de relevante markttoezichtautoriteit.
Overeenkomstig Verordening (EU) 2019/1020 worden dergelijke klachten in aanmerking genomen ter uitvoering van markttoezichtactiviteiten en worden zij behandeld in overeenstemming met de specifieke procedures die de markttoezichtautoriteiten daartoe hebben vastgesteld.
```

### eu-ai-act-regulation-2024-1689 p-a541e76706b7ad19b0997f8e (cited by lk-478e7d38-77f0-4a0e-badb-0e5c681c1467, lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127)

```text
Artikel 86
Recht op uitleg bij individuele besluitvorming
1.
Elke getroffen persoon op wie een besluit van toepassing is dat door de gebruiksverantwoordelijke wordt genomen op basis van de output van een in bijlage III vermeld AI-systeem met een hoog risico, met uitzondering van systemen die in punt 2 van die bijlage zijn vermeld, en dat rechtsgevolgen heeft voor die persoon, of op deze op vergelijkbare wijze aanzienlijke invloed heeft die hij of zij als nadelige gevolgen voor zijn of haar gezondheid, veiligheid of grondrechten beschouwt, heeft het recht om van de gebruiksverantwoordelijke duidelijke, inhoudelijke uitleg te verkrijgen bij de rol van het AI-systeem in de besluitvormingsprocedure en de voornaamste elementen van het genomen besluit.
2.
Lid 1 is niet van toepassing op het gebruik van AI-systemen waarvoor uitzonderingen op of beperkingen van de verplichting krachtens dat lid voortvloeien uit het Unierecht of het nationale recht in naleving van het Unierecht.
3.
Dit artikel is enkel van toepassing voor zover het Unierecht niet anderszins in het in lid 1 bedoelde recht voorziet.
```

### eu-ai-act-regulation-2024-1689 p-07313550e030a766dcf15d21 (context by lk-dbff6e2b-2209-4bf8-ac8f-b88488a2e47c)

```text
Artikel 39
Conformiteitsbeoordelingsinstanties van derde landen
Conformiteitsbeoordelingsinstanties die zijn opgericht naar het recht van een derde land waarmee de Unie een overeenkomst heeft gesloten, kunnen worden gemachtigd de activiteiten van aangemelde instanties krachtens deze verordening te verrichten, mits zij aan de in artikel 31 vastgelegde voorschriften voldoen of een gelijkwaardig nalevingsniveau waarborgen.
AFDELING 5
Normen, conformiteitsbeoordeling, certificaten, registratie
```

### eu-ai-act-regulation-2024-1689 p-400d6326bb23b0f89df345c1 (cited by lk-dbff6e2b-2209-4bf8-ac8f-b88488a2e47c)

```text
Artikel 40
Geharmoniseerde normen en normalisatieproducten
1.
AI-systemen met een hoog risico of AI-modellen voor algemene doeleinden die in overeenstemming zijn met geharmoniseerde normen of delen daarvan, waarvan de referenties in het Publicatieblad van de Europese Unie zijn bekendgemaakt, overeenkomstig Verordening (EU) nr. 1025/2012, worden geacht in overeenstemming te zijn met de in afdeling 2 van dit hoofdstuk beschreven eisen, of, naargelang het geval, de in hoofdstuk V, afdelingen 2 en 3, van deze verordening beschreven verplichtingen, voor zover die eisen of verplichtingen door die normen worden gedekt.
2.
Overeenkomstig artikel 10 van Verordening (EU) nr. 1025/2012 dient de Commissie zonder onnodige vertraging normalisatieverzoeken in die betrekking hebben op alle eisen van afdeling 2 van dit hoofdstuk en, in voorkomend geval, normalisatieverzoeken die betrekking hebben op verplichtingen van hoofdstuk V, afdelingen 2 en 3, van deze verordening. In het normalisatieverzoek wordt ook gevraagd om producten met betrekking tot rapporterings- en documentatieprocessen om de prestaties van hulpbronnen van AI-systemen te verbeteren, zoals het verminderen van het energieverbruik en het verbruik van andere hulpbronnen van AI-systemen met een hoog risico tijdens de levenscyclus ervan, en met betrekking tot de energie-efficiënte ontwikkeling van AI-modellen voor algemene doeleinden. Bij het opstellen van een normalisatieverzoek raadpleegt de Commissie de AI-board en de relevante belanghebbenden, met inbegrip van het adviesforum.
Bij het richten van een normalisatieverzoek aan Europese normalisatie-instellingen specificeert de Commissie dat normen duidelijk en consistent moeten zijn, met inbegrip van de normen die in de verschillende sectoren ontwikkeld zijn voor producten die onder de in bijlage I vermelde bestaande harmonisatiewetgeving van de Unie vallen, en tot doel hebben ervoor te zorgen dat AI-systemen met een hoog risico of AI-modellen voor algemene doeleinden die in de Unie in de handel worden gebracht of in gebruik worden gesteld, voldoen aan de relevante eisen of verplichtingen van deze verordening.
De Commissie verzoekt de Europese normalisatieorganisaties aan te tonen dat zij alles in het werk stellen om de in de eerste en tweede alinea van dit lid bedoelde doelstellingen te verwezenlijken overeenkomstig artikel 24 van Verordening (EU) nr. 1025/2012.
▼M1
De Commissie verzoekt de Europese normalisatieorganisaties overeenkomstig Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad ( 1 ) en zonder onnodige vertraging normalisatieproducten te ontwikkelen, met inbegrip van, waar passend, geharmoniseerde normen, om gezamenlijke naleving en het vermoeden van conformiteit met de eisen of verplichtingen die zijn vastgesteld in hoofdstuk III, afdelingen 2 en 3, van deze verordening, en met de desbetreffende eisen en verplichtingen die zijn vastgesteld in de in bijlage I bij deze verordening vermelde harmonisatiewetgeving van de Unie te vergemakkelijken.
▼B
3.
De deelnemers aan het normalisatieproces streven naar het bevorderen van investeringen en innovatie in AI, onder andere door voor meer rechtszekerheid te zorgen, en het concurrentievermogen en de groei van de markt van de Unie, naar het bijdragen aan de versterking van de wereldwijde samenwerking op het gebied van normalisatie, rekening houdend met bestaande internationale normen op het gebied van AI die in overeenstemming zijn met de waarden, grondrechten en belangen van de Unie, en naar het verbeteren van de multistakeholdergovernance door te zorgen voor een evenwichtige vertegenwoordiging van de belangen en de effectieve deelname van alle relevante belanghebbenden overeenkomstig de artikelen 5, 6 en 7 van Verordening (EU) nr. 1025/2012.
```

### eu-ai-act-regulation-2024-1689 p-4cc7f8aff8b9a906be978915 (context by lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127)

```text
Artikel 87
Melding van inbreuken en bescherming van melders
Richtlijn (EU) 2019/1937 is van toepassing op het melden van inbreuken op deze verordening en op de bescherming van personen die dergelijke inbreuken melden.
AFDELING 5
Toezicht, onderzoek, handhaving en monitoring ten aanzien van aanbieders van AI-modellen voor algemene doeleinden
```

