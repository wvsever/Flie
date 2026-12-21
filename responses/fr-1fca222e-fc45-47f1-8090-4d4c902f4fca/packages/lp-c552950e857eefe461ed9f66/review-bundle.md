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
  "seconds": 11.0,
  "detail": "run by the remote factory executor at a26ae9f462d2fcd898539596b04f349f31d03512"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.8,
  "detail": "run by the remote factory executor at a26ae9f462d2fcd898539596b04f349f31d03512"
 }
]
```

## lk-644eca9e-32fe-49be-be9d-c3509adfcbab

- inputSha256: `f742e4b261bcf946a69d05cb251a1a8ab20787ed6c4e980d6049d21a6f438d7a`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011/p-5b2e09cbbd418d8e242be6c2 (context), flemish-materials-decree-2011/p-6e0b408765cfe8e106438e83 (cited), flemish-materials-decree-2011/p-f7c23b2c06f732b2ad85c1bb (context), flemish-vlarema-2012/p-77b86ac4a5256143eb42db1e (context), flemish-vlarema-2012/p-1e5fa9937a4ce347a11bc178 (cited), flemish-vlarema-2012/p-9b9d4d2c74ca966eba96fb16 (context), flemish-vlarema-2012/p-9d235f647e279acbd9d61269 (context), flemish-vlarema-2012/p-7ba4fac81b153dd72a1dfaca (cited), flemish-vlarema-2012/p-be01e6a2ede72a0d4baa74ad (context), flemish-vlarema-2012/p-8c4d49dc9b4d69836b47340a (context), flemish-vlarema-2012/p-42d024095c1cc18de079bb61 (cited), flemish-vlarema-2012/p-e8620254906a638b9f84dd34 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-644eca9e-32fe-49be-be9d-c3509adfcbab","kind":"obligation","title":"Materials Decree art. 13 § 1 (version from 1 June 2012): undertakings that collect or transport waste on a professional basis, waste brokers and dealers, and processors subject to notification under art. 11 must be entered in a register; the Flemish Government may set further rules for the registration duty and the register","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011","passageId":"p-6e0b408765cfe8e106438e83","versionId":"1185452","versionStart":"2012-06-01","quote":"§ 1. Ondernemingen en inrichtingen die op beroepsmatige basis afvalstoffen inzamelen of vervoeren, afvalstoffenmakelaars en -handelaars, alsook ondernemingen en inrichtingen die afvalstoffen verwerken en meldingsplichtig zijn overeenkomstig artikel 11, moeten zich laten opnemen in een register."},{"id":"e2","sourceId":"flemish-materials-decree-2011","passageId":"p-6e0b408765cfe8e106438e83","versionId":"1185452","versionStart":"2012-06-01","quote":"De Vlaamse Regering kan nadere regels vaststellen voor de registratieplicht en de opmaak van het register, vermeld in het eerste lid."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-1e5fa9937a4ce347a11bc178","versionId":"1546414","versionStart":"2026-07-23","quote":"85° vervoerder van afvalstoffen : de natuurlijke persoon of rechtspersoon die in opdracht van derden beroepsmatig afvalstoffen vervoert."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-7ba4fac81b153dd72a1dfaca","versionId":"1499491","versionStart":"2024-04-08","quote":"§ 1. De vervoerder van afvalstoffen moet beschikken over een registratie voor het vervoer van afvalstoffen, tenzij het een doorvoertransport van afvalstoffen door het Vlaamse Gewest betreft."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-42d024095c1cc18de079bb61","versionId":"1546451","versionStart":"2026-07-23","quote":"De afvalstoffenproducent die zelf regelingen treft voor de afvalstoffen waarvan hij de afvalstoffenproducent is, en de actoren, vermeld in artikel 6.1.1.2, § 1, eerste lid, 5°, 6° en 7°, zijn uitgesloten van de registratieplicht als inzamelaar, afvalstoffenhandelaar of -makelaar."}],"actor":{"text":"Undertakings and establishments that collect or transport waste professionally; waste brokers and dealers; processors subject to notification under art. 11.","evidenceIds":["e1"]},"action":{"text":"Have themselves entered in a register.","evidenceIds":["e1"]},"conditions":[{"text":"The Flemish Government may lay down further rules on the registration duty and the register.","evidenceIds":["e2"]},{"text":"VLAREMA, as further rule: the registration as waste carrier (art. 6.1.2.1, § 1) applies to a \"vervoerder van afvalstoffen\", defined as the natural or legal person who transports waste professionally on behalf of third parties (art. 1.2.1, § 2, 85°); a waste producer that makes its own arrangements for the waste it produces is excluded from registration as collector, dealer or broker (art. 6.1.3.1).","evidenceIds":["e3","e4","e5"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the Materials Decree of 23 December 2011 (SHA-256 5775fd24…); art. 13 § 1 is shown in its version from 1 June 2012. Each quoted article appears in one version with no end date in the archive; whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Read on 10 December 2026 in VLAREMA (flemish-vlarema-2012, Codex Vlaanderen; art. 1.2.1, § 2, 85° and art. 6.1.3.1 in versions from 23 July 2026, art. 6.1.2.1 from 8 April 2024): the carrier registration is tied to transport on behalf of third parties, so, read literally, a company carrying waste of which it is itself the producer in its own vehicles is not a carrier in that sense. The same definition counts carriage as professional when it is part of a broader professional activity, occasional or not, so whether a contractor that removes waste from a client's site as part of its job carries it \"in opdracht van derden\" is not settled by the saved texts; see the companion propositions lk-98967093-2fbd-482e-8a41-02c99d9e0050 (carrier registration) and lk-8e38aa24-6c90-4263-b3a7-ee04442d472b (identification form). Whether the construction company or its client is the producer of the site waste is a question of fact and of the definition of producer, which was not settled here.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-6a423174-6f15-4e72-90dc-389daaaace73

- inputSha256: `630a1ec9afc92c4a8d50c86c57df94ae625e02ec394ff033770d21b9a2347956`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-ed37d19e267b1626ca4bb686 (context), flemish-vlarema-2012/p-b3bb8c5985fe17a69492d81b (cited), flemish-vlarema-2012/p-c6443f935997dcc69946221b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a423174-6f15-4e72-90dc-389daaaace73","kind":"financial","title":"VLAREMA art. 3.4.4.4, 2° (version from 22 September 2014): for professional WEEE, each producer finances collection and environmentally sound processing of products placed on the market from 13 August 2005; for historical products placed on the market before that date and replaced by new equivalent products with the same function, the producers of the new products bear the costs on delivery, while other historical stock is paid for by users other than private households; producers and such users may, without prejudice to this article, agree other financing arrangements, stated clearly in the sales contract or the offer for the new product","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-b3bb8c5985fe17a69492d81b","versionId":"1249474","versionStart":"2014-09-22","quote":"2° voor professionele afgedankte EEA:\na) voor producten die vanaf 13 augustus 2005 op de markt gebracht worden, is elke producent verantwoordelijk voor de financiering van de inzameling en de milieuhygiënisch verantwoorde verwerking van de afgedankte EEA die afkomstig zijn van andere dan particuliere huishoudens;"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-b3bb8c5985fe17a69492d81b","versionId":"1249474","versionStart":"2014-09-22","quote":"b) voor de historische voorraad van producten die voor 13 augustus 2005 op de markt werden gebracht en die worden vervangen door nieuwe, gelijkwaardige producten met dezelfde functie, worden de kosten gedragen door de producenten van die nieuwe producten op het moment dat ze worden geleverd. Voor de andere historische voorraad worden de kosten gedragen door de andere gebruikers dan particuliere huishoudens;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-b3bb8c5985fe17a69492d81b","versionId":"1249474","versionStart":"2014-09-22","quote":"c) producenten en andere gebruikers dan particuliere huishoudens kunnen met behoud van de toepassing van de bepalingen van dit artikel andere financieringsregelingen overeenkomen. Die voorwaarden worden duidelijk opgenomen in de verkoopsovereenkomst of de offerte van het nieuwe product."}],"actor":{"text":"Producers of electrical and electronic equipment and professional users other than private households (such as a construction company replacing its own equipment).","evidenceIds":["e1","e2"]},"action":{"text":"Allocates who pays for collecting and processing professional WEEE, and allows other arrangements in the sales contract or offer.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Products placed on the market from 13 August 2005: the producer pays. Historical products replaced by new equivalent products with the same function: the producer of the new products pays on delivery. Other historical stock: the professional user pays.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Producers and professional users may agree other financing arrangements, without prejudice to the provisions of this article; those conditions are stated clearly in the sales contract or the offer for the new product.","evidenceIds":["e3"]}],"timing":[{"text":"Cut-off date 13 August 2005 for 'historical' products.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 3.4.4.4 is shown in a single version (Codex version 1249474, from 22 September 2014, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Only point 2° (professional WEEE) is summarised; point 1° on household WEEE and the producer's financial guarantee is not.","For Flie this matters only where quotes or invoices for installed equipment deal with take-back costs; the allocation is a commercial and legal matter for the company and its advisor.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1

- inputSha256: `02398234c32889c9b97a0c37db3638a71dd477d080ab3d4520d17db3a11b4449`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-22bd2265465864ebf8c63819 (context), flemish-vlarema-2012/p-3111f2c840b02baaa6de3ca8 (cited), flemish-vlarema-2012/p-9542163719486bb27636377c (cited), flemish-vlarema-2012/p-95f3e2616b1a54dab182fd4f (context), flemish-vlarema-2012/p-7ea746ca4eaceab8636be53d (context), flemish-vlarema-2012/p-f53b9a1e3c385021bcc45eb5 (cited), flemish-vlarema-2012/p-e55e1b1b09a8420a0375fb03 (context), flemish-vlarema-2012/p-6787c9fcd6ace813eaa70971 (context), flemish-vlarema-2012/p-56d4f60618900aa840de1e5d (cited), flemish-vlarema-2012/p-75176f4ffdc500ea78d222c6 (cited), flemish-vlarema-2012/p-a9f41fd17cc5d2d1da611408 (context), flemish-vlarema-2012/p-873fb0821dd13c858368ac09 (context), flemish-vlarema-2012/p-aa31101884c11e8409b33408 (cited), flemish-vlarema-2012/p-36a3d93033e508f43fe5eac7 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-34fc72a794ef32b0eb20e226 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7f3ee4ef34cf42ca67fcc971 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4cb2de3a3e14936a67e2471e (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-a2544eca13cd09b72fab724f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-3f4ff264ea5735b07ab2361b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1","kind":"obligation","title":"VLAREMA art. 5.2.8.4 (version from 1 June 2012): the holder of PCB-containing devices (whoever has PCBs or a PCB device in its possession) must, unless already done under the 1986 royal decree or the 2000 Flemish removal plan, notify OVAM as soon as possible of its name and address, the location, description and PCB quantities of the devices, the PCBs and used PCBs it holds and the planned or performed treatment or replacement; report every change (in writing within three months); label every device with more than 1 litre of PCBs and the doors of the rooms where it stands; and have used PCBs removed and PCB devices cleaned or removed as soon as possible; annex 1, art. 24, to the Omgevingshandhavingsbesluit of 23 May 2025 (text from 23 July 2026) lists § 1, 1° to 3° and § 2 as infringements, as did annex VIII to the 2008 enforcement decree reproduced in VLAREMA","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"§ 1. De houder van pcb-houdende apparaten moet :"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"a) zijn naam en adres;\nb) plaats en omschrijving van de apparaten die pcb's bevatten en die hij in zijn bezit heeft, alsook de hoeveelheden pcb's in die apparaten;\nc) de hoeveelheden pcb's die hij in zijn bezit heeft;\nd) de hoeveelheden gebruikte pcb's die hij in zijn bezit heeft;\ne) data en soorten behandeling of vervanging die worden uitgevoerd of overwogen."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"2° de OVAM op de hoogte brengen van elke wijziging in de situatie, vermeld in1° ;\n3° ervoor zorgen dat elk apparaat dat meer dan 1 liter pcb's bevat, wordt voorzien van een etiket. Een soortgelijk etiket moet ook worden aangebracht op de deuren van lokalen waar dat apparaat zich bevindt."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"Apparaten waarvan redelijkerwijze mag worden aangenomen dat de vloeistoffen daarin tussen 0,05 en 0,005 gewichtsprocenten pcb's bevatten, mogen worden voorzien van een etiket met de vermelding \"verontreinigd met pcb's < 0,05 %\";\n4° ervoor zorgen dat gebruikte pcb's zo spoedig mogelijk worden verwijderd;\n5° ervoor zorgen dat pcb-houdende apparaten zo spoedig mogelijk worden gereinigd of verwijderd."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-9542163719486bb27636377c","versionId":"1191420","versionStart":"2012-06-01","quote":"§ 2. Elke wijziging van de informatie, verstrekt overeenkomstig paragraaf 1, 1° en 2°, moet binnen drie maanden schriftelijk aan de OVAM worden meegedeeld."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-f53b9a1e3c385021bcc45eb5","versionId":"1285966","versionStart":"2017-02-23","quote":"Enig artikel. Het niet voldoen aan of het geen gevolg geven aan de onderstaande wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een milieu-inbreuk :"},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-56d4f60618900aa840de1e5d","versionId":"1285966","versionStart":"2017-02-23","quote":"5.2.8.4, § 1, 1° tot en met 3°"},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-75176f4ffdc500ea78d222c6","versionId":"1285966","versionStart":"2017-02-23","quote":"5.2.8.4. § 2"},{"id":"e9","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"1° als dat nog niet eerder gebeurd is met toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, of van het besluit van de Vlaamse Regering van 17 maart 2000 houdende vaststelling van het verwijderingsplan voor pcb-houdende apparaten en de daarin aanwezige pcb's, zo snel mogelijk ten minste de volgende gegevens bezorgen aan de OVAM :"},{"id":"e10","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"Als die kennisgeving eerder is gedaan met toepassing van het besluit van 9 juli 1986 of van 17 maart 2000, worden daarbij de eventuele wijzigingen vermeld ten aanzien van de vroegere kennisgeving;"},{"id":"e11","sourceId":"flemish-vlarema-2012","passageId":"p-3111f2c840b02baaa6de3ca8","versionId":"1191420","versionStart":"2012-06-01","quote":"Voor sterkstroomcondensatoren geldt de drempel van 1 liter voor het totaal van de afzonderlijke onderdelen van een gecombineerd toestel."},{"id":"e12","sourceId":"flemish-vlarema-2012","passageId":"p-aa31101884c11e8409b33408","versionId":"1546414","versionStart":"2026-07-23","quote":"40° houder van pcb-houdende apparaten : de natuurlijke persoon of rechtspersoon die pcb's of een pcb-houdend apparaat in zijn bezit heeft;"},{"id":"e13","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7f3ee4ef34cf42ca67fcc971","versionStart":"2026-07-23","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:"},{"id":"e14","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a2544eca13cd09b72fab724f","versionStart":"2026-07-23","quote":"5.2.8.4. § 2 | Elke wijziging van de informatie, verstrekt overeenkomstig paragraaf 1, 1° en 2°, moet binnen drie maanden schriftelijk aan de OVAM worden meegedeeld."},{"id":"e15","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a2544eca13cd09b72fab724f","versionStart":"2026-07-23","quote":"5.2.8.4, § 1, 1° tot en met 3° | De houder van apparaten die pcb's bevatten, moet:"}],"actor":{"text":"The holder of PCB-containing devices (houder van pcb-houdende apparaten): the natural or legal person that has PCBs or a PCB-containing device in its possession.","evidenceIds":["e1","e12"]},"action":{"text":"Notify OVAM of the listed data, report changes, label devices and rooms, and have used PCBs removed and PCB devices cleaned or removed as soon as possible.","evidenceIds":["e9","e2","e3","e4"]},"conditions":[{"text":"The notification is due only if not made earlier under the royal decree of 9 July 1986 or the Flemish decree of 17 March 2000; it covers name and address, location and description of the devices and their PCB quantities, the quantities of PCBs and used PCBs held, and the dates and kinds of treatment or replacement performed or planned. Where an earlier notification exists, the changes since then are stated.","evidenceIds":["e9","e2","e10"]},{"text":"Labelling applies to every device containing more than 1 litre of PCBs and to the doors of rooms where such a device is located; for power capacitors the 1-litre threshold applies to the total of the separate parts of a combined unit; devices reasonably assumed to contain 0.05 to 0.005 % PCBs may carry a label 'verontreinigd met pcb's < 0,05 %'.","evidenceIds":["e3","e4","e11"]},{"text":"Failing to meet § 1, 1° to 3°, and § 2 is listed as an infringement (inbreuk) in annex 1, art. 24, to the Omgevingshandhavingsbesluit of 23 May 2025 (text from 23 July 2026); the same entries stood, as environmental infringements, in annex VIII to the 2008 enforcement decree as reproduced in the VLAREMA Codex item. § 1, 4° and 5° (removal and cleaning as soon as possible) are not in either list.","evidenceIds":["e13","e14","e15","e6","e7","e8"]}],"timing":[{"text":"Notification as soon as possible; any change in the information under § 1, 1° and 2° in writing within three months.","evidenceIds":["e9","e5"]}],"quantities":[{"text":"Labelling threshold: more than 1 litre of PCBs.","evidenceIds":["e3","e11"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 5.2.8.4 is shown in a single version (Codex version 1191420, from 1 June 2012, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The older infringement list is the text of annex VIII to the enforcement decree of 12 December 2008 as reproduced in the VLAREMA Codex item (annex 10.7, version from 23 February 2017); the decree date in its heading is blank in the source. The current list is annex 1 to the Omgevingshandhavingsbesluit of 23 May 2025 (see lk-b35272e3-2f28-42e6-9992-e1d41796d4b3 and lk-32b7c52c-c59e-4f59-8800-471756cac39b); its art. 24 in the archived text from 23 July 2026 still names art. 5.2.8.4, § 1, 1° to 3°, and § 2 (second reading by Fable, 10 December 2026). The amount of a fine and who imposes it were not examined.","A construction company is a holder only where it owns or keeps such devices (for example in its own premises); a contractor working near another holder's device does not take over the holder's duties under this article. Flie should not record PCB notifications as filed.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-8ad904c6-a2db-4486-bce6-1b96cabdb844

- inputSha256: `896f888e158010d8ede2229be02ade0adaeef297206c1215493d679e9aad9973`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-0641c17db5982d14f57acc9b (cited), gazette-1999-05-21-works-signalling-annexes/p-70e757faf10642c9b880ccfb (cited), gazette-1999-05-21-works-signalling-annexes/p-74e9eca71d87a283a22c3ade (context), gazette-1999-05-21-works-signalling-annexes/p-8f01a8b093aaf17488b7d8b8 (context), gazette-1999-05-21-works-signalling-annexes/p-95eacb4181f3c5b0b762b9b6 (cited), gazette-1999-05-21-works-signalling-annexes/p-1ce1bf5a282d87e020e7b698 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), gazette-1999-05-21-works-signalling-annexes/p-54296e676f09d4a8ced7b778 (context), road-code-1975/p-b3f415516615927788474732 (context), road-code-1975/p-2b1dedac0bcd49515cca219d (cited), road-code-1975/p-51edaa91f897d024451bb8b5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8ad904c6-a2db-4486-bce6-1b96cabdb844","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works on the public road, art. 1.1-1.2 (Gazette 21 May 1999): signalling is placed with the greatest care and kept identifiable for the whole works; the Road Code art. 78.1.1 authorisation may add signs, must be on the site and is shown on every request of the competent authority; works may start only once the signalling is placed","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"1.1. La signalisation des chantiers doit être assurée avec le plus grand"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"soin et maintenue, pendant toute la durée des travaux dans un état de"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"1.2.1. En vue de garantir la sécurité de la circulation, l’autorisation"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"prévue à l’article 78.1.1. du règlement général sur la police de la"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"L’autorisation doit se trouver sur le chantier, et doit être présentée à"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"De toelating moet zich op het werk bevinden en vertoond worden op"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"1.2.2. Les travaux ne peuvent commencer que si la signalisation a été"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"Art. 13. Le présent arrêté entre en vigueur le premier jour du"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"deuxième mois qui suit sa publication au Moniteur belge, à l’exception"},{"id":"e10","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0641c17db5982d14f57acc9b","quote":"CHAPITRE Ier. — Signalisation des chantiers HOOFDSTUK I. — Signaleren van werken"},{"id":"e12","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"78.1.1. Het signaleren van de op de openbare weg aangebrachte werken valt ten laste van diegene die de werken uitvoert."}],"actor":{"text":"Whoever carries out works on the public road: art. 78.1.1 of the Road Code puts the signalling of works on the person who carries them out (chapter I, signalling of works; the decree itself speaks of the signalling of the works and of the authorisation under art. 78.1.1).","evidenceIds":["e1","e3","e4","e11","e12"]},"action":{"text":"Place the signalling of the works with the greatest care and keep it, for the whole duration of the works, clean enough to stay identifiable for road users; keep the authorisation on the site and show it on every request of the competent authority.","evidenceIds":["e1","e2","e5","e6"]},"conditions":[{"text":"The art. 78.1.1 authorisation may, to ensure traffic safety, prescribe road signs in addition to those the decree imposes.","evidenceIds":["e3","e4"]}],"timing":[{"text":"The works may begin only when the signalling has been placed.","evidenceIds":["e7"]},{"text":"The decree enters into force on the first day of the second month after its publication (21 May 1999), except arts. 3 to 7 (see the entry-into-force proposition of this batch).","evidenceIds":["e8","e9"]},{"text":"The Justel consolidation notes its repeal for the Walloon Region from 1 March 2021.","evidenceIds":["e10"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Second reading, 10 December 2026, against the saved texts: the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020, arts. 72 and 73) repeals this decree for the Walloon Region from 1 March 2021. The Flemish traffic regulation of 19 July 2024 (arts. 61 and 62) and the Brussels decree of 29 August 2024 on the Brussels code of the public road (arts. 25 and 26) repeal only the royal decree of 1 December 1975, from 1 June 2027, and do not name this decree; the saved Road Code (road-code-1975) still holds art. 78 for Flanders and Brussels. No saved text repeals this decree for Flanders or Brussels, but the Justel copy stops at 11 February 2021, so a later repeal cannot be excluded from the saved texts, and what becomes of the decree on 1 June 2027 is not stated in them.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Chapter I (signalling of works) starts in passage p-0641c17db5982d14f57acc9b; the consolidated title passage p-63e386793d173c824a48ba9a belongs to another source and is cited as context.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."]}
```

## lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b

