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
  "seconds": 7.4,
  "detail": "run by the remote factory executor at 9102c3caaacc5dc7ec092fd02d690147dc161881"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.2,
  "detail": "run by the remote factory executor at 9102c3caaacc5dc7ec092fd02d690147dc161881"
 }
]
```

## lk-ed299e8f-9a50-4bc3-b6f9-647f0e92e55c

- inputSha256: `1ae2c3a6c2d8152843ce6ae45308aa458ad10ae6b7776855f7d583ca8faf5732`
- dependencyDigests: `{}`
- passages: p-e5d0a9e4b11877d83c9fb178 (context), p-c104dc3a25c3c7fa91c1b676 (cited), p-3322fd2f0a6771672b0a6645 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ed299e8f-9a50-4bc3-b6f9-647f0e92e55c","kind":"deadline","title":"REACH Article 31(8) — first delivery of safety data sheet","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c104dc3a25c3c7fa91c1b676","quote":"Een veiligheidsinformatieblad wordt gratis op papier of elektronisch verstrekt uiterlijk op de datum waarop de stof of het mengsel voor het eerst is geleverd."}],"actor":{"text":"Supplier required to provide a safety data sheet.","evidenceIds":["e1"]},"action":{"text":"Supply the sheet free of charge on paper or electronically.","evidenceIds":["e1"]},"conditions":[{"text":"A safety data sheet is required under Article 31.","evidenceIds":["e1"]}],"timing":[{"text":"No later than the date of first delivery.","evidenceIds":["e1"]}],"limitations":["This timing rule does not itself determine whether a sheet is required; check Article 31(1)–(4) and Annex II.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-f3ed4130-874d-4c12-8d90-37a0caef1c3e

- inputSha256: `2f0da6c5eb1aaf978cd6e61fd84dd685d106559ca62af6a940c00a2b7e8df0c1`
- dependencyDigests: `{}`
- passages: p-e5d0a9e4b11877d83c9fb178 (context), p-c104dc3a25c3c7fa91c1b676 (cited), p-3322fd2f0a6771672b0a6645 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f3ed4130-874d-4c12-8d90-37a0caef1c3e","kind":"obligation","title":"REACH Article 31(9) — safety data sheet updates","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c104dc3a25c3c7fa91c1b676","quote":"De leveranciers passen het onverwijld aan in de volgende gevallen:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c104dc3a25c3c7fa91c1b676","quote":"zodra er nieuwe informatie die van invloed kan zijn op de risicobeheersmaatregelen of nieuwe informatie over de gevaren beschikbaar komt;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c104dc3a25c3c7fa91c1b676","quote":"zodra een autorisatie is verleend of geweigerd;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c104dc3a25c3c7fa91c1b676","quote":"zodra een beperking is opgelegd."}],"actor":{"text":"Supplier of a safety data sheet.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Update the safety data sheet.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"New information affecting risk management or hazards; authorisation granted or refused; or a restriction imposed.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"Without delay.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Check the remaining Article 31(9) wording on supplying the updated sheet to previous recipients.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-ea7b0dc8-230e-45c1-bc60-2372517faf32

- inputSha256: `357bb967570882d68546eebfd9fe6225048783703b46e126419064dc5e21d4f3`
- dependencyDigests: `{}`
- passages: p-3322fd2f0a6771672b0a6645 (context), p-87a45f3b3b6510e099eb0a9e (cited), p-cb2becad2c0a1f877a0eb532 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ea7b0dc8-230e-45c1-bc60-2372517faf32","kind":"obligation","title":"REACH Article 32(1)(c)–(d) — information when no safety data sheet is required","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-87a45f3b3b6510e099eb0a9e","quote":"die geen veiligheidsinformatieblad overeenkomstig artikel 31 hoeft in te dienen, verstrekt de afnemer de volgende informatie:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-87a45f3b3b6510e099eb0a9e","quote":"de bijzonderheden van eventuele krachtens titel VIII opgelegde beperkingen;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-87a45f3b3b6510e099eb0a9e","quote":"andere beschikbare toepasselijke informatie over de stof die nodig is voor de vaststelling en toepassing van passende risicobeheersmaatregelen"}],"actor":{"text":"Supplier of a substance on its own or in a mixture not required to provide a safety data sheet under Article 31.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Communicate applicable Title VIII restriction details and available relevant risk-management information to the recipient.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"No safety data sheet required under Article 31.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 32(1)(a) and (b) specify additional information. Check first-delivery and update duties in Article 32(2) and (3).","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-e5d0a9e4b11877d83c9fb178 (context by lk-ed299e8f, lk-f3ed4130)

```text
5.
brandbestrijdingsmaatregelen;
6.
maatregelen bij accidenteel vrijkomen van de stof of het ►M3 mengsel ◄ ;
7.
hantering en opslag;
8.
maatregelen ter beheersing van blootstelling/persoonlijke bescherming;
9.
fysische en chemische eigenschappen;
10.
stabiliteit en reactiviteit;
11.
toxicologische informatie;
12.
ecologische informatie;
13.
instructies voor verwijdering;
14.
informatie met betrekking tot het vervoer;
```

### eu-reach-regulation-1907-2006 p-c104dc3a25c3c7fa91c1b676 (cited by lk-ed299e8f, lk-f3ed4130)

```text
15.
wettelijk verplichte informatie;
16.
overige informatie.
7.
Alle actoren in de toeleveringsketen die overeenkomstig artikel 14 of 37 een chemischveiligheidsrapport moeten opstellen, nemen de relevante blootstellingsscenario's (met inbegrip van de gebruiks- en de blootstellingscategorieën, naargelang het geval) op in een bijlage bij het veiligheidsinformatieblad met de geïdentificeerde vormen van gebruik, waarin de specifieke omstandigheden zijn opgenomen die uit de toepassing van bijlage XI, punt 3, voortvloeien.
Elke downstreamgebruiker neemt de relevante blootstellingsscenario's op en gebruikt andere relevante informatie uit het hem verstrekte veiligheidsinformatieblad bij het opstellen van zijn eigen veiligheidsinformatieblad voor geïdentificeerde vormen van gebruik.
Elke distributeur verstrekt relevante blootstellingsscenario's en gebruikt andere relevante informatie uit het hem verstrekte veiligheidsinformatieblad bij het opstellen van zijn eigen veiligheidsinformatieblad voor vormen van gebruik waarvoor hij overeenkomstig artikel 37, lid 2, informatie heeft verstrekt.
▼M3
8.
Een veiligheidsinformatieblad wordt gratis op papier of elektronisch verstrekt uiterlijk op de datum waarop de stof of het mengsel voor het eerst is geleverd.;
▼C1
9.
De leveranciers passen het onverwijld aan in de volgende gevallen:
a)
zodra er nieuwe informatie die van invloed kan zijn op de risicobeheersmaatregelen of nieuwe informatie over de gevaren beschikbaar komt;
b)
zodra een autorisatie is verleend of geweigerd;
c)
zodra een beperking is opgelegd.
```

### eu-reach-regulation-1907-2006 p-3322fd2f0a6771672b0a6645 (context by lk-ed299e8f, lk-f3ed4130, lk-ea7b0dc8)

```text
De nieuwe gedagtekende versie van de informatie, voorzien van de vermelding „Herziening van ... (datum)”, wordt gratis op papier of elektronisch verstrekt aan alle eerdere afnemers aan wie zij de stof of het ►M3 mengsel ◄ in de voorafgaande twaalf maanden hebben geleverd. Elke aanpassing na de registratie bevat het registratienummer.
▼M3
10.
Indien stoffen in de periode tussen de inwerkingtreding van Verordening (EG) nr. 1272/2008 en 1 december 2010 overeenkomstig die verordening worden ingedeeld, kan die indeling samen met de indeling overeenkomstig Richtlijn 67/548/EEG in het veiligheidsinformatieblad worden opgenomen.
Van 1 december 2010 tot 1 juni 2015 wordt in de veiligheidsinformatiebladen voor stoffen zowel de indeling overeenkomstig Richtlijn 67/548/EEG als die overeenkomstig Verordening (EG) nr. 1272/2008 vermeld.
Indien mengsels in de periode tussen de inwerkingtreding van Verordening (EG) nr. 1272/2008 en 1 juni 2015 overeenkomstig die verordening worden ingedeeld, kan die indeling samen met de indeling overeenkomstig Richtlijn 1999/45/EG in het veiligheidsinformatieblad worden opgenomen. Tot 1 juni 2015 wordt de indeling van stoffen of mengsels die zowel ingedeeld als geëtiketteerd zijn overeenkomstig Verordening (EG) nr. 1272/2008 evenwel samen met de indeling van de stof, het mengsel of de bestanddelen daarvan overeenkomstig Richtlijn 67/548/EEG, respectievelijk Richtlijn 1999/45/EG in het veiligheidsinformatieblad opgenomen.
▼C1
```

### eu-reach-regulation-1907-2006 p-87a45f3b3b6510e099eb0a9e (cited by lk-ea7b0dc8)

```text
Artikel 32
Verplichting om aan de verdere toeleveringsketen informatie door te geven over stoffen als zodanig of in ►M3 mengsels ◄ waarvoor geen veiligheidsinformatieblad vereist is
1.
Elke leverancier van een stof als zodanig of in een ►M3 mengsel ◄ die geen veiligheidsinformatieblad overeenkomstig artikel 31 hoeft in te dienen, verstrekt de afnemer de volgende informatie:
a)
de in artikel 20, lid 3, bedoelde registratienummers, indien beschikbaar, voor elke stof waarvoor krachtens onderdeel b), c) of d) van dit lid informatie wordt verstrekt;
b)
een vermelding of de stof autorisatieplichtig is en de bijzonderheden van eventuele in deze toeleveringsketen krachtens titel VII verleende of geweigerde autorisaties;
c)
de bijzonderheden van eventuele krachtens titel VIII opgelegde beperkingen;
d)
andere beschikbare toepasselijke informatie over de stof die nodig is voor de vaststelling en toepassing van passende risicobeheersmaatregelen, inclusief de specifieke omstandigheden die uit de toepassing van bijlage XI, punt 3, voortvloeien.
2.
De in lid 1 bedoelde informatie wordt gratis op papier of elektronisch verstrekt uiterlijk bij de eerste levering van een stof als zodanig of in een ►M3 mengsel ◄ na 1 juni 2007.
3.
De leveranciers passen deze informatie onverwijld aan in de volgende gevallen:
a)
zodra er nieuwe informatie die van invloed kan zijn op de risicobeheersmaatregelen of nieuwe informatie over de gevaren beschikbaar komt;
b)
zodra een autorisatie is verleend of geweigerd;
```

### eu-reach-regulation-1907-2006 p-cb2becad2c0a1f877a0eb532 (context by lk-ea7b0dc8)

```text
c)
zodra een beperking is opgelegd.
Voorts wordt de bijgewerkte informatie gratis op papier of elektronisch verstrekt aan alle eerdere afnemers aan wie zij de stof of het ►M3 mengsel ◄ in de voorafgaande twaalf maanden hebben geleverd. Elke aanpassing na de registratie bevat het registratienummer.
```

