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
  "seconds": 16.4,
  "detail": "run by the remote factory executor at 77b0ab4378470041498a21f4c180fc92651f155f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 77b0ab4378470041498a21f4c180fc92651f155f"
 }
]
```

## lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3

- inputSha256: `46b10388d8296b12fb656b7cf88cb648a39e1344e3a9fb7a4b44a215b9efa94c`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-9f2afd28412b0dcad3c3f6d7 (cited), eu-machinery-regulation-2023-1230/p-77bddf82d72443804e719841 (cited), eu-machinery-regulation-2023-1230/p-addd611650199f295220ac63 (context), eu-machinery-regulation-2023-1230/p-399e6c6ef5accefd2a2a9def (context), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (cited), eu-machinery-regulation-2023-1230/p-e0d0a91bb6a3937aacdbac87 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3","kind":"obligation","title":"Partly completed machinery: safe transport and component masses","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-77bddf82d72443804e719841","quote":"instructies met het oog op het veilig vervoeren, verplaatsen en opslaan van de niet voltooide machine, met vermelding van de massa en de verschillende onderdelen ervan, indien deze regelmatig afzonderlijk moeten worden vervoerd;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-9f2afd28412b0dcad3c3f6d7","quote":"Iedere montagehandleiding moet, indien van toepassing, ten minste de volgende informatie bevatten:"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-817127f1b6d13ffc79ccd89e","quote":"Fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de montagehandleiding in bijlage XI."}],"actor":{"text":"Manufacturer preparing assembly instructions for partly completed machinery","evidenceIds":["e1","e3"]},"action":{"text":"Supply instructions for safe transport, handling and storage, indicating mass of the partly completed machinery and its various parts when those parts regularly need separate transport.","evidenceIds":["e1"]},"conditions":[{"text":"Parts transported separately on a regular basis trigger the component mass information.","evidenceIds":["e1"]},{"text":"The assembly instructions for partly completed machinery (Annex XI) contain this information where applicable.","evidenceIds":["e2","e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: Article 11(7) first sentence added as evidence: manufacturers ensure that partly completed machinery is accompanied by the Annex XI assembly instructions; Annex XI point 2(i) sets this content item of those instructions."]}
```

## lk-8c6312ab-355e-40c3-839f-f29e2bed2636

- inputSha256: `329c7383572336a31643fd5a6cc1a211f4849cfa9217cebe8da4860de50f60a3`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-09320fff757e20c748f67c46 (context), eu-machinery-regulation-2023-1230/p-2e08b0506fe2aa93d2aeaca6 (cited), eu-machinery-regulation-2023-1230/p-14bf2a541758b9d75ddae6c6 (context), eu-machinery-regulation-2023-1230/p-75458fb16b5d66401f615e46 (context), eu-machinery-regulation-2023-1230/p-5cfd5955a831fa874906bf0e (cited), eu-machinery-regulation-2023-1230/p-6ce89b4a15961aac8fc30b2b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c6312ab-355e-40c3-839f-f29e2bed2636","kind":"obligation","title":"Regulation: declaration of conformity responsibility","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-2e08b0506fe2aa93d2aeaca6","quote":"Deze conformiteitsverklaring wordt op geheel eigen verantwoording van de fabrikant verstrekt."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-2e08b0506fe2aa93d2aeaca6","quote":"De EU-conformiteitsverklaring moet de onderstaande informatie bevatten:"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-5cfd5955a831fa874906bf0e","quote":"Door de EU-conformiteitsverklaring op te stellen, neemt de fabrikant de verantwoordelijkheid op zich voor de overeenstemming van de machine of het verwante product met de eisen van deze verordening."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-5cfd5955a831fa874906bf0e","quote":"De EU-conformiteitsverklaring komt qua structuur overeen met het model in bijlage V, deel A"}],"actor":{"text":"Manufacturer issuing the EU declaration of conformity.","evidenceIds":["e1","e3"]},"action":{"text":"Include in the EU declaration of conformity the statement that it is issued under the sole responsibility of the manufacturer (Annex V, Part A, point 4).","evidenceIds":["e1","e2","e4"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: Action reworded as a required content item of the EU declaration of conformity (Annex V, Part A, lead-in and point 4). Under Article 21(2) the declaration follows the structure of the Annex V, Part A model (evidence e4); under Article 21(4) the manufacturer, by drawing up the declaration, assumes responsibility for conformity with the Regulation (evidence e3)."]}
```

## lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9

- inputSha256: `2fcf6822e0b23ccf9c6ef630e7f74e83d13d51b63409621fa5e9e6a374e48ca1`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-554cb1fd2c55719410786eea (cited), eu-machinery-regulation-2023-1230/p-7e7a58aef811847b5e2bde20 (cited), eu-machinery-regulation-2023-1230/p-175441637636aa3749e2e1e0 (context), eu-machinery-regulation-2023-1230/p-c3866b07ceaa4a20d95d95b5 (context), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (context), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9","kind":"reference","title":"Annex II falling object protective structures","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-7e7a58aef811847b5e2bde20","quote":"15. Constructies ter bescherming tegen vallende voorwerpen (FOPS)."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-554cb1fd2c55719410786eea","quote":"Constructies ter bescherming tegen vallende voorwerpen (FOPS)."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"Categorieën van machines of verwante producten waarvoor een van de in artikel 25, lid 3, bedoelde procedures moet worden gevolgd"}],"actor":{"text":"Operator assessing safety component category","evidenceIds":["e1"]},"action":{"text":"Recognise falling-object protective structures (FOPS) as listed both in Annex II (indicative list of safety components, point 15) and in Annex I, Part B, point 19 (categories for which one of the Article 25(3) procedures must be followed).","evidenceIds":["e1","e2","e3"]},"limitations":["Navigational or source-context reference only; not a standalone executable legal obligation. Check the operative text and applicable version.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: Annex I, Part B, point 19 listing of falling-object protective structures (FOPS) added (evidence e2 and e3): one of the conformity assessment procedures of Article 25(3) must be followed for them. This reference record does not state which procedure applies in a given case."]}
```

## lk-9b486c27-265b-4d86-b1b4-805218d4a9ea

- inputSha256: `adc3bd7fead3919380bfa6edb97cc5f7a006e76da16fc3df2e28dcf392b2d26e`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-f1cf743e40b136bc2d0e9af5 (context), eu-machinery-regulation-2023-1230/p-fc53959bd4cf97f1a57c02f1 (cited), eu-machinery-regulation-2023-1230/p-8c2baed394c540d0c3698fd5 (context), eu-machinery-regulation-2023-1230/p-20dcd5e1902bd61cb845a859 (context), eu-machinery-regulation-2023-1230/p-eb2dacab1225dd1cdf18d9f5 (cited), eu-machinery-regulation-2023-1230/p-2bee6b0adce3fb4132cc4c12 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9b486c27-265b-4d86-b1b4-805218d4a9ea","kind":"obligation","title":"Monitored operational stop with power maintained","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fc53959bd4cf97f1a57c02f1","quote":"Indien om operationele redenen een stopopdracht moet worden gegeven die de energievoorziening van de aandrijvingen niet onderbreekt, moet de stoptoestand worden bewaakt en gehandhaafd."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-eb2dacab1225dd1cdf18d9f5","quote":"Punt 1.2.4 is niet van toepassing op de verplaatsingsfunctie."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Monitor and maintain stopped state when operational reasons require a stop command without interrupting drive energy supply.","evidenceIds":["e1"]},"conditions":[{"text":"Operational need for stop with drive energy maintained.","evidenceIds":["e1"]}],"exceptions":[{"text":"Point 1.2.4 (stopping) does not apply to the travel function of machinery (Annex III point 3.3.3).","evidenceIds":["e2"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the Annex III point 3.3.3 exception: point 1.2.4, which contains this requirement, does not apply to the travel function; point 3.3.3 sets separate slowing-down, stopping, braking and parking requirements for self-propelled machinery."]}
```

## lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3

- inputSha256: `0b4a4b52c26e52cbd928b77d6fff85a2cd5a18b6a33c123b020e7b8eb01107ec`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-f918dfc73ca602fb10df4708 (context), eu-machinery-regulation-2023-1230/p-c6eb612e62971498c4bd4cbf (cited), eu-machinery-regulation-2023-1230/p-7f2386768b3b0e08a11cdd0e (cited), eu-machinery-regulation-2023-1230/p-4f462fe5560cb7231bccf53f (context), eu-machinery-regulation-2023-1230/p-ea6e049386eec56992ca7ab2 (cited), eu-machinery-regulation-2023-1230/p-9a18a603c35e4e8000788c41 (context), eu-machinery-regulation-2023-1230/p-df437e3373b26629916c80a3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3","kind":"exception","title":"Crisis machinery: national exceptional authorisation","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-c6eb612e62971498c4bd4cbf","quote":"In afwijking van artikel 25 kan een lidstaat op grond van een naar behoren gemotiveerd verzoek van een marktdeelnemer toestemming verlenen voor het in de handel brengen of het in bedrijf stellen op het grondgebied van die lidstaat"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-c6eb612e62971498c4bd4cbf","quote":"waarvoor de in artikel 25 bedoelde conformiteitsbeoordelingsprocedures die de betrokkenheid van een aangemelde instantie vereisen, niet zijn uitgevoerd"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-c6eb612e62971498c4bd4cbf","quote":"aan alle toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III is voldaan"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ea6e049386eec56992ca7ab2","quote":"De artikelen 25 ter tot en met 25 sexies van deze verordening zijn alleen van toepassing indien de Commissie op grond van artikel 28 van Verordening (EU) 2024/2747 een uitvoeringshandeling met betrekking tot onder deze verordening vallende machines en verwante producten heeft vastgesteld."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ea6e049386eec56992ca7ab2","quote":"De artikelen 25 ter tot en met 25 sexies van deze verordening zijn alleen van toepassing op machines en verwante producten die op grond van artikel 18, lid 4, van Verordening (EU) 2024/2747 als crisisrelevante goederen zijn aangemerkt."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ea6e049386eec56992ca7ab2","quote":"De artikelen 25 ter tot en met 25 sexies van deze verordening zijn alleen van toepassing tijdens de noodfase voor de interne markt die overeenkomstig artikel 18 van Verordening (EU) 2024/2747 is geactiveerd."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-c6eb612e62971498c4bd4cbf","quote":"van specifieke machines of verwante producten die zijn opgenomen in de in artikel 25 bis, lid 1, bedoelde uitvoeringshandeling"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-c6eb612e62971498c4bd4cbf","quote":"Zolang een in lid 2 of lid 3 bedoelde uitvoeringshandeling niet is vastgesteld, is de door een bevoegde nationale autoriteit in één lidstaat verleende vergunning alleen geldig op het grondgebied van die lidstaat en op het grondgebied van alle andere lidstaten waarvan de bevoegde nationale autoriteiten de geldigheid van die vergunning hebben erkend vóór de vaststelling van een dergelijke uitvoeringshandeling."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-7f2386768b3b0e08a11cdd0e","quote":"een einddatum van de geldigheid van de vergunning, die niet later mag vallen dan de laatste dag van de periode waarvoor de noodfase voor de interne markt is geactiveerd overeenkomstig artikel 18 van Verordening (EU) 2024/2747;"},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-7f2386768b3b0e08a11cdd0e","quote":"In afwijking van de artikelen 4, 23 en 24 worden machines of verwante producten waarvoor overeenkomstig lid 1 van dit artikel een vergunning is verleend, niet voorzien van de CE-markering en is artikel 4 daarop niet van toepassing."}],"actor":{"text":"Member State receiving a duly reasoned economic operator request.","evidenceIds":["e1","e2","e3"]},"action":{"text":"May authorise, on that Member State's territory, the placing on the market or putting into service of specific machinery or related products listed in the Article 25 bis(1) implementing act for which the Article 25 conformity assessment procedures requiring a notified body have not been carried out, where compliance with all applicable essential health and safety requirements of Annex III has been demonstrated in accordance with the procedures referred to in the authorisation. Until a Union implementing act under Art. 25 quater(2) or (3) is adopted, the authorisation is valid only on that Member State's territory and on the territory of Member States whose competent authorities recognised it (Art. 25 quater(4)).","evidenceIds":["e1","e2","e3","e7","e8"]},"conditions":[{"text":"The Commission has adopted an implementing act under Article 28 of Regulation (EU) 2024/2747 concerning machinery and related products covered by Regulation (EU) 2023/1230, and the specific products are listed in that implementing act (Art. 25 bis(1); Art. 25 quater(1)).","evidenceIds":["e4","e7"]},{"text":"The machinery or related products are designated as crisis-relevant goods under Article 18(4) of Regulation (EU) 2024/2747 (Art. 25 bis(2)).","evidenceIds":["e5"]},{"text":"Only during the internal market emergency mode activated under Article 18 of Regulation (EU) 2024/2747 (Art. 25 bis(3)).","evidenceIds":["e6"]},{"text":"A duly reasoned request from an economic operator, and demonstration that all applicable essential health and safety requirements of Annex III are met in accordance with the procedures referred to in the authorisation (Art. 25 quater(1)).","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"In derogation from Articles 4, 23 and 24, machinery or related products authorised under Art. 25 quater(1) do not carry the CE marking and Article 4 does not apply to them (Art. 25 quater(7)).","evidenceIds":["e10"]}],"timing":[{"text":"Each authorisation states an end date of validity, no later than the last day of the period for which the internal market emergency mode is activated under Article 18 of Regulation (EU) 2024/2747 (Art. 25 quater(6)(c)).","evidenceIds":["e9"]}],"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Regulation (EU) 2023/1230 generally applies from 20 January 2027; exceptions, including crisis amendments and their effective dates, require separate verification. Do not equate manufacturer requirements with ordinary site employer duties.","LR5 improvement 2026-12-26: conditions now state all three Art. 25 bis(1)-(3) prerequisites (implementing act under Art. 28 of Regulation (EU) 2024/2747, designation as crisis-relevant goods under its Art. 18(4), activated internal market emergency mode under its Art. 18); action states the territorial scope of Art. 25 quater(1); timing states the end-date rule of Art. 25 quater(6)(c). Action also states the interim territorial validity of Art. 25 quater(4); exceptions state the CE-marking derogation of Art. 25 quater(7). Chapter IV bis was inserted by Regulation (EU) 2024/2748 (marked M1 in the archived consolidated text); neither Regulation (EU) 2024/2748 nor Regulation (EU) 2024/2747 is archived, so the application date of the inserted chapter and whether any implementing act, designation or emergency mode exists remain UNKNOWN."]}
```

## lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9