- inputSha256: `b79bf9ead81ca2d3d14d6f4143e0b409a5404be6bc18e0c435a797e9d1b8bf49`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-b5f38303d781b1e33c4870de (context), gazette-1999-05-21-works-signalling-annexes/p-799b0716c296a5594799a738 (cited), gazette-1999-05-21-works-signalling-annexes/p-6de9f5236a44d627fa66a190 (cited), gazette-1999-05-21-works-signalling-annexes/p-83a9a8b91f280c6dce20e0ca (cited), gazette-1999-05-21-works-signalling-annexes/p-0c39dca13f7374ce97830588 (cited), gazette-1999-05-21-works-signalling-annexes/p-2fb153a2790d0335b2c51943 (cited), gazette-1999-05-21-works-signalling-annexes/p-fe7f43632671ad69e38165a7 (cited), gazette-1999-05-21-works-signalling-annexes/p-7cbed7efae4cd2649f609b53 (cited), gazette-1999-05-21-works-signalling-annexes/p-5fb78e4aabd41adbba7c7986 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 3 (category 2: roads above 50 up to 90 km/h; Gazette 21 May 1999): A31 at 400 m (strongly hindering) or 300 m (hardly hindering) and at 150 m with a 50 km/h C43 (optional for hardly hindering works) announced at 200 m; an annex 4 barrier with a D1 sign with its lower edge at least 1.50 m above the ground and at least three amber flashing lights at most 1 m apart; cones by day where the barrier does not close access; lateral beacons at most 30 m apart; a pedestrian and cyclist corridor of 1.50 m or 2 m, exceptionally 1 m","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"b) Le signal A31 est placé à 400 m et complété par un panneau"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"d) Un signal C43 limitant la vitesse à 50 km/h est placé au-dessous du"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6de9f5236a44d627fa66a190","quote":"f) Lorsque le nombre de bandes de circulation diminue ou lorsque les"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6de9f5236a44d627fa66a190","quote":"Les balises sont espacées de 10 m au maximum."},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"Un signal D1 dont la flèche est inclinée à environ 45° vers le sol est"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"sont fixés à une distance maximale d’un mètre l’un de l’autre. Le"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"nombre de feux ne peut être inférieur à trois."},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"soustraite à la circulation, des cônes de trafic sont placés pendant le jour"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0c39dca13f7374ce97830588","quote":"Ces dispositifs de balisage sont espacés au maximum de 30 m; ils"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0c39dca13f7374ce97830588","quote":"a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe7f43632671ad69e38165a7","quote":"Ce signal C43 limitant la vitesse à 50 km/h est annoncé à 200 m par"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"- d’au moins 1,50 m lorsqu’une seule de ces catégories d’usagers doit"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"- d’au moins 2 m lorsque tant les piétons que les cyclistes et les"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"possible, la largeur du couloir peut être réduite à 1 m."},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2fb153a2790d0335b2c51943","quote":"b) Le signal A31 est placé à 300 m et complété par un panneau"},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"Art. 3. Chantiers de 2ème catégorie."},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0c39dca13f7374ce97830588","quote":"d) Si l’emplacement du chantier est tel que la circulation est interdite"},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2fb153a2790d0335b2c51943","quote":"150 m. Un signal C43 limitant la vitesse à 50 km/h peut être placé"},{"id":"e19","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"au-dessus de la barrière; son bord inférieur se trouve au moins"},{"id":"e20","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"1,50 m du sol."}],"actor":{"text":"Whoever signals category 2 works (roads above 50 km/h and at most 90 km/h).","evidenceIds":["e16"]},"action":{"text":"Place the advance, start, lateral and end signalling art. 3 prescribes.","evidenceIds":["e1","e5","e9","e10"]},"conditions":[{"text":"Where lanes are reduced or shifted, an F79-F85 sign stands 500 m before the A31 and guidance beacons start 50 m before the works, unless a single lane serves both directions under B19/B21 signs or traffic lights.","evidenceIds":["e3","e4"]},{"text":"Where the barrier does not wholly close access to the closed part, traffic cones are placed by day in line with it; where traffic is forbidden in both directions, each end barrier carries a C3 sign.","evidenceIds":["e8","e17"]},{"text":"Where pedestrians, cyclists and moped riders must leave the pavement or cycle path for the carriageway (hardly hindering works), a corridor is laid out along the works.","evidenceIds":["e12","e13","e14"]}],"exceptions":[{"text":"In exceptional circumstances of the place the corridor may be reduced to 1 m.","evidenceIds":["e14"]}],"quantities":[{"text":"A31 at 400 m (strongly hindering) or 300 m (hardly hindering) with an additional panel, and an A31 or a more suitable danger sign at 150 m; a C43 50 km/h below the danger sign, announced at 200 m: for strongly hindering works it is placed unless the layout already required a lower speed, for hardly hindering works it may be placed; guidance beacons at most 10 m apart.","evidenceIds":["e1","e2","e4","e11","e15","e18"]},{"text":"Start barrier: D1 sign with its lower edge at least 1.50 m above ground, at least three amber flashing lights at most 1 m apart; lateral beacons at most 30 m apart; F47 about 25 m beyond the end.","evidenceIds":["e5","e6","e7","e9","e10","e19","e20"]},{"text":"Corridor at least 1.50 m for one category of users, at least 2 m where pedestrians, cyclists and moped riders share it.","evidenceIds":["e12","e13"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Passages p-799b0716c296a5594799a738 and p-2fb153a2790d0335b2c51943 lie outside the assigned packages and are cited as context. Distances are approximate and may be adapted to the layout of the place (art. 3.1.1 a).","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."]}
```

## lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca

- inputSha256: `b020e174f42b3a2152ed35d15588ddf41ecc42e4fa2be17e4944ca24e0caf2a5`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-2d82e6bc6c0281869adb73c7 (context), gazette-1999-05-21-works-signalling-annexes/p-6ae3b66b74e5c5141ee5f802 (cited), gazette-1999-05-21-works-signalling-annexes/p-358d5d5aeee477c8ed7d255b (cited), gazette-1999-05-21-works-signalling-annexes/p-3c2e457e9d1161d6c5ca4977 (cited), gazette-1999-05-21-works-signalling-annexes/p-33665e62bddd6c5a99a1280e (cited), gazette-1999-05-21-works-signalling-annexes/p-b5181ad4f03523b5b29a6329 (cited), gazette-1999-05-21-works-signalling-annexes/p-abafdf72cefc4c0239451b28 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 5 (category 4: works off the carriageway that endanger pedestrians, cyclists and moped riders; Gazette 21 May 1999): A31 with additional panel 50 m before the works, an annex 4 barrier with at least one amber flashing light, a corridor of 1.50 m or 2 m (exceptionally 1 m), a solid device or protective net where the level difference exceeds 0.20 m, otherwise cones at most 5 m apart and at least 0.40 m high; works shorter than about 20 m fenced over their whole length; a 1.00 m corridor on verges used by pedestrians","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"5.1. L’emplacement du chantier oblige les piétons, les conducteurs de"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"l’annexe 1 au présent arrêté, est placé à 50 m du début du chantier."},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"du chantier. Au moins un feu jaune-orange clignotant doit être placé sur"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"- d’au moins 1,50 m lorsqu’une seule de ces catégories d’usagers doit"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"possible, la largeur du couloir peut être réduite à 1 m."},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"c) Lorsque la différence de niveau entre le chantier et l’endroit où les"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"trouvent, est de plus de 0,20 m, soit un dispositif suffisamment solide,"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"Ils sont espacés au maximum de 5 m."},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"Ils ont une hauteur minimale de 0,40 m."},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3c2e457e9d1161d6c5ca4977","quote":"5.2. L’emplacement du chantier n’oblige pas les piétons, les cyclistes"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3c2e457e9d1161d6c5ca4977","quote":"roues disposent d’un couloir d’au moins 1,00 m."},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"5.2.2. Chantiers qui sont établis sur une distance de moins de 20 m"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"environ : tout le chantier est balisé soit par un dispositif suffisamment"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"5.3.2° Un couloir d’au moins 1,00 m de largeur doit rester disponible"},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"Art. 5. Chantiers de 4ème catégorie."},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-33665e62bddd6c5a99a1280e","quote":"largeur du chantier. Au moins un feu jaune-orange clignotant est placé"},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"d) La signalisation latérale est éclairée de manière adéquate au moyen"},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"- d’au moins 2 m lorsque tant les piétons que les cyclistes et les"}],"actor":{"text":"Whoever signals category 4 works (outside the carriageway but dangerous for pedestrians, cyclists and moped riders).","evidenceIds":["e15"]},"action":{"text":"Place the advance sign, the start barrier, the corridor and the lateral protection art. 5 prescribes, and light the lateral signalling adequately with white or yellowish lamps.","evidenceIds":["e2","e3","e17"]},"conditions":[{"text":"Art. 5.1 applies where the works force pedestrians, cyclists and moped riders to leave the pavement or cycle path without using the carriageway.","evidenceIds":["e1"]},{"text":"Art. 5.2 applies where they need not leave it; its lighter signalling may be used only if they keep a corridor of at least 1.00 m, otherwise art. 5.1 applies. Works longer than about 20 m then carry an annex 4 device across the width with at least one amber flashing light.","evidenceIds":["e10","e11","e16"]},{"text":"Works shorter than about 20 m are fenced over their whole length by a sufficiently rigid device or a protective net and adequately lit.","evidenceIds":["e12","e13"]},{"text":"Works on verges that pedestrians must use for lack of a pavement keep a corridor of at least 1.00 m for pedestrians.","evidenceIds":["e14"]}],"exceptions":[{"text":"In exceptional circumstances of the place the art. 5.1 corridor may be reduced to 1 m.","evidenceIds":["e5"]}],"quantities":[{"text":"A31 with additional panel 50 m before the works; at least one amber flashing light on the start barrier; corridor at least 1.50 m (one category of users) or 2 m (shared).","evidenceIds":["e2","e3","e4","e18"]},{"text":"Level difference above 0.20 m: a sufficiently solid device or protective net over the whole length; below 0.20 m: type II cones at most 5 m apart and at least 0.40 m high.","evidenceIds":["e6","e7","e8","e9"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."]}
```

## lk-9479acc3-a5b9-4e11-b73b-dd654ad03018

- inputSha256: `31d37af201fcee3b8e7992c7bbab3d0566833c9759384c96d9d2b4c39cc8c3e8`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-21b74f3016156e42ccc442db (cited), gazette-1999-05-21-works-signalling-annexes/p-e439fe66e9b0c0a79eeda02c (cited), gazette-1999-05-21-works-signalling-annexes/p-c9a0b0afb2cccae62f3dca47 (context), gazette-1999-05-21-works-signalling-annexes/p-2e0535d7bea36be3f5554f05 (context), road-code-1975/p-b3f415516615927788474732 (context), road-code-1975/p-2b1dedac0bcd49515cca219d (cited), road-code-1975/p-51edaa91f897d024451bb8b5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9479acc3-a5b9-4e11-b73b-dd654ad03018","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 10 (obstacles; Gazette 21 May 1999): without prejudice to arts. 51 and 78.2 of the Road Code, the most appropriate measures are taken to ensure traffic safety, and between dusk and dawn or when visibility is below about 200 m obstacles are signalled by lights of sufficient intensity","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e439fe66e9b0c0a79eeda02c","quote":"Art. 10. Sans préjudice des dispositions des articles 51 et 78.2. du"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e439fe66e9b0c0a79eeda02c","quote":"règlement général sur la police de la circulation routière, les mesures les"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e439fe66e9b0c0a79eeda02c","quote":"plus appropriées doivent être prises pour garantir la sécurité de la"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e439fe66e9b0c0a79eeda02c","quote":"distance d’environ 200 m, les obstacles sont signalés par des feux"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e439fe66e9b0c0a79eeda02c","quote":"d’intensité lumineuse suffisante."},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-21b74f3016156e42ccc442db","quote":"CHAPITRE II. — Obstacles HOOFDSTUK II. — Verkeersbelemmeringen"},{"id":"e7","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"78.2. De verkeersbelemmeringen moeten worden gesignaleerd :"},{"id":"e8","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"- hetzij door de overheid die het beheer van de openbare weg heeft, wanneer het een belemmering betreft die niet te wijten is aan de daad van een derde;"},{"id":"e9","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"- hetzij door hem die de belemmering in het leven geroepen heeft."}],"actor":{"text":"Whoever must signal an obstacle on the public road (chapter II, obstacles): under art. 78.2 of the Road Code the authority managing the road where the obstacle is not a third party's doing, otherwise the person who created the obstacle.","evidenceIds":["e6","e7","e8","e9"]},"action":{"text":"Take the most appropriate measures to ensure traffic safety.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Between nightfall and daybreak, and whenever one can no longer see clearly up to about 200 m, obstacles are also signalled by lights of sufficient intensity.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Visibility threshold of about 200 m.","evidenceIds":["e4"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Art. 10 itself does not say who is responsible; the actor comes from art. 78.2 of the Road Code, read in the saved consolidation (road-code-1975, text updated to 16 October 2026), which adds that the road authority acts and may recover its costs where the person who created the obstacle fails to. Art. 51 of the Road Code concerns broken-down vehicles and fallen loads. That copy marks art. 78 repealed for the Walloon Region from 1 January 2019, and the Road Code is repealed from 1 June 2027; the Flemish traffic regulation, art. 56, restates art. 78.2 from that day.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."]}
```

## lk-a4a83b26-b1ae-4b8c-88b6-179ee01ee835

- inputSha256: `96cebf3bb93f93058a4306283d7b33cd8c7d6344b77f557b51690694986f1293`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-95eacb4181f3c5b0b762b9b6 (context), gazette-1999-05-21-works-signalling-annexes/p-1ce1bf5a282d87e020e7b698 (cited), gazette-1999-05-21-works-signalling-annexes/p-c7e38de9a5f7d8b912cd683c (cited), gazette-1999-05-21-works-signalling-annexes/p-6e9d560e1337896a45a04f42 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a4a83b26-b1ae-4b8c-88b6-179ee01ee835","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, annexes 2 and 3 (text parts only; Gazette 21 May 1999): beacons placed left and right of the driver for the same works are of the same type; the annex 3 signalling devices have red-white frames, their top edge about 4.70 m above the ground for category 1 works and 3.50 to 4.0 m for other works, amber frame lights flashing alternately and white arrow lights","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1ce1bf5a282d87e020e7b698","quote":"Pour la signalisation d’un même chantier, le balisage qui est placé à"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1ce1bf5a282d87e020e7b698","quote":"droite ou à gauche du conducteur, doit être du même type."},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c7e38de9a5f7d8b912cd683c","quote":"Les bandes du cadre du dispositif sont alternativement rouges et"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c7e38de9a5f7d8b912cd683c","quote":"- 4,70 m du sol pour les chantiers de 1ère catégorie;"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c7e38de9a5f7d8b912cd683c","quote":"- entre 3,50 m et 4,0 m du sol pour les autres chantiers;"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c7e38de9a5f7d8b912cd683c","quote":"Les feux placés sur le cadre sont de couleur jaune-orange et"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c7e38de9a5f7d8b912cd683c","quote":"Les feux qui forment la flèche dans le dispositif sont de couleur"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1ce1bf5a282d87e020e7b698","quote":"ANNEXE 2 BIJLAGE 2"}],"actor":{"text":"Whoever signals works with the beacons of annex 2 and the signalling devices of annex 3.","evidenceIds":["e8"]},"action":{"text":"Use beacons of the same type on both sides of the driver for the same works, and set the annex 3 devices at the prescribed height with the prescribed lights.","evidenceIds":["e1","e2","e3","e4","e5"]},"quantities":[{"text":"Top edge of the annex 3 devices about 4.70 m above the ground for category 1 works, and between 3.50 m and 4.0 m for other works.","evidenceIds":["e4","e5"]},{"text":"Frame lights amber, flashing alternately; arrow lights white, switching on and off at short intervals.","evidenceIds":["e6","e7"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Only the few text lines around the annex drawings are extracted; dimensions, shapes and the device types themselves are in the images (annexes 1 and 2 are images only, as the owner-decisions list records).","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."]}
```

## lk-c14d8b30-381e-47d6-9d09-a06f6dbc7891

- inputSha256: `8200eb09f442cd3f57e3323563bdd3b5c489473e6a0092ac78d8400d05af90d3`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-70e757faf10642c9b880ccfb (context), gazette-1999-05-21-works-signalling-annexes/p-74e9eca71d87a283a22c3ade (cited), gazette-1999-05-21-works-signalling-annexes/p-a5af106413a10011a784f2ca (cited), gazette-1999-05-21-works-signalling-annexes/p-2370dc931f62dac1d304ba39 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c14d8b30-381e-47d6-9d09-a06f6dbc7891","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 1.5 (Gazette 21 May 1999): road signs, signalling material and the yellow-on-black panels with the name and telephone number of the person responsible for the signalling are removed as soon as the works end; outside working hours (evenings, weekends, interruptions) signs no longer needed are effectively covered or removed","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"1.5.1. La signalisation routière est, conformément aux dispositions de"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"routière, enlevée dès que les travaux sont terminés. Il en est de même"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"du matériel de signalisation et des panneaux indiquant en jaune sur"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"fond noir, le nom du responsable de la signalisation et son numéro de"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-a5af106413a10011a784f2ca","quote":"1.5.2. En dehors des heures de travail, notamment le soir ainsi que"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-a5af106413a10011a784f2ca","quote":"pendant les week-ends et chaque fois que les travaux sont interrompus"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-a5af106413a10011a784f2ca","quote":"sont masqués efficacement ou enlevés."}],"actor":{"text":"Whoever signals works on the public road under the decree.","evidenceIds":["e1"]},"action":{"text":"Remove the road signs, the signalling material and the panels showing the responsible person's name and telephone number as soon as the works are finished, in line with art. 78.1.2 of the Road Code.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Outside working hours, in particular in the evening, at weekends and whenever the works are interrupted for a period, signs that are no longer needed are effectively covered or removed.","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"Removal is due as soon as the works are finished.","evidenceIds":["e2"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."]}
```

## lk-cb40d343-1559-4359-9d51-a88bb8cf3523

- inputSha256: `c5d30b8c9c946ea1e0318e8a34d4c926ef0a2afc68c3483dccf38269af7fda72`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-fe92a0dae3019b6b5e8f0765 (context), gazette-1999-05-21-works-signalling-annexes/p-c545f8a5c2e7f2eaa0c373cb (cited), gazette-1999-05-21-works-signalling-annexes/p-c81efdf71928faffcbc33b91 (cited), gazette-1999-05-21-works-signalling-annexes/p-be33f0ce8664a4fe4ceca007 (cited), gazette-1999-05-21-works-signalling-annexes/p-2b5d804f324a3533c929530e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cb40d343-1559-4359-9d51-a88bb8cf3523","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 7 (category 6: mobile works; Gazette 21 May 1999): the works vehicle carries front and rear red-white stripes at least 0.10 m wide at about 45° (or a panel at least 0.50 m high), at least two amber flashing lights and an A31 sign of at least 0.70 m; above 50 km/h a D1 (and F21) sign; above 90 km/h a type II annex 3 device and a warning vehicle about 500 m ahead; a vehicle that cannot carry the equipment is escorted by a safety vehicle","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"7.1. Chantiers réalisés totalement ou en partie sur la chaussée et/ou"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"sur la piste cyclable et à moins de 0,50 m du bord de celle-ci."},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"arrière, pourvu de bandes alternées de couleur rouge et blanche de"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"0,10 m de largeur au minimum et inclinées d’environ 45° par rapport à"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"moins 1,00 m2 divisée en bandes ou si la hauteur de ces bandes est"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"- d’au moins deux feux jaune-orange clignotants, placés au-dessus du"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"- d’un signal A31 dirigé vers le trafic concerné; le côté de ce signal ne"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"peut être inférieur à 0,70 m et son bord inférieur, dans la mesure du"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"7.1.2° De plus, si la vitesse maximale autorisée est supérieure à"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"7.1.3° Si la vitesse maximale autorisée est supérieure à 90 km à"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"Ce véhicule est annoncé à environ 500 m par un véhicule de"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"7.2. Le véhicule qui est utilisé pour des chantiers en dehors de la"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"7.3. S’il n’est pas possible de munir le véhicule utilisé sur le chantier"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"de l’équipement prévu ci-dessus, il est accompagné d’un véhicule de"},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"Art. 7. Chantiers de 6ème catégorie."},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"inférieure à 0,50 m, un panneau d’au moins 0,50 m de hauteur et d’une"},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"7.4. Les véhicules utilisés pour la viabilité hivernale des routes sont"}],"actor":{"text":"Whoever carries out category 6 (mobile) works with a works vehicle.","evidenceIds":["e15"]},"action":{"text":"Equip the works vehicle with the stripes, flashing lights and signs art. 7 prescribes for the road's speed.","evidenceIds":["e3","e6","e7"]},"conditions":[{"text":"Art. 7.1 covers works wholly or partly on the carriageway or cycle path, or less than 0.50 m from its edge; a vehicle used for works at least 0.50 m from the edge is equipped as in art. 7.1.1.","evidenceIds":["e1","e2","e12"]},{"text":"Roads above 50 km/h and up to 90 km/h: a D1 sign showing the mandatory direction is added (and an F21 sign where traffic may pass on both sides).","evidenceIds":["e9"]},{"text":"Roads above 90 km/h: the vehicle carries the type II device of annex 3 and is announced about 500 m ahead by a warning vehicle carrying the type I device with A31.","evidenceIds":["e10","e11"]},{"text":"Winter maintenance vehicles carry at least two amber flashing lights on top (art. 7.4).","evidenceIds":["e17"]}],"exceptions":[{"text":"If the works vehicle cannot carry the prescribed equipment, it is accompanied by a safety vehicle that does.","evidenceIds":["e13","e14"]}],"quantities":[{"text":"Front and rear red-white stripes at least 0.10 m wide at about 45°; where the vehicle offers less than 1.00 m² of stripes or stripes less than 0.50 m high, a striped panel at least 0.50 m high and about the vehicle's width.","evidenceIds":["e3","e4","e5","e16"]},{"text":"At least two amber flashing lights on top; A31 side at least 0.70 m, lower edge where possible at least 1.50 m above ground.","evidenceIds":["e6","e7","e8"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-materials-decree-2011 p-5b2e09cbbd418d8e242be6c2 (context by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
§ 3. Als een afwijking overeenkomstig paragraaf 1 werd toegestaan, kan de Vlaamse Regering die afwijking na advies van de OVAM en overeenkomstig paragraaf 2 herzien in functie van gewijzigde technische, economische of sociale omstandigheden of in functie van gewijzigde inzichten in effecten op milieu en gezondheid.
```

### flemish-materials-decree-2011 p-6e0b408765cfe8e106438e83 (cited by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
§ 1. Ondernemingen en inrichtingen die op beroepsmatige basis afvalstoffen inzamelen of vervoeren, afvalstoffenmakelaars en -handelaars, alsook ondernemingen en inrichtingen die afvalstoffen verwerken en meldingsplichtig zijn overeenkomstig artikel 11, moeten zich laten opnemen in een register.
De Vlaamse Regering kan nadere regels vaststellen voor de registratieplicht en de opmaak van het register, vermeld in het eerste lid.
```

### flemish-materials-decree-2011 p-f7c23b2c06f732b2ad85c1bb (context by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
§ 2. De Vlaamse Regering kan met het oog op het bereiken van de doelstellingen, vermeld in artikel 4, voorwaarden opleggen aan :
1° de onderneming of inrichting die afvalstoffen inzamelt, vervoert of regelingen treft voor hun nuttige toepassing of verwijdering;
2° de afvalstoffenhandelaars of -makelaars.
De voorwaarden, vermeld in het eerste lid, kunnen ook betrekking hebben op de wijze van inzameling en vervoer.
```

### flemish-vlarema-2012 p-77b86ac4a5256143eb42db1e (context by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
73° regeneratie van afvalolie : iedere recyclingshandeling waardoor basisoliën kunnen worden geproduceerd door raffinage van afvalolie, in het bijzonder door uit die olie de verontreinigende stoffen, oxidatieproducten en additieven te verwijderen;
74° reiniging van pcb-houdende apparaten : het geheel van werkzaamheden waardoor een pcb-houdend apparaat opnieuw gebruikt, gerecycleerd of onder veilige omstandigheden verwijderd kan worden. De vervanging, namelijk de werkzaamheden waarbij pcb's worden vervangen door een passende vloeistof die geen pcb's bevat, wordt ook als reiniging beschouwd;
74° /1 risicohoudende medische afvalstoffen die in aanmerking komen voor decontaminatie : alle risicohoudende medische afvalstoffen, behalve als ze zijn opgenomen in de lijst, vermeld in bijlage 5.2.3.C;
75° ruimingsspecie : ruimingsspecie als vermeld in artikel 2, 36°, van het Bodemdecreet;
76° ...;
77° ...;
77° /1 sorteerinrichting voor bouw- en sloopafval: een vergunde inrichting voor het uitsorteren van bouw- en sloopafval via een aparte installatie. De sortering is een aparte activiteit en vindt plaats voor het eventuele breekproces;
77° /2 sluikstorten: het bewust ontwijken van de huishoudelijke afvalophaling of bedrijfsafvalophaling door afvalstoffen achter te laten of te storten op niet-reglementaire plaatsen, tijdstippen of in de foute recipiënten;
78° sorteerzeefgranulaat: gerecycleerd granulaat met d ≥ 4mm en Dmax ≤ 80 mm dat verkregen is na het uitsorteren, afzeven en kalibreren van puin met fysische verontreiniging of met asbestverdachte materialen. Het sorteerzeefgranulaat is afkomstig van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
78°/1 sorteerzeefpuin: afgezeefde grove inerte puinfractie met een korrelmaat groter dan 20 mm die verkregen is na het uitsorteren van puin met fysische verontreinigingen of asbestverdachte materialen, en die afkomstig is van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
78/1/1° stalmest: mest als vermeld in artikel 3, §5, 19°, van het Mestdecreet;
79° sorteerzeefzand: gerecycleerd granulaat met Dmax = 20 mm dat verkregen is bij het uitsorteren van puin met fysische verontreinigingen en asbestverdachte materialen, en dat afkomstig is van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
79° /1 thuisverzorging: de geneeskundige of diergeneeskundige behandelingen in het huis van de belanghebbende, verstrekt door de beoefenaar van een geneeskundig beroep, al dan niet in georganiseerd verband;
80° ...;
81° titel II van het VLAREM : het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
82° tussenhandelaar : iedere natuurlijke persoon of rechtspersoon die producten verdeelt aan één of meer eindverkopers of andere tussenhandelaars in het Vlaamse Gewest;
83° vergisting : gecontroleerd afbraakproces door micro-organismen van organisch-biologisch afval en ander organisch-biologisch materiaal in afwezigheid van zuurstof waardoor biogas en een gehomogeniseerd product (het digestaat) worden gevormd;
83°/0 verordening (EU) 2023/1542: verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG;
83°/0/1 verordening (EU) 2024/1157: verordening (EU) 2024/1157 van het Europees Parlement en de Raad van 11 april 2024 betreffende de overbrenging van afvalstoffen, tot wijziging van de Verordeningen (EU) nr. 1257/2013 en (EU) 2020/1056 en tot intrekking van Verordening (EG) nr. 1013/2006;
83°/0/2 verordening (EU) 2019/1020: verordening (EU) 2019/1020 van het Europees Parlement en de Raad van 20 juni 2019 betreffende markttoezicht en conformiteit van producten en tot wijziging van Richtlijn 2004/42/EG en de Verordeningen (EG) nr. 765/2008 en (EU) nr. 305/2011.
```

### flemish-vlarema-2012 p-1e5fa9937a4ce347a11bc178 (cited by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
83° /1 verstoking: een procedé als vermeld in bijlage 1, 41, van de verordening (EU) 142/2011 van de Commissie van 25 februari 2011 tot uitvoering van verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot uitvoering van Richtlijn 97/78/EG van de Raad wat betreft bepaalde monsters en producten die vrijgesteld zijn van veterinaire controles aan de grens krachtens die richtlijn;
84° vervoer van afvalstoffen : afvalstoffen van de ene plaats naar de andere brengen over de openbare weg, spoorweg, waterweg, via luchtvaart of via pijpleiding;
85° vervoerder van afvalstoffen : de natuurlijke persoon of rechtspersoon die in opdracht van derden beroepsmatig afvalstoffen vervoert. Beroepsmatig houdt in dat afvalstoffen worden vervoerd in het kader van een professionele activiteit, ongeacht of deze professionele activiteit exclusief bestaat uit het vervoer en de inzameling van afvalstoffen of bestaat uit het, al dan niet occasioneel, inzamelen en vervoeren van afvalstoffen als onderdeel van een bredere professionele activiteit;
86° ...;
87° VLAREBO : het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;
87° /1 ...;
88° vormgegeven bouwstof: een bouwstof die:
a) een proefstuk kan omvatten waarvan de afmeting van twee van de drie dimensies groter dan 40 millimeter is;
b) een druksterkte heeft van minstens 9,0 N/mm2, bepaald volgens de proefmethode uit de NBN-reeksen, aangepast aan het eindproduct;
89° wegwerpluier: luier die bestemd is voor eenmalig gebruik, of delen ervan;
89° /1 zeefzand van asfalt : brekerzeefzand en brekerzand van asfalt bekomen voor en na het breken of zeven van het asfaltpuin en freesasfalt;
90° zuiveringsslib :
a) slib dat afkomstig is van zuiveringsinstallaties voor huishoudelijk of stedelijk afvalwater;
b) slib dat afkomstig is van zuiveringsinstallaties voor bedrijfsafvalwater;
91° zwerfvuil : klein vast afval dat terug te vinden is op een niet daarvoor bestemde plaats.
92°...;
93° ...;
94° ...;
95° ...
```

### flemish-vlarema-2012 p-9b9d4d2c74ca966eba96fb16 (context by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
§3. Voor de toepassing van onderafdeling 3.4.2 van hoofdstuk 3 en onderafdeling 5.2.4 van hoofdstuk 5 wordt verstaan onder :
1° demontage-informatie : alle informatie die voor een doelmatige en milieuvriendelijke verwerking van een afgedankt voertuig noodzakelijk is. De informatie is opgenomen in handboeken of is beschikbaar in elektronische vorm;
2° hergebruik : elke handeling waarbij onderdelen of vloeistoffen van een afgedankt voertuig voor hetzelfde doel worden gebruikt als waarvoor ze initieel geconcipieerd werden;
3° hergebruiken : het uitvoeren van elke handeling waarbij onderdelen of vloeistoffen van een afgedankt voertuig voor hetzelfde doel worden gebruikt als waarvoor ze initieel geconcipieerd werden;
4° recycleren : terugwinnen van materialen en grondstoffen, afkomstig van de verwerking van afgedankte voertuigen, in het oorspronkelijke productieproces dat aan de basis lag van de afvalstoffen, of in een ander productieproces, niet inbegrepen de terugwinning van energie. In dit kader betekent terugwinning van energie het gebruik van brandbare afvalstoffen om energie op te wekken door directe verbranding met of zonder andere afvalstoffen, maar met terugwinning van warmte;
5° recycling : de handeling van het recycleren;
6° shredder : toestel dat voor het stuktrekken of versnijden van afgedankte voertuigen wordt gebruikt, ook om direct recycleerbaar schroot te verkrijgen;
7° voertuig : voertuigen die onder categorie M1 of N1 vallen, vermeld in Verordening (EU) 2018/858 van het Europees Parlement en de Raad van 30 mei 2018 betreffende de goedkeuring van en het markttoezicht op motorvoertuigen en aanhangwagens daarvan en systemen, onderdelen en technische eenheden die voor dergelijke voertuigen zijn bestemd, tot wijziging van Verordeningen (EG) nr. 715/2007 en (EG) nr. 595/2009 en tot intrekking van Richtlijn 2007/46/EG, alsmede driewielige motorvoertuigen als vermeld in Verordening (EU) 168/2013 van het Europees Parlement en de Raad van 15 januari 2013 betreffende de goedkeuring van en het markttoezicht op twee- of driewielige voertuigen en vierwielers, met uitzondering van driewielers, ongeacht hoe het voertuig tijdens het gebruik werd onderhouden of gerepareerd en ongeacht of het werd uitgerust met door de producent geleverde onderdelen dan wel met andere onderdelen die als vervangings- of inbouwonderdeel in overeenstemming met de relevante gemeenschapsbepalingen of interne bepalingen werden aangebracht;
8° voertuigproducent : de voertuigfabrikant of de beroepsimporteur van een voertuig in een lidstaat van de Europese Unie.
§3/1. Voor de toepassing van onderafdeling 3.4.4 van hoofdstuk 3 en onderafdeling 5.2.5 van hoofdstuk 5 wordt verstaan onder:
1° actief implanteerbaar medisch hulpmiddel: een actief implanteerbaar medisch hulpmiddel als vermeld in het koninklijk besluit van 15 juli 1997 betreffende de actieve implanteerbare medische hulpmiddelen, dat EEA is;
2° afzondering: de manuele, mechanische, chemische of metallurgische behandeling die ervoor zorgt dat gevaarlijke stoffen, mengsels en onderdelen tijdens het verwerkingsproces in een identificeerbare stroom of als identificeerbaar deel van een stroom zijn afgescheiden. Stoffen, mengsels of onderdelen zijn identificeerbaar als zij kunnen worden gemonitord om te verifiëren dat zij worden verwerkt op een wijze die veilig is voor het milieu;
3° distributeur van EEA: elke natuurlijke persoon of rechtspersoon die deel uitmaakt van de toeleveringsketen en EEA op de markt brengt. Een distributeur van EEA kan tezelfdertijd een producent van EEA als vermeld in 16° zijn;
4° gebruikte EEA: EEA dat al is gebruikt, maar dat niet noodzakelijk een afvalstof is;
5° grote, niet-verplaatsbare industriële werktuigen: een groot geheel van machines, apparatuur en/of onderdelen die samenwerken voor een bepaalde toepassing, op een vaste plaats door vakmensen worden geïnstalleerd of afgebroken, en door vakmensen worden gebruikt en onderhouden in een industriële productieomgeving of een centrum voor onderzoek en ontwikkeling;
6° grote, vaste installatie: een grootschalig samenstel van diverse typen apparaten en eventueel andere hulpmiddelen die cumulatief voldoen aan de volgende voorwaarden:
a) ze wordt door vakmensen gemonteerd, geïnstalleerd en afgebroken;
b) ze is bestemd voor permanent gebruik als onderdeel van een gebouw of een structuur op een vooraf bepaalde en speciaal daarvoor bestemde plaats;
c) ze kan uitsluitend door dezelfde speciaal ontworpen apparatuur vervangen worden;
7° heel kleine afgedankte EEA: afgedankte EEA met buitenafmetingen van ten hoogste 25 cm;
```

### flemish-vlarema-2012 p-9d235f647e279acbd9d61269 (context by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
Het kwaliteitsborgingssysteem bevat naast maatregelen die de naleving van de algemene en specifieke voorwaarden uit deze onderafdeling garanderen, maatregelen die de naleving van andere voorwaarden voor specifieke afvalstoffen als vermeld in dit besluit, waarborgen.
Het kwaliteitsborgingssysteem is gebaseerd op het principe van risicoanalyse, integraal ketenbeheer, traceerbaarheid en zelfcontrole. De inzamelaar, afvalstoffenhandelaar of -makelaar moet zijn kwaliteitsborgingssysteem in al zijn vestigingen beschikbaar houden voor keuring en administratieve controle. Een kopie van het kwaliteitsborgingssysteem kan altijd opgevraagd worden voor administratieve controle. Het kwaliteitsborgingssysteem is van toepassing op alle exploitatiezetels van de inzamelaar, afvalstoffenhandelaar of -makelaar.
Het kwaliteitsborgingssysteem bevat minstens de volgende onderdelen :
1° een werkmethode die aangeeft op welke wijze getoetst wordt of de geaccepteerde afvalstoffen stroken met de eigen registratie als afvalstoffenhandelaar of -makelaar;
2° richtlijnen die aangeven hoe de aard, samenstelling en verpakking van de geaccepteerde afvalstoffen worden beoordeeld en bijgestuurd indien nodig;
3° een werkmethode die aangeeft op welke wijze verzekerd wordt dat de afvalstoffenproducenten de nodige inlichtingen krijgen over de afvalstoffen die zij verplicht gescheiden moeten aanbieden;
4° een werkmethode die weergeeft hoe een geschikte vervoerder gecontacteerd wordt naargelang de aard van de afvalstoffen en de wijze van aanbieding van de afvalstoffen;
5° een werkmethode die aangeeft op welke wijze de traceerbaarheid van de afvalstoffen van bij de afvalstoffenproducent over het vervoer tot bij de vergunde verwerker wordt verzekerd, met daarin onder meer richtlijnen voor het invullen van een identificatieformulier, de vermelding van het systeem dat de digitale identificatieformulieren aflevert en verspreidt een beschrijving van de manier waarop de administratieve medewerkers worden opgeleid en waarop ingeschakelde vervoerders worden geïnstrueerd om de digitale formulieren correct in te vullen;
6° een werkmethode die aangeeft op welke manier het afvalstoffenregister wordt bijgehouden, welke data dat register bevat en waar dat register ter inzage ligt;
7° een werkmethode die aangeeft op welke wijze wordt nagegaan dat de gekozen bestemmeling vergund of erkend is voor de aanvaarding van de aangeboden afvalstoffen;
8° een werkmethode die wettelijke bepalingen over de bestemmingsmogelijkheden en de verwerkingshiërarchie van de afvalstoffen omzet in richtlijnen voor de verantwoordelijke werknemers;
9° voor elk onderdeel van het kwaliteitsborgingssysteem een oplijsting van de verantwoordelijken.
```

