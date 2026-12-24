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
  "seconds": 14.7,
  "detail": "run by the remote factory executor at 336d42bee4ea7340ba7f9d0db5c2a169424feda6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.4,
  "detail": "run by the remote factory executor at 336d42bee4ea7340ba7f9d0db5c2a169424feda6"
 }
]
```

## lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04

- inputSha256: `89d1323761149f470c8fb7a7bb2ee71fc5e63f44d4a304e3e0065164b24810c7`
- dependencyDigests: `{"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650": "664d526fa2270b980497f90751b3265486961c8ac03aa9b14901b0a4aa3f3e9d", "lk-7016b71a-2f4a-42a2-af92-000000000004": "159a259d807491954fbc0aab571f14ee9f5f084502c29616622667a15e622cde", "lk-7f3e39cc-e918-4491-a7e2-f38299378b16": "e9a663f78e3730aded5e59402a00c5cd898fdad7c1b53e500c3aba17890f54db"}`
- passages: flemish-vlarebo-2007/p-9723218f4fa006bb1b43e109 (context), flemish-vlarebo-2007/p-70d53f886007e65e35b939fd (cited), flemish-vlarebo-2007/p-58b4efd727e27563f01c87bc (context), flemish-vlarebo-2007/p-35a38358699402ccf52ef2b4 (context), flemish-vlarebo-2007/p-6a6bbefe1a5dee5e9f26f2ec (cited), flemish-vlarebo-2007/p-b8f120b80aa7e25e8b3d5f39 (context), flemish-vlarebo-2007/p-3a3cdf867b23d11a83f77919 (context), flemish-vlarebo-2007/p-69d966f71da0e8828495b495 (cited), flemish-vlarebo-2007/p-2a3db7343f2b9138aa331d20 (context), flemish-vlarebo-2007/p-b1f580e7776e7b703968adb6 (cited), flemish-vlarebo-2007/p-864ee21f1c7656767cdd93b1 (cited), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (context), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context), flemish-soil-decree-2006/p-e287476522d8097d5552494e (context), flemish-soil-decree-2006/p-5c46604dca28804611dffb53 (cited), flemish-soil-decree-2006/p-62457d9634bc24cb84cc34b9 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context), flemish-soil-decree-2006/p-c384dca2577112959bf4efd0 (context), flemish-soil-decree-2006/p-1525021332a20f911ba28f64 (cited), flemish-soil-decree-2006/p-7c94da8cc001eb7a90ac2eec (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-vlarebo-2007/p-5cade6f85b76336e5eb0d9e0 (context), flemish-vlarebo-2007/p-7070783f5b21753df632941f (cited), flemish-vlarebo-2007/p-3f2d99b657b6a45f74ca1c09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04","kind":"threshold","title":"VLAREBO annex I, rubric 2.2.8 (risk installations whose operation began before 1 June 2015, subject to the art. 21 exclusions): storage of dredged material awaiting treatment, and its mechanical, physico-chemical or biological treatment, are category A at any capacity (exploratory soil investigation on transfer, closure and bankruptcy, and every twenty years)","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-70d53f886007e65e35b939fd","versionId":"1540429","versionStart":"2016-02-01","quote":"2.2.8. Opslag en behandeling van baggerspecie afkomstig van het ruimen, verdiepen en/of verbreden van bevaarbare en onbevaarbare waterlopen behorende tot het openbaar hydrografisch net en/of van de aanleg van nieuwe waterinfrastructuur:\na) opslag in afwachting van behandeling A\nb) mechanische, fysisch-chemisch en/of biologische behandeling A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-6a6bbefe1a5dee5e9f26f2ec","versionId":"1356683","versionStart":"2019-04-01","quote":"2.2.8.\nOpslag en behandeling van baggerspecie afkomstig van het ruimen, verdiepen en/of verbreden van bevaarbare en onbevaarbare waterlopen behorende tot het openbaar hydrografisch net en/of van de aanleg van nieuwe waterinfrastructuur:\na)\nopslag in afwachting van behandeling\nA\nb)\nmechanische, fysisch-chemisch en/of biologische behandeling\nA"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"2. Afvalstoffen\ninrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b1f580e7776e7b703968adb6","versionId":"1540429","versionStart":"2016-02-01","quote":"2.3.7. Opslag, behandeling en verwijdering van baggerspecie met uitzondering van het ter plaatse uitspreiden van niet-verontreinigde ruimingsspecie"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-864ee21f1c7656767cdd93b1","versionId":"1540429","versionStart":"2016-02-01","quote":"a) monostortplaatsen voor baggerspecie en/of ruimingsspecie afkomstig van het ruimen, verdiepen en/of verbreden van bevaarbare en onbevaarbare waterlopen behorende tot het openbaar hydrografisch net en/of van de aanleg van nieuwe waterinfrastructuur A, I\nc) opslag van sub a) bedoelde baggerspecie en/of ruimingsspecie in afwachting van behandeling A, I\nd) mechanische, fysisch-chemische en/of biologische behandeling van sub a) bedoelde baggerspecie en/of ruimingsspecie A, I"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-5c46604dca28804611dffb53","versionId":"1505113","versionStart":"2024-06-22","quote":"35° baggerspecie: bodemmateriaal dat afkomstig is van het verdiepen, verbreden of onderhouden van bevaarbare waterlopen die behoren tot het openbare hydrografische net, of van de aanleg van nieuwe waterinfrastructuur, met inbegrip van kanalen, havens en dokken;\n36° ruimingsspecie: bodemmateriaal dat afkomstig is van het verdiepen, verbreden of onderhouden van oppervlaktewateren als vermeld in het decreet van 18 juli 2003 betreffende het integraal waterbeleid en geen baggerspecie is;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :\n1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;\n2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;\n5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e13","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;"},{"id":"e14","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e18","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e19","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e20","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e21","sourceId":"flemish-soil-decree-2006","passageId":"p-1525021332a20f911ba28f64","versionId":"1376530","versionStart":"2019-06-29","quote":"In verband met de toepassing van de bepalingen van artikelen 9 tot en met 135 en artikel 160 kan de Vlaamse Regering alle schikkingen, voorstellen tot concordaat inbegrepen, aannemen, dadingen sluiten, schuldvorderingen en zekerheden overdragen, derden in haar rechten subrogeren, van verhaal afzien, afwijkingen toestaan en overeenkomsten sluiten."},{"id":"e22","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;"},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"§ 1. Voor de overdracht van risicogrond, vermeld in artikel 29, 30 en 102 van het Bodemdecreet, moet in de volgende gevallen geen nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek is of was op de te onderzoeken grond geen risico-inrichting gevestigd;\n2° als sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek wel een risico-inrichting op de te onderzoeken grond gevestigd is of was : de voormelde ondertekening dateert van minder dan een jaar voor de overdracht van de risicogrond.\nIn de gevallen, vermeld in het eerste lid, moet in de volgende situaties toch een nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° de ruimtelijke omschrijving van de onderzochte grond of gronden stemt niet overeen met de ruimtelijke omschrijving van de grond waarop de onderzoeksplicht rust, tenzij er voldaan is aan een van de volgende voorwaarden :\na) de te onderzoeken grond ligt volledig binnen de ruimtelijke omschrijving van de onderzochte grond of gronden;\nb) de te onderzoeken grond wordt gevormd door een onderzochte grond en een grond waarop geen risico-inrichting gevestigd is of was;\n2° de bestemming van de te onderzoeken grond conform de vigerende plannen van aanleg of de ruimtelijke uitvoeringsplannen is sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek gewijzigd, waardoor een bestemmingstype met een lagere bodemsaneringsnorm van toepassing is;\n3° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek heeft er zich een schadegeval op de grond voorgedaan;\n4° voor de datum van het meest recente verslag van oriënterend bodemonderzoek was op de grond een risico-inrichting als vermeld in artikel 21, eerste lid, 3°, aanwezig, uitgenomen wanneer het voormeld oriënterend bodemonderzoek dateert van na de datum van 12 februari 2024.\nHet nieuwe oriënterend bodemonderzoek wordt uitgevoerd conform de standaardprocedure, vermeld in artikel 28, § 2, van het Bodemdecreet."}],"actor":{"text":"The operator (exploitant) of the storage or treatment installation for dredged material, and the transferor of risk land on which it is or was located.","evidenceIds":["e1","e2","e15","e22","e7"]},"action":{"text":"The installation is category A: an exploratory soil investigation is compulsory, in accordance with the Soil Decree and VLAREBO, on transfer, closure and bankruptcy, and every twenty years. The operator carries out the periodic investigation at its own cost (VLAREBO art. 62).","evidenceIds":["e1","e2","e4","e7"]},"conditions":[{"text":"The dredged material (baggerspecie) comes from clearing, deepening and/or widening navigable and non-navigable watercourses of the public hydrographic network and/or from building new water infrastructure.","evidenceIds":["e1","e2"]},{"text":"The installation is a) storage awaiting treatment, or b) mechanical, physico-chemical and/or biological treatment. Both are category A.","evidenceIds":["e1","e2"]},{"text":"The rubric belongs to rubric 2, installations for processing waste in accordance with the decree of 2 July 1981 on waste.","evidenceIds":["e3"]},{"text":"Rubric 2.3.7 is a different row for the same kind of material: mono-landfills for dredged or cleared sediment, and the storage and treatment of the material meant in its item a). Annex I marks its rows \"A, I\".","evidenceIds":["e5","e6"]},{"text":"The Soil Decree today defines baggerspecie by navigable watercourses, new water infrastructure, canals, harbours and docks, and ruimingsspecie by other surface waters. The rubric has its own, wider description that includes non-navigable watercourses.","evidenceIds":["e8","e1"]},{"text":"Annex I is the list of risk installations whose operation began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°; annex I heading).","evidenceIds":["e9","e10"]},{"text":"If operation began after 31 May 2015, column 8 of the classification list of DABM art. 5.2.1, § 1, applies instead of annex I (art. 21, first paragraph, 2°).","evidenceIds":["e11"]},{"text":"Legislation that a rubric refers to is the legislation in force on 31 May 2015, unless expressly stated otherwise; the rubric number is only indicative (annex I footnotes (1) and (2)).","evidenceIds":["e15","e16"]},{"text":"Risk land is land on which a risk installation is or was located (Soil Decree art. 2, 13°), so the category stays relevant for a transfer after the activity has ended.","evidenceIds":["e22"]}],"exceptions":[{"text":"Not regarded as risk installations (VLAREBO art. 21, second paragraph): installations closed before 11 February 1946; temporary installations and activities; mobile or movable installations or activities; use of waste for a functional hard surface on top of existing soil; and installations within soil remediation works for which the certificate of conformity counts as notification or environmental permit.","evidenceIds":["e12"]},{"text":"DABM art. 5.1.1 defines the two exclusions that matter on a building site. Temporary: designated by the Flemish Government, used for at most one year if linked to a building site and at most three months otherwise, without lasting effects. Mobile or movable: designated installations that by their nature can be used at different locations.","evidenceIds":["e14","e13"]},{"text":"Explanations, remarks and exceptions in the matching rubric of VLAREM I annex 1, as in force on 31 May 2015, apply correspondingly (annex I footnote (4)).","evidenceIds":["e17"]},{"text":"Art. 164: in connection with arts. 9 to 135 and 160 the Flemish Government may, among other things, grant derogations and conclude agreements. Whether it did so for a given case was not checked.","evidenceIds":["e21"]},{"text":"On a transfer, no new exploratory investigation is needed in the two cases of VLAREBO art. 64, § 1, unless one of the four situations listed there requires one all the same.","evidenceIds":["e23"]},{"text":"An owner does not have to carry out the investigation of art. 31 if OVAM finds that the cumulative conditions of art. 31, § 3, 1° to 4°, are met.","evidenceIds":["e20"]}],"timing":[{"text":"First periodic investigation (VLAREBO art. 62, version from 6 December 2026): before 31 December 2013 if operation began before 29 October 1995; before 31 December 2017 if it began between that date and the entry into force of VLAREBO.","evidenceIds":["e7"]},{"text":"If operation began after VLAREBO entered into force: within twelve years after the start if no exploratory investigation was carried out on the land in the ten years before the start, and within twenty years after the start if one was.","evidenceIds":["e7"]},{"text":"After that, every twenty years.","evidenceIds":["e7","e4"]},{"text":"One-off term for the owner of risk land without an exploratory investigation according to the land information register, on which a category A installation (none of category B) was operated from before 29 October 1995: before 31 December 2023 (art. 31, § 1, 2°, and § 2, 2°, b)). That date has passed.","evidenceIds":["e18","e19"]}],"quantities":[{"text":"The row states no storage or treatment capacity threshold.","evidenceIds":["e1","e2"]}],"limitations":["The consolidated annex I (version from 1 April 2019) repeats this row with the same wording; the row, heading and footnotes are quoted from the archived fragment and from the consolidated annex. No end date is given for either.","UNKNOWN: the VLAREM I classification list as in force on 31 May 2015 is not archived. Its explanations, remarks and exceptions for this rubric, which footnote (4) makes applicable, were not read.","The Flemish Government designations of temporary and mobile installations were not checked for this rubric.","For installations that began after 31 May 2015 the current classification list has its own row and exceptions; it is not part of this claim. An exception in the current list, such as one for a temporary bank deposit, must not be read into this row: whether the list of 31 May 2015 had it is UNKNOWN. The later 120-day rule for such a deposit is recorded in lk-90f0dda3-905c-4ef8-b819-af9953f85f5c.","UNKNOWN: whether material that is reused as a soil material and is not waste falls under this waste rubric. The text gives no rule for it.","Which row, 2.2.8 or 2.3.7, applies to a site that combines treatment and landfill is not stated.","Negative scenario: a temporary depot on a building site is outside annex I only if it meets the full definition of a temporary installation, including designation by the Flemish Government.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. No executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-7016b71a-2f4a-42a2-af92-000000000004","evidenceIds":["e4"],"note":"Meaning of category A."},{"type":"DEPENDS_ON","target":"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650","evidenceIds":["e10","e11"],"note":"Which list applies, by start of operation."},{"type":"DEPENDS_ON","target":"lk-7f3e39cc-e918-4491-a7e2-f38299378b16","evidenceIds":["e7"],"note":"Schedule of the periodic investigation for category A."}]}
```

## lk-5ad870ce-8a2c-4fe2-ae17-16438461e650

