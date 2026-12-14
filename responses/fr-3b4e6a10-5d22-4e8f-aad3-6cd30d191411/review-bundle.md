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
  "seconds": 9.0,
  "detail": "run by the remote factory executor at 0a18e46e886925aaea29efdfad387af7dbdee122"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.8,
  "detail": "run by the remote factory executor at 0a18e46e886925aaea29efdfad387af7dbdee122"
 }
]
```

## lk-101215c9-7205-41a6-877d-2d51e4fc48ae

- inputSha256: `08158634fc62f922724a2ce5d8f9b7cb1fcbb02bee94c4e2356a59c5356dd872`
- dependencyDigests: `{"lk-56844d6f-1f54-4af3-a418-7cb377ecacdf": "2a6ddce90190252ca51d48ce4257681211ca88787e399f1d8a2e224425e55b4c", "lk-bf4f2fb3-ed15-474d-8b0d-09327e638d9d": "5f5b15a52514850b4cae3f985d91aea7891cd542656b3f7c9e0d6e79cb3d544c"}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-101215c9-7205-41a6-877d-2d51e4fc48ae",
 "kind": "obligation",
 "title": "Soil Decree art. 22, last paragraph (current version from 20 July 2024; the future version, commencement unknown, keeps this wording): by derogation from the first paragraph, the duty to remediate rests by operation of law on the person OVAM summoned to carry out a descriptive soil investigation if that investigation shows serious historical soil contamination that arose on the land concerned, without prejudice to the art. 23 exemption; if that person then obtains a full or partial exemption under art. 23, OVAM's powers under the first and second paragraphs (summons and term) revive",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-13bb05c1-4dc9-4261-abea-04c747b06c05"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-b456f89019a75ff3a172411b",
   "versionId": "1510477",
   "versionStart": "2024-07-20",
   "versionEnd": "2999-12-31",
   "quote": "In afwijking van het eerste lid rust de verplichting tot bodemsanering van rechtswege op de persoon die door de OVAM is aangemaand om een beschrijvend bodemonderzoek uit te voeren als dat bodemonderzoek een ernstige historische bodemverontreiniging tot stand gekomen op de betreffende grond aantoont, met behoud van de toepassing van de vrijstellingsregeling, vermeld in artikel 23."
  },
  {
   "id": "e2",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-b456f89019a75ff3a172411b",
   "versionId": "1510477",
   "versionStart": "2024-07-20",
   "versionEnd": "2999-12-31",
   "quote": "Als de aangemaande persoon conform artikel 23 na het beschrijvend bodemonderzoek vrijstelling van de verplichting tot bodemsanering verkrijgt die van rechtswege op hem rust, herneemt de OVAM haar bevoegdheid, vermeld in het eerste en tweede lid. Dat is ook het geval als de aangemaande persoon voor een deel van de verontreiniging een vrijstelling verkrijgt."
  },
  {
   "id": "e3",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-f39aeb08677712aacede904c",
   "versionId": "1248590",
   "versionStart": "2015-01-01",
   "versionEnd": "2999-12-31",
   "quote": "§ 1. De exploitant is niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden:\n1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;\n2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij exploitant op de grond werd."
  },
  {
   "id": "e4",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-f39aeb08677712aacede904c",
   "versionId": "1248590",
   "versionStart": "2015-01-01",
   "versionEnd": "2999-12-31",
   "quote": "De bepalingen van het eerste en tweede lid zijn van overeenkomstige toepassing op de gebruiker."
  },
  {
   "id": "e5",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-7dbe95c7eaeb0dff7894f8cc",
   "versionId": "1248590",
   "versionStart": "2015-01-01",
   "versionEnd": "2999-12-31",
   "quote": "§ 2. De eigenaar is niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is, dat hij cumulatief voldoet aan de volgende voorwaarden :"
  },
  {
   "id": "e6",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-f3ecca7de2875d3d2b33a305",
   "versionId": "1248590",
   "versionStart": "2015-01-01",
   "versionEnd": "2999-12-31",
   "quote": "§ 3. In afwijking van de bepalingen van § 1 en § 2 is de persoon, vermeld in artikel 22, alsnog verplicht het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie, gebruik of eigendom had."
  },
  {
   "id": "e7",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-e287476522d8097d5552494e",
   "versionId": "1505113",
   "versionStart": "2024-06-22",
   "versionEnd": "",
   "quote": "27° rechtsvoorganger : rechtspersoon die rechtstreeks of onrechtstreeks verbonden is met een andere rechtspersoon door wettelijke rechtsopvolging, via fusie, splitsing, met fusie of splitsing gelijkgestelde verrichtingen, inbreng of overdracht van een algemeenheid, inbreng of overdracht van een bedrijfstak, of enige gelijkaardige rechtsfiguur."
  }
 ],
 "actor": {
  "text": "The person OVAM summoned under art. 22 to carry out a descriptive soil investigation.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Bears the duty to carry out soil remediation by operation of law (van rechtswege), without a further summons.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "The descriptive soil investigation shows serious historical soil contamination that arose on the land concerned.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Without prejudice to the exemption scheme of art. 23: the operator (art. 23, § 1), the user (§ 1, applied correspondingly) or the owner (§ 2, with its own conditions) is not obliged to remediate where OVAM finds the exemption conditions met, in full or for part of the contamination. If the summoned person obtains such exemption after the investigation, OVAM resumes its power under the first and second paragraphs (summons and term) for the contamination concerned.",
   "evidenceIds": [
    "e2",
    "e3",
    "e4",
    "e5"
   ]
  },
  {
   "text": "Limit to the exemption (art. 23, § 3): by derogation from §§ 1 and 2, the person referred to in art. 22 remains obliged to carry out the descriptive soil investigation or the remediation where OVAM shows that a legal predecessor caused the contamination or that it arose while a legal predecessor operated, used or owned the land. A 'rechtsvoorganger' (legal predecessor, art. 2, 27°, version from 22 June 2024) is a legal person linked directly or indirectly to another legal person by legal succession through merger, split, operations treated as merger or split, contribution or transfer of a universality or of a branch of activity, or a similar legal form; on this wording a former operator, user or owner without such a link is not a legal predecessor.",
   "evidenceIds": [
    "e6",
    "e7"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Version dates are publisher metadata, not verified legal applicability. The current Codex version quoted here (version 1510477) is dated from 20 July 2024 with the publisher end 2999-12-31; the future version from the Codex ToekomstigeArtikelVersies list (version 1429111) carries the publisher start 3000-01-01, with the publisher metadata condition 'DateToBeDeterminedByFlemishGovernment'. Its commencement is unknown; it is not presented as current law. The authentic Belgian Official Gazette text, the amending act behind the future version and any amendment after the archive date were not read.",
  "Version comparison: the text of art. 22, last paragraph in the future version (version 1429111, passage p-266d10bbe0f0f19cfcd7d3b1, publisher start 3000-01-01, commencement unknown) is identical to the current version (version 1510477) quoted here; the future version keeps the same wording. It is deliberately not quoted as evidence so that this record describes the current text only. The only difference found in the article is the removal of the appeal to the Flemish Government under arts. 153-155 (recorded in a separate amendment record).",
  "Reading 'for the contamination concerned' in the exception reflects the second sentence ('Dat is ook het geval als de aangemaande persoon voor een deel van de verontreiniging een vrijstelling verkrijgt'); the text does not state whom OVAM then summons, which follows from the first paragraph.",
  "Negative scenario: if the descriptive investigation shows no serious historical contamination, or shows that it arose on other land (for example contamination that spread onto the land from elsewhere), no remediation duty arises by operation of law under this paragraph.",
  "Chapter headings are not in the archived Codex JSON. That arts. 9-18 govern new soil contamination (arisen after 28 October 1995, art. 2, 6°) and arts. 19-26 historical soil contamination (arisen before 29 October 1995, art. 2, 7°) is inferred from art. 10, § 1 ('bij nieuwe bodemverontreiniging') and from art. 22's reference to historical contamination under art. 19; mixed contamination is allocated to one regime under art. 27 (not quoted).",
  "Construction relevance and its limit: a construction or field-service company is concerned most clearly where it operates a permit- or notification-bound installation or activity on its own yard or depot, holds a lease or other real or personal right on land, or owns land. Whether a contractor that only carries out works on a client's land is a 'gebruiker' (art. 2, 17°) is not settled by the archived text and is treated as unknown.",
  "Art. 132 (water-bottom contamination): the archive lists version 1505144 (passage p-d9dc8fd43804ca0f0b80fb8f) among future versions, but its publisher start is 6 December 2026 with start condition 'SpecifiedDate', and the previous version 1248663 ends 5 December 2026, so by publisher metadata version 1505144 applies from 6 December 2026. Its § 1 places the remediation duty for the contamination of art. 130, § 2 on the water-bottom manager; where the water-bottom investigation establishes on which land the contamination arose, on the person referred to in art. 22 (second paragraph); and where it establishes the land of origin of only part of the contamination, jointly on the water-bottom manager and the person or persons referred to in art. 22, pre-financed according to a distribution key OVAM sets; all interested parties may appeal OVAM's decision on that key to the Flemish Government under arts. 153 to 155 (third and fourth paragraphs). Not researched further here.",
  "Exceptions checked in arts. 19, 22, 23, 25, 27, 110 and 132.",
  "LR5 improvement 2026-12-11: the art. 132 note was corrected: version 1505144 is dated from 6 December 2026 and is not a future-only version; its joint duty for partly traced water-bottom contamination is now mentioned.",
  "LR5 improvement 2026-12-11: the art. 23 exception now names the owner's exemption (art. 23, § 2) and its application to the user (§ 1, last paragraph) besides the operator's (§ 1), and adds the art. 23, § 3 limit (legal predecessor), all in the version from 1 January 2015 (Codex 1248590). The owner's three conditions and the pre-1993 private-use rule of § 2 are not restated here.",
  "LR5 improvement 2026-12-11: the art. 23, § 3 exception now gives the definition of 'rechtsvoorganger' in art. 2, 27° (version from 22 June 2024, Codex 1505113, quoted as e7), replacing the earlier statement that the term was not defined in the passages read; DEPENDS_ON edges were added to the operator's (lk-56844d6f-1f54-4af3-a418-7cb377ecacdf) and the user's (lk-bf4f2fb3-ed15-474d-8b0d-09327e638d9d) art. 23, § 1 exemption records. The owner's art. 23, § 2 exemption has no separate record, so no edge is given for it.",
  "No executable rule, eligibility determination or government submission."
 ],
 "relationships": [
  {
   "type": "DEPENDS_ON",
   "target": "lk-56844d6f-1f54-4af3-a418-7cb377ecacdf",
   "evidenceIds": [
    "e1",
    "e2",
    "e3"
   ],
   "note": "The paragraph applies 'met behoud van de toepassing van de vrijstellingsregeling, vermeld in artikel 23', and OVAM's power revives when the summoned person obtains an exemption 'conform artikel 23'; the operator's exemption (art. 23, § 1) is recorded in the target."
  },
  {
   "type": "DEPENDS_ON",
   "target": "lk-bf4f2fb3-ed15-474d-8b0d-09327e638d9d",
   "evidenceIds": [
    "e1",
    "e2",
    "e4"
   ],
   "note": "The same art. 23 exemption scheme covers the user through art. 23, § 1, third paragraph, recorded in the target."
  }
 ]
}
```

### flemish-soil-decree-2006 p-09ebf02a9f42d7279c66e14b (context)

```text
...
```

### flemish-soil-decree-2006 p-b456f89019a75ff3a172411b (cited)

```text
Als de OVAM van oordeel is dat een historische bodemverontreiniging als vermeld in artikel 19, aan een beschrijvend bodemonderzoek of prioritair aan bodemsanering moet worden onderworpen, maant de OVAM de volgende persoon aan tot uitvoering ervan:
1° als op de grond waar de bodemverontreiniging tot stand is gekomen, een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de exploitant vermeld in titel V;
2° bij gebrek aan een exploitant, of als de exploitant vrijgesteld is van de verplichting met toepassing van artikel 23, § 1: de gebruiker van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant vrijgesteld is van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de gebruiker op dat deel van de bodemverontreiniging;
3° bij gebrek aan een exploitant en gebruiker, of als de exploitant en gebruiker vrijgesteld zijn van de verplichting met toepassing van artikel 23, § 1: de eigenaar van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant en de gebruiker vrijgesteld zijn van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de eigenaar op dat deel van de bodemverontreiniging.
De OVAM kan de termijn bepalen waarin het beschrijvend bodemonderzoek wordt uitgevoerd en het bodemsaneringsproject wordt opgesteld, en waarin het verslag van het beschrijvend bodemonderzoek en het bodemsaneringsproject aan haar wordt bezorgd.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in het eerste en tweede lid, beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
In afwijking van het eerste lid rust de verplichting tot bodemsanering van rechtswege op de persoon die door de OVAM is aangemaand om een beschrijvend bodemonderzoek uit te voeren als dat bodemonderzoek een ernstige historische bodemverontreiniging tot stand gekomen op de betreffende grond aantoont, met behoud van de toepassing van de vrijstellingsregeling, vermeld in artikel 23. Als de aangemaande persoon conform artikel 23 na het beschrijvend bodemonderzoek vrijstelling van de verplichting tot bodemsanering verkrijgt die van rechtswege op hem rust, herneemt de OVAM haar bevoegdheid, vermeld in het eerste en tweede lid. Dat is ook het geval als de aangemaande persoon voor een deel van de verontreiniging een vrijstelling verkrijgt.
```

### flemish-soil-decree-2006 p-743fb1bd6d5a1f144d8aee4c (context)

```text
§1. In het kader van de samenvoeging van gemeenten, ter uitvoering van deel 2, titel 8, van het decreet van 22 december 2017 over het lokaal bestuur, kunnen risicogronden overgedragen worden zonder dat voorafgaandelijk aan de verplichtingen, vermeld in artikel 102 tot en met 115, moet worden voldaan.
De nieuwe gemeente voert de volgende verplichtingen uit na de samenvoeging van de gemeenten:
1° de uitvoering van een oriënterend bodemonderzoek op de overgedragen risicogronden en de indiening van het verslag ervan bij de OVAM. Het oriënterend bodemonderzoek wordt uitgevoerd en het verslag ervan wordt bij de OVAM ingediend binnen drie jaar na de datum van de samenvoeging van de gemeenten;
2° als conform artikel 104, §1, of artikel 109, §1, een beschrijvend bodemonderzoek noodzakelijk is: de uitvoering van het beschrijvend bodemonderzoek en de indiening van het verslag ervan bij de OVAM binnen de termijn die de OVAM bepaalt;
3° als conform artikel 104, §2, of artikel 109, §2, bodemsanering noodzakelijk is: de uitvoering van de bodemsanering binnen de termijn die de OVAM bepaalt.
Binnen één jaar na de samenvoeging van de gemeenten maakt de nieuwe gemeente een inventaris op van al haar risicogronden die vallen onder de respectieve verplichtingen, vermeld in het tweede lid, en bezorgt ze de inventaris aan de OVAM.
```

### flemish-soil-decree-2006 p-805781e70a875e078c999b03 (context)

```text
...
```

### flemish-soil-decree-2006 p-f39aeb08677712aacede904c (cited)

```text
§ 1. De exploitant is niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden:
1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij exploitant op de grond werd.
Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de exploitant voor een deel van de bodemverontreiniging cumulatief aan de vrijstellingsvoorwaarden voldoet, wordt de exploitant voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht.
De bepalingen van het eerste en tweede lid zijn van overeenkomstige toepassing op de gebruiker.
```

### flemish-soil-decree-2006 p-7dbe95c7eaeb0dff7894f8cc (context)

```text
§ 2. De eigenaar is niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is, dat hij cumulatief voldoet aan de volgende voorwaarden :
1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij eigenaar van de grond werd;
3° hij was niet op de hoogte en behoorde niet op de hoogte te zijn van de bodemverontreiniging op het ogenblik dat hij eigenaar van de grond werd. De Vlaamse Regering kan bepalen met welke elementen rekening moet worden gehouden bij de beoordeling of de eigenaar niet op de hoogte was of niet op de hoogte behoorde te zijn van de bodemverontreiniging op het ogenblik van de verwerving.
De eigenaar die, hoewel hij van de bodemverontreiniging op de hoogte was of behoorde te zijn, voor 1 januari 1993 een verontreinigde grond heeft verworven, is eveneens niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat hij de verontreiniging niet zelf heeft veroorzaakt en dat hij de grond sinds de verwerving enkel heeft aangewend voor particulier gebruik.
Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de eigenaar voor een deel van de bodemverontreiniging cumulatief aan de vrijstellingsvoorwaarden voldoet, wordt de eigenaar voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht.
```

### flemish-soil-decree-2006 p-f3ecca7de2875d3d2b33a305 (context)

```text
§ 3. In afwijking van de bepalingen van § 1 en § 2 is de persoon, vermeld in artikel 22, alsnog verplicht het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie, gebruik of eigendom had.
```

### flemish-soil-decree-2006 p-14c2349752953b82f8752a96 (context)

```text
§ 4. Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in § 1 tot en met § 3, een beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-738557e9295bff3d017b7c6b (context)