### flemish-vlarema-2012 p-7ba4fac81b153dd72a1dfaca (cited by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
§ 1. De vervoerder van afvalstoffen moet beschikken over een registratie voor het vervoer van afvalstoffen, tenzij het een doorvoertransport van afvalstoffen door het Vlaamse Gewest betreft.
De vervoerder van afvalstoffen die wordt beschouwd als geregistreerd vervoerder overeenkomstig artikel 6.1.4.1. moet dit op vraag van de bevoegde autoriteit aantonen.
De OVAM stelt een register van de in het Vlaamse Gewest geregistreerde vervoerders van afvalstoffen ter beschikking via haar website.
```

### flemish-vlarema-2012 p-be01e6a2ede72a0d4baa74ad (context by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
§ 2. Gemeenten en verenigingen van gemeenten die huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen inzamelen, zijn van rechtswege geregistreerd als vervoerder van afvalstoffen.
De actoren, vermeld in artikel 6.1.1.2, §1, eerste lid, 5°, 6° en 7°, zijn uitgesloten van de registratieplicht als vervoerder van afvalstoffen.
```

### flemish-vlarema-2012 p-8c4d49dc9b4d69836b47340a (context by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
Naast de algemene voorwaarden, vermeld in deze afdeling, moeten inzamelaars, afvalstoffenhandelaars of -makelaars bijkomend :
1° informatie verstrekken aan de afvalstoffenproducenten over de afvalstoffen die verplicht gescheiden moeten worden aangeboden, als vermeld in artikel 4.3.2 en 4.3.4, en die afzonderlijk moeten worden gehouden bij de inzameling. Zij moeten daarbij informatie geven op maat van de individuele klant of minstens op maat van de sector;
1° /1 bij het inzamelen, het handelen of het makelen van bedrijfsrestval met de afvalstoffenproducent een contract afsluiten, met daarin duidelijke vermelding van de fracties, vermeld artikel 4.3.2, §1, en hun vooropgestelde inzamelwijze. Bij een aanpassing van de fracties vermeld artikel 4.3.2, §1 moet elke inzamelaar, afvalstoffenhandelaar of -makelaar van bedrijfsrestafval deze contracten met zijn klanten stapsgewijs aanpassen vanaf de inwerkingtreding van deze nieuwe bepalingen: minstens 50% van de contracten moeten aangepast zijn na één jaar, minstens 75% na twee jaar en 100% na drie jaar. Verder moet de inzamelaar, afvalstoffenhandelaar of -makelaar van bedrijfsrestafval handelen conform de bepalingen, vermeld in afdeling 5.5.;
1°/2 bij het inzamelen van papier- en kartonafval, houtafval, metaalafval, harde kunststoffen en folies in dezelfde recipiënt op de wijze, vermeld in artikel 4.3.2, met de afvalstoffenproducent een contract sluiten waarin de samengevoegde fracties worden gespecificeerd en waarin vermeld wordt dat de recipiënt geen andere afvalstoffen en geen bedrijfsrestafval mag bevatten, alsook de inhoud van de recipiënt overbrengen naar een vergunde sorteerinrichting waar de fracties volledig worden uitgesorteerd. Als de recipiënt andere fracties blijkt te bevatten dan vermeld in voorgaande zin, dan moet de inhoud van de recipiënt behandeld worden als bedrijfsrestafval;
2° beschikken over en werken volgens een geactualiseerd intern kwaliteitsborgingssysteem, indien zij gevaarlijk afval inzamelen of erin handelen of makelen;
3° het gemeentelijk politiereglement over de inzameling van het huishoudelijk textielafval naleven;
4° voldoen aan de kwartaalmeldingen in het materialeninformatiesysteem zoals bepaald in onderafdelingen 7.3.2 en 7.3.3.
Het eerste lid, 1° /1, is niet van toepassing als voldaan is aan de volgende cumulatieve voorwaarden:
1° het bedrijfsrestafval van de afvalstoffenproducent is vergelijkbaar naar aard, samenstelling en hoeveelheid met huishoudelijke afvalstoffen;
2° het bedrijfsrestafval van de afvalstoffenproducent wordt ingezameld in één ronde samen met huishoudelijk afval;
3° voor de inzameling van het bedrijfsrestafval worden de kosten aangerekend overeenkomstig artikel 10 van het Materialendecreet.
In afwijking van het eerste lid, 2°, geldt dat de OVAM niet hoeft te beschikken over een geactualiseerd intern kwaliteitsborgingssysteem en geen keuring hoeft te laten uitvoeren als vermeld in artikel 6.1.1.6, § 2, voor het inzamelen, handelen en makelen van afvalstoffen die afkomstig zijn van ambtshalve verwijderingen en ambtshalve saneringen die in opdracht van de OVAM worden uitgevoerd binnen het kader van haar decretale opdracht.
In afwijking van het eerste lid, 2°, geldt dat de kennisgever, vermeld in verordening (EU) 2024/1157, niet hoeft te beschikken over een geactualiseerd intern kwaliteitsborgingssysteem en geen keuring hoeft te laten uitvoeren als vermeld in artikel 6.1.1.6, § 2, voor de transporten waarvoor een goedgekeurde kennisgeving is gedaan.
De minister kan voor bepaalde niet-gevaarlijke afvalstoffen of voor bepaalde bedrijfssectoren specifieke voorwaarden vaststellen, waaronder de verplichting te beschikken over en te werken volgens een geactualiseerd intern kwaliteitsborgingssysteem.
```

### flemish-vlarema-2012 p-42d024095c1cc18de079bb61 (cited by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
De inzamelaar, afvalstoffenhandelaar of -makelaar die afvalstoffen inzamelt of handelt of makelt in afvalstoffen die vanuit of binnen het Vlaamse Gewest worden getransporteerd, moet beschikken over een registratie als inzamelaar, afvalstoffenhandelaar of -makelaar. Als de inzamelaar, afvalstoffenhandelaar of -makelaar zelf afvalstoffen vervoert, moet hij ook beschikken over een registratie als vervoerder van afvalstoffen.
De OVAM stelt een register van geregistreerde inzamelaars, afvalstoffenhandelaars of -makelaars en een register van geschorste registraties van inzamelaars, afvalstoffenhandelaars of -makelaars ter beschikking via haar website.
De afvalstoffenproducent die zelf regelingen treft voor de afvalstoffen waarvan hij de afvalstoffenproducent is, en de actoren, vermeld in artikel 6.1.1.2, § 1, eerste lid, 5°, 6° en 7°, zijn uitgesloten van de registratieplicht als inzamelaar, afvalstoffenhandelaar of -makelaar.
Gemeenten en verenigingen van gemeenten die huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen inzamelen, zijn van rechtswege geregistreerd als inzamelaar, afvalstoffenhandelaar of -makelaar.
De kennisgever, vermeld in verordening (EU) 2024/1157, wordt beschouwd als geregistreerd inzamelaar, afvalstoffenhandelaar of -makelaar voor de transporten die gevat zijn door een goedgekeurde kennisgeving. De kennisgever wordt niet opgenomen in het register, vermeld in het tweede lid, tenzij hij een registratie als inzamelaar, afvalstoffenhandelaar of -makelaar heeft bekomen volgens de procedure, vermeld in artikel 6.1.3.2 en 6.1.3.3.
De OVAM is van rechtswege geregistreerd als inzamelaar, afvalstoffenhandelaar of -makelaar voor het inzamelen, handelen en makelen van afvalstoffen die afkomstig zijn van ambtshalve verwijderingen en ambtshalve saneringen die in opdracht van de OVAM worden uitgevoerd binnen het kader van haar decretale opdracht. De OVAM wordt niet opgenomen in het register, vermeld in het tweede lid.
```

### flemish-vlarema-2012 p-e8620254906a638b9f84dd34 (context by lk-644eca9e-32fe-49be-be9d-c3509adfcbab)

```text
Deze afdeling is van toepassing op de grensoverschrijdende overbrengingen van afvalstoffen als die afvalstoffen onderworpen zijn aan de bepalingen, vermeld in verordening (EU) 2024/1157.
```

### flemish-vlarema-2012 p-ed37d19e267b1626ca4bb686 (context by lk-6a423174-6f15-4e72-90dc-389daaaace73)

```text
Aanvullend op de voorwaarden, vermeld in artikel 3.2.1.3, § 1, tweede lid, 1°, 2° en 3°, geldt dat de onafhankelijke keuringsinstelling geaccrediteerd moet zijn overeenkomstig ISO 17020.
De kosten van de validatie van de cijfergegevens van producenten van EEA, inzamelaars, afvalstoffenhandelaars of -makelaars, hergebruikcentra en verwerkers die in het kader van de aanvaardingsplicht een contract hebben met een beheersorganisme of de producent van EEA, worden gedragen door het beheersorganisme of de producent van EEA. Als echter een zware fout of nalatigheid wordt vastgesteld, zijn de kosten ten laste van de contractant.
```

### flemish-vlarema-2012 p-b3bb8c5985fe17a69492d81b (cited by lk-6a423174-6f15-4e72-90dc-389daaaace73)

```text
Voor de financiering van de aanvaardingplicht geldt:
1° voor huishoudelijke afgedankte EEA:
a) wat producten betreft die na de startdatum van de aanvaardingsplicht op de markt gebracht werden, is elke producent verantwoordelijk voor de financiering van de aanvaardingsplicht. De producent kan kiezen tussen een collectieve regeling en een individuele regeling;
b) de verantwoordelijkheid voor de financiering van de kosten van het beheer van afgedankte EEA die voor de startdatum van de aanvaardingsplicht op de markt zijn gebracht, berust bij een of meer systemen waaraan alle producenten die op de markt aanwezig zijn op het tijdstip waarop die kosten ontstaan, naar evenredigheid bijdragen, bijvoorbeeld naar evenredigheid van hun marktaandeel voor de apparatuur in kwestie;
c) de producenten stellen een financiële zekerheid waaruit blijkt dat het beheer van de afgedankte EEA zal worden gefinancierd als ze een product op de markt brengen. De financiële zekerheid heeft betrekking op de financiering van de inzameling en de milieuhygiënisch verantwoorde verwerking van dat product. Ze kan de vorm hebben van een recyclageverzekering, een geblokkeerde bankrekening of een deelneming van de producent aan passende financiële regelingen voor de financiering van het beheer van afgedankte EEA;
d) de producenten zorgen voor een passende regeling of vergoedingsprocedure voor de terugbetaling van de bijdragen aan de distributeur van EEA als er EEA worden uitgevoerd;
2° voor professionele afgedankte EEA:
a) voor producten die vanaf 13 augustus 2005 op de markt gebracht worden, is elke producent verantwoordelijk voor de financiering van de inzameling en de milieuhygiënisch verantwoorde verwerking van de afgedankte EEA die afkomstig zijn van andere dan particuliere huishoudens;
b) voor de historische voorraad van producten die voor 13 augustus 2005 op de markt werden gebracht en die worden vervangen door nieuwe, gelijkwaardige producten met dezelfde functie, worden de kosten gedragen door de producenten van die nieuwe producten op het moment dat ze worden geleverd. Voor de andere historische voorraad worden de kosten gedragen door de andere gebruikers dan particuliere huishoudens;
c) producenten en andere gebruikers dan particuliere huishoudens kunnen met behoud van de toepassing van de bepalingen van dit artikel andere financieringsregelingen overeenkomen. Die voorwaarden worden duidelijk opgenomen in de verkoopsovereenkomst of de offerte van het nieuwe product.
```

### flemish-vlarema-2012 p-c6443f935997dcc69946221b (context by lk-6a423174-6f15-4e72-90dc-389daaaace73)

```text
De afgedankte EEA die met toepassing van de aanvaardingsplicht, vermeld in artikel 3.2.1.1, in ontvangst worden genomen, alsook de afgedankte EEA die door of in opdracht van de gemeenten worden ingezameld, worden met het oog op het hergebruik in de eerste plaats gescheiden in potentieel herbruikbare afgedankte EEA enerzijds, en niet-herbruikbare afgedankte EEA anderzijds, op basis van een visuele voorselectie op herbruikbaarheid ervan voor hetzelfde doel.
De eindverkopers, tussenhandelaars, producenten van EEA, alsook de gemeenten, kunnen voor de scheiding, vermeld in het eerste lid, een beroep doen op kringloopcentra en hergebruikcentra voor EEA.
De visuele voorselectie op herbruikbaarheid, alsook de verdere voorbereiding op hergebruik, gebeurt overeenkomstig artikel 5.2.5.8 en 5.2.5.10.
```

### flemish-vlarema-2012 p-22bd2265465864ebf8c63819 (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
Bedrijven die pcb's verwerken, delen de hoeveelheid, de oorsprong en de aard van de aan hen geleverde pcb's mee aan de OVAM. Ze houden die gegevens ook ter inzage van de lokale overheid en de bevolking.
```

### flemish-vlarema-2012 p-3111f2c840b02baaa6de3ca8 (cited by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
§ 1. De houder van pcb-houdende apparaten moet :
1° als dat nog niet eerder gebeurd is met toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, of van het besluit van de Vlaamse Regering van 17 maart 2000 houdende vaststelling van het verwijderingsplan voor pcb-houdende apparaten en de daarin aanwezige pcb's, zo snel mogelijk ten minste de volgende gegevens bezorgen aan de OVAM :
a) zijn naam en adres;
b) plaats en omschrijving van de apparaten die pcb's bevatten en die hij in zijn bezit heeft, alsook de hoeveelheden pcb's in die apparaten;
c) de hoeveelheden pcb's die hij in zijn bezit heeft;
d) de hoeveelheden gebruikte pcb's die hij in zijn bezit heeft;
e) data en soorten behandeling of vervanging die worden uitgevoerd of overwogen.
Als die kennisgeving eerder is gedaan met toepassing van het besluit van 9 juli 1986 of van 17 maart 2000, worden daarbij de eventuele wijzigingen vermeld ten aanzien van de vroegere kennisgeving;
2° de OVAM op de hoogte brengen van elke wijziging in de situatie, vermeld in1° ;
3° ervoor zorgen dat elk apparaat dat meer dan 1 liter pcb's bevat, wordt voorzien van een etiket. Een soortgelijk etiket moet ook worden aangebracht op de deuren van lokalen waar dat apparaat zich bevindt. Voor sterkstroomcondensatoren geldt de drempel van 1 liter voor het totaal van de afzonderlijke onderdelen van een gecombineerd toestel. Apparaten waarvan redelijkerwijze mag worden aangenomen dat de vloeistoffen daarin tussen 0,05 en 0,005 gewichtsprocenten pcb's bevatten, mogen worden voorzien van een etiket met de vermelding "verontreinigd met pcb's < 0,05 %";
4° ervoor zorgen dat gebruikte pcb's zo spoedig mogelijk worden verwijderd;
5° ervoor zorgen dat pcb-houdende apparaten zo spoedig mogelijk worden gereinigd of verwijderd.
```

### flemish-vlarema-2012 p-9542163719486bb27636377c (cited by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
§ 2. Elke wijziging van de informatie, verstrekt overeenkomstig paragraaf 1, 1° en 2°, moet binnen drie maanden schriftelijk aan de OVAM worden meegedeeld.
```

### flemish-vlarema-2012 p-95f3e2616b1a54dab182fd4f (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
Bij toestellen met minerale olie waarvan redelijkerwijs mag worden aangenomen dat er tijdens de productie of het gebruik van de toestellen een verontreiniging van de minerale olie met pcb's is opgetreden, moet in de volgende situaties het pcb-gehalte in de minerale olie worden gemeten :
1° bij het openen van de toestellen voor onderhouds- of herstellingswerkzaamheden;
2° bij het veranderen van exploitatieadres van de toestellen;
3° bij het veranderen van houder;
4° bij het buiten gebruik stellen van de toestellen.
Als de meting, vermeld in lid 1, aantoont dat de minerale olie van een toestel meer dan 0,005 gewichtsprocenten pcb's bevat, moet het toestel worden beschouwd als een pcb-houdend apparaat.
```