- inputSha256: `664d526fa2270b980497f90751b3265486961c8ac03aa9b14901b0a4aa3f3e9d`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650","kind":"definition","title":"VLAREBO: risk installation list and commencement split","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"De lijst van risico-inrichtingen wordt vastgesteld als volgt:"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° de uitvoering van brandblusoefeningen waarbij PFAS-houdend blusschuim gebruikt wordt of werd."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015."}],"actor":{"text":"Persons assessing risk installations","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"action":{"text":"Use Annex I for installations whose exploitation began before 1 June 2015 and column 8 of the specified classification list for those begun after 31 May 2015; the provision also includes firefighting exercises using PFAS-containing foam.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"exceptions":[{"text":"The provision excludes specified pre-11 February 1946 closures, statutory temporary and mobile activities, distinguishable functional waste surfacing and certain permitted soil-remediation installations; check full wording.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"limitations":["Unreviewed research from archived Codex version 1494946. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"],"note":"Start of the archived Codex Vlaanderen version of Art. 21, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6c27854f-1936-45ac-9565-3daf96a8d58e

- inputSha256: `b5a3bd80b2442ea81c9224b9b8bd7fa450e444f379f2f07c0e16464e265630cb`
- dependencyDigests: `{"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650": "664d526fa2270b980497f90751b3265486961c8ac03aa9b14901b0a4aa3f3e9d", "lk-68560b7a-ee04-474c-8c26-c877d10d2a05": "1a940b9b74f52fda0aa0eaa42ad71070b664eb13251f18f3ac6d691a04d0a642", "lk-7016b71a-2f4a-42a2-af92-000000000003": "0297ef66f4d1c06fdc514314c08b8b371335905c56107b994b4752b9ce2bfae7"}`
- passages: flemish-vlarebo-2007/p-92db4e3b25536d257e3fc1bf (context), flemish-vlarebo-2007/p-99e973e7180e48e80a4900cf (cited), flemish-vlarebo-2007/p-cf0b7b9f6252e91e27aeb1ba (context), flemish-vlarebo-2007/p-bfdf4b4ceb02273c4f8ed5d6 (context), flemish-vlarebo-2007/p-22816d4edede6200c82a2a4e (cited), flemish-vlarebo-2007/p-c81a2455c3fa037b4d5e4138 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context), flemish-soil-decree-2006/p-c384dca2577112959bf4efd0 (context), flemish-soil-decree-2006/p-1525021332a20f911ba28f64 (cited), flemish-soil-decree-2006/p-7c94da8cc001eb7a90ac2eec (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-vlarebo-2007/p-5cade6f85b76336e5eb0d9e0 (context), flemish-vlarebo-2007/p-7070783f5b21753df632941f (cited), flemish-vlarebo-2007/p-3f2d99b657b6a45f74ca1c09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c27854f-1936-45ac-9565-3daf96a8d58e","kind":"threshold","title":"VLAREBO annex I, rubric 52.1.1, 2° (risk installations whose operation began before 1 June 2015, subject to the art. 21 exclusions): inside water abstraction areas and protection zones, indirect discharge into groundwater of industrial waste water, for the dangerous substances of VLAREM I annex 2B, is category O (exploratory soil investigation on transfer, closure and bankruptcy)","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-99e973e7180e48e80a4900cf","versionId":"1540341","versionStart":"2014-10-04","quote":"52.1 Binnen de waterwingebieden en beschermingszones\n52.1.1. Indirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM:\n2° indirecte lozing van bedrijfsafvalwater in grondwater O"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-22816d4edede6200c82a2a4e","versionId":"1356683","versionStart":"2019-04-01","quote":"52.1\nBinnen de waterwingebieden en beschermingszones\n52.1.1.\nIndirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM:\n2°\nindirecte lozing van bedrijfsafvalwater in grondwater\nO"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-99e973e7180e48e80a4900cf","versionId":"1540341","versionStart":"2014-10-04","quote":"52.2. Handelingen buiten de waterwingebieden en de beschermingszones type I, II of III:\nIndirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM, met uitzondering van de uitspreiding van meststoffen en andere stoffen voor gebruik in land- en tuinbouw mits de opgelegde normen of toegelaten hoeveelheden en/of de gebruiksaanwijzingen worden nageleefd:"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-99e973e7180e48e80a4900cf","versionId":"1540341","versionStart":"2014-10-04","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :\n1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;\n2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;\n5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e9","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;"},{"id":"e10","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e14","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e15","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e17","sourceId":"flemish-soil-decree-2006","passageId":"p-1525021332a20f911ba28f64","versionId":"1376530","versionStart":"2019-06-29","quote":"In verband met de toepassing van de bepalingen van artikelen 9 tot en met 135 en artikel 160 kan de Vlaamse Regering alle schikkingen, voorstellen tot concordaat inbegrepen, aannemen, dadingen sluiten, schuldvorderingen en zekerheden overdragen, derden in haar rechten subrogeren, van verhaal afzien, afwijkingen toestaan en overeenkomsten sluiten."},{"id":"e18","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"§ 1. Voor de overdracht van risicogrond, vermeld in artikel 29, 30 en 102 van het Bodemdecreet, moet in de volgende gevallen geen nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek is of was op de te onderzoeken grond geen risico-inrichting gevestigd;\n2° als sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek wel een risico-inrichting op de te onderzoeken grond gevestigd is of was : de voormelde ondertekening dateert van minder dan een jaar voor de overdracht van de risicogrond.\nIn de gevallen, vermeld in het eerste lid, moet in de volgende situaties toch een nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° de ruimtelijke omschrijving van de onderzochte grond of gronden stemt niet overeen met de ruimtelijke omschrijving van de grond waarop de onderzoeksplicht rust, tenzij er voldaan is aan een van de volgende voorwaarden :\na) de te onderzoeken grond ligt volledig binnen de ruimtelijke omschrijving van de onderzochte grond of gronden;\nb) de te onderzoeken grond wordt gevormd door een onderzochte grond en een grond waarop geen risico-inrichting gevestigd is of was;\n2° de bestemming van de te onderzoeken grond conform de vigerende plannen van aanleg of de ruimtelijke uitvoeringsplannen is sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek gewijzigd, waardoor een bestemmingstype met een lagere bodemsaneringsnorm van toepassing is;\n3° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek heeft er zich een schadegeval op de grond voorgedaan;\n4° voor de datum van het meest recente verslag van oriënterend bodemonderzoek was op de grond een risico-inrichting als vermeld in artikel 21, eerste lid, 3°, aanwezig, uitgenomen wanneer het voormeld oriënterend bodemonderzoek dateert van na de datum van 12 februari 2024.\nHet nieuwe oriënterend bodemonderzoek wordt uitgevoerd conform de standaardprocedure, vermeld in artikel 28, § 2, van het Bodemdecreet."}],"actor":{"text":"The operator (exploitant) of an indirect discharge of industrial waste water (bedrijfsafvalwater) into groundwater under rubric 52.1.1, 2°, and the transferor of risk land on which it takes or took place.","evidenceIds":["e1","e2","e11","e18"]},"action":{"text":"The activity is category O: an exploratory soil investigation is compulsory, in accordance with the Soil Decree and VLAREBO, on transfer, closure and bankruptcy.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"The discharge takes place inside the water abstraction areas (waterwingebieden) and protection zones and is an indirect discharge into groundwater of the dangerous substances of annex 2B to title I of VLAREM.","evidenceIds":["e1","e2"]},{"text":"Outside these areas rubric 52.2 applies instead. Its exception for spreading fertilisers and other substances in agriculture and horticulture is not in the text of rubric 52.1.1.","evidenceIds":["e3"]},{"text":"Annex I is the list of risk installations whose operation began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°; annex I heading).","evidenceIds":["e5","e6"]},{"text":"If operation began after 31 May 2015, column 8 of the classification list of DABM art. 5.2.1, § 1, applies instead of annex I (art. 21, first paragraph, 2°).","evidenceIds":["e7"]},{"text":"Legislation that a rubric refers to is the legislation in force on 31 May 2015, unless expressly stated otherwise; the rubric number is only indicative (annex I footnotes (1) and (2)).","evidenceIds":["e11","e12"]},{"text":"Risk land is land on which a risk installation is or was located (Soil Decree art. 2, 13°), so the category stays relevant for a transfer after the activity has ended.","evidenceIds":["e18"]}],"exceptions":[{"text":"Not regarded as risk installations (VLAREBO art. 21, second paragraph): installations closed before 11 February 1946; temporary installations and activities; mobile or movable installations or activities; use of waste for a functional hard surface on top of existing soil; and installations within soil remediation works for which the certificate of conformity counts as notification or environmental permit.","evidenceIds":["e8"]},{"text":"DABM art. 5.1.1 defines the two exclusions that matter on a building site. Temporary: designated by the Flemish Government, used for at most one year if linked to a building site and at most three months otherwise, without lasting effects. Mobile or movable: designated installations that by their nature can be used at different locations.","evidenceIds":["e10","e9"]},{"text":"Explanations, remarks and exceptions in the matching rubric of VLAREM I annex 1, as in force on 31 May 2015, apply correspondingly (annex I footnote (4)).","evidenceIds":["e13"]},{"text":"Art. 164: in connection with arts. 9 to 135 and 160 the Flemish Government may, among other things, grant derogations and conclude agreements. Whether it did so for a given case was not checked.","evidenceIds":["e17"]},{"text":"On a transfer, no new exploratory investigation is needed in the two cases of VLAREBO art. 64, § 1, unless one of the four situations listed there requires one all the same.","evidenceIds":["e19"]},{"text":"An owner does not have to carry out the investigation of art. 31 if OVAM finds that the cumulative conditions of art. 31, § 3, 1° to 4°, are met.","evidenceIds":["e16"]}],"timing":[{"text":"Transfer, closure and bankruptcy are the moments for category O; the legend sets no periodic investigation for O.","evidenceIds":["e4"]},{"text":"One-off term, only for risk land without an exploratory investigation according to the land information register: if a category O installation is operated there and its operation began before 29 October 1995, the operator has the investigation carried out and reported before 31 January 2027 (art. 31, § 1, 1°, and § 2, 1°).","evidenceIds":["e14","e15"]},{"text":"Same register condition, for the owner of risk land on which risk installations, all of category O, were operated from before 29 October 1995: also before 31 January 2027 (art. 31, § 1, 2°, and § 2, 2°, c)).","evidenceIds":["e14","e15"]}],"quantities":[{"text":"The row states no volume or concentration threshold.","evidenceIds":["e1","e2"]}],"limitations":["The consolidated annex I (version from 1 April 2019) repeats this row with the same wording; the row, heading and footnotes are quoted from the archived fragment and from the consolidated annex. No end date is given for either.","UNKNOWN: the VLAREM I classification list as in force on 31 May 2015 is not archived. Its explanations, remarks and exceptions for this rubric, which footnote (4) makes applicable, were not read.","The Flemish Government designations of temporary and mobile installations were not checked for this rubric.","UNKNOWN: annex 2B to title I of VLAREM, which lists the dangerous substances, is not archived in the version of 31 May 2015. Whether a given waste water contains them cannot be decided from this record. The meaning of \"indirect discharge\" and \"industrial waste water\" at that date was not verified either.","Item 1° of the rubric does not appear in annex I. Item 3° (activities not classified elsewhere that could cause an indirect discharge) is a separate row with category A and is not recorded here.","This record gives the soil category only. It does not say that such a discharge is allowed.","Negative scenario: a discharge whose operation began after 31 May 2015 is not classified by this row but by column 8 of the current list.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. No executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-7016b71a-2f4a-42a2-af92-000000000003","evidenceIds":["e4"],"note":"Meaning of category O."},{"type":"DEPENDS_ON","target":"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650","evidenceIds":["e6","e7"],"note":"Which list applies, by start of operation."},{"type":"DEPENDS_ON","target":"lk-68560b7a-ee04-474c-8c26-c877d10d2a05","evidenceIds":["e14","e15"],"note":"Term for category O installations operated since before 29 October 1995."}]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000004

- inputSha256: `159a259d807491954fbc0aab571f14ee9f5f084502c29616622667a15e622cde`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-173acca20b88f796baccbcc9 (context), flemish-vlarebo-2007/p-9aff58caeb21fa7f9a20e3b5 (cited), flemish-vlarebo-2007/p-b2f2d146a4f31e42005d325c (context), flemish-vlarebo-2007/p-c5b42a6464c57174be2f1e1a (context), flemish-vlarebo-2007/p-3f004aeb39bfb58c61f35c55 (cited), flemish-vlarebo-2007/p-0630d709cc90f4b2dcd70c12 (context), flemish-vlarebo-2007/p-c34d266a7e5381b38b2e41d3 (context), flemish-vlarebo-2007/p-92db4e3b25536d257e3fc1bf (cited), flemish-vlarebo-2007/p-99e973e7180e48e80a4900cf (context), flemish-vlarebo-2007/p-366465094661da4f7f0ee603 (context), flemish-vlarebo-2007/p-7e9f1b78f2384d2661ac935a (cited), flemish-vlarebo-2007/p-375d342eac61bc2b67b183df (context), flemish-vlarebo-2007/p-fb88e9b70b7dcae07a2b9cdb (context), flemish-vlarebo-2007/p-0487c96fb04a101414e9eba5 (cited), flemish-vlarebo-2007/p-9581318fe12441d83273fc80 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000004","kind":"definition","title":"VLAREBO archived classification legend A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-9aff58caeb21fa7f9a20e3b5","versionId":"1540185","versionStart":"2014-10-04","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-3f004aeb39bfb58c61f35c55","versionId":"1540322","versionStart":"2014-10-04","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-92db4e3b25536d257e3fc1bf","versionId":"1540340","versionStart":"2014-10-04","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-7e9f1b78f2384d2661ac935a","versionId":"1540440","versionStart":"2016-02-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-0487c96fb04a101414e9eba5","versionId":"1540451","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."}],"actor":{"text":"Installation assigned category A in the applicable classification list.","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Orienting soil investigation is required at the specified events and periodically.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Classification A applies under the Bodemdecreet and decree.","evidenceIds":["e1","e2","e3","e4","e5"]}],"timing":[{"text":"Transfer, closure, bankruptcy and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Repeated legend consolidated across five packages; not a classification of a particular business. Current A*/B* and special cases require separate analysis."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e5"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-942e4985-7993-482d-bbd0-b412ae9d27d1

