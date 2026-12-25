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
  "detail": "run by the remote factory executor at c0dca033f9968bcaa2caf0c89724a58789af317a"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.2,
  "detail": "run by the remote factory executor at c0dca033f9968bcaa2caf0c89724a58789af317a"
 }
]
```

## lk-7016b71a-2f4a-42a2-af92-000000000155

- inputSha256: `019d06fe564b38fed522074a3a507dcedf61ab0a625a68351c9cb74f9c6cb77e`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-53228315dbd0623d232b9063 (context), flemish-vlarebo-2007/p-9307f8c796479e4404f603f6 (cited), flemish-vlarebo-2007/p-c3c879e7379c29d925ec6f5b (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), ovam-vlarem-i-annex1-2015-05-31/p-2510ef56fbb5f0e7413d5038 (context), ovam-vlarem-i-annex1-2015-05-31/p-7d7f5f77d3bf5b5c91dd2382 (cited), ovam-vlarem-i-annex1-2015-05-31/p-797c8e3014281e32db41252c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000155","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 20.3.8 gypsum processing","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-9307f8c796479e4404f603f6","versionId":"1540441","versionStart":"2016-02-01","quote":"20.3.8. Het drogen of calcineren van gips of het produceren van gipsplaten en andere gipsproducten waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e11","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-7d7f5f77d3bf5b5c91dd2382","quote":"20.3.8. Het drogen of calcineren van gips 1 Yk A J A\nof het produceren van gipsplaten\nen andere gipsproducten waarbij\nverbrandingseenheden met een\ntotaal nominaal thermisch\ningangsvermogen van meer dan\n20 MW worden gebruikt"}],"actor":{"text":"Annex I names no party: the row classifies an installation of historical rubric 20.3.8 whose operation began before 1 June 2015. Who must carry out the investigation follows from the Soil Decree and VLAREBO, not quoted here.","evidenceIds":["e1","e2"]},"action":{"text":"Annex I lists the drying or calcining of gypsum, or the production of plasterboard and other gypsum products, using combustion units with a total nominal thermal input of more than 20 MW, as a risk installation of category A.","evidenceIds":["e1","e9"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk installations whose operation began before 1 June 2015 (art. 21, first paragraph, 1°). For operation begun after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (art. 21, first paragraph, 2°), not this row; that column was not read.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Not regarded as risk installations for the Soil Decree and VLAREBO (art. 21, second paragraph): installations closed before 11 February 1946; temporary installations and activities as in DABM art. 5.1.1, 11°; mobile or movable installations or activities as in DABM art. 5.1.1, 10°; the use of waste for a functional hard surface on top of existing soil where the waste is clearly distinguishable from the soil material; installations within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"Annex I footnote 4 applies correspondingly the explanations, remarks and exceptions stated in the description of the matching rubric of the VLAREM I list of 31 May 2015. In the archived unofficial consolidation of that list, the description of rubric 20.3.8 contains none; the row's remarks column (Bemerkingen) shows the symbol 'Yk'. Footnote 4 does not say whether what the list attaches to such column symbols also applies; that stays unknown.","evidenceIds":["e10","e11"]}],"timing":[{"text":"Category A (Annex I legend): exploratory soil investigation compulsory on transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e9"]}],"quantities":[{"text":"Above 20 MW.","evidenceIds":["e1"]}],"limitations":["Check the actual site facts, subsequent activities and supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes. DABM art. 5.1.1, 10° and 11° (meaning of mobile and temporary installations) was not read.","Unreviewed research on the archived Annex I classification. The VLAREM I list of 31 May 2015 is archived only as an unofficial consolidation (EMIS, published by OVAM); its official text is not archived.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Same rule in another record: ACTIVE record lk-889cc951-4068-4c77-9e38-0c8090998d9d states the same Annex I rubric 20.3.8 category A row from the Annex I table version 1356683, which reads word for word as the per-rubric item quoted here (version 1540441). Count the rule once.","LR5 improvement 2026-12-25: actor and action restated (Annex I classifies the installation and names no party); the footnote 4 exception now distinguishes the rubric description, which has no remark, from the 'Yk' symbol in the remarks column, whose effect stays unknown.","LR5 improvement 2026-12-25: the start-date split and the exclusions now rest on art. 21, first and second paragraphs (version from 12 February 2024), quoted as evidence, instead of an unquoted applicability note and an agency explanation; the category A legend and Annex I footnote 4, with the rubric 20.3.8 entry of the unofficial VLAREM I consolidation of 31 May 2015, were added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e2"],"note":"Latest start among the quoted passages: VLAREBO art. 21, which gives Annex I its effect and holds the exclusions, is archived in the version from 12 February 2024. The per-rubric item quoted for row 20.3.8 is archived in the version from 1 February 2016, so the classification probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-889cc951-4068-4c77-9e38-0c8090998d9d

- inputSha256: `bd33e03d3eeceb96340c6d77748ce83c4ce5df763bfeced002ad67eac9ecd5b6`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-2427ff72d41cb373a2815a98 (context), flemish-vlarebo-2007/p-49187057208961b4566085e9 (cited), flemish-vlarebo-2007/p-8d5f231af0e1173990f091ea (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-889cc951-4068-4c77-9e38-0c8090998d9d","kind":"reference","title":"VLAREBO Annex I: historical rubric 20.3.8. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-49187057208961b4566085e9","versionId":"1356683","versionStart":"2019-04-01","quote":"20.3.8."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-49187057208961b4566085e9","versionId":"1356683","versionStart":"2019-04-01","quote":"Het drogen of calcineren van gips of het produceren van gipsplaten en andere gipsproducten waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-49187057208961b4566085e9","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."}],"actor":{"text":"Installation described by historical rubric 20.3.8. (Het drogen of calcineren van gips of het produceren van gipsplaten en andere gipsproducten waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt)","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Archived Annex I assigns category A.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Match actual installation, historical definitions and applicable exceptions.","evidenceIds":["e1","e2","e3","e4","e5"]}],"timing":[{"text":"Legend: exploratory soil investigation on transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Unreviewed research from archived Codex version 1356683. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-53228315dbd0623d232b9063 (context by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
a) minder dan 10.000 ton eindproducten O
b) 10.000 ton eindproducten en meer A
2° voor remvoeringen, met een jaarproductie van:
a) minder dan 25 ton eindproducten O
b) 25 ton eindproducten en meer A
3° alsmede- voor andere toepassingsmogelijkheden van asbest- met een gebruik van:
a) minder dan 100 ton per jaar O
b) 100 ton per jaar en meer A
20.3.4. De fabricage van glas:
1° de fabricage van glas, met inbegrip van installaties voor de fabricage van glasvezels,
met een smeltcapaciteit per dag van:
a) 4 ton tot en met 20 ton O
b) meer dan 20 ton A
2° installaties voor het vervaardigen en behandelen van glas (met inbegrip van glasvezels) met een productie-capaciteit van 30.000 ton per jaar of meer. A
20.3.5. Het fabriceren van keramische producten door middel van verhitting, met name dakpannen, bakstenen, vuurvaste stenen, tegels, aardewerk of porselein met:
a) een totaal geïnstalleerde drijfkracht van:
2° a) meer dan 200 kW tot en met 1.000 kW als de inrichting volledig in een industriegebied ligt A
b) meer dan 100 kW tot en met 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt A
3° a) meer dan 1.000 kW als de inrichting volledig in een industriegebied ligt A
b) meer dan 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt A
```

