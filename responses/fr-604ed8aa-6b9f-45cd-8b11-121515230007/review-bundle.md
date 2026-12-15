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
  "seconds": 9.7,
  "detail": "run by the remote factory executor at d9a77ca08c7b06d7f36dac2f3095ecb54c899163"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.9,
  "detail": "run by the remote factory executor at d9a77ca08c7b06d7f36dac2f3095ecb54c899163"
 }
]
```

## lk-4160b06e-7988-43dd-a4b5-86e905631c13

- inputSha256: `aabe8be9bdfdc0eece146af9bd2a7a7e00e4eee81f51341a58584f963c28352a`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-4160b06e-7988-43dd-a4b5-86e905631c13",
 "kind": "definition",
 "title": "Non-residential renovation obligation in Flanders: qualifying transfers and statutory exemptions under Energiebesluit arts. 9.3.1–9.3.3, with separate VEKA guidance on transfer types and continuity of an existing obligation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-449b15b4d242690870e003f8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De termijn van 6 jaar start op de datum van het verlijden van de authentieke akte of op de datum van het vestigen van het opstalrecht of de erfpacht. Voorbeeld: als de akte verlijdt op 1 februari 2026 dan moet vóór 1 februari 2032 aan de renovatieverplichting voldaan zijn."
  },
  {
   "id": "e2",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-c2f308e27cda6bcac8716eac",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij elke notariële akte waarbij sprake is van overdracht van volle eigendom is de renovatieverplichting van toepassing.\nHet maakt niet uit hoe groot het eigendomsaandeel is dat wordt overgedragen."
  },
  {
   "id": "e3",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-c2f308e27cda6bcac8716eac",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het moet gaan om volle eigendom, dus de combinatie vruchtgebruik én naakte eigendom samen. Wordt enkel het vruchtgebruik of enkel de naakte eigendom overgedragen, dan is de renovatieverplichting niet van toepassing."
  },
  {
   "id": "e4",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-c2f308e27cda6bcac8716eac",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij akten met een declaratieve werking geldt de renovatieverplichting niet"
  },
  {
   "id": "e5",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-8631ffa049d7bd30de2feea5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij een verlenging van een opstalrecht of erfpacht tussen dezelfde partijen, is de renovatieverplichting niet van toepassing."
  },
  {
   "id": "e6",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-8631ffa049d7bd30de2feea5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Volgens de principes die omschreven staan in Omzendbrief OMG/VEKA 2022/1, vallen deze overdrachtsvormen binnen het toepassingsgebied van de renovatieverplichting."
  },
  {
   "id": "e7",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-8631ffa049d7bd30de2feea5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Vindt een erfenis plaats tijdens de 6-jarige looptijd van een renovatieverplichting, dan moet de erfgenaam of nieuwe eigenaar binnen de resterende termijn voldoen aan de eisen waaraan de vorige eigenaar moest voldoen."
  },
  {
   "id": "e8",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-8631ffa049d7bd30de2feea5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Zowel bij fusie als bij opslorping is de renovatieverplichting niet van toepassing."
  },
  {
   "id": "e9",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-0b622a04a81e93b2c3818fe5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij een splitsing is de renovatieverplichting niet van toepassing."
  },
  {
   "id": "e10",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-0b622a04a81e93b2c3818fe5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij een share deal is er sprake van een overdracht of verkoop van aandelen."
  },
  {
   "id": "e11",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-c2f308e27cda6bcac8716eac",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het Energiebesluit bepaalt in Artikel 9.3.1 §1 dat, naast het vestigen van een opstalrecht of erfpacht, ook het overdragen van een opstalrecht of erfpacht onder het toepassingsgebied van de renovatieverplichting valt."
  },
  {
   "id": "e12",
   "sourceId": "flemish-nonresidential-renovation-obligation",
   "sourceSha256": "0a3d9dbb026f62887f7e9abd369e3acc381bbca8f4809bafe35cb903f51a2ac0",
   "passageId": "p-449b15b4d242690870e003f8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor de feitelijke toestand op het moment van het verlijden van de akte of het vestigen van het opstalrecht of erfpacht."
  },
  {
   "id": "e13",
   "sourceId": "flemish-renovation-obligation-circular-omg-veka-2022-1",
   "sourceSha256": "10be3f3d18c2fd2030ddcb1e102a6459ac88a7e87713c603ce41406cae9c06ae",
   "passageId": "p-e5d0a6be45e5193416b10c54",
   "versionId": "1462933",
   "versionStart": "2023-01-01",
   "versionEnd": "",
   "quote": "Wanneer een reeds bestaand(e) recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid louter wordt verlengd tussen dezelfde partijen, valt dit gebouw niet binnen het toepassingsgebied van de renovatieverplichting."
  },
  {
   "id": "e14",
   "sourceId": "flemish-renovation-obligation-circular-omg-veka-2022-1",
   "sourceSha256": "10be3f3d18c2fd2030ddcb1e102a6459ac88a7e87713c603ce41406cae9c06ae",
   "passageId": "p-e5d0a6be45e5193416b10c54",
   "versionId": "1462933",
   "versionStart": "2023-01-01",
   "versionEnd": "",
   "quote": "Hieruit volgt dat ook de partiële splitsing niet tot het toepassingsgebied van de renovatieverplichting behoort."
  },
  {
   "id": "e15",
   "sourceId": "flemish-renovation-obligation-circular-omg-veka-2022-1",
   "sourceSha256": "10be3f3d18c2fd2030ddcb1e102a6459ac88a7e87713c603ce41406cae9c06ae",
   "passageId": "p-e5d0a6be45e5193416b10c54",
   "versionId": "1462933",
   "versionStart": "2023-01-01",
   "versionEnd": "",
   "quote": "Bij de overdracht van een recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid aan een derde partij, valt het residentieel of niet-residentieel gebouw of de gebouweenheid eveneens binnen het toepassingsgebied van de renovatieverplichting."
  },
  {
   "id": "e16",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-1efe61c28f2d8c5a7b11cbe0",
   "versionId": "1540861",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in het eerste lid."
  },
  {
   "id": "e17",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-1efe61c28f2d8c5a7b11cbe0",
   "versionId": "1540861",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "1° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt geërfd, dan gaat de verplichting over op de erfgenaam of legataris. De erfgenaam of de legataris moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de erflater diende te halen;"
  },
  {
   "id": "e18",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-1efe61c28f2d8c5a7b11cbe0",
   "versionId": "1540861",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "De nieuwe eigenaar, de erfpachter of de opstalhouder moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de oorspronkelijke eigenaar, erfpachtgever of opstalgever zelf diende te halen."
  },
  {
   "id": "e19",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-1efe61c28f2d8c5a7b11cbe0",
   "versionId": "1540861",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "Indien het te behalen minimaal energieprestatieniveau sindsdien werd verstrengd rust bijkomend op de nieuwe eigenaar, erfpachter of de opstalhouder de verplichting om binnen een gestelde termijn na het verlijden van de authentieke akte aan dat verstrengde minimaal energieprestatieniveau te voldoen."
  },
  {
   "id": "e20",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "versionEnd": "",
   "passageId": "p-5eb3bef47bdb76d4e93dd815",
   "versionId": "1546003",
   "versionStart": "2026-09-01",
   "quote": "§1. Niet-residentiële gebouwen en niet-residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus :"
  },
  {
   "id": "e21",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "versionEnd": "",
   "passageId": "p-bdb3ba48f2d6c801703815bc",
   "versionId": "1546004",
   "versionStart": "2026-09-01",
   "quote": "In afwijking van artikel 9.3.1 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een niet-residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1."
  },
  {
   "id": "e22",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "versionEnd": "",
   "passageId": "p-bdb3ba48f2d6c801703815bc",
   "versionId": "1546004",
   "versionStart": "2026-09-01",
   "quote": "In afwijking van artikel 9.3.1 zijn niet-residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of de vestiging of overdracht van het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1."
  },
  {
   "id": "e23",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "versionEnd": "",
   "passageId": "p-bdb3ba48f2d6c801703815bc",
   "versionId": "1546004",
   "versionStart": "2026-09-01",
   "quote": "In afwijking van artikel 9.3.1 is een niet-residentieel gebouw dat een beschermd monument is, deel uitmaakt van een stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen vermeld in artikel 9.3.1, §1 en §2."
  },
  {
   "id": "e24",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "versionEnd": "",
   "passageId": "p-bdb3ba48f2d6c801703815bc",
   "versionId": "1546004",
   "versionStart": "2026-09-01",
   "quote": "In afwijking van artikel 9.3.1 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor niet-residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn."
  },
  {
   "id": "e25",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "versionEnd": "",
   "passageId": "p-d16733db86b5d91cd6bb3562",
   "versionId": "1431031",
   "versionStart": "2022-01-01",
   "quote": "De verplichtingen zoals vermeld in artikel 9.3.1 worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter."
  },
  {
   "id": "e26",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-1efe61c28f2d8c5a7b11cbe0",
   "versionId": "1540861",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "dan voldoet de rechtsopvolger binnen de resterende termijn aan het minimaal energieprestatieniveau dat de rechtspersoon die fusioneerde, splitste of werd overgenomen en tot wie het gebouw in kwestie behoorde zelf diende te halen."
  },
  {
   "id": "e27",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-1efe61c28f2d8c5a7b11cbe0",
   "versionId": "1540861",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "Bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen of door de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst, is er geen verplichting als vermeld in het eerste lid."
  },
  {
   "id": "e28",
   "sourceId": "flemish-energy-ministerial-decision",
   "sourceSha256": "c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36",
   "passageId": "p-1ef7dd0038f80793a0e3108f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn, zijn vrijgesteld van de renovatieverplichting voor niet-residentiële en residentiële gebouwen, vermeld in respectievelijk artikel 9.3.1 en 9.3.4 van het Energiebesluit van 19 november 2019."
  }
 ],
 "actor": {
  "text": "The owner, building-right holder or emphyteutic lessee of the non-residential building or unit, and the qualifying successor where an existing obligation passes under Energiedecreet art. 11.2/2.1 §1. A construction contractor is not liable solely for carrying out works.",
  "evidenceIds": [
   "e17",
   "e18",
   "e25"
  ]
 },
 "action": {
  "text": "Assess whether a qualifying transfer triggers the minimum renovation requirements or a running obligation continues, subject to statutory exemptions and the actual situation at the authentic deed.",
  "evidenceIds": [
   "e12",
   "e17",
   "e18",
   "e20",
   "e21"
  ]
 },
 "conditions": [
  {
   "text": "Binding art. 9.3.1 §1 (version from 1 September 2026): sale, exchange, gift or contribution to a legal person in full ownership, or creation or transfer of a building right or emphyteutic lease. Distinguish the deed-triggered duty from other EPC or energy duties.",
   "evidenceIds": [
    "e20",
    "e11",
    "e15"
   ]
  },
  {
   "text": "Agency guidance interprets full-ownership transfers irrespective of share, and treats contribution or transfer of a branch of activity or universality as qualifying; the latter interpretation is not expressly stated in the archived circular or the statutory trigger list.",
   "evidenceIds": [
    "e2",
    "e6",
    "e20"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Not qualifying: declaratory deeds; extension of a building or long lease between the same parties; inheritance; merger or absorption; demerger including partial demerger; share deals; transfer of only usufruct or only bare ownership.",
   "evidenceIds": [
    "e3",
    "e4",
    "e5",
    "e7",
    "e8",
    "e9",
    "e10"
   ]
  },
  {
   "text": "Energiedecreet art. 11.2/2.1 §1: division, merger or acquisition of a legal person creates no new obligation by itself, but an existing obligation survives for the legal successor within its remaining term. The circular treats a mere extension between the same parties as no new right and a partial demerger as a demerger; other listed guidance-only interpretations are not statutory exemptions in the cited text.",
   "evidenceIds": [
    "e13",
    "e14",
    "e16",
    "e26"
   ]
  },
  {
   "text": "Binding art. 9.3.2, third paragraph: creation or transfer of a building right or emphyteutic lease on the roof of a non-residential building is exempt from the art. 9.3.1 renovation obligation. This is not a general exemption from unrelated rooftop PV or building duties.",
   "evidenceIds": [
    "e21"
   ]
  },
  {
   "text": "Binding art. 9.3.2, first and second paragraphs: non-residential buildings demolished within six years of the qualifying transfer are exempt; the specified protected monuments, townscapes/village-scapes and inventoried architectural heritage are exempt from art. 9.3.1 §§1 and 2, not automatically from every other duty.",
   "evidenceIds": [
    "e22",
    "e23"
   ]
  },
  {
   "text": "Art. 9.3.2 fourth paragraph enables ministerial exemptions. Ministerial decree of 28 December 2018 art. 93/1, archived version from 18 November 2024, exempts temporary movable constructions not permanently anchored to the ground from the relevant renovation duties. Verify facts and any proof requirements before classification; no general exemption for site cabins.",
   "evidenceIds": [
    "e24",
    "e28"
   ]
  },
  {
   "text": "Energiedecreet art. 11.2/2.1 §1 excludes expropriations handled by the federal committee for purchase of immovable property or the Flemish Tax Service's real-estate transactions service; this is not a blanket exception for every forced transfer.",
   "evidenceIds": [
    "e27"
   ]
  }
 ],
 "timing": [
  {
   "text": "Under the version effective 1 September 2026, the six-year term is measured from the date of the authentic deed of the qualifying sale, exchange, gift, contribution, creation or transfer of a building right or emphyteutic lease. Guidance also describes the six-year period. Earlier deed cohorts and any transitional application require the applicable amending provisions.",
   "evidenceIds": [
    "e1",
    "e20"
   ]
  },
  {
   "text": "An heir (or legatee) or new owner during the term must comply within the remaining term; the Energiedecreet says so itself for heirs and legatees and for a new owner, long leaseholder or building leaseholder (art. 11.2/2.1, § 1, second paragraph, 1° and 2°), and adds that where the required level was tightened in the meantime, the new owner, long leaseholder or building leaseholder must also meet the tightened level within a set term after the authentic deed.",
   "evidenceIds": [
    "e7",
    "e17",
    "e18",
    "e19"
   ]
  },
  {
   "text": "Corporate division, merger or acquisition during an existing obligation: the legal successor meets the predecessor's applicable minimum energy level within the remaining original period.",
   "evidenceIds": [
    "e26"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "flemish-nonresidential-renovation-obligation is a text-only snapshot of a Vlaanderen.be web page (authority INSTRUCTION): government guidance, not a legal instrument. It cannot change what the law requires; the snapshot date and whether the page was changed since were not verified.",
  "Circular OMG/VEKA 2022/1 is now archived (flemish-renovation-obligation-circular-omg-veka-2022-1, guidance, effect from 1 January 2023) and was read: it covers the creation of a building or long lease between different parties and its transfer to a third party, excludes a mere extension between the same parties and a partial demerger, and refers to the Energiedecreet for merger, absorption and demerger. It does not mention a branch of activity or universality, so the web page's inclusion of those \"according to the principles of the circular\" remains the agency's reading. The circular speaks of five years, the instrument now of six. The share-deal exclusion is inferred by the guidance from the property staying with the same legal person; this is the agency's reading, not a legal instrument.",
  "Second reading (10 December 2026), checked against the archived Energiebesluit (flemish-energy-decree-2010, LEGISLATION, version from 1 September 2026): art. 9.3.1 § 1 names sale, exchange, gift or contribution to a legal person in full ownership and the creation or transfer of a building lease or long lease, with a term of six years from the authentic deed, which matches the page. Art. 9.3.2 also exempts a building lease or long lease on the roof of a non-residential building, which the page does not list. Merger, absorption and demerger are excluded by the Energiedecreet, art. 11.2/2.1, § 1 (flemish-energy-decree-2009, version from 1 September 2026), which also passes a running obligation to an heir or legatee and to a new owner, long leaseholder or building leaseholder; extension and partial demerger are excluded by the circular (guidance). Declaratory deeds, share deals, usufruct or bare ownership alone and the inclusion of a branch of activity were not found in any instrument read and remain the agency's reading. The companion page flemish-nonresidential-energy-guidance still says five years; the instrument says six.",
  "Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.",
  "Targeted correction: structured statutory transfer scope, actor and exceptions are supported by the archived Energiebesluit 9.3.1–9.3.3. Existing guidance-only transfer interpretations are retained as guidance, not binding law. Exact historical transition and ministerial exemption/proof rules remain unverified. No automatic compliance decision; additional label/renewable-share and component-level requirements are separate claims. Independent final review required for the revised digest.",
  "Direct statutory continuity and expropriation provisions and the ministerial exemption added; older transfer cohorts, exact proof rules and guidance-only interpretations remain bounded. Prior second opinions are retained, and independent final review of the revised digest is required."
 ]
}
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

### flemish-nonresidential-renovation-obligation p-449b15b4d242690870e003f8 (cited)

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

### flemish-nonresidential-renovation-obligation p-c2f308e27cda6bcac8716eac (context)

```text
verplichting
geldt niet Bij akten met een declaratieve werking geldt de renovatieverplichting niet
Verkoop, ruil, schenking of inbreng in een rechtspersoon
in volle eigendom
Renovatie-
verplichting
geldt wel
Bij elke notariële akte waarbij sprake is van overdracht van volle eigendom is de renovatieverplichting van toepassing.
Het maakt niet uit hoe groot het eigendomsaandeel is dat wordt overgedragen. Ook als slechts een bepaald percentage in volle eigendom wordt overgedragen, is de renovatieverplichting van toepassing.
Het maakt niet uit over welk type transactie het gaat: een schenking, ruil, verkoop, uit onverdeeldheid treden of ander type. Van zodra er overdracht is van volle eigendom via notariële authentieke akte, treedt de renovatieverplichting in werking.
Het moet gaan om volle eigendom, dus de combinatie vruchtgebruik én naakte eigendom samen. Wordt enkel het vruchtgebruik of enkel de naakte eigendom overgedragen, dan is de renovatieverplichting niet van toepassing.
Enkel voor residentiële gebouwen is een specifieke uitzondering voorzien op de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom tussen natuurlijke personen in geval van scheiding, beëindiging van samenwoning en een specifieke vorm van uit onverdeeldheid treden.
Overdracht van opstalrecht
of erfpacht aan
een derde partij
Renovatie-
verplichting
geldt wel Het Energiebesluit bepaalt in Artikel 9.3.1 §1 dat, naast het vestigen van een opstalrecht of erfpacht, ook het overdragen van een opstalrecht of erfpacht onder het toepassingsgebied van de renovatieverplichting valt.
Verlenging van opstalrecht
of erfpacht Renovatie-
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

### flemish-nonresidential-renovation-obligation p-0b622a04a81e93b2c3818fe5 (context)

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

### flemish-renovation-obligation-circular-omg-veka-2022-1 p-883972d4fd90e42815fdae35 (context)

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

### flemish-renovation-obligation-circular-omg-veka-2022-1 p-e5d0a6be45e5193416b10c54 (cited)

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

### flemish-energy-decree-2009 p-d1c469c6587af2b12a81e5a4 (context)