```text
16° ...;
17° gebruiker :
a) natuurlijke of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op een grond, met uitzondering van de eigenaar;
b) vereniging van mede-eigenaars in het kader van een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
18° overdracht van gronden :
a) de overdracht onder levenden van het eigendomsrecht op een grond;
b) het vestigen onder levenden van een recht van vruchtgebruik, een erfpacht of een opstalrecht op een grond, alsmede het onder de levenden beëindigen van deze op voormelde wijze gevestigde rechten;
c) het aangaan of het beëindigen van een concessie op een grond;
d) de overdracht van het eigendomsrecht op een grond en de beëindiging van een recht als vermeld in b) of c), ingevolge de ontbinding van een rechtspersoon;
e) de overdracht onder levenden van een recht als vermeld in b) of c) ;
f) de fusie van rechtspersonen, de splitsing van rechtspersonen en de met fusie of splitsing gelijkgestelde verrichtingen waarbij de rechtspersoon of de rechtspersonen waarvan het vermogen zal overgaan eigenaar is van grond of houder is van een recht als vermeld in b) of c) ;
g) de inbreng of de overdracht van een algemeenheid of een bedrijfstak, voor zover daartoe een recht als vermeld in a), b) of c), behoort;
h) het opstellen van de basisakte van het gebouw of van de groep van gebouwen, vermeld in artikel 3.85 van het Burgerlijk Wetboek, en het acteren van de instemming van de mede-eigenaars met de afwijking, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
In afwijking van de voorgaande bepalingen worden niet beschouwd als een overdracht van gronden :
a) de inbreng in een gemeenschappelijk huwelijksvermogen van een recht, als vermeld in het eerste lid, a), b) of c) ;
b) de rechtshandelingen en rechtsfeiten, vermeld in het eerste lid, met betrekking tot nutsleidingen, en de rechtshandelingen en rechtsfeiten, vermeld in het eerste lid, met betrekking tot aanhorigheden van nutsleidingen, voor zover in die aanhorigheden geen risico-inrichting gevestigd is of was;
c) de overdracht, het vestigen of het aangaan van een recht als vermeld in het eerste lid, met betrekking tot een grond uitsluitend voor het oprichten of het gebruik van een opstal die voor de toepassing van dit decreet niet beschouwd wordt als grond in de zin van artikel 2, 9°, en het beëindigen van een recht als vermeld in het eerste lid, met betrekking tot een grond waarop in het kader van dat recht uitsluitend een opstal gevestigd is of was die voor de toepassing van dit decreet niet beschouwd wordt als grond in de zin van artikel 2, 9°;
d) de onteigening van gronden;
19° overeenkomsten betreffende de overdracht van gronden : alle overeenkomsten die een overdracht van grond in de zin van 18° tot voorwerp hebben, evenals :
a) de inbreng in een rechtspersoon van een recht als vermeld in 18°, eerste lid, a), b) of c) ;
```

### flemish-soil-decree-2006 p-e287476522d8097d5552494e (cited)