- inputSha256: `7555778b8587bc38717919dec5a46cb33d9aa2c56b442f57c4598191dd7f720f`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-09ebf02a9f42d7279c66e14b (context), flemish-soil-decree-2006/p-b456f89019a75ff3a172411b (cited), flemish-soil-decree-2006/p-743fb1bd6d5a1f144d8aee4c (context), flemish-soil-decree-2006/p-947cea77898d49958aee24c6 (context), flemish-soil-decree-2006/p-79fe547ed71c75817acf51e2 (cited), flemish-soil-decree-2006/p-60d959765e9fd812090cc1a8 (context), flemish-soil-decree-2006/p-f5d0c1bcb437888ef9852571 (context), flemish-soil-decree-2006/p-e354834b6aef262b42c395a0 (cited), flemish-soil-decree-2006/p-4b3e197738f65128461ebd22 (context), flemish-soil-decree-2006/p-ee692fe745af6021a41f48ef (cited), flemish-soil-decree-2006/p-77e160a1c0cd4549bcb8e9b6 (context), flemish-soil-decree-2006/p-fee08f0fb91634344777a0e5 (context), flemish-soil-decree-2006/p-9be3b495b3658523159c337e (cited), flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (cited), flemish-soil-decree-2006/p-0d1572ded0d328df61e44ef8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-942e4985-7993-482d-bbd0-b412ae9d27d1","kind":"deadline","title":"Soil Decree art. 22, third paragraph (current version from 20 July 2024), with arts. 153 and 154, § 1 (not in the future versions, commencement unknown): any interested party may lodge a non-suspensive appeal with the Flemish Government against OVAM's decisions under art. 22, first and second paragraphs (summons and term), by registered letter or delivery against receipt within thirty days after notification (the term's start day and its expiry computed under art. 4, § 1) and with a copy of the decision, on pain of inadmissibility","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-b456f89019a75ff3a172411b","versionId":"1510477","versionStart":"2024-07-20","versionEnd":"2999-12-31","quote":"Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in het eerste en tweede lid, beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-79fe547ed71c75817acf51e2","versionId":"1124492","versionStart":"2009-02-14","versionEnd":"2999-12-31","quote":"Behalve in de gevallen waarvoor de beroepsprocedure in artikel 146 tot en met 152 geregeld is, kan door elke belanghebbende tegen elke beslissing van de OVAM waartegen overeenkomstig dit decreet beroep openstaat, bij de Vlaamse Regering een niet-schorsend beroep worden aangetekend."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"§ 1. Het beroep wordt, op straffe van niet-ontvankelijkheid, ingediend met een aangetekende brief of afgegeven tegen ontvangstbewijs binnen een termijn van dertig dagen na de kennisgeving van de beslissing van de OVAM overeenkomstig de bepalingen van dit decreet."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"Bij het beroepschrift wordt, op straffe van onontvankelijkheid, een afschrift van de bestreden beslissing gevoegd."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"De Vlaamse Regering kan bepalen welke andere documenten, op straffe van onontvankelijkheid, bij het beroepschrift moeten worden gevoegd."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-ee692fe745af6021a41f48ef","versionId":"1548630","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"§ 1. Het administratief beroep, vermeld in artikel 153, is een vol beroep als het beroep betrekking heeft op een beslissing van de OVAM over de aanduiding van de saneringsplichtige of de vrijstelling van de saneringsplicht, met uitzondering van die onderdelen van voormelde beslissingen waarbij de OVAM als bodemsaneringsdeskundige uitspraak heeft gedaan."},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-ee692fe745af6021a41f48ef","versionId":"1548630","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"In de andere gevallen beperkt het administratief beroep, vermeld in artikel 153, zich tot een marginale toetsing waarbij de Vlaamse Regering uitspraak doet over de manifeste onredelijkheid van de bestreden beslissing van de OVAM of het betreffende onderdeel ervan."},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"§ 1. Behoudens andersluidende bepaling gaan de termijnen, vermeld in dit decreet, in :"},{"id":"e9","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"1° in geval van kennisgeving bij een ter post aangetekende brief met ontvangstbewijs, op de eerste dag die volgt op de dag waarop de brief aangeboden werd op de woonplaats, dan wel op de maatschappelijke of administratieve zetel van de geadresseerde;"},{"id":"e10","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"2° in geval van kennisgeving bij aangetekende brief of bij gewone brief, op de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst;"},{"id":"e11","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"3° in geval van afgifte tegen ontvangstbewijs, op de dag na de datum van het ontvangstbewijs."},{"id":"e12","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag."},{"id":"e13","sourceId":"flemish-soil-decree-2006","passageId":"p-a237270a7b9f6297d0ff84d7","versionId":"1329939","versionStart":"2019-04-01","quote":"§ 2. De kennisgevingen, meldingen, verzendingen en procedures in het kader van dit decreet en zijn uitvoeringsbesluiten, bepaald door de Vlaamse Regering, kunnen digitaal gebeuren of verlopen conform de regels die de Vlaamse Regering vaststelt."}],"actor":{"text":"Any interested party (alle belanghebbenden), such as the operator, user or owner OVAM summoned.","evidenceIds":["e1","e2"]},"action":{"text":"May lodge an appeal with the Flemish Government against OVAM's decisions under art. 22, first and second paragraphs, in accordance with arts. 153 to 155.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The appeal is lodged by registered letter or delivered against a receipt, with a copy of the contested decision, each on pain of inadmissibility.","evidenceIds":["e3","e4"]},{"text":"Other documents the Flemish Government prescribes must also be attached, on pain of inadmissibility (art. 154, § 1, second paragraph); whether such implementing rules exist was not read and is unknown.","evidenceIds":["e5"]},{"text":"Art. 4, § 2 allows notifications, communications and procedures under the decree and its implementing orders, as determined by the Flemish Government, to take place digitally under rules the Flemish Government sets; whether such rules provide a digital route for this appeal was not read and is unknown.","evidenceIds":["e13"]},{"text":"The appeal is non-suspensive.","evidenceIds":["e2"]},{"text":"Scope of review (art. 155, § 1): a full appeal where the decision concerns the designation of the remediation-liable person or exemption, except for parts in which OVAM ruled as soil remediation expert; otherwise a marginal review of manifest unreasonableness. Which of the two applies to a summons or a term decision under art. 22 is a reading of the text, not settled (see the limitations).","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"Art. 153 does not apply to cases for which the appeal procedure of arts. 146 to 152 is laid down.","evidenceIds":["e2"]}],"timing":[{"text":"Thirty days after notification of OVAM's decision, on pain of inadmissibility (art. 154, § 1, version from 20 August 2026).","evidenceIds":["e3"]},{"text":"Start of the term (art. 4, § 1, version from 1 April 2019, which applies to the terms in the decree unless a provision says otherwise; art. 154, § 1 sets no other start rule): where OVAM notified the decision by registered letter with acknowledgment of receipt, on the first day after the day the letter was offered at the addressee's domicile or registered or administrative seat (1°); by registered or ordinary letter, on the third working day after the day the letter was handed to the postal services, unless the addressee proves otherwise (2°); by delivery against receipt, on the day after the date of the receipt (3°); a digital notification is not covered by art. 4, § 1 and its start day is unknown.","evidenceIds":["e3","e8","e9","e10","e11"]},{"text":"End of the term (art. 4, § 1, last paragraph): it expires at midnight of its last day; if the last day is a Saturday, Sunday or legal holiday, it expires on the next working day.","evidenceIds":["e12"]}],"quantities":[{"text":"30 days, counted from the start day under art. 4, § 1 and extended to the next working day when the last day is a Saturday, Sunday or legal holiday.","evidenceIds":["e3","e8","e12"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability. The current Codex version quoted here (version 1510477) is dated from 20 July 2024 with the publisher end 2999-12-31; the future version from the Codex ToekomstigeArtikelVersies list (version 1429111) carries the publisher start 3000-01-01, with the publisher metadata condition 'DateToBeDeterminedByFlemishGovernment'. Its commencement is unknown; it is not presented as current law. The authentic Belgian Official Gazette text, the amending act behind the future version and any amendment after the archive date were not read.","Versions: art. 153 from 14 February 2009 (Codex 1124492) and art. 154, § 1 from 20 August 2026 (Codex 1548629), both with publisher end 2999-12-31; their future versions (start 3000-01-01) read only '...'. What appeal route, if any, replaces this one once the future versions take effect is unknown.","Art. 155, § 1 makes the appeal a full appeal where it concerns an OVAM decision on the designation of the remediation-liable person ('de aanduiding van de saneringsplichtige') or on exemption, except for parts in which OVAM ruled as soil remediation expert, and limits it to a marginal review of manifest unreasonableness in other cases. On its wording a summons under the first paragraph, which designates the operator, user or owner, appears to be such a designation and so a full appeal, while a term decision under the second paragraph appears to fall under the marginal review; both are readings of the text, not settled, and the scope of review is unknown. Art. 154, § 2 and art. 155, §§ 2-3 are not recorded here. The appeal against an art. 23 exemption decision (art. 23, § 4, current version 1248590, passage p-14c2349752953b82f8752a96) is not recorded here, and no other record was found to cover it.","The appeal (art. 153) is 'niet-schorsend' (non-suspensive): lodging it does not by itself suspend OVAM's decision.","Negative scenario: an appeal lodged after the thirty-day term computed under art. 4, § 1 has expired (start day per mode of notification; rollover to the next working day when the last day is a Saturday, Sunday or legal holiday) is inadmissible.","The removal of this appeal in the future version (commencement unknown) is recorded in lk-7dec08d7-a6ed-4501-b50f-67640de4adba.","LR5 improvement 2026-12-11: added the Government's power to prescribe further documents on pain of inadmissibility (art. 154, § 1, second paragraph; implementing rules unread) as a condition, and quoted art. 155, § 1 for the scope of the appeal, stated as a reading with the scope unknown.","LR5 improvement 2026-12-11: arts. 154 and 155 are archived only in their current versions from 20 August 2026 (Codex 1548629, 1548630); earlier versions are not in the archive. For a decision notified before 20 August 2026 the applicable form, term and appeal scope are unverified.","LR5 improvement 2026-12-11: the timing now applies art. 4, § 1 (version from 1 April 2019, the only archived version), quoted as evidence: the thirty days start on the day that provision sets for the mode of notification and a term ending on a Saturday, Sunday or legal holiday runs to the next working day; the negative scenario no longer counts the thirty days from the notification itself. 'Werkdag' is not defined in the passage read, and which mode OVAM uses for a given decision is a fact of the notification.","LR5 improvement 2026-12-11: added the art. 4, § 2 digital route (version from 1 April 2019, e13) as a condition, as in the sibling appeal records, so the registered-letter form is not read as the only possible route; the art. 23, § 4 note now cites its passage and states that no record covers it.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e3","e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of Art. 154, Art. 155, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f

- inputSha256: `b6b7c8f6025c7aa73179eb5b1c8f2655d5f3297d12423c9004e780ac1bde766d`
- dependencyDigests: `{"lk-17685048-6e38-4b93-b391-935ea8d267dc": "d0952976434f49cf73cd036a162c49315d4d818de63de93c4b97b9f31a2dcaf6", "lk-df50f958-d21b-4b53-8ddb-1e20a6504e10": "46b2a62593805d97e28776e0b2cc803377f136e06381e7f344cdfdc179ef9faa"}`
- passages: flemish-soil-decree-2006/p-e798684dbd816210e1a15012 (cited), flemish-soil-decree-2006/p-b51ed21f3af3d19725177c4d (cited), flemish-soil-decree-2006/p-adf8cd445b5793ef34ccfdc2 (context), flemish-soil-decree-2006/p-9c6bb15ae4cf71fe39368198 (context), flemish-soil-decree-2006/p-ae1e9889991d2ea5fa1c5623 (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-soil-decree-2006/p-e287476522d8097d5552494e (cited), flemish-soil-decree-2006/p-5c46604dca28804611dffb53 (context), flemish-vlarebo-2007/p-70b06ad5ea768b87c0b27ffc (context), flemish-vlarebo-2007/p-01db6e6f5e3b37041b7d4428 (cited), flemish-vlarebo-2007/p-94111334c6b96bccb6b2b89b (context), flemish-vlarebo-2007/p-b73e47a5baa06e2deda8505b (context), flemish-vlarebo-2007/p-268a926d5ed17ad29ad4e22e (cited), flemish-vlarebo-2007/p-5b626190e0ed247c9d1224a8 (cited), flemish-vlarebo-2007/p-a32f04c7e54d98cff270adaa (context), flemish-vlarebo-2007/p-81d62e577ed243d5f0959153 (context), flemish-vlarebo-2007/p-a65c9fa6445f9a26a5102a5f (cited), flemish-vlarebo-2007/p-4904b2337effea02cafe27ec (context), flemish-vlarebo-2007/p-92b8e6603f8519790c870847 (context), flemish-vlarebo-2007/p-d8387e0db2304f7b2e170da4 (cited), flemish-vlarebo-2007/p-76be2f9b6b5921836e87a65a (context), flemish-soil-decree-2006/p-53e6c903270f6ba36db6b2ec (context), flemish-soil-decree-2006/p-39b0036224c24fe3e46cd17d (cited), flemish-soil-decree-2006/p-430f97f28b94b954065538c2 (context), flemish-soil-decree-2006/p-11c05d700f7ac597955bb054 (context), flemish-soil-decree-2006/p-872cf3769468a34dd4deb6a1 (cited), flemish-soil-decree-2006/p-826913472e6f9978d714cb7c (context), flemish-soil-decree-2006/p-10f70e7be6b9885a127dbaf6 (context), flemish-soil-decree-2006/p-b1af062c4eecd6482b8862f9 (cited), flemish-soil-decree-2006/p-41d3e33e8faad16a3d971093 (context), flemish-soil-decree-2006/p-c384dca2577112959bf4efd0 (context), flemish-soil-decree-2006/p-1525021332a20f911ba28f64 (cited), flemish-soil-decree-2006/p-7c94da8cc001eb7a90ac2eec (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f","kind":"obligation","title":"Flemish Soil Decree art. 71, § 3 (version from 1 June 2008): the person who has to carry out aftercare (nazorg) provides financial security, when OVAM asks for it, to guarantee the duty to carry out that aftercare; VLAREBO arts. 8 to 12 set the forms, amount, duration and adjustment","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-b51ed21f3af3d19725177c4d","versionId":"1083050","versionStart":"2008-06-01","versionEnd":"2999-12-31","quote":"§ 3. De persoon die tot nazorg moet overgaan, stelt op verzoek van de OVAM financiële zekerheden tot waarborg van zijn verplichting om de nazorg uit te voeren. De Vlaamse Regering bepaalt de wijze waarop deze financiële zekerheden worden gesteld."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-ae1e9889991d2ea5fa1c5623","versionId":"1083050","versionStart":"2008-06-01","versionEnd":"2999-12-31","quote":"§ 1. De OVAM kan nazorg opleggen in het conformiteitsattest van het bodemsaneringsproject of van het beperkt bodemsaneringsproject, of in de eindverklaring."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-e798684dbd816210e1a15012","versionId":"1083050","versionStart":"2008-06-01","versionEnd":"2999-12-31","quote":"§ 2. De nazorg wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de voorwaarden, vermeld in het conformiteitsattest of de eindverklaring, en conform de standaardprocedure vastgesteld door de Vlaamse Regering op voorstel van de OVAM. Bij gebrek aan dergelijke standaardprocedure, wordt de nazorg uitgevoerd volgens een code van goede praktijk."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-e287476522d8097d5552494e","versionId":"1505113","versionStart":"2024-06-22","quote":"25° nazorg : maatregelen van bewaking, controle en zo nodig herstel om de mens of het milieu te blijven beschermen tegen de risico's van bodemverontreiniging na bodemsanering;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-01db6e6f5e3b37041b7d4428","versionId":"1520615","versionStart":"2025-01-23","quote":"Een financiële zekerheid in het kader van het Bodemdecreet kan de volgende vormen aannemen, afzonderlijk of in combinatie :\n1° een onherroepelijke garantie van de volgende kredietinstellingen :\na) een kredietinstelling die vergund is krachtens de wet van 25 april 2014 op het statuut van en het toezicht op kredietinstellingen en beursvennootschappen;\nb) een kredietinstelling die ressorteert onder een andere lidstaat van de Europese Unie en die, krachtens voormelde wet van 25 april 2014, haar werkzaamheden op het Belgische grondgebied mag uitoefenen;\n2° een onherroepelijke garantie van een verzekeringsonderneming die toegelaten is krachtens de wet van 13 maart 2016 op het statuut van en het toezicht op de verzekerings- of herverzekeringsondernemingen;\n3° een verpande rekening van een kredietinstelling, vermeld in punt 1°.\nDe OVAM kan ook een andere financiële zekerheid aanvaarden als ze van oordeel is dat die financiële zekerheid voldoende garantie geeft dat de verplichtingen bij of krachtens het Bodemdecreet kunnen worden nagekomen."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-268a926d5ed17ad29ad4e22e","versionId":"1106066","versionStart":"2008-06-01","quote":"Het bedrag van de financiële zekerheid wordt door de OVAM vastgesteld op basis van een door haar goedgekeurde raming van de kosten van de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet moet worden gesteld.\nDe OVAM kan een lager bedrag dan vermeld in het eerste lid aanvaarden op basis van elementen die de zekerheidsteller aanbrengt om te motiveren dat het risico dat de OVAM de financiële zekerheid moet aanspreken beperkt is.\nDe OVAM kan een hoger bedrag dan vermeld in het eerste lid vaststellen op basis van een inschatting van de risico's dat de gekozen techniek om de bodemverontreiniging te behandelen niet of in onvoldoende mate leidt tot het realiseren van de doelstellingen van het Bodemdecreet."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-5b626190e0ed247c9d1224a8","versionId":"1106067","versionStart":"2008-06-01","quote":"De looptijd van de financiële zekerheid moet minstens de duurtijd dekken van de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet moet worden gesteld."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-a65c9fa6445f9a26a5102a5f","versionId":"1356473","versionStart":"2019-04-01","quote":"De zekerheidsteller kan bij de OVAM een aanvraag indienen om het bedrag of de looptijd van de gestelde financiële zekerheid te verminderen. De OVAM neemt hierover een beslissing, rekening houdend met de resultaten van de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet werd gesteld en met de nog uit te voeren verplichtingen."},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-d8387e0db2304f7b2e170da4","versionId":"1277546","versionStart":"2016-02-01","quote":"Onder meer in de volgende gevallen kan de OVAM de zekerheidsteller de verplichting opleggen om de vorm, het bedrag of de looptijd van de gestelde financiële zekerheid binnen een door haar bepaalde termijn aan te passen :\n1° als de termijn voor de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet werd gesteld, niet of in onvoldoende mate wordt nageleefd;\n2° als de OVAM van oordeel is dat het voorstel tot grote wijziging of aanvulling van het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject een aanpassing van de gestelde financiële zekerheid rechtvaardigt;\n3° als de OVAM van oordeel is dat het nieuwe bodemsaneringsproject of het nieuwe beperkt bodemsaneringsproject, opgelegd krachtens artikel 64, tweede lid, van het Bodemdecreet, een aanpassing van de gestelde financiële zekerheid rechtvaardigt;\n4° als de OVAM van oordeel is dat het bodemsaneringsproject of het beperkt bodemsaneringsproject opgesteld in het kader van de versnelde overdrachtsprocedure, vermeld in artikel 115 van het Bodemdecreet, een aanpassing van de gestelde financiële zekerheid rechtvaardigt;\n5° als de OVAM op basis van het eindevaluatieonderzoek van oordeel is dat de resultaten van de bodemsaneringswerken een aanpassing van de gestelde financiële zekerheid rechtvaardigen."},{"id":"e10","sourceId":"flemish-soil-decree-2006","passageId":"p-39b0036224c24fe3e46cd17d","versionId":"1329965","versionStart":"2018-02-12","quote":"§ 3. Voor de bodemonderzoeken en bodemsaneringen die worden uitgevoerd in het kader van § 2, kan de Vlaamse Regering afwijkingen toestaan op de toepassing van artikel 38 tot en met 68 en van artikel 71."},{"id":"e11","sourceId":"flemish-soil-decree-2006","passageId":"p-872cf3769468a34dd4deb6a1","versionId":"1248664","versionStart":"2016-02-01","quote":"De bepalingen van hoofdstuk V en hoofdstuk VI zijn van overeenkomstige toepassing op de bodemsanering van waterbodems, met uitzondering van de bepalingen vastgesteld krachtens artikelen 48, 51, 58, § 2, en 66, voor zover de saneringswerken plaatsvinden binnen een strook vanaf de bovenste rand van het talud van het oppervlaktewaterlichaam tot vijf meter landinwaarts."},{"id":"e12","sourceId":"flemish-soil-decree-2006","passageId":"p-b1af062c4eecd6482b8862f9","versionId":"1548631","versionStart":"2026-08-20","quote":"De saneringsplichtige, vermeld in artikel 11, 22, 132, § 1, en artikel 157, eerste lid, stelt op verzoek van de OVAM, financiële zekerheden tot waarborg van de uitvoering van de verplichting tot beschrijvend bodemonderzoek, bodemsanering en eventuele nazorg opgelegd door of krachtens dit decreet. De OVAM kan de aanpassing van de voormelde financiële zekerheid eisen. De Vlaamse Regering stelt nadere regels vast over het bedrag en de looptijd van de financiële zekerheden, en de wijze waarop die financiële zekerheden worden gesteld en aangepast."},{"id":"e13","sourceId":"flemish-soil-decree-2006","passageId":"p-1525021332a20f911ba28f64","versionId":"1376530","versionStart":"2019-06-29","quote":"In verband met de toepassing van de bepalingen van artikelen 9 tot en met 135 en artikel 160 kan de Vlaamse Regering alle schikkingen, voorstellen tot concordaat inbegrepen, aannemen, dadingen sluiten, schuldvorderingen en zekerheden overdragen, derden in haar rechten subrogeren, van verhaal afzien, afwijkingen toestaan en overeenkomsten sluiten."}],"actor":{"text":"The person who has to carry out the aftercare (de persoon die tot nazorg moet overgaan). § 3 does not say who that is, and does not name the contractor who does the works.","evidenceIds":["e1"]},"action":{"text":"Provides financial security to guarantee the duty to carry out the aftercare.","evidenceIds":["e1"]},"conditions":[{"text":"OVAM asks for the security; § 3 creates no duty to provide it without that request.","evidenceIds":["e1"]},{"text":"There is aftercare to carry out: OVAM can impose it in the certificate of conformity of the (limited) soil remediation project or in the final declaration (§ 1).","evidenceIds":["e2"]},{"text":"Aftercare means measures of monitoring, control and, where needed, repair to keep protecting people or the environment against the risks of soil contamination after soil remediation (art. 2, 25°).","evidenceIds":["e4"]},{"text":"The aftercare itself is carried out under the direction of a soil remediation expert, on the conditions of the certificate or final declaration and the standard procedure, or a code of good practice if there is no such procedure (§ 2).","evidenceIds":["e3"]},{"text":"Forms (VLAREBO art. 8): an irrevocable guarantee of a credit institution or insurer as described there, or a pledged account at such a credit institution, alone or combined; OVAM can accept another security that it considers sufficient.","evidenceIds":["e5"]},{"text":"Amount (VLAREBO art. 9): OVAM sets it on the basis of a cost estimate that it approved; it can accept a lower amount or set a higher one on the grounds stated there.","evidenceIds":["e6"]},{"text":"Art. 71 also applies, by art. 135, to the remediation of waterbeds: chapters V and VI, and art. 71 is in chapter VI, apply correspondingly there. The exclusions in art. 135 concern provisions adopted under arts. 48, 51, 58, § 2, and 66, not art. 71.","evidenceIds":["e11"]},{"text":"Next to this rule, art. 161bis (from 20 August 2026) requires the person liable to remediate under art. 11, 22, 132, § 1, or 157, first paragraph, to provide security on request of OVAM for descriptive soil investigation, remediation and any aftercare; OVAM can demand its adjustment.","evidenceIds":["e12"]}],"exceptions":[{"text":"Art. 97, § 3: for soil investigations and remediations that a recognised soil remediation organisation carries out under art. 97, § 2, the Flemish Government can allow derogations from art. 71. Whether it did was not checked.","evidenceIds":["e10"]},{"text":"Art. 164: in connection with arts. 9 to 135 and 160 the Flemish Government may, among other things, grant derogations and conclude agreements. Whether it did so for a given case was not checked.","evidenceIds":["e13"]}],"timing":[{"text":"No term for providing the security is stated in § 3.","evidenceIds":["e1"]},{"text":"Duration (VLAREBO art. 10): the security covers at least the time needed to perform the duties for which it is given.","evidenceIds":["e7"]},{"text":"Change afterwards: the provider of the security can ask OVAM to reduce its amount or duration (VLAREBO art. 11), and art. 12 lets OVAM require an adjustment of its form, amount or duration within a term that OVAM sets, among others after the final evaluation investigation.","evidenceIds":["e8","e9"]}],"limitations":["Source: consolidated Flemish Codex text. The version of art. 71 is in force from 1 June 2008; its end date 31 December 2999 is a placeholder of the publisher, not a legal end date. The archive also holds a future version (placeholder start 1 January 3000, so its commencement is unknown) that keeps § 3 unchanged and drops only the appeal paragraph of § 1.","Art. 161bis is a separate and wider rule and had no record of its own when this record was written. How it relates to art. 71, § 3, for the same aftercare is not stated in the text (UNKNOWN).","Other articles have their own security rule that also covers aftercare: art. 104, § 2, and art. 109, § 2 (transfer of risk land), art. 115, § 4 (accelerated transfer) and art. 122, § 4 (closure of a risk installation). They are not part of this claim.","UNKNOWN: whether someone who remediates voluntarily (art. 92) is a person who has to carry out aftercare for § 3; art. 92 does not list art. 71 among the articles that it applies correspondingly.","The appeal in § 1 is against the decision of OVAM in § 1; the text of § 3 mentions no separate appeal against a request for security.","Negative scenario: a contractor who performs aftercare works for a client does not owe this security merely because it does the works.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. No executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-17685048-6e38-4b93-b391-935ea8d267dc","evidenceIds":["e6"],"note":"VLAREBO art. 9 sets the amount of the security."},{"type":"DEPENDS_ON","target":"lk-df50f958-d21b-4b53-8ddb-1e20a6504e10","evidenceIds":["e7"],"note":"VLAREBO art. 10 sets the minimum duration."}]}
```

## lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd

- inputSha256: `a1da960eee75970d3838959c5d500c20baccffee5e0023c4c81b0cd65f97505f`
- dependencyDigests: `{"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650": "664d526fa2270b980497f90751b3265486961c8ac03aa9b14901b0a4aa3f3e9d", "lk-68560b7a-ee04-474c-8c26-c877d10d2a05": "1a940b9b74f52fda0aa0eaa42ad71070b664eb13251f18f3ac6d691a04d0a642", "lk-7016b71a-2f4a-42a2-af92-000000000003": "0297ef66f4d1c06fdc514314c08b8b371335905c56107b994b4752b9ce2bfae7"}`
- passages: flemish-vlarebo-2007/p-92db4e3b25536d257e3fc1bf (context), flemish-vlarebo-2007/p-99e973e7180e48e80a4900cf (cited), flemish-vlarebo-2007/p-cf0b7b9f6252e91e27aeb1ba (context), flemish-vlarebo-2007/p-bfdf4b4ceb02273c4f8ed5d6 (context), flemish-vlarebo-2007/p-22816d4edede6200c82a2a4e (cited), flemish-vlarebo-2007/p-c81a2455c3fa037b4d5e4138 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context), flemish-soil-decree-2006/p-c384dca2577112959bf4efd0 (context), flemish-soil-decree-2006/p-1525021332a20f911ba28f64 (cited), flemish-soil-decree-2006/p-7c94da8cc001eb7a90ac2eec (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-vlarebo-2007/p-5cade6f85b76336e5eb0d9e0 (context), flemish-vlarebo-2007/p-7070783f5b21753df632941f (cited), flemish-vlarebo-2007/p-3f2d99b657b6a45f74ca1c09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd","kind":"threshold","title":"VLAREBO annex I, rubric 52.2, 2° (risk installations whose operation began before 1 June 2015, subject to the art. 21 exclusions): outside water abstraction areas and protection zones type I, II or III, indirect discharge into groundwater of industrial waste water, for the dangerous substances of VLAREM I annex 2B, is category O (exploratory soil investigation on transfer, closure and bankruptcy)","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-99e973e7180e48e80a4900cf","versionId":"1540341","versionStart":"2014-10-04","quote":"52.2. Handelingen buiten de waterwingebieden en de beschermingszones type I, II of III:\nIndirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM, met uitzondering van de uitspreiding van meststoffen en andere stoffen voor gebruik in land- en tuinbouw mits de opgelegde normen of toegelaten hoeveelheden en/of de gebruiksaanwijzingen worden nageleefd:\n2° indirecte lozing van bedrijfsafvalwater in grondwater O"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-22816d4edede6200c82a2a4e","versionId":"1356683","versionStart":"2019-04-01","quote":"52.2.\nHandelingen buiten de waterwingebieden en de beschermingszones type I, II of III:\nIndirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM, met uitzondering van de uitspreiding van meststoffen en andere stoffen voor gebruik in land- en tuinbouw mits de opgelegde normen of toegelaten hoeveelheden en/of de gebruiksaanwijzingen worden nageleefd:\n2°\nindirecte lozing van bedrijfsafvalwater in grondwater\nO"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-99e973e7180e48e80a4900cf","versionId":"1540341","versionStart":"2014-10-04","quote":"52.1 Binnen de waterwingebieden en beschermingszones\n52.1.1. Indirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM:\n2° indirecte lozing van bedrijfsafvalwater in grondwater O"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-99e973e7180e48e80a4900cf","versionId":"1540341","versionStart":"2014-10-04","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :\n1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;\n2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;\n5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e9","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;"},{"id":"e10","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e14","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e15","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e17","sourceId":"flemish-soil-decree-2006","passageId":"p-1525021332a20f911ba28f64","versionId":"1376530","versionStart":"2019-06-29","quote":"In verband met de toepassing van de bepalingen van artikelen 9 tot en met 135 en artikel 160 kan de Vlaamse Regering alle schikkingen, voorstellen tot concordaat inbegrepen, aannemen, dadingen sluiten, schuldvorderingen en zekerheden overdragen, derden in haar rechten subrogeren, van verhaal afzien, afwijkingen toestaan en overeenkomsten sluiten."},{"id":"e18","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"§ 1. Voor de overdracht van risicogrond, vermeld in artikel 29, 30 en 102 van het Bodemdecreet, moet in de volgende gevallen geen nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek is of was op de te onderzoeken grond geen risico-inrichting gevestigd;\n2° als sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek wel een risico-inrichting op de te onderzoeken grond gevestigd is of was : de voormelde ondertekening dateert van minder dan een jaar voor de overdracht van de risicogrond.\nIn de gevallen, vermeld in het eerste lid, moet in de volgende situaties toch een nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° de ruimtelijke omschrijving van de onderzochte grond of gronden stemt niet overeen met de ruimtelijke omschrijving van de grond waarop de onderzoeksplicht rust, tenzij er voldaan is aan een van de volgende voorwaarden :\na) de te onderzoeken grond ligt volledig binnen de ruimtelijke omschrijving van de onderzochte grond of gronden;\nb) de te onderzoeken grond wordt gevormd door een onderzochte grond en een grond waarop geen risico-inrichting gevestigd is of was;\n2° de bestemming van de te onderzoeken grond conform de vigerende plannen van aanleg of de ruimtelijke uitvoeringsplannen is sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek gewijzigd, waardoor een bestemmingstype met een lagere bodemsaneringsnorm van toepassing is;\n3° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek heeft er zich een schadegeval op de grond voorgedaan;\n4° voor de datum van het meest recente verslag van oriënterend bodemonderzoek was op de grond een risico-inrichting als vermeld in artikel 21, eerste lid, 3°, aanwezig, uitgenomen wanneer het voormeld oriënterend bodemonderzoek dateert van na de datum van 12 februari 2024.\nHet nieuwe oriënterend bodemonderzoek wordt uitgevoerd conform de standaardprocedure, vermeld in artikel 28, § 2, van het Bodemdecreet."}],"actor":{"text":"The operator (exploitant) of an indirect discharge of industrial waste water (bedrijfsafvalwater) into groundwater under rubric 52.2, 2°, and the transferor of risk land on which it takes or took place.","evidenceIds":["e1","e2","e11","e18"]},"action":{"text":"The activity is category O: an exploratory soil investigation is compulsory, in accordance with the Soil Decree and VLAREBO, on transfer, closure and bankruptcy.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"The discharge takes place outside the water abstraction areas (waterwingebieden) and the protection zones type I, II or III and is an indirect discharge into groundwater of the dangerous substances of annex 2B to title I of VLAREM.","evidenceIds":["e1","e2"]},{"text":"Inside those areas rubric 52.1.1, 2°, applies instead; it gives the same category O.","evidenceIds":["e3"]},{"text":"Annex I is the list of risk installations whose operation began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°; annex I heading).","evidenceIds":["e5","e6"]},{"text":"If operation began after 31 May 2015, column 8 of the classification list of DABM art. 5.2.1, § 1, applies instead of annex I (art. 21, first paragraph, 2°).","evidenceIds":["e7"]},{"text":"Legislation that a rubric refers to is the legislation in force on 31 May 2015, unless expressly stated otherwise; the rubric number is only indicative (annex I footnotes (1) and (2)).","evidenceIds":["e11","e12"]},{"text":"Risk land is land on which a risk installation is or was located (Soil Decree art. 2, 13°), so the category stays relevant for a transfer after the activity has ended.","evidenceIds":["e18"]}],"exceptions":[{"text":"The rubric excepts the spreading of fertilisers and other substances for use in agriculture and horticulture, provided that the imposed standards or permitted quantities and/or the instructions for use are observed.","evidenceIds":["e1","e2"]},{"text":"Not regarded as risk installations (VLAREBO art. 21, second paragraph): installations closed before 11 February 1946; temporary installations and activities; mobile or movable installations or activities; use of waste for a functional hard surface on top of existing soil; and installations within soil remediation works for which the certificate of conformity counts as notification or environmental permit.","evidenceIds":["e8"]},{"text":"DABM art. 5.1.1 defines the two exclusions that matter on a building site. Temporary: designated by the Flemish Government, used for at most one year if linked to a building site and at most three months otherwise, without lasting effects. Mobile or movable: designated installations that by their nature can be used at different locations.","evidenceIds":["e10","e9"]},{"text":"Explanations, remarks and exceptions in the matching rubric of VLAREM I annex 1, as in force on 31 May 2015, apply correspondingly (annex I footnote (4)).","evidenceIds":["e13"]},{"text":"Art. 164: in connection with arts. 9 to 135 and 160 the Flemish Government may, among other things, grant derogations and conclude agreements. Whether it did so for a given case was not checked.","evidenceIds":["e17"]},{"text":"On a transfer, no new exploratory investigation is needed in the two cases of VLAREBO art. 64, § 1, unless one of the four situations listed there requires one all the same.","evidenceIds":["e19"]},{"text":"An owner does not have to carry out the investigation of art. 31 if OVAM finds that the cumulative conditions of art. 31, § 3, 1° to 4°, are met.","evidenceIds":["e16"]}],"timing":[{"text":"Transfer, closure and bankruptcy are the moments for category O; the legend sets no periodic investigation for O.","evidenceIds":["e4"]},{"text":"One-off term, only for risk land without an exploratory investigation according to the land information register: if a category O installation is operated there and its operation began before 29 October 1995, the operator has the investigation carried out and reported before 31 January 2027 (art. 31, § 1, 1°, and § 2, 1°).","evidenceIds":["e14","e15"]},{"text":"Same register condition, for the owner of risk land on which risk installations, all of category O, were operated from before 29 October 1995: also before 31 January 2027 (art. 31, § 1, 2°, and § 2, 2°, c)).","evidenceIds":["e14","e15"]}],"quantities":[{"text":"The row states no volume or concentration threshold.","evidenceIds":["e1","e2"]}],"limitations":["The consolidated annex I (version from 1 April 2019) repeats this row with the same wording; the row, heading and footnotes are quoted from the archived fragment and from the consolidated annex. No end date is given for either.","UNKNOWN: the VLAREM I classification list as in force on 31 May 2015 is not archived. Its explanations, remarks and exceptions for this rubric, which footnote (4) makes applicable, were not read.","The Flemish Government designations of temporary and mobile installations were not checked for this rubric.","UNKNOWN: annex 2B to title I of VLAREM, which lists the dangerous substances, is not archived in the version of 31 May 2015. Whether a given waste water contains them cannot be decided from this record. The meaning of \"indirect discharge\" and \"industrial waste water\" at that date was not verified either.","Item 1° of the rubric does not appear in annex I. Item 3° (activities not classified elsewhere that could cause an indirect discharge) is a separate row with category A and is not recorded here.","This record gives the soil category only. It does not say that such a discharge is allowed.","Negative scenario: a discharge whose operation began after 31 May 2015 is not classified by this row but by column 8 of the current list.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. No executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-7016b71a-2f4a-42a2-af92-000000000003","evidenceIds":["e4"],"note":"Meaning of category O."},{"type":"DEPENDS_ON","target":"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650","evidenceIds":["e6","e7"],"note":"Which list applies, by start of operation."},{"type":"DEPENDS_ON","target":"lk-68560b7a-ee04-474c-8c26-c877d10d2a05","evidenceIds":["e14","e15"],"note":"Term for category O installations operated since before 29 October 1995."}]}
```

## lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432

- inputSha256: `fb8c3334804af2959ca29033e4090952144526cad0d487525ae60ff63339153c`
- dependencyDigests: `{"lk-33fd2903-a44e-4262-b76d-eb5a764e732c": "7dcf63658a0334b33dc7dee0dc541b74129a8683dfbc64e0074290db5e812c13"}`
- passages: flemish-soil-decree-2006/p-538201fd0ff013232e300e21 (cited), flemish-soil-decree-2006/p-00f315c45b74f019ecac6e33 (cited), flemish-soil-decree-2006/p-935bc585d513ad41f4d0e95d (context), flemish-soil-decree-2006/p-c548b93771d98526c76d439c (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), flemish-soil-decree-2006/p-638906df8d1b006ada7e623b (context), flemish-soil-decree-2006/p-cd3d670d7d2b5fc04d11d1c0 (cited), flemish-soil-decree-2006/p-e39af1f37324af9f3400134b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432","kind":"obligation","title":"Soil Decree art. 16, § 2 (version from 23 February 2017): if the emission that brought about the soil contamination came from an installation or activity subject to a permit or notification under title V DABM, its operator is liable for the costs and damage of § 1, instead of the person who caused the contamination","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-00f315c45b74f019ecac6e33","versionId":"1256766","versionStart":"2017-02-23","quote":"§ 2. Als de emissie waardoor de bodemverontreiniging tot stand is gebracht afkomstig is van een inrichting of activiteit die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, is de exploitant van de inrichting of activiteit, vermeld in titel V, echter aansprakelijk."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-538201fd0ff013232e300e21","versionId":"1256766","versionStart":"2017-02-23","quote":"§ 1. Wie bodemverontreiniging heeft veroorzaakt, is aansprakelijk voor de kosten die overeenkomstig dit decreet gemaakt worden voor het beschrijvend bodemonderzoek, de bodemsanering en de andere maatregelen, vermeld in hoofdstuk VI, evenals voor de schade die door deze activiteiten of maatregelen veroorzaakt wordt."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"12° emissie : elke inbreng door de mens van verontreinigingsfactoren in de atmosfeer, de bodem of het water;"},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;"},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-cd3d670d7d2b5fc04d11d1c0","versionId":"1248591","versionStart":"2015-01-01","quote":"wordt bij historische bodemverontreiniging vastgesteld overeenkomstig de aansprakelijkheidsregels die van toepassing waren voor 29 oktober 1995."}],"actor":{"text":"The operator (exploitant) of the installation or activity from which the emission came.","evidenceIds":["e1","e4"]},"action":{"text":"Is liable for the costs made in accordance with the decree for the descriptive soil investigation, the soil remediation and the other measures referred to in chapter VI, and for the damage caused by those activities or measures.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The emission that brought about the soil contamination came from that installation or activity. An emission is any introduction by people of polluting factors into the air, the soil or the water.","evidenceIds":["e1","e3"]},{"text":"The installation or activity is subject to a permit or notification under title V of the decree of 5 April 1995 (DABM). In that title the operator is the natural or legal person that operates a classified installation or for whose account it is operated.","evidenceIds":["e1","e4"]}],"exceptions":[{"text":"Historical soil contamination: liability follows the rules that applied before 29 October 1995 (art. 25, § 1; held in lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa).","evidenceIds":["e5"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 16 is quoted in Codex version 1256766 (from 23 February 2017), without an end date and without an archived future version; earlier versions are not archived. The DABM definition is quoted in the archived text from 3 November 2026. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","Cost liability is not the same as the duty to remediate: arts. 11 and 12 name the operator, user or owner of the land where the contamination arose. Art. 13 lets the person who had to remediate recover the costs from the person liable under art. 16, and art. 82 does the same for costs of measures after an incident (schadegeval). These recourse rules are not recorded here.","The text of § 2 does not itself name the object of the liability; it is read as the costs and damage named in § 1, because § 2 departs from § 1 with 'echter'. It names no fault or causation condition for the operator. Whether a defence such as force majeure or an act of a third party applies is not stated in the articles read and is unknown.","Whether a contractor working on a client's land is itself the operator of a classified installation or activity there depends on the classification list and the facts and is unknown here. If the client is the operator, § 2 points to the client; whether the contractor who actually caused the emission then remains liable under other law was not determined (art. 18 keeps other rights intact).","Joint and several liability of several liable persons (art. 17) and the cap for a mere owner or keeper (lk-24e72833-1ef7-458a-961e-2fd2b04a6753) are separate rules. For mixed contamination, art. 27 decides whether the regime for new or historical contamination applies.","LR5 improvement 2026-12-23: split from the compound record lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360, which an Opus initial review (claude-20261223-rv3c) found joined two liability rules with a different liable person and trigger; this record states § 2, the liability of the operator. Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360","evidenceIds":["e1"],"note":"Atomic successor of the compound record on art. 16, §§ 1 and 2: liability of the operator."},{"type":"EXCEPTION_TO","target":"lk-33fd2903-a44e-4262-b76d-eb5a764e732c","evidenceIds":["e1"],"note":"§ 2 departs from § 1 ('echter'): the operator, not the person who caused the contamination, is liable."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.1.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dc2eae13-080c-4203-b654-dd5ad382d744

- inputSha256: `50ca10b5fe38c58c5553af1c12dfb56d092e85c407eeab9255a6a6dca3785912`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (context), flemish-soil-decree-2006/p-0d1572ded0d328df61e44ef8 (cited), flemish-soil-decree-2006/p-78dea8af94d7194f806eee93 (context), flemish-soil-decree-2006/p-d6859018a23a37f58f2e6b49 (context), flemish-soil-decree-2006/p-274a0d517be488b80925f489 (cited), flemish-soil-decree-2006/p-a7dfa620d8ce06db27a9f853 (cited), flemish-soil-decree-2006/p-b90ecb9ce532f1fb744acb67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc2eae13-080c-4203-b654-dd5ad382d744","kind":"deadline","title":"Soil Decree art. 11, second paragraph (current version from 1 April 2018, first sentence; the future version, commencement unknown, keeps it): if the independent remediation duty of art. 9 is not carried out without delay, OVAM may point the person liable to remediate (art. 11, first paragraph) to that duty and set the term within which the descriptive soil investigation or the soil remediation is carried out","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-0d1572ded0d328df61e44ef8","versionId":"1329942","versionStart":"2018-04-01","versionEnd":"2999-12-31","quote":"Als de zelfstandige saneringsplicht, vermeld in artikel 9, niet onverwijld wordt uitgevoerd, kan de OVAM de saneringsplichtige, vermeld in het eerste lid, wijzen op zijn zelfstandige saneringsplicht en hierbij de termijn bepalen waarbinnen het beschrijvend bodemonderzoek of de bodemsanering wordt uitgevoerd."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-274a0d517be488b80925f489","versionId":"1540453","versionStart":"2026-03-23","quote":"§ 2. Als er duidelijke aanwijzingen zijn dat de bodemverontreiniging de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, wordt onverwijld een beschrijvend bodemonderzoek uitgevoerd."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-a7dfa620d8ce06db27a9f853","versionId":"1540453","versionStart":"2026-03-23","quote":"§ 3. Als het beschrijvend bodemonderzoek aantoont dat de bodemsaneringsnormen overschreden zijn, wordt onverwijld overgegaan tot bodemsanering."}],"actor":{"text":"OVAM (Openbare Vlaamse Afvalstoffenmaatschappij), with regard to the person liable to remediate (saneringsplichtige) under art. 11, first paragraph.","evidenceIds":["e1"]},"action":{"text":"May point that person to its independent remediation duty and set the term within which the descriptive soil investigation or soil remediation is carried out.","evidenceIds":["e1"]},"conditions":[{"text":"Only where the independent remediation duty referred to in art. 9 is not carried out without delay ('niet onverwijld').","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"The term is the one OVAM sets in its decision; the decree sets no number of days.","evidenceIds":["e1"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability. The current Codex version quoted here (version 1329942) is dated from 1 April 2018 with the publisher end 2999-12-31; the future version from the Codex ToekomstigeArtikelVersies list (version 1429109) carries the publisher start 3000-01-01, with the publisher metadata condition 'DateToBeDeterminedByFlemishGovernment'. Its commencement is unknown; it is not presented as current law. The authentic Belgian Official Gazette text, the amending act behind the future version and any amendment after the archive date were not read.","Version comparison: the first sentence of the second paragraph is identical in the current (1329942) and future (1429109) versions; the current version adds a second sentence on an appeal to the Flemish Government against this OVAM decision under arts. 153-155, which the future version no longer contains (recorded separately).","Related: VLAREBO art. 51 sets 90 days after receipt of OVAM's letter pointing out the duty for the reasoned position seeking exemption under art. 12 (lk-cb31ffc5-6c15-4aed-9752-5e14fdc95920, unreviewed).","Negative scenario: where OVAM sends no such letter, no OVAM-set term exists; the duty under art. 9 nevertheless remains to act without delay.","Exceptions checked in arts. 9, 11 and 12: none found that limit OVAM's power to set the term; whether the person is liable at all depends on art. 11 and the exemptions of art. 12.","Chapter headings are not in the archived Codex JSON. That arts. 9-18 govern new soil contamination (arisen after 28 October 1995, art. 2, 6°) and arts. 19-26 historical soil contamination (arisen before 29 October 1995, art. 2, 7°) is inferred from art. 10, § 1 ('bij nieuwe bodemverontreiniging') and from art. 22's reference to historical contamination under art. 19; mixed contamination is allocated to one regime under art. 27 (not quoted).","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-23","evidenceIds":["e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 9, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-efeee4bf-ced6-49d3-9e9f-38cc3d562ee4

- inputSha256: `e743160fa249130fd081b1ef67677f5df2ffcc78649eecf55de4e51a61103e93`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b9c4db29fbf26b73d8432dc2 (context), flemish-vlarem-ii-1995/p-a9cfcd2b9dbb68fb6ec57196 (cited), flemish-vlarem-ii-1995/p-6d8a44666367ee5cf66ec5cf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-efeee4bf-ced6-49d3-9e9f-38cc3d562ee4","kind":"obligation","title":"VLAREM II art. 6.8.3.1: installation, maintenance, repair and decommissioning of electrical switchgear containing fluorinated greenhouse gases, and recovery of those gases, may only be done by a technician recognised for electrical switchgear under VLAREL art. 6, 2°, g); a person enrolled in training may work under the supervision of such a technician, who bears full responsibility, for at most one year","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9cfcd2b9dbb68fb6ec57196","versionStart":"2016-09-05","quote":"De volgende werkzaamheden aan elektrische schakelinrichtingen met gefluoreerde broeikasgassen mogen alleen uitgevoerd worden door een erkende technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), van het VLAREL :\n1° installatie, onderhoud, reparatie en buitendienststelling;\n2° terugwinning van gefluoreerde broeikasgassen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9cfcd2b9dbb68fb6ec57196","versionStart":"2016-09-05","quote":"Het eerste lid is niet van toepassing op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen, vermeld in artikel 17/3, 2°, van het VLAREL, op voorwaarde dat de werkzaamheden uitgevoerd worden onder toezicht van een erkende technicus voor elektrische schakelinrichtingen en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9cfcd2b9dbb68fb6ec57196","versionStart":"2016-09-05","quote":"Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor elektrische schakelinrichtingen met gefluoreerde broeikasgassen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9cfcd2b9dbb68fb6ec57196","versionStart":"2016-09-05","quote":"Het eerste lid is tot 1 juli 2017 niet van toepassing voor de installatie, het onderhoud, de reparatie en de buitendienststelling van elektrische schakelinrichtingen met gefluoreerde broeikasgassen en voor de terugwinning van gefluoreerde broeikasgassen uit andere elektrische schakelinrichtingen dan hoogspanningsschakelaars."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9cfcd2b9dbb68fb6ec57196","versionStart":"2016-09-05","quote":"ART 6.8.3.1. (vanaf 2016-09-05)"}],"actor":{"text":"Anyone working on electrical switchgear containing fluorinated greenhouse gases (for example SF6 switchgear).","evidenceIds":["e1"]},"action":{"text":"Have installation, maintenance, repair, decommissioning and gas recovery done only by a recognised switchgear technician.","evidenceIds":["e1"]},"exceptions":[{"text":"A person enrolled in training for the certificate, working under the supervision of a recognised technician who bears full responsibility, for at most one year from enrolment.","evidenceIds":["e2"]},{"text":"Manufacturing and repair at the manufacturer's sites.","evidenceIds":["e3"]}],"timing":[{"text":"A transitional exemption for switchgear other than high-voltage switches ended on 1 July 2017 (historical).","evidenceIds":["e4"]}],"limitations":["The example of SF6 is an interpretation; the passage says only 'gefluoreerde broeikasgassen'. Regulation (EU) 2024/573 and later VLAREL changes were not checked.","Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.","Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-09-05","evidenceIds":["e5"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 6.8.3.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-9723218f4fa006bb1b43e109 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
b) Intermediair categorie 3-bedrijf A
c) Intermediair categorie 1- of categorie 2-bedrijf A
d) Verwerkingsbedrijf van categorie 3-materiaal A
e) Verwerkingsbedrijf van categorie 2-materiaal A
f) Verwerkingsbedrijf van categorie 1-materiaal A
2.2.5. Opslag en fysisch-chemische behandeling al of niet in combinatie met een mechanische behandeling, van:
a) niet gevaarlijke slibs, met een opslagcapaciteit van:
1° tot en met 1 ton O
2° meer dan 1 ton B
b) gevaarlijke slibs, met een opslagcapaciteit van:
1° tot en met 1 ton A
2° meer dan 1 ton B
c) afgewerkte olie, met een opslagcapaciteit van:
1° tot en met 1 ton A
2° meer dan 1 ton B
d) organische oplosmiddelen, met een opslagcapaciteit van:
1° tot en met 1 ton A
2° meer dan 1 ton B
e) andere niet gevaarlijke afvalstoffen, met een opslagcapaciteit van:
2° meer dan 1 ton B
```

### flemish-vlarebo-2007 p-70d53f886007e65e35b939fd (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
f) andere gevaarlijke afvalstoffen, met een opslagcapaciteit van:
2° meer dan 1 ton B
2.2.6. Opslag en reiniging van recipiënten (verpakkingen en containers) door inwendig wassen van:
a) recipiënten die stoffen hebben bevat die als afvalstoffen bij de inerte afvalstoffen zijn gerangschikt A
b) recipiënten die biologische stoffen hebben bevat die als afvalstoffen bij de niet-gevaarlijke biologische afvalstoffen zijn gerangschikt A
c) recipiënten die stoffen hebben bevat die als afvalstoffen bij de andere niet-gevaarlijke afvalstoffen zijn gerangschikt B
d) recipiënten die stoffen hebben bevat die als afvalstoffen bij de gevaarlijke afvalstoffen zijn gerangschikt B
2.2.8. Opslag en behandeling van baggerspecie afkomstig van het ruimen, verdiepen en/of verbreden van bevaarbare en onbevaarbare waterlopen behorende tot het openbaar hydrografisch net en/of van de aanleg van nieuwe waterinfrastructuur:
a) opslag in afwachting van behandeling A
b) mechanische, fysisch-chemisch en/of biologische behandeling A
2.3 Opslag en verwijdering van afvalstoffen
2.3.1. Opslag en mechanische behandeling, andere dan deze bedoeld in rubriek 2.3.7., van:
a) niet-gevaarlijke afvalstoffen A
b) gevaarlijke afvalstoffen B
2.3.2. Opslag en fysisch-chemische behandeling, al of niet in combinatie met mechanische behandeling, andere dan deze bedoeld in rubriek 2.3.7., van:
a) niet-gevaarlijke slibs A
b) gevaarlijke slibs A
c) afgewerkte olie A
d) organische oplosmiddelen B
e) andere niet-gevaarlijke afvalstoffen A
```