- inputSha256: `33f4e41aae677b4106affe7d3da9ad32f5ef3ce0691135cd887a4bd712639898`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-3248d79f6f4f2145d3f103c4 (context), eu-machinery-regulation-2023-1230/p-5784f793e5a2863ad21b4ec6 (cited), eu-machinery-regulation-2023-1230/p-2fea25b6d33a34e80a7239de (cited), eu-machinery-regulation-2023-1230/p-399e6c6ef5accefd2a2a9def (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9","kind":"obligation","title":"Regulation: Module H CE marking and notified body identification","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-5784f793e5a2863ad21b4ec6","quote":"5.1. De fabrikant moet overeenkomstig deze verordening de vereiste CE-markering en, onder verantwoordelijkheid van de in punt 3.1 bedoelde aangemelde instantie, het identificatienummer van die instantie aanbrengen op elk afzonderlijk product dat aan de toepasselijke eisen van deze verordening voldoet."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-2fea25b6d33a34e80a7239de","quote":"De in punten 3.1, 3.5, 5 en 6 vervatte verplichtingen van de fabrikant kunnen namens en onder de verantwoordelijkheid van de fabrikant worden vervuld door de gemachtigde van de fabrikant, op voorwaarde dat zij in het mandaat gespecificeerd zijn."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision; the manufacturer's authorised representative may fulfil this obligation on behalf and under the responsibility of the manufacturer where specified in the mandate (Annex IX point 8).","evidenceIds":["e1","e2"]},"action":{"text":"Affix required CE marking and, under responsibility of notified body referred to in point 3.1, its identification number to each individual product satisfying applicable Regulation requirements.","evidenceIds":["e1"]},"conditions":[{"text":"Full quality assurance module H; product satisfies applicable requirements.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: actor now records that Annex IX point 8 allows the authorised representative to fulfil the point 5 obligations on behalf and under the responsibility of the manufacturer where the mandate specifies them."]}
```

## lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d

- inputSha256: `4401e21a09a394c9af19d7ce74889e9e66f34f20bb9d189e8d33d29515cc8169`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-f1cf743e40b136bc2d0e9af5 (context), eu-machinery-regulation-2023-1230/p-fc53959bd4cf97f1a57c02f1 (cited), eu-machinery-regulation-2023-1230/p-8c2baed394c540d0c3698fd5 (context), eu-machinery-regulation-2023-1230/p-20dcd5e1902bd61cb845a859 (context), eu-machinery-regulation-2023-1230/p-eb2dacab1225dd1cdf18d9f5 (cited), eu-machinery-regulation-2023-1230/p-2bee6b0adce3fb4132cc4c12 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d","kind":"obligation","title":"Stop command priority","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fc53959bd4cf97f1a57c02f1","quote":"De stopopdracht aan de machine of het verwante product moet voorrang hebben op startopdrachten."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-eb2dacab1225dd1cdf18d9f5","quote":"Punt 1.2.4 is niet van toepassing op de verplaatsingsfunctie."}],"actor":{"text":"Manufacturer designing machinery controls","evidenceIds":["e1"]},"action":{"text":"Ensure stop commands take priority over start commands.","evidenceIds":["e1"]},"exceptions":[{"text":"Point 1.2.4 (stopping) does not apply to the travel function of machinery (Annex III point 3.3.3).","evidenceIds":["e2"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the Annex III point 3.3.3 exception: point 1.2.4, which contains this requirement, does not apply to the travel function; point 3.3.3 sets separate slowing-down, stopping, braking and parking requirements for self-propelled machinery."]}
```

## lk-a5dd84a4-3788-46a1-8884-2e770553c1d9

- inputSha256: `90526df088daece460fd13a39312907653675c0be918c08c07e24fd6450f1006`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-49d3530850faec79943018a5 (context), eu-machinery-regulation-2023-1230/p-b3ad709470042de5f5b142d1 (cited), eu-machinery-regulation-2023-1230/p-3e3e9852e8b16d78265f85ec (context), eu-machinery-regulation-2023-1230/p-f0dc3b14c6d2a25cd24c4bb3 (context), eu-machinery-regulation-2023-1230/p-f37b26ad2cd5044b3162bb03 (cited), eu-machinery-regulation-2023-1230/p-bca7cd1444230586cce761ad (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a5dd84a4-3788-46a1-8884-2e770553c1d9","kind":"obligation","title":"Regulation: prevention of lifting load deviation and unexpected free fall","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-b3ad709470042de5f5b142d1","quote":"Machines en verwante producten moeten zo zijn ontworpen en gebouwd dat de lasten niet op gevaarlijke wijze uit hun baan of onverwachts in een vrije val kunnen geraken, zelfs niet wanneer de krachtbron geheel of gedeeltelijk uitvalt of wanneer de bediener ophoudt de machine te bedienen."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f37b26ad2cd5044b3162bb03","quote":"Machines of verwante producten waaraan risico’s in verband met hijs- of hefverrichtingen verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4)."}],"actor":{"text":"Manufacturer of machinery or related products presenting hazards due to lifting operations (Annex III Part 4).","evidenceIds":["e1","e2"]},"action":{"text":"Design and build machinery so loads cannot dangerously leave their path or unexpectedly free-fall, even during total or partial power failure or when the operator ceases operating the machinery.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: actor narrowed to machinery or related products presenting hazards due to lifting operations, the scope of Annex III Part 4 in which this requirement sits."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-regulation-2023-1230 p-9f2afd28412b0dcad3c3f6d7 (cited by lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3)

```text
4.
Keuring
Een door de fabrikant gekozen aangemelde instantie moet de nodige onderzoeken en tests verrichten of laten verrichten als omschreven in de desbetreffende geharmoniseerde normen en/of gemeenschappelijke specificaties, of gelijkwaardige tests, om te controleren of de machine of het verwante product voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen in bijlage III bij deze richtlijn. Indien er geen geharmoniseerde normen en/of gemeenschappelijke specificaties zijn, moet de aangemelde instantie in kwestie over de te verrichten passende tests beslissen.
De aangemelde instantie moet een certificaat afgeven voor de verrichte onderzoeken en tests en haar identificatienummer aanbrengen op de goedgekeurde machine of het verwante product, of dit onder haar verantwoordelijkheid laten aanbrengen.
De fabrikant moet tot ten minste tien jaar na het in de handel brengen van de machine of het verwante product de certificaten ter beschikking houden van de desbetreffende nationale autoriteiten.
5.
CE-markering en EU-conformiteitsverklaring
5.1. De fabrikant moet de in artikel 10, lid 2, omschreven vereiste CE-markering, alsmede, onder verantwoordelijkheid van in punt 4 bedoelde aangemelde instantie, het identificatienummer van die instantie aanbrengen op de machine die of het verwante product dat voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen in bijlage III.
5.2. De fabrikant moet een schriftelijke EU-conformiteitsverklaring opstellen en deze verklaring tot ten minste tien jaar na het in de handel brengen of in bedrijf stellen van de machine of het verwante product ter beschikking van de nationale autoriteiten houden. In de EU-conformiteitsverklaring moet worden aangegeven op welke machine of welk verwant product de verklaring betrekking heeft.
Een kopie van de EU-conformiteitsverklaring moet aan de relevante autoriteiten worden verstrekt indien zij daarom verzoeken.
6.
Gemachtigde
De in de punten 2.1 en 5 vervatte verplichtingen van de fabrikant kunnen worden vervuld door een gemachtigde die namens en onder verantwoordelijkheid van de fabrikant handelt, op voorwaarde dat die verplichtingen in het mandaat zijn gespecificeerd.
BIJLAGE XI
MONTAGEHANDLEIDING VOOR NIET VOLTOOIDE MACHINES
1. De montagehandleiding voor niet voltooide machines moet een beschrijving bevatten van de voorwaarden waaraan moet worden voldaan om ervoor te zorgen dat de niet voltooide machine correct in de machine of andere niet voltooide machine of uitrusting wordt ingebouwd en dat de machine of andere niet voltooide machine of uitrusting waarin de niet voltooide machine is ingebouwd de gezondheid en veiligheid van personen en, in voorkomend geval, huisdieren en eigendommen en, indien van toepassing, het milieu niet in gevaar brengt.
2. De handleiding moet relevante informatie bevatten die moet worden gebruikt in de gebruiksaanwijzing van de machine of de andere niet voltooide machine of uitrusting waarin de niet voltooide machine moet worden gemonteerd. Iedere montagehandleiding moet, indien van toepassing, ten minste de volgende informatie bevatten:
a)
een algemene beschrijving van de niet voltooide machine;
b)
```

### eu-machinery-regulation-2023-1230 p-77bddf82d72443804e719841 (cited by lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3)

```text
de tekeningen, schema’s, beschrijvingen en toelichtingen die nodig zijn om de niet voltooide machine in te bouwen in de afgewerkte machine, die te onderhouden en te repareren en om de correcte werking ervan te controleren;
c)
waarschuwingen betreffende te ontraden gebruik van de niet voltooide machine dat, naar uit ervaring is gebleken, van de machine kan worden gemaakt;
d)
instructies voor de montage, installatie en aansluiting van de machine, met inbegrip van tekeningen, schema’s en de bevestigingsmiddelen, en aanduiding van het chassis of de installatie waarop de niet voltooide machine moet worden gemonteerd;
e)
informatie over lawaai of trillingen die door het inbouwen waarschijnlijk zullen afnemen;
f)
informatie over de essentiële gezondheids- en veiligheidseisen in bijlage III die op de niet voltooide machine van toepassing zijn;
g)
de essentiële kenmerken van de gereedschappen die op de niet voltooide machine kunnen worden gemonteerd;
h)
de voorwaarden waaronder de niet voltooide machine voldoet aan de stabiliteitseis tijdens gebruik, vervoer, montage en ontmanteling, alsmede wanneer deze buiten bedrijf is, tijdens tests en bij voorzienbare storingen;
i)
instructies met het oog op het veilig vervoeren, verplaatsen en opslaan van de niet voltooide machine, met vermelding van de massa en de verschillende onderdelen ervan, indien deze regelmatig afzonderlijk moeten worden vervoerd;
j)
de te volgen werkwijze bij ongevallen of storingen; indien het optreden van een blokkering waarschijnlijk is, de werkwijze om de blokkering van de uitrusting zonder risico te verhelpen;
k)
de beschrijving van de afstellings- en onderhoudswerkzaamheden die de gebruiker moet verrichten alsook het in acht te nemen preventieve onderhoud waarbij rekening moet worden gehouden met het ontwerp;
l)
```

### eu-machinery-regulation-2023-1230 p-addd611650199f295220ac63 (context by lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3)

```text
instructies met het oog op het veilig afstellen en onderhouden van de niet voltooide machine, met inbegrip van de daarbij te nemen beschermingsmaatregelen;
m)
specificaties betreffende de te gebruiken vervangingsonderdelen, indien deze van invloed zijn op de gezondheid en de veiligheid van de bedieners;
n)
een duidelijke beschrijving van de versie van de montagehandleiding die overeenkomt met het niet voltooide machinemodel.
Indien de niet voltooide machine bestemd is om te worden gebruikt in machines waarop bijlage III, hoofdstukken 2 tot en met 6, van toepassing is, moet de montagehandleiding ook relevante informatie bevatten die in de gebruiksaanwijzing voor deze machine moet worden gebruikt.
3. De montagehandleiding voor niet voltooide machines moet de EU-inbouwverklaring, of het internetadres of de machineleesbare code om de EU-inbouwverklaring te raadplegen, bevatten.
BIJLAGE XII
CONCORDANTIETABEL
Richtlijn 2006/42/EG
Deze verordening
```

### eu-machinery-regulation-2023-1230 p-399e6c6ef5accefd2a2a9def (context by lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3, lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9)

```text
Met “conformiteit op basis van eenheidskeuring” wordt de conformiteitsbeoordelingsprocedure bedoeld waarbij de fabrikant de verplichtingen in de punten 2, 3 en 5 nakomt en op geheel eigen verantwoording garandeert en verklaart dat de machine of het verwante product waarop punt 4 van toepassing is, voldoet aan de in bijlage III vermelde essentiële gezondheids- en veiligheidseisen.
2.
Technische documentatie
De fabrikant moet de technische documentatie samenstellen en deze ter beschikking stellen van de in punt 4 bedoelde aangemelde instantie. Aan de hand van deze documentatie moet kunnen worden beoordeeld of de machine of het verwante product voldoet aan de relevante essentiële gezondheids- en veiligheidseisen in bijlage III, en de documentatie moet een adequate risicoanalyse en -beoordeling omvatten. De technische documentatie moet de toepasselijke essentiële gezondheids- en veiligheidseisen vermelden en – voor zover relevant voor de beoordeling – het ontwerp, het vervaardigen en de werking van de machine of het verwante product bestrijken.
De technische documentatie moet, indien van toepassing, ten minste de volgende elementen bevatten:
a)
naam en adres van de fabrikant en, indien de aanvraag door de gemachtigde van de fabrikant wordt ingediend, naam en adres van de gemachtigde;
b)
de technische documentatie voor de te vervaardigen machine-eenheid of verwante producteenheid.
Bovendien moet de technische documentatie, indien van toepassing, ten minste het volgende bevatten:
i)
de in bijlage IV, deel A, punten a) tot en met g), genoemde elementen;
ii)
de documentatie over het kwaliteitssysteem; en
iii)
een schriftelijke verklaring dat er geen gelijkluidende aanvraag bij een andere aangemelde instantie is ingediend.
2.1 De fabrikant moet tot ten minste tien jaar na het in de handel brengen van de machine of het verwante product de technische documentatie ter beschikking houden van de desbetreffende nationale autoriteiten.
3.
Fabricage
De fabrikant moet alle nodige maatregelen nemen om ervoor te zorgen dat het fabricageproces en de monitoring daarvan waarborgt dat de vervaardigde machine of het verwante product voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen in bijlage III bij deze verordening.
```

### eu-machinery-regulation-2023-1230 p-ba72fc77938e68cf91a9bcc3 (context by lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3)

```text
op de machine of het verwante product of, wanneer dit niet mogelijk is, op de verpakking ervan of in een begeleidend document aangeven hoe de digitale gebruiksaanwijzing kan worden geraadpleegd;
b)
de gebruiksaanwijzing ter beschikking stellen in een formaat dat de gebruiker in staat stelt de gebruiksaanwijzing af te drukken, te downloaden en op een elektronisch apparaat op te slaan zodat hij of zij deze te allen tijde kan raadplegen, met name bij een storing van de machine of het verwante product; dit vereiste geldt ook wanneer de gebruiksaanwijzing is geïntegreerd in de software van de machine of het verwante product;
c)
de gebruiksaanwijzing online toegankelijk maken gedurende de verwachte levensduur van de machine of het verwante product en gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht.
Indien de gebruiker hier bij de aankoop om vraagt, verstrekt de fabrikant de gebruiksaanwijzing echter binnen een maand kosteloos op papier.
In het geval van machines of verwante producten die bestemd zijn voor niet-professionele gebruikers of die onder redelijkerwijs voorzienbare omstandigheden door niet-professionele gebruikers kunnen worden gebruikt, ook al zijn zij niet voor hen bestemd, verstrekt de fabrikant op papier de veiligheidsinformatie die essentieel is om de machine of het verwante product in bedrijf te stellen en op een veilige manier te gebruiken.
De gebruiksaanwijzing, de veiligheidsinformatie en de in bijlage III vervatte informatie worden opgesteld in een voor gebruikers gemakkelijk te begrijpen taal, zoals bepaald door de betrokken lidstaat, en zijn duidelijk, begrijpelijk en leesbaar.
8.
De fabrikanten zorgen ervoor dat de machine of het verwante product vergezeld gaat van de in bijlage V, deel A, beschreven EU-conformiteitsverklaring of zij vermelden, als alternatief, het internetadres waarop of de machineleesbare code waarmee die EU-conformiteitsverklaring kan worden geraadpleegd in de gebruiksaanwijzing en de informatie als bepaald in bijlage III.
De digitale EU-conformiteitsverklaring wordt online toegankelijk gemaakt gedurende de verwachte levensduur van de machine of het verwante product en in elk geval gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld.
9.
Fabrikanten die van mening zijn of redenen hebben om aan te nemen dat een door hen in de handel gebrachte of in bedrijf gestelde machine of een door hen in de handel gebracht of in bedrijf gesteld verwant product niet in overeenstemming is met deze verordening, nemen onmiddellijk de nodige corrigerende maatregelen om die machine of dat verwante product in overeenstemming te brengen, uit de handel te nemen of terug te roepen, zoals van toepassing. Indien de machine of het verwante product een risico oplevert voor de gezondheid of veiligheid van personen en indien passend huisdieren of eigendommen, alsook in voorkomend geval voor het milieu, brengen de fabrikanten bovendien onmiddellijk de bevoegde nationale autoriteiten van de lidstaten waar zij de machine of het verwante product op de markt hebben aangeboden of in bedrijf hebben gesteld hiervan op de hoogte, waarbij zij in het bijzonder de niet-conformiteit en alle getroffen corrigerende maatregelen in detail beschrijven.
10.
Indien een bevoegde nationale autoriteit daar een met redenen omkleed verzoek toe doet, verstrekken de fabrikanten haar op papier of in digitale vorm alle informatie en documentatie die nodig is om de overeenstemming van de machine of het verwante product met deze verordening aan te tonen, in een taal die die autoriteit gemakkelijk kan begrijpen. Op verzoek van die autoriteit verlenen zij medewerking aan alle maatregelen die worden genomen om de risico’s van de machine die of het verwante product dat zij in de handel hebben gebracht of in bedrijf hebben gesteld, weg te nemen.
```

### eu-machinery-regulation-2023-1230 p-817127f1b6d13ffc79ccd89e (cited by lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3)

```text
Artikel 11
Verplichtingen van fabrikanten van niet voltooide machines
1.
Wanneer fabrikanten een niet voltooide machine in de handel brengen, waarborgen zij dat deze overeenkomstig de relevante essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd.
2.
Alvorens niet voltooide machines in de handel te brengen, stellen fabrikanten de in bijlage IV, deel B, beschreven technische documentatie op.
Wanneer in de in bijlage IV, deel B, beschreven technische documentatie is aangetoond dat een niet voltooide machine voldoet aan de relevante essentiële veiligheids- en gezondheidseisen van bijlage III, stellen fabrikanten de EU-inbouwverklaring op overeenkomstig artikel 22.
3.
De fabrikanten houden de technische documentatie en de EU-inbouwverklaring gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht ter beschikking van de markttoezichtautoriteiten. In voorkomend geval wordt de in de technische documentatie opgenomen broncode of programmeerlogica op een met redenen omkleed verzoek ter beschikking gesteld van de bevoegde nationale autoriteiten, mits zij die broncode of programmeerlogica nodig hebben om de overeenstemming met de relevante essentiële gezondheids- en veiligheidseisen van bijlage III te controleren.
4.
Fabrikanten zorgen ervoor dat zij beschikken over procedures om de conformiteit van een in serie geproduceerde niet voltooide machine met deze verordening te blijven waarborgen. Er wordt terdege rekening gehouden met veranderingen in het productieproces, het ontwerp of de kenmerken van de niet voltooide machine en veranderingen in de geharmoniseerde normen, in andere technische specificaties of in de gemeenschappelijke specificaties als bedoeld in artikel 20, die als referentie dienen om de conformiteit van een niet voltooide machine te verklaren of te verifiëren.
5.
De fabrikanten zorgen ervoor dat op de niet voltooide machines die zij in de handel brengen, minstens een aanduiding van de niet voltooide machine, het bouwjaar, dat wil zeggen het jaar waarin het productieproces werd afgerond, het model en de serie of het type en elk bestaand partij- of serienummer, dan wel een ander bestaand identificatiemiddel, is aangebracht, of wanneer dit door de omvang of aard van de niet voltooide machine niet mogelijk is, dat de vereiste informatie op de verpakking of in een bij de niet voltooide machine gevoegd document is vermeld.
6.
De fabrikanten vermelden hun naam, geregistreerde handelsnaam of geregistreerd handelsmerk en hun postadres en website, e-mailadres of andere digitale contactgegevens waarop zij bereikbaar zijn op de niet voltooide machine, of wanneer dit niet mogelijk is, op de verpakking of in een bij de niet voltooide machine gevoegd document. Het adres vermeldt één plaats waar contact kan worden opgenomen met de fabrikant. De contactgegevens worden gesteld in een taal die de persoon die de niet voltooide machine in een machine inbouwt, en de markttoezichtautoriteiten gemakkelijk kunnen begrijpen.
7.
Fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de montagehandleiding in bijlage XI.
De montagehandleiding mag door de fabrikant worden verstrekt in digitaal formaat.
Wanneer de montagehandleiding wordt verstrekt in digitaal formaat, doet de fabrikant het volgende:
a)
```

### eu-machinery-regulation-2023-1230 p-e0d0a91bb6a3937aacdbac87 (context by lk-8bcfbab4-fb38-44da-a28e-963f1aa4fda3)

```text
op de niet voltooide machine of, wanneer dit niet mogelijk is, op de verpakking ervan of in een begeleidend document aangeven hoe de digitale montagehandleiding kan worden geraadpleegd;
b)
de gebruiksaanwijzing ter beschikking stellen in een formaat dat de persoon die de niet voltooide machine in een machine inbouwt, in staat stelt de montagehandleiding af te drukken, te downloaden en op een elektronisch apparaat op te slaan zodat hij of zij deze te allen tijde kan raadplegen, met name bij een storing van de niet voltooide machine; dit vereiste geldt ook wanneer de montagehandleiding is geïntegreerd in de software van de niet voltooide machine;
c)
de montagehandleiding online toegankelijk maken gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht.
Indien de persoon die de niet voltooide machine in een machine inbouwt hierom verzoekt op het ogenblik van aankoop, verstrekt de fabrikant de montagehandleiding echter binnen een maand kosteloos op papier.
De montagehandleiding wordt opgesteld in een voor de persoon die de niet voltooide machine in een machine inbouwt, gemakkelijk te begrijpen taal, zoals bepaald door de betrokken lidstaat, en is duidelijk, begrijpelijk en leesbaar.
8.
De fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de in bijlage V, deel B, beschreven EU-inbouwverklaring of, als alternatief, vermelden zij het internetadres waarop of de machineleesbare code waarmee die EU-inbouwverklaring kan worden geraadpleegd in de montagehandleiding als bepaald in bijlage XI.
Digitale EU-inbouwverklaringen worden online toegankelijk gemaakt gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht.
9.
Fabrikanten die van mening zijn of redenen hebben om aan te nemen dat een door hen in de handel gebrachte niet voltooide machine niet in overeenstemming is met deze verordening, nemen onmiddellijk de nodige corrigerende maatregelen om die niet voltooide machine in overeenstemming te brengen, uit de handel te nemen of terug te roepen, zoals van toepassing. Indien de niet voltooide machine een risico oplevert in verband met de relevante essentiële gezondheids- en veiligheidseisen, brengen de fabrikanten bovendien onmiddellijk de bevoegde nationale autoriteiten van de lidstaten waar zij de niet voltooide machine op de markt hebben aangeboden hiervan op de hoogte, waarbij zij in het bijzonder de niet-conformiteit en alle genomen corrigerende maatregelen in detail beschrijven.
10.
Indien een bevoegde nationale autoriteit daar een met redenen omkleed verzoek toe doet, verstrekken de fabrikanten haar op papier of in digitale vorm alle informatie en documentatie die nodig is om de overeenstemming van de niet voltooide machine met deze verordening aan te tonen, in een taal die die autoriteit gemakkelijk kan begrijpen. Op verzoek van die autoriteit verlenen zij medewerking aan alle maatregelen die worden genomen om de risico’s in verband met de relevante essentiële gezondheids- en veiligheidseisen van de niet voltooide machines die zij in de handel hebben gebracht, weg te nemen.
```

### eu-machinery-regulation-2023-1230 p-09320fff757e20c748f67c46 (context by lk-8c6312ab-355e-40c3-839f-f29e2bed2636)

```text
f)
wanneer geharmoniseerde normen of gemeenschappelijke specificaties niet of slechts gedeeltelijk zijn toegepast, een beschrijving van de andere technische specificaties die zijn toegepast om te voldoen aan alle toepasselijke essentiële gezondheids- en veiligheidseisen;
g)
rapporten en/of resultaten van de ontwerpberekeningen, tests, inspecties en onderzoeken die zijn uitgevoerd om de overeenstemming van de niet voltooide machine met de toepasselijke essentiële gezondheids- en veiligheidseisen te controleren;
h)
een beschrijving van de middelen die de fabrikant bij de productie van de niet voltooide machine heeft gebruikt om de overeenstemming van de niet voltooide machine met de ontwerpspecificaties te garanderen;
i)
een kopie van de in bijlage XI vermelde montagehandleiding voor de niet voltooide machine;
j)
in geval van in serie vervaardigde niet voltooide machines, de interne bepalingen die worden toegepast om de overeenstemming van de niet voltooide machines met de toepasselijke essentiële gezondheids- en veiligheidseisen te handhaven;
k)
de broncode of de programmeringslogica van de veiligheidssoftware, indien een bevoegde nationale autoriteit die nodig heeft om de overeenstemming met de essentiële gezondheids- en veiligheidseisen van bijlage III te controleren en zij daar een met redenen omkleed verzoek toe doet;
l)
voor met sensoren gevoede, op afstand aangedreven of autonome niet voltooide machines, indien de veiligheidsgerelateerde handelingen worden gestuurd door sensorgegevens, een beschrijving, in voorkomend geval, van de algemene kenmerken, mogelijkheden en beperkingen van het systeem, de gegevens en de ontwikkelings-, test- en valideringsprocessen die zijn gebruikt;
m)
de resultaten van onderzoek en tests met betrekking tot de componenten, het toebehoren of de niet voltooide machine die de fabrikant heeft uitgevoerd om vast te stellen of deze qua ontwerp en bouw veilig gemonteerd en ingebouwd kan worden.
BIJLAGE V
EU-CONFORMITEITSVERKLARING EN EU-INBOUWVERKLARING
DEEL A
EU-conformiteitsverklaring van machines en verwante producten nr. … ( 6 )
```

### eu-machinery-regulation-2023-1230 p-2e08b0506fe2aa93d2aeaca6 (cited by lk-8c6312ab-355e-40c3-839f-f29e2bed2636)

```text
De EU-conformiteitsverklaring moet de onderstaande informatie bevatten:
1.
De machine of het verwante product (product, type, model, partij of serienummer) of de substantieel gewijzigde machine of het verwante product.
2.
Naam en adres van de fabrikant en, indien van toepassing, de gemachtigde van de fabrikant.
3.
Voor hijs- of hefmachines die bestemd zijn om permanent in een gebouw of een constructie te worden geïnstalleerd en die niet in de bedrijfsruimten van de fabrikant maar alleen op de plaats van gebruik kunnen worden gemonteerd, het adres van die plaats.
4.
Deze conformiteitsverklaring wordt op geheel eigen verantwoording van de fabrikant verstrekt.
5.
Voorwerp van de verklaring (beschrijving aan de hand waarvan de machine of het verwante product kan worden getraceerd; deze kan, indien nodig voor de identificatie van de machine of het verwante product, een voldoende duidelijke afbeelding in kleur omvatten).
6.
Het in punt 5 bedoelde voorwerp van de verklaring is in overeenstemming met de volgende harmonisatiewetgeving van de Unie.
7.
Referentiegegevens van de in artikel 20, lid 1, bedoelde geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties die werden toegepast, met vermelding van de datum van de bekendmaking van de referentie van geharmoniseerde normen in het Publicatieblad van de Europese Unie of van de gemeenschappelijke specificatie, of andere technische specificaties waarop de conformiteitsverklaring betrekking heeft, met vermelding van de datum van de desbetreffende specificatie. Bij gedeeltelijk toegepaste geharmoniseerde normen of gemeenschappelijke specificaties moet in de EU-conformiteitsverklaring worden gespecificeerd welke delen werden toegepast.
8.
Indien van toepassing: “De aangemelde instantie … (naam, nummer) … heeft het EU-typeonderzoek (module B) verricht en het certificaat van EU-typeonderzoek … (verwijzing naar dat certificaat) afgegeven, gevolgd door conformiteit met het type op basis van interne productiecontrole (module C) of conformiteit op basis van eenheidskeuring (module G) of volledige kwaliteitsborging (module H)”.
9.
Indien van toepassing: “De machine of het verwante product is onderworpen aan de conformiteitsbeoordelingsprocedure op basis van interne productiecontrole (module A)”.
10.
```

### eu-machinery-regulation-2023-1230 p-14bf2a541758b9d75ddae6c6 (context by lk-8c6312ab-355e-40c3-839f-f29e2bed2636)

```text
Aanvullende informatie:
Ondertekend voor en namens: …
(plaats en datum van afgifte):
(naam, functie) (handtekening):
DEEL B
EU-inbouwverklaring betreffende niet voltooide machines nr. … ( 7 )
De inbouwverklaring bevat de volgende gegevens:
1.
Niet voltooide machine (product, type, model, partij of serienummer).
2.
Naam en adres van de fabrikant en, indien van toepassing, de gemachtigde van de fabrikant.
3.
Deze inbouwverklaring wordt op geheel eigen verantwoording van de fabrikant verstrekt.
4.
Voorwerp van de verklaring (beschrijving aan de hand waarvan de niet voltooide machine kan worden getraceerd: deze kan, indien nodig voor de identificatie van de niet voltooide machine, een voldoende duidelijke afbeelding in kleur omvatten).
5.
Een zin om te verklaren welke essentiële gezondheids- en veiligheidseisen van bijlage III bij Verordening (EU) 2023/1230 van het Europees Parlement en de Raad ( 8 ) toegepast en vervuld zijn, waarin wordt vermeld dat de relevante technische documenten overeenkomstig bijlage IV, deel B, zijn opgesteld, alsmede in voorkomend geval een conformiteitsverklaring van de niet voltooide machine met andere toepasselijke harmonisatiewetgeving van de Unie.
6.
Referentiegegevens van de in artikel 20, lid 1, bedoelde geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties die werden toegepast, met vermelding van de datum van de norm of gemeenschappelijke specificatie, of andere technische specificaties waarop de conformiteitsverklaring betrekking heeft, met vermelding van de datum van de desbetreffende specificatie. Bij gedeeltelijk toegepaste geharmoniseerde normen of gemeenschappelijke specificaties moet in de EU-inbouwverklaring worden gespecificeerd welke delen werden toegepast.
7.
```

### eu-machinery-regulation-2023-1230 p-75458fb16b5d66401f615e46 (context by lk-8c6312ab-355e-40c3-839f-f29e2bed2636)

```text
4.
Alvorens de in lid 3 bedoelde ontwerpuitvoeringshandeling op te stellen, stelt de Commissie het in artikel 22 van Verordening (EU) nr. 1025/2012 bedoelde comité ervan in kennis dat zij van oordeel is dat aan de voorwaarden van lid 3 is voldaan.
5.
Bij het opstellen van de in lid 3 bedoelde ontwerpuitvoeringshandeling houdt de Commissie rekening met de standpunten van de relevante instanties of de deskundigengroep en raadpleegt zij naar behoren alle relevante belanghebbenden.
6.
Een binnen het toepassingsgebied van deze verordening vallend product dat overeenstemt met de gemeenschappelijke specificaties die zijn vastgesteld bij de in lid 3 bedoelde uitvoeringshandelingen, of delen daarvan, wordt geacht in overeenstemming te zijn met de essentiële gezondheids- en veiligheidseisen van bijlage III die onder die gemeenschappelijke specificaties of delen daarvan vallen.
7.
Wanneer een geharmoniseerde norm door een Europese normalisatieorganisatie wordt vastgesteld en aan de Commissie wordt voorgesteld met het oog op de bekendmaking van de referentie ervan in het Publicatieblad van de Europese Unie, beoordeelt de Commissie de geharmoniseerde norm overeenkomstig Verordening (EU) nr. 1025/2012. Wanneer de referentie van een geharmoniseerde norm in het Publicatieblad van de Europese Unie wordt bekendgemaakt, trekt de Commissie de in lid 3 bedoelde uitvoeringshandelingen of delen daarvan die dezelfde essentiële gezondheids- en veiligheidseisen bestrijken als die geharmoniseerde norm, in.
8.
Wanneer een lidstaat van oordeel is dat een gemeenschappelijke specificatie niet volledig aan de essentiële veiligheids- en gezondheidseisen van bijlage III voldoet, stelt hij de Commissie daarvan in kennis door middel van een gedetailleerde toelichting. De Commissie beoordeelt die gedetailleerde toelichting en kan de uitvoeringshandeling tot vaststelling van de gemeenschappelijke specificatie in kwestie indien nodig wijzigen.
9.
Machines en verwante producten die zijn gecertificeerd of waarvoor een conformiteitsverklaring is afgegeven in het kader van een overeenkomstig Verordening (EU) 2019/881 vastgestelde cyberbeveiligingscertificeringsregeling waarvan de referenties in het Publicatieblad van de Europese Unie zijn bekendgemaakt, worden geacht in overeenstemming te zijn met de essentiële gezondheids- en veiligheidseisen van bijlage III, punten 1.1.9 en 1.2.1, wat betreft de bescherming tegen corruptie en de veiligheid en betrouwbaarheid van controlesystemen, voor zover die eisen onder het cyberbeveiligingscertificaat, de conformiteitsverklaring of delen daarvan vallen.
▼M2
10.
Totdat er, op grond van dit artikel, naar geharmoniseerde normen of gemeenschappelijke specificaties wordt verwezen of deze worden vastgesteld met betrekking tot AI-systemen met een hoog risico, worden AI-systemen met een hoog risico die binnen het toepassingsgebied van deze verordening vallen en voldoen aan de desbetreffende geharmoniseerde normen waarnaar wordt verwezen, of gemeenschappelijke specificaties die zijn vastgesteld op grond van respectievelijk artikel 40 en artikel 41 van Verordening (EU) 2024/1689, geacht in overeenstemming te zijn met de essentiële gezondheids- en veiligheidsvereisten van bijlage III bij deze verordening met betrekking tot AI-systemen met een hoog risico.
▼B
```

### eu-machinery-regulation-2023-1230 p-5cfd5955a831fa874906bf0e (cited by lk-8c6312ab-355e-40c3-839f-f29e2bed2636)

```text
Artikel 21
EU-conformiteitsverklaring van machines en verwante producten
1.
In de EU-conformiteitsverklaring wordt vermeld dat is aangetoond dat aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III is voldaan.
2.
De EU-conformiteitsverklaring komt qua structuur overeen met het model in bijlage V, deel A, en bevat de in de desbetreffende modules van de bijlagen VI, VIII, IX en X vermelde elementen. Zij wordt voortdurend bijgewerkt en wordt vertaald in de taal of talen zoals gevraagd door de lidstaat waar de machine of het verwante product in de handel wordt gebracht, op de markt wordt aangeboden of in bedrijf wordt gesteld.
3.
Als voor een machine of verwant product uit hoofde van meer dan één rechtshandeling van de Unie een EU-conformiteitsverklaring vereist is, wordt met betrekking tot al die handelingen één enkele EU-conformiteitsverklaring opgesteld. In die verklaring wordt aangegeven om welke rechtshandelingen van de Unie het gaat, met vermelding van de publicatiegegevens ervan.
4.
Door de EU-conformiteitsverklaring op te stellen, neemt de fabrikant de verantwoordelijkheid op zich voor de overeenstemming van de machine of het verwante product met de eisen van deze verordening.
```

### eu-machinery-regulation-2023-1230 p-6ce89b4a15961aac8fc30b2b (context by lk-8c6312ab-355e-40c3-839f-f29e2bed2636)

```text
Artikel 22
EU-inbouwverklaring van niet voltooide machines
1.
In de EU-inbouwverklaring wordt vermeld dat is aangetoond dat aan de relevante essentiële gezondheids- en veiligheidseisen van bijlage III is voldaan.
2.
De EU-inbouwverklaring komt qua structuur overeen met het in bijlage V, deel B, opgenomen model. Zij wordt voortdurend bijgewerkt en wordt vertaald in de taal of talen zoals gevraagd door de lidstaat waar de niet voltooide machine in de handel wordt gebracht of op de markt wordt aangeboden.
3.
Als voor een niet voltooide machine uit hoofde van meer dan één rechtshandeling van de Unie een EU-conformiteitsverklaring vereist is, bevat de EU-inbouwverklaring een verklaring van overeenstemming met die handelingen. In die verklaring wordt aangegeven om welke rechtshandelingen van de Unie het gaat, met vermelding van de publicatiegegevens ervan.
4.
Door de EU-inbouwverklaring op te stellen, neemt de fabrikant de verantwoordelijkheid op zich voor de overeenstemming van de niet voltooide machine met de eisen van deze verordening.
```

### eu-machinery-regulation-2023-1230 p-554cb1fd2c55719410786eea (cited by lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9)

```text
13.
Met de hand geladen vuilniswagens met perssysteem.
14.
Hijs- en hefwerktuigen voor het heffen van personen of van personen en goederen waarbij een gevaar voor een vrije val van meer dan drie meter bestaat.
15.
Beveiligingsinrichtingen voor de detectie van personen.
16.
Aangedreven beweegbare afschermingen met vergrendeling die bestemd zijn om te worden gebruikt voor de beveiliging van de in de punten 9, 10 en 11 van dit deel bedoelde machines.
17.
Logische eenheden ter verzekering van veiligheidsfuncties.
18.
Kantelbeveiligingsinrichtingen (ROPS).
19.
Constructies ter bescherming tegen vallende voorwerpen (FOPS).
BIJLAGE II
INDICATIEVE LIJST VAN VEILIGHEIDSCOMPONENTEN
1. Afschermingen voor verwijderbare mechanische overbrengingssystemen.
2. Beveiligingsinrichtingen voor de detectie van personen.
3. Aangedreven beweegbare afschermingen met vergrendeling die bestemd zijn om te worden gebruikt voor de beveiliging van de in de punten 9, 10 en 11 van deel B van bijlage I bedoelde machines.
4. Logische eenheden ter verzekering van veiligheidsfuncties.
```

### eu-machinery-regulation-2023-1230 p-7e7a58aef811847b5e2bde20 (cited by lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9)

```text
5. Kleppen met extra voorzieningen voor storingsdetectie voor de beheersing van gevaarlijke bewegingen of machines.
6. Systemen voor de afvoer van emissies van machines.
7. Afschermingen en beveiligingsinrichtingen om personen te beschermen tegen bewegende delen van de machine die voor de bewerking dienen.
8. Bewakingsvoorzieningen voor belastingsbegrenzing en beheersing van de bewegingen bij hijs- of hefmachines.
9. Veiligheidsmiddelen om personen op hun zitplaatsen te houden.
10. Noodstopvoorzieningen.
11. Ontladingssystemen om accumulatie van potentieel gevaarlijke elektrostatische lading te voorkomen.
12. Energiebeperkingsvoorzieningen en voorzieningen voor drukontlasting als bedoeld in de punten 1.5.7, 3.4.7 en 4.1.2.6 van bijlage III.
13. Systemen en voorzieningen om geluidsemissies en trillingen te beperken.
14. Kantelbeveiligingsinrichtingen (ROPS).
15. Constructies ter bescherming tegen vallende voorwerpen (FOPS).
16. Met twee handen te bedienen bedieningsorganen.
17. De volgende componenten voor machines voor het heffen en/of laten dalen van personen tussen verschillende stopplaatsen:
a)
grendelinrichtingen van schachtdeuren;
b)
vanginrichtingen die de vrije val van de drager of ongecontroleerde opwaartse bewegingen moeten verhinderen;
c)
snelheidsbegrenzers;
d)
```

### eu-machinery-regulation-2023-1230 p-175441637636aa3749e2e1e0 (context by lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9)

```text
energieopnemende buffers, met niet-lineaire karakteristiek of met terugslagdemping;
e)
energieafvoerende buffers;
f)
veiligheidsinrichtingen op vijzels van de hydraulische circuits en als vanginrichtingen gebruikt;
g)
veiligheidsschakelaars met elektronische componenten.
18. Software voor de werking van veiligheidsfuncties.
19. Veiligheidscomponenten met volledig of gedeeltelijk zelfontwikkelend gedrag waarbij wordt gebruikgemaakt van methoden op basis van machinaal leren die veiligheidsfuncties waarborgen.
20. Filtersystemen die bestemd zijn om in machinecabines te worden ingebouwd om bedieners of andere personen te beschermen tegen gevaarlijke materialen en stoffen waaronder gewasbeschermingsmiddelen, en filters voor dergelijke filtersystemen.
BIJLAGE III
ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN BETREFFENDE HET ONTWERP EN DE BOUW VAN MACHINES EN VERWANTE PRODUCTEN
DEEL A
Definities
Voor de toepassing van deze bijlage wordt verstaan onder:
a)
“gevaar”: een mogelijke bron van verwonding of aantasting van de gezondheid;
b)
“gevarenzone”: zone in en/of rondom een machine of een verwant product waarin een persoon blootstaat aan gevaar voor zijn of haar veiligheid of gezondheid;
c)
```

### eu-machinery-regulation-2023-1230 p-c3866b07ceaa4a20d95d95b5 (context by lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9)

```text
5.
Gecombineerde machines van de in de punten 1 tot en met 4 en 7 bedoelde typen voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen.
6.
Pennenbanken met verschillende spillen met handmatige toevoer voor houtbewerking.
7.
Freesmachines met verticale as, met handmatige toevoer, voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen.
8.
Draagbare kettingzaagmachines voor houtbewerking.
9.
Persen, met inbegrip van buigmachines, voor koude metaalbewerking, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd en de beweegbare werktuigen een slaglengte kunnen hebben van meer dan 6 mm en een snelheid van meer dan 30 mm/s.
10.
Machines voor het spuitgieten en persen van kunststoffen met handmatige toevoer of afvoer van het materiaal.
11.
Machines voor het spuitgieten en persen van rubber met handmatige toevoer of afvoer van het materiaal.
12.
De volgende types machines voor ondergrondse werkzaamheden:
12.1.
locomotieven en remwagens;
12.2.
hydraulische wandelondersteuningen.
```

### eu-machinery-regulation-2023-1230 p-8dbdb43dfa2c698735a02715 (context by lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9)

```text
artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;
d)
```

### eu-machinery-regulation-2023-1230 p-fb3129196997b68653a6d98c (cited by lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9)

```text
artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ .
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
CATEGORIEËN VAN MACHINES EN VERWANTE PRODUCTEN WAARVOOR EEN VAN DE IN ARTIKEL 25, LEDEN 2 EN 3, BEDOELDE PROCEDURES MOET WORDEN GEVOLGD
DEEL A
Categorieën machines en verwante producten waarvoor een procedure als bedoeld in artikel 25, lid 2, moet worden gevolgd
1.
Verwijderbare mechanische overbrengingssystemen, inclusief hun afschermingen.
2.
Afschermingen voor verwijderbare mechanische overbrengingssystemen.
3.
Hefbruggen voor voertuigen.
4.
Draagbare bevestigingswerktuigen met explosieve lading en andere slagwerktuigen.
5.
Veiligheidscomponenten met volledig of gedeeltelijk zelfontwikkelend gedrag waarbij wordt gebruikgemaakt van methoden op basis van machinaal leren die veiligheidsfuncties waarborgen.
6.
Machines met geïntegreerde, niet onafhankelijk in de handel gebrachte systemen met volledig of gedeeltelijk zelfontwikkelend gedrag waarbij wordt gebruikgemaakt van methoden op basis van machinaal leren die veiligheidsfuncties waarborgen, enkel met betrekking tot die systemen.
DEEL B
Categorieën van machines of verwante producten waarvoor een van de in artikel 25, lid 3, bedoelde procedures moet worden gevolgd
```

### eu-machinery-regulation-2023-1230 p-676ea451ad11fabc340aa6e3 (context by lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9)

```text
1.
De volgende types cirkelzagen (eenbladig of meerbladig) voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen of voor de bewerking van vlees en materiaal met gelijkaardige fysieke eigenschappen:
1.1.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een vast tafelblad of vaste werkstukdrager en met manuele toevoer van het werkstuk of met verwijderbare meenemer;
1.2.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een tafelzaagbok of een heen en weer gaande slede die met de hand wordt verplaatst;
1.3.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden) en die bij de constructie zijn uitgerust met een geïntegreerde voedingsinrichting voor de te zagen werkstukken, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd;
1.4.
zaagmachines waarvan het zaagblad (de zaagbladen) tijdens het zagen beweegbaar is (zijn), uitgerust met een mechanisch beweegbaar blad, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd.
2.
Vlakschaafmachines met handmatige toevoer voor houtbewerking.
3.
Eenzijdige schaafmachines met geïntegreerde voeding, met handmatige toevoer en/of afvoer voor houtbewerking.
4.
De volgende types lintzagen, met handmatige toevoer en/of afvoer voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen of voor de bewerking van vlees en materialen met gelijkaardige fysieke eigenschappen:
4.1.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een vast(e) of heen en weer gaand(e) tafelblad of werkstukdrager;
4.2.
zaagmachines waarvan het zaagblad op een heen en weer gaande slede is gemonteerd.
```

### eu-machinery-regulation-2023-1230 p-f1cf743e40b136bc2d0e9af5 (context by lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d)

```text
d)
buiten de gevarenzones geplaatst zijn, behalve wanneer dit voor bepaalde bedieningsorganen, zoals noodstoporganen of hangende bedieningsstations, nodig is;
e)
zodanig geplaatst zijn dat hun bediening geen extra risico met zich meebrengt:
f)
zodanig zijn ontworpen of beveiligd dat het beoogde effect, indien dat gevaar kan opleveren, uitsluitend door een opzettelijke handeling kan plaatsvinden;
g)
zodanig zijn vervaardigd dat zij de voorzienbare krachten kunnen weerstaan, waarbij bijzondere aandacht wordt geschonken aan de noodstopvoorzieningen, die sterk belast kunnen worden.
Als een bedieningsorgaan zodanig is ontworpen en gebouwd dat er verschillende handelingen mee kunnen worden verricht, dat wil zeggen dat de werking ervan niet eenduidig is, moet duidelijk worden aangegeven welke handeling is gekozen en moet deze keuze zo nodig worden bevestigd.
De bedieningsorganen moeten zodanig zijn uitgevoerd dat, rekening houdend met de ergonomische beginselen, de opstelling, het bereik en de bedieningsweerstand verenigbaar zijn met de te verrichten handeling.
De machines of verwante producten moeten zijn voorzien van signalerings- en aanwijsinrichtingen die noodzakelijk zijn voor een veilige werking. De bediener moet deze signalen en aanwijzingen vanaf de bedieningspost kunnen lezen.
De bediener moet zich er vanaf iedere bedieningspost van kunnen vergewissen dat er zich geen personen in de gevarenzones bevinden of het bedieningssysteem moet zodanig zijn ontworpen en uitgevoerd dat het inschakelen van de machine wordt verhinderd zolang er zich iemand in de gevarenzone bevindt.
Wanneer geen van deze mogelijkheden kan worden toegepast, moet vóór het inschakelen van de machine of het verwante product een geluids- en/of lichtsignaal worden gegeven. Blootgestelde personen moeten voldoende tijd hebben om de gevarenzone te verlaten of het inschakelen van de machine te verhinderen.
Zo nodig moeten voorzieningen worden getroffen om zeker te stellen dat de machine of het verwante product uitsluitend vanaf bedieningsposten in een of meer vooraf bepaalde zones of plaatsen kan worden bediend.
Wanneer er meer dan één bedieningspost is, moet het besturingssysteem zodanig zijn ontworpen dat bij gebruik van één van de posten het gebruik van de overige posten onmogelijk wordt, met uitzondering van stopinrichtingen en noodstops.
Wanneer de machine of het verwante product twee of meer bedienersposten heeft, moet iedere post voorzien zijn van alle noodzakelijke bedieningsorganen, zonder dat de bedieners elkaar hinderen of in een gevaarlijke situatie brengen.
1.2.3. In werking stellen
Het in werking stellen van de machine of het verwante product mag alleen geschieden door een opzettelijk verrichte handeling met een hiervoor bestemd bedieningsorgaan.
Dezelfde eis geldt wanneer:
a)
```

### eu-machinery-regulation-2023-1230 p-fc53959bd4cf97f1a57c02f1 (cited by lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d)

```text
de machine of het verwante product opnieuw in werking wordt gesteld na een stilstand, ongeacht de oorzaak daarvan;
b)
een belangrijke wijziging in de bedrijfsomstandigheden wordt bewerkstelligd.
Voor zover dit niet tot een gevaarlijke situatie leidt, mag het opnieuw in werking stellen van de machine of het verwante product of het wijzigen van de bedrijfsomstandigheden geschieden door een opzettelijk verrichte handeling met een ander orgaan dan het hiervoor bestemde bedieningsorgaan.
Bij machines of verwante producten die werken in automatische modus mag het in werking stellen, het opnieuw in werking stellen na een stilstand of het wijzigen van de bedrijfsomstandigheden, zonder interventie kunnen plaatsvinden als dit geen gevaarlijke situatie oplevert.
Wanneer de machine of het verwante product door meer dan één bedieningsorgaan in werking kan worden gesteld en de bedieners elkaar daardoor in gevaar kunnen brengen, moeten aanvullende inrichtingen worden aangebracht om dit risico uit te sluiten. Wanneer het om veiligheidsredenen nodig is de machine of het verwante product volgens een specifieke volgorde in werking te stellen en/of stop te zetten, moeten er inrichtingen zijn die waarborgen dat deze handelingen in de correcte volgorde worden uitgevoerd.
1.2.4. Stopzetting
1.2.4.1. Normale stopzetting
Machines en verwante producten moeten voorzien zijn van een bedieningsorgaan waarmee zij op veilige wijze volledig kunnen worden stopgezet.
Elke werkplek moet voorzien zijn van een bedieningsorgaan waarmee, naargelang van de bestaande gevaren, hetzij alle functies van de machine of het verwante product, hetzij een aantal daarvan kunnen worden stilgelegd, zodat de machine of het verwante product in veilige toestand wordt gebracht.
De stopopdracht aan de machine of het verwante product moet voorrang hebben op startopdrachten.
Wanneer de machine of het verwante product of de gevaarlijke functies ervan tot stilstand zijn gekomen, moet de energievoorziening van de betrokken aandrijvingen worden onderbroken.
1.2.4.2. Operationele stopzetting
Indien om operationele redenen een stopopdracht moet worden gegeven die de energievoorziening van de aandrijvingen niet onderbreekt, moet de stoptoestand worden bewaakt en gehandhaafd.
1.2.4.3. Noodstop
Machines en verwante producten moeten voorzien zijn van een of meer noodstopvoorzieningen waarmee reële of dreigende gevaarlijke situaties kunnen worden afgewend.
Dit geldt niet voor:
a)
machines en verwante producten waarbij het risico niet verminderd zou worden door de noodstopvoorziening, hetzij omdat deze de normale tijd waarbinnen het machineproduct stopt, niet vermindert, hetzij omdat deze het niet mogelijk maakt de bijzondere maatregelen te nemen die het risico vereist;
b)
```

### eu-machinery-regulation-2023-1230 p-8c2baed394c540d0c3698fd5 (context by lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d)

```text
draagbare machines en verwante producten die met de hand worden vastgehouden of met de hand worden geleid.
De voorziening moet:
a)
duidelijk herkenbare, goed zichtbare en snel bereikbare bedieningsorganen hebben;
b)
stopzetting van een gevaarlijk proces binnen de kortst mogelijke tijd bewerkstelligen zonder aanvullende risico’s te scheppen;
c)
indien nodig, bepaalde veiligheidsbewegingen in gang zetten of ervoor zorgen dat deze in gang kunnen worden gezet.
Wanneer de werking van de noodstopvoorziening wordt beëindigd nadat een stopopdracht is gegeven, moet de opdracht door inschakeling van de noodstopvoorziening gehandhaafd blijven totdat deze specifiek wordt opgeheven; de voorziening mag niet kunnen worden ingeschakeld zonder een stopopdracht te genereren; de voorziening mag alleen met een passende handeling kunnen worden uitgeschakeld en het uitschakelen mag de machine of het verwante product niet herstarten, maar mag het herstarten ervan alleen mogelijk maken.
De noodstopfunctie moet te allen tijde beschikbaar zijn en operationeel zijn, ongeacht de bedrijfsmodus.
Noodstopvoorzieningen dienen ter ondersteuning van andere veiligheidsmaatregelen, niet ter vervanging ervan.
1.2.4.4. Samenstel van machines en verwante producten
In het geval van machines of verwante producten of onderdelen van machines of verwante producten die ontworpen zijn om samen te functioneren, moeten de machines zodanig zijn ontworpen en gebouwd dat de stopvoorzieningen, met inbegrip van de noodstopvoorzieningen, niet alleen de machines en verwante producten, maar tevens alle daarmee verbonden installaties kunnen stopzetten, indien het blijven werken daarvan een gevaar kan vormen.
1.2.5. Keuze van de bedienings- of bedrijfsmodus
De gekozen bedienings- of bedrijfsmodus moet voorrang hebben op alle andere bedienings- of bedrijfsmodi, met uitzondering van de noodstopvoorziening.
Indien machines of verwante producten zijn ontworpen en gebouwd om gebruikt te worden volgens verschillende bedienings- of bedrijfsmodi die verschillende beschermingsmaatregelen en/of werkwijzen vereisen, moeten zij zijn voorzien van een functiekeuzeschakelaar die in elke stand kan worden vergrendeld. Elke positie van de functiekeuzeschakelaar moet duidelijk herkenbaar zijn en mag slechts met één bedienings- of bedrijfsmodus verbonden zijn.
Om het gebruik van bepaalde functies van machines of verwante producten tot bepaalde categorieën bedieners te beperken, mag de keuzeschakelaar door andere keuzemethoden worden vervangen.
Indien machines of verwante producten voor bepaalde handelingen moeten kunnen functioneren met een verplaatste of verwijderde afscherming en/of een uitgeschakelde beveiligingsinrichting, moet de functiekeuzeschakelaar voor de bedienings- of bedrijfsmodus tegelijkertijd:
a)
alle andere bedienings- en bedrijfsmodi uitschakelen;
```

### eu-machinery-regulation-2023-1230 p-20dcd5e1902bd61cb845a859 (context by lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d)

```text
b)
de functies in kwestie.
Op afstand bestuurde machines of verwante producten moeten zo zijn ontworpen en gebouwd dat zij uitsluitend reageren op signalen van de desbetreffende besturingsinrichting.
Voor autonome mobiele machines en verwante producten moet het besturingssysteem zodanig ontworpen zijn dat het de veiligheidsfuncties zelf uitvoert, zoals in dit punt beschreven, zelfs wanneer via een toezichtfunctie op afstand de opdracht voor de handelingen wordt gegeven.
3.3.1. Bedieningsorganen
Vanaf de bestuurdersplaats moet de bestuurder alle bedieningsorganen kunnen bedienen die nodig zijn voor de werking van de machine of het verwante product, behalve voor functies die slechts met behulp van elders gesitueerde bedieningsorganen veilig in werking kunnen worden gesteld. Het gaat dan met name om functies waarvoor andere bedieners dan de bestuurder verantwoordelijk zijn, of om gevallen waarin de bestuurder de bestuurdersplaats moet verlaten om deze veilig te kunnen bedienen.
Eventuele pedalen moeten zo zijn ontworpen, gebouwd en geplaatst dat zij door de bestuurder veilig en met een zo gering mogelijk risico voor verkeerde bediening kunnen worden bediend. Zij moeten van een antisliplaag zijn voorzien en gemakkelijk schoon te maken zijn.
Wanneer de bediening van de bedieningsorganen, met uitzondering van de organen met vaste standen, risico’s kan veroorzaken, met name voor gevaarlijke bewegingen, moeten zij in de neutrale stand terugkeren zodra de bediener deze loslaat.
Bij machines op wielen moet de stuurinrichting zodanig zijn ontworpen en gebouwd dat deze de kracht van plotselinge bewegingen van het stuurwiel of de stuurhendel als gevolg van schokken op de gestuurde wielen afzwakt.
Ieder bedieningsorgaan waarmee het differentieel wordt geblokkeerd, moet zodanig zijn ontworpen en aangebracht dat het blokkering van het differentieel mogelijk maakt wanneer de machine in beweging is.
De zesde alinea van punt 1.2.2, betreffende geluids- en/of lichtsignalen, is uitsluitend van toepassing als achteruit wordt gereden.
3.3.2. In werking stellen/verplaatsen
Elke gewilde en ongewilde verplaatsing van een machine met eigen aandrijving met een daarop meegevoerde bestuurder mag uitsluitend mogelijk zijn indien de bestuurder zich op de bedieningspost bevindt.
Wanneer een machine voor het uit te voeren werk is uitgerust met inrichtingen die uitsteken buiten de normale vrije zone (bijvoorbeeld stabilisatoren, giek enz.), moet de bestuurder vóór het verplaatsen van de machine gemakkelijk kunnen nagaan of die inrichtingen in een bepaalde stand zijn die een veilige verplaatsing mogelijk maken.
Hetzelfde geldt voor alle andere delen die voor een veilige verplaatsing in een bepaalde, zo nodig vergrendelde stand moeten staan.
Indien dit niet tot andere gevaren of hogere risico’s leidt, mag de verplaatsing van de machine alleen mogelijk zijn bij een veilige stand van bovengenoemde delen.
Een ongewilde verplaatsing van de machine mag niet mogelijk zijn tijdens het in werking stellen van de motor.
Bij de verplaatsing van een autonome mobiele machine moet rekening worden gehouden met de risico’s die verbonden zijn aan het gebied waarbinnen zij moet bewegen en werken.
3.3.3. Verplaatsingsfunctie
Onverminderd de reglementering inzake het wegverkeer, moeten machines met eigen aandrijving en de aanhangers daarvan voldoen aan de eisen betreffende snelheidsvermindering, stoppen, remmen, en in parkeerstand zetten waarbij de veiligheid onder alle voorziene bedrijfsomstandigheden, belastingen, snelheden, bodemtoestanden en hellingen, verzekerd wordt.
```

### eu-machinery-regulation-2023-1230 p-eb2dacab1225dd1cdf18d9f5 (cited by lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d)

```text
De bestuurder moet snelheidsvermindering en het tot stilstand brengen van een machine met eigen aandrijving door middel van een hoofdremmechanisme kunnen bewerkstelligen. Voor zover dat in verband met de veiligheid nodig is, moet het, indien het hoofdremmechanisme defect raakt of als er niet de benodigde energie is om dit mechanisme in werking te stellen, mogelijk zijn de machine met behulp van een noodinrichting met een volledig onafhankelijk gemakkelijk bereikbaar bedieningsorgaan af te remmen en te stoppen.
Voor zover nodig in verband met de veiligheid, moet de stilstand van de machine met behulp van een parkeerrem worden voorzien. Deze inrichting mag gecombineerd worden met een van de in de tweede alinea bedoelde inrichtingen indien zij louter mechanisch werkt.
Een machine met afstandsbesturing moet zijn voorzien van de nodige middelen om de machine automatisch en onmiddellijk tot stilstand te brengen en om een potentieel gevaarlijk gebruik te voorkomen in de volgende situaties:
a)
wanneer de bestuurder er de macht over heeft verloren;
b)
wanneer een stopsignaal wordt ontvangen;
c)
wanneer een defect in een met de veiligheid verband houdend deel van het systeem wordt ontdekt;
d)
wanneer geen valideringssignaal gedurende een gespecificeerd tijdsverloop wordt ontdekt.
Punt 1.2.4 is niet van toepassing op de verplaatsingsfunctie.
Autonome mobiele machines of verwante producten moeten, indien noodzakelijk op grond van de risicobeoordeling, aan één of beide van de volgende voorwaarden voldoen:
i)
ze moeten bewegen en werken in een afgesloten gebied dat is voorzien van een perifeer beveiligingssysteem bestaande uit afschermingen of beveiligingsinrichtingen;
ii)
ze moeten zijn uitgerust met voorzieningen voor het detecteren van mensen, huisdieren of andere obstakels in hun omgeving, wanneer deze obstakels een risico zouden kunnen vormen voor de gezondheid en veiligheid van personen of huisdieren of voor de veilige werking van de machine of het verwante product.
De bewegingen van mobiele machines of verwante producten die verbonden zijn met een of meer aanhangwagens of getrokken voorwerpen, met inbegrip van autonome mobiele machines of verwante producten die verbonden zijn met een of meer aanhangwagens of getrokken voorwerpen, mogen geen risico’s opleveren voor personen, huisdieren of andere obstakels in de gevarenzone van dergelijke machines of verwante producten en aanhangwagens of getrokken voorwerpen.
3.3.4. Verplaatsen van machines met een bestuurder te voet
Verplaatsing van een machine met eigen aandrijving en een bestuurder te voet mag alleen kunnen plaatsvinden indien de bestuurder het betrokken bedieningsorgaan blijvend bedient. In het bijzonder mag er geen verplaatsing kunnen optreden tijdens het in werking stellen van de motor. De besturingssystemen van machines met bestuurder te voet moeten zodanig zijn ontworpen dat er een zo gering mogelijk risico bestaat als gevolg van een ongewilde verplaatsing van de machine in de richting van de bestuurder, met name:
```

### eu-machinery-regulation-2023-1230 p-2bee6b0adce3fb4132cc4c12 (context by lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d)

```text
a)
beknelling;
b)
verwonding als gevolg van draaiende gereedschappen.
De verplaatsingssnelheid van de machine moet afgestemd zijn op de snelheid van een bestuurder te voet.
Bij machines waarop een draaiend gereedschap kan worden gemonteerd, mag het in werking stellen van het gereedschap niet mogelijk zijn wanneer de achteruitrijstand is ingeschakeld, behalve indien de verplaatsing van de machine het resultaat is van de beweging van het werktuig. In dit laatste geval moet de snelheid tijdens het achteruitrijden zo laag zijn dat dit geen gevaar voor de bestuurder oplevert.
3.3.5. Defecten in het besturingscircuit
Bij een defect in de voeding van de eventueel aanwezige stuurbekrachtiging moet de machine zolang bestuurbaar blijven als nodig is om haar tot stilstand te kunnen brengen.
Bij autonome mobiele machines mag een defect in de stuurinrichting geen invloed hebben op de veiligheid van de machine.
3.4. Maatregelen ter beveiliging tegen mechanische risico’s
3.4.1. Niet-gecontroleerde bewegingen
Een machine of verwant product moet zodanig zijn ontworpen, gebouwd en, in voorkomend geval, op een mobiele draagconstructie zijn gemonteerd, dat bij verplaatsing onbeheerste schommelingen van het zwaartepunt de stabiliteit niet aantasten en geen overmatige krachten op de constructie uitoefenen.
3.4.2. Bewegende overbrengingsonderdelen
In afwijking van punt 1.3.8.1 is het bij motoren toegestaan dat de beweegbare afschermingen die de toegang tot de bewegende delen in het motorcompartiment afsluiten, niet in elkaar grijpen, op voorwaarde dat ze slechts kunnen worden geopend met behulp van een werktuig of sleutel of met een bedieningsorgaan vanaf de bestuurdersplaats, mits deze laatste zich in een volledig afgesloten en permanent vergrendelde cabine bevindt die verhindert dat niet-bevoegde personen toegang hebben.
3.4.3. Omvallen en kantelen
Wanneer bij een machine met eigen aandrijving, met daarop een bestuurder, bediener(s) of andere persoon of personen, gevaar voor omvallen of kantelen bestaat, moet de machine van een passende beschermingsstructuur zijn voorzien, tenzij daardoor een groter risico ontstaat.
Deze structuur moet zodanig zijn dat zij bij omvallen of kantelen de persoon of personen die zich op de machine bevinden, een doeltreffend vervormingsbeperkend volume garandeert.
Om te verifiëren of de structuur aan de eis van de tweede alinea voldoet, moet de fabrikant voor elk type structuur passende tests verrichten of laten verrichten.
3.4.4. Vallende voorwerpen
Wanneer bij een machine met eigen aandrijving met daarop een bestuurder, bediener(s) of andere persoon of personen, een risico bestaat door vallende voorwerpen of materialen, moet in het ontwerp en de bouw van de machine met dit risico rekening zijn gehouden en moet de machine, indien de afmetingen dit toelaten, van een passende beschermingsstructuur zijn voorzien.
```

### eu-machinery-regulation-2023-1230 p-f918dfc73ca602fb10df4708 (context by lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3)

```text
Artikel 25 ter
Prioritering van de conformiteitsbeoordeling van als crisisrelevante goederen aangemerkte machines en verwante producten
1.
Dit artikel is van toepassing op alle soorten machines en verwante producten die zijn opgenomen in de in artikel 25 bis, lid 1, bedoelde uitvoeringshandeling en die onderworpen zijn aan de in artikel 25 bedoelde conformiteitsbeoordelingsprocedures waarvoor de betrokkenheid van een aangemelde instantie vereist is.
2.
De aangemelde instanties stellen alles in het werk om alle aanvragen voor conformiteitsbeoordeling van machines en verwante producten als bedoeld in lid 1 van dit artikel met voorrang te behandelen, ongeacht of die aanvragen voor of na de activering van de noodprocedures op grond van artikel 25 bis zijn ingediend.
3.
De prioritering van aanvragen voor een conformiteitsbeoordeling van machines en verwante producten op grond van lid 2 leidt niet tot onevenredige extra kosten voor de fabrikanten die die aanvragen hebben ingediend.
4.
De aangemelde instanties leveren redelijke inspanningen om hun testcapaciteit te vergroten voor de in lid 1 bedoelde machines en verwante producten in verband waarmee de aanmelding bij hen is gebeurd.
```

### eu-machinery-regulation-2023-1230 p-c6eb612e62971498c4bd4cbf (cited by lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3)

```text
Artikel 25 quater
Afwijking van de conformiteitsbeoordelingsprocedures die de betrokkenheid van een aangemelde instantie vereisen
1.
In afwijking van artikel 25 kan een lidstaat op grond van een naar behoren gemotiveerd verzoek van een marktdeelnemer toestemming verlenen voor het in de handel brengen of het in bedrijf stellen op het grondgebied van die lidstaat van specifieke machines of verwante producten die zijn opgenomen in de in artikel 25 bis, lid 1, bedoelde uitvoeringshandeling en waarvoor de in artikel 25 bedoelde conformiteitsbeoordelingsprocedures die de betrokkenheid van een aangemelde instantie vereisen, niet zijn uitgevoerd, maar waarvoor is aangetoond dat aan alle toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III is voldaan in overeenstemming met de in die vergunning bedoelde procedures.
2.
De lidstaat stelt de Commissie en de andere lidstaten onmiddellijk in kennis van een eventuele vergunning die is afgegeven overeenkomstig lid 1 van dit artikel. Mits de eisen in de vergunning garanderen dat wordt voldaan aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III, stelt de Commissie onverwijld een uitvoeringshandeling vast waarbij de geldigheid van de door een lidstaat overeenkomstig lid 1 van dit artikel verleende vergunning gedurende een beperkte periode tot het grondgebied van de hele Unie wordt uitgebreid, en bepaalt zij de voorwaarden waaronder de specifieke machine of verwante producten in de handel mogen worden gebracht of in bedrijf mogen worden gesteld. Bij het opstellen van de ontwerpuitvoeringshandeling kan de Commissie nationale markttoezichtautoriteiten verzoeken relevante informatie of opmerkingen te verstrekken over de technische beoordeling die als basis heeft gediend voor de in lid 1 van dit artikel bedoelde vergunning. Die uitvoeringshandeling wordt vastgesteld volgens de in artikel 48, lid 3, bedoelde onderzoeksprocedure.
Op de machines of verwante producten waarop de in de eerste alinea bedoelde uitbreiding van de geldigheid van toepassing is, wordt vermeld dat zij als “crisisrelevante goederen” in de handel worden gebracht of in bedrijf worden gesteld. In de in de eerste alinea bedoelde uitvoeringshandeling worden de inhoud en de presentatie van die informatie gespecificeerd. Die informatie en eventuele etikettering zijn duidelijk, verstaanbaar en begrijpelijk en worden, indien relevant, verwoord in een door de betrokken lidstaat bepaalde taal die de consumenten en andere eindgebruikers gemakkelijk kunnen begrijpen.
3.
Om naar behoren gemotiveerde dwingende redenen van urgentie die verband houden met de noodzaak om de gezondheid en veiligheid van personen te beschermen, stelt de Commissie volgens de in artikel 48, lid 4, bedoelde procedure onmiddellijk toepasselijke uitvoeringshandelingen vast.
4.
Zolang een in lid 2 of lid 3 bedoelde uitvoeringshandeling niet is vastgesteld, is de door een bevoegde nationale autoriteit in één lidstaat verleende vergunning alleen geldig op het grondgebied van die lidstaat en op het grondgebied van alle andere lidstaten waarvan de bevoegde nationale autoriteiten de geldigheid van die vergunning hebben erkend vóór de vaststelling van een dergelijke uitvoeringshandeling. De lidstaten stellen de Commissie en de andere lidstaten in kennis van elk besluit waarbij de geldigheid van die vergunning wordt erkend.
5.
Fabrikanten van machines of van verwante producten waarop de in lid 1 bedoelde vergunningsprocedure van toepassing is, verklaren op eigen verantwoordelijkheid dat de machines of verwante producten in kwestie voldoen aan alle toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III en zijn verantwoordelijk voor de naleving van alle door de bevoegde nationale autoriteit aangegeven conformiteitsbeoordelingsprocedures.
6.
In elke op grond van lid 1 afgegeven vergunning worden de voorwaarden en eisen vermeld waaronder de machines of verwante producten in de handel mogen worden gebracht of in bedrijf mogen worden gesteld. Dergelijke vergunningen bevatten ten minste het volgende:
a)
een beschrijving van de procedures waarmee met succes is aangetoond dat aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III bij deze verordening is voldaan;
b)
eventuele specifieke eisen met betrekking tot de traceerbaarheid van de machine en het verwante product in kwestie;
c)
```

### eu-machinery-regulation-2023-1230 p-7f2386768b3b0e08a11cdd0e (cited by lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3)

```text
een einddatum van de geldigheid van de vergunning, die niet later mag vallen dan de laatste dag van de periode waarvoor de noodfase voor de interne markt is geactiveerd overeenkomstig artikel 18 van Verordening (EU) 2024/2747;
d)
eventuele specifieke eisen met betrekking tot de noodzaak om een permanente conformiteitsbeoordeling van de machines en de verwante producten in kwestie te waarborgen;
e)
maatregelen die moeten worden genomen na het verstrijken of deactiveren van de noodfase voor de interne markt met betrekking tot de machines of verwante producten in kwestie die in de handel zijn gebracht of in bedrijf zijn gesteld.
7.
In afwijking van de artikelen 4, 23 en 24 worden machines of verwante producten waarvoor overeenkomstig lid 1 van dit artikel een vergunning is verleend, niet voorzien van de CE-markering en is artikel 4 daarop niet van toepassing.
8.
De markttoezichtautoriteiten van een lidstaat waar een vergunning op grond van de leden 1, 2 en 4 van dit artikel geldig is, hebben het recht om op nationaal niveau met betrekking tot dergelijke machines en verwante producten alle corrigerende en beperkende maatregelen te nemen waarin uit hoofde van Verordening (EU) 2019/1020 en deze verordening is voorzien. Zij stellen de Commissie en de markttoezichtautoriteiten van alle andere lidstaten onmiddellijk van die maatregelen in kennis.
9.
Het gebruik van de in de leden 1 tot en met 4 van dit artikel beschreven vergunningsprocedure laat de toepassing van de relevante conformiteitsbeoordelingsprocedures van artikel 25 op het grondgebied van de betrokken lidstaat onverlet.
```

### eu-machinery-regulation-2023-1230 p-4f462fe5560cb7231bccf53f (context by lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3)

```text
d)
conformiteit op basis van eenheidskeuring (module G) als vastgesteld in bijlage X.
Indien fabrikanten de in punt a) bedoelde procedure voor interne productiecontrole toepassen, ontwerpen en bouwen zij de machine of het verwante product overeenkomstig de voor die categorie machines of verwante producten specifieke geharmoniseerde normen of gemeenschappelijke specificaties die alle relevante essentiële gezondheids- en veiligheidseisen bestrijken.
Wanneer de categorie machines of verwante producten in bijlage I, deel B, is opgenomen en de machine of het verwante product niet werd vervaardigd overeenkomstig de geharmoniseerde normen of gemeenschappelijke specificaties die alle relevante essentiële gezondheids- en veiligheidseisen voor die categorie machines of verwante producten bestrijken, passen de fabrikanten, waaronder de in artikel 18 bedoelde natuurlijke personen of rechtspersonen, een van de in punt b), c) of d), van dit lid bedoelde procedures toe.
4.
Als de categorie machines of verwante producten niet in bijlage I opgenomen is, passen fabrikanten, waaronder de in artikel 18 bedoelde natuurlijke personen of rechtspersonen, de in bijlage VI vastgestelde procedure voor interne productiecontrole (module A) toe.
5.
De aangemelde instanties houden bij het vaststellen van de tarieven voor conformiteitsbeoordelingen rekening met de specifieke belangen en behoeften van kleine en middelgrote ondernemingen.
▼M1
Hoofdstuk IV bis
Noodprocedures
```

### eu-machinery-regulation-2023-1230 p-ea6e049386eec56992ca7ab2 (cited by lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3)

```text
Artikel 25 bis
Toepassing van noodprocedures
1.
De artikelen 25 ter tot en met 25 sexies van deze verordening zijn alleen van toepassing indien de Commissie op grond van artikel 28 van Verordening (EU) 2024/2747 een uitvoeringshandeling met betrekking tot onder deze verordening vallende machines en verwante producten heeft vastgesteld.
2.
De artikelen 25 ter tot en met 25 sexies van deze verordening zijn alleen van toepassing op machines en verwante producten die op grond van artikel 18, lid 4, van Verordening (EU) 2024/2747 als crisisrelevante goederen zijn aangemerkt.
3.
De artikelen 25 ter tot en met 25 sexies van deze verordening zijn alleen van toepassing tijdens de noodfase voor de interne markt die overeenkomstig artikel 18 van Verordening (EU) 2024/2747 is geactiveerd.
```

### eu-machinery-regulation-2023-1230 p-9a18a603c35e4e8000788c41 (context by lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3)

```text
Artikel 25 quater, lid 7, van deze verordening is echter zowel van toepassing tijdens de noodfase voor de interne markt als na het verstrijken of deactiveren ervan.
4.
De Commissie kan uitvoeringshandelingen vaststellen met betrekking tot de te nemen corrigerende of beperkende maatregelen, de te volgen procedures en de specifieke etiketterings- en traceerbaarheidsvoorschriften ten aanzien van machines en verwante producten die, overeenkomstig artikel 25 quater en artikel 25 quinquies, in de handel zijn gebracht of in bedrijf zijn gesteld. Die uitvoeringshandelingen worden volgens de in artikel 48, lid 3, bedoelde onderzoeksprocedure vastgesteld.
```

### eu-machinery-regulation-2023-1230 p-df437e3373b26629916c80a3 (context by lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3)

```text
Artikel 25 quinquies
Vermoeden van conformiteit op grond van normen en gemeenschappelijke specificaties
1.
Wanneer machines of verwante producten als crisisrelevante goederen zijn aangemerkt, is de Commissie in de volgende gevallen bevoegd om uitvoeringshandelingen vast te stellen waarin passende normen worden opgenomen of gemeenschappelijke specificaties worden bepaald voor dergelijke machines of verwante producten teneinde de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III bij deze verordening te bestrijken:
a)
wanneer er geen referentie van geharmoniseerde normen overeenkomstig Verordening (EU) nr. 1025/2012 is bekendgemaakt in het Publicatieblad van de Europese Unie voor de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III bij deze verordening, en een dergelijke referentie naar verwachting niet binnen een redelijke termijn zal worden bekendgemaakt, of
b)
wanneer ernstige verstoringen van de werking van de interne markt, die hebben geleid tot de activering van de noodfase voor de interne markt overeenkomstig artikel 18 van Verordening (EU) 2024/2747, de fabrikanten aanzienlijk beperken in hun mogelijkheden om gebruik te maken van de geharmoniseerde normen die de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III bij deze verordening bestrijken en waarvan de referenties reeds zijn bekendgemaakt in het Publicatieblad van de Europese Unie overeenkomstig Verordening (EU) nr. 1025/2012.
2.
In de in lid 1 bedoelde uitvoeringshandelingen wordt de meest geschikte alternatieve technische oplossing vastgelegd voor het vestigen van een vermoeden van conformiteit overeenkomstig lid 5. Daartoe kunnen referenties van Europese normen of referenties van relevante toepasselijke nationale of internationale normen in die uitvoeringshandelingen worden bekendgemaakt of, indien er geen Europese norm of relevante toepasselijke nationale of internationale norm bestaat, kunnen in die uitvoeringshandelingen gemeenschappelijke specificaties worden vastgesteld.
3.
De in lid 1 van dit artikel bedoelde uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 48, lid 3, bedoelde onderzoeksprocedure en zijn van toepassing tot de laatste dag van de periode waarin de noodfase voor de interne markt geactiveerd is, tenzij die uitvoeringshandelingen worden gewijzigd of ingetrokken overeenkomstig lid 7 van dit artikel.
4.
Alvorens de in lid 1 van dit artikel bedoelde ontwerpuitvoeringshandeling op te stellen, stelt de Commissie het in artikel 22 van Verordening (EU) nr. 1025/2012 bedoelde comité ervan in kennis dat zij van oordeel is dat aan de voorwaarden van lid 1 van dit artikel is voldaan. Bij het opstellen van die ontwerpuitvoeringshandeling neemt de Commissie de standpunten van relevante instanties of deskundigengroepen die zijn opgezet uit hoofde van deze verordening in aanmerking en raadpleegt zij alle belanghebbenden naar behoren.
5.
Onverminderd artikel 20 worden machines en verwante producten die in overeenstemming zijn met de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties of delen daarvan, geacht in overeenstemming te zijn met de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III die door die normen, gemeenschappelijke specificaties of delen daarvan worden bestreken. Vanaf de dag na het verstrijken of deactiveren van de noodfase voor de interne markt kunnen fabrikanten niet langer uitgaan van het vermoeden van conformiteit waarin de normen of de gemeenschappelijke specificaties als bedoeld in de in lid 1 van dit artikel bedoelde uitvoeringshandelingen voorzien.
6.
In afwijking van artikel 25 bis, lid 3, eerste alinea, worden de in de handel gebrachte of in bedrijf gestelde machines en verwante producten die in overeenstemming zijn met de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties geacht in overeenstemming te zijn met de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III na het verstrijken of intrekken van een op grond van lid 3 van dit artikel vastgestelde uitvoeringshandeling en na het verstrijken of deactiveren van de noodfase voor de interne markt, tenzij er voldoende redenen zijn om aan te nemen dat de onder die normen of gemeenschappelijke specificaties vallende machines en verwante producten een risico vormen voor de gezondheid of veiligheid van personen.
7.
Wanneer een lidstaat van oordeel is dat een in lid 1 bedoelde norm of gemeenschappelijke specificatie niet volledig voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III, stelt hij de Commissie daarvan in kennis door middel van een gedetailleerde toelichting. De Commissie beoordeelt die gedetailleerde toelichting en kan zo nodig de uitvoeringshandeling waarin de desbetreffende norm is opgenomen of waarbij de desbetreffende gemeenschappelijke specificatie is vastgesteld, wijzigen of intrekken.
```

### eu-machinery-regulation-2023-1230 p-3248d79f6f4f2145d3f103c4 (context by lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9)

```text
a)
de kwaliteitsdoelstellingen, het organisatieschema en de verantwoordelijkheden en bevoegdheden van de bedrijfsleiding met betrekking tot ontwerp- en productkwaliteit;
b)
de specificaties van het technisch ontwerp, met inbegrip van normen, die worden toegepast en, indien de relevante geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties niet volledig worden toegepast, de middelen, inclusief andere technische specificaties waarmee wordt gewaarborgd dat aan de essentiële gezondheids- en veiligheidseisen van deze verordening die op de machine of het verwante product van toepassing zijn, wordt voldaan;
c)
de controle- en keuringstechnieken voor het ontwerp, de procedés en systematische maatregelen die zullen worden toegepast bij het ontwerpen van de machine of het verwante product;
d)
de daarbij gebruikte fabricage-, kwaliteitsbeheersings- en kwaliteitsborgingstechnieken en -procedés, alsmede de in dat verband systematisch toe te passen maatregelen;
e)
de onderzoeken en tests die vóór, tijdens en na het vervaardigen worden verricht en de frequentie waarmee dat zal gebeuren;
f)
de kwaliteitsdossiers, zoals inspectieverslagen, test- en ijkgegevens, rapporten betreffende de kwalificatie van het betrokken personeel enz.;
g)
de middelen om toezicht te houden op het bereiken van de vereiste ontwerp- en productkwaliteit en de doeltreffende werking van het kwaliteitssysteem.
3.3. De aangemelde instantie moet het kwaliteitssysteem beoordelen om te controleren of het aan de in punt 3.2 bedoelde eisen voldoet.
Zij moet veronderstellen dat aan deze eisen wordt voldaan indien de elementen van het kwaliteitssysteem voldoen aan de desbetreffende specificaties van de relevante geharmoniseerde norm.
Het auditteam moet ervaring hebben met kwaliteitsmanagementsystemen; bovendien moet ten minste één lid van het team ervaring hebben met beoordelingen op het gebied van de betrokken machine of het verwante product en de betrokken technologie en op de hoogte zijn van de essentiële gezondheids- en veiligheidseisen in bijlage III. De audit moet een inspectiebezoek aan de fabrikant omvatten. Het auditteam moet de in punt 3.1, b), bedoelde technische documentatie evalueren om te controleren of de fabrikant zich bewust is van de toepasselijke essentiële gezondheids- en veiligheidseisen in bijlage III en het vereiste onderzoek kan verrichten om te waarborgen dat de machine of het verwante product aan die eisen voldoet.
De fabrikant of de gemachtigde van de fabrikant moet van de beslissing in kennis worden gesteld.
In deze kennisgeving moeten de conclusies van de audit worden opgenomen, evenals de met redenen omklede beoordelingsbeslissing.
3.4. De fabrikant moet zich ertoe verbinden de verplichtingen die voortvloeien uit het goedgekeurde kwaliteitssysteem na te komen en ervoor te zorgen dat het systeem passend en doeltreffend blijft.
```

### eu-machinery-regulation-2023-1230 p-5784f793e5a2863ad21b4ec6 (cited by lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9)

```text
3.5. De fabrikant moet de aangemelde instantie die het kwaliteitssysteem heeft goedgekeurd op de hoogte brengen van elke voorgenomen wijziging van het kwaliteitssysteem.
De aangemelde instantie moet de voorgestelde wijzigingen beoordelen en beslissen of het gewijzigde kwaliteitssysteem blijft voldoen aan de in punt 3.2 bedoelde eisen dan wel of een nieuwe beoordeling noodzakelijk is.
Zij moet de fabrikant van haar besluit in kennis stellen. De kennisgeving moet de conclusies van het onderzoek en het met redenen omklede evaluatiebesluit bevatten.
4.
Toezicht onder de verantwoordelijkheid van de aangemelde instantie
4.1. Het toezicht heeft tot doel ervoor te zorgen dat de fabrikant naar behoren voldoet aan de verplichtingen die voortvloeien uit het goedgekeurde kwaliteitssysteem.
4.2. De fabrikant moet de aangemelde instantie voor beoordelingsdoeleinden toegang verlenen tot de ontwerp-, fabricage-, inspectie-, test- en opslagruimten en haar alle nodige informatie verstrekken, met name:
a)
de documentatie over het kwaliteitssysteem;
b)
de kwaliteitsdossiers als bedoeld in het deel van het kwaliteitssysteem dat betrekking heeft op het ontwerp, zoals resultaten van analyses, berekeningen, tests enz.;
c)
de kwaliteitsdossiers als bedoeld in het deel van het kwaliteitssysteem dat betrekking heeft op de vervaardiging, zoals inspectieverslagen, test- en kalibratiegegevens, rapporten betreffende de kwalificaties van het betrokken personeel enz.
4.3. De aangemelde instantie moet periodieke audits verrichten om te controleren of de fabrikant het kwaliteitssysteem onderhoudt en toepast, en de fabrikant een auditverslag verstrekken.
4.4. De aangemelde instantie kan bovendien onaangekondigde bezoeken aan de fabrikant brengen. Bij die bezoeken kan de aangemelde instantie zo nodig producttests verrichten of laten verrichten om te controleren of het kwaliteitssysteem goed functioneert. Zij moet de fabrikant een verslag van het bezoek en, indien tests zijn verricht, een testverslag verstrekken.
5.
CE-markering en EU-conformiteitsverklaring
5.1. De fabrikant moet overeenkomstig deze verordening de vereiste CE-markering en, onder verantwoordelijkheid van de in punt 3.1 bedoelde aangemelde instantie, het identificatienummer van die instantie aanbrengen op elk afzonderlijk product dat aan de toepasselijke eisen van deze verordening voldoet.
5.2. De fabrikant moet voor elk model van machine of verwant product een schriftelijke EU-conformiteitsverklaring opstellen en deze verklaring tot tien jaar na het in de handel brengen of in bedrijf stellen van de machine of het verwante product ter beschikking van de nationale autoriteiten houden. In de EU-conformiteitsverklaring moet worden aangegeven op welk model van machine of verwant product de verklaring betrekking heeft.
Een kopie van de EU-conformiteitsverklaring moet aan de bevoegde autoriteiten worden verstrekt indien zij daarom verzoeken.
```

### eu-machinery-regulation-2023-1230 p-2fea25b6d33a34e80a7239de (cited by lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9)

```text
6.
De fabrikant moet gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld de volgende gegevens ter beschikking van de nationale autoriteiten houden:
a)
de in punt 3.1, b), bedoelde technische documentatie;
b)
de in punt 3.1, c), bedoelde documentatie over het kwaliteitssysteem;
c)
de informatie over de in punt 3.5 bedoelde wijzigingen zoals deze zijn goedgekeurd;
d)
de in de punten 3.5, 4.3 en 4.4 bedoelde beslissingen en verslagen van de aangemelde instantie.
7.
Elke aangemelde instantie moet de autoriteit die haar heeft aangemeld op de hoogte brengen van de besluiten betreffende verleende of ingetrokken goedkeuringen voor kwaliteitssystemen en deze autoriteit op gezette tijden of op verzoek een lijst van geweigerde, geschorste of anderszins beperkte besluiten tot goedkeuring van kwaliteitssystemen verstrekken.
Elke aangemelde instantie moet de andere aangemelde instanties op de hoogte brengen van de door haar geweigerde, geschorste of ingetrokken besluiten tot goedkeuring van kwaliteitssystemen alsmede, op verzoek, van de door haar verleende besluiten tot goedkeuring van kwaliteitssystemen.
8.
Gemachtigde
De in punten 3.1, 3.5, 5 en 6 vervatte verplichtingen van de fabrikant kunnen namens en onder de verantwoordelijkheid van de fabrikant worden vervuld door de gemachtigde van de fabrikant, op voorwaarde dat zij in het mandaat gespecificeerd zijn.
BIJLAGE X
CONFORMITEIT OP BASIS VAN EENHEIDSKEURING
(Module G)
1.
```

### eu-machinery-regulation-2023-1230 p-49d3530850faec79943018a5 (context by lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

```text
Bovendien geldt het volgende:
a)
de gebruikscoëfficiënt van het geheel van metalen kabel en kabeluiteinden moet zodanig worden gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 5. De kabels mogen alleen aan de uiteinden een splits of lus hebben;
b)
wanneer kettingen van gelaste schalmen worden gebruikt, moeten deze van het type met korte schalmen zijn. De gebruikscoëfficiënt van de kettingen wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 4;
c)
de gebruikscoëfficiënt van kabels, stroppen of banden van textielvezel hangt af van het materiaal, de wijze van vervaardiging, de afmetingen en het gebruik. De coëfficiënt moet zodanig worden gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 7, op voorwaarde dat de gebruikte materialen van een zeer goede, gecontroleerde kwaliteit zijn en dat de wijze van vervaardiging geschikt is voor het beoogde gebruik. Indien zulks niet het geval is, heeft de coëfficiënt in het algemeen een hogere waarde om een gelijkwaardig veiligheidsniveau te bieden. Kabels, stroppen of banden van textielvezel mogen geen knopen, splitsen of verbindingen hebben, behalve aan het uiteinde van de strop of aan de verbinding van een gesloten strop/lus;
d)
de gebruikscoëfficiënt van alle metalen componenten van een strop, of de in combinatie met een strop gebruikte metalen delen, wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 4;
e)
de maximale werklast van een meerwegstrop wordt berekend op basis van de gebruikscoëfficiënt van het zwakste deel, het aantal delen en een verminderingsfactor die afhangt van de wijze waarop de last wordt aangeslagen;
f)
om te controleren of de adequate gebruikscoëfficiënt wordt bereikt, moet de fabrikant voor elk van de in de punten a) tot en met d) genoemde typen onderdelen de passende tests verrichten of laten verrichten.
4.1.2.6. Beheersing van de bewegingen
De inrichtingen voor het beheersen van de bewegingen moeten zodanig werken dat de machine of het verwante product waarop zij zijn aangebracht, veilig blijft.
a)
Machines of verwante producten moeten zodanig zijn ontworpen, gebouwd of uitgerust met inrichtingen dat de amplitude van de bewegingen van de componenten ervan binnen de daarvoor vastgestelde grenzen blijft. Een waarschuwingssignaal moet in voorkomend geval van tevoren aankondigen dat die inrichtingen in werking treden.
b)
Wanneer verscheidene vaste of op rails voortbewogen machines of verwante producten tegelijkertijd bewegingen kunnen uitvoeren waarbij kans op botsingen bestaat, moeten deze machines of verwante producten zodanig zijn ontworpen en gebouwd dat zij kunnen worden uitgerust met systemen waarmee dit risico kan worden vermeden.
c)
```

### eu-machinery-regulation-2023-1230 p-b3ad709470042de5f5b142d1 (cited by lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

```text
Machines en verwante producten moeten zo zijn ontworpen en gebouwd dat de lasten niet op gevaarlijke wijze uit hun baan of onverwachts in een vrije val kunnen geraken, zelfs niet wanneer de krachtbron geheel of gedeeltelijk uitvalt of wanneer de bediener ophoudt de machine te bedienen.
d)
Het mag onder normale bedrijfsomstandigheden niet mogelijk zijn de last uitsluitend met gebruikmaking van de frictierem te laten zakken, behalve bij machines of verwante producten waarvan de functie een dergelijke toepassing vereist.
e)
De grijporganen moeten zo zijn ontworpen en geconstrueerd dat een ongewild vallen van de last wordt vermeden.
4.1.2.7. Bewegingen van lasten tijdens behandeling daarvan
De bedieningspost van de machines moet zich op een plaats bevinden waar het zicht op de baan van de bewegende delen optimaal is om mogelijke botsingen met personen, materieel of andere machines die tegelijkertijd kunnen bewegen en die een mogelijke bron van gevaar zijn, te voorkomen.
Machines met geleide last moeten zodanig zijn ontworpen en gebouwd dat wordt voorkomen dat personen verwond kunnen worden door bewegingen van de last, de drager of eventuele tegengewichten.
4.1.2.8. Machines die vaste stopplaatsen bedienen
4.1.2.8.1. Bewegingen van de drager
De bewegingen van de drager van machines die vaste stopplaatsen bedienen, moeten gebeuren langs starre geleiders voor de bewegingen naar en op de stopplaatsen. Schaarsystemen worden eveneens als starre geleiding beschouwd.
4.1.2.8.2. Toegang tot de drager
Wanneer personen toegang tot de drager hebben, moet de machine zodanig ontworpen en gebouwd zijn dat de drager stationair blijft gedurende de tijd dat personen toegang tot de drager hebben, in het bijzonder tijdens het laden en lossen.
De machine moet zodanig ontworpen en gebouwd zijn dat het niveauverschil tussen de drager en de stopplaats geen risico voor struikelen oplevert.
4.1.2.8.3. Risico’s in verband met contact met de bewegende drager
De doorlopen ruimte moet tijdens de normale werking ontoegankelijk worden gemaakt indien dat nodig is om te voldoen aan het vereiste van punt 4.1.2.7, tweede alinea.
Indien het risico bestaat dat personen die zich tijdens inspectie of onderhoud onder of boven de drager bevinden, bekneld kunnen raken tussen de drager en vaste gedeelten, moet voor voldoende vrije ruimte worden gezorgd door middel van veiligheidsruimten of door mechanische inrichtingen die de beweging van de drager blokkeren.
4.1.2.8.4. Risico in verband met een last die van de drager valt
Indien er een risico kan ontstaan doordat de last van de drager valt, moet de machine zodanig zijn ontworpen en gebouwd dat dit risico wordt voorkomen.
4.1.2.8.5. Stopplaatsen
```

### eu-machinery-regulation-2023-1230 p-3e3e9852e8b16d78265f85ec (context by lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

```text
Risico’s in verband met contact van personen op stopplaatsen met de bewegende drager of andere bewegende delen moeten worden voorkomen.
Indien het risico bestaat dat personen in de door de drager doorlopen ruimte vallen wanneer de drager niet op de stopplaats aanwezig is, moeten afschermingen worden aangebracht om dit risico te voorkomen. Die afschermingen mogen niet in de richting van de doorlopen ruimte opengaan. Ze moeten voorzien zijn van een vergrendelingsinrichting met een door de positie van de drager gecontroleerde vergrendeling van de afscherming, ter voorkoming van:
a)
gevaarlijke bewegingen van de drager, voordat de afschermingen gesloten en vergrendeld zijn;
b)
de gevaarlijke opening van een afscherming, voordat de drager is gestopt op de overeenstemmende stopplaats.
4.1.3.
Geschiktheid voor het beoogde gebruik
De fabrikant moet op het tijdstip van het in de handel brengen of van de eerste inbedrijfstelling van hijs- of hefmachines of verwante producten, waaronder hijs- of hefgereedschappen alle passende maatregelen nemen of laten nemen teneinde te waarborgen dat de bedrijfsklare machines of verwante producten, waaronder bedrijfsklare hijs- of hefgereedschappen, ongeacht of deze met mankracht of machinaal werken, hun gespecificeerde functies veilig kunnen verrichten.
De in punt 4.1.2.3 bedoelde statische en dynamische tests moeten worden uitgevoerd op alle bedrijfsklare hijs- of hefmachines of verwante producten.
Wanneer de machines of verwante producten niet kunnen worden gemonteerd in de lokalen van de fabrikant, moeten de nodige maatregelen worden genomen op de plaats van gebruik door de fabrikant. In het tegengestelde geval kunnen zij worden genomen hetzij in de ruimten van de fabrikant hetzij op de plaats van gebruik.
4.2. Eisen voor andere dan met mankracht aangedreven machines of verwante producten
4.2.1. Besturing van de bewegingen
De besturingsorganen waarmee de bewegingen van de machine of het verwante product of de uitrusting ervan worden bestuurd, moeten van het “hold-to-run”-type (besturing waarbij het bedieningsorgaan moet worden aangehouden) zijn. Voor gedeeltelijk of geheel uitgevoerde bewegingen, waarbij geen gevaar bestaat voor het tegen elkaar botsen van last en machine of verwant product, mogen bovengenoemde organen echter worden vervangen door bedieningsorganen die bewegingen met automatische stilstand op van tevoren ingestelde posities mogelijk maken, zonder dat de bediener de bedieningsorganen ingeschakeld houdt.
4.2.2. Belastingsbegrenzing
Machines en verwante producten waarvan de maximale werklast ten minste 1 000 kg of het kantelmoment ten minste 40 000 Nm bedraagt, moeten zijn uitgerust met inrichtingen die de bestuurder waarschuwen en gevaarlijke bewegingen voorkomen in geval van:
a)
overbelasting door overschrijding van de maximale werklast of van het maximale kantelmoment door een te zware werklast, of
b)
overschrijding van het kantelmoment.
```

### eu-machinery-regulation-2023-1230 p-f0dc3b14c6d2a25cd24c4bb3 (context by lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

```text
een lichtsignaleringssysteem dat is afgestemd op de voorziene gebruiksomstandigheden; deze laatste eis is niet van toepassing op machines en verwante producten die uitsluitend voor ondergrondse werkzaamheden zijn bestemd en die geen elektriciteit verbruiken;
c)
indien nodig, een aangepaste verbinding tussen de aanhanger en de machine of het verwante product om de signalen te doen werken.
Wanneer bij gebruik van op afstand bestuurde machines of verwante producten onder normale gebruiksomstandigheden personen gevaar lopen op botsingen of beknellingen, moeten deze machines van passende middelen zijn voorzien om hun bewegingen te signaleren of van middelen om personen tegen die risico’s te beschermen. Dit geldt ook voor machines en verwante producten waarvan het gebruik een systematische herhaling van voor- en achteruitbewegingen op één lijn impliceert en wanneer de bestuurder geen rechtstreeks zicht heeft op de zone achter de machine.
Machines en verwante producten moeten zodanig gebouwd zijn dat een ongewilde buitendienststelling van de waarschuwings- en signaleringsinrichtingen onmogelijk is. Als dit met het oog op de veiligheid noodzakelijk is, moeten deze inrichtingen zijn uitgerust met middelen aan de hand waarvan men kan opmaken of alles goed functioneert en die de bediener opmerkzaam maken op elk defect.
Indien de bewegingen van een machine of bijbehorend gereedschap bijzondere gevaren met zich meebrengen, moet op de machine een opschrift zijn aangebracht dat op voldoende afstand leesbaar is voor iemand die de machine nadert en hem of haar in verband met zijn of haar veiligheid verbiedt zich tijdens de werkzaamheden in de nabijheid van de machine te begeven.
3.6.2. Merktekens
1) Machines en verwante producten moeten goed leesbaar en onuitwisbaar de volgende aanduidingen hebben:
a)
het nominale vermogen uitgedrukt in kilowatt (kW);
b)
de massa van de meest gangbare configuratie uitgedrukt in kilogram (kg).
2) Daarnaast moeten machines en verwante producten in voorkomend geval goed leesbaar en onuitwisbaar de volgende aanduidingen hebben:
a)
de voorziene maximale trekkracht op de trekhaak, uitgedrukt in Newton (N);
b)
de voorziene maximale verticale belasting op de trekhaak, uitgedrukt in Newton (N).
3.6.3. Gebruiksaanwijzing
3.6.3.1. Trillingen
In de gebruiksaanwijzing moeten de volgende gegevens worden vermeld betreffende de trillingen, uitgedrukt als versnelling (m/s2), die door de machine of het verwante product worden doorgegeven aan het hand-armstelsel dan wel aan het gehele lichaam:
```

### eu-machinery-regulation-2023-1230 p-f37b26ad2cd5044b3162bb03 (cited by lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

```text
a)
de totale waarde van de trillingen waaraan het hand-armstelsel wordt blootgesteld als gevolg van continue trillingen;
b)
de gemiddelde waarde van de piekamplitude van de versnelling ten gevolge van herhaalde schoktrillingen waaraan het hand-armstelsel wordt blootgesteld;
c)
de maximale kwadratische gemiddelde waarde van de frequentie van de gewogen versnelling waaraan het gehele lichaam wordt blootgesteld, wanneer deze meer dan 0,5 m/s2 bedraagt. Wanneer deze waarde niet meer dan 0,5 m/s2 bedraagt, moet dit worden vermeld;
d)
de onzekerheid van de metingen.
Deze waarden moeten voor de betrokken machine of het betrokken verwante product daadwerkelijk worden gemeten, dan wel vastgesteld uitgaande van metingen bij een technisch vergelijkbare machine die of een technisch vergelijkbaar verwant product dat representatief is voor de te vervaardigen machine of het te vervaardigen verwante product.
Wanneer de geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties niet kunnen worden toegepast, moeten de trillingen worden gemeten met de voor de betreffende machine of het betreffende verwante product meest geschikte meetnorm.
De bedrijfsomstandigheden van de machine tijdens de metingen en de voor de metingen gebruikte meetnorm moeten worden beschreven.
3.6.3.2. Multifunctioneel gebruik
De gebruiksaanwijzing van een machine die of verwant product dat afhankelijk van de gebruikte uitrusting voor verschillende gebruiksdoeleinden geschikt is, en de gebruiksaanwijzing van verwisselbare uitrustingsstukken moeten de noodzakelijke gegevens bevatten om de eigenlijke machine of het eigenlijke verwante product en de verwisselbare uitrustingsstukken die erop kunnen worden gemonteerd, zonder gevaar te kunnen monteren en gebruiken.
3.6.3.3. Autonome mobiele machines of verwante producten
In de gebruiksaanwijzing van autonome mobiele machines of verwante producten moeten de kenmerken van de voorziene bewegings- en werkgebieden en gevarenzones worden vermeld.
4. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN OM DE AAN HIJS- OF HEFVERRICHTINGEN VERBONDEN RISICO’S TE VERHELPEN
Machines of verwante producten waaraan risico’s in verband met hijs- of hefverrichtingen verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
4.1. Algemeen
4.1.1.
Voor de toepassing van punt 4.1. wordt verstaan onder:
```

### eu-machinery-regulation-2023-1230 p-bca7cd1444230586cce761ad (context by lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

```text
a)
“hijs- of hefverrichting”: verplaatsing van ladingseenheden bestaande uit goederen en/of personen waarbij op een bepaald moment een verandering van niveau vereist is;
b)
“geleide last”: last waarvan de volledige verplaatsing gebeurt langs starre of soepele geleiders waarvan de plaats in de ruimte door vaste punten wordt bepaald;
c)
“gebruikscoëfficiënt”: rekenkundige verhouding tussen de door de fabrikant gegarandeerde last die door een component kan worden gehouden, en de maximale werklast die op de component is aangegeven;
d)
“testcoëfficiënt”: rekenkundige verhouding tussen de last die voor de statische of dynamische test van de machine of het verwante product of het hijs- of hefgereedschap wordt gebruikt, en de maximale werklast die respectievelijk op de machine of het verwante product of het hijs- of hefgereedschap is aangegeven;
e)
“statische test”: test waarbij de machine of het verwante product of het hijs- of hefgereedschap eerst wordt geïnspecteerd, waarbij daarop vervolgens een kracht wordt uitgeoefend overeenkomende met de maximale werklast vermenigvuldigd met de passende statische testcoëfficiënt, en waarbij de machine of het gereedschap nadat de uitoefening van de kracht is stopgezet, opnieuw wordt geïnspecteerd om te verifiëren of er geen schade is opgetreden;
f)
“dynamische test”: test waarbij de machine of het verwante product in alle mogelijke configuraties in werking wordt gesteld met de maximale werklast vermenigvuldigd met de juiste dynamische-testcoëfficiënt, waarbij rekening wordt gehouden met het dynamische gedrag van de hijs- of hefmachine teneinde de goede werking ervan te verifiëren;
g)
“drager”: gedeelte van de machine of het verwante product dat de personen en/of goederen draagt.
4.1.2.
Beveiliging tegen mechanische risico’s
4.1.2.1. Risico’s door onvoldoende stabiliteit
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat de overeenkomstig punt 1.3.1 vereiste stabiliteit in en buiten bedrijf gehandhaafd blijft, met inbegrip van alle stadia van het vervoer, het monteren en het ontmantelen, bij voorzienbare defecten van componenten en ook tijdens de tests die overeenkomstig de gebruiksaanwijzing worden verricht. De fabrikant gebruikt hiertoe de passende verificatiemethoden.
4.1.2.2. Machines en verwante producten die zich over geleide rails en loopsporen bewegen
De machine of het verwante product moet uitgerust zijn met voorzieningen die inwerken op de geleiding of loopsporen om ontsporing te voorkomen.
```

