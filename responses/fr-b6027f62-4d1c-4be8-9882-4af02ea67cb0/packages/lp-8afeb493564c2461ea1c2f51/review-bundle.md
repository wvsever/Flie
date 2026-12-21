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
  "seconds": 12.4,
  "detail": "run by the remote factory executor at 4e227d1364426773ead7d021b10d462eb86d1bd1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at 4e227d1364426773ead7d021b10d462eb86d1bd1"
 }
]
```

## lk-a3c4b8cb-560c-4efa-bb02-168685f09a91

- inputSha256: `25f17acb3fb3cd90a006e868985fd5612723cbc3a90ab0a482baec38b3e16e09`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-7ccb9a88c6fd8b00800eded5 (context), flemish-energy-decree-2009/p-c867e7873f042048fe7b4aaa (cited), flemish-energy-decree-2009/p-4401169bac2bcbdf9ef1d677 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a3c4b8cb-560c-4efa-bb02-168685f09a91","kind":"financial","title":"Network operator compensation for personal-data breach damage","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-c867e7873f042048fe7b4aaa","versionId":"1375226","versionStart":"2019-06-21","quote":"Onverminderd de toepassing van artikel 82 van de algemene verordening gegevensbescherming is de netbeheerder aan de betrokkene vergoeding verschuldigd van de schade die de betrokkene lijdt als gevolg van een inbreuk in verband met de persoonsgegevens die de netbeheerder beheert, valideert en bewaart. De betrokkene dient hiervoor enkel de schade en het oorzakelijk verband tussen de inbreuk en de schade te bewijzen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-c867e7873f042048fe7b4aaa","versionId":"1375226","versionStart":"2019-06-21","quote":"De netbeheerder wordt in de rechten van de betrokkene gesteld ten opzichte van de veroorzaker van de inbreuk, voor de vergoeding die hij heeft betaald met toepassing van dit artikel."}],"actor":{"text":"Network operator","evidenceIds":["e1","e2"]},"action":{"text":"Compensate data subject for damage resulting from breach of personal data the operator manages, validates and stores; data subject must prove damage and causal link; operator is subrogated against breach causer for compensation paid.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Damage from breach of personal data within specified operator scope.","evidenceIds":["e1","e2"]}],"limitations":["Article 4.1.11/6. Without prejudice to GDPR article 82; verify applicable version and liability facts.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-a57ad1e6-aa53-46f2-ade9-900a45b7f4d0

- inputSha256: `32b95cbf456ec54a9555cb81128459b492e4d8d865ee051f675b1990f6eecc2d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-f19bbe04f3a608980dd66e0b (context), flemish-energy-decree-2009/p-087d19dd62d67cb0224086aa (cited), flemish-energy-decree-2009/p-1dd889999a5643fed6bf7dd0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a57ad1e6-aa53-46f2-ade9-900a45b7f4d0","kind":"deadline","title":"Combined electricity or gas domain and planning permit procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-087d19dd62d67cb0224086aa","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"§ 2. In afwijking van de procedure, vermeld in paragraaf 1, wordt, als voor de geplande werkzaamheden, vermeld in paragraaf 1, zowel een domeintoelating als een omgevingsvergunning voor stedenbouwkundige handelingen nodig is, de aanvraag tot het verkrijgen van een domeintoelating samengevoegd met de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen. Beide aanvragen worden samen ingediend bij het vergunningverlenende bestuursorgaan."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-087d19dd62d67cb0224086aa","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"Het vergunningverlenende bestuursorgaan verzoekt binnen tien dagen na de ontvangst van de aanvraag elke domeinbeheerder van de gemeentewegen of elke domeinbeheerder op het openbaar domein van wie het geplande traject loopt of de werkzaamheden gepland zijn om een domeintoelating, als vermeld in paragraaf 1, te verlenen of af te wijzen. De door het verzoek gevatte domeinbeheerders brengen hun beslissing ter kennis van het vergunningverlenende bestuursorgaan, rekening houdend met volgende regelingen :"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-087d19dd62d67cb0224086aa","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"1° indien de vergunningsaanvraag onderworpen is aan een openbaar onderzoek, voorzien in het decreet van 25 april 2014 betreffende de omgevingsvergunning, wordt de beslissing ter kennis gebracht aan het vergunningverlenende bestuursorgaan binnen een termijn van dertig dagen, die ingaat de dag na deze waarop het openbaar onderzoek werd afgesloten;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-087d19dd62d67cb0224086aa","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"2° in alle andere gevallen, wordt de beslissing ter kennis gebracht binnen een termijn van dertig dagen, ingaand de dag na deze van de ontvangst van het verzoek. Deze termijn kan door de domeinbeheerder eenmalig gemotiveerd worden verlengd met vijftien dagen."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-087d19dd62d67cb0224086aa","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"Als de domeinbeheerder binnen de termijn, vermeld in het tweede lid, geen beslissing neemt, wordt de aanvraag tot het verkrijgen van de domeintoelating geacht te zijn toegestaan."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-087d19dd62d67cb0224086aa","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"De beslissingen over het al dan niet verlenen van de domeintoelatingen en de omgevingsvergunning worden door het vergunningverlenende bestuursorgaan ter kennis gebracht van de aanvrager met een aangetekende brief of enige andere vorm van beveiligde zending, vermeld in artikel 2, 2°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning."}],"actor":{"text":"Applicant, permit-granting authority and affected domain managers","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Submit both applications together when both permits are needed; authority requests domain decisions and communicates decisions by registered or otherwise secure delivery.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Planned works under article 4.1.27 §1 require both domain authorisation and environmental permit for urban planning acts.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"exceptions":[{"text":"If domain manager does not decide within the applicable period, domain authorisation is deemed granted; this does not establish grant of the environmental permit.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"timing":[{"text":"Authority requests decisions within 10 days of receipt; decision notification within 30 days from day after public inquiry ends, or otherwise day after request received; latter period may be extended once by reasoned 15 days.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Article 4.1.27 §2. Verify valid application, procedural triggers, implementing rules and exact counting; do not infer permission to begin works.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-aa25d240-0e61-4c64-8534-72c82f2134ac

- inputSha256: `684dd6821a4d3edeed708f8d62a33a3d26eeae2bf067501ebe0d84df363c75fa`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-65ae929f04e78370c3b46753 (context), flemish-energy-decree-2009/p-3b2c95046670002285af0e04 (cited), flemish-energy-decree-2009/p-a5f6bb7c19b6c336645e7c0b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aa25d240-0e61-4c64-8534-72c82f2134ac","kind":"exception","title":"Safety-based removal of trees near utility lines","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3b2c95046670002285af0e04","versionId":"1445178","versionStart":"2022-04-09","quote":"§ 2. In afwijking van paragraaf 1, 3° en 4°, kan de netbeheerder ook overgaan tot het rooien van de aanwezige bomen en beplantingen, als om veiligheidsredenen het recht, vermeld in paragraaf 1, eerste lid, 3° en 4°, niet volstaat."}],"actor":{"text":"Network operator","evidenceIds":["e1"]},"action":{"text":"May remove existing trees and vegetation where safety reasons make the branch-cutting and root-shortening rights insufficient.","evidenceIds":["e1"]},"conditions":[{"text":"Safety reasons; the rights under paragraph 1 points 3 and 4 do not suffice.","evidenceIds":["e1"]}],"limitations":["Article 4.1.23 §2. Verify referenced rights, permits and safety circumstances; no independent contractor right to remove trees.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-aa3b3147-055a-469b-85b9-7ab4f0e03ad6

- inputSha256: `34e3257a3c6a0a7f755d61fbcccc0c77b1fd00811f5a4d8ef6a36d02ccfb95e6`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-6fd57c7c437469d5a7faecf5 (context), flemish-energy-decree-2009/p-f2a7d9c97fd201e67b1907c0 (cited), flemish-energy-decree-2009/p-31920b88fcf382af3ecb1f48 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aa3b3147-055a-469b-85b9-7ab4f0e03ad6","kind":"obligation","title":"EPB reporter qualifying diploma requirement","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"§ 1. De Vlaamse Regering kan voorwaarden vastleggen waaraan kandidaat-verslaggevers en verslaggevers moeten voldoen. Die voorwaarden kunnen in elk geval betrekking hebben op de opleiding, beroepskennis en -ervaring."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"Om als verslaggever te kunnen optreden is de natuurlijke persoon of in geval van een rechtspersoon de zaakvoerder, bestuurder of werknemer, onverminderd het eerste lid, houder van een van de volgende diploma's of van een daarmee gelijkgesteld diploma:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"1° architect;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"2° burgerlijk ingenieur-architect;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"3° burgerlijk ingenieur;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"4° industrieel ingenieur;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"5° technisch ingenieur;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"6° bio-ingenieur;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"8° architect-assistent;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"9° bachelor in de Bouw(kunde);"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"10° bachelor in de Elektromechanica: afstudeerrichting Klimatisering;"},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"11° bachelor in de (Toegepaste) Architectuur;"},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"12° interieurarchitect;"},{"id":"e14","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"13° master in de Architectuur;"},{"id":"e15","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"14° master in de Ingenieurswetenschappen;"},{"id":"e16","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"15° master in de Ingenieurswetenschappen: afstudeerrichting Architectuur;"},{"id":"e17","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"16° master in de Industriële Wetenschappen;"},{"id":"e18","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"17° master in de Bio-ingenieurswetenschappen."},{"id":"e19","sourceId":"flemish-energy-decree-2009","passageId":"p-f2a7d9c97fd201e67b1907c0","versionId":"1445194","versionStart":"2022-04-09","quote":"Onverminderd het tweede lid kan de Vlaamse Regering beslissen om de lijst, vermeld in het tweede lid, uit te breiden met conform het decreet van 30 april 2009 betreffende de kwalificatiestructuur erkende beroepskwalificaties."}],"actor":{"text":"Natural person acting as EPB reporter, or manager, director or employee of legal person acting as reporter","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19"]},"action":{"text":"Hold one of the listed diplomas or an equivalent diploma, without prejudice to delegated training, professional knowledge and experience conditions.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19"]},"conditions":[{"text":"Acting as EPB reporter.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19"]}],"exceptions":[{"text":"Government may extend list with recognised professional qualifications under referenced qualifications decree.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19"]}],"limitations":["Article 10.1.3 §1. The source's numbered point 7 is omitted; verify exact diploma equivalence, recognised qualifications, registration and other recognition requirements.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-ab3c253d-552b-40cb-a59a-8d9028da2711

- inputSha256: `edf0c45dbe63569b346babce9acd286bb39f6bc907461c5df923f47d90e0f08c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-fc5712f058a013e3bd118ede (context), flemish-energy-decree-2009/p-0506af4db383af3b72bca235 (cited), flemish-energy-decree-2009/p-1fc515686d71589290e77db1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ab3c253d-552b-40cb-a59a-8d9028da2711","kind":"deadline","title":"Flemish fallback distribution tariff approval procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0506af4db383af3b72bca235","versionId":"1540842","versionStart":"2026-03-21","quote":"§ 3. De Vlaamse Nutsregulator stelt de indienings- en goedkeuringsprocedure voor de tariefvoorstellen op met akkoord van en in samenspraak met de distributienetbeheerders. Bij gebrek aan een akkoord is de procedure als volgt:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-0506af4db383af3b72bca235","versionId":"1540842","versionStart":"2026-03-21","quote":"1° de distributienetbeheerder dient binnen dertig dagen op voorstel van de Vlaamse Nutsregulator zijn tariefvoorstel in voor het volgende jaar in de vorm van het rapporteringsmodel dat de Vlaamse Nutsregulator vaststelt overeenkomstig artikel 4.1.32, § 1, 1° ;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-0506af4db383af3b72bca235","versionId":"1540842","versionStart":"2026-03-21","quote":"2° de distributienetbeheerder bezorgt het tariefvoorstel in één exemplaar met een aangetekende brief aan de Vlaamse Nutsregulator of geeft het af tegen ontvangstbewijs. De distributienetbeheerder bezorgt tegelijk een elektronische versie van het tariefvoorstel dat de Vlaamse Nutsregulator kan bewerken;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-0506af4db383af3b72bca235","versionId":"1540842","versionStart":"2026-03-21","quote":"3° binnen vijftien dagen na de ontvangst van het tariefvoorstel bevestigt de Vlaamse Nutsregulator aan de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, alsook per e-mail, dat het dossier volledig is of bezorgt de distributienetbeheerder een lijst van aanvullende inlichtingen of vragen die de distributienetbeheerder moet verstrekken of beantwoorden. Binnen vijftien dagen na ontvangst van de voormelde lijst, verstrekt de distributienetbeheerder de gevraagde aanvullende inlichtingen, antwoorden en, in voorkomend geval, een aangepast tariefvoorstel met een aangetekende brief of door afgifte tegen ontvangstbewijs, en tegelijk op elektronische wijze aan de Vlaamse Nutsregulator. De onder dit punt vermelde procedure tot bekomen van bijkomende inlichtingen kan herhaald worden indien de Vlaamse Nutsregulator dit nuttig acht;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-0506af4db383af3b72bca235","versionId":"1540842","versionStart":"2026-03-21","quote":"4° binnen vijftien dagen na ontvangst van het tariefvoorstel, vermeld in punt 2°, of, in voorkomend geval, binnen vijftien dagen na ontvangst van de laatste antwoorden en de laatste aanvullende inlichtingen en, in voorkomend geval, een aangepast tariefvoorstel, van de distributienetbeheerder, vermeld in punt 3°, brengt de Vlaamse Nutsregulator de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, en tegelijk op elektronische wijze op de hoogte van zijn ontwerp van beslissing over het tariefvoorstel in kwestie. Ingeval de Vlaamse Nutsregulator in zijn ontwerp beslist tot weigering van het tariefvoorstel geeft de Vlaamse Nutsregulator op gemotiveerde wijze aan welke punten de distributienetbeheerder moet aanpassen overeenkomstig de tariefmethodologie om een beslissing tot goedkeuring van de Vlaamse Nutsregulator te verkrijgen;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-0506af4db383af3b72bca235","versionId":"1540842","versionStart":"2026-03-21","quote":"5° als de Vlaamse Nutsregulator een ontwerp van beslissing tot weigering van het tariefvoorstel aan de distributienetbeheerder bezorgt, kan de distributienetbeheerder binnen vijftien dagen na ontvangst van dat ontwerp van beslissing zijn bezwaren daarover meedelen aan de Vlaamse Nutsregulator. Die bezwaren worden afgegeven tegen ontvangstbewijs of met een aangetekende brief verzonden aan de Vlaamse Nutsregulator, en tegelijk op elektronische wijze. De distributienetbeheerder kan binnen vijftien dagen na ontvangst van het ontwerp van beslissing tot weigering van het tariefvoorstel, zijn aangepaste tariefvoorstel in één exemplaar met een aangetekende brief of door afgifte met ontvangstbewijs aan de Vlaamse Nutsregulator bezorgen. De distributienetbeheerder bezorgt tegelijk een elektronische kopie aan de Vlaamse Nutsregulator. Binnen vijftien dagen nadat de Vlaamse Nutsregulator het ontwerp van de beslissing over het tariefvoorstel of, in voorkomend geval, binnen vijftien dagen na ontvangst van de bezwaren en in voorkomend geval het aangepaste tariefvoorstel, heeft verzonden, brengt de Vlaamse Nutsregulator de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, alsook elektronisch, op de hoogte van zijn beslissing tot goedkeuring of weigering van het in voorkomend geval aangepaste tariefvoorstel;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-0506af4db383af3b72bca235","versionId":"1540842","versionStart":"2026-03-21","quote":"6° als de distributienetbeheerder zijn verplichtingen niet nakomt binnen de termijnen, vermeld in de punten 1° tot 5°, of als de Vlaamse Nutsregulator een beslissing heeft genomen tot weigering van het tariefvoorstel of tot weigering van het aangepaste tariefvoorstel, zijn voorlopige tarieven die de Vlaamse Nutsregulator oplegt, van kracht, tot de distributienetbeheerder zijn verplichtingen, vermeld in de punten 1° tot 5°, alsnog is nagekomen, tot alle rechtsmiddelen van de distributienetbeheerder of van de Vlaamse Nutsregulator zijn uitgeput, of tot over de twistpunten tussen de Vlaamse Nutsregulator en de distributienetbeheerder een akkoord wordt bereikt. De Vlaamse Nutsregulator is bevoegd om te besluiten tot passende compenserende maatregelen als de definitieve tarieven afwijken van de voorlopige tarieven."}],"actor":{"text":"Distribution network operator and Flemish Utilities Regulator.","evidenceIds":["e1"]},"action":{"text":"Article 4.1.33(3) establishes a negotiated procedure and a fallback in the absence of agreement. The fallback includes thirty-day submission on the regulator's proposal, fifteen-day information/completeness and response stages, draft decision, objections or adjusted proposal after draft refusal, and final decision. Provisional tariffs apply for specified noncompliance or refusal.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.","The 15-day stages have distinct triggers and information requests may repeat; do not model a fixed overall deadline. Compensatory measures may apply. This is not a consumer or construction permit procedure.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-abf94503-3706-4b35-b654-630332e91879

- inputSha256: `83f4a78bc941adce3b41ce2c7b35383ea0a5d73b5b8277e33a3031ab38144bbf`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-bbcce2fe3da826a901feb9bd (context), flemish-energy-decree-2009/p-3e8e8046cf6395509a3f2bf7 (cited), flemish-energy-decree-2009/p-61087a4225f67341177b8384 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-abf94503-3706-4b35-b654-630332e91879","kind":"financial","title":"Energy-efficiency support for natural persons outside enterprise support","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3e8e8046cf6395509a3f2bf7","versionId":"1135934","versionStart":"2011-01-01","quote":"De Vlaamse Regering kan een steunprogramma opstellen met tegemoetkomingen ten voordele van natuurlijke personen die niet in aanmerking komen voor een tegemoetkoming als onderneming voor :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3e8e8046cf6395509a3f2bf7","versionId":"1135934","versionStart":"2011-01-01","quote":"1° de toepassing van energiezuinige producten, technieken en systemen;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-3e8e8046cf6395509a3f2bf7","versionId":"1135934","versionStart":"2011-01-01","quote":"2° een rationeel energiebeheer;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-3e8e8046cf6395509a3f2bf7","versionId":"1135934","versionStart":"2011-01-01","quote":"3° de toepassing van hernieuwbare energietechnologieën."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"May establish financial support for energy-efficient products, techniques and systems, rational energy management and renewable-energy technologies.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Natural persons not eligible for support as an enterprise.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 8.2.1: enabling power, not an individual entitlement or an active subsidy offer.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-ac85b269-8095-40f4-909a-5b347702a908

- inputSha256: `aaa349e64f3f8c0632228d603ece6a6684c6bdfa8741ef2d316fe7734e84f514`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-0900f4302bf6ea1e65c7f08c (context), flemish-energy-decree-2009/p-1825548ec8a57f7d57daf304 (cited), flemish-energy-decree-2009/p-d902a2464f154da476cdd9c0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ac85b269-8095-40f4-909a-5b347702a908","kind":"reference","title":"EPC ownership-document access and identification retention for VEKA","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1825548ec8a57f7d57daf304","versionId":"1443493","versionStart":"2022-03-21","quote":"§ 2. Op eenvoudig verzoek krijgen de personeelsleden, vermeld in paragraaf 1, van de gemeente, het kadaster en de bewaarder der hypotheken, elk voor hun ambtsgebied, kosteloos toegang tot of een kopie van al de documenten betreffende de eigendom en het gebruik van gebouwen, die krachtens artikel 11.2.1, § 1, over een energieprestatiecertificaat dienen te beschikken."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-1825548ec8a57f7d57daf304","versionId":"1443493","versionStart":"2022-03-21","quote":"De personeelsleden, vermeld in paragraaf 1, kunnen voor de unieke identificatie van de eigenaar van een gebouw, die krachtens artikel 11.2.1, § 1, over een energieprestatiecertificaat dient te beschikken, aan de gemeente of het kadaster het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opvragen en gebruiken."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-1825548ec8a57f7d57daf304","versionId":"1443493","versionStart":"2022-03-21","quote":"Voor de verwerking van deze persoonsgegevens geldt een bewaartermijn die duurt tot vijf jaar na de dag waarop het dossier is afgesloten, en in elk geval een bewaartermijn van maximaal tien jaar. Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming."}],"actor":{"text":"VEKA inspection staff, municipality, cadastre and mortgage registrar","evidenceIds":["e1","e2","e3"]},"action":{"text":"On request provide free access or copies of ownership and use documents for buildings required to have EPC; VEKA staff may request and use specified identifiers from municipality or cadastre.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Inspection under article 13.1.5 §1; building subject to article 11.2.1 §1 EPC requirement.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Personal data kept until five years after file closure, maximum ten years.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 13.1.5 §2. VEKA is controller; does not authorise a private application to access registry identifiers.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-ace5999d-44cf-4e16-ad51-dc7825ef03ab

- inputSha256: `6bd6500e692583fbd13d3e9fba9336b00ae0540a56a1db196cb1a73a4a1c352a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-dc0111287a8ad2bdcb606fa2 (context), flemish-energy-decree-2009/p-ac7b6205303a0c239b869569 (cited), flemish-energy-decree-2009/p-825cb6ff052f0bb67672f56b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ace5999d-44cf-4e16-ad51-dc7825ef03ab","kind":"financial","title":"Legacy green certificate supplementary five-year support","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"In afwijking van het tweede en derde lid, krijgt een productie-installatie met startdatum voor 1 januari 2013 aanvullend een aantal groenestroomcertificaten gedurende de periode van vijf jaar na het verstrijken van de periode, vermeld in het tweede en derde lid, op basis van een bandingfactor die berekend is voor het deel van de oorspronkelijke investering of van eventuele extra investeringen in de installatie, dat op het moment van het verstrijken van de periode, vermeld in het tweede en derde lid, nog niet is afgeschreven. Ook indien er geen oorspronkelijke investering of extra investeringen zijn die nog niet zijn afgeschreven, wordt een bandingfactor berekend. Daarbij worden dan geen investeringskosten in rekening gebracht. De extra investeringen zijn uitgevoerd en in gebruik genomen voor 1 juli 2013. De waarde van de extra, nog niet volledig afgeschreven investeringen wordt enkel in rekening gebracht indien die minstens :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"a) [... (vernietigd arrest Grondwettelijk Hof nr. 8/2014 van 23 januari 2014)]"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"b) 100.000 euro bedraagt; en"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"c) uitsluitend essentiële componenten betreft met het oog op groenestroomproductie."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"Het aantal groenestroomcertificaten dat gedurende de periode, vermeld in het vierde lid, voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum voor 1 januari 2013 wordt toegekend, is gelijk aan 1, vermenigvuldigd met de voor die installatie van toepassing zijnde bandingfactor. De bandingfactor is in dit geval maximaal gelijk aan 1. De periode, vermeld in het vierde lid, kan eenmalig met vijf jaar worden verlengd voor zover nog altijd aan de voorwaarden, vermeld in het vierde lid wordt voldaan. Voor die nieuwe periode wordt een nieuwe bandingfactor berekend die maximaal gelijk is aan Btot voor het lopende kalenderjaar. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen kan aan het VEKA een verlenging van de steunperiode, vermeld in het vierde lid, aanvragen voor de eerste vijfjarige periode uiterlijk zes maanden na het verstrijken van de periode, vermeld in het tweede lid, indien geen verlenging op basis van het derde lid werd verkregen of uiterlijk zes maanden na het verstrijken van de termijn van verlenging, vermeld in het derde lid, indien wel een verlenging op basis van het derde lid werd verkregen, of als de aanvraag tot verlenging op basis van het derde lid door het VEKA werd geweigerd uiterlijk zes maanden vanaf die weigering. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen kan aan het VEKA een tweede vijfjarige periode, vermeld in dit lid, aanvragen uiterlijk zes maanden na het verstrijken van de eerste vijfjarige periode vermeld in het vierde lid."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"Het VEKA oordeelt of een aanvraag, vermeld in het derde, vierde of vijfde lid, van de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen gegrond is. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen levert daarvoor de vereiste bewijsstukken aan het VEKA. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen stelt op eenvoudig verzoek alle benodigde aanvullende informatie aan het VEKA ter beschikking. Wanneer de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen een aanvraag tot verlenging, als vermeld in het vierde lid, indient zonder dat eerder een aanvraag tot verlenging, vermeld in het derde lid, werd ingediend, dan verliest deze installatie alle rechten tot verlenging van de steunperiode die ze kan verkrijgen op grond van het derde lid."}],"actor":{"text":"Owner or designated person and VEKA","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Calculate supplementary certificates based on banding factor for undepreciated original and qualifying additional investments; calculate factor without investment costs when none remain; submit evidence and apply for supplementary periods.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Legacy installation; additional investments executed and commissioned before 1 July 2013; qualifying undepreciated additional investments at least EUR 100,000 and exclusively essential green production components.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"exceptions":[{"text":"Point a of archived investment conditions annulled by Constitutional Court judgment 8/2014; do not reinstate it.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"timing":[{"text":"First five-year period following prior period; one further five-year extension possible subject to conditions; apply within six months of relevant expiry or refusal trigger in paragraph 5; second application within six months after first five-year period.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"quantities":[{"text":"One multiplied by applicable banding factor per 1,000 kWh; first factor maximum 1; further period maximum Btot for current calendar year.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Article 7.1.1.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-ad6cb7da-2cb3-4f2e-b6e9-18943583a520

- inputSha256: `1f58ff1f2a6cf6982858fffe6418f096d75eef7ac86e8c793e6014701a0c7374`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-27025aab56b416d18e7fb364 (context), flemish-energy-decree-2009/p-a8962c1549b1c1b6dba399c4 (cited), flemish-energy-decree-2009/p-00b4e3e3c07c4334ba62850b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ad6cb7da-2cb3-4f2e-b6e9-18943583a520","kind":"reference","title":"Potential scope of thermal network technical regulations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"§ 2. Het technisch reglement, vermeld in paragraaf 1, kan voor het beheer van, de toegang tot en de aansluiting op het net onder meer de volgende bepalingen bevatten:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"1° de technische en operationele regels die verbonden zijn aan de taken die behoren tot het beheer van het warmte- of koudenet, vermeld in artikel 4/1.1.1;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"2° de verplichtingen die opgelegd zijn aan warmte- of koudeproducenten, warmte- of koudeleveranciers, tussenpersonen bij de levering van thermische energie, afnemers van thermische energie, eindgebruikers van thermische energie, aanvragers van toegang tot het warmte- of koudenet en aanvragers van een aansluiting op het warmte- of koudenet, om de warmte- of koudenetbeheerder in staat te stellen zijn warmte- of koudenet zo kwaliteitsvol mogelijk te beheren, inclusief de vereisten die opgelegd zijn aan iedere warmte- of koudeleverancier in het Vlaamse Gewest;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"3° de regels voor de uitwisseling van gegevens tussen de warmte- of koudebeheerders, de warmte- of koudeproducenten, de warmte- of koudeleveranciers, en de tussenpersonen bij de levering van thermische energie, afnemers van thermische energie, eindgebruikers van thermische energie;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"4° de regels die opgelegd zijn aan warmte- of koudeleveranciers, tussenpersonen bij de levering van thermische energie en warmte- of koudenetbeheerders bij klantenwissels, verhuizing, bewoning naar een nieuwe of verzegelde woning, verzegeling, afsluiting, de beëindiging van een leveringscontract, de opname en rechtzetting van meterstanden en de allocatie en reconciliatie, inclusief de financiële verrekeningen;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"5° de eventuele technische uitvoeringsregels bij openbaredienstverplichtingen die opgelegd zijn aan warmte- of koudeleveranciers, tussenpersonen bij de levering van thermische energie of warmte- of koudenetbeheerders op grond van dit decreet;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"6° de informatieverplichtingen of de voorafgaande goedkeuring door de Vlaamse Nutsregulator van de operationele regels, de algemene voorwaarden, de typeovereenkomsten, de formulieren en de procedures die gebruikt worden door de warmte- of koudenetbeheerder ten aanzien van warmte- of koudeleveranciers , tussenpersonen bij de levering van thermische energie, afnemers van thermische energie en eindgebruikers van thermische energie;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"7° de prioriteit die in voorkomend geval moet worden gegeven aan kwalitatieve warmte-krachtinstallaties en aan productie-installaties van groene warmte;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"8° de verplichting voor de warmte- of koudenetbeheerders om informatie te verstrekken aan de Vlaamse Nutsregulator over de beoordeling die ze uitvoeren van het potentieel voor energie-efficiëntie van hun netinfrastructuur, in het bijzonder wat betreft vervoer van thermische energie, beheer van de belasting van het net en interoperabiliteit, en de aansluiting op installaties voor energieopwekking, inclusief de toegangsmogelijkheden voor micro-energiegeneratoren."}],"actor":{"text":"Thermal network technical regulation authority","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"action":{"text":"May regulate operation, access, connection, participant duties, data exchange, customer switching, relocation, disconnection, metering, financial reconciliation, public-service implementation, approvals, renewable priorities and energy-efficiency assessment information.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"limitations":["Article 4/1.2.1. assigned blocks 2–10. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-ad7d8f78-c121-4e61-adb4-1cb5051a1f95

- inputSha256: `38f05be45a8cbec06269bcb3883179d9573d49921ea91d2b14d59f38d764f931`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-a45050259a14c5d617c6cb0e (context), flemish-energy-decree-2009/p-bd8a28f7da5626fe4dac17c3 (cited), flemish-energy-decree-2009/p-8f59e1d969695e84931599d6 (cited), flemish-energy-decree-2009/p-821cde95edd32b050da68657 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ad7d8f78-c121-4e61-adb4-1cb5051a1f95","kind":"exception","title":"Historical EPB reporter recognition transition","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-bd8a28f7da5626fe4dac17c3","versionId":"1413993","versionStart":"2021-01-01","quote":"§ 1. In afwijking van artikel 10.1.3, § 1, kan de Vlaamse Regering voor verslaggevers die zich voor 1 januari 2015 als zodanig al in de energieprestatiedatabank geregistreerd hebben en die minstens één startverklaring of één EPB-aangifte ingediend hebben, uitzonderingen toestaan op de erkenningsvoorwaarden."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-8f59e1d969695e84931599d6","versionId":"1413993","versionStart":"2021-01-01","quote":"§ 2. In afwijking van artikel 11.1.6/1, § 1, tweede lid, beschikken verslaggevers over een termijn tot en met 30 juni 2017 om de mandaten, functies of activiteiten die tot de onverenigbaarheid, vermeld in artikel 11.1.6/1, § 1, tweede lid, aanleiding geven neer te leggen, en om desgevallend hun statuten aan te passen. Als de verslaggever nalaat de onverenigbare mandaten of functies neer te leggen, dan kan het VEKA de erkenning intrekken."}],"actor":{"text":"Flemish Government, EPB reporters and VEKA","evidenceIds":["e1","e2"]},"action":{"text":"Government may allow exceptions to recognition conditions for qualifying pre-2015 reporters; historical transition allowed time to relinquish incompatible functions and adapt statutes, with possible withdrawal of recognition for failure.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Registered before 1 January 2015 and submitted at least one start declaration or EPB declaration for recognition exception.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Incompatibility transition deadline 30 June 2017 inclusive.","evidenceIds":["e1","e2"]}],"limitations":["Article 15.3.5/6. Historical delegated exceptions not a current general recognition waiver.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-7ccb9a88c6fd8b00800eded5 (context by lk-a3c4b8cb-560c-4efa-bb02-168685f09a91)

```text
De netbeheerder en zijn werkmaatschappij kunnen de gegevens verkregen bij de uitoefening van zijn taken inzake databeheer, vermeld in artikel 4.1.8/2, niet gebruiken om commerciële diensten aan te bieden.
```

### flemish-energy-decree-2009 p-c867e7873f042048fe7b4aaa (cited by lk-a3c4b8cb-560c-4efa-bb02-168685f09a91)

```text
Onverminderd de toepassing van artikel 82 van de algemene verordening gegevensbescherming is de netbeheerder aan de betrokkene vergoeding verschuldigd van de schade die de betrokkene lijdt als gevolg van een inbreuk in verband met de persoonsgegevens die de netbeheerder beheert, valideert en bewaart. De betrokkene dient hiervoor enkel de schade en het oorzakelijk verband tussen de inbreuk en de schade te bewijzen.
De netbeheerder wordt in de rechten van de betrokkene gesteld ten opzichte van de veroorzaker van de inbreuk, voor de vergoeding die hij heeft betaald met toepassing van dit artikel.
```

### flemish-energy-decree-2009 p-4401169bac2bcbdf9ef1d677 (context by lk-a3c4b8cb-560c-4efa-bb02-168685f09a91)

```text
De betrokkene behoudt de zeggenschap over zijn persoonsgegevens uit de digitale meter, de elektronische meter en de analoge meter conform de diverse rechten en plichten voorzien door de wetgever, tenzij op basis van de gevallen en onder de voorwaarden en waarborgen, bepaald door of krachtens wet of decreet.
```

### flemish-energy-decree-2009 p-f19bbe04f3a608980dd66e0b (context by lk-a57ad1e6-aa53-46f2-ade9-900a45b7f4d0)

```text
§ 1. De netbeheerder heeft het recht het openbaar domein en de gemeentewegen te gebruiken voor de aanleg en het onderhoud van aardgasleidingen en elektrische lijnen boven of onder het openbaar domein, de gemeentewegen, en de bijbehorende uitrustingen, als hij over een voorafgaandelijke domeintoelating van de domeinbeheerder beschikt. Daarbij gelden de voorwaarden die de domeinbeheerder nuttig acht bij de verlening van de domeintoelating.
In afwijking van het eerste lid en onverminderd de bepalingen van artikel 4.1.28 hebben de netbeheerders, waarvan de gemeenten enerzijds geheel of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn, het recht om op het openbaar domein en de gemeentewegen die beheerd worden door een van hun deelnemende gemeenten, distributienetten aan te leggen, te onderhouden en uit te baten.
```

### flemish-energy-decree-2009 p-087d19dd62d67cb0224086aa (cited by lk-a57ad1e6-aa53-46f2-ade9-900a45b7f4d0)

```text
§ 2. In afwijking van de procedure, vermeld in paragraaf 1, wordt, als voor de geplande werkzaamheden, vermeld in paragraaf 1, zowel een domeintoelating als een omgevingsvergunning voor stedenbouwkundige handelingen nodig is, de aanvraag tot het verkrijgen van een domeintoelating samengevoegd met de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen. Beide aanvragen worden samen ingediend bij het vergunningverlenende bestuursorgaan.
Het vergunningverlenende bestuursorgaan verzoekt binnen tien dagen na de ontvangst van de aanvraag elke domeinbeheerder van de gemeentewegen of elke domeinbeheerder op het openbaar domein van wie het geplande traject loopt of de werkzaamheden gepland zijn om een domeintoelating, als vermeld in paragraaf 1, te verlenen of af te wijzen. De door het verzoek gevatte domeinbeheerders brengen hun beslissing ter kennis van het vergunningverlenende bestuursorgaan, rekening houdend met volgende regelingen :
1° indien de vergunningsaanvraag onderworpen is aan een openbaar onderzoek, voorzien in het decreet van 25 april 2014 betreffende de omgevingsvergunning, wordt de beslissing ter kennis gebracht aan het vergunningverlenende bestuursorgaan binnen een termijn van dertig dagen, die ingaat de dag na deze waarop het openbaar onderzoek werd afgesloten;
2° in alle andere gevallen, wordt de beslissing ter kennis gebracht binnen een termijn van dertig dagen, ingaand de dag na deze van de ontvangst van het verzoek. Deze termijn kan door de domeinbeheerder eenmalig gemotiveerd worden verlengd met vijftien dagen.
Als de domeinbeheerder binnen de termijn, vermeld in het tweede lid, geen beslissing neemt, wordt de aanvraag tot het verkrijgen van de domeintoelating geacht te zijn toegestaan.
De beslissingen over het al dan niet verlenen van de domeintoelatingen en de omgevingsvergunning worden door het vergunningverlenende bestuursorgaan ter kennis gebracht van de aanvrager met een aangetekende brief of enige andere vorm van beveiligde zending, vermeld in artikel 2, 2°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-energy-decree-2009 p-1dd889999a5643fed6bf7dd0 (context by lk-a57ad1e6-aa53-46f2-ade9-900a45b7f4d0)

```text
§ 3. De Vlaamse Regering kan nadere regels bepalen voor de na te leven voorwaarden, de dossiersamenstelling en de te volgen procedure.
```

### flemish-energy-decree-2009 p-65ae929f04e78370c3b46753 (context by lk-aa25d240-0e61-4c64-8534-72c82f2134ac)

```text
§ 1. De netbeheerders hebben als erfdienstbaarheid het recht :
1° op blijvende wijze steunen, ankers en de bijhorende uitrustingen aan te brengen voor bovengrondse elektrische lijnen, aan de buitenzijde van de muren en gevels die uitgeven op de openbare weg;
2° elektrische lijnen boven de private eigendommen te laten doorgaan zonder vasthechting noch aanraking;
3° boomtakken af te hakken die te dicht bij de bovengrondse elektrische lijnen komen en die kortsluitingen of schade aan de lijn zouden kunnen veroorzaken;
4° wortels in te korten die te dicht bij ondergrondse elektrische lijnen of aardgasleidingen komen en die schade aan de lijn of leiding zouden kunnen veroorzaken.
```

### flemish-energy-decree-2009 p-3b2c95046670002285af0e04 (cited by lk-aa25d240-0e61-4c64-8534-72c82f2134ac)

```text
§ 2. In afwijking van paragraaf 1, 3° en 4°, kan de netbeheerder ook overgaan tot het rooien van de aanwezige bomen en beplantingen, als om veiligheidsredenen het recht, vermeld in paragraaf 1, eerste lid, 3° en 4°, niet volstaat.
```

### flemish-energy-decree-2009 p-a5f6bb7c19b6c336645e7c0b (context by lk-aa25d240-0e61-4c64-8534-72c82f2134ac)

```text
§ 3. De Vlaamse Regering kan per geval bepalen dat het voor de netbeheerder van algemeen nut is om elektrische lijnen of aardgasleidingen aan te leggen boven of onder private onbebouwde gronden en onder welke voorwaarden dat dient te gebeuren.
De netbeheerder heeft in dat geval het recht de lijnen of leidingen aan te leggen boven of onder deze gronden, voor het toezicht daarop te zorgen en de noodzakelijke onderhouds- en herstellingswerken uit te voeren.
§ 3/1. De Vlaamse Regering kan bepalen in welke gevallen het voor de netbeheerder van algemeen nut is om installaties die deel uitmaken van het elektriciteits- of aardgasdistributienet in of op private onroerende goederen te plaatsen, en onder welke voorwaarden dat moet gebeuren.
De netbeheerder heeft in het geval, vermeld in het eerste lid, de volgende rechten:
1° het recht om de installaties, vermeld in het eerste lid, in of op de onroerende goederen, vermeld in het eerste lid, te plaatsen;
2° het recht om te zorgen voor het toezicht op de installaties, vermeld in het eerste lid;
3° het recht om de noodzakelijke onderhouds- en herstellingswerken uit te voeren.
```

### flemish-energy-decree-2009 p-6fd57c7c437469d5a7faecf5 (context by lk-aa3b3147-055a-469b-85b9-7ab4f0e03ad6)

```text
Een groenestroomcertificaat of warmtekracht-certificaat dat ingediend wordt in het kader van de certificatenverplichting, in de zin van artikel 7.1.5, § 1, in de periode van 1 mei van het jaar n tot en met 30 april van het jaar n+1, wordt geacht te zijn ingediend in het kader van de certificatenverplichting van het jaar n.
```

### flemish-energy-decree-2009 p-f2a7d9c97fd201e67b1907c0 (cited by lk-aa3b3147-055a-469b-85b9-7ab4f0e03ad6)

```text
§ 1. De Vlaamse Regering kan voorwaarden vastleggen waaraan kandidaat-verslaggevers en verslaggevers moeten voldoen. Die voorwaarden kunnen in elk geval betrekking hebben op de opleiding, beroepskennis en -ervaring.
Om als verslaggever te kunnen optreden is de natuurlijke persoon of in geval van een rechtspersoon de zaakvoerder, bestuurder of werknemer, onverminderd het eerste lid, houder van een van de volgende diploma's of van een daarmee gelijkgesteld diploma:
1° architect;
2° burgerlijk ingenieur-architect;
3° burgerlijk ingenieur;
4° industrieel ingenieur;
5° technisch ingenieur;
6° bio-ingenieur;
7° ...;
8° architect-assistent;
9° bachelor in de Bouw(kunde);
10° bachelor in de Elektromechanica: afstudeerrichting Klimatisering;
11° bachelor in de (Toegepaste) Architectuur;
12° interieurarchitect;
13° master in de Architectuur;
14° master in de Ingenieurswetenschappen;
15° master in de Ingenieurswetenschappen: afstudeerrichting Architectuur;
16° master in de Industriële Wetenschappen;
17° master in de Bio-ingenieurswetenschappen.
Onverminderd het tweede lid kan de Vlaamse Regering beslissen om de lijst, vermeld in het tweede lid, uit te breiden met conform het decreet van 30 april 2009 betreffende de kwalificatiestructuur erkende beroepskwalificaties.
```

### flemish-energy-decree-2009 p-31920b88fcf382af3ecb1f48 (context by lk-aa3b3147-055a-469b-85b9-7ab4f0e03ad6)

```text
Onverminderd artikel 11.1.6/1, § 1, tweede en derde lid, kan de Vlaamse Regering bijkomende voorwaarden vastleggen betreffende de onafhankelijke wijze van handelen van de verslaggever ten aanzien van opdrachtgevers en commerciële belangen.
De Vlaamse Regering kan categorieën van verslaggevers bepalen.
De Vlaamse Regering legt de procedure voor de erkenning van de verslaggevers vast.
```

### flemish-energy-decree-2009 p-fc5712f058a013e3bd118ede (context by lk-ab3c253d-552b-40cb-a59a-8d9028da2711)

```text
§ 2. De Vlaamse Nutsregulator onderzoekt het tariefvoorstel, beslist over de goedkeuring ervan en deelt zijn gemotiveerde beslissing mee aan de distributienetbeheerder met inachtneming van de indienings- en goedkeuringsprocedure voor de tariefvoorstellen.
```

### flemish-energy-decree-2009 p-0506af4db383af3b72bca235 (cited by lk-ab3c253d-552b-40cb-a59a-8d9028da2711)

```text
§ 3. De Vlaamse Nutsregulator stelt de indienings- en goedkeuringsprocedure voor de tariefvoorstellen op met akkoord van en in samenspraak met de distributienetbeheerders. Bij gebrek aan een akkoord is de procedure als volgt:
1° de distributienetbeheerder dient binnen dertig dagen op voorstel van de Vlaamse Nutsregulator zijn tariefvoorstel in voor het volgende jaar in de vorm van het rapporteringsmodel dat de Vlaamse Nutsregulator vaststelt overeenkomstig artikel 4.1.32, § 1, 1° ;
2° de distributienetbeheerder bezorgt het tariefvoorstel in één exemplaar met een aangetekende brief aan de Vlaamse Nutsregulator of geeft het af tegen ontvangstbewijs. De distributienetbeheerder bezorgt tegelijk een elektronische versie van het tariefvoorstel dat de Vlaamse Nutsregulator kan bewerken;
3° binnen vijftien dagen na de ontvangst van het tariefvoorstel bevestigt de Vlaamse Nutsregulator aan de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, alsook per e-mail, dat het dossier volledig is of bezorgt de distributienetbeheerder een lijst van aanvullende inlichtingen of vragen die de distributienetbeheerder moet verstrekken of beantwoorden. Binnen vijftien dagen na ontvangst van de voormelde lijst, verstrekt de distributienetbeheerder de gevraagde aanvullende inlichtingen, antwoorden en, in voorkomend geval, een aangepast tariefvoorstel met een aangetekende brief of door afgifte tegen ontvangstbewijs, en tegelijk op elektronische wijze aan de Vlaamse Nutsregulator. De onder dit punt vermelde procedure tot bekomen van bijkomende inlichtingen kan herhaald worden indien de Vlaamse Nutsregulator dit nuttig acht;
4° binnen vijftien dagen na ontvangst van het tariefvoorstel, vermeld in punt 2°, of, in voorkomend geval, binnen vijftien dagen na ontvangst van de laatste antwoorden en de laatste aanvullende inlichtingen en, in voorkomend geval, een aangepast tariefvoorstel, van de distributienetbeheerder, vermeld in punt 3°, brengt de Vlaamse Nutsregulator de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, en tegelijk op elektronische wijze op de hoogte van zijn ontwerp van beslissing over het tariefvoorstel in kwestie. Ingeval de Vlaamse Nutsregulator in zijn ontwerp beslist tot weigering van het tariefvoorstel geeft de Vlaamse Nutsregulator op gemotiveerde wijze aan welke punten de distributienetbeheerder moet aanpassen overeenkomstig de tariefmethodologie om een beslissing tot goedkeuring van de Vlaamse Nutsregulator te verkrijgen;
5° als de Vlaamse Nutsregulator een ontwerp van beslissing tot weigering van het tariefvoorstel aan de distributienetbeheerder bezorgt, kan de distributienetbeheerder binnen vijftien dagen na ontvangst van dat ontwerp van beslissing zijn bezwaren daarover meedelen aan de Vlaamse Nutsregulator. Die bezwaren worden afgegeven tegen ontvangstbewijs of met een aangetekende brief verzonden aan de Vlaamse Nutsregulator, en tegelijk op elektronische wijze. De distributienetbeheerder kan binnen vijftien dagen na ontvangst van het ontwerp van beslissing tot weigering van het tariefvoorstel, zijn aangepaste tariefvoorstel in één exemplaar met een aangetekende brief of door afgifte met ontvangstbewijs aan de Vlaamse Nutsregulator bezorgen. De distributienetbeheerder bezorgt tegelijk een elektronische kopie aan de Vlaamse Nutsregulator. Binnen vijftien dagen nadat de Vlaamse Nutsregulator het ontwerp van de beslissing over het tariefvoorstel of, in voorkomend geval, binnen vijftien dagen na ontvangst van de bezwaren en in voorkomend geval het aangepaste tariefvoorstel, heeft verzonden, brengt de Vlaamse Nutsregulator de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, alsook elektronisch, op de hoogte van zijn beslissing tot goedkeuring of weigering van het in voorkomend geval aangepaste tariefvoorstel;
6° als de distributienetbeheerder zijn verplichtingen niet nakomt binnen de termijnen, vermeld in de punten 1° tot 5°, of als de Vlaamse Nutsregulator een beslissing heeft genomen tot weigering van het tariefvoorstel of tot weigering van het aangepaste tariefvoorstel, zijn voorlopige tarieven die de Vlaamse Nutsregulator oplegt, van kracht, tot de distributienetbeheerder zijn verplichtingen, vermeld in de punten 1° tot 5°, alsnog is nagekomen, tot alle rechtsmiddelen van de distributienetbeheerder of van de Vlaamse Nutsregulator zijn uitgeput, of tot over de twistpunten tussen de Vlaamse Nutsregulator en de distributienetbeheerder een akkoord wordt bereikt. De Vlaamse Nutsregulator is bevoegd om te besluiten tot passende compenserende maatregelen als de definitieve tarieven afwijken van de voorlopige tarieven.
```

### flemish-energy-decree-2009 p-1fc515686d71589290e77db1 (context by lk-ab3c253d-552b-40cb-a59a-8d9028da2711)

```text
§ 4. Onverminderd de mogelijkheid van de Vlaamse Nutsregulator om de tarieven gedurende de reguleringsperiode te allen tijde en in afwijking van de termijnen uit de procedure, vermeld in paragraaf 3, op eigen initiatief te wijzigen, kan een distributienetbeheerder, voor zover dat strikt noodzakelijk wordt geacht, binnen de reguleringsperiode een gemotiveerde vraag tot herziening van zijn tarieven ter goedkeuring voorleggen aan de Vlaamse Nutsregulator. Het gemotiveerd verzoek tot herziening van de tarieven houdt rekening met de tariefmethodologie, zonder de integriteit van de bestaande tariefstructuur te wijzigen. Het gemotiveerd verzoek tot herziening van de tarieven wordt door de distributienetbeheerder ingediend en door de Vlaamse Nutsregulator behandeld overeenkomstig de geldende procedure, vermeld in paragraaf 3.
```

### flemish-energy-decree-2009 p-bbcce2fe3da826a901feb9bd (context by lk-abf94503-3706-4b35-b654-630332e91879)

```text
§ 3. Jaarlijks rapporteert de Vlaamse Regering aan het Vlaams Parlement over de gesloten energiebeleidsovereenkomsten.
```

### flemish-energy-decree-2009 p-3e8e8046cf6395509a3f2bf7 (cited by lk-abf94503-3706-4b35-b654-630332e91879)

```text
De Vlaamse Regering kan een steunprogramma opstellen met tegemoetkomingen ten voordele van natuurlijke personen die niet in aanmerking komen voor een tegemoetkoming als onderneming voor :
1° de toepassing van energiezuinige producten, technieken en systemen;
2° een rationeel energiebeheer;
3° de toepassing van hernieuwbare energietechnologieën.
```

### flemish-energy-decree-2009 p-61087a4225f67341177b8384 (context by lk-abf94503-3706-4b35-b654-630332e91879)

```text
De Vlaamse Regering kan een steunprogramma opstellen met tegemoetkomingen ten voordele van ondernemingen voor :
1° de toepassing van energiezuinige producten, technieken en systemen;
2° een rationeel energiebeheer;
3° de toepassing van hernieuwbare energietechnologieën;
4° het ondernemen van haalbaarheidsstudies voor de toepassing van energiezuinige producten, technieken en systemen of voor de toepassing van hernieuwbare energietechnologieën.
```

### flemish-energy-decree-2009 p-0900f4302bf6ea1e65c7f08c (context by lk-ac85b269-8095-40f4-909a-5b347702a908)

```text
§1. De personeelsleden van het VEKA zijn bevoegd om de nodige controles met betrekking tot het energieprestatiecertificaat uit te voeren en om overtredingen van de bepalingen van hoofdstuk II van titel XI en de uitvoeringsbesluiten ervan op te sporen en vast te stellen door een verslag van vaststelling.
Om alle nodige opsporingen en vaststellingen te verrichten, hebben de vermelde personeelsleden toegang tot de bouwplaats en de gebouwen. Tot de bewoonde gebouwen hebben ze echter alleen toegang als ze aan een van de volgende voorwaarden voldoen:
1° ze hebben de voorafgaande en schriftelijke toestemming van de bewoner of een daartoe gemachtigd persoon gekregen;
2° ze werden ertoe voorafgaandelijk en schriftelijk gemachtigd door de politierechter. In dat geval hebben de genoemde personeelsleden alleen toegang tussen vijf uur 's morgens en eenentwintig uur 's avonds.
```

### flemish-energy-decree-2009 p-1825548ec8a57f7d57daf304 (cited by lk-ac85b269-8095-40f4-909a-5b347702a908)

```text
§ 2. Op eenvoudig verzoek krijgen de personeelsleden, vermeld in paragraaf 1, van de gemeente, het kadaster en de bewaarder der hypotheken, elk voor hun ambtsgebied, kosteloos toegang tot of een kopie van al de documenten betreffende de eigendom en het gebruik van gebouwen, die krachtens artikel 11.2.1, § 1, over een energieprestatiecertificaat dienen te beschikken.
De personeelsleden, vermeld in paragraaf 1, kunnen voor de unieke identificatie van de eigenaar van een gebouw, die krachtens artikel 11.2.1, § 1, over een energieprestatiecertificaat dient te beschikken, aan de gemeente of het kadaster het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opvragen en gebruiken.
Voor de verwerking van deze persoonsgegevens geldt een bewaartermijn die duurt tot vijf jaar na de dag waarop het dossier is afgesloten, en in elk geval een bewaartermijn van maximaal tien jaar. Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
```

### flemish-energy-decree-2009 p-d902a2464f154da476cdd9c0 (context by lk-ac85b269-8095-40f4-909a-5b347702a908)

```text
3. Afrondingsregels bij het bepalen van de administratieve geldboete
Bij het berekenen van de afwijkingen worden volgende afrondingen toegepast:
- De oppervlakte A (m2) wordt afgerond tot op twee cijfers na de komma;
- Het volume V (m3) wordt afgerond tot op drie cijfers na de komma;
- De warmtedoorgangscoëfficiënt U (W/m2.K) wordt afgerond tot op twee cijfers na de komma;
- De warmteweerstand R (m2.K/W) wordt afgerond tot op twee cijfers na de komma;
- Het K-peil (-) is een geheel getal;
- Het karakteristiek jaarlijks primair energieverbruik Ekarakteristiek jaarlijks primair energieverbruik (MJ) wordt afgerond tot een geheel getal;
- De indicator voor oververhitting I (Kh) wordt afgerond tot een natuurlijk getal;
- Het ventilatiedebiet V (m3/h) is een geheel getal;
- De jaarlijkse netto-energiebehoefte voor verwarming Q (kWh/m².jaar) wordt afgerond tot op twee cijfers na de komma.
- Het S-peil (kWh/m²) is een geheel getal.
```

### flemish-energy-decree-2009 p-dc0111287a8ad2bdcb606fa2 (context by lk-ace5999d-44cf-4e16-ad51-dc7825ef03ab)

```text
§ 3. De Vlaamse Regering kan nadere regels bepalen voor de na te leven voorwaarden, de dossiersamenstelling en de te volgen procedure.
```

### flemish-energy-decree-2009 p-ac7b6205303a0c239b869569 (cited by lk-ace5999d-44cf-4e16-ad51-dc7825ef03ab; excerpt; retrieve the complete passage with source.passages)

```text
[... 420 characters before]
 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de periode van tien jaar. Indien de installatie in aanmerking komt voor de minimumsteun, vermeld in artikel 7.1.6, en die periode langer is dan tien jaar, krijgt de installatie groenestroomcertificaten gedurende de periode dat de installatie in aanmerking komt voor de minimumsteun.
In afwijking van het tweede lid kan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, aan het VEKA een verlenging van de steunperiode, vermeld in het tweede lid, aanvragen uiterlijk zes maanden na het verstrijken van de periode, vermeld in het tweede lid voor de periode die nodig is om het aantal groenestroomcertificaten te ontvangen dat overeenkomt met het aantal groenestroomcertificaten, toe te kennen volgens het aantal vollasturen dat voor de betreffende projectcategorie en overeenstemmend met het initieel geïnstalleerde nominaal vermogen uit hernieuwbare energiebronnen werd gehanteerd, voor zover:
1° de installatie werd geïnstalleerd en uitgebaat volgens de regels van de kunst;
2° de opwekking van groene stroom niet gebeurt op basis van zonne-energie;
3° het aantal al ontvangen groenestroomcertificaten minstens 5 % ligt onder het aantal groenestroomcertificaten dat overeenkomt met het aantal vollasturen dat voor de betreffende projectcategorie en overeenstemmend met het initieel geïnstalleerde nominaal vermogen uit hernieuwbare energiebronnen werd gehanteerd.
In afwijking van het tweede en derde lid, krijgt een productie-installatie met startdatum voor 1 januari 2013 aanvullend een aantal groenestroomcertificaten gedurende de periode van vijf jaar na het verstrijken van de periode, vermeld in het tweede en derde lid, op basis van een bandingfactor die berekend is voor het deel van de oorspronkelijke investering of van eventuele extra investeringen in de installatie, dat op het moment van het verstrijken van de periode, vermeld in het tweede en derde lid, nog niet is afgeschreven. Ook indien er geen oorspronkelijke investering of extra investeringen zijn die nog niet zijn afgeschreven, wordt een bandingfactor berekend. Daarbij worden dan geen investeringskosten in rekening gebracht. De extra investeringen zijn uitgevoerd en in gebruik genomen voor 1 juli 2013. De waarde van de extra, nog niet volledig afgeschreven investeringen wordt enkel in rekening gebracht indien die minstens :
a) [... (vernietigd arrest Grondwettelijk Hof nr. 8/2014 van 23 januari 2014)]
b) 100.000 euro bedraagt; en
c) uitsluitend essentiële componenten betreft met het oog op groenestroomproductie.
Het aantal groenestroomcertificaten dat gedurende de periode, vermeld in het vierde lid, voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum voor 1 januari 2013 wordt toegekend, is gelijk aan 1, vermenigvuldigd met de voor die installatie van toepassing zijnde bandingfactor. De bandingfactor is in dit geval maximaal gelijk aan 1. De periode, vermeld in het vierde lid, kan eenmalig met vijf jaar worden verlengd voor zover nog altijd aan de voorwaarden, vermeld in het vierde lid wordt voldaan. Voor die nieuwe periode wordt een nieuwe bandingfactor berekend die maximaal gelijk is aan Btot voor het lopende kalenderjaar. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen kan aan het VEKA een verlenging van de steunperiode, vermeld in het vierde lid, aanvragen voor de eerste vijfjarige periode uiterlijk zes maanden na het verstrijken van de periode, vermeld in het tweede lid, indien geen verlenging op basis van het derde lid werd verkregen of uiterlijk zes maanden na het verstrijken van de termijn van verlenging, vermeld in het derde lid, indien wel een verlenging op basis van het derde lid werd verkregen, of als de aanvraag tot verlenging op basis van het derde lid door het VEKA werd geweigerd uiterlijk zes maanden vanaf die weigering. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen kan aan het VEKA een tweede vijfjarige periode, vermeld in dit lid, aanvragen uiterlijk zes maanden na het verstrijken van de eerste vijfjarige periode vermeld in het vierde lid.
Het VEKA oordeelt of een aanvraag, vermeld in het derde, vierde of vijfde lid, van de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen gegrond is. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen levert daarvoor de vereiste bewijsstukken aan het VEKA. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen stelt op eenvoudig verzoek alle benodigde aanvullende informatie aan het VEKA ter beschikking. Wanneer de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen een aanvraag tot verlenging, als vermeld in het vierde lid, indient zonder dat eerder een aanvraag tot verlenging, vermeld in het derde lid, werd ingediend, dan verliest deze installatie alle rechten tot verlenging van de steunperiode die ze kan verkrijgen op grond van het derde lid.
§1/1. Om de verlengingsaanvragen, vermeld in paragraaf 1, te behandelen en verwerken, betaalt de aanvrager vóór het indienen van de aanvraag een re tributie aan het Energiefonds, vermeld in artikel 3.2.1. De retributie bedraagt 4000 euro.
```

### flemish-energy-decree-2009 p-825cb6ff052f0bb67672f56b (context by lk-ace5999d-44cf-4e16-ad51-dc7825ef03ab)

```text
§ 2. Wat installaties betreft die elektriciteit opwekken uit hernieuwbare energiebronnen met startdatum vanaf 1 januari 2013 en gelegen in het Vlaamse Gewest, worden groenestroomcertificaten toegekend aan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen.
In afwijking van het eerste lid worden, als het fotovoltaïsch zonne-energiesysteem in aanmerking komt om te voldoen aan de verplichting, vermeld in artikel 11.1.3, geen groenestroomcertificaten toegekend voor de opwekking van de hoeveelheid elektriciteit uit zonne-energie die nodig is om aan die voorwaarde te voldoen. Voor de hoeveelheid elektriciteit die door het fotovoltaïsche zonne-energiesysteem wordt geproduceerd bovenop de hoeveelheid die nodig is om aan die verplichting, vermeld in artikel 11.1.3, te voldoen, worden wel groenestroomcertificaten toegekend.
Een installatie met startdatum vanaf 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de afschrijvingsperiode die in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie wordt gehanteerd.
Het aantal groenestroomcertificaten dat wordt toegekend voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum vanaf 1 januari 2013, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor.
De Vlaamse Regering kan de toekenning van groenestroomcertificaten ook beperken op basis van het aantal vollasturen die gehanteerd worden in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie. De Vlaamse Regering kan daarnaast voor nieuwe installaties en verlengingsaanvragen met betrekking tot de periodes, vermeld in artikel 7.1.1, § 1, vierde en vijfde lid, van bestaande installaties het aantal groenestroomcertificaten begrenzen tot een bepaalde hoeveelheid groenestroomcertificaten.
Bij productie-installaties voor fotovoltaïsche zonne-energie met startdatum vanaf 1 januari 2013 komen uitbreidingen die vanaf 1 september 2019 tot en met 31 december 2022 in dienst genomen zijn en die aangesloten zijn op hetzelfde toegangspunt, waarbij het gezamenlijke maximale vermogen van de omvormers van de installatie na de uitbreiding meer bedraagt dan 5 MW, niet in aanmerking voor het toekennen van groenestroomcertificaten, voor zover niet minstens 36 maanden verstreken zijn vanaf de ingebruikname van de installatie of de ingebruikname van de laatste uitbreiding op dat toegangspunt.
```

### flemish-energy-decree-2009 p-27025aab56b416d18e7fb364 (context by lk-ad6cb7da-2cb3-4f2e-b6e9-18943583a520)

```text
§ 1. De Vlaamse Nutsregulator kan, na voorafgaand stakeholdersoverleg, een ontwerp van technisch reglement opstellen voor het beheer van warmte- of koudenetten. Dat ontwerp van reglement wordt ter consultatie aan de marktpartijen voorgelegd.
```

### flemish-energy-decree-2009 p-a8962c1549b1c1b6dba399c4 (cited by lk-ad6cb7da-2cb3-4f2e-b6e9-18943583a520)

```text
§ 2. Het technisch reglement, vermeld in paragraaf 1, kan voor het beheer van, de toegang tot en de aansluiting op het net onder meer de volgende bepalingen bevatten:
1° de technische en operationele regels die verbonden zijn aan de taken die behoren tot het beheer van het warmte- of koudenet, vermeld in artikel 4/1.1.1;
2° de verplichtingen die opgelegd zijn aan warmte- of koudeproducenten, warmte- of koudeleveranciers, tussenpersonen bij de levering van thermische energie, afnemers van thermische energie, eindgebruikers van thermische energie, aanvragers van toegang tot het warmte- of koudenet en aanvragers van een aansluiting op het warmte- of koudenet, om de warmte- of koudenetbeheerder in staat te stellen zijn warmte- of koudenet zo kwaliteitsvol mogelijk te beheren, inclusief de vereisten die opgelegd zijn aan iedere warmte- of koudeleverancier in het Vlaamse Gewest;
3° de regels voor de uitwisseling van gegevens tussen de warmte- of koudebeheerders, de warmte- of koudeproducenten, de warmte- of koudeleveranciers, en de tussenpersonen bij de levering van thermische energie, afnemers van thermische energie, eindgebruikers van thermische energie;
4° de regels die opgelegd zijn aan warmte- of koudeleveranciers, tussenpersonen bij de levering van thermische energie en warmte- of koudenetbeheerders bij klantenwissels, verhuizing, bewoning naar een nieuwe of verzegelde woning, verzegeling, afsluiting, de beëindiging van een leveringscontract, de opname en rechtzetting van meterstanden en de allocatie en reconciliatie, inclusief de financiële verrekeningen;
5° de eventuele technische uitvoeringsregels bij openbaredienstverplichtingen die opgelegd zijn aan warmte- of koudeleveranciers, tussenpersonen bij de levering van thermische energie of warmte- of koudenetbeheerders op grond van dit decreet;
6° de informatieverplichtingen of de voorafgaande goedkeuring door de Vlaamse Nutsregulator van de operationele regels, de algemene voorwaarden, de typeovereenkomsten, de formulieren en de procedures die gebruikt worden door de warmte- of koudenetbeheerder ten aanzien van warmte- of koudeleveranciers , tussenpersonen bij de levering van thermische energie, afnemers van thermische energie en eindgebruikers van thermische energie;
7° de prioriteit die in voorkomend geval moet worden gegeven aan kwalitatieve warmte-krachtinstallaties en aan productie-installaties van groene warmte;
8° de verplichting voor de warmte- of koudenetbeheerders om informatie te verstrekken aan de Vlaamse Nutsregulator over de beoordeling die ze uitvoeren van het potentieel voor energie-efficiëntie van hun netinfrastructuur, in het bijzonder wat betreft vervoer van thermische energie, beheer van de belasting van het net en interoperabiliteit, en de aansluiting op installaties voor energieopwekking, inclusief de toegangsmogelijkheden voor micro-energiegeneratoren.
```

### flemish-energy-decree-2009 p-00b4e3e3c07c4334ba62850b (context by lk-ad6cb7da-2cb3-4f2e-b6e9-18943583a520)

```text
§ 3. Het technisch reglement, vermeld in paragraaf 1, is onderworpen aan de goedkeuring van de Vlaamse Regering. In voorkomend geval wordt de beslissing tot niet-goedkeuring onverwijld meegedeeld aan de Vlaamse Nutsregulator, die, rekening houdend met de opmerkingen van de Vlaamse Regering, de gevraagde aanpassingen verricht. Daarna wordt het technisch reglement opnieuw ter goedkeuring voorgelegd aan de Vlaamse Regering.
De technische reglementen treden pas in werking na de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-energy-decree-2009 p-a45050259a14c5d617c6cb0e (context by lk-ad7d8f78-c121-4e61-adb4-1cb5051a1f95)