### flemish-vlarebo-2007 p-58b4efd727e27563f01c87bc (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
g) andere gevaarlijke afvalstoffen B
2.3.3. Opslag en biologische behandeling, andere dan deze bedoeld in rubriek 2.3.7., van :
c) andere gevaarlijke afvalstoffen B
2.3.4. Opslag en verbranding of meeverbranding, al dan niet als experiment, met of zonder energiewinning en met of zonder terugwinning van stoffen van :
2.3.4.1 Opslag en verbranding van:
b) verontreinigd behandeld houtafval A
c) afgewerkte olie A
e) niet-gevaarlijke huishoudelijke afvalstoffen A
f) niet-gevaarlijke bedrijfsafvalstoffen die vergelijkbaar zijn met huishoudelijke afvalstoffen A
h) risicohoudend medisch afval en vloeibaar en pasteus niet-risicohoudend medisch afval A
j) andere niet-gevaarlijke afvalstoffen A
k) andere gevaarlijke afvalstoffen A
l) dierlijk afval met uitzondering van krengen in dierencrematoria A
m) waterzuiveringsslib A
2.3.4.2 Opslag en medeverbranding van:
b) verontreinigd behandeld houtafval A
c) afgewerkte olie A
d) andere niet-gevaarlijke afvalstoffen A
e) andere gevaarlijke afvalstoffen A
f) dierlijk afval met uitzondering van krengen in dierencrematoria A
```

### flemish-vlarebo-2007 p-35a38358699402ccf52ef2b4 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
A
2°
meer dan 1 ton
B
e)
andere niet gevaarlijke afvalstoffen, met een opslagcapaciteit van:
2°
meer dan 1 ton
B
f)
andere gevaarlijke afvalstoffen, met een opslagcapaciteit van:
2°
meer dan 1 ton
B
2.2.6.
Opslag en reiniging van recipiënten (verpakkingen en containers) door inwendig wassen van:
a)
recipiënten die stoffen hebben bevat die als afvalstoffen bij de inerte afvalstoffen zijn gerangschikt
A
b)
```