```text
b) het fusievoorstel en splitsingsvoorstel waarbij de rechtspersoon of de rechtspersonen waarvan het vermogen zal overgaan, eigenaar is van grond of houder is van een recht als vermeld in 18°, eerste lid, b) of c) ;
c) het voorstel van inbreng of overdracht van algemeenheid of van inbreng of overdracht van een bedrijfstak, voor zover daartoe een recht als vermeld in 18°, eerste lid, a), b) of c), behoort;
d) het opstellen van de basisakte van het gebouw of van de groep van gebouwen, vermeld in artikel 3.85 van het Burgerlijk Wetboek, en het acteren van de instemming van de mede-eigenaars met de afwijking, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
20° behandelen van bodemverontreiniging : wegnemen, neutraliseren, immobiliseren, isoleren of afschermen van de bodemverontreiniging;
21° bodemsanering : behandelen van bodemverontreiniging door :
a) het opstellen van een bodemsaneringsproject of een beperkt bodemsaneringsproject;
b) het uitvoeren van bodemsaneringswerken;
c) het uitvoeren van een eindevaluatieonderzoek;
22° bodemsaneringswerken : werken ter uitvoering van een bodemsaneringsproject of van een beperkt bodemsaneringsproject;
23°...;
24° voorzorgsmaatregelen : maatregelen om mens of milieu tijdelijk te beschermen tegen de risico's van de bodemverontreiniging in afwachting van bodemsaneringswerken;
25° nazorg : maatregelen van bewaking, controle en zo nodig herstel om de mens of het milieu te blijven beschermen tegen de risico's van bodemverontreiniging na bodemsanering;
26° schadegeval : onvoorziene gebeurtenis die aanleiding geeft tot bodemverontreiniging;
27° rechtsvoorganger : rechtspersoon die rechtstreeks of onrechtstreeks verbonden is met een andere rechtspersoon door wettelijke rechtsopvolging, via fusie, splitsing, met fusie of splitsing gelijkgestelde verrichtingen, inbreng of overdracht van een algemeenheid, inbreng of overdracht van een bedrijfstak, of enige gelijkaardige rechtsfiguur. De vroegere waterbeheerder van een onbevaarbare waterloop wordt geacht rechtsvoorganger te zijn van de huidige waterbeheerder als laatstgenoemde waterbeheerder is geworden als gevolg van de herindeling van de waterloop op grond van een rangschikkingsbesluit overeenkomstig artikel 4 of 4bis van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen;
28° gemandateerde : diegene die op grond van een lastgeving of een gerechtelijke beslissing bevoegd is om handelingen te stellen met betrekking tot het onroerend vermogen van de aangewezen persoon;
29° code van goede praktijk : door de OVAM aanvaarde en voor het publiek toegankelijke geschreven regels met betrekking tot de activiteiten en maatregelen vermeld in dit decreet;
30° bodemsaneringsdeskundige : onafhankelijke deskundige erkend met toepassing van titel V, hoofdstuk 6, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
31° ...;
32° vermengde bodemverontreiniging: de bodemverontreiniging waarvoor verschillende personen als saneringsplichtige werden aangewezen, en waarbij niet exact kan worden bepaald voor welk deel van de bodemverontreiniging elke plichtige saneringsplichtig is, of waarbij dat wel kan worden bepaald, maar het niet mogelijk is om door het gebruik van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, voor elk deel van de bodemverontreiniging een afzonderlijk beschrijvend bodemonderzoek of een afzonderlijke bodemsanering uit te voeren;
33° bodemmaterialen: uitgegraven bodem, baggerspecie, ruimingsspecie, grondbrij en bentonietslib;
```

### flemish-soil-decree-2006 p-5c46604dca28804611dffb53 (context)

```text
34° uitgegraven bodem: bodemmateriaal dat afkomstig is van de uitgraving van de bodem;
35° baggerspecie: bodemmateriaal dat afkomstig is van het verdiepen, verbreden of onderhouden van bevaarbare waterlopen die behoren tot het openbare hydrografische net, of van de aanleg van nieuwe waterinfrastructuur, met inbegrip van kanalen, havens en dokken;
36° ruimingsspecie: bodemmateriaal dat afkomstig is van het verdiepen, verbreden of onderhouden van oppervlaktewateren als vermeld in het decreet van 18 juli 2003 betreffende het integraal waterbeleid en geen baggerspecie is;
37° grondbrij: bodemmateriaal dat afkomstig is van het triëren en het wassen van gewassen uit de volle grond;
38° bentonietslib: mengsel van uitgegraven bodem en bentoniet dat afkomstig is van toepassingen bij grond- en putboringen en grondwerken.
39° algemene verordening gegevensbescherming: de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming);
40° beheerder van de waterbodem:
a) de rechtspersoon die door of krachtens een wet of een decreet verantwoordelijk is voor het beheer van het oppervlaktewater, zoals gedefinieerd in artikel 1.1.3, §2, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, waarvan de bodem de waterbodem vormt;
b) bij gebrek aan rechtspersoon als vermeld in punt a), of als die rechtspersoon op basis van artikel 133 vrijstelling van de verplichting tot bodemsanering heeft bekomen: de natuurlijke persoon of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op de waterbodem, met uitzondering van de eigenaar.
Als de rechtspersoon, vermeld in punt a), voor een deel van de bodemverontreiniging vrijstelling van de verplichting tot bodemsanering heeft bekomen, wordt de natuurlijke persoon of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op de waterbodem, met uitzondering van de eigenaar, voor dat deel van de bodemverontreiniging als beheerder van de waterbodem beschouwd;
c) bij gebrek aan rechtspersoon als vermeld in punt a) en gebruiker als vermeld in punt b), of als die personen vrijstelling van de verplichting tot bodemsanering hebben bekomen: de eigenaar van de waterbodem.
Als de rechtspersoon, vermeld in punt a), en de persoon, vermeld in punt b), voor een deel van de bodemverontreiniging vrijstelling van de verplichting tot bodemsanering hebben bekomen, wordt de eigenaar van de waterbodem voor dat deel van de bodemverontreiniging als beheerder van de waterbodem beschouwd.
```

## lk-50adef83-ba29-4a8b-a881-01c7ac6e2b5f

- inputSha256: `00f840a683aa86b9632dd9e147e38b4afe96146f71365f0ab96bbeee6d70e821`
- dependencyDigests: `{"lk-56844d6f-1f54-4af3-a418-7cb377ecacdf": "2a6ddce90190252ca51d48ce4257681211ca88787e399f1d8a2e224425e55b4c", "lk-bf4f2fb3-ed15-474d-8b0d-09327e638d9d": "5f5b15a52514850b4cae3f985d91aea7891cd542656b3f7c9e0d6e79cb3d544c"}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-50adef83-ba29-4a8b-a881-01c7ac6e2b5f",
 "kind": "obligation",
 "title": "Soil Decree art. 22, first paragraph, 3° (current version from 20 July 2024; the future version, commencement unknown, keeps this wording): where there is neither operator nor user, or both are exempted under art. 23, § 1, OVAM summons the owner of the land where the historical soil contamination arose to carry out the descriptive soil investigation or priority remediation; where both are exempted for part of the contamination, the owner's remediation duty covers that part",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-13bb05c1-4dc9-4261-abea-04c747b06c05"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-b456f89019a75ff3a172411b",
   "versionId": "1510477",
   "versionStart": "2024-07-20",
   "versionEnd": "2999-12-31",
   "quote": "Als de OVAM van oordeel is dat een historische bodemverontreiniging als vermeld in artikel 19, aan een beschrijvend bodemonderzoek of prioritair aan bodemsanering moet worden onderworpen, maant de OVAM de volgende persoon aan tot uitvoering ervan:"
  },
  {
   "id": "e2",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-b456f89019a75ff3a172411b",
   "versionId": "1510477",
   "versionStart": "2024-07-20",
   "versionEnd": "2999-12-31",
   "quote": "3° bij gebrek aan een exploitant en gebruiker, of als de exploitant en gebruiker vrijgesteld zijn van de verplichting met toepassing van artikel 23, § 1: de eigenaar van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant en de gebruiker vrijgesteld zijn van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de eigenaar op dat deel van de bodemverontreiniging."
  },
  {
   "id": "e3",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-7dbe95c7eaeb0dff7894f8cc",
   "versionId": "1248590",
   "versionStart": "2015-01-01",
   "versionEnd": "2999-12-31",
   "quote": "§ 2. De eigenaar is niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is, dat hij cumulatief voldoet aan de volgende voorwaarden :\n1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;\n2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij eigenaar van de grond werd;\n3° hij was niet op de hoogte en behoorde niet op de hoogte te zijn van de bodemverontreiniging op het ogenblik dat hij eigenaar van de grond werd."
  },
  {
   "id": "e4",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-7dbe95c7eaeb0dff7894f8cc",
   "versionId": "1248590",
   "versionStart": "2015-01-01",
   "versionEnd": "2999-12-31",
   "quote": "De eigenaar die, hoewel hij van de bodemverontreiniging op de hoogte was of behoorde te zijn, voor 1 januari 1993 een verontreinigde grond heeft verworven, is eveneens niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat hij de verontreiniging niet zelf heeft veroorzaakt en dat hij de grond sinds de verwerving enkel heeft aangewend voor particulier gebruik."
  },
  {
   "id": "e5",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-7dbe95c7eaeb0dff7894f8cc",
   "versionId": "1248590",
   "versionStart": "2015-01-01",
   "versionEnd": "2999-12-31",
   "quote": "Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de eigenaar voor een deel van de bodemverontreiniging cumulatief aan de vrijstellingsvoorwaarden voldoet, wordt de eigenaar voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht."
  },
  {
   "id": "e6",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-f3ecca7de2875d3d2b33a305",
   "versionId": "1248590",
   "versionStart": "2015-01-01",
   "versionEnd": "2999-12-31",
   "quote": "§ 3. In afwijking van de bepalingen van § 1 en § 2 is de persoon, vermeld in artikel 22, alsnog verplicht het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie, gebruik of eigendom had."
  }
 ],
 "actor": {
  "text": "The owner (eigenaar) of the land where the historical soil contamination arose.",
  "evidenceIds": [
   "e2"
  ]
 },
 "action": {
  "text": "Is the person OVAM summons to carry out the descriptive soil investigation or priority soil remediation.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Only where there is neither an operator nor a user, or the operator and the user are exempted under art. 23, § 1.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "Where the operator and the user are exempted for part of the contamination, the owner's remediation duty rests on that part.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "OVAM considers that historical soil contamination under art. 19 must undergo a descriptive investigation or priority remediation.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The owner is not obliged where OVAM finds that it cumulatively meets the art. 23, § 2 conditions (not caused by it; arose before it became owner; did not know and ought not to have known on becoming owner), subject to art. 23, § 3.",
   "evidenceIds": [
    "e3",
    "e6"
   ]
  },
  {
   "text": "An owner that acquired contaminated land before 1 January 1993, even knowing or having to know of the contamination, is also not obliged if OVAM finds that it did not cause the contamination itself and has used the land since acquisition only for private use (particulier gebruik).",
   "evidenceIds": [
    "e4"
   ]
  },
  {
   "text": "Where OVAM finds that the owner meets the exemption conditions cumulatively for part of the contamination, the owner is exempted from the remediation duty for that part (art. 23, § 2, last paragraph).",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Version dates are publisher metadata, not verified legal applicability. The current Codex version quoted here (version 1510477) is dated from 20 July 2024 with the publisher end 2999-12-31; the future version from the Codex ToekomstigeArtikelVersies list (version 1429111) carries the publisher start 3000-01-01, with the publisher metadata condition 'DateToBeDeterminedByFlemishGovernment'. Its commencement is unknown; it is not presented as current law. The authentic Belgian Official Gazette text, the amending act behind the future version and any amendment after the archive date were not read.",
  "Version comparison: the text of art. 22, first paragraph, 3° in the future version (version 1429111, passage p-266d10bbe0f0f19cfcd7d3b1, publisher start 3000-01-01, commencement unknown) is identical to the current version (version 1510477) quoted here; the future version keeps the same wording. It is deliberately not quoted as evidence so that this record describes the current text only. The only difference found in the article is the removal of the appeal to the Flemish Government under arts. 153-155 (recorded in a separate amendment record).",
  "Chapter headings are not in the archived Codex JSON. That arts. 9-18 govern new soil contamination (arisen after 28 October 1995, art. 2, 6°) and arts. 19-26 historical soil contamination (arisen before 29 October 1995, art. 2, 7°) is inferred from art. 10, § 1 ('bij nieuwe bodemverontreiniging') and from art. 22's reference to historical contamination under art. 19; mixed contamination is allocated to one regime under art. 27 (not quoted).",
  "Construction relevance: a construction company or developer owning land in Flanders can be summoned as owner under 3° when no operator or user bears the duty.",
  "Art. 23, § 2 is quoted from its current archived version from 1 January 2015 (Codex 1248590, publisher end 2999-12-31). The archived future version (Codex 1429112, passage p-f01188d756941c2c63220eb9, commencement to be determined by the Flemish Government) retains the wording of §§ 1–3 and 5; only § 4 is replaced by '...'. This comparison does not establish the future version's legal commencement. The owner's exemption is not recorded as a separate proposition in this batch. A construction company owning land is unlikely to meet the private-use ground.",
  "Negative scenario: where a non-exempted user (for example a tenant) exists, OVAM summons the user (2°), not the owner.",
  "Art. 132 (water-bottom contamination): the archive lists version 1505144 (passage p-d9dc8fd43804ca0f0b80fb8f) among future versions, but its publisher start is 6 December 2026 with start condition 'SpecifiedDate', and the previous version 1248663 ends 5 December 2026, so by publisher metadata version 1505144 applies from 6 December 2026. Its § 1 places the remediation duty for the contamination of art. 130, § 2 on the water-bottom manager; where the water-bottom investigation establishes on which land the contamination arose, on the person referred to in art. 22 (second paragraph); and where it establishes the land of origin of only part of the contamination, jointly on the water-bottom manager and the person or persons referred to in art. 22, pre-financed according to a distribution key OVAM sets; all interested parties may appeal OVAM's decision on that key to the Flemish Government under arts. 153 to 155 (third and fourth paragraphs). Not researched further here.",
  "Exceptions checked in arts. 19, 22, 23, 25, 27, 110 and 132.",
  "Not covered here: the separate cost liability of whoever caused the contamination (art. 16; for historical contamination art. 25), the remediation duty's financing rules (arts. 13-15) and the separate investigation duties on the transfer of land (arts. 101 ff., with exemptions in arts. 105 and 110).",
  "LR5 improvement 2026-12-11: art. 22, first paragraph, 3° literally names two cases: no operator and no user, or both operator and user exempted under art. 23, § 1. The mixed case (no operator and an exempted user, or an exempted operator and no user) is not spelled out. Whether OVAM then summons the owner is an interpretation the archived text does not settle; it is unknown, not a negative result.",
  "LR5 improvement 2026-12-11: added the owner's partial exemption for part of the contamination (art. 23, § 2, last paragraph) to the exceptions.",
  "LR5 improvement 2026-12-11: the art. 132 note was corrected: version 1505144 is dated from 6 December 2026 and is not a future-only version; its joint duty for partly traced water-bottom contamination is now mentioned.",
  "LR5 improvement 2026-12-11: added DEPENDS_ON edges to the operator's (lk-56844d6f-1f54-4af3-a418-7cb377ecacdf) and the user's (lk-bf4f2fb3-ed15-474d-8b0d-09327e638d9d) art. 23, § 1 exemption records, and quoted art. 23, § 3 (version from 1 January 2015, Codex 1248590, e6) for the 'subject to art. 23, § 3' reference in the owner's exemption.",
  "No executable rule, eligibility determination or government submission."
 ],
 "relationships": [
  {
   "type": "DEPENDS_ON",
   "target": "lk-56844d6f-1f54-4af3-a418-7cb377ecacdf",
   "evidenceIds": [
    "e2"
   ],
   "note": "Art. 22, 3° applies 'als de exploitant en gebruiker vrijgesteld zijn van de verplichting met toepassing van artikel 23, § 1'; the operator's exemption is recorded in the target."
  },
  {
   "type": "DEPENDS_ON",
   "target": "lk-bf4f2fb3-ed15-474d-8b0d-09327e638d9d",
   "evidenceIds": [
    "e2"
   ],
   "note": "Art. 22, 3° also requires the user's exemption under art. 23, § 1, which applies to the user through its third paragraph, recorded in the target."
  }
 ]
}
```

