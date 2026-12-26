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
  "seconds": 12.0,
  "detail": "run by the remote factory executor at bd9c6cbda859ee4ecb764148af068e4b39305cd0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.3,
  "detail": "run by the remote factory executor at bd9c6cbda859ee4ecb764148af068e4b39305cd0"
 }
]
```

## lk-4cd55bfa-a31b-4b13-970f-27fb326eea82

- inputSha256: `a7ce46825629310093070ea00386d82f6abdedbbdf7eecf1fec202d2f906bf00`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-66e9b21b2aecce1ee3e7ffb4 (context), eu-machinery-regulation-2023-1230/p-f35c1dd7ba5047ff85262872 (cited), eu-machinery-regulation-2023-1230/p-3d5eb110efd7488dd3ad4f43 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4cd55bfa-a31b-4b13-970f-27fb326eea82","kind":"obligation","title":"Regulation: person-lifting hold-to-run controls and exceptions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f35c1dd7ba5047ff85262872","quote":"De bedieningsorganen voor de in de eerste alinea bedoelde bewegingen moeten van het “hold-to-run”-type (waarbij de bediening moet worden aangehouden) zijn, behalve indien de drager volledig omsloten is. Indien er geen risico bestaat dat personen of voorwerpen op de drager botsen of vallen en er geen andere risico’s verbonden zijn het laten stijgen en dalen van de drager, mogen bedieningsorganen die bewegingen met automatische stilstand op van tevoren ingestelde posities mogelijk maken, worden gebruikt in plaats van bedieningsorganen van het “hold-to-run”-type."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Use hold-to-run controls for the movements referred to in the preceding provision, except when the carrier is fully enclosed; preset automatic stop controls may replace hold-to-run where the specified collision, falling and other movement risks are absent.","evidenceIds":["e1"]},"conditions":[{"text":"Movements referred to in preceding provision.","evidenceIds":["e1"]}],"exceptions":[{"text":"Fully enclosed carrier; preset automatic stops permitted where specified collision, falling and other raising/lowering risks are absent.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-4d9d4db1-ef4c-4129-897e-dc39028e66d6

- inputSha256: `5bf70483f6100fcd2e4f808394cf55dd5f20c94dcf56988cc3810b0a9ddbf9f5`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (context), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (cited), eu-machinery-regulation-2023-1230/p-472c57b10992a9fb2c851595 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4d9d4db1-ef4c-4129-897e-dc39028e66d6","kind":"obligation","title":"Foreseeable misuse in machinery design and instructions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-d6a1a4ba6c326a940f10c3fb","quote":"Bij ontwerp en bouw van een machine of een verwant product en bij het opstellen van de gebruiksaanwijzing moet de fabrikant niet alleen het beoogde gebruik van de machine of het verwante product maar ook elk redelijkerwijs voorzienbare verkeerd gebruik voor ogen houden. De machine of het verwante product moet zodanig ontworpen en gebouwd zijn dat abnormaal gebruik, indien dat een risico zou inhouden, wordt voorkomen. In voorkomend geval moet de gebruiksaanwijzing de aandacht van de gebruiker vestigen op manieren waarop de machine of het verwante product niet mag worden gebruikt, maar waarvan de praktijk heeft uitgewezen dat dit wel gebeurt."}],"actor":{"text":"Manufacturer of machinery or related product","evidenceIds":["e1"]},"action":{"text":"Consider intended use and reasonably foreseeable misuse in design, construction and instructions; prevent hazardous abnormal use and where applicable warn about known prohibited uses.","evidenceIds":["e1"]},"conditions":[{"text":"Abnormal use would involve a risk; warnings in instructions where applicable for prohibited use known to occur in practice.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-5176bc70-3b01-4696-9d8e-68c44f03f09b

- inputSha256: `0697f3f05cda6f3aa36eec6c36878730891550f82b85aa0ccac84cfe543ab9ff`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-e0e7c4d43016511e1fcd5b60 (context), eu-machinery-regulation-2023-1230/p-f1cf743e40b136bc2d0e9af5 (cited), eu-machinery-regulation-2023-1230/p-fc53959bd4cf97f1a57c02f1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5176bc70-3b01-4696-9d8e-68c44f03f09b","kind":"obligation","title":"Start prevention when people occupy danger zones","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f1cf743e40b136bc2d0e9af5","quote":"De bediener moet zich er vanaf iedere bedieningspost van kunnen vergewissen dat er zich geen personen in de gevarenzones bevinden of het bedieningssysteem moet zodanig zijn ontworpen en uitgevoerd dat het inschakelen van de machine wordt verhinderd zolang er zich iemand in de gevarenzone bevindt."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f1cf743e40b136bc2d0e9af5","quote":"Wanneer geen van deze mogelijkheden kan worden toegepast, moet vóór het inschakelen van de machine of het verwante product een geluids- en/of lichtsignaal worden gegeven. Blootgestelde personen moeten voldoende tijd hebben om de gevarenzone te verlaten of het inschakelen van de machine te verhinderen."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Ensure operator can verify absence of persons from every control station or inhibit starting while anyone occupies the danger zone.","evidenceIds":["e1"]},"exceptions":[{"text":"Where neither possibility can be applied, an acoustic and/or visual warning signal must be given before the machinery starts, and exposed persons must have time to leave the danger zone or prevent the start.","evidenceIds":["e2"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-51813370-81f7-431c-b6bf-6bef264ac542

- inputSha256: `00e69226787d7d4dcfc4aceb20dfca2bbc4a97a61e6b37c04087dd16b451bb1d`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-9f2afd28412b0dcad3c3f6d7 (context), eu-machinery-regulation-2023-1230/p-77bddf82d72443804e719841 (cited), eu-machinery-regulation-2023-1230/p-addd611650199f295220ac63 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-51813370-81f7-431c-b6bf-6bef264ac542","kind":"obligation","title":"Regulation: partly completed machinery accident and blockage procedures","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-77bddf82d72443804e719841","quote":"de te volgen werkwijze bij ongevallen of storingen; indien het optreden van een blokkering waarschijnlijk is, de werkwijze om de blokkering van de uitrusting zonder risico te verhelpen;"}],"actor":{"text":"Manufacturer preparing assembly instructions for partly completed machinery","evidenceIds":["e1"]},"action":{"text":"Include procedure for accidents or malfunctions and safe unblocking procedure if blockage is likely.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-536c8ea0-e209-48dc-a9a7-36c0670a69e8

- inputSha256: `3dd35fa39caf9cda4086de7af52550c1fb3134a609f5e74f55f83693962fb654`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-39e0b7597e182e4ff0923847 (context), eu-machinery-regulation-2023-1230/p-9e139bcc71681255357b6a11 (cited), eu-machinery-regulation-2023-1230/p-408fbc5a955f22c12f08ff08 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-536c8ea0-e209-48dc-a9a7-36c0670a69e8","kind":"obligation","title":"Machinery identification of installed safety software","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-9e139bcc71681255357b6a11","quote":"De machine of het verwante product moet de in zich geïnstalleerde software die nodig is om veilig te functioneren identificeren en deze informatie te allen tijde in een gemakkelijk toegankelijke vorm kunnen verstrekken."}],"actor":{"text":"Manufacturer of machinery or related products","evidenceIds":["e1"]},"action":{"text":"Ensure machinery identifies installed software necessary for safe functioning and can provide that information at any time in an easily accessible form.","evidenceIds":["e1"]},"conditions":[{"text":"Installed software necessary for safe functioning.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-5413babe-1e81-4ad0-9af0-4019df0370a6

- inputSha256: `f800fddbca0754f56a957e9e3e0108121d3294bf81f7c262525c51ce2999233c`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-8c2baed394c540d0c3698fd5 (cited), eu-machinery-regulation-2023-1230/p-c94b12455d63895e3c5dcb9d (cited), eu-machinery-regulation-2023-1230/p-dc53fb9d1039870063b36657 (context), eu-machinery-regulation-2023-1230/p-fc53959bd4cf97f1a57c02f1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5413babe-1e81-4ad0-9af0-4019df0370a6","kind":"obligation","title":"Regulation: selected special operating mode sensor safeguards","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-c94b12455d63895e3c5dcb9d","quote":"de werking van gevaarlijke functies door gewilde of ongewilde invloed op de sensoren van de machines of de verwante producten onmogelijk maken."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8c2baed394c540d0c3698fd5","quote":"Indien machines of verwante producten voor bepaalde handelingen moeten kunnen functioneren met een verplaatste of verwijderde afscherming en/of een uitgeschakelde beveiligingsinrichting, moet de functiekeuzeschakelaar voor de bedienings- of bedrijfsmodus tegelijkertijd:"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-c94b12455d63895e3c5dcb9d","quote":"Indien niet gelijktijdig aan deze vier voorwaarden kan worden voldaan, moet de functiekeuzeschakelaar andere beschermingsmaatregelen in werking stellen die ontworpen en gebouwd zijn om een veilige werkruimte te waarborgen."}],"actor":{"text":"Manufacturer designing controls for the special operating mode addressed by the provision","evidenceIds":["e1"]},"action":{"text":"Prevent operation of dangerous functions through deliberate or unintended influence on sensors in that mode.","evidenceIds":["e1"]},"conditions":[{"text":"The mode applies where the machinery must be able to operate for certain operations with a guard displaced or removed and/or a protective device disabled; the control or operating mode selector must then meet this requirement together with the other listed conditions.","evidenceIds":["e2"]}],"exceptions":[{"text":"If the four conditions cannot be met simultaneously, the mode selector must activate other protective measures designed and constructed to ensure a safe intervention zone.","evidenceIds":["e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-579a8425-cf65-45a3-b7e8-59a6c468ee0f

- inputSha256: `b17d2b2d79969d32dd47cb46f571a8eaabf48d60fad86aa48666f593e699ad69`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-2e08b0506fe2aa93d2aeaca6 (context), eu-machinery-regulation-2023-1230/p-14bf2a541758b9d75ddae6c6 (cited), eu-machinery-regulation-2023-1230/p-470c156abe3e23768e77bd1b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-579a8425-cf65-45a3-b7e8-59a6c468ee0f","kind":"obligation","title":"EU declaration of incorporation sole responsibility","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-14bf2a541758b9d75ddae6c6","quote":"Deze inbouwverklaring wordt op geheel eigen verantwoording van de fabrikant verstrekt."}],"actor":{"text":"Manufacturer issuing EU declaration of incorporation","evidenceIds":["e1"]},"action":{"text":"Issue the declaration on the manufacturer's sole responsibility.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-587388c7-555c-4c0a-a085-81b64aae36ad

- inputSha256: `ec1a86637db76ad7e1f07e0f55abf5c4266e271cb0d67f3a854fd80edb467126`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-2447fa01fa269b432e343afd (context), eu-machinery-regulation-2023-1230/p-43e3ec30a5b3d1ae82176111 (cited), eu-machinery-regulation-2023-1230/p-c95e66708ef7f6d4b682fb15 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-587388c7-555c-4c0a-a085-81b64aae36ad","kind":"obligation","title":"Interlocked movable guard component failure safety","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-43e3ec30a5b3d1ae82176111","quote":"Beweegbare afschermingen met vergrendeling moeten zodanig worden ontworpen dat het ontbreken van of een defect aan een van de onderdelen het in werking stellen van de gevaarlijke functies van de machine of het verwante product verhindert of deze functies tot stilstand brengt."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Prevent starting dangerous functions or stop them when a component of an interlocked movable guard is absent or defective.","evidenceIds":["e1"]},"conditions":[{"text":"Missing or defective component of interlocked movable guard.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e

- inputSha256: `8f6a82a4869a81c8e939cc80010cfe6f12066e6f7d82afd3218c3149b3585ebd`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-c3866b07ceaa4a20d95d95b5 (cited), eu-machinery-regulation-2023-1230/p-554cb1fd2c55719410786eea (context)

```json
{"schemaVersion":"1.1.0","id":"lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e","kind":"reference","title":"Annex I category of specified cold-metal presses","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-c3866b07ceaa4a20d95d95b5","quote":"Persen, met inbegrip van buigmachines, voor koude metaalbewerking, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd en de beweegbare werktuigen een slaglengte kunnen hebben van meer dan 6 mm en een snelheid van meer dan 30 mm/s."}],"actor":{"text":"Manufacturer assessing Annex I category","evidenceIds":["e1"]},"action":{"text":"Identify the listed cold-metal presses including bending machines with manual feeding or removal and moving tool travel greater than 6 mm and speed greater than 30 mm/s.","evidenceIds":["e1"]},"limitations":["Navigational or source-context reference only; not a standalone executable legal obligation. Check the operative text and applicable version.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-648e6c18-cd36-41a3-8db7-633a3663591a

- inputSha256: `6366ae6975c19b1d90ecf33bf53b113e72af0c00635ed628f4e4fd3b8b86e60b`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-39e0b7597e182e4ff0923847 (context), eu-machinery-regulation-2023-1230/p-9e139bcc71681255357b6a11 (cited), eu-machinery-regulation-2023-1230/p-408fbc5a955f22c12f08ff08 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-648e6c18-cd36-41a3-8db7-633a3663591a","kind":"obligation","title":"Machinery software intervention and change evidence","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-9e139bcc71681255357b6a11","quote":"De machine of het verwante product moet bewijzen van al dan niet rechtmatige ingrepen in en wijzigingen van de in de machine of het verwante product of een configuratie ervan geïnstalleerde software verzamelen."}],"actor":{"text":"Manufacturer of machinery or related products","evidenceIds":["e1"]},"action":{"text":"Ensure machinery collects evidence of legitimate or illegitimate interventions in and changes to installed software or its configuration.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-regulation-2023-1230 p-66e9b21b2aecce1ee3e7ffb4 (context by lk-4cd55bfa-a31b-4b13-970f-27fb326eea82)

```text
indien nodig, een testverslag met details betreffende de statische en dynamische tests die door of voor de fabrikant zijn verricht;
e)
voor hijs- of hefmachines of verwante producten die niet in de lokalen van de fabrikant gebruiksklaar worden gemonteerd, de nodige instructies voor het nemen van de in punt 4.1.3 bedoelde maatregelen vóór de eerste inbedrijfstelling ervan.
5. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN VOOR MACHINES EN VERWANTE PRODUCTEN DIE BESTEMD ZIJN VOOR GEBRUIK BIJ ONDERGRONDSE WERKZAAMHEDEN
Machines en verwante producten bestemd om bij ondergrondse werkzaamheden te worden gebruikt, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
5.1. Risico door onvoldoende stabiliteit
Wandelondersteuningen moeten zodanig zijn ontworpen en gebouwd dat bij verplaatsing ervan een goede oriëntatie mogelijk is en dat zij niet kantelen voor en tijdens het onder druk brengen en na het wegnemen van de druk. Zij moeten zijn voorzien van verankeringen voor de kopplaten van de afzonderlijke hydraulische steunbalken.
5.2. Doortocht
Wandelondersteuningen moeten personen een ongehinderde doortocht bieden.
5.3. Bedieningsorganen
De bedieningsorganen voor het versnellen en afremmen van op rails rijdende machines moeten met de hand worden bediend. Vrijgavevoorzieningen mogen echter met voetbediening zijn uitgevoerd.
De bedieningsorganen van wandelondersteuningen moeten zodanig zijn ontworpen en aangebracht dat de bedieners tijdens het schiften beschut zijn door een ter plaatse aanwezige stut. De bedieningsorganen moeten beschermd zijn tegen iedere ongewilde inschakeling.
5.4. Stoppen
Machines op rails met eigen aandrijving die bestemd zijn voor ondergrondse werkzaamheden, moeten zijn uitgerust met een vrijgavevoorziening die ingrijpt op het circuit dat de beweging van de machine bepaalt, zodat de verplaatsing wordt stopgezet wanneer de bediener de verplaatsing niet langer beheerst.
5.5. Brand
Het vereiste van punt 3.5.2, punt b), is verplicht voor machines en verwante producten die sterk ontvlambare delen bevatten.
Het remsysteem van machines en verwante producten die bestemd zijn om bij ondergrondse werkzaamheden te worden gebruikt, moet zodanig zijn ontworpen en geconstrueerd dat het geen vonken of brand kan veroorzaken.
Machines en verwante producten met een verbrandingsmotor die bestemd zijn om bij ondergrondse werkzaamheden te worden gebruikt, mogen uitsluitend zijn uitgerust met een motor waarbij een brandstof met lage dampspanning wordt gebruikt en waarbij elektrische vonken uitgesloten zijn.
5.6. Uitstoot van gassen
De uitstoot van uitlaatgassen van verbrandingsmotoren mag niet naar boven worden afgevoerd.
```

### eu-machinery-regulation-2023-1230 p-f35c1dd7ba5047ff85262872 (cited by lk-4cd55bfa-a31b-4b13-970f-27fb326eea82)

```text
6. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN VOOR MACHINES EN VERWANTE PRODUCTEN WAARAAN SPECIFIEKE RISICO’S IN VERBAND MET HET HEFFEN VAN PERSONEN ZIJN VERBONDEN
Machines en verwante producten waaraan specifieke risico’s in verband met het heffen of hijsen van personen verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
6.1. Algemeen
6.1.1. Mechanische sterkte
De drager en eventuele luiken moeten zodanig ontworpen en gebouwd zijn dat zij qua ruimte en sterkte berekend zijn op het maximale aantal personen dat is toegelaten op de drager en de maximale werklast.
De in de punten 4.1.2.4 en 4.1.2.5 bepaalde gebruikscoëfficiënten voor componenten zijn niet voldoende voor machines of verwante producten die bestemd zijn voor het heffen of hijsen van personen, en moeten in de regel worden verdubbeld. Machines en verwante producten die bestemd zijn voor het heffen van personen of personen en goederen, moeten voorzien zijn van een ophangings- of ondersteuningsinrichting voor de drager die zodanig is ontworpen en gebouwd dat een aanvaardbaar algemeen veiligheidsniveau wordt gegarandeerd en dat wordt voorkomen dat de drager valt.
Wanneer de drager aan kabels of kettingen is opgehangen, zijn in de regel ten minste twee onafhankelijke kabels of kettingen vereist, elk met een eigen verankering.
6.1.2. Controle van de belasting voor machines of verwante producten die worden aangedreven door een andere krachtbron dan menskracht
De eisen van punt 4.2.2 zijn van toepassing ongeacht de waarden van de maximale werklast en het maximale kantelmoment, tenzij de fabrikant kan aantonen dat er geen risico voor overbelasting of kantelen bestaat.
6.2. Bedieningsorganen
Wanneer de veiligheidseisen niet verplichten tot andere oplossingen, moet de drager in de regel zodanig zijn ontworpen en gebouwd dat de personen in de drager beschikken over bedieningsorganen om de drager te laten stijgen en dalen en in voorkomend geval andere verplaatsingen te laten uitvoeren.
Tijdens bedrijf moeten deze bedieningsorganen voorrang hebben op alle andere bedieningsorganen voor dezelfde bewegingen, behalve op de noodstopinrichtingen.
De bedieningsorganen voor de in de eerste alinea bedoelde bewegingen moeten van het “hold-to-run”-type (waarbij de bediening moet worden aangehouden) zijn, behalve indien de drager volledig omsloten is. Indien er geen risico bestaat dat personen of voorwerpen op de drager botsen of vallen en er geen andere risico’s verbonden zijn het laten stijgen en dalen van de drager, mogen bedieningsorganen die bewegingen met automatische stilstand op van tevoren ingestelde posities mogelijk maken, worden gebruikt in plaats van bedieningsorganen van het “hold-to-run”-type.
6.3. Risico’s voor personen in of op de drager
6.3.1. Risico’s in verband met bewegingen van de drager
Machines en verwante producten voor het heffen of hijsen van personen moeten zodanig zijn ontworpen, gebouwd of uitgerust dat versnelling of vertraging van de drager geen risico voor personen oplevert.
6.3.2. Risico van het uit of van de drager vallen
De drager mag niet zodanig hellen dat er risico voor vallen van de vervoerde personen ontstaat, ook niet tijdens de bewegingen van de machine of het verwante product en drager.
Indien de drager is ontworpen om als werkplek te worden gebruikt, moet de stabiliteit ervan worden gewaarborgd en moeten gevaarlijke bewegingen worden voorkomen.
Indien de in punt 1.5.15 bedoelde maatregelen niet voldoende zijn, moet de drager zijn uitgerust met voldoende passende verankeringspunten voor het aantal personen dat zich in de drager mag bevinden. De verankeringspunten moeten sterk genoeg zijn om de persoonlijke beschermingsmiddelen tegen vallen te bevestigen.
```

### eu-machinery-regulation-2023-1230 p-3d5eb110efd7488dd3ad4f43 (context by lk-4cd55bfa-a31b-4b13-970f-27fb326eea82)

```text
Luiken in het grondvlak of het plafond of zijdeuren moeten zodanig zijn ontworpen en gebouwd dat zij niet onopzettelijk kunnen worden geopend, en dat de openingsrichting ervan het risico van vallen bij onverwacht opengaan ondervangt.
6.3.3. Risico in verband met voorwerpen die op de drager vallen
Indien het risico bestaat dat voorwerpen op de drager vallen en personen in gevaar brengen, moet de drager voorzien zijn van een beschermdak.
6.4. Machines en verwante producten die vaste stopplaatsen bedienen
6.4.1. Risico’s voor personen die zich in of op de drager bevinden
De drager moet zodanig zijn ontworpen en gebouwd dat risico’s in verband met contacten tussen personen en/of voorwerpen in of op de drager, en vaste of bewegende elementen worden voorkomen. Indien nodig moet de drager zelf daartoe volledig worden omsloten en worden uitgerust met deuren die voorzien zijn van een vergrendelingsmechanisme dat gevaarlijke bewegingen van de drager verhindert zolang de deuren niet gesloten zijn. De deuren moeten gesloten blijven wanneer de drager stopt tussen stopplaatsen en als er gevaar bestaat voor uit of van de drager vallen.
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd, en indien nodig uitgerust zijn met inrichtingen, dat onbeheerste bewegingen van de drager naar boven of naar beneden worden voorkomen. De inrichtingen moeten in staat zijn om een drager met de maximale werklast bij de voorzienbare maximumsnelheid te stoppen.
De remvertraging bij het stoppen mag geen gevaar opleveren voor de personen die zich in of op de drager bevinden, ongeacht de belasting van de drager.
6.4.2. Besturingssysteem bij de stopplaatsen
De bedieningsorganen bij stopplaatsen, met uitzondering van de noodinrichtingen, mogen geen bewegingen van de drager teweegbrengen wanneer:
a)
de bedieningsorganen in of op de drager worden bediend;
b)
de drager niet bij een stopplaats is.
6.4.3. Toegang tot de drager
De afschermingen bij de stopplaatsen en op de drager moeten zodanig zijn ontworpen en gebouwd dat een veilige overgang naar en van de drager wordt gewaarborgd, rekening houdend met het voorzienbare scala van goederen en personen die moeten worden gehesen of geheven.
6.5. Merktekens
Op de drager moet de noodzakelijke informatie met het oog de veiligheid zijn aangebracht, met inbegrip van:
a)
het maximumaantal personen dat in of op de drager is toegestaan;
```

### eu-machinery-regulation-2023-1230 p-881ea47ad6e5f0df438c12d7 (context by lk-4d9d4db1-ef4c-4129-897e-dc39028e66d6)

```text
nagaan welke gevaren door de machine of het verwante product kunnen worden veroorzaakt en welke gevaarlijke situaties daaraan verbonden zijn;
c)
de risico’s inschatten met inachtneming van de ernst van het mogelijke letsel of de aantasting van de gezondheid en de waarschijnlijkheid dat het letsel of de aantasting zich voordoet;
d)
de risico’s beoordelen teneinde, overeenkomstig de doelstelling van deze verordening, te bepalen of risicoreductie vereist is;
e)
de gevaren wegnemen of de aan deze gevaren verbonden risico’s verminderen door de toepassing van beschermingsmaatregelen in de in punt 1.1.2, b), vastgestelde volgorde.
De risicobeoordeling en de risicoreductie omvatten de gevaren die tijdens de levenscyclus van de machine of het verwante product zouden kunnen optreden en die, op het moment dat de machine of het verwante product in de handel wordt gebracht, voorzienbaar zijn, omdat het de beoogde ontwikkeling betreft van het volledig of gedeeltelijk zelfontwikkelende gedrag of de volledig of gedeeltelijk zelfontwikkelende logica van de machine of het verwante product dat ontworpen is om met variërende niveaus van autonomie te functioneren. De risicobeoordeling en de risicoreductie omvatten de risico’s die voortvloeien uit de interacties tussen machines die, teneinde tot hetzelfde resultaat te komen, zodanig zijn opgesteld en worden bestuurd dat zij als één geheel functioneren en dus een machine vormen als omschreven in artikel 3, punt 1), d).
2. De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt. De beginselen van geïntegreerde veiligheid die zijn vastgesteld in punt 1.1.2 en de voorschriften inzake markering van machines en verwante producten als bedoeld in punt 1.7.3 en inzake de gebruiksaanwijzing als bedoeld in punt 1.7.4 gelden echter in alle gevallen.
3. De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd.
4. Deze bijlage bestaat uit zes hoofdstukken. Het eerste hoofdstuk heeft een algemene werkingssfeer en is van toepassing op alle machines en verwante producten. De andere hoofdstukken betreffen bepaalde soorten meer specifieke gevaren. De gehele bijlage moet evenwel worden bekeken om zeker te zijn dat aan alle relevante essentiële veiligheids- en gezondheidseisen is voldaan. Bij het ontwerpen van een machine of een verwant product worden de eisen van het eerste hoofdstuk en de eisen van één of meer andere hoofdstukken in aanmerking genomen, naargelang van de resultaten van de risicobeoordeling uitgevoerd overeenkomstig punt 1 van deze algemene beginselen. Essentiële gezondheids- en veiligheidseisen voor de bescherming van het milieu zijn enkel van toepassing op de machines of verwante producten als bedoeld in punt 2.4.
5. Deze algemene beginselen zijn van toepassing op de risicobeoordeling die door de fabrikant van niet voltooide machines wordt verricht.
1. ESSENTIËLE GEZONDHEIDS- EN VEILIGHEIDSEISEN
1.1. Algemeen
1.1.1. Toepasbaarheid
De verplichtingen uit hoofde van de essentiële veiligheids- en gezondheidseisen zijn van toepassing op niet voltooide machines, voor zover die eisen relevant zijn.
De relevante eisen met betrekking tot niet voltooide machines hebben geen betrekking op de eisen waaraan alleen kan worden voldaan op het moment dat de niet voltooide machine wordt ingebouwd. De in punt 1.1.2 vastgestelde beginselen van geïntegreerde veiligheid zijn echter in alle gevallen van toepassing.
1.1.2. Beginselen van geïntegreerde veiligheid
a)
Machines en verwante producten moeten zodanig ontworpen en gebouwd zijn dat zij geschikt zijn voor hun functie, en bediend, afgesteld en onderhouden kunnen worden zonder dat personen aan een risico worden blootgesteld, waarbij niet alleen rekening wordt gehouden met de omstandigheden tijdens het beoogde gebruik, maar ook met redelijkerwijs voorzienbaar verkeerd gebruik. De beschermingsmaatregelen zijn erop gericht elk risico gedurende de te verwachten levensduur van de machine of het verwante product, met inbegrip van de fasen van het vervoer, het monteren, het ontmantelen, de buitenbedrijfstelling en de sloop, uit te sluiten.
```

### eu-machinery-regulation-2023-1230 p-d6a1a4ba6c326a940f10c3fb (cited by lk-4d9d4db1-ef4c-4129-897e-dc39028e66d6)

```text
b)
Bij het kiezen van de meest geschikte oplossingen moet de fabrikant de volgende beginselen toepassen, in de aangeduide volgorde:
i)
de gevaren wegnemen, of, indien dat niet mogelijk is, de risico’s tot een minimum beperken (veiligheid in het ontwerp en de bouw van de machine of het verwante product integreren);
ii)
de noodzakelijke beschermingsmaatregelen treffen voor risico’s die niet kunnen worden uitgesloten;
iii)
de gebruikers informeren over de restrisico’s ten gevolge van een tekortkoming van de getroffen beschermingsmaatregelen, aangeven of een bijzondere opleiding vereist is en aangeven of en wanneer het nodig is om persoonlijke beschermingsmiddelen te verstrekken.
c)
Bij ontwerp en bouw van een machine of een verwant product en bij het opstellen van de gebruiksaanwijzing moet de fabrikant niet alleen het beoogde gebruik van de machine of het verwante product maar ook elk redelijkerwijs voorzienbare verkeerd gebruik voor ogen houden. De machine of het verwante product moet zodanig ontworpen en gebouwd zijn dat abnormaal gebruik, indien dat een risico zou inhouden, wordt voorkomen. In voorkomend geval moet de gebruiksaanwijzing de aandacht van de gebruiker vestigen op manieren waarop de machine of het verwante product niet mag worden gebruikt, maar waarvan de praktijk heeft uitgewezen dat dit wel gebeurt.
d)
Bij ontwerp en bouw van machines of verwante producten moet rekening worden gehouden met de belemmeringen die de bediener ondervindt door een noodzakelijk of voorzienbaar gebruik van persoonlijke beschermingsmiddelen.
e)
Machines en verwante producten moeten zodanig ontworpen en gebouwd zijn dat de gebruiker de veiligheidsfuncties in voorkomend geval kan testen. De machine of het verwante product moet worden geleverd met alle speciale uitrusting en toebehoren en, in voorkomend geval, met een beschrijving van specifieke functionele testprocedures die essentieel zijn om die machine of dat product veilig te kunnen testen, afstellen, onderhouden en gebruiken.
1.1.3. Materialen en producten
De materialen die zijn gebruikt om een machine of een verwant product te bouwen of producten die zijn gebruikt of ontstaan gedurende het gebruik ervan mogen geen gevaar voor de gezondheid of de veiligheid van personen opleveren. Met name bij het gebruik van fluïda moeten machines en verwante producten ontworpen en gebouwd zijn om risico’s als gevolg van vullen, gebruiken, opvangen en afvoeren te voorkomen.
1.1.4. Verlichting
Machines en verwante producten moeten worden geleverd met een ingebouwde, aan de werkzaamheden aangepaste verlichting indien afwezigheid van die ingebouwde verlichting ondanks een normale ruimteverlichting een risico kan inhouden.
Een machine of een verwant product moet zodanig ontworpen en gebouwd zijn dat de verlichting geen hinderlijke schaduwzones, verblinding of gevaarlijke stroboscopische effecten op de bewegende delen veroorzaakt.
Indien bepaalde onderdelen aan de binnenzijde dikwijls moeten worden geïnspecteerd en afgeregeld, moeten zij van een passende verlichting voorzien zijn; dit geldt tevens voor de zones waar afstelling en onderhoud plaatsvinden.
```

### eu-machinery-regulation-2023-1230 p-472c57b10992a9fb2c851595 (context by lk-4d9d4db1-ef4c-4129-897e-dc39028e66d6)

```text
1.1.5. Ontwerp van een machine of een verwant product om het hanteren ervan gemakkelijker te maken
Een machine of een verwant product of elk van de componenten daarvan moet:
a)
veilig kunnen worden gehanteerd en vervoerd;
b)
verpakt of ontworpen zijn om veilig en zonder beschadigingen te kunnen worden opgeslagen.
Bij vervoer van de machine of het verwante product of onderdelen daarvan mogen zich geen plotselinge verplaatsingen kunnen voordoen en mag er geen gevaar ontstaan door gebrek aan stabiliteit, indien de machine of het verwante product of onderdelen daarvan volgens de gebruiksaanwijzing worden gehanteerd.
Wanneer het gewicht, de omvang of de vorm van een machine of een verwant product of de verschillende componenten ervan handmatige verplaatsing onmogelijk maakt, moet ervoor worden gezorgd dat de machine of het verwante product of elk samenstellend deel:
a)
voorzien is van bevestigingspunten voor een hefinrichting, of
b)
zodanig is ontworpen dat dergelijke bevestigingspunten kunnen worden aangebracht, of
c)
een vorm heeft die gemakkelijke bevestiging van standaard hijs- en hefgereedschap mogelijk maakt.
Wanneer een machine of een verwant product of een van de samenstellende delen daarvan met de hand wordt verplaatst, moet deze/dit:
a)
gemakkelijk verplaatsbaar zijn, of
b)
uitgerust zijn om veilig te kunnen worden opgepakt en verplaatst.
Bijzondere voorzieningen moeten worden getroffen voor het hanteren van gereedschappen en/of onderdelen van machines of verwante producten die gevaarlijk zouden kunnen zijn, zelfs als deze een gering gewicht hebben.
```

### eu-machinery-regulation-2023-1230 p-e0e7c4d43016511e1fcd5b60 (context by lk-5176bc70-3b01-4696-9d8e-68c44f03f09b)

```text
wijzigingen van de instellingen of regels die door de machine of het verwante product of door de bedieners worden gegenereerd, ook in de leerfase van de machine of het verwante product, moeten worden voorkomen indien dergelijke wijzigingen tot gevaarlijke situaties zouden kunnen leiden;
d)
het stopzetten van de machine of het verwante product mag niet worden verhinderd indien de stopopdracht reeds is gegeven;
e)
geen enkel bewegend deel van de machine of het verwante product en geen enkel stuk dat door de machine of het verwante product wordt vastgehouden mag vallen of worden uitgeworpen;
f)
het automatisch of manueel stopzetten van enig bewegend deel mag niet worden gehinderd;
g)
de beveiligingsinrichtingen moeten volkomen functioneel blijven of een opdracht tot stopzetten geven;
h)
de veiligheidsgerelateerde elementen van het besturingssysteem gelden op een coherente wijze voor een samenstel van machines of verwante producten, of deels voltooide machines of een combinatie daarvan.
In het geval van draadloze besturing mag een storing in de communicatie of verbinding of een gebrekkige verbinding niet tot een gevaarlijke situatie leiden.
1.2.2. Bedieningsorganen
De bedieningsorganen moeten:
a)
duidelijk zichtbaar en herkenbaar zijn en, waar nodig, voorzien zijn van pictogrammen;
b)
zodanig zijn geplaatst dat de bediening veilig, zonder aarzeling of tijdverlies en zonder misverstand kan gebeuren;
c)
zodanig zijn ontworpen dat er een logisch verband bestaat tussen de beweging van het bedieningsorgaan en het bewerkstelligde effect;
```

### eu-machinery-regulation-2023-1230 p-f1cf743e40b136bc2d0e9af5 (cited by lk-5176bc70-3b01-4696-9d8e-68c44f03f09b)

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

### eu-machinery-regulation-2023-1230 p-fc53959bd4cf97f1a57c02f1 (context by lk-5176bc70-3b01-4696-9d8e-68c44f03f09b, lk-5413babe-1e81-4ad0-9af0-4019df0370a6)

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

### eu-machinery-regulation-2023-1230 p-9f2afd28412b0dcad3c3f6d7 (context by lk-51813370-81f7-431c-b6bf-6bef264ac542)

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

### eu-machinery-regulation-2023-1230 p-77bddf82d72443804e719841 (cited by lk-51813370-81f7-431c-b6bf-6bef264ac542)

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

### eu-machinery-regulation-2023-1230 p-addd611650199f295220ac63 (context by lk-51813370-81f7-431c-b6bf-6bef264ac542)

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

### eu-machinery-regulation-2023-1230 p-39e0b7597e182e4ff0923847 (context by lk-536c8ea0-e209-48dc-a9a7-36c0670a69e8, lk-648e6c18-cd36-41a3-8db7-633a3663591a)

```text
1.1.6. Ergonomie
Onder de beoogde gebruiksomstandigheden moeten de hinder, vermoeidheid en fysieke en psychische belasting waarmee de bediener wordt geconfronteerd, worden weggenomen of tot een minimum worden beperkt, met inachtneming van ten minste de volgende ergonomische beginselen:
a)
het rekening houden met de verscheidenheid aan fysieke afmetingen, kracht en uithoudingsvermogen van de bedieners;
b)
het vermijden van de noodzakelijkheid van veeleisende werkhoudingen of bewegingen en van krachtinspanningen die de capaciteit van de bediener te boven gaan;
c)
het voorhanden zijn van voldoende ruimte opdat de bediener zijn lichaamsdelen vrijelijk kan bewegen;
d)
het vermijden dat de machine het werktempo bepaalt;
e)
het vermijden dat langdurige concentratie is vereist;
f)
het aanpassen van het raakvlak tussen mens en machine op de te voorziene eigenschappen van de bedieners, ook met betrekking tot een machine of een verwant product met voorzien volledig of gedeeltelijk zelfontwikkelend gedrag of voorziene volledig of gedeeltelijk zelfontwikkelende logica die/dat is ontworpen om met verschillende niveaus van autonomie te werken;
g)
waar relevant, het aanpassen van een machine of een verwant product met voorzien volledig of gedeeltelijk zelfontwikkelend gedrag of voorziene volledig of gedeeltelijk zelfontwikkelende logica die/dat is ontworpen om met verschillende niveaus van autonomie te werken om adequaat en passend te reageren op mensen (bijvoorbeeld verbaal via woorden en non-verbaal door middel van gebaren, gezichtsuitdrukkingen of lichaamsbewegingen) en om haar of zijn geplande handelingen (bijvoorbeeld wat de machine of het verwant product gaat doen en waarom) op begrijpelijke wijze aan de bedieners mee te delen.
1.1.7. Bedienerspost
De bedienerspost moet zodanig ontworpen en gebouwd zijn dat ieder risico door uitlaatgassen of zuurstofgebrek wordt vermeden.
Indien de machine of het verwante product bedoeld is om te worden gebruikt in een gevaarlijke omgeving die risico’s voor de gezondheid of de veiligheid van de bediener vertoont, dan wel indien de machine of het verwante product zelf een gevaarlijke omgeving creëert, moet er met passende middelen voor worden gezorgd dat de bediener in goede arbeidsomstandigheden werkt en beschermd is tegen alle voorzienbare gevaren.
In voorkomend geval moet de werkplek van een deugdelijke cabine zijn voorzien, die zo moet zijn ontworpen, gebouwd of uitgerust dat aan de bovengenoemde eisen wordt voldaan. De uitgang moet een snelle ontruiming mogelijk maken. Bovendien moet, in voorkomend geval, een nooduitgang worden voorzien in een andere richting dan de gewone uitgang.
```

### eu-machinery-regulation-2023-1230 p-9e139bcc71681255357b6a11 (cited by lk-536c8ea0-e209-48dc-a9a7-36c0670a69e8, lk-648e6c18-cd36-41a3-8db7-633a3663591a)

```text
1.1.8. Zitplaatsen
In voorkomend geval en wanneer de arbeidsomstandigheden dit toelaten, moeten de bedieningsposten die een integrerend deel van de machine of het verwante product uitmaken, zo ontworpen zijn dat zitplaatsen kunnen worden geïnstalleerd.
Indien het de bedoeling is dat de bediener tijdens het werk zit en indien de bedieningspost een integrerend deel van de machine of het verwante product uitmaakt, moet op de machine of het verwante product een zitplaats zijn aangebracht.
De zitplaats moet de bediener de mogelijkheid bieden een stabiele positie te behouden. Bovendien moeten de zitplaats en de afstand tussen de zitplaats en de bedieningsorganen kunnen worden aangepast aan de bediener.
Als de machine of het verwante product aan trillingen onderhevig is, moet de zitplaats zodanig zijn ontworpen en gebouwd dat het doorgeven van trillingen aan de bediener zoveel als redelijkerwijs mogelijk is, wordt beperkt. De verankering van de zitplaats moet tegen alle mogelijke belastingen bestand zijn. Indien zich onder de voeten van de bediener geen vloer bevindt, moet deze kunnen gebruikmaken van voetsteunen met een antislip-bekleding.
1.1.9. Bescherming tegen corruptie
De machine of het verwante product moet zodanig ontworpen en gebouwd zijn dat de verbinding ervan met een ander apparaat, via een functie van het aangesloten apparaat zelf of via een apparaat op afstand dat communiceert met de machine of het verwante product, niet tot een gevaarlijke situatie leidt.
Een hardwarecomponent die een signaal of gegevens uitzendt die relevant zijn voor aansluiting op of toegang tot software die van essentieel belang is voor de overeenstemming van de machine of het verwante product met de relevante essentiële veiligheids- en gezondheidseisen, moet zodanig ontworpen zijn dat deze afdoende beschermd is tegen al dan niet opzettelijke corruptie. De machine of het verwante product moet bewijzen verzamelen van al dan niet rechtmatige ingrepen in de bovenvermelde hardwarecomponent indien deze relevant zijn voor de aansluiting op of de toegang tot software die van essentieel belang is voor de overeenstemming van de machine of het verwante product.
Software en gegevens die van cruciaal belang zijn voor de overeenstemming van de machine of het verwante product met de relevante essentiële gezondheids- en veiligheidseisen, moeten als zodanig herkenbaar zijn en afdoende beveiligd worden tegen al dan niet opzettelijke corruptie.
De machine of het verwante product moet de in zich geïnstalleerde software die nodig is om veilig te functioneren identificeren en deze informatie te allen tijde in een gemakkelijk toegankelijke vorm kunnen verstrekken.
De machine of het verwante product moet bewijzen van al dan niet rechtmatige ingrepen in en wijzigingen van de in de machine of het verwante product of een configuratie ervan geïnstalleerde software verzamelen.
1.2. Besturingssystemen
1.2.1. Veiligheid en betrouwbaarheid van de besturingssystemen
De besturingssystemen moeten zodanig ontworpen en gebouwd zijn dat er geen gevaarlijke situaties ontstaan.
De besturingssystemen moeten zodanig ontworpen en gebouwd zijn dat:
a)
zij, gezien de omstandigheden en de risico’s, bestand zijn tegen de voorziene bedrijfsbelasting en tegen al dan niet voorziene invloeden van buitenaf, met inbegrip van redelijkerwijs voorzienbare kwaadwillige pogingen van derden die tot een gevaarlijke situatie leiden;
b)
een storing in de hardware of de besturingslogica niet tot een gevaarlijke situatie leidt;
c)
```

### eu-machinery-regulation-2023-1230 p-408fbc5a955f22c12f08ff08 (context by lk-536c8ea0-e209-48dc-a9a7-36c0670a69e8, lk-648e6c18-cd36-41a3-8db7-633a3663591a)

```text
fouten in de besturingslogica niet tot een gevaarlijke situatie leiden;
d)
de grenzen van de veiligheidsfuncties moeten worden vastgesteld in het kader van de risicobeoordeling door de fabrikant, en er geen wijzigingen mogelijk zijn aan de instellingen of regels die door de machine of het verwante product of door de bedieners worden gegenereerd, ook niet in de leerfase van de machine of het verwante product, indien dergelijke wijzigingen tot een gevaarlijke situatie zouden kunnen leiden;
e)
redelijkerwijs voorzienbare menselijke fouten gedurende de werking niet tot een gevaarlijke situatie leiden;
f)
het traceringslogboek de gegevens die bij een ingreep zijn gegenereerd, en de versies van veiligheidssoftware die zijn geüpload nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld, registreert en gedurende vijf jaar na het uploaden ter beschikking stelt, uitsluitend om de overeenstemming van de machine of het verwante product met deze bijlage aan te tonen, indien een nationale bevoegde autoriteit daar een met redenen omkleed verzoek toe doet.
De besturingssystemen van machines en verwante producten met volledig of gedeeltelijk zelfontwikkelend gedrag of volledig of gedeeltelijk zelfontwikkelende logica die zijn ontworpen om met verschillende niveaus van autonomie te werken, zijn zodanig ontworpen en gebouwd dat:
a)
zij de machine of het verwante product geen handelingen laten uitvoeren buiten zijn vastgelegde taak en bewegingsruimte;
b)
gegevens worden geregistreerd over het veiligheidsgerelateerde besluitvormingsproces voor op software gebaseerde veiligheidssystemen die veiligheidsfuncties waarborgen, met inbegrip van veiligheidscomponenten, nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld, en dat dergelijke gegevens gedurende één jaar na de verzameling ervan worden bewaard, uitsluitend om de overeenstemming van de machine of het verwante product met deze bijlage aan te tonen, indien een bevoegde nationale autoriteit daar een met redenen omkleed verzoek toe doet;
c)
het te allen tijde mogelijk is de machine of het verwante product te corrigeren om de intrinsieke veiligheid ervan te handhaven.
De volgende punten verdienen bijzondere aandacht:
a)
de machine of het verwante product mag niet onverwacht starten;
b)
de parameters van de machine of het verwante product mogen niet op ongecontroleerde wijze veranderen wanneer dit tot gevaarlijke situaties zou kunnen leiden;
c)
```

### eu-machinery-regulation-2023-1230 p-8c2baed394c540d0c3698fd5 (cited by lk-5413babe-1e81-4ad0-9af0-4019df0370a6)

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

### eu-machinery-regulation-2023-1230 p-c94b12455d63895e3c5dcb9d (cited by lk-5413babe-1e81-4ad0-9af0-4019df0370a6)

```text
b)
de werking van gevaarlijke functies alleen mogelijk maken door middel van bedieningsorganen die onafgebroken moeten worden bediend;
c)
de werking van gevaarlijke functies alleen mogelijk maken in omstandigheden met een verlaagd risico en daarbij gevaren in verband met aan elkaar geschakelde regelingen voorkomen;
d)
de werking van gevaarlijke functies door gewilde of ongewilde invloed op de sensoren van de machines of de verwante producten onmogelijk maken.
Indien niet gelijktijdig aan deze vier voorwaarden kan worden voldaan, moet de functiekeuzeschakelaar andere beschermingsmaatregelen in werking stellen die ontworpen en gebouwd zijn om een veilige werkruimte te waarborgen.
Voorts moeten bedieners vanaf de bedieningspost de werking van de onderdelen waarop zij invloed uitoefenen, kunnen beheersen.
1.2.6. Defecten in de energievoorziening of de verbinding met het communicatienetwerk
Een onderbreking, het herstel na een onderbreking of een schommeling van welke aard ook in de energievoorziening van een machine of verwant product of de verbinding ervan met het communicatienetwerk, mag niet tot gevaarlijke situaties leiden.
Hierbij moet in het bijzonder op de volgende punten worden gelet:
a)
de machine of het verwante product mag niet onverwacht in werking worden gesteld;
b)
de parameters van de machine of het verwante product mogen niet op ongecontroleerde wijze veranderen indien hierdoor gevaarlijke situaties kunnen ontstaan;
c)
de stopzetting van de machine of het verwante product mag niet worden verhinderd indien de stopopdracht reeds is gegeven;
d)
geen enkel bewegend deel van de machine of het verwante product en geen enkel stuk dat door de machine of het verwante product wordt vastgehouden mag vallen of worden uitgeworpen;
e)
```

### eu-machinery-regulation-2023-1230 p-dc53fb9d1039870063b36657 (context by lk-5413babe-1e81-4ad0-9af0-4019df0370a6)

```text
de automatische of handmatige stopzetting van bewegende delen mag niet worden belemmerd;
f)
de beveiligingsinrichtingen moeten volkomen functioneel blijven of een stopopdracht geven.
1.3. Maatregelen ter beveiliging tegen mechanische risico’s
1.3.1. Risico op verlies van stabiliteit
Machines en verwante producten en onderdelen en toebehoren ervan moeten voldoende stabiel zijn opdat kantelen, omvallen of niet-gecontroleerde bewegingen worden vermeden tijdens het vervoer, de montage, de ontmanteling en elke andere handeling waarbij de machines of verwante producten betrokken zijn.
Als de vorm van de machines of verwante producten zelf of de beoogde installatie daarvan onvoldoende stabiliteit biedt, moeten passende verankeringsmiddelen worden ingebouwd, die in de gebruiksaanwijzing moeten worden vermeld.
1.3.2. Risico op breuken tijdens het gebruik
De verschillende onderdelen van machines en verwante producten en hun verbindingen moeten bestand zijn tegen de belasting waaraan zij tijdens het gebruik worden blootgesteld.
De duurzaamheid van de gebruikte materialen moet toereikend zijn voor de gebruiksomgeving waarvoor de fabrikant de machine of het verwante product heeft bestemd, met name wat betreft moeheids-, verouderings-, corrosie- en slijtageverschijnselen.
In de gebruiksaanwijzing moeten de aard en frequentie worden vermeld van het onderhoud en de inspecties die om veiligheidsredenen vereist zijn. In voorkomend geval moet worden aangegeven welke onderdelen aan slijtage onderhevig zijn en welke criteria gehanteerd worden voor vervanging.
Indien ondanks de getroffen maatregelen een risico op scheuring of afbrokkeling blijft bestaan, moeten de betreffende onderdelen zodanig worden aangebracht, gepositioneerd of beschermd dat brokstukken worden ingekapseld en gevaarlijke situaties worden voorkomen.
Zowel stijve als flexibele leidingen voor fluïda, en met name hogedrukleidingen, moeten bestand zijn tegen de beoogde interne en externe druk; zij moeten stevig zijn bevestigd of afgeschermd om ervoor te zorgen dat scheuring geen risico’s met zich meebrengt.
Bij automatische toevoer van het te bewerken materiaal naar het gereedschap moet aan de volgende voorwaarden worden voldaan om risico’s voor personen uit de weg te gaan:
a)
wanneer het stuk met het gereedschap in aanraking komt, moet het gereedschap zijn normale bedrijfsomstandigheden hebben bereikt;
b)
wanneer het gereedschap (al dan niet opzettelijk) in werking wordt gesteld en/of wordt stopgezet, moeten de toevoerbeweging en de beweging van het gereedschap gelijklopen.
1.3.3. Risico’s in verband met vallende of uitgeworpen voorwerpen
Er moeten voorzorgsmaatregelen worden getroffen om risico’s in verband met vallende of uitgeworpen voorwerpen te voorkomen.
```

### eu-machinery-regulation-2023-1230 p-2e08b0506fe2aa93d2aeaca6 (context by lk-579a8425-cf65-45a3-b7e8-59a6c468ee0f)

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

### eu-machinery-regulation-2023-1230 p-14bf2a541758b9d75ddae6c6 (cited by lk-579a8425-cf65-45a3-b7e8-59a6c468ee0f)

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

### eu-machinery-regulation-2023-1230 p-470c156abe3e23768e77bd1b (context by lk-579a8425-cf65-45a3-b7e8-59a6c468ee0f)

```text
Een verbintenis om de relevante informatie over deze niet voltooide machine door te geven indien de nationale autoriteiten daar een met redenen omkleed verzoek toe doen. Deze verbintenis moet ook een vermelding bevatten van de wijze van doorgifte en moet de intellectuele-eigendomsrechten van de fabrikant van de niet voltooide machine onverlet laten.
8.
Een verklaring dat de niet voltooide machine niet in bedrijf mag worden gesteld totdat de afgewerkte machine waarin zij zal worden ingebouwd, in overeenstemming met deze verordening is verklaard.
9.
Aanvullende informatie:
Ondertekend voor en namens: …
(plaats en datum van afgifte):
(naam, functie) (handtekening):
BIJLAGE VI
INTERNE PRODUCTIECONTROLE
(Module A)
1.
Met “interne productiecontrole” wordt de conformiteitsbeoordelingsprocedure bedoeld waarbij de fabrikant de verplichtingen in de punten 2, 3 en 4 nakomt en op geheel eigen verantwoording garandeert en verklaart dat de machine of het verwante product in kwestie voldoet aan de toepasselijke eisen van deze verordening.
2.
Technische documentatie
De fabrikant moet de technische documentatie opstellen die is beschreven in bijlage IV, deel A.
3.
Fabricage
De fabrikant moet alle nodige maatregelen nemen om ervoor te zorgen dat het fabricage- en controleproces waarborgt dat de vervaardigde machine of het vervaardigde verwante product conform is met de in punt 2 bedoelde technische documentatie en met de toepasselijke eisen van deze verordening.
4.
```

### eu-machinery-regulation-2023-1230 p-2447fa01fa269b432e343afd (context by lk-587388c7-555c-4c0a-a085-81b64aae36ad)

```text
1.4.2. Bijzondere eisen voor afschermingen
1.4.2.1. Vaste afschermingen
Vaste afschermingen moeten zodanig zijn bevestigd dat zij alleen met behulp van gereedschap kunnen worden geopend of verwijderd.
Bij demontage moeten de bevestigingsmiddelen met de afschermingen of met de machine of het verwante product verbonden blijven.
Waar mogelijk moet ervoor worden gezorgd dat afschermingen niet zonder hun bevestigingsmiddelen op hun plaats kunnen blijven.
1.4.2.2. Beweegbare afschermingen met vergrendeling
Beweegbare afschermingen met vergrendeling moeten:
a)
wanneer zij geopend zijn, zoveel mogelijk met de machine of het verwante product verbonden blijven; en
b)
zodanig worden ontworpen en gebouwd dat zij enkel met een opzettelijke handeling kunnen worden afgesteld.
Beweegbare afschermingen met vergrendeling moeten vergezeld gaan van een vergrendelinrichting die:
a)
voorkomt dat de gevaarlijke functies van de machine of het verwante product in werking treden voordat die afscherming gesloten is; en
b)
een stopopdracht geeft wanneer die afscherming niet langer gesloten is.
Indien de bediener de gevarenzone kan bereiken voordat het risico dat uit de gevaarlijke functies van de machine of het verwante product voortvloeit, is geweken, moeten de beweegbare afschermingen niet alleen met een vergrendelinrichting, maar ook met een voorziening voor het vergrendelen van de afscherming worden gecombineerd die:
a)
voorkomt dat de gevaarlijke functies van de machine of het verwante product in werking treden voordat de afscherming gesloten en vergrendeld is; en
b)
```

### eu-machinery-regulation-2023-1230 p-43e3ec30a5b3d1ae82176111 (cited by lk-587388c7-555c-4c0a-a085-81b64aae36ad)

```text
ervoor zorgt dat de afscherming gesloten en vergrendeld blijft totdat het risico op verwonding door de gevaarlijke functies van de machine of het verwante product is geweken.
Beweegbare afschermingen met vergrendeling moeten zodanig worden ontworpen dat het ontbreken van of een defect aan een van de onderdelen het in werking stellen van de gevaarlijke functies van de machine of het verwante product verhindert of deze functies tot stilstand brengt.
1.4.2.3. Afstelbare afschermingen die de toegang beperken
Afstelbare afschermingen die de toegang beperken tot de bewegende delen die voor de werkzaamheden strikt noodzakelijk zijn, moeten:
a)
afhankelijk van de aard van de te verrichten werkzaamheden, handmatig of automatisch kunnen worden afgesteld; en
b)
gemakkelijk kunnen worden afgesteld zonder het gebruik van gereedschap.
1.4.3. Bijzondere eisen voor beveiligingsinrichtingen
Beveiligingsinrichtingen moeten zodanig worden ontworpen en in het bedieningssysteem worden ingebouwd dat:
a)
bewegende delen niet in werking kunnen worden gesteld zolang zij binnen het bereik van de bediener zijn;
b)
bewegende delen niet door personen kunnen worden bereikt terwijl zij bewegen; en
c)
het ontbreken van of een defect aan een van de onderdelen het in werking stellen van de bewegende delen verhindert of de bewegende delen tot stilstand brengt.
De beveiligingsinrichtingen mogen alleen met een opzettelijke handeling kunnen worden ingesteld.
1.5. Risico’s in verband met andere gevaren
1.5.1. Stroomvoorziening
Indien machines of verwante producten een stroomvoorziening hebben, moeten zij zodanig zijn ontworpen, gebouwd en uitgerust dat alle gevaren in verband met elektriciteit worden of kunnen worden voorkomen.
```

### eu-machinery-regulation-2023-1230 p-c95e66708ef7f6d4b682fb15 (context by lk-587388c7-555c-4c0a-a085-81b64aae36ad)

```text
De veiligheidsdoelstellingen van Richtlijn 2014/35/EU zijn van toepassing op machines of verwante producten. Evenwel vallen de verplichtingen betreffende de conformiteitsbeoordeling en het in de handel brengen of de inbedrijfstelling van machines of verwante producten, wat betreft risico’s in verband met elektriciteit, uitsluitend onder de bepalingen van deze verordening.
1.5.2. Statische elektriciteit
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat accumulatie van elektrostatische lading die een gevaar kan vormen, wordt voorkomen of beperkt, en/of zijn uitgerust met een ontladingssysteem.
1.5.3. Andere dan elektrische energievoorziening
Indien machines of verwante producten door een andere energiebron dan elektriciteit worden aangedreven, moeten zij zodanig zijn ontworpen, gebouwd en uitgerust dat alle potentiële risico’s in verband met het gebruik van deze energiebronnen worden voorkomen.
1.5.4. Montagefouten
Voor de hand liggende fouten bij het (opnieuw) monteren van bepaalde onderdelen, waardoor risico’s kunnen ontstaan, moeten door middel van het ontwerp en de bouw van deze onderdelen onmogelijk worden gemaakt, of anderszins door middel van aanwijzingen op de onderdelen zelf of op de behuizing daarvan. Dezelfde aanwijzingen moeten worden aangebracht op de bewegende delen of de behuizing daarvan indien men de richting van de beweging moet kennen om risico’s uit de weg te gaan.
In voorkomend geval moet de gebruiksaanwijzing aanvullende informatie over deze risico’s bevatten.
Indien incorrecte aansluiting risico’s met zich meebrengt, moeten incorrecte aansluitingen worden uitgesloten door middel van het ontwerp of, anderszins, door middel van aanwijzingen op de aan te sluiten elementen en, in voorkomend geval, op de aansluitingsmiddelen.
1.5.5. Extreme temperaturen
Er moeten voorzieningen worden getroffen om elk risico op verwonding door aanraking van of geringe afstand tot onderdelen of materialen van machines of verwante producten met een hoge of zeer lage temperatuur te voorkomen.
Tevens moeten de nodige voorzieningen worden getroffen om het risico op uitwerping van hete of zeer koude materialen te voorkomen of daartegen te beschermen.
1.5.6. Brand
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat elk potentieel risico op brand of oververhitting van de machines of verwante producten zelf of door gassen, vloeistoffen, stofdeeltjes, dampen en andere door de machines of verwante producten geproduceerde of gebruikte stoffen, wordt vermeden.
1.5.7. Ontploffing
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat de machines of verwante producten zelf en de gassen, vloeistoffen, stofdeeltjes, dampen en andere door de machines of verwante producten geproduceerde of gebruikte stoffen geen risico op ontploffing met zich meebrengen.
Machines en verwante producten moeten, wat betreft het risico op ontploffing door gebruik in een omgeving met ontploffingsgevaar, in overeenstemming zijn met de bepalingen van de specifieke harmonisatiewetgeving van de Unie.
1.5.8. Geluid
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat risico’s als gevolg van de emissie van luchtgeluid tot een minimum worden beperkt, rekening houdend met de technologische vooruitgang en de beschikbaarheid van middelen waarmee het geluid kan worden verminderd, in het bijzonder bij de bron.
Voor de beoordeling van de geluidsemissiewaarde kan worden uitgegaan van vergelijkbare emissiegegevens voor soortgelijke machines en verwante producten.
```

### eu-machinery-regulation-2023-1230 p-676ea451ad11fabc340aa6e3 (context by lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e)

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

### eu-machinery-regulation-2023-1230 p-c3866b07ceaa4a20d95d95b5 (cited by lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e)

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

### eu-machinery-regulation-2023-1230 p-554cb1fd2c55719410786eea (context by lk-607f0f59-00c0-4a90-bd06-ffba30cbe63e)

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