### flemish-vlarebo-2007 p-6a6bbefe1a5dee5e9f26f2ec (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
recipiënten die biologische stoffen hebben bevat die als afvalstoffen bij de niet-gevaarlijke biologische afvalstoffen zijn gerangschikt
A
c)
recipiënten die stoffen hebben bevat die als afvalstoffen bij de andere niet-gevaarlijke afvalstoffen zijn gerangschikt
B
d)
recipiënten die stoffen hebben bevat die als afvalstoffen bij de gevaarlijke afvalstoffen zijn gerangschikt
B
2.2.8.
Opslag en behandeling van baggerspecie afkomstig van het ruimen, verdiepen en/of verbreden van bevaarbare en onbevaarbare waterlopen behorende tot het openbaar hydrografisch net en/of van de aanleg van nieuwe waterinfrastructuur:
a)
opslag in afwachting van behandeling
A
b)
mechanische, fysisch-chemisch en/of biologische behandeling
A
2.3
Opslag en verwijdering van afvalstoffen
2.3.1.
Opslag en mechanische behandeling, andere dan deze bedoeld in rubriek 2.3.7., van:
```

### flemish-vlarebo-2007 p-b8f120b80aa7e25e8b3d5f39 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
a)
niet-gevaarlijke afvalstoffen
A
b)
gevaarlijke afvalstoffen
B
2.3.2.
Opslag en fysisch-chemische behandeling, al of niet in combinatie met mechanische behandeling, andere dan deze bedoeld in rubriek 2.3.7., van:
a)
niet-gevaarlijke slibs
A
b)
gevaarlijke slibs
A
c)
afgewerkte olie
A
d)
organische oplosmiddelen
B
```

### flemish-vlarebo-2007 p-3a3cdf867b23d11a83f77919 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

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

### flemish-vlarebo-2007 p-69d966f71da0e8828495b495 (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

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

### flemish-vlarebo-2007 p-2a3db7343f2b9138aa331d20 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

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

### flemish-vlarebo-2007 p-b1f580e7776e7b703968adb6 (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
g) waterzuiveringsslib A
2.3.5. Opslag en reiniging van metalen recipiënten door uitbranden B
2.3.6. Stortplaatsen, andere dan die vermeld in rubriek 2.3.7, van:
Het rechtstreeks terugstorten op de plaats van ontginning, van materialen of stoffen in hun natuurlijke staat, voorzover ze afkomstig zijn van geologische afzettingen die tot het tertiare of het kwartaire tijdperk behoren (zand-, klei-, leem, mergel en grindafzettingen) is geen stortactiviteit0
a) Categorie 3: stortplaats voor inerte afvalstoffen
1) stortplaats voor inerte afvalstoffen A, I
2) monostortplaats voor inerte afvalstoffen A, I
b) Categorie 2: stortplaats voor niet gevaarlijke afvalstoffen
1) stortplaats voor gemengde niet-gevaarlijke huishoudelijke vaste afvalstoffen met hoog gehalte aan organisch/bioafbreekbaar en anorganisch afval B, I
2) stortplaats voor voornamelijk organisch niet-gevaarlijke afvalstoffen B, I
3) stortplaats voor anorganische niet-gevaarlijke afvalstoffen met laag organisch/bioafbreekbaar gehalte B, I
4) monostortplaats voor niet-gevaarlijke afvalstoffen, andere dan inerte afvalstoffen B, I
5) stortplaats voor niet-gevaarlijke afvalstoffen van iedere andere oorsprong die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor niet gevaarlijk afval (criteria: zie afdeling 5.2.4 van titel II van het VLAREM) B, I
6) stortplaats voor stabiele, niet-reactieve gevaarlijke afvalstoffen (bij voorbeeld verharde of verglaasde afvalstoffen) met een uitlooggedrag dat gelijkwaardig is aan dat van de onder 5° vermelde niet gevaarlijke afvalstoffen, en die voldoen aan de relevante aanvaardingscriteria (criteria: zie afdeling 5.2.4 van titel II van het VLAREM); die gevaarlijke afvalstoffen worden niet gestort in cellen die voor biologisch afbreekbare niet gevaarlijke afvalstoffen bestemd zijn B, I
c) Categorie 1: stortplaats voor gevaarlijke afvalstoffen
1) stortplaats voor gevaarlijke afvalstoffen die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor gevaarlijke afvalstoffen (criteria: zie afdeling 5.2.4 van titel II van het VLAREM) B, I
2) monostortplaats voor gevaarlijke afvalstoffen B, I
3) monostortplaatsen voor gevaarlijke afvalstoffen die bestaan uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is B, I
4) Ondergrondse opslagplaats voor gevaarlijke afvalstoffen B, I
2.3.7. Opslag, behandeling en verwijdering van baggerspecie met uitzondering van het ter plaatse uitspreiden van niet-verontreinigde ruimingsspecie
```

### flemish-vlarebo-2007 p-864ee21f1c7656767cdd93b1 (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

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

### flemish-vlarebo-2007 p-ed03268162a6e284f069ec81 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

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

### flemish-vlarebo-2007 p-3cd2049d10a34e66593de49b (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
29.5.8. Inrichting voor het uitstampen van metalen door middel van springstoffen O
29.5.9. Installaties voor de verwerking van ferrometalen door:
- warmwalsen;
- koudwalsen van vlakke platen;
- smeden met hamers;
- het aanbrengen van deklagen van gesmolten metaal;
met een productiecapaciteit van 100.000 ton per jaar of meer. B
29.5.10. Thermisch reinigen van metalen voorwerpen met het oog op onderhoud of reiniging voor gebruik in de oorspronkelijke functie door middel van pyrolyseovens, wervelbed of gelijkaardige installaties voor het verwijderen van bedekkingsmiddelen en voedingsresten, met een totaal thermisch vermogen van:
2° Overige:
a) tot en met 0,2 MW, waarbij wel een of meer van de in 29.5.10.2.1° vermelde verwijderingsactiviteiten plaatsvinden; O
b) meer dan 0,2 MW. A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-7c728a530bf1d49eef8e78a9 (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-045fe57661a60ca50b4c3485 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister volgens de voorwaarden, vermeld in artikel 136 en 137.
Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks op digitale wijze een aanvraag tot subsidiëring indienen bij de minister, volgens de voorwaarden, vermeld in artikel 138 en 139.
De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren.
```

### flemish-soil-decree-2006 p-e287476522d8097d5552494e (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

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

### flemish-soil-decree-2006 p-5c46604dca28804611dffb53 (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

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

### flemish-soil-decree-2006 p-62457d9634bc24cb84cc34b9 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
§1. De OVAM maakt informatie uit het grondeninformatieregister en informatie over zorgzaam beheer van bodems via een bodemverontreinigingsverkenner en bodemverontreinigingsfiches toegankelijk.
De informatie uit het grondeninformatieregister, vermeld in het eerste lid, heeft onder meer betrekking op de volgende elementen:
1° de ligging van gronden;
2° de bodemkwaliteit van gronden;
3° informatie over de bescherming van mens en milieu tegen de risico’s van bodemverontreiniging;
4° de onderliggende data van de informatie, vermeld in punt 2° en 3°.
```

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-5ad870ce-8a2c-4fe2-ae17-16438461e650, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-5ad870ce-8a2c-4fe2-ae17-16438461e650, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-5ad870ce-8a2c-4fe2-ae17-16438461e650, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-dabm-decree-1995 p-be03bb96565b3f776998d094 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd, lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
ART. 3.5.3. (vanaf 2026-11-03)
De Vlaamse Regering kan bepalen dat het verstrekken van gegevens, voorgeschreven door de regelgeving inzake leefmilieu, aan de Vlaamse Regering of aan rechtspersonen die van het Vlaamse Gewest afhangen, door middel van een milieujaarverslag gebeurt.
De Vlaamse Regering bepaalt de inhoud van het milieujaarverslag, alsmede de wijze waarop en de termijn waarbinnen het wordt medegedeeld. Ze bepaalt aan welke instelling of dienst het milieujaarverslag wordt medegedeeld. Zij kan aan die instelling of dienst opdragen het gehele of gedeeltelijke verslag of de gehele of gedeeltelijke inhoud ervan aan andere instellingen of diensten te bezorgen. Zij kan de verplichting tot het opstellen van een milieujaarverslag gefaseerd invoeren.
```