### flemish-soil-decree-2006 p-09ebf02a9f42d7279c66e14b (context)

```text
...
```

### flemish-soil-decree-2006 p-b456f89019a75ff3a172411b (cited)

```text
Als de OVAM van oordeel is dat een historische bodemverontreiniging als vermeld in artikel 19, aan een beschrijvend bodemonderzoek of prioritair aan bodemsanering moet worden onderworpen, maant de OVAM de volgende persoon aan tot uitvoering ervan:
1° als op de grond waar de bodemverontreiniging tot stand is gekomen, een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de exploitant vermeld in titel V;
2° bij gebrek aan een exploitant, of als de exploitant vrijgesteld is van de verplichting met toepassing van artikel 23, § 1: de gebruiker van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant vrijgesteld is van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de gebruiker op dat deel van de bodemverontreiniging;
3° bij gebrek aan een exploitant en gebruiker, of als de exploitant en gebruiker vrijgesteld zijn van de verplichting met toepassing van artikel 23, § 1: de eigenaar van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant en de gebruiker vrijgesteld zijn van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de eigenaar op dat deel van de bodemverontreiniging.
De OVAM kan de termijn bepalen waarin het beschrijvend bodemonderzoek wordt uitgevoerd en het bodemsaneringsproject wordt opgesteld, en waarin het verslag van het beschrijvend bodemonderzoek en het bodemsaneringsproject aan haar wordt bezorgd.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in het eerste en tweede lid, beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
In afwijking van het eerste lid rust de verplichting tot bodemsanering van rechtswege op de persoon die door de OVAM is aangemaand om een beschrijvend bodemonderzoek uit te voeren als dat bodemonderzoek een ernstige historische bodemverontreiniging tot stand gekomen op de betreffende grond aantoont, met behoud van de toepassing van de vrijstellingsregeling, vermeld in artikel 23. Als de aangemaande persoon conform artikel 23 na het beschrijvend bodemonderzoek vrijstelling van de verplichting tot bodemsanering verkrijgt die van rechtswege op hem rust, herneemt de OVAM haar bevoegdheid, vermeld in het eerste en tweede lid. Dat is ook het geval als de aangemaande persoon voor een deel van de verontreiniging een vrijstelling verkrijgt.
```

### flemish-soil-decree-2006 p-743fb1bd6d5a1f144d8aee4c (context)

```text
§1. In het kader van de samenvoeging van gemeenten, ter uitvoering van deel 2, titel 8, van het decreet van 22 december 2017 over het lokaal bestuur, kunnen risicogronden overgedragen worden zonder dat voorafgaandelijk aan de verplichtingen, vermeld in artikel 102 tot en met 115, moet worden voldaan.
De nieuwe gemeente voert de volgende verplichtingen uit na de samenvoeging van de gemeenten:
1° de uitvoering van een oriënterend bodemonderzoek op de overgedragen risicogronden en de indiening van het verslag ervan bij de OVAM. Het oriënterend bodemonderzoek wordt uitgevoerd en het verslag ervan wordt bij de OVAM ingediend binnen drie jaar na de datum van de samenvoeging van de gemeenten;
2° als conform artikel 104, §1, of artikel 109, §1, een beschrijvend bodemonderzoek noodzakelijk is: de uitvoering van het beschrijvend bodemonderzoek en de indiening van het verslag ervan bij de OVAM binnen de termijn die de OVAM bepaalt;
3° als conform artikel 104, §2, of artikel 109, §2, bodemsanering noodzakelijk is: de uitvoering van de bodemsanering binnen de termijn die de OVAM bepaalt.
Binnen één jaar na de samenvoeging van de gemeenten maakt de nieuwe gemeente een inventaris op van al haar risicogronden die vallen onder de respectieve verplichtingen, vermeld in het tweede lid, en bezorgt ze de inventaris aan de OVAM.
```

### flemish-soil-decree-2006 p-f39aeb08677712aacede904c (context)

```text
§ 1. De exploitant is niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden:
1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij exploitant op de grond werd.
Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de exploitant voor een deel van de bodemverontreiniging cumulatief aan de vrijstellingsvoorwaarden voldoet, wordt de exploitant voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht.
De bepalingen van het eerste en tweede lid zijn van overeenkomstige toepassing op de gebruiker.
```

### flemish-soil-decree-2006 p-7dbe95c7eaeb0dff7894f8cc (cited)

```text
§ 2. De eigenaar is niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is, dat hij cumulatief voldoet aan de volgende voorwaarden :
1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij eigenaar van de grond werd;
3° hij was niet op de hoogte en behoorde niet op de hoogte te zijn van de bodemverontreiniging op het ogenblik dat hij eigenaar van de grond werd. De Vlaamse Regering kan bepalen met welke elementen rekening moet worden gehouden bij de beoordeling of de eigenaar niet op de hoogte was of niet op de hoogte behoorde te zijn van de bodemverontreiniging op het ogenblik van de verwerving.
De eigenaar die, hoewel hij van de bodemverontreiniging op de hoogte was of behoorde te zijn, voor 1 januari 1993 een verontreinigde grond heeft verworven, is eveneens niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat hij de verontreiniging niet zelf heeft veroorzaakt en dat hij de grond sinds de verwerving enkel heeft aangewend voor particulier gebruik.
Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de eigenaar voor een deel van de bodemverontreiniging cumulatief aan de vrijstellingsvoorwaarden voldoet, wordt de eigenaar voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht.
```

### flemish-soil-decree-2006 p-f3ecca7de2875d3d2b33a305 (context)

```text
§ 3. In afwijking van de bepalingen van § 1 en § 2 is de persoon, vermeld in artikel 22, alsnog verplicht het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie, gebruik of eigendom had.
```

### flemish-soil-decree-2006 p-14c2349752953b82f8752a96 (context)

