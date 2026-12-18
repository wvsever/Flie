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
  "seconds": 10.7,
  "detail": "run by the remote factory executor at c5226be124e2d313d41eae77212cab8979682891"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.3,
  "detail": "run by the remote factory executor at c5226be124e2d313d41eae77212cab8979682891"
 }
]
```

## lk-7636de61-099b-4f52-96fb-3b1e24fe21b0

- inputSha256: `1c9ca9f264bb523a795d469525b9435e5754665e706a92f7f07ca62c44c4eee9`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-9ffe088b0dabe9653ee292c5 (context), flemish-vlarema-2012/p-129b68193179cc210cde146f (cited), flemish-vlarema-2012/p-68ae0901ea2ed391ada0963e (cited), flemish-vlarema-2012/p-d0a8f25ba6e25c19bc56cb69 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7636de61-099b-4f52-96fb-3b1e24fe21b0","kind":"obligation","title":"VLAREMA art. 5.2.16.2 §§ 1-2 (version from 1 August 2024): the collector, dealer, broker or permitted installation that accepts mixed construction and demolition waste directly from the producer informs each producer individually and demonstrably which fractions must be sorted and never go in a mixed container unless art. 4.3.2 § 5 is met, keeps proof for at least five years, and may not spread wrong information or encourage putting sorted fractions or residual business waste in a mixed construction waste container","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-129b68193179cc210cde146f","versionId":"1512910","versionStart":"2024-08-01","quote":"§1. De inzamelaar, afvalstoffenhandelaar of -makelaar of de vergunde inrichting die rechtstreeks van de afvalstoffenproducent gemengd bouw- en sloopafval aanvaardt informeert de afvalstoffenproducent individueel en aantoonbaar over de fracties die gesorteerd en selectief moeten worden aangeboden conform artikel 4.3.2, §1 en dat die nooit in een recipiënt voor gemengd bouw- en sloopafval mogen worden aangeboden, tenzij aan de voorwaarden van artikel 4.3.2, §5 is voldaan."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-129b68193179cc210cde146f","versionId":"1512910","versionStart":"2024-08-01","quote":"Bewijsstukken over de effectieve informatieverstrekking per afvalstoffenproducent en de inhoud van de informatieverstrekking worden minstens 5 jaar bijgehouden."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-68ae0901ea2ed391ada0963e","versionId":"1512910","versionStart":"2024-08-01","quote":"§2. Het verspreiden van foutieve informatie aan de afvalstoffenproducenten over de sorteerplicht en het aanzetten tot het aanbieden van verplicht selectief aan te bieden fracties of afvalstoffen, inclusief bedrijfsrestafval, die niet onder de definitie vallen van bouw- en sloopafval in overeenstemming met artikel 1.2.1.§2.11°/1 in een recipiënt voor gemengd bouw- en sloopafval is verboden."}],"actor":{"text":"The collector, waste dealer or broker, or the permitted installation, accepting mixed construction and demolition waste directly from the producer.","evidenceIds":["e1"]},"action":{"text":"Informs each producer individually and demonstrably about the fractions that must be sorted and offered separately under art. 4.3.2 § 1 and may never go in a mixed construction and demolition waste container unless art. 4.3.2 § 5 is met.","evidenceIds":["e1"]},"conditions":[{"text":"Giving wrong information on the sorting duty, or encouraging producers to put separately collected fractions or residual business waste that is not construction and demolition waste in a mixed container, is prohibited.","evidenceIds":["e3"]}],"timing":[{"text":"Proof of the information given to each producer, and its content, is kept for at least five years.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 5.2.16.2 is shown in its version 'vanaf 2024-08-01'. Later amendments were not verified.","Duty of the collector, not of the contractor; cited because the information a contractor receives is a source for its own site instructions.","For Flie: the office could keep the collector's sorting instructions as a document on the company or site record.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-873c04e0-309e-46eb-b0a1-36c541135238

- inputSha256: `9dd3991d492d2520b7b997445b8d4ebdd363036bb32d3e85606756f78c9d8884`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-3be10d6cb087cf87e7b1fed6 (context), flemish-vlarema-2012/p-51e8e7a33a2704ef807559d7 (cited), flemish-vlarema-2012/p-260e8a93758cdd9994ba9218 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-873c04e0-309e-46eb-b0a1-36c541135238","kind":"exception","title":"VLAREMA art. 5.3.3.3 (version from 1 June 2012): rubble from selective construction and demolition work carried out by private individuals without the involvement of a company or contractor may be used as a raw material only in applications of less than 100 tonnes, and art. 2.2.3 then does not apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-51e8e7a33a2704ef807559d7","versionId":"1191455","versionStart":"2012-06-01","quote":"Puin, verkregen bij selectieve bouw- en sloopactiviteiten door particulieren zonder tussenkomst van een bedrijf of aannemer, kan alleen als grondstof in toepassingen van minder dan 100 ton worden gebruikt. Artikel 2.2.3. is in dat geval niet van toepassing."}],"actor":{"text":"Private individuals who carry out selective construction and demolition work themselves, without a company or contractor.","evidenceIds":["e1"]},"action":{"text":"May use the rubble as a raw material only in applications below 100 tonnes.","evidenceIds":["e1"]},"conditions":[{"text":"Only rubble obtained by private individuals without the involvement of a company or contractor; rubble from work involving a contractor is outside this provision.","evidenceIds":["e1"]}],"quantities":[{"text":"Applications of less than 100 tonnes.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 5.3.3.3 is shown in a single version (Codex version 1191455, from 1 June 2012, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Art. 2.2.3, which the provision disapplies, is shown as '...' (repealed or emptied) in the archived consolidation; the effect of the cross-reference today was not verified.","For a construction company the relevance is negative: rubble from its own work does not benefit from this private-use provision and follows the general rules for raw materials and recycled granulates.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-ca1577ba-0308-4d5c-8674-02d506ae263e

- inputSha256: `dc04ab70b803d7d74d58b36217791b23312d8b8c04ee6b117e8f46cc17b96059`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-ad351edd343f4f8e3fb97a01 (context), flemish-vlarema-2012/p-a48d98cd438f1abcfb22ec30 (cited), flemish-vlarema-2012/p-a33d2616303882d7ba2c85a6 (context), flemish-vlarema-2012/p-f1db50ba7883f675d626fc35 (context), flemish-vlarema-2012/p-36282197b9cda7561fcdf662 (cited), flemish-vlarema-2012/p-45f7203ee3d5593e383bc1b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ca1577ba-0308-4d5c-8674-02d506ae263e","kind":"obligation","title":"VLAREMA arts. 5.3.8.1 (version from 23 February 2017) and 5.3.8.2 (version from 22 September 2014): a cable or pipe manager that permanently takes a cable or pipe under, on or above the public domain out of service manages it in decreasing priority by reuse of the cable or pipe, reuse of its materials, removal of what is visible in an opened trench, leaving it in place after taking all measures against damage and pollution, or removal; measures follow best available techniques with attention to hazardous properties; the manager informs the public-domain manager of the measures and the term, which for removal may not exceed 36 months after decommissioning unless that manager asks for an extension","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-a48d98cd438f1abcfb22ec30","versionId":"1310328","versionStart":"2017-02-23","quote":"Deze onderafdeling is van toepassing op alle infrastructuur die bestemd is voor de transit, het transport, de transmissie of de distributie van vaste, vloeibare of gasvormige stoffen, energie of informatie, hierna genoemd kabels en leidingen, die zich bevinden onder, op of boven het openbaar domein."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-a48d98cd438f1abcfb22ec30","versionId":"1310328","versionStart":"2017-02-23","quote":"Ze geldt evenwel niet als de kabels of leidingen deel uitmaken van een ingedeelde inrichting of activiteit zoals vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze geldt eveneens niet voor vervoersinstallaties die vallen onder de wet van 12 april 1965 betreffende het vervoer van gasachtige producten en andere, door middel van leidingen."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-36282197b9cda7561fcdf662","versionId":"1249635","versionStart":"2014-09-22","quote":"Met behoud van de toepassing van andere wettelijke bepalingen neemt de kabel- en leidingbeheerder die een kabel of leiding definitief buiten dienst stelt volgens afnemende prioriteit, de volgende initiatieven voor het beheer van die kabel of leiding:\n1° ze hergebruikt de kabel of leiding of delen ervan voor het oorspronkelijke doel of voor een ander doel, eventueel op een andere locatie;\n2° ze hergebruikt de onderscheiden stoffen of materialen waaruit die kabel of leiding bestaat;\n3° ze neemt de kabel of leiding weg die zichtbaar is in de opgebroken sleuf en beheert ze vervolgens volgens de regels die gelden voor het beheer van afvalstoffen;\n4° ze laat de kabel of leiding ter plaatse nadat ze alle nodige maatregelen heeft genomen om schade en verontreiniging ten gevolge van de kabel of leiding of de aanwezigheid ervan te voorkomen;\n5° ze neemt de kabels en leidingen weg wanneer geen van de vorige initiatieven aangewezen is."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-36282197b9cda7561fcdf662","versionId":"1249635","versionStart":"2014-09-22","quote":"Het bepalen van de te nemen maatregelen en de uitvoering ervan gebeurt met toepassing van de best beschikbare technieken. Daarbij houdt men in het bijzonder rekening met de gevaarseigenschappen van de kabels en leidingen of van de stoffen of materialen waaruit ze bestaan, zowel in eigen beheer als in de onmiddellijke nabijheid."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-36282197b9cda7561fcdf662","versionId":"1249635","versionStart":"2014-09-22","quote":"De kabel- en leidingbeheerder informeert de beheerder van het openbaar domein over de initiatieven en maatregelen die overeenkomstig het eerste lid worden genomen en over de termijn waarbinnen die worden uitgevoerd. De termijn mag, als de kabels en leidingen overeenkomstig het eerste lid, 3° en 5° weggenomen worden, niet meer dan 36 maanden bedragen na het definitief buiten dienst stellen van de kabel of leiding, tenzij de openbaar domeinbeheerder verzoekt de termijn te verlengen."}],"actor":{"text":"The cable or pipe manager (kabel- en leidingbeheerder) that permanently takes a cable or pipe out of service.","evidenceIds":["e3"]},"action":{"text":"Choose and carry out the management of the decommissioned cable or pipe in the order of priority, with best available techniques, and inform the public-domain manager of the measures and the term.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Scope: infrastructure for the transit, transport, transmission or distribution of substances, energy or information under, on or above the public domain.","evidenceIds":["e1"]},{"text":"Removal of the cable or pipe visible in an opened trench (3°) is followed by management under the waste rules.","evidenceIds":["e3"]}],"exceptions":[{"text":"Not for cables or pipes that are part of a classified installation or activity, nor for transport installations under the law of 12 April 1965 on transport of gaseous products by pipeline.","evidenceIds":["e2"]}],"timing":[{"text":"Where the cables or pipes are removed under 3° or 5°, the term may not exceed 36 months after permanent decommissioning, unless the public-domain manager asks to extend it.","evidenceIds":["e5"]}],"quantities":[{"text":"36 months.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 5.3.8.2 is shown in a single version (Codex version 1249635, from 22 September 2014, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified. Art. 5.3.8.1 is shown in its version from 23 February 2017 (Codex version 1310328).","The duty lies with the cable or pipe manager, not with the contractor that opens the trench; a contractor working for a manager may carry out the removal, and the waste it produces then follows the general waste rules. The interplay with the KLIP decree and GIPOD coordination was not examined here.","Flie may record on a utility work order which option the manager chose and the communicated term as the company's own information; it must not decide the priority order itself.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarema-2012 p-9ffe088b0dabe9653ee292c5 (context by lk-7636de61-099b-4f52-96fb-3b1e24fe21b0)

```text
De gemeente berekent het bedrag en de voorwaarden van de bijdrage in de kosten van het beheer van huishoudelijk afval te goeder trouw, en houdt rekening met de minima en maxima, opgenomen in bijlage 5.1.4.
De minima en maxima, vermeld in bijlage 5.1.4, worden jaarlijks op 1 januari aangepast op basis van de evolutie van de gezondheidsindex en wel als volgt: elk bedrag wordt vermenigvuldigd met een factor met in de teller de gezondheidsindex die van toepassing was op 1 september van het jaar dat voorafgaat aan het jaar waarin het bedrag wordt gewijzigd, en met in de noemer de gezondheidsindex die van toepassing was op 1 september van het jaar dat voorafgaat aan de vaststelling van het vigerende bedrag. De derde decimaal van het getal dat wordt berekend met de voormelde bewerking, wordt altijd naar boven afgerond. Vervolgens wordt het getal afgerond op twee decimalen na de komma.
```

### flemish-vlarema-2012 p-129b68193179cc210cde146f (cited by lk-7636de61-099b-4f52-96fb-3b1e24fe21b0)

```text
§1. De inzamelaar, afvalstoffenhandelaar of -makelaar of de vergunde inrichting die rechtstreeks van de afvalstoffenproducent gemengd bouw- en sloopafval aanvaardt informeert de afvalstoffenproducent individueel en aantoonbaar over de fracties die gesorteerd en selectief moeten worden aangeboden conform artikel 4.3.2, §1 en dat die nooit in een recipiënt voor gemengd bouw- en sloopafval mogen worden aangeboden, tenzij aan de voorwaarden van artikel 4.3.2, §5 is voldaan.
Bewijsstukken over de effectieve informatieverstrekking per afvalstoffenproducent en de inhoud van de informatieverstrekking worden minstens 5 jaar bijgehouden.
```

### flemish-vlarema-2012 p-68ae0901ea2ed391ada0963e (cited by lk-7636de61-099b-4f52-96fb-3b1e24fe21b0)

```text
§2. Het verspreiden van foutieve informatie aan de afvalstoffenproducenten over de sorteerplicht en het aanzetten tot het aanbieden van verplicht selectief aan te bieden fracties of afvalstoffen, inclusief bedrijfsrestafval, die niet onder de definitie vallen van bouw- en sloopafval in overeenstemming met artikel 1.2.1.§2.11°/1 in een recipiënt voor gemengd bouw- en sloopafval is verboden.
```

### flemish-vlarema-2012 p-d0a8f25ba6e25c19bc56cb69 (context by lk-7636de61-099b-4f52-96fb-3b1e24fe21b0)

```text
Om als certificatie-instelling asbest erkend te worden en de erkenning te behouden, voldoet de organisatie aan de volgende voorwaarden:
1° de organisatie is opgericht in een lidstaat van de Europese Economische Ruimte zonder winstoogmerk;
2° de effectieve leden, de bestuurders, hun vaste vertegenwoordigers en de personen die de organisatie kunnen verbinden, oefenen geen actieve opdracht of mandaat uit voor een bedrijf met asbestactiviteiten, meer bepaald activiteiten inzake expertise en begeleiding, inzake asbestinventarisatie, -beheer, -verwijdering en -analyse;
3° de effectieve leden, de bestuurders, hun vaste vertegenwoordigers en de personen die de organisatie kunnen verbinden, beschikken over burgerlijke en politieke rechten en hebben de laatste vijf jaar voor de aanvraagdatum tot erkenning geen strafrechtelijke veroordeling opgelopen voor overtredingen van de milieu- of arbeidswetgeving met betrekking tot asbest in een lidstaat van de Europese Unie;
4° de organisatie is niet bij een vonnis of arrest dat in kracht van gewijsde is gegaan, veroordeeld voor een misdrijf dat door de aard ervan de beroepsmoraal van de rechtspersoon in kwestie in ernstige mate aantast;
5° de organisatie beschikt over een interne, onafhankelijke beroepscommissie;
6° de organisatie beschikt over een eerstelijns telefonische en digitale helpdesk voor de bij haar aangesloten certificaathouders. Aangesloten certificaathouders zijn de persoonsgecertificeerde asbestdeskundige inventarisatie, vermeld in artikel 5.4.10, derde lid, en de procesgecertificeerde asbestdeskundige inventarisatie, vermeld in artikel 5.4.12;
7° de organisatie beschikt over en werkt volgens een intern kwaliteitshandboek met bijbehorende stukken, dat alle procedures beschrijft van de werking en taken die onder de erkenning vallen en de manier om deze correct en kwaliteitsvol uit te voeren, inclusief klachtenprocedure met klachtenregister omtrent de werking van de organisatie in het kader van het kwaliteitsbeheersysteem;
8° de organisatie beschikt over een digitaal informatiebeheersysteem dat een eenvoudige informatie-uitwisseling mogelijk maakt met de OVAM voor de procedures beschreven in het kwaliteitshandboek. Dat omvat onder meer een actueel gegevensbeheer van de geldige, geschorste of opgeheven certificaten;
9° de organisatie kan een beroep doen op voldoende, gekwalificeerde auditeurs voor de controle op aangesloten persoons- en procesgecertificeerde asbestdeskundigen inventarisatie als vermeld in artikel 5.4.10, derde lid, en in artikel 5.4.12. Onder gekwalificeerde auditeur wordt verstaan iemand die:
a) zelf een geldig persoonscertificaat als asbestdeskundige inventarisatie heeft;
b) ervaring heeft als auditeur of daarvoor een opleiding heeft gevolgd ;
c) kennis heeft van de beoordelingsrichtlijnen voor de audits van de certificaathouders, zoals beschreven in het certificatiereglement voor certificatie-instellingen asbest;
d) relevante werkervaring heeft met de opmaak van asbestinventarissen;
e) ervaring heeft met het uitvoeren van veldwerk voor asbestinventarisaties, in het bijzonder voor het nemen van materiaalmonsters;
10° de organisatie kan een beroep doen op voldoende, gekwalificeerde lesgevers en de faciliteiten voor het geven van de verplichte opleiding aan kandidaat asbestdeskundigen inventarisatie. Onder gekwalificeerde lesgever wordt verstaan iemand die:
a) beschikt over ervaring met lesgeven;
b) relevante werkervaring heeft met de opmaak van asbestinventarissen;
c) ervaring heeft met het uitvoeren van veldwerk voor asbestinventarisaties, in het bijzonder voor het nemen van materiaalmonsters;
d) geslaagd is voor het eindexamen, vermeld in artikel 5.4.10, dat de eindcompetenties toetst;
```

### flemish-vlarema-2012 p-3be10d6cb087cf87e7b1fed6 (context by lk-873c04e0-309e-46eb-b0a1-36c541135238)

```text
In afwijking van artikel 5.3.1.2, tweede lid, worden gerecycleerde granulaten rechtstreeks en zonder tussenopslag afgevoerd naar de aanwendingslocatie, tenzij voldaan wordt aan de voorwaarden, vermeld in het eenheidsreglement.
```

### flemish-vlarema-2012 p-51e8e7a33a2704ef807559d7 (cited by lk-873c04e0-309e-46eb-b0a1-36c541135238)

```text
Puin, verkregen bij selectieve bouw- en sloopactiviteiten door particulieren zonder tussenkomst van een bedrijf of aannemer, kan alleen als grondstof in toepassingen van minder dan 100 ton worden gebruikt. Artikel 2.2.3. is in dat geval niet van toepassing.
```

### flemish-vlarema-2012 p-260e8a93758cdd9994ba9218 (context by lk-873c04e0-309e-46eb-b0a1-36c541135238)

```text
Rubbergranulaat dat afkomstig is van de recyclage van afvalbanden mag als instrooimateriaal worden gebruikt in kunstgrasvelden onder de voorwaarden, vermeld in deze onderafdeling.
```

### flemish-vlarema-2012 p-ad351edd343f4f8e3fb97a01 (context by lk-ca1577ba-0308-4d5c-8674-02d506ae263e)

```text
b) de inzameling en opslag van de recipiënten, vermeld in artikel 5.2.3.3, gebeurt volgens de frequenties, vermeld in artikel 5.2.3.10. De inzamelplaats kan uitsluitend worden ingericht in een gesloten en overdekte, koele opslagruimte. De inzamelplaats is fysiek gescheiden van de inzamelplaats van risicohoudende medische afvalstoffen die niet in aanmerking komen voor decontaminatie en mag buiten risicohoudend medisch afval geen andere opslag omvatten;
c) de inzamelruimte voor te decontamineren risicohoudend medisch afval voldoet aan de voorwaarden voor de opslagplaatsen van risicohoudend medisch afval met als bijkomende voorwaarde dat de inzamelruimte is opgedeeld in een reine en onreine zone om fysiek contact te vermijden tussen gedecontamineerde afvalstoffen en afvalstoffen die nog niet gedecontamineerd zijn.
```

### flemish-vlarema-2012 p-a48d98cd438f1abcfb22ec30 (cited by lk-ca1577ba-0308-4d5c-8674-02d506ae263e)

```text
Deze onderafdeling is van toepassing op alle infrastructuur die bestemd is voor de transit, het transport, de transmissie of de distributie van vaste, vloeibare of gasvormige stoffen, energie of informatie, hierna genoemd kabels en leidingen, die zich bevinden onder, op of boven het openbaar domein. Ze geldt evenwel niet als de kabels of leidingen deel uitmaken van een ingedeelde inrichting of activiteit zoals vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze geldt eveneens niet voor vervoersinstallaties die vallen onder de wet van 12 april 1965 betreffende het vervoer van gasachtige producten en andere, door middel van leidingen.
```

### flemish-vlarema-2012 p-a33d2616303882d7ba2c85a6 (context by lk-ca1577ba-0308-4d5c-8674-02d506ae263e)

```text
Bijlage 5.2.3.C. Lijst van de risicohoudende medische afvalstoffen die niet in aanmerking komen voor decontaminatie :
1° lichaamsdelen en organen die geïnfecteerd zijn met een infectieziekte waarbij het overdrachtmechanisme onbekend is;
2° gevaarlijke stoffen;
3° chemicaliën die uit gevaarlijke stoffen bestaan of die chemicaliën bevatten als vermeld in de CLP-verordening;
4° cytotoxische en cytostatische geneesmiddelen die nog radioactief zijn.
Al het afval dat vrijkomt bij bewuste vermeerdering van medisch onderzoek, ongeacht herkomst of soort besmetting waarvan het gebruik ingeperkt is volgens inperkingsniveau 3 of 4, moet in de ruimte van ontstaan geïnactiveerd worden, zoals beschreven in de sectorale voorwaarden voor inrichtingen, ingedeeld in rubriek 51 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarema-2012 p-f1db50ba7883f675d626fc35 (context by lk-ca1577ba-0308-4d5c-8674-02d506ae263e)