### flemish-vlarebo-2007 p-9307f8c796479e4404f603f6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
b) een productiecapaciteit in gewicht van meer dan 75 ton per dag A
c) een ovencapaciteit van meer dan 4 m3 en met een plaatsingsdichtheid per oven van meer dan 300 kg/m3 A
20.3.8. Het drogen of calcineren van gips of het produceren van gipsplaten en andere gipsproducten waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt A
20.4. Chemische industrie (zie ook rubriek 7)
20.4.1. Chemische inrichtingen voor de productie van alkenen, alkeenderivaten, monomeren en polymeren, niet begrepen in rubriek 7.3):
1° met een productiecapaciteit van minder dan 10 ton per jaar A, I
2° met een productiecapaciteit van 10 ton per jaar of meer B, I
20.4.2. Chemische inrichtingen voor de fabricage van organische tussenproducten, niet begrepen in rubriek 7:
1° met een productiecapaciteit van minder dan 10 ton per jaar B, I
2° met een productiecapaciteit van 10 ton per jaar of meer B, I
20.4.3. Inrichtingen voor de fabricage van anorganische chemische basisproducten, niet begrepen in rubriek 7:
1° met een productiecapaciteit van minder dan 10 ton per jaar B, I
2° met een productiecapaciteit van 10 ton per jaar of meer B, I
20.5. Diverse industrieën: Inrichtingen voor de chemische fabricage van papierpap met een productiecapaciteit van:
1° 1.000 ton tot en met 25.000 ton per jaar B
2° meer dan 25.000 ton per jaar B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
```

### flemish-vlarebo-2007 p-c3c879e7379c29d925ec6f5b (context by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-7016b71a-2f4a-42a2-af92-000000000155)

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

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-7016b71a-2f4a-42a2-af92-000000000155)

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

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-7016b71a-2f4a-42a2-af92-000000000155, lk-889cc951-4068-4c77-9e38-0c8090998d9d)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-7016b71a-2f4a-42a2-af92-000000000155, lk-889cc951-4068-4c77-9e38-0c8090998d9d)

```text
Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld.
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1)
Omschrijving en Subrubrieken (2) (3) (4)
Categorie
Rubriek 1. AARDOLIE OF AARDOLIEPRODUCTEN
1.1.
Niet in rubriek 20.1.2. begrepen inrichtingen voor de raffinage, voor de distillatie, het kraken, het vergassen of enige andere wijze van verwerking van aardolie of aardolieproducten (Voor het raffineren van ruwe aardolie: zie rubriek 20.1.2.)
B
1.2.
Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg
A
1.3.
Commerciële winning van aardolie wanneer de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt
B
1.4.
Installaties voor de opslag van aardolie, petrochemische of chemische producten met een opslagcapaciteit van 100.000 ton of meer
```

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (context by lk-7016b71a-2f4a-42a2-af92-000000000155, lk-889cc951-4068-4c77-9e38-0c8090998d9d)

```text
B
1.5.
Winning van andere dan in 1.3 genoemde vloeibare koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond
B
Rubriek 2. AFVALSTOFFEN
2.
Afvalstoffen
inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten.
2.1
Opslag en overslag van afvalstoffen
2.1.1.
Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden
A
2.1.2.
Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:
b)
meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten
A
c)
meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is
```

### flemish-vlarebo-2007 p-6bcb27c7cf08b2caff54e0ef (context by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
B
59.16
Extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën
1°
met een jaarlijks oplosmiddelverbruik van meer dan 10 ton
A
59.17
Vervaardiging van geneesmiddelen
1°
met een jaarlijks oplosmiddelverbruik van meer dan 50 ton
B
Rubriek 60. GROEVEN, GRAVERIJEN, UITGRAVINGEN EN ANDERE PUTTEN OPVULLEN
60
Geheel of gedeeltelijk opvullen met niet-verontreinigde uitgegraven bodem en niet verontreinigde bagger- en ruimingspecie van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers
2°
met een capaciteit van meer dan 10.000 m³
O
61.2 Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan een toepassing overeenkomstig het VLAREBO
2° met een capaciteit van meer dan 10.000 m® O
Toelichting
```

