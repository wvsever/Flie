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
  "seconds": 34.9,
  "detail": "run by the remote factory executor at 209a072319a487b16472bfba49b78b6533bac7e7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.6,
  "detail": "run by the remote factory executor at 209a072319a487b16472bfba49b78b6533bac7e7"
 }
]
```

## lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4

- inputSha256: `2bd8a4953fb1bc4829332e8b41ae2955c75bc7cf4166f072d70bc38f1a47f147`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4",
 "kind": "obligation",
 "title": "Vlaanderen guidance (not law) on the non-residential renovation obligation, matching Energiebesluit art. 9.3.1 § 1 (version from 1 September 2026): within six years after the authentic deed of a sale, exchange, gift or contribution in full ownership, or the creation or transfer of a building lease or long lease, a non-residential unit must have roof insulation with U at most 0.24 W/m²K where R 0.75 m²K/W is not reached, single glazing replaced by glazing with U at most 1 W/m²K, central space-heating generators older than 15 years replaced unless the installation meets the minimum renovation requirements (no new oil boiler where the street has a gas network), and cooling installations older than 15 years using ozone-depleting refrigerants or refrigerants with GWP of 2500 or more replaced",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c",
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-206f4c5b61a9c6a9f64ab63a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Zo moet elke niet-residentiële gebouweenheid binnen de 6 jaar na verkoop en andere overdrachten verplicht aan een aantal energiebesparende maatregelen voldoen, en een minimaal energielabel behalen. Deze termijn van 6 jaar is ook van toepassing op alle lopende overdrachten sinds 1 januari 2022."
  },
  {
   "id": "e2",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-206f4c5b61a9c6a9f64ab63a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Als voor dakisolatie de minimale R-waarde van 0,75 m²K/W niet gehaald wordt, moet dakisolatie met een maximale U-waarde van 0,24 W/m²K geplaatst worden."
  },
  {
   "id": "e3",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-206f4c5b61a9c6a9f64ab63a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Als enkel glas aanwezig is, moet u dat vervangen door beglazing met een maximale U-waarde van 1 W/m²K."
  },
  {
   "id": "e4",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-206f4c5b61a9c6a9f64ab63a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Alle centrale opwekkers voor ruimteverwarming die ouder zijn dan 15 jaar moeten vervangen worden, tenzij u kunt aantonen dat de installatie aan de minimale installatie-eisen voor renovatie voldoet.\nAls er een aardgasnet aanwezig is in de straat, mag een stookolieketel niet vervangen worden door een nieuwe stookolieketel."
  },
  {
   "id": "e5",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-d0a5296982089445b01b5c63",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Alle koelinstallaties die ouder zijn dan 15 jaar en gebruik maken van koelmiddelen op basis van ozonafbrekende stoffen of koelmiddelen met een GWP-waarde van 2500 of hoger, moeten vervangen worden door koelinstallaties die geen gebruik maken van die schadelijke koelmiddelen."
  },
  {
   "id": "e6",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-d0a5296982089445b01b5c63",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het minimale maatregelenpakket geldt enkel voor de individuele onderdelen van de gebouweenheid die overgedragen wordt. Onderdelen van gebouweenheden die niet overdragen worden of collectieve onderdelen (bv. gemeenschappelijke dakdelen, installaties die ook andere eenheden koelen of verwarmen) moeten niet aangepakt worden."
  },
  {
   "id": "e7",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-9e9906b1789bf3262c1b895f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het is vrijgesteld van de verplichtingen rond dakisolatie, beglazing, centrale opwekkers voor ruimteverwarming en koelinstallaties."
  },
  {
   "id": "e8",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-9e9906b1789bf3262c1b895f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wat binnen de 6 jaar na het verwerven wordt gesloopt, moet niet voldoen aan de renovatieverplichting.\nTijdelijke verplaatsbare constructies, die minder dan 2 jaar in gebruik worden genomen, moeten niet voldoen aan de renovatieverplichting."
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5eb3bef47bdb76d4e93dd815",
   "versionId": "1546003",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "§1. Niet-residentiële gebouwen en niet-residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus :"
  },
  {
   "id": "e10",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-9e9906b1789bf3262c1b895f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Als het niet-residentieel gebouw een beschermd monument is, stads- of dorpsgezicht, of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed gelden niet alle onderdelen van de renovatieverplichting:"
  },
  {
   "id": "e11",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-d16733db86b5d91cd6bb3562",
   "versionId": "1431031",
   "versionStart": "2022-01-01",
   "versionEnd": "",
   "quote": "De verplichtingen zoals vermeld in artikel 9.3.1 worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter."
  },
  {
   "id": "e12",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-bdb3ba48f2d6c801703815bc",
   "versionId": "1546004",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "In afwijking van artikel 9.3.1 zijn niet-residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of de vestiging of overdracht van het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1."
  },
  {
   "id": "e13",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-bdb3ba48f2d6c801703815bc",
   "versionId": "1546004",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "In afwijking van artikel 9.3.1 is een niet-residentieel gebouw dat een beschermd monument is, deel uitmaakt van een stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen vermeld in artikel 9.3.1, §1 en §2."
  },
  {
   "id": "e14",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-bdb3ba48f2d6c801703815bc",
   "versionId": "1546004",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "In afwijking van artikel 9.3.1 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor niet-residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn."
  }
 ],
 "actor": {
  "text": "The owner, building leaseholder or long leaseholder of a non-residential building unit acquired by a qualifying transfer (Energiebesluit art. 9.3.3, read as context, places the duty on them).",
  "evidenceIds": [
   "e1",
   "e9",
   "e11"
  ]
 },
 "action": {
  "text": "Carries out the minimum package of measures: roof insulation, replacement of single glazing, replacement of old central heat generators and of old cooling installations with harmful refrigerants.",
  "evidenceIds": [
   "e2",
   "e3",
   "e4",
   "e5"
  ]
 },
 "conditions": [
  {
   "text": "The package covers only the individual parts of the transferred unit; units not transferred and collective parts need not be addressed.",
   "evidenceIds": [
    "e6"
   ]
  },
  {
   "text": "Old heat generators need not be replaced if the installation meets the minimum renovation requirements; a new oil boiler is not allowed where a gas network is present in the street.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Protected monuments, protected townscapes and buildings in the established inventory of architectural heritage are exempt from the roof, glazing, heating and cooling measures.",
   "evidenceIds": [
    "e10",
    "e7",
    "e13"
   ]
  },
  {
   "text": "Buildings demolished within six years of acquisition are exempt (guidance and Energiebesluit art. 9.3.2, first paragraph). For temporary movable constructions the guidance says those used for less than two years are not covered; art. 9.3.2, fourth paragraph, only lets the minister provide an exemption for temporary movable constructions not permanently anchored to the ground.",
   "evidenceIds": [
    "e8",
    "e12",
    "e14"
   ]
  }
 ],
 "timing": [
  {
   "text": "Within six years after the authentic deed (or the creation or transfer of the lease right); the six-year term also applies to transfers since 1 January 2022 that are still running.",
   "evidenceIds": [
    "e1",
    "e9"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Roof: if R 0.75 m²K/W is not reached, insulation with U at most 0.24 W/m²K. Glazing: U at most 1 W/m²K.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  },
  {
   "text": "Heat generators and cooling installations: older than 15 years; refrigerants with GWP of 2500 or more, or ozone-depleting.",
   "evidenceIds": [
    "e4",
    "e5"
   ]
  }
 ],
 "limitations": [
  "flemish-nonresidential-renovation-obligation is a text-only snapshot of a Vlaanderen.be web page (authority INSTRUCTION): government guidance, not a legal instrument. It cannot change what the law requires; the snapshot date and whether the page was changed since were not verified.",
  "Context from the Energiebesluit (flemish-energy-decree-2010, Codex Vlaanderen, LEGISLATION): art. 9.3.1 in its archived version from 1 September 2026 (§ 4 likewise) and art. 9.3.3 in its version from 1 January 2022; whether that version is in force unchanged on 9 December 2026 was not verified.",
  "Conflict between guidance pages: the companion page flemish-nonresidential-energy-guidance still says \"binnen de 5 jaar\"; the archived Energiebesluit art. 9.3.1 § 1 says six years. Under AGENTS.md the legal instrument's six years is the default; the guidance is not a source of the value.",
  "Second reading (10 December 2026): art. 9.3.2 (version from 1 September 2026) was read and quoted for the demolition and heritage exemptions. The two-year criterion for temporary constructions is in the guidance only; the ministerial rules under art. 9.3.2 are not saved. Art. 9.3.2 also exempts the creation or transfer of a building lease or long lease on the roof of a non-residential building, which the guidance page does not mention. The archived version of art. 9.3.1 itself applies \"binnen zes jaar\" to deeds from 1 January 2022 (§ 2) and from 1 January 2023 (§ 4); the version before 1 September 2026 and the amending decree are not saved, so the statement that six years covers every transfer since 1 January 2022 rests on that wording and on the guidance. The five-year wording of the other guidance page changes nothing in Flie and is recorded here as documentation.",
  "For a contractor this is market information on what a client must do; the contractor carries no duty under these passages, and Flie must not tell a client that works satisfy the obligation.",
  "Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### flemish-nonresidential-renovation-obligation p-206f4c5b61a9c6a9f64ab63a (cited)

```text
Gedaan met laden. U bevindt zich op: Renovatieverplichting voor niet-residentiële gebouwen
Renovatieverplichting voor niet-residentiële gebouwen
De renovatieverplichting die sinds 1 januari 2022 geldt, is een eerste stap richting de langetermijndoelstelling (koolstofneutraliteit). Zo moet elke niet-residentiële gebouweenheid binnen de 6 jaar na verkoop en andere overdrachten verplicht aan een aantal energiebesparende maatregelen voldoen, en een minimaal energielabel behalen. Deze termijn van 6 jaar is ook van toepassing op alle lopende overdrachten sinds 1 januari 2022.
Eigenaars van kleine niet-residentiële gebouweenheden (vb. bakker, restaurant, B&B,...) kunnen kiezen voor een aangepast traject, met de renovatieverplichting voor kleine niet-residentiële gebouwen, het energieprestatiecertificaat voor kleine niet-residentiële gebouweenheden (kNR) en het langetermijnpad dat daarbij hoort. Dat traject is afgestemd op de typische eigenschappen en noden van deze eenheden.
De renovatieplicht bestaat uit twee onderdelen, en aan beide moet worden voldaan binnen de 6 jaar na verkoop (en andere overdrachten (open definitie) ), erfpacht en opstalrecht:
een minimaal maatregelenpakket
een minimaal te behalen energielabel.
Uit het EPC NR kunt u afleiden welke aanpassingen nodig zijn om te voldoen aan de renovatieverplichting.
Minimaal maatregelenpakket
Dakisolatie
Als voor dakisolatie de minimale R-waarde van 0,75 m²K/W niet gehaald wordt, moet dakisolatie met een maximale U-waarde van 0,24 W/m²K geplaatst worden.
De keuze voor dakisolatie is geïnspireerd op de dakisolatienorm. Die norm geldt al langer voor woningen om een minimale woonkwaliteit te garanderen.
Beglazing
Als enkel glas aanwezig is, moet u dat vervangen door beglazing met een maximale U-waarde van 1 W/m²K.
De keuze voor isolerende beglazing is geïnspireerd op de dubbelglasnorm. Die norm geldt al langer voor woningen om een minimale woonkwaliteit te garanderen en de energievraag terug te dringen.
Verwarming
Alle centrale opwekkers voor ruimteverwarming die ouder zijn dan 15 jaar moeten vervangen worden, tenzij u kunt aantonen dat de installatie aan de minimale installatie-eisen voor renovatie voldoet.
Als er een aardgasnet aanwezig is in de straat, mag een stookolieketel niet vervangen worden door een nieuwe stookolieketel.
Met deze maatregelen verbeteren we de efficiëntie en verminderen we de CO2-uitstoot van de verwarmingsinstallatie.
Koeling
```

### flemish-nonresidential-renovation-obligation p-d0a5296982089445b01b5c63 (context)

```text
Alle koelinstallaties die ouder zijn dan 15 jaar en gebruik maken van koelmiddelen op basis van ozonafbrekende stoffen of koelmiddelen met een GWP-waarde van 2500 of hoger, moeten vervangen worden door koelinstallaties die geen gebruik maken van die schadelijke koelmiddelen.
Daarmee bouwen we verder op Europese regelgeving, namelijk het verbod op het gebruik van koelmiddelen op basis van ozonlaagafbrekende stoffen in nieuwe koelinstallaties sinds 2004. En het verbod op het vullen van koelinstallaties op basis van diezelfde stoffen sinds 2015.
Het minimale maatregelenpakket geldt enkel voor de individuele onderdelen van de gebouweenheid die overgedragen wordt. Onderdelen van gebouweenheden die niet overdragen worden of collectieve onderdelen (bv. gemeenschappelijke dakdelen, installaties die ook andere eenheden koelen of verwarmen) moeten niet aangepakt worden.
Minimaal energielabel
Naast het minimale maatregelenpakket moet de gebouweenheid binnen de 6 jaar na verkoop (en andere overdrachten (open definitie) ), erfpacht en opstalrecht, een minimaal aandeel hernieuwbare energie van 5% (of label E) behalen. Het label moet worden aangetoond met een energieprestatiecertificaat voor niet-residentiële gebouwen.
Als eigenaar kunt u zelf beslissen welke extra maatregelen u neemt om het energielabel te behalen. Op die manier bepaalt u zelf welke maatregelen het meest kostenefficiënt zijn of het best passen bij de energetische renovatie van uw pand. Niet-residentiële gebouwen hebben immers uiteenlopende kenmerken en verschillen sterk in gebruik: niet alle isolatiemaatregelen of installatietechnieken zijn even efficiënt voor elk gebouw.
De labelverplichting geldt enkel als de gebouweenheid deel uitmaakt van een niet-residentieel gebouw dat in totaliteit verkocht wordt.
Tijdlijn van verplichtingen
De verplichting om over een EPC NR te beschikken, zal stap voor stap verscherpen tot elke grote niet-residentiële gebouweenheid in 2026 over een EPC beschikt, ook zonder dat het overgedragen of verhuurd wordt.
De overheid en publieke organisaties hebben een voorbeeldfunctie en zet daarom enkele stappen al vroeger.
Stap 1/12023
EPC NR verplicht bij verkoop, bij erfpacht, bij opstalrecht en verhuur
Tussen 1 januari 2023 tot 30 april 2023 moest een niet-residentiële gebouweenheid bij verkoop, bij erfpacht, bij opstalrecht of bij het afsluiten van een nieuw huurcontract verplicht over een EPC NR beschikken.
Stap 1/52023
EPC NR verplicht bij alle verkoop, ruil, schenking of inbreng in een rechtspersoon en verhuur
Op het moment dat de gebouweenheid wordt aangeboden voor bijvoorbeeld verkoop of verhuur, moet het EPC NR beschikbaar zijn.
Op het moment van de overdracht (uiterlijk op de datum van het verlijden van de akte of het vestigen van het opstalrecht of de erfpacht), moet het EPC NR aan de nieuwe eigenaar of nieuwe huurder bezorgd zijn.
uitzonderingen gelden voor:
tijdelijke constructies (minder dan 2 jaar in gebruik)
kleine alleenstaande gebouweenheden met bruikbare vloeroppervlakte kleiner dan 50 m².
```

### flemish-nonresidential-renovation-obligation p-a9214ca26b4ce482ab2913d6 (context)

```text
Stap 1/12024
EPC NR verplicht voor alle publieke en overheidsgebouwen
Sinds 1 januari 2024 moeten alle grote niet-residentiële gebouweenheden in publieke gebouwen en overheidsgebouwen beschikken over een EPC voor niet-residentiële gebouwen.
Het huidige EPC Publiek kan dus niet langer gebruikt worden om aan de verplichtingen voor publieke gebouwen te voldoen. Voor publieke gebouwen met een bruikbare vloeroppervlakte groter dan 250m² geldt bovendien een uithangplicht.
Uitzondering voor kleine niet-residentiële publieke gebouwen: om aan de uithangplicht te voldoen, kan tot uiterlijk 1 januari 2025 een EPC Publiek gebruikt worden, op voorwaarde dat de metingen opgestart zijn voor 1 januari 2023 en dat het EPC uiterlijk op 1 februari 2024 werd ingediend. Nadien kan enkel nog een EPC kNR of een EPC NR gebruikt worden.
Stap 1/12025
EPC NR verplicht voor alle grote niet-residentiële gebouweenheid (met een vloeroppervlakte groter dan 1000 m²)
Vanaf 1 januari 2025 moet elke grote niet-residentiële gebouweenheid met een bruikbare vloeroppervlakte groter dan of gelijk aan 1000 m² over een EPC NR beschikken, ongeacht verkoop (of andere overdrachten) of verhuur.
Stap 1/12026
EPC NR verplicht voor alle grote niet-residentiële gebouwen
Vanaf 1 januari 2026 moet elke grote niet-residentiële gebouweenheid met een bruikbare vloeroppervlakte kleiner dan 1000 m² over een EPC NR beschikken, ongeacht verkoop (en andere overdrachten) of verhuur.
Stap 1/12028
Minimaal label E voor publieke en overheidsgebouwen
Vanaf 1 januari 2028 moeten alle grote gebouweenheden van publieke gebouwen en overheidsgebouwen (behalve voor gemeenschapsonderwijs en gesubsidieerd onderwijs) over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Stap 1/12030
Minimaal Label E voor elke grote niet-residentiële gebouweenheid
Vanaf 1 januari 2030 moet elke grote niet-residentiële gebouweenheid over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Om te voorkomen dat gebouwen die gesloopt worden nog een EPC moeten laten opmaken, voorziet de Vlaamse overheid in een uitzondering op de algemene EPC-verplichting (bovenstaande puntjes 2024, 2025 en 2026, 2028 en 2030). Gebouwen waarvoor een sloopvergunning werd verleend, moeten niet voldoen aan de EPC-plicht. De eigenaar (of erfpachter/opstalhouder) meldt dit uiterlijk één maand voor het EPC vernieuwd moet worden en bewijst binnen 6 jaar dat de sloopwerken werden voltooid. Let op: deze uitzondering geldt niet in geval van overdracht (bovenstaand puntje 2023). Bij elke verkoop, ruil, schenking of inbreng in een rechtspersoon blijft een EPC NR nodig.
Voorbeelden:
u verkoopt in 2024 een niet-residentieel gebouw: u zal op het moment dat het gebouw te koop wordt aangeboden een EPC NR moeten hebben en op het moment van overdracht zal het EPC NR aan de koper overhandigd moeten worden.
```

### flemish-nonresidential-renovation-obligation p-e8925d7d1da59dd9e835164c (context)

```text
Een gebouweenheid (open definitie) kan verschillende bestemmingen huisvesten.
De gebouweenheid valt onder het toepassingsgebied van de renovatieverplichting voor niet-residentiële gebouwen, als de gebouweenheid een niet-residentiële hoofdbestemming heeft.
Wanneer is de hoofdbestemming ‘niet-residentieel’?
Wat de hoofdbestemming is van een gebouweenheid, hangt af van de oppervlakte die de verschillende functies innemen binnen de gebouweenheid.
Als de delen van de eenheid waar een industriële activiteit plaatsvindt meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid innemen, is de hoofdbestemming van de gebouweenheid industrie en valt de gebouweenheid niet onder het toepassingsgebied van de renovatieverplichting.
In alle andere gevallen geldt dat de hoofdbestemming van de gebouweenheid gelijkgesteld wordt aan de bestemming die de grootste bruikbare vloeroppervlakte beslaat. Als er geen grootste aandeel in de bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming van de gebouweenheid niet-residentieel.
Voorbeelden
Voorbeeld van gebouweenheid met als verdeling van de bruikbare vloeroppervlakte: Moet deze gebouweenheid voldoen aan de renovatieverplichting?
25% heeft de bestemming ‘niet-residentieel’
75% heeft de bestemming ‘industrie’ Nee.
De hoofdbestemming van de gebouweenheid is ‘industrie’, want meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid heeft een industriële bestemming.
55% heeft de bestemming ‘niet-residentieel’
45% heeft de bestemming ‘wonen’ Ja.
De hoofdbestemming van de gebouweenheid is ‘niet-residentieel’, want er is geen industriële bestemming in deze gebouweenheid en de niet-residentiële bestemming beslaat de grootste oppervlakte.
35% heeft de bestemming ‘niet-residentieel’
65% heeft de bestemming ‘industrie’
Ja.
De hoofdbestemming van de gebouweenheid is ‘niet-residentieel’, want de industriële bestemming binnen de gebouweenheid beslaat minder dan 70% van de bruikbare vloeroppervlakte.
50% heeft de bestemming ‘niet-residentieel’
50% heeft de bestemming ‘wonen’ Ja.
```

### flemish-nonresidential-renovation-obligation p-9e9906b1789bf3262c1b895f (cited)

```text
De hoofdbestemming is niet-residentieel, want er is geen industriële bestemming in deze gebouweenheid en de niet-residentiële en residentiële delen zijn exact even groot.
25% heeft de bestemming niet-residentieel
20% heeft de bestemming wonen
55% heeft de bestemming industrie Ja.
De hoofdbestemming is niet-residentieel, want de industriële bestemming binnen de gebouweenheid beslaat minder dan 70% van de bruikbare vloeroppervlakte (waardoor de hoofdbestemming per definitie niet industrie kan zijn) en het niet-residentiële deel binnen de gebouweenheid is groter dan het aandeel ‘wonen’.
Geldt de renovatieverplichting voor een niet-residentieel beschermd gebouw (erfgoed)?
Als het niet-residentieel gebouw een beschermd monument is, stads- of dorpsgezicht, of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed gelden niet alle onderdelen van de renovatieverplichting:
het is vrijgesteld van de verplichtingen rond dakisolatie, beglazing, centrale opwekkers voor ruimteverwarming en koelinstallaties.
en zijn de kleine gebouweenheden ook vrijgesteld van het voldoen aan het minimaal energielabel.
Wat bij slopen en bij tijdelijke constructies?
Wat binnen de 6 jaar na het verwerven wordt gesloopt, moet niet voldoen aan de renovatieverplichting.
Tijdelijke verplaatsbare constructies, die minder dan 2 jaar in gebruik worden genomen, moeten niet voldoen aan de renovatieverplichting.
Wat als het gebouw binnen de 6 jaar verandert van eigenaar?
De koper, erfpachter, opstalhouder of ontvanger van de schenking moet dan binnen de resterende termijn voldoen aan de eisen waaraan de vorige eigenaar of houder van de zakelijke rechten moest voldoen.
Een erfenis valt niet onder een notariële overdracht in volle eigendom en moet dus niet standaard aan de renovatieverplichting voldoen. Echter, bij een erfenis die plaatsvindt tijdens de looptijd van de renovatieverplichting moet de erfgenaam/legataris binnen de resterende termijn voldoen aan de eisen waaraan de erflater moest voldoen.
Wetgeving
Energiedecreet artikel 11.2/2.1.
Informatieverplichting voor verkoper en notaris
Iedereen die een niet-residentieel gebouw met een slecht label (F of slechter) in volle eigendom notarieel overdraagt of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit ook vermelden dat er een renovatieverplichting op het gebouw rust.
Op die manier wordt de potentiële koper geïnformeerd over de verplichtingen die op het gebouw rusten.
```

### flemish-nonresidential-renovation-obligation p-ed14a6eac1d42ff9215f7963 (context)

```text
Als er een renovatieverplichting van toepassing is op het gebouw, moet dit ook vermeld worden in de onderhandse akte (compromis) en de authentieke akte.
Situatie als huurder
Van zodra de niet-residentiële gebouweenheid die u huurt, verkocht wordt (of een andere overdracht (open definitie) plaatsvindt), zal de nieuwe eigenaar actie moeten ondernemen om aan de verplichtingen te voldoen. De huurder zal daarbij rekening moeten houden met eventuele hinder tijdens werken aan het gebouw.
Doorgaans houden de nieuwe voorwaarden voor niet-residentiële gebouwen geen verplichtingen in voor huurders.
Bij een gebouw dat casco verhuurd wordt en waarbij de huurder bijvoorbeeld een koelinstallatie plaatst om het gebouw te koelen, zal de huurder moeten instaan voor de uitvoering van de maatregel die gericht is op de koelinstallatie.
Sancties
Het Vlaams Energie- en Klimaatagentschap start de handhavingsprocedure:
als er 6 jaar na verkoop (en andere overdrachten (open definitie) ), opstalrecht of erfpacht geen EPC aanwezig is,
of als uit het beschikbare EPC blijkt dat er niet aan de vereiste energieprestatieniveaus is voldaan.
De gevolgen voor u:
als u de renovatieverplichting niet naleeft, riskeert u een administratieve geldboete van 500 euro tot 200.000 euro.
de boete heft de verplichting niet op: het Vlaams Energie- en Klimaatagentschap legt meteen een nieuwe termijn vast waarbinnen u aan de verplichting moet voldoen.
Wetgeving
Toepassingsgebied renovatieverplichting niet-residentiële gebouwen: Energiebesluit artikel 9.3.1
Uitzonderingen: Energiebesluit artikel 9.3.2
Sancties: Energiedecreet artikel 13.4.9/1
Definities
Definitie niet-residentieel: Energiebesluit artikel 1.1.1, 72°/0/1
Definitie kleine niet-residentiële eenheid: Energiebesluit artikel 1.1.1, 60°/1
Definitie hoofdbestemming: Energiebesluit artikel 1.1.1, 47°/2/1
```

### flemish-energy-decree-2010 p-ee957b3fdd557d6fbe00279c (context)

```text
§ 5. Als bij de controle, vermeld in artikel 13.1.4 van het Energiedecreet van 8 mei 2009, blijkt dat de EPB-aangifte niet met de werkelijkheid overeenstemt, vervalt het energieprestatiecertificaat bouw in kwestie. Als een nieuwe EPB-aangifte wordt ingediend, wordt ook een nieuw energieprestatiecertificaat bouw verstrekt.
```

### flemish-energy-decree-2010 p-5eb3bef47bdb76d4e93dd815 (cited)

```text
§1. Niet-residentiële gebouwen en niet-residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus :
1° als voor dakisolatie de minimale R-waarde van 0,75 m2K/W niet gehaald wordt op de datum van het verlijden van de authentieke akte, wordt dakisolatie met een maximale U-waarde van 0,24 W/m2K geplaatst;
2° aanwezig enkel glas wordt vervangen door beglazing met een maximale U-waarde 1 W/m2K;
3° aanwezige centrale warmteopwekkers die deel uitmaken van een installatie voor ruimteverwarming die ouder dan vijftien jaar zijn op de datum van het verlijden van de authentieke akte, worden vervangen door een nieuwe warmteopwekker, tenzij kan worden aangetoond dat de installatie voor ruimteverwarming aan de minimale installatie-eisen voor renovatie, zoals beschreven in Bijlage XII van dit besluit, voldoet. Als er een aardgasnet aanwezig is in de straat, mag daarbij geen nieuwe stookolieketel geplaatst worden.
4° Koelinstallaties die ouder zijn dan vijftien jaar op de datum van het verlijden van de authentieke akte en gebruik maken van koelmiddelen op basis van ozonlaagafbrekende stoffen, zoals omschreven in titel II, hoofdstuk 1.1, artikel 1.1.2 van het VLAREM of gebruik maken van koelmiddelen met een GWP-waarde van minstens 2500, berekend volgens de methodiek vastgelegd in bijlagen I, II en IV van EU-verordening 517/2014, worden verplicht vervangen door koelinstallaties die geen gebruik maken van dergelijke koelmiddelen.
Niet-residentiële eenheden die deel uitmaken van een groter gebouw waarbij niet alle eenheden worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, voldoen alleen voor de individuele onderdelen van die eenheid aan de verplichtingen, vermeld in het eerste lid. Verschillende niet-residentiële eenheden die samen een niet-residentieel gebouw vormen en waarbij het gebouw in totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, voldoen voor alle onderdelen aan de verplichtingen, vermeld in het eerste lid.
Niet-residentiële gebouwen en niet-residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat niet-residentiële gebouwen of een energieprestatiecertificaat bij de bouw, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid. In geval het gaat over kleine niet-residentiële eenheden komt ook een energieprestatiecertificaat kleine niet-residentiële gebouwen of een energieprestatiecertificaat residentiële gebouwen in aanmerking.
```

### flemish-energy-decree-2010 p-2163353dacfe20a89d31ad49 (context)

```text
§2. Naast de verplichtingen vermeld in paragraaf 1 behalen kleine niet-residentiële eenheden die samen een niet-residentieel gebouw vormen, die in totaliteit worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon en waarbij de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2022, bijkomend binnen zes jaar vanaf de datum van de authentieke akte ook een energieprestatiecertificaat kleine niet-residentiële gebouwen of residentiële gebouwen met een minimaal energieprestatielabel C, afhankelijk van de bestemming van de gebouweenheid.
In afwijking van het eerste lid behaalt elke kleine niet-residentiële eenheid het volgende minimaal energieprestatielabel:
1° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2023:
a) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label D als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
2° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2028:
a) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
3° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2035:
a) label B als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
4° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of het overdragen van een opstalrecht of het vestigen of het overdragen van een erfpacht plaatsvindt vanaf 1 januari 2040:
a) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label B als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
5° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of het overdragen van een opstalrecht of het vestigen of het overdragen van een erfpacht plaatsvindt vanaf 1 januari 2045:
a) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is.
```

### flemish-energy-decree-2010 p-cd898b843bd279c5965ecddd (context)

```text
...
```

### flemish-energy-decree-2010 p-d16733db86b5d91cd6bb3562 (cited)

```text
De verplichtingen zoals vermeld in artikel 9.3.1 worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter. Wanneer er meerdere eigenaars, opstalhouders of erfpachters zijn, rust deze verplichting op elk van hen.
```

### flemish-energy-decree-2010 p-2df7698c0dd533daccfc6c6a (context)

```text
In afwijking van artikel 9.2.10/2 kan tot uiterlijk 1 januari 2025 voor publieke gebouwen met een bruikbare vloeroppervlakte van maximaal 500 m2 een bestaand nog geldig energieprestatiecertificaat voor publieke gebouwen gebruikt worden om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2.
In afwijking van het eerste lid vervalt de geldigheid van het energieprestatiecertificaat voor publieke gebouwen als er een energieprestatiecertificaat voor niet-residentiële gebouwen of een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt wordt.
Als de metingen voor de opmaak van het energieprestatiecertificaat publieke gebouwen opgestart zijn voor 1 januari 2023, mag het EPC publieke gebouwen door de energiedeskundige uiterlijk op 1 februari 2024 ingediend worden en kan de gebruiker het EPC publieke gebouwen gebruiken onder de voorwaarden, vermeld in het eerste en tweede lid, om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2.
```

### flemish-energy-decree-2010 p-981f9de02d8dd171f9b4b6a6 (context)

```text
§5. In afwijking van paragraaf 1, paragraaf 2 en paragraaf 4, moet, voor een niet-residentieel gebouw of een niet-residentiële eenheid waarvoor op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is waaruit blijkt dat aan alle eisen, vermeld in paragraaf 1, eerste en tweede lid, paragraaf 2, en paragraaf 4, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt. Die eigenaar, opstalhouder of erfpachter van het niet-residentieel gebouw of de niet-residentiële eenheid in kwestie mag echter de in het energieprestatiecertificaat vermelde installaties of constructies alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.
```

### flemish-energy-decree-2010 p-bdb3ba48f2d6c801703815bc (cited)

```text
In afwijking van artikel 9.3.1 zijn niet-residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of de vestiging of overdracht van het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1.
In afwijking van artikel 9.3.1 is een niet-residentieel gebouw dat een beschermd monument is, deel uitmaakt van een stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen vermeld in artikel 9.3.1, §1 en §2.
In afwijking van artikel 9.3.1 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een niet-residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1.
In afwijking van artikel 9.3.1 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor niet-residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie.
De minister kan nadere regels vaststellen over de wijze waarop aangetoond wordt dat het niet-residentiële gebouw onder de uitzonderingen, vermeld in het eerste tot en met vierde lid valt.
```

### flemish-energy-decree-2010 p-63ce7e93b188b2bc53636011 (context)

```text
Residentiële gebouwen en residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus:
1° de authentieke akte wordt verleden vanaf 1 januari 2023: label D;
2° de authentieke akte wordt verleden vanaf 1 januari 2028:
a) label C in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
3° de authentieke akte wordt verleden vanaf 1 januari 2035:
a) label B in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
4° de authentieke akte wordt verleden vanaf 1 januari 2040:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label B in geval van een appartement;
5° de authentieke akte wordt verleden vanaf 1 januari 2045:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label A in geval van een appartement.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht samengevoegd wordt met een ander gebouw of andere gebouweenheid, behaalt het nieuw verkregen gebouw of gebouweenheid, met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen vermeld in dit artikel of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht opgesplitst wordt in meerdere gebouwen of gebouweenheden, behalen alle gebouwen of gebouweenheden met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen, vermeld in dit artikel, of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
Residentiële gebouwen en residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat residentiële gebouwen of een energieprestatiecertificaat bij de bouw dat slaat op het hele gebouw of gebouweenheid.
In afwijking van het tweede lid moet voor een residentieel gebouw of een residentiële eenheid waarvoor op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is met een label waardoor op dat moment reeds aan de verplichting, vermeld in het eerste lid, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt. Die eigenaar, opstalhouder of erfpachter van het residentieel gebouw of de residentiële eenheid in kwestie mag echter de in het energieprestatiecertificaat vermelde installaties of constructies alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.
```

## lk-0f5b23f0-24a4-4c08-944e-728af591c98f

- inputSha256: `5f296993a227790a31371ac08a1a3cced16da3581fee6899db2b8eef622e0e64`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-0f5b23f0-24a4-4c08-944e-728af591c98f",
 "kind": "obligation",
 "title": "Ministerial decree of 25 February 2026 (Mijn VerbouwPremie), art. 3, 3°-4° and art. 6, 3°-4° (from 1 March 2026): for new insulation on the outside or inside of an outer wall, existing and finishing layers are not counted, lambda values come from ETA or CE/DoP, the premium area never exceeds the square metres bought, only heated spaces count and shared walls of semi-detached or terraced houses do not; for inside insulation the file also declares either that an architect registered with the Order of Architects supervised the works (with the architect's registration number) or that, at the time of the works, at least the manager or an employee of the contractor held a certificate of competence under art. 8.5.1, § 1, 8° of the Energiebesluit, with the certification number",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b",
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-7e3376ce720750c15229d546",
   "versionId": "1539777",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "3° wat betreft de nieuw geplaatste isolatie aan de buitenkant van een buitenmuur"
  },
  {
   "id": "e2",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-7e3376ce720750c15229d546",
   "versionId": "1539777",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "4° wat betreft de nieuw geplaatste isolatie aan de binnenkant van een buitenmuur"
  },
  {
   "id": "e3",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-7e3376ce720750c15229d546",
   "versionId": "1539777",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;"
  },
  {
   "id": "e4",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-7e3376ce720750c15229d546",
   "versionId": "1539777",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;"
  },
  {
   "id": "e5",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-7e3376ce720750c15229d546",
   "versionId": "1539777",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;"
  },
  {
   "id": "e6",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-7d58df3e39354d818e41cebc",
   "versionId": "1539777",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;"
  },
  {
   "id": "e7",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-7d58df3e39354d818e41cebc",
   "versionId": "1539777",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;"
  },
  {
   "id": "e8",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-7d58df3e39354d818e41cebc",
   "versionId": "1539777",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "10) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8°, van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;"
  },
  {
   "id": "e9",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-7d58df3e39354d818e41cebc",
   "versionId": "1539777",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"
  },
  {
   "id": "e10",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-7e3376ce720750c15229d546",
   "versionId": "1539777",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "6) de Rd-waarde van het geplaatste isolatiemateriaal;"
  },
  {
   "id": "e11",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-7663b6b1b853ccb496f6e27b",
   "versionId": "1539780",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "3° wat betreft de nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in artikel 5.189, §2, 2°, b), van het Besluit Vlaamse Codex Wonen van 2021"
  },
  {
   "id": "e12",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-7663b6b1b853ccb496f6e27b",
   "versionId": "1539780",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "4° wat betreft de nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, vermeld in artikel 5.189, §2, 2°, c), van het Besluit Vlaamse Codex Wonen van 2021"
  },
  {
   "id": "e13",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-f93bc197723d722760ce2cd6",
   "versionId": "1539780",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "20) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten"
  },
  {
   "id": "e14",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-893a202e173824c08b9cbd68",
   "versionId": "1536065",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "3° een premie voor nieuwe isolatie die door een aannemer aan de buitenkant van een buitenmuur is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt."
  },
  {
   "id": "e15",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-893a202e173824c08b9cbd68",
   "versionId": "1536065",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "4° een premie voor isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt."
  },
  {
   "id": "e16",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5deac2a72663e3285c32b6ec",
   "versionId": "1536406",
   "versionStart": "2026-01-08",
   "versionEnd": "",
   "quote": "8° de plaatsing van binnenmuurisolatie."
  },
  {
   "id": "e17",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-5a70408ba277ba7fcefa3b02",
   "versionId": "1539777",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "De nadere regels en technische vereisten, vermeld in artikel 6.4.1/2, §2, juncto artikel 6.4.1/1, §1, achtste en negende lid, van het Energiebesluit van 19 november 2010, zijn de volgende:"
  },
  {
   "id": "e18",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-c74da19f7d08e35c0cc05983",
   "versionId": "1539780",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "De nadere regels en technische vereisten, vermeld in artikel 5.189, §2, zesde lid, van het Besluit Vlaamse Codex Wonen van 2021, zijn de volgende:"
  }
 ],
 "actor": {
  "text": "The contractor placing outer-wall insulation and signing the certificate, together with the applicant.",
  "evidenceIds": [
   "e9"
  ]
 },
 "action": {
  "text": "Documents the insulation (date, kind, brand and type, cost, area, thickness, Rd and the usual declarations) and, for inside insulation, declares either architect supervision with the registration number or that the manager or an employee held the certificate of competence under art. 8.5.1, § 1, 8° at the time of the works, with the certification number.",
  "evidenceIds": [
   "e8",
   "e9",
   "e10"
  ]
 },
 "conditions": [
  {
   "text": "Scope of the two articles: art. 3 sets its rules for the Energiebesluit premiums of art. 6.4.1/2, § 2 read with art. 6.4.1/1, § 1 (premiums for apartment buildings), and art. 6 sets them for the housing premium works of art. 5.189, § 2 of the Besluit Vlaamse Codex Wonen van 2021. Neither article is a rule for every Mijn VerbouwPremie application.",
   "evidenceIds": [
    "e17",
    "e18"
   ]
  },
  {
   "text": "Applies to new insulation on the outside (3°) or inside (4°) of an outer wall.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  },
  {
   "text": "Existing insulation and finishing layers are not counted; lambda values from ETA or CE/DoP; only spaces heated directly or indirectly afterwards.",
   "evidenceIds": [
    "e3",
    "e6",
    "e7"
   ]
  },
  {
   "text": "The same rules apply for the housing premium (art. 6, 3° and 4°), including the architect-or-certified-contractor declaration for inside insulation.",
   "evidenceIds": [
    "e11",
    "e12",
    "e13"
   ]
  },
  {
   "text": "The certificate of competence of art. 8.5.1, § 1, 8° of the Energiebesluit is the voluntary certificate for placing inside wall insulation.",
   "evidenceIds": [
    "e16"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Shared walls of semi-detached or terraced buildings do not qualify.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "Premium area = outer wall area insulated with newly bought material, never more than the square metres bought.",
   "evidenceIds": [
    "e4"
   ]
  },
  {
   "text": "Minimum thermal resistance in the Energiebesluit criteria the premium refers to: Rd ≥ 3 m²K/W for outside insulation and R ≥ 2 m²K/W for inside insulation of an outer wall.",
   "evidenceIds": [
    "e14",
    "e15"
   ]
  }
 ],
 "limitations": [
  "Source: Flemish ministerial decree of 25 February 2026 on the rules and technical requirements under the Energiebesluit of 19 November 2010 and art. 5.189 of the Besluit Vlaamse Codex Wonen van 2021 (Mijn VerbouwPremie), Codex Vlaanderen open data, as archived (SHA-256 905c71fa…0e0436); Codex dates the cited article versions from 1 March 2026 with no end date. The authentic Belgian Official Gazette text and any later amendment were not verified.",
  "Art. 6 sets the same rules for the housing premium under art. 5.189, § 2 of the Besluit Vlaamse Codex Wonen van 2021, with differently lettered and numbered points (the extraction shows letters continuing from earlier points, for example i)-p) for roofs and items 11)-20) for cavity walls); the parallel is read from the wording, not from an official concordance.",
  "Follow-up 10 December 2026: the minimum values are quoted from art. 6.4.1/1, § 1, first paragraph of the Energiebesluit (flemish-energy-decree-2010, Codex version from 1 January 2026). In that version the article's premium rows cover applications filed up to 28 February 2026; for the housing premium art. 5.189, § 2, first paragraph of the Besluit Vlaamse Codex Wonen van 2021 (flemish-housing-code-government-decree-2021, version from 1 January 2026) refers to the criteria 'door of krachtens artikel 6.4.1/1, §1, eerste lid', and art. 6.4.1/2, § 2 of the Energiebesluit keeps the energy premiums for common parts of apartment buildings applied for from 1 March 2026. Which premium an application falls under depends on the applicant and the application date and was not established here. Art. 8.5.1, § 1, 8° of the Energiebesluit is quoted for what the certificate covers; how it is obtained (§§ 2 to 7) was read but not turned into claims.",
  "Second reading by Fable, 10 December 2026: art. 6.4.1/2, § 2 of the Energiebesluit (flemish-energy-decree-2010, version from 1 January 2026, p-2a6a4f4d9a382749bbaf7847, read but not quoted) concerns apartment buildings and, for applications filed from 1 March 2026, investments in the common parts of residential buildings; the opening words of art. 3, now quoted, tie its rules to those premiums. For other applicants from 1 March 2026 the rules of art. 6 (housing premium) are the relevant ones.",
  "Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."
 ]
}
```