```text
§ 4. Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in § 1 tot en met § 3, een beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

## lk-8bb33908-f61d-4dad-b179-d3ffab6be519

- inputSha256: `0d01184f3d00935e4453882a139eccd7cb1a30b256192d048abdef4bad54d805`
- dependencyDigests: `{"lk-56844d6f-1f54-4af3-a418-7cb377ecacdf": "2a6ddce90190252ca51d48ce4257681211ca88787e399f1d8a2e224425e55b4c"}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-8bb33908-f61d-4dad-b179-d3ffab6be519",
 "kind": "obligation",
 "title": "Soil Decree art. 22, first paragraph, 2° (current version from 20 July 2024; the future version, commencement unknown, keeps this wording): where there is no operator, or the operator is exempted under art. 23, § 1, OVAM summons the user (gebruiker) of the land where the historical soil contamination arose to carry out the descriptive soil investigation or priority remediation; where the operator is exempted for part of the contamination, the user's remediation duty covers that part",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-13bb05c1-4dc9-4261-abea-04c747b06c05"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-b456f89019a75ff3a172411b",
   "versionId": "1510477",
   "versionStart": "2024-07-20",
   "versionEnd": "2999-12-31",
   "quote": "Als de OVAM van oordeel is dat een historische bodemverontreiniging als vermeld in artikel 19, aan een beschrijvend bodemonderzoek of prioritair aan bodemsanering moet worden onderworpen, maant de OVAM de volgende persoon aan tot uitvoering ervan:"
  },
  {
   "id": "e2",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-b456f89019a75ff3a172411b",
   "versionId": "1510477",
   "versionStart": "2024-07-20",
   "versionEnd": "2999-12-31",
   "quote": "2° bij gebrek aan een exploitant, of als de exploitant vrijgesteld is van de verplichting met toepassing van artikel 23, § 1: de gebruiker van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant vrijgesteld is van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de gebruiker op dat deel van de bodemverontreiniging;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-738557e9295bff3d017b7c6b",
   "versionId": "1505113",
   "versionStart": "2024-06-22",
   "versionEnd": "",
   "quote": "17° gebruiker :\na) natuurlijke of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op een grond, met uitzondering van de eigenaar;\nb) vereniging van mede-eigenaars in het kader van een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-f39aeb08677712aacede904c",
   "versionId": "1248590",
   "versionStart": "2015-01-01",
   "versionEnd": "2999-12-31",
   "quote": "De bepalingen van het eerste en tweede lid zijn van overeenkomstige toepassing op de gebruiker."
  },
  {
   "id": "e5",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-f3ecca7de2875d3d2b33a305",
   "versionId": "1248590",
   "versionStart": "2015-01-01",
   "versionEnd": "2999-12-31",
   "quote": "§ 3. In afwijking van de bepalingen van § 1 en § 2 is de persoon, vermeld in artikel 22, alsnog verplicht het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie, gebruik of eigendom had."
  }
 ],
 "actor": {
  "text": "The user (gebruiker, art. 2, 17°) of the land where the historical soil contamination arose.",
  "evidenceIds": [
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Is the person OVAM summons to carry out the descriptive soil investigation or priority soil remediation.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Only where there is no operator, or the operator is exempted from the duty under art. 23, § 1.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "Where the operator is exempted for part of the contamination, the user's remediation duty rests on that part.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "OVAM considers that historical soil contamination under art. 19 must undergo a descriptive investigation or priority remediation.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The user is itself exempt where OVAM finds the art. 23, § 1 conditions met for it, applied mutatis mutandis (separate record), subject to art. 23, § 3.",
   "evidenceIds": [
    "e4",
    "e5"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Version dates are publisher metadata, not verified legal applicability. The current Codex version quoted here (version 1510477) is dated from 20 July 2024 with the publisher end 2999-12-31; the future version from the Codex ToekomstigeArtikelVersies list (version 1429111) carries the publisher start 3000-01-01, with the publisher metadata condition 'DateToBeDeterminedByFlemishGovernment'. Its commencement is unknown; it is not presented as current law. The authentic Belgian Official Gazette text, the amending act behind the future version and any amendment after the archive date were not read.",
  "Version comparison: the text of art. 22, first paragraph, 2° in the future version (version 1429111, passage p-266d10bbe0f0f19cfcd7d3b1, publisher start 3000-01-01, commencement unknown) is identical to the current version (version 1510477) quoted here; the future version keeps the same wording. It is deliberately not quoted as evidence so that this record describes the current text only. The only difference found in the article is the removal of the appeal to the Flemish Government under arts. 153-155 (recorded in a separate amendment record).",
  "Chapter headings are not in the archived Codex JSON. That arts. 9-18 govern new soil contamination (arisen after 28 October 1995, art. 2, 6°) and arts. 19-26 historical soil contamination (arisen before 29 October 1995, art. 2, 7°) is inferred from art. 10, § 1 ('bij nieuwe bodemverontreiniging') and from art. 22's reference to historical contamination under art. 19; mixed contamination is allocated to one regime under art. 27 (not quoted).",
  "Construction relevance and its limit: a construction or field-service company is concerned most clearly where it operates a permit- or notification-bound installation or activity on its own yard or depot, holds a lease or other real or personal right on land, or owns land. Whether a contractor that only carries out works on a client's land is a 'gebruiker' (art. 2, 17°) is not settled by the archived text and is treated as unknown.",
  "Negative scenario: where a non-exempted operator of a permit- or notification-bound installation is established on the land, OVAM summons that operator (1°), not the user.",
  "Art. 132 (water-bottom contamination): the archive lists version 1505144 (passage p-d9dc8fd43804ca0f0b80fb8f) among future versions, but its publisher start is 6 December 2026 with start condition 'SpecifiedDate', and the previous version 1248663 ends 5 December 2026, so by publisher metadata version 1505144 applies from 6 December 2026. Its § 1 places the remediation duty for the contamination of art. 130, § 2 on the water-bottom manager; where the water-bottom investigation establishes on which land the contamination arose, on the person referred to in art. 22 (second paragraph); and where it establishes the land of origin of only part of the contamination, jointly on the water-bottom manager and the person or persons referred to in art. 22, pre-financed according to a distribution key OVAM sets; all interested parties may appeal OVAM's decision on that key to the Flemish Government under arts. 153 to 155 (third and fourth paragraphs). Not researched further here.",
  "Exceptions checked in arts. 19, 22, 23, 25, 27, 110 and 132.",
  "Not covered here: the separate cost liability of whoever caused the contamination (art. 16; for historical contamination art. 25), the remediation duty's financing rules (arts. 13-15) and the separate investigation duties on the transfer of land (arts. 101 ff., with exemptions in arts. 105 and 110).",
  "LR5 improvement 2026-12-11: the art. 132 note was corrected: version 1505144 is dated from 6 December 2026 and is not a future-only version; its joint duty for partly traced water-bottom contamination is now mentioned.",
  "LR5 improvement 2026-12-11: added a DEPENDS_ON edge to the operator's art. 23, § 1 exemption record (lk-56844d6f-1f54-4af3-a418-7cb377ecacdf). The user's own exemption record (lk-bf4f2fb3-ed15-474d-8b0d-09327e638d9d) already carries an EXCEPTION_TO edge to this record, so no reverse edge is added.",
  "No executable rule, eligibility determination or government submission."
 ],
 "relationships": [
  {
   "type": "DEPENDS_ON",
   "target": "lk-56844d6f-1f54-4af3-a418-7cb377ecacdf",
   "evidenceIds": [
    "e2"
   ],
   "note": "Art. 22, 2° shifts the summons to the user 'als de exploitant vrijgesteld is van de verplichting met toepassing van artikel 23, § 1', the operator exemption recorded in the target."
  }
 ]
}
```

### flemish-soil-decree-2006 p-09ebf02a9f42d7279c66e14b (context)

```text
...
```

### flemish-soil-decree-2006 p-b456f89019a75ff3a172411b (cited)

```text
Als de OVAM van oordeel is dat een historische bodemverontreiniging als vermeld in artikel 19, aan een beschrijvend bodemonderzoek of prioritair aan bodemsanering moet worden onderworpen, maant de OVAM de volgende persoon aan tot uitvoering ervan:
1° als op de grond waar de bodemverontreiniging tot stand is gekomen, een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de exploitant vermeld in titel V;
2° bij gebrek aan een exploitant, of als de exploitant vrijgesteld is van de verplichting met toepassing van artikel 23, § 1: de gebruiker van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant vrijgesteld is van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de gebruiker op dat deel van de bodemverontreiniging;
3° bij gebrek aan een exploitant en gebruiker, of als de exploitant en gebruiker vrijgesteld zijn van de verplichting met toepassing van artikel 23, § 1: de eigenaar van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant en de gebruiker vrijgesteld zijn van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de eigenaar op dat deel van de bodemverontreiniging.
De OVAM kan de termijn bepalen waarin het beschrijvend bodemonderzoek wordt uitgevoerd en het bodemsaneringsproject wordt opgesteld, en waarin het verslag van het beschrijvend bodemonderzoek en het bodemsaneringsproject aan haar wordt bezorgd.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in het eerste en tweede lid, beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
In afwijking van het eerste lid rust de verplichting tot bodemsanering van rechtswege op de persoon die door de OVAM is aangemaand om een beschrijvend bodemonderzoek uit te voeren als dat bodemonderzoek een ernstige historische bodemverontreiniging tot stand gekomen op de betreffende grond aantoont, met behoud van de toepassing van de vrijstellingsregeling, vermeld in artikel 23. Als de aangemaande persoon conform artikel 23 na het beschrijvend bodemonderzoek vrijstelling van de verplichting tot bodemsanering verkrijgt die van rechtswege op hem rust, herneemt de OVAM haar bevoegdheid, vermeld in het eerste en tweede lid. Dat is ook het geval als de aangemaande persoon voor een deel van de verontreiniging een vrijstelling verkrijgt.
```

### flemish-soil-decree-2006 p-743fb1bd6d5a1f144d8aee4c (context)

```text
§1. In het kader van de samenvoeging van gemeenten, ter uitvoering van deel 2, titel 8, van het decreet van 22 december 2017 over het lokaal bestuur, kunnen risicogronden overgedragen worden zonder dat voorafgaandelijk aan de verplichtingen, vermeld in artikel 102 tot en met 115, moet worden voldaan.
De nieuwe gemeente voert de volgende verplichtingen uit na de samenvoeging van de gemeenten:
1° de uitvoering van een oriënterend bodemonderzoek op de overgedragen risicogronden en de indiening van het verslag ervan bij de OVAM. Het oriënterend bodemonderzoek wordt uitgevoerd en het verslag ervan wordt bij de OVAM ingediend binnen drie jaar na de datum van de samenvoeging van de gemeenten;
2° als conform artikel 104, §1, of artikel 109, §1, een beschrijvend bodemonderzoek noodzakelijk is: de uitvoering van het beschrijvend bodemonderzoek en de indiening van het verslag ervan bij de OVAM binnen de termijn die de OVAM bepaalt;
3° als conform artikel 104, §2, of artikel 109, §2, bodemsanering noodzakelijk is: de uitvoering van de bodemsanering binnen de termijn die de OVAM bepaalt.
Binnen één jaar na de samenvoeging van de gemeenten maakt de nieuwe gemeente een inventaris op van al haar risicogronden die vallen onder de respectieve verplichtingen, vermeld in het tweede lid, en bezorgt ze de inventaris aan de OVAM.
```

### flemish-soil-decree-2006 p-91b257234afbfd0f06fd8b1a (context)

```text
In dit decreet wordt verstaan onder :
1° bodem : vaste deel van de aarde met inbegrip van het grondwater, en de andere bestanddelen en organismen die er zich in bevinden;
2° waterbodem : waterbodem, zoals gedefinieerd in het decreet van 18 juli 2003 betreffende het integraal waterbeleid;
3° OVAM : Openbare Vlaamse Afvalstoffenmaatschappij;
4° bodemverontreiniging : aanwezigheid van stoffen of organismen, veroorzaakt door menselijke activiteiten, op of in de bodem of opstallen, die de kwaliteit van de bodem op rechtstreekse of onrechtstreekse wijze nadelig beïnvloeden of kunnen beïnvloeden;
5° ernstige bodemverontreiniging : bodemverontreiniging die een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu.
Bij de evaluatie van de ernst van de bodemverontreiniging wordt in concreto rekening gehouden met :
a) de kenmerken, functies, bestemmingen en eigenschappen van de bodem;
b) de aard en de concentratie van de verontreinigingsfactoren;
c) de mogelijkheid op verspreiding van de verontreinigingsfactoren;
6° nieuwe bodemverontreiniging : bodemverontreiniging die tot stand gekomen is na 28 oktober 1995;
7° historische bodemverontreiniging : bodemverontreiniging die tot stand gekomen is voor 29 oktober 1995;
8° gemengde bodemverontreiniging : bodemverontreiniging die tot stand gekomen is gedeeltelijk voor 29 oktober 1995 en gedeeltelijk na 28 oktober 1995;
9° grond : de bodem of de opstallen die zich op of in de bodem bevinden, met uitzondering van de opstallen die door de Vlaamse Regering worden bepaald;
10° verontreinigde gronden : gronden waar de bodemverontreiniging tot stand kwam en gronden waar de verontreinigende stoffen of organismen zich hebben verspreid of waar de bodemverontreiniging schadelijke gevolgen heeft;
11° grond waar de bodemverontreiniging tot stand kwam : grond waar een emissie plaatsvindt of heeft plaatsgevonden die rechtstreeks of onrechtstreeks de bodem heeft verontreinigd;
12° emissie : elke inbreng door de mens van verontreinigingsfactoren in de atmosfeer, de bodem of het water;
13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;
14° risico-inrichtingen : fabrieken, werkplaatsen, opslagplaatsen, machines, installaties, toestellen en handelingen die een verhoogd risico op bodemverontreiniging kunnen inhouden en die voorkomen op een lijst die de Vlaamse Regering opstelt;
15° site : verzameling van verontreinigde gronden of potentieel verontreinigde gronden, vastgesteld krachtens dit decreet;
```

### flemish-soil-decree-2006 p-738557e9295bff3d017b7c6b (cited)

```text
16° ...;
17° gebruiker :
a) natuurlijke of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op een grond, met uitzondering van de eigenaar;
b) vereniging van mede-eigenaars in het kader van een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
18° overdracht van gronden :
a) de overdracht onder levenden van het eigendomsrecht op een grond;
b) het vestigen onder levenden van een recht van vruchtgebruik, een erfpacht of een opstalrecht op een grond, alsmede het onder de levenden beëindigen van deze op voormelde wijze gevestigde rechten;
c) het aangaan of het beëindigen van een concessie op een grond;
d) de overdracht van het eigendomsrecht op een grond en de beëindiging van een recht als vermeld in b) of c), ingevolge de ontbinding van een rechtspersoon;
e) de overdracht onder levenden van een recht als vermeld in b) of c) ;
f) de fusie van rechtspersonen, de splitsing van rechtspersonen en de met fusie of splitsing gelijkgestelde verrichtingen waarbij de rechtspersoon of de rechtspersonen waarvan het vermogen zal overgaan eigenaar is van grond of houder is van een recht als vermeld in b) of c) ;
g) de inbreng of de overdracht van een algemeenheid of een bedrijfstak, voor zover daartoe een recht als vermeld in a), b) of c), behoort;
h) het opstellen van de basisakte van het gebouw of van de groep van gebouwen, vermeld in artikel 3.85 van het Burgerlijk Wetboek, en het acteren van de instemming van de mede-eigenaars met de afwijking, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
In afwijking van de voorgaande bepalingen worden niet beschouwd als een overdracht van gronden :
a) de inbreng in een gemeenschappelijk huwelijksvermogen van een recht, als vermeld in het eerste lid, a), b) of c) ;
b) de rechtshandelingen en rechtsfeiten, vermeld in het eerste lid, met betrekking tot nutsleidingen, en de rechtshandelingen en rechtsfeiten, vermeld in het eerste lid, met betrekking tot aanhorigheden van nutsleidingen, voor zover in die aanhorigheden geen risico-inrichting gevestigd is of was;
c) de overdracht, het vestigen of het aangaan van een recht als vermeld in het eerste lid, met betrekking tot een grond uitsluitend voor het oprichten of het gebruik van een opstal die voor de toepassing van dit decreet niet beschouwd wordt als grond in de zin van artikel 2, 9°, en het beëindigen van een recht als vermeld in het eerste lid, met betrekking tot een grond waarop in het kader van dat recht uitsluitend een opstal gevestigd is of was die voor de toepassing van dit decreet niet beschouwd wordt als grond in de zin van artikel 2, 9°;
d) de onteigening van gronden;
19° overeenkomsten betreffende de overdracht van gronden : alle overeenkomsten die een overdracht van grond in de zin van 18° tot voorwerp hebben, evenals :
a) de inbreng in een rechtspersoon van een recht als vermeld in 18°, eerste lid, a), b) of c) ;
```

### flemish-soil-decree-2006 p-e287476522d8097d5552494e (context)

```text
b) het fusievoorstel en splitsingsvoorstel waarbij de rechtspersoon of de rechtspersonen waarvan het vermogen zal overgaan, eigenaar is van grond of houder is van een recht als vermeld in 18°, eerste lid, b) of c) ;
c) het voorstel van inbreng of overdracht van algemeenheid of van inbreng of overdracht van een bedrijfstak, voor zover daartoe een recht als vermeld in 18°, eerste lid, a), b) of c), behoort;
d) het opstellen van de basisakte van het gebouw of van de groep van gebouwen, vermeld in artikel 3.85 van het Burgerlijk Wetboek, en het acteren van de instemming van de mede-eigenaars met de afwijking, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
20° behandelen van bodemverontreiniging : wegnemen, neutraliseren, immobiliseren, isoleren of afschermen van de bodemverontreiniging;
21° bodemsanering : behandelen van bodemverontreiniging door :
a) het opstellen van een bodemsaneringsproject of een beperkt bodemsaneringsproject;
b) het uitvoeren van bodemsaneringswerken;
c) het uitvoeren van een eindevaluatieonderzoek;
22° bodemsaneringswerken : werken ter uitvoering van een bodemsaneringsproject of van een beperkt bodemsaneringsproject;
23°...;
24° voorzorgsmaatregelen : maatregelen om mens of milieu tijdelijk te beschermen tegen de risico's van de bodemverontreiniging in afwachting van bodemsaneringswerken;
25° nazorg : maatregelen van bewaking, controle en zo nodig herstel om de mens of het milieu te blijven beschermen tegen de risico's van bodemverontreiniging na bodemsanering;
26° schadegeval : onvoorziene gebeurtenis die aanleiding geeft tot bodemverontreiniging;
27° rechtsvoorganger : rechtspersoon die rechtstreeks of onrechtstreeks verbonden is met een andere rechtspersoon door wettelijke rechtsopvolging, via fusie, splitsing, met fusie of splitsing gelijkgestelde verrichtingen, inbreng of overdracht van een algemeenheid, inbreng of overdracht van een bedrijfstak, of enige gelijkaardige rechtsfiguur. De vroegere waterbeheerder van een onbevaarbare waterloop wordt geacht rechtsvoorganger te zijn van de huidige waterbeheerder als laatstgenoemde waterbeheerder is geworden als gevolg van de herindeling van de waterloop op grond van een rangschikkingsbesluit overeenkomstig artikel 4 of 4bis van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen;
28° gemandateerde : diegene die op grond van een lastgeving of een gerechtelijke beslissing bevoegd is om handelingen te stellen met betrekking tot het onroerend vermogen van de aangewezen persoon;
29° code van goede praktijk : door de OVAM aanvaarde en voor het publiek toegankelijke geschreven regels met betrekking tot de activiteiten en maatregelen vermeld in dit decreet;
30° bodemsaneringsdeskundige : onafhankelijke deskundige erkend met toepassing van titel V, hoofdstuk 6, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
31° ...;
32° vermengde bodemverontreiniging: de bodemverontreiniging waarvoor verschillende personen als saneringsplichtige werden aangewezen, en waarbij niet exact kan worden bepaald voor welk deel van de bodemverontreiniging elke plichtige saneringsplichtig is, of waarbij dat wel kan worden bepaald, maar het niet mogelijk is om door het gebruik van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, voor elk deel van de bodemverontreiniging een afzonderlijk beschrijvend bodemonderzoek of een afzonderlijke bodemsanering uit te voeren;
33° bodemmaterialen: uitgegraven bodem, baggerspecie, ruimingsspecie, grondbrij en bentonietslib;
```

### flemish-soil-decree-2006 p-805781e70a875e078c999b03 (context)

```text
...
```

### flemish-soil-decree-2006 p-f39aeb08677712aacede904c (cited)

```text
§ 1. De exploitant is niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden:
1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij exploitant op de grond werd.
Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de exploitant voor een deel van de bodemverontreiniging cumulatief aan de vrijstellingsvoorwaarden voldoet, wordt de exploitant voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht.
De bepalingen van het eerste en tweede lid zijn van overeenkomstige toepassing op de gebruiker.
```

### flemish-soil-decree-2006 p-7dbe95c7eaeb0dff7894f8cc (context)

```text
§ 2. De eigenaar is niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is, dat hij cumulatief voldoet aan de volgende voorwaarden :
1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij eigenaar van de grond werd;
3° hij was niet op de hoogte en behoorde niet op de hoogte te zijn van de bodemverontreiniging op het ogenblik dat hij eigenaar van de grond werd. De Vlaamse Regering kan bepalen met welke elementen rekening moet worden gehouden bij de beoordeling of de eigenaar niet op de hoogte was of niet op de hoogte behoorde te zijn van de bodemverontreiniging op het ogenblik van de verwerving.
De eigenaar die, hoewel hij van de bodemverontreiniging op de hoogte was of behoorde te zijn, voor 1 januari 1993 een verontreinigde grond heeft verworven, is eveneens niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat hij de verontreiniging niet zelf heeft veroorzaakt en dat hij de grond sinds de verwerving enkel heeft aangewend voor particulier gebruik.
Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de eigenaar voor een deel van de bodemverontreiniging cumulatief aan de vrijstellingsvoorwaarden voldoet, wordt de eigenaar voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht.
```

### flemish-soil-decree-2006 p-f3ecca7de2875d3d2b33a305 (cited)

```text
§ 3. In afwijking van de bepalingen van § 1 en § 2 is de persoon, vermeld in artikel 22, alsnog verplicht het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie, gebruik of eigendom had.
```

### flemish-soil-decree-2006 p-14c2349752953b82f8752a96 (context)

```text
§ 4. Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in § 1 tot en met § 3, een beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