### flemish-dabm-decree-1995 p-a3b8677900575155d26288ba (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd, lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
ART. 5.1.1. (vanaf 2026-11-03)
In deze titel wordt verstaan onder:
1° activiteiten: de werken en handelingen, vermeld in de indelingslijst;
2° decreet van 25 april 2014: het decreet van 25 april 2014 betreffende de omgevingsvergunning;
3° emissie: de directe of indirecte uitstoot van stoffen, trillingen, warmte, licht of geluid uit puntbronnen of diffuse bronnen van inrichtingen en activiteiten in de lucht, het water of de bodem;
4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;
5° exploiteren: het installeren, in werking stellen, gebruiken of in stand houden van ingedeelde inrichtingen of het aanvangen en uitvoeren van ingedeelde activiteiten;
6° GPBV-installatie: een vaste technische eenheid waarin een of meer van de activiteiten en processen, vermeld in de indelingslijst, en aangeduid met de letter X in de vierde kolom van de indelingslijst, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende activiteiten plaatsvinden die technisch in verband staan met de voormelde activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging;
7° indelingslijst: de lijst, vastgesteld door de Vlaamse Regering bestaande uit rubrieken die een omschrijving omvatten van de inrichtingen en activiteiten die ernstige risico's of hinder voor de mens en het milieu kunnen inhouden;
8° ingedeelde inrichting of activiteit: één inrichting of activiteit en de aanhorigheden ervan op een bepaalde locatie of, in voorkomend geval, meerdere inrichtingen of activiteiten en de aanhorigheden ervan op een bepaalde locatie die voor hun exploitatie als een samenhangend technisch geheel moeten worden beschouwd. Het feit dat verschillende inrichtingen en activiteiten een verschillend eigendomsstatuut hebben belet niet dat ze door hun onderlinge technische samenhang als één ingedeelde inrichting of activiteit kunnen worden beschouwd;
9° inrichtingen: de bedrijven, werkplaatsen, opslagplaatsen, installaties, machines en toestellen, als omschreven in de indelingslijst;
10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;
11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;
12° veranderen van een ingedeelde inrichting of activiteit:
a) het wijzigen: het verplaatsen binnen de vergunde of gemelde ingedeelde inrichting of activiteit, of het aanwenden van een andere exploitatiemethode;
b) het uitbreiden: het vergroten in capaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte betrekking heeft;
c) het toevoegen: het vergroten in opslagcapaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte geen betrekking heeft;
d) het splitsen van een ingedeelde inrichting of activiteit in meerdere ingedeelde inrichtingen of activiteiten voor zover geen afbreuk wordt gedaan aan de definitie van een ingedeelde inrichting of activiteit, vermeld in punt 8°.
13° verontreiniging: de directe of indirecte inbreng door menselijke activiteiten van stoffen, trillingen, warmte, geluid of geur in lucht, water of bodem, die de gezondheid van de mens of de milieukwaliteit kunnen aantasten, schade kunnen toebrengen aan materiële goederen, of de belevingswaarde van het milieu of een ander rechtmatig milieugebruik kunnen aantasten of in de weg kunnen staan.
```

### flemish-dabm-decree-1995 p-b310363f8e6cd87ad77ae885 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd, lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
ART. 5.6.4. (vanaf 2026-11-03)
```

### flemish-vlarebo-2007 p-6bcb27c7cf08b2caff54e0ef (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-vlarebo-2007 p-403138232dbe0e5bd7f90790 (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-5a697b216c87cb46fc87513c (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
Bijlage II
```

### flemish-soil-decree-2006 p-d6f426300e5d99da503f20f1 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
...
```

### flemish-soil-decree-2006 p-5ec9643f4e6c5838931d3e99 (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:
1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;
2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.
De bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM.
```

### flemish-soil-decree-2006 p-ebd4450c8c76bf131a38bf47 (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:
1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;
2° voor de risicogronden, vermeld in paragraaf 1, 2° :
a) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;
b) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;
c) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027.
```

### flemish-soil-decree-2006 p-bb2dea57996875406ae9a152 (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:
1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;
2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;
3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;
4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°.
De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren. De OVAM onderzoekt het gemotiveerd standpunt van de ontvankelijke aanvraag en oordeelt of de eigenaar voldoet aan de vrijstellingsvoorwaarden. De OVAM stelt de eigenaar in kennis van haar beslissing binnen een termijn van negentig dagen na ontvangst van de aanvraag.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-9b269763a12d276b4dec9e91 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
§ 4. Als de eigenaar van de risicogrond vrijstelling van de bodemonderzoeksplicht heeft verkregen, gaat die vrijstelling op het moment van de overdracht van de grond van rechtswege over op de verwerver als die de risico-inrichtingen niet zelf heeft geëxploiteerd op de grond.
```

### flemish-soil-decree-2006 p-c384dca2577112959bf4efd0 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
§ 4. Voorzorgsmaatregelen worden uitgevoerd onder leiding van een bodemsaneringsdeskundige.
```

### flemish-soil-decree-2006 p-1525021332a20f911ba28f64 (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
In verband met de toepassing van de bepalingen van artikelen 9 tot en met 135 en artikel 160 kan de Vlaamse Regering alle schikkingen, voorstellen tot concordaat inbegrepen, aannemen, dadingen sluiten, schuldvorderingen en zekerheden overdragen, derden in haar rechten subrogeren, van verhaal afzien, afwijkingen toestaan en overeenkomsten sluiten.
De verbintenis tot uitvoering van een bodemonderzoek, bodemsanering en eventuele nazorg die in het kader van een overeenkomst met toepassing van het eerste lid wordt aangegaan, moet worden uitgevoerd conform de voorwaarden en de termijn van de voormelde overeenkomst.
```

### flemish-soil-decree-2006 p-7c94da8cc001eb7a90ac2eec (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
In afwijking van artikel 29 en 102 moet voor de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek, alleen in de volgende gevallen een oriënterend bodemonderzoek worden uitgevoerd:
1° in dat privatieve deel is of was een risico-inrichting gevestigd;
2° in de gemeenschappelijke delen is of was een risico-inrichting gevestigd, die uitsluitend bestemd is of was voor dat privatieve deel.
Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of desgevallend de gemandateerde.
```

### flemish-soil-decree-2006 p-efab74f12874401c32b08165 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd, lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
...
```

### flemish-soil-decree-2006 p-91b257234afbfd0f06fd8b1a (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd, lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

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

### flemish-soil-decree-2006 p-738557e9295bff3d017b7c6b (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd, lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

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

### flemish-vlarebo-2007 p-5cade6f85b76336e5eb0d9e0 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
Met behoud van de toepassing van artikel 76 van de Vlaamse Codex Overheidsfinanciën van 29 maart 2019, kan de OVAM in de volgende gevallen de uitbetaalde cofinanciering geheel of gedeeltelijk terugvorderen:
1° bij vaststelling dat de cofinanciering uitbetaald is op basis van onjuiste of onvolledige gegevens, opgenomen in de aanvraag tot cofinanciering;
2° bij vaststelling dat de bepalingen, vastgesteld bij of krachtens het Bodemdecreet, niet zijn nageleefd bij de uitvoering van het beschrijvend bodemonderzoek.
In geval van terugvordering wordt de Europese referentievoet voor terugvordering van onrechtmatig verleende staatssteun toegepast.
```

### flemish-vlarebo-2007 p-7070783f5b21753df632941f (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
§ 1. Voor de overdracht van risicogrond, vermeld in artikel 29, 30 en 102 van het Bodemdecreet, moet in de volgende gevallen geen nieuw oriënterend bodemonderzoek worden uitgevoerd :
1° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek is of was op de te onderzoeken grond geen risico-inrichting gevestigd;
2° als sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek wel een risico-inrichting op de te onderzoeken grond gevestigd is of was : de voormelde ondertekening dateert van minder dan een jaar voor de overdracht van de risicogrond.
In de gevallen, vermeld in het eerste lid, moet in de volgende situaties toch een nieuw oriënterend bodemonderzoek worden uitgevoerd :
1° de ruimtelijke omschrijving van de onderzochte grond of gronden stemt niet overeen met de ruimtelijke omschrijving van de grond waarop de onderzoeksplicht rust, tenzij er voldaan is aan een van de volgende voorwaarden :
a) de te onderzoeken grond ligt volledig binnen de ruimtelijke omschrijving van de onderzochte grond of gronden;
b) de te onderzoeken grond wordt gevormd door een onderzochte grond en een grond waarop geen risico-inrichting gevestigd is of was;
2° de bestemming van de te onderzoeken grond conform de vigerende plannen van aanleg of de ruimtelijke uitvoeringsplannen is sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek gewijzigd, waardoor een bestemmingstype met een lagere bodemsaneringsnorm van toepassing is;
3° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek heeft er zich een schadegeval op de grond voorgedaan;
4° voor de datum van het meest recente verslag van oriënterend bodemonderzoek was op de grond een risico-inrichting als vermeld in artikel 21, eerste lid, 3°, aanwezig, uitgenomen wanneer het voormeld oriënterend bodemonderzoek dateert van na de datum van 12 februari 2024.
Het nieuwe oriënterend bodemonderzoek wordt uitgevoerd conform de standaardprocedure, vermeld in artikel 28, § 2, van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-3f2d99b657b6a45f74ca1c09 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
§ 2. ...
```

### flemish-vlarebo-2007 p-92db4e3b25536d257e3fc1bf (cited by lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-7016b71a-2f4a-42a2-af92-000000000004, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 50. ZOUT (strooizout)
50. Opslagplaatsen van strooizout, met uitzondering van deze bedoeld onder rubriek 48, van meer dan 20 ton A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-99e973e7180e48e80a4900cf (cited by lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-7016b71a-2f4a-42a2-af92-000000000004, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 52. LOZINGEN IN GRONDWATER
52.1 Binnen de waterwingebieden en beschermingszones
52.1.1. Indirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM:
2° indirecte lozing van bedrijfsafvalwater in grondwater O
3° niet-elders ingedeelde handeling waarbij de voormelde gevaarlijke stoffen worden gebruikt, uitgestrooid of verwijderd of met het oog op de verwijdering ervan worden gestort en die een indirecte lozing tot gevolg zou kunnen hebben A
52.1.2. Binnen de beschermingszones type III: niet-elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II A
52.2. Handelingen buiten de waterwingebieden en de beschermingszones type I, II of III:
Indirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM, met uitzondering van de uitspreiding van meststoffen en andere stoffen voor gebruik in land- en tuinbouw mits de opgelegde normen of toegelaten hoeveelheden en/of de gebruiksaanwijzingen worden nageleefd:
2° indirecte lozing van bedrijfsafvalwater in grondwater O
3° niet-elders ingedeelde handeling waarbij de voormelde gevaarlijke stoffen worden gebruikt, uitgestrooid of verwijderd of met het oog op de verwijdering ervan worden gestort en die een indirecte lozing tot gevolg zou kunnen hebben A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-cf0b7b9f6252e91e27aeb1ba (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 57. VLIEGVELDEN
57.1. Terreinen voor vliegvelden met een start- en landingsbaan:
Voor de toepassing van deze rubriek wordt onder vliegvelden verstaan de vliegvelden die beantwoorden aan de definitie van het Verdrag van Chicago van 1944 tot oprichting van de Internationale burgerlucht-vaartorganisatie (bijlage 14 begrip “aerodrome”)
1° minder dan 800 meter A
2° ten minste 800 meter A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-bfdf4b4ceb02273c4f8ed5d6 (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
Rubriek48. ZEEHAVENGEBIEDEN EN HAVENS
48.1.
Doorvoeropslagplaatsen gelegen in zeehavengebieden, met uitsluiting van de doorvoeropslagplaatsen op de voorkaaien die uitsluitend worden benut voor kortstondige opslag in afwachting van de verscheping of van de uiteindelijke bestemming na lossing:
48.1.1.
IMDG (International Maritime Dangerous Goods Code)-goederen
1°
Opslagplaatsen voor IMDG-goederen, waaronder gevaarlijke stoffen als bedoeld in bijlage 6 (delen I en II) bij titel I van het VLAREM, in minimale hoeveelheden:
a)
zoals vermeld in kolom 2 van deze bijlage 6 (opslagplaatsen waarop artikel 7, § 1 van titel I van het VLAREM van toepassing is)
A
b)
zoals vermeld in kolom 3 van deze bijlage 6 (VR-plichtige opslagplaats overeenkomstig artikel 7, § 3 van titel I van het VLAREM)
A
2°
Overige opslagplaatsen voor IMDG-goederen
A
Rubriek50. ZOUT (strooizout)
50.
Opslagplaatsen van strooizout, met uitzondering van deze bedoeld onder rubriek 48, van meer dan 20 ton
A
```

### flemish-vlarebo-2007 p-22816d4edede6200c82a2a4e (cited by lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
Rubriek52. LOZINGEN IN GRONDWATER
52.1
Binnen de waterwingebieden en beschermingszones
52.1.1.
Indirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM:
2°
indirecte lozing van bedrijfsafvalwater in grondwater
O
3°
niet-elders ingedeelde handeling waarbij de voormelde gevaarlijke stoffen worden gebruikt, uitgestrooid of verwijderd of met het oog op de verwijdering ervan worden gestort en die een indirecte lozing tot gevolg zou kunnen hebben
A
52.1.2.
Binnen de beschermingszones type III: niet-elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II
A
52.2.
Handelingen buiten de waterwingebieden en de beschermingszones type I, II of III:
Indirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM, met uitzondering van de uitspreiding van meststoffen en andere stoffen voor gebruik in land- en tuinbouw mits de opgelegde normen of toegelaten hoeveelheden en/of de gebruiksaanwijzingen worden nageleefd:
2°
indirecte lozing van bedrijfsafvalwater in grondwater
O
```

### flemish-vlarebo-2007 p-c81a2455c3fa037b4d5e4138 (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
3°
niet-elders ingedeelde handeling waarbij de voormelde gevaarlijke stoffen worden gebruikt, uitgestrooid of verwijderd of met het oog op de verwijdering ervan worden gestort en die een indirecte lozing tot gevolg zou kunnen hebben
A
Rubriek57. VLIEGVELDEN
57.1.
Terreinen voor vliegvelden met een start- en landingsbaan:
Voor de toepassing van deze rubriek wordt onder vliegvelden verstaan de vliegvelden die beantwoorden aan de definitie van het Verdrag van Chicago van 1944 tot oprichting van de Internationale burgerlucht-vaartorganisatie (bijlage 14 begrip “aerodrome”)
1°
minder dan 800 meter
A
2°
ten minste 800 meter
A
Rubriek59. ACTIVITEITEN DIE GEBRUIKMAKEN VAN ORGANISCHE OPLOSMIDDELEN
59.1
Drukken
59.1.1
Installaties voor heatsetrotatie-offset: een rotatiedrukactiviteit waarbij gebruik wordt gemaakt van een beelddrager waarop de drukkende delen en de niet-drukkende delen in hetzelfde vlak liggen, waarbij rotatie inhoudt dat het te bedrukken materiaal niet als aparte vellen maar van een rol in de machine wordt gevoerd. Het niet-drukkende deel wordt zo behandeld dat het water aantrekt en derhalve de inkt afstoot. Het drukkende deel wordt zo behandeld dat het inkt opneemt en overbrengt op het te bedrukken oppervlak. De verdamping vindt plaats in een oven, waar het bedrukte materiaal met warme lucht wordt verwarmd.
1°
met een jaarlijks oplosmiddelverbruik van 15 ton tot en met 25 ton
```

### flemish-vlarebo-2007 p-173acca20b88f796baccbcc9 (context by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
Van de ontvangsten van de bronretributie voor het bodemattest wordt 25 % toegewezen aan het Bodembeschermingsfonds, vermeld in artikel 17 van het decreet van 19 december 2003 houdende bepalingen tot begeleiding van de begroting 2004.
```

### flemish-vlarebo-2007 p-9aff58caeb21fa7f9a20e3b5 (cited by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 1. AARDOLIE OF AARDOLIEPRODUCTEN
1.1. Niet in rubriek 20.1.2. begrepen inrichtingen voor de raffinage, voor de distillatie, het kraken, het vergassen of enige andere wijze van verwerking van aardolie of aardolieproducten (Voor het raffineren van ruwe aardolie: zie rubriek 20.1.2.) B
1.2. Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg A
1.3. Commerciële winning van aardolie wanneer de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt B
1.4. Installaties voor de opslag van aardolie, petrochemische of chemische producten met een opslagcapaciteit van 100.000 ton of meer B
1.5. Winning van andere dan in 1.3 genoemde vloeibare koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-b2f2d146a4f31e42005d325c (context by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 3. AFVALWATER EN KOELWATER
3.6. Afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijhorende slibproductie:
3. voor de behandeling van bedrijfsafvalwater dat al of niet één of meer van de in bijlage 2C bij titel I van het VLAREM bedoelde gevaarlijke stoffen bevat in concentraties hoger dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van titel II van het Vlarem, met uitzondering van de in rubriek 3.6.5 ingedeelde inrichtingen, met een effluent:
2° van meer dan 5 m3/h tot en met 50 m3/h A
3° van meer dan 50 m3/h B
4. voor de behandeling van afvalwater aangevoerd via openbare riolen en/of collectoren met een zuiveringscapaciteit :
3° met een capaciteit van 500 tot 100.000 inwonerequivalenten O
4° met een capaciteit van 100.000 inwonerequivalenten of meer A
6. onafhankelijk geëxploiteerde installaties voor de behandeling van industrieel afvalwater ten dienste van een of meer activiteiten, aangeduid met een “R” in de zevende kolom van deze lijst, met een capaciteit van 10.000 m3 per dag of meer A
7. Een zelfstandige geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer activiteiten, aangeduid met een “X” in de vierde kolom van de indelingslijst van Vlarem I, bijlage I dd 20/09/2013 A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-c5b42a6464c57174be2f1e1a (context by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 24. LABORATORIA (al dan niet geïntegreerd in een elders ingedeelde inrichting)
24.1. Laboratoria die enige biologische of scheikundige, minerale of organische bedrijvigheid uitoefenen met het oog op opzoekingen, proeven, analyses, toepassing of ontwikkeling van producten, kwaliteitscontrole op producten, of met een didactisch doel, die door hun afvalwater een hoeveelheid gevaarlijke stoffen lozen per maand en per stof die opgenomen is in lijst I van bijlage 2C:
2° meer dan 1 kg O
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-3f004aeb39bfb58c61f35c55 (cited by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 26. LIJMEN EN NIET VOOR CONSUMPTIE BESTEMDE GELATINE
26.1. Inrichtingen voor het bereiden van lijmen met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
26.2. Opslagplaatsen voor lijmen en niet voor consumptie bestemde gelatine, met uitzondering van deze bedoeld onder rubriek 48, van meer dan 10 ton A
26.3. Inrichtingen voor de productie van gelatine en osseïne met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
```