### flemish-vlarebo-2007 p-403138232dbe0e5bd7f90790 (cited by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-5a697b216c87cb46fc87513c (context by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
Bijlage II
```

### ovam-vlarem-i-annex1-2015-05-31 p-2510ef56fbb5f0e7413d5038 (context by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
een industriegebied ligt
b) meer dan 100 kW tot 2 A A
en met 500 kW als de
inrichting volledig of
gedeeltelijk in een
ander gebied dan een
industriegebied ligt
3° a) meer dan 1.000 kW als 1 N,M A P J A
de inrichting volledig in
een industriegebied ligt
b) meer dan 500 kW als 1 N,M A P J A
de inrichting volledig of
gedeeltelijk in een
ander gebied dan een
industriegebied ligt
b) een productiecapaciteit in 1 M,X,Yk A P J,R A,S
gewicht van meer dan 75 ton
per dag
c) een ovencapaciteit van meer 1 M,X A P J,R A,S
dan 4 m3 en met een
```

### ovam-vlarem-i-annex1-2015-05-31 p-7d7f5f77d3bf5b5c91dd2382 (cited by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
plaatsingsdichtheid per oven
van meer dan 300 kg/m 3
20.3.6. Het smelten van minerale stoffen,
met inbegrip van installaties voor
de fabricage van mineraalvezels
met een smeltcapaciteit per dag
van :
1° 10 ton tot en met 20 ton 2
2° meer dan 20 ton 1 M,X A P J,R
20.3.7. De fabricage van koolstof (harde 1 X B E J,R
gebrande steenkool) of
elektrografiet door verbranding of
grafitisering
20.3.8. Het drogen of calcineren van gips 1 Yk A J A
of het produceren van gipsplaten
en andere gipsproducten waarbij
verbrandingseenheden met een
totaal nominaal thermisch
ingangsvermogen van meer dan
20 MW worden gebruikt
```

### ovam-vlarem-i-annex1-2015-05-31 p-797c8e3014281e32db41252c (context by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
Rubriek 20.4. Chemische industrie (zie ook rubriek 7)
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 96/199
kingen nator verslag
20.4. Chemische industrie (zie ook rubriek 7)
20.4.1. Chemische inrichtingen voor de
productie van alkenen,
alkeenderivaten, monomeren en
polymeren, niet begrepen in
rubriek 7.3):
1° met een productiecapaciteit 2 A
van minder dan 10 ton per
jaar
2° met een productiecapaciteit 1 G,M A P J B
van 10 ton per jaar of meer
20.4.2. Chemische inrichtingen voor de
fabricage van organische
tussenproducten, niet begrepen
in rubriek 7:
```