## lk-bf4f2fb3-ed15-474d-8b0d-09327e638d9d

- inputSha256: `5f5b15a52514850b4cae3f985d91aea7891cd542656b3f7c9e0d6e79cb3d544c`
- dependencyDigests: `{"lk-8bb33908-f61d-4dad-b179-d3ffab6be519": "0d01184f3d00935e4453882a139eccd7cb1a30b256192d048abdef4bad54d805"}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-bf4f2fb3-ed15-474d-8b0d-09327e638d9d",
 "kind": "exception",
 "title": "Soil Decree art. 23, § 1, third paragraph (current version from 1 January 2015; the future version, commencement unknown, keeps this wording): for historical soil contamination, the operator's exemption rules apply mutatis mutandis to the user, so the user is not obliged to carry out the descriptive soil investigation or soil remediation if OVAM finds that the user cumulatively did not cause it and that it arose before the user became user, with partial exemption for part of the contamination",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-13bb05c1-4dc9-4261-abea-04c747b06c05"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-f39aeb08677712aacede904c",
   "versionId": "1248590",
   "versionStart": "2015-01-01",
   "versionEnd": "2999-12-31",
   "quote": "De bepalingen van het eerste en tweede lid zijn van overeenkomstige toepassing op de gebruiker."
  },
  {
   "id": "e2",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-f39aeb08677712aacede904c",
   "versionId": "1248590",
   "versionStart": "2015-01-01",
   "versionEnd": "2999-12-31",
   "quote": "§ 1. De exploitant is niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden:\n1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;\n2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij exploitant op de grond werd."
  },
  {
   "id": "e3",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-f39aeb08677712aacede904c",
   "versionId": "1248590",
   "versionStart": "2015-01-01",
   "versionEnd": "2999-12-31",
   "quote": "Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de exploitant voor een deel van de bodemverontreiniging cumulatief aan de vrijstellingsvoorwaarden voldoet, wordt de exploitant voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht."
  },
  {
   "id": "e4",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-f3ecca7de2875d3d2b33a305",
   "versionId": "1248590",
   "versionStart": "2015-01-01",
   "versionEnd": "2999-12-31",
   "quote": "§ 3. In afwijking van de bepalingen van § 1 en § 2 is de persoon, vermeld in artikel 22, alsnog verplicht het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie, gebruik of eigendom had."
  },
  {
   "id": "e5",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-b456f89019a75ff3a172411b",
   "versionId": "1510477",
   "versionStart": "2024-07-20",
   "versionEnd": "2999-12-31",
   "quote": "3° bij gebrek aan een exploitant en gebruiker, of als de exploitant en gebruiker vrijgesteld zijn van de verplichting met toepassing van artikel 23, § 1: de eigenaar van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant en de gebruiker vrijgesteld zijn van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de eigenaar op dat deel van de bodemverontreiniging."
  },
  {
   "id": "e6",
   "sourceId": "flemish-soil-decree-2006",
   "sourceSha256": "368b03006cb2fbeda860e3b78fae8199b1587716256e1a19305d8456fa0adecc",
   "passageId": "p-738557e9295bff3d017b7c6b",
   "versionId": "1505113",
   "versionStart": "2024-06-22",
   "versionEnd": "",
   "quote": "17° gebruiker :\na) natuurlijke of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op een grond, met uitzondering van de eigenaar;\nb) vereniging van mede-eigenaars in het kader van een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek;"
  }
 ],
 "actor": {
  "text": "The user (gebruiker, art. 2, 17°) referred to in art. 22, first paragraph, 2°.",
  "evidenceIds": [
   "e1",
   "e6"
  ]
 },
 "action": {
  "text": "Is not obliged to carry out the descriptive soil investigation or the soil remediation when OVAM so finds.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Applied mutatis mutandis to the user: OVAM finds, on the basis of the land's file or the user's reasoned position, that the user cumulatively did not cause the contamination itself and that it arose before the user became user of the land. The text of § 1 says 'exploitant'; reading it as 'gebruiker' follows from the 'overeenkomstige toepassing' in the third paragraph.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  },
  {
   "text": "Where the conditions are met for part of the contamination, the user is exempted for that part.",
   "evidenceIds": [
    "e1",
    "e3"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Art. 23, § 3: the user is nevertheless obliged if OVAM shows that a legal predecessor caused the contamination or that it arose while a legal predecessor had the land in operation, use or ownership.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Version dates are publisher metadata, not verified legal applicability. The current Codex version quoted here (version 1248590) is dated from 1 January 2015 with the publisher end 2999-12-31; the future version from the Codex ToekomstigeArtikelVersies list (version 1429112) carries the publisher start 3000-01-01, with the publisher metadata condition 'DateToBeDeterminedByFlemishGovernment'. Its commencement is unknown; it is not presented as current law. The authentic Belgian Official Gazette text, the amending act behind the future version and any amendment after the archive date were not read.",
  "Version comparison: the text of art. 23, § 1, third paragraph in the future version (version 1429112, passage p-5de7875164d08857e122c621, publisher start 3000-01-01, commencement unknown) is identical to the current version (version 1248590) quoted here; the future version keeps the same wording. It is deliberately not quoted as evidence so that this record describes the current text only. The only difference found in the article is the removal of the appeal to the Flemish Government under arts. 153-155 (recorded in a separate amendment record).",
  "When the operator and the user are both exempted, OVAM summons the owner under art. 22, first paragraph, 3°.",
  "Procedure: VLAREBO art. 52 (lk-86de62e5-1c49-405d-8190-28d436cecfc9, unreviewed).",
  "Negative scenario: a user that itself caused the historical contamination (before 29 October 1995) is not exempt.",
  "Exceptions checked in arts. 22, 23 (§§ 2-5), 25, 110 and 132: only § 3 derogates from the exemption itself.",
  "Chapter headings are not in the archived Codex JSON. That arts. 9-18 govern new soil contamination (arisen after 28 October 1995, art. 2, 6°) and arts. 19-26 historical soil contamination (arisen before 29 October 1995, art. 2, 7°) is inferred from art. 10, § 1 ('bij nieuwe bodemverontreiniging') and from art. 22's reference to historical contamination under art. 19; mixed contamination is allocated to one regime under art. 27 (not quoted).",
  "Construction relevance and its limit: a construction or field-service company is concerned most clearly where it operates a permit- or notification-bound installation or activity on its own yard or depot, holds a lease or other real or personal right on land, or owns land. Whether a contractor that only carries out works on a client's land is a 'gebruiker' (art. 2, 17°) is not settled by the archived text and is treated as unknown.",
  "No executable rule, eligibility determination or government submission."
 ],
 "relationships": [
  {
   "type": "EXCEPTION_TO",
   "target": "lk-8bb33908-f61d-4dad-b179-d3ffab6be519",
   "evidenceIds": [
    "e1",
    "e5"
   ],
   "note": "Art. 22, 3° shifts the summons to the owner when operator and user are 'vrijgesteld ... met toepassing van artikel 23, § 1'; the user is covered through § 1, third paragraph."
  }
 ]
}
```