### flemish-vlarebo-2007 p-0630d709cc90f4b2dcd70c12 (context by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-c34d266a7e5381b38b2e41d3 (context by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 48. ZEEHAVENGEBIEDEN EN HAVENS
48.1. Doorvoeropslagplaatsen gelegen in zeehavengebieden, met uitsluiting van de doorvoeropslagplaatsen op de voorkaaien die uitsluitend worden benut voor kortstondige opslag in afwachting van de verscheping of van de uiteindelijke bestemming na lossing:
48.1.1. IMDG (International Maritime Dangerous Goods Code)-goederen
1° Opslagplaatsen voor IMDG-goederen, waaronder gevaarlijke stoffen als bedoeld in bijlage 6 (delen I en II) bij titel I van het VLAREM, in minimale hoeveelheden:
a) zoals vermeld in kolom 2 van deze bijlage 6 (opslagplaatsen waarop artikel 7, § 1 van titel I van het VLAREM van toepassing is) A
b) zoals vermeld in kolom 3 van deze bijlage 6 (VR-plichtige opslagplaats overeenkomstig artikel 7, § 3 van titel I van het VLAREM) A
2° Overige opslagplaatsen voor IMDG-goederen A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-366465094661da4f7f0ee603 (context by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
7.14. De productie van roet waarbij organische stoffen zoals olie, teer en kraak- en destillatieresiduen worden verkoold, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-7e9f1b78f2384d2661ac935a (cited by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 16. GASSEN
16.1. De productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
b) Overige (dan gasrafinaderijen), met een productiecapaciteit van:
3° meer dan 100 Nm³/h B, I
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-375d342eac61bc2b67b183df (context by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 20. INDUSTRIËLE INRICHTINGEN DIE BEHOREN TOT BIJZONDERE CATEGORIEËN
20.1. Energie-industrie (zie ook rubriek 6)
20.1.1. De productie van cokes B, I
20.1.2. Het raffineren van ruwe aardolie
(Zie ook rubriek 1.1.) B
20.1.3. Het vergassen of vloeibaar maken van:
a) steenkool B, I
b) andere brandstoffen in installaties met een totaal nominaal thermisch ingangsvermogen van 20 MW of meer B, I
20.1.4. Installaties voor het produceren van vaste brandstoffen:
20.1.4.1 industrieel briketteren van steenkool en bruinkool met een jaarcapaciteit van:
1° 1.000 ton tot en met 10.000 ton A
2° meer dan 10.000 ton B
20.1.4.2 steenkoolwalserijen met een capaciteit van 1 ton per uur of meer; B
20.1.4.3 installaties voor de fabricage van steenkoolproducten en vaste rookvrije brandstof. B
20.2. Productie en omzetting van metalen
```

### flemish-vlarebo-2007 p-fb88e9b70b7dcae07a2b9cdb (context by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
61.2 Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan een toepassing overeenkomstig het VLAREBO
2° met een capaciteit van meer dan 10.000 m3 O
```

### flemish-vlarebo-2007 p-0487c96fb04a101414e9eba5 (cited by lk-7016b71a-2f4a-42a2-af92-000000000004)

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

### flemish-vlarebo-2007 p-9581318fe12441d83273fc80 (context by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
2° overige walserijen B
29.2.2. Staaldraadtrekkerijen B
29.3. Non-ferrometalen:
29.3.1. Walserijen of trekkerijen met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
29.4. Metaalgieterijen en metaalpoeders:
29.4.1. Gieterijen
Met gebruik van smeltkroezen, met een totaal inhoudsvermogen van:
a) 1 dm3 tot en met 1 m3 A
b) meer dan 1 m3 B
29.4.2. Metaalpoeders (inrichtingen voor het vervaardigen van) B, I
29.4.3. Inrichtingen voor het vervaardigen van metaaloxiden B, I
29.5. Metalen of voorwerpen uit metaal (bewerking of behandeling van)
29.5.2. Smederijen, andere dan deze bedoeld in rubriek 29.5.1, en inrichtingen voor het mechanisch behandelen van metalen en het vervaardigen van voorwerpen uit metaal met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
```

### flemish-soil-decree-2006 p-09ebf02a9f42d7279c66e14b (context by lk-942e4985-7993-482d-bbd0-b412ae9d27d1)

```text
...
```

### flemish-soil-decree-2006 p-b456f89019a75ff3a172411b (cited by lk-942e4985-7993-482d-bbd0-b412ae9d27d1)

```text
Als de OVAM van oordeel is dat een historische bodemverontreiniging als vermeld in artikel 19, aan een beschrijvend bodemonderzoek of prioritair aan bodemsanering moet worden onderworpen, maant de OVAM de volgende persoon aan tot uitvoering ervan:
1° als op de grond waar de bodemverontreiniging tot stand is gekomen, een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de exploitant vermeld in titel V;
2° bij gebrek aan een exploitant, of als de exploitant vrijgesteld is van de verplichting met toepassing van artikel 23, § 1: de gebruiker van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant vrijgesteld is van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de gebruiker op dat deel van de bodemverontreiniging;
3° bij gebrek aan een exploitant en gebruiker, of als de exploitant en gebruiker vrijgesteld zijn van de verplichting met toepassing van artikel 23, § 1: de eigenaar van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant en de gebruiker vrijgesteld zijn van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de eigenaar op dat deel van de bodemverontreiniging.
De OVAM kan de termijn bepalen waarin het beschrijvend bodemonderzoek wordt uitgevoerd en het bodemsaneringsproject wordt opgesteld, en waarin het verslag van het beschrijvend bodemonderzoek en het bodemsaneringsproject aan haar wordt bezorgd.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in het eerste en tweede lid, beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
In afwijking van het eerste lid rust de verplichting tot bodemsanering van rechtswege op de persoon die door de OVAM is aangemaand om een beschrijvend bodemonderzoek uit te voeren als dat bodemonderzoek een ernstige historische bodemverontreiniging tot stand gekomen op de betreffende grond aantoont, met behoud van de toepassing van de vrijstellingsregeling, vermeld in artikel 23. Als de aangemaande persoon conform artikel 23 na het beschrijvend bodemonderzoek vrijstelling van de verplichting tot bodemsanering verkrijgt die van rechtswege op hem rust, herneemt de OVAM haar bevoegdheid, vermeld in het eerste en tweede lid. Dat is ook het geval als de aangemaande persoon voor een deel van de verontreiniging een vrijstelling verkrijgt.
```

### flemish-soil-decree-2006 p-743fb1bd6d5a1f144d8aee4c (context by lk-942e4985-7993-482d-bbd0-b412ae9d27d1)

```text
§1. In het kader van de samenvoeging van gemeenten, ter uitvoering van deel 2, titel 8, van het decreet van 22 december 2017 over het lokaal bestuur, kunnen risicogronden overgedragen worden zonder dat voorafgaandelijk aan de verplichtingen, vermeld in artikel 102 tot en met 115, moet worden voldaan.
De nieuwe gemeente voert de volgende verplichtingen uit na de samenvoeging van de gemeenten:
1° de uitvoering van een oriënterend bodemonderzoek op de overgedragen risicogronden en de indiening van het verslag ervan bij de OVAM. Het oriënterend bodemonderzoek wordt uitgevoerd en het verslag ervan wordt bij de OVAM ingediend binnen drie jaar na de datum van de samenvoeging van de gemeenten;
2° als conform artikel 104, §1, of artikel 109, §1, een beschrijvend bodemonderzoek noodzakelijk is: de uitvoering van het beschrijvend bodemonderzoek en de indiening van het verslag ervan bij de OVAM binnen de termijn die de OVAM bepaalt;
3° als conform artikel 104, §2, of artikel 109, §2, bodemsanering noodzakelijk is: de uitvoering van de bodemsanering binnen de termijn die de OVAM bepaalt.
Binnen één jaar na de samenvoeging van de gemeenten maakt de nieuwe gemeente een inventaris op van al haar risicogronden die vallen onder de respectieve verplichtingen, vermeld in het tweede lid, en bezorgt ze de inventaris aan de OVAM.
```

### flemish-soil-decree-2006 p-947cea77898d49958aee24c6 (context by lk-942e4985-7993-482d-bbd0-b412ae9d27d1)

```text
Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in artikelen 126 en 127, beroep indienen bij de Vlaamse Regering overeenkomstig artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-79fe547ed71c75817acf51e2 (cited by lk-942e4985-7993-482d-bbd0-b412ae9d27d1)

```text
Behalve in de gevallen waarvoor de beroepsprocedure in artikel 146 tot en met 152 geregeld is, kan door elke belanghebbende tegen elke beslissing van de OVAM waartegen overeenkomstig dit decreet beroep openstaat, bij de Vlaamse Regering een niet-schorsend beroep worden aangetekend.
```

### flemish-soil-decree-2006 p-60d959765e9fd812090cc1a8 (context by lk-942e4985-7993-482d-bbd0-b412ae9d27d1)

```text
Bodemsaneringswerken worden uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de voorwaarden en de termijn vermeld in het conformiteitsattest en de standaardprocedure, vastgesteld door de Vlaamse Regering op voorstel van de OVAM. Bij gebrek aan dergelijke standaardprocedure worden de bodemsaneringswerken uitgevoerd volgens een code van goede praktijk.
```

### flemish-soil-decree-2006 p-f5d0c1bcb437888ef9852571 (context by lk-942e4985-7993-482d-bbd0-b412ae9d27d1)

```text
§ 4. De uitspraak wordt op de wijze, vastgesteld krachtens artikel 51, bekendgemaakt.
```

### flemish-soil-decree-2006 p-e354834b6aef262b42c395a0 (cited by lk-942e4985-7993-482d-bbd0-b412ae9d27d1)

```text
§ 1. Het beroep wordt, op straffe van niet-ontvankelijkheid, ingediend met een aangetekende brief of afgegeven tegen ontvangstbewijs binnen een termijn van dertig dagen na de kennisgeving van de beslissing van de OVAM overeenkomstig de bepalingen van dit decreet.
Bij het beroepschrift wordt, op straffe van onontvankelijkheid, een afschrift van de bestreden beslissing gevoegd. De Vlaamse Regering kan bepalen welke andere documenten, op straffe van onontvankelijkheid, bij het beroepschrift moeten worden gevoegd.
```

### flemish-soil-decree-2006 p-4b3e197738f65128461ebd22 (context by lk-942e4985-7993-482d-bbd0-b412ae9d27d1)

```text
§ 2. Binnen een termijn van veertien dagen na ontvangst van het beroep wordt de indiener van het beroep door de Vlaamse Regering of de daartoe gemachtigde ambtenaar in kennis gesteld over de ontvankelijkheid van het beroep.
```

### flemish-soil-decree-2006 p-ee692fe745af6021a41f48ef (cited by lk-942e4985-7993-482d-bbd0-b412ae9d27d1)

```text
§ 1. Het administratief beroep, vermeld in artikel 153, is een vol beroep als het beroep betrekking heeft op een beslissing van de OVAM over de aanduiding van de saneringsplichtige of de vrijstelling van de saneringsplicht, met uitzondering van die onderdelen van voormelde beslissingen waarbij de OVAM als bodemsaneringsdeskundige uitspraak heeft gedaan.
In de andere gevallen beperkt het administratief beroep, vermeld in artikel 153, zich tot een marginale toetsing waarbij de Vlaamse Regering uitspraak doet over de manifeste onredelijkheid van de bestreden beslissing van de OVAM of het betreffende onderdeel ervan.
```

### flemish-soil-decree-2006 p-77e160a1c0cd4549bcb8e9b6 (context by lk-942e4985-7993-482d-bbd0-b412ae9d27d1)

```text
§ 2. Binnen een termijn van negentig dagen na de verzendingsdatum van de kennisgeving van het ontvankelijk beroep doet de Vlaamse Regering uitspraak over het beroep. De beslissing wordt binnen tien dagen na de datum ervan ter kennis gebracht van alle personen en overheidsorganen die in kennis werden gesteld van het ontvankelijke beroep.
```

### flemish-soil-decree-2006 p-fee08f0fb91634344777a0e5 (context by lk-942e4985-7993-482d-bbd0-b412ae9d27d1)

```text
§ 6. Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in § 4 en § 5, beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikelen 153 tot en met 155.
```

### flemish-soil-decree-2006 p-9be3b495b3658523159c337e (cited by lk-942e4985-7993-482d-bbd0-b412ae9d27d1)

```text
§ 1. Behoudens andersluidende bepaling gaan de termijnen, vermeld in dit decreet, in :
1° in geval van kennisgeving bij een ter post aangetekende brief met ontvangstbewijs, op de eerste dag die volgt op de dag waarop de brief aangeboden werd op de woonplaats, dan wel op de maatschappelijke of administratieve zetel van de geadresseerde;
2° in geval van kennisgeving bij aangetekende brief of bij gewone brief, op de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst;
3° in geval van afgifte tegen ontvangstbewijs, op de dag na de datum van het ontvangstbewijs.
De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag.
```

### flemish-soil-decree-2006 p-a237270a7b9f6297d0ff84d7 (cited by lk-942e4985-7993-482d-bbd0-b412ae9d27d1, lk-dc2eae13-080c-4203-b654-dd5ad382d744)

```text
§ 2. De kennisgevingen, meldingen, verzendingen en procedures in het kader van dit decreet en zijn uitvoeringsbesluiten, bepaald door de Vlaamse Regering, kunnen digitaal gebeuren of verlopen conform de regels die de Vlaamse Regering vaststelt.
```

### flemish-soil-decree-2006 p-0d1572ded0d328df61e44ef8 (cited by lk-942e4985-7993-482d-bbd0-b412ae9d27d1, lk-dc2eae13-080c-4203-b654-dd5ad382d744)

```text
De verplichting om in de gevallen, vermeld in artikel 9, met betrekking tot de verontreinigde gronden een beschrijvend bodemonderzoek en bodemsanering uit te voeren, rust op de volgende personen :
1° als op de grond waar de bodemverontreiniging tot stand is gekomen, een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de exploitant, vermeld in titel V;
2° bij gebrek aan een exploitant, of als de exploitant werd vrijgesteld van de verplichting op grond van artikel 12, § 1 : de gebruiker van de grond waar de bodemverontreiniging tot stand kwam. Als de exploitant vrijgesteld is van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de gebruiker op dat deel van de bodemverontreiniging;
3° bij gebrek aan een exploitant en gebruiker, of als de exploitant en gebruiker werden vrijgesteld van de verplichting op grond van artikel 12, § 1 : de eigenaar van de grond waar de bodemverontreiniging tot stand kwam. Als de exploitant en de gebruiker vrijgesteld zijn van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de eigenaar op dat deel van de bodemverontreiniging.
Als de zelfstandige saneringsplicht, vermeld in artikel 9, niet onverwijld wordt uitgevoerd, kan de OVAM de saneringsplichtige, vermeld in het eerste lid, wijzen op zijn zelfstandige saneringsplicht en hierbij de termijn bepalen waarbinnen het beschrijvend bodemonderzoek of de bodemsanering wordt uitgevoerd. Alle belanghebbenden kunnen tegen deze beslissing van de OVAM een beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-e798684dbd816210e1a15012 (cited by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
§ 2. De nazorg wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de voorwaarden, vermeld in het conformiteitsattest of de eindverklaring, en conform de standaardprocedure vastgesteld door de Vlaamse Regering op voorstel van de OVAM. Bij gebrek aan dergelijke standaardprocedure, wordt de nazorg uitgevoerd volgens een code van goede praktijk.
```

### flemish-soil-decree-2006 p-b51ed21f3af3d19725177c4d (cited by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
§ 3. De persoon die tot nazorg moet overgaan, stelt op verzoek van de OVAM financiële zekerheden tot waarborg van zijn verplichting om de nazorg uit te voeren. De Vlaamse Regering bepaalt de wijze waarop deze financiële zekerheden worden gesteld.
```

### flemish-soil-decree-2006 p-adf8cd445b5793ef34ccfdc2 (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
§ 1. Als de OVAM van oordeel is dat bodemverontreiniging het gebruik van verontreinigde gronden beperkt of verhindert, kan ze gebruiksbeperkingen opleggen.
Alle belanghebbenden kunnen tegen deze beslissing van de OVAM een beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-9c6bb15ae4cf71fe39368198 (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
De Vlaamse Regering stelt nadere regelen vast betreffende de kennisgeving van de uitvoering van de bodemsaneringswerken en de uitvoering van een plaatsbeschrijving voor de aanvang van de bodemsaneringswerken.
```

### flemish-soil-decree-2006 p-ae1e9889991d2ea5fa1c5623 (cited by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
§ 1. De OVAM kan nazorg opleggen in het conformiteitsattest van het bodemsaneringsproject of van het beperkt bodemsaneringsproject, of in de eindverklaring.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM een beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-vlarebo-2007 p-70b06ad5ea768b87c0b27ffc (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
De volgende opstallen worden voor de toepassing van het Bodemdecreet niet beschouwd als grond in de zin van artikel 2, 9°, van het Bodemdecreet op voorwaarde dat in het opstal zelf geen risico-inrichting gevestigd is of was:
1° scheidingsmuren en omheiningen;
2° reclameborden en -zuilen;
3° straatmeubilair en abri's;
4° antennes en masten;
5° hoogspanningsmasten, tellers, laagspanningskasten;
6° installaties voor het opwekken van water-, wind- en zonne-energie;
7° regenwater- en drinkwaterleidingnetwerk en gasdistributie- en elektriciteitsnetwerk;
8° datacommunicatie-, computer- en televisiekabelnetwerk;
9° rails van trein, tram en metro;
10° elektrische laadpalen, warmtenetwerken en stoomnetwerken en hun aanhorigheden.
De opstallen, vermeld in het eerste lid, worden voor de toepassing van het Bodemdecreet opnieuw als grond gekwalificeerd als door emissie vanuit het opstal bodemverontreiniging tot stand komt.
```

### flemish-vlarebo-2007 p-01db6e6f5e3b37041b7d4428 (cited by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
Een financiële zekerheid in het kader van het Bodemdecreet kan de volgende vormen aannemen, afzonderlijk of in combinatie :
1° een onherroepelijke garantie van de volgende kredietinstellingen :
a) een kredietinstelling die vergund is krachtens de wet van 25 april 2014 op het statuut van en het toezicht op kredietinstellingen en beursvennootschappen;
b) een kredietinstelling die ressorteert onder een andere lidstaat van de Europese Unie en die, krachtens voormelde wet van 25 april 2014, haar werkzaamheden op het Belgische grondgebied mag uitoefenen;
2° een onherroepelijke garantie van een verzekeringsonderneming die toegelaten is krachtens de wet van 13 maart 2016 op het statuut van en het toezicht op de verzekerings- of herverzekeringsondernemingen;
3° een verpande rekening van een kredietinstelling, vermeld in punt 1°.
De OVAM kan ook een andere financiële zekerheid aanvaarden als ze van oordeel is dat die financiële zekerheid voldoende garantie geeft dat de verplichtingen bij of krachtens het Bodemdecreet kunnen worden nagekomen.
```

### flemish-vlarebo-2007 p-94111334c6b96bccb6b2b89b (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
De OVAM neemt een grond op in het Grondeninformatieregister wanneer ze over de volgende gegevens beschikt :
1° de ligging van de grond : de kadastrale gegevens van de grond of een duidelijke ruimtelijke afbakening van de grond op basis van het in het Vlaamse Gewest gehanteerde coördinatenstelsel die onweerlegbaar de ligging ten opzichte van de perceelsgrenzen bepaalt;
2° ...;
3° minstens een van de volgende gegevens over de grond :
a) informatie over de grond afkomstig uit de gemeentelijke inventaris;
b) relevante gegevens met betrekking tot de bodemkwaliteit van de grond, die vastgesteld zijn door bodemsaneringsdeskundigen, politiediensten, instrumenterende ambtenaren of overheidsinstanties als vermeld in artikel II.28, § 1, eerste lid, van het bestuursdecreet van 7 december 2018, die bevoegdheid hebben of openbare verantwoordelijkheden of functies uitoefenen inzake het leefmilieu of het waterbeleid.
```

### flemish-vlarebo-2007 p-b73e47a5baa06e2deda8505b (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
De standaardprocedures, vermeld in het Bodemdecreet, worden vastgesteld door de minister.
De besluiten houdende vaststelling van de standaardprocedures worden bij uittreksel in het Belgisch Staatsblad bekendgemaakt.
```