```text
§4. De Vlaamse Regering kan, in het kader van de handhaving van de kwaliteit van het energieprestatiecertificaat voor niet-residentiële gebouwen, aan de volgende rechtspersonen een meldingsplicht opleggen voor het jaarlijkse energieverbruik met betrekking tot de EAN-codes van de gebouwen van ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen:
1° de distributienetbeheerders voor de jaarlijkse elektriciteit- en gasafname;
2° de beheerder van het plaatselijk vervoersnet van elektriciteit en de transmissienetbeheerder voor de jaarlijkse elektriciteitsafname;
3° de beheerders van een gesloten distributienet voor de jaarlijkse elektriciteits- en gasafname;
4° de beheerders van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet voor de jaarlijkse elektriciteitsafname;
5° de warmte- of koudenetbeheerders voor de jaarlijkse afname van thermische energie;
6° de beheerders van de netten, vermeld in artikel 1, 10° en 56°, van de federale Gaswet voor de jaarlijkse gasafname;
7° de beheerder van het vervoersnet voor de jaarlijkse gasafname;
8° de beheerder van een waterstofleiding of -net voor de distributie of het vervoer van waterstof;
9° de beheerder van een kleinschalige waterstofopslaginstallatie, voor de jaarlijkse afname van waterstof.
Die meldingsplicht omvat de identificatie van de bijbehorende afnemers, met het oog op de handhaving van de krachtens artikel 10.1.2 opgelegde verplichtingen voor de opmaak van het energieprestatiecertificaat voor niet-residentiële gebouwen.
De gegevens, vermeld in het eerste lid, worden opgenomen in de databank, vermeld in artikel 12.5.1.
```

### flemish-energy-decree-2009 p-1efe61c28f2d8c5a7b11cbe0 (cited)

```text
§ 1. De Vlaamse Regering kan bepalen dat residentiële gebouwen en niet-residentiële gebouwen of gebouweenheden bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, of bij het vestigen of overdragen van een opstalrecht of erfpacht op een residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid, binnen een gestelde termijn na het verlijden van de authentieke akte aan een minimaal energieprestatieniveau voldoen. De Vlaamse Regering kan hier ook een reeks van aparte eisen, maatregelen en type-renovatiewerken bepalen die daarbij als een minimum binnen die termijn moeten worden uitgevoerd. Als er een minimaal energieprestatieniveau opgelegd wordt aan een gebouw of gebouweenheid, kan de Vlaamse Regering bepalen dat dat energiepresta-tieniveau behaald kan worden op een groep van gebouwen of gebouweenhe-den, ook als die gebouwen of gebouweenheden niet betrokken waren in een notariële overdracht in volle eigendom of het vestigen of overdragen van een opstalrecht of erfpachtrecht.
De uitvoering van de verplichting, vermeld in het eerste lid, wordt opgelegd aan respectievelijk de eigenaar, de opstalhouder, of de erfpachter. In geval na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van, of de vestiging of overdracht van een opstalrecht of erfpacht op het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid gedurende de looptijd van deze verplichting die op het gebouw of de gebouweenheid rust:
1° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt geërfd, dan gaat de verplichting over op de erfgenaam of legataris. De erfgenaam of de legataris moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de erflater diende te halen;
2° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon in volle eigendom, of een opstalrecht of erfpacht wordt erop gevestigd, dan gaat de verplichting over op de nieuwe eigenaar of de erfpachter of opstalhouder. De nieuwe eigenaar, de erfpachter of de opstalhouder moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de oorspronkelijke eigenaar, erfpachtgever of opstalgever zelf diende te halen. Indien het te behalen minimaal energieprestatieniveau sindsdien werd verstrengd rust bijkomend op de nieuwe eigenaar, erfpachter of de opstalhouder de verplichting om binnen een gestelde termijn na het verlijden van de authentieke akte aan dat verstrengde minimaal energieprestatieniveau te voldoen.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in het eerste lid. Indien er voorafgaand aan de splitsing, de fusie of de overneming op een gebouw van een van die rechtspersonen echter reeds een verplichting, vermeld in het eerste lid, van toepassing was, dan voldoet de rechtsopvolger binnen de resterende termijn aan het minimaal energieprestatieniveau dat de rechtspersoon die fusioneerde, splitste of werd overgenomen en tot wie het gebouw in kwestie behoorde zelf diende te halen.
Als er in het kader van echtscheiding of de beëindiging van een al dan niet wettelijke samenwoning een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van het residentieel gebouw en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
Als een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van één residentieel gebouw in kwestie, en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
In geval van een verkoop, ruil of schenking tussen gehuwden of wettelijk samenwonenden van een deel van het residentieel gebouw waarin ze beiden hun hoofdverblijfplaats hebben en behouden, is er geen verplichting als ver-meld in het eerste lid.
Bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen of door de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst, is er geen verplichting als vermeld in het eerste lid.
```

### flemish-energy-decree-2009 p-f28ad64ee1298d5f55e8ca7d (context)

```text
§ 2. Iedereen die een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit vermelden dat er verplichtingen gelden als vermeld in paragraaf 1.
Iedereen die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een onderhandse overeenkomst voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden dat voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid verplichtingen gelden als vermeld in paragraaf 1.
De instrumenterende ambtenaar die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een authentieke akte voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden welke verplichtingen, als vermeld in paragraaf 1, gelden voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid.
De Vlaamse Regering kan aan de instrumenterende ambtenaar, de personen, vermeld in het eerste lid, en aan derden verplichtingen opleggen in het kader van de uitvoering van de verplichtingen, vermeld in het eerste tot en met derde lid.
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

## lk-9d3139a2-6af2-41df-b9e0-57b037c4f972

- inputSha256: `dd56a19ed55724c062cc50323150fefcbee2241c5a2567252d9797683e55cfb0`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-9d3139a2-6af2-41df-b9e0-57b037c4f972",
 "kind": "reference",
 "title": "Flemish rooftop PV statutory enabling power and consumption thresholds",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-3684105e16f48011aa3ed40a",
   "versionId": "1540854",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De Vlaamse Regering kan de natuurlijke persoon of rechtspersoon die de eigenaar, erfpachter of opstalhouder van een gebouw is, verplichten om op een deel of het geheel van de dakoppervlakte fotovoltaïsche zonnepanelen te installeren."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-3684105e16f48011aa3ed40a",
   "versionId": "1540854",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De Vlaamse Regering kan met betrekking tot die verplichting de nadere modaliteiten vastleggen met betrekking tot het te installeren vermogen, de technische vereisten en de randvoorwaarden met betrekking tot de termijn waarbinnen de plaatsing ervan gebeurt."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-3684105e16f48011aa3ed40a",
   "versionId": "1540854",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De verplichting, vermeld in het eerste lid, is dan van toepassing op de eigenaar, erfpachter of opstalhouder van gebouwen met op jaarbasis een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-3684105e16f48011aa3ed40a",
   "versionId": "1540854",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Vanaf 1 januari 2026 geldt een drempel waarde van minimaal 100 MWh."
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-3684105e16f48011aa3ed40a",
   "versionId": "1540854",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "In afwijking van het tweede lid is de verplichting, vermeld in het eerste lid, van toepassing op gebouwen van publieke organisaties met op jaarbasis een afgenomen brutohoeveelheid elektriciteit met een drempelwaarde van minimaal 500 MWh. Tussen 1 januari 2023 en 31 december 2025 kan de Vlaamse Regering deze drempel waarde verlagen naar minimaal 250 MWh."
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-715b52d951325de4ee08a2e6",
   "versionId": "1536384",
   "versionStart": "2026-04-16",
   "versionEnd": "",
   "quote": "Uiterlijk op 1 april 2026 worden fotovoltaïsche zonnepanelen in dienst genomen op de gebouwen die aangesloten zijn op een afnamepunt met een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh tijdens het kalenderjaar 2021 of het kalenderjaar 2022."
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-715b52d951325de4ee08a2e6",
   "versionId": "1536384",
   "versionStart": "2026-04-16",
   "versionEnd": "",
   "quote": "Als op een afnamepunt de afgenomen brutohoeveelheid elektriciteit pas vanaf het kalenderjaar 2023 meer dan 1 GWh bedraagt, worden uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op het kalenderjaar waarin de afgenomen brutohoeveelheid elektriciteit op een afnamepunt 1 GWh overschrijdt, fotovoltaïsche zonnepanelen in dienst genomen."
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-35c601bef69a7465d227c02c",
   "versionId": "1536390",
   "versionStart": "2026-04-16",
   "versionEnd": "",
   "quote": "Als op een afnamepunt de afgenomen brutohoeveelheid elektriciteit vanaf het kalenderjaar 2026 meer dan 100 MWh bedraagt, worden uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op het kalenderjaar waarin de afgenomen brutohoeveelheid elektriciteit op een afnamepunt 100 MWh overschrijdt, fotovoltaïsche zonnepanelen in dienst genomen."
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-35c601bef69a7465d227c02c",
   "versionId": "1536390",
   "versionStart": "2026-04-16",
   "versionEnd": "",
   "quote": "Uiterlijk op 1 april 2026 worden fotovoltaïsche zonnepanelen in dienst genomen op de gebouwen die aangesloten zijn op een afnamepunt met een afgenomen brutohoeveelheid elektriciteit van meer dan 250 MWh tijdens het kalenderjaar 2021 of het kalenderjaar 2022."
  },
  {
   "id": "e10",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-35c601bef69a7465d227c02c",
   "versionId": "1536390",
   "versionStart": "2026-04-16",
   "versionEnd": "",
   "quote": "Als op een afnamepunt de brutohoeveelheid elektriciteit pas vanaf het kalenderjaar 2023 meer dan 250 MWh bedraagt, worden uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op het kalenderjaar waarin de afgenomen bruto hoeveelheid elektriciteit op een afnamepunt 250 MWh overschrijdt, fotovoltaïsche zonnepanelen in dienst genomen."
  }
 ],
 "actor": {
  "text": "Owner, emphyteutic lessee or building-right holder of a building within the statutory scope.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 7.7.3 §1 empowers the Flemish Government to impose rooftop PV installation obligations and set detailed modalities. It defines a general annual gross withdrawal above 1 GWh and a separate public-organisation threshold framework; the thresholds and deadlines actually used must be read with the implementing Energiebesluit.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5"
  ]
 },
 "conditions": [
  {
   "text": "The implementing order uses gross electricity withdrawal per withdrawal point (afnamepunt), not each building independently. General cohort: >1 GWh in 2021 or 2022, or first exceedance from 2023. Public-sector section has separate cohorts, including >250 MWh in 2021/22 and >100 MWh from 2026; check sole public-organisation ownership under art. 6.7.6 (existing lk-9934b851-0df1-4f09-87f4-30d6aff14bdf).",
   "evidenceIds": [
    "e6",
    "e7",
    "e8",
    "e9"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Initial deadline 1 April 2026 for qualifying 2021/22 reference years. General >1 GWh first exceedance from 2023, public >250 MWh first exceedance from 2023 under that cohort, and public >100 MWh from 2026: 1 January of the fourth following calendar year, subject to the applicable public/general scope, reference history and exceptions. Do not restart an existing deadline when a lower threshold begins.",
   "evidenceIds": [
    "e6",
    "e7",
    "e8",
    "e9",
    "e10"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Decree framework: general >1 GWh; public minimum threshold 500 MWh with power to lower to 250 MWh in 2023–2025, and minimum 100 MWh from 2026.",
   "evidenceIds": [
    "e3",
    "e5",
    "e4"
   ]
  },
  {
   "text": "Operative initial withdrawal tests are strict exceedances (>1 GWh generally; >250 MWh and >100 MWh for the specified public cohorts), not inclusive minimum tests.",
   "evidenceIds": [
    "e6",
    "e7",
    "e8",
    "e9"
   ]
  }
 ],
 "limitations": [
  "P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026, as indexed. Verify authentic, current version and special implementing provisions.",
  "Enabling reference, not a complete operative compliance rule. Determine the applicable public/general section, earlier public 250 MWh cohorts, reference-year history, initial averaging and no-consumption caveat, later exemptions and restart conditions in arts. 6.7.5/1 and 6.7.10/1, roof-area changes, joint liability/insolvency, actual eligible renewable options, power and injection caps, and deferral conditions before computing a deadline or installation size. Article 6.7.10/1 §1 has materially different public-sector eligibility/start percentage formulations; keep that exemption interpretation unknown pending authoritative clarification. No automatic obligation for a contractor.",
  "Independent review required. No executable rule; empty collections do not imply absence.",
  "Public >250 MWh first-exceedance deadline now stated directly; the precise interaction of the public cohorts, subsequent exemption/restart and reference-year calculation remains outside this enabling/initial deadline claim."
 ]
}
```

### flemish-energy-decree-2009 p-66a0edf05becc1915f8f41a8 (context)

```text
§ 3. De garanties van oorsprong die de Vlaamse Nutsregulator toegekend heeft, worden geregistreerd in een centrale databank. De Vlaamse Regering bepaalt de specificaties die per garantie van oorsprong in de centrale databank worden opgenomen.
Voor de uitvoering van zijn taken heeft het VEKA lees- en schrijfrecht in die centrale databank.
Voor de uitvoering van de taken die hen door of krachtens dit artikel zijn opgedragen hebben de volgende instanties lees- en schrijfrecht in de centrale databank:
1° wat betreft elektriciteit: de elektriciteitsdistributienetbeheerders, de beheerder van het plaatselijk vervoersnet van elektriciteit en de transmissienetbeheerder;
2° wat betreft gas: de aardgasdistributienetbeheerder en de beheerder van het vervoersnet;
3° wat betreft warmte of koude: de warmte- en koudenetbeheerders.
Jaarlijks wordt door de Vlaamse Nutsregulator uiterlijk op 31 januari het aantal garanties van oorsprong dat gedurende het vorige kalenderjaar aan rechtspersonen is toegekend actief openbaar gemaakt. De voormelde openbaarmaking bevat al de volgende elementen per rechtspersoon:
1° het ondernemingsnummer, vermeld in artikel III.17 van het Wetboek van economisch recht, van de ontvanger van de garanties van oorsprong en ook de naam, het postnummer, de gemeente en het land die aan dat ondernemingsnummer of vergelijkbaar identificatienummer gekoppeld zijn;
2° het adres van de productie-installatie waar de garanties van oorsprong terechtkomen, op basis van het postnummer van het vestigingsnummer of de andere lokalisatieparameter in het dossierbehandelingssysteem;
3° per productie-installatie, vermeld in paragraaf 1, en per ondernemingsnummer: het vermogen en de datum van indienstname, de technologie, het aantal garanties van oorsprong dat per jaar gedurende de vorige tien jaar is toegekend.
De databank dient voor het verwerken en opvolgen van de aanvraag, de behandeling, de toekenning, de verhandeling, de import, de export, de vernietiging en de inlevering van garanties van oorsprong, alsook voor de handhaving van de certificatenverplichtingen, de verkoop van elektriciteit als groene stroom, en voor controle en transparantie van de markt, en de rapportering en controle van andere verplichtingen die door of krachtens titel V en VII van dit decreet worden ingesteld.
De Vlaamse Nutsregulator is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De persoonsgegevens die in het kader van het toekennen van garanties van oorsprong worden verwerkt, worden bewaard tot één jaar na het verstrijken van de periode waarin de garanties van oorsprong geldig zijn.
```

### flemish-energy-decree-2009 p-3684105e16f48011aa3ed40a (cited)

```text
§1. De Vlaamse Regering kan de natuurlijke persoon of rechtspersoon die de eigenaar, erfpachter of opstalhouder van een gebouw is, verplichten om op een deel of het geheel van de dakoppervlakte fotovoltaïsche zonnepanelen te installeren. De Vlaamse Regering kan met betrekking tot die verplichting de nadere modaliteiten vastleggen met betrekking tot het te installeren vermogen, de technische vereisten en de randvoorwaarden met betrekking tot de termijn waarbinnen de plaatsing ervan gebeurt.
De verplichting, vermeld in het eerste lid, is dan van toepassing op de eigenaar, erfpachter of opstalhouder van gebouwen met op jaarbasis een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh.
In afwijking van het tweede lid is de verplichting, vermeld in het eerste lid, van toepassing op gebouwen van publieke organisaties met op jaarbasis een afgenomen brutohoeveelheid elektriciteit met een drempelwaarde van minimaal 500 MWh. Tussen 1 januari 2023 en 31 december 2025 kan de Vlaamse Regering deze drempel waarde verlagen naar minimaal 250 MWh. Vanaf 1 januari 2026 geldt een drempel waarde van minimaal 100 MWh.
De Vlaamse Regering kan hierbij bepalen dat de verplichting, vermeld in het eerste lid, niet van toepassing is als het gemiddelde elektriciteitsverbruik van de drie voorafgaande kalenderjaren meer dan 10 procent lager is dan de verbruiken, vermeld in het tweede en derde lid. De Vlaamse Regering kan in afwijking hiervan bepalen dat de verplichting, vermeld in het eerste lid en tweede lid, van toepassing blijft als er in minstens een van de voorgaande drie kalenderjaren op het afnamepunt geen elektriciteitsverbruik is.
De Vlaamse Regering kan de voorwaarden bepalen waaronder fotovoltaïsche zonnepanelen niet in dienst genomen op de dakoppervlakte, andere vormen van hernieuwbare energie of participatie in een hernieuwbare-energieproject ook in aanmerking worden genomen voor het voldoen aan de verplichting, vermeld in het eerste lid.
De Vlaamse Regering kan uitzonderingen of een uitstel vaststellen voor de verplichting, vermeld in het eerste lid, voor gebouwen of delen van gebouwen, en kan daartoe de randvoorwaarden vastleggen. Het uitstel kan nooit meer dan vijf jaar bedragen vanaf het ingaan van het uitstel. De Vlaamse Regering kan in ieder geval uitzonderingen of een uitstel vaststellen voor de verplichting, vermeld in het eerste lid, voor gebouwen of delen van gebouwen die zullen worden gesloopt of waarvan het dak of een deel van het dak zal worden vervangen binnen een door de Vlaamse Regering te bepalen termijn. Het voormelde uitstel in geval van sloop van een gebouw of dakvervanging vervalt als de natuurlijke persoon of rechtspersoon die de eigenaar, erfpachter of opstalhouder is van een gebouw, niet binnen drie jaar na het ingaan van het uitstel een omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot sloop kan voorleggen, voor zover een omgevingsvergunning voor sloop is vereist, of niet binnen twee jaar na het ingaan van het uitstel een door een aannemer getekende offerte voor de vervanging van het dak kan voorleggen. Het voormelde uitstel in geval van sloop van een gebouw of dakvervanging vervalt ook als binnen vijf jaar na het ingaan van het uitstel dat aan de aanvrager is toegekend, het gebouw niet is gesloopt of het dak niet is vervangen.
```

### flemish-energy-decree-2009 p-119771e54b8b65bab1cd841a (context)

```text
§2. De Vlaamse Regering kan aan de eigenaar, erfpachter of opstalhouder van een gebouw als vermeld in paragraaf 1 een meldingsplicht opleggen met betrekking tot de dakoppervlakte, de elektriciteitsafname, de geïnstalleerde en operationele fotovoltaïsche zonnepanelen en andere vormen van hernieuwbare energie of participatie in een hernieuwbare-energieproject als vermeld in paragraaf 1, vijfde lid.
```

### flemish-energy-decree-2010 p-526ebff5237d81539f6cb1ae (context)

