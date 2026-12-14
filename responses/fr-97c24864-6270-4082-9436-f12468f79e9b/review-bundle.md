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
  "seconds": 10.9,
  "detail": "run by the remote factory executor at 9b457fa190e0e285972cdcab78df8d8d5d1f8178"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.3,
  "detail": "run by the remote factory executor at 9b457fa190e0e285972cdcab78df8d8d5d1f8178"
 }
]
```

## lk-7b268826-51fe-4b74-b1d7-5428d26e8dcb

- inputSha256: `456e94bb556c8d30aab3b87985903d336d3257f44e2a7c2eb55f9389aff2806e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-7b268826-51fe-4b74-b1d7-5428d26e8dcb",
 "kind": "obligation",
 "title": "VLAREMA arts. 5.2.8.11-5.2.8.13 (versions from 1 June 2012): devices and parts containing less than 1 litre of PCBs must be removed at the end of their useful life; discarded electrical and electronic equipment and other devices that may contain PCB parts are processed so that those parts are selectively dismantled and taken to an installation allowed to process PCB waste, parts that may contain PCBs counting as PCB-containing; when street lighting is renewed, the capacitors released that may contain PCBs are treated as PCB-containing capacitors and taken to such an installation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-c5b6bd54ce2227a44c9f78ec",
   "versionId": "1191427",
   "versionStart": "2012-06-01",
   "versionEnd": "",
   "quote": "Apparaten en onderdelen van toestellen die minder dan 1 liter pcb's bevatten, moeten worden verwijderd op het einde van hun gebruiksduur."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-205b4fe2d1eedc4aa2055279",
   "versionId": "1191428",
   "versionStart": "2012-06-01",
   "versionEnd": "",
   "quote": "Afgedankte elektrische en elektronische apparatuur en andere toestellen die pcb-houdende onderdelen kunnen bevatten moeten zo verwerkt worden dat de pcb-houdende onderdelen selectief worden gedemonteerd en voor verwerking worden afgevoerd naar een inrichting die overeenkomstig de toepasselijke milieuwetgeving dergelijke pcb-houdende afvalstoffen mag verwerken. Onderdelen die mogelijk pcb's bevatten, moeten worden beschouwd als pcb-houdende onderdelen."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-2150826d80de8163a044068e",
   "versionId": "1191429",
   "versionStart": "2012-06-01",
   "versionEnd": "",
   "quote": "Bij de vernieuwing van straatverlichting moeten de vrijgekomen condensatoren die pcb's kunnen bevatten, worden beschouwd als pcb-houdende condensatoren. Dergelijke condensatoren moeten voor de verwerking worden afgevoerd naar een inrichting die overeenkomstig de toepasselijke milieuwetgeving dergelijke pcb-houdende afvalstoffen mag verwerken."
  }
 ],
 "actor": {
  "text": "Not named; read as the holder of the devices, the processor of discarded equipment (art. 5.2.8.12) and whoever renews street lighting and releases the capacitors (art. 5.2.8.13).",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Remove small PCB devices at end of life, dismantle PCB parts selectively, and send capacitors from street-lighting renewal that may contain PCBs to an installation allowed to process PCB waste.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "Parts that may contain PCBs are treated as PCB-containing parts; capacitors from street-lighting renewal that may contain PCBs are treated as PCB-containing capacitors, so no test is assumed in the text.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "At the end of the useful life (art. 5.2.8.11); at the renewal of street lighting (art. 5.2.8.13).",
   "evidenceIds": [
    "e1",
    "e3"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Art. 5.2.8.11 concerns devices and parts with less than 1 litre of PCBs.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 5.2.8.11-5.2.8.13 is shown in a single version (Codex version 1191427, 1191428 and 1191429, from 1 June 2012, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.",
  "Art. 5.2.8.13 does not say whether the duty lies with the road or lighting manager or with the contractor doing the renewal; Flie should not assign it. A lighting work order could hold a note that capacitors were set aside and where they went, as the company's own record.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarema-2012 p-c8d54c48a933c041df3713af (context)

```text
De OVAM stuurt aan de verschillende overheden die belast zijn met de bescherming van het leefmilieu, de bescherming van de veiligheid van de werknemers en van de bevolking, op verzoek, een afschrift of een gedeeltelijk afschrift van de inventarissen, vermeld in artikel 5.2.8.1, eerste lid. De verstrekte gegevens kunnen alleen worden aangewend voor het doel waarvoor ze werden aangevraagd.
```

### flemish-vlarema-2012 p-c5b6bd54ce2227a44c9f78ec (cited)

```text
Apparaten en onderdelen van toestellen die minder dan 1 liter pcb's bevatten, moeten worden verwijderd op het einde van hun gebruiksduur.
```

### flemish-vlarema-2012 p-205b4fe2d1eedc4aa2055279 (context)

```text
Afgedankte elektrische en elektronische apparatuur en andere toestellen die pcb-houdende onderdelen kunnen bevatten moeten zo verwerkt worden dat de pcb-houdende onderdelen selectief worden gedemonteerd en voor verwerking worden afgevoerd naar een inrichting die overeenkomstig de toepasselijke milieuwetgeving dergelijke pcb-houdende afvalstoffen mag verwerken. Onderdelen die mogelijk pcb's bevatten, moeten worden beschouwd als pcb-houdende onderdelen.
```

### flemish-vlarema-2012 p-2150826d80de8163a044068e (context)

```text
Bij de vernieuwing van straatverlichting moeten de vrijgekomen condensatoren die pcb's kunnen bevatten, worden beschouwd als pcb-houdende condensatoren. Dergelijke condensatoren moeten voor de verwerking worden afgevoerd naar een inrichting die overeenkomstig de toepasselijke milieuwetgeving dergelijke pcb-houdende afvalstoffen mag verwerken.
```

### flemish-vlarema-2012 p-01a99287a0613d6ab41c87d1 (context)

```text
Het is verboden afgedankte apparatuur en recipiënten die ozonafbrekende stoffen, gefluoreerde broeikasgassen of resten van die stoffen bevatten, te verwerken zonder dat voorafgaandelijk een bewerking heeft plaatsgevonden als vermeld in artikel 5.2.2.5.2, § 9, van titel II van het VLAREM.
```

## lk-88147880-ccd9-447b-82e2-8ff8381faf51

- inputSha256: `8511e6f8a6b70a21b99f8dafd289a56a4bba5a14a01ccb7b127bd939869e6853`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-88147880-ccd9-447b-82e2-8ff8381faf51",
 "kind": "obligation",
 "title": "VLAREMA art. 5.5.2.5 (version from 1 January 2026): the collector, dealer or broker of business residual waste, and a processor accepting it directly, weighs every container, states the weight on the customer's invoice, invoices processing costs on that actual weight and always shows the Flemish levies separately; bags under 120 litres may be invoiced on an average weight",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-5c62fef5512df8eed5efd084",
   "versionId": "1499461",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "De inzamelaar, de afvalstoffenhandelaar of -makelaar van bedrijfsrestafval, alsook de verwerker die bedrijfsrestafval rechtstreeks van een afvalstoffenproducent aanvaardt, weegt elk recipiënt waarin het bedrijfsrestafval wordt aangeboden en vermeldt dat gewicht op de factuur voor de klant."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-5c62fef5512df8eed5efd084",
   "versionId": "1499461",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "De kosten die gepaard gaan met de verwerking van dit werkelijk aangeboden gewicht aan bedrijfsrestafval, worden door de inzamelaar, afvalstoffenhandelaar of -makelaar of verwerker op basis van dat gewicht gefactureerd aan de afvalstoffenproducent."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-5c62fef5512df8eed5efd084",
   "versionId": "1499461",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "De kosten die gepaard gaan met de door het Vlaamse gewest bepaalde heffingen, vermeld in artikel 46 van het Materialendecreet, worden daarbij altijd apart op de factuur vermeld. Dat geldt ook als de inzamelaar, de afvalstoffenhandelaar of -makelaar of de verwerker zelf niet heffingsplichtig is, maar het bedrijfsrestafval in een latere fase wordt afgevoerd naar een heffingsplichtige. Deze verplichting geldt niet voor de gemeentelijke opcentiemen."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-5c62fef5512df8eed5efd084",
   "versionId": "1499461",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "Het eerste lid is niet van toepassing als het bedrijfsrestafval uitsluitend wordt ingezameld of aangeboden in zakken met een inhoud die kleiner dan 120 liter is. In dat geval kan de factuur worden opgesteld aan de hand van een gemiddeld gewicht van dergelijke zakken."
  }
 ],
 "actor": {
  "text": "The collector, dealer or broker of business residual waste and the processor that accepts it directly from a producer.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Weighs each container of business residual waste, puts the weight on the producer's invoice and invoices processing costs on the actual weight.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "The Flemish levies of art. 46 of the Materials Decree are always shown separately on the invoice, also when the collector is not itself liable for them; municipal surcharges are excluded from this rule.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Not applicable when the residual waste is collected or offered only in bags of less than 120 litres; the invoice may then use an average bag weight.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "timing": [
  {
   "text": "Version in force from 1 January 2026 according to the archived consolidation.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Bag threshold: less than 120 litres.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "limitations": [
  "Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 5.5.2.5 is shown in its version 'vanaf 2026-01-01'. Whether a later version exists was not verified.",
  "For Flie: an office cost overview per site could read the weight and levy lines from the collector's invoices entered by the office; Flie does not check invoices against the law.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarema-2012 p-1ccaf0bb6ceba0a3aa4a9fcc (context)

```text
§2. De sectorraad bestaat uit twee comités:
1° het technisch comité, samengesteld door de partijen, vermeld in paragraaf 1, punt 1° tot en met 6°. Dit technisch comité geeft niet-bindend advies als vermeld in artikel 33/17, tweede lid, punt 1° en 2°, van het Materialendecreet;
2° het algemeen comité, samengesteld door de partijen, vermeld in paragraaf 1, punt 1° tot en met 7°. Het algemeen comité geeft niet-bindend advies als vermeld in artikel 33/17, tweede lid, punt 3°, van het Materialendecreet.
```

### flemish-vlarema-2012 p-5c62fef5512df8eed5efd084 (cited)

```text
De inzamelaar, de afvalstoffenhandelaar of -makelaar van bedrijfsrestafval, alsook de verwerker die bedrijfsrestafval rechtstreeks van een afvalstoffenproducent aanvaardt, weegt elk recipiënt waarin het bedrijfsrestafval wordt aangeboden en vermeldt dat gewicht op de factuur voor de klant. De kosten die gepaard gaan met de verwerking van dit werkelijk aangeboden gewicht aan bedrijfsrestafval, worden door de inzamelaar, afvalstoffenhandelaar of -makelaar of verwerker op basis van dat gewicht gefactureerd aan de afvalstoffenproducent. De kosten die gepaard gaan met de door het Vlaamse gewest bepaalde heffingen, vermeld in artikel 46 van het Materialendecreet, worden daarbij altijd apart op de factuur vermeld. Dat geldt ook als de inzamelaar, de afvalstoffenhandelaar of -makelaar of de verwerker zelf niet heffingsplichtig is, maar het bedrijfsrestafval in een latere fase wordt afgevoerd naar een heffingsplichtige. Deze verplichting geldt niet voor de gemeentelijke opcentiemen.
Het eerste lid is niet van toepassing als het bedrijfsrestafval uitsluitend wordt ingezameld of aangeboden in zakken met een inhoud die kleiner dan 120 liter is. In dat geval kan de factuur worden opgesteld aan de hand van een gemiddeld gewicht van dergelijke zakken.
```

### flemish-vlarema-2012 p-2066c36fb08e4da78d182688 (context)

```text
Er gebeurt een visuele controle op de sorteerplicht op het moment dat het bedrijfsrestafval wordt opgehaald bij de eerste afvalstoffenproducent, vooraleer het afval in het voertuig wordt geladen.
In afwijking van het eerste lid kan een visuele controle ook gebeuren tijdens de lediging van de recipiënten in het voertuig, als de afvalstoffen worden herkend via een camerasysteem en een dergelijk systeem aantoonbaar performanter werkt dan een visuele controle die voorafgaat aan de lediging van de recipiënt. Een dergelijk camerasysteem moet door de OVAM goedgekeurd worden voor het in gebruik kan worden genomen. De OVAM baseert zich daarbij op de informatie die de inzamelaar, handelaar of makelaar aanlevert en die de performantie aantoont.
```

## lk-944c00f4-88be-46b8-856d-595269f0a9cd

- inputSha256: `8e8ebd24f12313c3ff7939eba9297c4289c6e39da07cf3948ac60d3e2c0d3ef6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-944c00f4-88be-46b8-856d-595269f0a9cd",
 "kind": "threshold",
 "title": "VLAREMA art. 5.3.21.1 §§ 1-2 (version from 23 July 2026): underground non-pressure PVC pipes of 110 to 400 mm diameter for rain and waste water, tendered by municipal, provincial or Flemish authorities, may be used from 1 January 2027 only if they contain at least 5% post-consumer recycled PVC (10% from 1 January 2030), proven by certification; pipes already in use before 1 January 2027 are not covered and pipes from stock bought before the ban may be put into use until 31 December 2029",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-22969dfd71cc5b3ab9791d3f",
   "versionId": "1546448",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "§1. Het gebruik van ondergrondse drukloze buizen met een diameter van 110 mm tot en met 400 mm voor de afvoer van regen- en afvalwater die zijn geproduceerd uit pvc, aanbesteed door de gemeentelijke, provinciale en Vlaamse overheid, en die niet worden geproduceerd op basis van gerecycleerde kunststoffen, is verboden vanaf 1 januari 2027."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-22969dfd71cc5b3ab9791d3f",
   "versionId": "1546448",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "1° 5% vanaf 1 januari 2027, volledig bestaand uit postconsumer-pvc;\n2° 10% vanaf 1 januari 2030, volledig bestaand uit postconsumer-pvc."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-22969dfd71cc5b3ab9791d3f",
   "versionId": "1546448",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "Als gerecycleerde kunststoffen worden gebruikt, wordt het gedeclareerde gehalte aan gerecycleerde kunststoffen bewezen door een certificatie, zoals QA-CER of gelijkwaardig, die uitgereikt wordt door een geaccrediteerde instelling die de oorsprong en het gehalte aan gerecycleerde kunststoffen in de kunststoffen buizen voor de afvoer van regenwater en afvalwater garandeert."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-3dfc4130cb203197cba5e1a6",
   "versionId": "1546448",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "§2. Bestaande ondergrondse drukloze pvc-buizen met een diameter als vermeld in paragraaf 1, eerste lid, voor de afvoer van regen- en afvalwater, aanbesteed door de overheid, die al in gebruik genomen zijn vóór 1 januari 2027, vallen niet onder het verbod, vermeld in paragraaf 1."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-3dfc4130cb203197cba5e1a6",
   "versionId": "1546448",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "Ondergrondse drukloze pvc-buizen met een diameter als vermeld in paragraaf 1, eerste lid, voor de afvoer van regen- en afvalwater, uit bestaande voorraden, die aangekocht zijn voor de ingangsdatum van het verbod, vermeld in paragraaf 1, kunnen nog tot en met 31 december 2029 in gebruik worden genomen."
  }
 ],
 "actor": {
  "text": "Users of the pipes, in practice the public authority and the sewer or utility contractor laying them under a public contract.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Lays only underground non-pressure PVC rain and waste water pipes of 110-400 mm that contain the minimum share of post-consumer recycled PVC.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Only for pipes tendered by a municipal, provincial or Flemish authority.",
   "evidenceIds": [
    "e1"
   ]
  },
  {
   "text": "The declared recycled content is proven by a certification such as QA-CER or equivalent from an accredited body.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Existing pipes already in use before 1 January 2027 are not covered.",
   "evidenceIds": [
    "e4"
   ]
  },
  {
   "text": "Pipes from existing stock bought before the ban may still be put into use until 31 December 2029.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "timing": [
  {
   "text": "Ban from 1 January 2027; 10% level from 1 January 2030; stock transition until 31 December 2029.",
   "evidenceIds": [
    "e1",
    "e2",
    "e5"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Diameter 110 mm to 400 mm; at least 5% post-consumer PVC from 1 January 2027 and 10% from 1 January 2030.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "limitations": [
  "Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 5.3.21.1 is shown in its version 'vanaf 2026-07-23'; the ban itself starts on 1 January 2027. Later amendments were not verified.",
  "For Flie: a sewer works site could keep the pipe supplier's certificate and the purchase date of stock pipes as documents; Flie does not verify compliance.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarema-2012 p-ac58d1ddf9d4c42c968b12ab (context)

```text
§2. Bestaande kunststoffen afdekplaten voor kabels, gasleidingen en andere nutsvoorzieningen in buitentoepassingen die bestemd zijn voor openbare aanbestedingen en die al in gebruik genomen zijn voor 1 januari 2026, vallen niet onder het verbod, vermeld in paragraaf 1.
Kunststoffen afdekplaten voor kabels, gasleidingen en andere nutsvoorzieningen voor buitentoepassingen uit bestaande voorraden, die aangekocht zijn voor de ingangsdatum van het verbod, vermeld in paragraaf 1, mogen nog onbeperkt in gebruik genomen worden na de ingang van het verbod.
```

### flemish-vlarema-2012 p-22969dfd71cc5b3ab9791d3f (cited)

```text
§1. Het gebruik van ondergrondse drukloze buizen met een diameter van 110 mm tot en met 400 mm voor de afvoer van regen- en afvalwater die zijn geproduceerd uit pvc, aanbesteed door de gemeentelijke, provinciale en Vlaamse overheid, en die niet worden geproduceerd op basis van gerecycleerde kunststoffen, is verboden vanaf 1 januari 2027.
Het minimale gehalte aan gerecycleerde kunststoffen is vastgelegd op:
1° 5% vanaf 1 januari 2027, volledig bestaand uit postconsumer-pvc;
2° 10% vanaf 1 januari 2030, volledig bestaand uit postconsumer-pvc.
Als gerecycleerde kunststoffen worden gebruikt, wordt het gedeclareerde gehalte aan gerecycleerde kunststoffen bewezen door een certificatie, zoals QA-CER of gelijkwaardig, die uitgereikt wordt door een geaccrediteerde instelling die de oorsprong en het gehalte aan gerecycleerde kunststoffen in de kunststoffen buizen voor de afvoer van regenwater en afvalwater garandeert.
```

### flemish-vlarema-2012 p-3dfc4130cb203197cba5e1a6 (context)

```text
§2. Bestaande ondergrondse drukloze pvc-buizen met een diameter als vermeld in paragraaf 1, eerste lid, voor de afvoer van regen- en afvalwater, aanbesteed door de overheid, die al in gebruik genomen zijn vóór 1 januari 2027, vallen niet onder het verbod, vermeld in paragraaf 1.
Ondergrondse drukloze pvc-buizen met een diameter als vermeld in paragraaf 1, eerste lid, voor de afvoer van regen- en afvalwater, uit bestaande voorraden, die aangekocht zijn voor de ingangsdatum van het verbod, vermeld in paragraaf 1, kunnen nog tot en met 31 december 2029 in gebruik worden genomen.
```

### flemish-vlarema-2012 p-bde5aea1c8e6ae8b253fd14c (context)

```text
§ 1. Een identificatieformulier is aanwezig tijdens het vervoer van alle afvalstoffen, met uitzondering van :
1° de inzameling in één ophaalronde van huishoudelijke afvalstoffen, met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen of niet-gevaarlijke bedrijfsafvalstoffen;
2° de particulier die zijn afvalstoffen naar inzamelpunten van afvalstoffen brengt;
3° de zelfstandige of kleine ondernemer, die geen afvalstoffenverwerker is, met minder dan tien werknemers, die de afvalstoffen waarvan hij de producent is, naar inzamelpunten van afvalstoffen brengt;
4° de afvalstoffenproducent van afvalstoffen die zijn ontstaan uit verleende onderhoudsdiensten bij derden, die de afvalstoffen naar zijn bedrijfsterrein of naar een verwerkingsinrichting brengt;
5° de leverancier van goederen die in het kader van de terugnameplicht, van de aanvaardingsplicht of van vrijwillige terugname, ter gelegenheid van een levering van goederen, lege verpakkingen of afgedankte goederen naar zijn bedrijfsterrein of naar een inzamelpunt voor afgedankte goederen brengt;
6° de houder van afvalstoffen die in het kader van de terugnameplicht, de aanvaardingsplicht of een vrijwillige terugname de afvalstoffen terugbrengt naar zijn leverancier van soortgelijke goederen;
7° het kringloopcentrum of het hergebruikcentrum voor EEA dat de ingezamelde afgedankte EEA, die een visuele voorselectie op herbruikbaarheid hebben ondergaan, vervoert naar een hergebruikcentrum voor EEA, met het oog op de voorbereiding voor hergebruik;
8° de afvalstoffenproducenten die hun afvalstoffen via pijpleidingen vervoeren.
9° de inzamelaar, afvalstoffenhandelaar of -makelaar die niet-gevaarlijke afvalstoffen van een recyclagepark naar een inzamelpunt van afvalstoffen of naar een verwerkingsinrichting brengt;
10° de afvalstoffenproducent die in het kader van een collectieve regeling met andere bedrijven die gevestigd zijn op hetzelfde bedrijventerrein, de eigen bedrijfsafvalstoffen vervoert naar een inzamelpunt van afvalstoffen op het bedrijventerrein waar hij zelf gevestigd is, en dat alleen voor die bedrijven bedoeld is, waarbij tijdens het transport het terrein niet verlaten wordt of de kortste route genomen wordt. Het bedrijventerrein is officieel ruimtelijk bestemd als bedrijventerrein en bevindt zich niet in een zeehavengebied.
De uitzondering op het gebruik van een identificatieformulier geldt met behoud van de verplichte afgifte van bedrijfsafvalstoffen tegen de ontvangst van een afgiftebewijs als vermeld in artikel 25 van het Materialendecreet.
De OVAM stelt een model van identificatieformulier ter beschikking via haar website.
Het is mogelijk een digitaal identificatieformulier te gebruiken na voorafgaande goedkeuring door de OVAM. De gegevens op het identificatieformulier moeten altijd voorgelegd kunnen worden aan de toezichthouder. Vanaf 1 januari 2023 is het verplicht om een digitaal identificatieformulier te gebruiken, afgeleverd door een systeem dat door de OVAM werd goedgekeurd.
```

## lk-95a32afc-74fa-4947-bb5d-29ad08132e4c

- inputSha256: `46e2a261123e19166f862d0f61848c4e1a0580f7cd1e0a099452d8f848cdbd00`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-95a32afc-74fa-4947-bb5d-29ad08132e4c",
 "kind": "prohibition",
 "title": "Flemish decree of 27 March 1985 regulating activities in water-catchment areas and protection zones, arts. 2-4 (with the delineation criteria of the decree of the same date): in a water-catchment area or protection zone type I only acts needed for drinking-water production or groundwater protection, or acts that cannot pollute groundwater with the drinking-water company's favourable advice, are allowed; in protection zone type II drilling, excavation and digging works more than 2.50 m below ground level (except monitoring wells), landfills, waste-processing and sewage-treatment installations, pipelines of at least 100 m for list I or II substances and direct discharge of those substances are prohibited, and storing them on or in the soil is prohibited unless, among other exceptions, it is storage of hydrocarbons in a tank that meets VLAREM II title II; in zone type III landfills, direct discharge and the same storage ban apply",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c",
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-water-catchment-activities-decree-1985",
   "sourceSha256": "4b95f943e540c02b68e8e840a0b41f107bb1e7c0a24c23720e2662f206ef75ae",
   "passageId": "p-dc8f97b9824d5261ebc0ba88",
   "versionId": "1213117",
   "versionStart": "2015-01-01",
   "versionEnd": "",
   "quote": "In de waterwingebieden en beschermingszones type I zijn uitsluitend volgende handelingen toegelaten:\n1° de handelingen die noodzakelijk zijn voor de produktie van drinkwater;\n2° de handelingen die de bescherming van het grondwater tot doel hebben;\n3° de handelingen die de kwaliteit van het grondwater niet kunnen verontreinigen op voorwaarde dat:\na) de betrokken drinkwatermaatschappij een gunstig advies verleent;\nb) het geen behandeling betreft, verboden overeenkomstig artikel 3 en artikel 5."
  },
  {
   "id": "e2",
   "sourceId": "flemish-water-catchment-activities-decree-1985",
   "sourceSha256": "4b95f943e540c02b68e8e840a0b41f107bb1e7c0a24c23720e2662f206ef75ae",
   "passageId": "p-cffc124eaa6637b16eef6c5a",
   "versionId": "1035713",
   "versionStart": "",
   "versionEnd": "",
   "quote": "[In de beschermingszones type II zijn de volgende handelingen verboden:\n1° het direct lozen van stoffen van lijst I of II;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-water-catchment-activities-decree-1985",
   "sourceSha256": "4b95f943e540c02b68e8e840a0b41f107bb1e7c0a24c23720e2662f206ef75ae",
   "passageId": "p-cffc124eaa6637b16eef6c5a",
   "versionId": "1035713",
   "versionStart": "",
   "versionEnd": "",
   "quote": "7° boringen, ontgrondingen, graafwerken van meer dan 2,50 m onder het maaiveld, uitgezonderd peilputten;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-water-catchment-activities-decree-1985",
   "sourceSha256": "4b95f943e540c02b68e8e840a0b41f107bb1e7c0a24c23720e2662f206ef75ae",
   "passageId": "p-cffc124eaa6637b16eef6c5a",
   "versionId": "1035713",
   "versionStart": "",
   "versionEnd": "",
   "quote": "4° het inrichten van stortplaatsen;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-water-catchment-activities-decree-1985",
   "sourceSha256": "4b95f943e540c02b68e8e840a0b41f107bb1e7c0a24c23720e2662f206ef75ae",
   "passageId": "p-cffc124eaa6637b16eef6c5a",
   "versionId": "1035713",
   "versionStart": "",
   "versionEnd": "",
   "quote": "6° het installeren van rioolwaterzuiveringsinstallaties of installaties voor verwerking van afval;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-water-catchment-activities-decree-1985",
   "sourceSha256": "4b95f943e540c02b68e8e840a0b41f107bb1e7c0a24c23720e2662f206ef75ae",
   "passageId": "p-cffc124eaa6637b16eef6c5a",
   "versionId": "1035713",
   "versionStart": "",
   "versionEnd": "",
   "quote": "11° het aanleggen van leidingen met een minimumlengte van 100 m voor het transport van stoffen van de lijst I of II."
  },
  {
   "id": "e7",
   "sourceId": "flemish-water-catchment-activities-decree-1985",
   "sourceSha256": "4b95f943e540c02b68e8e840a0b41f107bb1e7c0a24c23720e2662f206ef75ae",
   "passageId": "p-cffc124eaa6637b16eef6c5a",
   "versionId": "1035713",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2° het indirect lozen, deponeren, opslaan op of in de bodem, uitstrooien en het vervoeren van stoffen van lijst I of II, uitgezonderd indien:"
  },
  {
   "id": "e8",
   "sourceId": "flemish-water-catchment-activities-decree-1985",
   "sourceSha256": "4b95f943e540c02b68e8e840a0b41f107bb1e7c0a24c23720e2662f206ef75ae",
   "passageId": "p-cffc124eaa6637b16eef6c5a",
   "versionId": "1035713",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- bedoelde stoffen slechts in zulk een geringe hoeveelheid en concentratie de stoffen van lijst I of II bevatten, dat elk gevaar voor een verontreiniging van het ontvangende grondwater nu of in de toekomst is uitgesloten."
  },
  {
   "id": "e9",
   "sourceId": "flemish-water-catchment-activities-decree-1985",
   "sourceSha256": "4b95f943e540c02b68e8e840a0b41f107bb1e7c0a24c23720e2662f206ef75ae",
   "passageId": "p-cffc124eaa6637b16eef6c5a",
   "versionId": "1035713",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- het de opslag van koolwaterstoffen betreft, voor zover de opslagtank voldoet aan de bepalingen van titel II van het Vlarem;"
  },
  {
   "id": "e10",
   "sourceId": "flemish-water-catchment-activities-decree-1985",
   "sourceSha256": "4b95f943e540c02b68e8e840a0b41f107bb1e7c0a24c23720e2662f206ef75ae",
   "passageId": "p-91403191b54437be8b997a28",
   "versionId": "1035714",
   "versionStart": "",
   "versionEnd": "",
   "quote": "[In de beschermingszones type III zijn de volgende handelingen verboden:\n1° het inrichten van stortplaatsen;\n2° het direct lozen van stoffen van lijst I of II;\n3° het indirect lozen, deponeren, opslaan op of in de bodem, uitstrooien en het vervoeren van stoffen van lijst I of II, uitgezonderd indien:"
  },
  {
   "id": "e11",
   "sourceId": "flemish-water-catchment-activities-decree-1985",
   "sourceSha256": "4b95f943e540c02b68e8e840a0b41f107bb1e7c0a24c23720e2662f206ef75ae",
   "passageId": "p-91403191b54437be8b997a28",
   "versionId": "1035714",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- het de opslag van koolwaterstoffen betreft, voor zover de opslagtank voldoet aan de bepalingen van titel II van het Vlarem;"
  },
  {
   "id": "e12",
   "sourceId": "flemish-water-catchment-activities-decree-1985",
   "sourceSha256": "4b95f943e540c02b68e8e840a0b41f107bb1e7c0a24c23720e2662f206ef75ae",
   "passageId": "p-d00e896e3ab464ce1ecc982d",
   "versionId": "1213119",
   "versionStart": "2015-01-01",
   "versionEnd": "",
   "quote": "Lijst I omvat de afzonderlijke stoffen van onderstaande families of groepen van stoffen."
  },
  {
   "id": "e13",
   "sourceId": "flemish-water-catchment-activities-decree-1985",
   "sourceSha256": "4b95f943e540c02b68e8e840a0b41f107bb1e7c0a24c23720e2662f206ef75ae",
   "passageId": "p-d00e896e3ab464ce1ecc982d",
   "versionId": "1213119",
   "versionStart": "2015-01-01",
   "versionEnd": "",
   "quote": "7. Minerale oliën en koolwaterstoffen."
  },
  {
   "id": "e14",
   "sourceId": "flemish-water-catchment-activities-decree-1985",
   "sourceSha256": "4b95f943e540c02b68e8e840a0b41f107bb1e7c0a24c23720e2662f206ef75ae",
   "passageId": "p-6dfefa481af95077a88b2796",
   "versionId": "1213116",
   "versionStart": "2015-01-01",
   "versionEnd": "",
   "quote": "3° \"waterwingebieden en beschermingszones type I, II of III\", de respectievelijke waterwingebieden en beschermingszones afgebakend overeenkomstig het besluit van de Vlaamse regering van 27 maart 1985, houdende reglementering en vergunning voor het gebruik van grondwater en de afbakening van waterwingebieden en beschermingszones;"
  },
  {
   "id": "e15",
   "sourceId": "flemish-water-catchment-delineation-decree-1985",
   "sourceSha256": "e903fa9187ca1002a0ddc83fb2a4836568790169c5320b92b94430df33ab099a",
   "passageId": "p-49095dc5291bd9b2a616870d",
   "versionId": "1013094",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2° de beschermingszone type II, \"bacteriologische zone\": door het geheel der punten vanwaar het water de putten, opvangplaatsen, enz. van het waterwingebied kan bereiken na een tijd van minder dan zestig dagen, met als buitenste maximale grens een lijn, gelegen op 150 m voor artesische grondwaterwinningen en 300 m voor alle andere;"
  },
  {
   "id": "e16",
   "sourceId": "flemish-water-catchment-delineation-decree-1985",
   "sourceSha256": "e903fa9187ca1002a0ddc83fb2a4836568790169c5320b92b94430df33ab099a",
   "passageId": "p-49095dc5291bd9b2a616870d",
   "versionId": "1013094",
   "versionStart": "",
   "versionEnd": "",
   "quote": "3° de beschermingszone type III, \"chemische zone\": door het geheel der punten van het voedingsgebied van de grondwaterwinning, met voor freatische waterlagen als een buitenste grens, een lijn gelegen op maximum 2 000 m van de grens van het waterwingebied."
  }
 ],
 "actor": {
  "text": "Anyone carrying out works or activities, such as excavation, drilling, storage or discharges, inside a delineated water-catchment area or groundwater protection zone.",
  "evidenceIds": [
   "e1",
   "e2",
   "e10",
   "e14"
  ]
 },
 "action": {
  "text": "Does not carry out the activities prohibited in the zone concerned; in zone I does only the activities the decree allows.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e10"
  ]
 },
 "conditions": [
  {
   "text": "Zone I and the catchment area itself: only acts needed for drinking-water production, acts aimed at protecting groundwater, or acts that cannot pollute groundwater with the drinking-water company's favourable advice and that are not prohibited by arts. 3 or 5.",
   "evidenceIds": [
    "e1"
   ]
  },
  {
   "text": "Zone II prohibits, among others: direct discharge of list I or II substances; drilling, excavation ('ontgrondingen') and digging works deeper than 2.50 m below ground level, except monitoring wells; landfills; sewage-treatment or waste-processing installations; pipelines of at least 100 m carrying list I or II substances.",
   "evidenceIds": [
    "e2",
    "e3",
    "e4",
    "e5",
    "e6"
   ]
  },
  {
   "text": "Zones II and III prohibit indirect discharge, depositing, storing on or in the soil, spreading and transporting list I or II substances; mineral oils and hydrocarbons are list I substances.",
   "evidenceIds": [
    "e7",
    "e10",
    "e12",
    "e13"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The storage ban does not apply to storage of hydrocarbons where the tank meets VLAREM II title II, nor where the substances contain list I or II substances in such small quantity and concentration that any danger of groundwater pollution is excluded (other exceptions: drinking-water production and normal fertilising of farmland).",
   "evidenceIds": [
    "e8",
    "e9",
    "e11"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "Excavation and drilling limit in zone II: 2.50 m below ground level. Zone II reaches points from which water reaches the catchment within sixty days, at most 150 m (artesian) or 300 m (other catchments); zone III the recharge area, for phreatic aquifers at most 2,000 m from the catchment area.",
   "evidenceIds": [
    "e3",
    "e15",
    "e16"
   ]
  }
 ],
 "limitations": [
  "Phase-2 follow-up of research batch P1-077 (rb-b40045c2fd9392c3225dc356), 9 December 2026, written from texts archived after the batch's first pass; see docs/legal-knowledge/research-results/p1-077.md.",
  "Sources: flemish-water-catchment-activities-decree-1985 (Codex Vlaanderen WetgevingDocument 1007914) and flemish-water-catchment-delineation-decree-1985 (WetgevingDocument 1002781), both archived from Codex on 9 December 2026. Codex gives arts. 3 and 4 of the activities decree and arts. 19-20 of the delineation decree without a start date and shows no future version; art. 2 of the activities decree is in a version from 1 January 2015. Arts. 3 and 4 carry the note '(verv. B.V.R. 1 juni 1995, art. 7.1.2.1, I: 31 juli 1995)', i.e. they were replaced by VLAREM II itself. A consolidation is not the Official Gazette: the Gazette texts were not read.",
  "The decree applies only inside zones that the Flemish Government has delineated for a named catchment (art. 14 of the delineation decree); the delineation decisions and their maps are not archived, so whether a site, yard or depot lies in a zone cannot be read from the archive. Art. 5 (pesticides in zones II and III) and art. 6 (a decision of the municipal executive after advice, whose subject the archived text does not state) were not claimed. List II and the rest of list I were not repeated. 'Graafwerken' and 'ontgrondingen' are not defined in the archived text; whether a trench, foundation pit or dewatering well counts was not established.",
  "VLAREM II rules that reserve these zones are proposed in lk-318f3654 (bund capacity in zones), lk-a8c8df04 (rubric 17 bund) and lk-910f502f (private heating-oil tanks). Other permit or derogation routes for works in a zone were not examined.",
  "For Flie: a construction company may be asked to dig, drill or store fuel in a protection zone. Flie cannot know zone boundaries; the office could record, per site, that the site lies in a protection zone and attach the drinking-water company's advice or the permit, as the company's own unvalidated information. Flie must not block or approve works on that basis.",
  "Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### flemish-water-catchment-activities-decree-1985 p-6dfefa481af95077a88b2796 (context)

```text
Voor de toepassing van onderhavig besluit wordt verstaan onder:
1° "handelingen": alle zaken bedoeld in artikel 3, § 1, 3°, a en b van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer;
2° "stoffen van lijst I of II": produkten of stoffen, die stoffen bevatten, behorend tot de families en groepen van stoffen, opgenomen in de lijsten I of II, gevoegd in bijlage bij dit besluit;
3° "waterwingebieden en beschermingszones type I, II of III", de respectievelijke waterwingebieden en beschermingszones afgebakend overeenkomstig het besluit van de Vlaamse regering van 27 maart 1985, houdende reglementering en vergunning voor het gebruik van grondwater en de afbakening van waterwingebieden en beschermingszones;
4° decreet : decreet van 8 februari 2013 houdende duurzaam gebruik van pesticiden in het Vlaamse Gewest.
```

### flemish-water-catchment-activities-decree-1985 p-dc8f97b9824d5261ebc0ba88 (cited)

```text
In de waterwingebieden en beschermingszones type I zijn uitsluitend volgende handelingen toegelaten:
1° de handelingen die noodzakelijk zijn voor de produktie van drinkwater;
2° de handelingen die de bescherming van het grondwater tot doel hebben;
3° de handelingen die de kwaliteit van het grondwater niet kunnen verontreinigen op voorwaarde dat:
a) de betrokken drinkwatermaatschappij een gunstig advies verleent;
b) het geen behandeling betreft, verboden overeenkomstig artikel 3 en artikel 5.
```

### flemish-water-catchment-activities-decree-1985 p-2c23db7b867ae67cb3117ef2 (context)

```text
§ 1. In dit artikel wordt verstaan onder :
1° afdeling, bevoegd voor grondwater: afdeling van de Vlaamse Milieumaatschappij die bevoegd is voor het operationele waterbeheer;
2° besluit : besluit van de Vlaamse Regering van 15 maart 2013 houdende nadere regels inzake duurzaam gebruik van pesticiden in het Vlaamse Gewest voor niet-land- en tuinbouwactiviteiten en de opmaak van het Vlaams Actieplan Duurzaam Pesticidengebruik.
```

### flemish-water-catchment-activities-decree-1985 p-cffc124eaa6637b16eef6c5a (cited)

```text
[In de beschermingszones type II zijn de volgende handelingen verboden:
1° het direct lozen van stoffen van lijst I of II;
2° het indirect lozen, deponeren, opslaan op of in de bodem, uitstrooien en het vervoeren van stoffen van lijst I of II, uitgezonderd indien:
- bedoelde stoffen slechts in zulk een geringe hoeveelheid en concentratie de stoffen van lijst I of II bevatten, dat elk gevaar voor een verontreiniging van het ontvangende grondwater nu of in de toekomst is uitgesloten. De Vlaamse regering kan voor elke stof van lijst I of II deze hoeveelheid en concentratie vaststellen;
- bedoelde stoffen nodig zijn voor de produktie van drinkwater;
- het de opslag van koolwaterstoffen betreft, voor zover de opslagtank voldoet aan de bepalingen van titel II van het Vlarem;
- bedoelde stoffen nodig zijn voor een normale bemesting van landbouwgronden, voor zover de bemesting gebeurt overeenstemming de bepalingen van het decreet van 23 januari 1991 inzake de bescherming van het leefmilieu tegen de verontreiniging door meststoffen en zijn uitvoeringsbesluiten;
3° het besproeien en bevloeien met afvalwaters;
4° het inrichten van stortplaatsen;
5° het oprichten van begraafplaatsen;
6° het installeren van rioolwaterzuiveringsinstallaties of installaties voor verwerking van afval;
7° boringen, ontgrondingen, graafwerken van meer dan 2,50 m onder het maaiveld, uitgezonderd peilputten;
8° de opslag van drijfmest in ondergrondse of bovengrondse opslagruimten;
9° het gebruik van sleuf- en grondsilo's;
10° het aanleggen van mestvaalten;
11° het aanleggen van leidingen met een minimumlengte van 100 m voor het transport van stoffen van de lijst I of II. (verv. B.V.R. 1 juni 1995, art. 7.1.2.1, I: 31 juli 1995) ]
```

### flemish-water-catchment-activities-decree-1985 p-91403191b54437be8b997a28 (context)

```text
[In de beschermingszones type III zijn de volgende handelingen verboden:
1° het inrichten van stortplaatsen;
2° het direct lozen van stoffen van lijst I of II;
3° het indirect lozen, deponeren, opslaan op of in de bodem, uitstrooien en het vervoeren van stoffen van lijst I of II, uitgezonderd indien:
- bedoelde stoffen slechts in zulk een geringe hoeveelheid en concentratie de stoffen van lijst I of II bevatten, dat elk gevaar voor een verontreiniging van het ontvangende grondwater nu of in de toekomst is uitgesloten. De Vlaamse regering kan voor elk stof van lijst I of II deze hoeveelheid en concentratie vaststellen;
- bedoelde stoffen nodig zijn voor de produktie van drinkwater;
- het de opslag van koolwaterstoffen betreft, voor zover de opslagtank voldoet aan de bepalingen van titel II van het Vlarem;
- bedoelde stoffen nodig zijn voor een normale bemesting van landbouwgronden, voor zover de bemesting gebeurt overeenstemming de bepalingen van het decreet van 23 januari 1991 inzake de bescherming van het leefmilieu tegen de verontreiniging door meststoffen en zijn uitvoeringsbesluiten. (verv. B.V.R. 1 juni 1995, art. 7.1.2.1, I: 31 juli 1995) ]
```

### flemish-water-catchment-activities-decree-1985 p-5c83d20e92824fc138baf3ee (context)

```text
(ing. B.V.R. 20 december 1995, art. 1) ] [In bijlage II, gevoegd bij dit besluit worden de beschermingszones type III opgenoemd waar ontheffing gegeven wordt van de maximale hoeveelheid meststoffen die wordt toegelaten per ha en per jaar, bepaald in artikel 15, § 7 van het decreet tot het niveau bepaald in artikel 13bis en artikel 14 van het decreet. (verv. B.V.R. 31 maart 2000, art. 9, I: 1 januari 2000) ]
```

### flemish-water-catchment-activities-decree-1985 p-d55bf7c4a66ae024c0ecbe42 (context)

```text
§ 5. De gegevens van het pesticidengebruik, vermeld in paragraaf 3, eerste lid, 1° en 2°, worden tot vijf jaar na gebruik bijgehouden door de gebruiker. DoorhetVlaamse Gewest, de Vlaamse Gemeenschap en alle diensten en agentschappen die er van afhangen, de provinciale overheden, de gemeenten, de autonome gemeentebedrijven en de polders en wateringen wordt gerapporteerd op de wijze, vermeld in artikel 8, § 1, van het besluit.
Met het oog op de opmaak van de indicatoren, vermeld in artikel 9, eerste lid, van het decreet, kunnen de door de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, gemachtigde personeelsleden van de afdeling, bevoegd voor grondwater, de volgende gegevens opvragen :
1° de plaats van het gebruik;
2° de productnaam;
3° het erkenningsnummer of het toelatingsnummer;
4° de hoeveelheid die gebruikt is in dat jaar.
```

### flemish-water-catchment-activities-decree-1985 p-d00e896e3ab464ce1ecc982d (cited)

```text
LIJST 1. - FAMILIES EN GROEPEN VAN STOFFEN
Lijst I omvat de afzonderlijke stoffen van onderstaande families of groepen van stoffen.
1. Organische halogeenverbindingen en stoffen waaruit in water dergelijke verbindingen kunnen ontstaan.
2. Organische fosforverbindingen met uitzondering van pesticiden.
3. Organische tinverbindingen met uitzondering van pesticiden.
4. Stoffen die in of via het water een kankerverwekkende, mutagene of teratogene werking hebben.
5. Kwik en kwikverbindingen.
6. Cadmium en cadmiumverbindingen.
7. Minerale oliën en koolwaterstoffen.
8. Cyaniden.
LIJST II. - FAMILIES EN GROEPEN VAN STOFFEN
Lijst II omvat de afzonderlijke stoffen en kategoriëen van stoffen van de onderstaande families die schadelijk zijn voor het grondwater.
1. De volgende metalloïden en metalen alsmede verbindingen daarvan:
1. zink
11. tin
2. koper
12. borium
3. nikkel
13. beryllium
4. chroom
```

### flemish-water-catchment-activities-decree-1985 p-a9209bfe4a3b843a56a674a7 (context)

```text
14. barium
5. lood
15. uranium
6. selenium
16. vanadium
7. arsenicum
17. kobalt
8. antimoon
18. thallium
9. molybdeen
19. tellurium
10. titaan
20. zilver
2. ...
3. Stoffen met een schadelijke werking op de smaak en/of geur van het grondwater alsmede verbindingen waaruit dergelijke stoffen in het water kunnen ontstaan en die het water ongeschikt voor menselijke consumptie kunnen maken.
4. Organische siliciumverbindingen die toxisch of persistent zijn en stoffen waaruit dergelijke verbindingen kunnen ontstaan, met uitzondering van die welke biologisch onschadelijk zijn of die in water snel worden omgezet in onschadelijke stoffen.
5. Anorganische fosforverbindingen en elementair fosfor.
6. Fluoriden, chloriden.
7. Ammoniak, nitrieten en nitraten.
```

### flemish-water-catchment-activities-decree-1985 p-3776298a3899db019299824f (context)

```text
Dit besluit voorziet in de gedeeltelijke omzetting van Richtlijn 2009/128/EG van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van een kader voor communautaire actie ter verwezenlijking van een duurzaam gebruik van pesticiden.
```

### flemish-water-catchment-delineation-decree-1985 p-e47f66dc6ed1b579c3bc5169 (context)

```text
Een waterwingebied wordt begrensd door de lijn die op maximaal 20 m afstand ligt van de buitengrenzen van de kunstwerken en inrichtingen, bestemd voor het winnen en verzamelen van grondwater.
```

### flemish-water-catchment-delineation-decree-1985 p-49095dc5291bd9b2a616870d (cited)

```text
De beschermingszones worden afgebakend als volgt:
1° de beschermingszones type I: door het geheel der punten, vanwaar het water de putten, opvangplaatsen, enz. van het waterwingebied kan bereiken na een tijd die kleiner is dan 24 uur en met als minimale buitengrens voor deze zone, de grens van het waterwingebied;
2° de beschermingszone type II, "bacteriologische zone": door het geheel der punten vanwaar het water de putten, opvangplaatsen, enz. van het waterwingebied kan bereiken na een tijd van minder dan zestig dagen, met als buitenste maximale grens een lijn, gelegen op 150 m voor artesische grondwaterwinningen en 300 m voor alle andere;
3° de beschermingszone type III, "chemische zone": door het geheel der punten van het voedingsgebied van de grondwaterwinning, met voor freatische waterlagen als een buitenste grens, een lijn gelegen op maximum 2 000 m van de grens van het waterwingebied.
```

### flemish-water-catchment-delineation-decree-1985 p-e36b14b9bb98104d413e0a91 (context)

```text
Voor de bepaling van de tijd, die het grondwater nodig heeft om de winplaats te bereiken, wordt geen rekening gehouden met de tijd, die het water nodig heeft om in een oppervlaktelaag van 0,60 m dikte door de dringen in groengebieden, agrarische gebieden en bosgebieden en van 3 m in woon- en industriezones en ambachtelijke zones.
De begrenzing en afbakening van de beschermingszones mag natuurlijke of kunstmatige topografische richtpunten zoals wegen, waterlopen, afsluitingen, of administratieve grenzen zoals kadastrale secties omvatten, die dienstig kunnen zijn bij het zich oriënteren ter plaatse, zelfs wanneer hun ligging niet strikt beantwoordt aan de bepalingen van artikel 20.
```

## lk-98967093-2fbd-482e-8a41-02c99d9e0050

- inputSha256: `a63977a7d002213bf06fb0671ea115e45d22d2a5fa5659fba53982315ddaa768`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-98967093-2fbd-482e-8a41-02c99d9e0050",
 "kind": "definition",
 "title": "VLAREMA art. 1.2.1 § 2, 84° and 85° (version from 23 July 2026) with arts. 6.1.2.1 § 1 (version from 8 April 2024) and 6.1.3.1 (version from 23 July 2026): a waste carrier is a person who professionally transports waste on behalf of third parties, including occasional transport as part of a broader professional activity, and must be registered for waste transport (OVAM keeps a public register); a waste producer that makes its own arrangements for its own waste is excluded from registration as collector, dealer or broker",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-1e5fa9937a4ce347a11bc178",
   "versionId": "1546414",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "84° vervoer van afvalstoffen : afvalstoffen van de ene plaats naar de andere brengen over de openbare weg, spoorweg, waterweg, via luchtvaart of via pijpleiding;"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-1e5fa9937a4ce347a11bc178",
   "versionId": "1546414",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "85° vervoerder van afvalstoffen : de natuurlijke persoon of rechtspersoon die in opdracht van derden beroepsmatig afvalstoffen vervoert. Beroepsmatig houdt in dat afvalstoffen worden vervoerd in het kader van een professionele activiteit, ongeacht of deze professionele activiteit exclusief bestaat uit het vervoer en de inzameling van afvalstoffen of bestaat uit het, al dan niet occasioneel, inzamelen en vervoeren van afvalstoffen als onderdeel van een bredere professionele activiteit;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-7ba4fac81b153dd72a1dfaca",
   "versionId": "1499491",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "§ 1. De vervoerder van afvalstoffen moet beschikken over een registratie voor het vervoer van afvalstoffen, tenzij het een doorvoertransport van afvalstoffen door het Vlaamse Gewest betreft."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-7ba4fac81b153dd72a1dfaca",
   "versionId": "1499491",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "De OVAM stelt een register van de in het Vlaamse Gewest geregistreerde vervoerders van afvalstoffen ter beschikking via haar website."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-42d024095c1cc18de079bb61",
   "versionId": "1546451",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "De afvalstoffenproducent die zelf regelingen treft voor de afvalstoffen waarvan hij de afvalstoffenproducent is, en de actoren, vermeld in artikel 6.1.1.2, § 1, eerste lid, 5°, 6° en 7°, zijn uitgesloten van de registratieplicht als inzamelaar, afvalstoffenhandelaar of -makelaar."
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-42d024095c1cc18de079bb61",
   "versionId": "1546451",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "Als de inzamelaar, afvalstoffenhandelaar of -makelaar zelf afvalstoffen vervoert, moet hij ook beschikken over een registratie als vervoerder van afvalstoffen."
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-7ea746ca4eaceab8636be53d",
   "versionId": "1249646",
   "versionStart": "2014-09-22",
   "versionEnd": "",
   "quote": "Vervoerders van afvalstoffen die, in uitvoering van artikel 26 van de richtlijn 2008/98/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende afvalstoffen en tot intrekking van een aantal richtlijnen, zijn opgenomen in een register in het Brusselse Hoofdstedelijke Gewest of in het Waalse Gewest of in een van de staten van de Europese Economische Ruimte zijn geregistreerd of erkend, worden beschouwd als geregistreerde vervoerders van afvalstoffen op voorwaarde dat ze beschikken over een ondernemingsnummer als het Belgische bedrijven betreft, of over een btw-nummer als het buitenlandse bedrijven zijn."
  },
  {
   "id": "e8",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-7ba4fac81b153dd72a1dfaca",
   "versionId": "1499491",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "De vervoerder van afvalstoffen die wordt beschouwd als geregistreerd vervoerder overeenkomstig artikel 6.1.4.1. moet dit op vraag van de bevoegde autoriteit aantonen."
  }
 ],
 "actor": {
  "text": "A natural or legal person that professionally transports waste on behalf of third parties.",
  "evidenceIds": [
   "e2"
  ]
 },
 "action": {
  "text": "Is the waste carrier to whom the registration duty of art. 6.1.2.1 § 1 applies (registration for the transport of waste, unless only in transit through the Flemish Region).",
  "evidenceIds": [
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "Transport of waste means bringing waste from one place to another by public road, rail, waterway, air or pipeline.",
   "evidenceIds": [
    "e1"
   ]
  },
  {
   "text": "Professional includes transport within a professional activity even when it is occasional and part of a broader activity, but the definition requires transport on behalf of third parties.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "A collector, dealer or broker that transports waste itself also needs a carrier registration.",
   "evidenceIds": [
    "e6"
   ]
  },
  {
   "text": "Carriers registered in Brussels, Wallonia or another EEA state are deemed registered if they have an enterprise number (Belgian) or VAT number (foreign), and must show this on request.",
   "evidenceIds": [
    "e7",
    "e8"
   ]
  },
  {
   "text": "OVAM publishes a register of carriers registered in the Flemish Region.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "A waste producer that makes its own arrangements for the waste it produces is excluded from the registration duty as collector, dealer or broker.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 1.2.1 and art. 6.1.3.1 are shown in versions from 23 July 2026, art. 6.1.2.1 from 8 April 2024 and art. 6.1.4.1 (p-7ea746ca4eaceab8636be53d, outside the batch, context) from 22 September 2014. Later amendments were not verified.",
  "Whether a contractor that takes its own site waste to a processor is a 'carrier' was not settled: the definition requires transport on behalf of third parties, which suggests a producer moving its own waste is not one, but a contractor carrying a client's or a subcontractor's waste may be. The producer remains bound by the general transport conditions (art. 6.1.1.1).",
  "The registration duty itself, the application content and the electronic procedure are claimed in lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a, which left open whether a contractor carrying its own waste needs it; this proposition adds the definitions and the producer exclusion of art. 6.1.3.1 and does not repeat the procedure.",
  "For Flie: the office could record each carrier's registration as stated by the carrier; Flie does not query the OVAM register.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarema-2012 p-77b86ac4a5256143eb42db1e (context)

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

### flemish-vlarema-2012 p-1e5fa9937a4ce347a11bc178 (cited)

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

### flemish-vlarema-2012 p-9b9d4d2c74ca966eba96fb16 (context)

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

### flemish-vlarema-2012 p-9d235f647e279acbd9d61269 (context)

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

### flemish-vlarema-2012 p-7ba4fac81b153dd72a1dfaca (cited)

```text
§ 1. De vervoerder van afvalstoffen moet beschikken over een registratie voor het vervoer van afvalstoffen, tenzij het een doorvoertransport van afvalstoffen door het Vlaamse Gewest betreft.
De vervoerder van afvalstoffen die wordt beschouwd als geregistreerd vervoerder overeenkomstig artikel 6.1.4.1. moet dit op vraag van de bevoegde autoriteit aantonen.
De OVAM stelt een register van de in het Vlaamse Gewest geregistreerde vervoerders van afvalstoffen ter beschikking via haar website.
```

### flemish-vlarema-2012 p-be01e6a2ede72a0d4baa74ad (context)

```text
§ 2. Gemeenten en verenigingen van gemeenten die huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen inzamelen, zijn van rechtswege geregistreerd als vervoerder van afvalstoffen.
De actoren, vermeld in artikel 6.1.1.2, §1, eerste lid, 5°, 6° en 7°, zijn uitgesloten van de registratieplicht als vervoerder van afvalstoffen.
```

### flemish-vlarema-2012 p-8c4d49dc9b4d69836b47340a (context)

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

### flemish-vlarema-2012 p-42d024095c1cc18de079bb61 (cited)

```text
De inzamelaar, afvalstoffenhandelaar of -makelaar die afvalstoffen inzamelt of handelt of makelt in afvalstoffen die vanuit of binnen het Vlaamse Gewest worden getransporteerd, moet beschikken over een registratie als inzamelaar, afvalstoffenhandelaar of -makelaar. Als de inzamelaar, afvalstoffenhandelaar of -makelaar zelf afvalstoffen vervoert, moet hij ook beschikken over een registratie als vervoerder van afvalstoffen.
De OVAM stelt een register van geregistreerde inzamelaars, afvalstoffenhandelaars of -makelaars en een register van geschorste registraties van inzamelaars, afvalstoffenhandelaars of -makelaars ter beschikking via haar website.
De afvalstoffenproducent die zelf regelingen treft voor de afvalstoffen waarvan hij de afvalstoffenproducent is, en de actoren, vermeld in artikel 6.1.1.2, § 1, eerste lid, 5°, 6° en 7°, zijn uitgesloten van de registratieplicht als inzamelaar, afvalstoffenhandelaar of -makelaar.
Gemeenten en verenigingen van gemeenten die huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen inzamelen, zijn van rechtswege geregistreerd als inzamelaar, afvalstoffenhandelaar of -makelaar.
De kennisgever, vermeld in verordening (EU) 2024/1157, wordt beschouwd als geregistreerd inzamelaar, afvalstoffenhandelaar of -makelaar voor de transporten die gevat zijn door een goedgekeurde kennisgeving. De kennisgever wordt niet opgenomen in het register, vermeld in het tweede lid, tenzij hij een registratie als inzamelaar, afvalstoffenhandelaar of -makelaar heeft bekomen volgens de procedure, vermeld in artikel 6.1.3.2 en 6.1.3.3.
De OVAM is van rechtswege geregistreerd als inzamelaar, afvalstoffenhandelaar of -makelaar voor het inzamelen, handelen en makelen van afvalstoffen die afkomstig zijn van ambtshalve verwijderingen en ambtshalve saneringen die in opdracht van de OVAM worden uitgevoerd binnen het kader van haar decretale opdracht. De OVAM wordt niet opgenomen in het register, vermeld in het tweede lid.
```

### flemish-vlarema-2012 p-e8620254906a638b9f84dd34 (context)

```text
Deze afdeling is van toepassing op de grensoverschrijdende overbrengingen van afvalstoffen als die afvalstoffen onderworpen zijn aan de bepalingen, vermeld in verordening (EU) 2024/1157.
```

### flemish-vlarema-2012 p-45f7203ee3d5593e383bc1b0 (context)

```text
Kabels en leidingen die met toepassing van artikel 5.3.8.2, eerste lid, 4°, ter plaatse worden gelaten, worden geïnventariseerd overeenkomstig het KLIP-decreet van 14 maart 2008.
De kabel- en leidingbeheerder blijft verantwoordelijk voor het beheer van die kabels en leidingen.
```

### flemish-vlarema-2012 p-7ea746ca4eaceab8636be53d (cited)

```text
Vervoerders van afvalstoffen die, in uitvoering van artikel 26 van de richtlijn 2008/98/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende afvalstoffen en tot intrekking van een aantal richtlijnen, zijn opgenomen in een register in het Brusselse Hoofdstedelijke Gewest of in het Waalse Gewest of in een van de staten van de Europese Economische Ruimte zijn geregistreerd of erkend, worden beschouwd als geregistreerde vervoerders van afvalstoffen op voorwaarde dat ze beschikken over een ondernemingsnummer als het Belgische bedrijven betreft, of over een btw-nummer als het buitenlandse bedrijven zijn.
```

### flemish-vlarema-2012 p-f53b9a1e3c385021bcc45eb5 (context)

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

## lk-98e308c6-0de3-4c8f-9d3e-d2fbec04a666

- inputSha256: `dc2f99e5afcd7b8ebb37e7ee588a2d2b235bd7a6111a226adf1d1768e8367ed1`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-98e308c6-0de3-4c8f-9d3e-d2fbec04a666",
 "kind": "obligation",
 "title": "VLAREMA arts. 6.1.5.1 (version from 27 August 2021), 6.1.5.2 and 6.1.5.7 (versions from 1 July 2024): a system that issues digital identification forms for waste transport must be approved by OVAM on application of its manager through the DIGIPOST counter, with a checklist, a functional description and details of signature, access, archiving, security and inspection access, followed by a demonstration; OVAM decides within 30 calendar days after the demonstration; approval is not transferable, can be revoked, and approved systems exchange forms with an OVAM platform for interoperability",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-c01ffbc7ada3ea6561c2732f",
   "versionId": "1431711",
   "versionStart": "2021-08-27",
   "versionEnd": "",
   "quote": "Systemen die digitale identificatieformulieren afleveren moeten goedgekeurd worden door de OVAM. De beheerder van het systeem dient hiervoor een aanvraag tot goedkeuring in bij de OVAM. Hij dient zijn aanvraag in via het DIGIPOST webloket dat de OVAM ter beschikking stelt via haar website."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-c01ffbc7ada3ea6561c2732f",
   "versionId": "1431711",
   "versionStart": "2021-08-27",
   "versionEnd": "",
   "quote": "De OVAM stelt een register van goedgekeurde systemen voor het afleveren van digitale transportmeldingen ter beschikking via haar website."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-88f45a9bab34a643ea16d2b1",
   "versionId": "1512918",
   "versionStart": "2024-07-01",
   "versionEnd": "",
   "quote": "De aanvraag tot goedkeuring van het systeem voor het afleveren van digitale identificatieformulieren bevat tenminste volgende onderdelen:"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-88f45a9bab34a643ea16d2b1",
   "versionId": "1512918",
   "versionStart": "2024-07-01",
   "versionEnd": "",
   "quote": "De OVAM zal de aanvrager binnen de 20 kalenderdagen na ontvangst van het dossier uitnodigen voor een demonstratie van het systeem in de kantoren van de OVAM. Vertegenwoordigers van de toezichthoudende diensten zullen ook worden uitgenodigd voor deze demonstratie. De OVAM en de toezichthoudende diensten kunnen tijdens deze demonstratie vragen stellen. Als de OVAM of de toezichthouders dit nodig achten kan gevraagd worden om het aanvraagdossier aan te passen en verdere specificaties erin op te nemen."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-88f45a9bab34a643ea16d2b1",
   "versionId": "1512918",
   "versionStart": "2024-07-01",
   "versionEnd": "",
   "quote": "Uiterlijk 30 kalenderdagen na de demonstratie en, indien van toepassing, na ontvangst van het aangepaste aanvraagdossier, neemt de OVAM een gemotiveerde beslissing en stuurt deze naar de aanvrager."
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-88f45a9bab34a643ea16d2b1",
   "versionId": "1512918",
   "versionStart": "2024-07-01",
   "versionEnd": "",
   "quote": "Een goedkeuring van een systeem kan niet overgedragen worden aan een andere beheerder."
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-88f45a9bab34a643ea16d2b1",
   "versionId": "1512918",
   "versionStart": "2024-07-01",
   "versionEnd": "",
   "quote": "De beheerder van een goedgekeurd systeem voor het afleveren van digitale identificatieformulieren brengt de OVAM op de hoogte van de gebruikers van het systeem. De eerste werkdag nadat een gebruiksovereenkomst is gesloten met een nieuwe gebruiker of de gebruiker het systeem verlaat, brengt de beheerder de OVAM daarvan op de hoogte. Dit gebeurt aan de hand van het ondernemingsnummer van de gebruiker en via de digitale tool die de OVAM ter beschikking stelt."
  },
  {
   "id": "e8",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-e787f5859422be3ef7b571da",
   "versionId": "1512918",
   "versionStart": "2024-07-01",
   "versionEnd": "",
   "quote": "De opheffing van de goedkeuring is blijvend. Als een beheerder nadien opnieuw goedkeuring wil verkrijgen voor een systeem voor de aflevering en het beheer van digitale identificatieformulieren zal hij een volledig nieuw dossier moeten indienen en de goedkeuringsprocedure opnieuw doorlopen."
  },
  {
   "id": "e9",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-545e0c9c1813f1601d674a9f",
   "versionId": "1512921",
   "versionStart": "2024-07-01",
   "versionEnd": "",
   "quote": "De goedgekeurde systemen voor het afleveren van digitale identificatieformulieren zullen de identificatieformulieren en wijzigingen ervan uitwisselen met een centraal platform dat door de OVAM wordt aangeboden, met als enige doel het realiseren van de interoperabiliteit tussen deze systemen. De minister kan nadere regels voor de interoperabiliteit tussen de systemen vaststellen."
  },
  {
   "id": "e10",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-88f45a9bab34a643ea16d2b1",
   "versionId": "1512918",
   "versionStart": "2024-07-01",
   "versionEnd": "",
   "quote": "1° een checklist waarbij elk van de voorwaarden opgelegd in artikel 6.1.5.3. wordt afgetoetst en beschreven;\n2° een beschrijving van de functionele werking van het systeem voor het afleveren van digitale identificatieformulieren, waaruit blijkt dat voldaan is aan de voorwaarden opgelegd in artikel 6.1.5.3;\n3° een gedetailleerde beschrijving van volgende essentiële onderdelen van het systeem:\na) de manier van handtekening;\nb) de toegankelijkheid voor de diverse actoren, onder andere welke toestellen gebruikt kunnen worden, in welke formaten de gegevens ter beschikking worden gesteld van de gebruikers, de toezichthouders en andere bevoegde inspectiediensten;\nc) hoe de archivering van de gegevens gebeurt;\nd) een korte beschrijving van de gebruikte software en welke middelen voorzien zijn om de beveiliging, integriteit en de authenticiteit van het digitale identificatieformulier te garanderen, inclusief op welke wijze de wijzigingen aan het formulier gelogd worden;\ne) de wijze waarop de toezichthouders en andere bevoegde inspectiediensten op de plaats van de controle het elektronische identificatieformulier kunnen controleren: het model, de leesbaarheid en de authenticiteit;\nf) een beschrijving op welke manier toegang en inzage zal worden verleend aan de OVAM en de toezichthouders en andere bevoegde inspectiediensten, inclusief een korte handleiding."
  },
  {
   "id": "e11",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-88f45a9bab34a643ea16d2b1",
   "versionId": "1512918",
   "versionStart": "2024-07-01",
   "versionEnd": "",
   "quote": "Als het systeem op eender welk moment niet blijkt te voldoen aan de opgelegde vereisten of als het systeem niet in overeenstemming blijkt te zijn met de beschrijving in het aanvraagdossier, kan de OVAM de goedkeuring van het systeem opheffen."
  }
 ],
 "actor": {
  "text": "The manager (beheerder) of a system that issues digital identification forms for waste transport.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Obtains OVAM approval before the system issues digital identification forms.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "The application includes a checklist against art. 6.1.5.3, a functional description and details of the signature method, access and formats, archiving, software and security, on-site inspection and access for OVAM and supervisors.",
   "evidenceIds": [
    "e3",
    "e10"
   ]
  },
  {
   "text": "OVAM invites the applicant to a demonstration within 20 calendar days of receiving the file.",
   "evidenceIds": [
    "e4"
   ]
  },
  {
   "text": "The manager notifies OVAM of each new or leaving user, by enterprise number, on the first working day after the user agreement is concluded or ended.",
   "evidenceIds": [
    "e7"
   ]
  },
  {
   "text": "Approved systems exchange identification forms and changes with a central OVAM platform for interoperability.",
   "evidenceIds": [
    "e9"
   ]
  },
  {
   "text": "OVAM publishes a register of approved systems.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "Approval cannot be transferred to another manager; OVAM may revoke it if the system does not meet the requirements or the description in the application file, and a revocation is permanent.",
   "evidenceIds": [
    "e6",
    "e11",
    "e8"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "OVAM takes a reasoned decision at the latest 30 calendar days after the demonstration (and any amended file).",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 6.1.5.1 is shown in its version 'vanaf 2021-08-27', arts. 6.1.5.2 and 6.1.5.7 in versions from 1 July 2024. Later amendments were not verified.",
  "Approval is not transferable to another manager; a revocation is permanent and a new approval needs a full new file.",
  "For Flie: Flie is not an approved system and must not issue, sign or present digital identification forms; at most it can store a form number or a PDF produced by an approved system. Becoming an approved system would be an owner decision outside Flie's scope.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarema-2012 p-1873238f2a3be0f8dcba01e0 (context)

```text
Verschillende inzamelaars, afvalstoffenhandelaars of -makelaars van bedrijfsrestafval of vergunde verwerkers kunnen samenwerken om aan de voorwaarden, vermeld in deze afdeling te voldoen. In dat geval wordt contractueel vastgelegd:
1° voor welke vrachten restafval de samenwerking geldt;
2° welke actor de verantwoordelijkheid neemt voor welke verplichting, vermeld in deze afdeling, waarbij alle verplichtingen in de contracten worden opgenomen.
Als niet aan al de voorwaarden, vermeld in het eerste lid, is voldaan, zijn alle actoren betrokken in de samenwerking elk afzonderlijk verantwoordelijk voor alle verplichtingen, vermeld in deze afdeling en overtreden ze elk afzonderlijk het verbrandingsverbod, vermeld in artikel 4.5.2, als ze bedrijfsrestafval aanleveren voor verbranding of bedrijfsrestafval verbranden dat niet conform afdeling 5.5 is beheerd.
```

### flemish-vlarema-2012 p-c01ffbc7ada3ea6561c2732f (cited)

```text
Systemen die digitale identificatieformulieren afleveren moeten goedgekeurd worden door de OVAM. De beheerder van het systeem dient hiervoor een aanvraag tot goedkeuring in bij de OVAM. Hij dient zijn aanvraag in via het DIGIPOST webloket dat de OVAM ter beschikking stelt via haar website.
De OVAM stelt een register van goedgekeurde systemen voor het afleveren van digitale transportmeldingen ter beschikking via haar website.
```

### flemish-vlarema-2012 p-e0f89f1c3f20b87b56179c08 (context)

```text
De gegevens van het transport moeten op het digitale identificatieformulier ingevuld worden voor vertrek van het transport en mogen vanaf het vertrek van het transport niet meer gewijzigd worden. Elke aanvulling wordt gelogd en ook dan worden de gegevens bevroren samen met de handtekening van degene die de wijziging/aanvulling heeft doorgevoerd.
De log van alle wijzigingen zoals datum, bron, wijziging/aanvulling die bij een formulier hoort wordt vanaf het moment van de controle en zo lang de toezichthouders en andere bevoegde inspectiediensten het nodig hebben, aan de inspectiediensten ter beschikking gesteld samen met de gegevens van het formulier of de visualisatie van het formulier.
```

### flemish-vlarema-2012 p-10b72ef9e354bb6d80be1779 (context)

```text
Deze afdeling is niet van toepassing op dierlijke bijproducten als vermeld in het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgeleide producten, met uitzondering van artikel 6.1.1.4, eerste lid, 2° en vijfde lid, artikel 6.1.1.5, artikel 6.1.1.6, § 2, artikel 6.1.2.1, § 1, artikel 6.1.2.2 tot en met artikel 6.1.2.4, artikel 6.1.3.1, eerste en tweede lid, artikel 6.1.3.2 tot en met artikel 6.1.4.1.
```

### flemish-vlarema-2012 p-88f45a9bab34a643ea16d2b1 (cited)

```text
De aanvraag tot goedkeuring van het systeem voor het afleveren van digitale identificatieformulieren bevat tenminste volgende onderdelen:
1° een checklist waarbij elk van de voorwaarden opgelegd in artikel 6.1.5.3. wordt afgetoetst en beschreven;
2° een beschrijving van de functionele werking van het systeem voor het afleveren van digitale identificatieformulieren, waaruit blijkt dat voldaan is aan de voorwaarden opgelegd in artikel 6.1.5.3;
3° een gedetailleerde beschrijving van volgende essentiële onderdelen van het systeem:
a) de manier van handtekening;
b) de toegankelijkheid voor de diverse actoren, onder andere welke toestellen gebruikt kunnen worden, in welke formaten de gegevens ter beschikking worden gesteld van de gebruikers, de toezichthouders en andere bevoegde inspectiediensten;
c) hoe de archivering van de gegevens gebeurt;
d) een korte beschrijving van de gebruikte software en welke middelen voorzien zijn om de beveiliging, integriteit en de authenticiteit van het digitale identificatieformulier te garanderen, inclusief op welke wijze de wijzigingen aan het formulier gelogd worden;
e) de wijze waarop de toezichthouders en andere bevoegde inspectiediensten op de plaats van de controle het elektronische identificatieformulier kunnen controleren: het model, de leesbaarheid en de authenticiteit;
f) een beschrijving op welke manier toegang en inzage zal worden verleend aan de OVAM en de toezichthouders en andere bevoegde inspectiediensten, inclusief een korte handleiding.
Na de ontvangst van de aanvraag stelt de OVAM de toezichthoudende diensten in kennis van de indiening van een dossier en stuurt hen de volledige aanvraag voor advies door. De toezichthoudende diensten delen hun mondelinge advies mee aan de OVAM aan het einde van de demonstratie van het systeem.
De OVAM zal de aanvrager binnen de 20 kalenderdagen na ontvangst van het dossier uitnodigen voor een demonstratie van het systeem in de kantoren van de OVAM. Vertegenwoordigers van de toezichthoudende diensten zullen ook worden uitgenodigd voor deze demonstratie. De OVAM en de toezichthoudende diensten kunnen tijdens deze demonstratie vragen stellen. Als de OVAM of de toezichthouders dit nodig achten kan gevraagd worden om het aanvraagdossier aan te passen en verdere specificaties erin op te nemen.
Uiterlijk 30 kalenderdagen na de demonstratie en, indien van toepassing, na ontvangst van het aangepaste aanvraagdossier, neemt de OVAM een gemotiveerde beslissing en stuurt deze naar de aanvrager.
De OVAM brengt de toezichthoudende diensten en de andere gewesten op de hoogte van haar beslissing.
Een goedkeuring wordt verleend voor onbepaalde termijn. Elke wijziging van de beheerder van het systeem wordt op voorhand aan de OVAM gemeld.
Een goedkeuring van een systeem kan niet overgedragen worden aan een andere beheerder.
De beheerder van een goedgekeurd systeem voor het afleveren van digitale identificatieformulieren brengt de OVAM op de hoogte van de gebruikers van het systeem. De eerste werkdag nadat een gebruiksovereenkomst is gesloten met een nieuwe gebruiker of de gebruiker het systeem verlaat, brengt de beheerder de OVAM daarvan op de hoogte. Dit gebeurt aan de hand van het ondernemingsnummer van de gebruiker en via de digitale tool die de OVAM ter beschikking stelt. De technische beschrijving van de digitale tool wordt opgenomen in een standaardprocedure die de OVAM op haar website ter beschikking stelt.
De beheerder van het systeem brengt de OVAM op de hoogte van elke wijziging in de essentiële onderdelen van het systeem als vermeld in artikel 6.1.5.2, eerste lid, 3° en legt de wijziging ter goedkeuring voor aan de OVAM volgens de in dit artikel beschreven procedure voor de aanvraag van een goedkeuring.
Als het systeem op eender welk moment niet blijkt te voldoen aan de opgelegde vereisten of als het systeem niet in overeenstemming blijkt te zijn met de beschrijving in het aanvraagdossier, kan de OVAM de goedkeuring van het systeem opheffen. In dit geval stuurt de OVAM een aangetekende brief naar de beheerder van het systeem voor de aflevering van digitale identificatieformulieren met de mededeling dat de OVAM zich heeft voorgenomen om de goedkeuring op te heffen en de motieven die daartoe de aanleiding zijn geweest. De beheerder van het systeem voor de aflevering van digitale identificatieformulieren beschikt daarna over een termijn van veertien kalenderdagen om zijn verweermiddelen kenbaar te maken of om aan te tonen dat zijn zaken ondertussen in orde zijn gebracht. Hij kan vragen om gehoord te worden.
Als de verweermiddelen of de voorgestelde remediërende maatregelen niet voldoen beslist de OVAM tot de opheffing van de goedkeuring. De OVAM meldt dit met een aangetekende brief aan de beheerder van het systeem voor de aflevering van digitale identificatieformulieren, met vermelding van de motieven. De OVAM licht de gebruikers van het systeem in bij het versturen van het voornemen om de goedkeuring op te heffen.
```

### flemish-vlarema-2012 p-e787f5859422be3ef7b571da (context)

```text
De opheffing van de goedkeuring is blijvend. Als een beheerder nadien opnieuw goedkeuring wil verkrijgen voor een systeem voor de aflevering en het beheer van digitale identificatieformulieren zal hij een volledig nieuw dossier moeten indienen en de goedkeuringsprocedure opnieuw doorlopen.
```

### flemish-vlarema-2012 p-b1b768d2d9b8d8524ed4193f (context)

```text
Een systeem voor de aflevering van digitale identificatieformulieren moet voldoen aan de volgende voorwaarden:
1° het digitale identificatieformulier wordt door de inzamelaar, afvalstoffenhandelaar of -makelaar of de afvalstoffenproducent die zelf regelingen treft voor zijn afvalstoffen, ondertekend met een geavanceerde of gekwalificeerde elektronische handtekening, zoals bepaald in Verordening EU 910/2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG. Een methode van geavanceerde of gekwalificeerde handtekening houdt in dat de digitale ondertekening:
a) op unieke wijze is gekoppeld aan de ondertekenaar;
b) de mogelijkheid biedt de ondertekenaar te identificeren;
c) wordt gecreëerd met middelen die onder de exclusieve macht van de ondertekenaar vallen;
d) zodanig gekoppeld is aan de gegevens waarop ze betrekking heeft, dat een latere wijziging van de gegevens traceerbaar wordt;
1°/1 het digitale identificatieformulier wordt door de bestemmeling van het afval ondertekend door middel van een gewone elektronische handtekening die aangevuld wordt met gegevens die de betrouwbaarheid verhogen, zoals de geolocatie op het moment van de ondertekening. De bestemmeling van de afvalstoffen kan naast de gewone elektronische handtekening ook gebruikmaken van een geavanceerde of gekwalificeerde elektronische handtekening;
2° de gebruiksvoorwaarden van het systeem moeten vermelden dat de actor die verantwoordelijk is voor de opmaak van het identificatieformulier, verantwoordelijk is voor de gegevens in het systeem ongeacht wie de gegevens heeft ingebracht;
3° het digitale identificatieformulier dient de gegevens te bevatten en aan de voorwaarden te voldoen, opgenomen in artikel 6.1.1.2, § 2;
4° de gegevens vervat in het digitale identificatieformulier en de logbestanden met alle wijzigingsinformatie vanaf de start van het vervoer zijn toegankelijk voor elke daartoe gerechtigde partij;
5° de procedure voor het afleveren van het digitale identificatieformulier moet de integriteit van de daarin vervatte gegevens waarborgen vanaf het tijdstip waarop zij voor de eerste maal ondertekend wordt en in alle gevallen voor het transport aanvat. Bij elke extra ondertekening of aanvulling zal de integriteit van de gegevens opgenomen in het digitale identificatieformulier gewaarborgd zijn. De integriteit van gegevens staat vast als zij volledig en ongewijzigd zijn gebleven. De gegevens vervat in het digitale identificatieformulier en de logbestanden zijn uniek en hebben slechts betrekking op één transport;
6° de gegevens van het digitale identificatieformulier, alsook de logs van alle wijzigingen, moeten 5 jaar bewaard worden door de betrokken bedrijven. Dit betekent dat gebruikers die uit het systeem stappen nog vijf jaar de gegevens van de digitale identificatieformulieren moeten kunnen raadplegen. Als ervoor gekozen wordt om de gegevens van de digitale identificatieformulieren van de laatste vijf jaren te kopiëren naar een ander systeem, moeten de gegevens op dezelfde manier gevisualiseerd kunnen worden als vermeld in artikel 6.1.5.4, inclusief de gegevens van de log met de wijzigingen vanaf de start van het vervoer;
7° ...;
8° de beheerder van het systeem voor het afleveren van digitale identificatieformulieren is verplicht om elke gebruiker waarmee hij een gebruiksovereenkomst heeft afgesloten het systeem, te registreren in een register. De gebruikers worden geregistreerd aan de hand van hun ondernemingsnummer
```

### flemish-vlarema-2012 p-be18b6b93f65bc655e5cda3b (context)

```text
Het register, vermeld in artikel 6.1.5.3, 8°, wordt op eenvoudige vraag aan de toezichthoudende overheid ter beschikking gesteld. De overeenkomsten voor toetreding tot het systeem zijn eveneens toegankelijk voor de toezichthoudende overheid indien deze nodig zijn om de rechtsgeldigheid van de elektronische handtekening te bewijzen.
```

### flemish-vlarema-2012 p-545e0c9c1813f1601d674a9f (cited)

```text
Als er door de OVAM meerdere systemen voor het afleveren van digitale identificatieformulieren worden goedgekeurd, moet er een interoperabiliteit tussen de verschillende systemen voorzien worden waarbij een gemeenschappelijk formaat voor de uitwisseling van gegevens gebruikt wordt. Dat formaat wordt in een standaardprocedure vastgelegd die de minister heeft goedgekeurd. De goedgekeurde systemen voor het afleveren van digitale identificatieformulieren zullen de identificatieformulieren en wijzigingen ervan uitwisselen met een centraal platform dat door de OVAM wordt aangeboden, met als enige doel het realiseren van de interoperabiliteit tussen deze systemen. De minister kan nadere regels voor de interoperabiliteit tussen de systemen vaststellen.
```

### flemish-vlarema-2012 p-e557cccc2d278e7480b07dc3 (context)

```text
Als in dit hoofdstuk verwezen wordt naar identificatienummers van afvalstoffenproducenten, vervoerders van afvalstoffen, inzamelaars, afvalstoffenhandelaars of -makelaars, of afvalstoffenverwerkers worden daarmee de volgende identificatienummers bedoeld:
1° voor Belgische ondernemingen: het ondernemingsnummer, zoals toegekend in de Kruispuntbank van Ondernemingen;
2° voor ondernemingen die in het buitenland gevestigd zijn: het btw-nummer. Als de onderneming geen btw-nummer heeft, volstaat de vermelding van de naam en het adres;
3° voor Belgische vestigingseenheden: het vestigingseenheidsnummer, zoals toegekend in de Kruispuntbank van Ondernemingen;
4° voor buitenlandse vestigingseenheden: het identificatienummer van de onderneming, gecombineerd met het adres van de vestigingseenheid;
5° voor zeeschepen: het IMO-nummer of MMSI-nummer, gecombineerd met het adres van de ligplaats van het schip;
6° voor particulieren: de aanduiding “particulier”.
De afvalstoffenproducent is verplicht om het identificatienummer van de productieplaats van de afvalstoffen mee te delen aan de inzamelaar, de afvalstoffenhandelaar of -makelaar of de afvalstoffenverwerker als die daarom vraagt, met het oog op een efficiënte tracering van de afvalstoffen.
Als de afvalstoffenproducent ondanks de verplichting, vermeld in het tweede lid, het vestigingseenheidsnummer van de productieplaats niet meedeelt aan de inzamelaar, afvalstoffenhandelaar of -makelaar of de afvalverwerker, kunnen die het identificatienummer van de onderneming gebruiken als identificatienummer, gecombineerd met de naam en het adres van de vestigingseenheid.
```

## lk-9a2100d0-48b7-4ce9-87de-5aac3dab29b4

- inputSha256: `e5481f8f4f0b0f4d80e52214b2d8b943e060b8ae02b3552d62ee9e4fdde6412e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-9a2100d0-48b7-4ce9-87de-5aac3dab29b4",
 "kind": "obligation",
 "title": "VLAREMA arts. 5.2.8.7, 5.2.8.8 and 5.2.8.9 (versions from 1 June 2012): transformers whose fluids contain more than 0.05 % PCBs by weight may be cleaned only to bring the content below 0.05 % and if possible to at most 0.005 %, with a replacement fluid without PCBs that clearly carries less risk and without endangering later PCB disposal (for 0.05-0.005 % transformers the end goal is at most 0.005 %); PCBs must be offered for final processing to a permitted installation and disposed of by D8, D9, D10, D12 (only safe deep underground storage in rock for devices that cannot be cleaned) or D15; before PCBs or PCB devices are accepted for final processing, all precautions against fire are taken and PCBs are kept apart from combustible substances; separating PCBs for reuse and burning PCBs on ships are prohibited",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-e1df8943e73b0b02e10bede9",
   "versionId": "1191423",
   "versionStart": "2012-06-01",
   "versionEnd": "",
   "quote": "Transformatoren waarvan de vloeistoffen meer dan 0,05 gewichtsprocenten pcb's bevatten, mogen onder de volgende voorwaarden worden gereinigd :\n1° het doel van de reiniging van pcb-houdende apparaten bestaat erin het gehalte aan pcb's te verlagen tot minder dan 0,05 gewichtsprocenten en, zo mogelijk, tot maximaal 0,005 gewichtsprocenten;\n2° de vervangende vloeistof, die geen pcb's bevat, houdt duidelijk minder risico's in;\n3° de vervanging van de vloeistof brengt de latere verwijdering van de pcb's niet in gevaar."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-e1df8943e73b0b02e10bede9",
   "versionId": "1191423",
   "versionStart": "2012-06-01",
   "versionEnd": "",
   "quote": "Transformatoren waarvan de vloeistoffen tussen 0,05 en 0,005 gewichtsprocenten 'pcb's bevatten, mogen worden gereinigd onder de voorwaarden, vermeld in lid 1, 2° en 3°, met als einddoel het gehalte aan pcb's te verlagen tot maximaal 0,005 gewichtsprocenten."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-f07e82666a72812b2b1b324e",
   "versionId": "1191424",
   "versionStart": "2012-06-01",
   "versionEnd": "",
   "quote": "§ 1. Pcb's moeten voor eindverwerking worden aangeboden bij een daartoe vergunde inrichting. Ze moeten verwijderd worden volgens handeling D8, D9, D10, D12 of D15, vermeld in artikel 4.2.1.\nDe toegelaten handeling D12 is in dit kader beperkt tot de veilige, diepe, ondergrondse opslag in rotsformaties en is alleen toegelaten voor apparaten die pcb's bevatten en niet kunnen worden gereinigd."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-eb120c53ae92144f4734e27e",
   "versionId": "1191425",
   "versionStart": "2012-06-01",
   "versionEnd": "",
   "quote": "De volgende activiteiten zijn verboden :\n1° het scheiden van pcb's van andere stoffen met het oog op het hergebruik van de pcb's;\n2° het verbranden van pcb's of gebruikte pcb's op schepen."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-19ec794cb831d3552f859dba",
   "versionId": "1191424",
   "versionStart": "2012-06-01",
   "versionEnd": "",
   "quote": "§ 2. Voor pcb's of pcb-houdende apparaten voor eindverwerking door een daartoe vergunde inrichting in ontvangst worden genomen, worden alle nodige voorzorgsmaatregelen getroffen om elk brandgevaar te vermijden. Daartoe worden de pcb's gescheiden gehouden van brandbare stoffen."
  }
 ],
 "actor": {
  "text": "Holders of PCB transformers and the firms that clean them; whoever offers PCBs for final processing.",
  "evidenceIds": [
   "e1",
   "e3"
  ]
 },
 "action": {
  "text": "Clean PCB transformers only under the listed conditions, offer PCBs for final processing to a permitted installation under the allowed disposal operations, and refrain from the prohibited activities.",
  "evidenceIds": [
   "e1",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Cleaning aims at below 0.05 % and if possible at most 0.005 % PCBs; the replacement fluid contains no PCBs and clearly carries less risk; the fluid change does not endanger later PCB disposal.",
   "evidenceIds": [
    "e1"
   ]
  },
  {
   "text": "For transformers at 0.05-0.005 % PCBs the conditions on the replacement fluid apply and the end goal is at most 0.005 %.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "D12 is limited to safe, deep underground storage in rock formations and only for PCB devices that cannot be cleaned.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "Before PCBs or PCB-containing devices are accepted for final processing by a permitted installation, all necessary precautions are taken to avoid any fire hazard; to that end the PCBs are kept separate from combustible substances (art. 5.2.8.8 § 2; the text names no actor).",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "Thresholds of 0.05 % and 0.005 % PCBs by weight.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "limitations": [
  "Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 5.2.8.7, 5.2.8.8 and 5.2.8.9 is shown in a single version (Codex version 1191423, 1191424 and 1191425, from 1 June 2012, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.",
  "Art. 5.2.8.8 has two paragraphs; § 2 (fire precautions before acceptance) was outside the batch and was added on the second reading. The D codes refer to the list in art. 4.2.1 (annex-type list in passage p-4639c0922bab6861953d30ab), which was read only for D10 to D15.",
  "Transformer cleaning is specialist work; for a general construction or electrical contractor the practical point is that PCB fluids and devices go to a permitted installation, which Flie can record only as the company's own note.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarema-2012 p-95f3e2616b1a54dab182fd4f (context)

```text
Bij toestellen met minerale olie waarvan redelijkerwijs mag worden aangenomen dat er tijdens de productie of het gebruik van de toestellen een verontreiniging van de minerale olie met pcb's is opgetreden, moet in de volgende situaties het pcb-gehalte in de minerale olie worden gemeten :
1° bij het openen van de toestellen voor onderhouds- of herstellingswerkzaamheden;
2° bij het veranderen van exploitatieadres van de toestellen;
3° bij het veranderen van houder;
4° bij het buiten gebruik stellen van de toestellen.
Als de meting, vermeld in lid 1, aantoont dat de minerale olie van een toestel meer dan 0,005 gewichtsprocenten pcb's bevat, moet het toestel worden beschouwd als een pcb-houdend apparaat.
```

### flemish-vlarema-2012 p-e1df8943e73b0b02e10bede9 (cited)

```text
Transformatoren waarvan de vloeistoffen meer dan 0,05 gewichtsprocenten pcb's bevatten, mogen onder de volgende voorwaarden worden gereinigd :
1° het doel van de reiniging van pcb-houdende apparaten bestaat erin het gehalte aan pcb's te verlagen tot minder dan 0,05 gewichtsprocenten en, zo mogelijk, tot maximaal 0,005 gewichtsprocenten;
2° de vervangende vloeistof, die geen pcb's bevat, houdt duidelijk minder risico's in;
3° de vervanging van de vloeistof brengt de latere verwijdering van de pcb's niet in gevaar.
Transformatoren waarvan de vloeistoffen tussen 0,05 en 0,005 gewichtsprocenten 'pcb's bevatten, mogen worden gereinigd onder de voorwaarden, vermeld in lid 1, 2° en 3°, met als einddoel het gehalte aan pcb's te verlagen tot maximaal 0,005 gewichtsprocenten.
```

### flemish-vlarema-2012 p-f07e82666a72812b2b1b324e (context)

```text
§ 1. Pcb's moeten voor eindverwerking worden aangeboden bij een daartoe vergunde inrichting. Ze moeten verwijderd worden volgens handeling D8, D9, D10, D12 of D15, vermeld in artikel 4.2.1.
De toegelaten handeling D12 is in dit kader beperkt tot de veilige, diepe, ondergrondse opslag in rotsformaties en is alleen toegelaten voor apparaten die pcb's bevatten en niet kunnen worden gereinigd.
```

### flemish-vlarema-2012 p-19ec794cb831d3552f859dba (context)

```text
§ 2. Voor pcb's of pcb-houdende apparaten voor eindverwerking door een daartoe vergunde inrichting in ontvangst worden genomen, worden alle nodige voorzorgsmaatregelen getroffen om elk brandgevaar te vermijden. Daartoe worden de pcb's gescheiden gehouden van brandbare stoffen.
```

### flemish-vlarema-2012 p-eb120c53ae92144f4734e27e (cited)

```text
De volgende activiteiten zijn verboden :
1° het scheiden van pcb's van andere stoffen met het oog op het hergebruik van de pcb's;
2° het verbranden van pcb's of gebruikte pcb's op schepen.
```

### flemish-vlarema-2012 p-c8d54c48a933c041df3713af (context)

```text
De OVAM stuurt aan de verschillende overheden die belast zijn met de bescherming van het leefmilieu, de bescherming van de veiligheid van de werknemers en van de bevolking, op verzoek, een afschrift of een gedeeltelijk afschrift van de inventarissen, vermeld in artikel 5.2.8.1, eerste lid. De verstrekte gegevens kunnen alleen worden aangewend voor het doel waarvoor ze werden aangevraagd.
```

## lk-a12c5c98-b242-47b9-a639-ba164c465ab6

- inputSha256: `aa6289d42a6b5e402e5353167cc66d0ed636c6ccc1ad04aaa4f4264de8ac3730`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a12c5c98-b242-47b9-a639-ba164c465ab6",
 "kind": "obligation",
 "title": "VLAREMA art. 5.2.8.5 (version from 27 August 2021) with art. 5.2.8.1: devices and their PCBs that must be inventoried (more than 1 litre of PCBs) are taken out of use immediately and then cleaned or disposed of within at most six months unless the cleaning or disposal installations temporarily cannot accept them; by derogation, transformers with 0.05 to 0.005 % PCBs by weight may either be cleaned or be disposed of by 31 December 2025 at the latest; for devices released during the demolition of buildings, the contractor carrying out the demolition must have them collected separately and taken to an installation allowed to process them",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-6f3e2a93dd504db865be6e2d",
   "versionId": "1191417",
   "versionStart": "2012-06-01",
   "versionEnd": "",
   "quote": "De OVAM houdt een inventaris bij van apparaten die meer dan 1 liter pcb's bevatten. Voor sterkstroomcondensatoren geldt de drempel van 1 liter voor het totaal van de afzonderlijke onderdelen van een gecombineerd toestel."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-3c9c0ada545d8e0344a64f72",
   "versionId": "1431641",
   "versionStart": "2021-08-27",
   "versionEnd": "",
   "quote": "§ 1. Apparaten en de daarin aanwezige pcb's die overeenkomstig artikel 5.2.8.1, eerste lid, moeten worden geïnventariseerd, worden onmiddellijk buiten gebruik gesteld en vervolgens gereinigd of verwijderd."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-3c9c0ada545d8e0344a64f72",
   "versionId": "1431641",
   "versionStart": "2021-08-27",
   "versionEnd": "",
   "quote": "De termijn tussen het buiten gebruik stellen van een apparaat en de reiniging van pcb-houdende apparaten of verwijdering ervan mag niet meer dan zes maanden bedragen, behalve als de houder kan aantonen dat de inrichtingen voor reiniging of verwijdering tijdelijk in de onmogelijkheid verkeren om apparaten te accepteren."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-3ceb006e840b8c29a7e7fe96",
   "versionId": "1431641",
   "versionStart": "2021-08-27",
   "versionEnd": "",
   "quote": "§ 2. In afwijking van paragraaf 1 mogen de transformatoren waarvan de vloeistoffen tussen 0,05 en 0,005 gewichtsprocenten pcb's bevatten, ofwel worden gereinigd overeenkomstig artikel 5.2.8.7, § 2, ofwel uiterlijk op 31 december 2025 worden verwijderd."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-7c0339db5043f14de81a1a4f",
   "versionId": "1431641",
   "versionStart": "2021-08-27",
   "versionEnd": "",
   "quote": "§ 3. Voor apparaten die vrijkomen tijdens het slopen van gebouwen, moet de uitvoerder van de sloopwerken ervoor zorgen dat de apparaten afzonderlijk worden ingezameld en dat ze worden afgevoerd naar een inrichting die overeenkomstig de toepasselijke milieuwetgeving die apparaten mag verwerken."
  }
 ],
 "actor": {
  "text": "The holder of inventoried PCB-containing devices (§§ 1-2; § 1 names the holder only in the exception to the six-month term) and the contractor carrying out demolition works (uitvoerder van de sloopwerken) for devices released during the demolition of buildings (§ 3).",
  "evidenceIds": [
   "e2",
   "e3",
   "e5"
  ]
 },
 "action": {
  "text": "Take inventoried PCB devices out of use immediately and have them cleaned or disposed of; during demolition, make sure released devices are collected separately and taken to an installation allowed under environmental law to process them.",
  "evidenceIds": [
   "e2",
   "e5"
  ]
 },
 "conditions": [
  {
   "text": "§§ 1-2 concern devices that must be inventoried under art. 5.2.8.1, first paragraph: devices containing more than 1 litre of PCBs, with the litre threshold applied to the total of the separate parts of a combined power capacitor.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  },
  {
   "text": "§ 3 concerns devices released during the demolition of buildings; the text does not repeat the 1-litre threshold there.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The six-month term does not apply where the holder can show that cleaning or disposal installations are temporarily unable to accept devices.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "By way of derogation from § 1, transformers whose fluids contain between 0.05 and 0.005 % PCBs by weight may either be cleaned under art. 5.2.8.7 or be disposed of by 31 December 2025 at the latest; the date attaches to the disposal option only.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "timing": [
  {
   "text": "Out of use immediately; at most six months between taking out of use and cleaning or disposal.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  },
  {
   "text": "31 December 2025 for the disposal option of § 2 (a date already past on 9 December 2026).",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Inventory threshold: more than 1 litre of PCBs; transformer band of § 2: 0.05 to 0.005 % PCBs by weight.",
   "evidenceIds": [
    "e1",
    "e4"
   ]
  }
 ],
 "limitations": [
  "Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 5.2.8.5 is shown in a single version (Codex version 1431641, from 27 August 2021, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified. Art. 5.2.8.1 is shown in its version from 1 June 2012 (Codex version 1191417).",
  "Whether § 3 applies to every PCB-containing device found in a building or only to inventoried devices is not stated in the quoted text; read with §§ 1-2 and with the federal and VLAREM II rules on PCB transformers (see lk-5bc32aa7-4b80-402f-94c5-670d521c196d). § 2 refers to 'artikel 5.2.8.7, § 2', but the archived art. 5.2.8.7 has no numbered paragraphs; its second paragraph covers these transformers (lk-9a2100d0-48b7-4ce9-87de-5aac3dab29b4). What applies to such a transformer that was neither cleaned nor disposed of by 31 December 2025 is not stated in § 2.",
  "Flie cannot know whether a device contains PCBs; a demolition job record could hold the contractor's own note that a device was set aside and where it was taken, never a statement of compliance.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarema-2012 p-7e4ea5c5ecffc4b6906c9e4b (context)

```text
Het is verboden afvalbanden en versnipperde rubberbanden te storten. Het is ook verboden afvalbanden te verwerken zonder dat voorafgaandelijk een bewerking heeft plaatsgevonden, die gericht is op de gehele of gedeeltelijke nuttige toepassing van die afvalbanden.
```

### flemish-vlarema-2012 p-6f3e2a93dd504db865be6e2d (cited)

```text
De OVAM houdt een inventaris bij van apparaten die meer dan 1 liter pcb's bevatten. Voor sterkstroomcondensatoren geldt de drempel van 1 liter voor het totaal van de afzonderlijke onderdelen van een gecombineerd toestel.
De gegevens in de inventaris zijn afkomstig van alle nuttige inlichtingen waarover de OVAM beschikt, en in het bijzonder van :
1° de kennisgevingen die zijn gedaan met toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten;
2° de gegevens die zijn ingezameld met toepassing van artikel 10 van het besluit van de Vlaamse Regering van 17 maart 2000 houdende vaststelling van het verwijderingsplan voor pcb-houdende apparaten en de daarin aanwezige pcb's;
3° de kennisgevingen die zijn gedaan met toepassing van artikel 5.2.8.4.
```

### flemish-vlarema-2012 p-9177207760dd2b791ae92e49 (context)

```text
De inventaris bevat ten minste de volgende gegevens :
1° naam en adres van de houder van pcb-houdende apparaten;
2° plaats en omschrijving van de pcb-houdende apparaten;
3° hoeveelheid pcb's in de apparaten;
4° data en soorten behandeling of vervanging die worden uitgevoerd of overwogen;
5° datum van aangifte.
Voor de apparaten waarvan redelijkerwijze mag worden aangenomen dat de vloeistoffen daarin tussen 0,05 en 0,005 gewichtsprocenten pcb's bevatten, moeten de gegevens, vermeld in lid 1, 3° en 4°, niet worden opgenomen.
```

### flemish-vlarema-2012 p-5e26c54377fe7946408b2b92 (context)

```text
§ 3. In afwijking van paragraaf 2, 2°, kan de OVAM op basis van de keuringsrapporten, eventuele aanvullende administratieve stukken en een globale beoordeling beslissen dat een erkend centrum voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen tweejaarlijks een opvolgingskeuring moet laten uitvoeren. De OVAM neemt die beslissing op voorwaarde dat :
1° het erkende centrum voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen minstens zes jaar ononderbroken erkend is;
2° het erkende centrum voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen daarom verzoekt bij de OVAM;
3° het erkende centrum voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen de doelstellingen, vermeld in artikel 3.4.2.2, behaalt en een voldoende hoge graad van depollutie bereikt.
De beslissing van de OVAM tot afwijking van paragraaf 2, 2°, wordt schriftelijk meegedeeld aan het erkende centrum binnen dertig kalenderdagen na het verzoek en blijft gelden zolang het erkende centrum voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen aan de voorwaarden, vermeld in lid 1, voldoet of tot de OVAM op basis van een globale beoordeling gemotiveerd beslist dat de afwijking niet meer kan gelden. De OVAM maakt die laatste beslissing met een beveiligde zending bekend aan het erkende centrum voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen. Als de OVAM om bijkomende informatie verzoekt, wordt de termijn vermeld in dit lid geschorst vanaf de verzending van het verzoek en begint die opnieuw te lopen op de eerstvolgende werkdag vanaf de ontvangst van de bijkomende informatie.
```

### flemish-vlarema-2012 p-3c9c0ada545d8e0344a64f72 (cited)

```text
§ 1. Apparaten en de daarin aanwezige pcb's die overeenkomstig artikel 5.2.8.1, eerste lid, moeten worden geïnventariseerd, worden onmiddellijk buiten gebruik gesteld en vervolgens gereinigd of verwijderd.
De termijn tussen het buiten gebruik stellen van een apparaat en de reiniging van pcb-houdende apparaten of verwijdering ervan mag niet meer dan zes maanden bedragen, behalve als de houder kan aantonen dat de inrichtingen voor reiniging of verwijdering tijdelijk in de onmogelijkheid verkeren om apparaten te accepteren.
```

### flemish-vlarema-2012 p-3ceb006e840b8c29a7e7fe96 (context)

```text
§ 2. In afwijking van paragraaf 1 mogen de transformatoren waarvan de vloeistoffen tussen 0,05 en 0,005 gewichtsprocenten pcb's bevatten, ofwel worden gereinigd overeenkomstig artikel 5.2.8.7, § 2, ofwel uiterlijk op 31 december 2025 worden verwijderd.
```

### flemish-vlarema-2012 p-7c0339db5043f14de81a1a4f (context)

```text
§ 3. Voor apparaten die vrijkomen tijdens het slopen van gebouwen, moet de uitvoerder van de sloopwerken ervoor zorgen dat de apparaten afzonderlijk worden ingezameld en dat ze worden afgevoerd naar een inrichting die overeenkomstig de toepasselijke milieuwetgeving die apparaten mag verwerken.
```

### flemish-vlarema-2012 p-d7ebd5c9d349b19e6d75c3e9 (context)

```text
De bepalingen van deze onderafdeling zijn van toepassing op:
1° alle schepen, ongeacht hun vlag, die een haven aandoen of daar in bedrijf zijn;
2° alle havens die gewoonlijk worden aangedaan door schepen die binnen het toepassingsgebied van punt 1° vallen.
Schepen die havendiensten verrichten in de zin van artikel 1, lid 2, van Verordening (EU) 2017/352 van het Europees Parlement en de Raad van 15 februari 2017 tot vaststelling van een kader voor het verrichten van havendiensten en gemeenschappelijke regels inzake de transparantie van havens, oorlogsschepen, marinehulpschepen en andere schepen in eigendom of onder beheer van de overheid die, op dat moment, uitsluitend op niet-commerciële basis door de overheid worden gebruikt, hoeven niet te voldoen aan de bepalingen van deze onderafdeling, met uitzondering van, voor zover redelijkerwijs mogelijk, de afgifteplicht van afval van schepen.
Voor de toepassing van deze onderafdeling, en om onnodig oponthoud voor schepen te vermijden, kan de OVAM besluiten ankerplaatsen van havens uit te sluiten van de toepassing van de artikelen 5.2.10.6, 5.2.10.7 en 5.2.10.8.
```

## lk-a1455d25-04e9-474b-8b17-39a2f715c56d

- inputSha256: `5d343a5a56a12e1e8a0d1fccea42b17b14227ee459e8a02fae260897e7efeb3a`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a1455d25-04e9-474b-8b17-39a2f715c56d",
 "kind": "obligation",
 "title": "VLAREMA art. 5.2.8.6 (version from 1 June 2012): in devices with mineral oil that may reasonably have been contaminated with PCBs during production or use, the PCB content of the oil must be measured when the device is opened for maintenance or repair, when its operating address or holder changes and when it is taken out of use; above 0.005 % PCBs by weight the device counts as a PCB-containing device",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-95f3e2616b1a54dab182fd4f",
   "versionId": "1191422",
   "versionStart": "2012-06-01",
   "versionEnd": "",
   "quote": "Bij toestellen met minerale olie waarvan redelijkerwijs mag worden aangenomen dat er tijdens de productie of het gebruik van de toestellen een verontreiniging van de minerale olie met pcb's is opgetreden, moet in de volgende situaties het pcb-gehalte in de minerale olie worden gemeten :\n1° bij het openen van de toestellen voor onderhouds- of herstellingswerkzaamheden;\n2° bij het veranderen van exploitatieadres van de toestellen;\n3° bij het veranderen van houder;\n4° bij het buiten gebruik stellen van de toestellen."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-95f3e2616b1a54dab182fd4f",
   "versionId": "1191422",
   "versionStart": "2012-06-01",
   "versionEnd": "",
   "quote": "Als de meting, vermeld in lid 1, aantoont dat de minerale olie van een toestel meer dan 0,005 gewichtsprocenten pcb's bevat, moet het toestel worden beschouwd als een pcb-houdend apparaat."
  }
 ],
 "actor": {
  "text": "Not named in the article; read as the holder of the device, and in practice relevant to whoever opens it for maintenance or repair.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Have the PCB content of the mineral oil measured in the listed situations.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Applies to devices with mineral oil for which it may reasonably be assumed that the oil was contaminated with PCBs during production or use.",
   "evidenceIds": [
    "e1"
   ]
  },
  {
   "text": "Triggers: opening for maintenance or repair, change of operating address, change of holder, taking out of use.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "At the moment of each listed event.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "More than 0.005 % PCBs by weight in the mineral oil makes the device a PCB-containing device.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "limitations": [
  "Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 5.2.8.6 is shown in a single version (Codex version 1191422, from 1 June 2012, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.",
  "Who must arrange the measurement is not stated; the reading that it is the holder is an inference. Whether a maintenance contractor carries its own duty is not established by this text.",
  "Measurement methods and laboratory requirements are outside this passage and were not checked.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarema-2012 p-9542163719486bb27636377c (context)

```text
§ 2. Elke wijziging van de informatie, verstrekt overeenkomstig paragraaf 1, 1° en 2°, moet binnen drie maanden schriftelijk aan de OVAM worden meegedeeld.
```

### flemish-vlarema-2012 p-95f3e2616b1a54dab182fd4f (cited)

```text
Bij toestellen met minerale olie waarvan redelijkerwijs mag worden aangenomen dat er tijdens de productie of het gebruik van de toestellen een verontreiniging van de minerale olie met pcb's is opgetreden, moet in de volgende situaties het pcb-gehalte in de minerale olie worden gemeten :
1° bij het openen van de toestellen voor onderhouds- of herstellingswerkzaamheden;
2° bij het veranderen van exploitatieadres van de toestellen;
3° bij het veranderen van houder;
4° bij het buiten gebruik stellen van de toestellen.
Als de meting, vermeld in lid 1, aantoont dat de minerale olie van een toestel meer dan 0,005 gewichtsprocenten pcb's bevat, moet het toestel worden beschouwd als een pcb-houdend apparaat.
```

### flemish-vlarema-2012 p-e1df8943e73b0b02e10bede9 (context)

```text
Transformatoren waarvan de vloeistoffen meer dan 0,05 gewichtsprocenten pcb's bevatten, mogen onder de volgende voorwaarden worden gereinigd :
1° het doel van de reiniging van pcb-houdende apparaten bestaat erin het gehalte aan pcb's te verlagen tot minder dan 0,05 gewichtsprocenten en, zo mogelijk, tot maximaal 0,005 gewichtsprocenten;
2° de vervangende vloeistof, die geen pcb's bevat, houdt duidelijk minder risico's in;
3° de vervanging van de vloeistof brengt de latere verwijdering van de pcb's niet in gevaar.
Transformatoren waarvan de vloeistoffen tussen 0,05 en 0,005 gewichtsprocenten 'pcb's bevatten, mogen worden gereinigd onder de voorwaarden, vermeld in lid 1, 2° en 3°, met als einddoel het gehalte aan pcb's te verlagen tot maximaal 0,005 gewichtsprocenten.
```

## lk-aaf59c65-3da7-4d54-8bef-a58dee5325be

- inputSha256: `172fabe1756cb8770e67c576116ca5cf7a8571abf25767cf524b5b77c972333e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-aaf59c65-3da7-4d54-8bef-a58dee5325be",
 "kind": "obligation",
 "title": "Flemish VLAREMA art. 6.1.1.2 § 1 and § 7 with art. 6.1.1.1, 7° (versions from 23 July 2026 and 8 April 2024): an identification form accompanies every transport of waste, and the carrier, or the waste producer carrying its own waste with its own vehicles, may transport waste only with it; exceptions include the self-employed person or small business with fewer than ten employees, not a waste processor, taking its own waste to a waste collection point, and the producer of waste arising from maintenance services provided to third parties taking that waste to its own business premises or to a processing installation; the exceptions keep the duty to hand over business waste against a delivery receipt; since 1 January 2023 the form is digital, from an OVAM-approved system, and the producer that makes its own arrangements, the collector, dealer or broker keeps it for at least five years",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-bde5aea1c8e6ae8b253fd14c",
   "versionId": "1546449",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "§ 1. Een identificatieformulier is aanwezig tijdens het vervoer van alle afvalstoffen, met uitzondering van :"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-bde5aea1c8e6ae8b253fd14c",
   "versionId": "1546449",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "3° de zelfstandige of kleine ondernemer, die geen afvalstoffenverwerker is, met minder dan tien werknemers, die de afvalstoffen waarvan hij de producent is, naar inzamelpunten van afvalstoffen brengt;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-bde5aea1c8e6ae8b253fd14c",
   "versionId": "1546449",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "4° de afvalstoffenproducent van afvalstoffen die zijn ontstaan uit verleende onderhoudsdiensten bij derden, die de afvalstoffen naar zijn bedrijfsterrein of naar een verwerkingsinrichting brengt;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-bde5aea1c8e6ae8b253fd14c",
   "versionId": "1546449",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "De uitzondering op het gebruik van een identificatieformulier geldt met behoud van de verplichte afgifte van bedrijfsafvalstoffen tegen de ontvangst van een afgiftebewijs als vermeld in artikel 25 van het Materialendecreet."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-bde5aea1c8e6ae8b253fd14c",
   "versionId": "1546449",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "Vanaf 1 januari 2023 is het verplicht om een digitaal identificatieformulier te gebruiken, afgeleverd door een systeem dat door de OVAM werd goedgekeurd."
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-0228b9e3e01162c7381e1ca2",
   "versionId": "1499485",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "7° de vervoerder en de afvalstoffenproducent die met eigen transportmiddelen de eigen afvalstoffen vervoert, mogen afvalstoffen alleen vervoeren als er een identificatieformulier als vermeld in artikel 6.1.1.2, bijgevoegd is;"
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-53e772339e680deb170671f6",
   "versionId": "1546449",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "§ 7. De afvalstoffenproducent die zelf regelingen treft, de inzamelaar, afvalstoffenhandelaar of -makelaar bewaart het digitale, volledig ingevulde identificatieformulier gedurende een periode van minimaal vijf jaar."
  },
  {
   "id": "e8",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-bde5aea1c8e6ae8b253fd14c",
   "versionId": "1546449",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "1° de inzameling in één ophaalronde van huishoudelijke afvalstoffen, met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen of niet-gevaarlijke bedrijfsafvalstoffen;"
  }
 ],
 "actor": {
  "text": "The carrier of waste, and the waste producer that transports its own waste with its own vehicles.",
  "evidenceIds": [
   "e6"
  ]
 },
 "action": {
  "text": "Transports waste only with an identification form, digital since 1 January 2023, and keeps the completed form for at least five years where it makes its own arrangements.",
  "evidenceIds": [
   "e1",
   "e6",
   "e5",
   "e7"
  ]
 },
 "conditions": [
  {
   "text": "The exceptions keep the obligation to hand over business waste against a delivery receipt ('afgiftebewijs') under art. 25 of the Materials Decree.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "No identification form is needed, among others, for: collection rounds of household-type or non-hazardous business waste; a self-employed person or small business with fewer than ten employees, not a waste processor, taking its own waste to a waste collection point; a producer taking waste that arose from maintenance services provided to third parties to its own business premises or to a processing installation.",
   "evidenceIds": [
    "e8",
    "e2",
    "e3"
   ]
  }
 ],
 "timing": [
  {
   "text": "A digital identification form from an OVAM-approved system has been compulsory since 1 January 2023; the completed digital form is kept for at least five years.",
   "evidenceIds": [
    "e5",
    "e7"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Phase-2 follow-up of research batch P1-077 (rb-b40045c2fd9392c3225dc356), 9 December 2026, written from texts archived after the batch's first pass; see docs/legal-knowledge/research-results/p1-077.md.",
  "Source: flemish-vlarema-2012 (Codex Vlaanderen WetgevingDocument 1021756). Codex VolledigDocument fetched on 9 December 2026 shows art. 6.1.1.2 in its version from 23 July 2026 and art. 6.1.1.1 in its version from 8 April 2024 as current, with no future version of either, and the same text as the archived copy. A consolidation is not the Official Gazette: the Gazette texts were not read.",
  "Only § 1, the digital-form sentence and § 7 were claimed; the content of the form (§§ 2-3), signatures and copies (§§ 4-6), the other exceptions (§ 1, 2° and 5°-10°) and the other transport conditions of art. 6.1.1.1 (packing, separation of hazardous waste, registration of start and delivery by the carrier) were read but not claimed. Whether a construction site counts as 'maintenance services provided to third parties' is not settled by the text; new-build and demolition work may not be maintenance. Whether a contractor that transports its own waste must also be registered as a carrier was not examined. Art. 25 of the Materials Decree (delivery receipt) was not read here.",
  "Septic-tank sludge is special waste under VLAREMA art. 4.1.2, 29° (see lk-77ed87eb).",
  "For Flie: a work order that produces waste could hold the identification form number or the delivery receipt as an attachment for the office, as the company's own records; Flie must not issue identification forms or claim that an exception applies.",
  "Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### flemish-vlarema-2012 p-3dfc4130cb203197cba5e1a6 (context)

```text
§2. Bestaande ondergrondse drukloze pvc-buizen met een diameter als vermeld in paragraaf 1, eerste lid, voor de afvoer van regen- en afvalwater, aanbesteed door de overheid, die al in gebruik genomen zijn vóór 1 januari 2027, vallen niet onder het verbod, vermeld in paragraaf 1.
Ondergrondse drukloze pvc-buizen met een diameter als vermeld in paragraaf 1, eerste lid, voor de afvoer van regen- en afvalwater, uit bestaande voorraden, die aangekocht zijn voor de ingangsdatum van het verbod, vermeld in paragraaf 1, kunnen nog tot en met 31 december 2029 in gebruik worden genomen.
```

### flemish-vlarema-2012 p-bde5aea1c8e6ae8b253fd14c (cited)

```text
§ 1. Een identificatieformulier is aanwezig tijdens het vervoer van alle afvalstoffen, met uitzondering van :
1° de inzameling in één ophaalronde van huishoudelijke afvalstoffen, met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen of niet-gevaarlijke bedrijfsafvalstoffen;
2° de particulier die zijn afvalstoffen naar inzamelpunten van afvalstoffen brengt;
3° de zelfstandige of kleine ondernemer, die geen afvalstoffenverwerker is, met minder dan tien werknemers, die de afvalstoffen waarvan hij de producent is, naar inzamelpunten van afvalstoffen brengt;
4° de afvalstoffenproducent van afvalstoffen die zijn ontstaan uit verleende onderhoudsdiensten bij derden, die de afvalstoffen naar zijn bedrijfsterrein of naar een verwerkingsinrichting brengt;
5° de leverancier van goederen die in het kader van de terugnameplicht, van de aanvaardingsplicht of van vrijwillige terugname, ter gelegenheid van een levering van goederen, lege verpakkingen of afgedankte goederen naar zijn bedrijfsterrein of naar een inzamelpunt voor afgedankte goederen brengt;
6° de houder van afvalstoffen die in het kader van de terugnameplicht, de aanvaardingsplicht of een vrijwillige terugname de afvalstoffen terugbrengt naar zijn leverancier van soortgelijke goederen;
7° het kringloopcentrum of het hergebruikcentrum voor EEA dat de ingezamelde afgedankte EEA, die een visuele voorselectie op herbruikbaarheid hebben ondergaan, vervoert naar een hergebruikcentrum voor EEA, met het oog op de voorbereiding voor hergebruik;
8° de afvalstoffenproducenten die hun afvalstoffen via pijpleidingen vervoeren.
9° de inzamelaar, afvalstoffenhandelaar of -makelaar die niet-gevaarlijke afvalstoffen van een recyclagepark naar een inzamelpunt van afvalstoffen of naar een verwerkingsinrichting brengt;
10° de afvalstoffenproducent die in het kader van een collectieve regeling met andere bedrijven die gevestigd zijn op hetzelfde bedrijventerrein, de eigen bedrijfsafvalstoffen vervoert naar een inzamelpunt van afvalstoffen op het bedrijventerrein waar hij zelf gevestigd is, en dat alleen voor die bedrijven bedoeld is, waarbij tijdens het transport het terrein niet verlaten wordt of de kortste route genomen wordt. Het bedrijventerrein is officieel ruimtelijk bestemd als bedrijventerrein en bevindt zich niet in een zeehavengebied.
De uitzondering op het gebruik van een identificatieformulier geldt met behoud van de verplichte afgifte van bedrijfsafvalstoffen tegen de ontvangst van een afgiftebewijs als vermeld in artikel 25 van het Materialendecreet.
De OVAM stelt een model van identificatieformulier ter beschikking via haar website.
Het is mogelijk een digitaal identificatieformulier te gebruiken na voorafgaande goedkeuring door de OVAM. De gegevens op het identificatieformulier moeten altijd voorgelegd kunnen worden aan de toezichthouder. Vanaf 1 januari 2023 is het verplicht om een digitaal identificatieformulier te gebruiken, afgeleverd door een systeem dat door de OVAM werd goedgekeurd.
```

### flemish-vlarema-2012 p-829637951309e1486bd5123c (context)

```text
§ 2. Het identificatieformulier voor niet-gevaarlijke afvalstoffen bevat ten minste de volgende gegevens :
1° twee unieke volgnummers: een eerste start met een drielettercode die het systeem identificeert waarmee het identificatieformulier is aangemaakt, het tweede heeft de vorm van een Universally Unique Identifier. Minstens een van de twee voormelde volgnummers wordt gevisualiseerd op het identificatieformulier;
2° datum van vervoer;
3° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de afvalstoffenproducent en in geval van zeeschepen de naam van het schip en het adres van de ligplaats, of van de afvalstoffenverwerker die de afvalstoffen afvoert vanaf de eigen inrichting, en het adres van verzending van de afvalstoffen;
4° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de inzamelaar, afvalstoffenhandelaar of -makelaar, als dat van toepassing is;
5° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vervoerders;
6° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de verwerker, met vermelding van de aard van de verwerking (R- of D-code, vermeld in afdeling 4.2);
7° omschrijving, hoeveelheid in ton en de EURAL-codes van de afvalstoffen, vermeld in bijlage 2.1;
8° vanaf 1 januari 2023, de geo-locatie van de start van het transport en de geo-locatie van de afgifte van de afvalstoffen door de inzamelaar, afvalstoffenhandelaar of -makelaar of de afvalstoffenproducent die zelf regelingen treft voor zijn afvalstoffen
Het identificatieformulier voor gevaarlijke afvalstoffen bevat ten minste de volgende gegevens :
1° twee unieke volgnummers: een eerste start met een drielettercode die het systeem identificeert waarmee het identificatieformulier is aangemaakt, het tweede heeft de vorm van een Universally Unique Identifier. Minstens een van de twee voormelde volgnummers wordt gevisualiseerd op het identificatieformulier;
2° datum van vervoer;
3° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de afvalstoffenproducent en in geval van zeeschepen de naam van het schip en het adres van de ligplaats, of van de afvalstoffenverwerker die de afvalstoffen afvoert vanaf de eigen inrichting, en het adres van verzending van de afvalstoffen;
4° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de inzamelaar, afvalstoffenhandelaar of -makelaar, als dat van toepassing is;
5° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vervoerders;
6° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de verwerker, met vermelding van de aard van de verwerking (R- of D-code, vermeld in afdeling 4.2) en de gebruikte techniek van de verwerking;
7° omschrijving, hoeveelheid in ton, chemische samenstelling en de EURAL-codes van de afvalstoffen, vermeld bijlage 2.1;
8° fysische eigenschappen van de afvalstoffen;
9° type en aantal verpakkingen;
10° speciale instructies voor het transport, indien van toepassing;
```

### flemish-vlarema-2012 p-924f69bc071cf068795c0e01 (context)

```text
g) maximum drie stukken metaal met een oppervlakte van meer dan 0,25 m2 of met een lengte van meer dan 1 m;
h) maximum drie stukken recycleerbaar textielafval met een oppervlakte van meer dan 0,25 m2;
i) maximum drie stukken puin met een oppervlakte van meer dan 0,5 m2;
j) maximum zestig liter puinafval;
k) maximum één pakket transparante of witte kunststoffolie van meer dan 30 liter;
l) maximum drie stukken EPS en recycleerbare harde kunststoffen met een oppervlakte van meer dan 0,5 m2;
m) maximum vijftig stukken PMD;
n) nul afvalbanden;
o) nul stukken gevaarlijk afval, AEEA, kga, asbestcement en asbesthoudende en asbestverdachte afvalstoffen;
p) Nul stukken niet-teerhoudend asfaltpuin, funderingsmaterialen die niet conform de bepalingen van het eenheidsreglement gerecycleerde granulaten kunnen verwerkt worden met een korrelgrootte boven 60 mm;
q) Nul stukken cellenbeton met een korrelgrootte boven 60 mm;
r) Nul stukken gipskartonplaten, gipsblokken met een oppervlakte van meer dan 0,5 m²;
De inzamelaar, afvalstoffenhandelaar of -makelaar is tot 1 januari 2023 vrij om zelf te kiezen of hij al dan niet overgaat tot nasortering om de hoeveelheden, vermeld in het eerste lid, punt 1°, te halen, alsook welke middelen hij daarvoor gebruikt.
De inzamelaar, afvalstoffenhandelaar of -makelaar is vrij om te bepalen of gesloten zakken worden geopend en of de inhoud daarvan wordt nagesorteerd. Ondoorzichtige zakken met een inhoud van meer dan 60 liter tellen mee voor de hoeveelheden, vermeld in het eerste lid, punt 1°. Ondoorzichtige zakken met een inhoud tot en met 60 liter tellen niet mee voor de hoeveelheden, vermeld in het eerste lid, punt 1°, en moeten niet geopend worden.
De inzamelaar, afvalstoffenhandelaar of -makelaar is vanaf 1 januari 2023 vrij om zelf te kiezen of hij al dan niet overgaat tot nasortering om de hoeveelheden, vermeld in het eerste lid, punt 2°, te halen, alsook welke middelen hij daarvoor gebruikt. De inzamelaar, afvalstoffenhandelaar of -makelaar is vrij om te bepalen of gesloten zakken worden geopend en of de inhoud daarvan wordt nagesorteerd. De hoeveelheden, vermeld in het eerste lid, punt 2°, moeten evenwel gehaald worden en zijn van toepassing op al het afval dat zich in zakken bevindt.
Zowel voor als na 1 januari 2023 gelden de volgende bepalingen:
1° sterk vervuild papier en karton en sterk vervuilde kunststoffen worden als niet-recycleerbaar beschouwd en mogen nog in het restafval aanwezig zijn dat naar verbranding wordt afgevoerd of verbrand wordt;
2° het verkleinen van stukken afval, voorafgaand aan een proces van nasortering, is alleen toegestaan indien dit gevolgd wordt door het gebruik van een geautomatiseerde sorteerlijn die erop gericht is de fracties vermeld in het eerste lid, punt 1° en punt 2° uitgebreid na te sorteren. Het verkleinen voorafgaand aan het gebruik van de sorteerlijn is enkel toegestaan als dat de effectiviteit van het sorteerproces aantoonbaar ten goede komt en ervoor zorgt dat er bij de nasortering meer recycleerbaar of gevaarlijk afval uitgehaald wordt. In ieder geval moet de verkleining voorafgaand aan de sorteerlijn beperkt worden tot stukken afval die zonder verkleining niet door een sorteerlijn verwerkt kunnen worden. De allergrootste stukken afval en gevaarlijk afval moeten voorafgaand aan het verkleinen nog maximaal door een kraan of handmatig worden uitgesorteerd. Het is verboden om te verkleinen alleen om de bepalingen rond stukgrootte makkelijker te behalen. Als er nog verkleind wordt na het sorteerproces, moet een controle van de hoeveelheden, vermeld in het eerste lid, punt 1° en punt 2°, nog mogelijk zijn voorafgaand aan dat verkleiningsproces en gelden de voorschriften omtrent de hoeveelheden ook voorafgaand aan dat verkleiningsproces;
3° als er een nasortering gebeurt, gelden de voorschriften over de hoeveelheden, vermeld in het eerste lid, punt 1° en 2°, op het bedrijfsrestafval dat de laatste stap van het sorteerproces heeft ondergaan alvorens het afval naar verbranding wordt afgevoerd. Degene die een nasortering verricht, kan duidelijk aantonen hoe het sorteerproces in elkaar zit, wat de laatste stap is en welk afval op de site al alle stappen heeft ondergaan. Als dat niet kan, gelden de voorschriften over de hoeveelheden, vermeld in het eerste lid, punt 1° en 2°, op al het afval dat aanwezig is op de site;
4° het sorteer(zeef)residu van bedrijfsrestafval wordt als brandbare afvalstof beschouwd en mag dus conform artikel 4.5.1 niet gestort worden, ook niet na verdere verwerking. Dit materiaal komt niet in aanmerking voor de afwijkingen, vermeld in artikel 4.5.1, tweede lid, ook niet na verdere verwerking.
```

### flemish-vlarema-2012 p-0228b9e3e01162c7381e1ca2 (cited)

```text
De volgende algemene vervoersvoorwaarden zijn van toepassing op elk vervoer van afvalstoffen, inclusief op het laden en lossen van die afvalstoffen :
1° de afvalstoffen moeten degelijk zijn verpakt;
2° de vervoerders en de afvalstoffenproducenten die met eigen transportmiddelen de eigen afvalstoffen vervoeren, moeten de verschillende soorten afvalstoffen die gescheiden worden aangeboden, van elkaar gescheiden houden en moeten de gevaarlijke afvalstoffen gescheiden houden van de niet-gevaarlijke afvalstoffen;
3° het is verboden afvalstoffen te verdunnen als vermeld in artikel 4.4.2;
4° de vervoersmiddelen en de recipiënten moeten technisch geschikt zijn voor de afvalstoffen die worden vervoerd, en moeten over de nodige keuringsattesten en certificaten beschikken. Ze moeten in goede staat van werking worden gehouden;
5° de vervoersmiddelen en de recipiënten moeten in- en uitwendig worden gereinigd om vermenging van verschillende soorten afvalstoffen te vermijden;
6° bij calamiteiten moeten onmiddellijk efficiënte maatregelen worden genomen om hinder en schade voor mens en milieu zo veel mogelijk te beperken. Daarvoor zijn de nodige kennis, richtlijnen en middelen beschikbaar. De afvalstoffen mogen in geen geval rechtstreeks naar het grondwater, de openbare riolering of het oppervlaktewater worden afgevoerd. Ze moeten worden verzameld en verwerkt overeenkomstig de aard van de afvalstoffen;
7° de vervoerder en de afvalstoffenproducent die met eigen transportmiddelen de eigen afvalstoffen vervoert, mogen afvalstoffen alleen vervoeren als er een identificatieformulier als vermeld in artikel 6.1.1.2, bijgevoegd is;
8° de vervoerder moet de start van het vervoer en de afgifte van de afvalstoffen registreren in het digitale identificatieformulier.
Punt 4°, 5° en 6° zijn niet van toepassing op de actoren, vermeld in artikel 6.1.1.2, § 1, 2° tot en met 8°.
```

### flemish-vlarema-2012 p-cebc472d79ad4a24750f688d (context)

```text
Verschillende inzamelaars, afvalstoffenhandelaars of -makelaars kunnen samenwerken om een afvalstof in te zamelen en naar een vergunde verwerker af te voeren. In dat geval wordt contractueel vastgelegd hoe de verplichtingen waaraan de inzamelaar, afvalstoffenhandelaar of -makelaar onderhevig is in het kader van hoofdstuk 6 en 7 van dit besluit verdeeld worden over de verschillende betrokken inzamelaars, afvalstoffenhandelaars of -makelaars. Hierbij worden tenminste de volgende verantwoordelijkheden contractueel verdeeld en vastgelegd:
1° wie staat in voor de opmaak van het identificatieformulier, zoals vermeld in artikel 6.1.1.2 §2 derde lid;
2° wie staat in voor de melding in MATIS, zoals vermeld in onderafdeling 7.3.4
3° wie staat in voor het bijhouden van het afvalstoffenregister, zoals vermeld in artikel 7.2.1.2;
4° wie staat in voor het treffen van de regelingen met de verwerker van de afvalstoffen bij uitvoer buiten het Vlaamse gewest
Als niet aan al de voorwaarden, vermeld in het eerste lid, is voldaan, zijn alle actoren betrokken in de samenwerking elk afzonderlijk verantwoordelijk voor alle verplichtingen, vermeld in dit artikel.
De betrokken inzamelaars, afvalstoffenhandelaars of -makelaars bewaren de overeenkomst minstens tot vijf jaar na de einddatum van het contract
```

### flemish-vlarema-2012 p-c7f18f3eb38ae45e394bd261 (context)

```text
§ 6. Op de plaats van bestemming wordt het identificatieformulier door de verwerker gedateerd en voor ontvangst ondertekend. Hij ontvangt binnen 24 uur na de ondertekening een kopie van het volledig ingevulde en ondertekende identificatieformulier en bewaart die kopie gedurende een periode van minimaal vijf jaar.
```

### flemish-vlarema-2012 p-53e772339e680deb170671f6 (cited)

```text
§ 7. De afvalstoffenproducent die zelf regelingen treft, de inzamelaar, afvalstoffenhandelaar of -makelaar bewaart het digitale, volledig ingevulde identificatieformulier gedurende een periode van minimaal vijf jaar.
```

### flemish-vlarema-2012 p-8c4d49dc9b4d69836b47340a (context)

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

## lk-b76b1c8d-60b7-418f-aefc-9e0d4aae2cc6

- inputSha256: `30d1d8c442cb1a841f0abc3df5bc777f0b084a91ac39d0199b07742489e2683a`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b76b1c8d-60b7-418f-aefc-9e0d4aae2cc6",
 "kind": "obligation",
 "title": "VLAREMA art. 4.3.3/1 §§ 1-2 (version from 1 July 2024): the contractor of construction, demolition, dismantling and renovation works ensures that the art. 4.3.2 fractions arise separately on site and are collected and removed separately; for demolition works that need a demolition follow-up plan, and for permitted new-build of more than 1000 m3 non-residential or 5000 m3 mainly residential volume (single-family houses excluded), it draws up a waste management and demolition plan that must exist before the works start and be shown on first request",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-e2d8c99ffe8b535794f66dd6",
   "versionId": "1499354",
   "versionStart": "2024-07-01",
   "versionEnd": "",
   "quote": "§1. De opdrachtnemer van de bouw-, sloop-, ontmantelings- en renovatiewerken neemt de nodige maatregelen om ervoor te zorgen dat de fracties bouw- en sloopafval, vermeld in artikel 4.3.2, bij het bouwen, slopen, ontmantelen of renoveren op de werf als een afzonderlijke fractie vrijkomen en is verantwoordelijk voor de correcte gescheiden inzameling en afvoer van de afvalstoffen op de bouw- en sloopwerf volgens de bepalingen van onderafdeling 5.2.16."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-63d32bc8301177d22b5707f8",
   "versionId": "1499354",
   "versionStart": "2024-07-01",
   "versionEnd": "",
   "quote": "§2. Voor sloop-, ontmantelings- of renovatiewerken onder het toepassingsgebied van artikel 4.3.3, §1 en bij nieuwbouwwerken bij gebouwen waarvoor een omgevingsvergunning vereist is en waarvan het totale bouwvolume groter is dan 1000 m³ voor alle niet-residentiële gebouwen waarop de vergunning betrekking heeft, of groter dan 5000 m³ voor alle in hoofdzaak residentiële gebouwen, met uitzondering van eengezinswoningen, waarop de vergunning betrekking heeft stelt de opdrachtnemer van de bouw-, sloop-, ontmantelings- of renovatiewerken een afvalbeheer- en sloopplan op. Dit afvalbeheerplan moet beschikbaar zijn voor de start van de bouw-, sloop-, ontmantelings- of renovatiewerken."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-63d32bc8301177d22b5707f8",
   "versionId": "1499354",
   "versionStart": "2024-07-01",
   "versionEnd": "",
   "quote": "1° de voorafgaande afvoer van de afvalfracties die geen bouw- en sloopafval zijn;\n2° de fracties die gescheiden moeten worden ingezameld, conform artikel 4.3.2, en bestemd zijn voor hergebruik en materiaalrecyclage;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-63d32bc8301177d22b5707f8",
   "versionId": "1499354",
   "versionStart": "2024-07-01",
   "versionEnd": "",
   "quote": "3° voor sloopwerken onder het toepassingsgebied van artikel 4.3.3, §1 houdt het afvalbeheer- en sloopplan rekening met het conform verklaard sloopopvolgingsplan en geeft het bijkomend minstens:\na) een beschrijving van de randvoorwaarden bij slopen en ontmantelen waaronder technische uitvoeringsbeperkingen en hinder- en veiligheidsaspecten. Dit gebeurt door een gemotiveerde verklaring van de veiligheidscoördinator dat de respectievelijke fracties niet gescheiden kunnen vrijkomen en kunnen ingezameld worden omwille van veiligheid, stabiliteit of gevaar voor werknemers;\nb) een beschrijving van de gebruikte sloopmethode en -technieken en daaruit volgend de bepaling van de mogelijke implicaties op de kwaliteit van de ingezamelde fracties;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-63d32bc8301177d22b5707f8",
   "versionId": "1499354",
   "versionStart": "2024-07-01",
   "versionEnd": "",
   "quote": "4° de organisatie van de gescheiden inzameling op de werf van de verschillende afvalfracties;\n5° een overzicht van de verschillende inzamelrecipiënten voor afvalstoffen met aanduiding van welke stoffen dit wel en niet zal bevatten in functie van de afvoer naar daartoe vergunde inrichtingen;\n6° de organisatie van de afvoer van de afvalstoffen in functie van het vrijkomen van de verschillende fracties tijdens de bouw-, sloop-, ontmantelings- of renovatiewerken."
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-63d32bc8301177d22b5707f8",
   "versionId": "1499354",
   "versionStart": "2024-07-01",
   "versionEnd": "",
   "quote": "Het afvalbeheerplan moet op eerste verzoek ter beschikking gesteld worden van de toezichthouder, de sloopbeheerorganisatie, de deskundige die het controlebezoek uitvoert in kader van de sloopopvolging en de OVAM.\nDe minister kan de bepalingen omtrent het afvalbeheer- en sloopplan, vermeld in het eerste lid, verder uitwerken. De OVAM kan een template van een afvalbeheer- en sloopplan ter beschikking stellen op zijn website."
  }
 ],
 "actor": {
  "text": "The contractor (opdrachtnemer) of the construction, demolition, dismantling or renovation works.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Organises separate arising, collection and removal of the construction and demolition fractions on site and, within the scope of § 2, draws up a waste management and demolition plan.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "The plan is required for demolition, dismantling or renovation works within art. 4.3.3 § 1 and for new-build works on buildings needing an environmental permit with a total building volume above 1000 m3 (all non-residential buildings of the permit) or above 5000 m3 (mainly residential buildings, single-family houses excluded).",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "The plan covers at least prior removal of waste that is not construction and demolition waste and the fractions to be collected separately for reuse and recycling.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "For demolition under art. 4.3.3 § 1 it follows the approved demolition follow-up plan and adds the demolition boundary conditions, through a reasoned statement of the safety coordinator where fractions cannot be separated, and the demolition method and its effect on fraction quality.",
   "evidenceIds": [
    "e4"
   ]
  },
  {
   "text": "It also covers the organisation of separate collection on site, an overview of containers with what they may and may not hold, and the planning of removals as fractions arise.",
   "evidenceIds": [
    "e5"
   ]
  },
  {
   "text": "It is made available on first request to the supervisor, the demolition management organisation, the expert doing the control visit and OVAM; the minister may detail it and OVAM may publish a template.",
   "evidenceIds": [
    "e6"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "The plan must be available before the construction, demolition, dismantling or renovation works start.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Volume thresholds for new build: more than 1000 m3 non-residential, more than 5000 m3 mainly residential (single-family houses excluded).",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "limitations": [
  "Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 4.3.3/1 is shown in its version 'vanaf 2024-07-01'; § 1 (p-e2d8c99ffe8b535794f66dd6) lies outside the batch and was cited as context. Whether a ministerial elaboration or an OVAM template exists was not checked.",
  "For Flie: a site in Flanders could hold the plan as a document with its date before the start date and list the containers named in it; Flie must not compute building volumes or decide whether the plan is required.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarema-2012 p-e363d2582060e0b9ff7941b4 (context)

```text
Ten minste de volgende huishoudelijke afvalstoffen moeten gescheiden worden aangeboden en verder afzonderlijk worden gehouden bij de ophaling of inzameling :
1° klein gevaarlijk afval van huishoudelijke oorsprong;
2° glazen flessen en bokalen;
3° papier- en kartonafval;
4° grofvuil;
5° bioafval;
6° textielafval;
7° afgedankte elektrische en elektronische apparatuur;
8° afvalbanden;
9° puin;
10° asbestcementhoudende afvalstoffen;
11° pmd-afval;
12° afgedankte matrassen;
13° recycleerbare harde kunststoffen;
14° gebruikte dierlijke en plantaardige vetten en oliën.
Ten minste de volgende huishoudelijke afvalstoffen moeten gescheiden worden aangeboden en verder afzonderlijk worden gehouden bij de ophaling of inzameling, of, indien aantoonbaar niet mogelijk, naderhand uitgesorteerd worden :
1° houtafval;
2° metaalafval.
```

### flemish-vlarema-2012 p-e2d8c99ffe8b535794f66dd6 (cited)

```text
§1. De opdrachtnemer van de bouw-, sloop-, ontmantelings- en renovatiewerken neemt de nodige maatregelen om ervoor te zorgen dat de fracties bouw- en sloopafval, vermeld in artikel 4.3.2, bij het bouwen, slopen, ontmantelen of renoveren op de werf als een afzonderlijke fractie vrijkomen en is verantwoordelijk voor de correcte gescheiden inzameling en afvoer van de afvalstoffen op de bouw- en sloopwerf volgens de bepalingen van onderafdeling 5.2.16.
```

### flemish-vlarema-2012 p-63d32bc8301177d22b5707f8 (context)

```text
§2. Voor sloop-, ontmantelings- of renovatiewerken onder het toepassingsgebied van artikel 4.3.3, §1 en bij nieuwbouwwerken bij gebouwen waarvoor een omgevingsvergunning vereist is en waarvan het totale bouwvolume groter is dan 1000 m³ voor alle niet-residentiële gebouwen waarop de vergunning betrekking heeft, of groter dan 5000 m³ voor alle in hoofdzaak residentiële gebouwen, met uitzondering van eengezinswoningen, waarop de vergunning betrekking heeft stelt de opdrachtnemer van de bouw-, sloop-, ontmantelings- of renovatiewerken een afvalbeheer- en sloopplan op. Dit afvalbeheerplan moet beschikbaar zijn voor de start van de bouw-, sloop-, ontmantelings- of renovatiewerken.
Dit afvalbeheer- en sloopplan bevat minstens bepalingen omtrent:
1° de voorafgaande afvoer van de afvalfracties die geen bouw- en sloopafval zijn;
2° de fracties die gescheiden moeten worden ingezameld, conform artikel 4.3.2, en bestemd zijn voor hergebruik en materiaalrecyclage;
3° voor sloopwerken onder het toepassingsgebied van artikel 4.3.3, §1 houdt het afvalbeheer- en sloopplan rekening met het conform verklaard sloopopvolgingsplan en geeft het bijkomend minstens:
a) een beschrijving van de randvoorwaarden bij slopen en ontmantelen waaronder technische uitvoeringsbeperkingen en hinder- en veiligheidsaspecten. Dit gebeurt door een gemotiveerde verklaring van de veiligheidscoördinator dat de respectievelijke fracties niet gescheiden kunnen vrijkomen en kunnen ingezameld worden omwille van veiligheid, stabiliteit of gevaar voor werknemers;
b) een beschrijving van de gebruikte sloopmethode en -technieken en daaruit volgend de bepaling van de mogelijke implicaties op de kwaliteit van de ingezamelde fracties;
4° de organisatie van de gescheiden inzameling op de werf van de verschillende afvalfracties;
5° een overzicht van de verschillende inzamelrecipiënten voor afvalstoffen met aanduiding van welke stoffen dit wel en niet zal bevatten in functie van de afvoer naar daartoe vergunde inrichtingen;
6° de organisatie van de afvoer van de afvalstoffen in functie van het vrijkomen van de verschillende fracties tijdens de bouw-, sloop-, ontmantelings- of renovatiewerken.
Het afvalbeheerplan moet op eerste verzoek ter beschikking gesteld worden van de toezichthouder, de sloopbeheerorganisatie, de deskundige die het controlebezoek uitvoert in kader van de sloopopvolging en de OVAM.
De minister kan de bepalingen omtrent het afvalbeheer- en sloopplan, vermeld in het eerste lid, verder uitwerken. De OVAM kan een template van een afvalbeheer- en sloopplan ter beschikking stellen op zijn website.
```

### flemish-vlarema-2012 p-34cd0b34f2846e73073c99e2 (context)

```text
§1. In dit artikel wordt verstaan onder sloopmateriaal: materiaal dat afkomstig is van sloop-, ontmantelings- of renovatiewerken.
Voor de puinfractie van sloopmateriaal afkomstig van de activiteiten, vermeld in artikel 4.3.3, paragraaf 1, die gescheiden ingezameld is in uitvoering van een conform verklaard sloopopvolgingsplan en afgevoerd wordt naar een inrichting voor de productie van gerecycleerde granulaten onder het eenheidsreglement, wordt voorafgaandelijk aan de afvoer, een verwerkingstoelating afgegeven door een erkende sloopbeheerorganisatie, tenzij anders is bepaald in de conformverklaring van het sloopopvolgingsplan. Deze verwerkingstoelating attesteert de selectieve inzameling van de puinfractie van het sloopmateriaal..
Voor alle ander sloopmateriaal, dat selectief is ingezameld in uitvoering van een goedgekeurd sloopopvolgingsplan, kan een erkende sloopbeheerorganisatie eveneens een verwerkingstoelating afleveren voorafgaandelijk aan de afvoer. Deze verwerkingstoelating attesteert de selectieve inzameling van het sloopmateriaal
```

## lk-b965a777-3469-46a7-a1e6-2bf116960c10

- inputSha256: `bd3e8bcfdf5560b947ed8039e6aed9034f89a5cb84127cd0219a3dbe7a395e29`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b965a777-3469-46a7-a1e6-2bf116960c10",
 "kind": "obligation",
 "title": "VLAREMA art. 5.2.4.2 §§ 1/1-3 (version from 8 April 2024): the holder of a passenger car or light commercial vehicle (M1, N1) must discard it, among others, if it does not carry a valid registration or a valid inspection (where one is required), or its owner cannot show them within a month, if the last periodic inspection expired more than two years ago, or after a technical total loss; it must hand it in to a take-back point or a recognised depollution centre with its papers within one month or two years depending on the case",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-dbc115d6bdc95b7aee7c4c32",
   "versionId": "1499361",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "§1/1. De houder moet zich ontdoen van een voertuig :"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-dbc115d6bdc95b7aee7c4c32",
   "versionId": "1499361",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "1° als het niet is voorzien van de volgende boorddocumenten of als de eigenaar van het voertuig die niet binnen een maand kan voorleggen :\na) een geldige inschrijving;\nb) een geldige keuring, tenzij het voertuig er niet over moet beschikken conform het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-dbc115d6bdc95b7aee7c4c32",
   "versionId": "1499361",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "2° als de geldigheidsduur van de laatste reglementaire keuring, uitgereikt door een instelling van de technische keuring van een lidstaat van de Europese Unie, meer dan twee jaar verstreken is;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-dbc115d6bdc95b7aee7c4c32",
   "versionId": "1499361",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "4° als het een technisch totaalverlies betreft of het voertuig de volgende schade heeft:"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-dbc115d6bdc95b7aee7c4c32",
   "versionId": "1499361",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "3° voertuigen die het voorwerp uitmaken van een gerechtelijk onderzoek, een inbeslagname of een aansprakelijkheidsonderzoek in het kader van een ongeval en waarvan het onderzoek nog loopt of die nog niet vrijgegeven zijn;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-5ec773b0b7caac6e1107dcca",
   "versionId": "1499361",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "§ 2. Alle afgedankte voertuigen moeten worden ingeleverd bij een punt van inontvangstname, aangewezen door de voertuigproducenten, of bij een erkend centrum voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen."
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-5ec773b0b7caac6e1107dcca",
   "versionId": "1499361",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "Bij de afgedankte voertuigen zijn bij inlevering de boorddocumenten aanwezig, namelijk het inschrijvingsbewijs en het keuringsbewijs, tenzij paragraaf 1, 1°, van toepassing is."
  },
  {
   "id": "e8",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-06df79b2f6e813d17dac967f",
   "versionId": "1499361",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "§ 3. De termijnen waarbinnen de afgedankte voertuigen moeten worden ingeleverd bij een erkend centrum voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen, bedragen :"
  },
  {
   "id": "e9",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-06df79b2f6e813d17dac967f",
   "versionId": "1499361",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "1° één maand vanaf het verstrijken van de termijn waarbinnen de ontbrekende documenten, vermeld in paragraaf 1, eerste lid, 1° moeten worden voorgelegd;\n2° twee jaar vanaf het verlopen van de geldigheidsdatum van de geldige keuring, uitgereikt door een instelling van de technische keuring van een EU-lidstaat, tenzij men alsnog over een geldige keuring beschikt;\n3° twee jaar vanaf de datum waarop het voertuig voor de eerste keer gekeurd had moeten zijn als het in gebruik was gebleven, tenzij men alsnog over een geldige keuring beschikt;\n4° een maand nadat het voertuig een technisch totaal verlies werd tenzij binnen een maand de rehabilitatieprocedure is opgestart."
  },
  {
   "id": "e10",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-9b9d4d2c74ca966eba96fb16",
   "versionId": "1546414",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "7° voertuig : voertuigen die onder categorie M1 of N1 vallen, vermeld in Verordening (EU) 2018/858 van het Europees Parlement en de Raad van 30 mei 2018 betreffende de goedkeuring van en het markttoezicht op motorvoertuigen en aanhangwagens daarvan en systemen, onderdelen en technische eenheden die voor dergelijke voertuigen zijn bestemd, tot wijziging van Verordeningen (EG) nr. 715/2007 en (EG) nr. 595/2009 en tot intrekking van Richtlijn 2007/46/EG, alsmede driewielige motorvoertuigen als vermeld in Verordening (EU) 168/2013 van het Europees Parlement en de Raad van 15 januari 2013 betreffende de goedkeuring van en het markttoezicht op twee- of driewielige voertuigen en vierwielers, met uitzondering van driewielers"
  }
 ],
 "actor": {
  "text": "The holder of a vehicle of category M1 or N1 or of a three-wheel motor vehicle (tricycles, \"driewielers\", are excepted), such as a company with cars and vans.",
  "evidenceIds": [
   "e1",
   "e10"
  ]
 },
 "action": {
  "text": "Must discard the vehicle in the listed cases and hand it in to a take-back point designated by producers or a recognised depollution, dismantling and destruction centre.",
  "evidenceIds": [
   "e1",
   "e6"
  ]
 },
 "conditions": [
  {
   "text": "Cases include: the vehicle does not carry a valid registration or a valid inspection (unless it need not have one under the royal decree of 15 March 1968), or its owner cannot show them within a month; the last periodic inspection expired more than two years ago; a technical total loss or listed damage.",
   "evidenceIds": [
    "e2",
    "e3",
    "e4"
   ]
  },
  {
   "text": "Registration and inspection certificates accompany the vehicle when handed in, unless they were missing.",
   "evidenceIds": [
    "e7"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The duty does not apply, among others, to vehicles under judicial investigation, seizure or accident liability investigation not yet released (other exceptions: registered oldtimers, carefully stored collector vehicles, teaching and cross vehicles).",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "timing": [
  {
   "text": "Hand-in periods: one month after the period to show missing papers; two years after expiry of the valid inspection; two years after the date of the first due inspection; one month after a technical total loss unless a rehabilitation procedure started within that month.",
   "evidenceIds": [
    "e8",
    "e9"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 5.2.4.2 is shown in its version 'vanaf 2024-04-08' and the vehicle definition (art. 1.2.1 § 3, 7°) in its version from 23 July 2026. Later amendments were not verified.",
  "Point 1° reads 'not provided with the on-board documents or the owner cannot show them within a month'; § 3, 1° then counts one month from the end of the period for showing the missing documents. How the two alternatives combine was not settled.",
  "Trucks (N2, N3) and construction machines are outside the M1/N1 definition used here.",
  "For Flie: the vehicle register (E3) could warn the office when a vehicle's inspection date recorded by the office is long past; Flie does not decide that a vehicle is waste.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarema-2012 p-3bda9289aa04fe10a78989d8 (context)

```text
Met behoud van de toepassing van de bepalingen, van titel II van het VLAREM, bijzondere milieuvoorwaarden zoals vermeld in artikel 72 van het decreet betreffende de omgevingsvergunning die in de verleende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit ter zake kunnen worden opgelegd, moet elke inzamelplaats van medisch afval buiten de instelling voor geneeskunde, buiten de geneeskundige praktijk en buiten de inrichting vergund voor de definitieve verwerking van medisch afval voldoen aan de bepalingen, vermeld in artikel 5.2.3.11.
Medisch afval dat in daartoe vergunde externe opslaglokalen wordt opgeslagen, moet daar ten laatste vijf werkdagen na ophaling bij de producent worden opgehaald, tenzij anders bepaald in de omgevingsvergunning.
Medisch afval dat in het vervoersmiddel wordt opgeslagen in afwachting van verdere verwerking, moet ten laatste 72 u. na ophaling bij de producent worden verwerkt.
Medisch afval afkomstig van geneeskundige praktijken en dat alleen bestaat uit naalden en scherpe voorwerpen moet binnen 14 kalenderdagen na ophaling bij de producent afgevoerd worden naar de verwerkingsinrichting.
```

### flemish-vlarema-2012 p-dbc115d6bdc95b7aee7c4c32 (cited)

```text
§1. De houder ontdoet zich van een voertuig of heeft het voornemen zich ervan te ontdoen, onder meer:
1° als het gedemonteerd wordt voor hergebruik van onderdelen of daarvoor bestemd is;
2° als het niet meer als voertuig gebruikt wordt of bestemd is voor een ander gebruik dan het gebruik als voertuig.
§1/1. De houder moet zich ontdoen van een voertuig :
1° als het niet is voorzien van de volgende boorddocumenten of als de eigenaar van het voertuig die niet binnen een maand kan voorleggen :
a) een geldige inschrijving;
b) een geldige keuring, tenzij het voertuig er niet over moet beschikken conform het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;
2° als de geldigheidsduur van de laatste reglementaire keuring, uitgereikt door een instelling van de technische keuring van een lidstaat van de Europese Unie, meer dan twee jaar verstreken is;
3° vanaf twee jaar na de datum waarop het voertuig voor de eerste keer gekeurd had moeten zijn als het in gebruik was gebleven;
4° als het een technisch totaalverlies betreft of het voertuig de volgende schade heeft:
a) de veiligheidskooi van het voertuig is vervormd;
b) het voertuig is in verschillende stukken uiteengevallen;
c) de voor-, midden- of achterkant van het voertuig is vernield door brand;
d) het voertuig heeft waterschade waarbij het waterniveau in het voertuig het zitvlak van de zetels heeft bereikt.
Die verplichting geldt evenwel niet voor :
1° oldtimers ingeschreven in het repertorium van de motorvoertuigen en de aanhangwagens die voldoen aan de keuringsplicht voor oldtimers of voertuigen met historische waarde ouder dan 30 jaar die zich alleen bij uitzondering op de openbare weg bevinden en die voldoen aan de keuringsplicht voor oldtimers;
2° voertuigen die als verzamelobject met duidelijke zorg, minstens overkapt en voorzien van een lekbak onder potentieel lekkende mechanische onderdelen bewaard worden;;
3° voertuigen die het voorwerp uitmaken van een gerechtelijk onderzoek, een inbeslagname of een aansprakelijkheidsonderzoek in het kader van een ongeval en waarvan het onderzoek nog loopt of die nog niet vrijgegeven zijn;
4° voertuigen die gebruikt worden voor didactische doeleinden;
5° voertuigen die gebruikt worden voor cross op voorwaarde dat ze voldoen aan de volgende vereisten :
```

### flemish-vlarema-2012 p-d7d585393023cc67dd9b3f34 (context)

```text
a) ze zijn voorzien van de nodige verstevigingen (rolkooi of verstevigingsbalken);
b) het glas is gedemonteerd;
c) de binnenbekleding in het voertuig is verwijderd, met uitzondering van de bekleding van de bestuurderszetel.
De voertuigen, vermeld in het tweede lid, die zich in een zodanige staat bevinden dat er kans is op het lekken van vloeistoffen, worden bewaard op een vloeistofdichte vloer die is aangesloten op een lekdicht afwateringssysteem dat voorzien is van een koolwaterstofafscheider en slibvangput of overkapt en voorzien van een lekbak onder potentieel lekkende mechanische onderdelen.
```

### flemish-vlarema-2012 p-5ec773b0b7caac6e1107dcca (cited)

```text
§ 2. Alle afgedankte voertuigen moeten worden ingeleverd bij een punt van inontvangstname, aangewezen door de voertuigproducenten, of bij een erkend centrum voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen.
De punten van inontvangstname leveren de aanvaarde afgedankte voertuigen in bij een erkend centrum voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen.
Bij de afgedankte voertuigen zijn bij inlevering de boorddocumenten aanwezig, namelijk het inschrijvingsbewijs en het keuringsbewijs, tenzij paragraaf 1, 1°, van toepassing is.
```

### flemish-vlarema-2012 p-06df79b2f6e813d17dac967f (context)

```text
§ 3. De termijnen waarbinnen de afgedankte voertuigen moeten worden ingeleverd bij een erkend centrum voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen, bedragen :
1° één maand vanaf het verstrijken van de termijn waarbinnen de ontbrekende documenten, vermeld in paragraaf 1, eerste lid, 1° moeten worden voorgelegd;
2° twee jaar vanaf het verlopen van de geldigheidsdatum van de geldige keuring, uitgereikt door een instelling van de technische keuring van een EU-lidstaat, tenzij men alsnog over een geldige keuring beschikt;
3° twee jaar vanaf de datum waarop het voertuig voor de eerste keer gekeurd had moeten zijn als het in gebruik was gebleven, tenzij men alsnog over een geldige keuring beschikt;
4° een maand nadat het voertuig een technisch totaal verlies werd tenzij binnen een maand de rehabilitatieprocedure is opgestart.
```

### flemish-vlarema-2012 p-855d0b822fb1935f64ff627a (context)

```text
§ 4. Met het oog op de nakoming van die verplichtingen vermeldt het register, vermeld in onderafdeling 7.2.1, ook het chassisnummer van de aan- en afgevoerde afgedankte voertuigen.
```

### flemish-vlarema-2012 p-1e5fa9937a4ce347a11bc178 (context)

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

### flemish-vlarema-2012 p-9b9d4d2c74ca966eba96fb16 (cited)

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

### flemish-vlarema-2012 p-ee962683c649d99c82bd30bc (context)

```text
8° hergebruikcentrum voor EEA : een rechtspersoon of natuurlijke persoon die gebruikte EEA beroepsmatig opslaat, sorteert en scheidt in potentieel herbruikbare EEA en niet-herbruikbare afgedankte EEA, en die potentieel herbruikbare EEA voorbereidt voor hergebruik;
9° huishoudelijke afgedankte EEA: afgedankte EEA die afkomstig is van particuliere huishoudens en afgedankte EEA die afkomstig is van commerciële, industriële, institutionele en andere bronnen en die volgens de aard en hoeveelheid met die van particuliere huishoudens vergelijkbaar is. Afval van EEA die waarschijnlijk zowel door particuliere huishoudens als door andere gebruikers dan particuliere huishoudens wordt gebruikt, wordt in elk geval als huishoudelijk afgedankte EEA beschouwd;
10° in de handel brengen van EEA: het voor het eerst beroepsmatig op de markt brengen van een product op het grondgebied;
11° medisch hulpmiddel: een medisch hulpmiddel of hulpstuk als vermeld in het koninklijk besluit van 18 maart 1999 betreffende medische hulpmiddelen, dat EEA is;
12° medisch hulpmiddel voor in-vitrodiagnostiek: een hulpmiddel of hulpstuk voor in-vitrodiagnostiek als vermeld in het koninklijk besluit van 14 november 2001 betreffende medische hulpmiddelen voor in-vitrodiagnostiek, dat EEA is;
13° niet voor de weg bestemde mobiele machine: een machine met een interne krachtbron, waarvan de werking ofwel mobiliteit vereist, ofwel permanente of semipermanente beweging tussen een reeks vaste werklocaties tijdens het werk;
14° op de markt brengen van EEA: het in het kader van een commerciële activiteit, al dan niet tegen betaling, verstrekken van een product met het oog op distributie, consumptie of gebruik;
15° percentage van nuttige toepassing en voorbereiding voor hergebruik en recyclage: dat cijfer wordt berekend voor elke categorie overeenkomstig artikel 3.4.4.2 door het gewicht van de afgedankte EEA dat de inrichting voor nuttige toepassing of voorbereiding voor hergebruik en recyclage binnenkomt, na passende verwerking overeenkomstig artikel 5.2.5.3, te delen door het gewicht van alle gescheiden ingezamelde AEEA voor elke categorie, uitgedrukt als percentage;
16° producent van EEA: elke natuurlijke persoon of rechtspersoon die ongeacht de gebruikte verkooptechniek, met inbegrip van verkoop op afstand overeenkomstig de bepalingen van artikel I.8, 15° van het Wetboek van economisch recht:
a) is gevestigd op het grondgebied en een product vervaardigt onder zijn eigen naam of merk, of laat een product ontwerpen of vervaardigen dat hij onder zijn naam of merk op het grondgebied verhandelt;
b) is gevestigd op het grondgebied en een product wederverkoopt dat door andere leveranciers is geproduceerd onder zijn eigen naam of merk. Daarbij wordt de wederverkoper niet als producent van het product aangemerkt als het merkteken van de producent, vermeld in punt a), op het product zichtbaar is;
c) is gevestigd op het grondgebied en beroepsmatig een product op de markt brengt;
d) is gevestigd buiten het grondgebied en een product via verkoop op afstand, in de zin van artikel I.8, 15° van het Wetboek van economisch recht, rechtstreeks of door gebruik van een online marktplaats, aan particuliere huishoudens of aan andere gebruikers dan particuliere huishoudens op het grondgebied verkoopt.
Diegene die uitsluitend voorziet in financiering op grond van of in het kader van een financieringsovereenkomst, en die de voor- en nadelen verbonden aan de eigendom niet draagt, wordt niet als producent van het product aangemerkt, tenzij hij ook optreedt als producent als vermeld in punt a) tot en met d);
17° professionele afgedankte EEA: alle afgedankte EEA die niet als huishoudelijk afgedankte EEA aangemerkt kunnen worden.
```

## lk-c3fd8239-c8e4-43b1-b5d5-3de19b071c29

- inputSha256: `8cfcc8355d775a3802ef58a47197e5fff6c6c80f57bd789ec499bf8fc13e998a`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-c3fd8239-c8e4-43b1-b5d5-3de19b071c29",
 "kind": "exception",
 "title": "VLAREMA art. 4.3.2 § 4 (version from 1 August 2024 to 31 December 2026) with art. 6.1.1.4, 1°/2 (version from 23 July 2026): a waste producer may put paper and cardboard, wood, metal, hard plastics and films in one container if they are dry and non-hazardous, the mixing does not hinder later sorting and recycling, the container holds no other waste, no construction and demolition waste and no residual waste, a contract with the collector names the fractions, and the container goes to a permitted sorting installation; if it holds other fractions it is treated as residual waste",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-e1406dde12a32d3cbca01427",
   "versionId": "1512905",
   "versionStart": "2024-08-01",
   "versionEnd": "2026-12-31",
   "quote": "§4. In afwijking van de eerste paragraaf mag de afvalstoffenproducent papier- en kartonafval, houtafval, metaalafval, harde kunststoffen en folies samenvoegen in dezelfde recipiënt onder de volgende cumulatieve voorwaarden:"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-e1406dde12a32d3cbca01427",
   "versionId": "1512905",
   "versionStart": "2024-08-01",
   "versionEnd": "2026-12-31",
   "quote": "1° het zijn droge, niet-gevaarlijke afvalfracties, waarbij de samenvoeging van de fracties het achteraf uitsorteren en de recyclage van de afzonderlijke afvalfracties niet verhindert of laagwaardiger maakt dan dat het geval zou zijn als de inzameling volledig gescheiden gebeurt;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-e1406dde12a32d3cbca01427",
   "versionId": "1512905",
   "versionStart": "2024-08-01",
   "versionEnd": "2026-12-31",
   "quote": "2° de recipiënt bevat geen andere afvalstoffen, geen bouw- en sloopafval en geen bedrijfsrestafval;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-e1406dde12a32d3cbca01427",
   "versionId": "1512905",
   "versionStart": "2024-08-01",
   "versionEnd": "2026-12-31",
   "quote": "3° als er een beroep gedaan wordt op een inzamelaar, handelaar of makelaar van afvalstoffen, sluit de afvalstoffenproducent daarmee een contract, waarin de samengevoegde fracties worden gespecificeerd, en waarin wordt vermeld dat de recipiënt geen andere afvalstoffen en geen bedrijfsrestafval mag bevatten;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-e1406dde12a32d3cbca01427",
   "versionId": "1512905",
   "versionStart": "2024-08-01",
   "versionEnd": "2026-12-31",
   "quote": "4° de recipiënt wordt overgebracht naar een vergunde sorteerinrichting waar de fracties volledig worden uitgesorteerd."
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-8c4d49dc9b4d69836b47340a",
   "versionId": "1546450",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "Als de recipiënt andere fracties blijkt te bevatten dan vermeld in voorgaande zin, dan moet de inhoud van de recipiënt behandeld worden als bedrijfsrestafval;"
  }
 ],
 "actor": {
  "text": "The producer of business waste and, where used, its collector, dealer or broker.",
  "evidenceIds": [
   "e1",
   "e4"
  ]
 },
 "action": {
  "text": "May collect paper and cardboard, wood, metal, hard plastics and films together in one container instead of separately.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "The fractions are dry and non-hazardous, and combining them does not prevent or downgrade later sorting and recycling compared with fully separate collection.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "The container holds no other waste, no construction and demolition waste and no business residual waste.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "Where a collector, dealer or broker is used, a contract specifies the combined fractions and states that the container may hold no other waste and no residual waste.",
   "evidenceIds": [
    "e4"
   ]
  },
  {
   "text": "The container is taken to a permitted sorting installation where the fractions are fully sorted out.",
   "evidenceIds": [
    "e5"
   ]
  },
  {
   "text": "If the container turns out to hold other fractions, its content must be treated as business residual waste.",
   "evidenceIds": [
    "e6"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 4.3.2 is shown in its version from 1 August 2024 to 31 December 2026 and art. 6.1.1.4 (p-8c4d49dc9b4d69836b47340a) in its version from 23 July 2026; the 1 January 2027 version of art. 4.3.2 (Codex ID 1512906) was not compared for § 4.",
  "This joint collection excludes construction and demolition waste; joint collection of construction and demolition fractions has its own conditions in art. 4.3.2 § 5 (lk-d746e7e0-b03e-4b82-9678-7737b85b8ef0). Whether yard offcuts of a contractor count as construction and demolition waste depends on the definition in art. 1.2.1 § 2, 11°/1 (see the definitions proposition in this batch).",
  "For Flie: at most an office reminder or a field on the site's waste record, kept as the company's own unvalidated record; never a block on workers, and Flie must not decide that the rule applies or is met.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarema-2012 p-397b8a52f13e63208f099906 (context)

```text
§3. In afwijking van de eerste paragraaf kan de afvalstoffenproducent:
1° keukenafval, etensresten en onverpakt levensmiddelenafval samenvoegen in dezelfde inzamelrecipiënt;
2° keukenafval, etensresten, onverpakt levensmiddelenafval en levensmiddelenafval in zijn primaire verpakking samenvoegen in dezelfde inzamelrecipiënt, onder de volgende cumulatieve voorwaarden:
a) de inzamelrecipiënt wordt overgebracht naar een vergunde sorteerinrichting waar de verpakkingen en andere verontreinigingen gescheiden worden van keukenafval, etensresten en levensmiddelenafval;
b) de afvalstoffenproducent heeft een contract gesloten met een inzamelaar, afvalstoffenhandelaar of -makelaar, waarin de samengevoegde fracties en hun verdere behandeling worden gespecificeerd.
```

### flemish-vlarema-2012 p-e1406dde12a32d3cbca01427 (cited)

```text
§4. In afwijking van de eerste paragraaf mag de afvalstoffenproducent papier- en kartonafval, houtafval, metaalafval, harde kunststoffen en folies samenvoegen in dezelfde recipiënt onder de volgende cumulatieve voorwaarden:
1° het zijn droge, niet-gevaarlijke afvalfracties, waarbij de samenvoeging van de fracties het achteraf uitsorteren en de recyclage van de afzonderlijke afvalfracties niet verhindert of laagwaardiger maakt dan dat het geval zou zijn als de inzameling volledig gescheiden gebeurt;
2° de recipiënt bevat geen andere afvalstoffen, geen bouw- en sloopafval en geen bedrijfsrestafval;
3° als er een beroep gedaan wordt op een inzamelaar, handelaar of makelaar van afvalstoffen, sluit de afvalstoffenproducent daarmee een contract, waarin de samengevoegde fracties worden gespecificeerd, en waarin wordt vermeld dat de recipiënt geen andere afvalstoffen en geen bedrijfsrestafval mag bevatten;
4° de recipiënt wordt overgebracht naar een vergunde sorteerinrichting waar de fracties volledig worden uitgesorteerd.
```

### flemish-vlarema-2012 p-3e2de0c4f4ada9c52ea3ef6d (context)

```text
§5. In afwijking van de verplichting, vermeld in de eerste paragraaf, mag de afvalstoffenproducent in dezelfde recipiënt verschillende fracties bouw- en sloopafval samenvoegen, onder de volgende cumulatieve voorwaarden:
1° het gaat om afval van bouw-, sloop- of renovatiewerken dat voldoet aan de definitie van bouw- en sloopafval volgens artikel 1.2.1, §2, 11°/1 en waarbij aan een van de volgende voorwaarden is voldaan:
a) de aaneengesloten beschikbare ruimte voor het plaatsen en beladen van de inzamelrecipiënten bedraagt maximaal 40 m²;
b) of de totale hoeveelheid gemengd bouw- en sloopafval die gedurende de uitvoering van de werf vrijkomt, is kleiner dan 40 m³;
c) of er is een gemotiveerde verklaring van de veiligheidscoördinator die stelt dat de respectievelijke fracties niet gescheiden vrijkomen omwille van veiligheid, stabiliteit of technische uitvoeringsbeperkingen of gevaar voor werknemers;
2° het bouw- en sloopafval is rechtstreeks afkomstig van een actieve werf;
3° het zijn droge, niet-gevaarlijke afvalfracties. Asbesthoudende of asbestverdachte materialen, verontreinigde fracties bouw- en sloopafval en funderingsmaterialen die niet onder het eenheidsreglement voor gerecycleerde granulaten kunnen verwerkt worden, zijn uitgesloten van deze gemengde inzameling;
4° het bouw- en sloopafval wordt beheerd zoals bepaald in onderafdeling 5.2.16.
```

### flemish-vlarema-2012 p-53e772339e680deb170671f6 (context)

```text
§ 7. De afvalstoffenproducent die zelf regelingen treft, de inzamelaar, afvalstoffenhandelaar of -makelaar bewaart het digitale, volledig ingevulde identificatieformulier gedurende een periode van minimaal vijf jaar.
```

### flemish-vlarema-2012 p-8c4d49dc9b4d69836b47340a (cited)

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

### flemish-vlarema-2012 p-42d024095c1cc18de079bb61 (context)

```text
De inzamelaar, afvalstoffenhandelaar of -makelaar die afvalstoffen inzamelt of handelt of makelt in afvalstoffen die vanuit of binnen het Vlaamse Gewest worden getransporteerd, moet beschikken over een registratie als inzamelaar, afvalstoffenhandelaar of -makelaar. Als de inzamelaar, afvalstoffenhandelaar of -makelaar zelf afvalstoffen vervoert, moet hij ook beschikken over een registratie als vervoerder van afvalstoffen.
De OVAM stelt een register van geregistreerde inzamelaars, afvalstoffenhandelaars of -makelaars en een register van geschorste registraties van inzamelaars, afvalstoffenhandelaars of -makelaars ter beschikking via haar website.
De afvalstoffenproducent die zelf regelingen treft voor de afvalstoffen waarvan hij de afvalstoffenproducent is, en de actoren, vermeld in artikel 6.1.1.2, § 1, eerste lid, 5°, 6° en 7°, zijn uitgesloten van de registratieplicht als inzamelaar, afvalstoffenhandelaar of -makelaar.
Gemeenten en verenigingen van gemeenten die huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen inzamelen, zijn van rechtswege geregistreerd als inzamelaar, afvalstoffenhandelaar of -makelaar.
De kennisgever, vermeld in verordening (EU) 2024/1157, wordt beschouwd als geregistreerd inzamelaar, afvalstoffenhandelaar of -makelaar voor de transporten die gevat zijn door een goedgekeurde kennisgeving. De kennisgever wordt niet opgenomen in het register, vermeld in het tweede lid, tenzij hij een registratie als inzamelaar, afvalstoffenhandelaar of -makelaar heeft bekomen volgens de procedure, vermeld in artikel 6.1.3.2 en 6.1.3.3.
De OVAM is van rechtswege geregistreerd als inzamelaar, afvalstoffenhandelaar of -makelaar voor het inzamelen, handelen en makelen van afvalstoffen die afkomstig zijn van ambtshalve verwijderingen en ambtshalve saneringen die in opdracht van de OVAM worden uitgevoerd binnen het kader van haar decretale opdracht. De OVAM wordt niet opgenomen in het register, vermeld in het tweede lid.
```

## lk-d3c085a7-7bce-4447-9dbb-5dcfdb553b4a

- inputSha256: `0b1300e3507771ebd25cc5c2c3879a2ff25e97ae2c8b689753df11f2f69dc488`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d3c085a7-7bce-4447-9dbb-5dcfdb553b4a",
 "kind": "obligation",
 "title": "VLAREMA arts. 7.4.1 and 7.4.2 § 3 (version from 8 April 2024): each year OVAM selects, with reasons, Flemish users of raw materials and the raw materials on which they must report, publishing the list by 31 December of the previous year; a selected user reports annual totals of the selected raw materials from its incoming materials register, separately per kind, composition, application and origin (region within Belgium, country abroad)",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-6f2745806ab892939550296f",
   "versionId": "1499517",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "De OVAM maakt jaarlijks een gemotiveerde selectie van Vlaamse grondstoffengebruikers en de grondstoffen waarover zij moeten rapporteren om gegevens te verzamelen over het gebruik van grondstoffen in het Vlaamse Gewest."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-6f2745806ab892939550296f",
   "versionId": "1499517",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "De OVAM publiceert de lijst van de selectie, vermeld in het eerste lid op haar website uiterlijk op 31 december van het jaar dat voorafgaat aan het jaar waarin de rapporteringsplicht van toepassing is."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-5403c3c383402548ca17e92f",
   "versionId": "1499518",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "§ 3. De verslaggeving heeft betrekking op alle gebruikte grondstoffen die zijn opgenomen in de selectie, vermeld in artikel 7.4.1, eerste lid. De verslaggeving bevat de jaartotalen uit het inkomende materialenregister, vermeld in artikel 7.2.2.3. Voor grondstoffen die in aard, samenstelling, toepassingswijze of plaats van herkomst (binnen België het gewest, buiten België het land) verschillen, moeten afzonderlijke totalen worden ingevuld."
  }
 ],
 "actor": {
  "text": "A Flemish user of raw materials selected by OVAM (for example a contractor using recycled aggregates, if selected).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Reports annual totals of the selected raw materials it used, from its incoming materials register.",
  "evidenceIds": [
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "Separate totals for raw materials differing in nature, composition, application or place of origin (region within Belgium, country outside Belgium).",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "OVAM publishes the selection by 31 December of the year before the reporting year.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); arts. 7.4.1 and 7.4.2 are shown in their versions 'vanaf 2024-04-08'. The reporting deadline and §§ 1-2 of art. 7.4.2 and the incoming materials register (art. 7.2.2.3) were not in the batch and were not read.",
  "Whether any construction company is on a current selection list was not checked.",
  "For Flie: only relevant if the company is selected; the office would report itself.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarema-2012 p-d93daa0c4bf857fa2cfc7614 (context)

```text
De exploitanten van een vergunde inrichting voor het verwerken van afvalstoffen melden driemaandelijks aan de OVAM gegevens over de door hen geproduceerde grondstoffen. Ze kunnen de uitvoering van de meldingen delegeren aan een derde partij, maar ze blijven zelf verantwoordelijk voor de tijdige uitvoering van alle meldingen.
Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van de geproduceerde grondstoffen die afgevoerd werden in een hierboven gespecificeerd kwartaal moeten uiterlijk gebeuren op de laatste dag van de tweede maand volgend op dat kwartaal.
```

### flemish-vlarema-2012 p-6f2745806ab892939550296f (cited)

```text
De OVAM maakt jaarlijks een gemotiveerde selectie van Vlaamse grondstoffengebruikers en de grondstoffen waarover zij moeten rapporteren om gegevens te verzamelen over het gebruik van grondstoffen in het Vlaamse Gewest.
De OVAM publiceert de lijst van de selectie, vermeld in het eerste lid op haar website uiterlijk op 31 december van het jaar dat voorafgaat aan het jaar waarin de rapporteringsplicht van toepassing is.
De OVAM publiceert samen met de lijst op haar webstek de verantwoording voor de samenstelling ervan op haar website.
```

### flemish-vlarema-2012 p-e53cf68652d7eda14f2fa185 (context)

```text
§ 1. De grondstoffengebruikers die zijn opgenomen in de selectie, vermeld in artikel 7.4.1, eerste lid, brengen respectievelijk verslag uit over de in het vorige kalenderjaar gebruikte grondstoffen.
```

### flemish-vlarema-2012 p-96e3b58a39e6992add97dfdc (context)

```text
§ 2. ...
```

### flemish-vlarema-2012 p-5403c3c383402548ca17e92f (cited)

```text
§ 3. De verslaggeving heeft betrekking op alle gebruikte grondstoffen die zijn opgenomen in de selectie, vermeld in artikel 7.4.1, eerste lid. De verslaggeving bevat de jaartotalen uit het inkomende materialenregister, vermeld in artikel 7.2.2.3. Voor grondstoffen die in aard, samenstelling, toepassingswijze of plaats van herkomst (binnen België het gewest, buiten België het land) verschillen, moeten afzonderlijke totalen worden ingevuld.
```

### flemish-vlarema-2012 p-e42516633121e0b495aeed72 (context)

```text
...
```

## lk-d7722b9f-c50b-47f0-97e2-b80917eff0e7

- inputSha256: `6fc1225ee4fd2a08423c4d13fcd7960dcf8769ac5940d45e835eb032471c6a1e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d7722b9f-c50b-47f0-97e2-b80917eff0e7",
 "kind": "obligation",
 "title": "VLAREMA arts. 2.3.2.2 (version from 27 August 2021) and 5.3.3.2 (version from 1 June 2012): recycled granulates used as raw material must meet the OVAM 'eenheidsreglement' for recycled granulates (a unit regulation approved by the minister and published by extract in the Belgian Official Gazette, governing inspection conditions and procedure); sorting facilities whose sorted rubble is crushed into recycled granulates need a quality assurance system under it; by way of derogation from art. 5.3.1.2, recycled granulates are taken directly and without intermediate storage to the place of use, unless the eenheidsreglement conditions are met",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-cb60c95e5abeff45faf323d6",
   "versionId": "1431592",
   "versionStart": "2021-08-27",
   "versionEnd": "",
   "quote": "De OVAM stelt een globaal beheersysteem voor gerecycleerde granulaten vast. Dat beheersysteem bevat minstens een door de minister goed te keuren eenheidsreglement dat de voorwaarden en de procedure voor de keuring van gerecycleerde granulaten regelt."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-cb60c95e5abeff45faf323d6",
   "versionId": "1431592",
   "versionStart": "2021-08-27",
   "versionEnd": "",
   "quote": "De gerecycleerde granulaten die als grondstof worden ingezet, moeten voldoen aan de bepalingen van het eenheidsreglement. Het eenheidsreglement voor gerecycleerde granulaten wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad.\nSorteerinrichtingen waarvan het uitgesorteerde puin na verdere bewerking bij een breker wordt afgezet als gerecycleerd granulaat, beschikken over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement gerecycleerde granulaten."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-3be10d6cb087cf87e7b1fed6",
   "versionId": "1191454",
   "versionStart": "2012-06-01",
   "versionEnd": "",
   "quote": "In afwijking van artikel 5.3.1.2, tweede lid, worden gerecycleerde granulaten rechtstreeks en zonder tussenopslag afgevoerd naar de aanwendingslocatie, tenzij voldaan wordt aan de voorwaarden, vermeld in het eenheidsreglement."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-bf9cab783203a8a1c3a3760d",
   "versionId": "1191448",
   "versionStart": "2012-06-01",
   "versionEnd": "",
   "quote": "Als de gebruiksvoorwaarden, vermeld in deze afdeling, niet worden gerespecteerd of als de grondstoffen niet worden gebruikt voor de in de grondstofverklaring opgenomen toepassing, worden de betreffende materialen beschouwd als afvalstoffen.\nDe grondstoffen blijven ook tijdens het transport en gedurende de tussentijdse opslag met het oog op het effectieve gebruik grondstoffen."
  }
 ],
 "actor": {
  "text": "Users and suppliers of recycled granulates used as a raw material (for example in road and site works), and sorting facilities whose rubble is crushed into granulates.",
  "evidenceIds": [
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Use only recycled granulates that meet the eenheidsreglement and take them directly, without intermediate storage, to the place of use unless the eenheidsreglement conditions for storage are met.",
  "evidenceIds": [
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "The eenheidsreglement is part of an OVAM management system for recycled granulates, approved by the minister, and governs the conditions and procedure for inspecting recycled granulates.",
   "evidenceIds": [
    "e1"
   ]
  },
  {
   "text": "Art. 5.3.3.2 derogates from the general rule of art. 5.3.1.2, second paragraph, that raw materials keep their status during transport and intermediate storage with a view to use.",
   "evidenceIds": [
    "e3",
    "e4"
   ]
  },
  {
   "text": "Under art. 5.3.1.2, first paragraph, materials whose use conditions are not respected count as waste.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Intermediate storage is possible where the conditions of the eenheidsreglement are met.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 2.3.2.2 is shown in a single version (Codex version 1431592, from 27 August 2021, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified. Art. 5.3.3.2 is shown in its version from 1 June 2012 (Codex version 1191454) and art. 5.3.1.2 in its version from 1 June 2012 (1191448).",
  "The eenheidsreglement itself (conditions, certificates, storage rules) is not in the archive and was not read; it should be archived before any rule is built.",
  "Reading that a breach of the direct-transport rule makes the granulates waste rests on art. 5.3.1.2, first paragraph, and was not confirmed by guidance.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarema-2012 p-397fcea7b8eb8407d5ad6512 (context)

```text
...
```

### flemish-vlarema-2012 p-cb60c95e5abeff45faf323d6 (cited)

```text
De OVAM stelt een globaal beheersysteem voor gerecycleerde granulaten vast. Dat beheersysteem bevat minstens een door de minister goed te keuren eenheidsreglement dat de voorwaarden en de procedure voor de keuring van gerecycleerde granulaten regelt.
De gerecycleerde granulaten die als grondstof worden ingezet, moeten voldoen aan de bepalingen van het eenheidsreglement. Het eenheidsreglement voor gerecycleerde granulaten wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad.
Sorteerinrichtingen waarvan het uitgesorteerde puin na verdere bewerking bij een breker wordt afgezet als gerecycleerd granulaat, beschikken over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement gerecycleerde granulaten.
De parameterlijsten uit de bijlagen, vermeld in artikel 2.3.2.1, kunnen beperkt worden tot een lijst als vermeld in het eenheidsreglement.
```

### flemish-vlarema-2012 p-8e9abdd94105131f1b6a6333 (context)

```text
De materialen, vermeld in bijlage 2.2, afdeling 1, kunnen worden beschouwd als grondstoffen, bestemd voor gebruik als meststof of bodemverbeterend middel, als de voorwaarden van samenstelling, namelijk de maximale gehalten aan verontreinigende stoffen, vervuld zijn. De samenstellingsvoorwaarden voor grondstoffen die 2% of meer dan 2% droge stof bevatten, zijn vermeld in bijlage 2.3.1.A. De samenstellingsvoorwaarden voor grondstoffen die minder dan 2% droge stof bevatten, zijn vermeld in bijlage 2.3.1.B.
```

### flemish-vlarema-2012 p-a535ec9ef7e867cac7f7e7b5 (context)

```text
In het kader van een driejarig teeltplan mag om de drie jaar het drievoud gebruikt worden van de dosis, berekend op basis van de samenstelling en de gebruiksvoorwaarden, vermeld in bijlage 2.3.1.C.
```

### flemish-vlarema-2012 p-3be10d6cb087cf87e7b1fed6 (cited)

```text
In afwijking van artikel 5.3.1.2, tweede lid, worden gerecycleerde granulaten rechtstreeks en zonder tussenopslag afgevoerd naar de aanwendingslocatie, tenzij voldaan wordt aan de voorwaarden, vermeld in het eenheidsreglement.
```

### flemish-vlarema-2012 p-51e8e7a33a2704ef807559d7 (context)

```text
Puin, verkregen bij selectieve bouw- en sloopactiviteiten door particulieren zonder tussenkomst van een bedrijf of aannemer, kan alleen als grondstof in toepassingen van minder dan 100 ton worden gebruikt. Artikel 2.2.3. is in dat geval niet van toepassing.
```

### flemish-vlarema-2012 p-7f66c9b54f33c8add2a385aa (context)

```text
Deze afdeling bevat de voorwaarden die moeten zijn vervuld bij het gebruik van grondstoffen.
```

### flemish-vlarema-2012 p-bf9cab783203a8a1c3a3760d (cited)

```text
Als de gebruiksvoorwaarden, vermeld in deze afdeling, niet worden gerespecteerd of als de grondstoffen niet worden gebruikt voor de in de grondstofverklaring opgenomen toepassing, worden de betreffende materialen beschouwd als afvalstoffen.
De grondstoffen blijven ook tijdens het transport en gedurende de tussentijdse opslag met het oog op het effectieve gebruik grondstoffen.
```

## lk-d7fe85bd-4e6c-4d37-9f57-1466290f3714

- inputSha256: `1c00e0a411e8ec68c1a026e60decdf9aba53641ca3353b51192f7ff1e8baf74e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d7fe85bd-4e6c-4d37-9f57-1466290f3714",
 "kind": "obligation",
 "title": "Fluvius low-pressure gas connection guide (version 20-05-19, operator rule, not law): where Fluvius allowed the meter box away from the building line, the customer or its contractor digs the trench on the private site (0.40 m wide, 1.0 m deep, perpendicular to the building line), backfills it with clean sand after Fluvius lays the pipe, gives its contractor a safety file where risks exist, and finishes the preparatory works before the agreed execution term or warns Fluvius",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46",
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "fluvius-gas-connection-guide-low-pressure-2019",
   "sourceSha256": "240aa24b47c09e164047be18ac6a7c1c55b307d4ac298f58f8a41317514ec8e4",
   "passageId": "p-4cb44dabb46e55883051b817",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Indien de meterkast niet aan de rooilijn kon geplaatst worden en daarvoor in overleg met"
  },
  {
   "id": "e2",
   "sourceId": "fluvius-gas-connection-guide-low-pressure-2019",
   "sourceSha256": "240aa24b47c09e164047be18ac6a7c1c55b307d4ac298f58f8a41317514ec8e4",
   "passageId": "p-4cb44dabb46e55883051b817",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Fluvius een afwijking werd toegestaan, dan voer jij of een door jou aangestelde aannemer"
  },
  {
   "id": "e3",
   "sourceId": "fluvius-gas-connection-guide-low-pressure-2019",
   "sourceSha256": "240aa24b47c09e164047be18ac6a7c1c55b307d4ac298f58f8a41317514ec8e4",
   "passageId": "p-4cb44dabb46e55883051b817",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de graafwerken op jouw terrein uit."
  },
  {
   "id": "e4",
   "sourceId": "fluvius-gas-connection-guide-low-pressure-2019",
   "sourceSha256": "240aa24b47c09e164047be18ac6a7c1c55b307d4ac298f58f8a41317514ec8e4",
   "passageId": "p-4cb44dabb46e55883051b817",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Zorg voor een sleuf met breedte van 0,40 m en een diepte van 1,0 m. De sleuf moet"
  },
  {
   "id": "e5",
   "sourceId": "fluvius-gas-connection-guide-low-pressure-2019",
   "sourceSha256": "240aa24b47c09e164047be18ac6a7c1c55b307d4ac298f58f8a41317514ec8e4",
   "passageId": "p-4cb44dabb46e55883051b817",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "gezien vanaf de positie van de meterkast haaks op de rooilijn gegraven worden."
  },
  {
   "id": "e6",
   "sourceId": "fluvius-gas-connection-guide-low-pressure-2019",
   "sourceSha256": "240aa24b47c09e164047be18ac6a7c1c55b307d4ac298f58f8a41317514ec8e4",
   "passageId": "p-4cb44dabb46e55883051b817",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "sleuf achteraf door jou of een door jou aangestelde aannemer aangevuld te worden"
  },
  {
   "id": "e7",
   "sourceId": "fluvius-gas-connection-guide-low-pressure-2019",
   "sourceSha256": "240aa24b47c09e164047be18ac6a7c1c55b307d4ac298f58f8a41317514ec8e4",
   "passageId": "p-4cb44dabb46e55883051b817",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "met zuiver zand."
  },
  {
   "id": "e8",
   "sourceId": "fluvius-gas-connection-guide-low-pressure-2019",
   "sourceSha256": "240aa24b47c09e164047be18ac6a7c1c55b307d4ac298f58f8a41317514ec8e4",
   "passageId": "p-4cb44dabb46e55883051b817",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "bezorg hem dan een veiligheidsdossier indien bij het uitvoeren van deze werken er"
  },
  {
   "id": "e9",
   "sourceId": "fluvius-gas-connection-guide-low-pressure-2019",
   "sourceSha256": "240aa24b47c09e164047be18ac6a7c1c55b307d4ac298f58f8a41317514ec8e4",
   "passageId": "p-4cb44dabb46e55883051b817",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "potentiële risico's aanwezig zijn. Hou rekening met de wetgeving tijdelijke of"
  },
  {
   "id": "e10",
   "sourceId": "fluvius-gas-connection-guide-low-pressure-2019",
   "sourceSha256": "240aa24b47c09e164047be18ac6a7c1c55b307d4ac298f58f8a41317514ec8e4",
   "passageId": "p-4cb44dabb46e55883051b817",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "aangevraagd, dient er een kunststof wachtbuis (minimum diameter 50 mm; diepte"
  },
  {
   "id": "e11",
   "sourceId": "fluvius-gas-connection-guide-low-pressure-2019",
   "sourceSha256": "240aa24b47c09e164047be18ac6a7c1c55b307d4ac298f58f8a41317514ec8e4",
   "passageId": "p-4cb44dabb46e55883051b817",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "0,60 m onder het maaiveld) met trekkabel geplaatst te worden tussen de meterkast"
  },
  {
   "id": "e12",
   "sourceId": "fluvius-gas-connection-guide-low-pressure-2019",
   "sourceSha256": "240aa24b47c09e164047be18ac6a7c1c55b307d4ac298f58f8a41317514ec8e4",
   "passageId": "p-b2c499537049dcf1d921dd83",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "galvanische scheiding dient op minimum 1 meter en maximum 1,5 meter afstand"
  },
  {
   "id": "e13",
   "sourceId": "fluvius-gas-connection-guide-low-pressure-2019",
   "sourceSha256": "240aa24b47c09e164047be18ac6a7c1c55b307d4ac298f58f8a41317514ec8e4",
   "passageId": "p-b2c499537049dcf1d921dd83",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "vóór het einde van de afgesproken uitvoeringstermijn. Raken de voor-"
  },
  {
   "id": "e14",
   "sourceId": "fluvius-gas-connection-guide-low-pressure-2019",
   "sourceSha256": "240aa24b47c09e164047be18ac6a7c1c55b307d4ac298f58f8a41317514ec8e4",
   "passageId": "p-b2c499537049dcf1d921dd83",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "hoogte, zodat we een nieuwe uitvoeringstermijn kunnen voorzien."
  },
  {
   "id": "e15",
   "sourceId": "fluvius-gas-connection-guide-low-pressure-2019",
   "sourceSha256": "240aa24b47c09e164047be18ac6a7c1c55b307d4ac298f58f8a41317514ec8e4",
   "passageId": "p-4cb44dabb46e55883051b817",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "obstakels voor jouw gedeelte van de werken."
  }
 ],
 "actor": {
  "text": "The customer, or a contractor the customer appoints, for ground works on the customer's own site.",
  "evidenceIds": [
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Dig the trench in which Fluvius lays the supply pipe, check that it will be free of obstacles from existing pits, sewers and third-party pipes, and backfill it with clean sand after the pipe is placed.",
  "evidenceIds": [
   "e4",
   "e5",
   "e6",
   "e7",
   "e15"
  ]
 },
 "conditions": [
  {
   "text": "Only where the meter box could not be placed at the building line and Fluvius allowed a deviation.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  },
  {
   "text": "Where the customer has the digging done by an appointed contractor and the works carry potential risks, the customer gives that contractor a safety file and takes into account the legislation on temporary or mobile construction sites.",
   "evidenceIds": [
    "e8",
    "e9"
   ]
  },
  {
   "text": "Where pulse outputs for energy monitoring were requested, a plastic duct with draw cable is laid between the meter box and the box for galvanic separation.",
   "evidenceIds": [
    "e10",
    "e11"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "The preparatory works are finished before the end of the agreed execution term; if they will not be ready in time, the customer informs Fluvius so that a new term can be set.",
   "evidenceIds": [
    "e13",
    "e14"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Trench 0.40 m wide and 1.0 m deep, dug perpendicular to the building line from the meter-box position.",
   "evidenceIds": [
    "e4",
    "e5"
   ]
  },
  {
   "text": "Duct for pulse outputs: at least 50 mm diameter, 0.60 m below ground level; galvanic-separation box at least 1 m and at most 1.5 m from the meter box.",
   "evidenceIds": [
    "e10",
    "e11",
    "e12"
   ]
  }
 ],
 "limitations": [
  "Research package rq-2fd49eac46b1295cf84084e3f1061831 (batch P1-120).",
  "Source: Fluvius connection guide for high-capacity gas installations on the low-pressure network with an outdoor meter box, version 20-05-19 (fluvius-gas-connection-guide-low-pressure-2019, archived PDF, TECHNICAL_SPEC). It is a network operator's customer guide, not legislation: its 'you' is the customer and the installer under the operator's offer and its general conditions for construction and connection works, which were not read. Whether this version is still the one Fluvius uses on 9 December 2026 was not verified. It applies only to connections on the Fluvius network in Flanders.",
  "PDF locators are physical pages and Poppler layout lines; bullet glyphs of the original are left out of the quotations.",
  "The reference to the legislation on temporary or mobile construction sites is the guide's pointer; the royal decree of 25 January 2001 and whether a safety and health plan or coordinator is legally required for such a trench were not read for this proposition. The guide does not mention KLIP plan requests; Flemish duties for ground works near cables and pipes are recorded separately in the regulatory register.",
  "For Flie: at most an office checklist item on a Flemish gas-connection job, sourced to the guide as an operator rule, never presented as a legal duty, a compliance result or a block on a worker.",
  "Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."
 ]
}
```

### fluvius-gas-connection-guide-low-pressure-2019 p-9f61e371deb578d5a5e723b6 (context)

```text
▪ De meterkast wordt opgesteld op jouw privédomein en tegen de rooilijn. Kijk
je offerte na of hiervoor een afwijking werd toegestaan.
▪ Kijk na of de ondergrond vrij is van obstakels, leidingen en aansluitingen van
derden.
 Veiligheid:
▪ De meterkast mag niet worden geplaatst tegen ramen, deuren of andere
openingen van een gebouw (bv. uitlaten voor ventilatie of airconditioning).
1 De meterkast is het omhulsel die rond de gasmeterinstallatie wordt gebouwd. Fluvius levert de meterkast aan (zelfgemaakte
kasten zijn niet toegestaan) en verzorgt het onderhoud van zowel de kast als de gasmeterinstallatie.
2
De aansluitgids – Hoog Vermogen Lagedruk buitenopstelling • versie • 20-05-19
▪ De meterkast moet beschermd zijn tegen eventuele aanrijdingen en andere
risico's op beschadigingen.
▪ Vermijd vaste, niet-explosieveilige inrichtingen op minder dan één meter
rond de meterkast (bv. motoren voor automatisch aangedreven poorten).
 Bereikbaarheid:
▪ Voorzie voldoende vrije ruimte rond de meterkast zodat de deuren altijd
volledig kunnen openen en een veilige vluchtweg beschikbaar is.
▪ Zorg dat de meterkast goed bereikbaar is vanaf de openbare weg voor
eventuele latere aansluiting en exploitatiewerken.
```

### fluvius-gas-connection-guide-low-pressure-2019 p-4cb44dabb46e55883051b817 (cited)

```text
- Indien de meterkast niet aan de rooilijn kon geplaatst worden en daarvoor in overleg met
Fluvius een afwijking werd toegestaan, dan voer jij of een door jou aangestelde aannemer
de graafwerken op jouw terrein uit. Hou bij de uitvoering van de graafwerken rekening met
volgende vereisten:
 Zorg voor een sleuf met breedte van 0,40 m en een diepte van 1,0 m. De sleuf moet
gezien vanaf de positie van de meterkast haaks op de rooilijn gegraven worden. In
deze sleuf wordt door Fluvius de toevoerleiding geplaatst. Na plaatsing dient de
sleuf achteraf door jou of een door jou aangestelde aannemer aangevuld te worden
met zuiver zand.
 Kijk na met de aanwezige infrastructuur op uw domein zoals putten, rioleringen,
aansluitingen en leidingen van derden dat de sleuf vrij zal zijn van mogelijke
obstakels voor jouw gedeelte van de werken.
 Indien ke het graafwerk laat uitvoeren door een door jou aangestelde aannemer,
bezorg hem dan een veiligheidsdossier indien bij het uitvoeren van deze werken er
potentiële risico's aanwezig zijn. Hou rekening met de wetgeving tijdelijke of
mobiele bouwplaatsen (FOD).
 Indien je in het kader van energiemonitoring puls-uitgangen op de gasteller heeft
aangevraagd, dient er een kunststof wachtbuis (minimum diameter 50 mm; diepte
0,60 m onder het maaiveld) met trekkabel geplaatst te worden tussen de meterkast
en de opstellingsplaats van de kast voor galvanische scheiding. De kast voor
```

### fluvius-gas-connection-guide-low-pressure-2019 p-b2c499537049dcf1d921dd83 (context)

```text
galvanische scheiding dient op minimum 1 meter en maximum 1,5 meter afstand
van de meterkast te komen.
Wat doe ik zelf? Voer de werkvoorbereiding voor de meterkast uit volgens de richtlijnen en
vóór het einde van de afgesproken uitvoeringstermijn. Raken de voor-
bereidende werken niet op tijd klaar, breng dan Fluvius hiervan op de
hoogte, zodat we een nieuwe uitvoeringstermijn kunnen voorzien.
3
De aansluitgids – Hoog Vermogen Lagedruk buitenopstelling • versie • 20-05-19
Plaats je binneninstallatie
De binneninstallatie moet je zelf (laten) plaatsen. Hou daarbij rekening met:
- De voorschriften:
 Plaats de binneninstallatie conform de norm NBN D51-003 of NBN D51-004.
 Plaats de binneninstallatie conform de voorschriften ATEX voor explosiegevaar.
- De technische voorwaarden op de offerte:
 Ga na wat de geleverde gasdruk aan de uitgang van de meterkast is (20 of 25 mbar).
Dit is belangrijk voor een juiste dimensionering van je binneninstallatie.
 Heb je voor de monitoring van je energie pulsen op de uitgang van je aardgasmeter
aangevraagd, raadpleeg hiervoor de technische bijlages voor pulsuitlezingen aan de
aardgasmeetinstallatie met teleopnamesysteem en zonder teleopnamesysteem, en
de technische bijlages met schema van de impulskast en bedrading van de
```

### fluvius-gas-connection-guide-low-pressure-2019 p-ce8eb64ade7f8800702ee708 (context)

```text
impulskast.
Wat doe ik zelf? Plaats de binneninstallatie volgens de voorschriften en rekening houdende
met de technische voorwaarden.
Laat je binneninstallatie keuren
Wanneer je binneninstallatie is geplaatst, moet worden nagegaan of voldaan is aan de norm
NBN D51-003 of NBN D51-004. Dat kan op twee manieren:
- Werd je binneninstallatie geplaatst door een Cerga installateur, vraag dan je installateur om
een geldig Cerga getuigschrift aan de distributienetbeheerder.
- Werd je binneninstallatie geplaatst door een niet-Cerga installateur, laat die dan keuren
door een geaccrediteerd keuringsorganisme. Daarbij wordt nagegaan of de binneninstallatie
voldoet aan de norm NBN D51-003 of NBN D51-004. Is dat het geval, dan krijg je een positief
controleverslag.
Wat doe ik zelf? Vraag je Cerga installateur om een geldig getuigschrift of laat je
binneninstallatie keuren door een erkend keuringsorganisme.
4
De aansluitgids – Hoog Vermogen Lagedruk buitenopstelling • versie • 20-05-19
Stap 3: Plaatsing en indienstname meterkast door Fluvius
(voor jou en je installateur)
Fluvius plaatst de meterkast
Fluvius komt langs op de afgesproken datum. Daarbij worden sleuven en putten gegraven op het
```

## lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597

- inputSha256: `00aeb6beb337e94d82fe2a7e30ffd481f853569f2c902c7eff0533c14e0cbbf1`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597",
 "kind": "obligation",
 "title": "VLAREMA arts. 7.3.1.1 and 7.3.1.2 §§ 2-3 with art. 7.2.1.1 (versions from 2012 and 2024): each year OVAM selects, on statistical criteria, producers of business waste and of raw materials who must report; the report covers all business waste except municipally collected household-like waste and gives annual totals from the register of produced waste per operating site and per kind, composition, processing method, collector and processor; the producer of business waste keeps that register and updates it at least monthly",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-887ef9ee5f3af76f8174bb5e",
   "versionId": "1191504",
   "versionStart": "2012-06-01",
   "versionEnd": "",
   "quote": "De OVAM maakt jaarlijks op basis van statistische criteria een selectie van afvalstoffenproducenten van bedrijfsafvalstoffen en van grondstoffenproducenten om gegevens te verzamelen over de productie van bedrijfsafvalstoffen en grondstoffen."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-887ef9ee5f3af76f8174bb5e",
   "versionId": "1191504",
   "versionStart": "2012-06-01",
   "versionEnd": "",
   "quote": "De OVAM publiceert de lijst van de selectie, vermeld in het eerste lid, op haar website uiterlijk op 31 december van het jaar dat voorafgaat aan het jaar waarin de rapporteringsplicht van toepassing is."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-086a1962ebaf67669092cecd",
   "versionId": "1499509",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "§2. De verslaggeving heeft betrekking op alle bedrijfsafvalstoffen, met uitzondering van de met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen die door of in opdracht van de gemeente zijn ingezameld of opgehaald."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-086a1962ebaf67669092cecd",
   "versionId": "1499509",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "De verslaggeving bevat jaartotalen uit het register van geproduceerde afvalstoffen, vermeld in artikel 7.2.1.1. Voor bedrijfsafvalstoffen die in aard, samenstelling, verwerkingswijze, inzamelaar, afvalstoffenhandelaar of -makelaar of afvalstoffenverwerker verschillen, moeten per exploitatiezetel afzonderlijke totalen worden ingevuld."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-1bcebd656296a752d99ffe6a",
   "versionId": "1499502",
   "versionStart": "2024-04-01",
   "versionEnd": "",
   "quote": "De afvalstoffenproducent van bedrijfsafvalstoffen die geen afvalstoffenverwerker is, houdt een register bij van de geproduceerde afvalstoffen. De afvalstoffenverwerker houdt een register bij van de afvalstoffen die de verwerker heeft afgevoerd. Die afvalstoffenregisters bevatten de volgende gegevens:"
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-1bcebd656296a752d99ffe6a",
   "versionId": "1499502",
   "versionStart": "2024-04-01",
   "versionEnd": "",
   "quote": "Het register van geproduceerde afvalstoffen, vermeld in het eerste lid, wordt ten minste elke maand aangevuld met de meest recente gegevens. Het register van de afgevoerde afvalstoffen van afvalstoffenverwerker, vermeld in het eerste lid, wordt ten minste elke werkdag aangevuld met de meest recente gegevens."
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-1bcebd656296a752d99ffe6a",
   "versionId": "1499502",
   "versionStart": "2024-04-01",
   "versionEnd": "",
   "quote": "Als register van geproduceerde afvalstoffen kan een verzameling van identificatieformulieren als vermeld in artikel 6.1.1.2, gebruikt worden, aangevuld met de gegevens, vermeld in het eerste lid, over de afvalbewegingen waarvoor overeenkomstig artikel 6.1.1.2 geen identificatieformulier vereist is of waarvoor de afvalstoffenproducent zelf regelingen treft."
  },
  {
   "id": "e8",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-976cba86a900beab8310240b",
   "versionId": "1499509",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "§3. De verslaggeving heeft betrekking op alle geproduceerde grondstoffen.\nDe verslaggeving bevat de jaartotalen uit het uitgaande materialenregister, vermeld in artikel 7.2.2.2."
  }
 ],
 "actor": {
  "text": "A producer of business waste selected by OVAM for reporting; every producer of business waste that is not a processor for the register.",
  "evidenceIds": [
   "e1",
   "e5"
  ]
 },
 "action": {
  "text": "If selected, reports annual totals of its business waste from its register of produced waste.",
  "evidenceIds": [
   "e1",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "OVAM publishes the selection list by 31 December of the year before the reporting year, with its statistical justification.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "The report covers all business waste except household-like business waste collected by or for the municipality; separate totals per operating site for waste differing in nature, composition, processing, collector or processor.",
   "evidenceIds": [
    "e3",
    "e4"
   ]
  },
  {
   "text": "A collection of identification forms, completed with data on movements without a form, may serve as the register.",
   "evidenceIds": [
    "e7"
   ]
  },
  {
   "text": "Producers of raw materials report annual totals from their outgoing materials register.",
   "evidenceIds": [
    "e8"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "The register of produced waste is updated at least monthly.",
   "evidenceIds": [
    "e6"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 7.3.1.1 (p-887ef9ee5f3af76f8174bb5e, outside the batch, context) is shown in its version 'vanaf 2012-06-01', art. 7.3.1.2 from 8 April 2024 and art. 7.2.1.1 (p-1bcebd656296a752d99ffe6a, context) from 1 April 2024. The reporting deadline and channel (art. 7.3.1.2 § 1) were not in the batch and were not read.",
  "The register content (date, transport mode, tonnes, EURAL code, description, processing method, R/D operation, collector and processor) is listed in art. 7.2.1.1 and was not restated in the claims.",
  "For Flie: a waste section could sum tonnages per stream per year from the identification forms the office enters, as a draft for the company's own register; Flie does not file reports with OVAM.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarema-2012 p-2f2263cf8b0863d7091434ac (context)

```text
De registers, opgemaakt overeenkomstig artikel 7.2.1.1, 7.2.1.2, 7.2.1.3, 7.2.1.4, 7.2.2.2 en 7.2.2.3, worden gedurende vijf jaar door de registerplichtige actor bijgehouden. Het register ligt ter inzage op de exploitatiezetel en, voor binnenschippers, op het schip.
```

### flemish-vlarema-2012 p-887ef9ee5f3af76f8174bb5e (cited)

```text
De OVAM maakt jaarlijks op basis van statistische criteria een selectie van afvalstoffenproducenten van bedrijfsafvalstoffen en van grondstoffenproducenten om gegevens te verzamelen over de productie van bedrijfsafvalstoffen en grondstoffen.
De OVAM publiceert de lijst van de selectie, vermeld in het eerste lid, op haar website uiterlijk op 31 december van het jaar dat voorafgaat aan het jaar waarin de rapporteringsplicht van toepassing is.
De OVAM publiceert samen met de lijst de statistische verantwoording voor de samenstelling ervan op haar website.
```

### flemish-vlarema-2012 p-5ce9bb5596f7135d25bb54a3 (context)

```text
De beroepen, vermeld in artikel 55 van het Materialendecreet, moeten ingesteld worden bij de minister.
De adviescommissie, vermeld in artikel 55 van het Materialendecreet, bestaat uit :
1° een voorzitter, aangesteld in onderling overleg tussen de Vlaamse minister, bevoegd voor de financiën en de begrotingen en de minister;
2° twee ambtenaren als effectieve leden en twee ambtenaren van de Vlaamse overheid als plaatsvervangende leden, aangesteld door de minister;
3° twee ambtenaren van de Vlaamse overheid als effectieve leden en twee ambtenaren als plaatsvervangende leden, aangesteld door de Vlaamse minister, bevoegd voor de financiën en de begrotingen.
De adviescommissie hoort de OVAM of de heffingsplichtige op eigen verzoek of op verzoek van de OVAM en de heffingsplichtige.
De minister kan nadere regels bepalen voor de werking van de adviescommissie.
```

### flemish-vlarema-2012 p-0974d73ba79a90f7f55ed581 (context)

```text
§1. De afvalstoffenproducenten die zijn opgenomen in de selectie, vermeld in artikel 7.3.1.1, eerste lid, brengen verslag uit over de afvalstoffen die in het vorige kalenderjaar geproduceerd zijn.
De grondstoffenproducenten die geen vergunde inrichting uitbaten voor de verwerking van afvalstoffen, brengen verslag uit over de grondstoffen die in het vorige kalenderjaar geproduceerd zijn.
```

### flemish-vlarema-2012 p-086a1962ebaf67669092cecd (cited)

```text
§2. De verslaggeving heeft betrekking op alle bedrijfsafvalstoffen, met uitzondering van de met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen die door of in opdracht van de gemeente zijn ingezameld of opgehaald.
De verslaggeving bevat jaartotalen uit het register van geproduceerde afvalstoffen, vermeld in artikel 7.2.1.1. Voor bedrijfsafvalstoffen die in aard, samenstelling, verwerkingswijze, inzamelaar, afvalstoffenhandelaar of -makelaar of afvalstoffenverwerker verschillen, moeten per exploitatiezetel afzonderlijke totalen worden ingevuld.
```

### flemish-vlarema-2012 p-976cba86a900beab8310240b (context)

```text
§3. De verslaggeving heeft betrekking op alle geproduceerde grondstoffen.
De verslaggeving bevat de jaartotalen uit het uitgaande materialenregister, vermeld in artikel 7.2.2.2. Voor materialen die in aard, samenstelling, toepassingswijze of bestemming verschillen, moeten afzonderlijke totalen worden ingevuld.
```

### flemish-vlarema-2012 p-58e91ad5c575d1fc24e59769 (context)

```text
Het materialeninformatiesysteem MATIS bevat de gegevens die in het kader van dit hoofdstuk ingezameld en statistisch verwerkt worden.
MATIS bevat basisgegevens die, met behoud van de toepassing van de bepalingen over openbaarheid van bestuur en openbaarheid van milieugegevens alleen toegankelijk zijn voor de ambtenaren die belast zijn met de uitvoering van de bepalingen van dit hoofdstuk en met het verlenen van technische ondersteuning voor de benodigde ICT-systemen. MATIS bevat ook gevalideerde informatie die geschikt is voor actieve en passieve openbaarmaking, onder meer in het kader van de milieudatabank, opgericht bij het besluit van de Vlaamse Regering van 31 juli 1992 houdende de regeling van de samenwerking tussen het ministerie van de Vlaamse Gemeenschap en de milieuparastatalen inzake de oprichting en de organisatie van een milieudatabank.
De commercieel vertrouwelijke gegevens in het materialeninformatiesysteem MATIS zullen beheerd worden volgens de voorwaarden, vermeld in artikel 6, §5, van het Materialendecreet.
```

### flemish-vlarema-2012 p-1bcebd656296a752d99ffe6a (cited)

```text
De afvalstoffenproducent van bedrijfsafvalstoffen die geen afvalstoffenverwerker is, houdt een register bij van de geproduceerde afvalstoffen. De afvalstoffenverwerker houdt een register bij van de afvalstoffen die de verwerker heeft afgevoerd. Die afvalstoffenregisters bevatten de volgende gegevens:
1° de datum van productie of afvoer;
2° de vervoerswijze: waterweg, spoorweg, luchtvaart, pijpleiding, wegvervoer;
3° de hoeveelheid afvalstoffen in ton;
4° de aard en de samenstelling van de afvalstoffen, met vermelding van de EURAL-code, vermeld in bijlage 2.1;
5° een omschrijving van de afvalstof of een aanduiding van de kwaliteit;
6° de verwerkings- of toepassingswijze van de afvalstoffen: storten, verbranden met energierecuperatie (R1), andere afvalverbranding (D10), hergebruik, composteren/vergisten, recyclage, sorteren, op- en overslag, drogen-scheiden, andere voorbehandeling;
7° de aard van de afvalstoffenhandeling, vermeld in afdeling 4.2;
8° als dat van toepassing is, de naam, het adres en het identificatienummer van de inzamelaar, afvalstoffenhandelaar of -makelaar;
9° de naam, het adres en het identificatienummer van de vestigingseenheid van de verwerker van de afvalstoffen.
Het register van geproduceerde afvalstoffen, vermeld in het eerste lid, wordt ten minste elke maand aangevuld met de meest recente gegevens. Het register van de afgevoerde afvalstoffen van afvalstoffenverwerker, vermeld in het eerste lid, wordt ten minste elke werkdag aangevuld met de meest recente gegevens.
Als register van geproduceerde afvalstoffen kan een verzameling van identificatieformulieren als vermeld in artikel 6.1.1.2, gebruikt worden, aangevuld met de gegevens, vermeld in het eerste lid, over de afvalbewegingen waarvoor overeenkomstig artikel 6.1.1.2 geen identificatieformulier vereist is of waarvoor de afvalstoffenproducent zelf regelingen treft.
```

### flemish-vlarema-2012 p-fcf6ceb645f934537805c78a (context)

```text
De inzamelaar, afvalstoffenhandelaar of -makelaar houden een register bij van de afvalstoffen die ingezameld of verhandeld zijn of waarin zij gemakeld hebben. Het register van ingezamelde, verhandelde of gemakelde afvalstoffen bevat de volgende gegevens :
1° ...;
2° de datum van het effectieve vervoer van de afvalstoffen;
3° de naam, het adres en het identificatienummer van de vestigingseenheid van de afvalstoffenproducent of de inrichting vanwaar de afvalstoffen worden afgevoerd, of de naam en het identificatienummer van het schip waar de afvalstoffen werden ingezameld, alsook de vermelding van de ligplaats, of de naam, het adres en het identificatienummer van de inzamelaar, de afvalstoffenhandelaar of -makelaar die de afvalstoffen afgeeft;
4° de hoeveelheid afvalstoffen in ton;
5° de aard en samenstelling van de afvalstoffen, met vermelding van de EURAL-code, vermeld in bijlage 2.1;
5°/1 de omschrijving van de afvalstof of de aanduiding van de kwaliteit;
6° indien van toepassing, naam, adres en identificatienummer van de vervoerder van de afvalstoffen;
7° de verwerkings- of toepassingswijze van de afvalstoffen: storten, verbranden met energierecuperatie (R1), andere afvalverbranding (D10), hergebruik, composteren/vergisten, recyclage, sorteren, op- en overslag, drogen-scheiden, andere voorbehandeling. De aard van de afvalstoffenhandeling, vermeld in afdeling 4.2, wordt ook aangeduid;
8° de naam, het adres en het identificatienummer van de vestigingseenheid van de verwerker van de afvalstoffen, of de naam, het adres en het identificatienummer van de inzamelaar of de afvalstoffenhandelaar of -makelaar aan wie de afvalstoffen worden afgegeven.
Aanvullend op de gegevens, vermeld in het eerste lid, vermeldt de inzamelaar, de afvalstoffenhandelaar of -makelaar die afgedankte EEA inzamelt of handelt of erin makelt, of met het oog op verwerking aanbiedt aan een derde, ook de gegevens vermeld in artikel 5.2.5.4, § 2, eerste lid, 4°, in het afvalstoffenregister.
Het register van ingezamelde, verhandelde of gemakelde afvalstoffen, vermeld in het eerste lid, wordt tenminste elke werkdag aangevuld met de meest recente gegevens.
```

### flemish-vlarema-2012 p-2a7154da6bcfd9ef254918fd (context)

```text
De verslaggeving over de productie van bedrijfsafvalstoffen kan verlopen overeenkomstig artikel 2 en 3 van het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag, voor de datum die daarin wordt bepaald, en door middel van het deelformulier « Identificatiegegevens » en het deelformulier « Afvalstoffenmelding voor producenten » van het integrale milieujaarverslag, waarvan het model als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag is gevoegd.
De verslaggeving over de productie van grondstoffen kan gebeuren via het webloket van het integrale milieujaarverslag voor de datum die wordt bepaald in artikel 2 en 3 van het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag.
```

## lk-fdb5ae9d-c112-4636-ab99-61ffe0ce65bd

- inputSha256: `2406f6607fddd28aa3eeb31723389ac353c57e01dcffe88fd3026413750fac16`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-fdb5ae9d-c112-4636-ab99-61ffe0ce65bd",
 "kind": "prohibition",
 "title": "VLAREMA art. 4.4.2 (version from 1 June 2012): it is prohibited to mix a waste or intended raw material with one or more other materials so that the lower concentration of substances in it makes a disposal method allowed that is not allowed for the undiluted waste, lets waste that must be disposed of still be recovered, or lets a waste or intended raw material that does not qualify still be used as or turned into a raw material",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-abd0b71b906a8873a9ef23cb",
   "versionId": "1191363",
   "versionStart": "2012-06-01",
   "versionEnd": "",
   "quote": "Het is verboden om een afvalstof of beoogde grondstof te mengen met een of meer andere materialen om door de lagere concentratie van een of meer in de afvalstof aanwezige stoffen :"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-abd0b71b906a8873a9ef23cb",
   "versionId": "1191363",
   "versionStart": "2012-06-01",
   "versionEnd": "",
   "quote": "1° voor de aldus verdunde afvalstof een verwijderingsmethode in aanmerking te laten komen die voor de niet-verdunde afvalstof niet is toegelaten;\n2° een afvalstof die moet worden verwijderd, alsnog nuttig te kunnen toepassen;\n3° een afvalstof of beoogde grondstof die niet in aanmerking komt om te worden aangewend als of om te worden omgevormd tot een grondstof, alsnog te kunnen aanwenden als of om te vormen tot een grondstof."
  }
 ],
 "actor": {
  "text": "Anyone who holds or handles a waste or an intended raw material (the article names no specific actor); on a construction site this includes the producer of demolition waste, rubble or excavated material.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Must not mix the waste or intended raw material with other materials in order to lower the concentration of substances present in it for one of the listed purposes.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "The prohibition targets mixing whose purpose, through the lower concentration, is: to make a disposal method available that is not allowed for the undiluted waste; to recover a waste that must be disposed of; or to use as, or turn into, a raw material something that does not qualify for that.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 4.4.2 is shown in a single version (Codex version 1191363, from 1 June 2012, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.",
  "The article does not forbid every mixing; separate-collection duties and the conditions under which construction and demolition fractions may share a container are in VLAREMA art. 4.3.2 (see lk-d746e7e0-b03e-4b82-9678-7737b85b8ef0) and were not re-read here.",
  "Whether a given mixing on a site has a prohibited purpose is a factual and legal assessment for the company and its advisor; Flie cannot determine it from site records.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarema-2012 p-91028574efa37b6962f182df (context)

```text
De toepassing van één van de volgende verwijderingshandelingen of de afvoer van afvalstoffen met het oog op het toepassen van één van de volgende verwijderingshandelingen, is verboden :
EU-code
handelingen
D2
uitrijden (bijvoorbeeld biologische afbraak van vloeibaar of slibachtig afval in de bodem)
D3
injectie in de diepe ondergrond (bijvoorbeeld injectie van verpompbare afvalstoffen in putten, zoutkoepels of in natuurlijk gevormde holten)
D11
verbranding op zee
```

### flemish-vlarema-2012 p-abd0b71b906a8873a9ef23cb (cited)

```text
Het is verboden om een afvalstof of beoogde grondstof te mengen met een of meer andere materialen om door de lagere concentratie van een of meer in de afvalstof aanwezige stoffen :
1° voor de aldus verdunde afvalstof een verwijderingsmethode in aanmerking te laten komen die voor de niet-verdunde afvalstof niet is toegelaten;
2° een afvalstof die moet worden verwijderd, alsnog nuttig te kunnen toepassen;
3° een afvalstof of beoogde grondstof die niet in aanmerking komt om te worden aangewend als of om te worden omgevormd tot een grondstof, alsnog te kunnen aanwenden als of om te vormen tot een grondstof.
```

### flemish-vlarema-2012 p-52d71bc504eb02c4b56490d4 (context)

```text
Het gebruik van stortkokers om huishoudelijke afvalstoffen af te voeren in appartementsgebouwen, is verboden.
```

## lk-fe4cb416-2d88-43ce-8909-a44bf828749b

- inputSha256: `8d2d80ee8b3c3dc5c468159c971bd85efe145c5c4c0da0a6b095510f34246e6d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-fe4cb416-2d88-43ce-8909-a44bf828749b",
 "kind": "obligation",
 "title": "VLAREMA art. 4.3.2 § 2 (version from 1 August 2024 to 31 December 2026) and arts. 5.5.2.1 to 5.5.2.4 (version from 27 August 2021): a producer of business residual waste that uses a collector, dealer or broker must have a contract naming the fractions of art. 4.3.2 § 1 and how each is collected; the contract states that those fractions may never go into the residual-waste container; the collector must actively inform each producer, in plain language suited to the customer, about the fractions it must sort and keep proof; it may not give wrong information or encourage putting sorted fractions in the residual container",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-82269a31f96e0840b7a98f19",
   "versionId": "1512905",
   "versionStart": "2024-08-01",
   "versionEnd": "2026-12-31",
   "quote": "§2. De afvalstoffenproducent die bedrijfsrestafval heeft en die een beroep doet op een inzamelaar, afvalstoffenhandelaar of -makelaar van bedrijfsrestafval is verplicht een contract af te sluiten waarin de afvalfracties, vermeld in de eerste paragraaf, en hun vooropgestelde inzamelwijze duidelijk vermeld worden."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-82269a31f96e0840b7a98f19",
   "versionId": "1512905",
   "versionStart": "2024-08-01",
   "versionEnd": "2026-12-31",
   "quote": "De verplichting in het eerste lid geldt niet als voldaan is aan de volgende cumulatieve voorwaarden:\n1° het bedrijfsrestafval van de afvalstoffenproducent is vergelijkbaar naar aard, samenstelling en hoeveelheid met huishoudelijke afvalstoffen;\n2° het bedrijfsrestafval van de afvalstoffenproducent wordt ingezameld in één ronde met huishoudelijk afval;\n3° voor de inzameling van het bedrijfsrestafval worden de kosten aangerekend overeenkomstig artikel 10 van het Materialendecreet."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-71169da0a13a160cd8fd9d59",
   "versionId": "1431673",
   "versionStart": "2021-08-27",
   "versionEnd": "",
   "quote": "Het contract, vermeld in artikel 6.1.1.4, eerste lid, 1° /1, vermeldt expliciet dat de fracties die gesorteerd en selectief moeten worden aangeboden conform artikel 4.3.2, nooit in het recipiënt voor bedrijfsrestafval mogen worden aangeboden."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-30639d5980fe62756e87e7b2",
   "versionId": "1431674",
   "versionStart": "2021-08-27",
   "versionEnd": "",
   "quote": "De inzamelaar, afvalstoffenhandelaar of -makelaar informeert elke afvalstoffenproducent actief over de sorteerplicht voor die fracties, bovenop de algemene informatie in het contract, vermeld in de artikelen 5.5.2.1 en 6.1.1.4. De informatie is in goed begrijpbare taal geschreven op maat van de klant en is correct overeenkomstig de geldende wetgeving. Bewijsstukken over de informatieverstrekking worden bijgehouden."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-252103293b09c6628950e610",
   "versionId": "1431675",
   "versionStart": "2021-08-27",
   "versionEnd": "",
   "quote": "Het verspreiden van foutieve informatie aan de afvalstoffenproducenten over de sorteerplicht is verboden."
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-0a9d505770b5c8e9218ce5f3",
   "versionId": "1431676",
   "versionStart": "2021-08-27",
   "versionEnd": "",
   "quote": "De inzamelaar, afvalstoffenhandelaar of -makelaar mag afvalstoffenproducenten er nooit toe aanzetten verplicht te sorteren afvalstoffen aan te bieden in het recipiënt voor restafval."
  }
 ],
 "actor": {
  "text": "The producer of business residual waste (for example a contractor with a residual-waste container on site or at its yard) and its collector, waste dealer or broker.",
  "evidenceIds": [
   "e1",
   "e4"
  ]
 },
 "action": {
  "text": "The producer concludes a contract with the collector, dealer or broker that clearly lists the fractions of art. 4.3.2 § 1 and their intended collection method; the collector informs the producer and may not mislead it.",
  "evidenceIds": [
   "e1",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "The contract expressly states that the fractions that must be sorted and offered separately under art. 4.3.2 may never be offered in the container for business residual waste.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "The collector, dealer or broker actively informs each producer about its sorting duty, in clearly understandable language tailored to the customer and correct under the law in force, and keeps proof of having done so.",
   "evidenceIds": [
    "e4"
   ]
  },
  {
   "text": "The collector may not spread wrong information on the sorting duty and may never encourage a producer to put fractions that must be sorted in the residual-waste container.",
   "evidenceIds": [
    "e5",
    "e6"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "No contract is required when the residual waste is comparable to household waste in nature, composition and quantity, is collected in one round with household waste, and costs are charged under art. 10 of the Materials Decree.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 4.3.2 is shown in its version from 1 August 2024 to 31 December 2026; the archived file also holds a version from 1 January 2027 (Codex ID 1512906, not in the passage index) whose § 2 was not compared word by word. Arts. 5.5.2.1-5.5.2.4 are shown in their version 'vanaf 2021-08-27'. Later amendments were not verified.",
  "The prohibitions in arts. 5.5.2.3 and 5.5.2.4 bind the collector, not the producer; they were cited because they shape what a contractor can expect from its collector. The collector-side contract duty in art. 6.1.1.4, 1°/1 (version from 23 July 2026) was read as context.",
  "The list of fractions itself is in art. 4.3.2 § 1, summarised in lk-d746e7e0-b03e-4b82-9678-7737b85b8ef0.",
  "For Flie: the office could attach the waste contract to the company record and keep its date; Flie must not decide that the household-comparable exception applies.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarema-2012 p-9d71eaf0e6fc2536612fa8da (context)

```text
20° recycleerbare harde kunststoffen;
21° geëxpandeerd polystyreen;
22° folies;
23° keukenafval en etensresten;
24° levensmiddelenafval, al dan niet verpakt;
25° niet-teerhoudend asfaltpuin;
26° funderingsmaterialen die niet conform de bepalingen van het eenheidsreglement gerecycleerde granulaten kunnen verwerkt worden;
27° verontreinigde fracties bouw- en sloopafval die achteraf niet kunnen uitgesorteerd worden bij een verwerker, waarna zij voldoen aan de acceptatiecriteria van de vergunde verwerker;
28° cellenbeton;
29° gipskartonplaten en gipsblokken;
Onder het woord geëxpandeerd polystyreen, vermeld in het eerste lid, 21°, wordt verstaan: zuiver piepschuim van verpakkingen met bolletjesstructuur.
Bouw- en sloopafval moet door de producent gescheiden van andere afvalstoffen worden aangeboden en gescheiden worden gehouden bij de ophaling of inzameling. Bouw- en sloopafval ontstaan door calamiteiten of dat op basis van andere wetgeving of op bevel van de politie of bevoegde autoriteiten onmiddellijk vernietigd of afgevoerd moet worden zonder verdere bewerkingen, vormt hierop een uitzondering.
```

### flemish-vlarema-2012 p-82269a31f96e0840b7a98f19 (cited)

```text
§2. De afvalstoffenproducent die bedrijfsrestafval heeft en die een beroep doet op een inzamelaar, afvalstoffenhandelaar of -makelaar van bedrijfsrestafval is verplicht een contract af te sluiten waarin de afvalfracties, vermeld in de eerste paragraaf, en hun vooropgestelde inzamelwijze duidelijk vermeld worden.
De verplichting in het eerste lid geldt niet als voldaan is aan de volgende cumulatieve voorwaarden:
1° het bedrijfsrestafval van de afvalstoffenproducent is vergelijkbaar naar aard, samenstelling en hoeveelheid met huishoudelijke afvalstoffen;
2° het bedrijfsrestafval van de afvalstoffenproducent wordt ingezameld in één ronde met huishoudelijk afval;
3° voor de inzameling van het bedrijfsrestafval worden de kosten aangerekend overeenkomstig artikel 10 van het Materialendecreet.
```

### flemish-vlarema-2012 p-397b8a52f13e63208f099906 (context)

```text
§3. In afwijking van de eerste paragraaf kan de afvalstoffenproducent:
1° keukenafval, etensresten en onverpakt levensmiddelenafval samenvoegen in dezelfde inzamelrecipiënt;
2° keukenafval, etensresten, onverpakt levensmiddelenafval en levensmiddelenafval in zijn primaire verpakking samenvoegen in dezelfde inzamelrecipiënt, onder de volgende cumulatieve voorwaarden:
a) de inzamelrecipiënt wordt overgebracht naar een vergunde sorteerinrichting waar de verpakkingen en andere verontreinigingen gescheiden worden van keukenafval, etensresten en levensmiddelenafval;
b) de afvalstoffenproducent heeft een contract gesloten met een inzamelaar, afvalstoffenhandelaar of -makelaar, waarin de samengevoegde fracties en hun verdere behandeling worden gespecificeerd.
```

### flemish-vlarema-2012 p-c37e993f596aa27ccf63c003 (context)

```text
§ 3. De persoonsgegevens, vermeld in paragraaf 1, 2°, worden door de asbestdeskundige inventarisatie gedurende 10 jaar bewaard. De persoonsgegevens, vermeld in paragraaf 2, 1°, worden door de OVAM bewaard zolang een opvolging van het behoud van een asbestveilige toestand dit vereist.
```

### flemish-vlarema-2012 p-71169da0a13a160cd8fd9d59 (cited)

```text
Het contract, vermeld in artikel 6.1.1.4, eerste lid, 1° /1, vermeldt expliciet dat de fracties die gesorteerd en selectief moeten worden aangeboden conform artikel 4.3.2, nooit in het recipiënt voor bedrijfsrestafval mogen worden aangeboden.
```

### flemish-vlarema-2012 p-30639d5980fe62756e87e7b2 (context)

```text
De inzamelaar, afvalstoffenhandelaar of -makelaar van bedrijfsrestafval stelt op basis van zijn ervaring in en kennis van de sector of een bevraging bij de klant vast welke verplicht te sorteren afvalstoffen vrijkomen bij elke afvalstoffenproducent. De inzamelaar, afvalstoffenhandelaar of -makelaar informeert elke afvalstoffenproducent actief over de sorteerplicht voor die fracties, bovenop de algemene informatie in het contract, vermeld in de artikelen 5.5.2.1 en 6.1.1.4. De informatie is in goed begrijpbare taal geschreven op maat van de klant en is correct overeenkomstig de geldende wetgeving. Bewijsstukken over de informatieverstrekking worden bijgehouden.
```

### flemish-vlarema-2012 p-252103293b09c6628950e610 (context)

```text
Het verspreiden van foutieve informatie aan de afvalstoffenproducenten over de sorteerplicht is verboden.
```

### flemish-vlarema-2012 p-0a9d505770b5c8e9218ce5f3 (context)

```text
De inzamelaar, afvalstoffenhandelaar of -makelaar mag afvalstoffenproducenten er nooit toe aanzetten verplicht te sorteren afvalstoffen aan te bieden in het recipiënt voor restafval.
```

### flemish-vlarema-2012 p-17213489d33d9f37626cffc1 (context)

```text
De inzamelaar, afvalstoffenhandelaar of -makelaar mag een afvalstoffenproducent er nooit toe aanzetten gebruik te maken van ondoorzichtige zakken, voor zover dat als doel heeft de sorteerplicht of de visuele controle op die sorteerplicht te ontwijken.
```

## lk-fe57cf67-58e5-4e3e-a28d-ebde95517f83

- inputSha256: `6695b9dc6f5608ab40f3ff1e4e20da0dc5b1fd35b4d4779d9f5f6b9a04c595b9`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-fe57cf67-58e5-4e3e-a28d-ebde95517f83",
 "kind": "threshold",
 "title": "VLAREMA arts. 5.3.19.1, 5.3.20.1, 5.3.22.1 and 5.3.23.1 (versions from 8 April 2024 and 23 July 2026): plastic window systems and non-transparent plastic outdoor noise screens tendered by municipal, provincial or Flemish authorities must contain recycled plastic from 1 January 2026 (windows at least 30% on average, screens at least 80%), plastic cover plates for cables, gas pipes and other utilities at least 50% from 2026 and 90% from 2028, and plastic parts of outdoor furniture in public space at least 80% from 2024 and 90% from 2026, each proven by a certification such as QA-CER; products already in use and stock bought before the start date are exempt",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-4ffe920c5aea79c2df0f742d",
   "versionId": "1499412",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "§1. Het gebruik van kunststoffen raamsystemen, aanbesteed door de gemeentelijke, provinciale en Vlaamse overheid, die niet gedeeltelijk geproduceerd zijn op basis van gerecycleerde kunststoffen, is verboden vanaf 1 januari 2026."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-4ffe920c5aea79c2df0f742d",
   "versionId": "1499412",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "De kunststoffen raamsystemen moeten gemiddeld over de totale hoeveelheid kunststoffen in het raamsysteem, voor minimaal 30% uit gerecycleerde kunststoffen bestaan vanaf 1 januari 2026."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-023c899f98bd24351453ddcc",
   "versionId": "1499409",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "§1. Het gebruik van niet-transparante kunststoffen geluidsschermen voor buitentoepassingen, aanbesteed door de gemeentelijke, provinciale en Vlaamse overheid, die niet worden geproduceerd op basis van gerecycleerde kunststoffen, is verboden vanaf 1 januari 2026."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-023c899f98bd24351453ddcc",
   "versionId": "1499409",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "Het minimale gehalte aan gerecycleerde kunststoffen is vastgelegd op 80% vanaf 1 januari 2026, waarvan minstens de helft bestaat uit postconsumerkunststoffen."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-129b9a761ec22e85f6c76a95",
   "versionId": "1546445",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "§1. Het gebruik van kunststoffen afdekplaten voor kabels, gasleidingen en andere nutsvoorzieningen in buitentoepassingen, aanbesteed door de gemeentelijke, provinciale en Vlaamse overheid, die niet worden geproduceerd op basis van gerecycleerde kunststoffen, is verboden vanaf 1 januari 2026."
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-129b9a761ec22e85f6c76a95",
   "versionId": "1546445",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "1° 50% vanaf 1 januari 2026, waarvan minstens de helft bestaande uit postconsumer kunststoffen.\n2° 90% vanaf 1 januari 2028, waarvan minstens de helft bestaande uit postconsumer kunststoffen."
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-bf2e0a67fbd5da12169a03a8",
   "versionId": "1546444",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "§1. Het gebruik van meubilair met kunststoffen onderdelen in de openbare buitenruimte, waarbij de kunststofonderdelen niet geproduceerd zijn op basis van gerecycleerde kunststoffen, is verboden vanaf 1 januari 2024."
  },
  {
   "id": "e8",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-bf2e0a67fbd5da12169a03a8",
   "versionId": "1546444",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "1° 80% vanaf 1 januari 2024, en van dit percentage moet minstens 75% bestaan uit postconsumerkunststoffen;\n2° 90% vanaf 1 januari 2026, waarvan minstens 75% bestaand uit postconsumerkunststoffen."
  },
  {
   "id": "e9",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-4ffe920c5aea79c2df0f742d",
   "versionId": "1499412",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "Bij het inzetten van gerecycleerde kunststoffen moet het gedeclareerde gehalte aan gerecycleerde kunststoffen bewezen worden door een certificatie, zoals QA-CER of gelijkwaardig, dat uitgereikt wordt door een geaccrediteerde instelling die de oorsprong en het gehalte aan gerecycleerde kunststoffen in de kunststoffen raamprofielen garandeert."
  },
  {
   "id": "e10",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-023c899f98bd24351453ddcc",
   "versionId": "1499409",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "Bij het inzetten van gerecycleerde kunststoffen moet het gedeclareerde gehalte aan gerecycleerde kunststoffen bewezen worden door een certificatie, zoals QA-CER of gelijkwaardig, dat uitgereikt wordt door een geaccrediteerde instelling, die de oorsprong en het gehalte aan gerecycleerde kunststoffen in de kunststoffen geluidsschermen garandeert."
  },
  {
   "id": "e11",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-129b9a761ec22e85f6c76a95",
   "versionId": "1546445",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "Bij het inzetten van gerecycleerde kunststoffen moet het gedeclareerde gehalte aan gerecycleerde kunststoffen bewezen worden door een certificatie, zoals QA-CER of gelijkwaardig, dat uitgereikt wordt door een geaccrediteerde instelling die de oorsprong en het gehalte aan gerecycleerde kunststoffen in de afdekplaten voor kabels, gasleidingen en andere nutsvoorzieningen garandeert."
  },
  {
   "id": "e12",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-bf2e0a67fbd5da12169a03a8",
   "versionId": "1546444",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "Bij het inzetten van gerecycleerde kunststoffen moet het gedeclareerde gehalte aan gerecycleerde kunststoffen bewezen worden door een certificatie, zoals QA-CER of gelijkwaardig, dat uitgereikt wordt door een geaccrediteerde instelling die de oorsprong en het gehalte aan gerecycleerde kunststoffen in de kunststofonderdelen van het meubilair garandeert."
  },
  {
   "id": "e13",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-9fc46c872120638ce464ec78",
   "versionId": "1499412",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "Bestaande kunststoffen raamsystemen die bestemd zijn voor openbare aanbestedingen en die al in gebruik genomen zijn voor 1 januari 2026, vallen niet onder het verbod, vermeld in paragraaf 1."
  },
  {
   "id": "e14",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-9fc46c872120638ce464ec78",
   "versionId": "1499412",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "Kunststoffen raamsystemen uit bestaande voorraden die aangekocht zijn voor de ingangsdatum van het verbod, vermeld in paragraaf 1, mogen nog onbeperkt in gebruik genomen worden na de ingang van het verbod."
  },
  {
   "id": "e15",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-9a7a65a950cb59f0350a5b23",
   "versionId": "1499409",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "Bestaande kunststoffen geluidsschermen die bestemd zijn voor openbare aanbestedingen en die al in gebruik genomen zijn voor 1 januari 2026, vallen niet onder het verbod, vermeld in paragraaf 1."
  },
  {
   "id": "e16",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-9a7a65a950cb59f0350a5b23",
   "versionId": "1499409",
   "versionStart": "2024-04-08",
   "versionEnd": "",
   "quote": "Kunststoffen geluidsschermen uit bestaande voorraden die aangekocht zijn voor de ingangsdatum van het verbod, vermeld in paragraaf 1, mogen nog onbeperkt in gebruik genomen worden na de ingang van het verbod."
  },
  {
   "id": "e17",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-ac58d1ddf9d4c42c968b12ab",
   "versionId": "1546445",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "Bestaande kunststoffen afdekplaten voor kabels, gasleidingen en andere nutsvoorzieningen in buitentoepassingen die bestemd zijn voor openbare aanbestedingen en die al in gebruik genomen zijn voor 1 januari 2026, vallen niet onder het verbod, vermeld in paragraaf 1."
  },
  {
   "id": "e18",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-ac58d1ddf9d4c42c968b12ab",
   "versionId": "1546445",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "Kunststoffen afdekplaten voor kabels, gasleidingen en andere nutsvoorzieningen voor buitentoepassingen uit bestaande voorraden, die aangekocht zijn voor de ingangsdatum van het verbod, vermeld in paragraaf 1, mogen nog onbeperkt in gebruik genomen worden na de ingang van het verbod."
  },
  {
   "id": "e19",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-6f9960d26fff1046f99b9a9d",
   "versionId": "1546444",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "Bestaand meubilair met kunststoffen onderdelen voor de openbare buitenruimte dat al in gebruik genomen is voor 1 januari 2024, valt niet onder het verbod, vermeld in paragraaf 1."
  },
  {
   "id": "e20",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-6f9960d26fff1046f99b9a9d",
   "versionId": "1546444",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "Meubilair met kunststoffen onderdelen uit bestaande voorraden dat aangekocht is voor de ingangsdatum van het verbod, vermeld in paragraaf 1, mag nog onbeperkt in gebruik genomen worden na de ingang van het verbod."
  },
  {
   "id": "e21",
   "sourceId": "flemish-vlarema-2012",
   "sourceSha256": "b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a",
   "passageId": "p-5ca9aa0e3f5e75480040c254",
   "versionId": "1546444",
   "versionStart": "2026-07-23",
   "versionEnd": "",
   "quote": "§2. Verbindingselementen in kunststof die bestemd zijn om de verschillende onderdelen van het meubilair met elkaar te verbinden tot één structureel geheel, vallen niet onder het verbod, vermeld in paragraaf 1."
  }
 ],
 "actor": {
  "text": "Users of the listed products, in practice the public authority and the contractor supplying or installing them under a public contract.",
  "evidenceIds": [
   "e1",
   "e3",
   "e5"
  ]
 },
 "action": {
  "text": "The listed plastic products may only be used if made with the minimum share of recycled plastic, proven by an accredited certification.",
  "evidenceIds": [
   "e1",
   "e3",
   "e5",
   "e7",
   "e9",
   "e10",
   "e11",
   "e12"
  ]
 },
 "conditions": [
  {
   "text": "Window systems, noise screens and utility cover plates: only when tendered (aanbesteed) by a municipal, provincial or Flemish authority.",
   "evidenceIds": [
    "e1",
    "e3",
    "e5"
   ]
  },
  {
   "text": "Outdoor furniture: the text covers furniture with plastic parts in public outdoor space without the tender wording.",
   "evidenceIds": [
    "e7"
   ]
  },
  {
   "text": "The declared recycled content is proven by a certification such as QA-CER or equivalent issued by an accredited body.",
   "evidenceIds": [
    "e9",
    "e10",
    "e11",
    "e12"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Products already put into use before the start date of the ban (1 January 2026 for window systems, noise screens and cover plates, 1 January 2024 for outdoor furniture) are not covered.",
   "evidenceIds": [
    "e13",
    "e15",
    "e17",
    "e19"
   ]
  },
  {
   "text": "Products from existing stock bought before the start date of the ban may still be put into use afterwards without a time limit.",
   "evidenceIds": [
    "e14",
    "e16",
    "e18",
    "e20"
   ]
  },
  {
   "text": "Plastic connecting elements that join the parts of outdoor furniture into one structural whole are not covered.",
   "evidenceIds": [
    "e21"
   ]
  }
 ],
 "timing": [
  {
   "text": "Bans start on 1 January 2026 for window systems, noise screens and cover plates, and on 1 January 2024 for outdoor furniture.",
   "evidenceIds": [
    "e1",
    "e3",
    "e5",
    "e7"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Window systems: at least 30% recycled plastic on average over the plastic in the system from 1 January 2026.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "Non-transparent outdoor noise screens: at least 80% from 1 January 2026, of which at least half post-consumer.",
   "evidenceIds": [
    "e4"
   ]
  },
  {
   "text": "Cover plates for cables, gas pipes and other utilities: at least 50% from 1 January 2026 and 90% from 1 January 2028, at least half post-consumer.",
   "evidenceIds": [
    "e6"
   ]
  },
  {
   "text": "Outdoor furniture plastic parts: 80% from 1 January 2024 and 90% from 1 January 2026, of which at least 75% post-consumer.",
   "evidenceIds": [
    "e8"
   ]
  }
 ],
 "limitations": [
  "Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); arts. 5.3.19.1 and 5.3.22.1 are shown in versions from 23 July 2026, arts. 5.3.20.1 and 5.3.23.1 from 8 April 2024. The further paragraphs of each article (products already in use, existing stock, connecting elements of furniture) lie outside the batch and are quoted for the exceptions.",
  "Similar rules for municipal waste containers, compost bins and plant pots (arts. 5.3.16.1, 5.3.17.1, 5.3.18.1) were read and skipped as outside construction work.",
  "For Flie: a public-works site could keep the supplier's recycled-content certificate as a document; Flie does not verify product compliance.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarema-2012 p-9a7a65a950cb59f0350a5b23 (context)

```text
§2. Bestaande kunststoffen geluidsschermen die bestemd zijn voor openbare aanbestedingen en die al in gebruik genomen zijn voor 1 januari 2026, vallen niet onder het verbod, vermeld in paragraaf 1.
Kunststoffen geluidsschermen uit bestaande voorraden die aangekocht zijn voor de ingangsdatum van het verbod, vermeld in paragraaf 1, mogen nog onbeperkt in gebruik genomen worden na de ingang van het verbod.
```

### flemish-vlarema-2012 p-4ffe920c5aea79c2df0f742d (cited)

```text
§1. Het gebruik van kunststoffen raamsystemen, aanbesteed door de gemeentelijke, provinciale en Vlaamse overheid, die niet gedeeltelijk geproduceerd zijn op basis van gerecycleerde kunststoffen, is verboden vanaf 1 januari 2026.
De kunststoffen raamsystemen moeten gemiddeld over de totale hoeveelheid kunststoffen in het raamsysteem, voor minimaal 30% uit gerecycleerde kunststoffen bestaan vanaf 1 januari 2026.
Bij het inzetten van gerecycleerde kunststoffen moet het gedeclareerde gehalte aan gerecycleerde kunststoffen bewezen worden door een certificatie, zoals QA-CER of gelijkwaardig, dat uitgereikt wordt door een geaccrediteerde instelling die de oorsprong en het gehalte aan gerecycleerde kunststoffen in de kunststoffen raamprofielen garandeert.
```

### flemish-vlarema-2012 p-9fc46c872120638ce464ec78 (context)

```text
§3. Bestaande kunststoffen raamsystemen die bestemd zijn voor openbare aanbestedingen en die al in gebruik genomen zijn voor 1 januari 2026, vallen niet onder het verbod, vermeld in paragraaf 1.
Kunststoffen raamsystemen uit bestaande voorraden die aangekocht zijn voor de ingangsdatum van het verbod, vermeld in paragraaf 1, mogen nog onbeperkt in gebruik genomen worden na de ingang van het verbod.
```

### flemish-vlarema-2012 p-69e118b9bcb744ad25d144f0 (context)

```text
§3. Bestaande kunststoffen rolcontainers voor afval die in gebruik genomen zijn voor 1 januari 2024, vallen niet onder het verbod, vermeld in paragraaf 1.
Kunststoffen rolcontainers voor afval uit bestaande voorraden die aangekocht zijn voor de ingangsdatum van het verbod, vermeld in paragraaf 1, mogen nog onbeperkt in gebruik genomen worden na de ingang van het verbod.
```

### flemish-vlarema-2012 p-023c899f98bd24351453ddcc (cited)

```text
§1. Het gebruik van niet-transparante kunststoffen geluidsschermen voor buitentoepassingen, aanbesteed door de gemeentelijke, provinciale en Vlaamse overheid, die niet worden geproduceerd op basis van gerecycleerde kunststoffen, is verboden vanaf 1 januari 2026.
Het minimale gehalte aan gerecycleerde kunststoffen is vastgelegd op 80% vanaf 1 januari 2026, waarvan minstens de helft bestaat uit postconsumerkunststoffen.
Bij het inzetten van gerecycleerde kunststoffen moet het gedeclareerde gehalte aan gerecycleerde kunststoffen bewezen worden door een certificatie, zoals QA-CER of gelijkwaardig, dat uitgereikt wordt door een geaccrediteerde instelling, die de oorsprong en het gehalte aan gerecycleerde kunststoffen in de kunststoffen geluidsschermen garandeert.
```

### flemish-vlarema-2012 p-6f9960d26fff1046f99b9a9d (context)

```text
§3. Bestaand meubilair met kunststoffen onderdelen voor de openbare buitenruimte dat al in gebruik genomen is voor 1 januari 2024, valt niet onder het verbod, vermeld in paragraaf 1.
Meubilair met kunststoffen onderdelen uit bestaande voorraden dat aangekocht is voor de ingangsdatum van het verbod, vermeld in paragraaf 1, mag nog onbeperkt in gebruik genomen worden na de ingang van het verbod.
```

### flemish-vlarema-2012 p-129b9a761ec22e85f6c76a95 (cited)

```text
§1. Het gebruik van kunststoffen afdekplaten voor kabels, gasleidingen en andere nutsvoorzieningen in buitentoepassingen, aanbesteed door de gemeentelijke, provinciale en Vlaamse overheid, die niet worden geproduceerd op basis van gerecycleerde kunststoffen, is verboden vanaf 1 januari 2026.
Het minimaal gehalte aan gerecycleerde kunststoffen is vastgelegd op:
1° 50% vanaf 1 januari 2026, waarvan minstens de helft bestaande uit postconsumer kunststoffen.
2° 90% vanaf 1 januari 2028, waarvan minstens de helft bestaande uit postconsumer kunststoffen.
Bij het inzetten van gerecycleerde kunststoffen moet het gedeclareerde gehalte aan gerecycleerde kunststoffen bewezen worden door een certificatie, zoals QA-CER of gelijkwaardig, dat uitgereikt wordt door een geaccrediteerde instelling die de oorsprong en het gehalte aan gerecycleerde kunststoffen in de afdekplaten voor kabels, gasleidingen en andere nutsvoorzieningen garandeert.
```

### flemish-vlarema-2012 p-ac58d1ddf9d4c42c968b12ab (context)

```text
§2. Bestaande kunststoffen afdekplaten voor kabels, gasleidingen en andere nutsvoorzieningen in buitentoepassingen die bestemd zijn voor openbare aanbestedingen en die al in gebruik genomen zijn voor 1 januari 2026, vallen niet onder het verbod, vermeld in paragraaf 1.
Kunststoffen afdekplaten voor kabels, gasleidingen en andere nutsvoorzieningen voor buitentoepassingen uit bestaande voorraden, die aangekocht zijn voor de ingangsdatum van het verbod, vermeld in paragraaf 1, mogen nog onbeperkt in gebruik genomen worden na de ingang van het verbod.
```

### flemish-vlarema-2012 p-2bd2dcd42a2c8b8febd73719 (context)

```text
§2. Kweekpotten, plantentrays en kweektrays die als verpakking worden ingezet, vallen niet onder het verbod.
Bestaande kweekpotten, plantentrays en kweektrays die voor een eerste keer in gebruik genomen zijn voor 1 januari 2024, vallen niet onder het verbod, vermeld in paragraaf 1.
Kunststoffen kweekpotten, plantentrays en kweektrays uit bestaande voorraden die aangekocht zijn voor de ingangsdatum van het verbod, vermeld in paragraaf 1, mogen nog onbeperkt in gebruik genomen worden na de ingang van het verbod.
```

### flemish-vlarema-2012 p-bf2e0a67fbd5da12169a03a8 (cited)

```text
§1. Het gebruik van meubilair met kunststoffen onderdelen in de openbare buitenruimte, waarbij de kunststofonderdelen niet geproduceerd zijn op basis van gerecycleerde kunststoffen, is verboden vanaf 1 januari 2024.
Het minimale gehalte aan gerecycleerde kunststoffen is vastgelegd op:
1° 80% vanaf 1 januari 2024, en van dit percentage moet minstens 75% bestaan uit postconsumerkunststoffen;
2° 90% vanaf 1 januari 2026, waarvan minstens 75% bestaand uit postconsumerkunststoffen.
Bij het inzetten van gerecycleerde kunststoffen moet het gedeclareerde gehalte aan gerecycleerde kunststoffen bewezen worden door een certificatie, zoals QA-CER of gelijkwaardig, dat uitgereikt wordt door een geaccrediteerde instelling die de oorsprong en het gehalte aan gerecycleerde kunststoffen in de kunststofonderdelen van het meubilair garandeert.
```

### flemish-vlarema-2012 p-5ca9aa0e3f5e75480040c254 (context)

```text
§2. Verbindingselementen in kunststof die bestemd zijn om de verschillende onderdelen van het meubilair met elkaar te verbinden tot één structureel geheel, vallen niet onder het verbod, vermeld in paragraaf 1.
```

### flemish-vlarema-2012 p-a7e51d92849ecc4672494e6d (context)

```text
De eigenaar van een toegankelijke constructie met risicobouwjaar hoeft niet te beschikken over een geldig asbestinventarisattest als de grondoppervlakte van die constructie kleiner is dan 20 m2. Als meerdere toegankelijke constructies met risicobouwjaar aanwezig zijn, moet de som van de grondoppervlaktes kleiner dan 20 m2 zijn. Onder grondoppervlakte wordt verstaan: de loodrechte, horizontale projectie op het maaiveld van het dak gemeten aan de buitenzijden.
In afwijking van het eerste lid moet een eigenaar van een toegankelijke constructie met risicobouwjaar met een grondoppervlakte kleiner dan 20 m², die deel uitmaakt van een grotere toegankelijke constructie met een grondoppervlakte gelijk aan of groter dan 20 m², beschikken over een asbestinventarisattest.
```

### flemish-vlarema-2012 p-22969dfd71cc5b3ab9791d3f (context)

```text
§1. Het gebruik van ondergrondse drukloze buizen met een diameter van 110 mm tot en met 400 mm voor de afvoer van regen- en afvalwater die zijn geproduceerd uit pvc, aanbesteed door de gemeentelijke, provinciale en Vlaamse overheid, en die niet worden geproduceerd op basis van gerecycleerde kunststoffen, is verboden vanaf 1 januari 2027.
Het minimale gehalte aan gerecycleerde kunststoffen is vastgelegd op:
1° 5% vanaf 1 januari 2027, volledig bestaand uit postconsumer-pvc;
2° 10% vanaf 1 januari 2030, volledig bestaand uit postconsumer-pvc.
Als gerecycleerde kunststoffen worden gebruikt, wordt het gedeclareerde gehalte aan gerecycleerde kunststoffen bewezen door een certificatie, zoals QA-CER of gelijkwaardig, die uitgereikt wordt door een geaccrediteerde instelling die de oorsprong en het gehalte aan gerecycleerde kunststoffen in de kunststoffen buizen voor de afvoer van regenwater en afvalwater garandeert.
```