### flemish-vlarebo-2007 p-268a926d5ed17ad29ad4e22e (cited by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
Het bedrag van de financiële zekerheid wordt door de OVAM vastgesteld op basis van een door haar goedgekeurde raming van de kosten van de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet moet worden gesteld.
De OVAM kan een lager bedrag dan vermeld in het eerste lid aanvaarden op basis van elementen die de zekerheidsteller aanbrengt om te motiveren dat het risico dat de OVAM de financiële zekerheid moet aanspreken beperkt is.
De OVAM kan een hoger bedrag dan vermeld in het eerste lid vaststellen op basis van een inschatting van de risico's dat de gekozen techniek om de bodemverontreiniging te behandelen niet of in onvoldoende mate leidt tot het realiseren van de doelstellingen van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-5b626190e0ed247c9d1224a8 (cited by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
De looptijd van de financiële zekerheid moet minstens de duurtijd dekken van de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet moet worden gesteld.
```

### flemish-vlarebo-2007 p-a32f04c7e54d98cff270adaa (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
Op eerste verzoek bezorgen alle diensten van de Vlaamse overheid, de gemeenten en provincies met het oog op het beheer van het Grondeninformatieregister alle nuttige gegevens aan de OVAM en aan de bodemsaneringsdeskundige die handelt in opdracht van de OVAM. Onderafdeling II. Toegankelijkheid van het Grondeninformatieregister
```

### flemish-vlarebo-2007 p-81d62e577ed243d5f0959153 (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
De subsidie, vermeld in artikel 98 van het Bodemdecreet, is maximaal gelijk aan de som van alle bijdragen die de bodemsaneringsorganisatie ontvangen heeft in het kader van de overeenkomsten die gesloten zijn ter uitvoering van artikel 97 van het Bodemdecreet, met behoud van de toepassing van de bepalingen van het tweede lid.
Voor de evaluatie van de door derden gemaakte en door de erkende bodemsaneringsorganisatie aanvaarde kosten, vermeld in artikel 98 van het Bodemdecreet, moet de erkende bodemsaneringsorganisatie een beoordelingskader aan de OVAM voorleggen. Binnen zestig dagen nadat ze het beoordelingskader ontvangen heeft, keurt de OVAM het goed of legt ze aanvullingen of wijzigingen op. Als de OVAM aanvullingen of wijzigingen oplegt, wordt het aangepaste beoordelingskader aan de OVAM bezorgd binnen een termijn die de OVAM bepaalt. Binnen zestig dagen nadat ze het aangepaste beoordelingskader ontvangen heeft, spreekt de OVAM zich erover uit. Op eenvoudig verzoek van de OVAM moet de erkende bodemsaneringsorganisatie het beoordelingskader aanpassen.
```

### flemish-vlarebo-2007 p-a65c9fa6445f9a26a5102a5f (cited by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
De zekerheidsteller kan bij de OVAM een aanvraag indienen om het bedrag of de looptijd van de gestelde financiële zekerheid te verminderen. De OVAM neemt hierover een beslissing, rekening houdend met de resultaten van de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet werd gesteld en met de nog uit te voeren verplichtingen.
```

### flemish-vlarebo-2007 p-4904b2337effea02cafe27ec (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
De minister bepaalt welke kennisgevingen, meldingen, verzendingen en procedures in het kader van het Bodemdecreet en dit besluit digitaal kunnen worden gedaan of verlopen conform de regels die hij vaststelt.
```

### flemish-vlarebo-2007 p-92b8e6603f8519790c870847 (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
Dit besluit wordt aangehaald als : VLAREBO-besluit van 14 december 2007.
```

### flemish-vlarebo-2007 p-d8387e0db2304f7b2e170da4 (cited by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
Onder meer in de volgende gevallen kan de OVAM de zekerheidsteller de verplichting opleggen om de vorm, het bedrag of de looptijd van de gestelde financiële zekerheid binnen een door haar bepaalde termijn aan te passen :
1° als de termijn voor de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet werd gesteld, niet of in onvoldoende mate wordt nageleefd;
2° als de OVAM van oordeel is dat het voorstel tot grote wijziging of aanvulling van het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject een aanpassing van de gestelde financiële zekerheid rechtvaardigt;
3° als de OVAM van oordeel is dat het nieuwe bodemsaneringsproject of het nieuwe beperkt bodemsaneringsproject, opgelegd krachtens artikel 64, tweede lid, van het Bodemdecreet, een aanpassing van de gestelde financiële zekerheid rechtvaardigt;
4° als de OVAM van oordeel is dat het bodemsaneringsproject of het beperkt bodemsaneringsproject opgesteld in het kader van de versnelde overdrachtsprocedure, vermeld in artikel 115 van het Bodemdecreet, een aanpassing van de gestelde financiële zekerheid rechtvaardigt;
5° als de OVAM op basis van het eindevaluatieonderzoek van oordeel is dat de resultaten van de bodemsaneringswerken een aanpassing van de gestelde financiële zekerheid rechtvaardigen.
```

### flemish-vlarebo-2007 p-76be2f9b6b5921836e87a65a (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
Als de OVAM de aanvraag van een bodemattest onontvankelijk verklaart, stuurt ze die beslissing binnen veertien dagen na ontvangst van de aanvraag naar de aanvrager met vermelding van de reden van niet-ontvankelijkheid.
Binnen een termijn van zestig dagen na ontvangst van die beslissing zorgt de aanvrager ervoor dat de aanvraag voldoet aan alle ontvankelijkheidsvereisten, vermeld in het eerste lid. Als dat niet het geval is, wordt de aanvraag geacht definitief onontvankelijk te zijn.
```

### flemish-soil-decree-2006 p-53e6c903270f6ba36db6b2ec (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
§ 2. De erkende bodemsaneringsorganisatie voert de beschrijvende bodemonderzoeken en de bodemsaneringen waarvoor ze conform § 1 een overeenkomst heeft gesloten uit overeenkomstig de termijnen die opgenomen zijn in het saneringsprogramma dat jaarlijks aan de OVAM ter goedkeuring moet worden voorgelegd. Dat saneringsprogramma omvat minstens de lijst en de prioriteit van alle beschrijvende bodemonderzoeken en bodemsaneringen waartoe de erkende bodemsaneringsorganisatie zich verbonden heeft overeenkomstig § 1. De Vlaamse Regering kan de nadere regels vaststellen met betrekking tot de verplichte inhoud en de goedkeuringsprocedure van het saneringsprogramma.
```

### flemish-soil-decree-2006 p-39b0036224c24fe3e46cd17d (cited by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
§ 3. Voor de bodemonderzoeken en bodemsaneringen die worden uitgevoerd in het kader van § 2, kan de Vlaamse Regering afwijkingen toestaan op de toepassing van artikel 38 tot en met 68 en van artikel 71.
```

### flemish-soil-decree-2006 p-430f97f28b94b954065538c2 (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
De Vlaamse Regering kan subsidies toekennen aan een erkende bodemsaneringsorganisatie voor de gedeeltelijke financiering van de taken en de werkingskosten noodzakelijk om die taken uit te voeren inzake historische bodemverontreiniging die is veroorzaakt door de activiteit waarvoor een erkende bodemsaneringsorganisatie is opgericht. De subsidies kunnen ook worden toegekend voor door derden gemaakte en door de erkende bodemsaneringsorganisatie aanvaarde kosten voor beschrijvende bodemonderzoeken of bodemsaneringen voor dergelijke historische bodemverontreiniging, volgens de voorwaarden die de Vlaamse Regering vaststelt.
Het eerste lid is van overeenkomstige toepassing op de gemengde bodemverontreiniging die is veroorzaakt door de activiteit waarvoor een erkende bodemsaneringsorganisatie is opgericht, en waarop de bepalingen voor historische bodemverontreiniging van toepassing zijn conform artikel 27, § 2.
De Vlaamse Regering stelt de nadere regels voor de subsidies vast.
```

### flemish-soil-decree-2006 p-11c05d700f7ac597955bb054 (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
§ 3. De bodemsanering kan worden uitgevoerd door een andere persoon dan de saneringsplichtige personen, vermeld in § 1.
```

### flemish-soil-decree-2006 p-872cf3769468a34dd4deb6a1 (cited by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
De bepalingen van hoofdstuk V en hoofdstuk VI zijn van overeenkomstige toepassing op de bodemsanering van waterbodems, met uitzondering van de bepalingen vastgesteld krachtens artikelen 48, 51, 58, § 2, en 66, voor zover de saneringswerken plaatsvinden binnen een strook vanaf de bovenste rand van het talud van het oppervlaktewaterlichaam tot vijf meter landinwaarts.
```

### flemish-soil-decree-2006 p-826913472e6f9978d714cb7c (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
§ 1. De OVAM kan een site vaststellen op basis van bodemverontreiniging of potentiële bodemverontreiniging. Die vaststelling wordt bij uittreksel in het Belgisch Staatsblad bekendgemaakt.
```

### flemish-soil-decree-2006 p-10f70e7be6b9885a127dbaf6 (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
§ 3. De Vlaamse Regering kan nadere regelen vaststellen voor de behandeling van het beroep.
```

### flemish-soil-decree-2006 p-b1af062c4eecd6482b8862f9 (cited by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
De saneringsplichtige, vermeld in artikel 11, 22, 132, § 1, en artikel 157, eerste lid, stelt op verzoek van de OVAM, financiële zekerheden tot waarborg van de uitvoering van de verplichting tot beschrijvend bodemonderzoek, bodemsanering en eventuele nazorg opgelegd door of krachtens dit decreet. De OVAM kan de aanpassing van de voormelde financiële zekerheid eisen. De Vlaamse Regering stelt nadere regels vast over het bedrag en de looptijd van de financiële zekerheden, en de wijze waarop die financiële zekerheden worden gesteld en aangepast.
```

### flemish-soil-decree-2006 p-41d3e33e8faad16a3d971093 (context by lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
§1. Deze bepaling regelt de verwerking van persoonsgegevens door de verwerkingsverantwoordelijken, vermeld in paragraaf 2, in het kader van dit decreet en haar uitvoeringsbesluiten.
De verwerking van persoonsgegevens in het kader van dit decreet en haar uitvoeringsbesluiten is noodzakelijk voor de vervulling van een wettelijke of decretale verplichting overeenkomstig artikel 6, eerste lid, c), van de algemene verordening gegevensbescherming of voor de vervulling van de taken van algemeen belang overeenkomstig artikel 6, eerste lid, e), van de algemene verordening gegevensbescherming.
```

### flemish-soil-decree-2006 p-538201fd0ff013232e300e21 (cited by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
§ 1. Wie bodemverontreiniging heeft veroorzaakt, is aansprakelijk voor de kosten die overeenkomstig dit decreet gemaakt worden voor het beschrijvend bodemonderzoek, de bodemsanering en de andere maatregelen, vermeld in hoofdstuk VI, evenals voor de schade die door deze activiteiten of maatregelen veroorzaakt wordt.
```

### flemish-soil-decree-2006 p-00f315c45b74f019ecac6e33 (cited by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
§ 2. Als de emissie waardoor de bodemverontreiniging tot stand is gebracht afkomstig is van een inrichting of activiteit die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, is de exploitant van de inrichting of activiteit, vermeld in titel V, echter aansprakelijk.
```

### flemish-soil-decree-2006 p-935bc585d513ad41f4d0e95d (context by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
§ 3. De aansprakelijkheid voor de kosten en verdere schade, vermeld in § 1, die de persoon die voldoet aan de voorwaarden, vermeld in artikel 12, § 1 of § 2, kan oplopen op basis van voor dit decreet van toepassing zijnde regels die aansprakelijkheid vestigen op de loutere eigendom of de loutere bewaking van de grond wordt beperkt tot het bedrag van de kosten nodig om te voorkomen dat de bodemverontreiniging zich verder verspreidt of een onmiddellijk gevaar vormt.
```

### flemish-soil-decree-2006 p-c548b93771d98526c76d439c (context by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
§ 3. De Vlaamse Regering stelt nadere regelen vast betreffende het beheer en de toegankelijkheid van de gemeentelijke inventaris. De Vlaamse Regering kan ook bepalen welke niet-risicogronden in de gemeentelijke inventaris worden opgenomen.
```

### flemish-soil-decree-2006 p-638906df8d1b006ada7e623b (context by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
§ 5. De bepalingen van artikel 12, § 5, zijn van overeenkomstige toepassing.
```

### flemish-soil-decree-2006 p-cd3d670d7d2b5fc04d11d1c0 (cited by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
§ 1. De aansprakelijkheid voor de kosten die overeenkomstig dit decreet gemaakt worden voor het beschrijvend bodemonderzoek, het waterbodemonderzoek, de bodemsanering en de andere maatregelen, vermeld in hoofdstuk VI, evenals voor de schade die door deze activiteiten of maatregelen veroorzaakt wordt, wordt bij historische bodemverontreiniging vastgesteld overeenkomstig de aansprakelijkheidsregels die van toepassing waren voor 29 oktober 1995.
```

### flemish-soil-decree-2006 p-e39af1f37324af9f3400134b (context by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
§ 2. De aansprakelijkheid voor de kosten en verdere schade, vermeld in § 1, die de persoon die voldoet aan de voorwaarden, vermeld in artikel 23, § 1 of § 2, kan oplopen op basis van de voor 29 oktober 1995 van toepassing zijnde regels die aansprakelijkheid vestigen op de loutere eigendom of de loutere bewaking van de grond, wordt beperkt tot het bedrag van de kosten nodig om te voorkomen dat de bodemverontreiniging zich verder verspreidt of een onmiddellijk gevaar vormt.
```

### flemish-soil-decree-2006 p-78dea8af94d7194f806eee93 (context by lk-dc2eae13-080c-4203-b654-dd5ad382d744)

```text
§ 1. Een oriënterend bodemonderzoek heeft tot doel uit te maken of er duidelijke aanwijzingen zijn voor de aanwezigheid van bodemverontreiniging.
```

### flemish-soil-decree-2006 p-d6859018a23a37f58f2e6b49 (context by lk-dc2eae13-080c-4203-b654-dd5ad382d744)

```text
§ 1. De Vlaamse Regering stelt bodemsaneringsnormen vast. Deze bodemsaneringsnormen beantwoorden aan een niveau van bodemverontreiniging dat een aanmerkelijk risico inhoudt van negatieve effecten voor de mens of het milieu, gelet op de kenmerken van de bodem en de functies die deze vervult.
```

### flemish-soil-decree-2006 p-274a0d517be488b80925f489 (cited by lk-dc2eae13-080c-4203-b654-dd5ad382d744)

```text
§ 2. Als er duidelijke aanwijzingen zijn dat de bodemverontreiniging de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, wordt onverwijld een beschrijvend bodemonderzoek uitgevoerd.
```

### flemish-soil-decree-2006 p-a7dfa620d8ce06db27a9f853 (cited by lk-dc2eae13-080c-4203-b654-dd5ad382d744)

```text
§ 3. Als het beschrijvend bodemonderzoek aantoont dat de bodemsaneringsnormen overschreden zijn, wordt onverwijld overgegaan tot bodemsanering.
```

### flemish-soil-decree-2006 p-b90ecb9ce532f1fb744acb67 (context by lk-dc2eae13-080c-4203-b654-dd5ad382d744)

```text
§ 4. Als de bodemverontreiniging omwille van haar bijzondere aard niet aan bodemsaneringsnormen kan worden getoetst of als voor verontreinigende stoffen geen bodemsaneringsnormen zijn vastgesteld, geldt het saneringscriterium, vermeld in artikel 19, § 1 en § 2.
```

### flemish-vlarem-ii-1995 p-b9c4db29fbf26b73d8432dc2 (context by lk-efeee4bf-ced6-49d3-9e9f-38cc3d562ee4)

```text
ART 6.8.2.1. (vanaf 2016-09-05)
De volgende werkzaamheden aan stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° controles op lekkage van brandbeveiligingsapparatuur als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen.
Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen moet het bedrijf waar de technicus voor brandbeveiligingsapparatuur werkt, erkend zijn als bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c), van het VLAREL.
Het eerste lid is niet van toepassing, wat brandbeveiligingsapparatuur met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen, vermeld in artikel 17/2, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende technicus voor brandbeveiligingsapparatuur. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor houders of de bijbehorende onderdelen van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995 p-a9cfcd2b9dbb68fb6ec57196 (cited by lk-efeee4bf-ced6-49d3-9e9f-38cc3d562ee4)

```text
ART 6.8.3.1. (vanaf 2016-09-05)
De volgende werkzaamheden aan elektrische schakelinrichtingen met gefluoreerde broeikasgassen mogen alleen uitgevoerd worden door een erkende technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), van het VLAREL :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° terugwinning van gefluoreerde broeikasgassen.
Het eerste lid is niet van toepassing op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen, vermeld in artikel 17/3, 2°, van het VLAREL, op voorwaarde dat de werkzaamheden uitgevoerd worden onder toezicht van een erkende technicus voor elektrische schakelinrichtingen en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor elektrische schakelinrichtingen met gefluoreerde broeikasgassen.
Het eerste lid is tot 1 juli 2017 niet van toepassing voor de installatie, het onderhoud, de reparatie en de buitendienststelling van elektrische schakelinrichtingen met gefluoreerde broeikasgassen en voor de terugwinning van gefluoreerde broeikasgassen uit andere elektrische schakelinrichtingen dan hoogspanningsschakelaars.
```

### flemish-vlarem-ii-1995 p-6d8a44666367ee5cf66ec5cf (context by lk-efeee4bf-ced6-49d3-9e9f-38cc3d562ee4)

```text
ART 6.8.4.1. (vanaf 2016-09-05)
De terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit stationaire apparatuur die oplosmiddelen op basis van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat, mag alleen uitgevoerd worden door een erkende technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h), van het VLAREL.
Het eerste lid is niet van toepassing, wat stationaire apparatuur die oplosmiddelen op basis van gefluoreerde broeikasgassen bevat betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen, vermeld in artikel 17/4, 2°, van het VLAREL, op voorwaarde dat de terugwinning uitgevoerd wordt onder toezicht van een erkende technicus voor apparatuur die oplosmiddelen bevat. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
```