### mvp-technical-ministerial-decree-2026 p-323910925b8c4d43a9782584 (context)

```text
11) een verklaring dat, als het de isolatie van een zoldervloer betreft, het de vloer van een onverwarmde zolder betreft;
12) een verklaring dat, als het de isolatie van een hellend dak betreft, een dampscherm aanwezig is langs de binnenzijde;
2° wat betreft de nieuw geplaatste spouwmuurisolatie, vermeld in artikel 6.4.1/1, §1, eerste lid, 2°, van het Energiebesluit van 19 november 2010:
a) de spouw heeft een minimale breedte van 50 millimeter;
b) de volledige spouwbreedte moet worden opgevuld met het isolatiemateriaal;
c) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;
d) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
e) alleen isolatie van spouwmuren waarin nog geen isolatie aanwezig was, komt in aanmerking;
f) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
g) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
h) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties. Punt 5.5 van de STS71-1 is daarbij niet van toepassing;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal opgevulde vierkante meter;
5) de dikte van het gebruikte isolatiemateriaal;
6) de lambdawaarde van het gebruikte isolatiemateriaal;
7) een verklaring dat de lambdawaarden bepaald worden volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
8) een verklaring van overeenkomstigheid waaruit blijkt dat is voldaan aan de STS, vermeld in 2°, h);
```

### mvp-technical-ministerial-decree-2026 p-7e3376ce720750c15229d546 (cited)

```text
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van een spouwmuur waarin nog geen isolatie aanwezig was;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
3° wat betreft de nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in artikel 6.4.1/1, §1, eerste lid, 3°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn, komt in aanmerking;
e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
4° wat betreft de nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, vermeld in artikel 6.4.1/1, §1, eerste lid, 4°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
```

### mvp-technical-ministerial-decree-2026 p-7d58df3e39354d818e41cebc (context)

```text
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
10) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8°, van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;
5° wat betreft de nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, vermeld in artikel 6.4.1/1, §1, eerste lid, 5°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de vloeroppervlakte of kelderplafondoppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
```

### mvp-technical-ministerial-decree-2026 p-8df5cffd76635044c13ceb83 (context)

```text
e) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
6° wat betreft de oppervlakte beglazing, vermeld in artikel 6.4.1/1, §1, eerste lid, 6°, van het Energiebesluit van 19 november 2010:
a) de Ug-waarde van de nieuw geplaatste beglazing wordt berekend volgens de norm NBN EN 673 in overeenstemming met de CE-markering;
b) transparante kunststofplaten (polycarbonaat) en lichtkoepels komen eveneens in aanmerking indien voldaan wordt aan de overige eisen, de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel worden bepaald respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
c) de premie wordt berekend op basis van de nieuw geplaatste oppervlakte beglazing, waarbij de oppervlakte van de raamprofielen niet in rekening wordt gebracht;
d) alleen beglazing in ruimtes die na het plaatsen van de beglazing direct of indirect verwarmd zijn komt in aanmerking;
e) beglazing geplaatst in veranda's komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) het merk en het type van de geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
3) de kostprijs van het materiaal en de plaatsing;
```

### mvp-technical-ministerial-decree-2026 p-45779266db614dbeccc59c88 (context)

```text
11) een verklaring dat, als het de isolatie van een zoldervloer betreft, het de vloer van een onverwarmde zolder betreft;
12) een verklaring dat, als het de isolatie van een hellend dak betreft, een dampscherm aanwezig is langs de binnenzijde;
2° wat betreft de nieuw geplaatste spouwmuurisolatie, vermeld in artikel 5.189, §2, 2°, a), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/1, §1, eerste lid, 2°, van het Energiebesluit van 19 november 2010:
j) de spouw heeft een minimale breedte van 50 millimeter;
k) de volledige spouwbreedte moet worden opgevuld met het isolatiemateriaal;
l) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;
m) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
n) alleen isolatie van spouwmuren waarin nog geen isolatie aanwezig was, komt in aanmerking;
o) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
p) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
q) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties. Punt 5.5 van de STS71-1 is daarbij niet van toepassing;
r) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
11) de datum waarop de werken werden uitgevoerd;
12) de soort, het merk en het type van het isolatiemateriaal;
13) de kostprijs van het materiaal en de plaatsing;
14) het aantal opgevulde vierkante meter;
15) de dikte van het gebruikte isolatiemateriaal;
16) de lambdawaarde van het gebruikte isolatiemateriaal;
17) een verklaring dat de lambdawaarden bepaald worden volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
18) een verklaring van overeenkomstigheid waaruit blijkt dat is voldaan aan de STS, vermeld in 2°, h);
```

### mvp-technical-ministerial-decree-2026 p-7663b6b1b853ccb496f6e27b (cited)

```text
19) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van een spouwmuur waarin nog geen isolatie aanwezig was;
20) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
3° wat betreft de nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in artikel 5.189, §2, 2°, b), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/1, §1, eerste lid, 3°, van het Energiebesluit van 19 november 2010:
g) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
h) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
i) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
j) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn, komt in aanmerking;
k) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
l) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
4° wat betreft de nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, vermeld in artikel 5.189, §2, 2°, c), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/1, §1, eerste lid, 4°, van het Energiebesluit van 19 november 2010:
g) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
```

### mvp-technical-ministerial-decree-2026 p-f93bc197723d722760ce2cd6 (context)

```text
h) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
i) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
j) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
k) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
l) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
11) de datum waarop de werken werden uitgevoerd;
12) de soort, het merk en het type van het isolatiemateriaal;
13) de kostprijs van het materiaal en de plaatsing;
14) het aantal vierkante meter isolatiemateriaal;
15) de dikte van het geplaatste isolatiemateriaal;
16) de Rd-waarde van het geplaatste isolatiemateriaal;
17) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
18) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
19) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
20) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8°, van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;
5° wat betreft de nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, vermeld in artikel 5.189, §2, 4°, a), van het Besluit Vlaamse Codex Wonen 2021 juncto artikel 6.4.1/1, §1, eerste lid, 5°, van het Energiebesluit van 19 november 2010:
f) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
g) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
h) de premie wordt berekend op basis van de vloeroppervlakte of kelderplafondoppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
i) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
```

### mvp-technical-ministerial-decree-2026 p-fddcf9c3f713787d95b6f22f (context)

```text
j) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
10) de datum waarop de werken werden uitgevoerd;
11) de soort, het merk en het type van het isolatiemateriaal;
12) de kostprijs van het materiaal en de plaatsing;
13) het aantal vierkante meter isolatiemateriaal;
14) de dikte van het geplaatste isolatiemateriaal;
15) de Rd-waarde van het geplaatste isolatiemateriaal;
16) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
17) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
18) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
6° wat betreft de oppervlakte beglazing, vermeld in artikel 5.189, §2, 3°, a) en d), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/1, §1, eerste lid, 6°, van het Energiebesluit van 19 november 2010:
g) de Ug-waarde van de nieuw geplaatste beglazing wordt berekend volgens de norm NBN EN 673 in overeenstemming met de CE-markering;
h) transparante kunststofplaten (polycarbonaat) en lichtkoepels komen eveneens in aanmerking indien voldaan wordt aan de overige eisen, de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel worden bepaald respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
i) de premie wordt berekend op basis van de nieuw geplaatste oppervlakte beglazing, waarbij de oppervlakte van de raamprofielen niet in rekening wordt gebracht;
j) alleen beglazing in ruimtes die na het plaatsen van de beglazing direct of indirect verwarmd zijn komt in aanmerking;
k) beglazing geplaatst in veranda's komt niet in aanmerking;
l) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
11) de datum waarop de werken werden uitgevoerd;
12) het merk en het type van de geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
13) de kostprijs van het materiaal en de plaatsing;
```

### flemish-energy-decree-2010 p-215ae05d9965497802c88c0a (context)

```text
§ 7. In afwijking van paragraaf 1 tot en met 4 komen dossiers waarbij de omgevingsvergunning voor stedenbouwkundige handelingen werd aangevraagd vanaf de dag dat voor de werken en doelgroep die het voorwerp uitmaakt van deze premie een btw-verlaging van minder dan 21% in werking treedt, niet in aanmerking voor de sloop-en-heropbouwpremie indien zij op basis van de federale btw-wetgeving in aanmerking kunnen komen voor de btw-verlaging van minder dan 21% bij sloop en heropbouw.
```

### flemish-energy-decree-2010 p-893a202e173824c08b9cbd68 (cited)

```text
§1. Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, woongebouwen en collectieve woongebouwen of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:
1° een premie voor nieuwe dak- of zoldervloerisolatie die door een aannemer is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 4 euro/m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 8 euro/m2 begrensd op 100 m2
2° een premie voor nieuwe spouwmuurisolatie die door een aannemer in een buitenmuur is geplaatst. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 5 euro/m2 / de gebruikte materialen, de plaatsingstechnieken en de plaatsers voldoen volledig aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 5 euro/m2 de premies vermeld, in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
3° een premie voor nieuwe isolatie die door een aannemer aan de buitenkant van een buitenmuur is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 30 euro per m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 15 euro per m2 de premies, vermeld in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
4° een premie voor isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 15 euro per m2 / de uitgevoerde werkzaamheden worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie als vermeld in artikel 8.5.1, §1, 8°, van dit besluit. Als die aannemer niet beschikt over het certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie, vermeld in artikel 8.5.1, §1, 8°, van dit besluit, wordt de kwaliteitsvolle uitvoering gevalideerd door een persoon die beschikt over dat certificaat.
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 10 euro per m2 de premies, vermeld in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
5° een premie voor nieuwe vloerisolatie die een aannemer op volle grond heeft geplaatst of nieuwe isolatie die een aannemer op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 6 euro/m2 /
```

### flemish-energy-decree-2010 p-648b5d0470274538d4c83dad (context)

```text
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 6 euro/m2 begrensd op 75 m2
6° een premie voor nieuwe oppervlaktebeglazing die een aannemer heeft geplaatst, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 16 euro/m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 30 euro/m2 begrensd op 20 m2
De premies, vermeld in het eerste lid, worden op de volgende wijze begrensd:
1° voor premieaanvragen ingediend tot en met 30 juni 2025: 40% van de in aanmerking komende investeringskosten, exclusief btw;
2° voor premieaanvragen ingediend vanaf 1 juli 2025 tot en met 28 februari 2026: 20% van de in aanmerking komende investeringskosten, exclusief btw.
Voor huishoudelijke afnemers die zijn aangesloten op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief, zijn de volgende verhogingen van toepassing op eindfacturen vanaf 1 januari 2021 en premieaanvragen die vóór 1 juli 2025 zijn ingediend:
1° de premie, vermeld in het eerste lid, 1°, wordt verhoogd met 2 euro per m2;
2° de premie, vermeld in het eerste lid, 2°, wordt verhoogd met 2,5 euro per m2;
3° de premie, vermeld in het eerste lid, 3°, wordt verhoogd met 15 euro per m2;
4° de premie, vermeld in het eerste lid, 4°, wordt verhoogd met 7,5 euro per m2;
5° de premie, vermeld in het eerste lid, 5°, wordt verhoogd met 3 euro per m2;
6° de premie, vermeld in het eerste lid, 6°, wordt verhoogd met 8 euro per m2.
De som van de premie, vermeld in het eerste lid, en de verhoging, vermeld in het derde lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste dak- of zoldervloerisolatie, vermeld in het eerste lid, 1°, wordt verhoogd met 8 euro per m2 als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021. De som van de premie, vermeld in het eerste lid, 1°, de verhoging, vermeld in het derde lid, 1°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in het eerste lid, 3°, wordt verhoogd met 8 euro per m2 als de plaatsing van isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021 en aanvragen die vóór 1 juli 2025 zijn ingediend. De som van de premie, vermeld in het eerste lid, 3°, de verhoging, vermeld in het derde lid, 3°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
Als de plaatsing van de nieuwe oppervlaktebeglazing, vermeld in het eerste lid, 6°, gepaard gaat met de vervanging van buitenschrijnwerk, wordt bij premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend ook voldaan aan tenminste een van de volgende eisen:
1° de luchttoevoereisen, vermeld in bijlage IX, die bij dit besluit is gevoegd, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;
```

### flemish-energy-decree-2010 p-53cc2d1c60b9a94265eddfb6 (context)

```text
§6. Voor de controle op de voorwaarden tot deelname aan het centraal examen en de erkenningsvoorwaarden voor energiedeskundigen worden de volgende categorieën van persoonsgegevens verwerkt in de energieprestatiecertificatendatabank:
1° de identificatiegegevens van de energiedeskundige;
2° de datum van betaling van de retributie voor deelname aan het centraal examen;
3° de inschrijvingsdatum voor het centraal examen;
4° de datum van het examenresultaat;
5° het examenresultaat.
Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, van de gegevens die opgenomen worden in de Energieprestatiecertificatendatabank.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden passende technische en organisatorische maatregelen gehandhaafd zodat de verwerking voldoet aan de vereisten van de algemene verordening gegevensbescherming en de bescherming van de rechten van de betrokkenen wordt gewaarborgd. Daarbij worden de passende technische en organisatorische maatregelen genomen om een overeenkomstig het risico afgestemd beveiligingsniveau te waarborgen conform artikel 32 van de algemene verordening gegevensbescherming.
Voor de verwerkingen van de persoonsgegevens van de betrokkenen worden de gepaste technische en organisatorische maatregelen tegen onbevoegde of onrechtmatige verwerking genomen en wordt op regelmatige basis de geschiktheid van die veiligheidsmaatregelen geëvalueerd en waar nodig aangepast.
Het VEKA neemt passende maatregelen opdat de betrokkenen overeenkomstig artikel 12 van de algemene verordening gegevensbescherming in een beknopte, transparante, begrijpelijke en gemakkelijk toegankelijke vorm en in duidelijke en eenvoudige taal toegang heeft tot de noodzakelijke informatie en communicatie in verband met de verwerking van zijn persoonsgegevens.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden alle redelijke maatregelen genomen om ervoor te zorgen dat de persoonsgegevens juist zijn en indien nodig geactualiseerd worden. Onjuiste persoonsgegevens worden onmiddellijk gewist of verbeterd.
De betrokkenen bij de verwerking van de persoonsgegevens in het kader van het centraal examen zijn de energiedeskundigen.
Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, geldt een bewaartermijn van vijf jaar na het einde van de erkenning als energiedeskundige.
```

### flemish-energy-decree-2010 p-5deac2a72663e3285c32b6ec (cited)

```text
§1. Om de kwaliteit van aannemers en installateurs te garanderen wordt er op vrijwillige basis respectievelijk een certificaat van bekwaamheid ingevoerd voor de volgende categorieën van werken:
1° de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen;
1°/1 de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen en met inbegrip van de opslag van energie, waaronder de opslag in thuisbatterijen, en oplaadpunten die vraagsturing mogelijk maken;
2° de installatie van thermische zonne-energiesystemen voor de productie van sanitair warm water, inclusief de integratie in en op dakbedekkingen;
3° de installatie van thermische zonne-energiesystemen voor de gecombineerde productie van sanitair warm water en verwarming, inclusief de integratie in en op dakbedekkingen;
4° de installatie van een biomassakachel voor gedecentraliseerde verwarming;
5° de installatie van een biomassaketel voor de productie van sanitair warm water of verwarming;
6° de installatie van warmtepompen, met uitzondering van ondiepe geothermische systemen, als vermeld in 7°;
7° de installatie van systemen voor de warmteterugwinning door ondiepe geothermische systemen op voorwaarde dat boringen zoals vermeld in artikel 6, 7°, van het VLAREL worden uitgevoerd door een erkend boorbedrijf;
8° de plaatsing van binnenmuurisolatie.
```

### flemish-energy-decree-2010 p-51982e1c55cac822aa1c2207 (context)

