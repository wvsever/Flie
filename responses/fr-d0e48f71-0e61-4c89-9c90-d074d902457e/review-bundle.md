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
  "seconds": 18.8,
  "detail": "run by the remote factory executor at 3cbec1b46f666d6cc25491e38005ab529f0b3e5c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.5,
  "detail": "run by the remote factory executor at 3cbec1b46f666d6cc25491e38005ab529f0b3e5c"
 }
]
```

## lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d

- inputSha256: `b958c245ab2c25d526864dbfe59374a1401196b35374a77052951ad55ea200d8`
- dependencyDigests: `{}`
- passages: p-3ab8c8c096a20fac97f8fd66 (context), p-e571e655b5e613a0a76d0342 (cited), p-687c240e00982f442c81be8f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d","kind":"obligation","title":"REACH Article 38(1) — downstream-user reporting triggers","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e571e655b5e613a0a76d0342","quote":"Alvorens een downstreamgebruiker begint of doorgaat met een bepaald gebruik van een door een actor eerder in de toeleveringsketen overeenkomstig artikel 6 of 18 geregistreerde stof, deelt hij de in lid 2 van dit artikel genoemde informatie aan het Agentschap mee indien hij:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e571e655b5e613a0a76d0342","quote":"overeenkomstig artikel 37, lid 4, een chemischeveiligheidsrapport moet opstellen; of"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e571e655b5e613a0a76d0342","quote":"een beroep doet op de vrijstelling in artikel 37, lid 4, onder c) of onder f)."}],"actor":{"text":"Downstream user of a substance registered upstream under Article 6 or 18.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Report the information specified in Article 38(2) to ECHA where one of the specified reporting triggers applies.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Chemical safety report required under Article 37(4), or reliance on Article 37(4)(c) or (f) exemption.","evidenceIds":["e1","e2","e3"]}],"limitations":["Read Article 38(5) and Article 39(2) for quantity-related exemption and transitional timing; the introductory wording must not be used alone as a deadline.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-8c9680c7-e9ca-45f4-996e-83c9990b5b40

- inputSha256: `db1dca5ae43f7d20b412eb2c4593d547c360978d137b838517564c21d25115fc`
- dependencyDigests: `{}`
- passages: p-e571e655b5e613a0a76d0342 (context), p-687c240e00982f442c81be8f (cited), p-f4a2eef3daa1605daeeef493 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c9680c7-e9ca-45f4-996e-83c9990b5b40","kind":"obligation","title":"REACH Article 38(3) — update notified information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-687c240e00982f442c81be8f","quote":"Indien een wijziging optreedt in de overeenkomstig lid 1 gemelde informatie, past de downstreamgebruiker die informatie onverwijld aan."}],"actor":{"text":"Downstream user who has notified information under Article 38(1).","evidenceIds":["e1"]},"action":{"text":"Update the notified information when it changes.","evidenceIds":["e1"]},"conditions":[{"text":"Change in information previously notified under Article 38(1).","evidenceIds":["e1"]}],"timing":[{"text":"Without delay.","evidenceIds":["e1"]}],"limitations":["Verify Article 38(5) exceptions and Article 39 timing; no universal requirement to notify all chemical uses.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-de6d37ee-1aa1-4e5e-8ced-ab50ed21b604

- inputSha256: `08d113711a01c39f14946065d07870843002d1058585ca078e556d6c136957ca`
- dependencyDigests: `{}`
- passages: p-e571e655b5e613a0a76d0342 (context), p-687c240e00982f442c81be8f (cited), p-f4a2eef3daa1605daeeef493 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-de6d37ee-1aa1-4e5e-8ced-ab50ed21b604","kind":"obligation","title":"REACH Article 38(4) — different substance classification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-687c240e00982f442c81be8f","quote":"Indien zijn indeling van een stof afwijkt van die van zijn leverancier, meldt de downstreamgebruiker dat aan het Agentschap."}],"actor":{"text":"Downstream user whose substance classification differs from its supplier's.","evidenceIds":["e1"]},"action":{"text":"Notify ECHA of the difference.","evidenceIds":["e1"]},"conditions":[{"text":"Classification differs from the supplier's classification.","evidenceIds":["e1"]}],"limitations":["Check Article 38(5) quantity exemption and Article 39 timing. Do not equate workplace observations with a formal classification.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-08079669-03da-4a1f-9aa8-5a1bfbeb5234

- inputSha256: `a8ae95a99906488824022c920500a55fb2b8622341229f0612eb5c0479a541a0`
- dependencyDigests: `{}`
- passages: p-687c240e00982f442c81be8f (context), p-f4a2eef3daa1605daeeef493 (cited), p-190658e8f7d7a0c97aad37f7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-08079669-03da-4a1f-9aa8-5a1bfbeb5234","kind":"deadline","title":"REACH Article 39(2) — downstream-user Article 38 deadline","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4a2eef3daa1605daeeef493","quote":"Binnen zes maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 38 voldoen."}],"actor":{"text":"Downstream user receiving a registration number via a supplier safety data sheet.","evidenceIds":["e1"]},"action":{"text":"Comply with Article 38 reporting requirements where applicable.","evidenceIds":["e1"]},"conditions":[{"text":"Receipt of registration number communicated in the supplier safety data sheet.","evidenceIds":["e1"]}],"timing":[{"text":"Within six months of receipt.","evidenceIds":["e1"]}],"limitations":["Check the Article 38 reporting triggers and exemptions, including the specific-use quantity threshold; do not generate a universal reporting obligation.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-3ab8c8c096a20fac97f8fd66 (context by lk-287b5fd2)

```text
d)
door de downstreamgebruiker wordt een blootstellingsscenario toegepast of aanbevolen dat ten minste de voorwaarden omvat die beschreven zijn in het aan hem in het veiligheidsinformatieblad verstrekte blootstellingsscenario;
e)
de stof komt in een ►M3 mengsel ◄ voor in een lagere concentratie dan de concentraties die zijn vermeld in artikel 14, lid 2;
f)
de downstreamgebruiker gebruikt de stof voor onderzoek en ontwikkeling gericht op producten en procedés, en de risico's voor de gezondheid van de mens en voor het milieu worden afdoende beheerst, overeenkomstig de wettelijke voorschriften inzake de bescherming van werknemers en het milieu.
5.
Door elke downstreamgebruiker worden passende maatregelen vastgesteld, toegepast en, indien passend, aanbevolen om de risico's afdoende te beheersen die zijn vastgesteld in:
a)
de aan hem verstrekte veiligheidsinformatiebladen; of
b)
zijn eigen chemischeveiligheidsbeoordeling;
c)
enige informatie over risicobeheersmaatregelen die hem overeenkomstig artikel 32 is verstrekt.
6.
Wanneer een downstreamgebruiker geen chemischeveiligheidsrapport overeenkomstig lid 4, onder c), opstelt beoordeelt hij het gebruik van de stof, en treft hij passende risicobeheersmaatregelen om ervoor te zorgen dat de risico's voor de gezondheid van de mens en voor het milieu afdoende worden beheerst. Deze informatie wordt opgenomen in de door hem opgestelde veiligheidsinformatiebladen.
7.
Downstreamgebruikers zorgen ervoor dat hun chemischeveiligheidsrapporten steeds worden bijgewerkt en beschikbaar zijn.
8.
Het overeenkomstig lid 4 van dit artikel opgestelde chemischeveiligheidsrapport hoeft geen betrekking te hebben op de risico's voor de gezondheid van de mens die voortvloeien uit de in artikel 14, lid 5, vermelde vormen van eindgebruik.
```

### eu-reach-regulation-1907-2006 p-e571e655b5e613a0a76d0342 (cited by lk-287b5fd2, lk-8c9680c7, lk-de6d37ee)

```text
Artikel 38
Verplichting voor downstreamgebruikers om informatie te melden
1.
Alvorens een downstreamgebruiker begint of doorgaat met een bepaald gebruik van een door een actor eerder in de toeleveringsketen overeenkomstig artikel 6 of 18 geregistreerde stof, deelt hij de in lid 2 van dit artikel genoemde informatie aan het Agentschap mee indien hij:
a)
overeenkomstig artikel 37, lid 4, een chemischeveiligheidsrapport moet opstellen; of
b)
een beroep doet op de vrijstelling in artikel 37, lid 4, onder c) of onder f).
2.
De downstreamgebruiker vermeldt de volgende informatie:
a)
zijn identiteit en contactgegevens overeenkomstig punt 1.1 van bijlage VI;
b)
de in artikel 20, lid 3, bedoelde registratienummers, indien beschikbaar;
c)
de identiteit van de stoffen overeenkomstig de punten 2.1 tot en met 2.3.4 van bijlage VI;
d)
de identiteit van de fabrikant(en), de importeur(s), of andere leverancier(s) overeenkomstig punt 1.1 van bijlage VI;
e)
een beknopte algemene beschrijving van de vormen van gebruik overeenkomstig punt 3.5 van bijlage VI, alsmede van de voorwaarden voor de vormen van gebruik;
```

### eu-reach-regulation-1907-2006 p-687c240e00982f442c81be8f (cited by lk-287b5fd2, lk-8c9680c7, lk-de6d37ee, lk-08079669)

```text
f)
tenzij de downstreamgebruiker gebruikmaakt van de uitzondering van artikel 37, lid 4, onder c), een voorstel voor aanvullende proeven op gewervelde dieren, indien hij die nodig acht om zijn chemischeveiligheidsbeoordeling aan te vullen.
3.
Indien een wijziging optreedt in de overeenkomstig lid 1 gemelde informatie, past de downstreamgebruiker die informatie onverwijld aan.
4.
Indien zijn indeling van een stof afwijkt van die van zijn leverancier, meldt de downstreamgebruiker dat aan het Agentschap.
5.
De meldingsplicht van de leden 1 tot en met 4 van dit artikel geldt niet voor stoffen die de downstreamgebruiker als zodanig of in een ►M3 mengsel ◄ in hoeveelheden van minder dan 1 ton per jaar voor dat specifieke gebruik gebruikt, tenzij de downstreamgebruiker gebruikmaakt van de uitzondering van artikel 37, lid 4, onder c).
```

### eu-reach-regulation-1907-2006 p-f4a2eef3daa1605daeeef493 (cited by lk-8c9680c7, lk-de6d37ee, lk-08079669)

```text
Artikel 39
Toepassing van de verplichtingen voor downstreamgebruikers
1.
Binnen twaalf maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 37 voldoen.
2.
Binnen zes maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 38 voldoen.
TITEL VI
BEOORDELING
HOOFDSTUK 1
Dossierbeoordeling
```

### eu-reach-regulation-1907-2006 p-190658e8f7d7a0c97aad37f7 (context by lk-08079669)

```text
Artikel 40
Onderzoek van testvoorstellen
▼M3
1.
Het Agentschap onderzoekt elk testvoorstel uiteengezet in een registratie of een rapport van een downstreamgebruiker ten behoeve van de verstrekking van de in de bijlagen IX en X vermelde informatie voor een stof. Prioriteit wordt gegeven aan de registratie van stoffen die PBT-, zPzB-, sensibiliserende en/of kankerverwekkende, mutagene en voor de voortplanting giftige (CMR) eigenschappen hebben of kunnen hebben, en van stoffen in hoeveelheden van meer dan 100 ton per jaar met gebruik dat resulteert in wijdverspreide en diffuse blootstelling, mits zij voldoen aan de criteria voor indeling in een of meer van de volgende gevarenklassen of categorieën van bijlage I bij Verordening (EG) nr. 1272/2008:
a)
de gevarenklassen 2.1 tot en met 2.4, 2.6 en 2.7, 2.8 typen A en B, 2.9, 2.10, 2.12, 2.13 categorieën 1 en 2, 2.14 categorieën 1 en 2, en 2.15 typen A tot en met F;
b)
de gevarenklassen 3.1 tot en met 3.6, 3.7 schadelijke effecten op de seksuele functie en de vruchtbaarheid of de ontwikkeling, 3.8 andere effecten dan een narcotische werking, 3.9 en 3.10;
c)
gevarenklasse 4.1;
d)
gevarenklasse 5.1.
▼C1
2.
Informatie in verband met testvoorstellen waarin testen met gewervelde dieren voorkomen, worden gepubliceerd op de website van het Agentschap. Het Agentschap publiceert op zijn website de naam van de stof, het gevaarseindpunt waarvoor de test met gewervelde dieren wordt voorgesteld, en de uiterste datum waarop eventuele informatie van derde partijen is vereist. Het Agentschap verzoekt derde partijen om, in de door het Agentschap voorgeschreven vorm, wetenschappelijk valide informatie en studies met betrekking tot de toepasselijke stof en het eindpunt naar graad van gevaarlijkheid waarop het testvoorstel betrekking heeft binnen 45 dagen na de publicatiedatum in te dienen. Bij de vaststelling van zijn besluit overeenkomstig lid 3 houdt het Agentschap rekening met alle ontvangen wetenschappelijk valide informatie en studies.
3.
Het Agentschap stelt op basis van het in lid 1 bedoelde onderzoek een ontwerp op van een van de volgende besluiten, dat volgens de procedure van de artikelen 50 en 51 wordt vastgesteld:
a)
een besluit waarbij de betrokken registranten of downstreamgebruikers worden verplicht de voorgestelde test uit te voeren en waarbij een uiterste termijn wordt gesteld voor de indiening van de samenvatting van de testresultaten, of de uitgebreide onderzoekssamenvatting, indien vereist overeenkomstig bijlage I;
```