### flemish-vlarema-2012 p-7ea746ca4eaceab8636be53d (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
Vervoerders van afvalstoffen die, in uitvoering van artikel 26 van de richtlijn 2008/98/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende afvalstoffen en tot intrekking van een aantal richtlijnen, zijn opgenomen in een register in het Brusselse Hoofdstedelijke Gewest of in het Waalse Gewest of in een van de staten van de Europese Economische Ruimte zijn geregistreerd of erkend, worden beschouwd als geregistreerde vervoerders van afvalstoffen op voorwaarde dat ze beschikken over een ondernemingsnummer als het Belgische bedrijven betreft, of over een btw-nummer als het buitenlandse bedrijven zijn.
```

### flemish-vlarema-2012 p-f53b9a1e3c385021bcc45eb5 (cited by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
Bijlage VIII bij het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en tot wijziging van diverse andere besluiten
Bijlage VIII. Lijst van milieu-inbreuken, in uitvoering van de artikelen 16.1.2, 1°, f) en 16.4.27, derde lid, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid
Enig artikel. Het niet voldoen aan of het geen gevolg geven aan de onderstaande wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een milieu-inbreuk :
Artikel
Wettelijke verplichting
3.2.1.1, § 6
Het gedeelte van de kostprijs van een product dat wordt doorgerekend om de kosten te dekken die verbonden zijn aan de uitvoering van de aanvaardingsplicht, moet zichtbaar worden vermeld op de factuur, tenzij het anders is bepaald in dit besluit, in de milieubeleidsovereenkomst of in het individuele afvalpreventie- en afvalbeheerplan.
3.2.1.1, § 7
De eindverkoper van producten waarvoor de aanvaardingsplicht geldt, moet op een duidelijk zichtbare plaats in elk van zijn verkooppunten een bericht aanbrengen waarop onder de titel "AANVAARDINGSPLICHT" is aangegeven op welke wijze hij voldoet aan de bepalingen van dit besluit en op welke wijze de koper zich kan ontdoen van zijn afgedankte product. Ook bij verkoop buiten een verkoopsruimte moet de consument daarover geïnformeerd worden.
3.2.1.2, § 1
De wijze waarop aan de aanvaardingsplicht wordt voldaan, wordt vastgelegd in een van de volgende documenten : 1° een individueel afvalpreventie- en afvalbeheerplan dat door de producenten ter goedkeuring aan de OVAM wordt voorgelegd volgens de voorwaarden, vermeld in paragraaf 2 en onderafdeling 3.2.3; 2° een milieubeleidsovereenkomst als vermeld in het decreet van 15 juni 1994 betreffende de milieubeleidsovereenkomsten volgens de voorwaarden, vermeld in paragraaf 2 en onderafdeling 3.2.2.
3.2.1.2, § 2, eerste lid
Het individuele afvalpreventie- en afvalbeheerplan of de milieubeleidsovereenkomst bevat in elk geval : 1° maatregelen voor de kwalitatieve en kwantitatieve preventie en het hergebruik; 2° maatregelen voor de selectieve inzameling van de afvalstoffen; 3° maatregelen voor de optimale verwerking van de afvalstoffen; 4° maatregelen voor een goede registratie van de afvalstoffenstromen en onderbouwing van het behalen van de doelstellingen; 5° maatregelen voor de vergoeding van de rechtspersonen van publiek recht, van de kringloopcentra of van andere inzamelplaatsen; 6° maatregelen voor de sensibilisering van de diverse doelgroepen; 7° maatregelen voor eigen controlesystemen op de maatregelen, vermeld in 1° tot en met 6° ; 8° bepalingen over de rapportering aan de OVAM met betrekking tot alle maatregelen, vermeld in 1° tot en met 7° ; 9° maatregelen voor de financiering van de inzameling en de verwerking.
3.2.1.2, § 2, derde lid
Voor huishoudelijke afvalstoffen bevat het individuele afvalpreventie- en afvalbeheerplan of de milieubeleidsovereenkomst bovendien een financiële zekerheid die overeenstemt met de geschatte kosten voor het overnemen door het Vlaamse Gewest van de aanvaardingsplicht gedurende zes maanden. In een milieubeleidsovereenkomst kunnen andere zekerheden overeengekomen worden om de voortgang van de verbintenissen uit de overeenkomst te garanderen.
3.2.1.3, § 1
De producent waarvoor de aanvaardingsplicht geldt, moet jaarlijks rapporteren aan de OVAM over de wijze waarop hij uitvoering geeft aan de aanvaardingsplicht. De producent kan een organisatie aanduiden om de rapportage uit te voeren. Voor de rapportering geldt dat : 1° de cijfergegevens die in het kader van de aanvaardingsplicht aan de OVAM worden verstrekt, worden gevalideerd door een onafhankelijke keuringsinstelling;
2° de cijfergegevens van inzamelaars, afvalstoffenhandelaars of -makelaars en verwerkers die in het kader van de aanvaardingsplicht aan het beheersorganisme of de producent worden geleverd, worden gevalideerd door een onafhankelijke keuringsinstelling;
3° de cijfergegevens die in het kader van de aanvaardingsplicht door de producenten aan het beheersorganisme worden verstrekt, worden gevalideerd door een onafhankelijke keuringsinstelling. Het beheersorganisme of een door dat organisme aangestelde derde kan die taak overnemen, op voorwaarde dat alle leden minstens eenmaal om de drie jaar gecontroleerd worden en het beheersorganisme over die actie en de resultaten jaarlijks aan de OVAM rapporteert;
4° van verplichtingen, vermeld in punt 1°, 2° en 3°, kan worden afgeweken in een milieubeleidsovereenkomst of in een individueel afvalpreventie- en afvalbeheerplan als de kwaliteit van de cijfergegevens op een andere manier gegarandeerd kan worden.
```

### flemish-vlarema-2012 p-e55e1b1b09a8420a0375fb03 (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
3.2.1.3, § 2
De producenten, eindverkopers, tussenhandelaars en beheersorganismen verstrekken aan de OVAM alle informatie die de OVAM nuttig acht voor de evaluatie van de doelstellingen en voor de controle van de uitgebreide producentenverantwoordelijkheid, vermeld in hoofdstuk 3 en 5 en in artikel 21 van het Materialendecreet. Als de partijen dat nodig achten, wordt een systeem uitgewerkt dat confidentialiteit garandeert.
3.2.2.1
Een milieubeleidsovereenkomst kan onder de volgende voorwaarden gesloten worden :
1° de milieubeleidsovereenkomst, vermeld in het decreet van 15 juni 1994 betreffende de milieubeleidsovereenkomsten, wordt gesloten door de overkoepelende representatieve organisaties van ondernemingen waarvan de producent, de eindverkoper en de tussenhandelaar lid zijn. Elke betrokken overkoepelende representatieve organisatie van ondernemingen tekent daarbij voor de engagementen die voortvloeien uit de wettelijke verplichtingen van haar leden;
2° er wordt een beheersorganisme opgericht dat de taken uitoefent in naam van de representatieve organisaties. Van de verplichting tot de oprichting van een beheersorganisme kan alleen afgeweken worden als de overkoepelende representatieve organisaties van alle actoren,vermeld in punt 1°, aantonen dat ze via een ander gezamenlijk orgaan dezelfde resultaten kunnen behalen. Dat orgaan moet voldoen aan dezelfde verplichtingen als een beheersorganisme;
3° het beheersorganisme legt uiterlijk zes maanden na de publicatie van de milieubeleidsovereenkomst een beheerplan voor de looptijd van de milieubeleidsovereenkomst ter goedkeuring voor aan de OVAM, waarin het aangeeft hoe het de bepalingen van de overeenkomst zal uitvoeren. Het beheerplan bevat minimaal de uitvoeringsvoorwaarden van de bepalingen in de milieubeleidsovereenkomst overeenkomstig artikel 3.2.1.2, § 2. Het beheersorganisme legt jaarlijks voor 1 oktober een actualisatie voor het volgende kalenderjaar ter goedkeuring voor;
4° het beheersorganisme legt uiterlijk zes maanden na de publicatie van de milieubeleidsovereenkomst een financieel plan, inclusief de berekening van eventuele bijdragen voor de looptijd van de milieubeleidsovereenkomst, voor advies voor aan de OVAM. Het beheersorganisme legt jaarlijks voor 1 oktober een actualisatie voor het volgende kalenderjaar ter advies voor;
5° als het beheersorganisme de inzameling en verwerking organiseert moet het de lastenboeken voor inzameling en verwerking door de OVAM laten goedkeuren. Elke wijziging in de lastenboeken moet vooraf goedgekeurd worden;
6° de OVAM zal namens het gewest de rol van waarnemer vervullen in de raad van bestuur en de algemene vergadering van het beheersorganisme. De OVAM ontvangt de uitnodigingen daarvoor en verslagen daarvan op tijd; 7° het beheersorganisme mag de toetreding van geen enkele onderneming weigeren waarop de aanvaardingsplicht, vermeld in de milieubeleidsovereenkomst, van toepassing zou kunnen zijn. Het beheersorganisme kan van die verplichting afwijken als er ernstige redenen zijn en na de goedkeuring van de OVAM; 8° op verzoek van de OVAM organiseert het beheersorganisme overleg met de representatieve organisaties van alle actoren die bij de uitvoering van de aanvaardingsplicht betrokken zijn. In het eerste lid, 3°, 4° en 5°, wordt een onderscheid gemaakt tussen huishoudelijke, met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen en bedrijfsafvalstoffen. Daarvan kan worden afgeweken met toestemming van de OVAM.
3.2.2.2, § 1
Alle documenten die in het kader van de uitvoering van een milieubeleidsovereenkomst moeten worden opgesteld en die van strategisch belang zijn, worden ter goedkeuring voorgelegd aan de OVAM. Dat zijn ten minste het beheersplan, de lastenboeken en het communicatieplan. De OVAM heeft één maand de tijd om die documenten al dan niet goed te keuren. Als de OVAM geen beslissing neemt binnen die periode, worden de documenten geacht goedgekeurd te zijn. Als de OVAM om aanvullende informatie verzoekt, kan de termijn maximaal met één maand worden verlengd. Die termijn gaat in vanaf de datum van de ontvangst van alle opgevraagde informatie. Als de OVAM de documenten afkeurt, moet een aangepast voorstel opnieuw voorgelegd worden voor goedkeuring. Een voorstel kan niet worden uitgevoerd zonder de goedkeuring van de OVAM.
3.2.2.2, § 2, eerste zin
In afwijking van paragraaf 1 worden het financieel plan en de toetredingsovereenkomst voor advies voorgelegd.
3.2.3.4.
De houder van de goedkeuring, vermeld in artikel 3.2.3.2, 3°, is verplicht om, wijzigingen van de volgende gegevens in zijn dossier onmiddellijk mee te delen aan de OVAM met een aangetekende brief :
1° naam, rechtsvorm, zetel en nummer van het handelsregister of een overeenstemmend registratie- en btw-nummer;
2° zijn woonplaats, adres of fax- en telefoonnummer en, in voorkomend geval, adres, fax- en telefoonnummer van de maatschappelijke zetels, de administratieve zetels en de exploitatiezetels of van de standplaats binnen het Vlaamse Gewest;
3° het voorwerp van het goedgekeurde individuele afvalpreventie- en afvalbeheerplan;
4° de verbintenissen in het goedgekeurde individuele afvalpreventie- en afvalbeheerplan.
```

### flemish-vlarema-2012 p-6787c9fcd6ace813eaa70971 (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
3.4.10.1.
Voor landbouwfolies wordt de uitgebreide producentenverantwoordelijkheid ingevuld door middel van een collectief plan als vermeld in afdeling 3.3, dat de betrokken producenten en gebruikers moeten opstellen tegen 1 januari 2013.
3.4.10.3.
Het collectieve plan moet minstens de volgende elementen bevatten :
1° de vermelding van de vertegenwoordigers van de producenten en van de gebruikers;
2° een analyse van de productketen :
a) een beschrijving van de soorten en hoeveelheden landbouwfolies die op de markt worden gebracht en die vrijkomen als afvalstof;
b) een beschrijving van de producenten en gebruikers van landbouwfolies;
c) een beschrijving van de huidige situatie op het vlak van inzameling en verwerking;
d) een opsomming van de ontbrekende informatie in de analyse;
3° de concrete engagementen, enerzijds van de producenten en invoerders, anderzijds van de vertegenwoordigers van de land- en tuinbouwers, op het vlak van :
a) de vervollediging van de analyse;
b) hun bijdragen aan de doelstellingen.
3.4.11.1, eerste lid
Voor verpakte verbruiksgoederen die door de minister worden aangeduid als goederen die vaak terug te vinden zijn in het zwerfvuil, wordt de uitgebreide producentenverantwoordelijkheid ingevuld door de verplichting voor de betrokken producenten om te beschikken over een collectief plan als vermeld in afdeling 3.3, dat de betrokken producenten moeten opstellen tegen 1 januari 2013.
3.4.12.1, eerste lid
Voor de gebruikte injectienaalden, vermeld in artikel 5.2.2.1, 11°, wordt de uitgebreide producentenverantwoordelijkheid ingevuld door middel van een collectief plan als vermeld in afdeling 3.3, dat de betrokken producenten moeten opstellen tegen 1 januari 2013.
3.4.13.1, eerste lid
Voor gebruikte wegwerpluiers wordt de uitgebreide producentenverantwoordelijkheid ingevuld door middel van een collectief plan als vermeld in afdeling 3.3, dat de betrokken producenten moeten opstellen tegen 1 januari 2013.
5.2.3.1, § 6
```

### flemish-vlarema-2012 p-56d4f60618900aa840de1e5d (cited by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
De lijst van medische afvalstoffen, vermeld in paragraaf 3, aangevuld met alle aanvullende risicohoudende en niet-risicohoudende medische afvalstoffen, vermeld in paragraaf 4 en 5, moet binnen elke instelling voor geneeskunde en elke geneeskundige praktijk ter beschikking worden gesteld van de toezichthouder en van elke persoon die betrokken is bij de productie en de behandeling van medische afvalstoffen.
5.2.4.3, § 6, eerste zin
Het erkende centrum voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen verleent alle informatie die in het kader van de aanvaardingsplicht, vermeld in onderafdeling 3.4.2, moet worden bijgehouden of verstrekt, aan de voertuigproducenten of aan degenen die door hen zijn aangesteld.
5.2.4.3, § 6, laatste zin
Het chassisnummer van een afgedankt voertuig dat het erkende centrum voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen verlaat, wordt voorafgaandelijk meegedeeld aan het beheersorganisme.
5.2.4.3, § 7
Op elk moment moet op verzoek van de toezichthouder een geactualiseerde lijst kunnen worden voorgelegd van de afgedankte voertuigen, alsook van de afvalstoffen en materialen die aanvaard werden of van de hand gedaan werden, en die aanwezig zijn op de inrichting.
5.2.4.3, § 8
Het erkende centrum voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen verleent op uitdrukkelijk verzoek van de OVAM de volgende gegevens in verband met de materialenstroom, waarbij het gewicht wordt uitgedrukt in kilogram :
1° een overzicht van de aangevoerde afgedankte voertuigen met vermelding van het aantal, het totaalgewicht per categorie M1 of N1, en lijsten van de chassisnummers;
2° een overzicht van de afgevoerde afgedankte voertuigen, met vermelding van het aantal, het totaalgewicht per categorie M1 of N1, en de lijsten van de chassisnummers;
3° een overzicht van de afgevoerde materialen volgens hun gewicht en totaal per bestemming.
5.2.4.7, § 2, eerste lid, 1°
Onverwijld wijzigingen van de gegevens, vermeld in artikel 5.2.4.5, aan de OVAM te melden;
5.2.8.3.
Bedrijven die pcb's verwerken, delen de hoeveelheid, de oorsprong en de aard van de aan hen geleverde pcb's, mee aan de OVAM. Ze houden die gegevens ook ter inzage van de lokale overheid en de bevolking.
5.2.8.4, § 1, 1° tot en met 3°
De houder van apparaten die pcb's bevatten, moet :
1° als dat nog niet eerder gebeurd is met toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, of van het besluit van de Vlaamse Regering van 17 maart 2000 houdende vaststelling van het verwijderingsplan voor pcb-houdende apparaten en de daarin aanwezige pcb's, zo snel mogelijk ten minste de volgende gegevens bezorgen aan de OVAM :
a) zijn naam en adres;
```

### flemish-vlarema-2012 p-75176f4ffdc500ea78d222c6 (cited by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
b) plaats en omschrijving van de apparaten die pcb's bevatten en die hij in zijn bezit heeft, alsook de hoeveelheden pcb's in die apparaten;
c) de hoeveelheden pcb's die hij in zijn bezit heeft;
d) de hoeveelheden gebruikte pcb's die hij in zijn bezit heeft;
e) data en soorten behandeling of vervanging die worden uitgevoerd of overwogen.
Als die kennisgeving eerder is gedaan met toepassing van het besluit van 9 juli 1986 of van 17 maart 2000, worden daarbij de eventuele wijzigingen vermeld ten aanzien van de vroegere kennisgeving;
2° de OVAM op de hoogte brengen van elke wijziging in de situatie, vermeld in 1° ; 3° ervoor zorgen dat elk apparaat dat meer dan 1 liter pcb's bevat, wordt voorzien van een etiket. Een soortgelijk etiket moet ook worden aangebracht op de deuren van lokalen waar dat apparaat zich bevindt. Voor sterkstroomcondensatoren geldt de drempel van 1 liter voor het totaal van de afzonderlijke onderdelen van een gecombineerd toestel. Apparaten waarvan redelijkerwijze mag worden aangenomen dat de vloeistoffen daarin tussen 0,05 en 0,005 gewichtsprocenten pcb's bevatten, mogen worden voorzien van een etiket met de vermelding "verontreinigd met pcb's < 0,05 %".
5.2.8.4. § 2
Elke wijziging van de informatie, verstrekt overeenkomstig paragraaf 1, 1° en 2°, moet binnen drie maanden schriftelijk aan de OVAM worden meegedeeld.
5.2.10.3, § 1, eerste zin
De beheerder van een haven stelt een passend plan op voor de ontvangst en verwerking van scheepsafval.
5.2.10.3, § 5
De beheerders van de zeehavens, van de waterwegen en van de vissershavens moeten door een onafhankelijke bedrijfsrevisor een audit laten uitvoeren, waarbij wordt toegezien op de correcte uitvoering van het kostendekkingssysteem, zoals uitgewerkt in het plan voor de ontvangst en verwerking van scheepsafval. De resultaten van de audit moeten bezorgd worden aan de OVAM :
1° voor de beheerders van de zeehavens jaarlijks, uiterlijk op 1 maart van het volgende jaar;
2° voor de beheerders van de waterwegen en van de vissershavens, voor de periode van de drie voorafgaande boekjaren, samen met het nieuwe ontwerp van plan voor de ontvangst en verwerking van scheepsafval. De beheerders van de jachthavens die zeegaande vaartuigen ontvangen, moeten een overzicht geven van de inkomsten en uitgaven die betrekking hebben op het kostendekkingssysteem, zoals uitgewerkt in het plan voor ontvangst en verwerking van scheepsafval. Het overzicht moet bezorgd worden aan de OVAM samen met het nieuwe ontwerp van plan voor de ontvangst en verwerking van scheepsafval en loopt over de drie voorafgaande boekjaren.
5.2.10.4, § 3, eerste zin
In geval van significante veranderingen in de werking van de haven, moet de beheerder van de haven dat onmiddellijk melden aan de OVAM met een aangetekende brief.
5.2.10.5.
De beheerder van de haven zorgt ervoor dat aan elke havengebruiker de volgende informatie wordt verstrekt :
1° een korte verwijzing naar het fundamentele belang van een behoorlijke afgifte van scheepsafval en ladingresiduen;
2° de locatie van de vaste havenontvangstvoorzieningen, met tekening/kaart;
```

### flemish-vlarema-2012 p-a9f41fd17cc5d2d1da611408 (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
3° een lijst van gewoonlijk verwerkte soorten scheepsafval en ladingresiduen;
4° een lijst van contactadressen, exploitanten en geboden diensten;
5° een beschrijving van de aanmeldingsprocedure;
6° een beschrijving van de afgifteprocedures;
7° een beschrijving van het tariefsysteem;
8° een beschrijving van de procedures voor het melden van vermeende tekortkomingen van havenontvangstvoorzieningen;
9° een beschrijving van de procedure voor het aanvragen van een vrijstelling van de afgifteplicht, de aanmelding en de financiële bijdrage.
5.2.10.6, § 4
De aanmeldingsformulieren die de aangewezen instanties in het kader van deze procedure ontvangen, moeten gedurende een termijn van drie jaar bijgehouden worden.
5.2.11.4, § 1, eerste zin
De havenbeheerders die binnenschepen ontvangen en de waterwegbeheerders stellen een passend plan op voor de ontvangst en verwerking van scheepsafval, restlading, overslagresten, ladingsrestanten en waswater.
5.2.11.5, derde lid, eerste zin
Bij significante veranderingen in de werking van het netwerk van ontvangstinrichtingen moeten de havenbeheerders die binnenschepen ontvangen, en de waterwegbeheerders dat onmiddellijk meedelen aan de OVAM met een aangetekende brief.
5.2.11.6.
De havenbeheerders die binnenschepen ontvangen, en de waterwegbeheerders zorgen ervoor dat voor de binnenschepen de volgende informatie beschikbaar is :
1° een korte verwijzing naar het fundamentele belang van een behoorlijke afgifte van scheepsafval;
2° de locatie van de vaste ontvangstvoorzieningen, met een tekening of kaart;
3° een lijst van de afvalstromen die worden aanvaard;
4° een lijst van contactadressen, exploitanten en geboden diensten;
5° een beschrijving van de afgifteprocedures en van het tariefsysteem;
```

### flemish-vlarema-2012 p-873fb0821dd13c858368ac09 (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
12° bouwstof: materiaal dat, naargelang de toepassing en voor zover beschikbaar, voldoet aan bouwtechnische geharmoniseerde Europese normen of standaarden, standaardbestekken, voorschriften van de Vlaamse overheid, gestandaardiseerde bouwtechnische specificaties of andere bouwtechnische voorschriften;
13° brandstofresten: afval van reguliere brandstoffen die zijn bestemd voor het aandrijven van motoren, al dan niet vermengd met afvalolie;
14° brekerzeefzand : zand dat afkomstig is van het zeven, voorafgaand aan het breken van puin met uitzondering van asfaltpuin en freesasfalt;
15° calorische waarde : stookwaarde bij constante druk of onderste verbrandingswaarde nat;
15/1° categorie 3-materiaal: categorie 3-materiaal als vermeld in artikel 10 van de verordening (EG) 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van verordening (EG) nr. 1774/2002;
15°/2 CMA: compendium voor de monsterneming en analyse in het kader van het Materialendecreet en het Bodemdecreet als vermeld in het VLAREL
16° compost : het stabiele, gehygiëniseerde en humusrijke eindproduct van de compostering van selectief ingezameld organisch-biologisch afval en ander biologisch materiaal;
17° compostering : gecontroleerd proces waarbij in aanwezigheid van zuurstof, door natuurlijke opwarming als gevolg van microbiële afbraakprocessen, organisch-biologisch afval en organisch-biologisch materiaal onder gecontroleerde omstandigheden worden omgezet in een gehygiëniseerd, gestabiliseerd en gehomogeniseerd product dat als bodemverbeterend middel kan worden gebruikt. Het composteerproces kan voorafgegaan worden door een anaerobe vergistingsstap;
18° recyclagepark : een met toepassing van titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid vergunde inrichting waar particulieren en eventueel ook bedrijven onder toezicht op vastgestelde dagen en uren bepaalde gesorteerde huishoudelijke afvalstoffen en eventueel met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen kunnen deponeren;
19° dierlijke en plantaardige vetten en oliën : alle eetbare dierlijke of plantaardige oliën en vetten, en een mengsel ervan, die geschikt zijn om aangewend te worden bij het frituren van voedingsmiddelen, als vermeld in het koninklijk besluit van 22 januari 1988 betreffende het gebruik van eetbare oliën en voedingsvetten bij het frituren van voedingsmiddelen, door huishoudens of professionele gebruikers;
20° digestaat : het eindproduct van de anaerobe vergisting van selectief ingezameld organisch-biologisch afval, eventueel samen met mest of energiegewassen, met inbegrip van de nabehandeling;
21° drukwerk : dagbladen, weekbladen, maandbladen, tijdschriften, periodieken, gratis regionale pers, gratis publicaties, telefoongidsen en reclamedrukwerk die verdeeld worden in het Vlaamse Gewest;
22° eindverkoper : iedere natuurlijke persoon of rechtspersoon die in het Vlaamse Gewest producten te koop aanbiedt aan de consument;
23° elektrische en elektronische apparatuur, afgekort EEA: apparaten die om naar behoren te werken, afhankelijk zijn van elektrische stromen of elektromagnetische velden en apparaten voor het opwekken, overbrengen en meten van die stromen en velden, die bedoeld zijn voor gebruik met een spanning van maximaal 1000 volt bij wisselstroom en 1500 volt bij gelijkstroom en die onderworpen zijn aan de aanvaardingsplicht, vermeld in artikel 3.4.4.1;
23° /1 elektronische melding: elke melding die voldoet aan de voorwaarden, vermeld in artikel 2281 van het Burgerlijk Wetboek, via de elektronische webloketten op de website van de OVAM;
24° EURAL-code : een code uit de lijst van afvalstoffen, vermeld in bijlage 2.1;
25° financieringsovereenkomst: een lenings-, lease-, huur- of afbetalingsovereenkomst of een regeling met betrekking tot enig product, ongeacht of volgens die overeenkomst of regeling, dan wel volgens een aanvullende overeenkomst of regeling, eigendomsoverdracht van het product zal of kan plaatsvinden;
25° /1 folies: folies die worden gebruikt als secundaire verpakking of tertiaire verpakking;
25°/2 gehalte gerecycleerde kunststoffen, uitgedrukt in procent: het gehalte aan gerecycleerde kunststoffen in een materiaal of product wordt bepaald als de verhouding van de massa gerecycleerde kunststoffen tot de totale massa kunststoffen in het materiaal of product, vermenigvuldigd met 100;
25°/3 gemengd bouw- en sloopafval: de fractie van het bouw- en sloopafval die niet gescheiden wordt aangeboden of ingezameld;
```

