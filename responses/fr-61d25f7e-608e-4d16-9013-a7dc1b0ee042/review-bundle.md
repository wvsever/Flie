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
  "seconds": 11.2,
  "detail": "run by the remote factory executor at 8d4bf7ceb477def10f9fd0f92bc538183344b9a5"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.5,
  "detail": "run by the remote factory executor at 8d4bf7ceb477def10f9fd0f92bc538183344b9a5"
 }
]
```

## lk-7016b71a-2f4a-42a2-af92-000000000108

- inputSha256: `fc27003f73f507f9f0199a0f6005f7029cf74e6b28c609ba1bda68d504a724b6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-7016b71a-2f4a-42a2-af92-000000000108",
 "kind": "threshold",
 "title": "VLAREBO annex (list of risk establishments), rubric 2.4.4, for risk establishments whose exploitation began before 1 June 2015 and that art. 21 does not exclude: a landfill other than for inert waste that receives more than 10 tonnes per day or has a total capacity above 25,000 tonnes is category B (orienting soil investigation at transfer, closure and bankruptcy and every ten years)",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-1cc2f949-a294-424f-92f2-1da01744e317"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-ed03268162a6e284f069ec81",
   "versionId": "1540429",
   "versionStart": "2016-02-01",
   "versionEnd": "",
   "quote": "2.4.4. Stortplaatsen die meer dan 10 ton per dag ontvangen of een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen. B"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-69d966f71da0e8828495b495",
   "versionId": "1540429",
   "versionStart": "2016-02-01",
   "versionEnd": "",
   "quote": "B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-4b62adab5e717eb82d53e244",
   "versionId": "1540429",
   "versionStart": "2016-02-01",
   "versionEnd": "",
   "quote": "(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-4b62adab5e717eb82d53e244",
   "versionId": "1540429",
   "versionStart": "2016-02-01",
   "versionEnd": "",
   "quote": "(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-b564b7b32e629bfb1133cd69",
   "versionId": "1494946",
   "versionStart": "2024-02-12",
   "versionEnd": "",
   "quote": "1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-b564b7b32e629bfb1133cd69",
   "versionId": "1494946",
   "versionStart": "2024-02-12",
   "versionEnd": "",
   "quote": "2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-b564b7b32e629bfb1133cd69",
   "versionId": "1494946",
   "versionStart": "2024-02-12",
   "versionEnd": "",
   "quote": "1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"
  },
  {
   "id": "e8",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-b564b7b32e629bfb1133cd69",
   "versionId": "1494946",
   "versionStart": "2024-02-12",
   "versionEnd": "",
   "quote": "2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"
  },
  {
   "id": "e9",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-b564b7b32e629bfb1133cd69",
   "versionId": "1494946",
   "versionStart": "2024-02-12",
   "versionEnd": "",
   "quote": "3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"
  },
  {
   "id": "e10",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-b564b7b32e629bfb1133cd69",
   "versionId": "1494946",
   "versionStart": "2024-02-12",
   "versionEnd": "",
   "quote": "4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"
  },
  {
   "id": "e11",
   "sourceId": "flemish-vlarebo-2007",
   "sourceSha256": "a96a1f95ce946570018fad1cc132685b8ab04d9ec86de1ac3a1eb25a3fe6a9ad",
   "passageId": "p-b564b7b32e629bfb1133cd69",
   "versionId": "1494946",
   "versionStart": "2024-02-12",
   "versionEnd": "",
   "quote": "5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."
  }
 ],
 "actor": {
  "text": "The operator (exploitant) of, or the transferor (overdrager) of land with, a landfill other than an inert waste landfill classified under rubric 2.4.4 in the VLAREBO list of risk establishments.",
  "evidenceIds": [
   "e1",
   "e3"
  ]
 },
 "action": {
  "text": "Category B for the specified capacity, for a risk establishment within art. 21 VLAREBO (annex I applies to establishments whose exploitation began before 1 June 2015): under the Soil Decree and the VLAREBO an orienting investigation is mandatory at transfer, closure and bankruptcy, and every ten years.",
  "evidenceIds": [
   "e1",
   "e2",
   "e5"
  ]
 },
 "conditions": [
  {
   "text": "Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).",
   "evidenceIds": [
    "e5"
   ]
  },
  {
   "text": "For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; that column was not read, so this record does not state the soil-investigation duty of such establishments.",
   "evidenceIds": [
    "e6"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.",
   "evidenceIds": [
    "e7"
   ]
  },
  {
   "text": "Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM.",
   "evidenceIds": [
    "e8",
    "e9"
   ]
  },
  {
   "text": "Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.",
   "evidenceIds": [
    "e10",
    "e11"
   ]
  },
  {
   "text": "The remarks, explanations and exceptions given in the corresponding rubric of annex 1 of VLAREM I as in force on 31 May 2015 apply correspondingly; they were not read.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "timing": [
  {
   "text": "Orienting investigation at transfer, at closure, at bankruptcy and every ten years.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [
  {
   "text": "More than 10 tonnes/day or total capacity more than 25,000 tonnes.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.",
  "Research proposition only; empty arrays do not establish absence of conditions. No executable rule.",
  "Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.",
  "LR5 improvement 2026-12-10: this record stated the rubric 2.4.4 capacity threshold and 'archived category B' without the scope conditions of art. 21 VLAREBO that the corrected sibling lk-7016b71a-2f4a-42a2-af92-000000000109 (rubric 2.4.5) carries. Added from the same archived passages: annex I covers risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°); for later ones the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (not read); establishments closed before 11 February 1946, temporary and mobile establishments or activities, functional paving with waste and establishments within soil remediation works are not regarded as risk establishments (art. 21, second paragraph); the category B meaning and footnotes (1) and (4) of the annex legend. Scope limits are cited from art. 21 in the version from 12 February 2024 (version 1494946); earlier versions were not compared. The VLAREM I annex 1 of 31 May 2015 (footnote 4) was not read. For a construction company the record rarely applies, since temporary and mobile site establishments are excluded."
 ]
}
```

### flemish-vlarebo-2007 p-864ee21f1c7656767cdd93b1 (context)

```text
a) monostortplaatsen voor baggerspecie en/of ruimingsspecie afkomstig van het ruimen, verdiepen en/of verbreden van bevaarbare en onbevaarbare waterlopen behorende tot het openbaar hydrografisch net en/of van de aanleg van nieuwe waterinfrastructuur A, I
c) opslag van sub a) bedoelde baggerspecie en/of ruimingsspecie in afwachting van behandeling A, I
d) mechanische, fysisch-chemische en/of biologische behandeling van sub a) bedoelde baggerspecie en/of ruimingsspecie A, I
2.3.9. Installaties voor de verwijdering van niet-gevaarlijke afvalstoffen, met een capaciteit van meer dan 50 ton per dag, met uitzondering van de installaties, vermeld in 2.4.3, a), i en ii. A
2.3.11. Het verzamelen of storten van winningsafval op een terrein, ongeacht of dat afval zich in vaste vorm, in een oplossing, in een suspensie, of in vloeibare toestand bevindt, gedurende de volgende termijnen:
a) geen termijn voor afvalvoorzieningen van categorie A en voorzieningen voor in het afvalbeheersplan als gevaarlijk gekarakteriseerd afval; A, I
b) een termijn van meer dan zes maanden voor voorzieningen voor gevaarlijk afval dat onverwacht wordt gegenereerd; A, I
2.4. Afvalbeheer in het kader van industriële emissies
2.4.1. De verwijdering of nuttige toepassing van gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag door middel van een of meer van de volgende activiteiten:
a) biologische behandeling;
b) fysisch-chemische behandeling;
c) mengen of vermengen voorafgaand aan een van de onder rubriek 2.4.1 en 2.4.2 vermelde behandelingen;
d) herverpakking voorafgaand aan een van de onder rubriek 2.4.1 en 2.4.2 vermelde behandelingen;
e) terugwinning/regeneratie van oplosmiddelen;
f) recycling/terugwinning van andere anorganische materialen dan metalen of metaalverbindingen;
g) regeneratie van zuren of basen;
h) terugwinning van bestanddelen die worden gebruikt om vervuiling tegen te gaan;
i) terugwinning van bestanddelen uit katalysatoren;
j) herraffinage van olie en ander hergebruik van olie;
k) opslag in waterbekkens.
```

### flemish-vlarebo-2007 p-ed03268162a6e284f069ec81 (cited)

```text
B
2.4.2. De verwijdering of nuttige toepassing van afvalstoffen in afvalverbrandings- of afvalmeeverbrandingsinstallaties voor:
a) niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 3 ton per uur; A
b) gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag. B
2.4.3. a) de verwijdering van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 50 ton per dag door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
1° biologische behandeling; A
2° fysisch-chemische behandeling; A
3° voorbehandeling van afval voor verbranding of meeverbranding; A
4° behandeling van slakken en as; B
5° behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en autowrakken en de onderdelen daarvan. B
b) nuttige toepassing, of een combinatie van nuttige toepassing en verwijdering, van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 75 ton per dag, door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
(Als de behandeling van het afval beperkt blijft tot anaërobe vergisting, bedraagt de capaciteitsdrempelwaarde voor die activiteit 100 ton per dag.)
1° biologische behandeling; A
2° voorbehandeling van afval voor verbranding of meeverbranding; A
3° behandeling van slakken en as; B
4° behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en autowrakken en de onderdelen daarvan. B
2.4.4. Stortplaatsen die meer dan 10 ton per dag ontvangen of een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen. B
2.4.5. Tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4. vallen, in afwachting van de behandelingen, vermeld onder rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6 , met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van productie die aan inzameling voorafgaat. B
2.4.6. Ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton. B
2.4.7. De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag. A
```

### flemish-vlarebo-2007 p-4b62adab5e717eb82d53e244 (context)

```text
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-3a3cdf867b23d11a83f77919 (context)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 60. GROEVEN, GRAVERIJEN, UITGRAVINGEN EN ANDERE PUTTEN OPVULLEN
60 Geheel of gedeeltelijk opvullen met niet-verontreinigde uitgegraven bodem en niet verontreinigde bagger- en ruimingspecie van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers
2° met een capaciteit van meer dan 10.000 m³ O
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-69d966f71da0e8828495b495 (cited)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 2. AFVALSTOFFEN
2. Afvalstoffen
inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten.
2.1 Opslag en overslag van afvalstoffen
2.1.1. Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden A
2.1.2. Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:
b) meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten A
c) meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is A
2.1.3. Tussentijdse opslagplaats voor uitgegraven bodem die niet voldoet aan een toepassing als vermeld in het Bodemdecreet en het Vlarebo.
1° met een capaciteit van maximaal 10.000 m3 O
2° met een capaciteit van meer dan 10.000 m3 A
2.2 Opslag en nuttige toepassing van afvalstoffen
2.2.1. Opslag en sortering van:
a) inerte afvalstoffen A
b) selectief ingezamelde huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen, met inbegrip van gevaarlijk afval (containerpark).
```

### flemish-vlarebo-2007 p-2a3db7343f2b9138aa331d20 (context)

```text
Het is een inrichting van een exploitant die belast is met de inzameling van huishoudelijke afvalstoffen A
c) niet gevaarlijke afvalstoffen bestaande uit papier en karton, hout, textiel, kunststoffen, metaal, glas, rubber, bouw en sloopafval, met een opslagcapaciteit van:
1° maximaal 100 ton A
2° meer dan 100 ton B
d) andere niet gevaarlijke afvalstoffen, met een opslagcapaciteit van :
1° maximaal 100 ton A
2° meer dan 100 ton A
e) gevaarlijke afvalstoffen, uitgezonderd de in subrubriek 2.2.1, b) ingedeelde inrichtingen, met een opslagcapaciteit van:
2° meer dan 1 ton voor afvalstoffen andere dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is B
3° meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is B
2.2.2. Opslag en mechanische behandeling van:
a) inerte afvalstoffen, met een opslagcapaciteit van:
1° maximaal 1.000 m³ A
2° meer dan 1.000 m³ A
b) niet gevaarlijke afvalstoffen uit 2.2.1.c., met een opslagcapaciteit van:
1° maximaal 100 ton A
2° meer dan 100 ton B
c) niet gevaarlijk schroot, met een opslagcapaciteit van:
1° maximaal 10 ton O
2° meer dan 10 ton tot en met 100 ton A
```

### flemish-vlarebo-2007 p-6eb8cbd8867e4d5b38d788c1 (context)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 4. BEDEKKINGSMIDDELEN (verven, vernissen, inkten, emails, metaalpoeders en analoge producten, afbijt- en beitsmiddelen, oppervlaktebehandeling)
4.1. Inrichtingen voor de productie van lak, verf, drukinkten en/of pigmenten alsmede voor het bereiden van bedekkingsmiddelen, met een geïnstalleerde totale drijfkracht van:
2° meer dan 10 kW tot en met 200 kW B, I
3° meer dan 200 kW B, I
4.2 Inrichtingen voor het aanbrengen van bedekkingsmiddelen door indompeling B
4.3. Inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen
a) Inrichtingen voorzien van een filterinstallatie met gebruik van actieve kool voor de adsorptie van de afvalgassen of een gelijkwaardige installatie, alsmede inrichtingen waar uitsluitend bedekkingsmiddelen met minder dan 150 g VOS/l worden aangebracht, met een geïnstalleerde totale drijfkracht van:
1° i) 5 kW tot en met 60 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) 5 kW tot en met 25 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
2° i) meer dan 60 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) meer dan 25 kW tot en met 200 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
3° meer dan 200 kW A
b) Inrichtingen waarin bedekkingsmiddelen worden aangebracht met een maximaal gehalte aan vluchtige organische stoffen, zoals conform de EG-richtlijn 2004/42/EG bepaald in bijlage 2A en 2B van het koninklijk besluit van 7 oktober 2005 inzake de reductie van het gehalte aan vluchtige organische stoffen in bepaalde verven en vernissen en in producten voor het overspuiten van voertuigen, met een geïnstalleerde totale drijfkracht van:
1) i) 5 kW tot en met 60 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) 5 kW tot en met 25 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
```

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited)

