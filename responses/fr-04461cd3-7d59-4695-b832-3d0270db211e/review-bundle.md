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
  "detail": "run by the remote factory executor at 8d4bf7ceb477def10f9fd0f92bc538183344b9a5"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.2,
  "detail": "run by the remote factory executor at 8d4bf7ceb477def10f9fd0f92bc538183344b9a5"
 }
]
```

## lk-7016b71a-2f4a-42a2-af92-000000000001

- inputSha256: `5d9515e94e054dc70d2b5895d0c00ac4a590f39aa64717bdfef8409a0a79f977`
- dependencyDigests: `{}`
- passages: p-38c41a327578e6313432f5fb (context), p-e0a8606ebdbefee60f316030 (cited), p-5344f5a063f5d258635c2b95 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000001","kind":"obligation","title":"VLAREBO soil certificate professional application channel","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-e0a8606ebdbefee60f316030","versionId":"1535334","versionStart":"2026-01-01","quote":"In afwijking van het eerste lid zijn professionele aanvragers, vermeld in artikel 2, 18°, van het decreet van 22 december 2023 over het Vastgoedinformatieplatform, verplicht een bodemattest aan te vragen via de wijze, vermeld in het eerste lid, 1°. Als ze het bodemattest niet op die wijze aanvragen, is de aanvraag niet ontvankelijk."}],"actor":{"text":"Professional applicants as defined by the VIP decree.","evidenceIds":["e1"]},"action":{"text":"Apply through the Vastgoedinformatieplatform; other method is inadmissible.","evidenceIds":["e1"]},"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000002

- inputSha256: `2be1253a405d293aa78fa237c47a4d43238b45034f64a6547e15376d8738fc0d`
- dependencyDigests: `{}`
- passages: p-38c41a327578e6313432f5fb (context), p-e0a8606ebdbefee60f316030 (cited), p-5344f5a063f5d258635c2b95 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000002","kind":"exception","title":"VLAREBO zero-fee housing soil certificate application exception","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-e0a8606ebdbefee60f316030","versionId":"1535334","versionStart":"2026-01-01","quote":"In afwijking van het eerste lid wordt een bodemattest waarvoor de retributie 0 euro bedraagt conform artikel 4.160/1 van het Besluit Vlaamse Codex Wonen van 2021, bij de OVAM aangevraagd."}],"actor":{"text":"Applicant for the specific zero-fee soil certificate.","evidenceIds":["e1"]},"action":{"text":"Apply to OVAM rather than the ordinary channel.","evidenceIds":["e1"]},"conditions":[{"text":"Certificate fee is zero under the cited housing provision.","evidenceIds":["e1"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000006

- inputSha256: `8ac7f11299f1965a9dd6c4cb60c72ce8f043fce7583bf7286f21cd722dea4d10`
- dependencyDigests: `{}`
- passages: p-0d4e61040bc680532b01e772 (context), p-fb88e9b70b7dcae07a2b9cdb (cited), p-0487c96fb04a101414e9eba5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000006","kind":"threshold","title":"VLAREBO archived rubriek 61.2 temporary excavated soil storage","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-fb88e9b70b7dcae07a2b9cdb","versionId":"1540448","versionStart":"2016-02-01","quote":"61.2 Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan een toepassing overeenkomstig het VLAREBO\n2° met een capaciteit van meer dan 10.000 m3 O"}],"actor":{"text":"Temporary storage site for excavated soil satisfying a VLAREBO use.","evidenceIds":["e1"]},"action":{"text":"The archived entry classifies the specified capacity under category O.","evidenceIds":["e1"]},"conditions":[{"text":"Excavated soil complies with a use under VLAREBO.","evidenceIds":["e1"]}],"quantities":[{"text":"Capacity strictly greater than 10,000 m³.","evidenceIds":["e1"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Verify reconstructed annex row and historical classification against current indelingslijst; not an excavation volume or universal site threshold."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000103

- inputSha256: `d05c171da7be453e853063f7005c1e05f5e4763928c6dc60808ddc75ea20612d`
- dependencyDigests: `{}`
- passages: p-b64933fbc3944967935420ba (context), p-88fa5f212359d51c074da825 (cited), p-93534e04d61af0f79f95de41 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000103","kind":"reference","title":"VLAREBO archived historical rubric references and exceptions","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-88fa5f212359d51c074da825","versionId":"1540326","versionStart":"2014-10-04","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.\n(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).\n(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).\n(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."}],"actor":{"text":"Operator or transferor assessing the archived list","evidenceIds":["e1"]},"action":{"text":"Rubric numbering is indicative; the references, explanations and exceptions use the classification list in force on 31 May 2015 unless expressly stated otherwise. Later changes to that list do not themselves change soil obligations.","evidenceIds":["e1"]},"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-38c41a327578e6313432f5fb (context by lk-7016b71a, lk-7016b71a)

```text
In dit besluit wordt verstaan onder :
1° Bodemdecreet : decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
2° minister : Vlaamse minister, bevoegd voor het Leefmilieu en het Waterbeleid;
3° juridische dienst: de subentiteit van het Departement Omgeving, belast met de taken van juridische dienstverlening;
4° decreet betreffende de omgevingsvergunning : het decreet van 25 april 2014 betreffende de omgevingsvergunning;
5° ...;
6° Vlarem II : besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
7° CMA : compendium voor de monsterneming en analyse in het kader van het Materialendecreet en het Bodemdecreet, vermeld in het VLAREL.
8° onderneming : iedere eenheid die een economische activiteit uitoefent, ongeacht haar rechtsvorm of de wijze waarop ze wordt gefinancierd;
9° Vlaams expertisecentrum m.e.r., afgekort VECM: het Vlaams expertisecentrum m.e.r., vermeld in artikel 4.1.1, 19°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;;
10° de afdeling, bevoegd voor omgevingsveiligheidsrapportage : subentiteit van het Departement Omgeving, belast met taken van omgevingsveiligheidsrapportage;
11° bronretributie: de bronretributie, vermeld in artikel 2, 5°, van het decreet van 22 december 2023.
```

### flemish-vlarebo-2007 p-e0a8606ebdbefee60f316030 (cited by lk-7016b71a, lk-7016b71a)

```text
Op straffe van niet-ontvankelijkheid van de aanvraag wordt een bodemattest aangevraagd via:
1° het Vastgoedinformatieplatform, vermeld in artikel 2, 20°, van het decreet van 22 december 2023 over het Vastgoedinformatieplatform;
2° een volledig ingevuld aanvraagformulier, in te dienen bij het Vlaams Datanutsbedrijf, vermeld in artikel 2, 23°, van het decreet van 22 december 2023 over het Vastgoedinformatieplatform.
In afwijking van het eerste lid wordt een bodemattest waarvoor de retributie 0 euro bedraagt conform artikel 4.160/1 van het Besluit Vlaamse Codex Wonen van 2021, bij de OVAM aangevraagd.
In afwijking van het eerste lid zijn professionele aanvragers, vermeld in artikel 2, 18°, van het decreet van 22 december 2023 over het Vastgoedinformatieplatform, verplicht een bodemattest aan te vragen via de wijze, vermeld in het eerste lid, 1°. Als ze het bodemattest niet op die wijze aanvragen, is de aanvraag niet ontvankelijk.
```

### flemish-vlarebo-2007 p-5344f5a063f5d258635c2b95 (context by lk-7016b71a, lk-7016b71a)

```text
§1. Het bedrag van de bronretributie voor de uitreiking van een bodemattest op aanvraag, vermeld in artikel 5, §2, derde lid, en artikel 101, §1, van het Bodemdecreet, wordt op de volgende wijze vastgesteld:
1° voor een grond die een of meer percelen omvat, bedraagt de bronretributie 67 euro per perceel;
2° voor een grond zonder perceelnummer die in het grondgebied ligt van één gemeente, bedraagt de bronretributie 67 euro per aaneengesloten deel;
3° voor een grond die een of meer delen van een perceel omvat, bedraagt de bronretributie 269 euro per deel van een perceel.
```

### flemish-vlarebo-2007 p-0d4e61040bc680532b01e772 (context by lk-7016b71a)

```text
7° Suikerfabrieken met een productiecapaciteit van 500 ton of meer per dag O
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-fb88e9b70b7dcae07a2b9cdb (cited by lk-7016b71a)