### flemish-vlarema-2012 p-aa31101884c11e8409b33408 (cited by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
26° geneeskundige of diergeneeskundige behandeling : elke behandeling, met of zonder instrumenten, die erop gericht is de lichamelijke en de geestelijke gezondheid van de mens of van het dier te bevorderen of te controleren. Medisch onderzoek in laboratoria en alle behandelingen in mortuaria, in onderzoeksinrichtingen, in bloedtransfusiecentra en in instellingen voor forensische geneeskunde worden ook als een geneeskundige of diergeneeskundige behandeling beschouwd;
27° geneeskundige praktijk : elke praktijk of groepspraktijk van een arts, tandarts, dierenarts of van een andere zelfstandige beoefenaar van een geneeskundig beroep, waar geneeskundige of diergeneeskundige behandelingen worden verstrekt of die de basis vormt voor de niet-georganiseerde thuisverzorging, alsook alle organisaties voor thuisverzorging, alle dierenklinieken en alle instellingen voor verzorging, vermeld in 43°, en alle andere psychiatrische ziekenhuizen dan de psychiatrische ziekenhuizen, vermeld in 42° ;
28° gerecycleerde brokken : brokken die afkomstig zijn van afgebroken, al dan niet gewapende betonmassieven, of van herwonnen steen of herwonnen bewerkte breuksteen, of van afgebroken baksteenmassieven;
29° gerecycleerde granulaten : granulaten die ontstaan door mechanische behandeling van anorganisch materiaal dat afkomstig is van bouwkundige constructies, zoals betongranulaat, asfaltgranulaat, menggranulaat,
metselwerkgranulaat, gerecycleerde brokken, brekerzand van asfalt, brekerzeefzand, sorteerzeefgranulaat en sorteerzeefzand en die gecertificeerd zijn volgens het eenheidsreglement gerecycleerde granulaten;
30° gft-afval: het keuken- en tuinafval dat afkomstig is van het gescheiden ingezamelde organische deel van het huishoudelijk afval. Het omvat composteerbaar keukenafval en etensresten en het gedeelte van het tuinafval dat bestaat uit niet-houtig, fijn materiaal;
31° gratis publicaties : elk drukwerk dat gratis verspreid wordt en dat geen reclamedrukwerk of gratis regionale pers is;
32° gratis regionale pers : alle drukwerk met vast verschijningsritme dat gratis verspreid wordt, met uitsluiting van het drukwerk dat uitgaat van een adverteerder of een daartoe opgerichte groep van adverteerders, waarin op jaarbasis minimaal 30 % van de gedrukte oppervlakte besteed wordt aan artikelen met algemene informatie;
33° groenafval : het composteerbaar organisch afval dat onder meer vrijkomt in tuinen, plantsoenen, parken, oevers van waterlopen en wegbermen en natuurgebieden;
34° grofvuil : afvalstoffen die ontstaan door de normale werking van een particuliere huishouding, en de vergelijkbare afvalstoffen die door hun omvang, hun aard of hun gewicht niet in de recipiënt voor huisvuilophaling kunnen worden geborgen en die huis aan huis worden ingezameld, alsook de restfractie die overblijft voor verbranden of storten na aanbieding in het recyclagepark;
35° grondstoffen : bijproducten of materialen die het einde van de afvalfase hebben bereikt, overeenkomstig artikel 36, 37 of 39 van het Materialendecreet;
36° grondstoffenproducent : elke natuurlijke persoon of rechtspersoon waarvan de activiteit bijproducten of materialen die het einde van de afvalfase hebben bereikt, voortbrengt, overeenkomstig artikel 36, 37 of 39 van het Materialendecreet;
37° grondstoffengebruiker : elke natuurlijke of rechtspersoon die bijproducten of materialen die het einde van de afvalfase hebben bereikt, overeenkomstig artikel 36, 37 of 39 van het materialendecreet, inzet in zijn procesvoering;
38° ...;
39° ...;
40° houder van pcb-houdende apparaten : de natuurlijke persoon of rechtspersoon die pcb's of een pcb-houdend apparaat in zijn bezit heeft;
40° /1 huishoudelijk restafval: de fractie van huishoudelijke afvalstoffen die niet selectief wordt aangeboden of ingezameld, inclusief niet-selectief ingezameld afval van straatvuilnisbakjes in beheer van de gemeenten of intergemeentelijke samenwerkingsverbanden, alsook het straat- en veegvuil en het afval van het opruimen van sluikstorten;
40° /2 in hoofdzaak residentiële gebouwen: gebouw of gebouwen waarvan de woonfunctie ten minste zesenzestig procent omvat van het totale betrokken bouwvolume; het betrokken bouwvolume is de som van de bouwvolumes van alle gebouwen opgenomen in dezelfde omgevingsvergunning;
41° ingedeelde inrichting : een inrichting waar een activiteit wordt uitgeoefend die is opgenomen in de indelingslijst, vermeld in 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
42° instelling voor geneeskunde : alle openbare en private ziekenhuizen, met uitzondering van de psychiatrische ziekenhuizen, alle poliklinieken, alle vaste of mobiele instellingen en eenheden of inrichtingen die geneeskundige behandelingen verstrekken aan ambulante of bedlegerige patiënten, alle psychiatrische ziekenhuizen op de campus van een ziekenhuis die behoren tot dezelfde inrichtende macht, alle rust- en verzorgingstehuizen op de campus van een ziekenhuis en die behoren tot dezelfde inrichtende macht en niet onder de erkenning van een rusthuis vallen, alle psychiatrische verzorgingstehuizen die gelegen zijn op de campus van een ziekenhuis en behoren tot dezelfde inrichtende macht, alle laboratoria en onderzoeksinrichtingen die, intern of extern aan een instelling verbonden, voor die instellingen en voor geneeskundige praktijken onderzoeken verrichten, alle laboratoria van de farmaceutische nijverheid, alle mobiele of vaste bloedtransfusiecentra, alle mortuaria waar lijkverzorging wordt uitgevoerd, en alle instellingen voor forensische geneeskunde;
```

### flemish-vlarema-2012 p-36a3d93033e508f43fe5eac7 (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
43° instelling voor verzorging : alle andere rust- en verzorgingstehuizen dan de rust- en verzorgingstehuizen, vermeld in 42°, alle rusthuizen, al dan niet met rvt-woongelegenheid, alle dagverzorgingscentra en alle andere psychiatrische verzorgingstehuizen dan de psychiatrische verzorgingstehuizen, vermeld in 42° ;
44° inzamelaar : de natuurlijke persoon of rechtspersoon die overgaat tot de inzameling van afvalstoffen;
44° /1 keukenafval en etensresten: alle voedselresten, met inbegrip van afgewerkte bak- en braadolie afkomstig van restaurants, cateringfaciliteiten en keukens, met inbegrip van centrale keukens en keukens van huishoudens;
45° kga : klein gevaarlijk afval van huishoudelijke oorsprong en van vergelijkbare bedrijfsmatige oorsprong als vermeld in punt 54°;
46° kringloopcentrum : een door de OVAM erkende rechtspersoon die over een inzamelingsdienst, sortering en verkoopsruimte beschikt en die in een binnen zijn erkenning afgebakend verzorgingsgebied potentieel herbruikbare goederen inzamelt, opslaat, sorteert, herstelt en verkoopt met producthergebruik als doel;
47° kunststof: een polymeer in de zin van artikel 3, lid 5, van Verordening (EG) nr. 1907/2006 van 18 december 2006 van het Europees Parlement en de Raad inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie, waaraan additieven of andere stoffen kunnen zijn toegevoegd en dat als een structureel hoofdbestanddeel van eindproducten kan worden gebruikt;
48° landbouwfolie : kunststoffolie die wordt gebruikt in het kader van een landbouw, tuinbouw- of veeteeltactiviteit, met uitzondering van verpakkingen als vermeld in het samenwerkingsakkoord van 4 november 2008 betreffende de preventie en het beheer van verpakkingsafval;
49° ...;
50° Materialendecreet : het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
50° /1 matrassen: producten die bestemd zijn om op te slapen en te rusten, die geschikt zijn voor het gebruik door de mens voor een lange periode, die bestaan uit een sterke hoes, gevuld met kernmaterialen, en die kunnen worden geplaatst op een bestaande ondersteunende bedstructuur, inclusief toppers. Een topper is een dunne matras die bovenop de normale matras wordt gelegd;
51° medisch afval : een bijzondere afvalstof die bestaat uit alle afvalstoffen, ongeacht de aard, het voorkomen of de samenstelling, die afkomstig zijn van geneeskundige of diergeneeskundige behandelingen;
52° menggranulaat : granulaat dat afkomstig is van het breken van metselwerk en beton, zodat het mengsel een minimaal gehalte aan beton bevat;
53° meststof of bodemverbeterend middel : elke stof waaraan een specifieke werking ter bevordering van de plantaardige productie wordt toegeschreven als vermeld in de federale wetgeving betreffende de handel in meststoffen en bodemverbeterende middelen en teeltsubstraten;
54° met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen : bedrijfsafvalstoffen van vergelijkbare aard, samenstelling en hoeveelheid als huishoudelijke afvalstoffen, die ontstaan ten gevolge van activiteiten die van dezelfde aard zijn als activiteiten van de normale werking van een particuliere huishouding;
55° metselwerkgranulaat : granulaat dat afkomstig is van het breken van metselwerk;
56° milieutechnische eenheid : de milieutechnische eenheid, vermeld in artikel 1.1.2 van titel II van het VLAREM;
57° decreet betreffende de omgevingsvergunning : het decreet van 25 april 2014 betreffende de omgevingsvergunning;
58° minister : de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid;
59° niet-vormgegeven bouwstof : bouwstof die niet aan alle criteria van een vormgegeven bouwstof voldoet;
60° olie : alle soorten smeerolie of industriële olie, op minerale, synthetische, plantaardige of dierlijke basis, in het bijzonder olie voor verbrandingsmotoren, transmissiesystemen, alsook olie voor machines, turbines, warmteoverdracht en hydraulische systemen met uitzondering van pcb-oliën;
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-34fc72a794ef32b0eb20e226 (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1)

```text
19° verordening (EU) nr. 1179/2012 van de Commissie van 10 december 2012 tot vaststelling van criteria die bepalen wanneer kringloopglas overeenkomstig Richtlijn 2008/98/EG van het Europees Parlement en de Raad niet langer als afval wordt aangemerkt;
20° verordening (EU) nr. 715/2013 van de Commissie van 25 juli 2013 tot vaststelling van criteria die bepalen wanneer koperschroot overeenkomstig Richtlijn 2008/98/EG van het Europees Parlement en de Raad niet langer als afval wordt aangemerkt;
21° verordening (EU) nr. 1257/2013 van het Europees Parlement en de Raad van 20 november 2013 inzake scheepsrecycling, en tot wijziging van Verordening (EG) nr. 1013/2006 en van Richtlijn 2009/16/EG;
22° verordening (EU) nr. 511/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende voor gebruikers bestemde nalevingsmaatregelen uit het Protocol van Nagoya inzake toegang tot genetische rijkdommen en de eerlijke en billijke verdeling van voordelen voortvloeiende uit hun gebruik in de Unie;
23° verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006;
24° verordening (EU) nr. 1143/2014 van het Europees Parlement en de Raad van 22 oktober 2014 betreffende de preventie en beheersing van de introductie en verspreiding van invasieve uitheemse soorten;
25° verordening (EU) nr. 1357/2014 van de Commissie van 18 december 2014 ter vervanging van bijlage III bij Richtlijn 2008/98/EG van het Europees Parlement en de Raad betreffende afvalstoffen en tot intrekking van een aantal richtlijnen;
26° verordening (EU) 2017/852 van het Europees Parlement en de Raad van 17 mei 2017 betreffende kwik, en tot intrekking van Verordening (EG) nr. 1102/2008;
27° uitvoeringsverordening (EU) 2018/2066 van de Commissie van 19 december 2018 inzake de monitoring en rapportage van de emissies van broeikasgassen overeenkomstig Richtlijn 2003/87/EG van het Europees Parlement en de Raad en tot wijziging van Verordening (EU) nr. 601/2012 van de Commissie;
28° verordening (EU) 2019/1021 van het Europees Parlement en de Raad van 20 juni 2019 betreffende persistente organische verontreinigende stoffen;
29° gedelegeerde verordening (EU) 2019/1666 van de Commissie van 24 juni 2019 tot aanvulling van Verordening (EU) 2017/625 van het Europees Parlement en de Raad wat betreft de voorwaarden voor de monitoring van het vervoer en de aankomst van zendingen van bepaalde goederen van de grenscontrolepost van aankomst tot de inrichting op de plaats van bestemming in de Unie;
30° verordening (EU) 2024/573 van het Europees Parlement en de Raad van 7 februari 2024 betreffende gefluoreerde broeikasgassen, tot wijziging van Richtlijn (EU) 2019/1937 en tot intrekking van Verordening (EU) nr. 517/2014;
31° verordening (EU) 2024/590 van het Europees Parlement en de Raad van 7 februari 2024 betreffende stoffen die de ozonlaag afbreken, en tot intrekking van Verordening (EG) nr. 1005/2009;
32° verordening (EU) 2024/1157 van het Europees Parlement en de Raad van 11 april 2024 betreffende de overbrenging van afvalstoffen, tot wijziging van de Verordeningen (EU) nr. 1257/2013 en (EU) 2020/1056 en tot intrekking van Verordening (EG) nr. 1013/2006;
33° verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG;
34° verordening (EU) 2024/1781 van het Europees Parlement en de Raad van 13 juni 2024 betreffende de totstandbrenging van een kader voor het vaststellen van vereisten inzake ecologisch ontwerp voor duurzame producten, tot wijziging van Richtlijn (EU) 2020/1828 en Verordening (EU) 2023/1542, en tot intrekking van Richtlijn 2009/125/EG.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7f3ee4ef34cf42ca67fcc971 (cited by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1; excerpt; retrieve the complete passage with source.passages)