```text
De lijst van risico-inrichtingen wordt vastgesteld als volgt:
1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;
2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;
3° de uitvoering van brandblusoefeningen waarbij PFAS-houdend blusschuim gebruikt wordt of werd.
De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :
1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;
2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;
5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning.
In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context)

```text
In dit hoofdstuk wordt verstaan onder :
1° bouwkundig bodemgebruik : het niet-vormvaste gebruik van bodemmaterialen in een waterwerk, dijklichaam, wegenbouwkundig werk, bouwwerk en elk ander niet-vormvast gebruik van bodemmaterialen waarin de functie van de bodemmaterialen duidelijk te onderscheiden is van de functie van de onderliggende of omringende bodem;
2° eindgebruiker :
a) de eigenaar, exploitant of gebruiker van de ontvangende grond die de opdracht heeft gegeven om de bodemmaterialen te gebruiken;
b) de eigenaar of exploitant van de vergunde inrichting die de bodemmaterialen aanvaardt om ze te gebruiken in een vormvast product;
c) de waterloopbeheerder voor de oeverdeponie van bagger- en ruimingsspecie langs onbevaarbare waterlopen en grachten, beheerd door polders of wateringen ter uitvoering van de wet van 28 december 1967 op de onbevaarbare waterlopen en het koninklijk besluit van 30 januari 1958 houdende algemeen politiereglement van de polders en van de wateringen die stellen dat aangelanden de voorwerpen en stoffen, opgehaald uit de bedding van de waterloop, moeten laten plaatsen op hun grond;
3° fysisch scheiden : het wegnemen van een deel of het geheel van de steenfractie en andere bodemvreemde materialen dan stenen uit de bodemmaterialen;
4° initiatiefnemer van de werken :
a) de bouwheer van de grondwerken op de plaats van de uitgraving;
b) de waterloopbeheerder op de plaats van het baggeren of ruimen of degene die opdracht heeft gegeven tot het baggeren of het ruimen;
c) de bouwheer van de grondwerken op de plaats waar het bentonietslib vrijkomt;
d) de exploitant van de inrichting waar de grondbrij vrijkomt;
5° kadastrale werkzone: een geheel van gronden, met soortgelijke kenmerken die een gelijkwaardig betekenisvol effect op het milieu hebben of een gelijkwaardig betekenisvol risico voor de volksgezondheid inhouden, dat afgebakend wordt met het oog op het gebruik van bodemmaterialen in het kader van de uitvoering van een project.
De soortgelijke kenmerken hebben betrekking op de bodem, de functies die de bodem vervult of zal vervullen en de activiteiten die op de bodem worden uitgeoefend, in het bijzonder:
a) het bestemmingstype, de voormalige en huidige functie van de gronden;
b) de toekomstige functie van de gronden;
c) de verontreinigingshypothese voor de bodem van de gronden;
d) de verontreinigingskarakteristieken van de bodem van de gronden:
1) de verontreinigingstoestand;
2) het verspreidingspatroon;
```