```text
61.2 Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan een toepassing overeenkomstig het VLAREBO
2° met een capaciteit van meer dan 10.000 m3 O
```

### flemish-vlarebo-2007 p-0487c96fb04a101414e9eba5 (context by lk-7016b71a)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 29. METALEN (zie ook rubriek 20.2)
29.1. Ertsen:
29.1.1. Niet in rubriek 20.2.1 begrepen inrichtingen voor het behandelen van ertsen met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A, I
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A, I
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B, I
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B, I
29.1.2. Inrichtingen voor de opslag of overslag van ertsen, met uitzondering van die, vermeld in rubriek 48, met een oppervlakte van:
1° 1 tot en met 10 ha A
2° meer dan 10 ha A
29.2. De verwerking van ferro-metalen:
29.2.1. Walserijen
1° warmwalsen met een capaciteit van meer dan 20 ton ruwstaal per uur B
```

### flemish-vlarebo-2007 p-b64933fbc3944967935420ba (context by lk-7016b71a)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 30. MINERALE INDUSTRIE (niet-metaalachtige producten, bouwmaterialen en soortgelijke materialen) zie ook rubriek 20.3
30.2. De productie van:
1° voorwerpen uit klei, gips, asse, enz. of ceramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van deze bedoeld in rubriek 20.3.5, 30.2.2° en 30.9, met een totaal geïnstalleerde drijfkracht van :
b) meer dan 10 kW tot en met 200 kW O
c) meer dan 200 kW O
2° cementklinkers in draaiovens met een productiecapaciteit van meer dan 500 ton per dag of in andere ovens met een productiecapaciteit van meer dan 50 ton per dag O
3° kalk of het calcineren van dolomiet of magnesiet, in draaiovens met een productiecapaciteit van meer dan 50 ton per dag of in andere ovens met een productiecapaciteit van meer dan 50 ton per dag O
4° magnesiumoxide in ovens met een productiecapaciteit van meer dan 50 ton per dag O
30.4. Asfaltbetoncentrales A
30.5. Inrichtingen voor het verwerken van vrij asbest B
30.6. Inrichtingen voor het mechanisch bewerken van voorwerpen die asbest bevatten met een totale drijfkracht van:
2. meer dan 10 kW tot en met 200 kW A
3. meer dan 200 kW B
30.9. Steenbakkerijen O
Toelichting
```

### flemish-vlarebo-2007 p-88fa5f212359d51c074da825 (cited by lk-7016b71a)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-93534e04d61af0f79f95de41 (context by lk-7016b71a)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 32. ONTSPANNINGSINRICHTINGEN EN SCHIETSTANDEN
32.7. Schietstanden
2° voor kleiduifschieten met vuurwapens O
3° voor vuurwapens, uitgezonderd paintball shooting en kleiduifschieten O
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