```text
ART 24. (vanaf 2026-07-23)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:
Artikel | Wettelijke verplichting
3.2.1.1, § 6 | Het gedeelte van de kostprijs van een product dat wordt doorgerekend om de kosten te dekken die verbonden zijn aan de uitvoering van de aanvaardingsplicht, moet zichtbaar worden vermeld op de factuur, tenzij het anders is bepaald in dit besluit, in de aanvaardingsplichtconvenant of in het individuele aanvaardingsplichtplan.
3.2.1.1, § 7 | De eindverkoper van producten waarvoor de aanvaardingsplicht geldt, moet op een duidelijk zichtbare plaats in elk van zijn verkooppunten een bericht aanbrengen waarop is aangegeven op welke wijze hij voldoet aan de bepalingen van dit besluit en op welke wijze de koper het product kan laten herstellen of zich kan ontdoen van zijn afgedankte product. Ook bij verkoop buiten een verkoopsruimte moet de consument daarover geïnformeerd worden.
3.2.1.2, § 1 | De wijze waarop aan de aanvaardingsplicht wordt voldaan, wordt vastgelegd in een van de volgende documenten: 1° een individueel aanvaardingsplichtplan als vermeld in paragraaf 2 en onderafdeling 3.2.3; 2° een aanvaardingsplichtconvenant als vermeld in paragraaf 2 en artikel 3.2.2.1/1.
3.2.1.2, § 1/1 | De producent waarvoor de aanvaardingsplicht geldt, kan aan de aanvaardingsplicht voldoen door: 1° te beschikken over een door de OVAM goedgekeurd individueel aanvaardingsplichtplan; 2° rechtstreeks of onrechtstreeks, via hun organisatie, door een toetredingsovereenkomst, aangesloten te zijn bij een beheersorganisme als vermeld in artikel 3.2.2.1, o
[... 8766 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4cb2de3a3e14936a67e2471e (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1; excerpt; retrieve the complete passage with source.passages)

```text
3.2.2.1/1, § 3 | Een aanvaardingsplichtconvenant is verbindend voor de partijen. Naargelang van wat bepaald is in de aanvaardingsplichtconvenant, is ze ook verbindend voor al de leden van de organisaties van ondernemingen die conform paragraaf 1, tweede lid, een mandaat hebben gegeven, tenzij een producent via een individueel aanvaardingsplichtplan of een andere aanvaardingsplichtconvenant aan zijn aanvaardingsplicht voldoet.
3.2.2.2, § 1, eerste lid | Alle documenten die in het kader van de uitvoering van een aanvaardingsplichtconvenant moeten worden opgesteld en die van strategisch belang zijn, worden ter goedkeuring voorgelegd aan de OVAM. Dat zijn ten minste het beheersplan, de lastenboeken en het communicatieplan.
3.2.2.2, § 2, eerste lid | In afwijking van paragraaf 1 worden het financieel plan en de toetredingsovereenkomst voor advies voorgelegd.
3.2.3.4 | De houder van de goedkeuring, vermeld in artikel 3.2.3.2, 3°, is verplicht om, wijzigingen van de volgende gegevens in zijn dossier onmiddellijk mee te delen aan de OVAM met een beveiligde zending: 1° naam, rechtsvorm, zetel en nummer van het handelsregister of een overeenstemmend registratie- en ondernemingsnummer; 2° zijn woonplaats, adres of fax- en telefoonnummer en, in voorkomend geval, adres, fax- en telefoonnummer van de maatschappelijke zetels, de administratieve zetels en de exploitatiezetels of van de standplaats binnen het Vlaamse Gewest; 3° het voorwerp van het goedgekeurde individuele aanvaardingsplichtplan; 4° de verbintenissen in het goedgekeurde individuele aanvaardingsplichtplan.
3.3.1, eerste lid, tweede zin | Elke individuele producent die gevat wordt door deze uitgebreide producentenverantwoordelijkheid moet toetreden tot een collectief plan.
3.3.2, eerste en tweede zin | Ter uitvoering van het collectieve plan stellen de producenten jaarlijks een actieplan op. Het actieplan wordt jaarlijks ingediend voor 1 oktober van het jaar voorafgaand aan het jaar waarop het actieplan betrekking heeft.
3.3.3, eerste lid | Het collectieve plan en het jaarlijks actieplan moeten ter goedkeuring worden voorgelegd aan de OVAM.
3.3.5 | Jaarlijks wordt voor 1 april gerapporteerd over de uitvoering van het collectieve plan gedurende het voorgaande kalenderjaar.
3.4.1.2, eerste lid | De sector van de uitgevers van gratis regionale pers: 1° stelt gratis stickers ter beschikking van de mensen die dat willen ter beperking van de verspreiding van ongewenst reclamedrukwerk en gratis regionale pers; 2° rapporteert aan de OVAM over het aantal verdeelde stickers en het gebruik van de stickers.
3.4.2.5, eerste lid | De voertuigproducenten verschaffen aan de erkende centra voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen binnen zes maanden nadat een nieuw voertuigtype in de handel is gebracht, alle demontage-informatie. In die informatie worden de verschillende voertuigonderdelen en -materialen en de plaats van alle gevaarlijke stoffen in de voertuigen aangegeven.
3.4.2.5, tweede lid | De producenten van voertuigonderdelen verschaffen op verzoek van de erkende centra voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen, rekening houdend met de vertrouwelijkheid van commerciële en industriële gegevens, ook demontage-informatie, informatie over de opslag en informatie over het testen van onderdelen die opnieuw kunnen worden gebruikt.
3.4.3.4, eerste lid | De eindverkoper van banden of de organisatie die hiervoor is aangeduid, bezorgt de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalbanden uitgedrukt in kilogram en soorten, die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.3.4, tweede lid | De tussenhandelaar in banden of de organisatie die hiervoor is aangeduid, bezorgt de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalbanden, inclusief die welke in aanmerking komen voor hergebruik, uitgedrukt in kilogram en soorten die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.3.4, derde lid | De producent van banden of de organisatie die hiervoor is aangeduid, stelt voor 1 juli van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM : 1° de totale hoeveelheid banden, uitgedrukt in kilogram, soorten en aantallen, die in het Vlaamse Gewest in omloop werd gebracht; 2° de totale hoeveelheid afvalbanden, inclusief die welke in aanmerking komen voor hergebruik, uitgedrukt in kilogram en soorten, die in het kader van de uitoefening van de aanvaardingsplicht werd ingezameld; 3° de inrichtingen waar en de wijze waarop de ingezamelde afvalbanden werden verwerkt; 4° de totale hoeveelheid afvalbanden, uitgedrukt in kilogram, die: a) werd uitgesorteerd voor hergebruik; b) een nieuw loopvlak kreeg; c) werd gebruikt voor materiaalrecyclage; d) energetisch werd gevaloriseerd; 5° de totale hoeveelheden rubber, staal en textiel afkomstig van de recyclage van afvalbanden die gebruikt zijn, opgedeeld per toepassing.
3.4.4.7, derde lid | De doelstellingen, vermeld in het eerste en het tweede lid, gelden voor elk van de categorieën, vermeld in artikel 3.4.4.2, en worden jaarlijks gerapporteerd aan de OVAM voor 1 juli overeenkomstig artikel 3.4.4.12 en 5.2.5.4.
3.4.4.9 | De producenten van EEA zorgen ervoor, in het bijzonder met voorlichtingscampagnes, dat de eindgebruikers volledig worden geïnformeerd over: 1° de verplichting om EEA selectief aan te bieden; 2° de voor hen beschikbare inzamelings- en recyclagesystemen; 3° hun rol bij de bevordering van hergebruik, recyclage en andere nuttige toepassing van afgedankte EEA; 4° de mogelijke gevolgen voor het milieu en de volksgezondheid van de aanwezigheid van gevaarlijke bestanddelen in EEA; 5° de betekenis van het symbool van de doorgestreepte vuilnisbak op wieltjes.
3.4.4.10 | De producenten van EEA, of de organisatie die ze
[... 4420 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-a2544eca13cd09b72fab724f (cited by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1; excerpt; retrieve the complete passage with source.passages)

```text
[... 12293 characters before]
de producent van EEA, en het aandeel daarvan dat: 1) werd aangeboden aan een inzamelaar, afvalstoffenhandelaar of -makelaar; 2) werd aangeboden aan een hergebruikcentrum voor EEA met het oog op de voorbereiding voor hergebruik; 3) werd aangeboden aan een vergunde verwerker; b) buiten de aanvaardingsplicht om werd ingezameld, en het aandeel daarvan dat: 1) werd aangeboden aan een inzamelaar, afvalstoffenhandelaar of -makelaar; 2) werd aangeboden aan een hergebruikcentrum voor EEA met het oog op de voorbereiding voor hergebruik; 3) werd aangeboden aan een vergunde verwerker; 5° de hoeveelheden afvalstoffen die voortkomen uit de verwerking van afgedankte EEA, uitgedrukt in kilogram en opgesplitst per materiaal als vermeld in artikel 3.4.4.7, en per categorie als vermeld in artikel 3.4.4.2, die: a) voor het hergebruikcentrum: werden voorbereid voor hergebruik; b) voor de verwerker en de kennisgever of opdrachtgever, vermeld in verordening (EG) 1013/2006 van het Europees Parlement en de Raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen: 1) werden voorbereid voor hergebruik; 2) werden gerecycleerd; 3) op een andere wijze nuttig werden toegepast; 4) werden verwijderd in installaties voor de verbranding van afvalstoffen; 5) werden verwijderd door storten.
5.2.8.3. | Bedrijven die pcb's verwerken, delen de hoeveelheid, de oorsprong en de aard van de aan hen geleverde pcb's, mee aan de OVAM. Ze houden die gegevens ook ter inzage van de lokale overheid en de bevolking.
5.2.8.4, § 1, 1° tot en met 3° | De houder van apparaten die pcb's bevatten, moet: 1° als dat nog niet eerder gebeurd is met toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, of van het besluit van de Vlaamse Regering van 17 maart 2000 houdende vaststelling van het verwijderingsplan voor pcb-houdende apparaten en de daarin aanwezige pcb's, zo snel mogelijk ten minste de volgende gegevens bezorgen aan de OVAM: a) zijn naam en adres; b) plaats en omschrijving van de apparaten die pcb's bevatten en die hij in zijn bezit heeft, alsook de hoeveelheden pcb's in die apparaten; c) de hoeveelheden pcb's die hij in zijn bezit heeft; d) de hoeveelheden gebruikte pcb's die hij in zijn bezit heeft; e) data en soorten behandeling of vervanging die worden uitgevoerd of overwogen. Als die kennisgeving eerder is gedaan met toepassing van het besluit van 9 juli 1986 of van 17 maart 2000, worden daarbij de eventuele wijzigingen vermeld ten aanzien van de vroegere kennisgeving; 2° de OVAM op de hoogte brengen van elke wijziging in de situatie, vermeld in 1° ; 3° ervoor zorgen dat elk apparaat dat meer dan 1 liter pcb's bevat, wordt voorzien van een etiket. Een soortgelijk etiket moet ook worden aangebracht op de deuren van lokalen waar dat apparaat zich bevindt. Voor sterkstroomcondensatoren geldt de drempel van 1 liter voor het totaal van de afzonderlijke onderdelen van een gecombineerd toestel. Apparaten waarvan redelijkerwijze mag worden aangenomen dat de vloeistoffen daarin tussen 0,05 en 0,005 gewichtsprocenten pcb's bevatten, mogen worden voorzien van een etiket met de vermelding "verontreinigd met pcb's < 0,05 %".
5.2.8.4. § 2 | Elke wijziging van de informatie, verstrekt overeenkomstig paragraaf 1, 1° en 2°, moet binnen drie maanden schriftelijk aan de OVAM worden meegedeeld.
5.2.10.3, § 1, eerste zin | De beheerder van een haven stelt een passend plan op voor de ontvangst en verwerking van scheepsafval.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-3f4ff264ea5735b07ab2361b (context by lk-6faaf053-4b7f-42a2-8935-2174a0f0eeb1; excerpt; retrieve the complete passage with source.passages)

```text
5.2.10.3, § 2 | Het plan wordt uitgewerkt in overleg met de betrokken partijen, in het bijzonder met de havengebruikers of hun vertegenwoordigers enin voorkomend geval, bevoegde lokale instanties, exploitanten van havenontvangstvoorzieningen, organisaties die uitvoering geven aan de verplichtingen inzake uitgebreide producentenverantwoordelijkheid en vertegenwoordigers van het maatschappelijk middenveld. Dat overleg vindt zowel tijdens de opstelling van het afvalontvangst- en afvalverwerkingsplan als na de goedkeuring ervan plaats, met name als aanzienlijke wijzigingen van de eisen, vermeld in de artikelen 5.2.10.2, 5.2.10.6 en 5.2.10.7, hebben plaatsgevonden.
5.2.10.4, § 3, eerste lid, eerste zin | Als er mogelijk aanzienlijke veranderingen zijn in de werking van de haven meldt de beheerder van de haven dat onmiddellijk aan de OVAM.
5.2.10.5, eerste lid | De beheerder van de haven zorgt ervoor dat aan elke havengebruiker de volgende informatie uit het afvalontvangst- en afvalverwerkingsplan wordt verstrekt: 1° de locatie van de havenontvangstvoorzieningen voor iedere aanlegplaats, en, indien relevant, hun openingstijden; 2° een lijst van afval van schepen dat gewoonlijk door de haven wordt beheerd; 3° een lijst van de contactpunten, de exploitanten van de havenontvangstvoorzieningen en de aangeboden diensten; 4° een beschrijving van de afgifteprocedures; 5° een beschrijving van het kostendekkingssysteem, waaronder, in voorkomend geval, de afvalbeheerregelingen en -fondsen.
5.2.10.8, §1, eerste zin | De kosten van de exploitatie van havenontvangstvoorzieningen voor de ontvangst en verwerking van afval van schepen, met uitzondering van ladingresiduen, worden gedekt door inning van een bijdrage van schepen.
5.2.11.4, § 1, eerste zin | De havenbeheerders die binnenschepen ontvangen en de waterwegbeheerders stellen een passend plan op voor de ontvangst en verwerking van scheepsafval, restlading, overslagresten, ladingsrestanten en waswater.
5.2.11.4, § 2 | Het plan wordt uitgewerkt in overleg met de betrokken partijen, in het bijzonder met de havengebruikers of hun vertegenwoordigers.
5.2.11.5, derde lid, eerste zin | Bij significante veranderingen in de werking van het netwerk van ontvangstinrichtingen moeten de havenbeheerders die binnenschepen ontvangen, en de waterwegbeheerders dat onmiddellijk meedelen aan de OVAM met een beveiligde zending.
5.2.11.6 | De havenbeheerders die binnenschepen ontvangen, en de waterwegbeheerders zorgen ervoor dat voor de binnenschepen de volgende informatie beschikbaar is: 1° een korte verwijzing naar het fundamentele belang van een behoorlijke afgifte van scheepsafval; 2° de locatie van de vaste ontvangstvoorzieningen, met een tekening of kaart; 3° een lijst van de afvalstromen die worden aanvaard; 4° een lijst van contactadressen, exploitanten en geboden diensten; 5° een beschrijving van de afgifteprocedures en van het tariefsysteem; 6° een beschrijving van de procedures voor het melden van vermeende tekortkomingen van havenontvangstvoorzieningen.
5.2.12.3., § 1, eerste lid | De natuurlijke persoon of rechtspersoon, vermeld in artikel 5.2.12.1, stelt voor 1 april van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM: 1° de hoeveelheid ingezamelde gebruikte dierlijke en plantaardige vetten en oliën van huishoudelijke oorsprong; 2° de inrichtingen waar en de wijze waarop de ingezamelde gebruikte dierlijke en plantaardige vetten en oliën van huishoudelijke oorsprong zijn verwerkt.
5.3.8.2, derde lid, eerste zin | De kabel- en leidingbeheerder informeert de beheerder van het openbaar domein over de initiatieven en maatregelen, die overeenkomstig het eerste lid worden genomen en over de termijn waarbinnen die worden uitgevoerd.
5.4.2, eerste zin | De eigenaar van een toegankelijke constructie met risicobouwjaar hoeft niet te beschikken over een geldig asbestinventarisattest als de grondoppervlakte van die constructie kleiner is dan 20 m2.
5.4.15, tweede lid, tweede zin | Bij gewijzigde toestand vraagt de eigenaar een nieuw asbestinventarisattest aan binnen een termijn van één jaar na de vaststelling van de wijziging.
6.1.1.6, §2, vierde lid, tweede zin | De keuringsinstelling stelt het verslag van elke keuring binnen twee maanden na de keuring elektronisch ter beschikking van de OVAM.
6.1.2.4, eerste lid, eerste zin | Elke wijziging in de geregistreerde gegevens wordt elektronisch aan de OVAM meegedeeld.
6.1.3.4, eerste lid, eerste zin | Elke wijziging in de geregistreerde gegevens wordt elektronisch aan de OVAM meegedeeld.
6.2.2 | De indiening van een kennisgevingsdossier en de uitwisseling van informatie voor overbrengingen die vallen onder de voorafgaande schriftelijke kennisgeving en toestemming, vermeld in artikel 4 van verordening (EU) 2024/1157, verlopen via het webloket dat de OVAM via haar website aanbiedt. Voor het invullen van de vervoersdocumenten, vermeld in artikel 16 van verordening (EU) 2024/1157, kan het webloket dat de OVAM via haar website aanbiedt worden gebruikt, of de software, vermeld in artikel 2 van uitvoeringsverordening (EU) 2025/1290 van de Commissie van 2 juli 2025 tot vaststelling van uitvoeringsbepalingen voor Verordening (EU) 2024/1157 van het Europees Parlement en de Raad wat betreft de vereisten die nodig zijn voor de interoperabiliteit tussen het centrale systeem voor de elektronische indiening en uitwisseling van informatie en documenten met betrekking tot de overbrenging van afvalstoffen en andere systemen of software, evenals andere technische en organisatorische vereisten die nodig zijn voor de praktische uitvoering van dergelijke elektronische indiening en uitwisseling van informatie en documenten. Vervoerders die in het kader van artikel 16 van verordening (EU) 2024/1157 uitsluitend optreden als vervoerder vallen binnen het toepassingsgebied van artikel 5, lid 2 van uitvoeringsverordening (EU) 2025/1290 van de Commissie van 2 juli 2025 tot vaststelling van uitvoeringsbepalingen vo
[... 2941 more characters]
```

### gazette-1999-05-21-works-signalling-annexes p-0641c17db5982d14f57acc9b (cited by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844)

```text
artikel 60.2.;
Vu l’association des gouvernements de région à l’élaboration du Gelet op de omstandigheid dat de gewestregeringen bij het ontwer-
présent arrêté; pen van dit besluit betrokken zijn;
Vu les lois sur le Conseil d’Etat, coordonnées le 12 janvier 1973, Gelet op de wetten op de Raad van State, gecoördineerd op
notamment l’article 3, § 1er, remplacé par la loi du 4 juillet 1989 et 12 januari 1973, inzonderheid op artikel 3, §1, vervangen bij de wet van
modifié par la loi du 4 août 1996; 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Vu l’urgence; Gelet op de dringende noodzakelijkheid;
Considérant que le présent arrêté est une des mesures essentielles Overwegende dat dit besluit één van de essentiële maatregelen is
arrêtées par le Ministre des Transports et le Secrétaire d’Etat à la waartoe de Minister van Vervoer en de Staatssecretaris voor Veiligheid
Sécurité dans le cadre du programme d’urgence visant à accroı̂tre la hebben besloten in het kader van het urgentieprogramma om de
sécurité du transport par route; que de nombreux accidents, dont veiligheid van het wegvervoer te verhogen; dat heel wat ongevallen,
certains graves et mortels, sont survenus à hauteur de chantiers sur la waarvan sommige ernstig en met dodelijke afloop, gebeurd zijn ter
voie publique et qu’il convient de renforcer la signalisation minimale hoogte van werken op de openbare weg en dat het bijgevolg
desdits chantiers; qu’il convient en outre de mieux prendre en compte noodzakelijk is de minimale signalisatie van deze werken te verbeteren;
la sécurité des usagers faibles; que ces mesures doivent être prises sans dat bovendien beter rekening moet gehouden worden met de veilig-
délai, heid van de zwakke weggebruikers; dat deze maatregelen zonder
verwijl moeten uitgevaardigd worden,
Arrêtent : Besluiten :
CHAPITRE Ier. — Signalisation des chantiers HOOFDSTUK I. — Signaleren van werken
```

### gazette-1999-05-21-works-signalling-annexes p-70e757faf10642c9b880ccfb (cited by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844, lk-c14d8b30-381e-47d6-9d09-a06f6dbc7891)

```text
Article 1er. Dispositions générales. Artikel 1. Algemene bepalingen.
1.1. La signalisation des chantiers doit être assurée avec le plus grand 1.1. De signalisatie van de werken moet aangebracht worden met de
soin et maintenue, pendant toute la durée des travaux dans un état de meeste zorg en moet tijdens de volledige duur van de werken zuiver en
propreté tel qu’elle reste identifiable par les usagers. instandgehouden worden zodanig dat zij voor de weggebruikers
identificeerbaar blijft.
1.2.1. En vue de garantir la sécurité de la circulation, l’autorisation 1.2.1. Ter verzekering van de veiligheid van het verkeer mag de
prévue à l’article 78.1.1. du règlement général sur la police de la toelating, voorzien in artikel 78.1.1. van het algemeen reglement op de
circulation routière peut, outre les mesures imposées par le présent politie van het wegverkeer, naast de door dit besluit opgelegde
arrêté, prévoir une signalisation routière complémentaire. maatregelen, aanvullende verkeerstekens voorzien.
L’autorisation doit se trouver sur le chantier, et doit être présentée à De toelating moet zich op het werk bevinden en vertoond worden op
toute réquisition de l’autorité compétente. elk verzoek van de bevoegde overheid.
1.2.2. Les travaux ne peuvent commencer que si la signalisation a été 1.2.2. Het werk mag slechts beginnen wanneer de signalisatie
placée. aangebracht is.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17809
1.3.1. Tous les signaux routiers doivent être soit du type rétro- 1.3.1. Al de verkeersborden moeten van het retroflecterend type of
réfléchissant soit du type à éclairage propre. van het type met eigen verlichting zijn.
Les bandes alternées de couleur rouge et blanche, prévues aux De afwisselende witte en rode strepen bedoeld in de artikelen 7.1.1°
articles 7.1.1° et 8.1. et aux annexes au présent arrêté, sont munies de en 8.1. en in de bijlagen bij dit besluit, moeten retroflecterend zijn.
produits rétro-réfléchissants.
1.3.2. Les dispositions relatives aux dimensions et au placement des 1.3.2. De bepalingen betreffende de afmetingen en de plaatsing van
```

### gazette-1999-05-21-works-signalling-annexes p-74e9eca71d87a283a22c3ade (cited by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844, lk-c14d8b30-381e-47d6-9d09-a06f6dbc7891)

```text
signaux routiers et des panneaux additionnels, prévues par l’arrêté de verkeerstekens en van de onderborden, voorzien in het ministerieel
ministériel du 11 octobre 1976 fixant les dimensions minimales et les besluit van 11 oktober 1976, waarbij de minimumafmetingen en de
conditions particulières de placement de la signalisation routière, sont bijzondere plaatsingsvoorwaarden van de verkeerstekens worden
applicables. bepaald, zijn van toepassing.
1.4. Lorsqu’un dispositif d’éclairage est prévu, il fonctionne entre la 1.4. Wanneer een verlichtingstoestel voorzien is, werkt het tussen het
tombée et le lever du jour ainsi qu’en toute circonstance où il n’est plus vallen van de avond en het aanbreken van de dag en in alle
possible de voir distinctement jusqu’à une distance d’environ 200 m. omstandigheden wanneer het niet meer mogelijk is duidelijk te zien tot
op een afstand van ongeveer 200 m.
Par atmosphère limpide, l’éclairage doit rendre la signalisation Bij helder weer moet de verlichting de signalisatie zichtbaar maken
visible à 150 m au moins. op ten minste 150 m.
Lorsqu’un éclairage est prévu pour signaler le chantier ou délimiter Wanneer een verlichting is voorzien om het werk of om een hindernis
un obstacle, les lampes de couleur blanche ou jaunâtre peuvent être te signaleren of af te bakenen, mogen de witte of geelachtige lampen
remplacées par des feux jaune-orange clignotants. Les feux peuvent vervangen worden door oranjegele knipperlichten. De lichten mogen
clignoter indépendamment, simultanément ou en cadence. onafhankelijk, gelijktijdig of opeenvolgend knipperen.
1.5.1. La signalisation routière est, conformément aux dispositions de 1.5.1. De verkeerstekens worden overeenkomstig de bepalingen van
l’article 78.1.2. du règlement général sur la police de la circulation artikel 78.1.2. van het algemeen reglement op de politie van het
routière, enlevée dès que les travaux sont terminés. Il en est de même wegverkeer, weggenomen zodra het werk beëindigd is. Dit geldt
du matériel de signalisation et des panneaux indiquant en jaune sur eveneens voor het signalisatiemateriaal en voor de borden waarop in
fond noir, le nom du responsable de la signalisation et son numéro de het geel, op een zwarte achtergrond, de naam staat van de verantwoor-
téléphone. delijke voor de signalisatie en diens telefoonnummer.
```

### gazette-1999-05-21-works-signalling-annexes p-8f01a8b093aaf17488b7d8b8 (context by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844)

```text
Art. 12. S’agissant des autorisations délivrées conformément à l’arti- Art. 12. Voor de toelatingen, overeenkomstig artikel 78.1.1. van het
cle 78.1.1. de l’arrêté royal du 1er décembre 1975 portant règlement koninklijk besluit van 1 december 1975 houdende algemeen reglement
général sur la police de la circulation routière, avant la mise en vigueur op de politie van het wegverkeer, afgegeven v——r de datum van de
du présent arrêté, la signalisation des chantiers à l’exception des inwerkingtreding van dit besluit, mag de signalisatie voor de werken
chantiers de 1ère catégorie, peut être placée comme prévu dans l’arrêté geplaatst worden zoals bepaald in het ministerieel besluit van 25 maart
ministériel du 25 mars 1977 relatif à la signalisation des chantiers et des 1977 betreffende het signaleren van werken en verkeersbelemmeringen
obstacles sur la voie publique. op de openbare weg, met uitzondering voor de werken van de 1ste
categorie.
CHAPITRE V. — Mise en vigueur HOOFDSTUK V. — Inwerkingtreding
```

### gazette-1999-05-21-works-signalling-annexes p-95eacb4181f3c5b0b762b9b6 (cited by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844, lk-a4a83b26-b1ae-4b8c-88b6-179ee01ee835)

```text
Art. 13. Le présent arrêté entre en vigueur le premier jour du Art. 13. Dit besluit treedt in werking de eerste dag van de tweede
deuxième mois qui suit sa publication au Moniteur belge, à l’exception maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad,
des articles 3 à 7 compris, qui entrent en vigueur le premier jour du met uitzondering van de artikelen 3 tot en met 7, die in werking treden
cinquième mois qui suit sa publication au Moniteur belge. de eerste dag van de vijfde maand na die waarin zij zijn bekendge-
maakt in het Belgisch Staatsblad.
Bruxelles, le 7 mai 1999. Brussel, 7 mei 1999.
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17823
ANNEXE 1 BIJLAGE 1
à l’arrêté ministériel relatif à la signalisation des chantiers et des bij het ministerieel besluit betreffende het signaleren van werken en
obstacles sur la voie publique. verkeersbelemmeringen op de openbare weg.
Vu pour être annexé à l’arrêté ministériel du 7 mai 1999 relatif à la Gezien om te worden gevoegd bij het ministerieel besluit van
signalisation des chantiers et des obstacles sur la voie publique. 7 mei 1999 betreffende het signaleren van werken en verkeersbelem-
meringen op de openbare weg.
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
```

### gazette-1999-05-21-works-signalling-annexes p-1ce1bf5a282d87e020e7b698 (cited by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844, lk-a4a83b26-b1ae-4b8c-88b6-179ee01ee835)

```text
J. PEETERS J. PEETERS
17824 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
ANNEXE 2 BIJLAGE 2
à l’arrêté ministériel relatif à la signalisation des chantiers et des bij het ministerieel besluit betreffende het signaleren van werken en
obstacles sur la voie publique. verkeersbelemmeringen op de openbare weg.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17825
Pour la signalisation d’un même chantier, le balisage qui est placé à Voor de signalisatie van eenzelfde werk moeten de bakens die rechts
droite ou à gauche du conducteur, doit être du même type. of links van de bestuurder worden geplaatst van hetzelfde type zijn.
17826 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17827
Vu pour être annexé à l’arrêté ministériel du 7 mai 1999 relatif à la Gezien om te worden gevoegd bij het ministerieel besluit van
signalisation des chantiers et des obstacles sur la voie publique. 7 mei 1999 betreffende het signaleren van werken en verkeersbelem-
meringen op de openbare weg.
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
17828 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
ANNEXE 3 BIJLAGE 3
à l’arrêté ministériel relatif à la signalisation des chantiers et des bij het ministerieel besluit betreffende het signaleren van werken en
```

### road-works-signalling-ministerial-decree-1999 p-014272819fa285710ce01f69 (context by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 1999050748
Naar boven
Naar boven
```

### road-works-signalling-ministerial-decree-1999 p-63e386793d173c824a48ba9a (cited by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844)

```text
Titel
1999014134
7 MEI 1999. - Ministerieel besluit betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg (NOTA : opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021) (NOTA : Raadpleging van vroegere versies vanaf 21-05-1999 en tekstbijwerking tot 11-02-2021)
Bron: Verkeerswezen
Publicatie: 21 mei 1999
Nummer: 1999014134
bladzijde: 17808
Dossiernummer: 1999-05-07/48
Inwerkingtreding : 1 juli 1999
Deze tekst wijzigt de volgende tekst:
1977032512
1 gearchiveerde versie
1 uitvoeringbesluit
```

### road-works-signalling-ministerial-decree-1999 p-892c0176aadac9ec6fd7e0b9 (context by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844)

```text
Inhoudstafel
HOOFDSTUK I. - Signaleren van werken.
```

### gazette-1999-05-21-works-signalling-annexes p-54296e676f09d4a8ced7b778 (context by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844)

```text
Art. 2. Le présent arrêté entre en vigueur le jour de sa publication au Art. 2. Dit besluit treedt in werking de dag waarop het in het
Moniteur belge. Belgisch Staatsblad wordt bekendgemaakt.
Donné à Bruxelles, le 7 mai 1999. Gegeven te Brussel, 7 mei 1999.
ALBERT ALBERT
Par le Roi : Van Koningswege :
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
c
F. 99 — 1430 [C − 99/14134] N. 99 — 1430 [C − 99/14134]
7 MAI 1999. — Arrêté ministériel relatif à la signalisation 7 MEI 1999. — Ministerieel besluit betreffende het signaleren
des chantiers et des obstacles sur la voie publique van werken en verkeersbelemmeringen op de openbare weg
Le Ministre de l’Intérieur et le Secrétaire d’Etat à la Sécurité, De Minister van Binnenlandse Zaken en de Staatssecretaris
voor Veiligheid,
Vu la loi relative à la police de la circulation routière, coordonnée le Gelet op de wet betreffende de politie over het wegverkeer,
16 mars 1968, notamment l’article 1er, modifié par les lois des gecoördineerd op 16 maart 1968, inzonderheid op artikel 1, gewijzigd
21 juin 1985 et 20 juillet 1991; bij de wetten van 21 juni 1985 en 20 juli 1991;
Vu l’arrêté royal du 1er décembre 1975 portant règlement général sur Gelet op het koninklijk besluit van 1 december 1975 houdende
la police de la circulation routière, notamment l’article 60.2.; algemeen reglement op de politie van het wegverkeer, inzonderheid op
```

### road-code-1975 p-b3f415516615927788474732 (context by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844, lk-9479acc3-a5b9-4e11-b73b-dd654ad03018)

```text
77.8. <Ingevoegd bij KB 1997-07-16/32, art. 14, 2�; Inwerkingtreding : 01-10-1997> Een dambordmarkering die bestaat uit witte vierkanten, mag op de grond worden aangebracht.
[3 Zij bakent af:
- de bijzonder overrijdbare bedding voorbehouden aan voertuigen van geregelde diensten voor gemeenschappelijk vervoer,
- de plaats die deze beddingen met elkaar verbindt of het begin of einde aankondigt van die bedding,
- een overweg.]3
Stilstaan en parkeren op deze markering is verboden.
----------
(1)<W 2022-05-15/07, art. 12, 099; Inwerkingtreding : 01-07-2022>
(2)<KB 2022-07-30/21, art. 26, 100; Inwerkingtreding : 01-10-2022>
(3)<KB 2022-07-30/21, art. 27, 100; Inwerkingtreding : 01-10-2022>
HOOFDSTUK IV. - ALLERHANDE BEPALINGEN.
```

### road-code-1975 p-2b1dedac0bcd49515cca219d (cited by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844, lk-9479acc3-a5b9-4e11-b73b-dd654ad03018)

```text
Art. 78. SIGNALEREN VAN WERKEN EN VERKEERSBELEMMERINGEN.
78.1.1. Het signaleren van de op de openbare weg aangebrachte werken valt ten laste van diegene die de werken uitvoert.
Wanneer verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden moeten worden aangewend, mag deze signalisatie slechts worden aangebracht op voorwaarde dat daartoe toelating is gegeven :
- door de Minister tot wiens bevoegdheid het beheer van de autosnelwegen behoort of door zijn gemachtigde, zo het een autosnelweg betreft;
- door de burgemeester of zijn gemachtigde zo het een andere openbare weg betreft.
De toelating bepaalt in elk geval de verkeerstekens die zullen gebruikt worden.
78.1.2. De verkeerstekens moeten weggenomen worden door diegene die de werken uitvoert zodra deze be�indigd zijn.
78.2. De verkeersbelemmeringen moeten worden gesignaleerd :
- hetzij door de overheid die het beheer van de openbare weg heeft, wanneer het een belemmering betreft die niet te wijten is aan de daad van een derde;
- hetzij door hem die de belemmering in het leven geroepen heeft.
Ingeval deze laatste in gebreke blijft, neemt de overheid die het beheer van de openbare weg heeft, deze verplichting op zich; de kosten die hieruit voortvloeien kunnen door die overheid teruggevorderd worden van de in gebreke gebleven persoon.
Art. 78_WAALS_GEWEST.
<Opgeheven bij DWG 2018-07-17/04, art. 89, 079; Inwerkingtreding : 01-01-2019>
```

### road-code-1975 p-51edaa91f897d024451bb8b5 (context by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844, lk-9479acc3-a5b9-4e11-b73b-dd654ad03018)

```text
Art. 79. AFBAKENING VAN DE OPENBARE WEG.
De randen van de openbare weg of van de rijbaan mogen gesignaleerd worden door reflectoren.
Deze reflectoren moeten zodanig aangebracht zijn dat de weggebruikers aan hun rechterzijde slechts de rode of oranje en aan hun linkerzijde slechts de witte reflectoren zien.
```

### gazette-1999-05-21-works-signalling-annexes p-b5f38303d781b1e33c4870de (context by lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

```text
a) La signalisation prévue à l’article 2.2.1.3° pour les autoroutes est a) De signalisatie voorzien voor de autosnelwegen bij artikel 2.2.1. 3°
applicable. is van toepassing.
b) Si l’emplacement du chantier oblige les piétons, les cyclistes et les b) Indien de inplanting van het werk de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues de quitter le trottoir ou la bestuurders van tweewielige bromfietsen noodzaakt het trottoir of het
piste cyclable et de circuler sur la chaussée, un couloir d’au moins fietspad te verlaten en de rijbaan te volgen, wordt langsheen het werk
1,00 m de largeur est aménagé le long du chantier. Dans ce cas, la zone een gang aangebracht van ten minste 1,00 m breed. In dit geval is de
de sécurité prévue à l’article 2.1.1.3° n’est pas obligatoire. veiligheidszone voorzien in artikel 2.1.1.3° niet verplicht.
Dans ce cas : In dit geval wordt :
— le balisage qui sépare la circulation des piétons, des cyclistes et des — de afbakening die het verkeer van de voetgangers, de fietsers en
conducteurs de cyclomoteurs à deux roues de celle des autres usagers, de bestuurders van tweewielige bromfietsen scheidt van dat van de
est réalisé et éclairé conformément aux dispositions de l’article 2.2.1.3°; andere weggebruikers, aangebracht en verlicht overeenkomstig de
bepalingen van artikel 2.2.1. 3°;
— le balisage qui sépare la circulation des piétons, des cyclistes et des — de afbakening die het verkeer van de voetgangers, de fietsers en
conducteurs de cyclomoteurs à deux roues du chantier est réalisé, sur de bestuurders van tweewielige bromfietsen scheidt van het werk
toute la longueur, soit par un dispositif rigide, soit par un filet de aangebracht, over de volledige lengte hetzij door een stevige inrichting
protection, et éclairé de manière adéquate. hetzij door een beschermnet, en op een gepaste manier verlicht.
2.2.2.4° Signalisation de fin de chantier : 2.2.2.4° Signalisatie van het einde van het werk :
La signalisation prévue à l’article 2.2.1.4° pour les autoroutes est De signalisatie voorzien voor de autosnelwegen bij artikel 2.2.1. 4° is
applicable. van toepassing.
```

### gazette-1999-05-21-works-signalling-annexes p-799b0716c296a5594799a738 (cited by lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

```text
Art. 3. Chantiers de 2ème catégorie. Art. 3. Werken van 2e categorie.
3.1. Chantiers gênant fortement la circulation. 3.1. Werken die het verkeer sterk hinderen.
Il s’agit de chantiers qui, à un endroit quelconque, ont une largeur Het betreft de werken die op welke plaats ook, zo breed zijn dat ten
telle qu’au moins une bande ou la largeur d’une bande de circulation minste een rijstrook of de breedte van een rijstrook onttrokken wordt
est soustraite au trafic sur la chaussée. aan het verkeer op de rijbaan.
3.1.1° Signalisation à distance : 3.1.1° Signalisatie op afstand :
a) Les distances mentionnées ci-après sont approximatives et mesu- a) De hierna vermelde afstanden zijn benaderend en worden gemeten
rées à partir du dispositif placé à l’endroit où commence le chantier; vanaf de inrichting geplaatst op de plaats waar het werk begint; zij
elles peuvent être adaptées à la disposition des lieux. mogen aangepast worden aan de plaatsgesteldheid.
b) Le signal A31 est placé à 400 m et complété par un panneau b) Het verkeersbord A31 wordt geplaatst op 400 m en aangevuld met
additionnel du type I de l’annexe 1 au présent arrêté. een onderbord van het type I van bijlage 1 bij dit besluit.
c) Le signal A31 ou un signal de danger plus approprié est placé à c) Het verkeersbord A31 of een beter aangepast gevaarsbord wordt
150 m. geplaatst op 150 m.
d) Un signal C43 limitant la vitesse à 50 km/h est placé au-dessous du d) Een verkeersbord C43 dat de snelheid tot 50 km/h beperkt, wordt
signal de danger à moins que la disposition des lieux n’impose déjà onder het gevaarsbord aangebracht, indien ten minste de plaatsgesteld-
avant une vitesse inférieure. heid niet voordien reeds een lagere snelheid vereiste.
Ce signal C43 limitant la vitesse à 50 km/h est annoncé à 200 m par Dit verkeersbord C43 dat de snelheid tot 50 km/h beperkt, wordt op
un signal identique complété par un panneau additionnel du type I de 200 m aangekondigd door een identiek verkeersbord, aangevuld met
l’annexe 1 au présent arrêté. een onderbord van het type I van bijlage 1 bij dit besluit.
e) Le dispositif du type I de l’annexe 3 au présent arrêté peut être e) De inrichting van type I van bijlage 3 bij dit besluit mag worden
```

### gazette-1999-05-21-works-signalling-annexes p-6de9f5236a44d627fa66a190 (cited by lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

```text
placé. Dans ce cas, les signaux A31 ou des signaux de danger plus geplaatst. In dit geval, worden de verkeersborden A31 of beter
appropriés et C43 sont incorporés dans ce dispositif. aangepaste gevaarsborden en C43 opgenomen in de inrichting.
f) Lorsque le nombre de bandes de circulation diminue ou lorsque les f) Wanneer het aantal rijstroken vermindert of wanneer de rijstroken
bandes de circulation se déportent, un signal du type F79 à F85 est uitwijken, wordt een verkeersbord van het model F79 tot F85 geplaatst,
placé, sauf si une seule bande de circulation reste disponible pour la behalve indien slechts één rijstrook beschikbaar blijft voor het verkeer
circulation dans les deux directions et que la circulation est réglée par in beide richtingen en dit verkeer geregeld wordt door de verkeersbor-
les signaux B19 et B21 ou par des signaux lumineux de circulation. den B19 en B21 of door verkeerslichten.
Ce signal est placé à 500 m avant le signal A31 prévu au b). Dit verkeersbord wordt geplaatst op 500 m voor het verkeersbord
A31 voorzien onder b).
Dans ce cas, un guidage est réalisé à 50 m à partir de l’endroit où In dit geval wordt een geleiding aangebracht vanop een afstand van
commence le chantier. 50 m vanaf het begin van het werk.
Le balisage est réalisé par un des dispositifs du type I de l’annexe 2 De geleiding wordt aangebracht door een van de middelen van type I
au présent arrêté. van bijlage 2 bij dit besluit.
Les balises sont espacées de 10 m au maximum. De bakens zijn ten hoogste 10 m van elkaar verwijderd.
Alternativement, au moins une balise sur deux est pourvue d’un Afwisselend wordt minstens één baken op twee voorzien van witte
éclairage réalisé au moyen de lampes de couleur blanche ou jaunâtre. of geelachtige lampen.
3.1.2° Signalisation sur place au début du chantier : 3.1.2° Signalisatie ter plaatse aan het begin van het werk :
a) Un dispositif de l’annexe 4 au présent arrêté est placé au début du a) Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het
chantier. begin van het werk.
17814 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
```

### gazette-1999-05-21-works-signalling-annexes p-83a9a8b91f280c6dce20e0ca (cited by lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

```text
Un signal D1 dont la flèche est inclinée à environ 45° vers le sol est Een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer
placé au-dessus de la barrière; son bord inférieur se trouve au moins à 45° naar beneden gericht is, wordt geplaatst boven het hek; de
1,50 m du sol. Un feu jaune-orange clignotant est placé au-dessus de ce onderrand van het verkeersbord bevindt zich op ten minste 1,50 m
signal. boven de grond. Een oranjegeel knipperlicht wordt boven dit verkeers-
bord geplaatst.
Sur toute la largeur de la barrière, des feux jaune-orange clignotants Over de ganse breedte van het hek worden oranjegele knipperlichten
sont fixés à une distance maximale d’un mètre l’un de l’autre. Le vastgemaakt met een tussenafstand van ten hoogste 1 m. Het aantal
nombre de feux ne peut être inférieur à trois. lichten mag niet kleiner zijn dan drie.
b) Si pour une raison quelconque, la barrière n’empêche pas b) Indien om een of andere reden het hek niet helemaal de toegang
entièrement d’avoir accès à la chaussée ou à la partie de la chaussée verhindert tot de rijbaan of tot het gedeelte van de rijbaan dat aan het
soustraite à la circulation, des cônes de trafic sont placés pendant le jour verkeer onttrokken is, worden tijdens de dag verkeerskegels geplaatst
dans le prolongement de la barrière afin d’indiquer efficacement toute in het verlengde van het hek, ten einde gans het gedeelte van de
la partie de la voie publique rendue inaccessible aux usagers. openbare weg dat voor de weggebruikers ontoegankelijk gemaakt is,
afdoende aan te duiden.
c) Si la circulation n’est autorisée que dans un seul sens sur la partie c) Indien op het gedeelte van de rijbaan dat nog toegankelijk is voor
de la chaussée encore accessible à la circulation, la barrière placée à het verkeer, dat verkeer slechts toegelaten wordt in één richting, wordt
l’extrémité opposée du chantier et qui interdit la circulation sur cette boven het hek, geplaatst aan het tegenovergestelde uiteinde van het
même partie de la chaussée, est surmontée en son milieu par un signal werk en dat het verkeer op dit gedeelte van de rijbaan verhindert, in het
C1 dont le bord inférieur se trouve au moins à 1,50 m du sol. Un feu midden een verkeersbord C1 aangebracht, waarvan de onderrand zich
jaune-orange clignotant est placé au-dessus de ce signal. op ten minste 1,50 m boven de grond bevindt. Een oranjegeel
```

### gazette-1999-05-21-works-signalling-annexes p-0c39dca13f7374ce97830588 (cited by lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

```text
knipperlicht wordt boven dit verkeersbord geplaatst.
d) Si l’emplacement du chantier est tel que la circulation est interdite d) Indien de inplanting van het werk zo is dat het verkeer op de
dans les deux sens sur la chaussée, la barrière placée à chacune des rijbaan in de twee richtingen verboden is, wordt boven het hek,
extrémités du chantier sera surmontée en son milieu par un signal C3 geplaatst aan elk van de uiteinden van het werk, in het midden een
complété, éventuellement, par le panneau additionnel ″EXCEPTE verkeersbord C3 aangebracht, eventueel aangevuld met een onderbord
CIRCULATION LOCALE″ du type II de l’annexe 1 au présent arrêté; le ″UITGEZONDERD PLAATSELIJK VERKEER″, van het type II van
bord inférieur de ce signal se trouve au moins à 1,50 m du sol. Un feu bijlage 1 bij dit besluit; de onderrand van dit verkeersbord bevindt zich
jaune-orange clignotant est placé au-dessus du signal. op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht
wordt boven het verkeersbord geplaatst.
e) Le dispositif visé au a) peut être remplacé ou complété par le e) De inrichting bedoeld onder a) mag worden vervangen door of
dispositif du type II de l’annexe 3 au présent arrêté. aangevuld met de inrichting van type II van bijlage 3 bij dit besluit.
3.1.3° Signalisation latérale : 3.1.3° Zijdelingse signalisatie :
Le balisage latéral est réalisé par un des dispositifs du type II de De zijdelingse afbakening wordt aangebracht door een van de
l’annexe 2 au présent arrêté. middelen van type II van bijlage 2 bij dit besluit.
Ces dispositifs de balisage sont espacés au maximum de 30 m; ils Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar
sont pourvus d’un éclairage réalisé au moyen de lampes de couleur verwijderd; zij zijn voorzien van een verlichting met witte of geelach-
blanche ou jaunâtre. tige lampen.
3.1.4° Signalisation de fin de chantier : 3.1.4° Signalisatie van het einde van het werk :
a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m a) Het verkeersbord F47 en de verkeersborden die het einde van een
environ au-delà de la fin du chantier ou après le dernier dispositif de verbod aanduiden worden geplaatst op ongeveer 25 m voorbij het
```

### gazette-1999-05-21-works-signalling-annexes p-2fb153a2790d0335b2c51943 (cited by lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

```text
balisage. einde van het werk of voorbij het laatste afbakeningsmiddel.
b) L’entrepreneur place entre 50 m et 100 m au-delà de la fin du b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een
chantier, un panneau indiquant en jaune sur fond noir le nom du bord waarop in het geel, op een zwarte achtergrond, de naam staat van
responsable de la signalisation et son numéro de téléphone. de verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,12 m. 0,12 m.
3.2. Chantiers gênant peu la circulation. 3.2. Werken die het verkeer weinig hinderen.
Il s’agit de chantiers qui, à un endroit quelconque, ont une largeur Het betreft de werken die op welke plaats ook, zo breed zijn dat
telle que moins d’une bande ou moins de la largeur d’une bande de minder dan een rijstrook of minder dan de breedte van een rijstrook
circulation est soustraite au trafic sur la chaussée, ainsi que ceux qui onttrokken wordt aan het verkeer op de rijbaan, alsook deze die
sont établis en dehors de la chaussée mais qui influencent la circulation ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan
sur celle-ci. beı̈nvloeden.
3.2.1° Signalisation à distance : 3.2.1° Signalisatie op afstand :
a) Les distances mentionnées ci-après sont approximatives et mesu- a) De hierna vermelde afstanden zijn benaderend en worden gemeten
rées à partir du dispositif placé à l’endroit où commence le chantier. vanaf de inrichting geplaatst op de plaats waar het werk begint; zij
Elles peuvent être adaptées à la disposition des lieux. mogen aangepast worden aan de plaatsgesteldheid.
b) Le signal A31 est placé à 300 m et complété par un panneau b) Het verkeersbord A31 wordt geplaatst op 300 m en aangevuld met
additionnel du type I de l’annexe 1 au présent arrêté. een onderbord van het type I van bijlage 1 bij dit besluit.
c) Le signal A31 ou un signal de danger plus approprié est placé à c) Het verkeersbord A31 of een beter aangepast gevaarsbord wordt
150 m. Un signal C43 limitant la vitesse à 50 km/h peut être placé geplaatst op 150 m. Een verkeersbord C43 dat de snelheid tot 50 km/h
```

### gazette-1999-05-21-works-signalling-annexes p-fe7f43632671ad69e38165a7 (cited by lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

```text
au-dessous du signal de danger, à moins que la disposition des lieux beperkt, mag onder het gevaarsbord aangebracht worden indien
n’impose déjà avant une vitesse inférieure. tenminste de plaatsgesteldheid niet voordien reeds een lagere snelheid
vereiste.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17815
Ce signal C43 limitant la vitesse à 50 km/h est annoncé à 200 m par Dit verkeersbord C43 dat de snelheid tot 50 km/h beperkt, wordt op
un signal identique complété par un panneau additionnel du type I de 200 m aangekondigd door een identiek verkeersbord, aangevuld met
l’annexe 1 au présent arrêté. een onderbord van het type I van bijlage 1 bij dit besluit.
d) Le dispositif du type I de l’annexe 3 au présent arrêté peut être d) De inrichting van type I van bijlage 3 bij dit besluit mag worden
placé. Dans ce cas, les signaux A31 ou un signal de danger plus geplaatst. In dit geval worden de verkeersborden A31, of een beter
approprié et C43 sont incorporés dans le dispositif. aangepast gevaarsbord, en C43 opgenomen in de inrichting.
3.2.2° Signalisation sur place au début du chantier : 3.2.2° Signalisatie ter plaatse aan het begin van het werk :
Un dispositif de l’annexe 4 au présent arrêté est placé au début du Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het
chantier. begin van het werk.
Si une partie du chantier au moins est aménagée sur la chaussée, un Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt
signal D1 dont la flèche est inclinée à environ 45° vers le sol est placé een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45°
au-dessus du dispositif; son bord inférieur se trouve au moins à 1,50 m naar beneden gericht is, geplaatst boven de inrichting; de onderrand
du sol. Un feu jaune-orange clignotant est placé au-dessus de ce signal. van het verkeersbord bevindt zich op ten minste 1,50 m boven de
grond. Een oranjegeel knipperlicht wordt boven dit verkeersbord
geplaatst.
Sur toute la largeur de la barrière, des feux jaune-orange clignotants Over de ganse breedte van het hek worden oranjegele knipperlichten
```

### gazette-1999-05-21-works-signalling-annexes p-7cbed7efae4cd2649f609b53 (cited by lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

```text
sont fixés à une distance maximale de 1,00 m l’un de l’autre. Le nombre vastgemaakt met een tussenafstand van ten hoogste 1,00 m. Het aantal
de feux ne peut être inférieur à trois. lichten mag niet kleiner zijn dan drie.
Ce dispositif peut être remplacé ou complété par le dispositif du Deze inrichting mag worden vervangen door of aangevuld met de
type II de l’annexe 3 au présent arrêté. inrichting van type II van bijlage 3 bij dit besluit.
3.2.3° Signalisation latérale : 3.2.3° Zijdelingse signalisatie :
a) Le balisage latéral est réalisé par un des dispositifs du type II de a) De zijdelingse afbakening wordt aangebracht door een van de
l’annexe 2 au présent arrêté. middelen van type II van bijlage 2 bij dit besluit.
Ces dispositifs de balisage sont espacés au maximum de 30 m; ils Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar
sont pourvus d’un éclairage réalisé au moyen de lampes de couleur verwijderd; zij zijn voorzien van een verlichting met witte of geelach-
blanche ou jaunâtre. tige lampen.
b) Si l’emplacement du chantier oblige les piétons, les cyclistes et les b) Indien de inplanting van het werk de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues de quitter le trottoir ou la bestuurders van tweewielige bromfietsen noodzaakt het trottoir of het
piste cyclable et de circuler sur la chaussée, un couloir est aménagé le fietspad te verlaten en de rijbaan te volgen, wordt langsheen het werk
long du chantier : een gang aangebracht van :
- d’au moins 1,50 m lorsqu’une seule de ces catégories d’usagers doit - ten minste 1,50 m wanneer slechts één van de categorieën van
l’emprunter; weggebruikers er moet gebruik van maken;
- d’au moins 2 m lorsque tant les piétons que les cyclistes et les - ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders
conducteurs de cyclomoteurs à deux roues doivent l’emprunter. van tweewielige bromfietsen er samen moeten gebruik van maken.
Lorsque dans des circonstances exceptionnelles des lieux, cela n’est pas Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit
possible, la largeur du couloir peut être réduite à 1 m. niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
```

### gazette-1999-05-21-works-signalling-annexes p-5fb78e4aabd41adbba7c7986 (context by lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

```text
Dans ce cas : In dit geval wordt :
- le balisage qui sépare la circulation des piétons, des cyclistes et des - de afbakening die het verkeer van de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues de celle des autres usagers, bestuurders van tweewielige bromfietsen scheidt van dat van de andere
est réalisé et éclairé conformément aux dispositions du a) ci-dessus; weggebruikers, aangebracht en verlicht overeenkomstig de bepalingen
van a) hierboven;
- le balisage qui sépare la circulation des piétons, des cyclistes et des - de afbakening die het verkeer van de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues du chantier lui-même est bestuurders van tweewielige bromfietsen scheidt van het werk zelf,
réalisé, sur toute sa longueur, soit par un dispositif suffisamment rigide, aangebracht over de volledige lengte, hetzij door een voldoende stevige
soit par un filet de protection, et éclairé de manière adéquate. inrichting, hetzij door een beschermnet, en op gepaste manier verlicht.
3.2.4° Signalisation de fin de chantier : 3.2.4° Signalisatie van het einde van het werk :
a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m a) Het verkeersbord F47 en de verkeersborden die het einde van een
environ au-delà de la fin du chantier, ou après le dernier dispositif de verbod aanduiden worden geplaatst op ongeveer 25 m voorbij het
balisage. einde van het werk of voorbij het laatste afbakeningsmiddel.
b) L’entrepreneur place entre 50 m et 100 m au-delà de la fin du b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een
chantier, un panneau indiquant en jaune sur fond noir le nom du bord waarop in het geel, op een zwarte achtergrond, de naam staat van
responsable de la signalisation et son numéro de téléphone. de verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,12 m. 0,12 m.
```

### gazette-1999-05-21-works-signalling-annexes p-2d82e6bc6c0281869adb73c7 (context by lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca)

```text
responsable de la signalisation et son numéro de téléphone. de verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,06 m. 0,06 m.
```

### gazette-1999-05-21-works-signalling-annexes p-6ae3b66b74e5c5141ee5f802 (cited by lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca)

```text
Art. 5. Chantiers de 4ème catégorie. Art. 5. Werken van 4e categorie.
5.1. L’emplacement du chantier oblige les piétons, les conducteurs de 5.1. De ligging van het werk noodzaakt de voetgangers, de fietsers en
bicyclettes et de cyclomoteurs à deux roues de quitter le trottoir ou la de bestuurders van tweewielige bromfietsen om het trottoir of fietspad
piste cyclable, sans emprunter la chaussée. te verlaten, zonder op de rijbaan te komen.
5.1.1° signalisation à distance : 5.1.1° signalisatie op afstand :
un signal A31 complété par un panneau additionnel du type I de een verkeersbord A31 aangevuld met een onderbord van type I van
l’annexe 1 au présent arrêté, est placé à 50 m du début du chantier. bijlage 1 bij dit besluit, wordt geplaatst op 50 m vóór het begin van het
werk.
5.1.2° signalisation sur place, au début du chantier : 5.1.2° signalisatie ter plaatse aan het begin van het werk :
un dispositif de l’annexe 4 au présent arrêté doit être placé au début een inrichting van bijlage 4 bij dit besluit moet aan het begin van het
du chantier. Au moins un feu jaune-orange clignotant doit être placé sur werk geplaatst worden. Er moet ten minste één oranjegeel knipperlicht
le dispositif. op de inrichting geplaatst worden.
5.1.3° signalisation latérale : 5.1.3° zijdelingse signalisatie :
a) Le long du chantier, un couloir est aménagé : a) Langsheen het werk wordt een gang aangebracht van :
- d’au moins 1,50 m lorsqu’une seule de ces catégories d’usagers doit - ten minste 1,50 m wanneer slechts één van de categorieën van
l’emprunter; weggebruikers er moet gebruik van maken;
- d’au moins 2 m lorsque tant les piétons que les cyclistes et les - ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders
conducteurs de cyclomoteurs à deux roues doivent l’emprunter. van tweewielige bromfietsen er samen moeten gebruik van maken.
Lorsque dans des circonstances exceptionnelles des lieux, cela n’est pas Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit
possible, la largeur du couloir peut être réduite à 1 m. niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
```

### gazette-1999-05-21-works-signalling-annexes p-358d5d5aeee477c8ed7d255b (cited by lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca)

```text
b) Le balisage latéral qui sépare la circulation des piétons, des b) De zijdelingse afbakening die het verkeer van de voetgangers, de
cyclistes et des conducteurs de cyclomoteurs à deux roues de celle des fietsers en de bestuurders van tweewielige bromfietsen van dat van de
autres usagers, est réalisé par un des dispositifs du type II de l’annexe 2 andere weggebruikers scheidt, wordt aangebracht door een van de
au présent arrêté et éclairé de manière adéquate. middelen van type II van bijlage 2 bij dit besluit en op gepaste manier
verlicht.
S’il est fait usage de cônes de trafic, ils ont une hauteur minimale de Wanneer verkeerskegels worden gebruikt, hebben zij een minimale
0,40 m. hoogte van 0,40 m.
c) Lorsque la différence de niveau entre le chantier et l’endroit où les c) Wanneer het niveauverschil tussen het werk en de plaats waar de
piétons, les cyclistes et les conducteurs de cyclomoteurs à deux roues se voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen
trouvent, est de plus de 0,20 m, soit un dispositif suffisamment solide, zich bevinden meer dan 0,20 m bedraagt, wordt over de volledige
soit un filet de protection est placé sur toute la longueur. lengte hetzij een voldoende stevige inrichting, hetzij een beschermnet
aangebracht.
Si cette différence de niveau est inférieure à 0,20 m, il est fait usage Indien dit niveauverschil minder dan 0,20 m bedraagt, worden de
de cônes de trafic du type II de l’annexe 2 au présent arrêté. verkeerskegels van type II van bijlage 2 bij dit besluit gebruikt.
Ils sont espacés au maximum de 5 m. Zij worden ten hoogste op 5 m van elkaar geplaatst.
Ils ont une hauteur minimale de 0,40 m. Zij hebben een minimale hoogte van 0,40 m.
d) La signalisation latérale est éclairée de manière adéquate au moyen d) De zijdelingse signalisatie wordt op gepaste manier verlicht met
de lampes de couleur blanche ou jaunâtre. witte of gele lampen.
5.1.4° Signalisation de fin de chantier : 5.1.4° Signalisatie van het einde van het werk :
a) Le signal F47 est placé à 25 m environ au-delà de la fin du chantier a) Het verkeersbord F47 wordt geplaatst op ongeveer 25 m voorbij
```

### gazette-1999-05-21-works-signalling-annexes p-3c2e457e9d1161d6c5ca4977 (cited by lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca)

```text
ou après le dernier dispositif de balisage. het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) L’entrepreneur place à 30 m environ au-delà de la fin du chantier, b) Ongeveer 30 m voorbij het werk plaatst de aannemer een bord
un panneau indiquant en jaune sur fond noir le nom du responsable de waarop in het geel, op een zwarte achtergrond, de naam staat van de
la signalisation et son numéro de téléphone. verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,06 m. 0,06 m.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17819
5.2. L’emplacement du chantier n’oblige pas les piétons, les cyclistes 5.2. De ligging van het werk noodzaakt de voetgangers, de fietsers en
et les conducteurs de cyclomoteurs à deux roues de quitter le trottoir ou de bestuurders van tweewielige bromfietsen niet om het trottoir of het
la piste cyclable : fietspad te verlaten :
La signalisation mentionnée ci-après ne peut être placée pour autant De hierna vermelde signalisatie mag slechts geplaatst worden
que les piétons, les cyclistes et les conducteurs de cyclomoteurs à deux voorzover de voetgangers, de fietsers en de bestuurders van tweewie-
roues disposent d’un couloir d’au moins 1,00 m. lige bromfietsen over een gang beschikken van ten minste 1,00 m breed.
Si ce n’est pas le cas, le chantier est signalé conformément à Is dit niet het geval, dan wordt het werk gesignaleerd overeenkom-
l’article 5.1. du présent arrêté. stig artikel 5.1. van dit besluit.
5.2.1. Chantiers qui sont établis sur une distance de plus de 20 m 5.2.1. Werken die ingeplant zijn over een afstand van meer dan
environ. ongeveer 20 m.
5.2.1.1° signalisation à distance : 5.2.1.1° signalisatie op afstand :
le signal A31, complété par un panneau additionnel du type I de het verkeersbord A31 aangevuld met een onderbord van type I van
l’annexe 1 au présent arrêté, est placé à environ 50 m. bijlage 1 bij dit besluit, wordt geplaatst op ongeveer 50 m.
```

### gazette-1999-05-21-works-signalling-annexes p-33665e62bddd6c5a99a1280e (cited by lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca)

```text
5.2.1.2° signalisation sur place au début du chantier : 5.2.1.2° signalisatie ter plaatse aan het begin van het werk :
un dispositif de l’annexe 4 au présent arrêté est placé sur toute la een inrichting van bijlage 4 bij dit besluit wordt geplaatst over gans
largeur du chantier. Au moins un feu jaune-orange clignotant est placé de breedte van het werk. Er wordt minstens één oranjegeel knipperlicht
sur le dispositif. op de inrichting geplaatst.
5.2.1.3° signalisation latérale : 5.2.1.3° zijdelingse signalisatie :
a) Lorsque la différence de niveau entre le chantier et l’endroit où les a) Wanneer het niveauverschil tussen het werk en de plaats waar de
piétons, les cyclistes et les conducteurs de cyclomoteurs à deux roues se voetgangers, de fietsers, en de bestuurders van tweewielige bromfiet-
trouvent, est de plus de 0,20 m, soit un dispositif suffisamment solide, sen zich bevinden meer dan 0,20 m bedraagt, wordt over de volledige
soit un filet de protection est placé sur toute la longueur. lengte hetzij een voldoende stevige inrichting, hetzij een beschermnet
aangebracht.
Si cette différence de niveau est inférieure à 0,20 m, il est fait usage Indien dit niveauverschil minder dan 0,20 m bedraagt, worden de
de cônes de trafic du type II de l’annexe 2 au présent arrêté. verkeerskegels van type II van bijlage 2 bij dit besluit gebruikt.
Ils sont espacés au maximum de 5 m. Zij worden ten hoogste op 5 m van elkaar geplaatst.
Ils ont une hauteur minimale de 0,40 m. Zij hebben een minimale hoogte van 0,40 m.
b) La signalisation latérale est éclairée de manière adéquate au moyen b) De zijdelingse signalisatie wordt op gepaste manier verlicht met
de lampes de couleur blanche ou jaunâtre. witte of geelachtige lampen.
c) Le signal F47 est placé à 25 m environ au-delà de la fin du chantier c) Het verkeersbord F47 wordt geplaatst op ongeveer 25 m voorbij
ou après le dernier dispositif de balisage. het einde van het werk of voorbij het laatste afbakeningsmiddel.
L’entrepreneur place à 30 m environ au-delà de la fin du chantier, un Ongeveer 30 m voorbij het werk plaatst de aannemer een bord
panneau indiquant en jaune sur fond noir le nom du responsable de la waarop in het geel, op een zwarte achtergrond, de naam staat van de
```

### gazette-1999-05-21-works-signalling-annexes p-b5181ad4f03523b5b29a6329 (cited by lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca)

```text
signalisation et son numéro de téléphone. verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,06 m. 0,06 m.
5.2.2. Chantiers qui sont établis sur une distance de moins de 20 m 5.2.2. Werken die ingeplant zijn over een afstand van minder dan
environ : tout le chantier est balisé soit par un dispositif suffisamment ongeveer 20 m : het volledige werk wordt afgebakend hetzij door een
rigide, soit par un filet de protection, et éclairé de manière adéquate au voldoende stevige inrichting, hetzij door een beschermnet, en op
moyen de lampes de couleur blanche ou jaunâtre. gepaste manier verlicht met witte of geelachtige lampen.
5.3. Chantiers établis sur les accotements sur lesquels les piétons 5.3. Werken die uitgevoerd worden op de bermen die de voetgangers
doivent circuler à défaut de trottoirs. moeten volgen tengevolge van het ontbreken van trottoirs.
5.3.1° Le chantier est délimité soit par un dispositif de l’annexe 4 au 5.3.1° Het werk wordt afgebakend hetzij met een inrichting van
présent arrêté, soit par un des dispositifs du type II de l’annexe 2 au bijlage 4 bij dit besluit, hetzij met een van de middelen van type II van
présent arrêté, soit par un filet de protection. bijlage 2 bij dit besluit, hetzij met een beschermnet.
Le chantier est éclairé de manière adéquate au moyen de lampes de Het werk wordt op gepaste manier verlicht met witte of geelachtige
couleur blanche ou jaunâtre. lampen.
5.3.2° Un couloir d’au moins 1,00 m de largeur doit rester disponible 5.3.2° Er moet een gang van ten minste 1,00 m breed beschikbaar
pour les piétons. blijven voor de voetgangers.
```

### gazette-1999-05-21-works-signalling-annexes p-abafdf72cefc4c0239451b28 (context by lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca)

```text
Art. 6. Chantiers de 5ème catégorie. Art. 6. Werken van 5e categorie.
6.1. Sur les autoroutes et sur les autres voies publiques où la vitesse 6.1. Op de autosnelwegen en op andere openbare wegen waar de
maximale autorisée est supérieure à 90 km/h. maximum toegelaten snelheid hoger is dan 90 km/h.
6.1.1. Chantiers gênant fortement la circulation. 6.1.1. Werken die het verkeer sterk hinderen.
La signalisation prévue aux articles 2.1.1. et 2.1.2. du présent arrêté De signalisatie voorzien in de artikelen 2.1.1. en 2.1.2. van dit besluit
est applicable. zijn van toepassing.
Toutefois : Evenwel :
1° pour la signalisation à distance : 1° voor de signalisatie op afstand :
- le guidage est réalisé par un des dispositifs du type II de l’annexe 2 - wordt de geleiding aangebracht door een van de middelen van type
au présent arrêté. Ils sont placés à une distance maximale de 10 m. Les II van bijlage 2 bij dit besluit. Zij worden op ten hoogste 10 m van elkaar
signaux D1 et un éclairage ne sont pas nécessaires. geplaatst. De verkeersborden D1 en een verlichting zijn niet noodza-
kelijk.
- sur les autoroutes, les signaux du modèle F79 à F85 sont placés à - worden op de autosnelwegen de verkeersborden van het model F79
1.500 m et répétés à 750 m. Ces signaux peuvent être incorporés dans le tot F85 geplaatst op 1.500 m en herhaald op 750 m. Deze borden mogen
dispositif du type I de l’annexe 3 au présent arrêté. Ils ne doivent pas opgenomen worden in de inrichting van type I van bijlage 3 tot dit
être répétés à gauche de la chaussée. besluit. Zij moeten niet herhaald worden aan de linkerkant van de
rijbaan.
- sur les autoroutes, le signal C43 qui limite la vitesse à 70 km/h est - wordt op de autosnelwegen het verkeersbord C43 dat de snelheid
placé à 250 m. Il ne doit pas être répété. beperkt tot 70 km/h geplaatst op 250 m. Het moet niet herhaald
worden.
```

### gazette-1999-05-21-works-signalling-annexes p-21b74f3016156e42ccc442db (cited by lk-9479acc3-a5b9-4e11-b73b-dd654ad03018)

```text
Art. 9. Dispositions particulières. Art. 9. Bijzondere bepalingen.
9.1. Nonobstant les dispositions de l’article 2.1.1.1° f), les signaux 9.1. Onverminderd de bepalingen van artikel 2.1.1.1° f), mogen de
peuvent être répétés à gauche. verkeersborden links herhaald worden.
9.2. Sur les chantiers de grande étendue, le panneau indiquant en 9.2. Op de werken met een grote uitgestrektheid mag het bord
jaune sur fond noir le nom du responsable de la signalisation et son waarop in het geel, op een zwarte achtergrond, de naam staat van de
numéro de téléphone peut être répété le long du chantier même. verantwoordelijke voor de signalisatie en diens telefoonnummer,
langsheen het werk herhaald worden.
CHAPITRE II. — Obstacles HOOFDSTUK II. — Verkeersbelemmeringen
```

### gazette-1999-05-21-works-signalling-annexes p-e439fe66e9b0c0a79eeda02c (cited by lk-9479acc3-a5b9-4e11-b73b-dd654ad03018)

```text
Art. 10. Sans préjudice des dispositions des articles 51 et 78.2. du Art. 10. Onverminderd de bepalingen van de artikelen 51 en 78.2
règlement général sur la police de la circulation routière, les mesures les van het algemeen reglement op de politie van het wegverkeer, moeten
plus appropriées doivent être prises pour garantir la sécurité de la ter verzekering van de verkeersveiligheid de best geschikte maatrege-
circulation. len genomen worden.
De plus, entre la tombée et le lever du jour ainsi qu’en toute Tussen het vallen van de avond en het aanbreken van de dag en in
circonstance où il n’est plus possible de voir distinctement jusqu’à une alle omstandigheden wanneer het niet meer mogelijk is duidelijk te
distance d’environ 200 m, les obstacles sont signalés par des feux zien tot op een afstand van ongeveer 200 m, worden de verkeersbe-
d’intensité lumineuse suffisante. lemmeringen bovendien gesignaleerd door lichten met een voldoende
lichtsterkte.
CHAPITRE III. — Disposition finale HOOFDSTUK III. — Slotbepaling
```

### gazette-1999-05-21-works-signalling-annexes p-c9a0b0afb2cccae62f3dca47 (context by lk-9479acc3-a5b9-4e11-b73b-dd654ad03018)

```text
Art. 11. L’arrêté ministériel du 25 mars 1977 relatif à la signalisation Art. 11. Het ministerieel besluit van 25 maart 1977 betreffende het
des chantiers et des obstacles sur la voie publique est abrogé. signaleren van werken en verkeersbelemmeringen op de openbare weg
wordt opgeheven.
CHAPITRE IV. — Disposition transitoire HOOFDSTUK IV. — Overgangsbepaling
```

### gazette-1999-05-21-works-signalling-annexes p-2e0535d7bea36be3f5554f05 (context by lk-9479acc3-a5b9-4e11-b73b-dd654ad03018)

```text
piétons et les conducteurs de bicyclettes et de cyclomoteurs à deux geplaatst is dat de voetgangers, de fietsers en de bestuurders van
roues à circuler sur la chaussée. tweewielige bromfietsen genoodzaakt zijn de rijbaan te volgen.
8.5. Une inscription ou un panneau indiquant en jaune sur fond noir 8.5. Een opschrift of een bord waarop in het geel, op een zwarte
le nom du responsable de la signalisation et son numéro de téléphone achtergrond, de naam staat van de verantwoordelijke voor de signali-
est apposé sur une des parois latérales du conteneur. satie en diens telefoonnummer, wordt aangebracht op één van de
zijkanten van de container.
8.6. Les dispositions des articles 8.1. à 8.3. ne sont pas applicables aux 8.6. De bepalingen van de artikelen 8.1. tot 8.3. zijn niet van
conteneurs placés sur des aires de stationnement qui ne sont pas situées toepassing op de containers die op een parking geplaatst zijn die niet
le long de la chaussée et sur des emplacements lorsqu’ils ne gênent pas aan de rijbaan grenst en op de plaatsen waar ze het verkeer noch van
la circulation des conducteurs ni des piétons. de bestuurders noch van de voetgangers hinderen.
```

### gazette-1999-05-21-works-signalling-annexes p-c7e38de9a5f7d8b912cd683c (cited by lk-a4a83b26-b1ae-4b8c-88b6-179ee01ee835)

```text
obstacles sur la voie publique. verkeersbelemmeringen op de openbare weg.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17829
Les dimensions sont en millimètres. De afmetingen zijn in millimeter.
Les bandes du cadre du dispositif sont alternativement rouges et De strepen op het kader van de inrichting zijn afwisselend rood en
blanches. wit.
Le bord supérieur des dispositifs de la présente annexe doit se De bovenste rand van de inrichtingen van deze bijlage moet zich
trouver à environ : ongeveer bevinden :
- 4,70 m du sol pour les chantiers de 1ère catégorie; - op 4,70 m boven de grond voor de werken van de 1e categorie;
- entre 3,50 m et 4,0 m du sol pour les autres chantiers; - tussen 3,50 m en 4,0 m boven de grond voor de andere werken;
Les feux placés sur le cadre sont de couleur jaune-orange et De lichten op het kader van de inrichting zijn oranjegeel en
clignotant alternativement. knipperen beurtelings.
Les feux qui forment la flèche dans le dispositif sont de couleur De lichten die de pijl vormen in de inrichting zijn wit en gaan aan en
blanche et s’allument et s’éteignent à courts intervalles. uit met korte intervallen.
Vu pour être annexé à l’arrêté ministériel du 7 mai 1999 relatif à la Gezien om te worden gevoegd bij het ministerieel besluit van
signalisation des chantiers et des obstacles sur la voie publique. 7 mei 1999 betreffende het signaleren van werken en verkeersbelem-
meringen op de openbare weg.
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
```

### gazette-1999-05-21-works-signalling-annexes p-6e9d560e1337896a45a04f42 (context by lk-a4a83b26-b1ae-4b8c-88b6-179ee01ee835)

```text
17830 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
ANNEXE 4 BIJLAGE 4
à l’arrêté ministériel relatif à la signalisation des chantiers et des bij het ministerieel besluit betreffende het signaleren van werken en
obstacles sur la voie publique. verkeersbelemmeringen op de openbare weg.
Barrière avec lisse transversale. Hek met dwarsregel.
Bandes alternées rouges et blanches (Dimensions en millimètres). Afwisselend rode en witte strepen (Afmetingen in millimeter).
Vu pour être annexé à l’arrêté ministériel du 7 mai 1999 relatif à la Gezien om te worden gevoegd bij het ministerieel besluit van
signalisation des chantiers et des obstacles sur la voie publique. 7 mei 1999 betreffende het signaleren van werken en verkeersbelem-
meringen op de openbare weg.
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17831
F. 99 — 1431 [C − 99/00374] N. 99 — 1431 [C − 99/00374]
7 MAI 1999. — Arrêté ministériel modifiant l’arrêté ministériel du 7 MEI 1999. — Ministerieel besluit tot wijziging van het ministerieel
7 février 1977 fixant le nombre, le lieu d’établissement, la besluit van 7 februari 1977 houdende bepaling van het aantal, de
compétence territoriale et les règles relatives à l’organisation plaats van vestiging, de territoriale bevoegdheid en de regelen
des centres d’examen betreffende de organisatie van de examencentra
Le Ministre de l’Intérieur et le Secrétaire d’Etat à la Sécurité, De Minister van Binnenlandse Zaken en de Staatssecretaris
```

### gazette-1999-05-21-works-signalling-annexes p-a5af106413a10011a784f2ca (cited by lk-c14d8b30-381e-47d6-9d09-a06f6dbc7891)

```text
1.5.2. En dehors des heures de travail, notamment le soir ainsi que 1.5.2. Buiten de werkuren, ondermeer ’s avonds evenals gedurende
pendant les week-ends et chaque fois que les travaux sont interrompus de weekends en telkens als het werk voor een bepaalde tijd onderbro-
pour une période déterminée, les signaux qui ne sont plus nécessaires ken wordt, worden de verkeersborden die er alsdan niet meer nodig
sont masqués efficacement ou enlevés. zijn, afdoende bedekt of weggenomen.
1.6. Si une barrière est placée au début du chantier, elle occupe une 1.6. Indien aan het begin van het werk een hek geplaatst wordt,
largeur au moins égale à celle qui est nécessaire pour exécuter les beslaat het een breedte die minstens gelijk is aan deze welke nodig is
travaux en toute sécurité. om het werk in alle veiligheid te kunnen uitvoeren.
1.7. Si l’emplacement du chantier entraı̂ne une déviation de la 1.7. Wanneer de inplanting van een werk een omlegging van het
circulation, un itinéraire complet de cette déviation est signalé. verkeer meebrengt, wordt een volledige reisweg van deze omlegging
gesignaleerd.
Si le début de la déviation ne coı̈ncide pas avec celui du chantier, la Indien het begin van de omlegging niet samenvalt met dat van het
signalisation doit être placée à l’endroit où cette déviation débute. werk, moet de signalisatie geplaatst worden op de plaats waar deze
omlegging aanvangt.
1.8. Sauf dans des cas exceptionnels, les signaux C43 ne peuvent 1.8. Behoudens in uitzonderlijke gevallen mogen de verkeersborden
indiquer des limitations de vitesse autres que celles prévues par le C43 geen andere snelheidsbeperkingen aanduiden dan die welke door
présent arrêté. dit besluit voorzien zijn.
1.9. En principe, la signalisation à distance n’est placée que sur la voie 1.9. In beginsel wordt de signalisatie op afstand slechts aangebracht
publique où les travaux sont effectués. op de openbare weg waar het werk uitgevoerd wordt.
Elle peut également être placée sur d’autres voies publiques quand la Wanneer de plaatsgesteldheid het rechtvaardigt, mag zij eveneens op
disposition des lieux le justifie. andere openbare wegen aangebracht worden.
```

### gazette-1999-05-21-works-signalling-annexes p-2370dc931f62dac1d304ba39 (context by lk-c14d8b30-381e-47d6-9d09-a06f6dbc7891)

```text
1.10. Il peut être fait usage de dispositifs montés ou non sur véhicules 1.10. Inrichtingen bestemd om botsingen te absorberen, al dan niet op
et destinés à absorber les chocs. een voertuig bevestigd, mogen gebruikt worden.
1.11. Lorsque, sur une voie publique, différentes limitations de vitesse 1.11. Wanneer op een openbare weg verschillende snelheidsbeperkin-
sont instaurées, la vitesse maximale autorisée la plus élevée est prise en gen opgelegd zijn, wordt met de maximum hoogste toegelaten snelheid
compte pour fixer la catégorie du chantier. rekening gehouden om de categorie van het werk vast te stellen.
Les chantiers sont classés en six catégories De werken worden in zes categorieën gerangschikt.
Appartiennent : Behoren :
- à la 1ère catégorie, les chantiers établis sur autoroutes et sur les - tot de 1e categorie, de werken ingeplant op autosnelwegen en op
voies publiques où la vitesse maximale autorisée est supérieure à openbare wegen waar de maximum toegelaten snelheid hoger is dan
90 km/h; 90 km/h;
- à la 2ème catégorie, les chantiers établis sur les voies publiques où - tot de 2e categorie, de werken ingeplant op openbare wegen waar
la vitesse maximale autorisée est supérieure à 50 km/h, et inférieure ou de maximum toegelaten snelheid hoger is dan 50 km/h en lager dan of
égale à 90 km/h; gelijk aan 90 km/h;
- à la 3ème catégorie, les chantiers établis sur les voies publiques où - tot de 3e categorie, de werken ingeplant op openbare wegen waar
la vitesse maximale autorisée est inférieure ou égale à 50 km/h; de maximum toegelaten snelheid lager is dan of gelijk aan 50 km/h;
- à la 4ème catégorie, les chantiers établis en dehors de la chaussée, - tot de 4e categorie, de werken die ingeplant zijn buiten de rijbaan
mais qui représentent un danger pour les piétons, les cyclistes et les maar die een gevaar betekenen voor de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues; bestuurders van tweewielige bromfietsen;
- à la 5ème catégorie, les chantiers exécutés entre le lever et la tombée - tot de 5e categorie, de werken die uitgevoerd worden tussen het
du jour et lorsqu’il est possible de voir distinctement jusqu’à une aanbreken van de dag en het vallen van de avond en wanneer het
```

### gazette-1999-05-21-works-signalling-annexes p-fe92a0dae3019b6b5e8f0765 (context by lk-cb40d343-1559-4359-9d51-a88bb8cf3523)

```text
ment jusqu’à une distance d’environ 200 m les travaux sont arrêtés et la tot op een afstand van ongeveer 200 m wordt het werk gestaakt en het
circulation normale est rétablie. normale verkeer hersteld.
Si, pour des raisons fortuites, la circulation normale ne peut pas être Indien om een of andere reden het normaal verkeer niet kan worden
rétablie, la signalisation du chantier est maintenue et complétée, hersteld, blijft de signalisatie van het werk staan en worden de
s’agissant de la signalisation de guidage et latérale, par des feux signalisatie van de geleiding en de zijdelingse signalisatie aangevuld
jaune-orange clignotants. met oranjegele knipperlichten.
Le signal F47 et le panneau indiquant en jaune sur fond noir le nom Het verkeersbord F47 en het bord waarop in het geel, op een zwarte
du responsable de la signalisation et son numéro de téléphone, sont achtergrond, de naam staat van de verantwoordelijke voor de signali-
placés conformément aux dispositions qui sont applicables pour satie en diens telefoonnummer, worden geplaatst overeenkomstig de
chaque catégorie de chantier. voorschriften voor elke categorie van werken.
```

### gazette-1999-05-21-works-signalling-annexes p-c545f8a5c2e7f2eaa0c373cb (cited by lk-cb40d343-1559-4359-9d51-a88bb8cf3523)

```text
Art. 7. Chantiers de 6ème catégorie. Art. 7. Werken van 6e categorie.
7.1. Chantiers réalisés totalement ou en partie sur la chaussée et/ou 7.1. Werken uitgevoerd geheel of gedeeltelijk op de rijbaan en/of op
sur la piste cyclable et à moins de 0,50 m du bord de celle-ci. het fietspad en op minder dan 0,50 m van de rand ervan.
7.1.1° sur les voies publiques où la vitesse maximale autorisée est 7.1.1° op openbare wegen waarop de maximum toegelaten snelheid
inférieure ou égale à 50 km à l’heure : lager is dan of gelijk aan 50 km per uur :
Le véhicule utilisé pour les chantiers est, sur les parties avant et Het voertuig gebruikt bij de werken is op de voor- en achterkant
arrière, pourvu de bandes alternées de couleur rouge et blanche de voorzien van afwisselend rode en witte strepen van ten minste 0,10 m
0,10 m de largeur au minimum et inclinées d’environ 45° par rapport à breed, die met de verticale as van het voertuig een hoek van ongeveer
la verticale du véhicule. 45° vormen.
Si la structure de ce véhicule ne permet pas d’avoir une surface d’au Indien de structuur van dit voertuig niet toelaat een oppervlakte van
moins 1,00 m2 divisée en bandes ou si la hauteur de ces bandes est ten minste 1,00 m2 van strepen te voorzien, of indien deze strepen
inférieure à 0,50 m, un panneau d’au moins 0,50 m de hauteur et d’une minder dan 0,50 m hoog zijn, wordt een bord voorzien van dezelfde
largeur approximativement égale à celle du véhicule, revêtu des mêmes afwisselende strepen, met een hoogte van ten minste 0,50 m en een
bandes alternées, est fixé au véhicule. breedte die ongeveer gelijk is aan die van het voertuig, aan dat voertuig
vastgemaakt.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17821
Ce véhicule est également équipé : Dit voertuig is eveneens uitgerust met :
- d’au moins deux feux jaune-orange clignotants, placés au-dessus du - ten minste twee oranjegele knipperlichten bovenop het voertuig
véhicule. aangebracht.
Ces feux peuvent clignoter indépendamment, simultanément ou en Deze lichten mogen onafhankelijk, gelijktijdig of opeenvolgend
```

### gazette-1999-05-21-works-signalling-annexes p-c81efdf71928faffcbc33b91 (cited by lk-cb40d343-1559-4359-9d51-a88bb8cf3523)

```text
cadence; knipperen;
- d’un signal A31 dirigé vers le trafic concerné; le côté de ce signal ne - een verkeersbord A31 gericht naar het betrokken verkeer; de zijde
peut être inférieur à 0,70 m et son bord inférieur, dans la mesure du van dit verkeersbord mag niet minder zijn dan 0,70 m en zijn
possible, ne peut se trouver à moins de 1,50 m du sol. onderrand mag zich, in de mate van het mogelijke, niet op minder dan
1,50 m boven de grond bevinden.
7.1.2° De plus, si la vitesse maximale autorisée est supérieure à 7.1.2° Indien de maximum toegelaten snelheid hoger is dan 50 km/h
50 km/h et inférieure ou égale à 90 km/h, un signal D1, dont la flèche en lager dan of gelijk aan 90 km/h, wordt bovendien een verkeersbord
est inclinée à environ 45° vers le sol indiquant la direction obligatoire D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden
est placé. Si la circulation est admise de part et d’autre du véhicule, un gericht is, die de verplichte rijrichting aangeeft, aangebracht. Indien het
signal F21 est placé au milieu du véhicule. Ces signaux sont dirigés vers verkeer aan de ene en de andere kant van het voertuig toegelaten is,
le trafic concerné et placés, dans la mesure du possible, à une hauteur wordt een verkeersbord F21 aangebracht op het midden van het
minimale de 1,50 m. Le signal D1 a un diamètre minimal de 0,70 m. Le voertuig. Deze verkeersborden worden gericht naar het betrokken
signal F21 a une dimension minimale de 0,60 m x 0,40 m. verkeer en in de mate van het mogelijke aangebracht op een hoogte van
ten minste 1,50 m. Het verkeersbord D1 heeft een diameter van ten
minste 0,70 m. Het verkeersbord F21 meet ten minste 0,60 m x 0,40 m.
7.1.3° Si la vitesse maximale autorisée est supérieure à 90 km à 7.1.3° Indien de maximum toegelaten snelheid hoger is dan 90 km
l’heure, le véhicule doit être équipé du dispositif du type II de per uur wordt het voertuig uitgerust met de inrichting van type II van
l’annexe 3 au présent arrêté. bijlage 3 bij dit besluit.
Ce véhicule est annoncé à environ 500 m par un véhicule de Dit voertuig wordt op ongeveer 500 m aangekondigd door een
présignalisation, sur lequel le dispositif du type I de l’annexe 3 au voorsignalisatievoertuig waarop de inrichting van type I van bijlage 3
```

### gazette-1999-05-21-works-signalling-annexes p-be33f0ce8664a4fe4ceca007 (cited by lk-cb40d343-1559-4359-9d51-a88bb8cf3523)

```text
présent arrêté est placé et sur lequel le signal A31 et éventuellement le bij dit besluit is aangebracht en waarop het verkeersbord A31 en
signal F79 sont apposés. eventueel het verkeersbord F79 zijn aangebracht.
7.2. Le véhicule qui est utilisé pour des chantiers en dehors de la 7.2. Het voertuig dat gebruikt wordt voor werken uitgevoerd buiten
chaussée et/ou de la piste cyclable et à au moins 0,50 m du bord de de rijbaan en/of het fietspad op ten minste 0,50 m van de rand ervan,
celle-ci, est équipé comme prévu à l’article 7.1.1° is uitgerust zoals voorzien in artikel 7.1.1°.
7.3. S’il n’est pas possible de munir le véhicule utilisé sur le chantier 7.3. Indien het bij de werken gebruikte voertuig niet kan voorzien
de l’équipement prévu ci-dessus, il est accompagné d’un véhicule de worden van de hierboven voorziene uitrusting, wordt het vergezeld
sécurité pourvu de cet équipement. door een veiligheidsvoertuig dat deze uitrusting voert.
7.4. Les véhicules utilisés pour la viabilité hivernale des routes sont 7.4. De voertuigen die gebruikt worden voor het berijdbaar houden
équipés d’au moins deux feux jaune-orange clignotants placés au-dessus van de wegen in de winter worden minstens uitgerust met twee
du véhicule. oranjegele knipperlichten bovenop het voertuig.
7.5. Les véhicules d’entretien de la voirie dont le gabarit et la 7.5. De voertuigen voor het onderhoud van de wegen, wanneer de
structure ne permettent pas de placer la signalisation requise dans le afmetingen en de structuur ervan het onmogelijk maken om de
présent article, sont équipés d’au moins deux feux jaune-orange signalisatie vereist bij dit artikel aan te brengen, worden minstens
clignotants placés au-dessus du véhicule et du signal A31. uitgerust met twee oranjegele knipperlichten bovenop het voertuig en
het verkeersbord A31.
Dans ce cas, le signal A31 a un côté d’au moins 0,40 m. Het verkeersbord A31 heeft in dit geval een zijde van ten minste
0,40 m.
```

### gazette-1999-05-21-works-signalling-annexes p-2b5d804f324a3533c929530e (context by lk-cb40d343-1559-4359-9d51-a88bb8cf3523)

```text
Art. 8. Signalisation des conteneurs. Art. 8. Signalisatie van containers.
8.1. Les conteneurs placés sur la voie publique doivent être pourvus 8.1. De containers die worden geplaatst op de openbare weg moeten
sur les parties avant et arrière de bandes alternées de couleur rouge et op de voor- en achterkanten voorzien zijn van afwisselende rode en
blanche de 0,10 m de largeur au minimum et inclinées d’environ 45° par witte strepen van ten minste 0,10 m breed die met de verticale as van de
rapport à la verticale du véhicule. container een hoek van ongeveer 45° vormen.
Si le conteneur n’offre pas une surface d’au moins 1,00 m2 divisée en Indien de container niet over een oppervlakte beschikt van ten
bandes ou si la hauteur de ces bandes est inférieure à 0,50 m, un minste 1,00 m2 waarop zulke strepen kunnen worden aangebracht of
panneau d’au moins 0,50 m de hauteur et d’une largeur approximati- indien die strepen minder dan 0,50 m hoog zijn, wordt een bord
vement égale à celle du conteneur, revêtu des mêmes bandes alternées, voorzien van dezelfde strepen, met een hoogte van ten minste 0,50 m en
est fixé audit conteneur. een breedte die ongeveer gelijk is aan die van de container, aan deze
container vastgemaakt.
17822 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
8.2. Un signal D1 d’un diamètre minimal de 0,70 m, dont la flèche est 8.2. Een verkeersbord D1 met een diameter van ten minste 0,70 m,
inclinée à environ 45° vers le sol, est placé du côté où la circulation est waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht
autorisée. is, wordt aangebracht aan de kant waar het verkeer toegelaten is.
Un feu jaune-orange clignotant est placé au-dessus du signal D1. Een oranjegeel knipperlicht wordt boven het verkeersbord D1
aangebracht.
8.3. Le conteneur est disposé de manière à n’autoriser la circulation 8.3. De container wordt zodanig geplaatst dat het verkeer slechts aan
que d’un côté. één zijde mogelijk is.
8.4. L’article 4.2., 3°, b), est applicable lorsque le conteneur oblige les 8.4. Artikel 4.2., 3°, b), is van toepassing wanneer de container zo
```