```text
De voorwaarden voor gebruik, vermeld in afdeling 2 van bijlage 2.2, gelden voor het gebruik van grondstoffen als bouwstoffen.
```

### flemish-vlarema-2012 p-36282197b9cda7561fcdf662 (cited by lk-ca1577ba-0308-4d5c-8674-02d506ae263e)

```text
Met behoud van de toepassing van andere wettelijke bepalingen neemt de kabel- en leidingbeheerder die een kabel of leiding definitief buiten dienst stelt volgens afnemende prioriteit, de volgende initiatieven voor het beheer van die kabel of leiding:
1° ze hergebruikt de kabel of leiding of delen ervan voor het oorspronkelijke doel of voor een ander doel, eventueel op een andere locatie;
2° ze hergebruikt de onderscheiden stoffen of materialen waaruit die kabel of leiding bestaat;
3° ze neemt de kabel of leiding weg die zichtbaar is in de opgebroken sleuf en beheert ze vervolgens volgens de regels die gelden voor het beheer van afvalstoffen;
4° ze laat de kabel of leiding ter plaatse nadat ze alle nodige maatregelen heeft genomen om schade en verontreiniging ten gevolge van de kabel of leiding of de aanwezigheid ervan te voorkomen;
5° ze neemt de kabels en leidingen weg wanneer geen van de vorige initiatieven aangewezen is.
Het bepalen van de te nemen maatregelen en de uitvoering ervan gebeurt met toepassing van de best beschikbare technieken. Daarbij houdt men in het bijzonder rekening met de gevaarseigenschappen van de kabels en leidingen of van de stoffen of materialen waaruit ze bestaan, zowel in eigen beheer als in de onmiddellijke nabijheid.
De kabel- en leidingbeheerder informeert de beheerder van het openbaar domein over de initiatieven en maatregelen die overeenkomstig het eerste lid worden genomen en over de termijn waarbinnen die worden uitgevoerd. De termijn mag, als de kabels en leidingen overeenkomstig het eerste lid, 3° en 5° weggenomen worden, niet meer dan 36 maanden bedragen na het definitief buiten dienst stellen van de kabel of leiding, tenzij de openbaar domeinbeheerder verzoekt de termijn te verlengen.
```

### flemish-vlarema-2012 p-45f7203ee3d5593e383bc1b0 (context by lk-ca1577ba-0308-4d5c-8674-02d506ae263e)

```text
Kabels en leidingen die met toepassing van artikel 5.3.8.2, eerste lid, 4°, ter plaatse worden gelaten, worden geïnventariseerd overeenkomstig het KLIP-decreet van 14 maart 2008.
De kabel- en leidingbeheerder blijft verantwoordelijk voor het beheer van die kabels en leidingen.
```