```text
De horizontale dakoppervlakte wordt berekend als de som over alle gebouwen die aangesloten zijn op hetzelfde afnamepunt van de deling van de horizontale dakoppervlakte van het gebouw door het aantal afnamepunten waarop het gebouw is aangesloten en waarvoor de verplichting, vermeld in artikel 6.7.3, §1, en 6.7.8, §1, geldt. De minister kan nadere regels vaststellen over de voorwaarden waaraan een gebouw voor de toepassing van dit hoofdstuk moet voldoen.
Installaties op basis van zonne-energie en hernieuwbare energietechnologieën die uit dienst zijn genomen of worden genomen, worden niet in aanmerking genomen om aan de verplichting, vermeld in afdeling II en afdeling III, te voldoen.
Voor de toepassing van dit hoofdstuk wordt als datum van indienstname van de installatie de datum bedoeld van de ontvankelijke en volledig verklaarde aanmelding van de operationele installatie aan de elektriciteitsnetbeheerder, aan de beheerder van het plaatselijk vervoersnet van elektriciteit, aan de elektriciteitstransmissienetbeheerder, aan de beheerder van gesloten distributienetten en aan de beheerders van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet. Als de aanmelding zoals vermeld in dit lid, niet vereist is, geldt de datum van indienstname vermeld op de ontvankelijke melding aan de VREG als de datum van de indienstname van de installatie. Als ook een melding bij de VREG niet vereist is, kan de minister nadere regels bepalen met betrekking tot wat als de datum van indienstname van de installatie wordt beschouwd.
Als voor de toepassing van dit hoofdstuk gegevens aan het VEKA worden bezorgd door eigenaars, erfpachters of opstalhouders van gebouwen, afnemers van elektriciteit van die gebouwen, netbeheerders, de beheerder van het transmissienet, de beheerders van een gesloten distributienet, en de beheerders van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet, worden deze gegevens via elektronische weg bezorgd.
In afwijking van het vierde lid wordt voor de toepassing van dit hoofdstuk de datum van indienstname voor een warmtepomp gelijkgesteld met de datum van indienstname vermeld op het eerste volledige keuringsverslag opgesteld door een geaccrediteerde keuringsinstantie.
De volgende gegevens worden aan het VEKA bezorgd via een elektronisch formulier dat door het VEKA ter beschikking is gesteld:
a) aanvraagformulier voor uitstel conform artikel 6.7.5 of artikel 6.7.10;
b) getekende offerte voor dakvervanging;
c) de omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot sloop, in geval van sloop met heropbouw of sloop zonder heropbouw;
d) meldingsformulier voor sloop zonder heropbouw;
e) netstudie elektriciteit;
f) participatieovereenkomst;
g) lijst van participanten en participatienummers.
Het afnamepunt wordt in dit hoofdstuk geïdentificeerd door de EAN-code voor afname van de aansluiting op het elektriciteitsdistributienet, het transmissienet, een gesloten distributienet, het plaatselijk vervoersnet van elektriciteit en de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet.
```

### flemish-energy-decree-2010 p-715b52d951325de4ee08a2e6 (cited, excerpt; full text: grep docs/legal-knowledge/generated/sources/flemish-energy-decree-2010.md)

```text
§1. Uiterlijk op 1 april 2026 worden fotovoltaïsche zonnepanelen in dienst genomen op de gebouwen die aangesloten zijn op een afnamepunt met een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh tijdens het kalenderjaar 2021 of het kalenderjaar 2022. Als op een afnamepunt de afgenomen brutohoeveelheid elektriciteit pas vanaf het kalenderjaar 2023 meer dan 1 GWh bedraagt, worden uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op het kalenderjaar waarin de afgenomen brutohoeveelheid elektriciteit op een afnamepunt 1 GWh overschrijdt, fotovoltaïsche zonnepanelen in dienst genomen.
Als de horizontale dakoppervlakte van de gebouwen op het afnamepunt met een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh, toeneemt door ingebruikname van nieuwe gebouwen die aangesloten zijn op dat afnamepunt, door bestaande gebouwen op dat afnamepunt aan te sluiten, of door uitbreiding van bestaande gebouwen aangesloten op dat afnamepunt worden uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op de aansluiting van de nieuwe of bestaande gebouwen of de uitbreiding van het bestaande gebouw, fotovoltaïsche zonnepanelen in dienst genomen, rekening houdend met de nieuwe horizontale dakoppervlakte bij de toepassing van artikel 6.7.1, eerste lid. Als de horizontale dakoppervlakte van de gebouwen op het afnamepunt met een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh, wijzigt door het slopen en heropbouwen van gebouwen of door het vervangen van het dak van gebouwen die aangesloten zijn op dat afnamepunt, worden fotovoltaïsche zonnepanelen in dienst genomen, rekening houdend met de nieuwe of vernieuwde horizontale dakoppervlakte bij toepassing van artikel 6.7.1, eerste lid.
Aan de verplichting, vermeld in het eerste en tweede lid, kan worden voldaan door:
1° fotovoltaïsche zonnepanelen in dienst te nemen op daken van gebouwen;
2° fotovoltaïsche zonnepanelen in dienst te nemen op gevels van gebouwen;
3° fotovoltaïsche zonnepanelen in dienst te nemen op carports;
4° fotovoltaïsche zonnepanelen in dienst te nemen op fietsenstallingen;
5° fotovol
[... 4217 characters after]
```

### flemish-energy-decree-2010 p-4564493775c1c64a44f3c9fc (context)

```text
§2. Het piekvermogen van de fotovoltaïsche zonnepanelen, vermeld in paragraaf 1, bedraagt:
1° vanaf 1 april 2026 minimaal 12,5 wattpiek per vierkante meter horizontale dakoppervlakte, vermeld in artikel 6.7.1, eerste lid;
2° vanaf 1 januari 2030 minimaal 18,75 wattpiek per vierkante meter horizontale dakoppervlakte, vermeld in artikel 6.7.1, eerste lid;
3° vanaf 1 januari 2035 minimaal 25 wattpiek per vierkante meter horizontale dakoppervlakte, vermeld in artikel 6.7.1, eerste lid.
Voor het verstrengingspad, vermeld in het eerste lid, 2° en 3°, wordt rekening gehouden met artikel 6.7.4, §3 voor het bepalen van het piekvermogen van de fotovoltaïsche zonnepanelen.
Het piekvermogen, vermeld in het eerste lid, wordt afgetopt op 35% van de brutohoeveelheid elektriciteit die is afgenomen in het kalenderjaar waarin de afgenomen brutohoeveelheid elektriciteit voor het eerst aanleiding geeft tot het moeten voldoen aan de verplichting, vermeld in paragraaf 1, uitgedrukt in kWh, gedeeld door 900 vollasturen. De kilowatt piek die door de voormelde berekening wordt verkregen, wordt naar boven afgerond op een geheel getal. Het kalenderjaar dat voor het eerst aanleiding geeft tot het moeten voldoen aan de verplichting, vermeld in paragraaf 1, wordt voor dit lid vastgesteld met toepassing van artikel 6.7.5/1.
Het piekvermogen van de fotovoltaïsche zonnepanelen wordt ook beperkt op basis van het maximaal nog aansluitbare injectievermogen op het afnamepunt van meer dan 1 GWh. Het maximaal nog aansluitbaar injectievermogen op het toegangspunt volgt uit een door de eigenaar, erfpachter of opstalhouder van gebouwen als vermeld in artikel 6.7.2, aan het VEKA voorgelegde actuele netstudie elektriciteit die is uitgevoerd door de distributienetbeheerder of de beheerder van het plaatselijk vervoersnet. Daarbij wordt ook rekening gehouden met het injectievermogen dat al is ingenomen door de bestaande elektriciteitsproductie op het moment van de voormelde netstudie op het toegangspunt in kwestie of met het vermogen van de elektriciteitsproductie uit hernieuwbare energiebronnen op het toegangspunt in kwestie die in dienst genomen zijn tegen de uiterste datum van indienstname van de installaties die nodig zijn om te voldoen aan de PV-verplichting voor grote afnemers, vermeld in dit hoofdstuk. Het maximaal nog aansluitbaar injectievermogen dat wordt verkregen door de voormelde berekening, wordt gedeeld door 0,7 om het te plaatsen piekvermogen van de fotovoltaïsche zonnepanelen te bepalen. Het te plaatsen piekvermogen dat door de voormelde berekening wordt verkregen, wordt naar boven afgerond op een geheel getal.
```

### flemish-energy-decree-2010 p-eead70fd32cd38618467da73 (context)

```text
§2. Het uitstel voor de gebouwen overeenkomstig artikel 6.7.5 is van rechtswege nietig als de uitzondering, vermeld in paragraaf 1, van toepassing is op dezelfde gebouwen.
```

### flemish-energy-decree-2010 p-35c601bef69a7465d227c02c (cited, excerpt; full text: grep docs/legal-knowledge/generated/sources/flemish-energy-decree-2010.md)

```text
§1. Uiterlijk op 1 april 2026 worden fotovoltaïsche zonnepanelen in dienst genomen op de gebouwen die aangesloten zijn op een afnamepunt met een afgenomen brutohoeveelheid elektriciteit van meer dan 250 MWh tijdens het kalenderjaar 2021 of het kalenderjaar 2022. Als op een afnamepunt de brutohoeveelheid elektriciteit pas vanaf het kalenderjaar 2023 meer dan 250 MWh bedraagt, worden uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op het kalenderjaar waarin de afgenomen bruto hoeveelheid elektriciteit op een afnamepunt 250 MWh overschrijdt, fotovoltaïsche zonnepanelen in dienst genomen. Als op een afnamepunt de afgenomen brutohoeveelheid elektriciteit vanaf het kalenderjaar 2026 meer dan 100 MWh bedraagt, worden uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op het kalenderjaar waarin de afgenomen brutohoeveelheid elektriciteit op een afnamepunt 100 MWh overschrijdt, fotovoltaïsche zonnepanelen in dienst genomen.
Als de horizontale dakoppervlakte van de gebouwen op het afnamepunt met een afgenomen brutohoeveelheid elektriciteit van meer dan 250 MWh, toeneemt door ingebruikname van nieuwe gebouwen die aangesloten zijn op dat afnamepunt, door bestaande gebouwen op dat afnamepunt aan te sluiten, of door uitbreiding van bestaande gebouwen aangesloten op dat afnamepunt worden uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op de aansluiting van de nieuwe of bestaande gebouwen of de uitbreiding van het bestaande gebouw, fotovoltaïsche zonnepanelen in dienst genomen, rekening houdend met de nieuwe horizontale dakoppervlakte bij de toepassing van artikel 6.7.1, eerste lid. Als de horizontale dakoppervlakte van de gebouwen op het afnamepunt met een afgenomen brutohoeveelheid elektriciteit van meer dan 250 MWh wijzigt door het slopen en heropbouwen van gebouwen of door het vervangen van het dak van gebouwen die aangesloten zijn op dat afnamepunt, worden fotovoltaïsche zonnepanelen in dienst genomen, rekening houdend met de nieuwe of vernieuwde horizontale dakoppervlakte bij toepassing van artikel 6.7.1, eerste lid. Voor de afgenomen brutohoeveelheid elektriciteit vanaf het kalenderjaar 2026 wordt de drempel, vermeld in dit lid, verlaagd naar 100 MWh.
Aan de verplichting, vermeld in het eerste en tweede lid, kan worden voldaan door:
1° fotovoltaïsche zonnepanelen in dienst te nemen op daken van gebouwen
2° fotovoltaïsche zonnepanelen in dienst te nemen op gevels van gebouwen;
3° fo
[... 5011 characters after]
```

### flemish-energy-decree-2010 p-d2a82d8e0bbec70cb039787d (context)

```text
§2. Het piekvermogen van de fotovoltaïsche zonnepanelen, vermeld in paragraaf 1, bedraagt:
1° vanaf 1 april 2026 minimaal 12,5 wattpiek per vierkante meter horizontale dakoppervlakte, vermeld in artikel 6.7.1, eerste lid;
2° vanaf 1 januari 2030 minimaal 18,75 wattpiek per vierkante meter horizontale dakoppervlakte, vermeld in artikel 6.7.1, eerste lid;
3° vanaf 1 januari 2035 minimaal 25 wattpiek per vierkante meter horizontale dakoppervlakte, vermeld in artikel 6.7.1, eerste lid.
Voor het verstrengingspad, vermeld in het eerste lid, 2° en 3°, wordt rekening gehouden met artikel 6.7.8, §3 voor het bepalen van het piekvermogen van de fotovoltaïsche zonnepanelen.
Het piekvermogen, vermeld in het eerste lid, wordt afgetopt op 35% van de brutohoeveelheid elektriciteit die is afgenomen in het kalenderjaar waarin de afgenomen bruto hoeveelheid elektriciteit voor het eerst aanleiding geeft tot het moeten voldoen aan de verplichting vermeld in paragraaf 1, uitgedrukt in kWh, gedeeld door 900 vollasturen. De kilowatt piek die door de voormelde berekening wordt verkregen, wordt afgerond op een geheel getal. Het kalenderjaar dat voor het eerst aanleiding geeft tot het moeten voldoen aan de verplichting, vermeld in paragraaf 1, wordt voor dit lid vastgesteld met toepassing van artikel 6.7.10/1.
Het piekvermogen van de fotovoltaïsche zonnepanelen wordt ook beperkt op basis van het maximaal nog aansluitbare injectievermogen op het afnamepunt van meer dan 250 MWh, of 100 MWh vanaf 2026. Het maximaal nog aansluitbaar injectievermogen op het toegangspunt volgt uit een door de eigenaar, erfpachter of opstalhouder van gebouwen als vermeld in artikel 6.7.7, aan het VEKA voorgelegde actuele netstudie elektriciteit die is uitgevoerd door de distributienetbeheerder of de beheerder van het plaatselijk vervoersnet. Daarbij wordt ook rekening gehouden met het injectievermogen dat al is ingenomen door de bestaande elektriciteitsproductie op het moment van de voormelde netstudie op het toegangspunt in kwestie of met het vermogen van elektriciteitsproductie uit hernieuwbare energiebronnen op het toegangspunt in kwestie die in dienst genomen zijn tegen de uiterste datum van indienstname van de installaties om te voldoen aan de PV-verplichting voor grote afnemers, vermeld in dit hoofdstuk. Het maximaal nog aansluitbaar injectievermogen dat wordt verkregen door de voormelde berekening wordt gedeeld door 0,7 om het te plaatsen piekvermogen van de fotovoltaïsche zonnepanelen te bepalen. Het te plaatsen piekvermogen dat door de voormelde berekening wordt verkregen, wordt naar boven afgerond op een geheel getal.
```

## lk-b02d3e2f-6bbc-421d-bbd6-aa93226a180b