```text
§ 2. Het certificaat van bekwaamheid, vermeld in paragraaf 1, mogen alleen worden uitgereikt door een organisatie die daartoe door de minister is gemachtigd.
De certificaten die overeenkomstig de criteria van de richtlijn (EU) 2018/2001 werden uitgevaardigd door een door een ander gewest of een andere Europese lidstaat daarvoor gemachtigde instantie, zijn gelijkwaardig aan een certificaat van bekwaamheid dat werd afgeleverd door de instantie, vermeld in het eerste lid.
```

### mvp-technical-ministerial-decree-2026 p-64acc00a6cb6cabdeb957933 (context)

```text
10) voor lucht-lucht warmtepompen, in voorkomend geval: de technische fiche waarop wordt aangetoond dat de lucht-luchtwarmtepomp niet kan worden gebruikt voor actieve koeling, zoals vermeld in 1°, c);
11) voor lucht-lucht warmtepompen waarvan de koelfunctie niet onomkeerbaar is uitgeschakeld: een verklaring dat de warmtepomp de enige centrale verwarming is in de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw en de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw geen fossiele brandstoffen gebruikt, wat kan worden aangetoond door, onder andere maar niet gelimiteerd tot, een bewijsstuk dat de installatie voor gebruik van fossiele brandstof permanent werd verwijderd zoals, in geval van verwarming met stookolie, een attest van buitengebruikstelling van de stookolietank conform de toepasselijke VLAREM regelgeving of in het geval van een gasaansluiting, een bewijsstuk dat de gasaansluiting werd verzegeld of verwijderd;
12) een verklaring dat de warmteafgifte gebeurt via een systeem met een maximale afgiftetemperatuur van 55° C;
13) in voorkomend geval: een verklaring dat de warmtepomp werd geïnstalleerd ter vervanging van de bestaande elektrische weerstandsverwarming in een premiewoning, nieuwe premiewoning, woongebouw, nieuw woongebouw, collectief woongebouw of nieuw collectief woongebouw die op het elektriciteitsdistributienet is aangesloten met toepassing van het uitsluitend nachttarief;
14) in voorkomend geval en voor een geothermische, lucht-water of lucht-lucht warmtepomp: een verklaring dat de warmtepomp werd geïnstalleerd in een gebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken;
15) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de installatie valideert beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;
16) het koelmiddel van de geplaatste warmtepomp.
2° wat betreft de warmtepompboiler, vermeld in artikel 6.4.1/1/1, eerste lid, 5°, van het Energiebesluit van 19 november 2010:
a) de warmtepompboiler beschikt over een Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties van A+ of beter;
b) voor een woongebouw of collectief woongebouw komt de gelijktijdige installatie van meerdere warmtepompboilers in aanmerking;
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepompboiler werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepompboiler;
3) het merk en het type van de warmtepompboiler;
4) het thermisch vermogen van de warmtepompboiler;
5) het elektrisch compressorvermogen van de warmtepompboiler;
6) het aantal liter van het opslagvat;
7) het Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties;
8) een verklaring dat de geïnstalleerde warmtepompboiler of warmtepompboilers beschikken over een regeling om de warm watertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te doen;
9) het type koelmiddel van de warmtepompboiler.
```

### mvp-technical-ministerial-decree-2026 p-5a70408ba277ba7fcefa3b02 (cited)

```text
De nadere regels en technische vereisten, vermeld in artikel 6.4.1/2, §2, juncto artikel 6.4.1/1, §1, achtste en negende lid, van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de nieuw geplaatste dak- of zoldervloerisolatie, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de dak- of zoldervloeroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) de premie is geldig voor ofwel dakisolatie ofwel zoldervloerisolatie binnen hetzelfde beschermd volume, niet voor beide;
f) zoldervloerisolatie wordt alleen als dakisolatie beschouwd wanneer het de vloer van een onverwarmde zolder betreft;
g) als het de isolatie van een hellend dak betreft, moet ook een dampscherm aanwezig zijn langs de binnenzijde van het gebouw;
h) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) de vermelding of de isolatie werd aangebracht in het dak dan wel op de zoldervloer;
8) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
9) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### mvp-technical-ministerial-decree-2026 p-c513345c6251cedab046f276 (context)

```text
Het Vlaams Energie en Klimaatagentschap kan richtlijnen bepalen betreffende de interpretatie van de in dit besluit vervatte technische vereisten waaraan de werkzaamheden, producten en installaties, vermeld in artikel 6.4.1/1/1, artikel 6.4.1/1/4 en artikel 6.4.1/2, §2 van het Energiebesluit van 19 november 2010, of de uitvoerders respectievelijk plaatsers van deze werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premies.
```

### mvp-technical-ministerial-decree-2026 p-c74da19f7d08e35c0cc05983 (cited)

```text
De nadere regels en technische vereisten, vermeld in artikel 5.189, §2, zesde lid, van het Besluit Vlaamse Codex Wonen van 2021, zijn de volgende:
1° wat betreft de nieuw geplaatste dak- of zoldervloerisolatie, vermeld in artikel 5.189, §2, 1°, a), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/1, §1, eerste lid, 1°, van het Energiebesluit van 19 november 2010:
i) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
j) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
k) de premie wordt berekend op basis van de dak- of zoldervloeroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
l) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
m) de premie is geldig voor ofwel dakisolatie ofwel zoldervloerisolatie binnen hetzelfde beschermd volume, niet voor beide;
n) zoldervloerisolatie wordt alleen als dakisolatie beschouwd wanneer het de vloer van een onverwarmde zolder betreft;
o) als het de isolatie van een hellend dak betreft, moet ook een dampscherm aanwezig zijn langs de binnenzijde van het gebouw;
p) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) de vermelding of de isolatie werd aangebracht in het dak dan wel op de zoldervloer;
8) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
9) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

## lk-411cbcdb-2ab4-4ace-9993-939465682534