### flemish-soil-decree-2006 p-805781e70a875e078c999b03 (context)

```text
...
```

### flemish-soil-decree-2006 p-f39aeb08677712aacede904c (cited)

```text
§ 1. De exploitant is niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden:
1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij exploitant op de grond werd.
Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de exploitant voor een deel van de bodemverontreiniging cumulatief aan de vrijstellingsvoorwaarden voldoet, wordt de exploitant voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht.
De bepalingen van het eerste en tweede lid zijn van overeenkomstige toepassing op de gebruiker.
```

### flemish-soil-decree-2006 p-7dbe95c7eaeb0dff7894f8cc (context)

```text
§ 2. De eigenaar is niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is, dat hij cumulatief voldoet aan de volgende voorwaarden :
1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij eigenaar van de grond werd;
3° hij was niet op de hoogte en behoorde niet op de hoogte te zijn van de bodemverontreiniging op het ogenblik dat hij eigenaar van de grond werd. De Vlaamse Regering kan bepalen met welke elementen rekening moet worden gehouden bij de beoordeling of de eigenaar niet op de hoogte was of niet op de hoogte behoorde te zijn van de bodemverontreiniging op het ogenblik van de verwerving.
De eigenaar die, hoewel hij van de bodemverontreiniging op de hoogte was of behoorde te zijn, voor 1 januari 1993 een verontreinigde grond heeft verworven, is eveneens niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat hij de verontreiniging niet zelf heeft veroorzaakt en dat hij de grond sinds de verwerving enkel heeft aangewend voor particulier gebruik.
Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de eigenaar voor een deel van de bodemverontreiniging cumulatief aan de vrijstellingsvoorwaarden voldoet, wordt de eigenaar voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht.
```

### flemish-soil-decree-2006 p-f3ecca7de2875d3d2b33a305 (cited)

```text
§ 3. In afwijking van de bepalingen van § 1 en § 2 is de persoon, vermeld in artikel 22, alsnog verplicht het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie, gebruik of eigendom had.
```

### flemish-soil-decree-2006 p-14c2349752953b82f8752a96 (context)