```text
§ 2. De procedure omschreven in artikel 13.4.8 is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-bd8a28f7da5626fe4dac17c3 (cited by lk-ad7d8f78-c121-4e61-adb4-1cb5051a1f95)

```text
§ 1. In afwijking van artikel 10.1.3, § 1, kan de Vlaamse Regering voor verslaggevers die zich voor 1 januari 2015 als zodanig al in de energieprestatiedatabank geregistreerd hebben en die minstens één startverklaring of één EPB-aangifte ingediend hebben, uitzonderingen toestaan op de erkenningsvoorwaarden.
```

### flemish-energy-decree-2009 p-8f59e1d969695e84931599d6 (cited by lk-ad7d8f78-c121-4e61-adb4-1cb5051a1f95)

```text
§ 2. In afwijking van artikel 11.1.6/1, § 1, tweede lid, beschikken verslaggevers over een termijn tot en met 30 juni 2017 om de mandaten, functies of activiteiten die tot de onverenigbaarheid, vermeld in artikel 11.1.6/1, § 1, tweede lid, aanleiding geven neer te leggen, en om desgevallend hun statuten aan te passen. Als de verslaggever nalaat de onverenigbare mandaten of functies neer te leggen, dan kan het VEKA de erkenning intrekken.
```

### flemish-energy-decree-2009 p-821cde95edd32b050da68657 (context by lk-ad7d8f78-c121-4e61-adb4-1cb5051a1f95)

```text
Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die geïnstalleerd worden vanaf 1 januari 2021 moet de elektrische productie die geïnjecteerd wordt op het distributienet worden opgekocht.
Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die voor 1 januari 2021 werden geïnstalleerd en waarvoor een digitale meter is geplaatst, moet de elektrische productie die geïnjecteerd wordt op het distributienet, worden opgekocht.
De Vlaamse Regering bepaalt de nadere modaliteiten, en wie tegen welke minimumvergoeding moet opkopen.
```