- inputSha256: `27670ef79476757a0756c7f5ceec69be93f97e402bc5bc38ee3d4fed422c25de`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-411cbcdb-2ab4-4ace-9993-939465682534",
 "kind": "reference",
 "title": "Ministerial decree of 26 June 2025 on energy-premium technical requirements, art. 4: the ventilation provisions of Energy Decree art. 6.4.1/1/4, § 2, fourth subparagraph must meet the minimum ventilation provisions of part IX.2 of annex 18/4 to the ministerial decree of 28 December 2018, as shown by the residential energy performance certificate",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26",
   "sourceSha256": "c4f09bd43101f68448dd6bb3b3647fabfb3453dbbf7eaa5c22a42ec651413eef",
   "passageId": "p-ace72fba864192dc52b19ca2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De ventilatievoorzieningen, vermeld in artikel 6.4.1/1/4, § 2, vierde lid van het Energiebesluit van 19 november 2010, moeten voldoen aan de minimale ventilatievoorzieningen bepaald in deel IX.2 van bijlage 18/4 bij het ministerieel besluit van 28 december 2018"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26",
   "sourceSha256": "c4f09bd43101f68448dd6bb3b3647fabfb3453dbbf7eaa5c22a42ec651413eef",
   "passageId": "p-ace72fba864192dc52b19ca2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "en zoals blijkt uit het energieprestatiecertificaat residenti"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-557acfb0c41390f261f225fb",
   "versionId": "1536094",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-dd3bb0c56b72dfd753577538",
   "versionId": "1536094",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de ventilatievoorzieningen, vermeld in het eerste lid, of de uitvoerders van de werkzaamheden, respectievelijk de installateurs van de voormelde de ventilatievoorzieningen moeten voldoen om in aanmerking te komen voor de bedragen, vermeld in deze paragraaf."
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-dd3bb0c56b72dfd753577538",
   "versionId": "1536094",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "In afwijking van het eerste, tweede en derde lid, zijn voor ingrijpende energetische renovaties steeds de premiebedragen zoals opgenomen in de kolom ‘zonder ventilatievoorzieningen’ van toepassing."
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-dd23119c211f2b63494b31fe",
   "versionId": "1536094",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "De premies waarop de aanvraagprocedure uit dit artikel, zoals van kracht op 1 januari 2025, van toepassing is, kunnen worden aangevraagd tot en met 30 juni 2026."
  }
 ],
 "actor": {
  "text": "Premium applicant and the contractor installing ventilation provisions.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Ventilation provisions meet part IX.2 of annex 18/4 to the ministerial decree of 28 December 2018.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Compliance as shown by the residential energy performance certificate.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "Context from Energy Order art. 6.4.1/1/4, § 2 (version from 1 January 2026): the renovation premium paid by the electricity distribution system operator has higher amounts 'with ventilation provisions', the minister may set technical requirements for those provisions, and major energy renovations always get the amounts 'without ventilation provisions'.",
   "evidenceIds": [
    "e3",
    "e4",
    "e5"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Premiums under the application procedure as in force on 1 January 2025 can be requested until 30 June 2026 (Energy Order art. 6.4.1/1/4, § 5).",
   "evidenceIds": [
    "e6"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived Belgian Official Gazette text of the ministerial decree of 26 June 2025 (SHA-256 c4f09bd4…), in force 1 July 2025 (art. 8); later amendments were not checked. The underlying premium articles 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 of the Energy Decree of 19 November 2010 (premium amounts, Rd or U minimums, who may apply, application deadlines) are not in this source and were not verified.",
  "The decree of 26 June 2025 is repealed from 1 March 2026 by art. 7 of the ministerial decree of 25 February 2026 (archived as mvp-technical-ministerial-decree-2026, passage p-5a4c2e1b8e259c7b110d8d88), and art. 8 of that decree (p-785b981678b3fbf508619d1c) keeps the 2025 rules only for premium applications made before 1 March 2026; arts. 6.4.1/5 and 6.4.1/5/1 of the archived Energy Order (version from 1 January 2026) also say those premiums can be applied for until 28 February 2026 at the latest. The rules quoted here therefore govern applications made from 1 July 2025 to 28 February 2026; later applications follow the 2026 decree.",
  "Energy Order art. 6.4.1/1/4 is archived (flemish-energy-decree-2010) and quoted as context: it is the renovation premium for an improved EPC label paid by the electricity distribution system operator. In its archived version from 1 January 2026 the minister's power on ventilation provisions is the sixth subparagraph of § 2 and the fourth is the rule on major energy renovations; the ministerial decree of 25 February 2026 (mvp-technical-ministerial-decree-2026, art. 4, passage p-ea710ca3a7ed2eac07b4f4c3) repeats this rule with a reference to the sixth subparagraph, so the 'fourth subparagraph' of the 2025 text reflects the earlier numbering. § 5 of the article (passage p-dd23119c…, quoted) says premiums under the application procedure in force on 1 January 2025 can be requested until 30 June 2026. Annex 18/4, part IX.2, is not acquired in the archived 2018 decree and was not read.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-7adb0045d6fd0fea99bb4fd1 (context)

```text
8) een verklaring dat de ge�nstalleerde warmtepompboiler of warmtepompboilers beschikken over een regeling om de warm watertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te doen.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-ace72fba864192dc52b19ca2 (cited)

```text
Art. 4. De ventilatievoorzieningen, vermeld in artikel 6.4.1/1/4, § 2, vierde lid van het Energiebesluit van 19 november 2010, moeten voldoen aan de minimale ventilatievoorzieningen bepaald in deel IX.2 van bijlage 18/4 bij het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs en zoals blijkt uit het energieprestatiecertificaat residenti�le gebouwen.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-d69db01ba6b96239a6a25c2f (context)

```text
Art. 5. Het Vlaams Energie en Klimaatagentschap kan richtlijnen bepalen betreffende de interpretatie van de in dit besluit vervatte technische vereisten waaraan de werkzaamheden, producten en installaties, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/1/4, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2010, of de uitvoerders respectievelijk plaatsers van deze werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premies.
HOOFDSTUK 2. - Slotbepalingen
```

### flemish-energy-decree-2010 p-4392e24cce9dc9abb9732827 (context)

```text
§1. De elektriciteitsdistributienetbeheerder geeft vanaf 2021 aan aanvragers een premie voor de grondige energiebesparende werkzaamheden aan een woning, collectief woongebouw of wooneenheid. De voormelde aanvragers zijn voor de voormelde woning, het voormelde collectieve woongebouw of de voormelde wooneenheid uitgesloten van de premie, vermeld in artikel 6.4.1/1/3.
Aanvragers kunnen de premie, vermeld in het eerste lid, verkrijgen als al de volgende voorwaarden zijn vervuld:
1° de aanvrager beschikt over een energieprestatiecertificaat dat niet ouder is dan 2019 en dat dateert van ten laatste 31 december 2025, waaruit blijkt dat de woning of het collectieve woongebouw energielabel E of F had, of de wooneenheid een energielabel D, E of F had;
2° er is nog geen voucher, vermeld in artikel 6.4.1/1/3, geactiveerd;
3° de aanvrager is houder van een zakelijk recht verbonden aan de voormelde woning, het voormelde collectief woongebouw of de voormelde wooneenheid.
Binnen vijf jaar na de datum van het energieprestatiecertificaat, vermeld in het tweede lid, 1°, beschikt de aanvrager ook over een nieuw geldig energieprestatiecertificaat, opgemaakt vanaf 2 januari 2024. Voor energieprestatiecertificaten als vermeld in het tweede lid, 1°, die zijn opgemaakt in 2019 of 2020, begint de voormelde termijn te lopen vanaf 1 januari 2021.
Uit het nieuwe energieprestatiecertificaat, vermeld in het derde lid, blijkt minstens de volgende energetische verbetering:
1° voor een wooneenheid een energieprestatiecertificaat met minstens label B;
2° voor een woning of collectief woongebouw een energieprestatiecertificaat met minstens label C.
De aanvraag van de uitbetaling van de premie, vermeld in het eerste lid, wordt ingediend bij de elektriciteitsdistributiebeheerder uiterlijk binnen twaalf maanden nadat de termijn van vijf jaar, vermeld in het derde lid, is verstreken.
Voor elke woning, elk collectief woongebouw of elke wooneenheid kan maar één aanvraag als vermeld in het vijfde lid, worden ingediend en de voormelde aanvraag blijft verbonden aan de woning, het collectieve woongebouw of de wooneenheid.
Als een aanvrager als vermeld in het eerste lid, achtereenvolgens verschillende geldige energieprestatiecertificaten met opeenvolgende labelverbeteringen voorlegt gedurende de periode, vermeld in het vierde lid, wordt na de uitbetaling van een eerdere premie als bijkomende premie alleen het verschil tussen de premie voor het label waarvoor al een premie is uitbetaald, en de premie die gekoppeld is aan het nieuw bereikte label, vermeld in het vijfde lid, uitbetaald, waarbij dat laatste label altijd beter moet zijn dan het vorige bereikte label.
De minister kan nadere regels bepalen voor de manier waarop de premie kan worden aangevraagd en de bewijsstukken die worden vereist.
```

### flemish-energy-decree-2010 p-557acfb0c41390f261f225fb (cited)

```text
§2. Voor uitbetalingen van premies als vermeld in paragraaf 1, die worden aangevraagd vanaf 1 januari 2025, worden de volgende bedragen toegekend aan de aanvrager:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 4000 euro 5000 euro
B 3000 euro 3750 euro
C 2000 euro 2500 euro
wooneenheid A 3000 euro 3750 euro
B 2000 euro 2500 euro
In afwijking van het eerste lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 2°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 5000 euro 6000 euro
B 3750 euro 4500 euro
C 2500 euro 3000 euro
wooneenheid A 3750 euro 4500 euro
B 2500 euro 3000 euro
In afwijking van het eerste en tweede lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, en aan de verhuurders, vermeld in artikel 5.186, eerste lid, 8°, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 6000 euro 7000 euro
B 4500 euro 5250 euro
C 3000 euro 3500 euro
wooneenheid A 4500 euro 5250 euro
```

### flemish-energy-decree-2010 p-dd3bb0c56b72dfd753577538 (context)

```text
B 3000 euro 3500 euro
In afwijking van het eerste, tweede en derde lid, zijn voor ingrijpende energetische renovaties steeds de premiebedragen zoals opgenomen in de kolom ‘zonder ventilatievoorzieningen’ van toepassing.
Als de voormelde aanvrager een nieuwe houder van het zakelijk recht is, wordt altijd rekening gehouden met de inkomensgroep van de nieuwe eigenaar om de bijkomende premie te berekenen. In het voormelde geval is de bijkomende premie dan het verschil tussen de premie, die wordt gegeven voor het vorige bereikte label met de inkomenscategorie van de nieuwe houder van het zakelijk recht, en de premie die gekoppeld is aan het nieuw bereikte label met de inkomenscategorie van de nieuwe houder van het zakelijk recht.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de ventilatievoorzieningen, vermeld in het eerste lid, of de uitvoerders van de werkzaamheden, respectievelijk de installateurs van de voormelde de ventilatievoorzieningen moeten voldoen om in aanmerking te komen voor de bedragen, vermeld in deze paragraaf.
```

### flemish-energy-decree-2010 p-5f0b638e9bafb0b6ca4932b1 (context)

```text
§3. In afwijking van paragraaf 1 komen aanvragers die voor 1 januari 2021 al minstens één investering als vermeld in artikel 6.4.1/1/3, met eindfacturen tot en met 31 december 2020 hebben gedaan en daarvoor een premie hebben aangevraagd, niet in aanmerking voor de premie, vermeld in paragraaf 1, tenzij de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, is verstreken.
Als de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, is verstreken, dan dateert het energieprestatiecertificaat, vermeld in paragraaf 1, derde lid, echter van na het verstrijken van de termijn, vermeld in artikel 6.4.1/1/3, eerste lid.
Als de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, niet is verstreken, blijft de woning, het collectieve woongebouw of de wooneenheid onderworpen aan de premievoorwaarden, vermeld in artikel 6.4.1/1/3.
In afwijking van het eerste tot en met het derde lid komen aanvragers die vanaf 1 januari 2021 de nieuwe houder van het zakelijk recht van de woning, het collectieve woongebouw of de wooneenheid zijn geworden, in aanmerking voor de premie, vermeld in dit artikel. In hoofde van de nieuwe houder van het zakelijk recht wordt het recht op een geactiveerde voucher, vermeld in artikel 6.4.1/1/3, beëindigd. Het recht op een geactiveerde voucher, vermeld in artikel 6.4.1/1/3, van de nieuwe houder van het zakelijk recht wordt beëindigd op de datum van de eigendomsoverdracht.
```

### flemish-energy-decree-2010 p-2f36d55dfde4a6ae2872574a (context)

```text
§4. Vanaf 1 januari 2021 kunnen geen nieuwe vouchers als vermeld in artikel 6.4.1/1/3, worden geactiveerd.
In afwijking van het eerste lid en van paragraaf 1 kunnen de aanvragers, vermeld in paragraaf 1, eerste lid, kiezen tussen de premie, vermeld in paragraaf 1, of de premie, vermeld in artikel 6.4.1/1/3, als al de volgende voorwaarden zijn vervuld:
1° de voucher, vermeld in artikel 6.4.1/1/3 is voor 1 januari 2021 nog niet geactiveerd;
2° de eerste eindfactuur voor de gedane investeringen heeft een datum vanaf 1 januari 2021 tot en met 31 december 2021;
3° de aanvragers- kunnen voor de eindfactuur, vermeld in punt 2°, een ondertekende bestelbon of ondertekende offerte voorleggen die dateert van vóór 1 januari 2021;
4° de aanvraag van de premie voor de investeringen die op de eindfactuur, vermeld in punt 2°, vermeld zijn, wordt ingediend voor 1 juli 2022.
De keuze van de aanvragers, vermeld in het paragraaf 1, eerste lid, is voor die woning, dat collectieve woongebouw of die wooneenheid onherroepelijk. Als de aanvrager kiest voor de premies, vermeld in artikel 6.4.1/1/3, blijft die woning, dat collectieve woongebouw of die wooneenheid onderworpen aan de daarbij van toepassing zijnde premievoorwaarden.
De minister kan nadere regels bepalen voor de wijze waarop aanvragers de elektriciteitsdistributienetbeheerder op de hoogte kunnen brengen van hun keuze en voor de bewijsdocumenten die vereist zijn.
```

### flemish-energy-decree-2010 p-dd23119c211f2b63494b31fe (cited)

```text
§5. De premies waarop de aanvraagprocedure uit dit artikel, zoals van kracht op 1 januari 2025, van toepassing is, kunnen worden aangevraagd tot en met 30 juni 2026.
```

### flemish-energy-decree-2010 p-4577b1a19432b7e0c57f1fbb (context)

```text
§1. Bij woongebouwen in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht komen de premies, vermeld in artikel 6.4.1/1/2, artikel 6.4.1/1/5 en artikel 6.4.1/1/6, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/2 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
In afwijking van het eerste lid, 2°, kan de vereniging van mede-eigenaars in geval van een gezamenlijke investering, een gezamenlijke factuur en het schriftelijke akkoord van alle individuele investeerders, in hun naam en voor hun rekening, de premie-aanvraag indienen.
```

## lk-425dea07-2cdc-4e37-bb59-b524f500fe57

- inputSha256: `cd230b31a92ec6c79e6594ae6775c4ecee15fbdee5ed63c6571b21d1c3f7aa51`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-425dea07-2cdc-4e37-bb59-b524f500fe57",
 "kind": "exception",
 "title": "Ministerial decree of 28 December 2018 on energy performance, art. 93/1 (version from 18 November 2024): temporary movable constructions not permanently anchored to the ground are exempt from the renovation obligation for non-residential and residential buildings of arts. 9.3.1 and 9.3.4 of the Energy Order (Energiebesluit) of 19 November 2010",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-ministerial-decision",
   "sourceSha256": "c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36",
   "passageId": "p-1ef7dd0038f80793a0e3108f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Artikel 93/1. ( 18/11/2024 - ... )"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-ministerial-decision",
   "sourceSha256": "c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36",
   "passageId": "p-1ef7dd0038f80793a0e3108f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn, zijn vrijgesteld van de renovatieverplichting voor niet-residentiële en residentiële gebouwen, vermeld in respectievelijk artikel 9.3.1 en 9.3.4 van het Energiebesluit van 19 november 2019."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-bdb3ba48f2d6c801703815bc",
   "versionId": "1546004",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "In afwijking van artikel 9.3.1 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor niet-residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-3d78a705446151c2c4ea14da",
   "versionId": "1546006",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "In afwijking van artikel 9.3.4 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn."
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5eb3bef47bdb76d4e93dd815",
   "versionId": "1546003",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "Niet-residentiële gebouwen en niet-residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus"
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-63ce7e93b188b2bc53636011",
   "versionId": "1546005",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "Residentiële gebouwen en residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus"
  }
 ],
 "actor": {
  "text": "Owner of a temporary movable construction, such as a construction company owning site cabins or containers.",
  "evidenceIds": [
   "e2"
  ]
 },
 "action": {
  "text": "The renovation obligation of the Energy Decree does not apply to the construction.",
  "evidenceIds": [
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "The construction is temporary, movable and not permanently anchored to the ground.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "The exemption uses the minister's power in Energy Order arts. 9.3.2 and 9.3.5; the renovation obligation it lifts applies within six years after a sale, exchange, gift, contribution in full ownership or the creation or transfer of a building or long-lease right.",
   "evidenceIds": [
    "e3",
    "e4",
    "e5",
    "e6"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Article version from 18 November 2024.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived Codex Vlaanderen consolidation of the ministerial decree of 28 December 2018 on energy performance (SHA-256 c6b1c52a…); linked annex files were not acquired. Article start dates are those shown in the archive; whether the version is still in force on 9 December 2026 was not verified.",
  "The text cites the 'Energiebesluit van 19 november 2019'; the archived Energy Order of 19 November 2010 (flemish-energy-decree-2010) holds the renovation obligation in arts. 9.3.1 and 9.3.4 and, in arts. 9.3.2 and 9.3.5, the minister's power to exempt exactly these constructions, so '2019' is read as a slip for 2010. Only the versions of arts. 9.3.1 to 9.3.5 from 1 September 2026 are archived; the earlier wording was not read.",
  "Applying the exemption to site cabins or containers is a reading, not a confirmed classification.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-energy-ministerial-decision p-8ae631de0c04b79e0bda4e77 (context)

```text
Titel 7/1. Renovatieverplichting (18/11/2024 - ...)
```

### flemish-energy-ministerial-decision p-1ef7dd0038f80793a0e3108f (cited)

```text
Artikel 93/1. ( 18/11/2024 - ... )
Tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn, zijn vrijgesteld van de renovatieverplichting voor niet-residentiële en residentiële gebouwen, vermeld in respectievelijk artikel 9.3.1 en 9.3.4 van het Energiebesluit van 19 november 2019.
```

### flemish-energy-ministerial-decision p-eefd681904ae816f391b5ef3 (context)

```text
Titel 8. Opheffingsbepalingen (... - ...)
```

### flemish-energy-decree-2010 p-981f9de02d8dd171f9b4b6a6 (context)

```text
§5. In afwijking van paragraaf 1, paragraaf 2 en paragraaf 4, moet, voor een niet-residentieel gebouw of een niet-residentiële eenheid waarvoor op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is waaruit blijkt dat aan alle eisen, vermeld in paragraaf 1, eerste en tweede lid, paragraaf 2, en paragraaf 4, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt. Die eigenaar, opstalhouder of erfpachter van het niet-residentieel gebouw of de niet-residentiële eenheid in kwestie mag echter de in het energieprestatiecertificaat vermelde installaties of constructies alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.
```

### flemish-energy-decree-2010 p-bdb3ba48f2d6c801703815bc (cited)

```text
In afwijking van artikel 9.3.1 zijn niet-residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of de vestiging of overdracht van het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1.
In afwijking van artikel 9.3.1 is een niet-residentieel gebouw dat een beschermd monument is, deel uitmaakt van een stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen vermeld in artikel 9.3.1, §1 en §2.
In afwijking van artikel 9.3.1 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een niet-residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1.
In afwijking van artikel 9.3.1 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor niet-residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie.
De minister kan nadere regels vaststellen over de wijze waarop aangetoond wordt dat het niet-residentiële gebouw onder de uitzonderingen, vermeld in het eerste tot en met vierde lid valt.
```

### flemish-energy-decree-2010 p-63ce7e93b188b2bc53636011 (context)

```text
Residentiële gebouwen en residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus:
1° de authentieke akte wordt verleden vanaf 1 januari 2023: label D;
2° de authentieke akte wordt verleden vanaf 1 januari 2028:
a) label C in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
3° de authentieke akte wordt verleden vanaf 1 januari 2035:
a) label B in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
4° de authentieke akte wordt verleden vanaf 1 januari 2040:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label B in geval van een appartement;
5° de authentieke akte wordt verleden vanaf 1 januari 2045:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label A in geval van een appartement.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht samengevoegd wordt met een ander gebouw of andere gebouweenheid, behaalt het nieuw verkregen gebouw of gebouweenheid, met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen vermeld in dit artikel of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht opgesplitst wordt in meerdere gebouwen of gebouweenheden, behalen alle gebouwen of gebouweenheden met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen, vermeld in dit artikel, of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
Residentiële gebouwen en residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat residentiële gebouwen of een energieprestatiecertificaat bij de bouw dat slaat op het hele gebouw of gebouweenheid.
In afwijking van het tweede lid moet voor een residentieel gebouw of een residentiële eenheid waarvoor op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is met een label waardoor op dat moment reeds aan de verplichting, vermeld in het eerste lid, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt. Die eigenaar, opstalhouder of erfpachter van het residentieel gebouw of de residentiële eenheid in kwestie mag echter de in het energieprestatiecertificaat vermelde installaties of constructies alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.
```

### flemish-energy-decree-2010 p-3d78a705446151c2c4ea14da (cited)

```text
In afwijking van artikel 9.3.4 zijn residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 is een residentieel gebouw dat een beschermd monument is, stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie.
De minister kan de wijze waarop aangetoond wordt dat het residentieel gebouw valt onder de uitzonderingen, vermeld in het eerste tot en met vierde lid, nader regelen.
```

### flemish-energy-decree-2010 p-a3e79ad7243c52a2bbc1ad26 (context)

```text
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in afdeling I of afdeling II, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht van bestemming wijzigt, gelden in afwijking van artikel 9.3.1 en 9.3.4 de volgende minimale energieprestatieniveaus:
1° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een niet-residentieel gebouw of niet-residentiële gebouweenheid en ondergaat een bestemmingswijziging tot een eengezinswoning of collectief woongebouw: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor eengezinswoningen en collectieve woongebouwen van toepassing waren op datum van het verlijden van de authentieke akte;
2° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een niet-residentieel gebouw of niet-residentiële gebouweenheid en ondergaat een bestemmingswijziging tot een appartement: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor appartementen van toepassing waren op datum van het verlijden van de authentieke akte;
3° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een klein niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
4° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een klein niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
5° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
6° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
7° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een appartement: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor appartementen van toepassing waren op datum van het verlijden van de authentieke akte;
8° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een eengezinswoning of collectief woongebouw: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor eengezinswoningen of collectieve woongebouwen van toepassing waren op datum van het verlijden van de authentieke akte;
9° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een klein niet-residentieel gebouw of gebouweenheid en ondergaat een wijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
10° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een groot niet-residentieel gebouw of gebouweenheid en ondergaat een wijziging tot een kleine niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
11° het residentiële gebouw of de residentiële gebouweenheid, of het niet-residentiële gebouw of de niet-residentiële gebouweenheid ondergaat een bestemmingswijziging tot een industrieel gebouw of een gebouw van een landbouwgebouw dat niet voor bewoning bestemd is: geen minimaal energieprestatieniveau.
De gebouwen en gebouweenheden, vermeld in het eerste lid, 1° tot 10°, beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat dat betrekking heeft op de nieuwe bestemming van het gebouw of gebouweenheid, en dat slaat op het hele gebouw of gebouweenheid.
```

### flemish-energy-decree-2010 p-ee957b3fdd557d6fbe00279c (context)

```text
§ 5. Als bij de controle, vermeld in artikel 13.1.4 van het Energiedecreet van 8 mei 2009, blijkt dat de EPB-aangifte niet met de werkelijkheid overeenstemt, vervalt het energieprestatiecertificaat bouw in kwestie. Als een nieuwe EPB-aangifte wordt ingediend, wordt ook een nieuw energieprestatiecertificaat bouw verstrekt.
```

### flemish-energy-decree-2010 p-5eb3bef47bdb76d4e93dd815 (cited)

```text
§1. Niet-residentiële gebouwen en niet-residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus :
1° als voor dakisolatie de minimale R-waarde van 0,75 m2K/W niet gehaald wordt op de datum van het verlijden van de authentieke akte, wordt dakisolatie met een maximale U-waarde van 0,24 W/m2K geplaatst;
2° aanwezig enkel glas wordt vervangen door beglazing met een maximale U-waarde 1 W/m2K;
3° aanwezige centrale warmteopwekkers die deel uitmaken van een installatie voor ruimteverwarming die ouder dan vijftien jaar zijn op de datum van het verlijden van de authentieke akte, worden vervangen door een nieuwe warmteopwekker, tenzij kan worden aangetoond dat de installatie voor ruimteverwarming aan de minimale installatie-eisen voor renovatie, zoals beschreven in Bijlage XII van dit besluit, voldoet. Als er een aardgasnet aanwezig is in de straat, mag daarbij geen nieuwe stookolieketel geplaatst worden.
4° Koelinstallaties die ouder zijn dan vijftien jaar op de datum van het verlijden van de authentieke akte en gebruik maken van koelmiddelen op basis van ozonlaagafbrekende stoffen, zoals omschreven in titel II, hoofdstuk 1.1, artikel 1.1.2 van het VLAREM of gebruik maken van koelmiddelen met een GWP-waarde van minstens 2500, berekend volgens de methodiek vastgelegd in bijlagen I, II en IV van EU-verordening 517/2014, worden verplicht vervangen door koelinstallaties die geen gebruik maken van dergelijke koelmiddelen.
Niet-residentiële eenheden die deel uitmaken van een groter gebouw waarbij niet alle eenheden worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, voldoen alleen voor de individuele onderdelen van die eenheid aan de verplichtingen, vermeld in het eerste lid. Verschillende niet-residentiële eenheden die samen een niet-residentieel gebouw vormen en waarbij het gebouw in totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, voldoen voor alle onderdelen aan de verplichtingen, vermeld in het eerste lid.
Niet-residentiële gebouwen en niet-residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat niet-residentiële gebouwen of een energieprestatiecertificaat bij de bouw, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid. In geval het gaat over kleine niet-residentiële eenheden komt ook een energieprestatiecertificaat kleine niet-residentiële gebouwen of een energieprestatiecertificaat residentiële gebouwen in aanmerking.
```

### flemish-energy-decree-2010 p-2163353dacfe20a89d31ad49 (context)

```text
§2. Naast de verplichtingen vermeld in paragraaf 1 behalen kleine niet-residentiële eenheden die samen een niet-residentieel gebouw vormen, die in totaliteit worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon en waarbij de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2022, bijkomend binnen zes jaar vanaf de datum van de authentieke akte ook een energieprestatiecertificaat kleine niet-residentiële gebouwen of residentiële gebouwen met een minimaal energieprestatielabel C, afhankelijk van de bestemming van de gebouweenheid.
In afwijking van het eerste lid behaalt elke kleine niet-residentiële eenheid het volgende minimaal energieprestatielabel:
1° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2023:
a) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label D als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
2° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2028:
a) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
3° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2035:
a) label B als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
4° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of het overdragen van een opstalrecht of het vestigen of het overdragen van een erfpacht plaatsvindt vanaf 1 januari 2040:
a) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label B als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
5° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of het overdragen van een opstalrecht of het vestigen of het overdragen van een erfpacht plaatsvindt vanaf 1 januari 2045:
a) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is.
```

## lk-496e5b3c-98a7-422e-bb49-086c469c521a

- inputSha256: `ac4c5a06f879772cf490d8d7aadd6c3bacfa1ac5b1b6808671142f7d4ab3282c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-496e5b3c-98a7-422e-bb49-086c469c521a",
 "kind": "obligation",
 "title": "Ministerial decree of 25 February 2026 (Mijn VerbouwPremie), art. 2, 1°, g)-i) (from 1 March 2026): the person who validates the quality of the installation of an air-to-water, hybrid or air-to-air heat pump holds a certificate of competence under art. 8.5.1, § 1, 6° of the Energiebesluit (for a ground-source heat pump 6° or 7°); the application form, the certificate filled in and signed by the contractor, the invoices and other proof together state at least the installation date, the cost of material and installation, the kind, brand and type, the thermal power, the electric compressor power or installed gas power, for air-to-water units a declaration that it is the only central heating, the EU label or proof of minimum efficiency, and the validator's certification number",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "g) de persoon die de kwaliteitsvolle uitvoering van de lucht-waterwarmtepomp, hybride lucht-waterwarmtepomp of de lucht-luchtwarmtepomp valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, §1, 6°, van het Energiebesluit van 19 november 2010;"
  },
  {
   "id": "e2",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "h) de persoon die de kwaliteitsvolle uitvoering van de geothermische warmtepomp valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;"
  },
  {
   "id": "e3",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"
  },
  {
   "id": "e4",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "bevatten samen minstens:"
  },
  {
   "id": "e5",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "1) de datum waarop de warmtepomp werd geplaatst;"
  },
  {
   "id": "e6",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "2) de kostprijs van het materiaal en de plaatsing van de warmtepomp;"
  },
  {
   "id": "e7",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "3) de soort, het merk en het type van de geplaatste warmtepomp;"
  },
  {
   "id": "e8",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "4) het thermisch vermogen van de geplaatste warmtepomp;"
  },
  {
   "id": "e9",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "5) in geval van elektrische warmtepompen: het elektrisch compressorvermogen;"
  },
  {
   "id": "e10",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "6) in geval van gaswarmtepompen: het geïnstalleerd gasvermogen;"
  },
  {
   "id": "e11",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "7) voor lucht-waterwarmtepompen: een verklaring dat de warmtepomp de enige centrale verwarming is voor het gebouw;"
  },
  {
   "id": "e12",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "het Europees productlabel, Europese productfiche of het Europees pakketlabel met de minimale seizoensgebonden energie-efficiëntie of een bewijs van de minimale energie-efficiëntie"
  },
  {
   "id": "e13",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "9) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert"
  },
  {
   "id": "e14",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5deac2a72663e3285c32b6ec",
   "versionId": "1536406",
   "versionStart": "2026-01-08",
   "versionEnd": "",
   "quote": "Om de kwaliteit van aannemers en installateurs te garanderen wordt er op vrijwillige basis respectievelijk een certificaat van bekwaamheid ingevoerd voor de volgende categorieën van werken:"
  },
  {
   "id": "e15",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5deac2a72663e3285c32b6ec",
   "versionId": "1536406",
   "versionStart": "2026-01-08",
   "versionEnd": "",
   "quote": "6° de installatie van warmtepompen, met uitzondering van ondiepe geothermische systemen, als vermeld in 7°;"
  },
  {
   "id": "e16",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5deac2a72663e3285c32b6ec",
   "versionId": "1536406",
   "versionStart": "2026-01-08",
   "versionEnd": "",
   "quote": "7° de installatie van systemen voor de warmteterugwinning door ondiepe geothermische systemen"
  }
 ],
 "actor": {
  "text": "The contractor who fills in and signs the certificate, together with the applicant (application form, invoices and other proof).",
  "evidenceIds": [
   "e3"
  ]
 },
 "action": {
  "text": "Ensures the application file together states at least the items listed in art. 2, 1°, i), 1) to 9) (the list continues to 16) in the next passage).",
  "evidenceIds": [
   "e3",
   "e4",
   "e5",
   "e6",
   "e7",
   "e8",
   "e9",
   "e10",
   "e11",
   "e12",
   "e13"
  ]
 },
 "conditions": [
  {
   "text": "Validator of the installation quality: certificate of competence under art. 8.5.1, § 1, 6° of the Energiebesluit for air-to-water, hybrid and air-to-air heat pumps; 6° or 7° for ground-source heat pumps.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  },
  {
   "text": "The certificates of competence of art. 8.5.1, § 1 of the Energiebesluit are voluntary; 6° covers installing heat pumps other than shallow geothermal systems and 7° heat recovery by shallow geothermal systems.",
   "evidenceIds": [
    "e14",
    "e15",
    "e16"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Source: Flemish ministerial decree of 25 February 2026 on the rules and technical requirements under the Energiebesluit of 19 November 2010 and art. 5.189 of the Besluit Vlaamse Codex Wonen van 2021 (Mijn VerbouwPremie), Codex Vlaanderen open data, as archived (SHA-256 905c71fa…0e0436); Codex dates the cited article versions from 1 March 2026 with no end date. The authentic Belgian Official Gazette text and any later amendment were not verified.",
  "Items 10) to 16) of the list (technical sheet for air-to-air units, sole-heating and 55 °C declarations, replacement of electric resistance heating, areas without a gas network, validator certificate declaration, refrigerant) are in the following passage p-64acc00a6cb6cabdeb957933, outside this batch; they were read for context but not cited. Follow-up 10 December 2026: art. 8.5.1, § 1 of the Energiebesluit (flemish-energy-decree-2010, version from 8 January 2026) is quoted for what 6° and 7° cover; how the certificates are issued (§§ 2 to 7, seven-year validity) was read but not turned into claims.",
  "Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."
 ]
}
```

### mvp-technical-ministerial-decree-2026 p-0239bd4a3f5e7803c12a6240 (context)

```text
In dit ministerieel besluit wordt verstaan onder:
1° beschermd volume: het beschermd volume zoals gedefinieerd in artikel 1.1.3, 14°, van het Energiedecreet van 8 mei 2009;
2° direct verwarmde ruimte: elke ruimte voorzien van een gebouwgebonden warmteafgiftetoestel;
3° indirect verwarmde ruimte: elke ruimte die zelf niet direct verwarmd wordt, maar die minstens één niet-permanente opening deelt met een direct verwarmde ruimte van dezelfde gebouweenheid. De openingen kunnen zich in horizontale, verticale en schuine scheidingsvlakken bevinden;
4° veranda: ruimte waarvan de dakbedekking voor minstens de helft transparant is en de toegevoegde wanden voor minstens de helft uit glas bestaan en die volledig kan afgesloten worden van de rest van de woning.
```

### mvp-technical-ministerial-decree-2026 p-0606e474f00fe97d63a01b4a (cited)

```text
De technische eisen en nadere regels, vermeld in artikel 6.4.1/1/1, achtste en negende lid van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010:
a) de lucht-waterwarmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming is de enige centrale verwarming voor de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw;
b) de hybride lucht-waterwarmtepomp is de combinatie van een nieuwe elektrische lucht-waterwarmtepomp die minstens gebruikt wordt voor ruimteverwarming, met een nieuwe of bestaande gascondensatieketel, aangesloten op hetzelfde afgiftesysteem, die beiden worden aangestuurd met een gemeenschappelijke regeling die de opwekker of opwekkers met het beste rendement selecteert;
c) de lucht-luchtwarmtepomp kan niet worden gebruikt voor actieve koeling. Als de lucht-luchtwarmtepomp over een actieve koelfunctie beschikt, moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn. Dit kan enkel aangetoond worden doordat 'omkeerbaar' een productoptie is die niet voorzien werd in de lucht-luchtwarmtepomp of de lucht-luchtwarmtepomp standaard niet omkeerbaar is. Als zijnde onomkeerbaar wordt niet beschouwd een softwarematige of andere tijdelijke manier van begrenzing;
d) in afwijking van 1°, c), mag de lucht-luchtwarmtepomp enkel gebruikt worden voor actieve koeling als deze lucht-luchtwarmtepomp de enige centrale verwarming is in de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw waar de lucht-luchtwarmtepomp wordt geplaatst en de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw waar de warmtepomp wordt geplaatst volledig fossielvrij is op de datum van de premieaanvraag;
e) de warmtepomp voldoet aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 1 bij dit besluit;
f) de warmteafgifte moet gebeuren via een systeem met een maximale afgiftetemperatuur van 55° C;
g) de persoon die de kwaliteitsvolle uitvoering van de lucht-waterwarmtepomp, hybride lucht-waterwarmtepomp of de lucht-luchtwarmtepomp valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, §1, 6°, van het Energiebesluit van 19 november 2010;
h) de persoon die de kwaliteitsvolle uitvoering van de geothermische warmtepomp valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepomp werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepomp;
3) de soort, het merk en het type van de geplaatste warmtepomp;
4) het thermisch vermogen van de geplaatste warmtepomp;
5) in geval van elektrische warmtepompen: het elektrisch compressorvermogen;
6) in geval van gaswarmtepompen: het geïnstalleerd gasvermogen;
7) voor lucht-waterwarmtepompen: een verklaring dat de warmtepomp de enige centrale verwarming is voor het gebouw;
8) voor warmtepompen geplaatst in een premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: het Europees productlabel, Europese productfiche of het Europees pakketlabel met de minimale seizoensgebonden energie-efficiëntie of een bewijs van de minimale energie-efficiëntie, zoals vermeld in bijlage 1 bij dit besluit;
9) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, vermeld op het certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010, zoals vermeld in 1°, g) en h);
```

### mvp-technical-ministerial-decree-2026 p-64acc00a6cb6cabdeb957933 (context)

```text
10) voor lucht-lucht warmtepompen, in voorkomend geval: de technische fiche waarop wordt aangetoond dat de lucht-luchtwarmtepomp niet kan worden gebruikt voor actieve koeling, zoals vermeld in 1°, c);
11) voor lucht-lucht warmtepompen waarvan de koelfunctie niet onomkeerbaar is uitgeschakeld: een verklaring dat de warmtepomp de enige centrale verwarming is in de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw en de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw geen fossiele brandstoffen gebruikt, wat kan worden aangetoond door, onder andere maar niet gelimiteerd tot, een bewijsstuk dat de installatie voor gebruik van fossiele brandstof permanent werd verwijderd zoals, in geval van verwarming met stookolie, een attest van buitengebruikstelling van de stookolietank conform de toepasselijke VLAREM regelgeving of in het geval van een gasaansluiting, een bewijsstuk dat de gasaansluiting werd verzegeld of verwijderd;
12) een verklaring dat de warmteafgifte gebeurt via een systeem met een maximale afgiftetemperatuur van 55° C;
13) in voorkomend geval: een verklaring dat de warmtepomp werd geïnstalleerd ter vervanging van de bestaande elektrische weerstandsverwarming in een premiewoning, nieuwe premiewoning, woongebouw, nieuw woongebouw, collectief woongebouw of nieuw collectief woongebouw die op het elektriciteitsdistributienet is aangesloten met toepassing van het uitsluitend nachttarief;
14) in voorkomend geval en voor een geothermische, lucht-water of lucht-lucht warmtepomp: een verklaring dat de warmtepomp werd geïnstalleerd in een gebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken;
15) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de installatie valideert beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;
16) het koelmiddel van de geplaatste warmtepomp.
2° wat betreft de warmtepompboiler, vermeld in artikel 6.4.1/1/1, eerste lid, 5°, van het Energiebesluit van 19 november 2010:
a) de warmtepompboiler beschikt over een Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties van A+ of beter;
b) voor een woongebouw of collectief woongebouw komt de gelijktijdige installatie van meerdere warmtepompboilers in aanmerking;
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepompboiler werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepompboiler;
3) het merk en het type van de warmtepompboiler;
4) het thermisch vermogen van de warmtepompboiler;
5) het elektrisch compressorvermogen van de warmtepompboiler;
6) het aantal liter van het opslagvat;
7) het Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties;
8) een verklaring dat de geïnstalleerde warmtepompboiler of warmtepompboilers beschikken over een regeling om de warm watertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te doen;
9) het type koelmiddel van de warmtepompboiler.
```

### flemish-energy-decree-2010 p-53cc2d1c60b9a94265eddfb6 (context)

```text
§6. Voor de controle op de voorwaarden tot deelname aan het centraal examen en de erkenningsvoorwaarden voor energiedeskundigen worden de volgende categorieën van persoonsgegevens verwerkt in de energieprestatiecertificatendatabank:
1° de identificatiegegevens van de energiedeskundige;
2° de datum van betaling van de retributie voor deelname aan het centraal examen;
3° de inschrijvingsdatum voor het centraal examen;
4° de datum van het examenresultaat;
5° het examenresultaat.
Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, van de gegevens die opgenomen worden in de Energieprestatiecertificatendatabank.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden passende technische en organisatorische maatregelen gehandhaafd zodat de verwerking voldoet aan de vereisten van de algemene verordening gegevensbescherming en de bescherming van de rechten van de betrokkenen wordt gewaarborgd. Daarbij worden de passende technische en organisatorische maatregelen genomen om een overeenkomstig het risico afgestemd beveiligingsniveau te waarborgen conform artikel 32 van de algemene verordening gegevensbescherming.
Voor de verwerkingen van de persoonsgegevens van de betrokkenen worden de gepaste technische en organisatorische maatregelen tegen onbevoegde of onrechtmatige verwerking genomen en wordt op regelmatige basis de geschiktheid van die veiligheidsmaatregelen geëvalueerd en waar nodig aangepast.
Het VEKA neemt passende maatregelen opdat de betrokkenen overeenkomstig artikel 12 van de algemene verordening gegevensbescherming in een beknopte, transparante, begrijpelijke en gemakkelijk toegankelijke vorm en in duidelijke en eenvoudige taal toegang heeft tot de noodzakelijke informatie en communicatie in verband met de verwerking van zijn persoonsgegevens.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden alle redelijke maatregelen genomen om ervoor te zorgen dat de persoonsgegevens juist zijn en indien nodig geactualiseerd worden. Onjuiste persoonsgegevens worden onmiddellijk gewist of verbeterd.
De betrokkenen bij de verwerking van de persoonsgegevens in het kader van het centraal examen zijn de energiedeskundigen.
Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, geldt een bewaartermijn van vijf jaar na het einde van de erkenning als energiedeskundige.
```

### flemish-energy-decree-2010 p-5deac2a72663e3285c32b6ec (cited)

```text
§1. Om de kwaliteit van aannemers en installateurs te garanderen wordt er op vrijwillige basis respectievelijk een certificaat van bekwaamheid ingevoerd voor de volgende categorieën van werken:
1° de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen;
1°/1 de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen en met inbegrip van de opslag van energie, waaronder de opslag in thuisbatterijen, en oplaadpunten die vraagsturing mogelijk maken;
2° de installatie van thermische zonne-energiesystemen voor de productie van sanitair warm water, inclusief de integratie in en op dakbedekkingen;
3° de installatie van thermische zonne-energiesystemen voor de gecombineerde productie van sanitair warm water en verwarming, inclusief de integratie in en op dakbedekkingen;
4° de installatie van een biomassakachel voor gedecentraliseerde verwarming;
5° de installatie van een biomassaketel voor de productie van sanitair warm water of verwarming;
6° de installatie van warmtepompen, met uitzondering van ondiepe geothermische systemen, als vermeld in 7°;
7° de installatie van systemen voor de warmteterugwinning door ondiepe geothermische systemen op voorwaarde dat boringen zoals vermeld in artikel 6, 7°, van het VLAREL worden uitgevoerd door een erkend boorbedrijf;
8° de plaatsing van binnenmuurisolatie.
```

### flemish-energy-decree-2010 p-51982e1c55cac822aa1c2207 (context)

```text
§ 2. Het certificaat van bekwaamheid, vermeld in paragraaf 1, mogen alleen worden uitgereikt door een organisatie die daartoe door de minister is gemachtigd.
De certificaten die overeenkomstig de criteria van de richtlijn (EU) 2018/2001 werden uitgevaardigd door een door een ander gewest of een andere Europese lidstaat daarvoor gemachtigde instantie, zijn gelijkwaardig aan een certificaat van bekwaamheid dat werd afgeleverd door de instantie, vermeld in het eerste lid.
```

## lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13

- inputSha256: `31ffcb078c6c31af160fe4f7c62cafa85344fd73513fce5e547408f1172db7aa`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13",
 "kind": "obligation",
 "title": "Ministerial decree of 25 February 2026 (Mijn VerbouwPremie), art. 4 (from 1 March 2026): the ventilation provisions referred to in art. 6.4.1/1/4, § 2, sixth paragraph of the Energiebesluit, which give the higher amounts of the EPC-label renovation premium ('met ventilatievoorzieningen'), must meet the minimum ventilation provisions of part IX.2 of annex 18/4 of the ministerial decree of 28 December 2018, as shown by the residential energy performance certificate",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b",
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-ea710ca3a7ed2eac07b4f4c3",
   "versionId": "1539778",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "De ventilatievoorzieningen, vermeld in artikel 6.4.1/1/4, §2, zesde lid van het Energiebesluit van 19 november 2010, moeten voldoen aan de minimale ventilatievoorzieningen bepaald in deel IX.2 van bijlage 18/4"
  },
  {
   "id": "e2",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-ea710ca3a7ed2eac07b4f4c3",
   "versionId": "1539778",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "en zoals blijkt uit het energieprestatiecertificaat residentiële gebouwen."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-4392e24cce9dc9abb9732827",
   "versionId": "1536094",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "De elektriciteitsdistributienetbeheerder geeft vanaf 2021 aan aanvragers een premie voor de grondige energiebesparende werkzaamheden aan een woning, collectief woongebouw of wooneenheid."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-557acfb0c41390f261f225fb",
   "versionId": "1536094",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen"
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-dd3bb0c56b72dfd753577538",
   "versionId": "1536094",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de ventilatievoorzieningen, vermeld in het eerste lid,"
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-dd3bb0c56b72dfd753577538",
   "versionId": "1536094",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "In afwijking van het eerste, tweede en derde lid, zijn voor ingrijpende energetische renovaties steeds de premiebedragen zoals opgenomen in de kolom ‘zonder ventilatievoorzieningen’ van toepassing."
  },
  {
   "id": "e7",
   "sourceId": "flemish-epb-ministerial-decree-2024-10-29-gazette",
   "sourceSha256": "206b840a3e9624211fb76f9df315549c65ce65209f473747fc660e3ac895e165",
   "passageId": "p-4c38358fa4a3118c20ab83a6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "wordt vervangen door bijlage 1 die bij dit ministerieel besluit is gevoegd."
  },
  {
   "id": "e8",
   "sourceId": "flemish-epb-ministerial-decree-2024-10-29-gazette",
   "sourceSha256": "206b840a3e9624211fb76f9df315549c65ce65209f473747fc660e3ac895e165",
   "passageId": "p-83dcc83e0af96a036511cedf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "3° artikel 9 dat in werking treedt op 1 juli 2025."
  }
 ],
 "actor": {
  "text": "The applicant for the EPC-label renovation premium of art. 6.4.1/1/4 of the Energiebesluit who claims the amounts with ventilation provisions.",
  "evidenceIds": [
   "e1",
   "e3",
   "e4"
  ]
 },
 "action": {
  "text": "Has ventilation provisions meeting part IX.2 of annex 18/4 of the ministerial decree of 28 December 2018, as shown by the residential EPC.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Art. 6.4.1/1/4, § 2 of the Energiebesluit (version from 1 January 2026) sets two amounts per label reached after renovation, without and with ventilation provisions, and empowers the minister to set the technical requirements for those ventilation provisions (sixth paragraph). Annex 18/4 in the version valid from 1 July 2025 was put in place by art. 9 of the ministerial decree of 29 October 2024 (in force 1 July 2025 under its art. 14, 3°).",
   "evidenceIds": [
    "e4",
    "e5",
    "e7",
    "e8"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "For major energy renovations the amounts of the column without ventilation provisions always apply.",
   "evidenceIds": [
    "e6"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Source: Flemish ministerial decree of 25 February 2026 on the rules and technical requirements under the Energiebesluit of 19 November 2010 and art. 5.189 of the Besluit Vlaamse Codex Wonen van 2021 (Mijn VerbouwPremie), Codex Vlaanderen open data, as archived (SHA-256 905c71fa…0e0436); Codex dates the cited article versions from 1 March 2026 with no end date. The authentic Belgian Official Gazette text and any later amendment were not verified.",
  "Follow-up 10 December 2026: art. 6.4.1/1/4 of the Energiebesluit (flemish-energy-decree-2010) was read; the ventilation condition belongs to the EPC-label renovation premium, not to the window premium, so it does not replace art. 5 of the ministerial decree of 28 June 2022 (proof of ventilation for windows under art. 5.189, § 2 of the Besluit Vlaamse Codex Wonen van 2021, lk-35558040). Annex 18/4 is archived as flemish-epb-annex-18-4-ventilation-gazette, but its text layer is glyph codes, so the minimum ventilation provisions of part IX.2 could not be quoted or checked; its amendment from 1 July 2026 by the ministerial decree of 15 December 2025 is not archived.",
  "Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."
 ]
}
```

### mvp-technical-ministerial-decree-2026 p-cd8986e39e69cf8f96d9bad2 (context)

```text
4) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
5) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
6) in voorkomend geval: het type beglazing dat werd vervangen;
7) een verklaring dat het glas niet werd geplaatst in een veranda;
8) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
10) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht;
7° wat betreft de asbestverwijdering, vermeld in artikel 6.4.1/1, §1, vijfde en zesde lid van het Energiebesluit van 19 november 2010:
a) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
b) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) Indien op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders een aangifte van de asbestverwijderingswerken vereist is: het aangiftenummer van de aangifte van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de asbestverwijderingswerken correct zijn gemeld;
2) Indien er geen aangifte van werken op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders vereist is: de datum van melding van de uitvoering van asbestverwijdering bij de FOD werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
3) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
4) de kostprijs van de asbestverwijdering;
5) een verklaring dat het asbest werd verwijderd van het dak dan wel het onderdak;
6) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
7) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
```

### mvp-technical-ministerial-decree-2026 p-ea710ca3a7ed2eac07b4f4c3 (cited)

```text
De ventilatievoorzieningen, vermeld in artikel 6.4.1/1/4, §2, zesde lid van het Energiebesluit van 19 november 2010, moeten voldoen aan de minimale ventilatievoorzieningen bepaald in deel IX.2 van bijlage 18/4 bij het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs en zoals blijkt uit het energieprestatiecertificaat residentiële gebouwen.
```

### mvp-technical-ministerial-decree-2026 p-c513345c6251cedab046f276 (context)

```text
Het Vlaams Energie en Klimaatagentschap kan richtlijnen bepalen betreffende de interpretatie van de in dit besluit vervatte technische vereisten waaraan de werkzaamheden, producten en installaties, vermeld in artikel 6.4.1/1/1, artikel 6.4.1/1/4 en artikel 6.4.1/2, §2 van het Energiebesluit van 19 november 2010, of de uitvoerders respectievelijk plaatsers van deze werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premies.
```

### flemish-energy-decree-2010 p-a7789b74068464c27b073368 (context)

```text
premieaanvragen die vanaf 1 juli 2025 zijn ingediend 1200 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
De premies voor een thermisch zonnecollectorsysteem en een warmtepompboiler zijn niet cumuleerbaar met elkaar. De premies voor een geothermische warmtepomp,of een lucht-waterwarmtepomp of een hybride lucht-waterwarmtepomp en een warmtepompboiler zijn alleen cumuleerbaar met elkaar als de plaatsing en de factuurdatum van de warmtepompboiler voorafgaan aan die van de warmtepomp.
In afwijking van het eerste lid, 5° en het tweede lid, 5°, moet de nieuw geplaatste warmtepompboiler niet beschikken over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen voor investeringen met eindfacturen tot en met 31 december 2020.
In het geval van een nieuwe gemeenschappelijke zonneboiler, warmtepomp of warmtepompboiler in een woongebouw worden de in het eerste lid van dit artikel vermelde maximumpremies toegekend per wooneenheid of niet-residentiële eenheid in het woongebouw die gebruik maken van deze gemeenschappelijke zonneboiler, warmtepomp of warmtepompboiler en per wooneenheid of niet-residentiële eenheid begrensd tot 40% van de in aanmerking komende investeringskosten exclusief btw, die betrekking hebben op de wooneenheid of niet-residentiële eenheid in het woongebouw.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden en de installaties, vermeld in dit artikel, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van de installaties moeten voldoen om in aanmerking te komen voor de premies. De minister kan in het kader van de toepassing van de premies, vermeld in dit artikel, kwaliteitseisen en kwaliteitscontroles opleggen aan installateurs van warmtepompen, thermische zonnecollectorsystemen en warmtepompboilers. De minister kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De minister kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren, moeten voldoen. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De minister kan de bewijsstukken bepalen die nodig zijn om aan te tonen dat voldaan is aan de voorwaarden, vermeld in het achtste lid.
```

### flemish-energy-decree-2010 p-4392e24cce9dc9abb9732827 (cited)

```text
§1. De elektriciteitsdistributienetbeheerder geeft vanaf 2021 aan aanvragers een premie voor de grondige energiebesparende werkzaamheden aan een woning, collectief woongebouw of wooneenheid. De voormelde aanvragers zijn voor de voormelde woning, het voormelde collectieve woongebouw of de voormelde wooneenheid uitgesloten van de premie, vermeld in artikel 6.4.1/1/3.
Aanvragers kunnen de premie, vermeld in het eerste lid, verkrijgen als al de volgende voorwaarden zijn vervuld:
1° de aanvrager beschikt over een energieprestatiecertificaat dat niet ouder is dan 2019 en dat dateert van ten laatste 31 december 2025, waaruit blijkt dat de woning of het collectieve woongebouw energielabel E of F had, of de wooneenheid een energielabel D, E of F had;
2° er is nog geen voucher, vermeld in artikel 6.4.1/1/3, geactiveerd;
3° de aanvrager is houder van een zakelijk recht verbonden aan de voormelde woning, het voormelde collectief woongebouw of de voormelde wooneenheid.
Binnen vijf jaar na de datum van het energieprestatiecertificaat, vermeld in het tweede lid, 1°, beschikt de aanvrager ook over een nieuw geldig energieprestatiecertificaat, opgemaakt vanaf 2 januari 2024. Voor energieprestatiecertificaten als vermeld in het tweede lid, 1°, die zijn opgemaakt in 2019 of 2020, begint de voormelde termijn te lopen vanaf 1 januari 2021.
Uit het nieuwe energieprestatiecertificaat, vermeld in het derde lid, blijkt minstens de volgende energetische verbetering:
1° voor een wooneenheid een energieprestatiecertificaat met minstens label B;
2° voor een woning of collectief woongebouw een energieprestatiecertificaat met minstens label C.
De aanvraag van de uitbetaling van de premie, vermeld in het eerste lid, wordt ingediend bij de elektriciteitsdistributiebeheerder uiterlijk binnen twaalf maanden nadat de termijn van vijf jaar, vermeld in het derde lid, is verstreken.
Voor elke woning, elk collectief woongebouw of elke wooneenheid kan maar één aanvraag als vermeld in het vijfde lid, worden ingediend en de voormelde aanvraag blijft verbonden aan de woning, het collectieve woongebouw of de wooneenheid.
Als een aanvrager als vermeld in het eerste lid, achtereenvolgens verschillende geldige energieprestatiecertificaten met opeenvolgende labelverbeteringen voorlegt gedurende de periode, vermeld in het vierde lid, wordt na de uitbetaling van een eerdere premie als bijkomende premie alleen het verschil tussen de premie voor het label waarvoor al een premie is uitbetaald, en de premie die gekoppeld is aan het nieuw bereikte label, vermeld in het vijfde lid, uitbetaald, waarbij dat laatste label altijd beter moet zijn dan het vorige bereikte label.
De minister kan nadere regels bepalen voor de manier waarop de premie kan worden aangevraagd en de bewijsstukken die worden vereist.
```

### flemish-energy-decree-2010 p-557acfb0c41390f261f225fb (context)

```text
§2. Voor uitbetalingen van premies als vermeld in paragraaf 1, die worden aangevraagd vanaf 1 januari 2025, worden de volgende bedragen toegekend aan de aanvrager:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 4000 euro 5000 euro
B 3000 euro 3750 euro
C 2000 euro 2500 euro
wooneenheid A 3000 euro 3750 euro
B 2000 euro 2500 euro
In afwijking van het eerste lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 2°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 5000 euro 6000 euro
B 3750 euro 4500 euro
C 2500 euro 3000 euro
wooneenheid A 3750 euro 4500 euro
B 2500 euro 3000 euro
In afwijking van het eerste en tweede lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, en aan de verhuurders, vermeld in artikel 5.186, eerste lid, 8°, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 6000 euro 7000 euro
B 4500 euro 5250 euro
C 3000 euro 3500 euro
wooneenheid A 4500 euro 5250 euro
```

### flemish-energy-decree-2010 p-dd3bb0c56b72dfd753577538 (context)

```text
B 3000 euro 3500 euro
In afwijking van het eerste, tweede en derde lid, zijn voor ingrijpende energetische renovaties steeds de premiebedragen zoals opgenomen in de kolom ‘zonder ventilatievoorzieningen’ van toepassing.
Als de voormelde aanvrager een nieuwe houder van het zakelijk recht is, wordt altijd rekening gehouden met de inkomensgroep van de nieuwe eigenaar om de bijkomende premie te berekenen. In het voormelde geval is de bijkomende premie dan het verschil tussen de premie, die wordt gegeven voor het vorige bereikte label met de inkomenscategorie van de nieuwe houder van het zakelijk recht, en de premie die gekoppeld is aan het nieuw bereikte label met de inkomenscategorie van de nieuwe houder van het zakelijk recht.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de ventilatievoorzieningen, vermeld in het eerste lid, of de uitvoerders van de werkzaamheden, respectievelijk de installateurs van de voormelde de ventilatievoorzieningen moeten voldoen om in aanmerking te komen voor de bedragen, vermeld in deze paragraaf.
```

### flemish-energy-decree-2010 p-5f0b638e9bafb0b6ca4932b1 (context)

```text
§3. In afwijking van paragraaf 1 komen aanvragers die voor 1 januari 2021 al minstens één investering als vermeld in artikel 6.4.1/1/3, met eindfacturen tot en met 31 december 2020 hebben gedaan en daarvoor een premie hebben aangevraagd, niet in aanmerking voor de premie, vermeld in paragraaf 1, tenzij de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, is verstreken.
Als de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, is verstreken, dan dateert het energieprestatiecertificaat, vermeld in paragraaf 1, derde lid, echter van na het verstrijken van de termijn, vermeld in artikel 6.4.1/1/3, eerste lid.
Als de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, niet is verstreken, blijft de woning, het collectieve woongebouw of de wooneenheid onderworpen aan de premievoorwaarden, vermeld in artikel 6.4.1/1/3.
In afwijking van het eerste tot en met het derde lid komen aanvragers die vanaf 1 januari 2021 de nieuwe houder van het zakelijk recht van de woning, het collectieve woongebouw of de wooneenheid zijn geworden, in aanmerking voor de premie, vermeld in dit artikel. In hoofde van de nieuwe houder van het zakelijk recht wordt het recht op een geactiveerde voucher, vermeld in artikel 6.4.1/1/3, beëindigd. Het recht op een geactiveerde voucher, vermeld in artikel 6.4.1/1/3, van de nieuwe houder van het zakelijk recht wordt beëindigd op de datum van de eigendomsoverdracht.
```

### flemish-epb-ministerial-decree-2024-10-29-gazette p-69d096a16b7f2b6783bf1268 (context)

```text
¸?[r>Z6 j´6
[a>=r>Z6 j6
¹>k>=r>Z6 j²6
º6
6
BELGISCH STAATSBLAD — 08.11.2024 — MONITEUR BELGE 125729
```

### flemish-epb-ministerial-decree-2024-10-29-gazette p-4c38358fa4a3118c20ab83a6 (cited)

```text
Art. 9. Bijlage 18/4 van hetzelfde besluit, ingevoegd bij het besluit van 22 december 2021 en vervangen bij het
ministerieel besluit van 27 november 2023, wordt vervangen door bijlage 1 die bij dit ministerieel besluit is gevoegd.
```

### flemish-epb-ministerial-decree-2024-10-29-gazette p-539e54c965100e1ee9e818a8 (context)

```text
Art. 10. Bijlage 18/6 van hetzelfde besluit, ingevoegd bij het besluit van 15 november 2022 en vervangen bij het
ministerieel besluit van 27 november 2023, wordt vervangen door bijlage 2 die bij dit ministerieel besluit is gevoegd.
```

### flemish-epb-ministerial-decree-2024-10-29-gazette p-609c5fecdcdda20b1f09fc52 (context)

```text
Art. 13. Bijlage 24 van hetzelfde besluit, vervangen bij het besluit van 5 december 2019, 22 december 2021,
17 mei 2023 en 27 november 2023, wordt vervangen door bijlage 5 die bij dit ministerieel besluit is gevoegd.
```

### flemish-epb-ministerial-decree-2024-10-29-gazette p-83dcc83e0af96a036511cedf (cited)

```text
Art. 14. Dit ministerieel besluit treedt in werking 10 dagen na de bekendmaking in het Belgisch Staatsblad met
uitzondering van:
1° artikel 7 en 8 die voor het eerst van toepassing zijn op dossiers waarvan de melding gedaan wordt of de
aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend vanaf 1 januari 2025;
2° artikel 10, 11, 12 en 13 die in werking treden op 1 januari 2025;
3° artikel 9 dat in werking treedt op 1 juli 2025.
Brussel, 29 oktober 2024.
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
M. DEPRAETERE
125730 BELGISCH STAATSBLAD — 08.11.2024 — MONITEUR BELGE

"#$$%&'("&%)**(*'*+
-28788667858673756 862881408286
0112342567892786878267833425678882
2 88825878
882
872347

000 2882 88587
```

## lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2

- inputSha256: `1081ab34478e9401335b1818d0064bb832f428665b668d26ba351195c4628f89`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2",
 "kind": "threshold",
 "title": "Vlaanderen guidance (not law) on the non-residential renovation obligation, with Energiebesluit art. 9.3.1 § 4 (version from 1 September 2026): besides the measures, a large non-residential building sold as a whole must within six years after the deed reach a minimum renewable-energy share of 5% (or label E, per the guidance), shown by an EPC for non-residential buildings; a small unit in a building that is not transferred as a whole must reach at least label D (art. 9.3.1 § 2: deeds from 1 January 2023; label C for deeds from 1 January 2028), and a single unit transferred alone is, per the guidance, fully exempt from the 5% renewable share",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-d0a5296982089445b01b5c63",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Naast het minimale maatregelenpakket moet de gebouweenheid binnen de 6 jaar na verkoop (en andere overdrachten (open definitie) ), erfpacht en opstalrecht, een minimaal aandeel hernieuwbare energie van 5% (of label E) behalen. Het label moet worden aangetoond met een energieprestatiecertificaat voor niet-residentiële gebouwen."
  },
  {
   "id": "e2",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-d0a5296982089445b01b5c63",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De labelverplichting geldt enkel als de gebouweenheid deel uitmaakt van een niet-residentieel gebouw dat in totaliteit verkocht wordt."
  },
  {
   "id": "e3",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-0b622a04a81e93b2c3818fe5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Als een individuele eenheid die deel uitmaakt van een groter gebouw overgedragen wordt, moet die niet voldoen aan het minimale energielabel C (voor kleine niet-residentiële gebouwen) maar wel minimaal energielabel D behalen binnen de 6 jaar na overdracht. Voor het minimumaandeel hernieuwbare energie van 5% (voor grote niet-residentiële gebouwen) geldt een volledige vrijstelling."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-4c699504935b8857f61e03d0",
   "versionId": "1546003",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "bijkomend binnen zes jaar vanaf de datum van de authentieke akte ook een minimaal aandeel hernieuwbare energie van 5%."
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-4c699504935b8857f61e03d0",
   "versionId": "1546003",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "§4. Naast de verplichtingen vermeld in paragraaf 1 behalen grote niet-residentiële eenheden die samen een niet-residentieel gebouw vormen, die in totaliteit worden verkocht,"
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5eb3bef47bdb76d4e93dd815",
   "versionId": "1546003",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "Niet-residentiële gebouwen en niet-residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat niet-residentiële gebouwen of een energieprestatiecertificaat bij de bouw, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid."
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-2163353dacfe20a89d31ad49",
   "versionId": "1546003",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "In afwijking van het eerste lid behaalt elke kleine niet-residentiële eenheid het volgende minimaal energieprestatielabel:"
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-2163353dacfe20a89d31ad49",
   "versionId": "1546003",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "b) label D als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;"
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-2163353dacfe20a89d31ad49",
   "versionId": "1546003",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "b) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;"
  },
  {
   "id": "e10",
   "sourceId": "flemish-renovation-obligation-circular-omg-veka-2022-1",
   "sourceSha256": "10be3f3d18c2fd2030ddcb1e102a6459ac88a7e87713c603ce41406cae9c06ae",
   "passageId": "p-883972d4fd90e42815fdae35",
   "versionId": "1462933",
   "versionStart": "2023-01-01",
   "versionEnd": "",
   "quote": "Grote niet-residentiële gebouwen en eenheden die in totaliteit worden overgedragen waarbij de akte wordt verleden vanaf 1 januari 2023, moeten bijkomend voldoen aan een minimaal aandeel hernieuwbare energie van 5%."
  }
 ],
 "actor": {
  "text": "The owner (or building or long leaseholder) of a non-residential building or unit after a qualifying transfer.",
  "evidenceIds": [
   "e1",
   "e5"
  ]
 },
 "action": {
  "text": "Reaches the minimum energy level and shows it with a new EPC for non-residential buildings within six years.",
  "evidenceIds": [
   "e1",
   "e4",
   "e6"
  ]
 },
 "conditions": [
  {
   "text": "The 5% renewable share applies to large non-residential units that together form a building transferred as a whole (deeds from 1 January 2023 per art. 9.3.1 § 4).",
   "evidenceIds": [
    "e2",
    "e4",
    "e5"
   ]
  },
  {
   "text": "A small non-residential unit in a building that is not transferred as a whole (or that is not fully non-residential) must reach label D for deeds from 1 January 2023 and label C for deeds from 1 January 2028 (art. 9.3.1 § 2, second subparagraph; later steps from 2035 are not quoted); per the guidance a single unit transferred alone is exempt from the 5% share.",
   "evidenceIds": [
    "e3",
    "e7",
    "e8",
    "e9"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Within six years after the authentic deed.",
   "evidenceIds": [
    "e1",
    "e4",
    "e6"
   ]
  }
 ],
 "quantities": [
  {
   "text": "5% renewable energy for large units forming a building transferred as a whole (the guidance page adds \"or label E\", which neither the quoted Energiebesluit text nor circular OMG/VEKA 2022/1 says); label D, and from deeds of 1 January 2028 label C, for a small unit in a building not transferred as a whole.",
   "evidenceIds": [
    "e1",
    "e3",
    "e4",
    "e8",
    "e9",
    "e10"
   ]
  }
 ],
 "limitations": [
  "flemish-nonresidential-renovation-obligation is a text-only snapshot of a Vlaanderen.be web page (authority INSTRUCTION): government guidance, not a legal instrument. It cannot change what the law requires; the snapshot date and whether the page was changed since were not verified.",
  "Context from the Energiebesluit (flemish-energy-decree-2010, Codex Vlaanderen, LEGISLATION): art. 9.3.1 in its archived version from 1 September 2026 (§ 4 likewise) and art. 9.3.3 in its version from 1 January 2022; whether that version is in force unchanged on 9 December 2026 was not verified.",
  "Guidance against the instrument, settled on 10 December 2026: the web page equates the 5% share with \"label E\"; the archived Energiebesluit art. 9.3.1 § 4 states only the 5% share, and circular OMG/VEKA 2022/1 (flemish-renovation-obligation-circular-omg-veka-2022-1, effect from 1 January 2023) also states the 5% share without any label alternative. The value of the instrument is the 5% share; in the saved texts \"or label E\" appears on the agency's web page only (in the archived Energiebesluit the 5% renewable share occurs only in art. 9.3.1; implementing ministerial decrees were not read). (Label E is the minimum label every large unit must show from 1 January 2030 under art. 9.2.6/3, a separate duty.) The circular speaks of five years; the instrument now says six. Corrected on second reading (10 December 2026): the label D rule was traced to art. 9.3.1 § 2, second subparagraph, 1°, b), where it applies to small units only and becomes label C for deeds from 1 January 2028; the earlier text presented it for any single unit without that limit. § 2 first subparagraph (label C for small units forming a building transferred as a whole), § 3 (a small unit may choose the § 4 regime) and § 5 (no new EPC where a valid one already shows compliance) were read and are not part of this claim.",
  "Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### flemish-nonresidential-renovation-obligation p-206f4c5b61a9c6a9f64ab63a (context)

```text
Gedaan met laden. U bevindt zich op: Renovatieverplichting voor niet-residentiële gebouwen
Renovatieverplichting voor niet-residentiële gebouwen
De renovatieverplichting die sinds 1 januari 2022 geldt, is een eerste stap richting de langetermijndoelstelling (koolstofneutraliteit). Zo moet elke niet-residentiële gebouweenheid binnen de 6 jaar na verkoop en andere overdrachten verplicht aan een aantal energiebesparende maatregelen voldoen, en een minimaal energielabel behalen. Deze termijn van 6 jaar is ook van toepassing op alle lopende overdrachten sinds 1 januari 2022.
Eigenaars van kleine niet-residentiële gebouweenheden (vb. bakker, restaurant, B&B,...) kunnen kiezen voor een aangepast traject, met de renovatieverplichting voor kleine niet-residentiële gebouwen, het energieprestatiecertificaat voor kleine niet-residentiële gebouweenheden (kNR) en het langetermijnpad dat daarbij hoort. Dat traject is afgestemd op de typische eigenschappen en noden van deze eenheden.
De renovatieplicht bestaat uit twee onderdelen, en aan beide moet worden voldaan binnen de 6 jaar na verkoop (en andere overdrachten (open definitie) ), erfpacht en opstalrecht:
een minimaal maatregelenpakket
een minimaal te behalen energielabel.
Uit het EPC NR kunt u afleiden welke aanpassingen nodig zijn om te voldoen aan de renovatieverplichting.
Minimaal maatregelenpakket
Dakisolatie
Als voor dakisolatie de minimale R-waarde van 0,75 m²K/W niet gehaald wordt, moet dakisolatie met een maximale U-waarde van 0,24 W/m²K geplaatst worden.
De keuze voor dakisolatie is geïnspireerd op de dakisolatienorm. Die norm geldt al langer voor woningen om een minimale woonkwaliteit te garanderen.
Beglazing
Als enkel glas aanwezig is, moet u dat vervangen door beglazing met een maximale U-waarde van 1 W/m²K.
De keuze voor isolerende beglazing is geïnspireerd op de dubbelglasnorm. Die norm geldt al langer voor woningen om een minimale woonkwaliteit te garanderen en de energievraag terug te dringen.
Verwarming
Alle centrale opwekkers voor ruimteverwarming die ouder zijn dan 15 jaar moeten vervangen worden, tenzij u kunt aantonen dat de installatie aan de minimale installatie-eisen voor renovatie voldoet.
Als er een aardgasnet aanwezig is in de straat, mag een stookolieketel niet vervangen worden door een nieuwe stookolieketel.
Met deze maatregelen verbeteren we de efficiëntie en verminderen we de CO2-uitstoot van de verwarmingsinstallatie.
Koeling
```

### flemish-nonresidential-renovation-obligation p-d0a5296982089445b01b5c63 (cited)

```text
Alle koelinstallaties die ouder zijn dan 15 jaar en gebruik maken van koelmiddelen op basis van ozonafbrekende stoffen of koelmiddelen met een GWP-waarde van 2500 of hoger, moeten vervangen worden door koelinstallaties die geen gebruik maken van die schadelijke koelmiddelen.
Daarmee bouwen we verder op Europese regelgeving, namelijk het verbod op het gebruik van koelmiddelen op basis van ozonlaagafbrekende stoffen in nieuwe koelinstallaties sinds 2004. En het verbod op het vullen van koelinstallaties op basis van diezelfde stoffen sinds 2015.
Het minimale maatregelenpakket geldt enkel voor de individuele onderdelen van de gebouweenheid die overgedragen wordt. Onderdelen van gebouweenheden die niet overdragen worden of collectieve onderdelen (bv. gemeenschappelijke dakdelen, installaties die ook andere eenheden koelen of verwarmen) moeten niet aangepakt worden.
Minimaal energielabel
Naast het minimale maatregelenpakket moet de gebouweenheid binnen de 6 jaar na verkoop (en andere overdrachten (open definitie) ), erfpacht en opstalrecht, een minimaal aandeel hernieuwbare energie van 5% (of label E) behalen. Het label moet worden aangetoond met een energieprestatiecertificaat voor niet-residentiële gebouwen.
Als eigenaar kunt u zelf beslissen welke extra maatregelen u neemt om het energielabel te behalen. Op die manier bepaalt u zelf welke maatregelen het meest kostenefficiënt zijn of het best passen bij de energetische renovatie van uw pand. Niet-residentiële gebouwen hebben immers uiteenlopende kenmerken en verschillen sterk in gebruik: niet alle isolatiemaatregelen of installatietechnieken zijn even efficiënt voor elk gebouw.
De labelverplichting geldt enkel als de gebouweenheid deel uitmaakt van een niet-residentieel gebouw dat in totaliteit verkocht wordt.
Tijdlijn van verplichtingen
De verplichting om over een EPC NR te beschikken, zal stap voor stap verscherpen tot elke grote niet-residentiële gebouweenheid in 2026 over een EPC beschikt, ook zonder dat het overgedragen of verhuurd wordt.
De overheid en publieke organisaties hebben een voorbeeldfunctie en zet daarom enkele stappen al vroeger.
Stap 1/12023
EPC NR verplicht bij verkoop, bij erfpacht, bij opstalrecht en verhuur
Tussen 1 januari 2023 tot 30 april 2023 moest een niet-residentiële gebouweenheid bij verkoop, bij erfpacht, bij opstalrecht of bij het afsluiten van een nieuw huurcontract verplicht over een EPC NR beschikken.
Stap 1/52023
EPC NR verplicht bij alle verkoop, ruil, schenking of inbreng in een rechtspersoon en verhuur
Op het moment dat de gebouweenheid wordt aangeboden voor bijvoorbeeld verkoop of verhuur, moet het EPC NR beschikbaar zijn.
Op het moment van de overdracht (uiterlijk op de datum van het verlijden van de akte of het vestigen van het opstalrecht of de erfpacht), moet het EPC NR aan de nieuwe eigenaar of nieuwe huurder bezorgd zijn.
uitzonderingen gelden voor:
tijdelijke constructies (minder dan 2 jaar in gebruik)
kleine alleenstaande gebouweenheden met bruikbare vloeroppervlakte kleiner dan 50 m².
```

### flemish-nonresidential-renovation-obligation p-a9214ca26b4ce482ab2913d6 (context)

```text
Stap 1/12024
EPC NR verplicht voor alle publieke en overheidsgebouwen
Sinds 1 januari 2024 moeten alle grote niet-residentiële gebouweenheden in publieke gebouwen en overheidsgebouwen beschikken over een EPC voor niet-residentiële gebouwen.
Het huidige EPC Publiek kan dus niet langer gebruikt worden om aan de verplichtingen voor publieke gebouwen te voldoen. Voor publieke gebouwen met een bruikbare vloeroppervlakte groter dan 250m² geldt bovendien een uithangplicht.
Uitzondering voor kleine niet-residentiële publieke gebouwen: om aan de uithangplicht te voldoen, kan tot uiterlijk 1 januari 2025 een EPC Publiek gebruikt worden, op voorwaarde dat de metingen opgestart zijn voor 1 januari 2023 en dat het EPC uiterlijk op 1 februari 2024 werd ingediend. Nadien kan enkel nog een EPC kNR of een EPC NR gebruikt worden.
Stap 1/12025
EPC NR verplicht voor alle grote niet-residentiële gebouweenheid (met een vloeroppervlakte groter dan 1000 m²)
Vanaf 1 januari 2025 moet elke grote niet-residentiële gebouweenheid met een bruikbare vloeroppervlakte groter dan of gelijk aan 1000 m² over een EPC NR beschikken, ongeacht verkoop (of andere overdrachten) of verhuur.
Stap 1/12026
EPC NR verplicht voor alle grote niet-residentiële gebouwen
Vanaf 1 januari 2026 moet elke grote niet-residentiële gebouweenheid met een bruikbare vloeroppervlakte kleiner dan 1000 m² over een EPC NR beschikken, ongeacht verkoop (en andere overdrachten) of verhuur.
Stap 1/12028
Minimaal label E voor publieke en overheidsgebouwen
Vanaf 1 januari 2028 moeten alle grote gebouweenheden van publieke gebouwen en overheidsgebouwen (behalve voor gemeenschapsonderwijs en gesubsidieerd onderwijs) over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Stap 1/12030
Minimaal Label E voor elke grote niet-residentiële gebouweenheid
Vanaf 1 januari 2030 moet elke grote niet-residentiële gebouweenheid over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Om te voorkomen dat gebouwen die gesloopt worden nog een EPC moeten laten opmaken, voorziet de Vlaamse overheid in een uitzondering op de algemene EPC-verplichting (bovenstaande puntjes 2024, 2025 en 2026, 2028 en 2030). Gebouwen waarvoor een sloopvergunning werd verleend, moeten niet voldoen aan de EPC-plicht. De eigenaar (of erfpachter/opstalhouder) meldt dit uiterlijk één maand voor het EPC vernieuwd moet worden en bewijst binnen 6 jaar dat de sloopwerken werden voltooid. Let op: deze uitzondering geldt niet in geval van overdracht (bovenstaand puntje 2023). Bij elke verkoop, ruil, schenking of inbreng in een rechtspersoon blijft een EPC NR nodig.
Voorbeelden:
u verkoopt in 2024 een niet-residentieel gebouw: u zal op het moment dat het gebouw te koop wordt aangeboden een EPC NR moeten hebben en op het moment van overdracht zal het EPC NR aan de koper overhandigd moeten worden.
```

### flemish-nonresidential-renovation-obligation p-8631ffa049d7bd30de2feea5 (context)

```text
verplichting
geldt niet
Bij een verlenging van een opstalrecht of erfpacht tussen dezelfde partijen, is de renovatieverplichting niet van toepassing.
Meer daarover in de Omzendbrief OMG/VEKA 2022/1 over het recht van opstal en erfpacht.
Inbreng of overdracht van
een bedrijfstak of algemeenheid
Renovatie-
verplichting
geldt wel
Volgens de principes die omschreven staan in Omzendbrief OMG/VEKA 2022/1, vallen deze overdrachtsvormen binnen het toepassingsgebied van de renovatieverplichting.
Erfenis Renovatie-
verplichting
geldt niet
Een erfenis valt niet onder een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom. De renovatieverplichting is dus niet van toepassing bij een erfenis.
Let wel, een erfenis zal er niet voor zorgen dat een lopende renovatieverplichting komt te vervallen. Vindt een erfenis plaats tijdens de 6-jarige looptijd van een renovatieverplichting, dan moet de erfgenaam of nieuwe eigenaar binnen de resterende termijn voldoen aan de eisen waaraan de vorige eigenaar moest voldoen.
Fusie of opslorping Renovatie-
verplichting
geldt niet Zowel bij fusie als bij opslorping is de renovatieverplichting niet van toepassing.
(Partiële) splitsing Renovatie-
verplichting
```

### flemish-nonresidential-renovation-obligation p-0b622a04a81e93b2c3818fe5 (cited)

```text
geldt niet
Bij een splitsing is de renovatieverplichting niet van toepassing.
De ‘partiële splitsing’ wordt in het Wetboek van Vennootschappen en Verenigingen (WVV) gelijkgesteld aan een splitsing. Dus ook bij een partiële splitsing geldt de renovatieverplichting niet.
Meer daarover in de Omzendbrief OMG/VEKA 2022/1.
‘Share Deal’ Renovatie-
verplichting
geldt niet
Bij een share deal is er sprake van een overdracht of verkoop van aandelen.
Enkel het aandeelhouderschap van een vennootschap verandert. Het vastgoed van de vennootschap ondergaat geen transactie en blijft bij dezelfde rechtspersoon (namelijk de vennootschap in kwestie).
Bijzondere situaties
Wat als er slechts één niet-residentiële gebouweenheid in een gebouw verkocht wordt?
De renovatieverplichting blijft beperkt tot de onderdelen van de gebouweenheid (open definitie) die overgedragen worden.
Renovatiemaatregelen worden om praktische en bouwtechnische redenen echter eerder op gebouwniveau genomen dan op gebouweenheidsniveau. Bijvoorbeeld: het plaatsen van dakisolatie of het vervangen van een collectieve verwarmingsinstallatie.
Minimaal maatregelenpakket
Voor het minimale maatregelenpakket betekent dit dat de gebouweenheden die niet overgedragen worden en de collectieve delen (vb. gemeenschappelijke dakdelen, installaties die ook andere eenheden koelen of verwarmen) niet aan de renovatieverplichting voor niet-residentiële gebouwen moeten voldoen.
Minimaal energielabel
Voor het minimale energielabel betekent dat:
Als een individuele eenheid die deel uitmaakt van een groter gebouw overgedragen wordt, moet die niet voldoen aan het minimale energielabel C (voor kleine niet-residentiële gebouwen) maar wel minimaal energielabel D behalen binnen de 6 jaar na overdracht. Voor het minimumaandeel hernieuwbare energie van 5% (voor grote niet-residentiële gebouwen) geldt een volledige vrijstelling.
Eenheden die samen een volledig niet-residentieel gebouw vormen én in totaliteit overgedragen worden, moeten aan het minimale energielabel of het minimale aandeel hernieuwbare energie voldoen.
Wat als er ook andere dan niet-residentiële gebouweenheden (vb. industrie) voorkomen?
```

### flemish-nonresidential-renovation-obligation p-e8925d7d1da59dd9e835164c (context)

```text
Een gebouweenheid (open definitie) kan verschillende bestemmingen huisvesten.
De gebouweenheid valt onder het toepassingsgebied van de renovatieverplichting voor niet-residentiële gebouwen, als de gebouweenheid een niet-residentiële hoofdbestemming heeft.
Wanneer is de hoofdbestemming ‘niet-residentieel’?
Wat de hoofdbestemming is van een gebouweenheid, hangt af van de oppervlakte die de verschillende functies innemen binnen de gebouweenheid.
Als de delen van de eenheid waar een industriële activiteit plaatsvindt meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid innemen, is de hoofdbestemming van de gebouweenheid industrie en valt de gebouweenheid niet onder het toepassingsgebied van de renovatieverplichting.
In alle andere gevallen geldt dat de hoofdbestemming van de gebouweenheid gelijkgesteld wordt aan de bestemming die de grootste bruikbare vloeroppervlakte beslaat. Als er geen grootste aandeel in de bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming van de gebouweenheid niet-residentieel.
Voorbeelden
Voorbeeld van gebouweenheid met als verdeling van de bruikbare vloeroppervlakte: Moet deze gebouweenheid voldoen aan de renovatieverplichting?
25% heeft de bestemming ‘niet-residentieel’
75% heeft de bestemming ‘industrie’ Nee.
De hoofdbestemming van de gebouweenheid is ‘industrie’, want meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid heeft een industriële bestemming.
55% heeft de bestemming ‘niet-residentieel’
45% heeft de bestemming ‘wonen’ Ja.
De hoofdbestemming van de gebouweenheid is ‘niet-residentieel’, want er is geen industriële bestemming in deze gebouweenheid en de niet-residentiële bestemming beslaat de grootste oppervlakte.
35% heeft de bestemming ‘niet-residentieel’
65% heeft de bestemming ‘industrie’
Ja.
De hoofdbestemming van de gebouweenheid is ‘niet-residentieel’, want de industriële bestemming binnen de gebouweenheid beslaat minder dan 70% van de bruikbare vloeroppervlakte.
50% heeft de bestemming ‘niet-residentieel’
50% heeft de bestemming ‘wonen’ Ja.
```

### flemish-energy-decree-2010 p-9ac43d1d3c75426d279a6a0b (context)

```text
§3. In afwijking van paragraaf 2 kunnen kleine niet-residentiële eenheden als vermeld in paragraaf 2, er ook voor kiezen om vanaf 1 januari 2023 te voldoen aan de verplichting, vermeld in paragraaf 4, die wordt opgelegd aan grote niet-residentiële eenheden.
```

### flemish-energy-decree-2010 p-4c699504935b8857f61e03d0 (cited)

```text
§4. Naast de verplichtingen vermeld in paragraaf 1 behalen grote niet-residentiële eenheden die samen een niet-residentieel gebouw vormen, die in totaliteit worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop in totaliteit een recht van erfpacht of opstal wordt gevestigd of overgedragen en waarbij de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2023, bijkomend binnen zes jaar vanaf de datum van de authentieke akte ook een minimaal aandeel hernieuwbare energie van 5%.
§4/1. In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht samengevoegd wordt met een ander gebouw of andere gebouweenheid, behaalt het samengevoegde gebouw of gebouweenheid, met behoud van de toepassing van de paragrafen 1, 2, 3, 4 en 5, artikel 9.3.2 en artikel 9.3.3, de vooropgestelde eisen vermeld in dit artikel of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht opgesplitst wordt in meerdere gebouwen of gebouweenheden, behalen alle opgesplitste gebouwen of gebouweenheden, met behoud van de toepassing van paragrafen 1 tot en met 4 en paragraaf 5, de vooropgestelde eisen, vermeld in dit artikel of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
```

### flemish-energy-decree-2010 p-981f9de02d8dd171f9b4b6a6 (context)

```text
§5. In afwijking van paragraaf 1, paragraaf 2 en paragraaf 4, moet, voor een niet-residentieel gebouw of een niet-residentiële eenheid waarvoor op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is waaruit blijkt dat aan alle eisen, vermeld in paragraaf 1, eerste en tweede lid, paragraaf 2, en paragraaf 4, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt. Die eigenaar, opstalhouder of erfpachter van het niet-residentieel gebouw of de niet-residentiële eenheid in kwestie mag echter de in het energieprestatiecertificaat vermelde installaties of constructies alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.
```

### flemish-energy-decree-2010 p-ee957b3fdd557d6fbe00279c (context)

```text
§ 5. Als bij de controle, vermeld in artikel 13.1.4 van het Energiedecreet van 8 mei 2009, blijkt dat de EPB-aangifte niet met de werkelijkheid overeenstemt, vervalt het energieprestatiecertificaat bouw in kwestie. Als een nieuwe EPB-aangifte wordt ingediend, wordt ook een nieuw energieprestatiecertificaat bouw verstrekt.
```

### flemish-energy-decree-2010 p-5eb3bef47bdb76d4e93dd815 (cited)

```text
§1. Niet-residentiële gebouwen en niet-residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus :
1° als voor dakisolatie de minimale R-waarde van 0,75 m2K/W niet gehaald wordt op de datum van het verlijden van de authentieke akte, wordt dakisolatie met een maximale U-waarde van 0,24 W/m2K geplaatst;
2° aanwezig enkel glas wordt vervangen door beglazing met een maximale U-waarde 1 W/m2K;
3° aanwezige centrale warmteopwekkers die deel uitmaken van een installatie voor ruimteverwarming die ouder dan vijftien jaar zijn op de datum van het verlijden van de authentieke akte, worden vervangen door een nieuwe warmteopwekker, tenzij kan worden aangetoond dat de installatie voor ruimteverwarming aan de minimale installatie-eisen voor renovatie, zoals beschreven in Bijlage XII van dit besluit, voldoet. Als er een aardgasnet aanwezig is in de straat, mag daarbij geen nieuwe stookolieketel geplaatst worden.
4° Koelinstallaties die ouder zijn dan vijftien jaar op de datum van het verlijden van de authentieke akte en gebruik maken van koelmiddelen op basis van ozonlaagafbrekende stoffen, zoals omschreven in titel II, hoofdstuk 1.1, artikel 1.1.2 van het VLAREM of gebruik maken van koelmiddelen met een GWP-waarde van minstens 2500, berekend volgens de methodiek vastgelegd in bijlagen I, II en IV van EU-verordening 517/2014, worden verplicht vervangen door koelinstallaties die geen gebruik maken van dergelijke koelmiddelen.
Niet-residentiële eenheden die deel uitmaken van een groter gebouw waarbij niet alle eenheden worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, voldoen alleen voor de individuele onderdelen van die eenheid aan de verplichtingen, vermeld in het eerste lid. Verschillende niet-residentiële eenheden die samen een niet-residentieel gebouw vormen en waarbij het gebouw in totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, voldoen voor alle onderdelen aan de verplichtingen, vermeld in het eerste lid.
Niet-residentiële gebouwen en niet-residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat niet-residentiële gebouwen of een energieprestatiecertificaat bij de bouw, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid. In geval het gaat over kleine niet-residentiële eenheden komt ook een energieprestatiecertificaat kleine niet-residentiële gebouwen of een energieprestatiecertificaat residentiële gebouwen in aanmerking.
```

### flemish-energy-decree-2010 p-2163353dacfe20a89d31ad49 (context)

```text
§2. Naast de verplichtingen vermeld in paragraaf 1 behalen kleine niet-residentiële eenheden die samen een niet-residentieel gebouw vormen, die in totaliteit worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon en waarbij de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2022, bijkomend binnen zes jaar vanaf de datum van de authentieke akte ook een energieprestatiecertificaat kleine niet-residentiële gebouwen of residentiële gebouwen met een minimaal energieprestatielabel C, afhankelijk van de bestemming van de gebouweenheid.
In afwijking van het eerste lid behaalt elke kleine niet-residentiële eenheid het volgende minimaal energieprestatielabel:
1° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2023:
a) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label D als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
2° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2028:
a) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
3° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2035:
a) label B als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
4° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of het overdragen van een opstalrecht of het vestigen of het overdragen van een erfpacht plaatsvindt vanaf 1 januari 2040:
a) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label B als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
5° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of het overdragen van een opstalrecht of het vestigen of het overdragen van een erfpacht plaatsvindt vanaf 1 januari 2045:
a) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is.
```

### flemish-renovation-obligation-circular-omg-veka-2022-1 p-883972d4fd90e42815fdae35 (cited)

```text
1. Algemeen
Sinds 1 januari 2022 moeten alle niet-residentiële gebouwen en eenheden binnen de vijf jaar na het verlijden van de akte voor overdracht in volle eigendom, het vestigen of overdragen van een recht van opstal of van een erfpacht, voldoen aan vier energetische renovatiemaatregelen (i.e. dakisolatie, beglazing, centrale warmte-opwekkers voor ruimteverwarming en koelinstallaties). Bijkomend moet een minimale energieprestatie behaald worden binnen de vijf jaar na het verlijden van de authentieke akte. De invulling van deze verplichting verschilt voor kleine en grote niet-residentiële gebouw(eenheden). Kleine niet-residentiële gebouwen en eenheden die in totaliteit worden overgedragen met een akte verleden vanaf 1 januari 2022 moeten daarnaast ook een energieprestatielabel C halen. Kleine niet-residentiële eenheden in gebouwen die niet in totaliteit worden overgedragen vanaf 1 januari 2023, moeten binnen vijf jaar na overdracht minimaal energieprestatielabel D behalen. Grote niet-residentiële gebouwen en eenheden die in totaliteit worden overgedragen waarbij de akte wordt verleden vanaf 1 januari 2023, moeten bijkomend voldoen aan een minimaal aandeel hernieuwbare energie van 5%.
Bijkomend treedt vanaf 1 januari 2023 de renovatieverplichting voor residentiële gebouwen in werking. De residentiële gebouwen die notarieel worden overgedragen in volle eigendom of waarop een vestiging of overdracht gebeurt van een recht van opstal of van een erfpacht, moeten binnen de vijf jaar na het verlijden van de akte minimaal energieprestatielabel D behalen.
Deze omzendbrief geeft meer duiding bij de draagwijdte van het toepassingsgebied van de renovatieverplichting voor residentiële en niet-residentiële gebouwen. De renovatieverplichting voor residentiële gebouwen treedt vanaf 1 januari 2023 in werking. Vanaf die datum wordt Omzendbrief OMG/VEKA 2021/1 van 17 december 2021 opgeheven.
2. Toepassingsgebied
Deze omzendbrief is van toepassing op alle gebouwen en gebouweenheden die tot het toepassingsgebied van de renovatieverplichting voor residentiële en niet-residentiële gebouwen behoren.
Wat betreft de instanties behorende tot de Vlaamse overheid en instanties waarop de Vlaamse overheid controle uitoefent, kan het gaan om gebouwen of gebouweenheden van:
- De Vlaamse overheid
o Het Vlaams Parlement en autonome diensten onder toezicht van het Vlaams Parlement
o De Vlaamse Regering
o De Vlaamse administratie, zoals bepaald in artikel I.3, 2° van het Bestuursdecreet
o Provinciegouverneurs en arrondissementscommissarissen
o De Vlaamse openbare instellingen opgesomd in artikel I.3, 4° van het Bestuursdecreet
o De Vlaamse adviesorganen zoals bepaald in artikel I.3, 3° van het Bestuursdecreet
o De Vlaamse administratieve rechtscolleges
- De lokale overheden
o Gemeenten
o Districten
o Provincies
o Openbare centra voor maatschappelijk welzijn
```

### flemish-renovation-obligation-circular-omg-veka-2022-1 p-e5d0a6be45e5193416b10c54 (context)

```text
o Samenwerkingsvormen
o Intergemeentelijke onderwijsverenigingen
o Welzijnsverenigingen
o Autonome verzorgingsinstellingen
o Verzelfstandigde agentschappen opgericht door een provincie of gemeente
o Polders en wateringen
o Besturen van erkende kerk- of geloofsgemeenschappen van erkende erediensten
- Andere instellingen met een publieke taak die voldoen aan al de kenmerken vermeld in artikel I.3, 6° van het Bestuursdecreet.
3. Onderwerp
In artikel 9.3.1 en artikel 9.3.4 van het Energiebesluit wordt het toepassingsgebied van de renovatieverplichtingen voor residentiële gebouwen en niet-residentiële gebouwen omschreven als “het verlijden van de authentieke akte bij een notariële overdracht in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht”. Deze Omzendbrief handelt over de draagwijdte van de begrippen ‘recht van opstal’ en ‘erfpacht’ binnen het toepassingsgebied van de renovatieverplichting voor residentiële gebouwen en niet-residentiële gebouwen. Daarnaast wordt ook meer duiding gegeven hoe omgegaan moet worden met de renovatieverplichting voor niet-residentiële gebouwen in geval van een ‘partiële splitsing’. Voor de ‘fusie’, ‘overneming’ en ‘splitsing’ wordt in het Energiedecreet al omschreven dat deze buiten het toepassingsgebied van de renovatieverplichting vallen.
3.1 Recht van opstal en erfpacht
Bij het nieuw vestigen van een recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid tussen verschillende partijen, valt het residentieel of niet-residentieel gebouw of de gebouweenheid binnen het toepassingsgebied van de renovatieverplichting.
Bij de overdracht van een recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid aan een derde partij, valt het residentieel of niet-residentieel gebouw of de gebouweenheid eveneens binnen het toepassingsgebied van de renovatieverplichting.
Wanneer een reeds bestaand(e) recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid louter wordt verlengd tussen dezelfde partijen, valt dit gebouw niet binnen het toepassingsgebied van de renovatieverplichting. Artikel 9.3.1 en 9.3.4 van het Energiebesluit bepalen namelijk dat bij het “vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht” het gebouw binnen het toepassingsgebied van de renovatieverplichting voor niet-residentiële gebouwen valt. Een verlenging van een bestaand(e) recht van opstal of erfpacht kan hierbij niet beschouwd worden als het “vestigen” van een recht van opstal of erfpacht. Op deze wijze wordt ook vermeden dat gebouwen die geen overgang van de zakelijke rechten van de ene partij naar de andere partij doormaken, onderworpen worden aan een renovatieverplichting.
3.2 Partiële splitsing
Een splitsing wordt door het Energiedecreet uitgesloten van het toepassingsgebied van de renovatieverplichting. De ‘partiële splitsing’ wordt in het Wetboek van Vennootschappen en Verenigingen gelijkgesteld aan een splitsing. Hieruit volgt dat ook de partiële splitsing niet tot het toepassingsgebied van de renovatieverplichting behoort.
4. Inwerkingtreding
Deze omzendbrief heeft uitwerking met ingang van 1 januari 2023.
```

## lk-c8fc7cc6-3b58-4232-8088-fde52a529511

- inputSha256: `d877801559a8270760e820e2db9d64774067412e93475b23035a353a87ef8cbd`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-c8fc7cc6-3b58-4232-8088-fde52a529511",
 "kind": "exception",
 "title": "Vlaanderen guidance pages (not law) on the demolition exemption from the general EPC NR and minimum-label duties for non-residential buildings, checked against Energiebesluit arts. 9.2.6/2, 9.2.6/3 and 9.2.7/3: units demolished as a whole with a granted environmental permit covering demolition are exempt if the owner (or holder of a real right, long or building leaseholder) reports this to VEKA at the latest one month before the duty starts or the EPC must be renewed and proves the end of the demolition works within five years after the permit was granted; the renovation-obligation page's six years matches instead the separate exemption of art. 9.3.2 for buildings demolished within six years after a transfer; per the guidance the exemption never applies to transfers",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-nonresidential-energy-guidance",
   "sourceSha256": "fff81793bac4c06199f9ae054882b5888e59787fbcd2a2b04aec3e87241d217c",
   "passageId": "p-0d44efd78f554f65197013ac",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Gebouwen waarvoor een sloopvergunning werd verleend, krijgen een vrijstelling van deze verplichtingen. De eigenaar (of erfpachter/opstalhouder) meldt dit uiterlijk één maand voor het EPC vernieuwd moet worden en bewijst binnen vijf jaar dat de sloopwerken werden voltooid. Let op: deze uitzondering geldt niet in geval van overdracht. Bij alle notariële overdrachten blijft een EPC NR nodig."
  },
  {
   "id": "e2",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-a9214ca26b4ce482ab2913d6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Gebouwen waarvoor een sloopvergunning werd verleend, moeten niet voldoen aan de EPC-plicht. De eigenaar (of erfpachter/opstalhouder) meldt dit uiterlijk één maand voor het EPC vernieuwd moet worden en bewijst binnen 6 jaar dat de sloopwerken werden voltooid."
  },
  {
   "id": "e3",
   "sourceId": "flemish-nonresidential-energy-guidance",
   "sourceSha256": "fff81793bac4c06199f9ae054882b5888e59787fbcd2a2b04aec3e87241d217c",
   "passageId": "p-0d44efd78f554f65197013ac",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Zo moet elke niet-residentiële gebouweenheid binnen de 5 jaar na verkoop en andere overdrachten, en bij erfpacht en opstalrecht, verplicht aan een aantal energiebesparende maatregelen voldoen."
  },
  {
   "id": "e4",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-206f4c5b61a9c6a9f64ab63a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Zo moet elke niet-residentiële gebouweenheid binnen de 6 jaar na verkoop en andere overdrachten verplicht aan een aantal energiebesparende maatregelen voldoen,"
  },
  {
   "id": "e5",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-a9214ca26b4ce482ab2913d6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Let op: deze uitzondering geldt niet in geval van overdracht (bovenstaand puntje 2023)."
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5c69255d59a4c361b4c4bcc3",
   "versionId": "1483079",
   "versionStart": "2023-09-07",
   "versionEnd": "",
   "quote": "In afwijking van het eerste lid hoeven grote niet-residentiële eenheden die in hun geheel afgebroken worden niet te voldoen aan de verplichting, vermeld in het eerste lid, als cumulatief voldaan wordt aan de volgende voorwaarden:"
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5c69255d59a4c361b4c4bcc3",
   "versionId": "1483079",
   "versionStart": "2023-09-07",
   "versionEnd": "",
   "quote": "meldt dat bij het VEKA uiterlijk één maand voor de verplichting, vermeld in het eerste lid, in werking treedt, of in voorkomend geval, één maand voordat het energieprestatiecertificaat vernieuwd moet worden;"
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5c69255d59a4c361b4c4bcc3",
   "versionId": "1483079",
   "versionStart": "2023-09-07",
   "versionEnd": "",
   "quote": "bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de grote niet-residentiële eenheid."
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-250ccb99a9311fb47c8e0214",
   "versionId": "1508362",
   "versionStart": "2024-07-05",
   "versionEnd": "",
   "quote": "bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de grote niet-residentiële eenheid."
  },
  {
   "id": "e10",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-26c8c70646ccbcfd45e8f678",
   "versionId": "1508363",
   "versionStart": "2024-07-05",
   "versionEnd": "",
   "quote": "bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de kleine niet-residentiële eenheid."
  },
  {
   "id": "e11",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5c69255d59a4c361b4c4bcc3",
   "versionId": "1483079",
   "versionStart": "2023-09-07",
   "versionEnd": "",
   "quote": "1° voor de sloop van de grote niet-residentiële eenheid is een omgevingsvergunning verleend dat het aspect afbraak bevat conform in artikel 4.2.1, 1°, c) van de Vlaamse Codex Ruimtelijke Ordening;"
  },
  {
   "id": "e12",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-bdb3ba48f2d6c801703815bc",
   "versionId": "1546004",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "In afwijking van artikel 9.3.1 zijn niet-residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of de vestiging of overdracht van het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1."
  },
  {
   "id": "e13",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-250ccb99a9311fb47c8e0214",
   "versionId": "1508362",
   "versionStart": "2024-07-05",
   "versionEnd": "",
   "quote": "Elke grote niet-residentiële eenheid beschikt vanaf 1 januari 2030 altijd over een geldig energieprestatiecertificaat niet-residentiële gebouwen waaruit blijkt dat minimaal een label E behaald wordt."
  }
 ],
 "actor": {
  "text": "The owner, long leaseholder or building leaseholder of a non-residential building with a granted demolition permit.",
  "evidenceIds": [
   "e1",
   "e2",
   "e7"
  ]
 },
 "action": {
  "text": "Reports the demolition permit to VEKA before the duty starts or the EPC renewal date and later proves the end of the demolition works, to be exempt from the EPC NR duty of art. 9.2.6/2 and the minimum-label duties of arts. 9.2.6/3 (label E from 2030 for large units) and 9.2.7/3 (small units).",
  "evidenceIds": [
   "e1",
   "e2",
   "e6",
   "e13"
  ]
 },
 "conditions": [
  {
   "text": "The unit is demolished as a whole and an environmental permit covering demolition (VCRO art. 4.2.1, 1°, c)) has been granted.",
   "evidenceIds": [
    "e1",
    "e2",
    "e6",
    "e11"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The exemption does not apply on transfer: every notarial transfer still needs an EPC NR.",
   "evidenceIds": [
    "e1",
    "e5"
   ]
  }
 ],
 "timing": [
  {
   "text": "Report to VEKA at the latest one month before the duty takes effect or, where applicable, one month before the EPC must be renewed.",
   "evidenceIds": [
    "e1",
    "e2",
    "e7"
   ]
  },
  {
   "text": "Proof of the end of the demolition works: within five years after the environmental permit was granted (arts. 9.2.6/2, 9.2.6/3 and 9.2.7/3), as the EPC guidance page says. The renovation-obligation page says six years for this EPC exemption; six years is the term of a different exemption, art. 9.3.2, under which non-residential buildings demolished within six years after a sale, exchange, gift, contribution or the creation or transfer of a long or building lease are exempt from the renovation obligation of art. 9.3.1. The two pages also differ on the renovation term itself (five against six years); the instrument says six for that term.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4",
    "e8",
    "e9",
    "e10",
    "e12"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "flemish-nonresidential-energy-guidance and flemish-nonresidential-renovation-obligation is a text-only snapshot of a Vlaanderen.be web page (authority INSTRUCTION): government guidance, not a legal instrument. It cannot change what the law requires; the snapshot date and whether the page was changed since were not verified.",
  "Settled against the archived Energiebesluit (flemish-energy-decree-2010, Codex Vlaanderen): art. 9.2.6/2 in its version from 7 September 2023, arts. 9.2.6/3 and 9.2.7/3 from 5 July 2024 and art. 9.3.2 from 1 September 2026. The five-year proof term of the EPC and label exemptions is the value of the instrument; the renovation-obligation page's six years for that exemption is the agency's wording and does not change it. Circular OMG/VEKA 2022/1 (2022 text) still speaks of five years for the renovation obligation; the instrument now says six (see lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4 and lk-4160b06e-7988-43dd-a4b5-86e905631c13).",
  "The guidance statement that the exemption does not apply on a transfer (every notarial transfer still needs an EPC) was not found in the demolition clauses read; the EPC duty on transfer sits in other articles that were not read for this proposition. Whether a later amendment changed these articles after the archived versions was not verified.",
  "Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### flemish-nonresidential-energy-guidance p-7a080dff007baf40de1a3cb0 (context)

```text
Gedaan met laden. U bevindt zich op: Regelgeving voor niet-residentiële gebouwen Wat is het EPC NR?
Regelgeving voor niet-residentiële gebouwen
Voor niet-residentiële gebouwen streeft Vlaanderen naar koolstofneutraliteit tegen 2050. Om dat doel te bereiken zijn verplichtingen ingevoerd die grondige renovaties noodzakelijk maken. De verplichtingen en maatregelen voor niet-residentiële gebouwen gelden per gebouweenheid.
Verplichtingen
Er gelden meerdere verplichtingen voor niet-residentiële gebouwen.
EPC-plicht
De EPC-plicht houdt in dat er een EPC NR aanwezig moet zijn. De verplichting geldt voor eigenaars van gebouweenheden die als hoofdbestemming ‘niet-residentieel’ hebben.
De verplichting zal stap voor stap verscherpen tot elke grote niet-residentiële gebouweenheid in 2026 over een EPC beschikt, ook zonder dat het overgedragen of verhuurd wordt.
De overheid en publieke organisaties hebben een voorbeeldfunctie en zet daarom enkele stappen al vroeger.
Stap 1/52023
EPC NR verplicht bij notariële overdrachten en verhuur
De aanwezigheid van een EPC NR is verplicht bij verhuur en bij alle vormen van notariële overdracht in volle eigendom (open definitie) (bijv. verkoop)
Bij het te koop en te huur stellen, moeten een aantal elementen uit het EPC vermeld worden in advertenties of bekendmakingen waarin de gebouweenheid te koop of te huur wordt aangeboden. De verplichte vermelding van EPC-gegevens in advertenties geldt voor eigenaars, maar evenzeer voor makelaars, notarissen…
Op het moment van de overdracht (uiterlijk op de datum van het verlijden van de akte of het vestigen van het opstalrecht of de erfpacht), moet het EPC NR aan de nieuwe eigenaar of nieuwe huurder bezorgd zijn.
Let op: deze verplichting geldt enkel als een volledige gebouweenheid wordt verkocht, overgedragen of verhuurd. Als slechts een deel van een gebouweenheid verhuurd wordt (bv. een kleine kantoorruimte in een kantoorgebouw) moet geen EPC NR worden opgemaakt.
Stap 1/12024
EPC NR verplicht voor alle publieke en overheidsgebouwen
Sinds 1 januari 2024 moeten alle gebouweenheden van publieke gebouwen en overheidsgebouwen beschikken over een EPC voor niet-residentiële gebouwen.
Het EPC Publiek kan dus niet langer gebruikt worden om aan de verplichtingen voor publieke gebouwen te voldoen. Voor publieke gebouwen met een bruikbare vloeroppervlakte groter dan 250m² geldt bovendien een uithangplicht.
Stap 1/12025
```

### flemish-nonresidential-energy-guidance p-0d44efd78f554f65197013ac (cited)

```text
EPC NR verplicht voor alle niet-residentiële gebouweenheden groter dan 1000m²
Sinds 1 januari 2025 moet elke grote niet-residentiële gebouweenheid met een bruikbare vloeroppervlakte groter dan of gelijk aan 1000 m² over een EPC NR beschikken, ongeacht verkoop (of andere overdrachten) of verhuur.
Stap 1/12026
EPC NR verplicht voor alle grote niet-residentiële gebouweenheden
Sinds 1 januari 2026 moet elke grote niet-residentiële gebouweenheid over een EPC NR beschikken, ongeacht verkoop (en andere overdrachten) of verhuur.
Minimale labelplicht
De minimale labelplicht houdt in dat gebouweenheden een minimaal energielabel moeten behalen en dat kunnen aantonen met een EPC NR.
Stap 1/12028
Minimaal label E voor publieke en overheidsgebouwen
Vanaf 1 januari 2028 moeten alle grote gebouweenheden van publieke gebouwen en overheidsgebouwen (behalve voor gemeenschapsonderwijs en gesubsidieerd onderwijs) over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Stap 1/12030
Minimaal label E voor elke grote niet-residentiële gebouweenheid
Vanaf 1 januari 2030 moet elke grote niet-residentiële gebouweenheid over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Renovatieverplichting
De renovatieverplichting die sinds 1 januari 2022 geldt, was een eerste stap richting de langetermijndoelstelling (koolstofneutraliteit). Zo moet elke niet-residentiële gebouweenheid binnen de 5 jaar na verkoop en andere overdrachten, en bij erfpacht en opstalrecht, verplicht aan een aantal energiebesparende maatregelen voldoen. De verplichting bestaat uit twee onderdelen: een minimaal maatregelenpakket en een minimaal te behalen energielabel. Aan beiden moet worden voldaan.
Uit het EPC NR kunt u afleiden welke aanpassingen nodig zijn om te voldoen aan de renovatieverplichting.
Gebouwautomatisering- en controlesysteem
Niet-residentiële gebouwen met een verwarmingssysteem en/of een airconditioningsysteem van meer dan 290 kW, moeten uiterlijk op 31 december 2025 over een gebouwautomatisering en -controlesysteem beschikken.
Uitzonderingen
Om te voorkomen dat gebouwen die gesloopt worden nog een EPC moeten laten opmaken, voorziet de Vlaamse overheid in een uitzondering op de algemene EPC-plicht (aanwezigheid EPC en minimaal label). Gebouwen waarvoor een sloopvergunning werd verleend, krijgen een vrijstelling van deze verplichtingen. De eigenaar (of erfpachter/opstalhouder) meldt dit uiterlijk één maand voor het EPC vernieuwd moet worden en bewijst binnen vijf jaar dat de sloopwerken werden voltooid. Let op: deze uitzondering geldt niet in geval van overdracht. Bij alle notariële overdrachten blijft een EPC NR nodig.
```

### flemish-nonresidential-energy-guidance p-8371c6e7206c456ee5682a9b (context)

```text
Er is geen uitzondering voorzien op de algemene EPC-plicht voor beschermde gebouwen. Dus ook voor gebouwen die beschermd zijn (monument, stads- dorpsgezicht,...) moet een EPC NR worden opgemaakt.
Nieuwbouweenheden
Nieuwe eenheden met een geldig EPC Bouw kunnen dat EPC Bouw gebruiken om te voldoen aan de EPC-verplichting.
Merk op: een eenheid die voldoet aan de nieuwbouweisen, voldoet niet automatisch aan het minimale label voor het EPC NR. Dat laatste kan immers alleen aangetoond worden op basis van gebruiksgegevens, welke voor een nieuw gebouw niet bekend zijn.
Geldigheid
Een EPC van een niet-residentiële gebouweenheid is maximaal 5 jaar geldig.
Het EPC NR vervalt:
als de gebouweenheid van bestemming verandert (bijvoorbeeld van niet-residentieel naar wonen of industrie)
als een nieuw EPC wordt ingediend.
Regelgeving
Energiebesluit - Titel IX, Hoofdstuk II, Afdeling IIopent in nieuw venster
Energiebesluit - Titel IX, Hoofdstuk II, Afdeling II Energiebesluit - Titel IX, Hoofdstuk II, Afdeling II
Blijf op de hoogte
Schrijf u in op de EPC-nieuwsbrief
EPC-nieuwsbrieven
Info per energiedeskundige
Energiedeskundige type A
Energiedeskundige type D
Snel naar
EPC-regelgeving
```

### flemish-nonresidential-renovation-obligation p-d0a5296982089445b01b5c63 (context)

```text
Alle koelinstallaties die ouder zijn dan 15 jaar en gebruik maken van koelmiddelen op basis van ozonafbrekende stoffen of koelmiddelen met een GWP-waarde van 2500 of hoger, moeten vervangen worden door koelinstallaties die geen gebruik maken van die schadelijke koelmiddelen.
Daarmee bouwen we verder op Europese regelgeving, namelijk het verbod op het gebruik van koelmiddelen op basis van ozonlaagafbrekende stoffen in nieuwe koelinstallaties sinds 2004. En het verbod op het vullen van koelinstallaties op basis van diezelfde stoffen sinds 2015.
Het minimale maatregelenpakket geldt enkel voor de individuele onderdelen van de gebouweenheid die overgedragen wordt. Onderdelen van gebouweenheden die niet overdragen worden of collectieve onderdelen (bv. gemeenschappelijke dakdelen, installaties die ook andere eenheden koelen of verwarmen) moeten niet aangepakt worden.
Minimaal energielabel
Naast het minimale maatregelenpakket moet de gebouweenheid binnen de 6 jaar na verkoop (en andere overdrachten (open definitie) ), erfpacht en opstalrecht, een minimaal aandeel hernieuwbare energie van 5% (of label E) behalen. Het label moet worden aangetoond met een energieprestatiecertificaat voor niet-residentiële gebouwen.
Als eigenaar kunt u zelf beslissen welke extra maatregelen u neemt om het energielabel te behalen. Op die manier bepaalt u zelf welke maatregelen het meest kostenefficiënt zijn of het best passen bij de energetische renovatie van uw pand. Niet-residentiële gebouwen hebben immers uiteenlopende kenmerken en verschillen sterk in gebruik: niet alle isolatiemaatregelen of installatietechnieken zijn even efficiënt voor elk gebouw.
De labelverplichting geldt enkel als de gebouweenheid deel uitmaakt van een niet-residentieel gebouw dat in totaliteit verkocht wordt.
Tijdlijn van verplichtingen
De verplichting om over een EPC NR te beschikken, zal stap voor stap verscherpen tot elke grote niet-residentiële gebouweenheid in 2026 over een EPC beschikt, ook zonder dat het overgedragen of verhuurd wordt.
De overheid en publieke organisaties hebben een voorbeeldfunctie en zet daarom enkele stappen al vroeger.
Stap 1/12023
EPC NR verplicht bij verkoop, bij erfpacht, bij opstalrecht en verhuur
Tussen 1 januari 2023 tot 30 april 2023 moest een niet-residentiële gebouweenheid bij verkoop, bij erfpacht, bij opstalrecht of bij het afsluiten van een nieuw huurcontract verplicht over een EPC NR beschikken.
Stap 1/52023
EPC NR verplicht bij alle verkoop, ruil, schenking of inbreng in een rechtspersoon en verhuur
Op het moment dat de gebouweenheid wordt aangeboden voor bijvoorbeeld verkoop of verhuur, moet het EPC NR beschikbaar zijn.
Op het moment van de overdracht (uiterlijk op de datum van het verlijden van de akte of het vestigen van het opstalrecht of de erfpacht), moet het EPC NR aan de nieuwe eigenaar of nieuwe huurder bezorgd zijn.
uitzonderingen gelden voor:
tijdelijke constructies (minder dan 2 jaar in gebruik)
kleine alleenstaande gebouweenheden met bruikbare vloeroppervlakte kleiner dan 50 m².
```

### flemish-nonresidential-renovation-obligation p-a9214ca26b4ce482ab2913d6 (cited)

```text
Stap 1/12024
EPC NR verplicht voor alle publieke en overheidsgebouwen
Sinds 1 januari 2024 moeten alle grote niet-residentiële gebouweenheden in publieke gebouwen en overheidsgebouwen beschikken over een EPC voor niet-residentiële gebouwen.
Het huidige EPC Publiek kan dus niet langer gebruikt worden om aan de verplichtingen voor publieke gebouwen te voldoen. Voor publieke gebouwen met een bruikbare vloeroppervlakte groter dan 250m² geldt bovendien een uithangplicht.
Uitzondering voor kleine niet-residentiële publieke gebouwen: om aan de uithangplicht te voldoen, kan tot uiterlijk 1 januari 2025 een EPC Publiek gebruikt worden, op voorwaarde dat de metingen opgestart zijn voor 1 januari 2023 en dat het EPC uiterlijk op 1 februari 2024 werd ingediend. Nadien kan enkel nog een EPC kNR of een EPC NR gebruikt worden.
Stap 1/12025
EPC NR verplicht voor alle grote niet-residentiële gebouweenheid (met een vloeroppervlakte groter dan 1000 m²)
Vanaf 1 januari 2025 moet elke grote niet-residentiële gebouweenheid met een bruikbare vloeroppervlakte groter dan of gelijk aan 1000 m² over een EPC NR beschikken, ongeacht verkoop (of andere overdrachten) of verhuur.
Stap 1/12026
EPC NR verplicht voor alle grote niet-residentiële gebouwen
Vanaf 1 januari 2026 moet elke grote niet-residentiële gebouweenheid met een bruikbare vloeroppervlakte kleiner dan 1000 m² over een EPC NR beschikken, ongeacht verkoop (en andere overdrachten) of verhuur.
Stap 1/12028
Minimaal label E voor publieke en overheidsgebouwen
Vanaf 1 januari 2028 moeten alle grote gebouweenheden van publieke gebouwen en overheidsgebouwen (behalve voor gemeenschapsonderwijs en gesubsidieerd onderwijs) over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Stap 1/12030
Minimaal Label E voor elke grote niet-residentiële gebouweenheid
Vanaf 1 januari 2030 moet elke grote niet-residentiële gebouweenheid over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Om te voorkomen dat gebouwen die gesloopt worden nog een EPC moeten laten opmaken, voorziet de Vlaamse overheid in een uitzondering op de algemene EPC-verplichting (bovenstaande puntjes 2024, 2025 en 2026, 2028 en 2030). Gebouwen waarvoor een sloopvergunning werd verleend, moeten niet voldoen aan de EPC-plicht. De eigenaar (of erfpachter/opstalhouder) meldt dit uiterlijk één maand voor het EPC vernieuwd moet worden en bewijst binnen 6 jaar dat de sloopwerken werden voltooid. Let op: deze uitzondering geldt niet in geval van overdracht (bovenstaand puntje 2023). Bij elke verkoop, ruil, schenking of inbreng in een rechtspersoon blijft een EPC NR nodig.
Voorbeelden:
u verkoopt in 2024 een niet-residentieel gebouw: u zal op het moment dat het gebouw te koop wordt aangeboden een EPC NR moeten hebben en op het moment van overdracht zal het EPC NR aan de koper overhandigd moeten worden.
```

### flemish-nonresidential-renovation-obligation p-449b15b4d242690870e003f8 (context)

```text
u bezit een niet-residentieel gebouw van 1800 m²: voor 1 januari 2025 moet u een EPC NR laten opmaken (algemene verplichting tot het hebben van een EPC NR). Tenzij het gebouw wordt gesloopt en er een sloopvergunning werd verleend. In dat geval moet u geen EPC NR laten opmaken.
u verkoopt in 2026 een niet-residentieel gebouw van 600 m²: uw gebouw beschikt al over een EPC NR (algemene verplichting voor het hebben van een EPC NR).
Nieuwbouweenheden
Nieuwe eenheden met een geldig EPC Bouw kunnen dat EPC Bouw gebruiken om te voldoen aan de EPC-verplichting. Merk op: een eenheid die voldoet aan de nieuwbouweisen, voldoet niet automatisch aan het minimale label voor het EPC NR. Dat laatste kan immers alleen aangetoond worden op basis van gebruiksgegevens, welke voor een nieuw gebouw niet bekend zijn.
Financiële steun
Er zijn heel wat maatregelen om financieel te steunen bij de renovatie:
Subsidies aan ondernemingen voor energiebesparende maatregelen
Subsidies aan ondernemingen voor energiebesparende maatregelenSubsidies aan ondernemingen voor energiebesparende maatregelen
Overzicht van de financiële steun voor de energetische renovatie van een niet-residentieel gebouw
Situaties waarvoor de renovatieverplichting geldt
De renovatieverplichting geldt:
voor elke niet-residentiële gebouweenheid (open definitie) die vanaf 1 januari 2022 wordt overgedragen,
bij het verlijden van authentieke aktes van een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom (zoals een aankoop, of andere overdracht (open definitie) ).
bij het vestigen van een opstalrecht of erfpacht op alle gebouweenheden met een niet-residentiële bestemming.
voor de feitelijke toestand op het moment van het verlijden van de akte of het vestigen van het opstalrecht of erfpacht. Heeft de eenheid op het moment van overdracht een niet-residentiële bestemming, dan geldt de renovatieverplichting voor niet-residentiële gebouwen. Hoe de gebouweenheid na verkoop zal worden gebruikt, of welke functie de eenheid daarna zal krijgen, speelt geen rol.
De termijn van 6 jaar start op de datum van het verlijden van de authentieke akte of op de datum van het vestigen van het opstalrecht of de erfpacht. Voorbeeld: als de akte verlijdt op 1 februari 2026 dan moet vóór 1 februari 2032 aan de renovatieverplichting voldaan zijn.
Overdrachten waarvoor de renovatieverplichting WEL/NIET geldt
Type overdracht Renovatie-
verplichting? Toelichting
Notariële akten met declaratieve werking Renovatie-
```

### flemish-nonresidential-renovation-obligation p-206f4c5b61a9c6a9f64ab63a (cited)

```text
Gedaan met laden. U bevindt zich op: Renovatieverplichting voor niet-residentiële gebouwen
Renovatieverplichting voor niet-residentiële gebouwen
De renovatieverplichting die sinds 1 januari 2022 geldt, is een eerste stap richting de langetermijndoelstelling (koolstofneutraliteit). Zo moet elke niet-residentiële gebouweenheid binnen de 6 jaar na verkoop en andere overdrachten verplicht aan een aantal energiebesparende maatregelen voldoen, en een minimaal energielabel behalen. Deze termijn van 6 jaar is ook van toepassing op alle lopende overdrachten sinds 1 januari 2022.
Eigenaars van kleine niet-residentiële gebouweenheden (vb. bakker, restaurant, B&B,...) kunnen kiezen voor een aangepast traject, met de renovatieverplichting voor kleine niet-residentiële gebouwen, het energieprestatiecertificaat voor kleine niet-residentiële gebouweenheden (kNR) en het langetermijnpad dat daarbij hoort. Dat traject is afgestemd op de typische eigenschappen en noden van deze eenheden.
De renovatieplicht bestaat uit twee onderdelen, en aan beide moet worden voldaan binnen de 6 jaar na verkoop (en andere overdrachten (open definitie) ), erfpacht en opstalrecht:
een minimaal maatregelenpakket
een minimaal te behalen energielabel.
Uit het EPC NR kunt u afleiden welke aanpassingen nodig zijn om te voldoen aan de renovatieverplichting.
Minimaal maatregelenpakket
Dakisolatie
Als voor dakisolatie de minimale R-waarde van 0,75 m²K/W niet gehaald wordt, moet dakisolatie met een maximale U-waarde van 0,24 W/m²K geplaatst worden.
De keuze voor dakisolatie is geïnspireerd op de dakisolatienorm. Die norm geldt al langer voor woningen om een minimale woonkwaliteit te garanderen.
Beglazing
Als enkel glas aanwezig is, moet u dat vervangen door beglazing met een maximale U-waarde van 1 W/m²K.
De keuze voor isolerende beglazing is geïnspireerd op de dubbelglasnorm. Die norm geldt al langer voor woningen om een minimale woonkwaliteit te garanderen en de energievraag terug te dringen.
Verwarming
Alle centrale opwekkers voor ruimteverwarming die ouder zijn dan 15 jaar moeten vervangen worden, tenzij u kunt aantonen dat de installatie aan de minimale installatie-eisen voor renovatie voldoet.
Als er een aardgasnet aanwezig is in de straat, mag een stookolieketel niet vervangen worden door een nieuwe stookolieketel.
Met deze maatregelen verbeteren we de efficiëntie en verminderen we de CO2-uitstoot van de verwarmingsinstallatie.
Koeling
```

### flemish-energy-decree-2010 p-699d0fa4901312a54e95c50f (context)

```text
De eigenaar, houder van een zakelijk recht of gebruiker van het gebouw of de niet-residentiële gebouweenheid houdt alle meetgegevens van nutsmeters, elektriciteitsmeters, gasmeters, warmtemeters en brandstofdebietmeters bij die nodig zijn om het energieprestatiecertificaat niet-residentiële gebouwen op te maken en stelt die gegevens en alle gegevens die nodig zijn voor de bepaling van de energiescore, ter beschikking van de energiedeskundige type D.
De meterstanden van nutsmeters, elektriciteitsmeters, gasmeters, warmtemeters en brandstofdebietmeters die nodig zijn om het hernieuwbare aandeel te bepalen, worden jaarlijks in een webapplicatie geregistreerd door de eigenaar, de houder van een zakelijk recht, de gebruiker of een energiedeskundige type D, aangesteld door de eigenaar, de houder van een zakelijk recht of gebruiker. De minister bepaalt op welke wijze de meterstanden opgenomen en geregistreerd moeten worden.
De minister kan nadere regels vaststellen over het gebruik van de meters in het kader van de opmaak van het energieprestatiecertificaat voor niet-residentiële gebouwen.
```

### flemish-energy-decree-2010 p-5c69255d59a4c361b4c4bcc3 (cited)

```text
Alle grote niet-residentiële eenheden beschikken continu over een geldig energieprestatiecertificaat voor niet-residentiële gebouwen en dit vanaf de hierna volgende data:
1° de publieke gebouwen en de gebouwen die geen publiek gebouw zijn maar worden gebruikt door de federale overheid, inclusief de parastatalen; de Vlaamse overheid, inclusief de intern en extern verzelfstandigde agentschappen; de provinciale overheden, inclusief de autonome provinciebedrijven en de extern verzelfstandigde agentschappen; de gemeentelijke overheden, inclusief de O.C.M.W.'s, autonome gemeentebedrijven, de extern verzelfstandigde agentschappen en verenigingen en vennootschappen voor maatschappelijk welzijn; de intergemeentelijke samenwerkingsverbanden; de politiezones; de hulpverleningszones en de overheidsbedrijven: 1 januari 2024;
2° de grote niet-residentiële eenheden ander dan vermeld in punt 1°, met een bruikbare vloeroppervlakte groter dan of gelijk aan 1000 m2: 1 januari 2025;
3° de grote niet-residentiële eenheden ander dan vermeld in punt 1°, met een bruikbare vloeroppervlakte kleiner dan 1000 m2: 1 januari 2026.
Aan de verplichting, vermeld in het eerste lid, wordt voldaan door de eigenaar, de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het niet-residentiële gebouw of de niet-residentiële gebouweenheid bestaat door respectievelijk de erfpachter of de opstalhouder van de niet-residentiële gebouwen en niet-residentiële gebouweenheden, vermeld in het eerste lid.
In afwijking van het eerste lid hoeven grote niet-residentiële eenheden die in hun geheel afgebroken worden niet te voldoen aan de verplichting, vermeld in het eerste lid, als cumulatief voldaan wordt aan de volgende voorwaarden:
1° voor de sloop van de grote niet-residentiële eenheid is een omgevingsvergunning verleend dat het aspect afbraak bevat conform in artikel 4.2.1, 1°, c) van de Vlaamse Codex Ruimtelijke Ordening;
2° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid meldt dat bij het VEKA uiterlijk één maand voor de verplichting, vermeld in het eerste lid, in werking treedt, of in voorkomend geval, één maand voordat het energieprestatiecertificaat vernieuwd moet worden;
3° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de grote niet-residentiële eenheid.
De melding, vermeld in het derde lid, 2°, bevat minstens en kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder. De minister kan nadere regels bepalen voor de vorm en de inhoud van de melding.
In afwijking van het eerste lid en met behoud van toepassing van het derde en vierde lid kan de eigenaar, de houder van een zakelijk recht of in voorkomend geval de erfpachter of de opstalhouder van een grote niet-residentiële eenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige grote niet-residentiële gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan verplichting, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-b8eba2b4a4bbfa5b893cef2d (context)