- inputSha256: `7c1bc7604a449640d411fa1bd9fd8a8831b7705b5c388599ea8f6104f084eb54`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-b02d3e2f-6bbc-421d-bbd6-aa93226a180b",
 "kind": "exception",
 "title": "Flemish rooftop PV statutory demolition and roof replacement deferral conditions",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-3684105e16f48011aa3ed40a",
   "versionId": "1540854",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De Vlaamse Regering kan uitzonderingen of een uitstel vaststellen voor de verplichting, vermeld in het eerste lid, voor gebouwen of delen van gebouwen, en kan daartoe de randvoorwaarden vastleggen."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-3684105e16f48011aa3ed40a",
   "versionId": "1540854",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Het uitstel kan nooit meer dan vijf jaar bedragen vanaf het ingaan van het uitstel."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-3684105e16f48011aa3ed40a",
   "versionId": "1540854",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "niet binnen drie jaar na het ingaan van het uitstel een omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot sloop kan voorleggen, voor zover een omgevingsvergunning voor sloop is vereist, of niet binnen twee jaar na het ingaan van het uitstel een door een aannemer getekende offerte voor de vervanging van het dak kan voorleggen."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-3684105e16f48011aa3ed40a",
   "versionId": "1540854",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Het voormelde uitstel in geval van sloop van een gebouw of dakvervanging vervalt ook als binnen vijf jaar na het ingaan van het uitstel dat aan de aanvrager is toegekend, het gebouw niet is gesloopt of het dak niet is vervangen."
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-deda41d559a8b5b6a7f0934b",
   "versionId": "1536387",
   "versionStart": "2026-04-16",
   "versionEnd": "",
   "quote": "Het VEKA kan, na aanvraag van de eigenaar, opstalhouder of erfpachter, uitstel verlenen voor gebouwen die volledig of gedeeltelijk zullen worden gesloopt en heropgebouwd of waarvan het dak volledig of gedeeltelijk zal worden vervangen."
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-deda41d559a8b5b6a7f0934b",
   "versionId": "1536387",
   "versionStart": "2026-04-16",
   "versionEnd": "",
   "quote": "Het uitstel wordt verleend voor het geheel of een gedeelte van de horizontale dakoppervlakte van de gebouwen die volledig of gedeeltelijk worden gesloopt of waarvan het dak volledig of gedeeltelijk wordt vervangen."
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-deda41d559a8b5b6a7f0934b",
   "versionId": "1536387",
   "versionStart": "2026-04-16",
   "versionEnd": "",
   "quote": "Het uitstel gaat in vanaf de betekening van de beslissing en bedraagt vijf jaar."
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-deda41d559a8b5b6a7f0934b",
   "versionId": "1536387",
   "versionStart": "2026-04-16",
   "versionEnd": "",
   "quote": "De werken die het voorwerp uitmaken van de aanvraag tot uitstel, mogen pas worden aangevat na de betekening van de beslissing."
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-deda41d559a8b5b6a7f0934b",
   "versionId": "1536387",
   "versionStart": "2026-04-16",
   "versionEnd": "",
   "quote": "Een beroep bij een administratief rechtscollege over de omgevingsvergunning voor sloop, vermeld in het tweede lid, schorst de termijnen, vermeld in het eerste lid, vijfde zin, het tweede lid en het derde lid, als een omgevingsvergunning voor sloop vereist is."
  },
  {
   "id": "e10",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-829ed911f692bebcb705ef0f",
   "versionId": "1536395",
   "versionStart": "2026-04-16",
   "versionEnd": "",
   "quote": "Het VEKA kan, na aanvraag van de eigenaar, opstalhouder of erfpachter, uitstel verlenen voor gebouwen die volledig of gedeeltelijk zullen worden gesloopt en heropgebouwd of waarvan het dak volledig of gedeeltelijk zal worden vervangen."
  },
  {
   "id": "e11",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-829ed911f692bebcb705ef0f",
   "versionId": "1536395",
   "versionStart": "2026-04-16",
   "versionEnd": "",
   "quote": "Het uitstel gaat in vanaf de betekening van de beslissing en bedraagt vijf jaar."
  },
  {
   "id": "e12",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-829ed911f692bebcb705ef0f",
   "versionId": "1536395",
   "versionStart": "2026-04-16",
   "versionEnd": "",
   "quote": "De werken die het voorwerp uitmaken van de aanvraag tot uitstel, mogen pas worden aangevat na de betekening van de beslissing."
  },
  {
   "id": "e13",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-829ed911f692bebcb705ef0f",
   "versionId": "1536395",
   "versionStart": "2026-04-16",
   "versionEnd": "",
   "quote": "Een beroep bij een administratief rechtscollege over de omgevingsvergunning voor sloop, vermeld in het tweede lid, schorst de termijnen, vermeld in het eerste lid, vijfde zin, het tweede lid en het derde lid, als een omgevingsvergunning voor sloop vereist is."
  },
  {
   "id": "e14",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-24b2e2bc79c2d47c91312df3",
   "versionId": "1536387",
   "versionStart": "2026-04-16",
   "versionEnd": "",
   "quote": "Bij een volledige of gedeeltelijke sloop van een gebouw zonder heropbouw zijn artikel 6.7.3 en 6.7.4 niet van toepassing op het gedeelte van het dakoppervlak dat niet wordt heropgebouwd."
  },
  {
   "id": "e15",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-94ef88f7259fac125f3fa6fb",
   "versionId": "1536395",
   "versionStart": "2026-04-16",
   "versionEnd": "",
   "quote": "Bij een volledige of gedeeltelijke sloop van een gebouw zonder heropbouw zijn artikel 6.7.8 en 6.7.9 niet van toepassing op het gedeelte van het dakoppervlak dat niet wordt heropgebouwd."
  },
  {
   "id": "e16",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-deda41d559a8b5b6a7f0934b",
   "versionId": "1536387",
   "versionStart": "2026-04-16",
   "versionEnd": "",
   "quote": "In geval van volledige of gedeeltelijke sloop voor heropbouw legt de eigenaar, erfpachter of opstalhouder van de gebouwen uiterlijk drie jaar na de betekening van de beslissing tot het verlenen van uitstel een omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot sloop voor aan het VEKA, voor zover een omgevingsvergunning voor sloop is vereist."
  },
  {
   "id": "e17",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-deda41d559a8b5b6a7f0934b",
   "versionId": "1536387",
   "versionStart": "2026-04-16",
   "versionEnd": "",
   "quote": "In geval van volledige of gedeeltelijke vervanging van het dak legt de eigenaar, erfpachter of opstalhouder van de gebouwen uiterlijk twee jaar na de betekening van de beslissing tot het verlenen van uitstel een getekende offerte voor dakvervanging voor aan het VEKA."
  },
  {
   "id": "e18",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-deda41d559a8b5b6a7f0934b",
   "versionId": "1536387",
   "versionStart": "2026-04-16",
   "versionEnd": "",
   "quote": "In zijn aanvraag toont de eigenaar, opstalhouder of erfpachter aan dat een of meer van de gebouwen volledig of gedeeltelijk worden gesloopt en heropgebouwd of dat een of meer van de daken volledig of gedeeltelijk worden vervangen."
  },
  {
   "id": "e19",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-deda41d559a8b5b6a7f0934b",
   "versionId": "1536387",
   "versionStart": "2026-04-16",
   "versionEnd": "",
   "quote": "Binnen zestig dagen na de dag waarop het VEKA de voormelde aanvraag heeft ontvangen, brengt het VEKA de eigenaar, erfpachter of opstalhouder van de gebouwen op de hoogte van de beslissing over de vraag tot uitstel."
  },
  {
   "id": "e20",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-829ed911f692bebcb705ef0f",
   "versionId": "1536395",
   "versionStart": "2026-04-16",
   "versionEnd": "",
   "quote": "In geval van volledige of gedeeltelijke sloop voor heropbouw legt de eigenaar, erfpachter of opstalhouder van de gebouwen uiterlijk drie jaar na de betekening van de beslissing tot het verlenen van uitstel een omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot sloop voor aan het VEKA, voor zover een omgevingsvergunning voor sloop is vereist."
  },
  {
   "id": "e21",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-829ed911f692bebcb705ef0f",
   "versionId": "1536395",
   "versionStart": "2026-04-16",
   "versionEnd": "",
   "quote": "In geval van volledige of gedeeltelijke vervanging van het dak legt de eigenaar, erfpachter of opstalhouder van de gebouwen uiterlijk twee jaar na de betekening van de beslissing tot het verlenen van uitstel een getekende offerte voor dakvervanging voor aan het VEKA."
  },
  {
   "id": "e22",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-829ed911f692bebcb705ef0f",
   "versionId": "1536395",
   "versionStart": "2026-04-16",
   "versionEnd": "",
   "quote": "In zijn aanvraag toont de eigenaar, opstalhouder of erfpachter aan dat een of meer van de gebouwen volledig of gedeeltelijk worden gesloopt en heropgebouwd of dat een of meer van de daken volledig of gedeeltelijk worden vervangen."
  },
  {
   "id": "e23",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-829ed911f692bebcb705ef0f",
   "versionId": "1536395",
   "versionStart": "2026-04-16",
   "versionEnd": "",
   "quote": "Binnen zestig dagen na de dag waarop het VEKA de voormelde aanvraag heeft ontvangen, brengt het VEKA de eigenaar, erfpachter of opstalhouder van de gebouwen op de hoogte van de beslissing over de vraag tot uitstel."
  }
 ],
 "actor": {
  "text": "Owner, superficies holder or emphyteutic lessee applying to VEKA for the PV deferral; the contractor's signed offer is evidence, not proof that the contractor is the statutory applicant.",
  "evidenceIds": [
   "e5",
   "e10",
   "e3"
  ]
 },
 "action": {
  "text": "For approved total or partial demolition with rebuilding or roof replacement, VEKA may grant a five-year deferral of the PV obligation for the affected roof area. It lapses under the statutory evidence and completion conditions.",
  "evidenceIds": [
   "e5",
   "e6",
   "e7",
   "e10",
   "e11",
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Apply to VEKA and demonstrate the planned demolition with rebuilding or full/partial roof replacement. Deferral is restricted to the affected horizontal roof area. Works may not start until decision notification; VEKA notifies its decision within 60 days after receipt of the application, not deemed approval.",
   "evidenceIds": [
    "e5",
    "e6",
    "e8",
    "e10",
    "e12",
    "e18",
    "e19",
    "e22",
    "e23"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "An appeal to an administrative court concerning the demolition permit, if required, suspends the periods expressly identified in §1 of the relevant implementing article. The exact effect on the statutory lapse condition must be checked before computing an extended completion date.",
   "evidenceIds": [
    "e9",
    "e13"
   ]
  },
  {
   "text": "Demolition without rebuilding is a separate exemption/notification route under §2, not this approved deferral.",
   "evidenceIds": [
    "e14",
    "e15"
   ]
  }
 ],
 "timing": [
  {
   "text": "Five years from notification of the deferral decision, subject to statutory lapse and the expressly stated suspension provisions.",
   "evidenceIds": [
    "e7",
    "e11",
    "e2",
    "e9",
    "e13"
   ]
  },
  {
   "text": "Present to VEKA the required demolition permit within three years (if a permit is required), or contractor-signed roof-replacement offer within two years, from notification of the deferral decision. Complete demolition or replacement within five years from commencement of the deferral under the statutory lapse rule, subject to the express suspension provisions; merely obtaining the permit or signing the offer is not presentation.",
   "evidenceIds": [
    "e3",
    "e4",
    "e7",
    "e11",
    "e16",
    "e17",
    "e20",
    "e21"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026, as indexed. Verify authentic, current version and special implementing provisions.",
  "No automatic right to deferral: VEKA grant and notification are necessary. Check the applicable public/general regime (Energiebesluit arts. 6.7.5 and 6.7.10) and the separate notification requirements for demolition without rebuilding, other deferral grounds, the exact application deadline, and appeal effects; do not treat guidance as binding law. Neither a filed application nor an offer by itself authorizes starting work. This record does not decide the disputed public-sector consumption exemption in art. 6.7.10/1.",
  "Independent review required. No executable rule; empty collections do not imply absence.",
  "Presentation to VEKA and decision notification period are explicit; the effect of administrative appeal on the statutory lapse condition is not automatically inferred."
 ]
}
```

### flemish-energy-decree-2009 p-66a0edf05becc1915f8f41a8 (context)

```text
§ 3. De garanties van oorsprong die de Vlaamse Nutsregulator toegekend heeft, worden geregistreerd in een centrale databank. De Vlaamse Regering bepaalt de specificaties die per garantie van oorsprong in de centrale databank worden opgenomen.
Voor de uitvoering van zijn taken heeft het VEKA lees- en schrijfrecht in die centrale databank.
Voor de uitvoering van de taken die hen door of krachtens dit artikel zijn opgedragen hebben de volgende instanties lees- en schrijfrecht in de centrale databank:
1° wat betreft elektriciteit: de elektriciteitsdistributienetbeheerders, de beheerder van het plaatselijk vervoersnet van elektriciteit en de transmissienetbeheerder;
2° wat betreft gas: de aardgasdistributienetbeheerder en de beheerder van het vervoersnet;
3° wat betreft warmte of koude: de warmte- en koudenetbeheerders.
Jaarlijks wordt door de Vlaamse Nutsregulator uiterlijk op 31 januari het aantal garanties van oorsprong dat gedurende het vorige kalenderjaar aan rechtspersonen is toegekend actief openbaar gemaakt. De voormelde openbaarmaking bevat al de volgende elementen per rechtspersoon:
1° het ondernemingsnummer, vermeld in artikel III.17 van het Wetboek van economisch recht, van de ontvanger van de garanties van oorsprong en ook de naam, het postnummer, de gemeente en het land die aan dat ondernemingsnummer of vergelijkbaar identificatienummer gekoppeld zijn;
2° het adres van de productie-installatie waar de garanties van oorsprong terechtkomen, op basis van het postnummer van het vestigingsnummer of de andere lokalisatieparameter in het dossierbehandelingssysteem;
3° per productie-installatie, vermeld in paragraaf 1, en per ondernemingsnummer: het vermogen en de datum van indienstname, de technologie, het aantal garanties van oorsprong dat per jaar gedurende de vorige tien jaar is toegekend.
De databank dient voor het verwerken en opvolgen van de aanvraag, de behandeling, de toekenning, de verhandeling, de import, de export, de vernietiging en de inlevering van garanties van oorsprong, alsook voor de handhaving van de certificatenverplichtingen, de verkoop van elektriciteit als groene stroom, en voor controle en transparantie van de markt, en de rapportering en controle van andere verplichtingen die door of krachtens titel V en VII van dit decreet worden ingesteld.
De Vlaamse Nutsregulator is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De persoonsgegevens die in het kader van het toekennen van garanties van oorsprong worden verwerkt, worden bewaard tot één jaar na het verstrijken van de periode waarin de garanties van oorsprong geldig zijn.
```

### flemish-energy-decree-2009 p-3684105e16f48011aa3ed40a (cited)

```text
§1. De Vlaamse Regering kan de natuurlijke persoon of rechtspersoon die de eigenaar, erfpachter of opstalhouder van een gebouw is, verplichten om op een deel of het geheel van de dakoppervlakte fotovoltaïsche zonnepanelen te installeren. De Vlaamse Regering kan met betrekking tot die verplichting de nadere modaliteiten vastleggen met betrekking tot het te installeren vermogen, de technische vereisten en de randvoorwaarden met betrekking tot de termijn waarbinnen de plaatsing ervan gebeurt.
De verplichting, vermeld in het eerste lid, is dan van toepassing op de eigenaar, erfpachter of opstalhouder van gebouwen met op jaarbasis een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh.
In afwijking van het tweede lid is de verplichting, vermeld in het eerste lid, van toepassing op gebouwen van publieke organisaties met op jaarbasis een afgenomen brutohoeveelheid elektriciteit met een drempelwaarde van minimaal 500 MWh. Tussen 1 januari 2023 en 31 december 2025 kan de Vlaamse Regering deze drempel waarde verlagen naar minimaal 250 MWh. Vanaf 1 januari 2026 geldt een drempel waarde van minimaal 100 MWh.
De Vlaamse Regering kan hierbij bepalen dat de verplichting, vermeld in het eerste lid, niet van toepassing is als het gemiddelde elektriciteitsverbruik van de drie voorafgaande kalenderjaren meer dan 10 procent lager is dan de verbruiken, vermeld in het tweede en derde lid. De Vlaamse Regering kan in afwijking hiervan bepalen dat de verplichting, vermeld in het eerste lid en tweede lid, van toepassing blijft als er in minstens een van de voorgaande drie kalenderjaren op het afnamepunt geen elektriciteitsverbruik is.
De Vlaamse Regering kan de voorwaarden bepalen waaronder fotovoltaïsche zonnepanelen niet in dienst genomen op de dakoppervlakte, andere vormen van hernieuwbare energie of participatie in een hernieuwbare-energieproject ook in aanmerking worden genomen voor het voldoen aan de verplichting, vermeld in het eerste lid.
De Vlaamse Regering kan uitzonderingen of een uitstel vaststellen voor de verplichting, vermeld in het eerste lid, voor gebouwen of delen van gebouwen, en kan daartoe de randvoorwaarden vastleggen. Het uitstel kan nooit meer dan vijf jaar bedragen vanaf het ingaan van het uitstel. De Vlaamse Regering kan in ieder geval uitzonderingen of een uitstel vaststellen voor de verplichting, vermeld in het eerste lid, voor gebouwen of delen van gebouwen die zullen worden gesloopt of waarvan het dak of een deel van het dak zal worden vervangen binnen een door de Vlaamse Regering te bepalen termijn. Het voormelde uitstel in geval van sloop van een gebouw of dakvervanging vervalt als de natuurlijke persoon of rechtspersoon die de eigenaar, erfpachter of opstalhouder is van een gebouw, niet binnen drie jaar na het ingaan van het uitstel een omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot sloop kan voorleggen, voor zover een omgevingsvergunning voor sloop is vereist, of niet binnen twee jaar na het ingaan van het uitstel een door een aannemer getekende offerte voor de vervanging van het dak kan voorleggen. Het voormelde uitstel in geval van sloop van een gebouw of dakvervanging vervalt ook als binnen vijf jaar na het ingaan van het uitstel dat aan de aanvrager is toegekend, het gebouw niet is gesloopt of het dak niet is vervangen.
```

### flemish-energy-decree-2009 p-119771e54b8b65bab1cd841a (context)

```text
§2. De Vlaamse Regering kan aan de eigenaar, erfpachter of opstalhouder van een gebouw als vermeld in paragraaf 1 een meldingsplicht opleggen met betrekking tot de dakoppervlakte, de elektriciteitsafname, de geïnstalleerde en operationele fotovoltaïsche zonnepanelen en andere vormen van hernieuwbare energie of participatie in een hernieuwbare-energieproject als vermeld in paragraaf 1, vijfde lid.
```

### flemish-energy-decree-2010 p-4e773deb8157133b692a88ab (context)

```text
§3. Bij de toepassing van het verstrengingspad, vermeld in artikel 6.7.3, §2, wordt rekening gehouden met:
1° voor de toepassing van het verstrengingspad vanaf 1 januari 2030 als de datum waarop de fotovoltaïsche zonnepanelen in dienst moeten worden genomen, als vermeld in artikel 6.7.3, §1, voor 1 januari 2030 ligt:
a) het in dienst genomen piekvermogen van de fotovoltaïsche zonnepanelen, voor het voldoen aan de verplichting in artikel 6.7.3, §1 en §2, eerste lid, 1°;
b) het in dienst genomen piekvermogen van de fotovoltaïsche zonnepanelen waaraan is bijgedragen via de participatieovereenkomsten overeenkomstig paragraaf 2, zevende lid;
c) het in dienst genomen equivalente nominaal vermogen van de hernieuwbare energietechnologie, vermeld in paragraaf 1, eerste lid, 1° tot en met 5°, om te voldoen aan de verplichting vermeld in paragraaf 1. De equivalentie wordt berekend conform paragraaf 1, derde lid;
d) het in dienst genomen equivalente nominaal vermogen van de hernieuwbare energietechnologie, vermeld in paragraaf 2, eerste lid, 3° tot en met 7°, waaraan is bijgedragen via participatieovereenkomsten overeenkomstig paragraaf 2, zevende lid en dat nog niet in rekening gebracht werd voor het voldoen aan de verplichting vermeld in artikel 6.7.3, §2, eerste lid, 1°. De equivalentie wordt berekend conform paragraaf 1, derde lid;
2° voor de toepassing van het verstrengingspad vanaf 1 januari 2035 als de datum waarop de fotovoltaïsche zonnepanelen in dienst moeten worden genomen, als vermeld in artikel 6.7.3, §1, voor 1 januari 2035 ligt:
a) het reëel in dienst genomen piekvermogen van de fotovoltaïsche zonnepanelen, voor het voldoen aan de verplichting in artikel 6.7.3, §1 en §2, eerste lid, 1° en 2°;
b) het in dienst genomen piekvermogen van de fotovoltaïsche zonnepanelen waaraan is bijgedragen via de participatieovereenkomsten overeenkomstig paragraaf 2, zevende lid;
c) het in dienst genomen equivalente nominaal vermogen van de hernieuwbare energietechnologie, vermeld in paragraaf 1, eerste lid, 1° tot en met 5°, om te voldoen aan de verplichting vermeld in paragraaf 1. De equivalentie wordt berekend conform paragraaf 1, derde lid.
d) het in dienst genomen equivalente nominaal vermogen van de hernieuwbare energietechnologie, vermeld in paragraaf 2, eerste lid, 3° tot en met 7°, waaraan is bijgedragen via participatieovereenkomsten overeenkomstig paragraaf 2, zevende lid en dat nog niet in rekening gebracht werd voor het voldoen aan de verplichtingen vermeld in artikel 6.7.3, §2, eerste lid, 1° en 2°. De equivalentie wordt berekend conform paragraaf 1, derde lid.
```

### flemish-energy-decree-2010 p-deda41d559a8b5b6a7f0934b (cited)

```text
§1. Het VEKA kan, na aanvraag van de eigenaar, opstalhouder of erfpachter, uitstel verlenen voor gebouwen die volledig of gedeeltelijk zullen worden gesloopt en heropgebouwd of waarvan het dak volledig of gedeeltelijk zal worden vervangen. Het uitstel wordt verleend voor het geheel of een gedeelte van de horizontale dakoppervlakte van de gebouwen die volledig of gedeeltelijk worden gesloopt of waarvan het dak volledig of gedeeltelijk wordt vervangen. In zijn aanvraag toont de eigenaar, opstalhouder of erfpachter aan dat een of meer van de gebouwen volledig of gedeeltelijk worden gesloopt en heropgebouwd of dat een of meer van de daken volledig of gedeeltelijk worden vervangen. Binnen zestig dagen na de dag waarop het VEKA de voormelde aanvraag heeft ontvangen, brengt het VEKA de eigenaar, erfpachter of opstalhouder van de gebouwen op de hoogte van de beslissing over de vraag tot uitstel. Het uitstel gaat in vanaf de betekening van de beslissing en bedraagt vijf jaar. De werken die het voorwerp uitmaken van de aanvraag tot uitstel, mogen pas worden aangevat na de betekening van de beslissing.
In geval van volledige of gedeeltelijke sloop voor heropbouw legt de eigenaar, erfpachter of opstalhouder van de gebouwen uiterlijk drie jaar na de betekening van de beslissing tot het verlenen van uitstel een omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot sloop voor aan het VEKA, voor zover een omgevingsvergunning voor sloop is vereist.
In geval van volledige of gedeeltelijke vervanging van het dak legt de eigenaar, erfpachter of opstalhouder van de gebouwen uiterlijk twee jaar na de betekening van de beslissing tot het verlenen van uitstel een getekende offerte voor dakvervanging voor aan het VEKA.
Een beroep bij een administratief rechtscollege over de omgevingsvergunning voor sloop, vermeld in het tweede lid, schorst de termijnen, vermeld in het eerste lid, vijfde zin, het tweede lid en het derde lid, als een omgevingsvergunning voor sloop vereist is.
```

### flemish-energy-decree-2010 p-24b2e2bc79c2d47c91312df3 (context)

```text
§2. Bij een volledige of gedeeltelijke sloop van een gebouw zonder heropbouw zijn artikel 6.7.3 en 6.7.4 niet van toepassing op het gedeelte van het dakoppervlak dat niet wordt heropgebouwd. De eigenaar, erfpachter of opstalhouder van de gebouwen, als vermeld in artikel 6.7.2, maakt in dat geval melding van de sloop zonder heropbouw bij het VEKA.
In geval van een volledige of gedeeltelijke sloop van een gebouw zonder heropbouw legt de eigenaar, erfpachter of opstalhouder aan het VEKA uiterlijk drie jaar nadat de geplande sloop is gemeld aan het VEKA, een omgevingsvergunning voor stedenbouwkundige handelingen voor de sloop voor, voor zover een omgevingsvergunning voor sloop is vereist. De uitzondering vervalt als de natuurlijke persoon of rechtspersoon die de eigenaar, erfpachter of opstalhouder is van een gebouw dat volledig of gedeeltelijk gesloopt wordt zonder heropbouw, de omgevingsvergunning voor stedenbouwkundige handelingen voor de sloop niet binnen drie jaar na de melding aan het VEKA bezorgt, voor zover een omgevingsvergunning voor sloop is vereist. De uitzondering vervalt ook als binnen vijf jaar na het ingaan van de uitzondering het gebouw niet is gesloopt.
Een beroep bij een administratief rechtscollege over de omgevingsvergunning voor sloop, vermeld in het tweede lid, schorst de termijnen, vermeld in het tweede lid, als een omgevingsvergunning voor sloop vereist is.
§2/1. Voor een gebouw dat is aangesloten of de gebouwen die zijn aangesloten op een afnamepunt dat onder de verplichting, vermeld in artikel 6.7.3, §1, eerste lid, valt, is uitstel van toepassing op de horizontale dakoppervlakte na het voorleggen van een authentieke akte of authentieke aktes bij een notariële overdracht in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht voor het gebouw.
Het uitstel, vermeld in het eerste lid, is alleen van toepassing als al de volgende voorwaarden zijn vervuld:
1° de authentieke akte bij een notariële overdracht in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht is verleden binnen een periode van twaalf maanden vóór een van de volgende data:
a) de datum waarop voor het afnamepunt voor het eerst aan de verplichting, vermeld in artikel 6.7.3, §2, eerste lid, 1°, moet worden voldaan;
b) de datum waarop voor het afnamepunt voor het eerst aan de verplichting, vermeld in artikel 6.7.3, §2, eerste lid, 2°, moet worden voldaan;
c) de datum waarop voor het afnamepunt voor het eerst aan de verplichting, vermeld in artikel 6.7.3, §2, eerste lid, 3°, moet worden voldaan;
2° op het moment van het verlijden van de authentieke akte is het gebouw aangesloten op een afnamepunt dat onder het toepassingsgebied valt van de verplichting, vermeld in artikel 6.7.3, §1, eerste lid;
3° de nieuwe eigenaar, erfpachter of opstalhouder van het gebouw is op het moment van het verlijden van de authentieke akte nog geen eigenaar, erfpachter of opstalhouder van een gebouw dat is aangesloten op hetzelfde afnamepunt;
4° de volledige melding wordt per afnamepunt uiterlijk zestig dagen na het verlijden van de authentieke akte door de nieuwe eigenaar, erfpachter of opstalhouder ingediend bij het VEKA, met een elektronisch formulier dat het VEKA ter beschikking stelt. Het uitstel is niet van toepassing als de melding meer dan zestig dagen na het verlijden van de authentieke akte is ingediend. De melding bevat al de volgende elementen:
a) een kopie van de authentieke akte;
b) de datum van het verlijden van de authentieke akte;
c) het afnamepunt waarop het gebouw is aangesloten of de gebouwen zijn aangesloten waarvoor het uitstel wordt gemeld, geïdentificeerd is of zijn door de EAN-code voor afname;
d) de gegevens van de nieuwe eigenaar, erfpachter of opstalhouder van het gebouw dat aangesloten is of de gebouwen die aangesloten zijn op het afnamepunt, die de melding indient. De melding wordt ingediend namens de eigenaars, erfpachters of opstalhouders die conform artikel 6.7.3, §1, in solidum ertoe gehouden zijn om aan de verplichting te voldoen;
e) de totale horizontale dakoppervlakte van het gebouw of de gebouwen waarop de authentieke akte betrekking heeft en waarvoor de melding wordt gedaan.
In afwijking van het tweede lid, 4°, wordt de melding van het uitstel uiterlijk zestig dagen na de inwerkingtreding van dit artikel bij het VEKA ingediend als de authentieke akte is verleden vóór de datum van inwerkingtreding van dit artikel, met een elektronisch formulier dat het VEKA ter beschikking stelt. Het uitstel, vermeld in het eerste lid, is niet van toepassing voor gebouwen waarbij de authentieke aktes verleden zijn vóór de datum van inwerkingtreding van dit artikel als de volledige melding na zestig dagen na de inwerkingtreding van dit artikel wordt ingediend.
De melding, vermeld in het tweede lid, 4°, kan betrekking hebben op verschillende gebouwen als de gebouwen waarvoor de melding wordt ingediend, zijn aangesloten op hetzelfde afnamepunt.
De melding, vermeld in het tweede lid, 4°, kan door de indiener enkel worden ingetrokken binnen de termijn tegen dewelke de melding uiterlijk moet zijn ingediend conform het tweede lid, 4° of het derde lid.
```

### flemish-energy-decree-2010 p-9e19caa951e6b012c020bda2 (context)

```text
§3. Bij de toepassing van het verstrengingspad, vermeld in artikel 6.7.8, §2, wordt rekening gehouden met:
1° voor de toepassing van het verstrengingspad vanaf 1 januari 2030 als de datum waarop de fotovoltaïsche zonnepanelen in dienst moeten worden genomen, als vermeld in artikel 6.7.8, §1, voor 1 januari 2030 ligt:
a) het in dienst genomen piekvermogen van de fotovoltaïsche zonnepanelen, voor het voldoen aan de verplichting in artikel 6.7.8, §1 en §2, eerste lid, 1°;
b) het in dienst genomen piekvermogen van de fotovoltaïsche zonnepanelen waaraan is bijgedragen via de participatieovereenkomsten overeenkomstig paragraaf 2, zevende lid;
c) het in dienst genomen equivalente nominaal vermogen van de hernieuwbare energietechnologie, vermeld in paragraaf 1, eerste lid, 1° tot en met 5°, om te voldoen aan de verplichting vermeld in paragraaf 1. De equivalentie wordt berekend conform paragraaf 1, derde lid;
d) het in dienst genomen equivalente nominaal vermogen van de hernieuwbare energietechnologie, vermeld in paragraaf 2, eerste lid, 3° tot en met 7°, waaraan is bijgedragen via participatieovereenkomsten overeenkomstig paragraaf 2, zevende lid en dat nog niet in rekening gebracht werd voor het voldoen aan de verplichting vermeld in artikel 6.7.8, §2, eerste lid, 1°. De equivalentie wordt berekend conform paragraaf 1, derde lid;
2° voor de toepassing van het verstrengingspad vanaf 1 januari 2035 als de datum waarop de fotovoltaïsche zonnepanelen in dienst moeten worden genomen, als vermeld in artikel 6.7.8, §1, voor 1 januari 2035 ligt:
a) het reëel in dienst genomen piekvermogen van de fotovoltaïsche zonnepanelen, voor het voldoen aan de verplichting in artikel 6.7.8, §1 en §2, eerste lid, 1° en 2°;
b) het in dienst genomen piekvermogen van de fotovoltaïsche zonnepanelen waaraan is bijgedragen via de participatieovereenkomsten overeenkomstig paragraaf 2, zevende lid;
c) het in dienst genomen equivalente nominaal vermogen van de hernieuwbare energietechnologie, vermeld in paragraaf 1, eerste lid, 1° tot en met 5°, om te voldoen aan de verplichting vermeld in paragraaf 1. De equivalentie wordt berekend conform paragraaf 1, derde lid;
d) het in dienst genomen equivalente nominaal vermogen van de hernieuwbare energietechnologie, vermeld in paragraaf 2, eerste lid, 3° tot en met 7°, waaraan is bijgedragen via participatieovereenkomsten overeenkomstig paragraaf 2, zevende lid en dat nog niet in rekening gebracht werd voor het voldoen aan de verplichtingen vermeld in artikel 6.7.8, §2, eerste lid, 1° en 2°. De equivalentie wordt berekend conform paragraaf 1, derde lid.
```

### flemish-energy-decree-2010 p-829ed911f692bebcb705ef0f (cited)

```text
§1. Het VEKA kan, na aanvraag van de eigenaar, opstalhouder of erfpachter, uitstel verlenen voor gebouwen die volledig of gedeeltelijk zullen worden gesloopt en heropgebouwd of waarvan het dak volledig of gedeeltelijk zal worden vervangen. Het uitstel wordt verleend voor het geheel of een gedeelte van de horizontale dakoppervlakte van de gebouwen die volledig of gedeeltelijk worden gesloopt of waarvan het dak volledig of gedeeltelijk wordt vervangen. In zijn aanvraag toont de eigenaar, opstalhouder of erfpachter aan dat een of meer van de gebouwen volledig of gedeeltelijk worden gesloopt en heropgebouwd of dat een of meer van de daken volledig of gedeeltelijk worden vervangen. Binnen zestig dagen na de dag waarop het VEKA de voormelde aanvraag heeft ontvangen, brengt het VEKA de eigenaar, erfpachter of opstalhouder van de gebouwen op de hoogte van de beslissing over de vraag tot uitstel. Het uitstel gaat in vanaf de betekening van de beslissing en bedraagt vijf jaar. De werken die het voorwerp uitmaken van de aanvraag tot uitstel, mogen pas worden aangevat na de betekening van de beslissing.
In geval van volledige of gedeeltelijke sloop voor heropbouw legt de eigenaar, erfpachter of opstalhouder van de gebouwen uiterlijk drie jaar na de betekening van de beslissing tot het verlenen van uitstel een omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot sloop voor aan het VEKA, voor zover een omgevingsvergunning voor sloop is vereist.
In geval van volledige of gedeeltelijke vervanging van het dak legt de eigenaar, erfpachter of opstalhouder van de gebouwen uiterlijk twee jaar na de betekening van de beslissing tot het verlenen van uitstel een getekende offerte voor dakvervanging voor aan het VEKA.
Een beroep bij een administratief rechtscollege over de omgevingsvergunning voor sloop, vermeld in het tweede lid, schorst de termijnen, vermeld in het eerste lid, vijfde zin, het tweede lid en het derde lid, als een omgevingsvergunning voor sloop vereist is.
```

### flemish-energy-decree-2010 p-94ef88f7259fac125f3fa6fb (context)

```text
§2. Bij een volledige of gedeeltelijke sloop van een gebouw zonder heropbouw zijn artikel 6.7.8 en 6.7.9 niet van toepassing op het gedeelte van het dakoppervlak dat niet wordt heropgebouwd. De eigenaar, erfpachter of opstalhouder van de gebouwen, als vermeld in artikel 6.7.7, maakt in dat geval melding van de sloop zonder heropbouw bij het VEKA.
In geval van een volledige of gedeeltelijke sloop van een gebouw zonder heropbouw legt de publieke organisatie die eigenaar, erfpachter of opstalhouder is van het gebouw, aan het VEKA uiterlijk drie jaar nadat de geplande sloop is gemeld, een omgevingsvergunning voor stedenbouwkundige handelingen voor de sloop voor, voor zover een omgevingsvergunning voor sloop is vereist. De uitzondering vervalt als de natuurlijke persoon of rechtspersoon die de eigenaar, erfpachter of opstalhouder is van een gebouw dat volledig of gedeeltelijk gesloopt wordt zonder heropbouw, de omgevingsvergunning voor stedenbouwkundige handelingen voor de sloop niet binnen drie jaar na de melding aan het VEKA bezorgt, voor zover een omgevingsvergunning voor sloop is vereist. De uitzondering vervalt ook als de sloop niet is uitgevoerd binnen vijf jaar na de melding van de geplande sloop.
Een beroep bij een administratief rechtscollege over de omgevingsvergunning voor sloop, vermeld in het tweede lid, schorst de termijnen, vermeld in het tweede lid, als een omgevingsvergunning voor sloop vereist is.
§2/1. Voor een gebouw dat is aangesloten of de gebouwen die zijn aangesloten op een afnamepunt dat onder de verplichting, vermeld in artikel 6.7.8, §1, eerste lid, valt, is uitstel van toepassing op de horizontale dakoppervlakte na het voorleggen van een authentieke akte of authentieke aktes bij een notariële overdracht in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht voor het gebouw.
Het uitstel, vermeld in het eerste lid, is alleen van toepassing als al de volgende voorwaarden zijn vervuld:
1° de authentieke akte bij een notariële overdracht in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht is verleden binnen een periode van twaalf maanden vóór een van de volgende data:
a) de datum waarop voor het afnamepunt voor het eerst aan de verplichting, vermeld in artikel 6.7.8, §2, eerste lid, 1°, moet worden voldaan;
b) de datum waarop voor het afnamepunt voor het eerst aan de verplichting, vermeld in artikel 6.7.8, §2, eerste lid, 2°, moet worden voldaan;
c) de datum waarop voor het afnamepunt voor het eerst aan de verplichting, vermeld in artikel 6.7.8, §2, eerste lid, 3°, moet worden voldaan;
2° op het moment van het verlijden van de authentieke akte is het gebouw aangesloten op een afnamepunt dat onder het toepassingsgebied valt van de verplichting, vermeld in artikel 6.7.8, §1, eerste lid;
3° de nieuwe eigenaar, erfpachter of opstalhouder van het gebouw is op het moment van het verlijden van de authentieke akte nog geen eigenaar, erfpachter of opstalhouder van een gebouw dat is aangesloten op hetzelfde afnamepunt;
4° de volledige melding wordt per afnamepunt uiterlijk zestig dagen na het verlijden van de authentieke akte door de nieuwe eigenaar, erfpachter of opstalhouder ingediend bij het VEKA, met een elektronisch formulier dat het VEKA ter beschikking stelt. Het uitstel is niet van toepassing als de melding meer dan zestig dagen na het verlijden van de authentieke akte is ingediend. De melding bevat al de volgende elementen:
a) een kopie van de authentieke akte;
b) de datum van het verlijden van de authentieke akte;
c) het afnamepunt waarop het gebouw is aangesloten of de gebouwen zijn aangesloten waarvoor het uitstel wordt gemeld, geïdentificeerd is of zijn door de EAN-code voor afname;
d) de gegevens van de nieuwe eigenaar, erfpachter of opstalhouder van het gebouw dat is of de gebouwen die zijn aangesloten op het afnamepunt, die de melding indient. De melding wordt ingediend namens de eigenaars, erfpachters of opstalhouders die conform artikel 6.7.8, §1, in solidum ertoe gehouden zijn om aan de verplichting te voldoen;
e) de totale horizontale dakoppervlakte van het gebouw of de gebouwen waarop de authentieke akte betrekking heeft en waarvoor de melding wordt gedaan.
In afwijking van het tweede lid, 4°, wordt de melding van het uitstel uiterlijk zestig dagen na de inwerkingtreding van dit artikel bij het VEKA ingediend als de authentieke akte is verleden vóórde datum van inwerkingtreding van dit artikel, met een elektronisch formulier dat het VEKA ter beschikking stelt. Het uitstel, vermeld in het eerste lid, is niet van toepassing voor gebouwen waarbij de authentieke akten verleden zijn vóór de datum van inwerkingtreding van dit artikel als de volledige melding na zestig dagen na de inwerkingtreding van dit artikel wordt ingediend.
De melding, vermeld in het tweede lid, 4°, kan betrekking hebben op verschillende gebouwen als de gebouwen waarvoor de melding wordt ingediend, zijn aangesloten op hetzelfde afnamepunt.
De melding, vermeld in het tweede lid, 4°, kan door de indiener enkel worden ingetrokken binnen de termijn tegen dewelke de melding uiterlijk moet zijn ingediend conform het tweede lid, 4° of het derde lid.
```

### flemish-energy-decree-2010 p-ede52e90e3340a2fd650a4f0 (context)

```text
Het uitstel, vermeld in het eerste lid, geldt voor de periode die begint vanaf de datum van het verlijden van de authentieke akte en loopt tot en met twee jaar na de datum waarop de authentieke akte is verleden.
Het uitstel geldt niet voor verplichtingen die ingevolge artikel 6.7.3 op het moment van het verlijden van de authentieke akte reeds op het gebouw gelden.
§2/2. Voor een gebouw dat is aangesloten of gebouwen die zijn aangesloten op een afnamepunt dat onder de verplichting, vermeld in artikel 6.7.3, §1, eerste lid valt, is uitstel van toepassing op de horizontale dakoppervlakte van het gebouw of de gebouwen als de eigenaar, erfpachter of opstalhouder van dat gebouw, zich bevindt in een procedure tot faillietverklaring als vermeld in boek XX, titel VI, van het Wetboek van economisch recht, of in een procedure van gerechtelijke reorganisatie als vermeld in boek XX, titel V, van het Wetboek van economisch recht.
Het uitstel, vermeld in het eerste lid, is alleen van toepassing als al de volgende voorwaarden zijn vervuld:
1° er is voor de eigenaar, erfpachter of opstalhouder een aangifte tot faillietverklaring als vermeld in artikel XX.100 van het Wetboek van economisch recht, of een verzoekschrift tot gerechtelijke reorganisatie als vermeld in artikel XX.41 van het Wetboek van economisch recht, ingediend;
2° de procedure van het faillissement of de gerechtelijke reorganisatie is door de rechtbank geopend;
3° de volledige melding wordt per afnamepunt uiterlijk zestig dagen na het vonnis tot opening van het faillissement of de procedure van gerechtelijke reorganisatie door de eigenaar, erfpachter of opstalhouder, vermeld in 1°, ingediend bij het VEKA, met een elektronisch formulier dat het VEKA ter beschikking stelt. Het uitstel is niet van toepassing als de melding na zestig dagen wordt ingediend. De melding bevat al de volgende elementen:
a) een kopie en de datum van het vonnis van de opening van het faillissement of het vonnis van de opening van de procedure van gerechtelijke reorganisatie;
b) het afnamepunt waarvoor het uitstel wordt gemeld, dat geïdentificeerd is door de EAN-code voor afname;
c) de gegevens van de eigenaar, erfpachter of opstalhouder van het gebouw dat is aangesloten of de gebouwen die zijn aangesloten op het afnamepunt, die de melding indient. De melding wordt ingediend namens de eigenaars, erfpachters of opstalhouders die conform artikel 6.7.3, §1, in solidum ertoe gehouden zijn om aan de verplichting te voldoen;
d) de totale horizontale dakoppervlakte van het gebouw of de gebouwen van de eigenaar, erfpachter of opstalhouder, vermeld in punt 1°, waarvoor de melding wordt ingediend;
4° voor het afnamepunt en de eigenaar, erfpachter of opstalhouder, vermeld in punt, 3°, c), werd nog geen melding tot uitstel bij het VEKA ingediend conform deze paragraaf.
In afwijking van het tweede lid, 3°, wordt de melding van het uitstel uiterlijk zestig dagen na de inwerkingtreding van dit artikel bij het VEKA ingediend als het vonnis tot opening van het faillissement of de procedure van gerechtelijke reorganisatie is uitgesproken vóórde datum van inwerkingtreding van dit artikel, met een elektronisch formulier dat het VEKA ter beschikking stelt. Het uitstel, vermeld in het eerste lid, is niet van toepassing als het vonnis tot opening van het faillissement of de procedure van gerechtelijke reorganisatie is uitsproken vóór de datum van inwerkingtreding van dit artikel en de volledige melding na zestig dagen na de inwerkingtreding van dit artikel wordt ingediend.
De melding vermeld in het tweede lid, 3°, kan door de indiener enkel worden ingetrokken binnen de termijn tegen dewelke de melding uiterlijk moet zijn ingediend conform het tweede lid, 3° of het derde lid.
De melding, vermeld in het tweede lid, 3°, kan betrekking hebben op verschillende gebouwen als de gebouwen waarvoor de melding wordt ingediend, zijn aangesloten op hetzelfde afnamepunt.
Het uitstel, vermeld in het eerste lid, geldt voor vijf jaar vanaf de volgende datum:
1° in het kader van een procedure van faillissement, de datum van het vonnis van de opening van het faillissement, vermeld in het tweede lid, 2°;
2° in het kader van een procedure van gerechtelijke reorganisatie, de datum van het vonnis tot opening van een procedure van gerechtelijke reorganisatie, vermeld in het tweede lid, 2°.
Het uitstel, vermeld in het eerste lid, is van toepassing op de eigenaars, erfpachters en opstalhouders van gebouwen die zijn aangesloten op het afnamepunt waarvoor melding wordt gedaan, die in solidum ertoe gehouden zijn aan de verplichting, vermeld in artikel 6.7.3, §1, te voldoen.
§2/3. Voor een afnamepunt dat onder de verplichting, vermeld in artikel 6.7.3, §1, eerste lid, valt, is uitstel van toepassing op de verplichting, vermeld in artikel 6.7.3, §1, eerste lid, nadat aan het VEKA een beroep is voorgelegd dat is ingesteld bij de Raad voor Vergunningsbetwistingen tegen een definitieve beslissing over de omgevingsvergunning of omgevingsvergunningen voor de plaatsing van een installatie of installaties om aan die verplichting te voldoen.
```

### flemish-energy-decree-2010 p-853e4a6fec33740ad3118db2 (context)

```text
Het uitstel, vermeld in het eerste lid, geldt voor de periode die begint vanaf de datum van het verlijden van de authentieke akte en loopt tot en met twee jaar na de datum waarop de authentieke akte is verleden.
Het uitstel geldt niet voor verplichtingen die ingevolge artikel 6.7.8 op het moment van het verlijden van de authentieke akte reeds op het gebouw gelden.
§2/2. Voor een gebouw dat is aangesloten of gebouwen die zijn aangesloten op een afnamepunt dat onder de verplichting, vermeld in artikel 6.7.8, §1, eerste lid valt, is uitstel van toepassing op de horizontale dakoppervlakte van het gebouw of de gebouwen als de eigenaar, erfpachter of opstalhouder van dat gebouw, zich bevindt in een procedure tot faillietverklaring als vermeld in boek XX, titel VI, van het Wetboek van economisch recht, of in een procedure van gerechtelijke reorganisatie als vermeld in boek XX, titel V, van het Wetboek van economisch recht.
Het uitstel, vermeld in het eerste lid, is alleen van toepassing als al de volgende voorwaarden zijn vervuld:
1° er is voor de eigenaar, erfpachter of opstalhouder een aangifte tot faillietverklaring, als vermeld in artikel XX.100 van het Wetboek van economisch recht of een verzoekschrift tot gerechtelijke reorganisatie als vermeld in artikel XX.41 van het Wetboek van economisch recht, ingediend;
2° de procedure van het faillissement of de gerechtelijke reorganisatie is door de rechtbank geopend;
3° de volledige melding wordt per afnamepunt uiterlijk zestig dagen na het vonnis tot opening van het faillissement of de procedure van gerechtelijke reorganisatie door de eigenaar, erfpachter of opstalhouder, vermeld in 1°, ingediend bij het VEKA, met een elektronisch formulier dat het VEKA ter beschikking stelt. Het uitstel is niet van toepassing als de melding na zestig dagen wordt ingediend. De melding bevat al de volgende elementen:
a) een kopie en de datum van het vonnis van de opening van het faillissement of het vonnis van de opening van de procedure van gerechtelijke reorganisatie;
b) het afnamepunt waarvoor het uitstel wordt gemeld, geïdentificeerd door de EAN-code voor afname;
c) de gegevens van de eigenaar, erfpachter of opstalhouder van het gebouw dat is aangesloten of de gebouwen die zijn aangesloten op het afnamepunt, die de melding indient. De melding wordt ingediend namens de eigenaars, erfpachters of opstalhouders die conform artikel 6.7.8, §1, in solidum ertoe gehouden zijn om aan de verplichting te voldoen;
d) de totale horizontale dakoppervlakte van het gebouw of de gebouwen van de eigenaar, erfpachter of opstalhouder, vermeld in punt 1°, waarvoor de melding wordt ingediend;
4° voor het afnamepunt en de eigenaar, erfpachter of opstalhouder, vermeld in punt 3°, c), werd nog geen melding tot uitstel bij het VEKA ingediend conform deze paragraaf.
In afwijking van het tweede lid, 3°, wordt de melding van het uitstel uiterlijk zestig dagen na de inwerkingtreding van dit artikel bij het VEKA ingediend als het vonnis tot opening van het faillissement of de procedure van gerechtelijke reorganisatie is uitgesproken vóór de datum van inwerkingtreding van dit artikel, met een elektronisch formulier dat het VEKA ter beschikking stelt. Het uitstel, vermeld in het eerste lid, is niet van toepassing als het vonnis tot opening van het faillissement of de procedure van gerechtelijke reorganisatie is uitsproken vóór de datum van inwerkingtreding van dit artikel en de volledige melding na zestig dagen na de inwerkingtreding van dit artikel wordt ingediend.
De melding vermeld in het tweede lid, 3°, kan door de indiener enkel worden ingetrokken binnen de termijn tegen dewelke de melding uiterlijk moet zijn ingediend conform het tweede lid, 3° of het derde lid.
De melding, vermeld in het tweede lid, 3°, kan betrekking hebben op verschillende gebouwen als de gebouwen waarvoor de melding wordt ingediend, zijn aangesloten op hetzelfde afnamepunt.
Het uitstel, vermeld in het eerste lid, geldt voor vijf jaar vanaf de volgende datum:
1° in het kader van een procedure van faillissement, de datum van het vonnis van de opening van het faillissement, vermeld in het tweede lid, 2°;
2° in het kader van een procedure van gerechtelijke reorganisatie, de datum van het vonnis tot opening van een procedure van gerechtelijke reorganisatie, vermeld in het tweede lid, 2°.
Het uitstel, vermeld in het eerste lid, is van toepassing op de eigenaars, erfpachters en opstalhouders van gebouwen die zijn aangesloten op het afnamepunt waarvoor melding wordt gedaan, die in solidum ertoe gehouden zijn aan de verplichting, vermeld in artikel 6.7.8, §1, te voldoen.
§2/3. Voor een afnamepunt dat onder de verplichting, vermeld in artikel 6.7.8, §1, eerste lid, valt, is uitstel van toepassing op de verplichting, vermeld in artikel 6.7.8, §1, eerste lid, nadat aan het VEKA een beroep is voorgelegd dat is ingesteld bij de Raad voor Vergunningsbetwistingen tegen een definitieve beslissing over de omgevingsvergunning of omgevingsvergunningen voor de plaatsing van een installatie of installaties om aan die verplichting te voldoen.
```

## lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f

- inputSha256: `1a844401deabc136d69dd980fb6b22deceb37fcd720f86bdc1d4d73fa13989d9`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f",
 "kind": "obligation",
 "title": "Flemish private distribution network public-domain crossing consent",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-73c4159b553688da0b29791b",
   "versionId": "1540846",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Een privédistributienet kan een openbare weg, waterloop, treinspoor of ander openbaar domein alleen kruisen als hiertoe toestemming van de distributienetbeheerder verkregen is."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-73c4159b553688da0b29791b",
   "versionId": "1540846",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De netbeheerder beslist over de toestemming binnen een termijn van zestig dagen na ontvangst van de aanvraag."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-73c4159b553688da0b29791b",
   "versionId": "1540846",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "dan deelt de netbeheerder aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen. De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-73c4159b553688da0b29791b",
   "versionId": "1540846",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing."
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-73c4159b553688da0b29791b",
   "versionId": "1540846",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De procedure kan door de beheerder van het privédistributienet pas worden aangevat als de toelating van de distributienetbeheerder, vermeld in het tweede lid, verworven is."
  }
 ],
 "actor": {
  "text": "Proposed private distribution network operator and distribution network operator.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 4.7.1(2) permits crossings of public roads, waterways, railway tracks or other public domain only with distribution network operator consent. Decision is due within sixty days of receipt, with reasoned extension to ninety days in the specified circumstances. Public-domain or municipal-road crossing procedures under articles 4.1.27 and 4.1.28 follow only after that consent.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Decision within sixty days of receipt; specified reasoned extension to ninety days.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026, as indexed. Verify authentic, current version and special implementing provisions.",
  "Network operator permission is not itself a road-opening, environmental or other public-domain permit. Verify referenced procedures and applicable network classification.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-676f6c7ad2801aa2cc389340 (context)

```text
§ 1. De aanleg en het beheer van een privédistributienet is principieel verboden.
```

### flemish-energy-decree-2009 p-73c4159b553688da0b29791b (cited)

```text
§ 2. In afwijking van paragraaf 1 is de aanleg en het beheer van volgende privédistributienetten toegelaten :
1° privédistributienetten waarbij de distributie van elektriciteit of aardgas een inherent en ondergeschikt karakter heeft ten opzichte van het geheel van diensten die door de beheerder van het privédistributienet aan de achterliggende afnemer worden geleverd, zoals bij garageverhuur, bij verhuur van een studentenkamer, een verblijfplaats in een recreatie- of vakantiepark, een kamer in een rusthuis, de terbeschikkingstelling van een standplaats bij markten, evenementen en kermissen;
2° laadpunten voor voertuigen.
Een privédistributienet kan een openbare weg, waterloop, treinspoor of ander openbaar domein alleen kruisen als hiertoe toestemming van de distributienetbeheerder verkregen is. De netbeheerder beslist over de toestemming binnen een termijn van zestig dagen na ontvangst van de aanvraag. Als de netbeheerder oordeelt dat de toetsing van de aanvraag aan de voorwaarden uit dit hoofdstuk moeilijk tijdig uit te voeren is, dan deelt de netbeheerder aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen. De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel.
Als door de aanleg van een privédistributienet het openbaar domein of een gemeenteweg moet worden doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De procedure kan door de beheerder van het privédistributienet pas worden aangevat als de toelating van de distributienetbeheerder, vermeld in het tweede lid, verworven is.
```

### flemish-energy-decree-2009 p-e3eaad15925407f74be605a1 (context)

```text
De door de Vlaamse Nutsregulator toegekende groenestroom-certificaten en warmtekrachtcertificaten worden geregistreerd in een centrale databank. De Vlaamse Regering bepaalt de specificaties die per certificaat in de centrale databank moeten worden vermeld.
Voor de uitvoering van zijn taken heeft het VEKA lees- en schrijfrecht in die centrale databank.
De netbeheerders en de transmissienetbeheerder hebben lees- en schrijfrecht in die centrale databank, wat betreft de uitvoering van de taken die hen door of krachtens artikel 7.1.3 zijn opgedragen.
Jaarlijks wordt door de Vlaamse Nutsregulator uiterlijk op 31 januari het aantal groenestroomcertificaten en warmte-krachtcertificaten dat gedurende het vorige kalenderjaar aan rechtspersonen is toegekend, actief openbaar gemaakt. De voormelde openbaar- making bevat al de volgende elementen per rechtspersoon:
1° het ondernemingsnummer, vermeld in artikel III.17 van het Wetboek van economisch recht, van de certificaatgerechtigde en ook de naam, het postnummer, de gemeente en het land die aan dat ondernemingsnummer of vergelijk- baar identificatienummer gekoppeld zijn;
2° het adres van de productie-installatie waar de certificaten terechtkomen, op basis van het postnummer van het vestigingsnummer of de andere lokalisatieparameter in het dossierbehandelingssysteem;
3° per productie-installatie en per ondernemingsnummer: het vermogen en de datum van indienstname, de technologie, het aantal groenestroomcertificaten en warmte-krachtcertificaten dat per jaar gedurende de vorige tien jaar is toe- gekend, en de minimumsteunwaarde ervan, vermeld in artikel 7.1.6 en 7.1.7 van dit decreet.
De Vlaamse Nutsregulator kan voor de unieke identificatie van de gebruikers van de databank het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opvragen en gebruiken.
De databank dient voor het verwerken en opvolgen van de aanvraag, de behandeling, de toekenning, de verhandeling, de vernietiging en de inlevering van groenestroomcertificaten en warmte-krachtcertificaten, alsook voor de handhaving van de certificatenverplichtingen, de verkoop van elektriciteit als groene stroom, en voor controle en transparantie van de certificatenmarkt, en de rapportering en controle van andere verplichtingen die door of krachtens titel V en VII van dit decreet worden ingesteld.
De Vlaamse Nutsregulator is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De persoonsgegevens die in het kader van het toekennen van groenestroomcertificaten of warmte-krachtcertificaten worden verwerkt, worden bewaard tot één jaar na het verstrijken van de periode waarin de groenestroomcertificaten of warmte-krachtcertificaten geldig zijn als bedoeld in artikel 7.1.5.
```

## lk-d2a8b12e-8ff0-4c8f-bbf0-286b2bb00862

- inputSha256: `85db860058106875cc0cdd1d4c4ca722f62a310d547787b4bfad794a0e967c33`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-d2a8b12e-8ff0-4c8f-bbf0-286b2bb00862",
 "kind": "financial",
 "title": "Flemish VEKA information request enforcement",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-b6117e7715c8c1b35795051d",
   "versionId": "1540873",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Het VEKA kan een administratieve geldboete opleggen aan de natuurlijke persoon of rechtspersoon die de gegevens of inlichtingen, vermeld in artikel 13.1.3, tweede lid, niet bezorgt binnen de termijn die het VEKA bepaalt."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-b6117e7715c8c1b35795051d",
   "versionId": "1540873",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De administratieve geldboete, vermeld in het eerste lid, is niet lager dan 500 euro en niet hoger dan 500.000 euro. Het VEKA legt ook een nieuwe termijn vast waarin de gevraagde gegevens of inlichtingen aan het VEKA moeten worden bezorgd."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-b6117e7715c8c1b35795051d",
   "versionId": "1540873",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Als de natuurlijke persoon of rechtspersoon bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, kan het VEKA een administratieve geldboete in de vorm van een dwangsom opleggen. Die bedraagt 100 euro per dag dat de termijn, vermeld in het tweede lid, wordt overschreden."
  }
 ],
 "actor": {
  "text": "Natural or legal person subject to the article 13.1.3(2) information duty.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 13.4.2/2 allows VEKA to impose an administrative fine of EUR 500–500,000 for missing the VEKA-set information deadline and sets a new deadline. Continued default may lead to a coercive fine of EUR 100 per day beyond the new deadline.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.",
  "Verify scope of article 13.1.3(2), request, deadlines and enforcement procedure. Not a generic penalty for every missing document.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-6f61802173ef2376a0b6dd32 (context)

```text
§ 2. Overtredingen van de door de Vlaamse Regering in toepassing van artikel 12.2.1 en artikel 12.2.3, opgelegde rapporteringstermijn worden door het VEKA bestraft met een administratieve geldboete van 250 euro per dag.
```

### flemish-energy-decree-2009 p-b6117e7715c8c1b35795051d (cited)

```text
Het VEKA kan een administratieve geldboete opleggen aan de natuurlijke persoon of rechtspersoon die de gegevens of inlichtingen, vermeld in artikel 13.1.3, tweede lid, niet bezorgt binnen de termijn die het VEKA bepaalt.
De administratieve geldboete, vermeld in het eerste lid, is niet lager dan 500 euro en niet hoger dan 500.000 euro. Het VEKA legt ook een nieuwe termijn vast waarin de gevraagde gegevens of inlichtingen aan het VEKA moeten worden bezorgd.
Als de natuurlijke persoon of rechtspersoon bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, kan het VEKA een administratieve geldboete in de vorm van een dwangsom opleggen. Die bedraagt 100 euro per dag dat de termijn, vermeld in het tweede lid, wordt overschreden.
```

### flemish-energy-decree-2009 p-bb745408580e498276a93947 (context)

```text
§ 1. De betrokkene wordt van de beslissing tot het opleggen van de administratieve geldboete in kennis gesteld met een aangetekende brief met bericht van ontvangst. De met redenen omklede kennisgeving vermeldt het bedrag van de administratieve geldboete, de bepalingen die van belang zijn en de beroepsmogelijkheid.
```

## lk-d43ad322-840f-4fb9-91a6-f5ffab52d40d

- inputSha256: `a9ed42b0e6f5892fe4373b59255f6788745cd91187e5acbbf19872fa9e9c6654`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-d43ad322-840f-4fb9-91a6-f5ffab52d40d",
 "kind": "obligation",
 "title": "Flemish regulator information requests and cooperation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-ad7652b616d794c381af4c29",
   "versionId": "1540865",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 1. De Vlaamse Nutsregulator kan aan een marktpartij of de ondernemingen waarin de netbeheerders of de werkmaatschappij rechtstreeks of onrechtstreeks participeren, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, of warmte- of koudeleverancier of tussenpersoon bij de levering van thermische energie, of aan hun aangestelden, bestuurders, managers en personeelsleden de gegevens en inlichtingen vragen die nodig zijn voor de uitvoering van zijn taken en bevoegdheden, vermeld in artikel 6 tot en met 12 van het decreet van 19 april 2024 over de operationalisering van een Vlaamse Nutsregulator."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-ad7652b616d794c381af4c29",
   "versionId": "1540865",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Een marktpartij, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, warmte- of koudeleverancier, tussenpersoon bij de levering van thermische energie, of hun aangestelden, bestuurders, managers en personeelsleden, tot wie de Vlaamse Nutsregulator een vraag heeft gericht om gegevens en inlichtingen te verstrekken die nodig zijn om zijn taken en bevoegdheden, vermeld in artikel 6 tot en met 12 van het decreet van 19 april 2024 over de operationalisering van een Vlaamse Nutsregulator, uit te voeren, is verplicht om die gegevens en inlichtingen accuraat, volledig en consistent mee te delen aan de Vlaamse Nutsregulator."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4c7d0d511f59456591a5afdf",
   "versionId": "1540865",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 3. De marktpartij of de ondernemingen waarin de netbeheerders of de werkmaatschappij rechtstreeks of onrechtstreeks participeren, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, of warmte- of koudeleverancier aan wie een vraag is gericht om gegevens en inlichtingen te verstrekken op grond van § 1, of toegang te verlenen aan de personeelsleden van de Vlaamse Nutsregulator op grond van § 2, is verplicht om binnen de door de Vlaamse Nutsregulator gestelde termijn alle medewerking te verlenen."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4c7d0d511f59456591a5afdf",
   "versionId": "1540865",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Gegevens of inlichtingen die in het kader van § 1 en § 2 worden verkregen, gebruikt de Vlaamse Nutsregulator alleen voor de uitoefening van haar taken en bevoegdheden, vermeld in de artikel 6 tot en met 12 van het decreet van 19 april 2024 over de operationalisering van een Vlaamse Nutsregulator."
  }
 ],
 "actor": {
  "text": "Market participants and other specifically enumerated energy-sector entities and personnel under article 13.1.2.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Paragraph 1 empowers information requests necessary for regulator duties and requires the listed addressees to provide accurate, complete and consistent data. Paragraph 3 requires the specified entities to cooperate within the regulator-set period and restricts use of obtained information to statutory tasks.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.",
  "Scope of actors differs across paragraphs; check exact list and paragraph 2 access powers. No general information-access power for private businesses.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-35aa759fca39a15e48f17e38 (context)

```text
§ 5. In het kader van de beleidsvoorbereiding, monitoring, controle en handhaving van de energieprestaties van gebouwen, en het gebruiksvriendelijker maken van elektronische toepassingen, kan het VEKA de gegevens in de databank voor energiegebruik en energieproductie koppelen aan de gebouwenpas en aan de beschikbare gegevens in andere databanken van de Vlaamse of de federale overheid, de netbeheerder of zijn werkmaatschappij en de beheerder van het vervoersnet.
```

### flemish-energy-decree-2009 p-ad7652b616d794c381af4c29 (cited)

```text
§ 1. De Vlaamse Nutsregulator kan aan een marktpartij of de ondernemingen waarin de netbeheerders of de werkmaatschappij rechtstreeks of onrechtstreeks participeren, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, of warmte- of koudeleverancier of tussenpersoon bij de levering van thermische energie, of aan hun aangestelden, bestuurders, managers en personeelsleden de gegevens en inlichtingen vragen die nodig zijn voor de uitvoering van zijn taken en bevoegdheden, vermeld in artikel 6 tot en met 12 van het decreet van 19 april 2024 over de operationalisering van een Vlaamse Nutsregulator.
Een marktpartij, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, warmte- of koudeleverancier, tussenpersoon bij de levering van thermische energie, of hun aangestelden, bestuurders, managers en personeelsleden, tot wie de Vlaamse Nutsregulator een vraag heeft gericht om gegevens en inlichtingen te verstrekken die nodig zijn om zijn taken en bevoegdheden, vermeld in artikel 6 tot en met 12 van het decreet van 19 april 2024 over de operationalisering van een Vlaamse Nutsregulator, uit te voeren, is verplicht om die gegevens en inlichtingen accuraat, volledig en consistent mee te delen aan de Vlaamse Nutsregulator.
```

### flemish-energy-decree-2009 p-44d9a3176b968a432c400784 (context)

```text
§ 2. De personeelsleden van de Vlaamse Nutsregulator zijn bevoegd om toezicht uit te oefenen op de naleving van titels IV, IV/1, V, VI en hoofdstuk II tot en met IV van titel VII van dit decreet en de uitvoeringsbepalingen ervan en de niet-naleving hiervan vast te stellen in een proces-verbaal.
Bij het uitvoeren van hun toezichttaak kunnen de genoemde personeelsleden van de Vlaamse Nutsregulator bij iedere marktpartij of de ondernemingen waarin de netbeheerders of de werkmaatschappij rechtstreeks of onrechtstreeks participeren, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, of warmte- of koudeleverancier ter plaatse inzage vorderen en een kosteloze kopie maken en meenemen van alle daarvoor noodzakelijke zakelijke documenten en andere zakelijke informatiedragers. Zij kunnen zich daarbij laten bijstaan door personen die zij daartoe hebben aangewezen op grond van hun deskundigheid. Om alle nodige vaststellingen te verrichten, hebben de genoemde personeelsleden toegang tot de terreinen en de gebouwen. Tot bewoonde gebouwen hebben ze echter alleen toegang als ze aan een van de volgende voorwaarden voldoen :
1° ze hebben de voorafgaande en schriftelijke toestemming van de bewoner of een daartoe gemachtigd persoon gekregen;
2° ze werden ertoe voorafgaandelijk en schriftelijk gemachtigd door de politierechter.
```

### flemish-energy-decree-2009 p-4c7d0d511f59456591a5afdf (cited)

```text
§ 3. De marktpartij of de ondernemingen waarin de netbeheerders of de werkmaatschappij rechtstreeks of onrechtstreeks participeren, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, of warmte- of koudeleverancier aan wie een vraag is gericht om gegevens en inlichtingen te verstrekken op grond van § 1, of toegang te verlenen aan de personeelsleden van de Vlaamse Nutsregulator op grond van § 2, is verplicht om binnen de door de Vlaamse Nutsregulator gestelde termijn alle medewerking te verlenen.
Gegevens of inlichtingen die in het kader van § 1 en § 2 worden verkregen, gebruikt de Vlaamse Nutsregulator alleen voor de uitoefening van haar taken en bevoegdheden, vermeld in de artikel 6 tot en met 12 van het decreet van 19 april 2024 over de operationalisering van een Vlaamse Nutsregulator.
```

### flemish-energy-decree-2009 p-293c5ad3ea4ae948ff32270f (context)

```text
Elke overtreding van het beroepsgeheim, zoals vermeld in de artikelen 4.1.11 en 4.6.7, wordt gestraft met de straffen die bepaald zijn in artikel 352 van het Strafwetboek.
```

## lk-dada9d71-3d6f-44c4-b0d1-019f076c135e

- inputSha256: `c843a8ebbc44a17f5c3d941ba7b73a1dc2aa8b7f1262fba9351b248b81a0df8d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-dada9d71-3d6f-44c4-b0d1-019f076c135e",
 "kind": "deadline",
 "title": "Vlaanderen guidance (not law), with Energiedecreet art. 11.1/1.2 (version from 21 March 2026): non-residential buildings with a heating and/or air-conditioning system (also combined with ventilation) of more than 290 kW nominal output had to have a building automation and control system by 31 December 2025 at the latest; from 31 December 2029 the requirement applies above 70 kW",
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
   "quote": "Niet-residentiële gebouwen met een verwarmingssysteem en/of een airconditioningsysteem van meer dan 290 kW, moeten uiterlijk op 31 december 2025 over een gebouwautomatisering en -controlesysteem beschikken."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-919799b66148ab8069308a60",
   "versionId": "1540859",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Niet-residentiële gebouwen met verwarmingssystemen of met gecombineerde ruimteverwarmingsen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW en niet-residentiële gebouwen met airconditioningsystemen of gecombineerde airconditioningen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW, hebben uiterlijk op 31 december 2025 gebouwautomatisering en -controlesystemen."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-919799b66148ab8069308a60",
   "versionId": "1540859",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Vanaf 31 december 2029 geldt deze eis voor een nominaal vermogen van meer dan 70 kW."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-919799b66148ab8069308a60",
   "versionId": "1540859",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De Vlaamse Regering kan uitzonderingen bepalen voor gevallen waar het technisch of economisch niet haalbaar is om gebouwen van gebouwautomatisering en -controlesystemen te voorzien."
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-cb4d0d876dfbd7e6d42cfe18",
   "versionId": "1546008",
   "versionStart": "2026-07-10",
   "versionEnd": "",
   "quote": "De eisen, vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009, zijn niet van toepassing op gebouwen die beschikken over maar één van de volgende drie installaties:"
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-cb4d0d876dfbd7e6d42cfe18",
   "versionId": "1546008",
   "versionStart": "2026-07-10",
   "versionEnd": "",
   "quote": "1° ruimteverwarming;"
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-cb4d0d876dfbd7e6d42cfe18",
   "versionId": "1546008",
   "versionStart": "2026-07-10",
   "versionEnd": "",
   "quote": "wordt bepaald als de som van nominale thermische vermogens van de opwekkers die hydraulisch of koeltechnisch verbonden zijn."
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-cb4d0d876dfbd7e6d42cfe18",
   "versionId": "1546008",
   "versionStart": "2026-07-10",
   "versionEnd": "",
   "quote": "De verplichtingen zoals vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009 worden opgelegd aan respectievelijk de eigenaar of de houder van het zakelijk recht van de verwarmingssystemen, gecombineerde ruimteverwarmings- en ventilatiesystemen, airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen."
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-cb4d0d876dfbd7e6d42cfe18",
   "versionId": "1546008",
   "versionStart": "2026-07-10",
   "versionEnd": "",
   "quote": "Behoudens tegenbewijs wordt de eigenaar of de houder van het zakelijk recht van het gebouw, geacht de eigenaar van de systemen te zijn."
  },
  {
   "id": "e10",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-cb4d0d876dfbd7e6d42cfe18",
   "versionId": "1546008",
   "versionStart": "2026-07-10",
   "versionEnd": "",
   "quote": "De minister legt de berekeningswijze van het nominaal vermogen vast."
  },
  {
   "id": "e11",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-cb4d0d876dfbd7e6d42cfe18",
   "versionId": "1546008",
   "versionStart": "2026-07-10",
   "versionEnd": "",
   "quote": "2° ruimtekoeling;"
  },
  {
   "id": "e12",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-cb4d0d876dfbd7e6d42cfe18",
   "versionId": "1546008",
   "versionStart": "2026-07-10",
   "versionEnd": "",
   "quote": "3° ventilatie."
  },
  {
   "id": "e13",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-919799b66148ab8069308a60",
   "versionId": "1540859",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "het energieverbruik permanent controleren, bijhouden, analyseren en de bijsturing ervan mogelijk maken;"
  },
  {
   "id": "e14",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-919799b66148ab8069308a60",
   "versionId": "1540859",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "de energie-efficiëntie van het gebouw toetsen, rendementsverliezen van technische bouwsystemen opsporen, en de persoon die verantwoordelijk is voor het beheer van de voorzieningen of de technische installaties, informeren over de mogelijkheden om de energie-efficiëntie te verbeteren;"
  },
  {
   "id": "e15",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-919799b66148ab8069308a60",
   "versionId": "1540859",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "communicatie met verbonden technische bouwsystemen en andere apparaten in het gebouw mogelijk maken, en interoperabel zijn met technische bouwsystemen van verschillende soorten eigendomstechnologieën, toestellen en fabrikanten;"
  },
  {
   "id": "e16",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-919799b66148ab8069308a60",
   "versionId": "1540859",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "de binnenmilieukwaliteit monitoren."
  }
 ],
 "actor": {
  "text": "Owner or holder of the real right over the covered heating or air-conditioning system; the building owner or building real-right holder is presumed to own the systems unless proved otherwise.",
  "evidenceIds": [
   "e8",
   "e9"
  ]
 },
 "action": {
  "text": "Have a building automation and control system capable at minimum of continuously monitoring, recording and analysing energy consumption and enabling adjustment; benchmarking building energy efficiency, detecting technical-system efficiency losses and informing the responsible manager; communicating with connected systems and being interoperable across technologies, devices and manufacturers; and monitoring indoor environmental quality.",
  "evidenceIds": [
   "e1",
   "e2",
   "e13",
   "e14",
   "e15",
   "e16"
  ]
 },
 "conditions": [
  {
   "text": "Non-residential building with a covered heating or cooling system (including combined ventilation) strictly exceeding the applicable nominal thermal power threshold; sum the nominal thermal powers of generators hydraulically or refrigerant-technically connected, with calculation method set by the minister.",
   "evidenceIds": [
    "e2",
    "e3",
    "e7",
    "e10"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The Flemish Government has delegated power to set technical/economic feasibility exceptions; that power does not establish an automatic case-by-case exemption.",
   "evidenceIds": [
    "e4"
   ]
  },
  {
   "text": "Article 9.4.1 of the Energiebesluit exempts buildings having only one of space heating, space cooling and ventilation.",
   "evidenceIds": [
    "e5",
    "e6",
    "e11",
    "e12"
   ]
  }
 ],
 "timing": [
  {
   "text": "The archived decree version beginning 21 March 2026 states a deadline of 31 December 2025. Verify the contemporaneous law and exceptions before assessing historic non-compliance; do not retrospectively apply the July 2026 implementing wording.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  },
  {
   "text": "From 31 December 2029 the requirement applies to a nominal output of more than 70 kW.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "quantities": [
  {
   "text": "More than 290 kW nominal output; more than 70 kW from 31 December 2029.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3"
   ]
  }
 ],
 "limitations": [
  "flemish-nonresidential-energy-guidance is a text-only snapshot of a Vlaanderen.be web page (authority INSTRUCTION): government guidance, not a legal instrument. It cannot change what the law requires; the snapshot date and whether the page was changed since were not verified.",
  "Energiedecreet art. 11.1/1.2 (version from 21 March 2026) and Energiebesluit art. 9.4.1 (version from 10 July 2026) are the legal basis, not the guidance snapshot. Do not apply the July 2026 wording retrospectively without verifying the earlier version. Check ministerial calculation and technical requirements and any separate inspection exemption before making a technical compliance determination. Do not simply add unrelated heating and cooling capacities or infer the installer is liable; applicability to an HVAC contractor is conditional on its role.",
  "Former formal review on the previous digest is preserved in git history; independent review of the revised digest is required. Empty arrays do not establish absence of other conditions or exceptions. Not legal advice and no executable rule.",
  "The four statutory minimum capabilities are now explicit. Any delegated ministerial specifications, historical 2025 applicability, exemptions and current versions still require verification. A device described as automation is not sufficient by itself."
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

### flemish-energy-decree-2009 p-44a619b4a2c3fb9d46eefa4b (context)

```text
§ 3. De verslaggever stelt vanaf zijn aanstelling tot bij de indiening van de EPB-aangifte een technisch EPB-dossier samen. Het technisch EPB-dossier geeft een overzicht van de tijdens de werken genomen maatregelen met de bijhorende bewijsstukken. Op basis van het technisch EPB-dossier stelt de verslaggever de uiteindelijke EPB-aangifte op.
Het technisch EPB-dossier kan volledig in elektronisch formaat zijn. Het wordt vijf jaar bewaard door de verslaggever en kan opgevraagd worden door het VEKA.
```

### flemish-energy-decree-2009 p-919799b66148ab8069308a60 (cited)

```text
Niet-residentiële gebouwen met verwarmingssystemen of met gecombineerde ruimteverwarmingsen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW en niet-residentiële gebouwen met airconditioningsystemen of gecombineerde airconditioningen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW, hebben uiterlijk op 31 december 2025 gebouwautomatisering en -controlesystemen. Vanaf 31 december 2029 geldt deze eis voor een nominaal vermogen van meer dan 70 kW.
De gebouwautomatisering en -controlesystemen, vermeld in het eerste lid, kunnen ten minste:
1° het energieverbruik permanent controleren, bijhouden, analyseren en de bijsturing ervan mogelijk maken;
2° de energie-efficiëntie van het gebouw toetsen, rendementsverliezen van technische bouwsystemen opsporen, en de persoon die verantwoordelijk is voor het beheer van de voorzieningen of de technische installaties, informeren over de mogelijkheden om de energie-efficiëntie te verbeteren;
3° communicatie met verbonden technische bouwsystemen en andere apparaten in het gebouw mogelijk maken, en interoperabel zijn met technische bouwsystemen van verschillende soorten eigendomstechnologieën, toestellen en fabrikanten;
4° de binnenmilieukwaliteit monitoren.
De Vlaamse Regering kan uitzonderingen bepalen voor gevallen waar het technisch of economisch niet haalbaar is om gebouwen van gebouwautomatisering en -controlesystemen te voorzien.
De Vlaamse Regering kan voor bepaalde gebouwen die voldoen aan de voorwaarden, vermeld in het eerste en tweede lid, vrijstellingen bepalen met betrekking tot verplichtingen aangaande regelmatige keuringen van:
1° de toegankelijke delen van verwarmingssystemen of van gecombineerde ruimteverwarmings-en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW;
2° de toegankelijke delen van airconditioningsystemen of gecombineerde airconditionings-en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW.
De Vlaamse Regering kan bepalen hoe het nominaal vermogen berekend wordt en kan nadere vereisten bepalen voor een systeem voor gebouwautomatisering en -controle.
De Vlaamse Regering kan de eigenaars, de houders van een zakelijk recht of gebruikers van een gebouw of installatie opleggen dat het gebouw over een systeem voor gebouwautomatisering en -controle beschikt.
```

### flemish-energy-decree-2009 p-447b7af81a86b2a8b60d5abe (context)

```text
§ 1. De Vlaamse Regering kan de eigenaars, de houders van een zakelijk recht of gebruikers van een gebouw opleggen dat het gebouw over een energieprestatiecertificaat moet beschikken. De Vlaamse Regering kan een lijst van type gebouwen vaststellen die geacht worden steeds energie te verbruiken om een specifieke binnentemperatuur te bereiken.
Het energieprestatiecertificaat bevat referentiewaarden op basis waarvan de energieprestaties van het gebouw kunnen worden beoordeeld en vergeleken met die van andere gebouwen. In het energieprestatiecertificaat worden ook aanbevelingen opgenomen voor de kostenefficiënte verbetering van de energieprestatie van het gebouw of tips voor goed gebruikersgedrag.
De Vlaamse Regering bepaalt de berekeningsmethode, de verdere inhoud en de vorm van het energieprestatiecertificaat.
De Vlaamse Regering kan ook nadere regels vastleggen voor de labeling van gebouwen, gebouweenheden of groepen van gebouwen en gebouweenheden. De Vlaamse Regering kan daarbij bepalen dat gebouwen, gebouweenheden of groepen van gebouwen of gebouweenheden een minimaal energieprestatielabel behalen. De Vlaamse Regering kan daarbij een onderscheid maken naar type van gebouw of gebouweenheid.
De geldigheidsduur van een energieprestatiecertificaat kan niet langer zijn dan tien jaar. De Vlaamse Regering bepaalt de gevallen waarin een energieprestatiecertificaat kan worden ingetrokken of aangepast.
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

### flemish-energy-decree-2010 p-cb4d0d876dfbd7e6d42cfe18 (cited)

```text
De eisen, vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009, zijn niet van toepassing op gebouwen die beschikken over maar één van de volgende drie installaties:
1° ruimteverwarming;
2° ruimtekoeling;
3° ventilatie.
Het nominaal vermogen van een verwarmings- of koelinstallatie, vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009, wordt bepaald als de som van nominale thermische vermogens van de opwekkers die hydraulisch of koeltechnisch verbonden zijn. De minister legt de berekeningswijze van het nominaal vermogen vast.
De verplichtingen zoals vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009 worden opgelegd aan respectievelijk de eigenaar of de houder van het zakelijk recht van de verwarmingssystemen, gecombineerde ruimteverwarmings- en ventilatiesystemen, airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen. Behoudens tegenbewijs wordt de eigenaar of de houder van het zakelijk recht van het gebouw, geacht de eigenaar van de systemen te zijn.
De minister kan vereisten bepalen waaraan een systeem voor gebouwautomatisering en –controle moet voldoen.
```

### flemish-energy-decree-2010 p-1c703115fa52a9af372800f9 (context)

```text
§ 1. Als inbreuken op de regelgeving worden vastgesteld of als blijk wordt gegeven van kennelijke onbekwaamheid, kan het VEKA de erkenning als energiedeskundige type A of type D schorsen of intrekken. Het VEKA brengt de erkende energiedeskundige per aangetekende brief op de hoogte van zijn voornemen. De betrokken energiedeskundige kan vragen om gehoord te worden, waarna het VEKA zijn beslissing per aangetekende brief aan de energiedeskundige bezorgt.
Gedurende de periode dat de energiedeskundige door het VEKA geschorst is, wordt hem de toegang tot de energieprestatiecertificatendatabank, de certificatiesoftware residentieel of de certificatiesoftware niet-residentieel ontzegd en heeft de geschorste energiedeskundige enkel leesrecht in de energieprestatiecertificatendatabank wat betreft de door hem opgemaakte energieprestatiecertificaten. Als het VEKA beslist om een energiedeskundige te schorsen wegens kennelijke onbekwaamheid of inbreuken op de regelgeving betreffende de opmaak van het energieprestatiecertificaat, krijgt die energiedeskundige pas weer toegang tot de energieprestatiecertificatendatabank en de certificatiesoftware residentieel of de certificatiesoftware niet-residentieel na het uitzitten van de schorsing en als hij slaagt voor een door of namens het VEKA georganiseerd examen.
Als het VEKA beslist om de erkenning in te trekken wordt de energiedeskundige de toegang tot de energieprestatiecertificatendatabank, de certificatiesoftware residentieel of de certificatiesoftware niet-residentieel definitief ontzegd. Hij behoudt evenwel leesrecht in de energieprestatiecertificatendatabank wat betreft de door hem opgemaakte energieprestatiecertificaten.
Als de energiedeskundige een rechtspersoon is, kan het VEKA de sancties, vermeld in deze paragraaf, opleggen aan een of meer van de natuurlijke personen, vermeld in artikel 8.1.1/1.
§ 1/1. Onverminderd paragraaf 1 kan het VEKA energiedeskundigen die herhaaldelijk of ernstige fouten maken, verplichten om binnen een door het agentschap vastgestelde termijn te slagen voor een door of namens het VEKA georganiseerd examen. Als een energiedeskundige die door het VEKA verplicht is om binnen een door het agentschap vastgestelde termijn te slagen voor een door of namens het VEKA georganiseerd examen, binnen die voormelde termijn niet slaagt, wordt hij automatisch geschorst, wordt hem de toegang ontzegd tot de energieprestatiecertificatendatabank en heeft de geschorste energiedeskundige alleen leesrecht in de energieprestatiecertificatendatabank voor de energieprestatiecertificaten die hij zelf heeft opgemaakt. De geschorste energiedeskundige krijgt pas weer toegang tot de energieprestatiedatabank als hij slaagt voor een door of namens het VEKA georganiseerd examen.
Als de energiedeskundige een rechtspersoon is, kan het VEKA de sanctie, vermeld in het eerste lid, opleggen aan een of meer van de natuurlijke personen, vermeld in artikel 8.1.1/1.
```

## lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524

- inputSha256: `f72b08c8ea8e855b241864b479083a76a66b2569c30cae573bac1846ac8b58bc`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524",
 "kind": "financial",
 "title": "Flemish network reconnection deadline fine",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-25ab17a2d359ba8d5e4db6b8",
   "versionId": "1540869",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De Vlaamse Nutsregulator legt de netbeheerder of de warmte- of koudenetbeheerder bij het niet-naleven van de termijnen voor de heraansluiting van de elektriciteits- of aardgastoevoer, voor de toevoer van thermische energie en voor de herinschakeling van de stroombegrenzer in de budgetmeter een administratieve geldboete op van 1000 euro per dag die de termijn, vermeld in artikel 6.1.2, § 3, of artikel 6.2.2, § 3, overschrijdt, tenzij de netbeheerder of de koude- of warmtenetbeheerder kan aantonen dat de oorzaak van de overschrijding van de termijn niet aan hem te wijten is."
  }
 ],
 "actor": {
  "text": "Network operator or heat/cold network operator.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 13.3.4 imposes EUR 1,000 per day exceeding specified reconnection, thermal supply or budget-meter current limiter restoration deadlines in articles 6.1.2(3) or 6.2.2(3), unless the operator proves the delay was not attributable to it.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.",
  "The underlying deadlines are in referenced provisions, not this article. Operator-specific; no penalty inferred for ordinary contractors.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-151e38afd70b887a2ec0ad18 (context)

```text
Tenzij dit decreet in een specifieke administratieve sanctie voorziet, kan de Vlaamse Nutsregulator een administratieve geldboete opleggen, al dan niet per dag. De administratieve geldboete per dag mag niet minder dan 250 euro per dag bedragen, noch meer dan 250.000 euro per dag, noch mag de administratieve geldboete in totaal hoger zijn dan 5.000.000 euro of 3% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar, als dat laatste bedrag lager is.
Met behoud van de toepassing van het eerste lid kan de Vlaamse Nutsregulator, tenzij dit decreet in een specifieke administratieve sanctie voorziet, een dwangsom opleggen, als de betrokken overtreder bij het verstrijken van de termijn die de Vlaamse Nutsregulator bepaalt, in gebreke blijft. De dwangsom mag niet minder dan 250 euro per dag
bedragen, noch meer dan 250.000 euro per dag, noch mag de dwangsom in totaal hoger zijn dan 5.000.000 euro of 3% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar, als dat laatste bedrag lager is.
```

### flemish-energy-decree-2009 p-25ab17a2d359ba8d5e4db6b8 (cited)

```text
De Vlaamse Nutsregulator legt de netbeheerder of de warmte- of koudenetbeheerder bij het niet-naleven van de termijnen voor de heraansluiting van de elektriciteits- of aardgastoevoer, voor de toevoer van thermische energie en voor de herinschakeling van de stroombegrenzer in de budgetmeter een administratieve geldboete op van 1000 euro per dag die de termijn, vermeld in artikel 6.1.2, § 3, of artikel 6.2.2, § 3, overschrijdt, tenzij de netbeheerder of de koude- of warmtenetbeheerder kan aantonen dat de oorzaak van de overschrijding van de termijn niet aan hem te wijten is.
```

### flemish-energy-decree-2009 p-6d4d4f834712c3396b00b5e8 (context)

```text
§ 1. De Vlaamse Nutsregulator legt aan een certificaatplichtige de volgende administratieve boete op :
1° een boete van :
a) 125 euro per groenestroomcertificaat dat de certificaatplichtige tot en met 31 maart 2012 te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.1.10;
b) 118 euro per groenestroomcertificaat dat de certificaatplichtige op 31 maart 2013 te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.1.10;
c) 100 euro per groenestroomcertificaat dat de certificaatplichtige na 31 maart 2013 te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.1.10;
2° een boete van :
a) 41 euro per warmtekrachtcertificaat dat de certificaatplichtige tot en met 31 maart 2015 te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.1.11;
b) 38 euro per warmtekrachtcertificaat dat de certificaatplichtige na 31 maart 2015 te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.1.11.
3° een boete van 125 euro per groenewarmtecertificaat dat de certificaatplichtige te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.2.3.
§ 1/1. [... vernietigd bij arrest Grondwettelijk Hof nr. 154/2013 van 13 november 2013].
```

## lk-f1993458-f6e7-4a14-9f63-a95dbebde12d

- inputSha256: `72a985f9a5d91bf705b88c4eab0347177aee94c526dd031f9c65dc7ec40223bd`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-f1993458-f6e7-4a14-9f63-a95dbebde12d",
 "kind": "deadline",
 "title": "Flemish energy fine remission, reduction and payment deferral requests",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-5af851b30e6a433aad9e3ebd",
   "versionId": "1540874",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 2. De ambtenaren, daartoe aangewezen door de Vlaamse Regering, beslissen over de gemotiveerde verzoeken om kwijtschelding, vermindering of uitstel van betaling van de administratieve geldboeten, vermeld in artikel 13.4.1, § 1, §§ 3, 4, 5, 6, 7 en 8, artikel 13.4.2, § 1, artikel 13.4.2/1, artikel 13.4.2/2 en artikel 13.4.3, § 1, die de betrokkene met een aangetekende brief aan hen richt. Het verzoek schorst de bestreden beslissing."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-5af851b30e6a433aad9e3ebd",
   "versionId": "1540874",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De in het eerste lid vermelde verzoeken worden binnen vijftien dagen, te rekenen vanaf de datum van de afgifte op de post van de in § 1, vermelde aangetekende brief, gericht aan de daartoe door de Vlaamse Regering aangewezen ambtenaren."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-5af851b30e6a433aad9e3ebd",
   "versionId": "1540874",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De beslissing van de daartoe door de Vlaamse Regering aangewezen ambtenaren wordt binnen dertig dagen, te rekenen vanaf de datum van de afgifte op de post van het in het eerste lid vermelde verzoek, ter kennis gebracht van de indiener van het verzoekschrift. Met een met redenen omklede aangetekende brief, gericht aan de indiener van het verzoek, kan de bevoegde ambtenaar de voormelde termijn eenmalig verlengen met dertig dagen."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-5af851b30e6a433aad9e3ebd",
   "versionId": "1540874",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Als de beslissing niet binnen de gestelde termijn is verzonden, wordt het verzoek geacht te zijn ingewilligd."
  }
 ],
 "actor": {
  "text": "Recipient of an administrative fine listed in article 13.4.4(2).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "A reasoned request by registered mail suspends the contested decision and must be directed to designated officials within 15 days from posting of the notification under paragraph 1. Officials communicate their decision within 30 days from posting of the request, with one reasoned extension of 30 days. Failure to send a decision within the prescribed period means the request is deemed granted.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.",
  "Only the listed sanctions; verify notification, posting evidence, service, and computation of periods. Not a general appeal period.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-bb745408580e498276a93947 (context)

```text
§ 1. De betrokkene wordt van de beslissing tot het opleggen van de administratieve geldboete in kennis gesteld met een aangetekende brief met bericht van ontvangst. De met redenen omklede kennisgeving vermeldt het bedrag van de administratieve geldboete, de bepalingen die van belang zijn en de beroepsmogelijkheid.
```

### flemish-energy-decree-2009 p-5af851b30e6a433aad9e3ebd (cited)

```text
§ 2. De ambtenaren, daartoe aangewezen door de Vlaamse Regering, beslissen over de gemotiveerde verzoeken om kwijtschelding, vermindering of uitstel van betaling van de administratieve geldboeten, vermeld in artikel 13.4.1, § 1, §§ 3, 4, 5, 6, 7 en 8, artikel 13.4.2, § 1, artikel 13.4.2/1, artikel 13.4.2/2 en artikel 13.4.3, § 1, die de betrokkene met een aangetekende brief aan hen richt. Het verzoek schorst de bestreden beslissing.
De in het eerste lid vermelde verzoeken worden binnen vijftien dagen, te rekenen vanaf de datum van de afgifte op de post van de in § 1, vermelde aangetekende brief, gericht aan de daartoe door de Vlaamse Regering aangewezen ambtenaren.
De beslissing van de daartoe door de Vlaamse Regering aangewezen ambtenaren wordt binnen dertig dagen, te rekenen vanaf de datum van de afgifte op de post van het in het eerste lid vermelde verzoek, ter kennis gebracht van de indiener van het verzoekschrift. Met een met redenen omklede aangetekende brief, gericht aan de indiener van het verzoek, kan de bevoegde ambtenaar de voormelde termijn eenmalig verlengen met dertig dagen.
Als de beslissing niet binnen de gestelde termijn is verzonden, wordt het verzoek geacht te zijn ingewilligd.
```

### flemish-energy-decree-2009 p-df1add3a1a9b777cbb0dce5d (context)

```text
§ 3.Als de betrokkene het oneens is met de berekening van de administratieve geldboete die opgelegd is volgens artikel 13.4.1, § 2, artikel 13.4.2, § 2, en artikel 13.4.3, § 2, kan hij binnen tien dagen na de kennisgeving, vermeld in § 1, de ambtenaren die daartoe aangewezen zijn door de Vlaamse Regering per aangetekende brief op de hoogte brengen van de materiële vergissingen en rekenfouten die bij de berekening gemaakt zouden zijn. Na het verstrijken van die termijn is de beslissing definitief.
```

## lk-f8309631-9650-4389-a7f3-c58ea029d981

- inputSha256: `fc6bd8bc4ea5726c24f1e42fe71d2d923a45d7e059e483742c3e11eb9132f056`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-f8309631-9650-4389-a7f3-c58ea029d981",
 "kind": "prohibition",
 "title": "Flemish Energy Decree private distribution network prohibition and exceptions",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-676f6c7ad2801aa2cc389340",
   "versionId": "1540846",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De aanleg en het beheer van een privédistributienet is principieel verboden."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-73c4159b553688da0b29791b",
   "versionId": "1540846",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "privédistributienetten waarbij de distributie van elektriciteit of aardgas een inherent en ondergeschikt karakter heeft ten opzichte van het geheel van diensten die door de beheerder van het privédistributienet aan de achterliggende afnemer worden geleverd"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-73c4159b553688da0b29791b",
   "versionId": "1540846",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "laadpunten voor voertuigen."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-73c4159b553688da0b29791b",
   "versionId": "1540846",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Een privédistributienet kan een openbare weg, waterloop, treinspoor of ander openbaar domein alleen kruisen als hiertoe toestemming van de distributienetbeheerder verkregen is."
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-73c4159b553688da0b29791b",
   "versionId": "1540846",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Als door de aanleg van een privédistributienet het openbaar domein of een gemeenteweg moet worden doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De procedure kan door de beheerder van het privédistributienet pas worden aangevat als de toelating van de distributienetbeheerder, vermeld in het tweede lid, verworven is."
  }
 ],
 "actor": {
  "text": "Operator proposing to construct or operate a private electricity or gas distribution network.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 4.7.1 prohibits private distribution network construction and operation in principle; exceptions cover networks where distribution is inherent and subordinate to the operator's total services, and vehicle charging points.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "If a permitted private distribution network crosses a public road, waterway, railway or other public domain, obtain distribution-network-operator consent. Where the public domain or a municipal road is crossed by its construction, follow the procedures and conditions of arts. 4.1.27 and 4.1.28 only after obtaining that consent.",
   "evidenceIds": [
    "e4",
    "e5"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Article 4.7.1 §2 permits construction and operation of private distribution networks where distribution is inherent and subordinate to the operator's total services to the downstream customer, and vehicle charging points. The permitted categories do not waive crossing conditions.",
   "evidenceIds": [
    "e2",
    "e3",
    "e4"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026, as indexed. Verify authentic, current version and special implementing provisions.",
  "Do not equate every shared temporary construction-site supply with a permitted private distribution network. Establish network classification and check current implementing requirements.",
  "Independent review required. No executable rule; empty collections do not imply absence.",
  "Scope: a construction or electrical-installation company only where it actually undertakes construction or operation of a legally classified private distribution network. A temporary site connection, direct line, closed distribution network or ordinary customer installation is not classified by this proposition. The crossing consent record lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f remains rejected as a standalone construction-relevance claim; this amendment states the prerequisite of the permitted-network exception, not an independent authorization procedure. Check network classification, related articles 4.7.2–4.7.3 and the full applicable crossing procedures before relying on the exception. No general contractor duty inferred."
 ]
}
```