```text
§ 4. Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in § 1 tot en met § 3, een beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-09ebf02a9f42d7279c66e14b (context)

```text
...
```

### flemish-soil-decree-2006 p-b456f89019a75ff3a172411b (cited)

```text
Als de OVAM van oordeel is dat een historische bodemverontreiniging als vermeld in artikel 19, aan een beschrijvend bodemonderzoek of prioritair aan bodemsanering moet worden onderworpen, maant de OVAM de volgende persoon aan tot uitvoering ervan:
1° als op de grond waar de bodemverontreiniging tot stand is gekomen, een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de exploitant vermeld in titel V;
2° bij gebrek aan een exploitant, of als de exploitant vrijgesteld is van de verplichting met toepassing van artikel 23, § 1: de gebruiker van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant vrijgesteld is van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de gebruiker op dat deel van de bodemverontreiniging;
3° bij gebrek aan een exploitant en gebruiker, of als de exploitant en gebruiker vrijgesteld zijn van de verplichting met toepassing van artikel 23, § 1: de eigenaar van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant en de gebruiker vrijgesteld zijn van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de eigenaar op dat deel van de bodemverontreiniging.
De OVAM kan de termijn bepalen waarin het beschrijvend bodemonderzoek wordt uitgevoerd en het bodemsaneringsproject wordt opgesteld, en waarin het verslag van het beschrijvend bodemonderzoek en het bodemsaneringsproject aan haar wordt bezorgd.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in het eerste en tweede lid, beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
In afwijking van het eerste lid rust de verplichting tot bodemsanering van rechtswege op de persoon die door de OVAM is aangemaand om een beschrijvend bodemonderzoek uit te voeren als dat bodemonderzoek een ernstige historische bodemverontreiniging tot stand gekomen op de betreffende grond aantoont, met behoud van de toepassing van de vrijstellingsregeling, vermeld in artikel 23. Als de aangemaande persoon conform artikel 23 na het beschrijvend bodemonderzoek vrijstelling van de verplichting tot bodemsanering verkrijgt die van rechtswege op hem rust, herneemt de OVAM haar bevoegdheid, vermeld in het eerste en tweede lid. Dat is ook het geval als de aangemaande persoon voor een deel van de verontreiniging een vrijstelling verkrijgt.
```

### flemish-soil-decree-2006 p-743fb1bd6d5a1f144d8aee4c (context)

```text
§1. In het kader van de samenvoeging van gemeenten, ter uitvoering van deel 2, titel 8, van het decreet van 22 december 2017 over het lokaal bestuur, kunnen risicogronden overgedragen worden zonder dat voorafgaandelijk aan de verplichtingen, vermeld in artikel 102 tot en met 115, moet worden voldaan.
De nieuwe gemeente voert de volgende verplichtingen uit na de samenvoeging van de gemeenten:
1° de uitvoering van een oriënterend bodemonderzoek op de overgedragen risicogronden en de indiening van het verslag ervan bij de OVAM. Het oriënterend bodemonderzoek wordt uitgevoerd en het verslag ervan wordt bij de OVAM ingediend binnen drie jaar na de datum van de samenvoeging van de gemeenten;
2° als conform artikel 104, §1, of artikel 109, §1, een beschrijvend bodemonderzoek noodzakelijk is: de uitvoering van het beschrijvend bodemonderzoek en de indiening van het verslag ervan bij de OVAM binnen de termijn die de OVAM bepaalt;
3° als conform artikel 104, §2, of artikel 109, §2, bodemsanering noodzakelijk is: de uitvoering van de bodemsanering binnen de termijn die de OVAM bepaalt.
Binnen één jaar na de samenvoeging van de gemeenten maakt de nieuwe gemeente een inventaris op van al haar risicogronden die vallen onder de respectieve verplichtingen, vermeld in het tweede lid, en bezorgt ze de inventaris aan de OVAM.
```

### flemish-soil-decree-2006 p-91b257234afbfd0f06fd8b1a (context)

```text
In dit decreet wordt verstaan onder :
1° bodem : vaste deel van de aarde met inbegrip van het grondwater, en de andere bestanddelen en organismen die er zich in bevinden;
2° waterbodem : waterbodem, zoals gedefinieerd in het decreet van 18 juli 2003 betreffende het integraal waterbeleid;
3° OVAM : Openbare Vlaamse Afvalstoffenmaatschappij;
4° bodemverontreiniging : aanwezigheid van stoffen of organismen, veroorzaakt door menselijke activiteiten, op of in de bodem of opstallen, die de kwaliteit van de bodem op rechtstreekse of onrechtstreekse wijze nadelig beïnvloeden of kunnen beïnvloeden;
5° ernstige bodemverontreiniging : bodemverontreiniging die een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu.
Bij de evaluatie van de ernst van de bodemverontreiniging wordt in concreto rekening gehouden met :
a) de kenmerken, functies, bestemmingen en eigenschappen van de bodem;
b) de aard en de concentratie van de verontreinigingsfactoren;
c) de mogelijkheid op verspreiding van de verontreinigingsfactoren;
6° nieuwe bodemverontreiniging : bodemverontreiniging die tot stand gekomen is na 28 oktober 1995;
7° historische bodemverontreiniging : bodemverontreiniging die tot stand gekomen is voor 29 oktober 1995;
8° gemengde bodemverontreiniging : bodemverontreiniging die tot stand gekomen is gedeeltelijk voor 29 oktober 1995 en gedeeltelijk na 28 oktober 1995;
9° grond : de bodem of de opstallen die zich op of in de bodem bevinden, met uitzondering van de opstallen die door de Vlaamse Regering worden bepaald;
10° verontreinigde gronden : gronden waar de bodemverontreiniging tot stand kwam en gronden waar de verontreinigende stoffen of organismen zich hebben verspreid of waar de bodemverontreiniging schadelijke gevolgen heeft;
11° grond waar de bodemverontreiniging tot stand kwam : grond waar een emissie plaatsvindt of heeft plaatsgevonden die rechtstreeks of onrechtstreeks de bodem heeft verontreinigd;
12° emissie : elke inbreng door de mens van verontreinigingsfactoren in de atmosfeer, de bodem of het water;
13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;
14° risico-inrichtingen : fabrieken, werkplaatsen, opslagplaatsen, machines, installaties, toestellen en handelingen die een verhoogd risico op bodemverontreiniging kunnen inhouden en die voorkomen op een lijst die de Vlaamse Regering opstelt;
15° site : verzameling van verontreinigde gronden of potentieel verontreinigde gronden, vastgesteld krachtens dit decreet;
```

### flemish-soil-decree-2006 p-738557e9295bff3d017b7c6b (cited)

```text
16° ...;
17° gebruiker :
a) natuurlijke of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op een grond, met uitzondering van de eigenaar;
b) vereniging van mede-eigenaars in het kader van een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
18° overdracht van gronden :
a) de overdracht onder levenden van het eigendomsrecht op een grond;
b) het vestigen onder levenden van een recht van vruchtgebruik, een erfpacht of een opstalrecht op een grond, alsmede het onder de levenden beëindigen van deze op voormelde wijze gevestigde rechten;
c) het aangaan of het beëindigen van een concessie op een grond;
d) de overdracht van het eigendomsrecht op een grond en de beëindiging van een recht als vermeld in b) of c), ingevolge de ontbinding van een rechtspersoon;
e) de overdracht onder levenden van een recht als vermeld in b) of c) ;
f) de fusie van rechtspersonen, de splitsing van rechtspersonen en de met fusie of splitsing gelijkgestelde verrichtingen waarbij de rechtspersoon of de rechtspersonen waarvan het vermogen zal overgaan eigenaar is van grond of houder is van een recht als vermeld in b) of c) ;
g) de inbreng of de overdracht van een algemeenheid of een bedrijfstak, voor zover daartoe een recht als vermeld in a), b) of c), behoort;
h) het opstellen van de basisakte van het gebouw of van de groep van gebouwen, vermeld in artikel 3.85 van het Burgerlijk Wetboek, en het acteren van de instemming van de mede-eigenaars met de afwijking, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
In afwijking van de voorgaande bepalingen worden niet beschouwd als een overdracht van gronden :
a) de inbreng in een gemeenschappelijk huwelijksvermogen van een recht, als vermeld in het eerste lid, a), b) of c) ;
b) de rechtshandelingen en rechtsfeiten, vermeld in het eerste lid, met betrekking tot nutsleidingen, en de rechtshandelingen en rechtsfeiten, vermeld in het eerste lid, met betrekking tot aanhorigheden van nutsleidingen, voor zover in die aanhorigheden geen risico-inrichting gevestigd is of was;
c) de overdracht, het vestigen of het aangaan van een recht als vermeld in het eerste lid, met betrekking tot een grond uitsluitend voor het oprichten of het gebruik van een opstal die voor de toepassing van dit decreet niet beschouwd wordt als grond in de zin van artikel 2, 9°, en het beëindigen van een recht als vermeld in het eerste lid, met betrekking tot een grond waarop in het kader van dat recht uitsluitend een opstal gevestigd is of was die voor de toepassing van dit decreet niet beschouwd wordt als grond in de zin van artikel 2, 9°;
d) de onteigening van gronden;
19° overeenkomsten betreffende de overdracht van gronden : alle overeenkomsten die een overdracht van grond in de zin van 18° tot voorwerp hebben, evenals :
a) de inbreng in een rechtspersoon van een recht als vermeld in 18°, eerste lid, a), b) of c) ;
```

### flemish-soil-decree-2006 p-e287476522d8097d5552494e (context)

```text
b) het fusievoorstel en splitsingsvoorstel waarbij de rechtspersoon of de rechtspersonen waarvan het vermogen zal overgaan, eigenaar is van grond of houder is van een recht als vermeld in 18°, eerste lid, b) of c) ;
c) het voorstel van inbreng of overdracht van algemeenheid of van inbreng of overdracht van een bedrijfstak, voor zover daartoe een recht als vermeld in 18°, eerste lid, a), b) of c), behoort;
d) het opstellen van de basisakte van het gebouw of van de groep van gebouwen, vermeld in artikel 3.85 van het Burgerlijk Wetboek, en het acteren van de instemming van de mede-eigenaars met de afwijking, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
20° behandelen van bodemverontreiniging : wegnemen, neutraliseren, immobiliseren, isoleren of afschermen van de bodemverontreiniging;
21° bodemsanering : behandelen van bodemverontreiniging door :
a) het opstellen van een bodemsaneringsproject of een beperkt bodemsaneringsproject;
b) het uitvoeren van bodemsaneringswerken;
c) het uitvoeren van een eindevaluatieonderzoek;
22° bodemsaneringswerken : werken ter uitvoering van een bodemsaneringsproject of van een beperkt bodemsaneringsproject;
23°...;
24° voorzorgsmaatregelen : maatregelen om mens of milieu tijdelijk te beschermen tegen de risico's van de bodemverontreiniging in afwachting van bodemsaneringswerken;
25° nazorg : maatregelen van bewaking, controle en zo nodig herstel om de mens of het milieu te blijven beschermen tegen de risico's van bodemverontreiniging na bodemsanering;
26° schadegeval : onvoorziene gebeurtenis die aanleiding geeft tot bodemverontreiniging;
27° rechtsvoorganger : rechtspersoon die rechtstreeks of onrechtstreeks verbonden is met een andere rechtspersoon door wettelijke rechtsopvolging, via fusie, splitsing, met fusie of splitsing gelijkgestelde verrichtingen, inbreng of overdracht van een algemeenheid, inbreng of overdracht van een bedrijfstak, of enige gelijkaardige rechtsfiguur. De vroegere waterbeheerder van een onbevaarbare waterloop wordt geacht rechtsvoorganger te zijn van de huidige waterbeheerder als laatstgenoemde waterbeheerder is geworden als gevolg van de herindeling van de waterloop op grond van een rangschikkingsbesluit overeenkomstig artikel 4 of 4bis van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen;
28° gemandateerde : diegene die op grond van een lastgeving of een gerechtelijke beslissing bevoegd is om handelingen te stellen met betrekking tot het onroerend vermogen van de aangewezen persoon;
29° code van goede praktijk : door de OVAM aanvaarde en voor het publiek toegankelijke geschreven regels met betrekking tot de activiteiten en maatregelen vermeld in dit decreet;
30° bodemsaneringsdeskundige : onafhankelijke deskundige erkend met toepassing van titel V, hoofdstuk 6, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
31° ...;
32° vermengde bodemverontreiniging: de bodemverontreiniging waarvoor verschillende personen als saneringsplichtige werden aangewezen, en waarbij niet exact kan worden bepaald voor welk deel van de bodemverontreiniging elke plichtige saneringsplichtig is, of waarbij dat wel kan worden bepaald, maar het niet mogelijk is om door het gebruik van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, voor elk deel van de bodemverontreiniging een afzonderlijk beschrijvend bodemonderzoek of een afzonderlijke bodemsanering uit te voeren;
33° bodemmaterialen: uitgegraven bodem, baggerspecie, ruimingsspecie, grondbrij en bentonietslib;
```