```text
§ 1. Een eigenaar die een opstalrecht of een erfpachtrecht op een niet-residentieel gebouw of op een niet-residentiële gebouweenheid vestigt of overdraagt, beschikt over een energieprestatiecertificaat niet-residentiële gebouwen.
Het energieprestatiecertificaat niet-residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de onderhandse akte, of indien er geen onderhandse akte is voor het verlijden van de authentieke akte.".
De eigenaar moet op eenvoudig verzoek van een kandidaat-opstalhouder of kandidaat-erfpachter hem een geldig energieprestatiecertificaat niet-residentiële gebouwen kunnen voorleggen. Bij de vestiging of de overdracht van het opstalrecht of de erfpacht op een niet-residentieel gebouw of op een niet-residentiële gebouweenheid draagt de eigenaar aan de opstalhouder of erfpachter een geldig energieprestatiecertificaat niet-residentiële gebouwen over.
```

### flemish-energy-decree-2010 p-0866e6ca03d8162001af2680 (context)

```text
De installaties in de nieuwbouw van industriële gebouwen waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 maart 2017, voldoen aan de eisen voor technische installaties vermeld in bijlage XII, die bij dit besluit is gevoegd.
De ontwerpvertrektemperatuur θsupply, design van warmteafgiftesystemen met water als warmtetransporterend fluïdum in de nieuwbouw van EPW- en EPN-eenheden waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023, bedraagt maximaal 45°C. De ontwerpvertrektemperatuur van het warmteafgiftesysteem θsupply, design wordt bepaald conform bijlage V en VI, die bij dit besluit zijn gevoegd.
Het installatierendement ηinst,heat van opwekkers op de eigen site voor centrale verwarming met water als warmtetransporterend fluïdum in nieuw op te richten EPW- en EPN-eenheden waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2025, bedraagt minimaal 130%. Het installatierendement ηinst,heat van opwekkers voor centrale ruimteverwarming met water als warmtetransporterend fluïdum wordt bepaald conform bijlage V en VI, die bij dit besluit zijn gevoegd.
```