### flemish-vlarebo-2007 p-2427ff72d41cb373a2815a98 (context by lk-889cc951-4068-4c77-9e38-0c8090998d9d)

```text
2°
installaties voor het vervaardigen en behandelen van glas (met inbegrip van glasvezels) met een productie-capaciteit van 30.000 ton per jaar of meer.
A
20.3.5.
Het fabriceren van keramische producten door middel van verhitting, met name dakpannen, bakstenen, vuurvaste stenen, tegels, aardewerk of porselein met:
a)
een totaal geïnstalleerde drijfkracht van:
2°
a)
meer dan 200 kW tot en met 1.000 kW als de inrichting volledig in een industriegebied ligt
A
b)
meer dan 100 kW tot en met 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt
A
3°
a)
meer dan 1.000 kW als de inrichting volledig in een industriegebied ligt
A
b)
meer dan 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt
```

### flemish-vlarebo-2007 p-49187057208961b4566085e9 (cited by lk-889cc951-4068-4c77-9e38-0c8090998d9d)

```text
A
b)
een productiecapaciteit in gewicht van meer dan 75 ton per dag
A
c)
een ovencapaciteit van meer dan 4 m3 en met een plaatsingsdichtheid per oven van meer dan 300 kg/m3
A
20.3.8.
Het drogen of calcineren van gips of het produceren van gipsplaten en andere gipsproducten waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt
A
20.4.
Chemische industrie (zie ook rubriek 7)
20.4.1.
Chemische inrichtingen voor de productie van alkenen, alkeenderivaten, monomeren en polymeren, niet begrepen in rubriek 7.3):
1°
met een productiecapaciteit van minder dan 10 ton per jaar
A,I
2°
met een productiecapaciteit van 10 ton per jaar of meer
B,I
```

### flemish-vlarebo-2007 p-8d5f231af0e1173990f091ea (context by lk-889cc951-4068-4c77-9e38-0c8090998d9d)

```text
20.4.2.
Chemische inrichtingen voor de fabricage van organische tussenproducten, niet begrepen in rubriek 7:
1°
met een productiecapaciteit van minder dan 10 ton per jaar
B,I
2°
met een productiecapaciteit van 10 ton per jaar of meer
B,I
20.4.3.
Inrichtingen voor de fabricage van anorganische chemische basisproducten, niet begrepen in rubriek 7:
1°
met een productiecapaciteit van minder dan 10 ton per jaar
B,I
2°
met een productiecapaciteit van 10 ton per jaar of meer
B,I
20.5.
Diverse industrieën: Inrichtingen voor de chemische fabricage van papierpap met een productiecapaciteit van:
1°
1.000 ton tot en met 25.000 ton per jaar
```