### flemish-energy-decree-2009 p-06e98f08af011158dcbcd225 (context)

```text
§ 4. Tegen een weigering, opschorting of beëindiging van toegang tot het gesloten distributienet kan overeenkomstig artikel 4.1.36, zonder voorafgaande bemiddeling, een geschillenbeslechtingsprocedure gevoerd worden bij de Vlaamse Nutsregulator.
Als de Vlaamse Nutsregulator oordeelt dat de weigering, opschorting of beëindiging van de toegang onterecht was, geeft de beheerder van het gesloten distributienet de betrokken persoon alsnog of opnieuw toegang tot zijn net.
Als de Vlaamse Nutsregulator oordeelt dat de weigering, opschorting of beëindiging van de toegang terecht was, heeft de betrokken persoon de mogelijkheid zich te wenden tot de beheerder van het net waaraan het gesloten distributienet gekoppeld is.
```

### flemish-energy-decree-2009 p-676f6c7ad2801aa2cc389340 (cited)

```text
§ 1. De aanleg en het beheer van een privédistributienet is principieel verboden.
```

### flemish-energy-decree-2009 p-73c4159b553688da0b29791b (context)

```text
§ 2. In afwijking van paragraaf 1 is de aanleg en het beheer van volgende privédistributienetten toegelaten :
1° privédistributienetten waarbij de distributie van elektriciteit of aardgas een inherent en ondergeschikt karakter heeft ten opzichte van het geheel van diensten die door de beheerder van het privédistributienet aan de achterliggende afnemer worden geleverd, zoals bij garageverhuur, bij verhuur van een studentenkamer, een verblijfplaats in een recreatie- of vakantiepark, een kamer in een rusthuis, de terbeschikkingstelling van een standplaats bij markten, evenementen en kermissen;
2° laadpunten voor voertuigen.
Een privédistributienet kan een openbare weg, waterloop, treinspoor of ander openbaar domein alleen kruisen als hiertoe toestemming van de distributienetbeheerder verkregen is. De netbeheerder beslist over de toestemming binnen een termijn van zestig dagen na ontvangst van de aanvraag. Als de netbeheerder oordeelt dat de toetsing van de aanvraag aan de voorwaarden uit dit hoofdstuk moeilijk tijdig uit te voeren is, dan deelt de netbeheerder aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen. De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel.
Als door de aanleg van een privédistributienet het openbaar domein of een gemeenteweg moet worden doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De procedure kan door de beheerder van het privédistributienet pas worden aangevat als de toelating van de distributienetbeheerder, vermeld in het tweede lid, verworven is.
```