### flemish-energy-decree-2010 p-250ccb99a9311fb47c8e0214 (cited)

```text
Elke grote niet-residentiële eenheid beschikt vanaf 1 januari 2030 altijd over een geldig energieprestatiecertificaat niet-residentiële gebouwen waaruit blijkt dat minimaal een label E behaald wordt.
In afwijking van het eerste lid voldoen grote niet-residentiële eenheden in publieke gebouwen en gebouwen die geen publiek gebouw zijn maar worden gebruikt door de federale overheid, inclusief de parastatalen; de Vlaamse overheid, inclusief de intern en extern verzelfstandigde agentschappen; de provinciale overheden, inclusief de autonome provinciebedrijven en de extern verzelfstandigde agentschappen; de gemeentelijke overheden, inclusief de OCMW's, de autonome gemeentebedrijven, extern verzelfstandigde agentschappen, en verenigingen en vennootschappen voor maatschappelijk welzijn; de intergemeentelijke samenwerkingsverbanden; de politiezones, de hulpverleningszones en de overheidsbedrijven; met uitzondering van gebouweenheden in gebouwen voor gemeenschapsonderwijs en gesubsidieerd onderwijs, al vanaf 1 januari 2028 aan deze verplichting.
Aan de verplichting, vermeld in het eerste lid, wordt voldaan door de eigenaar, of als er een erfpacht of opstalrecht op het niet-residentiële gebouw of de niet-residentiële gebouweenheid bestaat door respectievelijk de erfpachter of de opstalhouder van de niet-residentiële gebouwen en de niet-residentiële gebouweenheden, vermeld in het eerste lid.
In afwijking van het eerste lid hoeven grote niet-residentiële eenheden die in hun geheel afgebroken worden niet te voldoen aan de verplichting, vermeld in het eerste lid, als cumulatief voldaan wordt aan de volgende voorwaarden:
1° voor de sloop van de grote niet-residentiële eenheid is een omgevingsvergunning verleend dat het aspect afbraak bevat conform in artikel 4.2.1, 1°, c) van de Vlaamse Codex Ruimtelijke Ordening;
2° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid meldt dat bij het VEKA uiterlijk één maand voor de verplichting, vermeld in het eerste lid, in werking treedt, of in voorkomend geval, één maand voordat het energieprestatiecertificaat vernieuwd moet worden;
3° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de grote niet-residentiële eenheid.
De melding, vermeld in het vierde lid, 2°, bevat minstens en kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder. De minister kan nadere regels bepalen voor de vorm en de inhoud van de melding.
In afwijking van het eerste en tweede lid en met behoud van toepassing van het vierde en vijfde lid, is de eigenaar, de houder van een zakelijk recht of in voorkomend geval de erfpachter of de opstalhouder van een grote niet-residentiële eenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, tijdens de geldigheid van dit energieprestatiecertificaat vrijgesteld van de verplichtingen, vermeld in het eerste en tweede lid, op voorwaarde dat voldaan is aan de volgende eisen:
1° uit het energieprestatiecertificaat blijkt dat het gebouw of de gebouweenheid voldoet aan de E-peileis;
2° het energieprestatiecertificaat heeft betrekking op het volledige grote niet-residentiële gebouw of de gebouweenheid.
```

### flemish-energy-decree-2010 p-26c8c70646ccbcfd45e8f678 (context)

```text
Elk klein niet-residentieel gebouw of elke kleine niet-residentiële eenheid beschikt vanaf 1 januari 2030 altijd over een geldig energieprestatiecertificaat kleine niet-residentiële gebouwen waaruit blijkt dat, afhankelijk van het type bebouwing, het volgende minimale label behaald is:
2030 2035 2040
kleine niet-residentiële eenheid (kNR) in gebouw met meerdere eenheden of kNR in een gesloten bebouwing D C C
kNR in open of half open bebouwing E D C
In afwijking van het eerste lid kunnen kleine niet-residentiële eenheden er ook voor kiezen om vanaf 1 januari 2030 te voldoen aan de verplichting, vermeld in artikel 9.2.6/3, die wordt opgelegd aan grote niet-residentiële eenheden.
Aan de verplichting, vermeld in het eerste lid, wordt voldaan door de eigenaar of als er een erfpacht of opstalrecht op het kleine niet-residentiële gebouw of de kleine niet-residentiële gebouweenheid bestaat, door respectievelijk de erfpachter of de opstalhouder van de kleine niet-residentiële gebouwen en de kleine niet-residentiële gebouweenheden, vermeld in het eerste lid.
In afwijking van het eerste lid dienen kleine niet-residentiële eenheden die in hun geheel afgebroken worden, niet te voldoen aan de verplichting, vermeld in het eerste lid, als cumulatief voldaan wordt aan de volgende voorwaarden:
1° voor de sloop van de kleine niet-residentiële eenheid is een omgevingsvergunning verleend dat het aspect afbraak bevat conform artikel 4.2.1, 1°, c) van de Vlaamse Codex Ruimtelijke Ordening;
2° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de kleine niet-residentiële eenheid meldt dat bij het VEKA uiterlijk één maand voor de verplichting, vermeld in het eerste lid, in werking treedt, of in voorkomend geval, één maand voordat het energieprestatiecertificaat vernieuwd moet worden;
3° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de kleine niet-residentiële eenheid bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de kleine niet-residentiële eenheid.
De melding, vermeld in het vierde lid, 2°, bevat minstens een kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder. De minister kan nadere regels bepalen voor de vorm en de inhoud van de melding.
```

### flemish-energy-decree-2010 p-d9c53cbccebb173cf83853ed (context)

```text
Ter uitvoering van artikel 4.1.8/1, tweede lid, van het Energiedecreet van 8 mei 2009 kunnen de elektriciteitsdistributienetbeheerders de organisatorische ondersteuning bij de uitvoering van de energiebesparende investeringen die uit het energiezorgsysteem voortkomen, vermeld in artikel 6.4.1/7, 3°, c) van dit besluit, in de lezing voorafgaand aan de opheffing ervan bij het besluit van de Vlaamse Regering van 3 mei 2024, nog voortzetten tot uiterlijk 31 december 2027 op voorwaarde dat die activiteiten voor dat lokale bestuur in kwestie uiterlijk op 31 december 2024 al werden opgestart.
```

### flemish-energy-decree-2010 p-981f9de02d8dd171f9b4b6a6 (context)

```text
§5. In afwijking van paragraaf 1, paragraaf 2 en paragraaf 4, moet, voor een niet-residentieel gebouw of een niet-residentiële eenheid waarvoor op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is waaruit blijkt dat aan alle eisen, vermeld in paragraaf 1, eerste en tweede lid, paragraaf 2, en paragraaf 4, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt. Die eigenaar, opstalhouder of erfpachter van het niet-residentieel gebouw of de niet-residentiële eenheid in kwestie mag echter de in het energieprestatiecertificaat vermelde installaties of constructies alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.
```

### flemish-energy-decree-2010 p-bdb3ba48f2d6c801703815bc (cited)

```text
In afwijking van artikel 9.3.1 zijn niet-residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of de vestiging of overdracht van het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1.
In afwijking van artikel 9.3.1 is een niet-residentieel gebouw dat een beschermd monument is, deel uitmaakt van een stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen vermeld in artikel 9.3.1, §1 en §2.
In afwijking van artikel 9.3.1 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een niet-residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1.
In afwijking van artikel 9.3.1 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor niet-residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie.
De minister kan nadere regels vaststellen over de wijze waarop aangetoond wordt dat het niet-residentiële gebouw onder de uitzonderingen, vermeld in het eerste tot en met vierde lid valt.
```

### flemish-energy-decree-2010 p-63ce7e93b188b2bc53636011 (context)

```text
Residentiële gebouwen en residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus:
1° de authentieke akte wordt verleden vanaf 1 januari 2023: label D;
2° de authentieke akte wordt verleden vanaf 1 januari 2028:
a) label C in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
3° de authentieke akte wordt verleden vanaf 1 januari 2035:
a) label B in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
4° de authentieke akte wordt verleden vanaf 1 januari 2040:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label B in geval van een appartement;
5° de authentieke akte wordt verleden vanaf 1 januari 2045:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label A in geval van een appartement.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht samengevoegd wordt met een ander gebouw of andere gebouweenheid, behaalt het nieuw verkregen gebouw of gebouweenheid, met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen vermeld in dit artikel of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht opgesplitst wordt in meerdere gebouwen of gebouweenheden, behalen alle gebouwen of gebouweenheden met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen, vermeld in dit artikel, of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
Residentiële gebouwen en residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat residentiële gebouwen of een energieprestatiecertificaat bij de bouw dat slaat op het hele gebouw of gebouweenheid.
In afwijking van het tweede lid moet voor een residentieel gebouw of een residentiële eenheid waarvoor op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is met een label waardoor op dat moment reeds aan de verplichting, vermeld in het eerste lid, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt. Die eigenaar, opstalhouder of erfpachter van het residentieel gebouw of de residentiële eenheid in kwestie mag echter de in het energieprestatiecertificaat vermelde installaties of constructies alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.
```