### flemish-energy-decree-2009 p-e3eaad15925407f74be605a1 (context)

```text
De door de Vlaamse Nutsregulator toegekende groenestroom-certificaten en warmtekrachtcertificaten worden geregistreerd in een centrale databank. De Vlaamse Regering bepaalt de specificaties die per certificaat in de centrale databank moeten worden vermeld.
Voor de uitvoering van zijn taken heeft het VEKA lees- en schrijfrecht in die centrale databank.
De netbeheerders en de transmissienetbeheerder hebben lees- en schrijfrecht in die centrale databank, wat betreft de uitvoering van de taken die hen door of krachtens artikel 7.1.3 zijn opgedragen.
Jaarlijks wordt door de Vlaamse Nutsregulator uiterlijk op 31 januari het aantal groenestroomcertificaten en warmte-krachtcertificaten dat gedurende het vorige kalenderjaar aan rechtspersonen is toegekend, actief openbaar gemaakt. De voormelde openbaar- making bevat al de volgende elementen per rechtspersoon:
1° het ondernemingsnummer, vermeld in artikel III.17 van het Wetboek van economisch recht, van de certificaatgerechtigde en ook de naam, het postnummer, de gemeente en het land die aan dat ondernemingsnummer of vergelijk- baar identificatienummer gekoppeld zijn;
2° het adres van de productie-installatie waar de certificaten terechtkomen, op basis van het postnummer van het vestigingsnummer of de andere lokalisatieparameter in het dossierbehandelingssysteem;
3° per productie-installatie en per ondernemingsnummer: het vermogen en de datum van indienstname, de technologie, het aantal groenestroomcertificaten en warmte-krachtcertificaten dat per jaar gedurende de vorige tien jaar is toe- gekend, en de minimumsteunwaarde ervan, vermeld in artikel 7.1.6 en 7.1.7 van dit decreet.
De Vlaamse Nutsregulator kan voor de unieke identificatie van de gebruikers van de databank het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opvragen en gebruiken.
De databank dient voor het verwerken en opvolgen van de aanvraag, de behandeling, de toekenning, de verhandeling, de vernietiging en de inlevering van groenestroomcertificaten en warmte-krachtcertificaten, alsook voor de handhaving van de certificatenverplichtingen, de verkoop van elektriciteit als groene stroom, en voor controle en transparantie van de certificatenmarkt, en de rapportering en controle van andere verplichtingen die door of krachtens titel V en VII van dit decreet worden ingesteld.
De Vlaamse Nutsregulator is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De persoonsgegevens die in het kader van het toekennen van groenestroomcertificaten of warmte-krachtcertificaten worden verwerkt, worden bewaard tot één jaar na het verstrijken van de periode waarin de groenestroomcertificaten of warmte-krachtcertificaten geldig zijn als bedoeld in artikel 7.1.5.
```