## lk-c9cb0632-ec43-47af-bb9a-64318653bf61

- inputSha256: `12ba30d6dd8e69f9b158c4a9c4647920aaade2bec0c7380b0c22c827df131d87`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-c9cb0632-ec43-47af-bb9a-64318653bf61",
 "kind": "obligation",
 "title": "Mijn VerbouwPremie contractor information sheet (published 1 June 2026): a heat pump must be installed by a RESCERT-certified installer, or, if the contractor lacks the right certification, the installation must be validated by a RESCERT installer; eligible are, among others, ground-source heat pumps with an EU product label of A++ or better, air-to-water heat pumps of A+ or better, hybrid air-to-water heat pumps with a package label of at least 110 % seasonal efficiency, and air-to-air heat pumps without active cooling, or with active cooling only as the sole central heating of a fossil-free residential building",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "mvp-contractor-information-sheet",
   "sourceSha256": "96b5ee5d2631e49507f359486a979dae5e4012c301f4448eeb6d30e84c6ed9b0",
   "passageId": "p-17a9caa4c2727b2d91e48879",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de warmtepomp moet geïnstalleerd worden/zijn door een RESCERT-installateur. Beschikt u zelf niet over de juiste"
  },
  {
   "id": "e2",
   "sourceId": "mvp-contractor-information-sheet",
   "sourceSha256": "96b5ee5d2631e49507f359486a979dae5e4012c301f4448eeb6d30e84c6ed9b0",
   "passageId": "p-17a9caa4c2727b2d91e48879",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "certificatie, moet u de installatie laten valideren door een RESCERT-installateur."
  },
  {
   "id": "e3",
   "sourceId": "mvp-contractor-information-sheet",
   "sourceSha256": "96b5ee5d2631e49507f359486a979dae5e4012c301f4448eeb6d30e84c6ed9b0",
   "passageId": "p-17a9caa4c2727b2d91e48879",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "geothermische warmtepompen met een Europees productlabel A++ of beter"
  },
  {
   "id": "e4",
   "sourceId": "mvp-contractor-information-sheet",
   "sourceSha256": "96b5ee5d2631e49507f359486a979dae5e4012c301f4448eeb6d30e84c6ed9b0",
   "passageId": "p-17a9caa4c2727b2d91e48879",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "lucht-waterwarmtepompen met een Europees productlabel van A+ of beter"
  },
  {
   "id": "e5",
   "sourceId": "mvp-contractor-information-sheet",
   "sourceSha256": "96b5ee5d2631e49507f359486a979dae5e4012c301f4448eeb6d30e84c6ed9b0",
   "passageId": "p-17a9caa4c2727b2d91e48879",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "nieuwe lucht-waterwarmtepomp en nieuwe regeling) met een pakketlabel 110% ≤ Ns"
  },
  {
   "id": "e6",
   "sourceId": "mvp-contractor-information-sheet",
   "sourceSha256": "96b5ee5d2631e49507f359486a979dae5e4012c301f4448eeb6d30e84c6ed9b0",
   "passageId": "p-17a9caa4c2727b2d91e48879",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "lucht-luchtwarmtepompen zonder actieve koeling (aircofunctie) of waarvan de actieve koelfunctie"
  },
  {
   "id": "e7",
   "sourceId": "mvp-contractor-information-sheet",
   "sourceSha256": "96b5ee5d2631e49507f359486a979dae5e4012c301f4448eeb6d30e84c6ed9b0",
   "passageId": "p-17a9caa4c2727b2d91e48879",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "enige centrale verwarming voor het hele woongebouw en het woongebouw is fossielvrij"
  },
  {
   "id": "e8",
   "sourceId": "mvp-contractor-information-sheet",
   "sourceSha256": "96b5ee5d2631e49507f359486a979dae5e4012c301f4448eeb6d30e84c6ed9b0",
   "passageId": "p-5ab7db4e0789ee47e0ddde69",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Europees productlabel van het toestel (tenzij hybride lucht-waterwarmtepomp)"
  },
  {
   "id": "e9",
   "sourceId": "mvp-contractor-information-sheet",
   "sourceSha256": "96b5ee5d2631e49507f359486a979dae5e4012c301f4448eeb6d30e84c6ed9b0",
   "passageId": "p-5ab7db4e0789ee47e0ddde69",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "in geval van hybride lucht-waterwarmtepomp: Europees pakketlabel van het toestel. Bestaat er geen"
  },
  {
   "id": "e10",
   "sourceId": "mvp-contractor-information-sheet",
   "sourceSha256": "96b5ee5d2631e49507f359486a979dae5e4012c301f4448eeb6d30e84c6ed9b0",
   "passageId": "p-5ab7db4e0789ee47e0ddde69",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De aannemer die de werken uitvoert, vult het aannemersattest in. Het kan dus ook de onderaannemer zijn."
  },
  {
   "id": "e11",
   "sourceId": "mvp-guidance-heat-pump",
   "sourceSha256": "840fbfe8fcc41bf6598ee81beb3733b38d4657c00146e65073452fb38ede7f26",
   "passageId": "p-b03c2375566a5d3c82f5fb81",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor de lucht-waterwarmtepomp, de hybride lucht-waterwarmtepomp of de lucht-luchtwarmtepomp: lijst van gecertificeerde installateurs (RESCert) voor warmtepompen"
  },
  {
   "id": "e12",
   "sourceId": "mvp-guidance-heat-pump",
   "sourceSha256": "840fbfe8fcc41bf6598ee81beb3733b38d4657c00146e65073452fb38ede7f26",
   "passageId": "p-b03c2375566a5d3c82f5fb81",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor de geothermische warmtepomp: lijst van gecertificeerde installateurs voor ondiepe geothermische systemen"
  },
  {
   "id": "e13",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5deac2a72663e3285c32b6ec",
   "versionId": "1536406",
   "versionStart": "2026-01-08",
   "versionEnd": "",
   "quote": "Om de kwaliteit van aannemers en installateurs te garanderen wordt er op vrijwillige basis respectievelijk een certificaat van bekwaamheid ingevoerd voor de volgende categorieën van werken:"
  },
  {
   "id": "e14",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5deac2a72663e3285c32b6ec",
   "versionId": "1536406",
   "versionStart": "2026-01-08",
   "versionEnd": "",
   "quote": "6° de installatie van warmtepompen, met uitzondering van ondiepe geothermische systemen, als vermeld in 7°;"
  },
  {
   "id": "e15",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5deac2a72663e3285c32b6ec",
   "versionId": "1536406",
   "versionStart": "2026-01-08",
   "versionEnd": "",
   "quote": "7° de installatie van systemen voor de warmteterugwinning door ondiepe geothermische systemen"
  }
 ],
 "actor": {
  "text": "The contractor installing a heat pump for which the customer applies for Mijn VerbouwPremie.",
  "evidenceIds": [
   "e1",
   "e10"
  ]
 },
 "action": {
  "text": "Has the heat pump installed by a RESCERT-certified installer, or has the installation validated by one if the contractor itself lacks the certification, and fills in the contractor certificate.",
  "evidenceIds": [
   "e1",
   "e2",
   "e10"
  ]
 },
 "conditions": [
  {
   "text": "Product proof: the EU product label (or, for a hybrid air-to-water heat pump, the EU package label) of the appliance.",
   "evidenceIds": [
    "e8",
    "e9"
   ]
  },
  {
   "text": "The agency's heat pump page names the RESCert lists of certified installers for heat pumps and for shallow geothermal systems; the Energiebesluit sets voluntary certificates of competence for installing heat pumps (art. 8.5.1, § 1, 6°) and shallow geothermal heat recovery systems (7°).",
   "evidenceIds": [
    "e11",
    "e12",
    "e13",
    "e14",
    "e15"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "Minimum labels: ground-source A++; air-to-water A+; hybrid air-to-water package label 110 % ≤ ηs; air-to-air without active cooling (or with it only as the sole central heating of a fossil-free residential building).",
   "evidenceIds": [
    "e3",
    "e4",
    "e5",
    "e6",
    "e7"
   ]
  }
 ],
 "limitations": [
  "Source: Flemish 'Informatieblad aannemers' for Mijn VerbouwPremie (MVP) and Mijn VerbouwLening (MVL), quotes, invoices and certificates, marked 'gepubliceerd op 1-jun-26', as archived (SHA-256 96b5ee5d…ed9b0). It is agency guidance (INSTRUCTION), not law; the binding conditions are in the Energiebesluit of 19 November 2010 (archived as flemish-energy-decree-2010), the Besluit Vlaamse Codex Wonen van 2021 and the ministerial decrees, and the guidance itself points to the agency web pages for the most recent information. Whether the sheet is still current on 9 December 2026 was not verified.",
  "The binding requirements are in art. 2 of the ministerial decree of 25 February 2026 and its annex 1 (lk-5f137c2a, lk-496e5b3c), which phrase the validator requirement as a certificate of competence under art. 8.5.1, § 1, 6° or 7° of the Energiebesluit. Follow-up 10 December 2026: the heat pump guidance page (mvp-guidance-heat-pump) links RESCert to those two categories, but no archived legal text names RESCert. The sheet's labels are those of annex 1 for heat pumps up to 70 kW (up to 12 kW for air-to-air units); above those outputs the decree sets a minimum seasonal efficiency instead (lk-5f137c2a).",
  "Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."
 ]
}
```

### mvp-contractor-information-sheet p-24d9ab76b87a7c7c2a095898 (context)

```text
- plaatsen kerdidoeken
- plaatsen/vernieuwen kranen
- plaatsen/vervangen douchedeur
- handgrepen en verankerde douchezitjes
- afwerking van de muren (ook niet van de douche) en vloer (inc. vloer- en wandtegels)
- afbraakwerken oude badkamer
- plaatsing regenwaterinstallatie (ondergrondse put, pomp, leidingen)
- warmwaterboilers
instructies voor aannemers SNELSTARTKAART 8/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
- bubbelbaden, stoomdouches, badliften
- badkamermeubelen en –accessoires
- installatie/aankoop van waterverzachters
- septische putten
- verplaatsbare bovengrondse wateropvangsystemen (bv. regenton)
- epoxybehandeling van bestaande leidingen
- badkamerventilatie
- plaatsing van chape
```

### mvp-contractor-information-sheet p-17a9caa4c2727b2d91e48879 (cited)

```text
- bronwaterpomp incl eventuele diepteboringen
- alternatieve wateropvangsystemen in bovengrondse vaten met pompsysteem
- bij afvoeren is een behandeling met epoxy van bestaande leidingen en afvoeren niet voldoende
- gasleidingen
- IBA (Individuele Behandeling van Afvalwater)
Warmtepomp
KOMT IN AANMERKING
de warmtepomp moet geïnstalleerd worden/zijn door een RESCERT-installateur. Beschikt u zelf niet over de juiste
certificatie, moet u de installatie laten valideren door een RESCERT-installateur.
- werken nodig voor installatie en werking van toestel: warmtepomp + toebehoren, montage (incl. boringen),
thermostaten of regelaars
- warmtepomp mag actief koelen, behalve toestellen enkel of hoofdzakelijk bestemd voor airco
- lucht-luchtwarmtepompen zonder actieve koeling (aircofunctie) of waarvan de actieve koelfunctie
onomkeerbaar werd uitgeschakeld
- lucht-luchtwarmtepompen met actieve koeling (aircofunctie), maar enkel op voorwaarde dat het gaat om de
enige centrale verwarming voor het hele woongebouw en het woongebouw is fossielvrij
- geothermische warmtepompen met een Europees productlabel A++ of beter
- lucht-waterwarmtepompen met een Europees productlabel van A+ of beter
- hybride lucht-waterwarmtepompen (combinatie van (bestaande/nieuwe) gascondensatieketel samen met
nieuwe lucht-waterwarmtepomp en nieuwe regeling) met een pakketlabel 110% ≤ Ns
```

### mvp-contractor-information-sheet p-ff0e18942ace00ab83b606d5 (context)

```text
- lucht-luchtwarmtepompen met een Europees productlabel A+ of beter
KOMT NIET IN AANMERKING
- warmtepompen die niet voldoen aan de voorwaarde hierboven vermeld
- vervanging of plaatsing van aparte onderdelen van een warmtepomp
- voorbereidingswerken / kosten voor verwijderen van bestaande installatie5
- kosten voor de aankoop en plaatsing van het afgiftesysteem (bv. radiatoren en vloerverwarming) 5
- tweedehands warmtepomp
TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR
- merk en type, productlabel en/of minimale energie-efficiëntie voor verwarming, COP en thermisch vermogen
Warmtepompboiler
KOMT IN AANMERKING
Installatie die warmte uit de lucht haalt en afgeeft aan sanitair warm water (niet voor ruimteverwarming),
- bestaande uit een opslagvat of boiler, zonnecollectoren, een naverwarmingstoestel en leidingen
- met een Europees productlabel van A+ of beter
- en dat beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan
thermische opslag te doen.
Afgiftesystemen
Voorbereidende werken nodig voor de installatie van de warmtepomp
KOMT NIET IN AANMERKING
- vervanging of plaatsing van aparte onderdelen van een warmtepompboiler
```

### mvp-contractor-information-sheet p-dac76564cedcc262e0f06524 (context)

```text
ventilatie-eisen zal voldoen, door een aparte offerte voor het ventilatiesysteem.
Het bewijs dat bestaande (en behouden) ventilatieroosters aan de minimumeisen voldoen is ook de
verantwoordelijkheid van de aanvrager.
Voor meer informatie over de ventilatie-eisen bij plaatsing ramen en deuren:
▪ https://www.vlaanderen.be/premies-voor-renovatie/mijn-verbouwpremie/mijn-verbouwpremie-voor-
ramen-en-deuren/ventilatievoorwaarden-mijn-verbouwpremie
▪ https://www.vlaanderen.be/epb-pedia/epb-plichtig-toepassing-en-eisen/epb-eisen/ventilatie-eisen
Elektriciteit en sanitair
• indien van toepassing: bewijs dat de elektrische installatie AREI-conform is via een geldig keuringsattest3
o dat van toepassing is op de woning waarvoor de aanvraag MVP gebeurt,
o dat dateert van na de elektriciteitswerken en van voor de aanvraagdatum MVP,
o dat aangeeft dat de elektrische installatie conform het AREI is
o uitgeschreven is door een erkend keuringsorgaan
Warmtepompboiler
• aannemersattest i.v.m. de warmtepompboiler3:
https://assets.vlaanderen.be/image/upload/v1772528163/Attest_warmtepompboiler_bn4bu8.pdf
• Europees productlabel van het toestel (indien reeds gekend ook voor aanvraag MVL)
Warmtepomp
• aannemersattest i.v.m. de warmtepomp3:
o in een woongebouw: https://assets.vlaanderen.be/image/upload/v1772529604/repositories-
```

### mvp-contractor-information-sheet p-5ab7db4e0789ee47e0ddde69 (cited)

```text
prd/Attest_warmtepomp_woongebouw_08_2025_k4xzwg.pdf
o in een niet-woongebouw (voor aanvragen MVP t/m 28/02/2026):
https://assets.vlaanderen.be/image/upload/v1757931612/repositories-prd/Attest_warmtepomp_niet-
woongebouw_08_2025_cedt2k.pdf
• Europees productlabel van het toestel (tenzij hybride lucht-waterwarmtepomp) (indiens reeds gekend ook voor
aanvraag MVL)
• in geval van hybride lucht-waterwarmtepomp: Europees pakketlabel van het toestel. Bestaat er geen
pakketlabel van de combinatie gascondensatieketel+luchtwaterwarmtepomp in kwestie, dan kunt u als aannemer
instructies voor aannemers SNELSTARTKAART 3/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
aan de fabrikant vragen er een op te maken (bv. via de website https://tool.label-pack-a-
plus.eu/packagelabel/spaceheater/calculateprefheatpump)
• indien van toepassing: productfiche en eventueel aankoopfactuur van de uitschakelingsoptie, als bewijs dat de
warmtepomp niet (meer) actief kan koelen (geen airconditioning)
• indien van toepassing -en de verantwoordelijkheid van uw klant: bewijs dat de warmtepomp de enige centrale
verwarming is, als bewijs dat het toestel actief mag koelen (wel airconditioning)
Aandachtspunten
• De aannemer die de werken uitvoert, vult het aannemersattest in. Het kan dus ook de onderaannemer zijn.
```

### mvp-contractor-information-sheet p-80f5a5893488f50f5bd450a2 (context)

```text
• U mag het aannemersattest digitaal of op papier invullen. Gebruik hoofdletters als u het formulier niet digitaal
invult. Als u een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in.
• U bent als aannemer verplicht het aannemersattest te ondertekenen of af te stempelen, anders is het niet geldig.
• Het invullen van deze attesten en het opstellen van correcte en voldoende gedetailleerde offertes en facturen
behoort tot de normale, professionele dienstverlening van aannemers naar hun klanten toe. Het getuigt van een
goede praktijk dat deze activiteiten in de kosten inbegrepen zijn.
U vindt de aannemersattesten ook terug op de website van Mijn VerbouwPremie:
https://www.vlaanderen.be/premies-voor-renovatie/mijn-verbouwpremie/attesten-voor-de-aannemer.
instructies voor aannemers SNELSTARTKAART 4/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
BIJLAGE
Hierna vindt u voor elke categorie van werken een (niet exhaustief) overzicht van de deelwerken die wel en niet in
aanmerking komen voor MVL/MVP. Voor elke categorie van werken vermeldt u best de technische details (energetische
waarden, labels…) op de offertes en facturen. Welke details dat precies zijn, staat ook vermeld in de onderstaande tabel.
Dak
KOMT IN AANMERKING
enkel werken aan het dak van (in)direct verwarmde ruimtes
isolatiewerken:
```

### mvp-guidance-heat-pump p-a368c615cde2faa6a35632cf (context)

```text
Gebouwen waarvoor u een premie kunt krijgen
Het gebouw moet aan een van deze voorwaarden voldoen:
Het gebouw was vóór 1 januari 2014 aangesloten op het elektriciteitsdistributienet.
De omgevingsvergunning voor stedenbouwkundige handelingen werd meer dan 5 jaar vóór de datum van de eindfactuur verleend. Het gebouw moet ook voldoen aan de geldende EPB-eisen en de EPB-aangifte moet op tijd zijn ingediend. Is de EPB-aangifte niet tijdig ingediend, dan mag de administratieve geldboete voor het niet naleven van de EPB-eisen niet meer dan 250 euro bedragen. Daarnaast moet:
het gebouw voldoen aan de EPB-eisen die erop van toepassing zijn;
de EPB-aangifte tijdig zijn ingediend. Is dat niet gebeurd, dan moet de administratieve geldboete voor het niet naleven van de EPB-eisen minder dan 250 euro bedragen.
Niet-woongebouwen komen voor aanvragen vanaf 1 maart 2026 niet meer in aanmerking voor Mijn VerbouwPremie.
```

### mvp-guidance-heat-pump p-b03c2375566a5d3c82f5fb81 (cited)

```text
Voorwaarden
Algemene voorwaarden
De werken waarvoor u de premie aanvraagt zijn volledig uitgevoerd en u heeft hiervan een eindfactuur.
U kunt voor dezelfde woning maar één keer om de 10 jaar een premie voor een warmtepomp krijgen. Premies die u eerder van Fluvius kreeg, tellen ook mee.
De termijn van 10 jaar geldt voor dezelfde aanvrager en dezelfde woning. Dat betekent:
Heeft de woning een nieuwe eigenaar of investeerder? Dan kan die een premie aanvragen, ook als de termijn van 10 jaar nog niet voorbij is.
Wilt u als eigenaar of investeerder een warmtepomp plaatsen in een andere woning of een ander gebouw? Dan kunt u daarvoor ook binnen die termijn een premie aanvragen.
De warmtepomp staat in voor ruimteverwarming, eventueel in combinatie met productie van sanitair warm water en zwembadverwarming.
De lucht-waterwarmtepomp is de enige centrale verwarming (open definitie) voor het gebouw (open definitie) .
Een lucht-luchtwarmtepomp die actief kan koelen, komt enkel in aanmerking voor een premie
als die de enige centrale verwarming (open definitie) is voor het woongebouw
en als het woongebouw op de datum van de premieaanvraag volledig fossielvrij (open definitie) is.
Zijn deze voorwaarden niet voldaan? Dan moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn.
U laat de plaatsing uitvoeren door een aannemer. Eventueel kunt u bepaalde werken zelf uitvoeren onder begeleiding van een aannemer die voor de uiteindelijke plaatsing instaat.
De installatie of de validatie van de installatie van de warmtepomp moet gebeuren door een Rescert-installateur (open definitie) die minstens over één van onderstaande certificaten beschikt:
voor de lucht-waterwarmtepomp, de hybride lucht-waterwarmtepomp of de lucht-luchtwarmtepomp: lijst van gecertificeerde installateurs (RESCert) voor warmtepompen
voor de geothermische warmtepomp: lijst van gecertificeerde installateurs voor ondiepe geothermische systemen of lijst van gecertificeerde installateurs (RESCert) voor warmtepompen.
Voorwaarde energie-efficiëntie
De warmteafgiftetemperatuur van het systeem bedraagt maximaal 55°C.
Voor de energie-efficiëntie bij warmtepompen in woningen en appartementen kijken we naar het productlabel of het pakketlabel.
```

### mvp-guidance-heat-pump p-fcebdeac8779e3b4ee6eb8d4 (context)

```text
Een geothermische warmtepomp, lucht-luchtwarmtepomp en lucht-waterwarmtepomp hebben een productlabel. Ze hebben maar 1 opwekker voor warmte, maar kunnen wel 2 verschillende functies hebben (ruimteverwarming en sanitair warm water). Zo’n productlabel bestaat uit een etiket (met kleurenbalkjes en een letter) en een productkaart (met meer detailinfo). Het etiket volstaat hier om de energie-efficiëntie aan te tonen.
een geothermische warmtepomp moet een Europees productlabel (open definitie) A++ of beter hebben voor verwarming
een lucht-luchtwarmtepomp moet een Europees productlabel A+ of beter hebben voor verwarming. Een lucht-luchtwarmtepomp waarvoor geen Europees productlabel voor de combinatie van de binnen- en buitenunit beschikbaar is, moet voldoen aan de minimale energie-efficiëntie eisen voor niet-woongebouwen voor verwarming
een lucht-waterwarmtepomp moet een Europees productlabel A+ of beter hebben voor verwarming
Een hybride lucht-waterwarmtepomp werkt samen met een gascondensatieketel en heeft een pakketlabel. Hier zijn dus twee verschillende opwerkkers voor warmte. Het pakketlabel geldt dus voor de combinatie van de gascondensatieketel en de lucht-waterwarmtepomp. Het pakketlabel bestaat ook uit een etiket (met kleurenbalkjes) en een productkaart met meer informatie. Bij een hybride warmtepomp volstaat het etiket niet, maar is ook de productkaart nodig. Het etiket geeft onvoldoende informatie, omdat dit enkel het label en niet de seizoensgebonden energie-efficiëntie vermeldt. U vindt een voorbeeld van een pakketlabel en productkaart op de pagina ‘Pakketlabel voor verwarmings- en warmwatertoestellen’
een hybride lucht-waterwarmtepomp moet een pakketlabel (open definitie) hebben met een minimale seizoensgebonden energie-efficiëntie ( Ns (open definitie) ) van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem voor sanitair warm water mag niet worden meegerekend. U voegt de productkaart van het pakketlabel van de hybride warmtepomp aan de premieaanvraag toe.
De energie-efficiëntie bij warmtepompen in niet-woongebouwen:
de warmtepomp moet voldoen aan de minimale seizoensgebonden energie-efficiëntie (Ns) zoals hieronder vermeld. De seizoensgebonden energie-efficiëntie wordt berekend als COP (open definitie) /2,5, waarbij COP (open definitie) de prestatiecoëfficiënt is.
Minimum-eis voor verwarming
bij warmtepomp
met vermogen ≤ 12 kW (open definitie) bij warmtepomp
met >12 kW (open definitie) en ≤ 70 kW (open definitie) bij warmtepomp
met > 70 kW (open definitie)
Geothermisch 150% ≤ Ns 150% ≤ Ns 150% ≤ Ns
Lucht-lucht
160% ≤ Ns
137% ≤ Ns
137% ≤ Ns
Lucht-water
123% ≤ Ns 123% ≤ Ns 123% ≤ Ns
```

### flemish-energy-decree-2010 p-53cc2d1c60b9a94265eddfb6 (context)

```text
§6. Voor de controle op de voorwaarden tot deelname aan het centraal examen en de erkenningsvoorwaarden voor energiedeskundigen worden de volgende categorieën van persoonsgegevens verwerkt in de energieprestatiecertificatendatabank:
1° de identificatiegegevens van de energiedeskundige;
2° de datum van betaling van de retributie voor deelname aan het centraal examen;
3° de inschrijvingsdatum voor het centraal examen;
4° de datum van het examenresultaat;
5° het examenresultaat.
Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, van de gegevens die opgenomen worden in de Energieprestatiecertificatendatabank.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden passende technische en organisatorische maatregelen gehandhaafd zodat de verwerking voldoet aan de vereisten van de algemene verordening gegevensbescherming en de bescherming van de rechten van de betrokkenen wordt gewaarborgd. Daarbij worden de passende technische en organisatorische maatregelen genomen om een overeenkomstig het risico afgestemd beveiligingsniveau te waarborgen conform artikel 32 van de algemene verordening gegevensbescherming.
Voor de verwerkingen van de persoonsgegevens van de betrokkenen worden de gepaste technische en organisatorische maatregelen tegen onbevoegde of onrechtmatige verwerking genomen en wordt op regelmatige basis de geschiktheid van die veiligheidsmaatregelen geëvalueerd en waar nodig aangepast.
Het VEKA neemt passende maatregelen opdat de betrokkenen overeenkomstig artikel 12 van de algemene verordening gegevensbescherming in een beknopte, transparante, begrijpelijke en gemakkelijk toegankelijke vorm en in duidelijke en eenvoudige taal toegang heeft tot de noodzakelijke informatie en communicatie in verband met de verwerking van zijn persoonsgegevens.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden alle redelijke maatregelen genomen om ervoor te zorgen dat de persoonsgegevens juist zijn en indien nodig geactualiseerd worden. Onjuiste persoonsgegevens worden onmiddellijk gewist of verbeterd.
De betrokkenen bij de verwerking van de persoonsgegevens in het kader van het centraal examen zijn de energiedeskundigen.
Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, geldt een bewaartermijn van vijf jaar na het einde van de erkenning als energiedeskundige.
```

### flemish-energy-decree-2010 p-5deac2a72663e3285c32b6ec (cited)

```text
§1. Om de kwaliteit van aannemers en installateurs te garanderen wordt er op vrijwillige basis respectievelijk een certificaat van bekwaamheid ingevoerd voor de volgende categorieën van werken:
1° de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen;
1°/1 de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen en met inbegrip van de opslag van energie, waaronder de opslag in thuisbatterijen, en oplaadpunten die vraagsturing mogelijk maken;
2° de installatie van thermische zonne-energiesystemen voor de productie van sanitair warm water, inclusief de integratie in en op dakbedekkingen;
3° de installatie van thermische zonne-energiesystemen voor de gecombineerde productie van sanitair warm water en verwarming, inclusief de integratie in en op dakbedekkingen;
4° de installatie van een biomassakachel voor gedecentraliseerde verwarming;
5° de installatie van een biomassaketel voor de productie van sanitair warm water of verwarming;
6° de installatie van warmtepompen, met uitzondering van ondiepe geothermische systemen, als vermeld in 7°;
7° de installatie van systemen voor de warmteterugwinning door ondiepe geothermische systemen op voorwaarde dat boringen zoals vermeld in artikel 6, 7°, van het VLAREL worden uitgevoerd door een erkend boorbedrijf;
8° de plaatsing van binnenmuurisolatie.
```

### flemish-energy-decree-2010 p-51982e1c55cac822aa1c2207 (context)

```text
§ 2. Het certificaat van bekwaamheid, vermeld in paragraaf 1, mogen alleen worden uitgereikt door een organisatie die daartoe door de minister is gemachtigd.
De certificaten die overeenkomstig de criteria van de richtlijn (EU) 2018/2001 werden uitgevaardigd door een door een ander gewest of een andere Europese lidstaat daarvoor gemachtigde instantie, zijn gelijkwaardig aan een certificaat van bekwaamheid dat werd afgeleverd door de instantie, vermeld in het eerste lid.
```

